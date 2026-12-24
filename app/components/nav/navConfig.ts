export type ClusterId = 'capabilities' | 'solutions' | 'work' | 'tools' | 'studio';

export interface NavLinkEntry {
  title: string;
  subtitle: string;
  href: string;
  iconKey:
    | 'code'
    | 'barChart'
    | 'zap'
    | 'search'
    | 'users'
    | 'smartphone'
    | 'globe'
    | 'building'
    | 'heart'
    | 'shopping'
    | 'film'
    | 'shield'
    | 'fileCheck'
    | 'layers'
    | 'calculator'
    | 'terminal'
    | 'receipt'
    | 'clipboard'
    | 'book'
    | 'mapPin'
    | 'gitBranch'
    | 'folder'
    | 'scale';
  badge?: string;
}

export interface NavColumnGroup {
  label: string;
  items: NavLinkEntry[];
}

export interface NavSpotlight {
  eyebrow: string;
  title: string;
  description: string;
  stats?: { label: string; value: string }[];
  primaryCta: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
}

export interface MegaClusterConfig {
  id: ClusterId;
  label: string;
  href: string;
  matchPrefixes: string[];
  headerTitle: string;
  headerSubtitle: string;
  viewAllLabel: string;
  viewAllHref: string;
  groups: NavColumnGroup[];
  spotlight: NavSpotlight;
}

