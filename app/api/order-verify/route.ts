// app/api/order-verify/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { sendMail, getProductDeliveryEmailHtml, getAdminOrderEmailHtml } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { reference, productId } = body;

    if (!reference || !productId) {
      return NextResponse.json({ success: false, error: 'Reference and productId are required' }, { status: 400 });
    }

    const secretKey = process.env.PAYSTACK_SECRET_KEY || '';

    if (!secretKey) {
      return NextResponse.json({ success: false, error: 'Paystack Secret Key is not configured' }, { status: 500 });
    }

    // 1. Check if the order is already verified and saved
    const existingOrder = await runQuery<any>('SELECT * FROM orders WHERE reference = ?', [reference]);
    if (existingOrder.success && existingOrder.results.length > 0) {
      // Order is already reconciled! Skip writing/emailing and return success.
      return NextResponse.json({ success: true, message: 'Transaction already reconciled.' });
    }

    // 2. Fetch and verify transaction details from Paystack
    const paystackRes = await fetch(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
      },
    });

    if (!paystackRes.ok) {
      return NextResponse.json({ success: false, error: 'Failed to verify transaction with Paystack API' }, { status: 400 });
    }

    const paystackData = await paystackRes.json();

    if (!paystackData.status || paystackData.data.status !== 'success') {
      return NextResponse.json({ success: false, error: 'Transaction was not successful or unpaid' }, { status: 400 });
    }

    const customerEmail = paystackData.data.customer.email;
    const amountPaid = paystackData.data.amount / 100; // convert subunits (cents) to KES
    const created_at = new Date().toISOString();

    // 3. Log order to D1 / local fallback database
    const dbRes = await runQuery(`
      INSERT INTO orders (email, amount, product_id, reference, status, created_at)
      VALUES (?, ?, ?, ?, 'completed', ?)
    `, [customerEmail, amountPaid, productId, reference, created_at]);

    if (!dbRes.success) {
      console.error('Failed to log order to database:', dbRes.error);
    }

    // 4. Fetch product details to retrieve file_url and name
    let productName = 'BitWorks Digital Product';
    let fileUrl = 'https://bitworkske.com/downloads/error-delivery.zip'; // fallback

    const productRes = await runQuery<any>('SELECT * FROM products WHERE slug = ?', [productId]);
    if (productRes.success && productRes.results.length > 0) {
      productName = productRes.results[0].name;
      fileUrl = productRes.results[0].file_url;
    }

    // 5. Dispatch Buyer Delivery Email
    const deliveryHtml = getProductDeliveryEmailHtml({
      email: customerEmail,
      amount: amountPaid,
      productName,
      reference,
      fileUrl
    });

    const emailRes = await sendMail({
      to: customerEmail,
      subject: `Your Download is Ready: ${productName}`,
      html: deliveryHtml
    });

    if (!emailRes.success) {
      console.error('Failed to send product delivery email:', emailRes.error);
    }

    // 6. Dispatch Admin Sales Alert
    const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
    const adminOrderHtml = getAdminOrderEmailHtml({
      email: customerEmail,
      amount: amountPaid,
      productName,
      reference
    });

    const adminOrderRes = await sendMail({
      to: adminEmail,
      subject: `New Store Purchase: ${productName} (Ksh ${amountPaid.toLocaleString()})`,
      html: adminOrderHtml
    });

    if (!adminOrderRes.success) {
      console.error('Failed to send admin order alert:', adminOrderRes.error);
    }

    return NextResponse.json({ success: true, message: 'Transaction reconciled and delivery emails sent.' });
  } catch (err: any) {
    console.error('Error verifying order reference:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
