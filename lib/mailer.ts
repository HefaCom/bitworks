// lib/mailer.ts
import nodemailer from 'nodemailer';
import { BUSINESS_INFO } from './business-info';
import { getConfiguredSiteUrl } from './site-url';

interface SendMailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  fromName?: string;
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPaymentChannel(channel?: string): string {
  const c = (channel || '').toLowerCase().trim();
  if (!c) return 'Paystack';
  if (c === 'mobile_money' || c === 'mpesa') return 'M-Pesa / Mobile Money (Paystack)';
  if (c === 'card') return 'Card (Paystack)';
  if (c === 'bank' || c === 'bank_transfer') return 'Bank Transfer (Paystack)';
  return `${channel} (Paystack)`;
}

function formatReadableDate(isoString?: string): string {
  const date = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(date.getTime())) return new Date().toUTCString();
  return date.toLocaleString('en-KE', {
    timeZone: 'Africa/Nairobi',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) + ' EAT';
}

// Reusable Transporter using the integrated Gmail SMTP config
const getTransporter = () => {
  const user = (process.env.SMTP_USER || '').replace(/^\ufeff/, '').trim();
  const pass = (process.env.SMTP_PASS || '').replace(/^\ufeff/, '').trim();

  if (!user || !pass) {
    console.error('SMTP credentials are not configured in environment variables.');
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user,
      pass,
    },
  });
};

