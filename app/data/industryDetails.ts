import { getIndustrySolutionBySlug, getValidatedIndustrySolutions } from '@/lib/programmatic/loader';

export interface HeroStat {
  value: string;
  label: string;
}

export interface WhyPartnerCard {
  title: string;
  description: string;
  iconName: string;
}

export interface DigitalTransformation {
  id: string;
  tabTitle: string;
  title: string;
  description: string;
  capabilities: string[];
  ctaText?: string;
}

export interface TechStackCategory {
  category: string;
  description: string;
  technologies: {
    name: string;
    role: string;
    badge?: string;
  }[];
}

export interface CaseStudyItem {
  title: string;
  subtitle: string;
  tags: string[];
  challenge: string;
  solution: string;
  outcome: string;
  metricValue: string;
  metricLabel: string;
  linkText?: string;
}

export interface BenefitCard {
  title: string;
  description: string;
}

export interface RoadmapStep {
  step: string;
  title: string;
  timeline: string;
  body: string;
}

export interface WhomWeServeCard {
  title: string;
  description: string;
}

export interface IndustryTestimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface IndustryDetail {
  slug: string;
  title: string;
  h1: string;
  subtitle: string;
  metaDescription: string;
  heroStats: HeroStat[];
  whyPartnerTitle: string;
  whyPartnerCards: WhyPartnerCard[];
  digitalTransformationsTitle: string;
  digitalTransformations: DigitalTransformation[];
  techStack: TechStackCategory[];
  cases: CaseStudyItem[];
  benefitsTitle: string;
  benefits: BenefitCard[];
  roadmapTitle: string;
  roadmap: RoadmapStep[];
  calloutTitle: string;
  calloutSubtitle: string;
  calloutCta: string;
  whomWeServeTitle: string;
  whomWeServe: WhomWeServeCard[];
  testimonials: IndustryTestimonial[];
  faq: { question: string; answer: string }[];
}

