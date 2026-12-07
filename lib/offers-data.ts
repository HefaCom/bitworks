import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export interface OfferTimelineStep {
  phase: string;
  title: string;
  detail: string;
}

export interface OfferLinkRef {
  label: string;
  href: string;
}

export interface ProductizedOffer {
  slug: string;
  segment: 'Kenya SME' | 'NGO & M&E' | 'Vertical Turnkey';
  categoryTag: string;
  title: string;
  metaDescription: string;
  h1: string;
  accentWord: string;
  subtitle: string;
  kesPrice: string;
  usdPrice: string;
  timeline: string;
  quoteParam: string;
  included: string[];
  excluded: string[];
  milestones: OfferTimelineStep[];
  architectureTitle: string;
  architectureSummary: string;
  architecturePoints: { label: string; detail: string }[];
  noticeBanner?: string;
  secondaryCta: OfferLinkRef;
  relatedLinks: OfferLinkRef[];
  faqs: FaqEntry[];
}

export const PRODUCTIZED_OFFERS: ProductizedOffer[] = [
  {
    slug: 'mpesa-stk-push-14-days',
    segment: 'Kenya SME',
    categoryTag: 'M-Pesa Sprint · Fixed Price',
    title: 'M-Pesa STK Push Integration Live in 14 Days | BitWorks',
    metaDescription:
      'Fixed-price M-Pesa STK Push integration in Kenya. Sandbox build, Safaricom go-live tests, callback verification, and automatic order updates in 14 days.',
    h1: 'M-Pesa STK Push Integration: Fixed Price, Live in',
    accentWord: '14 Days',
    subtitle:
      'Ship production Safaricom Lipa Na M-Pesa Online checkout in Next.js, Laravel, Django, WooCommerce, or mobile apps—complete with callback recovery and Safaricom go-live test verification.',
    kesPrice: 'KES 65,000 – 95,000',
    usdPrice: '$500 – $730',
    timeline: '14 Calendar Days',
    quoteParam: 'stk-push-14d',
    included: [
      'Daraja OAuth 2.0 token caching + Kenya UTC+3 Timestamp encryption',
      'Express STK Push checkout prompt + ResultCode handling (1032, 1037, 1, 1025)',
      'Idempotent HTTPS callback endpoint indexed by MpesaReceiptNumber',
      'Automated Transaction Status / STK Query polling fallback if callbacks time out',
      'Safaricom Daraja Production verification & KES 1 live test sign-off',
      '30-day post-launch warranty against payment state regressions',
    ],
    excluded: [
      'Multi-recipient B2C payouts or multi-branch wallet split accounting',
      'Safaricom Paybill/Till registration fees or corporate M-Pesa portal paperwork',
      'Full e-commerce storefront theme rebuilds (covered under Website packages)',
    ],
    milestones: [
      {
        phase: 'Days 1–3',
        title: 'Daraja Portal & OAuth Foundation',
        detail: 'Verify active Paybill or Buy Goods Till credentials, HTTPS callback endpoints, and encrypted passkey setup.',
      },
      {
        phase: 'Days 4–8',
        title: 'STK Push & STK Query Fallback',
        detail: 'Build checkout trigger, async webhook receiver, database receipt lock, and STK Query retry queue.',
      },
      {
        phase: 'Days 9–12',
        title: 'ResultCode UX & Daraja QA',
        detail: 'Test user cancel (1032), insufficient balance (1), SIM timeout (1037), and duplicate click locks.',
      },
      {
        phase: 'Days 13–14',
        title: 'Production Cutover & Handover',
        detail: 'Switch live shortcodes, run KES 1 production test payment, verify instant receipt update, and hand over.',
      },
    ],
    architectureTitle: 'Zero-Lost-Order STK Callback Sequence',
    architectureSummary:
      'Checkout -> POST /stkpush -> Safaricom Daraja -> Async Callback -> Fallback POST /stkquery. Every receipt is locked by CheckoutRequestID before updating inventory or invoices.',
    architecturePoints: [
      {
        label: 'ResultCode 1032 (User Cancelled)',
        detail: 'Cleanly marks payment cancelled without spamming retries and offers 1-click Paybill fallback.',
      },
      {
        label: 'ResultCode 1037 (DS Timeout)',
        detail: 'Notifies shopper of SIM Toolkit delay and schedules automatic STK Query verification after 45s.',
      },
      {
        label: 'Prerequisites Required',
        detail: 'Active Business Till or Paybill, M-Pesa Business Portal Administrator login, and HTTPS domain.',
      },
    ],
    secondaryCta: { label: 'Check Daraja Errors Tool', href: '/tools/daraja-error-decoder' },
    relatedLinks: [
      { label: 'M-Pesa Integration Services Kenya', href: '/services/mpesa-integration-kenya' },
      { label: 'Daraja Go-Live Rescue (3–5 Days)', href: '/offers/daraja-go-live-support' },
      { label: 'Compare STK Push vs C2B', href: '/compare/stk-push-vs-c2b' },
      { label: 'M-Pesa Integration Pricing', href: '/pricing/mpesa-integration' },
      { label: 'Daraja Error Decoder', href: '/tools/daraja-error-decoder' },
    ],
    faqs: [
      {
        q: 'Do I need a Paybill or Buy Goods Till before starting this 14-day sprint?',
        a: 'Yes. Safaricom requires an active registered business Till or Paybill linked to an M-Pesa Business Administrator portal profile to issue live Daraja API credentials.',
      },
      {
        q: 'What happens if a customer closes the STK prompt without entering their PIN (ResultCode 1032)?',
        a: 'Our webhook logs ResultCode 1032 cleanly as a user cancellation, displays an instant "Retry M-Pesa Prompt" action in your checkout, and surfaces your manual Paybill details without leaving hanging ghost orders.',
      },
      {
        q: 'How do you ensure a payment is never lost if Safaricom’s callback times out?',
        a: 'Even if your callback webhook drops during network congestion, our scheduled STK Query fallback polls Safaricom using CheckoutRequestID 45 seconds later and reconciles confirmed receipts automatically.',
      },
      {
        q: 'Is 14 days realistic if we do not yet have Daraja Production approval?',
        a: 'Safaricom’s developer portal approval typically takes 24–72 business hours once OTP test cases pass. Because we run sandbox QA early and prepare clean go-live payloads, the 14-day timeline covers engineering and standard approval turnaround.',
      },
      {
        q: 'Can you integrate STK Push into an existing Laravel or WooCommerce site without downtime?',
        a: 'Yes. We isolate checkout updates inside staging middleware and deploy during off-peak East Africa hours with instant rollback protection.',
      },
    ],
  },
  {
    slug: 'daraja-go-live-support',
    segment: 'Kenya SME',
    categoryTag: 'Emergency Unblock · 3–5 Days',
    title: 'Daraja Go-Live Support: Pass Safaricom Review | BitWorks',
    metaDescription:
      'Stuck in Safaricom Daraja sandbox? We fix test-case rejections, Initiator Security Credentials, OTP linking, and go live in 3–5 business days.',
    h1: 'Daraja Go-Live Support: Get Your M-Pesa API',
    accentWord: 'Approved Fast',
    subtitle:
      'Unblock stalled Daraja 2.0 / 3.0 Go-Live applications, failing SecurityCredential encryption, and silent production HTTP 400/500 errors in 3–5 business days.',
    kesPrice: 'KES 35,000 – 65,000',
    usdPrice: '$270 – $500',
    timeline: '3–5 Business Days',
    quoteParam: 'daraja-golive',
    included: [
      'Complete audit of failing Daraja payload, headers, and Timestamp timezone alignment',
      'Safaricom Organization Portal role setup & Shortcode Owner OTP linking checklist',
      'RSA PKCS#1 production `.cer` SecurityCredential generation script for B2C/Status APIs',
      'Callback HTTPS TLS 1.2+ header, nginx timeout, and HTTP 200 acknowledgement fix',
      'Live KES 1–10 production verification smoke test across STK / C2B / B2C endpoints',
    ],
    excluded: [
      'Building net-new checkout storefronts or multi-tenant ledger software',
      'Safaricom legal KYC resolution for suspended or unverified commercial shortcodes',
    ],
    milestones: [
      {
        phase: 'Day 1',
        title: 'Payload & Portal Rejections Audit',
        detail: 'Pinpoint exact rejection triggers across Daraja Portal, Shortcode Owner vs Organization Admin roles, and HTTP logs.',
      },
      {
        phase: 'Days 2–3',
        title: 'Certificate Encryption & Callback Fixes',
        detail: 'Patch Sandbox vs Production `.cer` encryption keys, timezone drift (`400.002.02`), and callback retry safety.',
      },
      {
        phase: 'Days 4–5',
        title: 'Go-Live Test Cases & Smoke Cutover',
        detail: 'Pass Daraja verification checklist, execute live KES 1–10 production test, and confirm settlement receipt.',
      },
    ],
    architectureTitle: 'Top 6 Reasons Daraja Go-Live Applications Fail',
    architectureSummary:
      'Most go-live delays happen outside business logic—mismatching Sandbox vs Production public certificates or attempting Shortcode OTP verification with a non-Business-Administrator login.',
    architecturePoints: [
      {
        label: 'Sandbox vs Production .cer Key Mismatch',
        detail: 'Using SandboxCertificate.cer to encrypt B2C Initiator passwords causes immediate `2001` rejection in production.',
      },
      {
        label: 'Non-200 Callback Responses',
        detail: 'Redirecting HTTP callbacks or throwing CSRF 419/302 responses breaks Safaricom validation registration.',
      },
      {
        label: '400.002.02 & 500.001.1001 Handling',
        detail: 'Look up exact error signatures inside BitWorks Daraja Error Decoder before re-submitting test cases.',
      },
    ],
    secondaryCta: { label: 'Open Daraja Error Decoder', href: '/tools/daraja-error-decoder' },
    relatedLinks: [
      { label: 'Daraja Error Decoder Tool', href: '/tools/daraja-error-decoder' },
      { label: 'M-Pesa STK Push in 14 Days', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'Automated Paybill Reconciliation', href: '/offers/mpesa-paybill-reconciliation' },
      { label: 'M-Pesa Integration Services', href: '/services/mpesa-integration-kenya' },
    ],
    faqs: [
      {
        q: 'Why is my Daraja app stuck on "Under Review" or rejected during Go-Live?',
        a: 'Common culprits include unfinished mandatory simulator test cases, linking the wrong Business Administrator OTP phone number, or selecting unsubscribed API products in the portal.',
      },
      {
        q: 'Can you help if our previous freelance developer left mid-integration?',
        a: 'Yes. We frequently audit existing Git repositories, replace fragile hardcoded keys, document the live webhook configuration, and complete the Safaricom go-live push cleanly.',
      },
      {
        q: 'What do you need from our Safaricom M-Pesa Business Portal to trigger OTP approval?',
        a: 'Your designated Business Administrator must approve the live OTP prompt on their registered Safaricom portal phone during a 15-minute screen-share session—you never hand over portal passwords.',
      },
      {
        q: 'Do we need a dedicated SSL certificate on our callback server?',
        a: 'Yes. Safaricom Production Daraja requires a valid TLS 1.2+ HTTPS endpoint returning HTTP 200 without self-signed certificates or Cloudflare challenge pages blocking POST webhooks.',
      },
      {
        q: 'What happens if our code still fails after production credentials are issued?',
        a: 'Every rescue sprint includes a mandatory live production transaction test of KES 1–10 before sign-off plus 14 days of warranty on the touched webhook and auth modules.',
      },
    ],
  },
  {
    slug: 'mpesa-paybill-reconciliation',
    segment: 'Kenya SME',
    categoryTag: 'Finance Automation · 2–3 Weeks',
    title: 'Paybill & Till Reconciliation Software Kenya | BitWorks',
    metaDescription:
      'Stop matching M-Pesa SMS receipts in Excel. Automated C2B Paybill & Till reconciliation matched to invoices, ERP, and SACCO member accounts.',
    h1: 'Automated Paybill & Till Reconciliation',
    accentWord: 'Software',
    subtitle:
      'Eliminate manual CSV matching and fake-SMS reception fraud. Match Safaricom C2B callbacks straight to customer invoices, tenant ledgers, school fee balances, or QuickBooks/Odoo.',
    kesPrice: 'KES 160,000 – 280,000',
    usdPrice: '$1,230 – $2,150',
    timeline: '2–3 Weeks (+1 Wk ERP Connector)',
    quoteParam: 'paybill-recon',
    included: [
      'C2B RegisterURL + Validation/Confirmation HTTPS microservice',
      'TransID (MpesaReceiptNumber) database unique constraint preventing double-crediting',
      'Fuzzy BillRefNumber matcher handling spaces, dashes, missing leading zeros, and 07 vs +254 phones',
      'Unmatched Suspense Queue dashboard allowing 1-click manual invoice assignment',
      'Safaricom Pull Transactions API / M-Pesa statement CSV fallback importer',
      'Optional ERP / Accounting Connector (QuickBooks Online, Xero, Odoo, ERPNext: +KES 90k–180k)',
    ],
    excluded: [
      'Rewriting third-party desktop accounting ERPs from scratch',
      'Historical audit reconstruction beyond exported CSV ledger imports',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'C2B Webhook & Ledger Schema',
        detail: 'Deploy immutable payment receipt log with TransID deduplication and Pull Transactions API recovery job.',
      },
      {
        phase: 'Week 2',
        title: 'Fuzzy Matcher & Suspense Resolution UI',
        detail: 'Build invoice/member/unit matching rules plus split partial-payment allocation and Suspense Queue review.',
      },
      {
        phase: 'Week 3',
        title: 'ERP Sync & Audit Reporting',
        detail: 'Connect QuickBooks/Odoo/custom ERP APIs, produce KRA-ready reconciliation CSVs, and verify live Paybill cutover.',
      },
    ],
    architectureTitle: 'Zero-Leakage Suspense Resolution & Edge-Case Handling',
    architectureSummary:
      'C2B Confirmation -> Immutable Receipt Vault -> Fuzzy Account-Ref Matcher -> Split/Invoice Credit -> Unmatched Suspense Queue & Nightly Pull-Transactions Backfill.',
    architecturePoints: [
      {
        label: 'Typo & Phone Normalization',
        detail: 'Normalizes `INV 104`, `inv-104`, and `+2547...` vs `07...` automatically before dropping into Suspense.',
      },
      {
        label: 'Partial & Over-Payment Split Rules',
        detail: 'Applies partial payments sequentially to oldest unpaid invoices and holds excess balances as customer credit.',
      },
      {
        label: 'Webhook Outage Backfill',
        detail: 'Scheduled Safaricom Pull-Transactions check catches receipts missed during third-party hosting maintenance.',
      },
    ],
    secondaryCta: { label: 'Read Penta-O SACCO Case Study', href: '/case-studies/penta-o-sacco-core-banking' },
    relatedLinks: [
      { label: 'M-Pesa Integration Services', href: '/services/mpesa-integration-kenya' },
      { label: 'M-Pesa STK Push 14-Day Sprint', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'Compare Buy Goods Till vs Paybill', href: '/compare/buy-goods-till-vs-paybill' },
      { label: 'Penta-O SACCO Core Banking Case', href: '/case-studies/penta-o-sacco-core-banking' },
      { label: 'M-Pesa Integration Pricing', href: '/pricing/mpesa-integration' },
    ],
    faqs: [
      {
        q: 'What happens when a customer misspells their invoice or admission number in the Paybill Account field?',
        a: 'First our fuzzy parser strips spaces, hyphens, and leading phone-code differences to auto-match obvious typos. Any truly ambiguous payment lands cleanly in the Suspense Queue dashboard so finance clicks once to allocate without losing cash tracking.',
      },
      {
        q: 'Can the system reconcile historical transactions if our server went offline overnight?',
        a: 'Yes. Alongside live C2B webhooks, we integrate a scheduled Pull Transactions API sync and manual M-Pesa portal CSV importer so zero transactions ever vanish during server reboots.',
      },
      {
        q: 'Does this work with both Buy Goods Till numbers and Paybill shortcodes?',
        a: 'Yes. Paybill enables direct Account Number matching automatically, while Buy Goods Till supports MSISDN phone matching plus instant Till receipt verification.',
      },
      {
        q: 'Can we export audited schedules for KRA eTIMS or external auditors?',
        a: 'Every matched payment preserves the Safaricom TransID, sender MSISDN, timestamp, invoice ID, and reconciler audit log ready for Excel or eTIMS posting.',
      },
      {
        q: 'How does automated reconciliation prevent fake SMS receipt fraud at reception desks?',
        a: 'Reception or delivery staff check real-time dashboard confirmation authenticated straight from Safaricom’s server rather than reading editable SMS text on a customer’s phone.',
      },
    ],
  },
  {
    slug: 'etims-integration-sprint',
    segment: 'Kenya SME',
    categoryTag: 'Tax Fiscalization · 2–3 Weeks',
    title: 'KRA eTIMS Integration Sprint for POS & ERP | BitWorks',
    metaDescription:
      'Integrate KRA eTIMS OSCU or VSCU directly into your POS, SaaS, or ERP. Fiscal QR receipts, credit notes, tax types, and offline queue in 2–3 weeks.',
    h1: 'KRA eTIMS Integration Sprint for POS, SaaS &',
    accentWord: 'ERP Systems',
    subtitle:
      'Stop re-typing invoices twice onto the KRA portal. Embed direct eTIMS OSCU cloud API or VSCU local fiscal signing, credit notes, and verifiable QR code receipts directly inside your checkout flow.',
    kesPrice: 'KES 180,000 – 340,000',
    usdPrice: '$1,385 – $2,615',
    timeline: '2–3 Weeks (Multi-Branch ERP 4–6 Wks)',
    quoteParam: 'etims-sprint',
    included: [
      'KRA eTIMS OSCU cloud endpoint integration or VSCU jar/service middleware setup',
      'Client & device initialization (initOsdcInfo), branch codes, and sequential invcNo locking',
      'UNSPSC item classification mapping + Tax Types A/B/C/D/E calculation verification',
      'Automated Sales Invoices, Credit Notes referencing original cuInvoiceNo, and QR receipt block',
      'Offline fiscal retry queue preventing POS checkout freeze when KRA servers drop',
      'Multi-Branch ERP + Stock Sync option available (KES 350k–650k · 4–6 weeks)',
    ],
    excluded: [
      'KRA business PIN portal onboarding applications or tax-exempt item advisory (confirm with your CPA)',
      'Third-party VSCU hardware appliances if your setup mandates certified hardware fiscal devices',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'OSCU/VSCU Architecture & Tax Mapping',
        detail: 'Initialize KRA sandbox device, audit SKU tax categories (A–E), and lock invoice numbering sequences.',
      },
      {
        phase: 'Week 2',
        title: 'Signing Middleware & Offline Queue',
        detail: 'Build saveSales, credit note handlers, QR signature generators, and local dead-letter queue retries.',
      },
      {
        phase: 'Week 3',
        title: 'KRA UAT Verification & POS Cutover',
        detail: 'Validate test receipts in KRA portal, verify thermal/PDF QR scannability, and promote to production.',
      },
    ],
    architectureTitle: 'POS Checkout -> Offline Fiscal Queue -> eTIMS OSCU/VSCU -> QR Receipt',
    architectureSummary:
      'Resilient fiscalization decouples instant till checkout from synchronous government API latency while enforcing atomic `invcNo` sequence integrity across concurrent cashiers.',
    architecturePoints: [
      {
        label: 'OSCU vs VSCU Clarity',
        detail: 'OSCU suits cloud SaaS & centralized ERPs; VSCU runs a local controller for unstable retail branch links.',
      },
      {
        label: 'Sequential invcNo Locking',
        detail: 'Prevents multi-register collisions (`invcNo` duplicate rejections) under busy supermarket or SaaS load.',
      },
      {
        label: 'Honest Scope Note',
        detail: 'BitWorks engineers technical eTIMS API pipelines; consult a certified Kenyan CPA for statutory tax advice.',
      },
    ],
    secondaryCta: { label: 'Compare eTIMS VSCU vs OSCU', href: '/compare/etims-vscu-vs-oscu' },
    relatedLinks: [
      { label: '5-Day eTIMS Readiness Audit', href: '/offers/etims-readiness-audit' },
      { label: 'Compare eTIMS VSCU vs OSCU', href: '/compare/etims-vscu-vs-oscu' },
      { label: 'eTIMS Integration Pricing', href: '/pricing/etims-integration' },
      { label: 'Kenya POS + eTIMS Turnkey Package', href: '/offers/pos-etims-package' },
    ],
    faqs: [
      {
        q: 'Should our business integrate KRA eTIMS via OSCU or VSCU?',
        a: 'Cloud SaaS platforms, B2B ERPs, and online e-commerce websites generally prefer OSCU (cloud API-to-API). Multi-counter retail stores in patchy internet zones benefit from VSCU running locally for uninterrupted till receipts.',
      },
      {
        q: 'How long does KRA eTIMS onboarding and API sandbox approval take?',
        a: 'Once your business files the eTIMS integration request on iTax / KRA eTIMS portal, developer sandbox provisioning typically clears in 3–7 business days while engineering proceeds in parallel.',
      },
      {
        q: 'What happens if our internet drops while printing customer receipts at the till?',
        a: 'Our middleware queues unsigned fiscal payloads locally and issues the commercial receipt immediately, then auto-transmits queued signatures to KRA and updates the portal log as soon as connectivity returns.',
      },
      {
        q: 'Can you add eTIMS QR codes to existing WooCommerce, Laravel, or desktop POS receipts?',
        a: 'Yes. We embed KRA’s verified receipt signature URL cleanly onto existing thermal 80mm ESC/POS receipts and downloadable PDF customer invoices.',
      },
      {
        q: 'How are credit notes and customer PIN validation handled under eTIMS?',
        a: 'Returns and refunds invoke dedicated credit-note requests referencing the original fiscal `invcNo` and KRA Control Unit signature, with optional buyer KRA PIN validation before B2B claim issuance.',
      },
    ],
  },
  {
    slug: 'etims-readiness-audit',
    segment: 'Kenya SME',
    categoryTag: 'Diagnostic Audit · 5 Days',
    title: 'eTIMS Readiness Audit: Fix Rejections Fast | BitWorks',
    metaDescription:
      'Diagnose KRA eTIMS invoice rejections, tax-code mismatches, and duplicate invoice sequences across your POS or ERP in a 5-day engineering audit.',
    h1: 'eTIMS Readiness Audit: Fix Invoice Rejections',
    accentWord: 'Before Filing',
    subtitle:
      'Stop guessing why KRA rejects discounted receipts or throws `invcNo` collisions. Get a complete code-level eTIMS API diagnostic and fixed remediation plan in 5 business days.',
    kesPrice: 'KES 55,000 – 95,000',
    usdPrice: '$425 – $730',
    timeline: '5 Business Days (100% Credited)',
    quoteParam: 'etims-audit',
    included: [
      'Deep audit of `invcNo` locking, UNSPSC item classification codes, and Tax A–E rounding',
      'Inspection of credit-note parent references and buyer KRA PIN validation flows',
      '5-Day Deliverable: API Payload Diff + Mapped Item-Tax Matrix + Fixed Remediation Quote',
      '100% audit fee credited if BitWorks executes `/offers/etims-integration-sprint` within 30 days',
    ],
    excluded: [
      'Direct statutory tax advice or filing KRA VAT3 returns (collaborates alongside your CPA)',
      'Full ERP re-implementation (scoped cleanly in the deliverable quote)',
    ],
    milestones: [
      {
        phase: 'Days 1–2',
        title: 'Payload & DB Inspection',
        detail: 'Inspect failed KRA request/response JSON payloads and current database tax line-item calculations.',
      },
      {
        phase: 'Days 3–4',
        title: 'Tax-Type & Credit Note Gap Check',
        detail: 'Pinpoint rounding errors on discounted lines, broken `orgInvcNo` references, and missing offline queues.',
      },
      {
        phase: 'Day 5',
        title: 'Technical Fix Plan Handover',
        detail: 'Present annotated API Payload Diff and step-by-step fix ticket list for your team or BitWorks sprint.',
      },
    ],
    architectureTitle: 'Sample Technical Payload Failure Diagnostic',
    architectureSummary:
      'Disclaimer: BitWorks performs software and API payload auditing, not statutory tax advisory. Pair technical matrix sign-off with your CPA.',
    architecturePoints: [
      {
        label: 'Rounding Rejection on Discounts',
        detail: 'Mismatched `dcRt` vs item `taxblAmt` triggers rejection; fixed by line-level 2-decimal reconciliation.',
      },
      {
        label: 'Concurrent invcNo Collisions',
        detail: 'Resolved using PostgreSQL/MySQL transactional sequence locks before dispatching to KRA CU endpoints.',
      },
      {
        label: 'Missing Credit Note Link',
        detail: 'Credit notes failing without `orgInvcNo` mapped back to original verified KRA invoice signatures.',
      },
    ],
    secondaryCta: { label: 'Book 15-Min Engineering Call', href: '/book-a-call' },
    relatedLinks: [
      { label: 'KRA eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
      { label: 'Compare eTIMS VSCU vs OSCU', href: '/compare/etims-vscu-vs-oscu' },
      { label: 'eTIMS Integration Pricing', href: '/pricing/etims-integration' },
      { label: 'Free 48-Hr Technical Website Audit', href: '/free-technical-audit' },
    ],
    faqs: [
      {
        q: 'Do we get a fix plan our internal developers can follow, or must BitWorks implement it?',
        a: 'You get full code-level payload diffs, SQL notes, and remediation tickets your internal devs can execute right away—or credit 100% of the audit toward a BitWorks sprint.',
      },
      {
        q: 'Can you audit an ERP or POS built by another vendor?',
        a: 'Yes. As long as your team provides read access to failed eTIMS API logs or staging repositories, we audit vendor-built software objectively.',
      },
      {
        q: 'Does BitWorks provide official KRA tax advice?',
        a: 'No. We strictly audit technical API behavior, math precision, and fiscal workflow code. Your certified CPA confirms statutory tax classification policy.',
      },
      {
        q: 'Why are our automated eTIMS receipts rejected only when discounts are applied?',
        a: 'eTIMS strictly validates that pre-tax item gross minus discount times VAT rate equals the reported header tax totals within strict decimal tolerances.',
      },
      {
        q: 'What access do you need to execute the 5-day audit safely?',
        a: 'Staging database read access, sample failed KRA JSON payload logs, and read-only source access under mutual NDA.',
      },
    ],
  },
  // NGO & M&E Sprints
  {
    slug: 'me-system-in-30-days',
    segment: 'NGO & M&E',
    categoryTag: 'NGO Inception Sprint · 30 Days',
    title: 'An M&E System for Your Project in 30 Days | BitWorks',
    metaDescription:
      'Fixed-price 30-day sprint giving your NGO offline field collection, logframe indicator tracking, IP portals, and quarterly donor report exports.',
    h1: 'An M&E System for Your Project in',
    accentWord: '30 Days',
    subtitle:
      'Meet tight USAID, FCDO, EU, or UN inception phase deadlines with an operational offline field data system, live Indicator Tracking Table (ITT), role-scoped IP portals, and audit-ready donor exports.',
    kesPrice: 'KES 1,100,000 – 1,600,000',
    usdPrice: '$8,500 – $12,300',
    timeline: '30 Calendar Days',
    quoteParam: 'me-30d',
    noticeBanner:
      'Synthetic Demo Notice: Sample KPI numbers and beneficiary indicator previews in our documentation are synthetic templates illustrating schema capabilities—never real donor or beneficiary records.',
    included: [
      'Up to 5 project logframe modules with PIRS-aligned indicator math & baseline/target rules',
      'Offline field collection via KoboToolbox / ODK Central syncing straight to NGO-owned PostgreSQL',
      'Kenya ODPC consent fields, PII encryption at rest, and role-based sub-grantee / IP isolation',
      'Live Indicator Tracking Table (ITT) dashboard + quarterly CSV, Excel, and PDF donor packs',
      'Full source code ownership deployed directly inside your organization cloud account ($15–$50/mo VPS)',
      'Enumerator & M&E team virtual training session + 30-day hypercare support',
    ],
    excluded: [
      'Hardware tablets, mobile data airtime, or custom biometric fingerprint SDK licensing fees',
      'Additional Year-2 add-ons like two-way DHIS2 sync or M-Pesa CVA payouts (scoped seamlessly later)',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'Indicator Dictionary, PIRS & Schema Setup',
        detail: 'Translate your Donor Logframe and PIRS into versioned SQL indicator definitions and IP access roles.',
      },
      {
        phase: 'Week 2',
        title: 'Offline XLSForm & Ingestion Pipeline',
        detail: 'Configure KoboCollect/ODK Central offline XLSForms, repeat-group flattening, and automated deduplication.',
      },
      {
        phase: 'Week 3',
        title: 'Live ITT Dashboard & Validation Rules',
        detail: 'Launch disaggregation charts (county, age, gender), target tracking gauges, and anomaly queues.',
      },
      {
        phase: 'Week 4',
        title: 'DQA Audit Trail, Training & Launch',
        detail: 'Verify immutable edit history, train implementing partner focal points, and hand over cloud credentials.',
      },
    ],
    architectureTitle: 'Inception-Ready Architecture & Grant Budget Clarity',
    architectureSummary:
      'Built specifically for 30-to-60-day institutional inception phases—delivering clean baseline readiness before enumerators head into the field without ongoing SaaS lock-in.',
    architecturePoints: [
      {
        label: 'Zero Per-Seat SaaS Bloat',
        detail: 'Runs cleanly on NGO-owned VPS/AWS infrastructure ($15–$50/mo) with unlimited enumerators and viewers.',
      },
      {
        label: 'Grant Proposal Budget Line Ready',
        detail: 'Priced as a clean fixed-fee capital/system deliverable suitable for donor procurement & inception sign-off.',
      },
      {
        label: 'ODPC & DQA Audit Compliant',
        detail: 'Maintains versioned approval timestamps showing who uploaded, verified, or edited every quarterly figure.',
      },
    ],
    secondaryCta: { label: 'Download Procurement Capability PDF', href: '/ngo/capability-statement' },
    relatedLinks: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'KoboToolbox & ODK Integration', href: '/offers/kobotoolbox-odk-custom-integration' },
      { label: 'NGO M&E Software Kenya', href: '/solutions/ngo-me-software-kenya' },
      { label: 'NGO M&E System Pricing', href: '/pricing/me-system' },
      { label: 'NGO Procurement & Registration Pack', href: '/ngo/procurement-and-registration' },
    ],
    faqs: [
      {
        q: 'Can you genuinely launch a working M&E platform in just 30 days?',
        a: 'Yes. Because we deploy battle-tested Kobo/ODK ingestion pipelines and pre-hardened Next.js/PostgreSQL indicator modules configured around your Logframe, we skip months of boilerplate code.',
      },
      {
        q: 'What inputs do you need from our M&E team in Week 1 to stay on schedule?',
        a: 'Your approved Project Logframe / Results Framework, PIRS (Performance Indicator Reference Sheets), sample survey forms, and initial partner/county hierarchy.',
      },
      {
        q: 'Are we locked into recurring BitWorks license fees once the 30 days end?',
        a: 'No. Your organization retains 100% source code ownership and runs the system directly on your own AWS, DigitalOcean, or institutional cloud account.',
      },
      {
        q: 'Can sub-grantees and county partners submit figures into separate role-restricted portals?',
        a: 'Yes. Row-level access control restricts county coordinators and implementing partners strictly to their own districts and beneficiaries while headquarters views consolidated totals.',
      },
      {
        q: 'Can we add M-Pesa Cash Transfer reconciliation or DHIS2 integration in Year 2?',
        a: 'Yes. Our modular SQL architecture lets you plug in automated M-Pesa B2C CVA payouts, biometric checks, or DHIS2 sync cleanly in later grant phases.',
      },
    ],
  },
  {
    slug: 'kobotoolbox-odk-custom-integration',
    segment: 'NGO & M&E',
    categoryTag: 'Data Pipeline · 2–3 Weeks',
    title: 'KoboToolbox & ODK Custom Integration | BitWorks Kenya',
    metaDescription:
      'Automate KoboToolbox or ODK Central into clean PostgreSQL databases, Power BI dashboards, deduplication checks, and donor reports in 2–3 weeks.',
    h1: 'KoboToolbox & ODK Custom Integration & Live',
    accentWord: 'Dashboards',
    subtitle:
      'Keep your field enumerators on familiar KoboCollect / ODK Collect Android apps while replacing broken Excel exports and slow OData feeds with an automated PostgreSQL warehouse.',
    kesPrice: 'KES 450,000 – 950,000',
    usdPrice: '$3,500 – $7,300',
    timeline: '2–3 Weeks (+Self-Hosted ODK Central Opt)',
    quoteParam: 'kobo-odk',
    included: [
      'Direct KoboToolbox v2 API or ODK Central REST sync service with incremental polling',
      'Automated SQL repeat-group flattening (solving broken nested Power BI / Excel CSV dumps)',
      'Near-real-time beneficiary phone / National ID duplicate flagging alerts',
      'Live web dashboard or clean PostgreSQL connector into existing Power BI / Metabase',
      'Optional Self-Hosted ODK Central VPS setup (KES 120,000 / $920 setup; ~$15–$40/mo cloud VPS)',
      '100% historical XLSForm & prior submission backfill with zero data loss',
    ],
    excluded: [
      'Paying ODK Cloud commercial hosting tiers ($199–$499/mo) if you opt against self-hosting',
      'Re-training enumerators on brand-new custom Android collection apps (keep Kobo/ODK Collect!)',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'XLSForm Mapping & Warehouse Schema',
        detail: 'Audit active forms, map nested repeat_group hierarchies into relational PostgreSQL tables, and backfill history.',
      },
      {
        phase: 'Week 2',
        title: 'Sync Engine & Duplicate Rules',
        detail: 'Deploy Python/dbt cleaning scripts, geofence/duration checks, and automated phone/ID deduplication alerts.',
      },
      {
        phase: 'Week 3',
        title: 'Live Donor Dashboard & Handover',
        detail: 'Wire Power BI or custom portal visuals, verify filter accuracy against raw forms, and deploy.',
      },
    ],
    architectureTitle: 'Eliminating Kobo 5,000-Row Limits & Broken OData Timeouts',
    architectureSummary:
      'Kobo/ODK Collect -> Self-Hosted ODK Central / Kobo v2 API -> SQL Repeat-Group Normalizer -> PostgreSQL Warehouse -> Power BI / Custom Donor Excel.',
    architecturePoints: [
      {
        label: 'Exceeding Kobo Community Caps',
        detail: 'Overcomes the 5,000 submissions/mo & 1 GB media community limit by deploying your own ODK Central instance.',
      },
      {
        label: 'Why OData Crashes Power BI',
        detail: 'Flattening nested repeat groups directly in SQL turns 45-second broken OData refreshes into 200ms queries.',
      },
      {
        label: '100% Pipeline Ownership',
        detail: 'Your team owns the SQL warehouse schemas, dbt transformations, and Python sync scripts outright.',
      },
    ],
    secondaryCta: { label: 'Compare Kobo vs ODK vs CommCare', href: '/compare/kobotoolbox-vs-odk-vs-commcare' },
    relatedLinks: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: '30-Day M&E System Sprint', href: '/offers/me-system-in-30-days' },
      { label: 'Compare Kobo vs ODK vs CommCare', href: '/compare/kobotoolbox-vs-odk-vs-commcare' },
      { label: 'NGO Data Readiness Self-Check', href: '/tools/ngo-data-readiness-assessment' },
      { label: 'M&E System Pricing', href: '/pricing/me-system' },
    ],
    faqs: [
      {
        q: 'Will our field enumerators have to learn a brand-new mobile app?',
        a: 'No. Enumerators continue collecting offline data on familiar KoboCollect or ODK Collect Android apps with zero field disruption.',
      },
      {
        q: 'Can you migrate us off the KoboToolbox 5,000-submission limit to a private ODK Central server?',
        a: 'Yes. We deploy ODK Central on your own cloud VPS for a fraction of commercial SaaS tiers, migrate all XLSForms and past submissions, and link your pipelines cleanly.',
      },
      {
        q: 'Why does connecting Power BI directly to Kobo’s OData feed often time out on large surveys?',
        a: 'OData pulls unindexed JSON blobs across deep repeat groups dynamically on every refresh. Syncing into a normalized PostgreSQL warehouse keeps dashboards fast even at 500,000+ rows.',
      },
      {
        q: 'Can you flag duplicate beneficiary phone or National ID entries automatically when forms sync?',
        a: 'Yes. Our ingestion pipeline enforces deterministic and fuzzy duplicate checks across household IDs, phones, and county coordinates, isolating flags for supervisor review.',
      },
      {
        q: 'Do we own the database and ETL scripts after deployment?',
        a: 'Yes—100% full ownership of database schemas, migration scripts, and dashboards with zero recurring vendor tolls.',
      },
    ],
  },
  {
    slug: 'ngo-data-quality-audit',
    segment: 'NGO & M&E',
    categoryTag: 'DQA Readiness · 5–7 Days',
    title: 'NGO Data Quality Audit: DQA Readiness Sprint | BitWorks',
    metaDescription:
      '5-day technical NGO data quality audit checking Kobo/ODK forms, duplicate beneficiaries, indicator formulas, and ODPC compliance before donor DQAs.',
    h1: 'NGO Data Quality Audit: Find Errors Before',
    accentWord: 'the Donor Does',
    subtitle:
      'Uncover broken XLSForm skip logic, duplicate beneficiary registrations, unlogged Excel overrides, and Kenya ODPC security gaps in 5–7 business days—100% under strict NDA.',
    kesPrice: 'KES 95,000 – 150,000',
    usdPrice: '$750 – $1,150',
    timeline: '5–7 Business Days (100% Credited)',
    quoteParam: 'ngo-dqa',
    included: [
      'Technical review across all 5 institutional DQA criteria: Validity, Reliability, Precision, Integrity, Timeliness',
      'Automated SQL & Python scan for duplicate beneficiaries, impossible GPS points & speeders',
      'XLSForm constraint/relevance audit + Excel macro / indicator calculation verification',
      'Kenya Data Protection Act (ODPC) access control & PII export risk inspection',
      '100% fee credited toward a 30-Day M&E System or M&E Dashboard sprint within 30 days',
    ],
    excluded: [
      'Physical field back-checks or qualitative beneficiary interviews (paired alongside your M&E team)',
      'Accepting unencrypted raw beneficiary spreadsheets over insecure email (use NDA staging protocol)',
    ],
    milestones: [
      {
        phase: 'Days 1–2',
        title: 'Mutual NDA & Pseudonymized Transfer',
        detail: 'Sign NDA and ingest pseudonymized beneficiary hashes, Kobo forms, and sample Excel workbooks.',
      },
      {
        phase: 'Days 3–5',
        title: 'Automated SQL & Form Diagnostics',
        detail: 'Run deduplication checks, timestamp velocity scans, skip-logic verification, and calculation parity tests.',
      },
      {
        phase: 'Days 6–7',
        title: 'DQA Anomaly Report & Remediation Plan',
        detail: 'Present findings matrix, prioritized fix roadmap, and transparent sprint quote ahead of donor inspection.',
      },
    ],
    architectureTitle: 'Strict Confidentiality & Pseudonymized Data Safeguard',
    architectureSummary:
      'BitWorks never asks programs to email raw unencrypted PII spreadsheets. Audits inspect pseudonymized ID hashes or run read-only inside encrypted institutional staging environments.',
    architecturePoints: [
      {
        label: 'USAID / FCDO / EU DQA Alignment',
        detail: 'Tests technical traceability backing Validity, Reliability, Precision, Integrity, and Timeliness criteria.',
      },
      {
        label: 'Excel Override Risks Caught Early',
        detail: 'Flags broken VLOOKUP formulas and unlogged manual edits between field Kobo exports and donor summaries.',
      },
      {
        label: 'Free Interactive Pre-Check',
        detail: 'Run our instant online M&E Readiness Self-Assessment before scheduling the deep 5-day engineering audit.',
      },
    ],
    secondaryCta: { label: 'Run Readiness Assessment', href: '/tools/ngo-data-readiness-assessment' },
    relatedLinks: [
      { label: 'NGO Data Readiness Self-Check', href: '/tools/ngo-data-readiness-assessment' },
      { label: 'M&E Dashboard Sprint (3 Wks)', href: '/offers/me-dashboard-sprint' },
      { label: '30-Day M&E System Sprint', href: '/offers/me-system-in-30-days' },
      { label: 'NGO & M&E Hub', href: '/ngo' },
    ],
    faqs: [
      {
        q: 'Do we have to send unencrypted beneficiary names and ID numbers over email for this audit?',
        a: 'Never. After signing a mutual NDA, we review pseudonymized hash exports or run diagnostic scripts inside your read-only cloud/staging workspace so beneficiary PII never leaves your custody.',
      },
      {
        q: 'Can you audit Excel workbooks alongside KoboToolbox and ODK forms?',
        a: 'Yes. Most DQA anomalies hide precisely at the handoff where messy Kobo CSV exports meet manual partner Excel cleanup sheets.',
      },
      {
        q: 'Does a technical Data Quality Audit replace a programmatic third-party evaluation?',
        a: 'No. We audit software, pipeline, formula accuracy, and data security compliance cleanly alongside your M&E officers’ programmatic field verification.',
      },
      {
        q: 'How fast can we get the findings before a scheduled donor DQA visit?',
        a: 'Full prioritized Anomaly Reports and XLSForm fix recommendations are delivered in 5 to 7 business days from data access.',
      },
      {
        q: 'What happens if the audit reveals duplicate beneficiaries or missing audit trails?',
        a: 'Your report includes concrete deduplication SQL rules and exact pipeline fixes—and 100% of your audit fee credits straight into a BitWorks remediation sprint if commissioned within 30 days.',
      },
    ],
  },
  {
    slug: 'me-dashboard-sprint',
    segment: 'NGO & M&E',
    categoryTag: 'Live Analytics · 3 Weeks',
    title: 'M&E Dashboard Sprint: Live Indicators in 3 Wks | BitWorks',
    metaDescription:
      'Turn messy KoboToolbox, ODK, or Excel data into an automated, county-filtered M&E indicator dashboard (Web or Power BI) in 3 weeks at fixed cost.',
    h1: 'M&E Dashboard Sprint: Live Program Indicators in',
    accentWord: '3 Weeks',
    subtitle:
      'Consolidate fragmented partner Excel sheets and Kobo submissions into one live, county-filtered Web Portal or Power BI Indicator Tracking Dashboard without disrupting active field operations.',
    kesPrice: 'KES 450,000 – 850,000',
    usdPrice: '$3,460 – $6,540',
    timeline: '21 Calendar Days',
    quoteParam: 'me-dashboard',
    noticeBanner:
      'Synthetic Demo Notice: Dashboard previews illustrate sample County Reach and Age/Gender disaggregation schemas only.',
    included: [
      'Up to 3 automated data feeds (KoboToolbox, ODK Central, partner CSV/Excel uploaders)',
      '12 core logframe KPI / Target-vs-Actuals interactive charts with county & gender disaggregation',
      'Choice of custom Next.js Web Portal (unlimited free partner logins) or Power BI / Apache Superset',
      'Automated scheduled weekly/quarterly PDF & clean Excel board pack generation',
      'Role-scoped access ensuring county partners view only their geographic portfolio',
    ],
    excluded: [
      'Microsoft Power BI Pro per-user SaaS licenses if you prefer Power BI links over custom web portals',
      'Custom offline Android collection app rebuilds (integrates smoothly with existing forms)',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'KPI Definitions & Source Ingestion',
        detail: 'Audit Logframe target metrics, normalize existing Kobo/Excel columns, and deploy automated sync jobs.',
      },
      {
        phase: 'Week 2',
        title: 'SQL Warehouse & Target-vs-Actuals',
        detail: 'Build disaggregation views (county, age cohort, sex, donor quarter) and multi-partner totals.',
      },
      {
        phase: 'Week 3',
        title: 'Interactive UI, Permissions & Launch',
        detail: 'Configure role isolation, PDF/CSV export generators, board review walkthrough, and go live.',
      },
    ],
    architectureTitle: 'Eliminating Surprise Per-Viewer Licensing Fees',
    architectureSummary:
      'Many NGOs adopt Power BI unaware every external donor, board member, or county officer requires paid monthly Pro/PPU licenses. Custom web dashboards eliminate per-viewer fees permanently.',
    architecturePoints: [
      {
        label: 'Web Portal vs Power BI',
        detail: 'Web Portals grant unlimited partner logins with $0 monthly license tolls; Power BI suits internal analysts.',
      },
      {
        label: 'Hybrid Partner Spreadsheet Ingest',
        detail: 'Validates partner Excel submissions automatically before blending them alongside Kobo field feeds.',
      },
      {
        label: 'Zero Field Disruption',
        detail: 'Runs downstream of current forms so field collection continues uninterrupted during the 21-day build.',
      },
    ],
    secondaryCta: { label: 'Kobo & ODK Custom Integration', href: '/offers/kobotoolbox-odk-custom-integration' },
    relatedLinks: [
      { label: 'Kobo & ODK Integration', href: '/offers/kobotoolbox-odk-custom-integration' },
      { label: 'Donor Reporting Software NGO', href: '/solutions/donor-reporting-software-ngo' },
      { label: 'NGO Data Quality Audit', href: '/offers/ngo-data-quality-audit' },
      { label: 'M&E System Pricing', href: '/pricing/me-system' },
    ],
    faqs: [
      {
        q: 'Should our NGO choose Power BI or a custom Next.js web dashboard?',
        a: 'Choose Power BI if viewers are purely internal HQ staff holding Microsoft 365 licenses. Choose a custom Next.js web portal if donors, county officers, or dozens of sub-grantee partners need secure login access without per-viewer fees.',
      },
      {
        q: 'Can the dashboard pull data automatically from both KoboToolbox and partner Excel sheets?',
        a: 'Yes. We combine live Kobo API syncing with validated web spreadsheet uploaders for partners working outside mobile forms.',
      },
      {
        q: 'Can county coordinators view only their own county’s figures?',
        a: 'Yes. Row-level permission controls isolate county and implementing partner dashboards while national M&E teams inspect cross-country totals.',
      },
      {
        q: 'Do we need paid monthly software licenses for external partner viewers?',
        a: 'With our custom web portal deployment, partner viewer logins carry zero per-user licensing fees.',
      },
      {
        q: 'What happens if our donor revises quarterly targets mid-grant?',
        a: 'Authorized M&E managers update annual and quarterly target tables straight from the admin console while keeping historical versions intact.',
      },
    ],
  },
  // Wave 3 Vertical Turnkey Packages (BW-021)
  {
    slug: 'sacco-system-launch',
    segment: 'Vertical Turnkey',
    categoryTag: 'SACCO Fintech · 6–8 Weeks',
    title: 'SACCO Core Portal & M-Pesa System Launch | BitWorks',
    metaDescription:
      'Turnkey SACCO member portal, Android app, atomic savings/loan ledger, guarantor workflow, and automated M-Pesa STK & C2B Paybill reconciliation.',
    h1: 'Turnkey SACCO Portal, Member App & M-Pesa',
    accentWord: 'Core System',
    subtitle:
      'Replace fragile SACCO Excel sheets and manual deposit slips with a mobile-first member portal, guarantor loan workflow, interest scheduler, and live M-Pesa STK + C2B Paybill ledger.',
    kesPrice: 'KES 950,000 – 1,800,000',
    usdPrice: '$7,300 – $13,850',
    timeline: '6–8 Weeks',
    quoteParam: 'sacco-launch',
    included: [
      'Double-entry member ledger (deposits, share capital, mobile/emergency loans, guarantors)',
      'Instant M-Pesa STK Push deposits + automated C2B Paybill loan repayment allocation',
      'B2C automated loan disbursement approval workflow (maker-checker dual sign-off)',
      'Member web portal + optional Android member app + automated SMS statements',
      'SASRA-aligned trial balance, arrears aging schedules, and dividend computation exports',
    ],
    excluded: [
      'SASRA regulatory licensing submissions and statutory society audits',
      'Physical teller hardware or cash-branch vault infrastructure',
    ],
    milestones: [
      {
        phase: 'Weeks 1–2',
        title: 'Ledger Rules & Member Data Cleanup',
        detail: 'Validate deposit, loan interest formula (reducing balance / flat), and clean historical Excel balances.',
      },
      {
        phase: 'Weeks 3–5',
        title: 'M-Pesa Switch & Guarantor Workflows',
        detail: 'Integrate C2B Paybill deposits, STK Push top-ups, online loan guarantors, and B2C maker-checker payouts.',
      },
      {
        phase: 'Weeks 6–8',
        title: 'UAT Audit, Migration & Go-Live',
        detail: 'Reconcile migrated balances to the shilling, run staff training, and cut over production shortcodes.',
      },
    ],
    architectureTitle: 'Zero-Drift Atomic Ledger & Penta-O Proven Foundation',
    architectureSummary:
      'Inspired by our Penta-O SACCO Core Banking & Self-Service engineering—every deposit and loan disbursement creates an immutable double-entry ledger journal.',
    architecturePoints: [
      {
        label: 'Maker-Checker Loan Governance',
        detail: 'No single admin can trigger B2C payouts; multi-role credit committee approvals are enforced cryptographically.',
      },
      {
        label: 'Live Case Reference',
        detail: 'Explore Penta-O SACCO Core Banking & Mobile Self-Service in our portfolio.',
      },
      {
        label: '100% Own Your Data & Code',
        detail: 'Zero ongoing per-member SaaS tax as your SACCO grows from 300 to 50,000+ members.',
      },
    ],
    secondaryCta: { label: 'View Penta-O SACCO Case Study', href: '/case-studies/penta-o-sacco-core-banking' },
    relatedLinks: [
      { label: 'Penta-O SACCO Case Study', href: '/case-studies/penta-o-sacco-core-banking' },
      { label: 'SACCO Software Solution Kenya', href: '/solutions/sacco-software-kenya' },
      { label: 'SACCO System Pricing', href: '/pricing/sacco-system' },
      { label: 'Paybill Reconciliation Sprint', href: '/offers/mpesa-paybill-reconciliation' },
    ],
    faqs: [
      {
        q: 'Can you migrate our historical SACCO member balances from Excel without downtime?',
        a: 'Yes. We write automated Python validation scripts that verify every member balance, active loan principal, and guarantor commitment before launch.',
      },
      {
        q: 'Can members apply for instant emergency loans straight to their M-Pesa phone?',
        a: 'Yes. You define savings multiplier eligibility, maximum mobile loan ceiling, and optional committee dual-approval before Safaricom B2C disburses funds.',
      },
      {
        q: 'Do you charge monthly per-member fees as our SACCO scales?',
        a: 'Never. Unlike cloud SaaS renting software per member, you own the deployed platform cleanly inside your own VPS/AWS account.',
      },
      {
        q: 'How are Paybill deposit typos handled when members mistype their ID number?',
        a: 'Matched MSISDN phone numbers and Suspense Queue manual assignment ensure zero deposits sit uncredited.',
      },
      {
        q: 'Does it integrate with SMS alerts and statements?',
        a: 'Yes—automated Africa’s Talking / Celcom SMS receipts fire instantly whenever deposits clear or loan repayments post.',
      },
    ],
  },
  {
    slug: 'chama-app-package',
    segment: 'Vertical Turnkey',
    categoryTag: 'Investment Groups · 3–4 Weeks',
    title: 'Chama App & Contribution Ledger Package | BitWorks',
    metaDescription:
      'Build a transparent Kenyan Chama web & mobile app with automated M-Pesa contributions, penalty rules, merry-go-round rotation, and treasurer audit trails.',
    h1: 'Kenyan Chama Contribution & Investment App',
    accentWord: 'Package',
    subtitle:
      'Replace WhatsApp screenshots and disputed treasurer spreadsheets with transparent automated M-Pesa STK Push contributions, penalty reminders, investment tracking, and voting.',
    kesPrice: 'KES 380,000 – 680,000',
    usdPrice: '$2,920 – $5,230',
    timeline: '3–4 Weeks',
    quoteParam: 'chama-app',
    included: [
      'Member contribution portal (Android PWA / mobile app + web dashboard)',
      '1-tap M-Pesa STK Push & Paybill C2B automatic deposit recording + SMS alerts',
      'Automated late-contribution penalties, loan interest tracking & merry-go-round rotation schedules',
      'Real-time balance visibility, meeting minutes ledger & dual-signatory withdrawal log',
    ],
    excluded: [
      'Chama bank account legal registration or Safaricom Paybill registration fees',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'Rules & Governance Blueprint',
        detail: 'Map contribution tiers, fine rules, merry-go-round order, and investment share weighting.',
      },
      {
        phase: 'Week 2',
        title: 'Portal & M-Pesa Integration',
        detail: 'Connect live STK Push deposits, Paybill webhook matching, and WhatsApp/SMS due reminders.',
      },
      {
        phase: 'Weeks 3–4',
        title: 'UAT & Member Onboarding',
        detail: 'Load opening balances, test member mobile logins, and launch cleanly before monthly meeting.',
      },
    ],
    architectureTitle: 'Built for Financial Transparency & Zero Treasurer Bottlenecks',
    architectureSummary:
      'Every M-Pesa deposit posts directly to an immutable Chama ledger visible to all members instantaneously.',
    architecturePoints: [
      {
        label: 'Multi-Signatory Transparency',
        detail: 'Requires Chairman + Treasurer + Secretary sign-off records for any investment or cash payout.',
      },
      {
        label: 'Instant Excel/PDF Audit Packs',
        detail: 'Export AGM statements with per-member share percentages and interest earned in one click.',
      },
    ],
    secondaryCta: { label: 'Chama App Pricing Guide', href: '/pricing/chama-app' },
    relatedLinks: [
      { label: 'Chama App Pricing Breakdown', href: '/pricing/chama-app' },
      { label: 'M-Pesa STK Push Sprint', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'SACCO System Launch', href: '/offers/sacco-system-launch' },
    ],
    faqs: [
      {
        q: 'Can each member view only their statements plus total group asset balances?',
        a: 'Yes—privacy visibility toggles let Chamas configure whether members see detailed group arrears or summary asset growth alongside personal ledgers.',
      },
      {
        q: 'Can we track land/equity/money-market investments separately from monthly contributions?',
        a: 'Yes. Assets, dividends, and project contributions track in distinct sub-ledgers tied to unit share percentages.',
      },
      {
        q: 'How do members pay without leaving WhatsApp?',
        a: 'Scheduled automated SMS or WhatsApp deep links open the 1-tap STK Push payment screen directly on their phone browser.',
      },
      {
        q: 'What if some members prefer manual Paybill payment?',
        a: 'Both manual Paybill (`Account = Member Phone/ID`) and 1-tap STK Push post seamlessly into the exact same statement.',
      },
    ],
  },
  {
    slug: 'school-fees-mpesa-package',
    segment: 'Vertical Turnkey',
    categoryTag: 'EdTech Finance · 2–3 Weeks',
    title: 'School Fees Portal & M-Pesa Integration | BitWorks Kenya',
    metaDescription:
      'Automated Kenyan school fee billing, Paybill admission-number matching, parent balance SMS alerts, and term invoice portals delivered in 2–3 weeks.',
    h1: 'School Fees M-Pesa Portal & Automated',
    accentWord: 'Reconciliation',
    subtitle:
      'End opening-week bursar queues. Automatically credit student fee balances when parents pay via School Paybill or STK Push, send instant SMS receipts, and export clean term arrears schedules.',
    kesPrice: 'KES 280,000 – 520,000',
    usdPrice: '$2,150 – $4,000',
    timeline: '2–3 Weeks',
    quoteParam: 'school-fees',
    included: [
      'Student & Parent Ledger partitioned by Term, Class/Stream, Boarding/Day fee structures',
      'Safaricom C2B Paybill listener matching Admission Numbers (`BillRefNumber`) automatically',
      'Instant Parent SMS receipt confirming payment amount & remaining term balance',
      'Bursar Suspense Queue for mistyped student admission numbers or parent notes',
      'Bulk term invoice generator + optional KRA/BOM audit CSV exports',
    ],
    excluded: [
      'NEMIS Ministry submission compliance or student CCTV biometric bus hardware',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'Fee Structure & Admission Import',
        detail: 'Import student lists, opening carried-forward balances, and multi-term fee line items.',
      },
      {
        phase: 'Week 2',
        title: 'Paybill Listener & SMS Receipts',
        detail: 'Connect Safaricom C2B Paybill webhooks, STK Push link payments, and instant parent SMS notices.',
      },
      {
        phase: 'Week 3',
        title: 'Bursar Training & Term Launch',
        detail: 'Verify fee statements across streams, train accounts clerks on Suspense matching, and launch.',
      },
    ],
    architectureTitle: 'Eliminating Bursar Queues & Unmatched Term-Opening Slips',
    architectureSummary:
      'Parent pays via Paybill #Adm -> Live Safaricom Webhook -> Credits Student Ledger -> Fires Parent Receipt SMS within 5 seconds.',
    architecturePoints: [
      {
        label: 'Sibling Split Allocation',
        detail: 'Bursars can split single large parent deposits accurately across multiple children’s ledgers.',
      },
      {
        label: 'Class & Arrears Dashboards',
        detail: 'Principal views real-time term collection % per stream without chasing paper receipts.',
      },
    ],
    secondaryCta: { label: 'School System Pricing', href: '/pricing/school-system' },
    relatedLinks: [
      { label: 'School Management Software Kenya', href: '/solutions/school-management-software-kenya' },
      { label: 'School System Pricing', href: '/pricing/school-system' },
      { label: 'Automated Paybill Reconciliation', href: '/offers/mpesa-paybill-reconciliation' },
    ],
    faqs: [
      {
        q: 'What if a parent puts their own name or wrong admission number in the Paybill Account field?',
        a: 'Unmatched deposits land safely in the Bursar Suspense Queue showing the sender’s M-Pesa phone and name for one-click allocation to the student.',
      },
      {
        q: 'Can parents download official fee statements or pay via STK Push link?',
        a: 'Yes—each student statement link displays itemized term balances and includes a direct 1-tap Pay via M-Pesa STK button.',
      },
      {
        q: 'Can we manage separate transport, lunch, or trip charges from tuition fees?',
        a: 'Yes. Line-item billing supports optional optional modules like bus routes, uniform fees, and examination charges.',
      },
      {
        q: 'Does this replace paper cash receipt books completely?',
        a: 'Yes—every transaction emits a uniquely numbered PDF and thermal receipt tied permanently to its MpesaReceiptNumber.',
      },
    ],
  },
  {
    slug: 'pos-etims-package',
    segment: 'Vertical Turnkey',
    categoryTag: 'Retail & Wholesale · 2–3 Weeks',
    title: 'Cloud POS + KRA eTIMS & M-Pesa Till Package | BitWorks',
    metaDescription:
      'Custom multi-branch Kenyan retail or wholesale POS featuring offline queuing, KRA eTIMS QR fiscalization, M-Pesa Till verification, and stock alerts.',
    h1: 'Retail & Wholesale POS with Native KRA eTIMS &',
    accentWord: 'M-Pesa',
    subtitle:
      'Run multi-branch checkout speeds with offline caching, automatic M-Pesa Buy Goods Till payment confirmation, stock transfer logs, and built-in KRA eTIMS QR fiscal receipts.',
    kesPrice: 'KES 240,000 – 450,000',
    usdPrice: '$1,850 – $3,460',
    timeline: '2–3 Weeks',
    quoteParam: 'pos-etims',
    included: [
      'Fast web/tablet POS register supporting barcode scanners and 80mm thermal receipts',
      'Live M-Pesa STK Push & Till payment status confirmation directly inside cashier screen',
      'Built-in KRA eTIMS OSCU fiscal submission, VAT category mapping & QR code print',
      'Multi-branch stock inventory, supplier GRNs, shift cash-up, and low-stock SMS alerts',
    ],
    excluded: [
      'Physical barcode printers, receipt paper hardware, or KRA corporate TIN/branch onboarding',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'SKU Catalog & Branch Stock Setup',
        detail: 'Import inventory, cost prices, tax classes (VAT A–E), and branch user roles.',
      },
      {
        phase: 'Week 2',
        title: 'M-Pesa Till & eTIMS Signing Hook',
        detail: 'Integrate cashier STK Push, instant C2B verification, and KRA eTIMS QR payload dispatch.',
      },
      {
        phase: 'Week 3',
        title: 'Offline QA & Cashier Go-Live',
        detail: 'Test offline shift queuing, shift Z-reports, and cut over live store counters.',
      },
    ],
    architectureTitle: 'Preventing Counter Fraud & Double-Entry eTIMS Work',
    architectureSummary:
      'Cashiers verify real Safaricom webhook settlement directly on screen instead of reading customers’ phones, while eTIMS fiscalization fires cleanly in background queues.',
    architecturePoints: [
      {
        label: 'Offline Resilient Queue',
        detail: 'Queues sales locally during Wi-Fi blackouts and syncs KRA receipts automatically once reconnected.',
      },
      {
        label: 'Zero Fake M-Pesa Loss',
        detail: 'Cashier screens turn green only when Safaricom’s production webhook authenticates settlement.',
      },
    ],
    secondaryCta: { label: 'POS + eTIMS Pricing Guide', href: '/pricing/pos-etims' },
    relatedLinks: [
      { label: 'Retail POS Software Kenya', href: '/solutions/retail-pos-software-kenya' },
      { label: 'POS & eTIMS Pricing', href: '/pricing/pos-etims' },
      { label: 'KRA eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
    ],
    faqs: [
      {
        q: 'Can cashiers still complete sales if shop Wi-Fi drops temporarily?',
        a: 'Yes. Sales queue safely in IndexedDB local storage and automatically dispatch eTIMS fiscalization signatures once connection resumes.',
      },
      {
        q: 'Does it work with standard USB barcode scanners and 80mm thermal receipt printers?',
        a: 'Yes—plug-and-play keyboard-wedge scanners and standard ESC/POS browser printing work out of the box.',
      },
      {
        q: 'Can business owners monitor daily branch profit from home on mobile?',
        a: 'Yes. A secure owner view displays live branch revenue, gross margins, shift cash variance, and M-Pesa totals.',
      },
      {
        q: 'How are stock shrinkage and cashier void/credit-note approvals controlled?',
        a: 'Any receipt void or price override requires manager PIN authorization logged permanently with item-level KRA credit notes.',
      },
    ],
  },
  {
    slug: 'property-management-mpesa',
    segment: 'Vertical Turnkey',
    categoryTag: 'PropTech Kenya · 3–4 Weeks',
    title: 'Property Management & Automated Rent M-Pesa | BitWorks',
    metaDescription:
      'Automated tenant billing, water/service-charge invoicing, M-Pesa Paybill unit reconciliation, owner statements, and SMS rent reminders in Kenya.',
    h1: 'Property Management & Automated Rent',
    accentWord: 'M-Pesa Portal',
    subtitle:
      'Eliminate manual landlord spreadsheets across apartments and commercial blocks. Automate monthly rent + water invoices, match tenant M-Pesa Paybill payments by unit code, and generate landlord remittance packs.',
    kesPrice: 'KES 320,000 – 580,000',
    usdPrice: '$2,460 – $4,460',
    timeline: '3–4 Weeks',
    quoteParam: 'property-mpesa',
    included: [
      'Property, block & unit registry with lease deposit tracking, rent schedules & water meter readings',
      'Automated 1st-of-month rent + utility SMS/email invoicing with 1-tap STK Push links',
      'Safaricom Paybill C2B auto-reconciliation matching `House/Unit Code` (`A4`, `B12`) cleanly',
      'Landlord monthly remittance statement generator (gross collected less management commission & repairs)',
      'Caretaker maintenance ticket log + tenant move-in/move-out checklist',
    ],
    excluded: [
      'Smart prepaid water meter hardware supply or KRA MRI monthly tax return submissions',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'Units, Leases & Opening Arrears',
        detail: 'Import properties, landlord commission rules, utility charges, and active lease balances.',
      },
      {
        phase: 'Week 2',
        title: 'Paybill Auto-Match & SMS Invoicing',
        detail: 'Configure unit Account-Ref parsers, scheduled rent SMS nudges, and tenant payment links.',
      },
      {
        phase: 'Weeks 3–4',
        title: 'Landlord Reports & Team Handover',
        detail: 'Verify PDF landlord statements, caretaker workflows, and launch live across managed units.',
      },
    ],
    architectureTitle: 'Zero Unallocated Rent Receipts Across Multi-Landlord Portfolios',
    architectureSummary:
      'Every M-Pesa Paybill payment reconciles straight to the unit ledger—feeding landlord payout statements automatically.',
    architecturePoints: [
      {
        label: 'Water & Service Charge Splits',
        detail: 'Allocates incoming payments proportionally across water/service arrears before crediting base rent.',
      },
      {
        label: 'HaoSwipe PropTech Experience',
        detail: 'Built on lessons from our Kenyan real estate engineering in the HaoSwipe marketplace.',
      },
    ],
    secondaryCta: { label: 'Property System Pricing', href: '/pricing/property-system' },
    relatedLinks: [
      { label: 'Real Estate & Property Software Kenya', href: '/solutions/real-estate-property-software-kenya' },
      { label: 'Property System Pricing', href: '/pricing/property-system' },
      { label: 'HaoSwipe Real Estate Case Study', href: '/case-studies/haoswipe-real-estate-app' },
    ],
    faqs: [
      {
        q: 'Can one portal manage units belonging to 15 different landlords cleanly?',
        a: 'Yes. Each landlord logs into their own scoped portfolio view showing occupancy, arrears, repairs, and downloadable monthly remittance statements.',
      },
      {
        q: 'What if tenants pay partial rent on different weeks of the month?',
        a: 'Partial payments post sequentially against open utility/rent balances with automated remaining-balance SMS confirmation.',
      },
      {
        q: 'Can caretakers upload monthly water meter photos and readings from mobile?',
        a: 'Yes—caretaker mobile browser forms calculate water consumption automatically and fold charges onto monthly rent invoices.',
      },
      {
        q: 'Do you support commercial VAT / service charge invoicing?',
        a: 'Yes—commercial unit leases calculate VAT line items cleanly and pair smoothly with KRA eTIMS add-ons.',
      },
    ],
  },
  {
    slug: 'clinic-booking-mpesa',
    segment: 'Vertical Turnkey',
    categoryTag: 'HealthTech · 3–4 Weeks',
    title: 'Clinic Booking, EMR & M-Pesa Payment System | BitWorks',
    metaDescription:
      'Launch Kenyan outpatient clinic queue management, doctor booking, patient EMR notes, pharmacy billing, and instant M-Pesa STK checkout in 3–4 weeks.',
    h1: 'Clinic Booking, Patient EMR & M-Pesa',
    accentWord: 'Billing System',
    subtitle:
      'Streamline Kenyan outpatient clinics and telehealth workflows with doctor appointment booking, triage & SOAP notes, lab/pharmacy invoicing, SHIF/insurance splits, and M-Pesa STK receipts.',
    kesPrice: 'KES 340,000 – 620,000',
    usdPrice: '$2,615 – $4,770',
    timeline: '3–4 Weeks',
    quoteParam: 'clinic-mpesa',
    included: [
      'Public/WhatsApp doctor appointment scheduling + automated patient SMS confirmation',
      'Triage vitals, SOAP doctor clinical notes, lab test requisitions, and pharmacy dispensing queue',
      'Reception cashier desk supporting M-Pesa STK Push, Till reconciliation & itemized bills',
      'Kenya ODPC strict role isolation separating Clinical EMR records from billing clerks',
    ],
    excluded: [
      'Direct HL7 hospital MRI machine integration or SHIF government API approval delays',
    ],
    milestones: [
      {
        phase: 'Week 1',
        title: 'Clinic Flow & Role Matrix',
        detail: 'Configure doctors, consultation rates, pharmacy/lab catalogs, and ODPC confidentiality roles.',
      },
      {
        phase: 'Week 2',
        title: 'Booking, Triage & Clinical EMR',
        detail: 'Implement patient registration, vital triage screening, doctor prescribing, and lab dispatch.',
      },
      {
        phase: 'Weeks 3–4',
        title: 'M-Pesa Billing & Staff Launch',
        detail: 'Connect M-Pesa reception checkout, receipt printing, and go live alongside clinic teams.',
      },
    ],
    architectureTitle: 'Built on Our MediConsult HealthTech Architecture',
    architectureSummary:
      'Draws directly from MediConsult’s booking & outpatient operational design—built cleanly around Kenyan doctor shifts and fast reception M-Pesa payments.',
    architecturePoints: [
      {
        label: 'Clinical Privacy Isolation',
        detail: 'Front-desk billing clerks only view invoice codes, keeping patient diagnoses restricted to clinicians.',
      },
      {
        label: 'Fast Patient Queue Flow',
        detail: 'Tracks Triage -> Consultation -> Lab -> Pharmacy -> Cashier seamlessly without paper files.',
      },
    ],
    secondaryCta: { label: 'View MediConsult Case Study', href: '/case-studies/mediconsult-clinic-booking' },
    relatedLinks: [
      { label: 'MediConsult HealthTech Case Study', href: '/case-studies/mediconsult-clinic-booking' },
      { label: 'Clinic Management Software Kenya', href: '/solutions/clinic-management-software-kenya' },
      { label: 'Clinic System Pricing', href: '/pricing/clinic-system' },
    ],
    faqs: [
      {
        q: 'Can reception staff take deposits via M-Pesa before releasing lab or pharmacy results?',
        a: 'Yes. Unpaid bills flag pending pharmacist/lab release cleanly until M-Pesa STK or Paybill settlement triggers.',
      },
      {
        q: 'Can patients book telehealth or physical clinic slots online?',
        a: 'Yes—both online walk-in booking slots and practitioner teleconsultation calendars work seamlessly.',
      },
      {
        q: 'How is patient medical privacy protected under Kenya Data Protection rules?',
        a: 'Role-based access ensures receptionists and accountants cannot read clinical SOAP notes, paired with audit logging on every chart access.',
      },
      {
        q: 'Can we track corporate / insurance co-pay balances separately from cash?',
        a: 'Yes. Split billing separates insurance/corporate claims from out-of-pocket M-Pesa co-payments.',
      },
    ],
  },
];

export function getOfferBySlug(slug: string): ProductizedOffer | undefined {
  return PRODUCTIZED_OFFERS.find((o) => o.slug === slug);
}

export function getAllOfferSlugs(): string[] {
  return PRODUCTIZED_OFFERS.map((o) => o.slug);
}
