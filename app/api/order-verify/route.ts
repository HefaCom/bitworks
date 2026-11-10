// app/api/order-verify/route.ts
import { NextResponse } from 'next/server';
import { fulfillPaidOrder } from '@/lib/order-fulfillment';
import { resolveSiteUrlFromHeaders } from '@/lib/site-url';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const reference = typeof body?.reference === 'string' ? body.reference.trim() : '';
    const productId = typeof body?.productId === 'string' ? body.productId.trim() : '';
    const resend = Boolean(body?.resend);

    if (!reference) {
      return NextResponse.json(
        { success: false, error: 'Transaction reference is required.' },
        { status: 400 }
      );
    }

    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();
    if (!secretKey) {
      return NextResponse.json(
        { success: false, error: 'Paystack Secret Key is not configured.' },
        { status: 500 }
      );
    }

    // Verify transaction directly with Paystack API
    const paystackRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
        cache: 'no-store',
      }
    );

    const paystackData = await paystackRes.json().catch(() => null);

    if (!paystackRes.ok || !paystackData?.status || !paystackData?.data) {
      return NextResponse.json(
        {
          success: false,
          error: paystackData?.message || 'Failed to verify transaction with Paystack API.',
        },
        { status: 400 }
      );
    }

    if (paystackData.data.status !== 'success') {
      return NextResponse.json(
        {
          success: false,
          error: `Transaction status is "${paystackData.data.status || 'unpaid'}". Payment was not settled.`,
        },
        { status: 400 }
      );
    }

    const siteUrl = resolveSiteUrlFromHeaders(request.headers);

    const fulfillment = await fulfillPaidOrder({
      paystackTx: paystackData.data,
      fallbackProductId: productId,
      siteUrl,
      forceResend: resend,
    });

    if (!fulfillment.success) {
      return NextResponse.json(
        { success: false, error: fulfillment.error || 'Order verification failed.' },
        { status: fulfillment.statusCode || 400 }
      );
    }

    return NextResponse.json({
      success: true,
      alreadyReconciled: fulfillment.alreadyReconciled,
      message: fulfillment.delivery?.resent
        ? 'Delivery email re-sent to your verified email address.'
        : fulfillment.alreadyReconciled
          ? 'Transaction already reconciled.'
          : 'Transaction verified and digital resource email dispatched.',
      order: fulfillment.order,
      product: fulfillment.product,
      delivery: fulfillment.delivery,
    });
  } catch (err: any) {
    console.error('Error verifying order reference:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Unexpected verification error.' },
      { status: 500 }
    );
  }
}
