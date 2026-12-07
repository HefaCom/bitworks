import type { ErrorCode } from './types';

const PROVIDER_DISPLAY_MAP: Record<string, { short: string; full: string }> = {
  mpesa: { short: 'Daraja', full: 'Safaricom M-Pesa Daraja' },
  etims: { short: 'eTIMS', full: 'KRA eTIMS Tax API' },
  pesapal: { short: 'Pesapal', full: 'Pesapal Gateway v3' },
  flutterwave: { short: 'Flutterwave', full: 'Flutterwave Africa API' },
  paystack: { short: 'Paystack', full: 'Paystack Kenya API' },
  jenga: { short: 'Jenga API', full: 'Equity Jenga API' },
  africastalking: { short: "Africa's Talking", full: "Africa's Talking SMS / USSD / Airtime" },
};

export function cleanSyntheticVariantText(text: string): string {
  if (!text) return '';
  return text
    .replace(/\s*\(Sub-variant\s+\d+\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function getProviderMeta(providerId: string): { short: string; full: string } {
  const key = (providerId || '').toLowerCase();
  return PROVIDER_DISPLAY_MAP[key] || { short: providerId.toUpperCase(), full: providerId.toUpperCase() };
}

export function extractErrorHeadlineParts(error: ErrorCode): {
  titlePrefix: string;
  titleAccent: string;
} {
  const provider = getProviderMeta(error.providerId);
  const cleanedH1 = cleanSyntheticVariantText(error.h1);
  const parenMatch = cleanedH1.match(/\(([^)]+)\)/);
  const issueLabel = parenMatch?.[1]?.trim() || cleanedH1.replace(/\s*Troubleshooting$/i, '').trim();

  return {
    titlePrefix: `${provider.short} Error ${error.errorCode}:`,
    titleAccent: issueLabel,
  };
}

export function formatRetryPolicy(error: ErrorCode): {
  badge: string;
  isRetryable: boolean;
  httpHint: string;
  guidance: string;
  steps: { phase: string; label: string; detail: string }[];
} {
  if (error.retryable) {
    return {
      badge: 'Auto-Retryable Exception',
      isRetryable: true,
      httpHint: 'Transient Timeout / Upstream 5xx / Temporary Lock',
      guidance:
        cleanSyntheticVariantText(error.backoffStrategy) ||
        'Apply exponential backoff starting at 2s with jitter (maximum 3 automated retries) paired with idempotency keys.',
      steps: [
        {
          phase: '01 / CATCH',
          label: 'Log Correlation ID & Classify',
          detail: `Intercept ${error.literalString} and capture MerchantRequestID / CheckoutRequestID before returning an order timeout.`,
        },
        {
          phase: '02 / BACKOFF',
          label: 'Queue Jittered Retry (Max 3x)',
          detail: 'Dispatch queued retry at 2s → 4s → 8s intervals with random jitter so gateway concurrency spikes do not cascade.',
        },
        {
          phase: '03 / RECONCILE',
          label: 'Run Status Query Before Double-Debit',
          detail: 'Always poll transaction status verification before marking a customer payment failed or prompting a fresh STK Push.',
        },
      ],
    };
  }

  return {
    badge: 'Terminal · Fix Request First',
    isRetryable: false,
    httpHint: '4xx Payload Schema / Auth Credential / Validation Rejection',
    guidance:
      'Do not run automated retry loops. Fix the malformed payload, invalid credential, or rejected request parameter before issuing a new call.',
    steps: [
      {
        phase: '01 / HALT LOOP',
        label: 'Abort Immediate Retries',
        detail: `${error.literalString} indicates a structural request or credential rejection — blind retries risk WAF rate-limits without succeeding.`,
      },
      {
        phase: '02 / INSPECT',
        label: 'Validate Payload & Credentials',
        detail: 'Inspect serialized JSON fields, consumer token scope, certificate encryption, and phone formatting against sandbox schemas.',
      },
      {
        phase: '03 / DEAD-LETTER',
        label: 'Route to Admin Alert Queue',
        detail: 'Surface clear recovery messaging to the user session while flagging raw request/response context in engineering logs.',
      },
    ],
  };
}

export interface ErrorDirectoryEntry {
  slug: string;
  providerId: string;
  errorCode: string;
  literalString: string;
  lastVerified: string;
  retryable: boolean;
  titlePrefix: string;
  titleAccent: string;
  meaning: string;
}

export function cleanErrorNarrative(text: string, retryable: boolean): string {
  const base = cleanSyntheticVariantText(text);
  if (retryable) return base;

  return base
    .replace(
      /Apply automated retries with exponential backoff for transient network issues\./gi,
      'Halt automated retry loops for this terminal fault and correct the rejected request schema, header, or credential before re-submitting.'
    )
    .replace(
      /Yes,\s*if the error is caused by transient telco latency,\s*automatic retries with exponential backoff are recommended\./gi,
      'No. Do not run automated retry loops on this terminal fault — validate and fix the rejected payload or credential before sending a new call.'
    );
}

export function toErrorDirectoryEntry(error: ErrorCode): ErrorDirectoryEntry {
  const { titlePrefix, titleAccent } = extractErrorHeadlineParts(error);
  return {
    slug: error.slug,
    providerId: error.providerId,
    errorCode: error.errorCode,
    literalString: error.literalString,
    lastVerified: error.lastVerified,
    retryable: error.retryable,
    titlePrefix,
    titleAccent,
    meaning: cleanSyntheticVariantText(error.meaning),
  };
}

export function cleanMetaDescription(error: ErrorCode): string {
  const cleaned = cleanSyntheticVariantText(error.metaDescription);
  if (/\s+and\.?$/i.test(cleaned)) {
    return cleaned.replace(/\s+and\.?$/i, ' & production TypeScript/Node recovery steps.');
  }
  return cleaned;
}
