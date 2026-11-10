// app/api/admin/register-email/route.ts
import { NextResponse } from 'next/server';
import { sendMail, getAdminWelcomeEmailHtml, getSuperAdminRegisterAlertHtml } from '@/lib/mailer';
import { resolveSiteUrlFromHeaders } from '@/lib/site-url';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email) {
      return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 });
    }

    // 1. Send Welcome Email to newly registered administrator
    const siteUrl = resolveSiteUrlFromHeaders(request.headers);
    const welcomeHtml = getAdminWelcomeEmailHtml(email, siteUrl);
    await sendMail({
      to: email,
      subject: 'Security Access Granted: BitWorks Core Console',
      html: welcomeHtml,
    });

    // 2. Send Security Alert to Super Admin (ADMIN_EMAIL)
    const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
    const alertHtml = getSuperAdminRegisterAlertHtml(email);
    await sendMail({
      to: adminEmail,
      subject: `Security Notice: New Admin Profile Deployed (${email})`,
      html: alertHtml,
    });

    return NextResponse.json({ success: true, message: 'Registration notification emails sent.' });
  } catch (err: any) {
    console.error('Failed to send registration emails:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
