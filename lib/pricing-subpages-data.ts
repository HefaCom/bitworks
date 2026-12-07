import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export interface SubPricingTier {
  name: string;
  timeline: string;
  kes: string;
  usd: string;
  gbp: string;
  summary: string;
  popular?: boolean;
  features: string[];
  quoteQuery: string;
}

export interface SubPricingDriver {
  item: string;
  impact: string;
  detail: string;
}

export interface PricingSubpageData {
  slug: string;
  categoryTag: string;
  segment: 'Kenya SME' | 'NGO & M&E' | 'US / UK Engineering' | 'Vertical Turnkey';
  title: string;
  metaDescription: string;
  h1: string;
  accentWord: string;
  subtitle: string;
  defaultCurrency: 'KES' | 'USD' | 'GBP';
  tiers: SubPricingTier[];
  costDrivers: SubPricingDriver[];
  candidNoteTitle: string;
  candidNoteBody: string;
  annualOperatingNote: string;
  relatedLinks: { label: string; href: string }[];
  faqs: FaqEntry[];
}

export const PRICING_SUBPAGES: PricingSubpageData[] = [
  {
    slug: 'website',
    categoryTag: 'Web Development Pricing · Kenya',
    segment: 'Kenya SME',
    title: 'Website Development Cost in Kenya (2026) | BitWorks',
    metaDescription:
      'How much does a business website cost in Kenya? Compare KES 15k starter trade & portfolio sites, KES 85k+ Next.js builds, hosting, SEO setup, and get a quote.',
    h1: 'How Much a Website Costs in Kenya',
    accentWord: '(2026 Breakdown)',
    subtitle:
      'Transparent pricing from KES 15,000 ($150) small business trade & portfolio sites (plumbing, electricians, HVAC, groceries, personal portfolios) through custom Next.js SME portals.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Small Trade / Portfolio Starter',
        timeline: '5–7 Days',
        kes: 'KES 15,000 – 45,000',
        usd: '$150 – $350',
        gbp: '£120 – £280',
        summary:
          'Built for plumbers, electricians, HVAC technicians, groceries, consultants, and solo personal portfolios.',
        features: [
          'Fast mobile-first landing & core pages',
          'WhatsApp direct chat, Click-to-Call & Google Maps pin',
          'SSL security + `.co.ke` / `.com` DNS configuration',
          'Basic Google Business & search indexing setup',
        ],
        quoteQuery: 'website-starter',
      },
      {
        name: 'Lead-Gen Corporate Site (Next.js)',
        timeline: '2–3 Weeks',
        kes: 'KES 85,000 – 180,000',
        usd: '$650 – $1,385',
        gbp: '£510 – £1,090',
        popular: true,
        summary: 'Ideal for growing Kenyan SMEs, clinics, law firms, B2B brands, and regional companies.',
        features: [
          'Custom UI engineered for sub-2.5s Mobile Core Web Vitals',
          'CMS blog/case studies + GA4 conversion event tracking',
          'Technical SEO schema markup & Search Console verification',
          'Optional booking calendar or quote builder flow',
        ],
        quoteQuery: 'website-corporate',
      },
      {
        name: 'Custom Web App / Booking Portal',
        timeline: '4–8 Weeks',
        kes: 'KES 350,000 – 1,200,000+',
        usd: '$2,700 – $9,230+',
        gbp: '£2,120 – £7,250+',
        summary: 'Client portals, member logins, M-Pesa STK Paybill webhooks, and database dashboards.',
        features: [
          'Next.js + PostgreSQL / Prisma custom backend portal',
          'Role-based client accounts & M-Pesa Daraja payment integration',
          'Automated SMS/email notifications & PDF invoicing',
          'Full repository IP handover & 30-day hypercare',
        ],
        quoteQuery: 'website-portal',
      },
    ],
    costDrivers: [
      {
        item: 'Domain (.co.ke vs .com) & Managed Edge Hosting',
        impact: 'KES 8,000 – 28,000 / yr',
        detail: 'KE NIC `.co.ke` renewals plus high-uptime SSL hosting or Vercel/VPS deployment.',
      },
      {
        item: 'Conversion Copywriting & Real Product Visuals',
        impact: 'KES 25,000 – 65,000',
        detail: 'Buyer-focused copywriting, trust positioning, and compressed Next.js AVIF/WebP visual optimization.',
      },
      {
        item: 'Technical SEO, Schema & Analytics Setup',
        impact: 'Included in Growth+',
        detail: 'Clean canonicals, LocalBusiness JSON-LD, XML sitemaps, and GA4 `whatsapp_click` / `generate_lead` tracking.',
      },
    ],
    candidNoteTitle: 'Why some designers quote KES 15,000 while agencies quote KES 200,000+',
    candidNoteBody:
      'A KES 15,000 ($150) package makes complete sense for a solo plumber, electrician, HVAC technician, local shop, or consultant portfolio needing instant mobile credibility and WhatsApp leads. When a company relies on Google search traffic, rapid Core Web Vitals (<2.5s), clean Next.js architecture, or M-Pesa payments, engineering time moves into custom territory.',
    annualOperatingNote:
      'Ongoing annual domain + SSL hosting renewals typically range KES 18,000 – 60,000/yr depending on traffic and CMS requirements—paid directly under your own domain/cloud ownership.',
    relatedLinks: [
      { label: 'Website Development Kenya', href: '/services/website-development-kenya' },
      { label: 'Free 48-Hr Technical Website Audit', href: '/free-technical-audit' },
      { label: 'E-Commerce Website Pricing', href: '/pricing/ecommerce-website' },
      { label: 'Interactive Pricing Hub', href: '/pricing' },
      { label: 'Kenya Cost Benchmark Directory', href: '/cost' },
    ],
    faqs: [
      {
        q: 'Why are small business sites priced from KES 15,000 while custom corporate sites cost KES 85,000+?',
        a: 'Starter KES 15,000–45,000 packages focus on clean 1-to-5 page credibility, WhatsApp contact triggers, and fast local setup for trades and portfolios. Higher tiers fund bespoke UX systems, CMS editing, technical SEO schemas, and custom M-Pesa workflows.',
      },
      {
        q: 'What recurring annual costs will we pay after launch?',
        a: 'Expect KES 18,000 to KES 60,000 per year covering domain renewal, SSL, cloud hosting, and optional maintenance retainers.',
      },
      {
        q: 'Is mobile responsiveness, SSL, and Google Search Console setup included?',
        a: 'Yes. Every website we launch passes HTTPS encryption and mobile viewport verification before handover.',
      },
      {
        q: 'How long does it take to launch if our text and images are not finalized yet?',
        a: 'We draft wireframes and conversion-focused structural copy alongside your team so you are never stalled waiting on a blank Word doc.',
      },
      {
        q: 'Can we add M-Pesa payments or a booking portal later?',
        a: 'Yes. Clean modular architecture allows plugging in our 14-day M-Pesa STK Push sprint cleanly whenever you expand.',
      },
    ],
  },
  {
    slug: 'ecommerce-website',
    categoryTag: 'Retail & D2C Pricing · Kenya',
    segment: 'Kenya SME',
    title: 'E-Commerce Website Cost in Kenya (2026) | BitWorks',
    metaDescription:
      'Real 2026 e-commerce website costs in Kenya including M-Pesa STK Push, card checkout, courier zones, inventory sync, and KRA eTIMS readiness.',
    h1: 'E-Commerce Website Cost in Kenya:',
    accentWord: 'Real Price Ranges',
    subtitle:
      'Compare WooCommerce/Shopify storefronts with M-Pesa gateways vs bespoke Next.js headless e-commerce synchronized cleanly with physical retail stock and KRA eTIMS.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Storefront (WooCommerce / Shopify + M-Pesa)',
        timeline: '2–3 Weeks',
        kes: 'KES 140,000 – 260,000',
        usd: '$1,075 – $2,000',
        gbp: '£850 – £1,580',
        summary: 'Fast launch retail catalog with Nairobi/upcountry courier shipping zones and card + M-Pesa checkout.',
        features: [
          'Product catalog setup, filter attributes & mobile-optimized checkout',
          'Direct Daraja STK Push (WooCommerce) or Paystack/Pesapal gateway',
          'WhatsApp order alerts & Nairobi / upcountry parcel rate tables',
          'Basic inventory stock controls & sales CSV exports',
        ],
        quoteQuery: 'ecommerce-store',
      },
      {
        name: 'Custom Next.js E-Commerce + POS Sync',
        timeline: '4–7 Weeks',
        kes: 'KES 380,000 – 750,000',
        usd: '$2,925 – $5,770',
        gbp: '£2,300 – £4,530',
        popular: true,
        summary: 'Sub-2s loading custom D2C & wholesale storefronts synced with shop inventory and KRA eTIMS.',
        features: [
          'Bespoke ultra-fast Next.js catalog built for Google Shopping & SEO',
          'Real-time POS / branch warehouse stock synchronization',
          'Direct Daraja STK Push + C2B Paybill & Visa/Mastercard checkouts',
          'KRA eTIMS automated QR receipt generation ready',
        ],
        quoteQuery: 'ecommerce-custom',
      },
      {
        name: 'Multi-Vendor Marketplace + Escrow',
        timeline: '8–12 Weeks',
        kes: 'KES 950,000 – 2,200,000+',
        usd: '$7,300 – $16,920+',
        gbp: '£5,750 – £13,300+',
        summary: 'Multi-merchant marketplace with seller dashboards, split commission ledgers, and B2C vendor payouts.',
        features: [
          'Vendor onboarding KYC, independent store storefronts & dashboards',
          'Escrow checkout holding funds until buyer delivery confirmation',
          'Automated M-Pesa B2C vendor payout settlement ledger',
          'Courier webhook integration & dispute resolution desk',
        ],
        quoteQuery: 'ecommerce-marketplace',
      },
    ],
    costDrivers: [
      {
        item: 'Checkout & Courier Logistics Logic',
        impact: 'Core Scope',
        detail: 'Configuring Nairobi CBD vs zone-based G4S/Wells Fargo delivery fees and Pay-on-Delivery confirmation SMS.',
      },
      {
        item: 'Shopify Monthly USD + Gateway Fees vs Own Stack',
        impact: '2.5% – 3.5% vs 0.5%',
        detail: 'Shopify Kenya relies on Pesapal/Paystack/Flutterwave recurring fees; custom/WooCommerce connects straight to Daraja.',
      },
      {
        item: 'ERP / Retail POS Inventory Sync',
        impact: '+KES 120k – 280k',
        detail: 'Two-way stock locking so online shoppers never order out-of-stock SKUs already sold in store.',
      },
    ],
    candidNoteTitle: 'Honest Shopify vs WooCommerce vs Custom Next.js Guidance',
    candidNoteBody:
      'Shopify works rapidly for social-driven retail brands comfortable with USD monthly plans and 3rd-party gateway fees (`Pesapal`/`Paystack`). WooCommerce or Custom Next.js lets you connect Safaricom Daraja STK Push directly with zero extra gateway markup—paying off swiftly once GMV passes KES 600k/month.',
    annualOperatingNote:
      'Factor Shopify ($39+/mo) or VPS cloud hosting (KES 20k–55k/yr) plus payment gateway settlement fees depending on your chosen checkout rail.',
    relatedLinks: [
      { label: 'Compare Pesapal vs Paystack vs Flutterwave', href: '/compare/pesapal-vs-paystack-vs-flutterwave-kenya' },
      { label: 'Run M-Pesa Fee Margin Calculator', href: '/tools/mpesa-fee-calculator' },
      { label: 'M-Pesa Integration Pricing', href: '/pricing/mpesa-integration' },
      { label: 'Website Cost Breakdown', href: '/pricing/website' },
    ],
    faqs: [
      {
        q: 'Should a Kenyan retail brand choose Shopify, WooCommerce, or a custom Next.js store?',
        a: 'Choose Shopify for fast cosmetic launches if you prefer plug-and-play apps and accept Paystack/Pesapal fees. Choose WooCommerce or Next.js for direct M-Pesa Daraja connection, custom courier zone math, and no per-sale platform tax.',
      },
      {
        q: 'How do M-Pesa and Visa/Mastercard fees affect e-commerce margins?',
        a: 'Buy Goods Till costs merchants 0.5% (capped at KES 200), whereas card acquiring / aggregator gateways often charge 2.9%–3.8%. Test your ticket size inside our M-Pesa Charges Calculator.',
      },
      {
        q: 'Can stock levels sync automatically with our physical shop POS and KRA eTIMS?',
        a: 'Yes. We synchronize SKU stock counts across branches and auto-issue KRA eTIMS fiscal QR invoices upon payment settlement.',
      },
      {
        q: 'Do you upload initial products and configure Nairobi/upcountry delivery rates?',
        a: 'Yes—initial CSV bulk product uploads, category tax classes, and shipping zone rules are configured prior to launch.',
      },
      {
        q: 'How do you handle Pay on Delivery vs prepaid M-Pesa orders?',
        a: 'Checkout workflows can enforce a partial delivery deposit via M-Pesa STK Push to dramatically reduce fake Cash-on-Delivery bounce rates.',
      },
    ],
  },
  {
    slug: 'mobile-app',
    categoryTag: 'Android & iOS Pricing · Kenya',
    segment: 'Kenya SME',
    title: 'Mobile App Development Cost in Kenya (2026) | BitWorks',
    metaDescription:
      'Transparent 2026 mobile app costs in Kenya for Android and iOS. Compare Flutter MVPs, M-Pesa/GPS apps, backend APIs, and App Store launch fees.',
    h1: 'Mobile App Development Cost in Kenya',
    accentWord: '(Android & iOS)',
    subtitle:
      'Realistic engineering ranges for Flutter and React Native mobile apps—separating UI/mobile code from the backend API, admin web portal, M-Pesa STK Push, and Google/Apple Store fees.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Focused Flutter / RN MVP',
        timeline: '5–8 Weeks',
        kes: 'KES 550,000 – 950,000',
        usd: '$4,230 – $7,300',
        gbp: '£3,320 – £5,750',
        summary: 'Single core workflow across Android & iOS with clean API backend and Play/App Store release.',
        features: [
          'Unified Android + iOS codebase (35–40% savings vs native twice)',
          'Email/Phone OTP auth + core database screens + web admin portal',
          'Optional M-Pesa Express STK Push checkout',
          'Published under your own Google Play & Apple Developer accounts',
        ],
        quoteQuery: 'mobile-mvp',
      },
      {
        name: 'Transactional App (M-Pesa + GPS + Portal)',
        timeline: '8–14 Weeks',
        kes: 'KES 1,100,000 – 2,200,000',
        usd: '$8,460 – $16,920',
        gbp: '£6,650 – £13,300',
        popular: true,
        summary: 'Marketplace, clinic booking, property tour, delivery fleet, or SACCO mobile app suite.',
        features: [
          'Multi-role apps (Customer + Vendor/Driver) + full Web Operations Console',
          'M-Pesa STK Push + C2B/B2C wallet ledger + push notifications',
          'Real-time Maps geolocation, offline SQLite queuing & role analytics',
          'Closed testing compliance + App Review management',
        ],
        quoteQuery: 'mobile-transactional',
      },
      {
        name: 'Regulated FinTech / Offline Field Suite',
        timeline: '12–20 Weeks',
        kes: 'KES 2,500,000+',
        usd: '$19,230+',
        gbp: '£15,100+',
        summary: 'Enterprise banking, SACCO core integration, offline enumerator sync, or biometric field KYC apps.',
        features: [
          'Encrypted local SQLite sync across zero-connectivity rural regions',
          'Atomic double-entry ledgers, KYC/ID workflows & maker-checker payouts',
          'Full automated E2E QA suite & strict security hardening',
          'Dedicated mobile + backend + DevOps engineering pod',
        ],
        quoteQuery: 'mobile-enterprise',
      },
    ],
    costDrivers: [
      {
        item: 'Backend API, Database & Admin Dashboard (~45% of Cost)',
        impact: '40% – 50% of Effort',
        detail: 'A mobile app never lives alone: auth tokens, push dispatchers, M-Pesa webhooks, and web admin tables account for nearly half of hours.',
      },
      {
        item: 'Store Accounts & Recurring API Tolls',
        impact: 'Client-Owned',
        detail: 'Google Play ($25 one-time), Apple Developer ($99/yr), Google Maps API & SMS OTP credits stay billed under your organization.',
      },
      {
        item: 'Offline Synchronization & Low-RAM Optimization',
        impact: 'Included Tier 2/3',
        detail: 'Essential across Kenya where field staff use budget 2–4 GB RAM Android handsets on patchy 3G links.',
      },
    ],
    candidNoteTitle: 'Why a mobile app alone never costs KES 30,000 in production',
    candidNoteBody:
      'Production Android and iOS products require cloud servers, encrypted OTP sign-in, M-Pesa webhook verification, Google Play 14-day closed testing compliance, and a web admin portal so your team actually manages orders and users.',
    annualOperatingNote:
      'Expect Apple Developer ($99/yr), cloud VPS/database hosting ($25–$120/mo), and optional SDK maintenance retainers post-launch.',
    relatedLinks: [
      { label: 'Mobile App Development Kenya', href: '/services/mobile-app-development-kenya' },
      { label: 'Hybrid Web + Mobile Platform Pricing', href: '/pricing/hybrid-platform' },
      { label: 'HaoSwipe Real Estate Mobile Case Study', href: '/case-studies/haoswipe-real-estate-app' },
      { label: 'MediConsult HealthTech Case Study', href: '/case-studies/mediconsult-clinic-booking' },
    ],
    faqs: [
      {
        q: 'Should we launch on Android first or build iOS and Android together with Flutter?',
        a: 'Because Flutter and React Native compile both platforms from a single shared codebase, launching iOS alongside Android adds modest incremental QA cost rather than doubling the budget.',
      },
      {
        q: 'Why does the backend admin portal account for nearly half of a mobile app budget?',
        a: 'Every screen in the phone calls secure backend APIs for logins, role permissions, M-Pesa settlement verification, notifications, and staff moderation dashboards.',
      },
      {
        q: 'How long do Google Play and Apple App Store reviews take for Kenyan apps?',
        a: 'New Google Play organization accounts require verifying DUNS details and completing closed testing rules (~1–2 weeks), while subsequent releases approve in 24–72 hours.',
      },
      {
        q: 'Can you build apps that keep working when field agents have zero internet?',
        a: 'Yes—offline-first SQLite sync queues submissions locally and syncs deltas silently upon reconnection.',
      },
      {
        q: 'What ongoing monthly retainer is needed after an app goes live?',
        a: 'Optional maintenance plans keep React Native/Flutter targets compliant with yearly Android/iOS OS policy mandates and monitor crash analytics.',
      },
    ],
  },
  {
    slug: 'hybrid-platform',
    categoryTag: 'Combined Web + Mobile Pricing',
    segment: 'Kenya SME',
    title: 'Hybrid Web & Mobile Platform Pricing Kenya | BitWorks',
    metaDescription:
      'Unified pricing when launching a synchronized Web Portal/SaaS dashboard alongside iOS and Android apps sharing one backend API, database, and M-Pesa ledger.',
    h1: 'Hybrid Web Portal + Mobile App Combined',
    accentWord: 'Pricing',
    subtitle:
      'Launch both a full-featured Next.js web application and synchronized iOS/Android mobile apps running on one unified API and database—eliminating double backend charges.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Hybrid Startup Core (Web + App)',
        timeline: '6–9 Weeks',
        kes: 'KES 950,000 – 1,550,000',
        usd: '$7,300 – $11,920',
        gbp: '£5,750 – £9,375',
        summary: 'Public web platform + customer/field mobile app + unified admin dashboard.',
        features: [
          'Shared PostgreSQL backend & TypeScript API serving both web & mobile',
          'M-Pesa STK Push & webhook settlement synchronized across devices',
          'Single sign-on user accounts across browser, Android, and iOS',
          'Play Store & App Store deployment included',
        ],
        quoteQuery: 'hybrid-core',
      },
      {
        name: 'Hybrid Transactional Ecosystem',
        timeline: '10–14 Weeks',
        kes: 'KES 1,650,000 – 2,900,000',
        usd: '$12,700 – $22,300',
        gbp: '£9,980 – £17,550',
        popular: true,
        summary: 'Multi-role web operations console + Android/iOS apps + real-time logistics or fintech flows.',
        features: [
          'Separate Customer Web Portal, Merchant/Partner Portal & Mobile App',
          'M-Pesa STK Push, C2B Paybill matching & B2C automated payouts',
          'Push alerts, real-time status tracking & role audit trails',
          'Shared UI component design tokens reducing UI duplication',
        ],
        quoteQuery: 'hybrid-ecosystem',
      },
      {
        name: 'Enterprise Hybrid Cloud Suite',
        timeline: '14–22 Weeks',
        kes: 'KES 3,200,000+',
        usd: '$24,600+',
        gbp: '£19,350+',
        summary: 'Mission-critical multi-country SaaS/ERP platform with offline mobile clients & KRA eTIMS.',
        features: [
          'Multi-tenant architecture + strict RBAC & high-availability deployment',
          'Offline mobile synchronization + automated warehouse/ledger reporting',
          'ERP / eTIMS / bank host-to-host custom connectors',
          'Dedicated post-launch engineering SLA pod',
        ],
        quoteQuery: 'hybrid-enterprise',
      },
    ],
    costDrivers: [
      {
        item: 'Unified API Savings (~25–30% Less vs Separate Builds)',
        impact: 'Shared Architecture',
        detail: 'Building web and mobile on one shared REST/GraphQL contract saves building auth, M-Pesa, and business logic twice.',
      },
      {
        item: 'Offline State Conflict Handling',
        impact: 'Tier 2+',
        detail: 'Required whenever mobile field agents edit records offline while office staff edit records concurrently on desktop web.',
      },
    ],
    candidNoteTitle: 'Web-First vs Hybrid Web + Mobile Decision Rule',
    candidNoteBody:
      'Not every company needs App Store apps on Day 1. If desktop/browser responsive UX solves 90% of workflows, ship our Web Portal first, validate revenue, then add native mobile sharing the exact same backend.',
    annualOperatingNote: 'Shared cloud infrastructure keeps operating costs lower than running duplicate isolated platforms.',
    relatedLinks: [
      { label: 'Interactive Pricing Configurator', href: '/pricing' },
      { label: 'Mobile App Development Pricing', href: '/pricing/mobile-app' },
      { label: 'Website Development Pricing', href: '/pricing/website' },
    ],
    faqs: [
      {
        q: 'Why is a combined hybrid build cheaper than hiring separate web and mobile vendors?',
        a: 'Both frontends consume one cohesive TypeScript/Node or Python API, shared auth, single database schema, and unified QA environment—cutting duplicate integration costs by ~30%.',
      },
      {
        q: 'Can we launch the web platform first in Week 5 and the mobile apps in Week 9?',
        a: 'Yes! Staged milestones regularly put the Web App in front of early users while final Play Store closed testing clears cleanly.',
      },
    ],
  },
  {
    slug: 'mpesa-integration',
    categoryTag: 'Safaricom Daraja Pricing · Kenya',
    segment: 'Kenya SME',
    title: 'M-Pesa API Integration Cost in Kenya (2026) | BitWorks',
    metaDescription:
      'Compare 2026 M-Pesa API integration costs in Kenya: STK Push sprints, C2B Paybill matching, B2C payouts, plus Safaricom shortcode fees and timelines.',
    h1: 'M-Pesa API Integration Cost in Kenya',
    accentWord: '(STK, C2B & B2C)',
    subtitle:
      'Exact fixed-price costs for Daraja Go-Live rescue, 14-day STK Push checkout, automated Paybill C2B reconciliation, and maker-checker B2C bulk disbursement suites.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Daraja Go-Live Unblock',
        timeline: '3–5 Days',
        kes: 'KES 35,000 – 65,000',
        usd: '$270 – $500',
        gbp: '£210 – £390',
        summary: 'Debug failing portal certificates, OTP setup, or HTTP 400/500 errors stalling production launch.',
        features: [
          'Payload, OAuth & SecurityCredential `.cer` debug',
          'Safaricom Org Portal role & OTP alignment',
          'Live KES 1–10 production smoke test',
        ],
        quoteQuery: 'daraja-golive',
      },
      {
        name: 'Express STK Push 14-Day Sprint',
        timeline: '14 Days',
        kes: 'KES 65,000 – 95,000',
        usd: '$500 – $730',
        gbp: '£390 – £575',
        popular: true,
        summary: 'Production Lipa Na M-Pesa checkout integrated cleanly into your site, app, or SaaS.',
        features: [
          'OAuth caching, STK Push prompt & ResultCode 1032/1037/1 handling',
          'Idempotent callback + automated STK Query recovery cron',
          '30-day post-launch warranty & Go-Live sign-off',
        ],
        quoteQuery: 'stk-push-14d',
      },
      {
        name: 'Paybill C2B Recon / B2C Disbursement',
        timeline: '2–4 Weeks',
        kes: 'KES 160,000 – 450,000',
        usd: '$1,230 – $3,460',
        gbp: '£970 – £2,720',
        summary: 'Automated invoice/member matching (KES 160k–280k) or B2C bulk payouts w/ maker-checker (KES 240k–450k).',
        features: [
          'Fuzzy BillRefNumber matcher + Unmatched Suspense Queue',
          'Pull Transactions outage backfill + ERP CSV/API sync',
          'Dual-approval B2C utility payouts (SACCOs, NGOs, payroll)',
        ],
        quoteQuery: 'paybill-recon',
      },
    ],
    costDrivers: [
      {
        item: 'Direct Daraja vs Aggregator Commissions',
        impact: 'Year-1 Break-Even Math',
        detail: 'Aggregators charge 2.5%–3.5% indefinitely. On KES 1.5M+ monthly volume, a one-time KES 75k Daraja integration repays itself in ~60 days.',
      },
      {
        item: 'Safaricom API License Cost',
        impact: 'KES 0 License Fee',
        detail: 'Safaricom charges zero API subscription license for Daraja itself; standard published merchant/B2C transaction tariffs apply per transaction.',
      },
    ],
    candidNoteTitle: 'When Aggregators Win vs Direct Daraja Integration',
    candidNoteBody:
      'If you process under KES 150,000 per month or require international Visa/Mastercard alongside mobile money immediately, start with Paystack/Pesapal/Flutterwave. Once Kenyan M-Pesa volume climbs, direct Daraja integration saves thousands monthly.',
    annualOperatingNote: 'Zero recurring software royalties from BitWorks—100% client-owned code.',
    relatedLinks: [
      { label: 'M-Pesa Integration Services Kenya', href: '/services/mpesa-integration-kenya' },
      { label: '14-Day M-Pesa STK Push Sprint', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'Daraja Direct vs Payment Gateway', href: '/compare/daraja-direct-vs-payment-gateway' },
      { label: 'M-Pesa Charges Calculator', href: '/tools/mpesa-fee-calculator' },
    ],
    faqs: [
      {
        q: 'Does Safaricom charge money to access the Daraja API?',
        a: 'No. Developer registration and production Daraja API access carry zero monthly license fees—you pay only standard published Safaricom Till/Paybill/B2C transaction charges.',
      },
      {
        q: 'Is it cheaper in Year 1 to build directly on Daraja or use Pesapal/Kopo Kopo/Paystack?',
        a: 'Aggregators launch fast at low volume, but recurring percentage fees multiply sharply past KES 500k–1M/month, where direct Daraja STK wins significantly.',
      },
      {
        q: 'Why does B2C bulk disbursement cost more than STK Push?',
        a: 'B2C pushes actual company funds outward—mandating asymmetric RSA `.cer` encryption, maker-checker two-person approval roles, and idempotency safeguards preventing accidental double payouts.',
      },
      {
        q: 'Do you charge recurring monthly royalties for M-Pesa code?',
        a: 'Never. You own the full source code once launched.',
      },
      {
        q: 'How quickly can you fix a half-built integration left by a previous developer?',
        a: 'Our 3–5 day Daraja Go-Live Support sprint typically rescues and launches broken integrations cleanly.',
      },
    ],
  },
  {
    slug: 'etims-integration',
    categoryTag: 'KRA Fiscal Pricing · Kenya',
    segment: 'Kenya SME',
    title: 'KRA eTIMS Integration Cost in Kenya (2026) | BitWorks',
    metaDescription:
      '2026 cost ranges to integrate KRA eTIMS OSCU or VSCU with your POS, SaaS, or ERP. Compare audit, single-branch, and multi-warehouse integration tiers.',
    h1: 'KRA eTIMS Integration Cost for Businesses in',
    accentWord: 'Kenya',
    subtitle:
      'Compare 5-day Readiness Audits, Single-POS OSCU/VSCU middleware sprints, and multi-branch ERP fiscal synchronization—with honest advice on when KRA’s free portal makes more sense.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: '5-Day eTIMS Readiness Audit',
        timeline: '5 Business Days',
        kes: 'KES 55,000 – 95,000',
        usd: '$425 – $730',
        gbp: '£335 – £575',
        summary: 'Pinpoint `invcNo` collisions, Tax A–E rounding rejections, or credit-note errors fast.',
        features: [
          'Payload diff audit & UNSPSC item-tax matrix',
          'Developer remediation blueprint',
          '100% credited toward full Integration Sprint within 30 days',
        ],
        quoteQuery: 'etims-audit',
      },
      {
        name: 'Single POS / Store OSCU or VSCU Sprint',
        timeline: '2–3 Weeks',
        kes: 'KES 180,000 – 340,000',
        usd: '$1,385 – $2,615',
        gbp: '£1,090 – £2,060',
        popular: true,
        summary: 'Automated fiscal signing, credit notes, offline retry queue & QR receipts inside existing software.',
        features: [
          'OSCU cloud API or VSCU local controller setup',
          'Tax Category A–E calculations & sequential `invcNo` locking',
          'QR Code thermal/PDF receipt embedding + offline retry queue',
        ],
        quoteQuery: 'etims-sprint',
      },
      {
        name: 'Multi-Branch ERP + Stock Sync',
        timeline: '4–6 Weeks',
        kes: 'KES 350,000 – 650,000',
        usd: '$2,700 – $5,000',
        gbp: '£2,120 – £3,930',
        summary: 'Multi-warehouse inventory movement calls, wholesale/branch POS fiscalization & UAT cutover.',
        features: [
          'Multi-device CU branch initialization across warehouses',
          'Automated purchase/stock sync + credit-note audit trails',
          'Full KRA UAT sign-off & staff training',
        ],
        quoteQuery: 'etims-erp',
      },
    ],
    costDrivers: [
      {
        item: 'OSCU Cloud API vs VSCU Local Server',
        impact: 'Architecture Choice',
        detail: 'OSCU fits centralized web SaaS with zero branch servers; VSCU handles flaky branch retail internet with a local fiscal controller.',
      },
      {
        item: 'Discount & Credit-Note Line Complexity',
        impact: '20% – 35% of QA',
        detail: 'Reconciling multi-tax SKUs, split discounts, and partial returns cleanly inside strict KRA rounding precision.',
      },
    ],
    candidNoteTitle: 'When Low-Volume Businesses Should Skip Custom eTIMS API Development',
    candidNoteBody:
      'If your business raises fewer than 10–15 invoices per day, do NOT spend KES 180,000+ building custom eTIMS software. Use KRA’s free eTIMS Lite web portal, mobile app, or USSD service (`*222#`). Invest in API automation only once manual double-entry wastes dozens of finance staff hours monthly.',
    annualOperatingNote:
      'BitWorks performs software API engineering alongside your certified Kenyan CPA (who confirms VAT tax category assignments).',
    relatedLinks: [
      { label: 'KRA eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
      { label: '5-Day eTIMS Readiness Audit', href: '/offers/etims-readiness-audit' },
      { label: 'Compare eTIMS VSCU vs OSCU', href: '/compare/etims-vscu-vs-oscu' },
    ],
    faqs: [
      {
        q: 'When should a business pay for eTIMS API integration vs using KRA’s free portal?',
        a: 'Once daily invoicing exceeds ~15–20 receipts or cashiers sell rapidly at retail counters, re-keying receipts onto the portal wastes immense time and causes input errors—making API automation ROI positive.',
      },
      {
        q: 'Does VSCU cost more to run monthly than OSCU?',
        a: 'VSCU requires a tiny local machine or VPS service running continuously per branch, whereas OSCU calls KRA cloud endpoints directly without extra branch servers.',
      },
      {
        q: 'What ongoing support is needed if KRA updates API rules?',
        a: 'Our modular fiscal microservice isolates KRA field schemas cleanly for fast, inexpensive compliance updates.',
      },
      {
        q: 'Can you integrate QuickBooks or Sage with eTIMS cleanly?',
        a: 'Yes—via bridge webhooks listening to finalized invoices, signing via eTIMS OSCU, and updating custom receipt QR/CU fields back.',
      },
      {
        q: 'Is the Readiness Audit credited if we hire BitWorks for the full sprint?',
        a: 'Yes—100% of your KES 55k–95k audit fee credits directly toward the integration sprint within 30 days.',
      },
    ],
  },
  {
    slug: 'me-system',
    categoryTag: 'NGO & Donor Pricing · Grant Cycle',
    segment: 'NGO & M&E',
    title: 'M&E System Development Cost for NGOs (2026) | BitWorks',
    metaDescription:
      'Transparent 2026 KES and USD pricing for NGO M&E systems, Kobo/ODK pipelines, beneficiary registries, and M-Pesa CVA compared against SaaS subscriptions.',
    h1: 'M&E System Development Cost for NGOs',
    accentWord: '(Grant-Cycle Breakdown)',
    subtitle:
      'Budget USAID, FCDO, EU, and UN grant proposals cleanly. Compare our one-time build-to-own engineering tiers (zero per-seat fees) against 3-year foreign SaaS subscriptions.',
    defaultCurrency: 'USD',
    tiers: [
      {
        name: 'Phase 1: Data Quality Audit / Pipeline',
        timeline: '5 Days – 3 Wks',
        kes: 'KES 95k Audit · 450k–950k Kobo Sync',
        usd: '$750 Audit · $3,500–$7,300 Pipeline',
        gbp: '£590 Audit · £2,750–£5,740 Pipeline',
        summary: 'Audit active forms ahead of donor DQAs or pipe KoboToolbox / ODK straight into clean SQL + dashboards.',
        features: [
          'Keep KoboCollect / ODK Collect offline field apps intact',
          'Repeat-group SQL normalization & duplicate ID checks',
          'Custom Web / Power BI indicator dashboards',
        ],
        quoteQuery: 'kobo-odk',
      },
      {
        name: 'Phase 2: 30-Day M&E Core System Sprint',
        timeline: '30 Days',
        kes: 'KES 1,100,000 – 1,600,000',
        usd: '$8,500 – $12,300',
        gbp: '£6,680 – £9,670',
        popular: true,
        summary: 'Launch offline collection, 5 logframe ITT modules, IP partner portals & ODPC security for inception.',
        features: [
          'Up to 5 project logframe KPI trackers + PIRS documentation',
          'Unlimited enumerator & sub-grantee implementing partner seats',
          'Deployed on NGO cloud account ($15–$50/mo VPS) with 100% IP',
        ],
        quoteQuery: 'me-30d',
      },
      {
        name: 'Phase 3: Multi-Donor + M-Pesa CVA Platform',
        timeline: '8–14 Weeks',
        kes: 'KES 3,800,000 – 7,800,000',
        usd: '$29,200 – $60,000',
        gbp: '£22,950 – £47,150',
        summary: 'Country-wide beneficiary registry, household deduplication, M-Pesa CVA disbursements & DHIS2 sync.',
        features: [
          'Biometric/National ID duplicate prevention across partner districts',
          'Dual-approved M-Pesa B2C Cash Transfer + 100% ledger reconciliation',
          'Quarterly donor Excel/PDF automation & Optional SLA (KES 80k–195k/mo)',
        ],
        quoteQuery: 'me-enterprise',
      },
    ],
    costDrivers: [
      {
        item: '3-Year TCO vs Enterprise USD/EUR SaaS (Verified 2026)',
        impact: '40% – 65% Multi-Year Savings',
        detail: 'Enterprise M&E SaaS often bills recurring annual fees (DevResults $28k–$91k/yr, TolaData €499–€899/mo, ActivityInfo €3,700+/yr, SurveyCTO $250–$700/mo). Build-to-own eliminates Year 2–3 renewal inflation.',
      },
      {
        item: 'End-of-Grant Institutional Sustainability',
        impact: '$15 – $50 / mo Keep-Alive',
        detail: 'When a grant closes, historical beneficiary & indicator archives remain online under minimal VPS hosting rather than vanishing when SaaS subscriptions lapse.',
      },
    ],
    candidNoteTitle: 'When Free Tools (KoboToolbox + Excel) Win Honest Recommendation',
    candidNoteBody:
      'If your organization runs a single community project collecting under 5,000 submissions per month with 1–2 internal staff analyzing clean surveys, DO NOT commission custom M&E software. Stay on free KoboToolbox Community + disciplined Excel templates until multi-partner volume or donor DQA audits create genuine bottlenecks.',
    annualOperatingNote: 'Standard cloud infrastructure stays ~$15–$50/mo directly in your NGO’s own billing account.',
    relatedLinks: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'An M&E System in 30 Days', href: '/offers/me-system-in-30-days' },
      { label: 'Custom M&E vs Off-the-Shelf SaaS', href: '/compare/custom-me-system-vs-off-the-shelf' },
      { label: 'Download Procurement Capability PDF', href: '/ngo/capability-statement' },
    ],
    faqs: [
      {
        q: 'How much should we include in a USAID, FCDO, or EU grant proposal budget for M&E software?',
        a: 'Typical budgets allocate $8,500–$12,300 for a 30-day inception M&E build (or $29k–$60k for country-wide CVA + multi-donor platforms), plus ~$500/yr direct cloud hosting and optional annual maintenance.',
      },
      {
        q: 'Why does a custom build save money in Years 2–3 compared to USD enterprise SaaS?',
        a: 'Software ownership carries zero recurring per-user, per-beneficiary, or currency-pegged annual subscription escalations.',
      },
      {
        q: 'Are unlimited implementing-partner and enumerator accounts included?',
        a: 'Yes—both enumerators in the field and sub-grantee partner coordinators hold unrestricted role-based logins at zero per-seat cost.',
      },
      {
        q: 'Do NGOs get milestone billing aligned with quarterly grant tranches?',
        a: 'Yes—contracts split cleanly across inception kickoff, staging acceptance, and production sign-off matching institutional procurement cycles.',
      },
      {
        q: 'What happens if donor logframe requirements shift mid-grant?',
        a: 'Versioned database indicator definitions allow adjusting targets and adding new survey rounds safely without wiping historical baselines.',
      },
    ],
  },
  {
    slug: 'hire-developers-usd',
    categoryTag: 'US & UK Engineering Squads · USD / GBP',
    segment: 'US / UK Engineering',
    title: 'Hire Senior Developers & Squads (USD / GBP) | BitWorks',
    metaDescription:
      'Transparent monthly & hourly rates to hire vetted senior Next.js, Python, Flutter, AI, and DevOps engineers or full-stack pods in Nairobi (EST & GMT overlap).',
    h1: 'Hire Senior Engineers & Product Pods:',
    accentWord: 'USD & GBP Rates',
    subtitle:
      'Direct Nairobi-to-London/US East Coast remote engineering teams working 4–8 hours of live daily EST/GMT overlap with strict mutual NDA, direct Slack/GitHub collaboration, and transparent monthly retainers.',
    defaultCurrency: 'USD',
    tiers: [
      {
        name: 'Single Embedded Senior Engineer',
        timeline: 'Monthly (No Lock-In)',
        kes: 'KES 415k – 675k / mo',
        usd: '$3,200 – $5,200 / mo',
        gbp: '£2,515 – £4,085 / mo',
        summary: 'Vetted senior full-stack, mobile, Python, DevOps, or AI/RAG engineer embedded straight inside your Slack & Jira.',
        features: [
          '160 hrs/mo full-time commitment ($20–$32.50/hr effective)',
          'Full 4+ hrs EST morning & 6+ hrs GMT London daily overlap',
          'Direct GitHub PRs, Linear/Jira tickets & daily standups',
          'Zero recruitment fees & flexible 30-day cancellation notice',
        ],
        quoteQuery: 'staff-aug-single',
      },
      {
        name: '2-Person Core Product Pod',
        timeline: 'Bi-Weekly Sprints',
        kes: 'KES 780k – 1.25M / mo',
        usd: '$6,000 – $9,600 / mo',
        gbp: '£4,715 – £7,540 / mo',
        popular: true,
        summary: 'Senior Full-Stack + Senior Backend/Mobile or QA pairing delivering cohesive features end-to-end.',
        features: [
          'Cohesive architecture + UI/UX delivery velocity',
          'Shared automated CI/CD, unit/E2E Playwright test rigor',
          'Code lives straight in your organization GitHub under US/UK IP contract',
          'Bi-weekly sprint demos + burn-rate transparency',
        ],
        quoteQuery: 'staff-aug-pod',
      },
      {
        name: 'Dedicated 4-Engineer Delivery Squad',
        timeline: 'Managed Pod',
        kes: 'KES 1.5M – 2.3M / mo',
        usd: '$11,500 – $17,800 / mo',
        gbp: '£9,040 – £13,980 / mo',
        summary: 'Full product squad (Tech Lead + 2 Senior Devs + QA/DevOps) shipping complete SaaS or modernization roadmaps.',
        features: [
          'Principal technical architect oversight included',
          'Complete test automation, security hardening & observability',
          'Seamless UK/US timezone handoffs from Westlands Nairobi hub',
          '40–60% lower burn than US/London local contracting rates',
        ],
        quoteQuery: 'staff-aug-squad',
      },
    ],
    costDrivers: [
      {
        item: 'UTC+3 Nairobi Timezone Advantage for UK & US East Coast',
        impact: '6–8h GMT · 4–5h EST Overlap',
        detail: 'Kenya sits strictly 2–3 hours ahead of London and 7–8 hours ahead of New York—working afternoon core sprints alongside your entire morning standup and PR review hours.',
      },
      {
        item: 'Contract & IP Assignment Clarity',
        impact: 'US / UK Friendly Terms',
        detail: 'Work-for-hire IP ownership transfers straight upon invoice settlement, billed cleanly via Wise Business, Stripe, or wire in USD/GBP.',
      },
    ],
    candidNoteTitle: 'Direct Seniority — Never Junior Developers Bait-and-Switched',
    candidNoteBody:
      'Every engineer interviews directly on technical architecture with your CTO before contract signature. You collaborate in Slack and GitHub directly with the exact engineers writing production code.',
    annualOperatingNote: 'Zero agency finder fees or long minimum lock-in periods; scale headcount quarterly as roadmap shifts.',
    relatedLinks: [
      { label: 'US Full-Stack Developers', href: '/us/hire-full-stack-developers' },
      { label: 'UK GMT-Overlap Engineering', href: '/uk/hire-developers-gmt-overlap' },
      { label: 'Book Engineering Discovery Call', href: '/book-a-call?segment=us_uk' },
    ],
    faqs: [
      {
        q: 'How do Kenya working hours overlap with UK (GMT/BST) and US East Coast (EST/EDT)?',
        a: 'BitWorks Nairobi runs core hours 9am–6pm EAT (UTC+3), aligning directly for 6–7 hours with London mornings/afternoons and overlapping 4–5 continuous hours every morning for New York/Boston standups.',
      },
      {
        q: 'Are engineers fluent English communicators working straight inside our Slack?',
        a: 'Yes—English is Kenya’s official business and legal engineering language. Engineers attend daily voice standups, draft clean RFC PR comments, and ship documentation independently.',
      },
      {
        q: 'How is intellectual property protected for US/UK startups?',
        a: 'Mutual NDAs and clean Work-for-Hire agreements assign 100% IP cleanly to your legal entity, with code committed daily straight into your organization repository.',
      },
      {
        q: 'How quickly can an embedded engineer start?',
        a: 'Technical vetting calls occur within 48 hours and vetted engineers typically onboard inside your codebase within 5 to 10 business days.',
      },
    ],
  },
  // Wave 3 Vertical Pricing Breakdown Pages (BW-021)
  {
    slug: 'sacco-system',
    categoryTag: 'SACCO Software Pricing · Kenya',
    segment: 'Vertical Turnkey',
    title: 'SACCO Software & Core Banking Pricing Kenya | BitWorks',
    metaDescription:
      '2026 cost breakdown for Kenyan SACCO core ledgers, member web & Android apps, loan guarantor engines, and automated M-Pesa STK & C2B reconciliation.',
    h1: 'SACCO Core Software & Member Portal',
    accentWord: 'Pricing',
    subtitle:
      'Budget transparently from core deposit/loan ledgers to Android member apps and automated M-Pesa B2C instant loan disbursements—zero ongoing per-member SaaS royalties.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Member Portal + C2B Reconciliation',
        timeline: '4–5 Weeks',
        kes: 'KES 550,000 – 850,000',
        usd: '$4,230 – $6,540',
        gbp: '£3,320 – £5,140',
        summary: 'Member login statements, M-Pesa Paybill auto-posting & loan eligibility tracking.',
        features: ['Member web portal', 'Safaricom C2B + STK Push matching', 'Excel historical balance import'],
        quoteQuery: 'sacco-portal',
      },
      {
        name: 'Turnkey SACCO Launch Suite',
        timeline: '6–8 Weeks',
        kes: 'KES 950,000 – 1,800,000',
        usd: '$7,300 – $13,850',
        gbp: '£5,750 – £10,880',
        popular: true,
        summary: 'Atomic double-entry ledger + digital guarantors + B2C maker-checker loan disbursements.',
        features: ['Double-entry savings/share/loan core', 'B2C automated loan payout approvals', 'Member web + Android mobile app'],
        quoteQuery: 'sacco-launch',
      },
    ],
    costDrivers: [
      { item: 'Legacy Excel Data Hygiene', impact: 'Week 1–2', detail: 'Auditing historic dividends, arrears penalties, and unallocated deposits prior to opening-balance lock.' },
      { item: 'Per-Member SaaS Elimination', impact: 'KES 0 / Member', detail: 'Never pay recurring fees per member as registration grows from 500 to 25,000+.' },
    ],
    candidNoteTitle: 'Built for SASRA Reporting Cleanliness Without Per-Member Tolls',
    candidNoteBody: 'Owning your core SACCO ledger eliminates steep per-member SaaS upgrades while exporting clean audited schedules.',
    annualOperatingNote: 'Self-owned cloud VPS infrastructure runs ~KES 3,500–9,000/mo directly in your SACCO cloud account.',
    relatedLinks: [
      { label: 'SACCO Turnkey Launch Package', href: '/offers/sacco-system-launch' },
      { label: 'Penta-O SACCO Core Banking Case Study', href: '/case-studies/penta-o-sacco-core-banking' },
      { label: 'SACCO Software Solution Kenya', href: '/solutions/sacco-software-kenya' },
    ],
    faqs: [
      { q: 'Can existing Excel records be verified before migration?', a: 'Yes—parallel reconciliation runs prove opening balance parity down to the shilling.' },
      { q: 'Does it prevent single admins triggering B2C payouts alone?', a: 'Yes—cryptographic maker-checker approval workflows lock every disbursement.' },
    ],
  },
  {
    slug: 'chama-app',
    categoryTag: 'Chama App Pricing · Kenya',
    segment: 'Vertical Turnkey',
    title: 'Chama Contribution & Investment App Pricing | BitWorks',
    metaDescription:
      'Cost ranges for Kenyan Chama web and mobile portals with automated M-Pesa STK Push deposits, merry-go-round rotation, fine schedules, and audit statements.',
    h1: 'Kenyan Chama Web & Mobile App',
    accentWord: 'Pricing',
    subtitle: 'Transparent one-time builds giving investment groups verified M-Pesa contribution statements and dual-approval withdrawal logs.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Chama Web Portal + M-Pesa STK',
        timeline: '3–4 Weeks',
        kes: 'KES 380,000 – 520,000',
        usd: '$2,920 – $4,000',
        gbp: '£2,300 – £3,140',
        popular: true,
        summary: 'Mobile-responsive web/PWA portal, SMS reminders, automated M-Pesa deposits & AGM statement exports.',
        features: ['1-tap STK Push & Paybill syncing', 'Penalty & loan interest engine', 'Member share asset dashboard'],
        quoteQuery: 'chama-app',
      },
      {
        name: 'Branded Android + iOS Chama App',
        timeline: '5–7 Weeks',
        kes: 'KES 620,000 – 890,000',
        usd: '$4,770 – $6,850',
        gbp: '£3,750 – £5,380',
        summary: 'Native store apps + investment project voting + treasurer management suite.',
        features: ['Play Store & App Store release', 'Push due notifications + voting', 'Real-time multi-signatory audit log'],
        quoteQuery: 'chama-mobile',
      },
    ],
    costDrivers: [
      { item: 'Investment Ledger Rules', impact: 'Core Logic', detail: 'Support both rotational merry-go-round payouts and unitized land/money-market equity investments.' },
    ],
    candidNoteTitle: 'Built for Groups Scaling Beyond Informal WhatsApp Spreadsheets',
    candidNoteBody: 'Smaller groups under 15 friends often manage comfortably with shared Google Sheets; groups handling significant monthly capital invest in automated trust and AGM auditability.',
    annualOperatingNote: 'Pay only lightweight domain/cloud hosting (~KES 18k/yr) and optional Safaricom Paybill charges.',
    relatedLinks: [
      { label: 'Chama App Package Details', href: '/offers/chama-app-package' },
      { label: 'M-Pesa STK Push 14-Day Sprint', href: '/offers/mpesa-stk-push-14-days' },
    ],
    faqs: [
      { q: 'Do members need separate Safaricom accounts to pay?', a: 'No—any Kenyan subscriber pays straight from M-Pesa via Paybill or 1-tap STK Push.' },
    ],
  },
  {
    slug: 'school-system',
    categoryTag: 'School Finance Pricing · Kenya',
    segment: 'Vertical Turnkey',
    title: 'School Fees M-Pesa & Management System Cost | BitWorks',
    metaDescription:
      'Transparent pricing for Kenyan school fee portals, M-Pesa Paybill admission-number matching, parent SMS balance alerts, and term bursar reconciliation.',
    h1: 'School Fees Portal & Management System',
    accentWord: 'Cost',
    subtitle: 'Fixed budgets connecting school fee structures straight to Safaricom Paybill C2B webhooks with automatic parent SMS confirmations.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'School Fees + M-Pesa Reconciliation',
        timeline: '2–3 Weeks',
        kes: 'KES 280,000 – 450,000',
        usd: '$2,150 – $3,460',
        gbp: '£1,690 – £2,720',
        popular: true,
        summary: 'Term fee invoicing, Paybill admission matching, Suspense Queue & instant parent SMS receipts.',
        features: ['Automated Paybill C2B matching', 'Sibling balance split billing', 'Printable term statements & arrears lists'],
        quoteQuery: 'school-fees',
      },
      {
        name: 'Full School ERP (Academics + Finance)',
        timeline: '5–8 Weeks',
        kes: 'KES 550,000 – 980,000',
        usd: '$4,230 – $7,540',
        gbp: '£3,320 – £5,925',
        summary: 'Admissions, CBC/KCSE grading, parent portal, transport/lunch billing & bursar controls.',
        features: ['CBC & Exam result reporting', 'Parent portal + fee payment link', 'Bus route & boarding administration'],
        quoteQuery: 'school-erp',
      },
    ],
    costDrivers: [
      { item: 'Zero Per-Student Monthly Fees', impact: 'Full Ownership', detail: 'Eliminate recurring KES 100–300 per-term-per-student SaaS tolls across multi-campus schools.' },
    ],
    candidNoteTitle: 'Keep Bursar Controls Clean Before Term Opening Rush',
    candidNoteBody: 'Integrating directly into your own school Paybill removes reception queues and guards against altered SMS receipts.',
    annualOperatingNote: 'Pay only server hosting (~KES 24k–45k/yr) and bulk parent SMS unit credits directly.',
    relatedLinks: [
      { label: 'School Fees M-Pesa Package', href: '/offers/school-fees-mpesa-package' },
      { label: 'School Management Software Kenya', href: '/solutions/school-management-software-kenya' },
    ],
    faqs: [
      { q: 'Can bursars reconcile bank slips alongside M-Pesa?', a: 'Yes—both manual bank deposit references and live Paybill feeds post uniformly into student fee cards.' },
    ],
  },
  {
    slug: 'pos-etims',
    categoryTag: 'Retail POS + eTIMS Pricing · Kenya',
    segment: 'Vertical Turnkey',
    title: 'Cloud POS with KRA eTIMS & M-Pesa Pricing | BitWorks',
    metaDescription:
      'Transparent KES & USD pricing for multi-branch retail/wholesale POS systems featuring KRA eTIMS QR fiscal signing, offline queues, and M-Pesa verification.',
    h1: 'Retail & Wholesale POS + KRA eTIMS',
    accentWord: 'Pricing',
    subtitle: 'Own your multi-branch retail POS outright with offline queuing, live M-Pesa Till payment verification, and native KRA eTIMS QR fiscal receipts.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Single-Branch POS + M-Pesa + eTIMS',
        timeline: '2–3 Weeks',
        kes: 'KES 240,000 – 380,000',
        usd: '$1,850 – $2,920',
        gbp: '£1,450 – £2,300',
        popular: true,
        summary: 'Counter register, barcode scanning, 80mm eTIMS QR thermal receipts & M-Pesa Till status lock.',
        features: ['Offline IndexedDB checkout resilience', 'OSCU eTIMS signing + QR codes', 'Shift Z-reports & low-stock alerts'],
        quoteQuery: 'pos-etims',
      },
      {
        name: 'Multi-Branch Wholesale & Stock Suite',
        timeline: '4–6 Weeks',
        kes: 'KES 480,000 – 850,000',
        usd: '$3,690 – $6,540',
        gbp: '£2,900 – £5,140',
        summary: 'Centralized warehouse transfers, wholesale tier pricing, VSCU/OSCU multi-CU devices & profit P&L.',
        features: ['Inter-branch stock transfers', 'Credit customer limits & eTIMS PIN validation', 'Live mobile owner dashboard'],
        quoteQuery: 'pos-multi',
      },
    ],
    costDrivers: [
      { item: 'Eliminate Branch SaaS Per-Till Fees', impact: 'Build-to-Own', detail: 'Growing supermarkets save hefty per-terminal USD subscriptions annually.' },
    ],
    candidNoteTitle: 'Hardware Purchased Locally at Open Market Prices',
    candidNoteBody: 'Run our web/tablet POS cleanly on standard Windows/Android laptops, USB barcode guns, and 80mm thermal printers with zero vendor hardware lock-in.',
    annualOperatingNote: 'Standard cloud backup hosting (~KES 25k/yr) owned under your business account.',
    relatedLinks: [
      { label: 'POS + eTIMS Package Details', href: '/offers/pos-etims-package' },
      { label: 'KRA eTIMS Integration Pricing', href: '/pricing/etims-integration' },
      { label: 'Retail POS Software Kenya', href: '/solutions/retail-pos-software-kenya' },
    ],
    faqs: [
      { q: 'Does counter billing stop if internet cuts out?', a: 'No—offline queueing buffers invoices cleanly and dispatches eTIMS fiscal sync once connection returns.' },
    ],
  },
  {
    slug: 'property-system',
    categoryTag: 'PropTech Pricing · Kenya',
    segment: 'Vertical Turnkey',
    title: 'Property Management & Rent M-Pesa Cost | BitWorks',
    metaDescription:
      'Transparent pricing for Kenyan property management portals featuring automated monthly rent & water invoicing, M-Pesa Paybill unit matching, and landlord reports.',
    h1: 'Property Management & Automated Rent System',
    accentWord: 'Pricing',
    subtitle: 'Automate monthly tenant billing, water meter charges, Paybill unit matching, and monthly landlord remittance statements across managed buildings.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Agency Rent & M-Pesa Portal',
        timeline: '3–4 Weeks',
        kes: 'KES 320,000 – 520,000',
        usd: '$2,460 – $4,000',
        gbp: '£1,935 – £3,140',
        popular: true,
        summary: 'Automated unit invoicing, Paybill reconciliation, caretaker water meter entry & landlord statements.',
        features: ['Unit Paybill matching (`B12`, `A4`)', 'SMS arrears reminders + STK Push links', 'PDF Landlord remittance commission statements'],
        quoteQuery: 'property-mpesa',
      },
      {
        name: 'Full PropTech Marketplace & Tenant App',
        timeline: '6–10 Weeks',
        kes: 'KES 750,000 – 1,450,000',
        usd: '$5,770 – $11,150',
        gbp: '£4,530 – £8,765',
        summary: 'Public unit vacancy listings, digital lease e-signing, caretaker work orders & owner dashboards.',
        features: ['Public rental listing catalog', 'Maintenance vendor ticketing', 'KRA MRI / eTIMS invoice export ready'],
        quoteQuery: 'property-suite',
      },
    ],
    costDrivers: [
      { item: 'Zero Per-Door Monthly SaaS Fees', impact: 'Scale Unlimited Units', detail: 'Grow from 50 units to 2,500+ units without escalating monthly per-unit software fees.' },
    ],
    candidNoteTitle: 'Engineered from Real Kenyan Real Estate Operations',
    candidNoteBody: 'Draws from lessons shipping our HaoSwipe Kenyan property application—handling real Kenyan utility charges and partial rent installments accurately.',
    annualOperatingNote: 'Pay direct cloud hosting (~KES 24k–48k/yr) and bulk SMS units straight at telco rates.',
    relatedLinks: [
      { label: 'Property Management Offer', href: '/offers/property-management-mpesa' },
      { label: 'HaoSwipe Case Study', href: '/case-studies/haoswipe-real-estate-app' },
    ],
    faqs: [
      { q: 'Can water bills combine automatically onto rent invoices each month?', a: 'Yes—caretakers log meter readings from mobile and totals calculate cleanly before invoice SMS dispatch.' },
    ],
  },
  {
    slug: 'clinic-system',
    categoryTag: 'HealthTech Pricing · Kenya',
    segment: 'Vertical Turnkey',
    title: 'Clinic EMR, Booking & M-Pesa System Cost | BitWorks',
    metaDescription:
      'Transparent cost ranges for outpatient clinic queue portals, doctor booking, patient EMR, lab/pharmacy billing, SHIF/insurance splits, and M-Pesa checkout.',
    h1: 'Clinic Booking, Patient EMR & Billing System',
    accentWord: 'Cost',
    subtitle: 'Fixed builds tailored to Kenyan outpatient centers, specialist practices, and telehealth providers—enforcing strict ODPC confidentiality.',
    defaultCurrency: 'KES',
    tiers: [
      {
        name: 'Outpatient Booking & M-Pesa Billing',
        timeline: '3–4 Weeks',
        kes: 'KES 340,000 – 580,000',
        usd: '$2,615 – $4,460',
        gbp: '£2,060 – £3,505',
        popular: true,
        summary: 'Appointment booking, triage/SOAP clinical EMR, pharmacy/lab requisitions & cashier M-Pesa checkout.',
        features: ['Triage -> Doctor -> Lab -> Cashier workflow', 'ODPC clinical-vs-billing role separation', 'Corporate/Insurance co-pay billing'],
        quoteQuery: 'clinic-mpesa',
      },
      {
        name: 'Multi-Branch Telehealth & Patient App',
        timeline: '6–10 Weeks',
        kes: 'KES 850,000 – 1,650,000',
        usd: '$6,540 – $12,690',
        gbp: '£5,140 – £9,975',
        summary: 'Patient mobile booking portal, video consult links, multi-clinic lab dispatch & SHA/insurer export packs.',
        features: ['Patient history mobile app', 'Multi-clinic inventory sync', 'Automated follow-up care reminders'],
        quoteQuery: 'clinic-suite',
      },
    ],
    costDrivers: [
      { item: 'Strict Patient Data Privacy Architecture', impact: 'Kenya ODPC Aligned', detail: 'Role segregation and encrypted charts prevent front-desk staff accessing sensitive clinical histories.' },
    ],
    candidNoteTitle: 'Built Alongside Outpatient & Telehealth Experience',
    candidNoteBody: 'Inspired by our MediConsult clinic scheduling & patient management engineering in Kenya.',
    annualOperatingNote: 'Self-owned private cloud infrastructure keeps medical records exclusively under clinic custody.',
    relatedLinks: [
      { label: 'Clinic Booking Offer Sprint', href: '/offers/clinic-booking-mpesa' },
      { label: 'MediConsult HealthTech Case Study', href: '/case-studies/mediconsult-clinic-booking' },
    ],
    faqs: [
      { q: 'Can front-desk cashiers handle billing without viewing clinical notes?', a: 'Yes—strict role segregation hides clinical SOAP diagnoses from reception billing accounts.' },
    ],
  },
];

export function getPricingSubpageBySlug(slug: string): PricingSubpageData | undefined {
  return PRICING_SUBPAGES.find((p) => p.slug === slug);
}

export function getAllPricingSubpageSlugs(): string[] {
  return PRICING_SUBPAGES.map((p) => p.slug);
}
