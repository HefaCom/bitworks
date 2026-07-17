// app/actions/paystack.ts
'use server';

interface InitializeParams {
  email: string;
  amountKsh: number;
  productId: string;
}

export async function initializePayment({ email, amountKsh, productId }: InitializeParams) {
  try {
    const secretKey = process.env.PAYSTACK_SECRET_KEY;

    if (!secretKey) {
      return { success: false, error: 'Paystack Secret Key is not configured on the server.' };
    }

    // Paystack amounts are in cents/subunit.
    // For KES, multiply amount by 100
    const amountSubunit = amountKsh * 100;

    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: amountSubunit,
        currency: 'KES',
        callback_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://bitworkske.com'}/shop/success?product_id=${productId}`,
        metadata: {
          productId,
          custom_fields: [
            {
              display_name: "Product ID",
              variable_name: "product_id",
              value: productId
            }
          ]
        },
      }),
    });

    const data = await response.json();
    
    if (!data.status) {
      return { success: false, error: data.message || 'Payment initialization failed.' };
    }

    if (!data.data || !data.data.authorization_url) {
      return { success: false, error: 'Paystack response did not contain an authorization URL.' };
    }

    return { success: true, authorizationUrl: data.data.authorization_url };
  } catch (err: any) {
    console.error('Paystack initialization error:', err);
    return { success: false, error: err.message || 'An unexpected error occurred during payment initialization.' };
  }
}
