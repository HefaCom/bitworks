// app/actions/paystack.ts
'use server';

import { headers } from 'next/headers';
import { resolveSiteUrlFromHeaders } from '@/lib/site-url';
import { resolveProductBySlugOrId } from '@/lib/products-catalog';

interface InitializeParams {
  email: string;
  amountKsh: number;
  productId: string;
  originHint?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function initializePayment({
  email,
  amountKsh,
  productId,
  originHint,
}: InitializeParams) {
  try {
    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();

    if (!secretKey) {
      return { success: false, error: 'Paystack Secret Key is not configured on the server.' };
    }

    const cleanEmail = (email || '').trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return { success: false, error: 'Please enter a valid delivery email address.' };
    }

    const cleanProductId = (productId || '').trim();
    if (!cleanProductId) {
      return { success: false, error: 'A valid product identifier is required.' };
    }

    const reqHeaders = await headers();
    const siteUrl = resolveSiteUrlFromHeaders(reqHeaders, originHint);

    // Resolve authoritative product price from DB / catalog to prevent client tampering
    const product = await resolveProductBySlugOrId(cleanProductId, siteUrl);
    const authoritativeAmountKsh =
      product && product.price > 0 ? product.price : Number(amountKsh);

    if (!Number.isFinite(authoritativeAmountKsh) || authoritativeAmountKsh <= 0) {
      return { success: false, error: 'Invalid product amount for checkout.' };
    }

    const resolvedSlug = product?.slug || cleanProductId;

    // Paystack amounts are in subunits (cents). For KES, multiply amount by 100.
    const amountSubunit = Math.round(authoritativeAmountKsh * 100);

    const callbackUrl = new URL('/shop/success', siteUrl);
    callbackUrl.searchParams.set('product_id', resolvedSlug);

    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: cleanEmail,
        amount: amountSubunit,
        currency: 'KES',
        callback_url: callbackUrl.toString(),
        metadata: {
          productId: resolvedSlug,
          productName: product?.name || resolvedSlug,
          siteUrl,
          custom_fields: [
            {
              display_name: 'Product ID',
              variable_name: 'product_id',
              value: resolvedSlug,
            },
          ],
        },
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.status) {
      return { success: false, error: data.message || 'Payment initialization failed.' };
    }

    if (!data.data || !data.data.authorization_url) {
      return {
        success: false,
        error: 'Paystack response did not contain an authorization URL.',
      };
    }

    return { success: true, authorizationUrl: data.data.authorization_url };
  } catch (err: any) {
    console.error('Paystack initialization error:', err);
    return {
      success: false,
      error: err.message || 'An unexpected error occurred during payment initialization.',
    };
  }
}
