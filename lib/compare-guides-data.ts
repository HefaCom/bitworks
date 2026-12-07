import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export interface ComparisonMatrixRow {
  criterion: string;
  options: string[];
}

export interface ComparisonGuideData {
  slug: string;
  segment: 'Kenya Payments & Tax' | 'NGO & M&E Stack';
  categoryTag: string;
  title: string;
  metaDescription: string;
  h1: string;
  accentWord: string;
  subtitle: string;
  lastVerified: string;
  verdictBoxes: { title: string; winner: string; detail: string }[];
  headers: string[];
  rows: ComparisonMatrixRow[];
  technicalNotesTitle: string;
  technicalNotes: { label: string; detail: string; code?: string }[];
  candidNoteTitle: string;
  candidNoteBody: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  relatedLinks: { label: string; href: string }[];
  faqs: FaqEntry[];
}

export const COMPARISON_GUIDES: ComparisonGuideData[] = [
  {
    slug: 'pesapal-vs-paystack-vs-flutterwave-kenya',
    segment: 'Kenya Payments & Tax',
    categoryTag: 'Kenya Payment Gateways · Verified 2026',
    title: 'Pesapal vs Paystack vs Flutterwave Kenya (2026) | BitWorks',
    metaDescription:
      '2026 developer & merchant comparison of Pesapal, Paystack, and Flutterwave in Kenya: settlement times, M-Pesa & card support, API DX, and KYC rules.',
    h1: 'Pesapal vs Paystack vs Flutterwave in Kenya',
    accentWord: '(2026 Guide)',
    subtitle:
      'Compare onboarding KYB requirements, M-Pesa + Visa/Mastercard tariffs, KES settlement speed, KRA eTIMS tooling, and developer webhook quality across Kenya’s three largest payment gateways.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      {
        title: 'Best for Kenyan SMEs & Hospitality',
        winner: 'Pesapal Kenya',
        detail: 'Physical POS cards + local bank support + optional eTIMS alignment.',
      },
      {
        title: 'Best Developer API & Subscriptions',
        winner: 'Paystack Kenya',
        detail: 'Clean REST tooling, recurring card tokenization & marketplace splits.',
      },
      {
        title: 'Best Multi-Currency / Cross-Border',
        winner: 'Flutterwave Kenya',
        detail: '30+ African payment methods & USD/EUR/GBP collections.',
      },
    ],
    headers: ['Feature / Benchmark', 'Pesapal Kenya', 'Paystack Kenya', 'Flutterwave Kenya'],
    rows: [
      {
        criterion: 'M-Pesa Collection Fee',
        options: ['~2.9% + KES 10 ref (pesapal.com)', '1.5% capped @ KES 2,000 (paystack.com/ke/pricing)', '~2.9% per domestic txn (flutterwave.com/ke/pricing)'],
      },
      {
        criterion: 'International Card Acquiring',
        options: ['~3.5% Visa / Mastercard', '~2.9% + KES 15–100', '~3.8% International Cards'],
      },
      {
        criterion: 'Settlement Speed',
        options: ['T+1 to Kenyan commercial banks', 'Next business day automated KES payout', 'T+1 multi-currency options'],
      },
      {
        criterion: 'Webhook & Sandbox Developer DX',
        options: ['V3 REST IPN + WooCommerce/Shopify plugins', 'Industry-leading REST + signature verification', 'Broad multi-corridor SDKs'],
      },
      {
        criterion: 'eTIMS Invoicing Alignment',
        options: ['Supports POS fiscal integrations', 'Requires external KRA eTIMS middleware', 'Requires external KRA eTIMS middleware'],
      },
    ],
    technicalNotesTitle: 'KYB Onboarding & When Aggregators Lose Margin to Direct Daraja',
    technicalNotes: [
      {
        label: 'Kenyan Corporate KYB Paperwork Required',
        detail: 'Prepare Business Certificate / Incorporation + CR12, KRA PIN, bank account confirmation letter, and Directors IDs across all three gateways.',
      },
      {
        label: 'Margin Threshold vs Direct Safaricom Daraja',
        detail: 'On pure KES M-Pesa sales exceeding KES 600,000/month, paying 1.5%–2.9% aggregator fees far exceeds the one-time KES 65k–95k investment of direct Daraja STK.',
      },
    ],
    candidNoteTitle: 'When Aggregators Beat Direct Daraja on Day 1',
    candidNoteBody:
      'If you need Visa, Mastercard, and Apple Pay checkout live within 5 days alongside light M-Pesa volume, integrate Paystack or Pesapal first cleanly (KES 55k–110k sprint), then layer direct Daraja STK once Kenyan M-Pesa GMV scales.',
    primaryCta: { label: 'Integrate Your Payment Gateway', href: '/get-a-quote?service=gateway' },
    secondaryCta: { label: 'Calculate M-Pesa Margin Impact', href: '/tools/mpesa-fee-calculator' },
    relatedLinks: [
      { label: 'Daraja Direct vs Payment Gateway', href: '/compare/daraja-direct-vs-payment-gateway' },
      { label: 'Daraja vs Kopo Kopo vs Tingg', href: '/compare/daraja-vs-kopo-kopo-vs-tingg' },
      { label: '14-Day M-Pesa STK Push Sprint', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'M-Pesa Integration Services Kenya', href: '/services/mpesa-integration-kenya' },
    ],
    faqs: [
      { q: 'Which Kenyan gateway settles M-Pesa and card funds fastest to a local bank account?', a: 'All three target next-business-day (`T+1`) bank settlement once merchant KYB clears cleanly; Paystack is widely praised for predictable automated KES payouts.' },
      { q: 'Does Paystack Kenya support KES subscriptions and split payouts cleanly?', a: 'Yes—Paystack subscriptions handle tokenized card billing alongside marketplace sub-account splits cleanly.' },
      { q: 'When does Pesapal beat Flutterwave or Paystack for local retail?', a: 'Tourism, hospitality, schools, and brick-and-mortar shops needing physical card swipe POS terminals alongside online payments benefit strongly from Pesapal.' },
      { q: 'Can we switch between Paystack/Pesapal and direct Safaricom Daraja later?', a: 'Yes—clean abstraction interfaces let you route KES M-Pesa traffic directly through Daraja while retaining cards on Paystack/Pesapal.' },
    ],
  },
  {
    slug: 'daraja-direct-vs-payment-gateway',
    segment: 'Kenya Payments & Tax',
    categoryTag: 'Payment Architecture Decision · Kenya',
    title: 'Daraja Direct vs Payment Gateway: Which Fits? | BitWorks',
    metaDescription:
      'Should you integrate Safaricom Daraja directly or use Pesapal/Paystack? Compare setup speed, recurring transaction fees, cards, and reconciliation.',
    h1: 'Daraja Direct vs Payment Gateway:',
    accentWord: 'Which Fits Best?',
    subtitle:
      'Avoid building the wrong checkout architecture on Day 1. Model one-time Daraja engineering cost against recurring gateway commissions, international cards, and B2C bulk disbursements.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      {
        title: 'Choose Gateway (Paystack / Pesapal)',
        winner: 'MVP / Multi-Card Speed',
        detail: 'Need Visa/Mastercard quickly or launching with < KES 500k monthly volume.',
      },
      {
        title: 'Choose Direct Safaricom Daraja',
        winner: 'Scale / FinTech / B2C',
        detail: 'High KES volume, zero % aggregator markup, SACCO/NGO bulk B2C disbursements.',
      },
      {
        title: 'Choose Hybrid Dual-Rail',
        winner: 'Best of Both Worlds',
        detail: 'Route M-Pesa straight via Daraja + route Visa/Mastercard via Paystack/Pesapal.',
      },
    ],
    headers: ['Comparison Factor', 'Safaricom Daraja Direct', 'Payment Gateway (Paystack / Pesapal)'],
    rows: [
      { criterion: 'Upfront Engineering Sprint', options: ['KES 65k – 95k (14 Days STK)', 'KES 55k – 110k (5–10 Business Days)'] },
      { criterion: 'Per-Transaction Fee (KES)', options: ['Published Safaricom tariff only (0.5% Till cap KES 200)', '1.5% – 2.9%+ ongoing aggregator cut'] },
      { criterion: 'Visa / Mastercard Processing', options: ['No — M-Pesa ecosystem only', 'Yes — Cards, Apple Pay & bank checkout'] },
      { criterion: 'B2C Bulk Stipend / Loan Payouts', options: ['Native Daraja B2C + C2B Paybill matching', 'Limited to merchant settlement transfers'] },
      { criterion: 'Portal & Go-Live Complexity', options: ['Requires Safaricom Portal OTP & `.cer` setup', 'Simple REST API keys post-KYB'] },
    ],
    technicalNotesTitle: 'Hybrid Checkout Pattern: Saving Thousands Without Dropping Cards',
    technicalNotes: [
      {
        label: 'GMV Break-Even Math',
        detail: 'At KES 2,000,000/month in Kenyan M-Pesa collections, a 1.5% gateway fee costs KES 30,000 every single month (KES 360,000/year)—versus one-time Daraja STK setup.',
      },
      {
        label: 'Hybrid Payment Selector',
        detail: 'Clicking "Pay with M-Pesa" hits your direct Daraja `/stkpush` endpoint; clicking "Pay with Card" redirects smoothly to Paystack/Pesapal.',
      },
    ],
    candidNoteTitle: 'Early MVP Recommendation: Do Not Over-Engineer Under KES 500k/Mo',
    candidNoteBody:
      'If an early-stage Kenyan startup is still validating product-market fit under KES 500,000/month, launch rapidly with Paystack/Pesapal in days and upgrade M-Pesa onto direct Daraja once traction proves out.',
    primaryCta: { label: 'Help Me Choose & Build', href: '/get-a-quote?service=mpesa' },
    secondaryCta: { label: 'Compare M-Pesa Integration Costs', href: '/pricing/mpesa-integration' },
    relatedLinks: [
      { label: 'M-Pesa Integration Pricing', href: '/pricing/mpesa-integration' },
      { label: 'M-Pesa Charges Calculator', href: '/tools/mpesa-fee-calculator' },
      { label: 'Pesapal vs Paystack vs Flutterwave', href: '/compare/pesapal-vs-paystack-vs-flutterwave-kenya' },
      { label: '14-Day STK Push Sprint', href: '/offers/mpesa-stk-push-14-days' },
    ],
    faqs: [
      { q: 'Do I need an existing registered Paybill or Till before using Daraja directly?', a: 'Yes—Safaricom requires an active commercial Buy Goods Till or Paybill linked to Business Administrator OTP verification.' },
      { q: 'Does Safaricom Daraja handle Visa, Mastercard, or international USD cards?', a: 'No. Daraja handles Safaricom M-Pesa exclusively; international cards require an acquiring gateway like Paystack, Pesapal, Flutterwave, or Stripe.' },
      { q: 'Which option is required for SACCOs and NGOs running bulk B2C payouts?', a: 'Direct Safaricom Daraja B2C (paired with strict Maker-Checker approvals) is essential for automated salary, loan, and CVA relief disbursements.' },
    ],
  },
  {
    slug: 'daraja-vs-kopo-kopo-vs-tingg',
    segment: 'Kenya Payments & Tax',
    categoryTag: 'Merchant Rail Comparison · Verified 2026',
    title: 'Daraja vs Kopo Kopo vs Tingg in Kenya (2026) | BitWorks',
    metaDescription:
      'Compare Safaricom Daraja, Kopo Kopo K2 Connect, and Cellulant Tingg for Kenyan businesses: webhooks, Till/Paybill rules, multi-network, and fees.',
    h1: 'Daraja vs Kopo Kopo vs Tingg for',
    accentWord: 'Kenyan Merchants',
    subtitle:
      'Choosing between direct Safaricom Daraja ownership, Kopo Kopo K2 Connect rapid Buy Goods webhooks, and Cellulant Tingg cross-telco African payments.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      { title: 'Best Direct M-Pesa Ownership', winner: 'Safaricom Daraja', detail: 'Full control over Paybill/Till, C2B validation rules, and B2C API.' },
      { title: 'Fastest Buy Goods Till + Bank Sweep', winner: 'Kopo Kopo K2 Connect', detail: 'Clean HMAC webhooks and bank settlements without Safaricom portal friction.' },
      { title: 'Best Cross-Telco East Africa', winner: 'Cellulant Tingg', detail: 'Airtel Money, Equitel, M-Pesa & cross-border telco aggregation.' },
    ],
    headers: ['Dimension', 'Safaricom Daraja Direct', 'Kopo Kopo K2 Connect', 'Cellulant Tingg'],
    rows: [
      { criterion: 'Primary Audience', options: ['All Kenyan SMEs, SACCOs, NGOs & Apps', 'Retail Tills, Salons, Restaurants & SMEs', 'Pan-African Enterprises & Utilities'] },
      { criterion: 'Webhook Security Model', options: ['HTTPS + Safaricom IPs + TransID verify', 'Signed HMAC-SHA256 webhook headers', 'Signed JWT / REST checkout callbacks'] },
      { criterion: 'Multi-Telco (Airtel / MTN / etc.)', options: ['M-Pesa only', 'M-Pesa focused (K2 Till)', 'Airtel Money, MTN MoMo, M-Pesa, Cards'] },
      { criterion: 'C2B Paybill Validation Rejection', options: ['Yes — synchronous reject before settlement', 'Till confirmation notifications', 'Checkout validation hooks'] },
    ],
    technicalNotesTitle: 'Webhook Security & Migrating Cleanly Off Aggregators',
    technicalNotes: [
      {
        label: 'HMAC Signature Verification (K2 Connect) vs Daraja',
        detail: 'Always validate HMAC-SHA256 digest headers on Kopo Kopo events and enforce idempotent `TransID` database locks across both K2 and Daraja.',
      },
      {
        label: 'Zero-Downtime Migration Pattern',
        detail: 'When outgrowing Kopo Kopo onto a dedicated Safaricom Paybill, keep K2 webhooks listening temporarily for 14 days while new checkouts swap over to Daraja.',
      },
    ],
    candidNoteTitle: 'Why Startups Often Prototype on K2 Connect Before Direct Paybill Approval',
    candidNoteBody:
      'Kopo Kopo K2 Connect simplifies initial Buy Goods Till registration and scheduled bank settlements rapidly—while high-volume SaaS, schools, and lenders usually upgrade to dedicated Safaricom Paybill Daraja.',
    primaryCta: { label: 'Integrate Daraja or K2 Connect', href: '/get-a-quote?service=mpesa' },
    secondaryCta: { label: 'Daraja Go-Live Support', href: '/offers/daraja-go-live-support' },
    relatedLinks: [
      { label: 'Buy Goods Till vs Paybill Guide', href: '/compare/buy-goods-till-vs-paybill' },
      { label: 'Daraja Direct vs Payment Gateway', href: '/compare/daraja-direct-vs-payment-gateway' },
      { label: 'M-Pesa STK Push 14-Day Sprint', href: '/offers/mpesa-stk-push-14-days' },
    ],
    faqs: [
      { q: 'Can Kopo Kopo webhooks trigger instant software activations just like Daraja STK Push?', a: 'Yes—K2 Connect supports asynchronous webhook triggers and STK Push initiation onto your Kopo Kopo Till cleanly.' },
      { q: 'When does Cellulant Tingg make more sense than Safaricom Daraja?', a: 'When collecting across Uganda/Tanzania/Rwanda Airtel Money and MTN MoMo corridors inside one enterprise regional platform.' },
      { q: 'Do you support migrating an existing Kopo Kopo integration to direct Daraja?', a: 'Yes—without losing pending historical invoices.' },
    ],
  },
  {
    slug: 'buy-goods-till-vs-paybill',
    segment: 'Kenya Payments & Tax',
    categoryTag: 'Safaricom Shortcode Architecture · Kenya',
    title: 'Buy Goods Till vs Paybill: Fees & API Guide | BitWorks',
    metaDescription:
      'Compare Safaricom M-Pesa Buy Goods Till vs Paybill in Kenya: transaction fees, account number matching, Daraja C2B webhooks, and bank settlement.',
    h1: 'Buy Goods Till vs Paybill:',
    accentWord: 'Fees, APIs & Setup',
    subtitle:
      'Understand Safaricom fee rules, why schools/landlords/SACCOs require Paybill Account Numbers, and avoid the classic Daraja `Head Office vs Store Number` API bug.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      { title: 'Walk-In Retail & Shops', winner: 'Buy Goods Till', detail: '0% customer fee under KES 200; 0.5% merchant fee capped at KES 200.' },
      { title: 'Invoices, Rent, Schools & SACCOs', winner: 'Business Paybill', detail: 'Mandatory `Account Number` (`BillRefNumber`) auto-reconciles offline deposits.' },
    ],
    headers: ['Technical / Financial Metric', 'Buy Goods Till (CustomerBuyGoodsOnline)', 'Paybill (CustomerPayBillOnline)'],
    rows: [
      { criterion: 'Account Number Prompt (`BillRefNumber`)', options: ['None on manual SIM toolkit pay', 'Mandatory — matches Invoice / Admission / Member ID'] },
      { criterion: 'Merchant vs Customer Fee Split', options: ['Merchant pays 0.5% (>KES 200, max KES 200)', 'Configurable Customer-Pays OR Business-Pays tiers'] },
      { criterion: 'Daraja STK `TransactionType`', options: ['`CustomerBuyGoodsOnline`', '`CustomerPayBillOnline`'] },
      { criterion: 'Critical Daraja Trap (`BusinessShortCode` vs `PartyB`)', options: ['`BusinessShortCode` = Head Office (HO), `PartyB` = Store Till!', 'Both `BusinessShortCode` & `PartyB` = Paybill Shortcode'] },
    ],
    technicalNotesTitle: 'Fixing the Head-Office vs Store-Number Buy Goods Trap',
    technicalNotes: [
      {
        label: 'Most Common Till Integration Bug',
        detail: 'Developers frequently pass the public 6-digit Till number in BOTH `BusinessShortCode` and `PartyB`. In Daraja STK against a Buy Goods Till, `BusinessShortCode` and password hash must use your **Head Office (HO) Shortcode**, while `PartyB` uses the **Till / Store Number**!',
        code: `{\n  "BusinessShortCode": "HEAD_OFFICE_CODE",\n  "TransactionType": "CustomerBuyGoodsOnline",\n  "PartyB": "STORE_TILL_NUMBER"\n}`,
      },
    ],
    candidNoteTitle: 'Matching Offline Till Payments Without Account Numbers',
    candidNoteBody:
      'Because manual Till customers cannot type an invoice ID, automated reconciliation relies on `MSISDN` phone match + exact checkout amount + Suspense Queue manual allocation—making Paybill overwhelmingly cleaner for recurring billing.',
    primaryCta: { label: 'Automate Paybill / Till Reconciliation', href: '/offers/mpesa-paybill-reconciliation' },
    secondaryCta: { label: 'Calculate Exact M-Pesa Tariffs', href: '/tools/mpesa-fee-calculator' },
    relatedLinks: [
      { label: 'Automated Paybill Reconciliation Sprint', href: '/offers/mpesa-paybill-reconciliation' },
      { label: 'M-Pesa Charges Calculator', href: '/tools/mpesa-fee-calculator' },
      { label: 'STK Push vs C2B Architecture', href: '/compare/stk-push-vs-c2b' },
    ],
    faqs: [
      { q: 'Can Safaricom C2B webhooks and STK Push work on a Buy Goods Till number?', a: 'Yes—provided your Head Office shortcode has Lipa Na M-Pesa / C2B products enabled in the Daraja Portal.' },
      { q: 'Why is Paybill strongly preferred for schools, landlords, SaaS, and SACCOs?', a: 'The `Account Number` (`BillRefNumber`) field binds every transaction directly to a Student Admission ID, House Number, or Invoice Ref without ambiguity.' },
      { q: 'Can we connect multiple branch Till numbers into one central POS/ERP dashboard?', a: 'Yes—webhook metadata identifies exact branch Store/Till numbers cleanly inside centralized inventory reporting.' },
    ],
  },
  {
    slug: 'stk-push-vs-c2b',
    segment: 'Kenya Payments & Tax',
    categoryTag: 'Daraja Flow Architecture · Kenya',
    title: 'STK Push vs C2B: Which M-Pesa API Fits You? | BitWorks',
    metaDescription:
      'Understand when to use M-Pesa STK Push vs C2B Validation & Confirmation webhooks in Kenya—and why production apps often combine both.',
    h1: 'STK Push vs C2B: Which M-Pesa API',
    accentWord: 'Should You Implement?',
    subtitle:
      'Combine synchronous checkout ease (`STK Push`) with bulletproof offline Paybill fallback (`C2B Validation & Confirmation`) so dual-SIM phone drops or network delays never lose sales.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      { title: 'Use Express STK Push When', winner: 'Web & App Checkout', detail: 'User sits actively on screen ready to tap PIN immediately.' },
      { title: 'Use C2B Webhooks When', winner: 'Bills, Rent & USSD', detail: 'User pays manually later via M-Pesa menu using your Account Reference.' },
      { title: 'Use Hybrid STK + C2B When', winner: 'Zero Dropped Orders', detail: 'Auto-display manual Paybill fallback whenever STK returns 1037 timeout.' },
    ],
    headers: ['Architecture Trait', 'Express STK Push', 'C2B Validation / Confirmation'],
    rows: [
      { criterion: 'Initiator Direction', options: ['Server pushes USSD prompt to handset', 'Customer initiates manually via SIM/App'] },
      { criterion: 'SIM Toolkit / Dual-SIM Risk', options: ['Fails (`1037`) if old SIM or dual-SIM lock', 'Zero dependency on push popups'] },
      { criterion: 'Pre-Payment Rejection Power', options: ['N/A — your server computes exact amount', '`ValidationURL` can reject bad Account Numbers (`C2B00012`)'] },
      { criterion: 'Callback Reliability Safeguard', options: ['Use async webhook + STK Query cron fallback', 'Use C2B confirmation + Pull Transactions backfill'] },
    ],
    technicalNotesTitle: 'Dual-SIM Limitations & Validation URL Registration Rules',
    technicalNotes: [
      {
        label: 'Why Kenyan Dual-SIM Phones Drop STK Prompts',
        detail: 'Users on secondary SIM slots or muted SIM Toolkits routinely miss 30-second USSD popups (`ResultCode 1037`). Surfacing instant Paybill fallback (`C2B`) rescues those sales cleanly.',
      },
      {
        label: 'One-Time registerurl Rule',
        detail: 'C2B URLs only register once per production shortcode unless manually rotated on the M-Pesa Org Portal.',
      },
    ],
    candidNoteTitle: 'Preventing Double Credit Between STK Callback and STK Query',
    candidNoteBody:
      'Always lock receipt persistence uniquely on `MpesaReceiptNumber` inside PostgreSQL/MySQL so synchronous callbacks and fallback STK Query checks never double-credit orders.',
    primaryCta: { label: 'Build M-Pesa STK + Fallback', href: '/offers/mpesa-stk-push-14-days' },
    secondaryCta: { label: 'Decode Daraja ResultCodes', href: '/tools/daraja-error-decoder' },
    relatedLinks: [
      { label: 'Daraja Error Decoder Tool', href: '/tools/daraja-error-decoder' },
      { label: '14-Day STK Push Sprint', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'Automated Paybill Reconciliation', href: '/offers/mpesa-paybill-reconciliation' },
    ],
    faqs: [
      { q: 'Can I use C2B Validation URL to reject payments made to an invalid account number?', a: 'Yes—setting `ResponseType: Cancelled` on C2B registration allows rejecting misspelled account refs synchronously before subscriber funds clear.' },
      { q: 'Do STK Push and C2B work simultaneously on the same Paybill shortcode?', a: 'Yes—they complement each other natively on one shared business Paybill.' },
    ],
  },
  {
    slug: 'etims-vscu-vs-oscu',
    segment: 'Kenya Payments & Tax',
    categoryTag: 'KRA Fiscal Integration · Verified 2026',
    title: 'eTIMS VSCU vs OSCU: Which Should You Choose? | BitWorks',
    metaDescription:
      'Compare KRA eTIMS VSCU and OSCU for Kenyan POS, SaaS, and ERP systems: offline signing, infrastructure, multi-branch setups, and integration cost.',
    h1: 'eTIMS VSCU vs OSCU: Which Does Your',
    accentWord: 'Business Need?',
    subtitle:
      'Choose cleanly between KRA cloud-to-cloud OSCU webhooks and local VSCU Virtual Sales Control Units before commissioning custom POS or ERP integration sprints.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      { title: 'Choose OSCU (Online SCU)', winner: 'Cloud SaaS / Web ERPs / E-Commerce', detail: 'Pure HTTP/JSON cloud API calling KRA directly without branch local jars.' },
      { title: 'Choose VSCU (Virtual SCU)', winner: 'Busy Physical Retail / Pharmacies', detail: 'Local controller runs inside store LAN ensuring offline receipt signing.' },
    ],
    headers: ['Technical Dimension', 'OSCU (Online Sales Control Unit)', 'VSCU (Virtual Sales Control Unit)'],
    rows: [
      { criterion: 'Deployment Architecture', options: ['Cloud-to-Cloud REST API endpoints', 'Local `.jar`/Docker service running per branch network'] },
      { criterion: 'Offline Branch Checkout Behavior', options: ['Requires offline fiscal queue delaying official QR until sync', 'Signs queued invoices locally via store VSCU container'] },
      { criterion: 'Best Fit Businesses', options: ['SaaS, B2B ERPs, WooCommerce/Web apps, High-uptime HQ', 'Supermarkets, hardwares, multi-till rural/busy retail'] },
      { criterion: 'BitWorks Integration Sprint', options: ['KES 180k – 340k (2–3 Weeks)', 'KES 180k – 450k (Branch Setup Dependent)'] },
    ],
    technicalNotesTitle: 'Critical eTIMS Implementation Safeguards',
    technicalNotes: [
      {
        label: 'Sequential invcNo Concurrency Locking',
        detail: 'Running parallel tills without database serial locking generates duplicate `invcNo` errors on KRA verification. Enforce sequential allocation cleanly at transaction commit.',
      },
      {
        label: 'Honest Registration Boundary',
        detail: 'Businesses onboard their own KRA eTIMS CU profile directly with KRA; BitWorks integrates technical JSON payloads and error recovery cleanly against your sandbox/production CU keys.',
      },
    ],
    candidNoteTitle: 'Note for Small Businesses Under 15 Invoices/Day',
    candidNoteBody:
      'Micro businesses raising fewer than 10–15 receipts daily should use KRA’s free eTIMS Lite web portal or USSD service (`*222#`) instead of commissioning bespoke API integrations.',
    primaryCta: { label: 'Scope eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
    secondaryCta: { label: 'Book 5-Day eTIMS Readiness Audit', href: '/offers/etims-readiness-audit' },
    relatedLinks: [
      { label: 'KRA eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
      { label: '5-Day eTIMS Readiness Audit', href: '/offers/etims-readiness-audit' },
      { label: 'eTIMS Integration Pricing', href: '/pricing/etims-integration' },
    ],
    faqs: [
      { q: 'Can an OSCU cloud POS still issue sales if store Wi-Fi drops temporarily?', a: 'Yes—clean POS middleware buffers orders locally and dispatches OSCU fiscalization automatically as soon as connectivity restores.' },
      { q: 'How many VSCU instances do we need for a 5-branch supermarket chain?', a: 'Each distinct registered physical branch `bhfId` maintains an isolated branch control unit instance mapped cleanly inside multi-branch ERP setups.' },
    ],
  },

  // ── 2 Flagship NGO & M&E Comparisons (BW-025) ─────────────────────────
  {
    slug: 'kobotoolbox-vs-odk-vs-commcare',
    segment: 'NGO & M&E Stack',
    categoryTag: 'Open Field Data Tools · Verified 2026',
    title: 'KoboToolbox vs ODK vs CommCare: Program Guide | BitWorks',
    metaDescription:
      '2026 comparison of KoboToolbox, ODK Central, and CommCare for NGOs: verified pricing caps, offline case management, API limits, and integration cost.',
    h1: 'KoboToolbox vs ODK vs CommCare:',
    accentWord: 'Which Fits Your Program?',
    subtitle:
      'An objective M&E architect comparison citing verified hosting quotas, offline longitudinal case follow-up limits, and when a shared PostgreSQL pipeline beats buying pricey SaaS upgrades.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      { title: 'Best Free Survey Launchpad', winner: 'KoboToolbox Community', detail: 'Zero cost up to 5,000 monthly submissions & 1 GB media.' },
      { title: 'Best Self-Hosted Scale & Standards', winner: 'ODK Central', detail: 'Full XLSForm parity running uncapped on your own $15–$40/mo cloud VPS.' },
      { title: 'Best Longitudinal CHW Case Tracking', winner: 'Dimagi CommCare', detail: 'Out-of-the-box offline multi-visit maternal/patient follow-up (`~$100–$120+/mo`).' },
    ],
    headers: ['Capability / Constraint (Verified)', 'KoboToolbox', 'ODK Central', 'CommCare'],
    rows: [
      { criterion: 'Hosted Pricing / Free Cap', options: ['Free up to 5,000 subs/mo & 1 GB media (kobotoolbox.org)', 'Self-host FREE (~$15–$40 VPS) or ODK Cloud $199–$499/mo (getodk.org)', 'Pro plans typically $100–$120+/mo escalating by users/features (dimagi.com)'] },
      { criterion: 'Form Standard Portability', options: ['XLSForm Open Standard', 'XLSForm Open Standard (Original Author)', 'Proprietary XML / Form Builder'] },
      { criterion: 'Offline Case Follow-Up Across Visits', options: ['Limited (Survey-oriented)', 'Emerging via ODK Entities', 'Mature multi-visit offline case trees'] },
      { criterion: 'Direct BI / OData Speed on 50k+ Rows', options: ['OData often times out on nested repeat groups', 'Clean REST/OData + Easy PostgreSQL ETL sync', 'Exports via paid tier connectors'] },
    ],
    technicalNotesTitle: 'Escaping Kobo 5,000-Submission Caps Without Retraining Field Teams',
    technicalNotes: [
      {
        label: '100% XLSForm Portability',
        detail: 'KoboToolbox and ODK Central run on the exact same XLSForm format and near-identical Android apps (`KoboCollect` / `ODK Collect`). Moving to self-hosted ODK Central requires zero questionnaire rewriting.',
      },
      {
        label: 'Solving Repeat-Group Crashes in Power BI',
        detail: 'Connecting Power BI straight to live OData endpoints breaks on nested household/child repeat groups. Pipe ODK/Kobo v2 API into normalized PostgreSQL tables instead.',
      },
    ],
    candidNoteTitle: 'When You Do Not Need Custom Code At All',
    candidNoteBody:
      'Running one baseline household survey under 4,000 responses/month? Keep free KoboToolbox Community plus clean Excel templates—save your donor budget until multi-partner volume or M-Pesa reconciliation creates actual friction.',
    primaryCta: { label: 'Integrate KoboToolbox or ODK', href: '/offers/kobotoolbox-odk-custom-integration' },
    secondaryCta: { label: 'Run Data Readiness Check', href: '/tools/ngo-data-readiness-assessment' },
    relatedLinks: [
      { label: 'KoboToolbox & ODK Custom Sprint', href: '/offers/kobotoolbox-odk-custom-integration' },
      { label: 'Offline Data Collection App Kenya', href: '/solutions/offline-data-collection-app-kenya' },
      { label: 'Survey Sample Size Calculator', href: '/tools/sample-size-calculator' },
    ],
    faqs: [
      { q: 'Can we migrate existing KoboToolbox XLSForms directly to ODK Central without rewriting?', a: 'Yes—both share the open XLSForm spec cleanly.' },
      { q: 'What happens when we hit KoboToolbox’s free 5,000 monthly submission cap mid-survey?', a: 'BitWorks deploys a private ODK Central server on your organization cloud in 3–5 days, backfills historical data cleanly, and removes submission caps permanently.' },
      { q: 'When is CommCare worth its monthly SaaS cost over Kobo or ODK?', a: 'Multi-year community health worker (`CHW`) programs tracking offline medical case follow-ups across dozens of clinics before deploying custom software.' },
    ],
  },
  {
    slug: 'custom-me-system-vs-off-the-shelf',
    segment: 'NGO & M&E Stack',
    categoryTag: 'Build vs Buy 3-Year TCO · Verified 2026',
    title: 'Custom M&E System vs Off-the-Shelf Tools | BitWorks',
    metaDescription:
      'Compare building a custom M&E platform vs subscribing to TolaData, ActivityInfo, Sopact, or DevResults: 3-year costs, M-Pesa CVA, and data ownership.',
    h1: 'Custom M&E System vs Off-the-Shelf Software:',
    accentWord: 'An Honest Guide',
    subtitle:
      'Model real 36-month Total Cost of Ownership across foreign SaaS platforms (`DevResults`, `TolaData`, `ActivityInfo`), local SaaS (`eSuivi`), and build-to-own engineering.',
    lastVerified: '2026-08-15',
    verdictBoxes: [
      { title: 'Buy Off-the-Shelf SaaS When', winner: 'Short < 2-Yr Grants / Standard KPIs', detail: 'No custom M-Pesa payouts, no offline deduplication, and modest user counts.' },
      { title: 'Build Custom When', winner: 'Multi-Partner / M-Pesa CVA / >2 Yrs', detail: 'Unlimited partner seats, Safaricom B2C linkage, and full closeout archive continuity.' },
    ],
    headers: ['Dimension / Verified Cost', 'Off-the-Shelf M&E SaaS (TolaData / DevResults / ActivityInfo)', 'BitWorks Build-to-Own M&E System'],
    rows: [
      { criterion: 'Verified Recurring Fee Range', options: ['ActivityInfo €545–€3,700+/yr · TolaData €69–€899+/mo · DevResults $28k–$91k/yr · eSuivi local tiers', 'One-time build ($3.5k Pipeline / $8.5k–$12.3k Core) + ~$15–$50/mo own VPS hosting'] },
      { criterion: 'External Sub-Grantee / Donor Logins', options: ['Often restricted or billed per additional editor/seat', 'Unlimited partner, enumerator & viewer seats ($0 per seat)'] },
      { criterion: 'Native Safaricom M-Pesa CVA B2C Reconciliation', options: ['Requires brittle manual CSV exports & imports', 'Native Maker-Checker Daraja B2C pipeline directly tied to Beneficiary IDs'] },
      { criterion: 'Post-Grant Data Accessibility', options: ['Loses active workspace access once annual SaaS budget ends', 'Archive & database remain permanently alive in your NGO cloud'] },
    ],
    technicalNotesTitle: 'Avoiding Vendor Lock-In With The Hybrid Sweet Spot',
    technicalNotes: [
      {
        label: 'Reinvent Nothing Commodity',
        detail: 'Never build custom mobile survey form designers from scratch—pair free open-source ODK Central / KoboToolbox with custom SQL warehousing, deduplication, and M-Pesa B2C middleware.',
      },
      {
        label: 'Zero IT Risk If Engineers Leave',
        detail: 'Standard TypeScript/Next.js + PostgreSQL stacks on Docker with clear schema docs can be maintained effortlessly by any Kenyan software team or optional BitWorks SLA.',
      },
    ],
    candidNoteTitle: 'When Foreign SaaS Clearly Wins',
    candidNoteBody:
      'Need basic indicator tables live tomorrow morning for one program under €3,000/yr with zero Safaricom payouts? Subscribe directly to ActivityInfo or TolaData instead of paying custom build overhead.',
    primaryCta: { label: 'Compare Grant Budget With Architect', href: '/book-a-call?segment=ngo_me' },
    secondaryCta: { label: 'View Grant-Cycle Pricing', href: '/pricing/me-system' },
    relatedLinks: [
      { label: 'M&E System Development Cost', href: '/pricing/me-system' },
      { label: 'An M&E System in 30 Days', href: '/offers/me-system-in-30-days' },
      { label: "M&E Systems Buyer's Guide", href: '/resources/me-systems-buyers-guide' },
    ],
    faqs: [
      { q: 'When is buying an off-the-shelf M&E SaaS smarter than custom software?', a: 'When timelines are under 7 days, reporting covers standard indicator counts cleanly, and no Safaricom B2C payouts or cross-partner deduplication exist.' },
      { q: 'Why do custom systems become cheaper by Year 2–3?', a: 'No recurring USD/EUR software subscriptions compound over multi-year consortium extensions.' },
      { q: 'What happens to hosting costs after our main donor grant closes?', a: 'Archiving your system on minimal VPS hosting costs ~$15–$50/month with zero license shutoffs.' },
    ],
  },
];

export function getComparisonGuideBySlug(slug: string): ComparisonGuideData | undefined {
  return COMPARISON_GUIDES.find((c) => c.slug === slug);
}

export function getAllComparisonGuideSlugs(): string[] {
  return COMPARISON_GUIDES.map((c) => c.slug);
}
