import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export interface FlagshipCaseStudy {
  slug: string;
  portfolioId: string;
  client: string;
  sector: string;
  title: string;
  metaDescription: string;
  h1: string;
  accentWord: string;
  subtitle: string;
  stack: string[];
  timeline: string;
  budgetRange: string;
  challenge: string;
  architecture: string[];
  screenshots: { src: string; alt: string; caption: string }[];
  outcomesTitle: string;
  outcomes: string[];
  relatedLinks: { label: string; href: string }[];
  faqs: FaqEntry[];
}

export const FLAGSHIP_CASE_STUDIES: FlagshipCaseStudy[] = [
  {
    slug: 'penta-o-sacco-core-banking',
    portfolioId: 'pentao-sacco',
    client: 'Penta-O SACCO',
    sector: 'FinTech / Cooperative Banking',
    title: 'SACCO Core Banking Case Study: Penta-O | BitWorks',
    metaDescription:
      'How BitWorks engineered a web and mobile SACCO core banking and M-Pesa STK/C2B reconciliation portal for Penta-O SACCO with atomic double-entry ledgers.',
    h1: 'SACCO Core Banking & M-Pesa Reconciliation:',
    accentWord: 'Penta-O Case Study',
    subtitle:
      'Replacing spreadsheet contribution matching and delayed loan approvals with an immutable double-entry core ledger, member self-service mobile app, and automated Safaricom Daraja STK + C2B Paybill settlement.',
    stack: ['Next.js', 'React Native / Mobile', 'Node.js / TypeScript', 'PostgreSQL ACID', 'Safaricom Daraja API'],
    timeline: '8–14 Weeks Delivery Track',
    budgetRange: 'KES 1,800,000 – 4,500,000 ($13,850 – $34,600)',
    challenge:
      'Penta-O SACCO faced growing manual reconciliation lag whenever members remitted deposits and loan installments via Paybill across monthly cycles, creating spreadsheet balance drift and slow guarantor tracking.',
    architecture: [
      'Immutable Double-Entry Ledger constraining share capital, deposits, emergency loans & reducing-balance interest.',
      'Automated Safaricom Daraja STK Push top-ups plus C2B Paybill validation & confirmation webhooks keyed on MpesaReceiptNumber.',
      'Dual Maker-Checker loan disbursement approval matrix preventing unauthorized single-operator payouts.',
      'Self-Service Member Mobile UI displaying instant savings statements, guarantor eligibility & real-time repayment progress.',
    ],
    screenshots: [
      {
        src: '/images/penta-o-sacco-mobile.png',
        alt: 'Penta-O SACCO mobile member dashboard screen showing savings and loan summary',
        caption: 'Member Mobile Self-Service Home Dashboard',
      },
      {
        src: '/images/savingsdetails.png',
        alt: 'Penta-O SACCO savings contribution breakdown and share ledger screen',
        caption: 'Share Capital & Member Deposits Ledger',
      },
      {
        src: '/images/loandetails.png',
        alt: 'Penta-O SACCO loan disbursement, repayment schedule, and guarantor view',
        caption: 'Loan Underwriting & Repayment Schedule',
      },
    ],
    outcomesTitle: 'Core Financial & Operational Gains',
    outcomes: [
      'Real-time Paybill & STK Push ledger matching eliminated manual Excel reconciliation loops.',
      'Full maker-checker audit logs protecting every B2C disbursement and adjustment.',
      'Instant member mobile visibility across share deposits, contribution history, and active loans.',
    ],
    relatedLinks: [
      { label: 'Automated Paybill Reconciliation Sprint', href: '/offers/mpesa-paybill-reconciliation' },
      { label: 'M-Pesa Integration Services Kenya', href: '/services/mpesa-integration-kenya' },
      { label: 'SACCO Software Launch Package', href: '/offers/sacco-system-launch' },
      { label: 'M-Pesa Cash Transfer Audit Guide (NGOs)', href: '/solutions/cash-transfer-mpesa-disbursement-ngo' },
    ],
    faqs: [
      {
        q: 'Can BitWorks integrate automated M-Pesa Paybill contributions directly into SASRA-ready SACCO ledgers?',
        a: 'Yes—Safaricom C2B and STK Push callbacks post directly into immutable double-entry trial balances ready for annual society audits.',
      },
      {
        q: 'How long does migrating existing Excel member share balances take?',
        a: 'Historical Excel validation and opening-balance parity tests typically complete cleanly within the first 2 weeks of sprint delivery.',
      },
      {
        q: 'Can NGOs running village savings (VSLA) or CVA programs reuse this ledger pattern?',
        a: 'Yes—the exact maker-checker B2C reconciliation and immutable journal design powers our humanitarian M-Pesa CVA systems.',
      },
    ],
  },
  {
    slug: 'haoswipe-real-estate-app',
    portfolioId: 'haoswipe-real-estate',
    client: 'HaoSwipe Kenya',
    sector: 'PropTech / Consumer Mobile & Web',
    title: 'Real Estate App Case Study: HaoSwipe | BitWorks',
    metaDescription:
      'Case study on HaoSwipe: engineering a Kenyan property discovery mobile app and landlord management backend built for fast mobile browsing over 3G/4G.',
    h1: 'Real Estate Discovery & PropTech Platform:',
    accentWord: 'HaoSwipe Case Study',
    subtitle:
      'Optimizing high-resolution property discovery feeds, geospatial Kenyan neighborhood search, duplicate agent guardrails, and lightweight mobile asset loading for entry Android handsets.',
    stack: ['React Native / Mobile', 'Next.js Web Portal', 'PostgreSQL + Geospatial Indexing', 'CDN Media Pipeline'],
    timeline: '8–12 Weeks Consumer MVP Track',
    budgetRange: 'KES 950,000 – 2,200,000 ($7,300 – $16,920)',
    challenge:
      'House hunters in Nairobi frequently deal with broken image sliders over 4G, outdated listings left live for months, and scattered WhatsApp lead threads linking agents and verified landlords.',
    architecture: [
      'Swipe-first property discovery stream paired with progressive WebP CDN image compression tuned for low bandwidth.',
      'Verified landlord/agent listing verification workflows reducing duplicate apartment uploads.',
      'Neighborhood geolocation indexing and saved-home inquiry routing straight to vetted agent dashboards.',
    ],
    screenshots: [
      {
        src: '/images/haoswipe1.png',
        alt: 'HaoSwipe mobile property swipe card discovery feed UI',
        caption: 'HaoSwipe Mobile Discovery Feed',
      },
      {
        src: '/images/haoswipe2.png',
        alt: 'HaoSwipe Kenyan property listing detail specs and amenities layout',
        caption: 'Apartment Specs & Neighborhood Card',
      },
      {
        src: '/images/haoswipe3.png',
        alt: 'HaoSwipe interactive neighborhood filtering and agent booking drawer',
        caption: 'Location Filter & Direct Viewing Booking',
      },
    ],
    outcomesTitle: 'Mobile & Product Highlights',
    outcomes: [
      'Progressive CDN WebP compression cuts property feed load payloads across Kenyan mobile networks.',
      'Unified iOS and Android UX paired cleanly with an agent listing management backend.',
      'Direct inspiration for our automated rent collection and M-Pesa Property Management systems.',
    ],
    relatedLinks: [
      { label: 'Mobile App Development Kenya', href: '/services/mobile-app-development-kenya' },
      { label: 'Mobile App Cost Guide', href: '/pricing/mobile-app' },
      { label: 'Property Management M-Pesa Offer', href: '/offers/property-management-mpesa' },
    ],
    faqs: [
      {
        q: 'How do you optimize image-heavy real estate apps for Kenyan 3G/4G mobile networks?',
        a: 'Server-side responsive image sizing, WebP/AVIF encoding, blur placeholders, and aggressive prefetch caching keep swipe interactions lag-free.',
      },
      {
        q: 'Were Android and iOS shipped from one shared codebase?',
        a: 'Yes—building on a shared cross-platform codebase cut parallel maintenance and QA overhead dramatically.',
      },
    ],
  },
  {
    slug: 'mediconsult-clinic-booking',
    portfolioId: 'mediconsult',
    client: 'MediConsult HealthTech',
    sector: 'Healthcare / Clinic Scheduling & EMR',
    title: 'Clinic Booking App Case Study: MediConsult | BitWorks',
    metaDescription:
      'How BitWorks built MediConsult: patient appointment booking, clinician scheduling, privacy-first medical workflows, and M-Pesa consultation billing.',
    h1: 'Clinic Booking & Telehealth Platform:',
    accentWord: 'MediConsult Case Study',
    subtitle:
      'Structuring outpatient triage, practitioner shift calendars, encrypted consultation workflows, and strict reception-vs-clinician privacy access isolation.',
    stack: ['Next.js / TypeScript', 'PostgreSQL RBAC', 'TLS 1.3 + Encrypted Patient Stores', 'M-Pesa Checkout'],
    timeline: '6–10 Weeks HealthTech Track',
    budgetRange: 'KES 750,000 – 1,800,000 ($5,770 – $13,850)',
    challenge:
      'Fragmented manual WhatsApp booking threads caused double-booked specialist clinics, missing triage notes, and shared spreadsheets violating patient medical record confidentiality expectations.',
    architecture: [
      'Role-Based Access Control (RBAC) strictly separating Reception Billing Clerks from Private Clinician SOAP Notes.',
      'Real-time doctor schedule slot locking preventing overlapping consultation bookings.',
      'Automated appointment SMS notifications plus optional pre-consultation M-Pesa payment checkout.',
      'Built strictly using synthetic demonstration patient datasets inside staging environments.',
    ],
    screenshots: [
      {
        src: '/images/cases/mediconsult-ui.jpg',
        alt: 'MediConsult clinic appointment dashboard showing dark-mode doctor calendar and patient booking queue (synthetic demo)',
        caption: 'MediConsult Scheduling & Outpatient Queue (Synthetic Demo View)',
      },
      {
        src: '/images/dashboard.png',
        alt: 'Operational portal analytics and billing overview interface',
        caption: 'Clinic Operations & Billing Analytics Panel',
      },
    ],
    outcomesTitle: 'Security & Clinical Flow Integrity',
    outcomes: [
      'Strict reception vs clinical role segregation aligned with Kenya Data Protection Act (2019) obligations.',
      'Eliminated manual double bookings via atomic slot locking across multi-doctor timetables.',
      'Architectural foundation transferable directly to health NGOs and outpatient clinics across East Africa.',
    ],
    relatedLinks: [
      { label: 'Clinic Booking M-Pesa Offer', href: '/offers/clinic-booking-mpesa' },
      { label: 'Security & Privacy Posture', href: '/about/security-and-compliance' },
      { label: 'NGO & Health M&E Hub', href: '/ngo' },
    ],
    faqs: [
      {
        q: 'How is patient personal and clinical data protected under Kenya’s Data Protection Act?',
        a: 'Sensitive medical records live behind TLS 1.3 transport, encrypted databases, granular RBAC permissions separating billing clerks from clinicians, and immutable chart access logs.',
      },
      {
        q: 'Could this telehealth/scheduling pattern extend to DHIS2 reporting for health NGOs?',
        a: 'Yes—disaggregated visit counts export cleanly to DHIS2 Web API metadata mappings.',
      },
    ],
  },
  {
    slug: 'agritech-yield-forecasting',
    portfolioId: 'agritech-analytics',
    client: 'AgriTech Yield Platform',
    sector: 'Agriculture / Spatial Field Analytics',
    title: 'AgriTech Forecasting Case Study | BitWorks Kenya',
    metaDescription:
      'Case study: engineering an AgriTech analytics and yield-forecasting platform in Kenya combining field data pipelines, weather inputs, and dashboards.',
    h1: 'AgriTech Yield Forecasting & Analytics',
    accentWord: 'Platform Case Study',
    subtitle:
      'Unifying noisy multi-county field-agent harvest reports, spatial crop plot registries, and rainfall/weather telemetry into clean analytical PostgreSQL warehouses and executive planning visuals.',
    stack: ['Python ETL / Data Pipelines', 'PostgreSQL / Spatial Warehouse', 'Next.js Analytics Portal', 'Offline Field Capture'],
    timeline: '6–10 Weeks Data Platform Track',
    budgetRange: 'KES 950,000 – 2,400,000 ($7,300 – $18,460)',
    challenge:
      'Regional agribusiness teams struggled with inconsistent manual unit conversions (acres vs hectares, bags vs kilos) collected across rural wards on unstable mobile data connections.',
    architecture: [
      'Structured field ingestion pipeline enforcing mandatory unit validation & offline UUID capture prior to server warehouse load.',
      'Normalized spatial county/sub-county warehouse consolidating weather feeds alongside field monitoring plots.',
      'Executive forecasting dashboard cleanly contrasting historical yield baselines versus seasonal outlook scenarios.',
    ],
    screenshots: [
      {
        src: '/images/dashboard.png',
        alt: 'Data analytics and yield pipeline telemetry executive dashboard screen',
        caption: 'Regional Warehouse & Yield Forecasting Dashboard',
      },
      {
        src: '/images/og/og-agriculture.jpg',
        alt: 'East Africa AgriTech field monitoring visual',
        caption: 'Multi-County Field Telemetry & Agronomic Pipelines',
      },
    ],
    outcomesTitle: 'Data Pipeline & Field Architecture Impact',
    outcomes: [
      'Standardized regional harvest unit normalization prior to leadership reporting.',
      'Proven spatial & offline ETL pipeline pattern powering both agribusinesses and agricultural/livelihood NGOs.',
      'Direct showcase of our senior Python/SQL warehouse engineering available to Kenya & US/UK data teams.',
    ],
    relatedLinks: [
      { label: 'Hire Senior Data & ETL Engineers (US/UK)', href: '/us/hire-data-engineers' },
      { label: 'KoboToolbox & ODK Pipeline Sprint', href: '/offers/kobotoolbox-odk-custom-integration' },
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
    ],
    faqs: [
      {
        q: 'Can agricultural analytics dashboards ingest KoboToolbox/ODK surveys alongside satellite/weather APIs?',
        a: 'Yes—structured Python ETL pipelines blend ODK/Kobo submissions cleanly with external REST weather feeds inside PostgreSQL.',
      },
      {
        q: 'Can US or UK teams hire BitWorks data engineers directly on monthly retainers?',
        a: 'Yes—explore our dedicated US/UK data engineering squads running full EST/GMT overlap.',
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): FlagshipCaseStudy | undefined {
  return FLAGSHIP_CASE_STUDIES.find((c) => c.slug === slug);
}

export function getAllCaseStudySlugs(): string[] {
  return FLAGSHIP_CASE_STUDIES.map((c) => c.slug);
}
