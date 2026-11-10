// lib/order-fulfillment.ts
import { runQuery } from './cloudflare-db';
import {
  sendMail,
  getProductDeliveryEmailHtml,
  getProductDeliveryEmailText,
  getAdminOrderEmailHtml,
} from './mailer';
import {
  getProductSetupInstructions,
  getProductActionLabel,
  parseDeliverablesList,
} from './products-catalog';
import { resolveProductBySlugOrId } from './products-server';
import { getConfiguredSiteUrl } from './site-url';

export interface PaystackTransactionLike {
  reference: string;
  amount: number;
  currency?: string;
  status?: string;
  channel?: string;
  paid_at?: string;
  paidAt?: string;
  created_at?: string;
  createdAt?: string;
  customer?: {
    email?: string;
    first_name?: string | null;
    last_name?: string | null;
  };
  metadata?: unknown;
}

export interface FulfillOrderInput {
  paystackTx: PaystackTransactionLike;
  fallbackProductId?: string;
  siteUrl?: string;
  forceResend?: boolean;
}

export interface FulfillOrderResult {
  success: boolean;
  error?: string;
  statusCode?: number;
  alreadyReconciled?: boolean;
  order?: {
    reference: string;
    email: string;
    customerName?: string;
    amount: number;
    currency: string;
    channel: string;
    paidAt: string;
    status: string;
    productId: string;
  };
  product?: {
    name: string;
    slug: string;
    category: string;
    shortDescription: string;
    fileUrl: string;
    hasValidFileUrl: boolean;
    deliverables: string[];
    instructions: string;
    actionLabel: string;
  };
  delivery?: {
    emailSent: boolean;
    emailError?: string;
    recipientEmail: string;
    resent: boolean;
  };
}

const inFlightFulfillments = new Map<string, Promise<FulfillOrderResult>>();

