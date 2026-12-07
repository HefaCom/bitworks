import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import { errorCodes } from '@/data/errors';
import DarajaErrorDecoderClient, { type DecoderEntry } from './DarajaErrorDecoderClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/daraja-error-decoder',
  title: 'Daraja Error Decoder: Fix M-Pesa API Errors | BitWorks',
  description:
    'Search any Safaricom Daraja HTTP error, ResultCode, or SOAP code to see exact root causes and code fixes. Rescue stuck M-Pesa go-live in 3–5 days.',
});

const DARAJA_FAQS: FaqEntry[] = [
  {
    q: 'Why does Daraja return 404.001.03 Invalid Access Token right after generating OAuth tokens?',
    a: 'Most often your application either targets the Sandbox OAuth URL with Production Consumer Keys (or vice-versa), leaves Basic Auth encoding trailing newlines in the header, or caches stale tokens across multiple server instances after key rotation.',
  },
  {
    q: 'How do I fix Bad Request - Invalid SecurityCredential in B2C or Transaction Status calls?',
    a: 'Ensure you encrypt the active Initiator Password (not your portal user login password) using RSA/ECB/PKCS1Padding against the exact Safaricom ProductionCertificate.cer or SandboxCertificate.cer public key, then Base64-encode the cipher bytes.',
  },
  {
    q: 'What causes ResultCode 1037 DS timeout user cannot be reached during STK Push?',
    a: 'ResultCode 1037 occurs when the customer’s phone SIM Toolkit cannot receive the push USSD dialog — commonly because the handset is offline, on an older SIM needing an upgrade, inside an active voice call, or missing a cached SIM Toolkit menu session.',
  },
  {
    q: 'Should my code retry on ResultCode 1032 or treat it as final cancellation?',
    a: 'Treat ResultCode 1032 as a final user cancellation for that specific CheckoutRequestID. Never auto-retry blindly in a background cron loop or you will spam the customer’s phone; instead mark the invoice Pending/Cancelled and show a manual "Retry Payment" or Paybill fallback in the UI.',
  },
  {
    q: 'When should a team book BitWorks’ 3–5 day Daraja Go-Live Support sprint?',
    a: 'If you have spent more than 48 hours stuck in Safaricom UAT/Go-Live verification, seeing unexplained HTTP 400/500 gateway errors, or losing un-reconciled STK callbacks in production, our senior backend engineers resolve and harden the integration in 3–5 business days.',
  },
];