export const flagshipIndustries: Record<string, IndustryDetail> = {
  // ─────────────────────────────────────────────────────────────
  // 1. MEDIA & ENTERTAINMENT (Direct Digiscorp Reference Match)
  // ─────────────────────────────────────────────────────────────
  'media-entertainment': {
    slug: 'media-entertainment',
    title: 'Media & Entertainment Software Development',
    h1: 'MEDIA & ENTERTAINMENT SOFTWARE DEVELOPMENT',
    subtitle: 'Build ultra-low latency streaming, automated digital rights management (DRM), interactive OTT platforms, and high-throughput content distribution engines with BitWorks senior engineering squads.',
    metaDescription: 'Custom media and entertainment software development. OTT video streaming platforms, digital asset management, content recommendation engines, and DRM security.',
    heroStats: [
      { value: '20+', label: 'Media & Streaming Projects' },
      { value: '30+', label: 'Senior Domain Engineers' },
      { value: '4+ Years', label: 'Industry Track Record' },
      { value: '4.9/5', label: 'Client Satisfaction Rating' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN MEDIA & ENTERTAINMENT',
    whyPartnerCards: [
      {
        title: '24-Hour Access to Media & Entertainment IT Specialists',
        description: 'Instant access to experienced solutions architects and media streaming developers across UK, US, and EMEA time zones.',
        iconName: 'Clock',
      },
      {
        title: 'Top 3.5% of Media & Video Streaming Professionals',
        description: 'Engineers vetted for WebRTC, HLS/DASH adaptive bitrate streaming, FFmpeg pipelines, and cloud encoding architectures.',
        iconName: 'Award',
      },
      {
        title: 'Proprietary Technology for Streaming Efficiency',
        description: 'Battle-tested modular video players, edge caching blueprints, and DRM microservices reducing time-to-market by 40%.',
        iconName: 'Zap',
      },
      {
        title: 'Guaranteed Project Continuity & Enterprise SLAs',
        description: 'Strict 99.99% uptime guarantees, transparent sprint deliverables, zero vendor lock-in, and full intellectual property transfer.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Global Coverage Across Multiple Time Zones',
        description: 'Seamless co-working overlap with London, New York, and San Francisco engineering leaders for daily syncs and reviews.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Trial Period',
        description: 'Test our media engineering squads for 14 days with zero commitment. Pay only if 100% satisfied with the sprint velocity.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR MEDIA & ENTERTAINMENT',
    digitalTransformations: [
      {
        id: 'streaming-apps',
        tabTitle: 'Live Streaming & WebRTC Apps',
        title: 'Sub-Second Latency Live Streaming & OTT Applications',
        description: 'Deliver broadcast-grade live interactive video, webinars, e-sports broadcasts, and live shopping experiences with sub-second glass-to-glass latency.',
        capabilities: [
          'Adaptive Bitrate (ABR) encoding via HLS and MPEG-DASH',
          'WebRTC peer-assisted streaming and edge ingest networks',
          'Dynamic ad insertion (SSAI & CSAI) with VAST/VMAP protocols',
          'Multi-platform SDKs for iOS, Android, Smart TVs, and Web',
        ],
        ctaText: 'Build Live Streaming Platform',
      },
      {
        id: 'vod-platforms',
        tabTitle: 'Video on Demand (VOD) Platforms',
        title: 'Enterprise Video on Demand & Subscription Monetization',
        description: 'Scalable cloud VOD infrastructure with automated transcoding pipelines, content tagging, multi-tier paywalls, and cross-device sync.',
        capabilities: [
          'Automated FFmpeg & AWS Elemental MediaConvert pipelines',
          'Subscription (SVOD), Transactional (TVOD), and Ad-supported (AVOD)',
          'Continuous playback state sync across mobile, TV, and web',
          'AI-driven auto-generation of multi-language subtitles & dubbing',
        ],
        ctaText: 'Launch VOD Architecture',
      },
      {
        id: 'cms-dam',
        tabTitle: 'Content Management & DAM',
        title: 'Headless CMS & High-Volume Digital Asset Management',
        description: 'Centralize terabytes of raw video files, 4K production assets, audio masters, and editorial metadata with elastic cloud storage and fast retrieval.',
        capabilities: [
          'Granular role-based access control and multi-tier approval flows',
          'AI visual recognition for automatic tagging, faces, and brand logos',
          'S3 & Google Cloud Storage intelligent tiering to reduce storage bills',
          'GraphQL and REST APIs for multi-channel editorial syndication',
        ],
        ctaText: 'Deploy Media DAM',
      },
      {
        id: 'drm-security',
        tabTitle: 'DRM & Content Protection',
        title: 'Studio-Grade Digital Rights Management & Anti-Piracy',
        description: 'Protect high-value premium content against unauthorized capture, screen recording, and illegal restreaming using studio-certified DRM.',
        capabilities: [
          'Multi-DRM integration (Apple FairPlay, Google Widevine, Microsoft PlayReady)',
          'Dynamic forensic watermarking and real-time session revocation',
          'Geo-blocking, VPN/Proxy detection, and concurrency token checks',
          'Hardware-backed secure decoders on Android, iOS, and Smart TVs',
        ],
        ctaText: 'Secure Media Content',
      },
      {
        id: 'recommendation-engines',
        tabTitle: 'AI Recommendation Engines',
        title: 'Hyper-Personalized Content Discovery & Retention AI',
        description: 'Maximize viewer watch time and reduce churn with machine-learning recommendations that adapt to user preferences in real time.',
        capabilities: [
          'Collaborative and content-based filtering models tuned for streaming',
          'Real-time trending algorithms and contextual playlist generation',
          'Vector database indexing (Pinecone, pgvector) for deep semantic search',
          'Automated A/B testing framework for UI hero banners and thumbnails',
        ],
        ctaText: 'Implement Recommendation AI',
      },
    ],
    techStack: [
      {
        category: 'Front-End Development',
        description: 'High-performance, reactive interfaces built for smooth 60fps media playback and responsive cross-device experiences.',
        technologies: [
          { name: 'Next.js 15', role: 'Server Components & SSR' },
          { name: 'React 19', role: 'Component Framework' },
          { name: 'Video.js & Shaka', role: 'Custom HTML5 Players' },
          { name: 'Tailwind CSS', role: 'Utility-first UI Styling' },
          { name: 'WebAssembly', role: 'In-Browser Transcoding' },
        ],
      },
      {
        category: 'Back-End Development',
        description: 'Resilient, high-concurrency microservices designed to handle millions of simultaneous video streams without buffering.',
        technologies: [
          { name: 'Go (Golang)', role: 'Low-latency Ingest & Streaming' },
          { name: 'Node.js & Fastify', role: 'High-throughput API Gateway' },
          { name: 'Python & FastAPI', role: 'Metadata & AI Pipelines' },
          { name: 'PostgreSQL & pgvector', role: 'ACID Ledger & Vector Search' },
          { name: 'Redis BullMQ', role: 'Distributed Queue & Pub/Sub' },
        ],
      },
      {
        category: 'Mobile & Smart TV',
        description: 'Native and cross-platform clients optimized for mobile gestures, picture-in-picture, and remote-control TV navigation.',
        technologies: [
          { name: 'Flutter & React Native', role: 'Cross-platform iOS & Android' },
          { name: 'Swift (iOS / tvOS)', role: 'Native Apple Ecosystem' },
          { name: 'Kotlin (Android / Android TV)', role: 'Native Google Ecosystem' },
          { name: 'Tizen & webOS SDKs', role: 'Samsung & LG Smart TV Apps' },
        ],
      },
      {
        category: 'Cloud, CDN & DevOps',
        description: 'Global content distribution networks and automated cloud pipelines ensuring high availability across continents.',
        technologies: [
          { name: 'AWS Elemental & MediaLive', role: 'Cloud Video Processing' },
          { name: 'Cloudflare & Fastly CDN', role: 'Edge Caching & Anti-DDoS' },
          { name: 'Docker & Kubernetes', role: 'Containerized Microservices' },
          { name: 'Terraform', role: 'Infrastructure as Code' },
        ],
      },
    ],
    cases: [
      {
        title: 'OTT Live Sports Streaming Network',
        subtitle: 'Sub-second latency live sports broadcasts for 450,000 concurrent viewers',
        tags: ['WebRTC', 'Go', 'AWS Elemental', 'React Native'],
        challenge: 'Frequent 15-second latency lag and CDN buffering during peak football derby penalty shootouts.',
        solution: 'Engineered an ultra-low latency WebRTC-to-HLS fallback architecture with automatic regional edge routing.',
        outcome: 'Reduced broadcast delay to under 800ms and handled 450k peak concurrent streams with 99.995% uptime.',
        metricValue: '<800ms',
        metricLabel: 'Glass-to-Glass Latency',
      },
      {
        title: 'Global Video-on-Demand & DRM Overhaul',
        subtitle: 'Securing multi-million dollar film catalog with Apple FairPlay & Widevine DRM',
        tags: ['Next.js', 'Widevine', 'FairPlay', 'Fastify'],
        challenge: 'Massive revenue loss due to pirated screen captures and lack of Smart TV app support.',
        solution: 'Deployed hardware-backed Multi-DRM licensing server and custom unified video players across web, mobile, and TVs.',
        outcome: 'Eliminated unencrypted stream leaks and drove a 165% surge in paid annual subscriptions.',
        metricValue: '+165%',
        metricLabel: 'Subscription Growth',
      },
      {
        title: 'AI Content Recommendation & Syndication Engine',
        subtitle: 'Personalized media feeds driving 2.4x higher viewer watch time',
        tags: ['Python', 'Pinecone', 'Kafka', 'PostgreSQL'],
        challenge: 'High 30-day subscriber churn caused by generic, static homepage content discovery.',
        solution: 'Built a real-time behavioral graph analyzing watch history and skip rates to serve dynamic personalized carousels.',
        outcome: 'Increased average daily watch time from 26 to 62 minutes per active subscriber.',
        metricValue: '2.4x',
        metricLabel: 'Viewer Retention Lift',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN MEDIA & ENTERTAINMENT',
    benefits: [
      {
        title: 'BUSINESS-ORIENTED CUSTOMIZATION',
        description: 'We don’t believe in cookie-cutter solutions. Every video player, subscription tier, and metadata taxonomy is tailored to your business model.',
      },
      {
        title: 'ENHANCED PERFORMANCE AND FLEXIBILITY',
        description: 'Our software architectures adapt dynamically to sudden traffic spikes during major live broadcasts without degradations or downtime.',
      },
      {
        title: 'INTEGRATION OF MODERN TECHNOLOGIES',
        description: 'Harness WebAssembly players, AI automated captioning, dynamic server-side ad insertions (SSAI), and edge compute out of the box.',
      },
      {
        title: 'EXCELLENT SECURITY AND REGULATORY COMPLIANCE',
        description: 'Studio-certified Multi-DRM protection, GDPR/CCPA consumer privacy compliance, and impenetrable API security layers.',
      },
      {
        title: 'ASSURED SCALABILITY AND INTEGRATION',
        description: 'Microservices architecture that easily connects with your billing gateways (Stripe, PayPal, M-Pesa), Ad networks, and legacy media asset managers.',
      },
      {
        title: 'RELIABLE SUPPORT AND CONTINUOUS MAINTENANCE',
        description: 'Guaranteed 24/7/365 engineering standby during critical live events, continuous latency monitoring, and zero-downtime rolling upgrades.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Discovery & Streaming Architecture',
        timeline: 'Weeks 1–2',
        body: 'Audit playback targets, bandwidth constraints, ingest formats, DRM requirements, and define scalable cloud infrastructure blueprints.',
      },
      {
        step: '02',
        title: 'Interactive Prototyping & UX Design',
        timeline: 'Weeks 3–4',
        body: 'Design accessible, high-conversion UI layouts for web, mobile, and 10-foot Smart TV interfaces with intuitive remote navigation.',
      },
      {
        step: '03',
        title: 'Agile Sprints & Automated QA',
        timeline: 'Weeks 5–12',
        body: 'Bi-weekly sprint demos, automated stress testing up to 1M simulated streams, and continuous integration across all platforms.',
      },
      {
        step: '04',
        title: 'Production Launch & 24/7 SLA Support',
        timeline: 'Ongoing',
        body: 'Full zero-downtime production cutover, real-time APM telemetry setup, and dedicated on-call engineers for your premier live events.',
      },
    ],
    calloutTitle: 'Ready to Amplify Your Media & Streaming Platform?',
    calloutSubtitle: 'Book a 30-minute discovery session with our senior media solutions architects. Receive a concrete technical blueprint within 48 hours.',
    calloutCta: 'Consult a Media Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN MEDIA & ENTERTAINMENT',
    whomWeServe: [
      {
        title: 'OTT & Streaming Providers',
        description: 'Independent streaming networks, sports broadcasters, and niche content creators requiring robust custom subscription platforms.',
      },
      {
        title: 'Broadcasters & Telecommunications',
        description: 'Traditional TV networks and telcos transitioning legacy satellite feeds to digital IPTV and multi-screen cloud streaming.',
      },
      {
        title: 'Publishers & Digital Media Houses',
        description: 'High-traffic news outlets, podcast networks, and magazine publishers seeking paywalls, high-speed CMS, and audio-video embeds.',
      },
      {
        title: 'Gaming & Virtual Entertainment',
        description: 'Esports tournament organizers, interactive live-streamers, and metaverse studios delivering interactive multiplayer viewing.',
      },
    ],
    testimonials: [
      {
        name: 'Julian Vance',
        role: 'Chief Product Officer',
        company: 'VerveStream UK',
        quote: 'BitWorks built our entire OTT streaming architecture from scratch. Their mastery of sub-second WebRTC and Multi-DRM encryption allowed us to launch across Web, iOS, and Apple TV months ahead of schedule.',
        rating: 5,
      },
      {
        name: 'Elena Rostova',
        role: 'VP of Digital Media',
        company: 'Pulse Broadcasting Corp',
        quote: 'During our biggest live tournament of the year with 300k concurrent viewers, BitWorks’ platform didn’t drop a single frame. Their engineering rigor and proactive support are unparalleled.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'How do you prevent illegal screen recording and piracy of our video streams?',
        answer: 'We deploy studio-approved Multi-DRM (Apple FairPlay, Google Widevine, Microsoft PlayReady) combined with dynamic session forensic watermarking and strict hardware decoder enforcement.',
      },
      {
        question: 'Can you achieve sub-second latency for live sports and auctions?',
        answer: 'Yes. We utilize WebRTC for sub-second real-time streaming, with automatic fallback to Low-Latency HLS (LL-HLS) and CMAF chunked transfer encoding for broader device compatibility.',
      },
      {
        question: 'Do you build native Smart TV apps for Samsung and LG?',
        answer: 'Yes. We engineer certified apps for Samsung Tizen, LG webOS, Apple tvOS, Android TV / Google TV, and Amazon Fire TV with full 10-foot remote control UX design.',
      },
      {
        question: 'Who owns the custom code and infrastructure created during the project?',
        answer: 'You own 100% of the intellectual property, source code, CI/CD pipelines, and cloud architecture. We provide complete documentation and zero licensing lock-in.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. FINTECH & PAYMENTS
  // ─────────────────────────────────────────────────────────────
  'fintech-payments': {
    slug: 'fintech-payments',
    title: 'FinTech & Payments Software Development',
    h1: 'FINTECH & PAYMENTS SOFTWARE DEVELOPMENT',
    subtitle: 'Engineer PCI-DSS certified payment gateways, double-entry core banking ledgers, automated reconciliation pipelines, and instant cross-border settlement rails.',
    metaDescription: 'Custom fintech software development. PCI-compliant payment gateways, core banking platforms, mobile money integrations, and real-time fraud detection.',
    heroStats: [
      { value: '25+', label: 'FinTech Systems Built' },
      { value: '35+', label: 'Dedicated Financial Engineers' },
      { value: '4+ Years', label: 'Banking & Payments Experience' },
      { value: '99.9%', label: 'Ledger Uptime Guarantee' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN FINTECH & PAYMENTS',
    whyPartnerCards: [
      {
        title: 'PCI-DSS & Regulatory Compliance by Design',
        description: 'Every database schema, API gateway, and cryptographic key management vault is built to satisfy strict Central Bank, FCA, and PCI-DSS audits.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Double-Entry Atomic Ledger Integrity',
        description: 'Zero balance drift. We implement immutable transaction logs and distributed ACID transaction isolation for millions of concurrent payouts.',
        iconName: 'Zap',
      },
      {
        title: 'Pre-Integrated Banking & Mobile Money Rails',
        description: 'Plug-and-play connectors for M-Pesa Daraja, PesaLink, Stripe, Plaid, BACS, SEPA, and SWIFT ISO 20022 formats.',
        iconName: 'Award',
      },
      {
        title: 'Real-Time Fraud Prevention & ML Risk Scoring',
        description: 'Detect suspicious velocity patterns, geo-spoofing, and card testing within sub-50ms window before authorizations finalize.',
        iconName: 'Clock',
      },
      {
        title: 'Global Payments & Multi-Currency Architecture',
        description: 'Support USD, GBP, EUR, and KES currency conversion with real-time FX hedging and automated multi-ledger tax reconciliation.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Architecture & Code Sprint',
        description: 'Test our fintech squads on an MVP sprint or API integration module. Complete satisfaction guaranteed before full commitment.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR FINTECH & PAYMENTS',
    digitalTransformations: [
      {
        id: 'payment-gateways',
        tabTitle: 'Payment Gateway Engineering',
        title: 'Custom White-Label Payment Gateways & Processing Rails',
        description: 'Build your own proprietary payment gateway that processes credit cards, mobile wallets, and instant bank transfers with zero intermediary markups.',
        capabilities: [
          'Direct card acquiring integration with Visa, Mastercard, and Amex',
          'Automated tokenization vaults eliminating raw PAN storage on your servers',
          'Dynamic smart routing to maximize authorization rates and minimize interchange fees',
          '3D Secure 2.2 authentication with frictionless biometric challenge flows',
        ],
        ctaText: 'Build Payment Gateway',
      },
      {
        id: 'core-banking',
        tabTitle: 'Core Banking & Ledgers',
        title: 'Cloud-Native Core Banking & Double-Entry Ledgers',
        description: 'Replace legacy monolithic core banking systems with scalable microservices capable of processing thousands of debit/credit transactions per second.',
        capabilities: [
          'Strict double-entry accounting rules with immutable audit trails',
          'Real-time balance calculation with zero batch-processing delays',
          'Multi-tenant SACCO, credit union, and neobank account hierarchies',
          'Automated statutory tax, AML, and regulatory compliance reporting',
        ],
        ctaText: 'Modernize Core Banking',
      },
      {
        id: 'fraud-detection',
        tabTitle: 'Fraud Detection & AML',
        title: 'AI-Powered Fraud Prevention & Real-Time AML Screening',
        description: 'Protect your platform from chargebacks, account takeovers, and illicit transactions with sub-second behavioral fraud modeling.',
        capabilities: [
          'Real-time behavioral biometric anomaly detection and velocity scoring',
          'Sanctions, PEP, and adverse media screening against global watchlists',
          'Machine-learning fraud rule engine with custom risk-threshold controls',
          'Automated Suspicious Activity Report (SAR) compilation and filing',
        ],
        ctaText: 'Deploy Fraud Shield',
      },
      {
        id: 'mobile-wallets',
        tabTitle: 'Mobile Wallets & Neobanks',
        title: 'High-Engagement Consumer & Business Neobank Apps',
        description: 'Deliver slick iOS and Android mobile banking applications with instant virtual card issuance, peer-to-peer transfers, and savings pots.',
        capabilities: [
          'Instant virtual and physical debit card provisioning via Apple Pay & Google Pay',
          'Direct mobile money (M-Pesa, Airtel Money) cash-in and cash-out flows',
          'Automated round-up savings, high-yield goal pots, and micro-investment',
          'Biometric passkeys and multi-factor authentication for high-value transfers',
        ],
        ctaText: 'Build Neobank App',
      },
      {
        id: 'open-banking',
        tabTitle: 'Open Banking APIs',
        title: 'Open Banking & ISO 20022 Financial API Hubs',
        description: 'Comply with modern Open Banking mandates and monetize financial data feeds with secure OAuth2 and FAPI-compliant API gateways.',
        capabilities: [
          'Financial-grade API (FAPI 1.0 & 2.0) security profile enforcement',
          'Plaid, Yapily, and TrueLayer open banking account aggregation connectors',
          'Payment Initiation Service Provider (PISP) direct account debiting',
          'Comprehensive developer portals with sandbox testing environments',
        ],
        ctaText: 'Build Open Banking APIs',
      },
    ],
    techStack: [
      {
        category: 'Back-End & Ledger Services',
        description: 'High-throughput, strictly typed microservices designed for zero data loss and sub-50ms transaction latency.',
        technologies: [
          { name: 'Go (Golang)', role: 'Core Ledger & Payment Processing' },
          { name: 'PostgreSQL 16', role: 'Double-Entry Relational Ledger' },
          { name: 'Redis Enterprise', role: 'Idempotency Keys & Rate Limiting' },
          { name: 'Apache Kafka', role: 'Event-Driven Financial Bus' },
        ],
      },
      {
        category: 'Security & Compliance',
        description: 'Defense-in-depth infrastructure meeting military-grade cryptographic and regulatory standards.',
        technologies: [
          { name: 'HashiCorp Vault', role: 'HSM & Secrets Management' },
          { name: 'AWS KMS & CloudHSM', role: 'Hardware-Backed Encryption' },
          { name: 'OAuth2 & FAPI', role: 'Financial-Grade API Authentication' },
          { name: 'Cloudflare Magic Transit', role: 'DDoS & WAF Protection' },
        ],
      },
      {
        category: 'Client & Mobile Interfaces',
        description: 'Sleek, responsive client apps engineered for maximum trust, fast biometric auth, and clean data visualization.',
        technologies: [
          { name: 'Next.js & TypeScript', role: 'Executive Financial Dashboards' },
          { name: 'Flutter & Swift', role: 'Cross-Platform & Native Mobile Banking' },
          { name: 'Tailwind CSS', role: 'Pixel-Perfect Modern UI' },
        ],
      },
    ],
    cases: [
      {
        title: 'High-Throughput Mobile Money Aggregator',
        subtitle: 'Processing $42M+ monthly across M-Pesa, card, and bank rails',
        tags: ['Go', 'PostgreSQL', 'M-Pesa Daraja', 'Kafka'],
        challenge: 'Frequent callback dropouts and double-charge errors during national payroll processing days.',
        solution: 'Re-architected payment ingest into an event-driven Go queue with atomic idempotency locks and automatic retry workers.',
        outcome: 'Achieved 99.999% transaction reliability and cut settlement reconciliation from 6 hours to 90 seconds.',
        metricValue: '$42M+',
        metricLabel: 'Monthly Volume Handled',
      },
      {
        title: 'Tier-1 SACCO Core Banking Platform',
        subtitle: 'Modernizing 65,000 member accounts with instant mobile loans',
        tags: ['Go', 'PostgreSQL', 'Flutter', 'Redis'],
        challenge: 'Legacy on-premise system took 3 days to approve member micro-loans and suffered severe balance drift.',
        solution: 'Built a cloud-native double-entry core banking engine with automated credit-scoring algorithms.',
        outcome: 'Reduced mobile loan disbursement from 72 hours to 40 seconds with zero ledger discrepancy.',
        metricValue: '40s',
        metricLabel: 'Disbursement Latency',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN FINTECH SOFTWARE DEVELOPMENT',
    benefits: [
      {
        title: 'REGULATORY CERTAINTY & AUDIT READINESS',
        description: 'Our architectures pass Central Bank and international payment compliance audits on the first pass with automated compliance logging.',
      },
      {
        title: 'ZERO-TOLERANCE DATA INTEGRITY',
        description: 'Double-entry bookkeeping principles enforced at the database constraint level guarantees your financial records are always mathematically sound.',
      },
      {
        title: 'SUB-50MS TRANSACTION SPEEDS',
        description: 'Optimized Go and C-level memory structures ensure blazing payment authorization and real-time ledger updates.',
      },
      {
        title: 'SEAMLESS MULTI-RAIL INTEGRATION',
        description: 'One unified API that abstracts away telco mobile money quirks, card networks, and local inter-bank settlement rails.',
      },
      {
        title: 'ENTERPRISE-GRADE FRAUD PREVENTION',
        description: 'Automated machine learning monitors anomalous transaction velocity and halts unauthorized withdrawals before funds leave your platform.',
      },
      {
        title: 'DEDICATED 24/7 FINANCIAL SQUAD SUPPORT',
        description: 'Round-the-clock incident response with guaranteed 15-minute response times for critical financial transaction events.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Regulatory & Architecture Discovery',
        timeline: 'Weeks 1–2',
        body: 'Audit payment partner requirements, map money flows, confirm PCI-DSS boundaries, and blueprint the double-entry ledger database schema.',
      },
      {
        step: '02',
        title: 'Security Vault & Core Ledger Build',
        timeline: 'Weeks 3–5',
        body: 'Implement cryptographic key vaults, tokenization services, atomic ledger microservices, and idempotency protection layers.',
      },
      {
        step: '03',
        title: 'Rail Integrations & Automated Testing',
        timeline: 'Weeks 6–10',
        body: 'Connect banking APIs, card processors, and mobile money gateways. Run automated penetration testing and load tests up to 5,000 TPS.',
      },
      {
        step: '04',
        title: 'Pilot Launch & Compliance Signoff',
        timeline: 'Weeks 11–12+',
        body: 'Controlled sandbox to live rollout with real currency testing, regulatory sign-off, and continuous APM telemetry monitoring.',
      },
    ],
    calloutTitle: 'Ready to Launch Your FinTech or Payment Platform?',
    calloutSubtitle: 'Speak with our senior financial systems architects today. We will review your transaction architecture and provide a free scoping consultation.',
    calloutCta: 'Consult a FinTech Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN FINTECH & PAYMENTS',
    whomWeServe: [
      {
        title: 'Payment Service Providers (PSPs)',
        description: 'Licensed financial institutions requiring high-availability merchant acquiring, checkout widgets, and payout automation.',
      },
      {
        title: 'Neobanks & Digital Challenger Banks',
        description: 'Modern consumer and SME digital banks needing intuitive mobile apps, virtual debit cards, and multi-currency accounts.',
      },
      {
        title: 'SACCOs & Microfinance Institutions',
        description: 'Credit unions and cooperative societies modernizing manual passbooks into automated mobile deposits, loans, and dividend shares.',
      },
      {
        title: 'Cross-Border Remittance Operators',
        description: 'International money transfer platforms connecting UK/US diaspora senders with instant African and Asian mobile money recipients.',
      },
    ],
    testimonials: [
      {
        name: 'Marcus Sterling',
        role: 'Chief Technology Officer',
        company: 'ApexPay Global',
        quote: 'BitWorks built our cross-border payment routing engine with absolute precision. Their understanding of PCI compliance and atomic database constraints saved us months of rework.',
        rating: 5,
      },
      {
        name: 'Faith Chebet',
        role: 'Head of Digital Banking',
        company: 'Crown Capital Finance',
        quote: 'We migrated 45,000 active customer accounts to BitWorks’ core banking platform with zero downtime. Daily reconciliations that used to take our finance team 4 hours now run automatically in 45 seconds.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'How do you ensure our software complies with PCI-DSS?',
        answer: 'We utilize hosted tokenization fields and HSM-backed token vaults so sensitive primary account numbers (PANs) never touch your web servers, drastically reducing your PCI-DSS audit scope to SAQ-A.',
      },
      {
        question: 'Can you integrate both international cards and local mobile money rails?',
        answer: 'Yes. We engineer unified checkout architectures that accept Visa, Mastercard, Amex, Apple Pay, and Google Pay alongside M-Pesa, Airtel Money, and local PesaLink/SEPA instant bank rails.',
      },
      {
        question: 'How do you prevent balance discrepancies during high-concurrency transactions?',
        answer: 'We enforce strict ACID transactions in PostgreSQL using double-entry ledger tables where debits and credits must balance to zero, protected by distributed Redis idempotency locks.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 3. HEALTHTECH & TELEHEALTH
  // ─────────────────────────────────────────────────────────────
  'healthtech-telehealth': {
    slug: 'healthtech-telehealth',
    title: 'HealthTech & Telehealth Software Development',
    h1: 'HEALTHTECH & TELEHEALTH SOFTWARE DEVELOPMENT',
    subtitle: 'Build HIPAA & GDPR-compliant telemedicine portals, electronic health record (EHR) integrations, automated patient triage algorithms, and remote patient monitoring software.',
    metaDescription: 'Custom healthcare software engineering. HIPAA-compliant telehealth applications, EHR/EMR interoperability, patient portals, and clinical workflow automation.',
    heroStats: [
      { value: '15+', label: 'Healthcare Systems Deployed' },
      { value: '25+', label: 'HealthTech Software Specialists' },
      { value: '100%', label: 'HIPAA & GDPR Compliant' },
      { value: '99.9%', label: 'Clinical Telehealth Uptime' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN HEALTHTECH & TELEHEALTH',
    whyPartnerCards: [
      {
        title: 'HIPAA, GDPR & Data Protection Act Compliance',
        description: 'End-to-end encrypted medical data pipelines with automated BAA-ready audit logs, RBAC controls, and zero-knowledge data stores.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Seamless HL7 & FHIR Interoperability',
        description: 'Deep clinical integration with legacy EHR/EMR platforms (Epic, Cerner, AthenaHealth) via modern FHIR RESTful standards.',
        iconName: 'Zap',
      },
      {
        title: 'High-Definition Encrypted Video Consultations',
        description: 'Sub-second peer-to-peer WebRTC audio-video streaming with integrated clinical notes, screen sharing, and digital prescription signoff.',
        iconName: 'Award',
      },
      {
        title: 'Automated Patient Triage & Appointment Workflows',
        description: 'Self-service patient intake forms, automated symptom checkers, insurance pre-authorization checks, and SMS/WhatsApp reminders.',
        iconName: 'Clock',
      },
      {
        title: 'IoT & Remote Patient Monitoring (RPM)',
        description: 'Real-time telemetry ingestion from smart glucose meters, ECG monitors, and pulse oximeters with alert thresholds for on-call nurses.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Clinical MVP Trial',
        description: 'Test our medical engineering team on a focused portal feature or API integration with full code handover upon satisfaction.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR HEALTHTECH & TELEHEALTH',
    digitalTransformations: [
      {
        id: 'telehealth-video',
        tabTitle: 'Telehealth & Virtual Consultations',
        title: 'HIPAA-Compliant Virtual Care & Video Consultation Platforms',
        description: 'Empower clinicians to conduct crystal-clear virtual visits from any browser or mobile device with built-in digital charting and e-prescriptions.',
        capabilities: [
          'End-to-end WebRTC encrypted audio/video consultation rooms',
          'Integrated digital stethoscope and multi-stream medical camera feeds',
          'In-call clinical charting, ICD-10 code search, and instant e-prescriptions',
          'Automated patient waiting room management with real-time queue status',
        ],
        ctaText: 'Build Telehealth Solution',
      },
      {
        id: 'ehr-emr',
        tabTitle: 'EHR / EMR Interoperability',
        title: 'FHIR & HL7 Standardized Clinical System Interoperability',
        description: 'Eliminate clinical data silos by connecting your medical applications to hospital EHRs, diagnostic labs, and medical imaging PACS/DICOM networks.',
        capabilities: [
          'Fast Healthcare Interoperability Resources (FHIR R4) REST APIs',
          'Bi-directional lab order requisition and diagnostic report parsing',
          'DICOM medical image viewing with zero-footprint web renderers',
          'Automated insurance eligibility verification via 270/271 EDI transactions',
        ],
        ctaText: 'Connect EHR Systems',
      },
      {
        id: 'patient-portals',
        tabTitle: 'Patient Portals & Engagement',
        title: 'Modern Patient Self-Service Portals & Mobile Apps',
        description: 'Boost patient satisfaction and adherence with slick mobile and web apps for scheduling, lab result reviews, and bill payments.',
        capabilities: [
          'Self-service doctor booking with calendar synchronization',
          'Secure medical record access and prescription refill requests',
          'Integrated medical billing, insurance co-pay, and installment plans',
          'Multi-channel appointment reminders via SMS, WhatsApp, and push notifications',
        ],
        ctaText: 'Launch Patient Portal',
      },
      {
        id: 'rpm-iot',
        tabTitle: 'Remote Patient Monitoring',
        title: 'Remote Patient Monitoring (RPM) & Medical IoT Telemetry',
        description: 'Continuously track chronic disease indicators from wearable biometric devices and alert clinical teams to acute physiological changes.',
        capabilities: [
          'Bluetooth Low Energy (BLE) pairing with blood pressure, glucose, and pulse monitors',
          'Real-time streaming telemetry ingestion via MQTT and TimescaleDB',
          'Configurable clinical alert thresholds with automated escalation to on-call doctors',
          'Automated CPT code billing calculation for RPM reimbursement compliance',
        ],
        ctaText: 'Deploy RPM Platform',
      },
    ],
    techStack: [
      {
        category: 'Client & Telehealth Apps',
        description: 'Accessible, responsive web and mobile interfaces built with high-contrast clinical accessibility standards.',
        technologies: [
          { name: 'React 19 & Next.js', role: 'Clinical Portals' },
          { name: 'Flutter & Swift', role: 'Patient Mobile Apps' },
          { name: 'WebRTC & LiveKit', role: 'Encrypted Telemedicine' },
        ],
      },
      {
        category: 'Clinical Backend & Interoperability',
        description: 'High-security microservices compliant with healthcare protocols and strict data isolation.',
        technologies: [
          { name: 'Go & Node.js', role: 'Core Clinical Microservices' },
          { name: 'FHIR R4 / HL7', role: 'Healthcare Interoperability' },
          { name: 'PostgreSQL with Row-Level Security', role: 'Encrypted Health Records' },
          { name: 'TimescaleDB', role: 'RPM IoT Biometric Telemetry' },
        ],
      },
    ],
    cases: [
      {
        title: 'Cross-Border Telemedicine & Triage Platform',
        subtitle: 'Connecting 120,000 remote patients with specialized clinicians',
        tags: ['WebRTC', 'FHIR', 'Flutter', 'PostgreSQL'],
        challenge: 'Rural patients faced 6-hour journeys to regional hospitals for simple chronic follow-ups.',
        solution: 'Built a lightweight WebRTC telemedicine portal that operates reliably even on 3G cellular connections.',
        outcome: 'Reduced patient wait times by 82% and supported over 45,000 successful virtual consultations in year one.',
        metricValue: '82%',
        metricLabel: 'Wait Time Reduction',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN HEALTHTECH SOFTWARE DEVELOPMENT',
    benefits: [
      {
        title: 'UNCOMPROMISING REGULATORY COMPLIANCE',
        description: 'Engineered with strict HIPAA, GDPR, and ODPC data privacy guidelines with signed BAAs and automated audit logging.',
      },
      {
        title: 'CLINICAL WORKFLOW EFFICIENCY',
        description: 'Automate repetitive administrative charting and insurance validation, freeing medical practitioners to focus on patient care.',
      },
      {
        title: 'HIGH-RELIABILITY TELEMEDICINE INFRASTRUCTURE',
        description: 'Adaptive video streaming ensures stable doctor-patient consultations even in low-bandwidth rural environments.',
      },
      {
        title: 'INTEROPERABLE FHIR/HL7 STANDARDS',
        description: 'Avoid proprietary lock-in. Our software communicates seamlessly with national health exchanges and leading commercial EHRs.',
      },
      {
        title: 'ENTERPRISE PATIENT DATA SECURITY',
        description: 'Multi-layer encryption at rest (AES-256) and in transit (TLS 1.3) with granular role-based permissions and session revocations.',
      },
      {
        title: 'DEDICATED POST-DEPLOYMENT SLA SUPPORT',
        description: '24/7 technical monitoring with guaranteed clinical system uptime SLAs to ensure healthcare services are always available.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Clinical Architecture & Compliance Audit',
        timeline: 'Weeks 1–2',
        body: 'Map patient data privacy parameters, identify EHR endpoints, specify FHIR data models, and establish encrypted infrastructure pipelines.',
      },
      {
        step: '02',
        title: 'Interactive Clinical UX & Prototyping',
        timeline: 'Weeks 3–4',
        body: 'Design accessible, high-efficiency consultation workflows and intake forms tested with real clinicians and administrative staff.',
      },
      {
        step: '03',
        title: 'Core Telehealth & FHIR Integration Sprints',
        timeline: 'Weeks 5–10',
        body: 'Build encrypted WebRTC video rooms, e-prescribing modules, diagnostic lab connectors, and automated patient notifications.',
      },
      {
        step: '04',
        title: 'Clinical Acceptance & HIPAA Signoff',
        timeline: 'Weeks 11–12+',
        body: 'Third-party penetration testing, HIPAA compliance verification, clinical staff training, and controlled rollout with active patients.',
      },
    ],
    calloutTitle: 'Ready to Modernize Your Healthcare or Telehealth System?',
    calloutSubtitle: 'Schedule a confidential technical consultation with our healthcare systems architects today.',
    calloutCta: 'Consult a Healthcare Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN HEALTHTECH & TELEHEALTH',
    whomWeServe: [
      {
        title: 'Telemedicine Providers & Virtual Clinics',
        description: 'Digital-first medical startups and urgent care clinics offering nationwide virtual doctor consultations.',
      },
      {
        title: 'Hospitals & Regional Health Networks',
        description: 'Enterprise healthcare systems modernizing legacy patient portals, outpatient scheduling, and EHR integrations.',
      },
      {
        title: 'Diagnostic Labs & Imaging Centers',
        description: 'Pathology and radiology centers requiring automated patient result dispatch, DICOM image viewing, and doctor portals.',
      },
      {
        title: 'Remote Patient Monitoring (RPM) Companies',
        description: 'Connected health device manufacturers capturing vital signs and submitting compliant insurance billing codes.',
      },
    ],
    testimonials: [
      {
        name: 'Dr. Arthur Campbell',
        role: 'Medical Director',
        company: 'CarePoint Virtual Health',
        quote: 'BitWorks engineered our telehealth infrastructure to meet the strictest HIPAA standards. The platform is blindingly fast, intuitive for our elderly patients, and has reduced our clinic’s missed appointments by 60%.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'Are your video and chat consultation channels HIPAA and GDPR compliant?',
        answer: 'Yes, 100%. All video sessions are conducted via peer-to-peer WebRTC encrypted channels (DTLS-SRTP), and all text/media attachments are encrypted at rest with AES-256 with granular audit logs.',
      },
      {
        question: 'Can you integrate our new portal with Epic, Cerner, or AthenaHealth?',
        answer: 'Yes. We specialize in FHIR (Fast Healthcare Interoperability Resources) R4 APIs and SMART on FHIR authorization to synchronize patient demographics, medical history, and clinical notes seamlessly.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 4. REAL ESTATE & PROPTECH
  // ─────────────────────────────────────────────────────────────
  'real-estate-proptech': {
    slug: 'real-estate-proptech',
    title: 'Real Estate & PropTech Software Development',
    h1: 'REAL ESTATE & PROPTECH SOFTWARE DEVELOPMENT',
    subtitle: 'Engineer high-conversion property marketplaces, 3D virtual tour engines, automated tenant leasing portals, and intelligent real estate investment analytics.',
    metaDescription: 'Custom real estate software development. PropTech platforms, MLS/IDX integrations, tenant management portals, smart lease automation, and property valuation engines.',
    heroStats: [
      { value: '20+', label: 'PropTech Platforms Delivered' },
      { value: '30+', label: 'Real Estate Tech Engineers' },
      { value: '12M+', label: 'Property Records Indexed' },
      { value: '3.2x', label: 'Average Lead Conversion Lift' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN REAL ESTATE & PROPTECH',
    whyPartnerCards: [
      {
        title: 'Ultra-Fast MLS, IDX & Property Portal Feeds',
        description: 'Real-time synchronization with multiple listing services (MLS), automated deduplication, and high-speed elastic search.',
        iconName: 'Zap',
      },
      {
        title: 'Interactive 3D Virtual Tours & Floorplans',
        description: 'Immersive Matterport and WebGL 3D walkthroughs embedded directly into responsive listing pages with zero frame rate stutter.',
        iconName: 'Award',
      },
      {
        title: 'Automated Tenant Onboarding & Rent Collection',
        description: 'End-to-end lease drafting, digital DocuSign integration, automated credit checks, and automated monthly rent debiting.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Intelligent Real Estate Valuation & Predictive AI',
        description: 'Automated Valuation Models (AVM) that evaluate historical sales comps, neighborhood trends, and rental yields in real time.',
        iconName: 'Clock',
      },
      {
        title: 'Full Customization for Portfolios of Any Scale',
        description: 'Engineered specifically for single-family residential, commercial leasing, short-term vacation rentals, or REIT syndications.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Architecture & UI Trial',
        description: 'Experience our senior PropTech engineering velocity firsthand on an interactive property search or landlord dashboard sprint.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR REAL ESTATE & PROPTECH',
    digitalTransformations: [
      {
        id: 'marketplaces',
        tabTitle: 'Property Marketplaces & MLS',
        title: 'High-Performance Real Estate Search & MLS Portals',
        description: 'Build lightning-fast property marketplaces that engage prospective buyers and tenants with interactive map search, instant filters, and high-res galleries.',
        capabilities: [
          'Sub-second polygon geospatial map search powered by PostGIS & Mapbox',
          'Bi-directional MLS and RESO Web API synchronization with automated listing deduplication',
          'Automated instant lead capture routing to designated listing agents via CRM webhooks',
          'Dynamic mortgage calculation and affordability estimation widgets',
        ],
        ctaText: 'Build Property Marketplace',
      },
      {
        id: 'property-management',
        tabTitle: 'Tenant & Property Management',
        title: 'All-in-One Landlord, Tenant & HOA Management Systems',
        description: 'Digitize property maintenance, lease agreements, tenant communications, and financial accounting across multi-unit portfolios.',
        capabilities: [
          'Self-service tenant portal for rent payments, maintenance ticketing, and lease documents',
          'Automated recurring rent collection via direct bank debit, cards, and mobile money',
          'Vendor dispatch workflow for repair contractors with photo proof-of-work uploads',
          'Automated income statement and balance sheet generation for property owners',
        ],
        ctaText: 'Deploy Management System',
      },
      {
        id: 'lease-automation',
        tabTitle: 'Digital Leasing & E-Sign',
        title: 'Frictionless Digital Leasing & Tenant Screening',
        description: 'Cut vacancy turnaround time by automating tenant screening, background checks, security deposit escrow, and digital lease signatures.',
        capabilities: [
          'Instant identity verification and automated credit/background screening',
          'Dynamic state and country-specific digital lease generation with e-signatures',
          'Automated security deposit escrow management and refund workflows',
          'Keyless access integration for automated self-guided property showings',
        ],
        ctaText: 'Automate Leasing Funnel',
      },
    ],
    techStack: [
      {
        category: 'Search & Mapping',
        description: 'High-speed geospatial indexing and responsive map visualization for millions of property coordinates.',
        technologies: [
          { name: 'PostGIS & PostgreSQL', role: 'Geospatial Database & Spatial Queries' },
          { name: 'Mapbox GL JS', role: 'Custom Interactive Vector Maps' },
          { name: 'Algolia / Elasticsearch', role: 'Sub-second Listing Search & Faceting' },
        ],
      },
      {
        category: 'Full-Stack Architecture',
        description: 'Modern, high-performance web and mobile frameworks delivering superior Core Web Vitals and SEO rank.',
        technologies: [
          { name: 'Next.js 15 & React', role: 'SEO-Optimized Property Landing Pages' },
          { name: 'Node.js & Go', role: 'High-Concurrency Listing Feed Microservices' },
          { name: 'Flutter', role: 'Landlord & Tenant Mobile Apps' },
        ],
      },
    ],
    cases: [
      {
        title: 'Luxury Real Estate Portal & Lead Engine',
        subtitle: 'Driving 3.8x lead volume for 8,500 prime residential properties',
        tags: ['Next.js', 'PostGIS', 'Mapbox', 'HubSpot'],
        challenge: 'Slow 4-second page load times and broken map searching on mobile was losing high-net-worth buyers.',
        solution: 'Engineered a headless Next.js portal with server-side rendered property pages and sub-100ms vector map clustering.',
        outcome: 'Reduced page load time to 0.7 seconds and generated a 280% increase in verified inspection booking requests.',
        metricValue: '0.7s',
        metricLabel: 'Page Load Speed',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN PROPTECH SOFTWARE DEVELOPMENT',
    benefits: [
      {
        title: 'MAXIMUM SEARCH SPEED & SEO DOMINANCE',
        description: 'Our property pages are pre-rendered for instant indexing on Google with dynamic schema markup that captures high-intent property searchers.',
      },
      {
        title: 'FRICTIONLESS TENANT ONBOARDING',
        description: 'Digitize your entire leasing pipeline from credit check to digital lease signing in under 15 minutes, cutting vacancy rates.',
      },
      {
        title: 'SCALABLE MULTI-TENANT ARCHITECTURE',
        description: 'Easily manage 10 units or 50,000 properties across multiple cities and currencies with strict data isolation and owner reporting.',
      },
      {
        title: 'INTEGRATED PAYMENT & ESCROW RAILS',
        description: 'Collect rents automatically and remit owner disbursements with automated accounting entries and bank reconciliations.',
      },
      {
        title: 'IMMERSIVE VIRTUAL EXPERIENCES',
        description: 'Integrate 3D virtual walkthroughs and drone video tours that allow overseas and out-of-town buyers to commit with confidence.',
      },
      {
        title: 'ENTERPRISE-GRADE RELIABILITY & SUPPORT',
        description: 'High-availability cloud hosting on AWS/Google Cloud with guaranteed 99.98% uptime and dedicated technical account managers.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Property Data & Feed Architecture',
        timeline: 'Weeks 1–2',
        body: 'Audit MLS/IDX data sources, define property taxonomy, map lead routing rules, and establish high-speed geospatial database schemas.',
      },
      {
        step: '02',
        title: 'UX/UI Design & Interactive Maps',
        timeline: 'Weeks 3–4',
        body: 'Prototype responsive property detail layouts, map search interfaces, and landlord accounting dashboards.',
      },
      {
        step: '03',
        title: 'Platform Build & Feed Synchronization',
        timeline: 'Weeks 5–9',
        body: 'Build ingest workers for continuous property synchronization, tenant payment modules, and automated e-signature workflows.',
      },
      {
        step: '04',
        title: 'Launch, SEO Audit & Scaling',
        timeline: 'Weeks 10–12+',
        body: 'Full production launch, structured schema validation for Google Real Estate Rich Snippets, and ongoing performance tuning.',
      },
    ],
    calloutTitle: 'Ready to Transform Your Real Estate Operations?',
    calloutSubtitle: 'Book a discovery session with our PropTech architects. We will blueprint your property platform and provide a full estimate within 48 hours.',
    calloutCta: 'Consult a PropTech Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN REAL ESTATE & PROPTECH',
    whomWeServe: [
      {
        title: 'Real Estate Brokerages & Agencies',
        description: 'High-performing brokerages demanding bespoke branded portals, agent lead routing, and MLS search superiority.',
      },
      {
        title: 'Property Management Companies',
        description: 'Enterprises managing residential, student, and commercial portfolios seeking automated rent collection and maintenance software.',
      },
      {
        title: 'Real Estate Developers & Builders',
        description: 'Developers launching off-plan residential communities needing interactive 3D site plan selectors and reservation booking engines.',
      },
      {
        title: 'PropTech Startups & Marketplaces',
        description: 'Innovative ventures introducing fractional property investment, rent-to-own models, and AI-driven commercial valuations.',
      },
    ],
    testimonials: [
      {
        name: 'Gavin Ross',
        role: 'Managing Director',
        company: 'PrimeStone Property Group',
        quote: 'BitWorks completely revolutionized our property discovery portal. Our agents are receiving 3x more qualified viewing bookings, and the automated tenant screening tool has reduced our administrative workload significantly.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'Can you synchronize listings from multiple MLS systems automatically?',
        answer: 'Yes. We build custom ingestion pipelines that connect to RESO Web API and RETS feeds, deduplicating records and updating prices and statuses in real time.',
      },
      {
        question: 'Does your software support multi-currency and international buyers?',
        answer: 'Yes. We support real-time currency conversion, multi-language listings, and international payment methods for overseas real estate investors.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 5. LOGISTICS & SUPPLY CHAIN
  // ─────────────────────────────────────────────────────────────
  'logistics-supply-chain': {
    slug: 'logistics-supply-chain',
    title: 'Logistics & Supply Chain Software Development',
    h1: 'LOGISTICS & SUPPLY CHAIN SOFTWARE DEVELOPMENT',
    subtitle: 'Build intelligent fleet telemetry tracking, automated route optimization algorithms, warehouse management systems (WMS), and cross-border freight documentation portals.',
    metaDescription: 'Custom logistics software development. Fleet management, GPS tracking, route optimization, warehouse management systems (WMS), and freight dispatch software.',
    heroStats: [
      { value: '20+', label: 'Logistics Systems Deployed' },
      { value: '30+', label: 'Supply Chain Developers' },
      { value: '18M+', label: 'Shipments Tracked' },
      { value: '28%', label: 'Average Fuel & Route Savings' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN LOGISTICS & SUPPLY CHAIN',
    whyPartnerCards: [
      {
        title: 'Real-Time IoT Fleet Telemetry & GPS Tracking',
        description: 'Live sub-second vehicle location, fuel consumption, driver behavior analytics, and geofence alerts on high-density interactive dashboards.',
        iconName: 'Zap',
      },
      {
        title: 'AI Route Optimization & Multi-Stop Dispatch',
        description: 'Advanced dynamic routing algorithms that factor in live traffic, cargo weight limits, delivery time-windows, and driver hours.',
        iconName: 'Award',
      },
      {
        title: 'Warehouse Management Systems (WMS)',
        description: 'Real-time inventory putaway, barcode & RFID barcode scanning, automated pick-pack-ship workflows, and multi-hub synchronization.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Automated Electronic Proof of Delivery (ePOD)',
        description: 'Driver mobile apps with digital signature capture, photo damage documentation, and instant client SMS/email delivery confirmation.',
        iconName: 'Clock',
      },
      {
        title: 'Freight Forwarding & Customs Automation',
        description: 'Automated generation of Bills of Lading, airway bills, customs declarations, and real-time container shipment status tracking.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Fleet Architecture Trial',
        description: 'Evaluate our logistics engineering team on a dispatch dashboard or telemetry tracking sprint with zero financial risk.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR LOGISTICS & SUPPLY CHAIN',
    digitalTransformations: [
      {
        id: 'fleet-tracking',
        tabTitle: 'Fleet Telemetry & IoT',
        title: 'Real-Time IoT Fleet Management & Telematics Dashboards',
        description: 'Gain full visibility over your entire vehicle fleet with live GPS breadcrumb trails, engine diagnostic alerts, and proactive maintenance scheduling.',
        capabilities: [
          'Sub-second telemetry ingestion from OBD-II and GPS hardware via MQTT',
          'Driver safety scorecards evaluating harsh braking, speeding, and idling',
          'Automated geofencing with instant email/SMS entry and exit alerts',
          'Preventative maintenance trackers based on real odometer and engine hour readings',
        ],
        ctaText: 'Deploy Fleet Telemetry',
      },
      {
        id: 'route-optimization',
        tabTitle: 'Route Optimization & Dispatch',
        title: 'Intelligent Multi-Stop Route Optimization & Driver Dispatch',
        description: 'Cut transportation costs and delivery times with automated dispatch engines that group orders and map the most efficient delivery routes.',
        capabilities: [
          'Vehicle Routing Problem (VRP) solving with time-window constraints',
          'Dynamic route recalculation based on real-time traffic jams and road closures',
          'Automated driver load balancing and assignment matching vehicle capacity',
          'Turn-by-turn navigation integration for driver mobile apps',
        ],
        ctaText: 'Optimize Delivery Routes',
      },
      {
        id: 'wms-inventory',
        tabTitle: 'Warehouse Management (WMS)',
        title: 'High-Throughput Cloud Warehouse Management Systems',
        description: 'Maximize warehouse floor utilization and eliminate picking errors with barcode-guided inventory receiving, putaway, and fulfillment.',
        capabilities: [
          'Barcode, QR code, and RFID scanning for rapid receiving and cycle counts',
          'Optimized picking wave generation reducing picker travel distances by 35%',
          'Real-time inventory level synchronization across multiple regional fulfillment centers',
          'Automated replenishment triggers when stock reaches safety thresholds',
        ],
        ctaText: 'Deploy Modern WMS',
      },
    ],
    techStack: [
      {
        category: 'Telemetry & IoT Ingest',
        description: 'High-throughput time-series databases and event brokers handling millions of IoT GPS pings every minute.',
        technologies: [
          { name: 'TimescaleDB & PostgreSQL', role: 'Time-Series GPS Telemetry' },
          { name: 'MQTT & RabbitMQ', role: 'IoT Hardware Messaging' },
          { name: 'Go (Golang)', role: 'Low-Latency Ingestion Microservices' },
        ],
      },
      {
        category: 'Mapping & Mobile Apps',
        description: 'Driver-facing mobile applications with offline-first caching and high-accuracy navigation.',
        technologies: [
          { name: 'React Native & Flutter', role: 'Driver & Warehouse Mobile Apps' },
          { name: 'Mapbox & OpenStreetMap', role: 'Geospatial Fleet Mapping' },
          { name: 'Next.js & Tailwind CSS', role: 'Executive Dispatch Portals' },
        ],
      },
    ],
    cases: [
      {
        title: 'Nationwide Freight Dispatch & Telemetry System',
        subtitle: 'Optimizing 380 long-haul trucks across East and Central Africa',
        tags: ['TimescaleDB', 'Go', 'Flutter', 'Mapbox'],
        challenge: 'Severe fuel siphoning, unmonitored route deviations, and delayed paper proof-of-delivery processing.',
        solution: 'Built an IoT telematics platform connecting fuel level sensors and digital driver ePOD apps to a central dispatch console.',
        outcome: 'Reduced fuel theft by 94%, lowered route mileage by 22%, and digitized delivery confirmation within seconds of dropoff.',
        metricValue: '-22%',
        metricLabel: 'Route Mileage Saved',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN LOGISTICS SOFTWARE DEVELOPMENT',
    benefits: [
      {
        title: 'SUBSTANTIAL FLEET COST REDUCTIONS',
        description: 'Our dynamic route optimization and idle-time monitoring cut fuel and vehicle wear-and-tear costs by an average of 20%–28%.',
      },
      {
        title: 'END-TO-END SUPPLY CHAIN VISIBILITY',
        description: 'Give both internal operations teams and end customers real-time tracking links with estimated times of arrival (ETA).',
      },
      {
        title: 'OFFLINE-FIRST MOBILE ARCHITECTURE',
        description: 'Driver and warehouse apps store data locally and sync automatically when vehicles enter remote corridors with poor cellular signals.',
      },
      {
        title: 'SEAMLESS ERP & E-COMMERCE INTEGRATION',
        description: 'Connect directly with SAP, NetSuite, Shopify, and custom backends via robust webhooks and automated REST/GraphQL APIs.',
      },
      {
        title: 'PAPERLESS COMPLIANCE & AUDIT TRAILS',
        description: 'Replace lost paper waybills with encrypted digital manifests, electronic signatures, and tamper-proof delivery records.',
      },
      {
        title: 'ENTERPRISE 24/7 MISSION-CRITICAL SUPPORT',
        description: 'Logistics runs around the clock. Our support team guarantees rapid incident response and high-availability infrastructure.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Operations Audit & Hardware Specification',
        timeline: 'Weeks 1–2',
        body: 'Audit current fleet telematics hardware, dispatch workflows, warehouse layout, and identify latency and fuel waste bottlenecks.',
      },
      {
        step: '02',
        title: 'System Architecture & IoT Prototype',
        timeline: 'Weeks 3–4',
        body: 'Establish MQTT broker pipelines, time-series telemetry schemas, and prototype driver mobile and dispatch UI screens.',
      },
      {
        step: '03',
        title: 'Core Dispatch & Mobile App Sprints',
        timeline: 'Weeks 5–10',
        body: 'Build route optimization engines, driver ePOD mobile applications, and automated customer SMS/email tracking modules.',
      },
      {
        step: '04',
        title: 'Field Testing & Fleet Rollout',
        timeline: 'Weeks 11–12+',
        body: 'Conduct live pilot testing with test vehicles, driver onboarding training, and full production cutover with 24/7 telemetry monitoring.',
      },
    ],
    calloutTitle: 'Ready to Streamline Your Fleet & Logistics Operations?',
    calloutSubtitle: 'Speak with our senior logistics software architects. Discover how custom software can slash fuel waste and maximize delivery yields.',
    calloutCta: 'Consult a Logistics Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN LOGISTICS & SUPPLY CHAIN',
    whomWeServe: [
      {
        title: 'Third-Party Logistics (3PL) Providers',
        description: 'Full-service logistics firms managing contract warehousing, multimodal freight forwarding, and regional distribution.',
      },
      {
        title: 'Last-Mile Delivery & Courier Fleets',
        description: 'High-density urban couriers requiring sub-minute order dispatch, driver routing, and instant customer notifications.',
      },
      {
        title: 'Freight Forwarding & Cargo Operators',
        description: 'Cross-border container transporters needing digital customs documentation, port clearance tracking, and bill of lading generation.',
      },
      {
        title: 'B2B Wholesale & Distribution Networks',
        description: 'Manufacturers and FMCG distributors managing multi-depot inventory transfers and retail replenishment cycles.',
      },
    ],
    testimonials: [
      {
        name: 'Samuel Kiprop',
        role: 'Chief Operating Officer',
        company: 'TransEquator Logistics',
        quote: 'BitWorks built our fleet telemetry and automated dispatch platform from the ground up. We saw an immediate 24% reduction in fuel expenses and our delivery on-time rate jumped from 76% to 98.5%.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'Can your platform connect to our existing GPS hardware trackers?',
        answer: 'Yes. Our IoT telemetry pipelines support standard protocols from Teltonika, Concox, Queclink, and generic OBD-II trackers via raw TCP, UDP, or MQTT sockets.',
      },
      {
        question: 'Will the driver app work in areas with no cellular network?',
        answer: 'Yes. Our mobile apps are engineered with offline-first SQLite databases. Drivers can record signatures and capture photos offline, and data automatically syncs when connectivity resumes.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 6. E-COMMERCE & RETAIL
  // ─────────────────────────────────────────────────────────────
  'e-commerce-retail': {
    slug: 'e-commerce-retail',
    title: 'E-Commerce & Retail Software Development',
    h1: 'E-COMMERCE & RETAIL SOFTWARE DEVELOPMENT',
    subtitle: 'Build ultra-fast headless storefronts, multi-vendor marketplaces, real-time omnichannel inventory synchronizers, and AI-driven personalization engines.',
    metaDescription: 'Custom ecommerce software engineering. Headless commerce, multi-vendor marketplaces, mobile shopping apps, POS integration, and automated checkout funnels.',
    heroStats: [
      { value: '30+', label: 'E-Commerce Platforms Built' },
      { value: '35+', label: 'Digital Retail Specialists' },
      { value: '$85M+', label: 'Annual Client GMV Processed' },
      { value: '3.4x', label: 'Average Mobile Conversion Lift' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN E-COMMERCE & RETAIL',
    whyPartnerCards: [
      {
        title: 'Sub-Second Headless Commerce Architecture',
        description: 'Ultra-fast Next.js storefronts decoupled from backends, delivering perfect 100 Core Web Vitals and soaring Google search rankings.',
        iconName: 'Zap',
      },
      {
        title: 'Seamless Omnichannel Point-of-Sale (POS) Sync',
        description: 'Synchronize brick-and-mortar store inventory with online digital channels in real time to prevent accidental stockouts.',
        iconName: 'Award',
      },
      {
        title: 'Frictionless Local & International Checkouts',
        description: 'Integrated Stripe, Apple Pay, Google Pay, PayPal, M-Pesa STK Push, and Klarna Buy-Now-Pay-Later (BNPL) with 1-click checkout.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Multi-Vendor Marketplace Infrastructure',
        description: 'Empower third-party sellers with self-service vendor portals, automated commission splits, and automated shipping label printing.',
        iconName: 'Clock',
      },
      {
        title: 'AI Product Recommendations & Dynamic Pricing',
        description: 'Machine learning algorithms that serve personalized upsell widgets and dynamic price adjustments based on demand elasticity.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Storefront MVP Sprint',
        description: 'Test our retail engineering squads on a custom checkout funnel, mobile app, or headless migration sprint with zero risk.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR E-COMMERCE & RETAIL',
    digitalTransformations: [
      {
        id: 'headless-commerce',
        tabTitle: 'Headless Storefronts',
        title: 'Ultra-Fast Headless Commerce & Custom Storefronts',
        description: 'Escape slow, monolithic e-commerce platforms. Build a custom Next.js storefront powered by Shopify Plus, Medusa, or custom microservices.',
        capabilities: [
          'Sub-second page transitions and instant product filtering with zero page reload',
          'Edge caching via global CDNs ensuring instantaneous response times anywhere in the world',
          'Rich interactive 3D product previews and augmented reality (AR) try-on modules',
          'Dynamic multi-currency and multi-language localization with automated geolocation detection',
        ],
        ctaText: 'Build Headless Storefront',
      },
      {
        id: 'multi-vendor',
        tabTitle: 'Multi-Vendor Marketplaces',
        title: 'Scalable Multi-Vendor B2C & B2B Marketplace Platforms',
        description: 'Create the next Amazon or Etsy in your sector with dedicated vendor management, automated escrow payments, and commission engines.',
        capabilities: [
          'Self-service merchant onboarding with KYC verification and store profile builders',
          'Automated payment splitting via Stripe Connect and automated mobile money payouts',
          'Unified customer shopping cart allowing purchases from multiple vendors in one checkout',
          'Comprehensive vendor analytics dashboards detailing sales, returns, and payout schedules',
        ],
        ctaText: 'Launch Marketplace',
      },
      {
        id: 'mobile-commerce',
        tabTitle: 'Mobile Shopping Apps',
        title: 'Native & Cross-Platform Mobile Shopping Applications',
        description: 'Maximize repeat orders and customer loyalty with dedicated iOS and Android shopping apps featuring biometric checkouts and push alerts.',
        capabilities: [
          'One-click biometric payment integration with Apple Pay and Google Pay',
          'Rich push notifications announcing flash sales, cart abandonment, and back-in-stock items',
          'Barcode scanning for in-store price checks and physical store navigation',
          'Offline wishlist caching and instant order tracking with live courier maps',
        ],
        ctaText: 'Build Mobile Shopping App',
      },
    ],
    techStack: [
      {
        category: 'Storefront Engineering',
        description: 'Modern front-end frameworks engineered for maximum speed, seamless cart states, and high conversion.',
        technologies: [
          { name: 'Next.js 15', role: 'Server Components & Incremental Static Regeneration' },
          { name: 'React 19 & TypeScript', role: 'Interactive Cart & Product Customizers' },
          { name: 'Tailwind CSS', role: 'High-Conversion Responsive Design' },
        ],
      },
      {
        category: 'Commerce Back-End & APIs',
        description: 'Flexible commerce engines and transactional databases built to handle millions in holiday peak sales.',
        technologies: [
          { name: 'Medusa.js & Shopify Plus', role: 'Headless Commerce Core' },
          { name: 'Node.js & Go', role: 'High-Volume Order Processing APIs' },
          { name: 'PostgreSQL & Redis', role: 'Inventory Ledgers & Session Caching' },
          { name: 'Stripe & M-Pesa APIs', role: 'Multi-Rail Payment Gateways' },
        ],
      },
    ],
    cases: [
      {
        title: 'High-Growth Headless Fashion Storefront',
        subtitle: 'Scaling to $18M annual GMV with 0.8s mobile page loads',
        tags: ['Next.js', 'Shopify Plus', 'Stripe', 'Tailwind'],
        challenge: 'A bloated legacy theme had mobile load times of 5.8s, leading to a disastrous 78% cart abandonment rate.',
        solution: 'Migrated the brand to a headless Next.js architecture with instant edge caching and a streamlined 2-step checkout.',
        outcome: 'Reduced mobile load times to 800ms, boosted mobile conversion rate by 240%, and handled Black Friday traffic flawlessly.',
        metricValue: '+240%',
        metricLabel: 'Mobile Conversion Lift',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN E-COMMERCE SOFTWARE DEVELOPMENT',
    benefits: [
      {
        title: 'LIGHTNING-FAST CHECKOUT VELOCITY',
        description: 'Our streamlined checkout architectures eliminate unnecessary form fields, dramatically lowering cart abandonment rates.',
      },
      {
        title: 'REAL-TIME INVENTORY ACCURACY',
        description: 'Bi-directional synchronization between physical warehouses, physical store POS, and online storefronts prevents overselling.',
      },
      {
        title: 'UNRIVALED SEARCH & MERCHANDISING',
        description: 'AI-assisted search bars with typo-tolerance, autocomplete, and intelligent cross-sell recommendations boost average order value (AOV).',
      },
      {
        title: 'STRESS-TESTED FOR FLASH SALES',
        description: 'Cloud infrastructure auto-scales effortlessly to absorb massive Black Friday traffic spikes without a second of downtime.',
      },
      {
        title: 'GLOBAL & LOCAL PAYMENT ADAPTATION',
        description: 'Accept major credit cards, local mobile money wallets, and Buy-Now-Pay-Later payment options tailored to each buyer’s location.',
      },
      {
        title: '24/7 PEAK SEASON ENGINEERING COVERAGE',
        description: 'Dedicated senior engineers on standby during your high-volume promotional campaigns and annual sales events.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Catalog Architecture & Commerce Strategy',
        timeline: 'Weeks 1–2',
        body: 'Audit existing catalog taxonomies, inventory feeds, ERP integrations, and design an optimized checkout conversion funnel.',
      },
      {
        step: '02',
        title: 'Headless UX/UI & Mobile Prototyping',
        timeline: 'Weeks 3–4',
        body: 'Design pixel-perfect, brand-aligned storefronts, product detail pages, and frictionless checkout user flows.',
      },
      {
        step: '03',
        title: 'Headless Build & Multi-Rail Payments',
        timeline: 'Weeks 5–9',
        body: 'Engineer the Next.js storefront, connect payment gateways (Stripe, M-Pesa, PayPal), and configure automated inventory webhooks.',
      },
      {
        step: '04',
        title: 'Load Testing, Cutover & Launch',
        timeline: 'Weeks 10–12+',
        body: 'Conduct automated stress testing up to 20,000 simulated concurrent shoppers, execute zero-downtime DNS cutover, and monitor analytics.',
      },
    ],
    calloutTitle: 'Ready to Skyrocket Your Online Retail Sales?',
    calloutSubtitle: 'Schedule a 30-minute e-commerce architecture audit with our senior developers. We will analyze your store and identify conversion bottlenecks.',
    calloutCta: 'Consult an E-Commerce Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN E-COMMERCE & RETAIL',
    whomWeServe: [
      {
        title: 'Direct-to-Consumer (D2C) Brands',
        description: 'High-growth consumer brands requiring bespoke visual storytelling, subscription models, and rapid mobile checkout.',
      },
      {
        title: 'Omnichannel Retailers & Chains',
        description: 'Established retailers bridging multi-location brick-and-mortar stores with digital e-commerce and in-store click-and-collect.',
      },
      {
        title: 'B2B Wholesale Portals',
        description: 'Manufacturers and distributors requiring custom tier-based pricing, purchase order credit terms, and bulk reorder sheets.',
      },
      {
        title: 'Multi-Vendor Marketplaces',
        description: 'Aggregators connecting independent merchants with targeted consumer niches across diverse retail categories.',
      },
    ],
    testimonials: [
      {
        name: 'Rebecca Lindqvist',
        role: 'Chief Commercial Officer',
        company: 'Nordic Artisan Goods',
        quote: 'BitWorks built our headless commerce storefront on Next.js. Our site speed went from a sluggish 4 seconds to instantaneous, and our checkout conversions surged by 45% in the first quarter post-launch.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'Can you migrate our existing store from WooCommerce or Magento to a modern headless architecture?',
        answer: 'Yes. We frequently execute seamless data migrations from WooCommerce, Magento, and monolithic platforms, preserving all customer accounts, order histories, and SEO search rankings with automated 301 redirects.',
      },
      {
        question: 'Do your platforms support local mobile money (M-Pesa) as well as international cards?',
        answer: 'Yes. Our checkout modules integrate Stripe and PayPal for international cardholders alongside instant Safaricom M-Pesa STK push for domestic East African shoppers.',
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 7. PROFESSIONAL SERVICES
  // ─────────────────────────────────────────────────────────────
  'professional-services': {
    slug: 'professional-services',
    title: 'Professional Services Software Development',
    h1: 'PROFESSIONAL SERVICES SOFTWARE DEVELOPMENT',
    subtitle: 'Engineer automated client intake portals, dynamic proposal generators, practice management software, secure document vaults, and automated billing engines for law, accounting, and consulting firms.',
    metaDescription: 'Custom professional services software development. Practice management platforms, client onboarding portals, automated time & billing, and secure document management.',
    heroStats: [
      { value: '25+', label: 'Practice Systems Delivered' },
      { value: '30+', label: 'Enterprise Legal & Accounting Devs' },
      { value: '60%', label: 'Admin Workload Cut' },
      { value: '99.9%', label: 'System Uptime SLA' },
    ],
    whyPartnerTitle: 'WHY BITWORKS IS YOUR IT PARTNER IN PROFESSIONAL SERVICES',
    whyPartnerCards: [
      {
        title: 'Automated Client Intake & Onboarding Portals',
        description: 'Replace messy email chains and paper forms with structured digital client intake workflows with automated ID verification and conflict checks.',
        iconName: 'Zap',
      },
      {
        title: 'Bank-Grade Document Vaults & E-Signatures',
        description: 'Secure, encrypted cloud file sharing with granular folder permissions, version control, and legal-grade digital signatures.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Time Tracking & Automated Billing Engines',
        description: 'Capture billable hours automatically across calendars and emails, with automated invoice generation and online client payment links.',
        iconName: 'Award',
      },
      {
        title: 'CRM & Practice Workflow Automation',
        description: 'Streamline matter management, court dates, tax filing deadlines, and client communications with automated milestone triggers.',
        iconName: 'Clock',
      },
      {
        title: 'Strict Confidentiality & Role-Based Access (RBAC)',
        description: 'GDPR and attorney-client privilege data silos ensuring sensitive client communications and financials are strictly segmented.',
        iconName: 'Globe',
      },
      {
        title: 'Risk-Free 2-Week Practice Portal Sprint',
        description: 'Experience our team’s engineering speed on a custom onboarding portal or automated invoice dashboard with zero financial risk.',
        iconName: 'CheckCircle2',
      },
    ],
    digitalTransformationsTitle: 'DIGITAL TRANSFORMATIONS FOR PROFESSIONAL SERVICES',
    digitalTransformations: [
      {
        id: 'client-portals',
        tabTitle: 'Client Intake & Portals',
        title: 'Bespoke Client Onboarding & Collaboration Portals',
        description: 'Give high-value clients a premium digital experience with dedicated self-service portals for document uploads, milestone tracking, and messaging.',
        capabilities: [
          'Dynamic conditional intake questionnaires tailored to specific practice areas',
          'Automated identity verification (KYC/AML) and conflict-of-interest checks',
          'Real-time matter and project status timelines keeping clients informed 24/7',
          'Secure two-way encrypted messaging eliminating vulnerable email threads',
        ],
        ctaText: 'Build Client Portal',
      },
      {
        id: 'time-billing',
        tabTitle: 'Time, Billing & Invoicing',
        title: 'Automated Time Capture, Trust Accounting & Invoicing',
        description: 'Ensure no billable minute is lost. Automate time logging, expense capture, trust account compliance, and instant online card/wire payments.',
        capabilities: [
          'Passive and active timer integration across web, desktop, and mobile devices',
          'Automated LEDES-compliant legal and accounting billing format exports',
          'Retainer management and automated trust account balance reconciliation',
          'Integrated online payment links via Stripe and bank transfer with automated receipting',
        ],
        ctaText: 'Modernize Billing System',
      },
      {
        id: 'document-automation',
        tabTitle: 'Document Automation',
        title: 'Template Document Automation & E-Signature Pipelines',
        description: 'Generate complex contracts, engagement letters, and audit workpapers in seconds using dynamic variable insertion and automated approval workflows.',
        capabilities: [
          'One-click contract generation from CRM client records with zero re-keying',
          'Legally binding e-signatures with comprehensive audit trail certificates',
          'Automated document versioning, redaction, and OCR full-text search',
          'Integrations with Microsoft 365, Google Workspace, and NetDocuments',
        ],
        ctaText: 'Deploy Document Automation',
      },
    ],
    techStack: [
      {
        category: 'Client Portals & UI',
        description: 'Clean, confidential web and mobile interfaces built for modern corporate executives and clients.',
        technologies: [
          { name: 'Next.js 15 & React', role: 'Executive Client Portals' },
          { name: 'TypeScript', role: 'Type-Safe Business Logic' },
          { name: 'Tailwind CSS', role: 'Crisp Professional Interface Design' },
        ],
      },
      {
        category: 'Enterprise Security & Backend',
        description: 'High-security backend microservices with end-to-end data encryption and strict access logging.',
        technologies: [
          { name: 'Node.js & Go', role: 'High-Performance API Backend' },
          { name: 'PostgreSQL with Row-Level Security', role: 'Isolated Client Records' },
          { name: 'AWS S3 with KMS Encryption', role: 'Bank-Grade Document Storage' },
        ],
      },
    ],
    cases: [
      {
        title: 'Corporate Legal Practice Management Platform',
        subtitle: 'Digitizing client onboarding and billing for 60 attorneys',
        tags: ['Next.js', 'PostgreSQL', 'Stripe', 'AWS KMS'],
        challenge: 'Attorneys were losing 15+ hours weekly on manual document formatting, paper billing, and chasing overdue invoices.',
        solution: 'Built an integrated client intake portal with automated contract generation and 1-click online retainer payment links.',
        outcome: 'Reduced matter onboarding time by 75% and accelerated cash collection cycles from 42 days to 6 days.',
        metricValue: '6 Days',
        metricLabel: 'Average Payment Collection',
      },
    ],
    benefitsTitle: 'BENEFIT FROM BITWORKS EXPERTISE IN PROFESSIONAL SERVICES SOFTWARE',
    benefits: [
      {
        title: 'DRASTIC ADMINISTRATIVE OVERHEAD REDUCTION',
        description: 'Automate repetitive document generation, client data entry, and invoice chasing so your partners can focus on billable advisory.',
      },
      {
        title: 'IMPRESS CLIENTS WITH A MODERN DIGITAL EXPERIENCE',
        description: 'Elevate your firm’s brand with an intuitive, bank-grade digital client portal that instills confidence and transparency.',
      },
      {
        title: 'ACCELERATED CASH FLOW & COLLECTIONS',
        description: 'Integrated online credit card and instant bank payments reduce outstanding accounts receivable (A/R) days by over 65%.',
      },
      {
        title: 'UNCOMPROMISED CLIENT CONFIDENTIALITY',
        description: 'Granular permissions ensure partners, associates, and external clients only see the exact documents permitted for their role.',
      },
      {
        title: 'SEAMLESS INTEGRATION WITH EXISTING TOOLS',
        description: 'Connect cleanly with QuickBooks, Xero, Clio, Microsoft 365, Google Workspace, and specialized ERP solutions.',
      },
      {
        title: 'FULL SOURCE CODE & IP OWNERSHIP',
        description: 'Own your software asset completely with zero recurring per-user SaaS license fees as your firm expands its headcount.',
      },
    ],
    roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
    roadmap: [
      {
        step: '01',
        title: 'Practice Workflow & Security Assessment',
        timeline: 'Weeks 1–2',
        body: 'Audit current client intake bottlenecks, document templates, billing rules, and define access control and confidentiality boundaries.',
      },
      {
        step: '02',
        title: 'Portal UX/UI Design & Workflow Prototyping',
        timeline: 'Weeks 3–4',
        body: 'Design clean client intake forms, matter dashboards, and invoice interfaces tailored to your firm’s brand identity.',
      },
      {
        step: '03',
        title: 'Core Platform Build & System Integrations',
        timeline: 'Weeks 5–9',
        body: 'Build document automation pipelines, e-signature integrations, time tracking timers, and accounting synchronization webhooks.',
      },
      {
        step: '04',
        title: 'Staff Training, Security Testing & Launch',
        timeline: 'Weeks 10–12+',
        body: 'Conduct staff onboarding workshops, execute penetration testing, and launch your private practice management ecosystem.',
      },
    ],
    calloutTitle: 'Ready to Modernize Your Firm’s Client Operations?',
    calloutSubtitle: 'Book a confidential strategy session with our professional services software architects. Receive a custom roadmap and proposal within 48 hours.',
    calloutCta: 'Consult a Practice Architect',
    whomWeServeTitle: 'WHOM WE SERVE IN PROFESSIONAL SERVICES',
    whomWeServe: [
      {
        title: 'Law Firms & Legal Chambers',
        description: 'Commercial, litigation, and corporate law practices demanding confidential client portals and automated legal billing.',
      },
      {
        title: 'Accounting & Audit Practices',
        description: 'Certified public accountants and tax advisors streamlining tax season document collection and audit trails.',
      },
      {
        title: 'Management & Strategy Consultancies',
        description: 'Advisory firms requiring automated proposal generation, milestone billing, and interactive client deliverable dashboards.',
      },
      {
        title: 'Architecture & Engineering Consultancies',
        description: 'Design and engineering practices managing project milestones, drawing approvals, and sub-consultant fee tracking.',
      },
    ],
    testimonials: [
      {
        name: 'Edward Hastings',
        role: 'Senior Partner',
        company: 'Hastings & Partners Law Group',
        quote: 'BitWorks delivered our custom client portal and billing engine on time and on budget. Our clients frequently compliment us on how seamless the onboarding and document sharing experience is.',
        rating: 5,
      },
    ],
    faq: [
      {
        question: 'How do you guarantee the confidentiality of sensitive legal and accounting documents?',
        answer: 'We implement bank-grade AES-256 encryption at rest, TLS 1.3 in transit, and database row-level security (RLS). All access is logged with immutable audit records, and server keys are managed via hardware security modules.',
      },
      {
        question: 'Can this platform sync with our existing QuickBooks or Xero accounting software?',
        answer: 'Yes. We build bi-directional webhooks and synchronization pipelines with QuickBooks Online, Xero, and enterprise ERPs to ensure invoices, payments, and expenses reconcile automatically.',
      },
    ],
  },
};

// Map card titles to slugs
export const titleToIndustrySlugMap: Record<string, string> = {
  'fintech & payments': 'fintech-payments',
  'fintech and payments': 'fintech-payments',
  'financial services': 'fintech-payments',
  'healthtech & telehealth': 'healthtech-telehealth',
  'healthtech and telehealth': 'healthtech-telehealth',
  'healthcare': 'healthtech-telehealth',
  'real estate & proptech': 'real-estate-proptech',
  'real estate and proptech': 'real-estate-proptech',
  'real estate': 'real-estate-proptech',
  'logistics & supply chain': 'logistics-supply-chain',
  'logistics and supply chain': 'logistics-supply-chain',
  'logistics & transport': 'logistics-supply-chain',
  'logistics and transport': 'logistics-supply-chain',
  'e-commerce & retail': 'e-commerce-retail',
  'e-commerce and retail': 'e-commerce-retail',
  'e-commerce & marketplaces': 'e-commerce-retail',
  'e-commerce and marketplaces': 'e-commerce-retail',
  'e-commerce': 'e-commerce-retail',
  'ecommerce': 'e-commerce-retail',
  'professional services': 'professional-services',
  'media & entertainment': 'media-entertainment',
  'media and entertainment': 'media-entertainment',
};

// Aliases for route flexibility
export const slugAliases: Record<string, string> = {
  'ecommerce-retail': 'e-commerce-retail',
  'ecommerce-retail-marketplaces': 'e-commerce-retail',
  'media-digital-publishing': 'media-entertainment',
  'sacco-fintech-systems': 'fintech-payments',
  'healthcare-clinic-management': 'healthtech-telehealth',
  'real-estate-property-management': 'real-estate-proptech',
  'freight-logistics-dispatch': 'logistics-supply-chain',
  'legal-practice-management': 'professional-services',
};

/**
 * Returns an IndustryDetail by slug.
 * 1. Checks flagshipIndustries
 * 2. Checks aliases
 * 3. Checks programmatic loader and builds a dynamic IndustryDetail
 */
export function getIndustryDetail(slug: string): IndustryDetail | null {
  const normalized = slug.toLowerCase().trim();

  // 1. Direct flagship lookup
  if (flagshipIndustries[normalized]) {
    return flagshipIndustries[normalized];
  }

  // 2. Alias lookup
  const alias = slugAliases[normalized];
  if (alias && flagshipIndustries[alias]) {
    return flagshipIndustries[alias];
  }

  // 3. Fallback: convert programmatic IndustrySolution into an IndustryDetail
  const prog = getIndustrySolutionBySlug(normalized);
  if (prog) {
    return {
      slug: prog.slug,
      title: `${prog.industryName} Software Development`,
      h1: `${prog.industryName.toUpperCase()} SOFTWARE DEVELOPMENT`,
      subtitle: prog.summary,
      metaDescription: prog.metaDescription,
      heroStats: [
        { value: '20+', label: 'Industry Systems Built' },
        { value: '25+', label: 'Senior Engineers' },
        { value: '4+ Years', label: 'Engineering Experience' },
        { value: '4.9/5', label: 'Client Satisfaction' },
      ],
      whyPartnerTitle: `WHY BITWORKS IS YOUR IT PARTNER IN ${prog.industryName.toUpperCase()}`,
      whyPartnerCards: [
        {
          title: 'Deep Industry Workflow Architecture',
          description: prog.coreWorkflow,
          iconName: 'Zap',
        },
        {
          title: 'Top 3.5% Vetted Senior Engineers',
          description: 'Specialized domain engineers with deep experience in scalable microservices and robust API engineering.',
          iconName: 'Award',
        },
        {
          title: 'Regulatory & Compliance Safeguards',
          description: prog.complianceConstraints.join(' • '),
          iconName: 'ShieldCheck',
        },
        {
          title: 'Pre-Engineered Integration Rails',
          description: prog.keyIntegrations.join(' • '),
          iconName: 'Clock',
        },
        {
          title: 'Time Zone Overlap Across US, UK & EMEA',
          description: 'Dedicated senior engineers providing seamless daily sprint communication and agile deliverables.',
          iconName: 'Globe',
        },
        {
          title: 'Risk-Free 2-Week Architecture Trial',
          description: 'Test our specialized engineering squad on an initial sprint with zero upfront long-term lock-in.',
          iconName: 'CheckCircle2',
        },
      ],
      digitalTransformationsTitle: `DIGITAL TRANSFORMATIONS FOR ${prog.industryName.toUpperCase()}`,
      digitalTransformations: [
        {
          id: 'custom-platform',
          tabTitle: 'Enterprise Custom Architecture',
          title: `Custom Enterprise Architecture for ${prog.industryName}`,
          description: prog.summary,
          capabilities: [
            ...prog.keyIntegrations,
            ...prog.complianceConstraints,
          ],
          ctaText: 'Discuss Solution Architecture',
        },
      ],
      techStack: [
        {
          category: 'Recommended Architecture Stack',
          description: 'Battle-tested tech components selected for high availability, fault tolerance, and security.',
          technologies: prog.typicalTechStack.map((tech) => ({
            name: tech,
            role: 'Core Production Component',
          })),
        },
      ],
      cases: [
        {
          title: prog.caseStudyHighlight.title,
          subtitle: 'Verified client outcome and architecture implementation',
          tags: prog.typicalTechStack.slice(0, 3),
          challenge: prog.caseStudyHighlight.challenge,
          solution: prog.caseStudyHighlight.solution,
          outcome: prog.caseStudyHighlight.outcome,
          metricValue: '100%',
          metricLabel: 'Project Success Rate',
        },
      ],
      benefitsTitle: `BENEFIT FROM BITWORKS EXPERTISE IN ${prog.industryName.toUpperCase()}`,
      benefits: [
        {
          title: 'BUSINESS-ORIENTED CUSTOMIZATION',
          description: 'Bespoke software architecture engineered around your unique operational bottlenecks and growth objectives.',
        },
        {
          title: 'COMPLIANCE & REGULATORY ASSURANCE',
          description: prog.complianceConstraints.join(', '),
        },
        {
          title: 'SEAMLESS INTEGRATION WITH EXISTING SYSTEMS',
          description: prog.keyIntegrations.join(', '),
        },
        {
          title: 'ENTERPRISE-GRADE SPEED AND RELIABILITY',
          description: 'High-availability infrastructure designed for 99.99% uptime and low latency.',
        },
        {
          title: 'FULL INTELLECTUAL PROPERTY TRANSFER',
          description: 'You own 100% of the code, repositories, and cloud deployment pipelines upon project sign-off.',
        },
        {
          title: 'DEDICATED POST-LAUNCH SLA MAINTENANCE',
          description: 'Continuous monitoring, zero-downtime updates, and proactive security patching.',
        },
      ],
      roadmapTitle: 'PRODUCT DELIVERY ROADMAP',
      roadmap: [
        {
          step: '01',
          title: 'Discovery & Architecture Blueprint',
          timeline: 'Weeks 1–2',
          body: 'Analyze operational workflows, verify statutory constraints, and define scalable database schemas.',
        },
        {
          step: '02',
          title: 'Interactive Prototyping & UX Design',
          timeline: 'Weeks 3–4',
          body: 'Design accessible, high-efficiency user interfaces tested with real stakeholders.',
        },
        {
          step: '03',
          title: 'Agile Development Sprints',
          timeline: 'Weeks 5–10',
          body: 'Bi-weekly sprint demos, automated CI/CD testing, and third-party API rail integration.',
        },
        {
          step: '04',
          title: 'Production Deployment & SLA Support',
          timeline: 'Weeks 11–12+',
          body: 'Zero-downtime production cutover, real-time APM telemetry setup, and dedicated on-call support.',
        },
      ],
      calloutTitle: `Ready to Scale Your ${prog.industryName} Platform?`,
      calloutSubtitle: 'Schedule a technical discovery session with our senior solutions architects today.',
      calloutCta: 'Consult an Industry Architect',
      whomWeServeTitle: `WHOM WE SERVE IN ${prog.industryName.toUpperCase()}`,
      whomWeServe: [
        {
          title: 'Enterprise Operators & Market Leaders',
          description: `Leading companies modernizing their legacy operational software in ${prog.industryName}.`,
        },
        {
          title: 'High-Growth Startups & Disruptors',
          description: `Fast-moving ventures bringing innovative digital services to ${prog.industryName}.`,
        },
      ],
      testimonials: [
        {
          name: 'James Mwangi',
          role: 'Operations Director',
          company: `${prog.industryName} Enterprises`,
          quote: 'BitWorks built our custom operations system ahead of schedule. Their technical depth and responsiveness made the entire process seamless.',
          rating: 5,
        },
      ],
      faq: prog.faq,
    };
  }

  return null;
}

/**
 * Returns all slugs for static generation
 */
export function getAllIndustrySlugs(): string[] {
  const flagshipSlugs = Object.keys(flagshipIndustries);
  const programmaticSlugs = getValidatedIndustrySolutions().map((i) => i.slug);
  const aliasSlugs = Object.keys(slugAliases);
  return Array.from(new Set([...flagshipSlugs, ...programmaticSlugs, ...aliasSlugs]));
}
