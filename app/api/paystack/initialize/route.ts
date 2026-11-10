// app/api/paystack/initialize/route.ts
import { NextResponse } from 'next/server';
import { initializePaystackCheckout } from '@/lib/paystack-checkout';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await initializePaystackCheckout({
      email: typeof body?.email === 'string' ? body.email : '',
      amountKsh: typeof body?.amountKsh === 'number' ? body.amountKsh : Number(body?.amountKsh),
      productId: typeof body?.productId === 'string' ? body.productId : '',
      originHint: typeof body?.originHint === 'string' ? body.originHint : undefined,
      headers: request.headers,
      requestUrl: request.url,
    });

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error || 'Payment initialization failed.' },
        { status: result.statusCode || 400 }
      );
    }

    return NextResponse.json({
      success: true,
      authorizationUrl: result.authorizationUrl,
      callbackUrl: result.callbackUrl,
    });
  } catch (err: any) {
    console.error('Paystack initialize API error:', err);
    return NextResponse.json(
      { success: false, error: err?.message || 'Payment initialization failed.' },
      { status: 500 }
    );
  }
}

