// app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { sendMail, getAdminLeadEmailHtml, getCustomerConfirmEmailHtml } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, service, budget, message, timeline } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400 });
    }

    const created_at = new Date().toISOString();

    // 1. Save lead to local database (D1 or Firestore fallback)
    const dbRes = await runQuery(`
      INSERT INTO leads (name, email, phone, message, status, created_at)
      VALUES (?, ?, ?, ?, 'new', ?)
    `, [name, email, phone || '', message, created_at]);

    if (!dbRes.success) {
      console.error('Failed to log lead in D1/Firestore:', dbRes.error);
    }

    // 2. Dispatch emails
    const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
    
    // Admin alert
    const adminHtml = getAdminLeadEmailHtml({ name, email, phone, company, service, budget, message, timeline });
    await sendMail({
      to: adminEmail,
      subject: `New Lead: ${name} (${service || 'General Inquiry'})`,
      html: adminHtml,
    });

    // Customer confirmation
    const customerHtml = getCustomerConfirmEmailHtml(name, service || 'General Inquiry');
    await sendMail({
      to: email,
      subject: 'Consultation Request Logged - BitWorks',
      html: customerHtml,
    });

    return NextResponse.json({ success: true, message: 'Inquiry logged and emails dispatched successfully.' }, { status: 201 });
  } catch (err: any) {
    console.error('Failed to process contact lead request:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
