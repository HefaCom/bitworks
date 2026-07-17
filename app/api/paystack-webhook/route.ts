// app/api/paystack-webhook/route.ts
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { runQuery } from '@/lib/cloudflare-db';
import { sendMail, getProductDeliveryEmailHtml, getAdminOrderEmailHtml } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY || '';
    const payload = await request.text();
    const signature = request.headers.get('x-paystack-signature');

    if (!signature) {
      return NextResponse.json({ success: false, error: 'No signature header' }, { status: 401 });
    }

    // Verify HMAC-SHA512 signature using Node.js crypto module
    const hash = crypto.createHmac('sha512', secretKey).update(payload).digest('hex');

    if (hash !== signature) {
      console.error('Paystack webhook signature verification failed.');
      return NextResponse.json({ success: false, error: 'Invalid HMAC signature' }, { status: 401 });
    }

    const event = JSON.parse(payload);

    if (event.event === 'charge.success') {
      const customerEmail = event.data.customer.email;
      const amountPaid = event.data.amount / 100; // convert cents to KES
      const productId = event.data.metadata.productId; // matches product slug
      const transactionReference = event.data.reference;
      const created_at = new Date().toISOString();

      // 1. Log order to D1 / Firestore database fallback
      const dbRes = await runQuery(`
        INSERT INTO orders (email, amount, product_id, reference, status, created_at)
        VALUES (?, ?, ?, ?, 'completed', ?)
      `, [customerEmail, amountPaid, productId, transactionReference, created_at]);

      if (!dbRes.success) {
        console.error('Failed to log order to database:', dbRes.error);
      }

      // 2. Fetch product payload from database
      let productName = 'BitWorks Digital Product';
      let fileUrl = 'https://bitworkske.com/downloads/error-delivery.zip'; // fallback link

      const productRes = await runQuery<any>('SELECT * FROM products WHERE slug = ?', [productId]);
      if (productRes.success && productRes.results.length > 0) {
        productName = productRes.results[0].name;
        fileUrl = productRes.results[0].file_url;
      } else {
        console.warn(`Product metadata slug "${productId}" was not found in products table. Falling back to generic details.`);
      }

      // 3. Dispatch Delivery Email
      const emailHtml = getProductDeliveryEmailHtml({
        email: customerEmail,
        amount: amountPaid,
        productName,
        reference: transactionReference,
        fileUrl
      });

      const emailRes = await sendMail({
        to: customerEmail,
        subject: `Your Download is Ready: ${productName}`,
        html: emailHtml
      });

      if (!emailRes.success) {
        console.error('Failed to send product delivery email:', emailRes.error);
      }

      // 4. Dispatch Admin Order Notification
      const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
      const adminOrderHtml = getAdminOrderEmailHtml({
        email: customerEmail,
        amount: amountPaid,
        productName,
        reference: transactionReference
      });

      const adminOrderRes = await sendMail({
        to: adminEmail,
        subject: `New Store Purchase: ${productName} (Ksh ${amountPaid.toLocaleString()})`,
        html: adminOrderHtml
      });

      if (!adminOrderRes.success) {
        console.error('Failed to send admin order alert:', adminOrderRes.error);
      }

      console.log(`Reconciled checkout for order: ${transactionReference} (${productId}) to ${customerEmail}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err: any) {
    console.error('Error handling Paystack Webhook:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