function parseMetadataObject(rawMetadata: unknown): Record<string, any> {
  if (!rawMetadata) return {};
  if (typeof rawMetadata === 'object' && !Array.isArray(rawMetadata)) {
    return rawMetadata as Record<string, any>;
  }
  if (typeof rawMetadata === 'string') {
    try {
      const parsed = JSON.parse(rawMetadata);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {
      return {};
    }
  }
  return {};
}

export function extractMetadataProductId(rawMetadata: unknown, fallback?: string): string {
  const meta = parseMetadataObject(rawMetadata);

  const direct = meta.productId || meta.product_id;
  if (typeof direct === 'string' && direct.trim()) {
    return direct.trim();
  }

  if (Array.isArray(meta.custom_fields)) {
    const match = meta.custom_fields.find(
      (f: any) => f?.variable_name === 'product_id' || f?.display_name === 'Product ID'
    );
    if (match?.value && typeof match.value === 'string' && match.value.trim()) {
      return match.value.trim();
    }
  }

  return (fallback || '').trim();
}

function buildCustomerName(customer?: PaystackTransactionLike['customer']): string | undefined {
  if (!customer) return undefined;
  const parts = [customer.first_name, customer.last_name]
    .map((p) => (typeof p === 'string' ? p.trim() : ''))
    .filter(Boolean);
  return parts.length > 0 ? parts.join(' ') : undefined;
}

async function executeFulfillment({
  paystackTx,
  fallbackProductId,
  siteUrl,
  forceResend = false,
}: FulfillOrderInput): Promise<FulfillOrderResult> {
  const reference = (paystackTx?.reference || '').trim();
  const customerEmail = (paystackTx?.customer?.email || '').trim();

  if (!reference || !customerEmail) {
    return {
      success: false,
      statusCode: 400,
      error: 'Verified transaction is missing reference or customer email.',
    };
  }

  const resolvedSiteUrl = siteUrl || getConfiguredSiteUrl();
  const productId = extractMetadataProductId(paystackTx.metadata, fallbackProductId);
  const amountPaid = Number(paystackTx.amount || 0) / 100;
  const currency = (paystackTx.currency || 'KES').toUpperCase();
  const customerName = buildCustomerName(paystackTx.customer);
  const channel = paystackTx.channel || 'paystack';
  const paidAt =
    paystackTx.paid_at ||
    paystackTx.paidAt ||
    paystackTx.created_at ||
    paystackTx.createdAt ||
    new Date().toISOString();

  // Resolve product catalog/DB entry
  const resolvedProduct = productId
    ? await resolveProductBySlugOrId(productId, resolvedSiteUrl)
    : null;

  // Guard against underpayment / URL product_id tampering
  if (resolvedProduct && resolvedProduct.price > 0 && currency === 'KES') {
    if (amountPaid + 0.01 < resolvedProduct.price) {
      return {
        success: false,
        statusCode: 400,
        error: `Paid amount (KES ${amountPaid.toLocaleString()}) does not match product price (KES ${resolvedProduct.price.toLocaleString()}).`,
      };
    }
  }

  const productSlug = resolvedProduct?.slug || productId || 'digital-asset';
  const productName = resolvedProduct?.name || 'BitWorks Digital Product';
  const productCategory = resolvedProduct?.category || 'Digital Product';
  const productShortDescription = resolvedProduct?.shortDescription || '';
  const fileUrl = resolvedProduct?.fileUrl || '';
  const hasValidFileUrl = Boolean(resolvedProduct?.hasValidFileUrl && fileUrl);
  const deliverables =
    resolvedProduct?.deliverables || parseDeliverablesList(null, productCategory);
  const instructions =
    resolvedProduct?.instructions || getProductSetupInstructions(productCategory, fileUrl);
  const actionLabel =
    resolvedProduct?.actionLabel || getProductActionLabel(productCategory, fileUrl);

  // Check existing order for idempotency
  const existingOrderRes = await runQuery<any>('SELECT * FROM orders WHERE reference = ?', [
    reference,
  ]);
  const existingOrder =
    existingOrderRes.success && existingOrderRes.results.length > 0
      ? existingOrderRes.results[0]
      : null;

  const alreadyDelivered = existingOrder?.status === 'delivered';

  // Insert order record if it does not exist yet
  if (!existingOrder) {
    const dbInsertRes = await runQuery(
      `INSERT INTO orders (email, amount, product_id, reference, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [customerEmail, amountPaid, productSlug, reference, 'completed', paidAt]
    );
    if (!dbInsertRes.success) {
      console.error('Failed to log order to database:', dbInsertRes.error);
    }
  }

  const receiptUrlObj = new URL('/shop/success', resolvedSiteUrl);
  if (productSlug) receiptUrlObj.searchParams.set('product_id', productSlug);
  receiptUrlObj.searchParams.set('reference', reference);
  const receiptUrl = receiptUrlObj.toString();

  const shouldSendBuyerEmail = !alreadyDelivered || forceResend;
  const shouldSendAdminAlert = !existingOrder || (!alreadyDelivered && !forceResend);

  let emailDispatched = alreadyDelivered;
  let buyerEmailError: string | undefined;

  if (shouldSendBuyerEmail) {
    const deliveryOrderPayload = {
      email: customerEmail,
      customerName,
      amount: amountPaid,
      productName,
      productSlug,
      productCategory,
      reference,
      fileUrl,
      deliverables,
      instructions,
      actionLabel,
      channel,
      paidAt,
      siteUrl: resolvedSiteUrl,
      receiptUrl,
    };

    const deliveryHtml = getProductDeliveryEmailHtml(deliveryOrderPayload);
    const deliveryText = getProductDeliveryEmailText(deliveryOrderPayload);

    const emailRes = await sendMail({
      to: customerEmail,
      subject: `Your Digital Resource & Receipt: ${productName} (#${reference})`,
      html: deliveryHtml,
      text: deliveryText,
      fromName: 'BitWorks Digital Store',
    });

    emailDispatched = Boolean(emailRes.success);
    if (!emailRes.success) {
      buyerEmailError = emailRes.error || 'Unable to dispatch email at this time.';
      console.error('Failed to send product delivery email:', buyerEmailError);
    } else {
      // Mark delivered in database so subsequent webhook/redirect calls do not send duplicates
      const updateRes = await runQuery('UPDATE orders SET status = ? WHERE reference = ?', [
        'delivered',
        reference,
      ]);
      if (!updateRes.success) {
        console.warn('Could not update order status to delivered:', updateRes.error);
      }
    }
  }

  if (shouldSendAdminAlert) {
    const adminEmail = process.env.ADMIN_EMAIL || 'bitworkske@gmail.com';
    const adminOrderHtml = getAdminOrderEmailHtml({
      email: customerEmail,
      amount: amountPaid,
      productName,
      reference,
      siteUrl: resolvedSiteUrl,
      buyerEmailDispatched: emailDispatched,
      buyerEmailError,
      hasValidFileUrl,
    });

    const adminOrderRes = await sendMail({
      to: adminEmail,
      subject: `New Store Purchase: ${productName} (KES ${amountPaid.toLocaleString()})`,
      html: adminOrderHtml,
      fromName: 'BitWorks Store Telemetry',
    });

    if (!adminOrderRes.success) {
      console.error('Failed to send admin order alert:', adminOrderRes.error);
    }
  }

  return {
    success: true,
    alreadyReconciled: alreadyDelivered && !forceResend,
    order: {
      reference,
      email: customerEmail,
      customerName,
      amount: amountPaid,
      currency,
      channel,
      paidAt,
      status: emailDispatched ? 'delivered' : existingOrder?.status || 'completed',
      productId: productSlug,
    },
    product: {
      name: productName,
      slug: productSlug,
      category: productCategory,
      shortDescription: productShortDescription,
      fileUrl,
      hasValidFileUrl,
      deliverables,
      instructions,
      actionLabel,
    },
    delivery: {
      emailSent: emailDispatched,
      ...(buyerEmailError ? { emailError: buyerEmailError } : {}),
      recipientEmail: customerEmail,
      resent: Boolean(forceResend && emailDispatched),
    },
  };
}

export async function fulfillPaidOrder(input: FulfillOrderInput): Promise<FulfillOrderResult> {
  const reference = (input.paystackTx?.reference || '').trim();
  if (!reference || input.forceResend) {
    return executeFulfillment(input);
  }

  const existingPromise = inFlightFulfillments.get(reference);
  if (existingPromise) {
    return existingPromise;
  }

  const promise = executeFulfillment(input).finally(() => {
    inFlightFulfillments.delete(reference);
  });

  inFlightFulfillments.set(reference, promise);
  return promise;
}

