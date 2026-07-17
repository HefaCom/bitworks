// lib/mailer.ts
import nodemailer from 'nodemailer';

interface SendMailParams {
  to: string;
  subject: string;
  html: string;
}

// Reusable Transporter using Gmail SMTP config
const getTransporter = () => {
  const user = process.env.SMTP_USER || '';
  const pass = process.env.SMTP_PASS || '';

  if (!user || !pass) {
    console.error('SMTP credentials are not configured in environment variables.');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  });
};

export async function sendMail({ to, subject, html }: SendMailParams) {
  try {
    const transporter = getTransporter();
    const info = await transporter.sendMail({
      from: `"BitWorks Support" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`Email successfully dispatched: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error: any) {
    console.error('SMTP Send Failure:', error);
    return { success: false, error: error.message };
  }
}

// ---------------------------------------------------------------------
// 1. Admin Lead Submission Alert Template
// ---------------------------------------------------------------------
export function getAdminLeadEmailHtml(lead: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  timeline?: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f9fc; color: #333; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #ffffff; padding: 30px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
        .header { border-bottom: 2px solid #0047AB; padding-bottom: 15px; margin-bottom: 25px; }
        .header h2 { margin: 0; color: #0047AB; font-size: 22px; font-weight: 800; letter-spacing: 0.5px; }
        .label { font-size: 11px; font-weight: bold; text-transform: uppercase; color: #64748b; margin-bottom: 4px; font-family: monospace; }
        .value { font-size: 14px; color: #1e293b; margin-bottom: 20px; font-weight: 500; }
        .message-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 15px; font-style: italic; color: #475569; line-height: 1.6; }
        .footer { font-size: 10px; text-align: center; color: #94a3b8; border-top: 1px dashed #cbd5e1; margin-top: 30px; padding-top: 15px; font-family: monospace; }
        .btn { display: inline-block; padding: 10px 20px; font-size: 12px; font-weight: bold; background: #0047AB; color: #ffffff !important; text-decoration: none; border-radius: 8px; margin-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>BitWorks System Alert: New Pipeline Lead</h2>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <div class="label">Client Name</div>
            <div class="value">${lead.name}</div>
          </div>
          <div>
            <div class="label">Email Address</div>
            <div class="value"><a href="mailto:${lead.email}">${lead.email}</a></div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <div class="label">Phone Number</div>
            <div class="value">${lead.phone || 'Not Provided'}</div>
          </div>
          <div>
            <div class="label">Company / Entity</div>
            <div class="value">${lead.company || 'Not Provided'}</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <div class="label">Requested Service</div>
            <div class="value">${lead.service || 'General Inquiry'}</div>
          </div>
          <div>
            <div class="label">Estimated Budget</div>
            <div class="value">${lead.budget || 'Not Specified'}</div>
          </div>
        </div>

        <div>
          <div class="label">Project Timeline</div>
          <div class="value">${lead.timeline || 'Not Specified'}</div>
        </div>

        <div>
          <div class="label">Client Message Payload</div>
          <div class="message-box">"${lead.message}"</div>
        </div>

        <div style="text-align: center; margin-top: 25px;">
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin/crm" class="btn">Access CRM Dashboard</a>
        </div>

        <div class="footer">
          BITWORKS TELEMETRY SERVICE • NODE ID: 0x9AF2 • SYSTEM VER: 2026.07
        </div>
      </div>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 2. Customer Inquiry Thank You Confirmation Template
// ---------------------------------------------------------------------
export function getCustomerConfirmEmailHtml(clientName: string, serviceRequested: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #07080d; color: #c5c6c7; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #0d0f14; border: 1px solid #1f2833; border-radius: 20px; padding: 30px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,71,171,0.15); position: relative; overflow: hidden; }
        .glow-bar { position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(to right, #0047AB, #00C896); }
        .logo { font-size: 24px; font-weight: 900; letter-spacing: 1px; color: #ffffff; margin-bottom: 20px; }
        .logo span { color: #00C896; }
        h1 { font-size: 20px; font-weight: 800; color: #ffffff; margin-top: 0; }
        p { font-size: 14px; line-height: 1.6; color: #94a3b8; }
        .box { background: rgba(31, 40, 51, 0.2); border: 1px solid rgba(31, 40, 51, 0.5); border-radius: 12px; padding: 20px; margin: 25px 0; }
        .highlight { color: #00C896; font-weight: bold; }
        .btn { display: inline-block; padding: 12px 24px; font-size: 13px; font-weight: bold; background: #0047AB; color: #ffffff !important; text-decoration: none; border-radius: 10px; margin-top: 10px; }
        .footer { font-size: 11px; text-align: center; color: #52525b; border-top: 1px solid rgba(31, 40, 51, 0.3); margin-top: 30px; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="glow-bar"></div>
        <div class="logo">Bit<span>Works</span></div>
        
        <h1>Hello ${clientName},</h1>
        <p>Thank you for reaching out to us. We have successfully logged your consultation request for <span class="highlight">${serviceRequested || 'Digital Solutions'}</span>.</p>
        
        <p>Our engineering and data science consultants are reviewing your project parameters. A representative will contact you via email or phone within the next 24 business hours to align on your objectives.</p>

        <div class="box">
          <h3 style="margin-top: 0; color: #ffffff; font-size: 14px;">⚡ While You Wait:</h3>
          <p style="margin-bottom: 0; font-size: 13px;">You can directly book a 15-minute introductory alignment session on our calendar or explore our latest digital products and templates on our online store.</p>
        </div>

        <div style="text-align: center;">
          <a href="https://calendly.com" class="btn">Schedule Intro Call</a>
        </div>

        <p style="margin-top: 25px;">Turning your ideas into digital reality,<br><span style="color: #ffffff; font-weight: bold;">The BitWorks Operations Team</span></p>

        <div class="footer">
          © ${new Date().getFullYear()} BitWorks. Nairobi, Kenya. All Rights Reserved.<br>
          For urgent enquiries, chat with us on <a href="https://wa.me/254707615535" style="color: #00C896; text-decoration: none;">WhatsApp</a>.
        </div>
      </div>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 3. Buyer Digital Product Success Delivery Template
// ---------------------------------------------------------------------
export function getProductDeliveryEmailHtml(order: {
  email: string;
  amount: number;
  productName: string;
  reference: string;
  fileUrl: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #07080d; color: #c5c6c7; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #0d0f14; border: 1px solid #1f2833; border-radius: 24px; padding: 35px; margin: 0 auto; box-shadow: 0 12px 40px rgba(0,198,150,0.1); position: relative; overflow: hidden; }
        .glow-bar { position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(to right, #00C896, #0047AB); }
        .logo { font-size: 24px; font-weight: 900; letter-spacing: 1px; color: #ffffff; margin-bottom: 25px; }
        .logo span { color: #00C896; }
        .badge { display: inline-block; padding: 6px 12px; background: rgba(0, 200, 150, 0.1); border: 1px solid rgba(0, 200, 150, 0.2); color: #00C896; font-size: 11px; font-weight: bold; border-radius: 6px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 15px; }
        h1 { font-size: 22px; font-weight: 800; color: #ffffff; margin-top: 0; }
        p { font-size: 14px; line-height: 1.6; color: #94a3b8; }
        .receipt-card { background: rgba(31, 40, 51, 0.25); border: 1px solid rgba(31, 40, 51, 0.5); border-radius: 16px; padding: 20px; margin: 25px 0; }
        .receipt-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 13px; }
        .receipt-row:last-child { margin-bottom: 0; padding-top: 10px; border-top: 1px dashed rgba(255, 255, 255, 0.1); }
        .label { color: #64748b; }
        .value { color: #ffffff; font-weight: 600; }
        .btn-download { display: inline-block; padding: 14px 28px; font-size: 14px; font-weight: bold; background: #00C896; color: #07080d !important; text-decoration: none; border-radius: 12px; box-shadow: 0 4px 12px rgba(0, 200, 150, 0.2); margin-top: 15px; }
        .btn-download:hover { background: #02e0a9; }
        .footer { font-size: 11px; text-align: center; color: #52525b; border-top: 1px solid rgba(31, 40, 51, 0.3); margin-top: 35px; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="glow-bar"></div>
        <div class="logo">Bit<span>Works</span></div>
        
        <div class="badge">Payment Confirmed</div>
        <h1>Your Digital Product Is Ready</h1>
        <p>Thank you for purchasing from the BitWorks Developer Storefront. Your transaction has been reconciled and your delivery asset is ready for download.</p>

        <div class="receipt-card">
          <div class="receipt-row">
            <span class="label">Product Name</span>
            <span class="value">${order.productName}</span>
          </div>
          <div class="receipt-row">
            <span class="label">Order Reference</span>
            <span class="value" style="font-family: monospace;">${order.reference}</span>
          </div>
          <div class="receipt-row">
            <span class="label">Payment Status</span>
            <span class="value" style="color: #00C896;">Settled</span>
          </div>
          <div class="receipt-row" style="font-size: 15px;">
            <span class="label" style="color: #ffffff; font-weight: bold;">Amount Paid</span>
            <span class="value" style="color: #00C896; font-size: 16px;">Ksh ${order.amount.toLocaleString()}</span>
          </div>
        </div>

        <div style="text-align: center; margin: 30px 0;">
          <a href="${order.fileUrl}" class="btn-download" target="_blank">Download Product File</a>
        </div>

        <p style="font-size: 13px; color: #64748b; text-align: center;">
          Note: If you have issues downloading the file, copy and paste this link into your browser:<br>
          <a href="${order.fileUrl}" style="color: #00C896; text-decoration: underline; word-break: break-all;">${order.fileUrl}</a>
        </p>

        <div class="footer">
          © ${new Date().getFullYear()} BitWorks. Nairobi, Kenya. All Rights Reserved.<br>
          Questions about this download? Reply to this email or chat on <a href="https://wa.me/254707615535" style="color: #00C896; text-decoration: none;">WhatsApp</a>.
        </div>
      </div>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 4. Admin Order Success Notification Template
// ---------------------------------------------------------------------
export function getAdminOrderEmailHtml(order: {
  email: string;
  amount: number;
  productName: string;
  reference: string;
}) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f9fc; color: #333; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #ffffff; padding: 30px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
        .header { border-bottom: 2px solid #00C896; padding-bottom: 15px; margin-bottom: 25px; }
        .header h2 { margin: 0; color: #00C896; font-size: 22px; font-weight: 800; letter-spacing: 0.5px; }
        .label { font-size: 11px; font-weight: bold; text-transform: uppercase; color: #64748b; margin-bottom: 4px; font-family: monospace; }
        .value { font-size: 14px; color: #1e293b; margin-bottom: 20px; font-weight: 500; }
        .footer { font-size: 10px; text-align: center; color: #94a3b8; border-top: 1px dashed #cbd5e1; margin-top: 30px; padding-top: 15px; font-family: monospace; }
        .btn { display: inline-block; padding: 10px 20px; font-size: 12px; font-weight: bold; background: #00C896; color: #07080d !important; text-decoration: none; border-radius: 8px; margin-top: 15px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>BitWorks Storefront: Successful Sale! 💰</h2>
        </div>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <div class="label">Product Sold</div>
            <div class="value" style="color: #00C896; font-weight: bold;">${order.productName}</div>
          </div>
          <div>
            <div class="label">Revenue Collected</div>
            <div class="value" style="font-size: 16px; font-weight: bold; color: #10b981;">Ksh ${order.amount.toLocaleString()}</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
          <div>
            <div class="label">Buyer Email</div>
            <div class="value"><a href="mailto:${order.email}">${order.email}</a></div>
          </div>
          <div>
            <div class="label">Paystack Reference</div>
            <div class="value" style="font-family: monospace;">${order.reference}</div>
          </div>
        </div>

        <div style="text-align: center; margin-top: 25px;">
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin/crm" class="btn">View Sales Ledger</a>
        </div>

        <div class="footer">
          BITWORKS TELEMETRY SERVICE • NODE ID: 0x9AF2 • SYSTEM VER: 2026.07
        </div>
      </div>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 5. Admin Registration Welcome Template
// ---------------------------------------------------------------------
export function getAdminWelcomeEmailHtml(email: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #07080d; color: #c5c6c7; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #0d0f14; border: 1px solid #1f2833; border-radius: 20px; padding: 30px; margin: 0 auto; box-shadow: 0 10px 30px rgba(0,71,171,0.15); position: relative; overflow: hidden; }
        .glow-bar { position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(to right, #3b82f6, #10b981); }
        .logo { font-size: 24px; font-weight: 900; letter-spacing: 1px; color: #ffffff; margin-bottom: 20px; }
        .logo span { color: #3b82f6; }
        h1 { font-size: 20px; font-weight: 800; color: #ffffff; margin-top: 0; }
        p { font-size: 14px; line-height: 1.6; color: #94a3b8; }
        .box { background: rgba(59, 130, 246, 0.05); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 12px; padding: 15px; margin: 20px 0; }
        .btn { display: inline-block; padding: 12px 24px; font-size: 13px; font-weight: bold; background: #3b82f6; color: #ffffff !important; text-decoration: none; border-radius: 10px; margin-top: 10px; }
        .footer { font-size: 11px; text-align: center; color: #52525b; border-top: 1px solid rgba(31, 40, 51, 0.3); margin-top: 30px; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="glow-bar"></div>
        <div class="logo">Bit<span>Works</span></div>
        
        <h1>Welcome to the Core Console</h1>
        <p>Your administrator node profile has been successfully deployed under the identity: <strong style="color: #ffffff;">${email}</strong>.</p>
        
        <div class="box">
          <h3 style="margin-top: 0; color: #ffffff; font-size: 14px; display: flex; items-center gap: 5px;">🛡️ Security Protocol</h3>
          <p style="margin-bottom: 0; font-size: 13px;">This account has access to CRM pipeline records, case publication nodes, and sales telemetry. Please ensure your access credentials are kept secure and are not shared.</p>
        </div>

        <p>You can access the command center at any time by clicking below:</p>

        <div style="text-align: center; margin: 20px 0;">
          <a href="${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/admin" class="btn">Launch Command Center</a>
        </div>

        <div class="footer">
          © ${new Date().getFullYear()} BitWorks. Nairobi, Kenya. All Rights Reserved.
        </div>
      </div>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 6. Super Admin Security Alert Template
// ---------------------------------------------------------------------
export function getSuperAdminRegisterAlertHtml(email: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f9fc; color: #333; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #ffffff; padding: 30px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
        .header { border-bottom: 2px solid #ef4444; padding-bottom: 15px; margin-bottom: 25px; }
        .header h2 { margin: 0; color: #ef4444; font-size: 20px; font-weight: 800; letter-spacing: 0.5px; }
        .label { font-size: 11px; font-weight: bold; text-transform: uppercase; color: #64748b; margin-bottom: 4px; font-family: monospace; }
        .value { font-size: 14px; color: #1e293b; margin-bottom: 20px; font-weight: 500; }
        .alert-box { background: #fef2f2; border: 1px solid #fee2e2; border-radius: 12px; padding: 15px; color: #991b1b; line-height: 1.6; font-size: 13px; margin: 20px 0; }
        .footer { font-size: 10px; text-align: center; color: #94a3b8; border-top: 1px dashed #cbd5e1; margin-top: 30px; padding-top: 15px; font-family: monospace; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h2>Security Alert: New Administrator Deployed ⚠️</h2>
        </div>
        
        <p>A new administrator account has successfully registered and gained credentials to your BitWorks Console.</p>

        <div>
          <div class="label">Registered Email</div>
          <div class="value" style="font-size: 16px; font-weight: bold; color: #ef4444;">${email}</div>
        </div>

        <div>
          <div class="label">Event Date & Time</div>
          <div class="value">${new Date().toLocaleString()}</div>
        </div>

        <div class="alert-box">
          <strong>CRITICAL INFO:</strong> If this registration was not authorized by your operations lead, please review your Firebase authentication users list immediately and revoke access for this email to prevent unauthorized CRM database exposure.
        </div>

        <div class="footer">
          BITWORKS SECURITY NODE • TELEMETRY ID: 0xSECURE • SYSTEM VER: 2026.07
        </div>
      </div>
    </body>
    </html>
  `;
}
