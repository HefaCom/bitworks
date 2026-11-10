// app/api/paystack-webhook/route.ts
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { fulfillPaidOrder } from '@/lib/order-fulfillment';
import { resolveSiteUrlFromHeaders } from '@/lib/site-url';

function isValidPaystackSignature(payload: string, signature: string, secretKey: string): boolean {
  const expectedHex = crypto.createHmac('sha512', secretKey).update(payload).digest('hex');
  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  const providedBuf = Buffer.from(signature.trim(), 'utf8');

  if (expectedBuf.length !== providedBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}

export async function POST(request: Request) {
  try {
    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();
    if (!secretKey) {
      console.error('Paystack webhook rejected: PAYSTACK_SECRET_KEY is not configured.');
      return NextResponse.json(
        { success: false, error: 'Paystack Secret Key is not configured.' },
        { status: 500 }
      );
    }

    const payload = await request.text();
    const signature = request.headers.get('x-paystack-signature');

    if (!signature) {
      return NextResponse.json({ success: false, error: 'No signature header' }, { status: 401 });
    }

    if (!isValidPaystackSignature(payload, signature, secretKey)) {
      console.error('Paystack webhook signature verification failed.');
      return NextResponse.json({ success: false, error: 'Invalid HMAC signature' }, { status: 401 });
    }

    const event = JSON.parse(payload);

    if (event?.event === 'charge.success' && event?.data) {
      const siteUrl = resolveSiteUrlFromHeaders(request.headers);
      const fulfillment = await fulfillPaidOrder({
        paystackTx: { ...event.data, status: event.data.status || 'success' },
        siteUrl,
      });

      if (!fulfillment.success) {
        console.error('Webhook fulfillment error:', fulfillment.error);
        return NextResponse.json(
          { success: false, error: fulfillment.error || 'Fulfillment failed' },
          { status: fulfillment.statusCode || 500 }
        );
      }

      console.log(
        `Reconciled webhook checkout for order: ${fulfillment.order?.reference} (${fulfillment.order?.productId}) -> ${fulfillment.order?.email} | emailSent=${fulfillment.delivery?.emailSent}`
      );
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err: any) {
    console.error('Error handling Paystack Webhook:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
