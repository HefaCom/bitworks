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
    const { name, email, phone, company, service, budget, message, timeline, website_url } = body;

    // Honeypot check: if hidden honeypot field is filled, silently ignore (spam bot)
    if (website_url) {
      console.warn(`[CONTACT API] Honeypot triggered from IP: ${ip}`, { website_url });
      return NextResponse.json({ success: true, message: 'Message received.' }, { status: 200 });
    }

    // Required fields: name, email, phone/WhatsApp, message
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all required fields: Name, Email, Phone/WhatsApp, and Project Details.' },
        { status: 400 }
      );
    }

    const created_at = new Date().toISOString();
    console.log(`[CONTACT API] New lead received from ${name} <${email}> (${phone}) at ${created_at}`);

    // 1. Save lead to database
    try {
      const dbRes = await runQuery(`
        INSERT INTO leads (name, email, phone, message, status, created_at)
        VALUES (?, ?, ?, ?, 'new', ?)
      `, [name, email, phone, message, created_at]);

      if (!dbRes.success) {
        console.error('[CONTACT API] Database insert notice:', dbRes.error);
      }
    } catch (dbErr) {
      console.error('[CONTACT API] Database error (non-fatal for email dispatch):', dbErr);
    }

    // 2. Dispatch emails
    const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
    
    try {
      const siteUrl = resolveSiteUrlFromHeaders(request.headers);
      // Admin alert email
      const adminHtml = getAdminLeadEmailHtml({ name, email, phone, company, service, budget, message, timeline, siteUrl });
      await sendMail({
        to: adminEmail,
        subject: `New Lead: ${name} (${service || 'General Inquiry'}) - ${phone}`,
        html: adminHtml,
      });

      // Customer confirmation email
      const customerHtml = getCustomerConfirmEmailHtml(name, service || 'General Inquiry');
      await sendMail({
        to: email,
        subject: 'Consultation Request Received - BitWorks',
        html: customerHtml,
      });
    } catch (mailErr) {
      console.error('[CONTACT API] Email dispatch error:', mailErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you! Your inquiry has been received. Our team will contact you within 2 hours.',
    }, { status: 201 });
  } catch (err: any) {
    console.error('[CONTACT API] Unhandled server error:', err);
    return NextResponse.json({ success: false, error: err.message || 'Internal server error.' }, { status: 500 });
  }
}