const CURATED_DARAJA_ENTRIES: DecoderEntry[] = [
  {
    code: '400.002.02',
    providerId: 'mpesa',
    name: 'Bad Request - Invalid Request / Timestamp',
    category: 'HTTP Request Validation',
    meaning: 'A mandatory field such as Timestamp, Password, BusinessShortCode, or PhoneNumber violates Daraja schema rules.',
    causes: [
      'Server clock drifted from Africa/Nairobi (UTC+3) by more than 5 minutes.',
      'PhoneNumber formatted as 07XX instead of 2547XXXXXXXX.',
      'Base64 STK Password encoded without concatenating Shortcode + Passkey + Timestamp.',
    ],
    fix: `// Exact East Africa Time stamp (Node/TS)\nconst timestamp = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Nairobi', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()).replace(/\\D/g, '');`,
    retryable: false,
    deepLink: '/errors/mpesa-1003',
  },
  {
    code: '404.001.03',
    providerId: 'mpesa',
    name: 'Invalid Access Token',
    category: 'OAuth / Gateway Auth',
    meaning: 'The Bearer token sent in the Authorization header is malformed, expired (TTL 3599s), or generated from the wrong environment.',
    causes: [
      'Sending sandbox Bearer token against https://api.safaricom.co.ke production base URL.',
      'Caching OAuth access_token longer than 3,500 seconds without proactive refresh.',
    ],
    fix: `// Refresh OAuth token safely with 3000s Redis TTL\nGET https://api.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials\nAuthorization: Basic base64(CONSUMER_KEY + ":" + CONSUMER_SECRET)`,
    retryable: true,
    deepLink: '/errors/mpesa-1002',
  },
  {
    code: '500.001.1001',
    providerId: 'mpesa',
    name: 'Internal Gateway Timeout / System Unavailable',
    category: 'Safaricom Gateway Error',
    meaning: 'Safaricom’s core payment gateway timed out before returning a synchronous response.',
    causes: [
      'Peak-hour Safaricom gateway congestion or upstream telco maintenance window.',
      'HTTP client timeout set too aggressively (< 10 seconds) for STK/B2C calls.',
    ],
    fix: `// Set HTTP timeout >= 25s and trigger STK Query on 5xx instead of re-charging blindly\nawait retryWithBackoff(() => stkQuery(checkoutRequestId), [3000, 6000, 12000]);`,
    retryable: true,
  },
  {
    code: '1032',
    providerId: 'mpesa',
    name: 'Request Cancelled by User',
    category: 'STK Push ResultCode',
    meaning: 'The subscriber tapped Cancel on the USSD STK prompt or closed the PIN dialog.',
    causes: [
      'Subscriber changed mind or tapped Cancel intentionally.',
      'Wrong PIN entry window abandoned before confirmation.',
    ],
    fix: `// Mark attempt CANCELLED; never loop background retries without user click\nif (callback.ResultCode === 1032) { await markAttemptCancelled(callback.CheckoutRequestID); }`,
    retryable: false,
    deepLink: '/errors/mpesa-1032',
  },
  {
    code: '1037',
    providerId: 'mpesa',
    name: 'DS Timeout — User Cannot Be Reached',
    category: 'STK Push ResultCode',
    meaning: 'Safaricom dispatched the push message, but the subscriber’s SIM toolkit did not respond within the timeout window.',
    causes: [
      'Phone switched off, out of GSM coverage, or SIM Toolkit locked.',
      'Older SIM card needing SIM update / active phone call blocking USSD.',
    ],
    fix: `// Surface fallback manual Paybill instructions immediately when callback returns 1037\nreturn { status: 'SIM_UNREACHABLE', fallback: 'Pay via Paybill 522522 Account INV-1042' };`,
    retryable: true,
  },
  {
    code: '2001',
    providerId: 'mpesa',
    name: 'Invalid Initiator Information / SecurityCredential',
    category: 'B2C / Query Auth Error',
    meaning: 'The InitiatorName or encrypted SecurityCredential failed validation on the M-Pesa portal.',
    causes: [
      'Initiator operator password expired (90-day rotation policy) or wrong RSA cert used.',
      'Operator lacks Business API / B2C Initiator permissions in Org Portal.',
    ],
    fix: `// Encrypt InitiatorPassword with Safaricom ProductionCertificate.cer (RSA PKCS#1 v1.5)\ncrypto.publicEncrypt({ key: prodCertPem, padding: crypto.constants.RSA_PKCS1_PADDING }, Buffer.from(initiatorPass)).toString('base64');`,
    retryable: false,
    deepLink: '/errors/mpesa-2001',
  },
  {
    code: '2006',
    providerId: 'mpesa',
    name: 'Insufficient Balance in Utility / Working Account',
    category: 'B2C Disbursements',
    meaning: 'Your M-Pesa organization Utility Account lacks enough prefunded float for the principal plus B2C fee.',
    causes: [
      'Funds sit in MMF/Working Account rather than the Utility Account used by B2C API.',
      'Batch stipend queue exceeded remaining live float balance.',
    ],
    fix: `// Alert finance ops and pause remaining B2C payout queue safely\nif (resultCode === 2006) { await pauseBatchAndNotifyFinance('Utility float exhausted'); }`,
    retryable: false,
  },
  {
    code: '1',
    providerId: 'mpesa',
    name: 'Insufficient Funds in Subscriber Wallet',
    category: 'STK Push ResultCode',
    meaning: 'The customer’s M-Pesa wallet balance cannot cover the requested amount plus statutory tariff.',
    causes: ['Customer attempted checkout exceeding available M-Pesa balance or Fuliza limit.'],
    fix: `// Inform user politely without logging an internal server error\nreturn { status: 'INSUFFICIENT_FUNDS', message: 'Check M-Pesa balance or split deposit.' };`,
    retryable: false,
  },
  {
    code: '1025',
    providerId: 'mpesa',
    name: 'Unable to Lock Subscriber / Duplicate Concurrent STK Push',
    category: 'STK Push ResultCode',
    meaning: 'An active M-Pesa transaction lock already exists on that phone number or gateway burst exceeded limits.',
    causes: [
      'User double-tapped "Pay Now" triggering two simultaneous STK Push calls.',
      'Previous USSD prompt on handset not yet cleared.',
    ],
    fix: `// Enforce per-order idempotency lock (35s cooldown) before sending STK Push\nconst lockKey = \`stk-lock:\${orderId}:\${msisdn}\`;`,
    retryable: true,
  },
  {
    code: '400.003.01',
    providerId: 'mpesa',
    name: 'Invalid Access Token Scope / Unsubscribed API Product',
    category: 'Portal & Certificate Config',
    meaning: 'The Daraja app consumer key lacks product approval for the API being called (e.g., B2C or Pull Transactions).',
    causes: [
      'App created in Daraja 2.0/3.0 portal only ticked Lipa Na M-Pesa Sandbox, missing B2C or C2B product.',
    ],
    fix: `// Open developer.safaricom.co.ke -> My Apps -> Edit App -> Enable missing API product & re-verify Go-Live.`,
    retryable: false,
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'BitWorks Safaricom Daraja Error Decoder',
      url: 'https://www.bitworkske.com/tools/daraja-error-decoder',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'KES',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.bitworkske.com/tools' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Daraja Error Decoder',
          item: 'https://www.bitworkske.com/tools/daraja-error-decoder',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: DARAJA_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function DarajaErrorDecoderPage() {
  const curatedCodes = new Set(CURATED_DARAJA_ENTRIES.map((c) => `${c.providerId}:${c.code}`));

  const mappedDataset: DecoderEntry[] = errorCodes
    .filter((e) => !curatedCodes.has(`${e.providerId}:${e.errorCode}`))
    .map((e) => ({
      code: e.errorCode,
      providerId: e.providerId,
      name: e.title.replace(/^[^:]+:\s*/, ''),
      category: e.providerId.toUpperCase(),
      meaning: e.meaning,
      causes: e.triggers,
      fix: e.codeFixSnippet || e.resolutionSteps.join(' '),
      retryable: e.retryable,
      deepLink: `/errors/${e.providerId}/${e.errorCode}`,
    }));

  const entries = [...CURATED_DARAJA_ENTRIES, ...mappedDataset];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DarajaErrorDecoderClient
        entries={entries}
        topKillers={CURATED_DARAJA_ENTRIES}
        faqs={DARAJA_FAQS}
      />
    </>
  );
}
