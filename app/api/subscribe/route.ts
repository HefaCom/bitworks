import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { sendMail } from '@/lib/mailer';

const subscribeRateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBS = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const valid = (subscribeRateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (valid.length >= MAX_SUBS) {
    subscribeRateMap.set(ip, valid);
    return true;
  }
  valid.push(now);
  subscribeRateMap.set(ip, valid);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: 'Too many subscription attempts. Please try again shortly.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const source = typeof body.source === 'string' ? body.source.trim() : 'footer_newsletter';
    const segment = typeof body.segment === 'string' ? body.segment.trim() : 'general';
    const honeypot = typeof body.website_url === 'string' ? body.website_url.trim() : '';

    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Subscribed.' }, { status: 200 });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const createdAt = new Date().toISOString();
    const messagePayload = `[Subscription] Source: ${source} | Segment: ${segment}`;

    try {
      await runQuery(
        `INSERT INTO leads (name, email, phone, message, status, created_at)
         VALUES (?, ?, ?, ?, 'subscriber', ?)`,
        ['Newsletter Subscriber', email, '', messagePayload, createdAt]
      );
    } catch (dbErr) {
      console.error('[SUBSCRIBE API] DB error (continuing cleanly):', dbErr);
    }

    // Best-effort admin notice without failing user confirmation if SMTP isn't configured locally
    try {
      const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
      await sendMail({
        to: adminEmail,
        subject: `New Subscriber (${source}): ${email}`,
        html: `<p><strong>Email:</strong> ${email}</p><p><strong>Source:</strong> ${source}</p><p><strong>Segment:</strong> ${segment}</p>`,
      });
    } catch {
      // Non-fatal
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Thanks for subscribing! We send engineering notes and practical release updates only.',
      },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Unable to process subscription right now.' },
      { status: 500 }
    );
  }
}
