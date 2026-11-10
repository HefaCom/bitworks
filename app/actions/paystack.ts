// app/actions/paystack.ts
'use server';

import { headers } from 'next/headers';
import { initializePaystackCheckout } from '@/lib/paystack-checkout';

interface InitializeParams {
  email: string;
  amountKsh: number;
  productId: string;
  originHint?: string;
}

export async function initializePayment({
  email,
  amountKsh,
  productId,
  originHint,
}: InitializeParams) {
  const reqHeaders = await headers();
  const result = await initializePaystackCheckout({
    email,
    amountKsh,
    productId,
    originHint,
    headers: reqHeaders,
  });

  if (!result.success) {
    return { success: false, error: result.error || 'Payment initialization failed.' };
  }

  return {
    success: true,
    authorizationUrl: result.authorizationUrl,
    callbackUrl: result.callbackUrl,
  };
}
