import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { sendMail, getAdminLeadEmailHtml, getCustomerConfirmEmailHtml } from '@/lib/mailer';
import { resolveSiteUrlFromHeaders } from '@/lib/site-url';

// In-memory rate limiting map: IP -> timestamp array
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, validTimestamps);
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

    if (isRateLimited(ip)) {
      console.warn(`[CONTACT API] Rate limit exceeded for IP: ${ip}`);
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please try again in a few minutes or reach out directly on WhatsApp.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const {
      name,
      email,
      phone,
      company,
      service,
      budget,
      currency,
      segment,
      message,
      timeline,
      source_page,
      utm_source,
      utm_medium,
      utm_campaign,
      website_url,
    } = body;

    // Honeypot check: if hidden honeypot field is filled, silently ignore (spam bot)
    if (website_url) {
      console.warn(`[CONTACT API] Honeypot triggered from IP: ${ip}`, { website_url });
      return NextResponse.json({ success: true, message: 'Message received.' }, { status: 200 });
    }

    const safeName = typeof name === 'string' ? name.trim() : '';
    const safeEmail = typeof email === 'string' ? email.trim() : '';
    const safePhone = typeof phone === 'string' ? phone.trim() : '';
    const safeMessage = typeof message === 'string' ? message.trim() : '';
    const attributionLine = [
      segment ? `Segment: ${segment}` : '',
      currency ? `Currency: ${currency}` : '',
      source_page ? `Source Page: ${source_page}` : '',
      utm_source ? `UTM: ${utm_source}/${utm_medium || '-'}/${utm_campaign || '-'}` : '',
    ]
      .filter(Boolean)
      .join(' | ');
    const persistedMessage = attributionLine
      ? `${safeMessage}\n\n[Attribution: ${attributionLine}]`
      : safeMessage;

    // Required fields: name, email, message (phone is optional on multiple landing forms)
    if (!safeName || !safeEmail || !safeMessage) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all required fields: Name, Email, and Project Details.' },
        { status: 400 }
      );
    }

    const created_at = new Date().toISOString();
    console.log(`[CONTACT API] New lead received from ${safeName} <${safeEmail}> (${safePhone || 'no phone'}) at ${created_at}`);

    // 1. Save lead to database
    try {
      const dbRes = await runQuery(`
        INSERT INTO leads (name, email, phone, message, status, created_at)
        VALUES (?, ?, ?, ?, 'new', ?)
      `, [safeName, safeEmail, safePhone, persistedMessage, created_at]);

      if (!dbRes.success) {
        console.error('[CONTACT API] Database insert notice:', dbRes.error);
      }
    } catch (dbErr) {
      console.error('[CONTACT API] Database error (non-fatal for email dispatch):', dbErr);
    }

    // 2. Dispatch emails
    const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
    const phoneSuffix = safePhone ? ` - ${safePhone}` : '';

    try {
      const siteUrl = resolveSiteUrlFromHeaders(request.headers);
      // Admin alert email
      const adminHtml = getAdminLeadEmailHtml({
        name: safeName,
        email: safeEmail,
        phone: safePhone,
        company,
        service,
        budget: currency ? `${budget || 'TBD'} (${currency})` : budget,
        message: persistedMessage,
        timeline,
        siteUrl,
      });
      const adminMail = await sendMail({
        to: adminEmail,
        subject: `New Lead: ${safeName} (${service || 'General Inquiry'})${phoneSuffix}`,
        html: adminHtml,
      });
      if (!adminMail.success) {
        console.warn('[CONTACT API] Admin email dispatch warning:', adminMail.error);
      }

      // Customer confirmation email
      const customerHtml = getCustomerConfirmEmailHtml(safeName, service || 'General Inquiry');
      const customerMail = await sendMail({
        to: safeEmail,
        subject: 'Consultation Request Received - BitWorks',
        html: customerHtml,
      });
      if (!customerMail.success) {
        console.warn('[CONTACT API] Customer email dispatch warning:', customerMail.error);
      }
    } catch (mailErr) {
      console.error('[CONTACT API] Email dispatch error:', mailErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your inquiry has been received. Our team will respond within 24 hours.',
    }, { status: 201 });
  } catch (err: any) {
    console.error('[CONTACT API] Unhandled server error:', err);
    return NextResponse.json({ success: false, error: err.message || 'Internal server error.' }, { status: 500 });
  }
}
