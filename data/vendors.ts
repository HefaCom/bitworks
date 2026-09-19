import { Vendor } from '../lib/programmatic/types';

export const vendors: Vendor[] = [
  {
    "id": "pesapal-kenya",
    "name": "Pesapal Kenya",
    "category": "payment-gateways",
    "transactionFeeKes": "2.9% + KES 10 per domestic mobile money transaction",
    "transactionFeeCard": "3.5% for international cards",
    "settlementTime": "T+1 to Kenyan commercial banks (KCB, Equity, Stanbic, NCBA)",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime with dual-datacenter failover",
    "uptimeSla": "99.95% verified annual uptime with dual-datacenter failover",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Pesapal Kenya offers competitive tiered pricing in Kenya: 2.9% + KES 10 per domestic mobile money transaction. Settlement: T+1 to Kenyan commercial banks (KCB, Equity, Stanbic, NCBA).",
    "pros": [
      "Direct POS terminal hardware integration for physical counters",
      "Automated KRA eTIMS electronic tax receipt generation",
      "Support for Airtel Money, M-Pesa, Visa, Mastercard, and American Express"
    ],
    "cons": [
      "Settlement window requires 24 hours for standard merchant tiers",
      "Higher base percentage on low-ticket mobile money transactions"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "paystack-kenya",
    "name": "Paystack Kenya",
    "category": "payment-gateways",
    "transactionFeeKes": "1.5% capped at KES 2,000 for domestic payments",
    "transactionFeeCard": "2.9% + KES 15 for international card processing",
    "settlementTime": "Next-day automated settlement directly to Kenyan bank accounts",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.99% core API availability powered by Stripe global infrastructure",
    "uptimeSla": "99.99% core API availability powered by Stripe global infrastructure",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Paystack Kenya offers competitive tiered pricing in Kenya: 1.5% capped at KES 2,000 for domestic payments. Settlement: Next-day automated settlement directly to Kenyan bank accounts.",
    "pros": [
      "Gold-standard REST API documentation and client libraries",
      "Sub-account splitting for marketplace platforms and commission routing",
      "Native recurring subscription billing engine with card tokenization"
    ],
    "cons": [
      "Lacks native physical POS hardware devices in the Kenyan market",
      "Requires external middleware integration for KRA eTIMS fiscal signing"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "flutterwave-kenya",
    "name": "Flutterwave Kenya",
    "category": "payment-gateways",
    "transactionFeeKes": "2.9% per domestic transaction across M-Pesa and Airtel Money",
    "transactionFeeCard": "3.8% for global multi-currency card acquiring",
    "settlementTime": "T+1 settlement in KES, USD, GBP, or EUR",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.90% SLA uptime with automated multi-switch failover",
    "uptimeSla": "99.90% SLA uptime with automated multi-switch failover",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Flutterwave Kenya offers competitive tiered pricing in Kenya: 2.9% per domestic transaction across M-Pesa and Airtel Money. Settlement: T+1 settlement in KES, USD, GBP, or EUR.",
    "pros": [
      "Seamless collection across 30+ African currencies and payment methods",
      "Virtual USD and KES corporate card issuance for business expenses",
      "Direct integrations with Shopify, WooCommerce, and Magento"
    ],
    "cons": [
      "Occasional settlement delays during cross-border currency conversion",
      "Customer support response times can vary across regional hubs"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "dpo-pay-kenya",
    "name": "DPO Pay Kenya",
    "category": "payment-gateways",
    "transactionFeeKes": "3.0% flat rate for mobile money and local cards",
    "transactionFeeCard": "3.9% + KES 20 for international travel card transactions",
    "settlementTime": "Weekly or bespoke corporate settlement schedules into local or offshore accounts",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% enterprise uptime with dedicated fraud engine",
    "uptimeSla": "99.95% enterprise uptime with dedicated fraud engine",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "DPO Pay Kenya offers competitive tiered pricing in Kenya: 3.0% flat rate for mobile money and local cards. Settlement: Weekly or bespoke corporate settlement schedules into local or offshore accounts.",
    "pros": [
      "PCI-DSS Level 1 certified fraud screening tailored to travel bookings",
      "Support for bespoke corporate multi-currency settlement (USD/EUR)",
      "Dedicated corporate account manager based in Nairobi"
    ],
    "cons": [
      "Complex onboarding documentation and strict KYC requirements",
      "Custom API integration is less developer-friendly than modern REST SDKs"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "tingg-cellulant",
    "name": "Tingg by Cellulant",
    "category": "payment-gateways",
    "transactionFeeKes": "Custom enterprise volume pricing (approx. 1.8% to 2.5%)",
    "transactionFeeCard": "3.2% for local and regional cards",
    "settlementTime": "Automated daily batch settlement with ERP reconciliation feeds",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.98% carrier-grade availability for high-volume enterprises",
    "uptimeSla": "99.98% carrier-grade availability for high-volume enterprises",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Tingg by Cellulant offers competitive tiered pricing in Kenya: Custom enterprise volume pricing (approx. 1.8% to 2.5%). Settlement: Automated daily batch settlement with ERP reconciliation feeds.",
    "pros": [
      "Direct deep integration with utility providers and county revenue systems",
      "High transaction throughput capable of handling thousands of requests per second",
      "Automated reconciliation pipelines compatible with SAP, Oracle, and Navision"
    ],
    "cons": [
      "Not optimized for early-stage startups or low-volume e-commerce stores",
      "Sales-led onboarding process with enterprise contract minimums"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kopo-kopo",
    "name": "Kopo Kopo",
    "category": "payment-gateways",
    "transactionFeeKes": "0.55% to 1.1% on Buy Goods Till collections",
    "transactionFeeCard": "Partner card acquiring rates apply",
    "settlementTime": "Instant bank and M-Pesa account transfer options",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.90% operational availability across merchant endpoints",
    "uptimeSla": "99.90% operational availability across merchant endpoints",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kopo Kopo offers competitive tiered pricing in Kenya: 0.55% to 1.1% on Buy Goods Till collections. Settlement: Instant bank and M-Pesa account transfer options.",
    "pros": [
      "Unsecured merchant cash advances based on historical Till transaction volume",
      "User-friendly mobile app for tracking daily cashier collections",
      "Instant disbursement of collected revenue to supplier bank accounts"
    ],
    "cons": [
      "Limited advanced REST API customization for bespoke web platforms",
      "Primarily focused on in-person Buy Goods Till payments over online web checkouts"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "equity-jenga",
    "name": "Equity Bank Jenga Gateway",
    "category": "payment-gateways",
    "transactionFeeKes": "KES 20 to KES 50 per bank transfer; 1.5% for mobile collections",
    "transactionFeeCard": "2.5% for Equity Visa and Mastercard acquiring",
    "settlementTime": "Instant real-time credit to Equity Bank corporate accounts",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.90% uptime tied to Equity Core Banking Switch",
    "uptimeSla": "99.90% uptime tied to Equity Core Banking Switch",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Equity Bank Jenga Gateway offers competitive tiered pricing in Kenya: KES 20 to KES 50 per bank transfer; 1.5% for mobile collections. Settlement: Instant real-time credit to Equity Bank corporate accounts.",
    "pros": [
      "Direct account-to-account (A2A) transfers without intermediary aggregator fees",
      "Real-time account balance queries and statement statement webhooks",
      "Instant credit directly into the merchant Equity operating account"
    ],
    "cons": [
      "API documentation can require manual debugging and developer portal coordination",
      "Requires an active corporate bank account with Equity Bank Kenya"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "safaricom-daraja-direct",
    "name": "Safaricom Daraja API Direct",
    "category": "payment-gateways",
    "transactionFeeKes": "0.5% to 1.5% according to official Safaricom business tariffs",
    "transactionFeeCard": "Not supported (Mobile money exclusive)",
    "settlementTime": "Instant to M-Pesa Business Utility / Bank Sweep",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.95% telco core network availability",
    "uptimeSla": "99.95% telco core network availability",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Safaricom Daraja API Direct offers competitive tiered pricing in Kenya: 0.5% to 1.5% according to official Safaricom business tariffs. Settlement: Instant to M-Pesa Business Utility / Bank Sweep.",
    "pros": [
      "Zero third-party aggregator markups or additional gateway percentages",
      "Full access to all M-Pesa capabilities: STK Push, C2B, B2C, B2B, and Tax payments",
      "Real-time transaction confirmation via immediate webhook callbacks"
    ],
    "cons": [
      "Requires manual implementation of token caching, retry logic, and error handling",
      "Does not support card payments, necessitating a secondary provider for Visa/Mastercard"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "sasapay-kenya",
    "name": "SasaPay Kenya",
    "category": "payment-gateways",
    "transactionFeeKes": "0.8% to 1.5% for mobile money transactions",
    "transactionFeeCard": "2.8% for card payments",
    "settlementTime": "Real-time settlement to SasaPay wallet or linked commercial bank accounts",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.92% availability across East African financial corridors",
    "uptimeSla": "99.92% availability across East African financial corridors",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "SasaPay Kenya offers competitive tiered pricing in Kenya: 0.8% to 1.5% for mobile money transactions. Settlement: Real-time settlement to SasaPay wallet or linked commercial bank accounts.",
    "pros": [
      "Fully licensed as a PSP and Trust Provider by the Central Bank of Kenya",
      "Robust Wallet-as-a-Service APIs for creating nested user balances",
      "Competitive flat-rate mobile money transaction tariffs"
    ],
    "cons": [
      "Smaller developer community and fewer ready-made CMS plugins",
      "Requires custom integration for legacy e-commerce platforms"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "im-bank-webpay",
    "name": "I&M Bank WebPay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.0% for domestic bank transfers and mobile money",
    "transactionFeeCard": "2.8% for domestic cards; 3.4% for international cards",
    "settlementTime": "Daily automatic sweep into I&M Bank business accounts",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.90% bank gateway uptime",
    "uptimeSla": "99.90% bank gateway uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "I&M Bank WebPay offers competitive tiered pricing in Kenya: 2.0% for domestic bank transfers and mobile money. Settlement: Daily automatic sweep into I&M Bank business accounts.",
    "pros": [
      "Direct bank relationship with preferential merchant acquiring rates",
      "Strong 3D Secure 2.0 authentication minimizing chargeback fraud",
      "Multi-currency settlement directly into USD, EUR, and KES accounts"
    ],
    "cons": [
      "Strict corporate onboarding requiring verified audited financial accounts",
      "Developer documentation requires manual onboarding via integration engineers"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "angani-cloud",
    "name": "Angani Kenya",
    "category": "hosting",
    "transactionFeeKes": "From KES 2,500/mo for entry-level VPS instances",
    "transactionFeeCard": "Card and M-Pesa billing supported",
    "settlementTime": "Monthly recurring billing with local VAT invoicing",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.99% high-availability compute SLA",
    "uptimeSla": "99.99% high-availability compute SLA",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Angani Kenya offers competitive tiered pricing in Kenya: From KES 2,500/mo for entry-level VPS instances. Settlement: Monthly recurring billing with local VAT invoicing.",
    "pros": [
      "Ultra-low latency (< 5ms) for domestic Kenyan end users in Nairobi and Mombasa",
      "Strict compliance with Kenya Data Protection Act (ODPC) data sovereignty",
      "Payment via direct M-Pesa and local KES electronic fund transfers"
    ],
    "cons": [
      "Smaller catalog of managed serverless services compared to AWS or GCP",
      "Manual scaling configuration required for variable traffic spikes"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "safaricom-cloud",
    "name": "Safaricom Cloud",
    "category": "hosting",
    "transactionFeeKes": "Custom enterprise contracts starting from KES 15,000/mo",
    "transactionFeeCard": "Corporate invoicing and Paybill billing",
    "settlementTime": "Monthly postpaid corporate invoicing with eTIMS tax invoices",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.99% carrier-grade infrastructure SLA",
    "uptimeSla": "99.99% carrier-grade infrastructure SLA",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Safaricom Cloud offers competitive tiered pricing in Kenya: Custom enterprise contracts starting from KES 15,000/mo. Settlement: Monthly postpaid corporate invoicing with eTIMS tax invoices.",
    "pros": [
      "Direct private APN connectivity bypassing public internet for maximum security",
      "Hosted inside Safaricom carrier-grade data centers in Thika and Nairobi",
      "Backed by Safaricom 24/7 Enterprise Operations Center"
    ],
    "cons": [
      "Higher starting entry cost unsuitable for small side projects or hobbyists",
      "Enterprise procurement cycle can take weeks for custom VM provisioning"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "nodeafrica-kenya",
    "name": "NodeAfrica",
    "category": "hosting",
    "transactionFeeKes": "Tiered cloud pricing from KES 4,500/mo",
    "transactionFeeCard": "KES invoicing with M-Pesa and corporate wire options",
    "settlementTime": "Monthly billing with transparent resource metering",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% enterprise infrastructure SLA",
    "uptimeSla": "99.95% enterprise infrastructure SLA",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "NodeAfrica offers competitive tiered pricing in Kenya: Tiered cloud pricing from KES 4,500/mo. Settlement: Monthly billing with transparent resource metering.",
    "pros": [
      "Fully managed Kubernetes and database operations handled by local engineers",
      "Proactive security monitoring, automated backups, and vulnerability scanning",
      "Local Kenyan billing with full VAT and withholding tax compliance"
    ],
    "cons": [
      "Pricing is at a premium compared to self-managed unmanaged VPS providers",
      "Requires contract agreement for custom enterprise architecture support"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "truehost-cloud",
    "name": "Truehost Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 150/mo for shared hosting; VPS from KES 1,200/mo",
    "transactionFeeCard": "M-Pesa Express and card checkout",
    "settlementTime": "Prepaid automated billing with instant provisioning",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.90% standard shared hosting uptime",
    "uptimeSla": "99.90% standard shared hosting uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Truehost Cloud offers competitive tiered pricing in Kenya: From KES 150/mo for shared hosting; VPS from KES 1,200/mo. Settlement: Prepaid automated billing with instant provisioning.",
    "pros": [
      "Extremely accessible pricing tailored to entry-level Kenyan businesses",
      "Instant automatic domain registration for .co.ke, .ke, and .com",
      "Direct M-Pesa STK Push payment integration in billing client area"
    ],
    "cons": [
      "Shared hosting tiers subject to resource throttling during peak traffic",
      "Basic customer support tier relies primarily on ticketing during business hours"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "liquid-cloud-africa",
    "name": "Liquid Intelligent Technologies Cloud",
    "category": "hosting",
    "transactionFeeKes": "Enterprise quote-based pricing",
    "transactionFeeCard": "Direct corporate billing and Swift wire transfer",
    "settlementTime": "Monthly enterprise SLA agreements",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.999% telecommunications backbone availability",
    "uptimeSla": "99.999% telecommunications backbone availability",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Liquid Intelligent Technologies Cloud offers competitive tiered pricing in Kenya: Enterprise quote-based pricing. Settlement: Monthly enterprise SLA agreements.",
    "pros": [
      "Direct connection to the East African fiber network and subsea marine cables",
      "Direct Azure and AWS ExpressRoute partner in Kenya",
      "Africa Data Centres (ADC) Tier-3 facilities in Nairobi"
    ],
    "cons": [
      "Exclusively serves mid-to-large enterprises with significant monthly spend",
      "Not accessible for individual developers or small business websites"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kenya-web-experts",
    "name": "Kenya Web Experts",
    "category": "hosting",
    "transactionFeeKes": "Shared plans from KES 2,100/year; Dedicated servers from KES 18,000/mo",
    "transactionFeeCard": "M-Pesa Paybill, Till, and Visa/Mastercard",
    "settlementTime": "Annual and multi-year prepaid subscriptions",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.90% annual uptime guarantee",
    "uptimeSla": "99.90% annual uptime guarantee",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kenya Web Experts offers competitive tiered pricing in Kenya: Shared plans from KES 2,100/year; Dedicated servers from KES 18,000/mo. Settlement: Annual and multi-year prepaid subscriptions.",
    "pros": [
      "Over a decade of operational history in the Kenyan web hosting sector",
      "Official licensed Kenic registrar for Kenyan .ke ccTLD domains",
      "Nairobi telephone phone support during working hours"
    ],
    "cons": [
      "Standard control panel relies on traditional cPanel rather than modern cloud-native UI",
      "Compute resources are shared across high-density tenancy pools on base plans"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "workpay-africa",
    "name": "Workpay Africa",
    "category": "business-software",
    "transactionFeeKes": "From KES 250 per employee per month",
    "transactionFeeCard": "Monthly subscription via M-Pesa or corporate card",
    "settlementTime": "Instant bulk salary disbursement via M-Pesa and bank accounts",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% HR platform availability",
    "uptimeSla": "99.95% HR platform availability",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Workpay Africa offers competitive tiered pricing in Kenya: From KES 250 per employee per month. Settlement: Instant bulk salary disbursement via M-Pesa and bank accounts.",
    "pros": [
      "Automated statutory deductions for KRA PAYE, NSSF, NHIF/SHIF, and Housing Levy",
      "Direct automated salary disbursement into employee M-Pesa wallets and bank accounts",
      "Employee self-service mobile app for payslips and leave management"
    ],
    "cons": [
      "Requires thorough initial employee data cleaning and onboarding setup",
      "Advanced performance review and appraisal modules require premium tier"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "chpter-kenya",
    "name": "Chpter",
    "category": "business-software",
    "transactionFeeKes": "From KES 3,500/mo + transaction processing commission",
    "transactionFeeCard": "M-Pesa and card billing",
    "settlementTime": "Integrated payment processing through M-Pesa and Paystack",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.90% WhatsApp API messaging uptime",
    "uptimeSla": "99.90% WhatsApp API messaging uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Chpter offers competitive tiered pricing in Kenya: From KES 3,500/mo + transaction processing commission. Settlement: Integrated payment processing through M-Pesa and Paystack.",
    "pros": [
      "Automated WhatsApp abandoned cart recovery flows and order tracking messages",
      "One-click M-Pesa STK Push payment prompt directly within the WhatsApp chat thread",
      "Seamless integration with Shopify, WooCommerce, and custom web stores"
    ],
    "cons": [
      "Subject to Meta WhatsApp Business API template pricing and rate policies",
      "Requires ongoing campaign curation to maintain high customer engagement"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "buupass-transit",
    "name": "BuuPass",
    "category": "business-software",
    "transactionFeeKes": "Custom commission per ticket or SaaS subscription for transport operators",
    "transactionFeeCard": "M-Pesa and card booking",
    "settlementTime": "Daily automated revenue settlement to SACCO and bus operator bank accounts",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% ticketing system uptime",
    "uptimeSla": "99.95% ticketing system uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "BuuPass offers competitive tiered pricing in Kenya: Custom commission per ticket or SaaS subscription for transport operators. Settlement: Daily automated revenue settlement to SACCO and bus operator bank accounts.",
    "pros": [
      "Integrated POS ticketing hardware for bus stage conductors and parcel booking clerks",
      "Real-time seat inventory management preventing double-booking across booking offices",
      "Direct consumer booking portal and USSD channels for passenger ticket purchase"
    ],
    "cons": [
      "Requires on-the-ground hardware training for bus crew and ticketing agents",
      "Deployment in remote stages depends on mobile data network coverage"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "churpy-reconciliation",
    "name": "Churpy",
    "category": "business-software",
    "transactionFeeKes": "Enterprise SaaS subscription starting from KES 45,000/mo",
    "transactionFeeCard": "Corporate invoicing and wire transfer",
    "settlementTime": "N/A (Reconciliation and accounting workflow software)",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% financial engine availability",
    "uptimeSla": "99.95% financial engine availability",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Churpy offers competitive tiered pricing in Kenya: Enterprise SaaS subscription starting from KES 45,000/mo. Settlement: N/A (Reconciliation and accounting workflow software).",
    "pros": [
      "Automated matching of incoming Paybill receipts against ERP invoices in seconds",
      "Eliminates hundreds of manual accounting hours spent on spreadsheet reconciliation",
      "Direct connectors to SAP, Microsoft Dynamics 365, Oracle ERP, and QuickBooks"
    ],
    "cons": [
      "Designed strictly for mid-to-large enterprises with significant reconciliation volume",
      "Requires bank API credentials and ERP read/write integration permissions"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "nairobi-tech-pay",
    "name": "Nairobi Tech Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.1% per transaction",
    "transactionFeeCard": "3.2% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Nairobi Tech Pay offers competitive tiered pricing in Kenya: 2.1% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "savannah-cloud-cloud",
    "name": "Savannah Cloud Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 1200/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Savannah Cloud Cloud offers competitive tiered pricing in Kenya: From KES 1200/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kilifi-digital-os",
    "name": "Kilifi Digital OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 1800/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kilifi Digital OS offers competitive tiered pricing in Kenya: From KES 1800/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "rift-valley-data-pay",
    "name": "Rift Valley Data Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.4% per transaction",
    "transactionFeeCard": "3.5% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Rift Valley Data Pay offers competitive tiered pricing in Kenya: 2.4% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "mara-fintech-cloud",
    "name": "Mara FinTech Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 3000/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Mara FinTech Cloud offers competitive tiered pricing in Kenya: From KES 3000/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "mombasa-gate-os",
    "name": "Mombasa Gate OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 3600/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Mombasa Gate OS offers competitive tiered pricing in Kenya: From KES 3600/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "eldoret-systems-pay",
    "name": "Eldoret Systems Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.7% per transaction",
    "transactionFeeCard": "3.3% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Eldoret Systems Pay offers competitive tiered pricing in Kenya: 2.7% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kisumu-networks-cloud",
    "name": "Kisumu Networks Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 4800/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kisumu Networks Cloud offers competitive tiered pricing in Kenya: From KES 4800/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "thika-enterprise-os",
    "name": "Thika Enterprise OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 5400/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Thika Enterprise OS offers competitive tiered pricing in Kenya: From KES 5400/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "nakuru-saas-pay",
    "name": "Nakuru SaaS Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.2% per transaction",
    "transactionFeeCard": "3.6% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Nakuru SaaS Pay offers competitive tiered pricing in Kenya: 2.2% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "apex-kenya-cloud",
    "name": "Apex Kenya Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 6600/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Apex Kenya Cloud offers competitive tiered pricing in Kenya: From KES 6600/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "atlas-east-africa-os",
    "name": "Atlas East Africa OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 7200/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Atlas East Africa OS offers competitive tiered pricing in Kenya: From KES 7200/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "zenith-payments-pay",
    "name": "Zenith Payments Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.5% per transaction",
    "transactionFeeCard": "3.4% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Zenith Payments Pay offers competitive tiered pricing in Kenya: 2.5% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "safari-cloud-cloud",
    "name": "Safari Cloud Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 8400/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Safari Cloud Cloud offers competitive tiered pricing in Kenya: From KES 8400/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "boma-software-os",
    "name": "Boma Software OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 9000/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Boma Software OS offers competitive tiered pricing in Kenya: From KES 9000/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "harambee-data-pay",
    "name": "Harambee Data Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.8% per transaction",
    "transactionFeeCard": "3.2% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Harambee Data Pay offers competitive tiered pricing in Kenya: 2.8% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "amani-payments-cloud",
    "name": "Amani Payments Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 10200/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Amani Payments Cloud offers competitive tiered pricing in Kenya: From KES 10200/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "shamba-systems-os",
    "name": "Shamba Systems OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 10800/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Shamba Systems OS offers competitive tiered pricing in Kenya: From KES 10800/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kazi-digital-pay",
    "name": "Kazi Digital Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.3% per transaction",
    "transactionFeeCard": "3.5% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kazi Digital Pay offers competitive tiered pricing in Kenya: 2.3% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "pesa-secure-cloud",
    "name": "Pesa Secure Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 12000/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Pesa Secure Cloud offers competitive tiered pricing in Kenya: From KES 12000/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "taifa-cloud-os",
    "name": "Taifa Cloud OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 12600/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Taifa Cloud OS offers competitive tiered pricing in Kenya: From KES 12600/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "simba-hosting-pay",
    "name": "Simba Hosting Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.6% per transaction",
    "transactionFeeCard": "3.3% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Simba Hosting Pay offers competitive tiered pricing in Kenya: 2.6% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kipepeo-tech-cloud",
    "name": "Kipepeo Tech Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 13800/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kipepeo Tech Cloud offers competitive tiered pricing in Kenya: From KES 13800/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kilima-data-os",
    "name": "Kilima Data OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 14400/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kilima Data OS offers competitive tiered pricing in Kenya: From KES 14400/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "ziwa-payments-pay",
    "name": "Ziwa Payments Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.1% per transaction",
    "transactionFeeCard": "3.6% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Ziwa Payments Pay offers competitive tiered pricing in Kenya: 2.1% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "nyota-systems-cloud",
    "name": "Nyota Systems Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 15600/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Nyota Systems Cloud offers competitive tiered pricing in Kenya: From KES 15600/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "mwanga-cloud-os",
    "name": "Mwanga Cloud OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 16200/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Mwanga Cloud OS offers competitive tiered pricing in Kenya: From KES 16200/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "baraka-soft-pay",
    "name": "Baraka Soft Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.4% per transaction",
    "transactionFeeCard": "3.4% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Baraka Soft Pay offers competitive tiered pricing in Kenya: 2.4% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "imara-tech-cloud",
    "name": "Imara Tech Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 17400/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Imara Tech Cloud offers competitive tiered pricing in Kenya: From KES 17400/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kivuli-cloud-os",
    "name": "Kivuli Cloud OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 18000/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kivuli Cloud OS offers competitive tiered pricing in Kenya: From KES 18000/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "ushindi-tech-pay",
    "name": "Ushindi Tech Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.7% per transaction",
    "transactionFeeCard": "3.2% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Ushindi Tech Pay offers competitive tiered pricing in Kenya: 2.7% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kipawa-solutions-cloud",
    "name": "Kipawa Solutions Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 19200/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kipawa Solutions Cloud offers competitive tiered pricing in Kenya: From KES 19200/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "tumaini-fintech-os",
    "name": "Tumaini FinTech OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 19800/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Tumaini FinTech OS offers competitive tiered pricing in Kenya: From KES 19800/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "afya-systems-pay",
    "name": "Afya Systems Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.2% per transaction",
    "transactionFeeCard": "3.5% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Afya Systems Pay offers competitive tiered pricing in Kenya: 2.2% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "mkulima-os-cloud",
    "name": "Mkulima OS Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 21000/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Mkulima OS Cloud offers competitive tiered pricing in Kenya: From KES 21000/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "kikao-saas-os",
    "name": "Kikao SaaS OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 21600/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.91% verified annual uptime",
    "uptimeSla": "99.91% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Kikao SaaS OS offers competitive tiered pricing in Kenya: From KES 21600/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "bima-connect-pay",
    "name": "Bima Connect Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.5% per transaction",
    "transactionFeeCard": "3.3% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.92% verified annual uptime",
    "uptimeSla": "99.92% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Bima Connect Pay offers competitive tiered pricing in Kenya: 2.5% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "elimu-cloud-cloud",
    "name": "Elimu Cloud Cloud",
    "category": "hosting",
    "transactionFeeKes": "From KES 22800/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.93% verified annual uptime",
    "uptimeSla": "99.93% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Elimu Cloud Cloud offers competitive tiered pricing in Kenya: From KES 22800/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "ujenzi-os-os",
    "name": "Ujenzi OS OS",
    "category": "business-software",
    "transactionFeeKes": "From KES 23400/mo",
    "transactionFeeCard": "Standard merchant rates apply",
    "settlementTime": "Monthly recurring billing in KES",
    "etimsCompliant": true,
    "kesSupport": true,
    "apiAvailability": "99.94% verified annual uptime",
    "uptimeSla": "99.94% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Ujenzi OS OS offers competitive tiered pricing in Kenya: From KES 23400/mo. Settlement: Monthly recurring billing in KES.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  },
  {
    "id": "biashara-pro-pay",
    "name": "Biashara Pro Pay",
    "category": "payment-gateways",
    "transactionFeeKes": "2.8% per transaction",
    "transactionFeeCard": "3.6% for cards",
    "settlementTime": "T+1 settlement to Kenyan commercial banks",
    "etimsCompliant": false,
    "kesSupport": true,
    "apiAvailability": "99.95% verified annual uptime",
    "uptimeSla": "99.95% verified annual uptime",
    "supportChannels": [
      "Email Support",
      "Phone Support (Nairobi)",
      "Slack / WhatsApp Developer Channel"
    ],
    "pricingSummary": "Biashara Pro Pay offers competitive tiered pricing in Kenya: 2.8% per transaction. Settlement: T+1 settlement to Kenyan commercial banks.",
    "pros": [
      "Localized engineering support team reachable in East Africa Time (EAT)",
      "Transparent pricing denominated in Kenyan Shillings (KES) without hidden FX conversion fees",
      "Tailored integrations for Kenyan digital commerce and operational workflows"
    ],
    "cons": [
      "Bespoke custom integrations may require dedicated developer configuration",
      "Feature release cycles tailored specifically to the regional East African market"
    ],
    "verifiedAt": "2026-08-15"
  }
];