export async function sendMail({ to, subject, html, text, replyTo, fromName }: SendMailParams) {
  const senderName = fromName || 'BitWorks Support';
  const smtpUser = (process.env.SMTP_USER || '').replace(/^\ufeff/, '').trim();
  const resolvedReplyTo = replyTo || process.env.ADMIN_EMAIL || BUSINESS_INFO.email;

  try {
    const transporter = getTransporter();
    if (!transporter) {
      return {
        success: false,
        error: 'Gmail SMTP credentials (SMTP_USER / SMTP_PASS) are not configured on the server.',
      };
    }

    const info = await transporter.sendMail({
      from: `"${senderName}" <${smtpUser}>`,
      replyTo: resolvedReplyTo,
      to,
      subject,
      html,
      ...(text ? { text } : {}),
    });
    console.log(`Email successfully dispatched via Gmail SMTP: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error: any) {
    console.error('SMTP Send Failure:', error);
    return { success: false, error: error?.message || 'Failed to send email via Gmail SMTP.' };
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
  siteUrl?: string;
}) {
  const siteUrl = lead.siteUrl || getConfiguredSiteUrl();

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f6f9fc; color: #333; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #ffffff; padding: 30px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); margin: 0 auto; }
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

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="50%" valign="top" style="padding-right: 10px;">
              <div class="label">Client Name</div>
              <div class="value">${escapeHtml(lead.name)}</div>
            </td>
            <td width="50%" valign="top">
              <div class="label">Email Address</div>
              <div class="value"><a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></div>
            </td>
          </tr>
          <tr>
            <td width="50%" valign="top" style="padding-right: 10px;">
              <div class="label">Phone Number</div>
              <div class="value">${escapeHtml(lead.phone || 'Not Provided')}</div>
            </td>
            <td width="50%" valign="top">
              <div class="label">Company / Entity</div>
              <div class="value">${escapeHtml(lead.company || 'Not Provided')}</div>
            </td>
          </tr>
          <tr>
            <td width="50%" valign="top" style="padding-right: 10px;">
              <div class="label">Requested Service</div>
              <div class="value">${escapeHtml(lead.service || 'General Inquiry')}</div>
            </td>
            <td width="50%" valign="top">
              <div class="label">Estimated Budget</div>
              <div class="value">${escapeHtml(lead.budget || 'Not Specified')}</div>
            </td>
          </tr>
        </table>

        <div>
          <div class="label">Project Timeline</div>
          <div class="value">${escapeHtml(lead.timeline || 'Not Specified')}</div>
        </div>

        <div>
          <div class="label">Client Message Payload</div>
          <div class="message-box">"${escapeHtml(lead.message)}"</div>
        </div>

        <div style="text-align: center; margin-top: 25px;">
          <a href="${siteUrl}/admin/crm" class="btn">Access CRM Dashboard</a>
        </div>

        <div class="footer">
          BITWORKS TELEMETRY SERVICE • NAIROBI, KENYA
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
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f1f5f9; color: #334155; margin: 0; padding: 20px; }
        .container { max-width: 600px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; margin: 0 auto; }
        .logo { font-size: 22px; font-weight: 900; color: #0B1B3D; margin-bottom: 20px; }
        .logo span { color: #0047AB; }
        h1 { font-size: 20px; font-weight: 800; color: #0B1B3D; margin-top: 0; }
        p { font-size: 14px; line-height: 1.6; color: #475569; }
        .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin: 22px 0; }
        .highlight { color: #0047AB; font-weight: bold; }
        .btn { display: inline-block; padding: 12px 24px; font-size: 13px; font-weight: bold; background: #0047AB; color: #ffffff !important; text-decoration: none; border-radius: 10px; margin-top: 10px; }
        .footer { font-size: 11px; text-align: center; color: #64748b; border-top: 1px solid #e2e8f0; margin-top: 30px; padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">Bit<span>Works</span></div>

        <h1>Hello ${escapeHtml(clientName)},</h1>
        <p>Thank you for reaching out to us. We have successfully logged your consultation request for <span class="highlight">${escapeHtml(serviceRequested || 'Digital Solutions')}</span>.</p>

        <p>Our engineering and data science consultants are reviewing your project parameters. A representative will contact you via email or phone within the next 24 business hours to align on your objectives.</p>

        <div class="box">
          <h3 style="margin-top: 0; color: #0B1B3D; font-size: 14px;">While You Wait</h3>
          <p style="margin-bottom: 0; font-size: 13px;">You can explore our production boilerplates, business operating templates, and technical blueprints on the BitWorks Storefront.</p>
        </div>

        <div style="text-align: center;">
          <a href="${BUSINESS_INFO.website}/shop" class="btn">Explore Digital Store</a>
        </div>

        <p style="margin-top: 25px;">Turning your ideas into digital reality,<br><strong style="color: #0B1B3D;">The BitWorks Operations Team</strong></p>

        <div class="footer">
          &copy; ${new Date().getFullYear()} BitWorks. Westlands, Nairobi, Kenya. All Rights Reserved.<br>
          For urgent enquiries, chat with us on <a href="${BUSINESS_INFO.socialProfiles.whatsapp}" style="color: #0047AB; text-decoration: none;">WhatsApp</a> or email <a href="mailto:${BUSINESS_INFO.email}" style="color: #0047AB; text-decoration: none;">${BUSINESS_INFO.email}</a>.
        </div>
      </div>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 3. Buyer Digital Product Success Delivery Template (Bulletproof Table Layout)
// ---------------------------------------------------------------------
export interface ProductDeliveryEmailOrder {
  email: string;
  customerName?: string;
  amount: number;
  productName: string;
  productSlug?: string;
  productCategory?: string;
  reference: string;
  fileUrl: string;
  deliverables?: string[];
  instructions?: string;
  actionLabel?: string;
  channel?: string;
  paidAt?: string;
  siteUrl?: string;
  receiptUrl?: string;
}

export function getProductDeliveryEmailText(order: ProductDeliveryEmailOrder): string {
  const siteUrl = order.siteUrl || getConfiguredSiteUrl();
  const receiptUrl =
    order.receiptUrl ||
    `${siteUrl}/shop/success?${new URLSearchParams({
      ...(order.productSlug ? { product_id: order.productSlug } : {}),
      reference: order.reference,
    }).toString()}`;
  const hasValidUrl = Boolean(order.fileUrl && !order.fileUrl.includes('error-delivery.zip') && order.fileUrl !== '#');
  const greeting = order.customerName ? `Hello ${order.customerName},` : 'Hello,';

  const lines = [
    'BITWORKS DIGITAL STORE - ORDER CONFIRMATION & RESOURCE DELIVERY',
    '================================================================',
    '',
    greeting,
    '',
    `Thank you for your purchase! Your payment for "${order.productName}" has been confirmed and settled.`,
    '',
    'ORDER RECEIPT',
    '-------------',
    `Product:          ${order.productName}`,
    ...(order.productCategory ? [`Category:         ${order.productCategory}`] : []),
    `Order Reference:  ${order.reference}`,
    `Buyer Email:      ${order.email}`,
    `Payment Method:   ${formatPaymentChannel(order.channel)}`,
    `Payment Date:     ${formatReadableDate(order.paidAt)}`,
    `Amount Paid:      KES ${Number(order.amount).toLocaleString()}`,
    `Status:           Settled & Verified`,
    '',
    'DIGITAL RESOURCE ACCESS',
    '-----------------------',
    ...(hasValidUrl
      ? [
          `${order.actionLabel || 'Access Your Resource'}: ${order.fileUrl}`,
          '',
          ...(order.instructions ? [`Instructions: ${order.instructions}`, ''] : []),
        ]
      : [
          'Your payment is confirmed and your digital package is queued for manual dispatch by our engineering team.',
          `If you need immediate priority assistance, reply to this email or contact ${BUSINESS_INFO.email} with reference ${order.reference}.`,
          '',
        ]),
    ...(order.deliverables && order.deliverables.length > 0
      ? [
          "WHAT'S INCLUDED",
          '---------------',
          ...order.deliverables.map((d) => `- ${d}`),
          '',
        ]
      : []),
    `View Online Receipt: ${receiptUrl}`,
    '',
    'COMMERCIAL LICENSE & SUPPORT',
    '----------------------------',
    `Your order reference (${order.reference}) serves as proof of your commercial license.`,
    `Need implementation help? Contact our Nairobi engineering team at ${BUSINESS_INFO.email} or WhatsApp ${BUSINESS_INFO.telephone}.`,
    '',
    `© ${new Date().getFullYear()} BitWorks Digital Agency • Westlands, Nairobi, Kenya • ${siteUrl}`,
  ];

  return lines.join('\n');
}

export function getProductDeliveryEmailHtml(order: ProductDeliveryEmailOrder): string {
  const siteUrl = order.siteUrl || getConfiguredSiteUrl();
  const receiptUrl =
    order.receiptUrl ||
    `${siteUrl}/shop/success?${new URLSearchParams({
      ...(order.productSlug ? { product_id: order.productSlug } : {}),
      reference: order.reference,
    }).toString()}`;

  const hasValidUrl = Boolean(
    order.fileUrl &&
      order.fileUrl.trim() !== '#' &&
      !order.fileUrl.includes('error-delivery.zip') &&
      /^https?:\/\//i.test(order.fileUrl.trim())
  );

  const safeProductName = escapeHtml(order.productName);
  const safeCategory = escapeHtml(order.productCategory || 'Digital Asset');
  const safeReference = escapeHtml(order.reference);
  const safeEmail = escapeHtml(order.email);
  const safeFileUrl = escapeHtml(order.fileUrl);
  const safeReceiptUrl = escapeHtml(receiptUrl);
  const safeActionLabel = escapeHtml(order.actionLabel || 'Download Digital Resource');
  const safeInstructions = escapeHtml(
    order.instructions ||
      'Click the button below to access your digital resource. Bookmark or save your download for future reference.'
  );
  const greeting = order.customerName ? `Hello ${escapeHtml(order.customerName)},` : 'Thank you for your purchase!';
  const formattedAmount = `KES ${Number(order.amount).toLocaleString()}`;
  const formattedDate = escapeHtml(formatReadableDate(order.paidAt));
  const formattedMethod = escapeHtml(formatPaymentChannel(order.channel));

  const deliverablesRows = (order.deliverables || [])
    .slice(0, 8)
    .map(
      (item) => `
      <tr>
        <td width="22" valign="top" style="padding: 4px 0; font-size: 13px; color: #059669; font-weight: 700;">&#10003;</td>
        <td valign="top" style="padding: 4px 0; font-size: 13px; line-height: 1.5; color: #334155;">${escapeHtml(item)}</td>
      </tr>`
    )
    .join('');

  const resourceBlock = hasValidUrl
    ? `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; margin: 24px 0;">
        <tr>
          <td style="padding: 24px;">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #0047AB; margin-bottom: 6px;">
              Instant Resource Access
            </div>
            <div style="font-size: 17px; font-weight: 800; color: #0B1B3D; margin-bottom: 10px;">
              ${safeProductName}
            </div>
            <p style="margin: 0 0 18px 0; font-size: 13px; line-height: 1.6; color: #334155;">
              ${safeInstructions}
            </p>
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 0 16px 0;">
              <tr>
                <td align="center" bgcolor="#0047AB" style="border-radius: 8px;">
                  <a href="${safeFileUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 13px 24px; font-size: 13px; font-weight: 700; color: #ffffff; text-decoration: none; letter-spacing: 0.03em; text-transform: uppercase;">
                    ${safeActionLabel} &rarr;
                  </a>
                </td>
              </tr>
            </table>
            <div style="background-color: #ffffff; border: 1px solid #dbeafe; border-radius: 8px; padding: 10px 12px; font-size: 11px; color: #475569; line-height: 1.5; word-break: break-all;">
              <strong style="color: #0B1B3D;">Direct Resource Link:</strong><br>
              <a href="${safeFileUrl}" target="_blank" rel="noopener noreferrer" style="color: #0047AB; text-decoration: underline; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">${safeFileUrl}</a>
            </div>
          </td>
        </tr>
      </table>`
    : `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; margin: 24px 0;">
        <tr>
          <td style="padding: 22px;">
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #b45309; margin-bottom: 6px;">
              Fulfillment Priority Notice
            </div>
            <div style="font-size: 16px; font-weight: 800; color: #0B1B3D; margin-bottom: 8px;">
              ${safeProductName}
            </div>
            <p style="margin: 0 0 12px 0; font-size: 13px; line-height: 1.6; color: #475569;">
              Your payment has been settled and verified. Our engineering fulfillment desk has been automatically notified to send your direct package link for order <strong style="font-family: monospace; color: #0B1B3D;">${safeReference}</strong>.
            </p>
            <p style="margin: 0; font-size: 12px; color: #475569;">
              Need immediate access? Reply directly to this email or message us on
              <a href="${BUSINESS_INFO.socialProfiles.whatsapp}" style="color: #0047AB; font-weight: 700; text-decoration: underline;">WhatsApp (${BUSINESS_INFO.telephone})</a>.
            </p>
          </td>
        </tr>
      </table>`;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation &amp; Digital Resource: ${safeProductName}</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; -webkit-font-smoothing: antialiased;">
      <!-- Hidden Inbox Preheader -->
      <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
        Payment confirmed (${formattedAmount}) for ${safeProductName}. Your download link and receipt (${safeReference}) are ready inside.
      </div>

      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 28px 12px;">
        <tr>
          <td align="center">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 16px rgba(11, 27, 61, 0.06);">
              <!-- Top Brand Header -->
              <tr>
                <td style="background-color: #0B1B3D; padding: 24px 32px; border-bottom: 4px solid #E5A83B;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                    <tr>
                      <td align="left" valign="middle">
                        <span style="font-size: 22px; font-weight: 900; letter-spacing: -0.02em; color: #ffffff;">Bit<span style="color: #E5A83B;">Works</span></span>
                      </td>
                      <td align="right" valign="middle">
                        <span style="display: inline-block; padding: 4px 10px; background-color: rgba(16, 185, 129, 0.16); border: 1px solid rgba(16, 185, 129, 0.45); border-radius: 999px; font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #6ee7b7;">
                          Payment Settled
                        </span>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Body Content -->
              <tr>
                <td style="padding: 32px;">
                  <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #059669; margin-bottom: 8px;">
                    Digital Order Confirmation &amp; Fulfillment
                  </div>
                  <h1 style="margin: 0 0 12px 0; font-size: 22px; line-height: 1.3; font-weight: 800; color: #0B1B3D;">
                    ${greeting}
                  </h1>
                  <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #475569;">
                    Your transaction has been verified and reconciled via Paystack. Below is your direct access to <strong style="color: #0B1B3D;">${safeProductName}</strong> along with your official order receipt.
                  </p>

                  <!-- Resource Access Card -->
                  ${resourceBlock}

                  <!-- Deliverables Checklist -->
                  ${
                    deliverablesRows
                      ? `
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 0 0 24px 0; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
                    <tr>
                      <td style="padding: 18px 20px;">
                        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #0B1B3D; margin-bottom: 10px;">
                          What&apos;s Included in Your Package
                        </div>
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                          ${deliverablesRows}
                        </table>
                      </td>
                    </tr>
                  </table>`
                      : ''
                  }

                  <!-- Official Order Receipt Table -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 24px;">
                    <tr>
                      <td style="padding: 20px;">
                        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #64748b; margin-bottom: 12px;">
                          Official Order Receipt
                        </div>
                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size: 13px;">
                          <tr>
                            <td style="padding: 6px 0; color: #64748b;">Product</td>
                            <td align="right" style="padding: 6px 0; font-weight: 700; color: #0f172a;">${safeProductName}</td>
                          </tr>
                          <tr>
                            <td style="padding: 6px 0; color: #64748b;">Category</td>
                            <td align="right" style="padding: 6px 0; font-weight: 600; color: #334155;">${safeCategory}</td>
                          </tr>
                          <tr>
                            <td style="padding: 6px 0; color: #64748b;">Order Reference</td>
                            <td align="right" style="padding: 6px 0; font-weight: 700; color: #0f172a; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;">${safeReference}</td>
                          </tr>
                          <tr>
                            <td style="padding: 6px 0; color: #64748b;">Buyer Email</td>
                            <td align="right" style="padding: 6px 0; font-weight: 600; color: #334155;">${safeEmail}</td>
                          </tr>
                          <tr>
                            <td style="padding: 6px 0; color: #64748b;">Payment Method</td>
                            <td align="right" style="padding: 6px 0; font-weight: 600; color: #334155;">${formattedMethod}</td>
                          </tr>
                          <tr>
                            <td style="padding: 6px 0; color: #64748b;">Date</td>
                            <td align="right" style="padding: 6px 0; font-weight: 600; color: #334155;">${formattedDate}</td>
                          </tr>
                          <tr>
                            <td colspan="2" style="padding-top: 10px; border-top: 1px dashed #cbd5e1;"></td>
                          </tr>
                          <tr>
                            <td style="padding: 6px 0 0 0; font-weight: 800; font-size: 14px; color: #0B1B3D;">Total Paid</td>
                            <td align="right" style="padding: 6px 0 0 0; font-weight: 900; font-size: 16px; color: #059669;">${formattedAmount}</td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>

                  <!-- License & Support Box -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #091836; border-radius: 12px; color: #ffffff;">
                    <tr>
                      <td style="padding: 20px 22px;">
                        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #E5A83B; margin-bottom: 6px;">
                          Commercial License &amp; 7-Day Implementation Support
                        </div>
                        <p style="margin: 0 0 12px 0; font-size: 12.5px; line-height: 1.6; color: #cbd5e1;">
                          Keep reference <strong style="color: #ffffff; font-family: monospace;">${safeReference}</strong> as proof of your commercial license. Need setup assistance from our Nairobi engineering team? Email <a href="mailto:${BUSINESS_INFO.email}" style="color: #E5A83B; text-decoration: underline;">${BUSINESS_INFO.email}</a> or message us on <a href="${BUSINESS_INFO.socialProfiles.whatsapp}" style="color: #E5A83B; text-decoration: underline;">WhatsApp (${BUSINESS_INFO.telephone})</a>.
                        </p>
                        <a href="${safeReceiptUrl}" target="_blank" rel="noopener noreferrer" style="font-size: 12px; font-weight: 700; color: #93c5fd; text-decoration: underline;">
                          View Online Receipt &amp; Download Portal &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 20px 32px; text-align: center; font-size: 11px; line-height: 1.6; color: #64748b;">
                  &copy; ${new Date().getFullYear()} BitWorks Digital Agency &bull; Westlands, Nairobi, Kenya<br>
                  <a href="${escapeHtml(siteUrl)}" style="color: #0047AB; text-decoration: none;">${escapeHtml(siteUrl)}</a>
                  &nbsp;&bull;&nbsp;
                  <a href="mailto:${BUSINESS_INFO.email}" style="color: #0047AB; text-decoration: none;">${BUSINESS_INFO.email}</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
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
  siteUrl?: string;
  buyerEmailDispatched?: boolean;
  buyerEmailError?: string;
  hasValidFileUrl?: boolean;
}) {
  const siteUrl = order.siteUrl || getConfiguredSiteUrl();
  const deliveryBadge =
    order.buyerEmailDispatched === false
      ? `<span style="color: #b91c1c; font-weight: 700;">Failed (${escapeHtml(order.buyerEmailError || 'SMTP error')})</span>`
      : order.hasValidFileUrl === false
        ? `<span style="color: #b45309; font-weight: 700;">Sent Confirmation (Missing file_url — manual dispatch needed)</span>`
        : `<span style="color: #059669; font-weight: 700;">Delivered to Buyer</span>`;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f1f5f9; color: #1e293b; margin: 0; padding: 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; overflow: hidden;">
        <tr>
          <td style="background-color: #0B1B3D; padding: 20px 28px; border-bottom: 3px solid #059669;">
            <h2 style="margin: 0; color: #ffffff; font-size: 18px; font-weight: 800;">BitWorks Storefront: New Paid Order</h2>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size: 13px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Product Sold</td>
                <td align="right" style="padding: 8px 0; font-weight: 700; color: #0B1B3D;">${escapeHtml(order.productName)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Revenue Collected</td>
                <td align="right" style="padding: 8px 0; font-weight: 800; font-size: 15px; color: #059669;">KES ${Number(order.amount).toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Buyer Email</td>
                <td align="right" style="padding: 8px 0; font-weight: 600;"><a href="mailto:${escapeHtml(order.email)}" style="color: #0047AB;">${escapeHtml(order.email)}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Paystack Reference</td>
                <td align="right" style="padding: 8px 0; font-family: monospace; font-weight: 700;">${escapeHtml(order.reference)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b;">Resource Delivery Status</td>
                <td align="right" style="padding: 8px 0;">${deliveryBadge}</td>
              </tr>
            </table>

            <div style="text-align: center; margin-top: 24px;">
              <a href="${escapeHtml(siteUrl)}/admin/crm" style="display: inline-block; padding: 11px 22px; font-size: 12px; font-weight: 700; background: #0047AB; color: #ffffff; text-decoration: none; border-radius: 8px; text-transform: uppercase; letter-spacing: 0.04em;">
                View Sales Ledger
              </a>
            </div>
          </td>
        </tr>
        <tr>
          <td style="background-color: #f8fafc; padding: 14px 28px; text-align: center; font-size: 10px; color: #94a3b8; font-family: monospace; border-top: 1px solid #e2e8f0;">
            BITWORKS STORE TELEMETRY &bull; NAIROBI, KENYA
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

// ---------------------------------------------------------------------
// 5. Admin Registration Welcome Template
// ---------------------------------------------------------------------
export function getAdminWelcomeEmailHtml(email: string, siteUrlOverride?: string) {
  const siteUrl = siteUrlOverride || getConfiguredSiteUrl();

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
        <p>Your administrator node profile has been successfully deployed under the identity: <strong style="color: #ffffff;">${escapeHtml(email)}</strong>.</p>

        <div class="box">
          <h3 style="margin-top: 0; color: #ffffff; font-size: 14px;">Security Protocol</h3>
          <p style="margin-bottom: 0; font-size: 13px;">This account has access to CRM pipeline records, case publication nodes, and sales telemetry. Please ensure your access credentials are kept secure and are not shared.</p>
        </div>

        <p>You can access the command center at any time by clicking below:</p>

        <div style="text-align: center; margin: 20px 0;">
          <a href="${escapeHtml(siteUrl)}/admin" class="btn">Launch Command Center</a>
        </div>

        <div class="footer">
          &copy; ${new Date().getFullYear()} BitWorks. Nairobi, Kenya. All Rights Reserved.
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
        .container { max-width: 600px; background: #ffffff; padding: 30px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px rgba(0,0,0,0.02); margin: 0 auto; }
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
          <h2>Security Alert: New Administrator Deployed</h2>
        </div>

        <p>A new administrator account has successfully registered and gained credentials to your BitWorks Console.</p>

        <div>
          <div class="label">Registered Email</div>
          <div class="value" style="font-size: 16px; font-weight: bold; color: #ef4444;">${escapeHtml(email)}</div>
        </div>

        <div>
          <div class="label">Event Date &amp; Time</div>
          <div class="value">${escapeHtml(new Date().toLocaleString())}</div>
        </div>

        <div class="alert-box">
          <strong>CRITICAL INFO:</strong> If this registration was not authorized by your operations lead, please review your Firebase authentication users list immediately and revoke access for this email to prevent unauthorized CRM database exposure.
        </div>

        <div class="footer">
          BITWORKS SECURITY NODE &bull; TELEMETRY ID: 0xSECURE
        </div>
      </div>
    </body>
    </html>
  `;
}