export function buildNavClusters(region?: 'us' | 'uk'): MegaClusterConfig[] {
  const isGeo = Boolean(region);
  const geoPrefix = region ? `/${region}` : '';
  const geoHref = (path: string) => {
    if (!geoPrefix) return path;
    if (path === '/') return geoPrefix;
    if (path.startsWith('/us') || path.startsWith('/uk')) return path;
    return `${geoPrefix}${path.startsWith('/') ? path : `/${path}`}`;
  };

  const industrySlugEcom = 'e-commerce-retail';

  return [
    {
      id: 'capabilities',
      label: 'Capabilities',
      href: geoHref('/services'),
      matchPrefixes: ['/services', '/offers', '/us', '/uk', '/website-design'],
      headerTitle: isGeo
        ? `${region?.toUpperCase()} Engineering Practices`
        : 'Engineering Practices & Payment Rails',
      headerSubtitle:
        'Full-lifecycle architecture, Daraja/eTIMS sprints, and embedded senior pods',
      viewAllLabel: 'All Engineering Services',
      viewAllHref: geoHref('/services'),
      groups: [
        {
          label: '01 // Core Practices',
          items: [
            {
              title: 'Custom Software Development',
              subtitle: 'Web platforms, APIs & scalable backends',
              href: geoHref(isGeo ? '/custom-software-development' : '/services/custom-software-development'),
              iconKey: 'code',
            },
            {
              title: 'Data Analytics & AI Systems',
              subtitle: 'BI warehouses, pipelines & predictive ML',
              href: geoHref(isGeo ? '/ai-automation' : '/services/data-analytics-ai'),
              iconKey: 'barChart',
            },
            {
              title: 'Automation & ERP Integration',
              subtitle: 'CRMs, webhooks & workflow pipelines',
              href: geoHref(isGeo ? '/cloud-infrastructure-devops' : '/services/automation-integration'),
              iconKey: 'zap',
            },
            {
              title: 'Technical SEO & Growth',
              subtitle: 'Programmatic SEO, Core Web Vitals & ads',
              href: geoHref(isGeo ? '/seo-marketing' : '/services/seo-optimization'),
              iconKey: 'search',
            },
          ],
        },
        {
          label: isGeo ? '02 // Remote Squads & Overlap' : '02 // Kenya Launch & Integration Rails',
          items: isGeo
            ? [
                {
                  title: region === 'uk' ? 'UK GMT-Overlap Squads' : 'US EST-Overlap Squads',
                  subtitle: region === 'uk' ? '6–7h London pairing (£2,800–£7,500/mo)' : '4–5h EST overlap ($3,500–$9,500/mo)',
                  href: region === 'uk' ? '/uk/hire-developers-gmt-overlap' : '/us/hire-full-stack-developers',
                  iconKey: 'globe',
                  badge: '5–10d Ramp',
                },
                {
                  title: 'AI & RAG Systems Engineers',
                  subtitle: 'Production agents, LLM evals & vector pipelines',
                  href: region === 'uk' ? '/uk/hire-ai-engineers' : '/us/hire-ai-engineers',
                  iconKey: 'layers',
                },
                {
                  title: 'Mobile App Development',
                  subtitle: 'React Native & Flutter native builds',
                  href: geoHref('/mobile-apps'),
                  iconKey: 'smartphone',
                },
                {
                  title: 'Monthly USD / GBP Rate Card',
                  subtitle: 'Compare dedicated engineers vs studio squads',
                  href: '/pricing/hire-developers-usd',
                  iconKey: 'calculator',
                },
              ]
            : [
                {
                  title: 'Website Development Kenya',
                  subtitle: 'Fast corporate, booking & M-Pesa ready sites',
                  href: '/services/website-development-kenya',
                  iconKey: 'globe',
                  badge: 'Kenya SME',
                },
                {
                  title: 'M-Pesa Daraja Integration',
                  subtitle: 'STK Push, C2B/B2C & automated ledgers',
                  href: '/services/mpesa-integration-kenya',
                  iconKey: 'zap',
                  badge: '14-Day Sprint',
                },
                {
                  title: 'Mobile Apps (iOS & Android)',
                  subtitle: 'Flutter offline-first & Safaricom checkout',
                  href: '/services/mobile-app-development-kenya',
                  iconKey: 'smartphone',
                },
                {
                  title: 'Trade & Business Websites',
                  subtitle: 'Plumbing, clinics, HVAC & portfolios from KES 15k',
                  href: '/website-design',
                  iconKey: 'layers',
                },
              ],
        },
      ],
      spotlight: {
        eyebrow: isGeo ? 'EST / GMT OVERLAP' : 'PRODUCTIZED DELIVERY',
        title: isGeo ? 'Dedicated Nairobi Squads Inside Your Slack' : 'Fixed-Price M-Pesa, eTIMS & Web Sprints',
        description: isGeo
          ? 'Senior TypeScript, Python & Flutter engineers with 100% client IP ownership and mutual NDAs from day one.'
          : 'Skip vague retainers when you have a hard go-live deadline. Clear scope, weekly staging, and KES/USD contracts.',
        stats: [
          { label: 'Kickoff', value: isGeo ? '5–10 Days' : '48h Scoping' },
          { label: 'Custody', value: '100% Client IP' },
        ],
        primaryCta: {
          label: isGeo ? 'Compare Monthly Pod Rates' : 'Browse All 15 Fixed Sprints',
          href: isGeo ? '/pricing/hire-developers-usd' : '/offers',
        },
        secondaryLink: {
          label: 'Run Free 48-Hr Site Audit →',
          href: '/free-technical-audit',
        },
      },
    },
    {
      id: 'solutions',
      label: 'Solutions',
      href: geoHref('/industries'),
      matchPrefixes: ['/industries', '/ngo', '/solutions', '/resources'],
      headerTitle: 'Industry Verticals & NGO M&E Practice',
      headerSubtitle: 'Domain-specific platforms for NGOs, FinTech SACCOs, Clinics & Kenyan SMEs',
      viewAllLabel: 'Solutions Directory',
      viewAllHref: '/solutions',
      groups: [
        {
          label: '01 // NGOs & Donor M&E (Kenya)',
          items: [
            {
              title: 'NGO & M&E Software Hub',
              subtitle: 'Open-standards M&E on NGO-owned infrastructure',
              href: '/ngo',
              iconKey: 'globe',
              badge: 'Flagship Hub',
            },
            {
              title: 'Offline ASAL & Kobo/ODK Sync',
              subtitle: 'SQLite field capture & PostgreSQL warehouses',
              href: '/solutions/offline-data-collection-app-kenya',
              iconKey: 'layers',
            },
            {
              title: 'Beneficiary Deduplication & CVA',
              subtitle: 'ODPC privacy controls & M-Pesa B2C acquittals',
              href: '/solutions/cash-transfer-mpesa-disbursement-ngo',
              iconKey: 'shield',
            },
            {
              title: 'RFP Capability Statement (PDF)',
              subtitle: 'Vendor profile, CR12, KRA TCC & PSEAH guide',
              href: '/ngo/capability-statement',
              iconKey: 'fileCheck',
            },
          ],
        },
        {
          label: '02 // Enterprise & SME Verticals',
          items: [
            {
              title: 'FinTech & SACCO Payments',
              subtitle: 'Double-entry ledgers, wallets & Daraja rails',
              href: geoHref('/industries/fintech-payments'),
              iconKey: 'building',
            },
            {
              title: 'HealthTech & Clinics',
              subtitle: 'Patient queues, EMRs & eTIMS billing',
              href: geoHref('/industries/healthtech-telehealth'),
              iconKey: 'heart',
            },
            {
              title: 'E-Commerce & Multi-Branch POS',
              subtitle: 'Inventory sync, Till checkout & KRA eTIMS',
              href: geoHref(`/industries/${industrySlugEcom}`),
              iconKey: 'shopping',
            },
            {
              title: 'Media, Property & Schools',
              subtitle: 'Campaign portals, landlord ledgers & school ERPs',
              href: geoHref('/industries/media-entertainment'),
              iconKey: 'film',
            },
          ],
        },
      ],
      spotlight: {
        eyebrow: 'RFP & PROCUREMENT READY',
        title: 'Zero Per-Seat M&E SaaS Rent',
        description:
          'Inspect our printable institutional Capability Statement, statutory CR12/TCC readiness, and TOR Buyer’s Guide for East Africa programs.',
        stats: [
          { label: 'Post-Grant Cloud', value: '~$15–$50/mo' },
          { label: 'Tender SLA', value: '3–5 Days' },
        ],
        primaryCta: {
          label: 'Explore NGO & M&E Practice',
          href: '/ngo',
        },
        secondaryLink: {
          label: "Read M&E Systems Buyer's Guide →",
          href: '/resources/me-systems-buyers-guide',
        },
      },
    },
    {
      id: 'work',
      label: 'Work',
      href: '/case-studies',
      matchPrefixes: ['/case-studies', '/portfolio', '/reviews', '/compare'],
      headerTitle: 'Production Proof, Reviews & Comparisons',
      headerSubtitle: 'Real architecture teardowns, shipped deliverables, and honest unit-economics guides',
      viewAllLabel: 'Full Project Directory',
      viewAllHref: '/portfolio',
      groups: [
        {
          label: '01 // Case Studies & Outcomes',
          items: [
            {
              title: 'Flagship Case Studies',
              subtitle: 'Penta-O SACCO, HaoSwipe, MediConsult & AgriTech',
              href: '/case-studies',
              iconKey: 'folder',
              badge: 'With Screens',
            },
            {
              title: 'Client Reviews & Due Diligence',
              subtitle: 'Transparent outcomes & confidential RFP references',
              href: '/reviews',
              iconKey: 'shield',
            },
            {
              title: 'Full Engineering Portfolio',
              subtitle: 'All live platforms across FinTech, Health & Retail',
              href: '/portfolio',
              iconKey: 'layers',
            },
          ],
        },
        {
          label: '02 // Technical Comparisons',
          items: [
            {
              title: 'Pesapal vs Paystack vs Flutterwave',
              subtitle: 'Verified transaction fees, settlement & eTIMS',
              href: '/compare/pesapal-vs-paystack-vs-flutterwave-kenya',
              iconKey: 'scale',
            },
            {
              title: 'Kobo vs ODK vs CommCare',
              subtitle: '3-year NGO grant TCO & offline sync benchmarks',
              href: '/compare/kobotoolbox-vs-odk-vs-commcare',
              iconKey: 'scale',
            },
            {
              title: 'All Software Comparisons',
              subtitle: 'Gateway tariffs, VSCU vs OSCU & build-vs-buy guides',
              href: '/compare',
              iconKey: 'book',
            },
          ],
        },
      ],
      spotlight: {
        eyebrow: 'FEATURED ARCHITECTURE',
        title: 'Penta-O SACCO Core Ledger & Mobile App',
        description:
          'Idempotent Safaricom C2B/B2C reconciliation engine paired with audited double-entry member loan & dividend accounting.',
        primaryCta: {
          label: 'Inspect Penta-O Case Study',
          href: '/case-studies/penta-o-sacco-core-banking',
        },
        secondaryLink: {
          label: 'Request Private Client References →',
          href: '/reviews',
        },
      },
    },
    {
      id: 'tools',
      label: 'Tools',
      href: '/tools',
      matchPrefixes: ['/tools', '/free-technical-audit'],
      headerTitle: 'Engineering, Finance & M&E Calculators',
      headerSubtitle: '7 live utilities engineered in Nairobi — free to run with zero signup wall',
      viewAllLabel: 'Open All 7 Tools',
      viewAllHref: '/tools',
      groups: [
        {
          label: '01 // Kenya Tax & Payment Calculators',
          items: [
            {
              title: 'M-Pesa Fee Calculator (2026)',
              subtitle: 'P2P, Till 0.5%, Paybill & monthly B2C costs',
              href: '/tools/mpesa-fee-calculator',
              iconKey: 'calculator',
            },
            {
              title: 'PAYE Payroll Calculator',
              subtitle: '2026 KRA bands, NSSF, SHIF 2.75% & Housing Levy',
              href: '/tools/payroll-calculator',
              iconKey: 'receipt',
            },
            {
              title: 'KRA eTIMS VAT Line Tool',
              subtitle: 'Tax categories A–E & VSCU JSON payload totals',
              href: '/tools/etims-vat-calculator',
              iconKey: 'receipt',
            },
            {
              title: 'App & Website Cost Estimator',
              subtitle: 'KSh 15k trade sites to Hybrid Web + Mobile systems',
              href: '/tools/app-cost-estimator',
              iconKey: 'layers',
            },
          ],
        },
        {
          label: '02 // Developer & NGO Diagnostic Tools',
          items: [
            {
              title: 'Daraja API Error Decoder',
              subtitle: '420+ Safaricom & eTIMS error codes + code fixes',
              href: '/tools/daraja-error-decoder',
              iconKey: 'terminal',
              badge: '420+ Codes',
            },
            {
              title: 'NGO Sample Size Calculator',
              subtitle: 'Cochran, finite population, DEFF & attrition math',
              href: '/tools/sample-size-calculator',
              iconKey: 'clipboard',
            },
            {
              title: 'M&E Data Readiness Assessment',
              subtitle: '5-minute maturity score for DQA & ODPC controls',
              href: '/tools/ngo-data-readiness-assessment',
              iconKey: 'shield',
            },
            {
              title: "M&E Systems Buyer's Guide",
              subtitle: 'Downloadable TOR clauses & RFP evaluation handbook',
              href: '/resources/me-systems-buyers-guide',
              iconKey: 'book',
            },
          ],
        },
      ],
      spotlight: {
        eyebrow: 'COMPLIMENTARY AUDIT · 10 / WEEK',
        title: 'Free 48-Hour Manual Website & Technical Audit',
        description:
          'Get a senior engineer’s teardown of Core Web Vitals, M-Pesa checkout drop-offs, and technical SEO — delivered via Loom + 1-page scorecard.',
        stats: [
          { label: 'Fee', value: 'KES 0' },
          { label: 'Turnaround', value: '48h SLA' },
        ],
        primaryCta: {
          label: 'Request Free 48-Hr Audit',
          href: '/free-technical-audit',
        },
      },
    },
    {
      id: 'studio',
      label: 'Studio',
      href: '/about',
      matchPrefixes: ['/about', '/locations', '/contact'],
      headerTitle: 'Inside BitWorks Engineering Studio',
      headerSubtitle: 'Westlands HQ, specialized delivery pods, governance, and global coverage',
      viewAllLabel: 'About BitWorks',
      viewAllHref: '/about',
      groups: [
        {
          label: '01 // Organization & Process',
          items: [
            {
              title: 'Engineering Pods & Leadership',
              subtitle: 'Meet the 3 specialized Nairobi delivery pods',
              href: '/about/team',
              iconKey: 'users',
            },
            {
              title: 'How We Work (40/40/20 & Staging)',
              subtitle: 'Weekly Friday staging & acceptance sign-offs',
              href: '/about/how-we-work',
              iconKey: 'gitBranch',
            },
            {
              title: 'Security, IP & Compliance',
              subtitle: 'OWASP ASVS, TLS 1.3, ODPC & client Git custody',
              href: '/about/security-and-compliance',
              iconKey: 'shield',
            },
          ],
        },
        {
          label: '02 // Regional Presence & Contact',
          items: [
            {
              title: 'Nairobi Software Studio',
              subtitle: 'Westlands, Nairobi · Local consultations & delivery',
              href: '/locations/nairobi',
              iconKey: 'mapPin',
              badge: 'Primary Hub',
            },
            {
              title: 'Kenya & East Africa Hubs',
              subtitle: 'Mombasa, Kisumu, Nakuru, Eldoret, Kampala & EA',
              href: '/locations',
              iconKey: 'globe',
            },
            {
              title: 'US & UK Engineering Hubs',
              subtitle: 'Dedicated GMT / EST overlap remote product pods',
              href: region === 'uk' ? '/uk' : '/us',
              iconKey: 'globe',
            },
            {
              title: 'Direct Studio Contact Desk',
              subtitle: 'Westlands, Nairobi · +254 707 615 535',
              href: '/contact',
              iconKey: 'building',
            },
          ],
        },
      ],
      spotlight: {
        eyebrow: 'WESTLANDS HQ · NAIROBI',
        title: 'Direct Engineers. Zero Outsourcing Chain.',
        description:
          'Every codebase pushes straight into repositories and cloud VPCs controlled by your organization from sprint one.',
        stats: [
          { label: 'Phone Desk', value: '+254 707 615 535' },
          { label: 'Hours', value: 'EAT · GMT · EST' },
        ],
        primaryCta: {
          label: 'Book 15-Min Intro Call',
          href: '/book-a-call',
        },
        secondaryLink: {
          label: 'Explore Procurement Readiness →',
          href: '/ngo/procurement-and-registration',
        },
      },
    },
  ];
}
