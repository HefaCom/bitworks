// lib/paystack-checkout.ts
import { resolveSiteUrlFromHeaders } from './site-url';
import { resolveProductBySlugOrId } from './products-server';

export interface InitializePaystackParams {
  email: string;
  amountKsh?: number;
  productId: string;
  originHint?: string;
  headers?: Headers | null;
  requestUrl?: string;
}

export interface InitializePaystackResult {
  success: boolean;
  authorizationUrl?: string;
  callbackUrl?: string;
  error?: string;
  statusCode?: number;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function initializePaystackCheckout({
  email,
  amountKsh,
  productId,
  originHint,
  headers,
  requestUrl,
}: InitializePaystackParams): Promise<InitializePaystackResult> {
  try {
    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();

    if (!secretKey) {
      return {
        success: false,
        statusCode: 500,
        error: 'Paystack Secret Key is not configured on the server.',
      };
    }

    const cleanEmail = (email || '').trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      return {
        success: false,
        statusCode: 400,
        error: 'Please enter a valid delivery email address.',
      };
    }

    const cleanProductId = (productId || '').trim();
    if (!cleanProductId) {
      return {
        success: false,
        statusCode: 400,
        error: 'A valid product identifier is required.',
      };
    }

    const siteUrl = resolveSiteUrlFromHeaders(headers, originHint, requestUrl);

    // Resolve authoritative product price from DB / catalog to prevent client tampering
    const product = await resolveProductBySlugOrId(cleanProductId, siteUrl);
    const authoritativeAmountKsh =
      product && product.price > 0 ? product.price : Number(amountKsh);

    if (!Number.isFinite(authoritativeAmountKsh) || authoritativeAmountKsh <= 0) {
      return {
        success: false,
        statusCode: 400,
        error: 'Invalid product amount for checkout.',
      };
    }

    const resolvedSlug = product?.slug || cleanProductId;
    const amountSubunit = Math.round(authoritativeAmountKsh * 100);

    const callbackUrlObj = new URL('/shop/success', siteUrl);
    callbackUrlObj.searchParams.set('product_id', resolvedSlug);
    const callbackUrl = callbackUrlObj.toString();

    console.log(
      `[PAYSTACK INIT] product=${resolvedSlug} siteUrl=${siteUrl} callbackUrl=${callbackUrl}`
    );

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
        callback_url: callbackUrl,
        metadata: {
          productId: resolvedSlug,
          productName: product?.name || resolvedSlug,
          siteUrl,
          callbackUrl,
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

    if (!response.ok || !data?.status) {
      return {
        success: false,
        statusCode: 400,
        error: data?.message || 'Payment initialization failed.',
      };
    }

    if (!data?.data?.authorization_url) {
      return {
        success: false,
        statusCode: 502,
        error: 'Paystack response did not contain an authorization URL.',
      };
    }

    return {
      success: true,
      statusCode: 200,
      authorizationUrl: data.data.authorization_url,
      callbackUrl,
    };
  } catch (err: any) {
    console.error('Paystack initialization error:', err);
    return {
      success: false,
      statusCode: 500,
      error: err?.message || 'An unexpected error occurred during payment initialization.',
    };
  }
}

