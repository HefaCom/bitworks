import {
  Sparkles,
  Cloud,
  Users,
  TrendingUp,
  Code2,
  Server,
  Smartphone,
  Layers,
  Zap,
  Award,
  ShieldCheck,
  Compass,
  Cpu,
  Shield,
  Activity,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { COMPANY_STATS } from '../../../lib/company-stats';

export interface VideoTestimonialCase {
  id: string;
  badge: string;
  name: string;
  role: string;
  initial: string;
  avatarClass: string;
  quote: string;
  videoSrc: string;
}

export interface HeroBlueprint {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  latencyTag: string;
  nodes: {
    left: { code: string; label: string; sub: string };
    center: { code: string; title: string; lines: string[] };
    right: { code: string; label: string; sub: string };
  };
  stackTags: string[];
}

export interface DeliveryStage {
  step: string;
  title: string;
  cadence: string;
  summary: string;
  deliverables: string[];
  icon: LucideIcon;
}

export interface SpotlightCase {
  id: string;
  label: string;
  sector: string;
  urlBar: string;
  title: string;
  summary: string;
  badgeText: string;
  href: string;
  layout: 'dual-phone' | 'hero-frame';
  primaryImage: string;
  primaryAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  techStack: string[];
  metrics: {
    label: string;
    value: string;
    sub: string;
    accentClass: string;
  }[];
}

export interface ServiceOffering {
  id: string;
  number: string;
  title: string;
  icon: LucideIcon;
  slug: string;
  heading: string;
  tagline: string;
  description1: string;
  description2: string;
  specs: { label: string; value: string }[];
  subServices: { name: string; href: string }[];
  link: string;
}

export interface ArchitectureProofNode {
  id: string;
  label: string;
}

export const HERO_BLUEPRINTS: HeroBlueprint[] = [
  {
    id: 'ai-agents',
    tabLabel: '01 AI & RAG',
    eyebrow: 'MULTI-AGENT ORCHESTRATION',
    headline: 'Deterministic LLM & Vector Pipelines',
    summary: 'Private RAG workflows, policy-guarded tool calling, and semantic retrieval synced to your ERP & CRM.',
    latencyTag: 'Sub-250ms Streaming',
    nodes: {
      left: { code: 'SRC', label: 'Enterprise Data', sub: 'SQL • Docs • Events' },
      center: {
        code: 'AGENT RUNTIME',
        title: 'agent_router.ts',
        lines: [
          'const docs = vec.search(q);',
          'const plan = verifyRAG(docs);',
          'return streamAudit(plan);',
        ],
      },
      right: { code: 'OPS', label: 'Live Guardrails', sub: 'RBAC • Telemetry' },
    },
    stackTags: ['TypeScript', 'LangChain', 'PostgreSQL', 'OpenAI / Claude'],
  },
  {
    id: 'fintech-mobile',
    tabLabel: '02 FinTech & Apps',
    eyebrow: 'HIGH-CONCURRENCY TRANSACTION RAILS',
    headline: 'M-Pesa, Cards & Offline Mobile Sync',
    summary: 'Cross-platform Flutter & React Native experiences with biometric auth, STK webhooks, and ACID ledgers.',
    latencyTag: 'Zero Balance Drift',
    nodes: {
      left: { code: 'APP', label: 'Biometric Client', sub: 'iOS • Android 120Hz' },
      center: {
        code: 'LEDGER CORE',
        title: 'daraja_webhook.ts',
        lines: [
          'verifyIdempotency(tx.id);',
          'await db.tx(() => settle());',
          'emitPush(member.token);',
        ],
      },
      right: { code: 'PAY', label: 'M-Pesa & Stripe', sub: 'ACID Verified' },
    },
    stackTags: ['React Native', 'Next.js', 'M-Pesa Daraja', 'Redis'],
  },
  {
    id: 'cloud-scale',
    tabLabel: '03 Cloud & SRE',
    eyebrow: 'EDGE INFRASTRUCTURE & DEVOPS',
    headline: 'Zero-Downtime Multi-Region Cloud',
    summary: 'Automated Terraform provisioning, Kubernetes orchestration, edge caching, and 24/7 APM observability.',
    latencyTag: 'Automated CI & Monitoring',
    nodes: {
      left: { code: 'EDGE', label: 'Global CDN & WAF', sub: 'Cloudflare Edge' },
      center: {
        code: 'INFRA CODE',
        title: 'cluster_mesh.tf',
        lines: [
          'vpc { encrypted = true }',
          'scale { min = 2, max = 16 }',
          'deploy = "rolling_zero_downtime"',
        ],
      },
      right: { code: 'SRE', label: 'Automated Failover', sub: 'TLS 1.3 + Backups' },
    },
    stackTags: ['Docker', 'PostgreSQL', 'Terraform', 'AWS / Cloud'],
  },
];

export const DELIVERY_STAGES: DeliveryStage[] = [
  {
    step: '01',
    title: 'Architecture & Technical Blueprint',
    cadence: 'Days 1–5',
    summary: 'Senior engineers map data models, security boundaries, M-Pesa/API contracts, and milestone schedules before writing production code.',
    deliverables: ['Entity & API Schema Spec', 'Threat Model & NDA Option', 'Fixed Sprint Roadmap'],
    icon: Compass,
  },
  {
    step: '02',
    title: 'Focused Sprint Execution',
    cadence: 'Weekly Demos',
    summary: 'Full-stack engineers work directly in your GitHub/Linear workflows with staging previews and automated test checks every sprint.',
    deliverables: ['Weekly Live Staging Builds', 'EAT / GMT / EST Syncs', 'Clean Typed Codebases'],
    icon: Cpu,
  },
  {
    step: '03',
    title: 'Automated QA & Security Checks',
    cadence: 'Continuous CI/CD',
    summary: 'Every pull request runs unit/integration tests, strict TypeScript checks, parameterized queries, and privacy/access validation.',
    deliverables: ['Automated Regression Suites', 'Core Web Vitals Audits', 'Encrypted Secret Hygiene'],
    icon: Shield,
  },
  {
    step: '04',
    title: 'Production Cutover & IP Handover',
    cadence: 'Full Ownership',
    summary: 'Guided deployment onto client-owned cloud infrastructure with monitoring alerts, runbooks, and 100% source ownership.',
    deliverables: ['Monitoring & Runbooks', 'Complete Code & DB Ownership', 'Optional Monthly SLA'],
    icon: Activity,
  },
];

export const SPOTLIGHT_CASES: SpotlightCase[] = [
  {
    id: 'pentao-sacco',
    label: 'Penta-O SACCO',
    sector: 'FinTech • Core Banking',
    urlBar: 'app.pentaosacco.com/dashboard/analytics',
    title: 'Penta-O SACCO Core Banking & Mobile Self-Service',
    summary:
      'Replaced manual paper ledgers and multi-day credit approvals with an automated digital SACCO suite: 4-tier RBAC governance, instant savings visibility, and automated loan underwriting.',
    badgeText: '100% Paperless',
    href: '/portfolio/pentao-sacco',
    layout: 'dual-phone',
    primaryImage: '/images/dashboard.png',
    primaryAlt: 'Penta-O SACCO live account contributions and quick action mobile dashboard',
    secondaryImage: '/images/penta-o-sacco-mobile.png',
    secondaryAlt: 'Penta-O SACCO real-time contribution history screen',
    techStack: ['React Native', 'Expo SDK 54', 'Firebase', 'TypeScript'],
    metrics: [
      { label: 'Record Digitization', value: '100%', sub: 'Paper records eliminated', accentClass: 'text-[#081836]' },
      { label: 'Loan Turnaround', value: '-90%', sub: 'Automated underwriting', accentClass: 'text-[#0047AB]' },
      { label: 'Member Self-Service', value: '24/7', sub: 'Real-time balance sync', accentClass: 'text-[#E5A83B]' },
      { label: 'Governance Tiers', value: '4 Roles', sub: 'RBAC access control', accentClass: 'text-emerald-600' },
    ],
  },
  {
    id: 'haoswipe-real-estate',
    label: 'HaoSwipe PropTech',
    sector: 'Real Estate • Mobile Social',
    urlBar: 'haoswipe.co.ke/tours/kilimani-penthouse',
    title: 'HaoSwipe Elite Property Discovery & M-Pesa Deposits',
    summary:
      'Engineered a crash-free 60 FPS cinematic property feed in React Native uniting verified agent chats, nested social discovery, and 1-click M-Pesa reservation deposits across Nairobi.',
    badgeText: '60 FPS Native',
    href: '/portfolio/haoswipe-real-estate',
    layout: 'dual-phone',
    primaryImage: '/images/haoswipe1.png',
    primaryAlt: 'HaoSwipe mobile apartment discovery feed with instant M-Pesa Pay Deposit button',
    secondaryImage: '/images/marketing-ui-spotlight.png',
    secondaryAlt: 'HaoSwipe mobile property listing detail view',
    techStack: ['React Native', 'Expo Router', 'M-Pesa API', 'TypeScript'],
    metrics: [
      { label: 'Feed Frame Rate', value: '60 FPS', sub: 'Native Animated API tours', accentClass: 'text-[#081836]' },
      { label: 'Runtime Stability', value: '100%', sub: 'Native crashes eliminated', accentClass: 'text-emerald-600' },
      { label: 'Deposit Checkout', value: '1-Click', sub: 'Direct M-Pesa STK prompt', accentClass: 'text-[#0047AB]' },
      { label: 'User Workflows', value: 'Dual', sub: 'Tenant & landlord modes', accentClass: 'text-[#E5A83B]' },
    ],
  },
  {
    id: 'mediconsult',
    label: 'MediConsult Clinic',
    sector: 'HealthTech • Telehealth',
    urlBar: 'mediconsulteg.com/portal/appointments',
    title: 'MediConsult Online Medical Booking & M-Pesa Billing',
    summary:
      'Digitized outpatient appointment scheduling with live doctor calendar sync, automated Twilio SMS appointment reminders, and instant M-Pesa consultation check-ins.',
    badgeText: '+200% Bookings',
    href: '/portfolio/mediconsult',
    layout: 'hero-frame',
    primaryImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
    primaryAlt: 'MediConsult healthcare digital scheduling and patient management portal',
    techStack: ['React', 'Node.js', 'M-Pesa API', 'Twilio SMS'],
    metrics: [
      { label: 'Missed Visits', value: '-60%', sub: 'Automated SMS reminders', accentClass: 'text-emerald-600' },
      { label: 'Patient Check-In', value: '+40%', sub: 'Faster intake processing', accentClass: 'text-[#0047AB]' },
      { label: 'Patient Satisfaction', value: '85%', sub: 'Verified clinic feedback', accentClass: 'text-[#E5A83B]' },
      { label: 'Online Bookings', value: '+200%', sub: 'Direct portal growth', accentClass: 'text-[#081836]' },
    ],
  },
];

export const ABOUT_METRICS = [
  {
    value: '100% IP',
    label: 'code ownership',
    description: 'Clean Git repositories, database schemas, and cloud accounts transferred directly to your organization.',
  },
  {
    value: 'Direct Access',
    label: 'to builders',
    description: 'Speak directly with the engineers writing your code—no account-manager telephone game.',
  },
  {
    value: 'Since 2021',
    label: 'Nairobi studio',
    description: 'Engineering web, mobile, M-Pesa Daraja, and data platforms from Westlands, Nairobi.',
  },
  {
    value: 'Dedicated',
    label: 'squads & sprints',
    description: 'Fixed-price 14–30 day Kenyan/NGO sprints or flexible US/UK monthly retainers.',
  },
  {
    value: 'EAT · GMT · EST',
    label: 'timezone overlap',
    description: '6–7 hours daytime overlap with London (GMT/BST) and 4+ morning hours with US East Coast.',
  },
  {
    value: 'Mutual NDA',
    label: 'from Day 1',
    description: 'Confidential scoping, least-privilege IAM, TLS 1.3 transport security, and audit trails.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Fixed-Scope Sprints & Predictable Milestones',
    description:
      'Kenyan SME and NGO projects ship on clear milestone schedules (like our 14-day STK Push and 30-day M&E core builds) with weekly staging demos and upfront KES/USD ranges.',
    icon: Zap,
  },
  {
    title: 'Deep East African Rails + Global Stack Fluency',
    description:
      'Few engineering teams combine production Safaricom Daraja M-Pesa, KRA eTIMS, and offline KoboToolbox/ODK fluency with modern Next.js, TypeScript, Python, and Laravel delivery.',
    icon: Award,
  },
  {
    title: 'Practical Security & Long-Term Maintainability',
    description:
      'Parameterized queries, idempotent webhook handling, RBAC permissions, automated backups, and clean documentation so your internal team or partner can maintain the system easily.',
    icon: ShieldCheck,
  },
];

export const VERIFIED_PROOF_HIGHLIGHTS = [
  {
    title: 'Safaricom Daraja & Payment Diagnostics',
    summary: 'Built public self-serve calculators and a live M-Pesa Fee & Daraja Error Decoder used by Kenyan developers and finance teams.',
    ctaLabel: 'Try Daraja Error Decoder',
    href: '/tools/daraja-error-decoder',
  },
  {
    title: 'Kenya Payroll & Statutory Automation',
    summary: 'Transparent calculation tooling covering KRA PAYE bands, NSSF Tier I/II, SHIF, and Affordable Housing Levy formulas.',
    ctaLabel: 'Open Payroll Calculator',
    href: '/tools/payroll-calculator',
  },
  {
    title: 'Verifiable Portfolio & Client References',
    summary: 'Inspect real platforms shipped for Penta-O SACCO, HaoSwipe, MediConsult, and AgriTech Analytics—or request direct reference calls.',
    ctaLabel: 'Inspect Case Studies',
    href: '/portfolio',
  },
];

export function getServicesList(getServiceLink: (slug: string) => string, regionPrefix: string): ServiceOffering[] {
  return [
    {
      id: 'ai-ml',
      number: '01',
      title: 'AI & ML Development',
      icon: Sparkles,
      slug: 'data-analytics-ai',
      heading: 'AI Development Services & ML Solutions',
      tagline: 'Custom AI solutions, fine-tuned LLMs, and autonomous agentic workflows.',
      description1:
        'Transform your enterprise data into autonomous competitive advantages. We build custom RAG pipelines, fine-tuned domain LLM agents, and real-time predictive analytics models that integrate cleanly into your existing architecture.',
      description2:
        'Our AI engineers focus on evaluation-backed prompts, deterministic structured outputs, strict tenant RBAC isolation, and predictable token budgets.',
      specs: [
        { label: 'Focus', value: 'RAG • Agents • Evals' },
        { label: 'Security', value: 'Tenant RBAC' },
        { label: 'Kickoff', value: '5–10 Days' },
      ],
      subServices: [
        { name: 'Generative AI Integration', href: getServiceLink('data-analytics-ai') },
        { name: 'Predictive Analytics & Big Data', href: getServiceLink('data-analytics-ai') },
        { name: 'Computer Vision & NLP', href: getServiceLink('data-analytics-ai') },
        { name: 'Enterprise AI Agents & LLM Fine-Tuning', href: getServiceLink('data-analytics-ai') },
        { name: 'AI Modernization & Cloud Integration', href: getServiceLink('data-analytics-ai') },
      ],
      link: getServiceLink('data-analytics-ai'),
    },
    {
      id: 'data-cloud',
      number: '02',
      title: 'Data & Cloud',
      icon: Cloud,
      slug: 'cloud-infrastructure-devops',
      heading: 'Data Warehousing & Cloud Engineering',
      tagline: 'Zero-trust AWS, Google Cloud, and Kubernetes infrastructure that auto-scales.',
      description1:
        'Eliminate system downtime and accelerate deployment velocity. Our certified cloud architects automate infrastructure as code (IaC), establish zero-trust VPC networks, and optimize cloud workloads cleanly.',
      description2:
        'From high-throughput real-time Kafka streams to Snowflake and BigQuery data lakes, we engineer unified data architectures that scale gracefully with your business.',
      specs: [
        { label: 'Platforms', value: 'AWS • GCP • Azure' },
        { label: 'Reliability', value: `${COMPANY_STATS.uptimeSLA} Uptime SLA` },
        { label: 'Deployment', value: 'Terraform IaC' },
      ],
      subServices: [
        { name: 'AWS & GCP Cloud Architecture', href: getServiceLink('cloud-infrastructure-devops') },
        { name: 'Kubernetes Container Orchestration', href: getServiceLink('cloud-infrastructure-devops') },
        { name: 'Data Warehousing & ETL Pipelines', href: getServiceLink('cloud-infrastructure-devops') },
        { name: '24/7 APM Monitoring & DevOps CI/CD', href: getServiceLink('cloud-infrastructure-devops') },
      ],
      link: getServiceLink('cloud-infrastructure-devops'),
    },
    {
      id: 'staff-aug',
      number: '03',
      title: 'Staff Augmentation',
      icon: Users,
      slug: 'staff-augmentation',
      heading: 'Dedicated Software Engineering Squads',
      tagline: 'Experienced software engineers integrated cleanly into your US or UK sprint workflow.',
      description1:
        'Scale your internal engineering capacity without lengthy local hiring delays. Our full-time Nairobi engineers adapt directly to your Jira, Slack, GitHub PR standards, and daily standups.',
      description2:
        'Engineers are evaluated through practical system design, live pairing, and production code reviews—backed by clean IP terms.',
      specs: [
        { label: 'Overlap', value: 'EST & GMT Hours' },
        { label: 'Onboarding', value: '5–10 Business Days' },
        { label: 'IP Ownership', value: '100% Client Owned' },
      ],
      subServices: [
        { name: 'Dedicated Product Squads', href: getServiceLink('staff-augmentation') },
        { name: 'Senior Full-Stack Engineers', href: getServiceLink('web-applications') },
        { name: 'Cloud & DevOps Specialists', href: getServiceLink('cloud-infrastructure-devops') },
        { name: 'QA Automation Engineers', href: getServiceLink('staff-augmentation') },
      ],
      link: getServiceLink('staff-augmentation'),
    },
    {
      id: 'transformation-strategy',
      number: '04',
      title: 'Transformation & Strategy',
      icon: TrendingUp,
      slug: 'transformation-strategy',
      heading: 'Enterprise Modernization & Technology Strategy',
      tagline: 'Modernize legacy codebases, eliminate technical debt, and plan future roadmaps.',
      description1:
        'We help forward-thinking organizations untangle monolithic legacy systems and transition to cloud-native microservices architectures with zero operational downtime or customer disruption.',
      description2:
        'We provide detailed architectural audits, modernization blueprints, and phased migration roadmaps that reduce operational risk and unlock cloud agility.',
      specs: [
        { label: 'Focus', value: 'Monolith -> Mesh' },
        { label: 'Audit Scope', value: 'Security & Debt' },
        { label: 'Rollout', value: 'Zero Downtime' },
      ],
      subServices: [
        { name: 'Legacy Monolith Modernization', href: getServiceLink('transformation-strategy') },
        { name: 'Enterprise Architecture Roadmapping', href: getServiceLink('transformation-strategy') },
        { name: 'Cloud Migration Strategy', href: getServiceLink('cloud-infrastructure-devops') },
        { name: 'Security & Compliance Audits', href: `${regionPrefix}/compliance` },
      ],
      link: getServiceLink('transformation-strategy'),
    },
    {
      id: 'custom-software',
      number: '05',
      title: 'Custom Software Development',
      icon: Code2,
      slug: 'custom-software-development',
      heading: 'Bespoke Web & Enterprise Software Development',
      tagline: 'Bespoke web and enterprise systems engineered around unique operational workflows.',
      description1:
        'From high-load transaction ledgers to complex ERP platforms, we engineer tailor-made software solutions that deliver high reliability, strict data compliance, and full intellectual property ownership.',
      description2:
        'Using modern domain-driven design, clean architecture patterns, and strict automated testing, our codebases are built for longevity and extreme reliability.',
      specs: [
        { label: 'Architecture', value: 'Modular & Typed' },
        { label: 'Testing', value: 'Automated E2E' },
        { label: 'Velocity', value: `${COMPANY_STATS.deliveryVelocity} Faster` },
      ],
      subServices: [
        { name: 'SaaS Platforms & Multi-Tenant Portals', href: getServiceLink('custom-software-development') },
        { name: 'Microservices & Enterprise APIs', href: getServiceLink('custom-software-development') },
        { name: 'ERP & Internal Operations Systems', href: getServiceLink('custom-software-development') },
        { name: 'Automated CI/CD & Test Pipelines', href: getServiceLink('custom-software-development') },
      ],
      link: getServiceLink('custom-software-development'),
    },
    {
      id: 'managed-it',
      number: '06',
      title: 'Managed IT Services',
      icon: Server,
      slug: 'managed-it-services',
      heading: '24/7 Managed Infrastructure & SRE Operations',
      tagline: 'Proactive 24/7 systems monitoring, automated security patching, and SLA support.',
      description1:
        'Keep mission-critical platforms operating at peak performance with round-the-clock site reliability engineering (SRE). We provide real-time alerting, proactive vulnerability scanning, and guaranteed recovery objectives.',
      description2:
        'Our tier-3 infrastructure engineers ensure high availability, load balancing, continuous data backups, and disaster recovery readiness across multi-region deployments.',
      specs: [
        { label: 'Coverage', value: 'Monitoring + Alerts' },
        { label: 'Response', value: COMPANY_STATS.responseTime },
        { label: 'Security', value: 'TLS 1.3 + Backups' },
      ],
      subServices: [
        { name: '24/7/365 Site Reliability Engineering', href: getServiceLink('managed-it-services') },
        { name: 'Proactive Vulnerability Scanning', href: `${regionPrefix}/compliance` },
        { name: 'Database Optimization & Failover', href: getServiceLink('cloud-infrastructure-devops') },
        { name: 'SLA-Backed Incident Response', href: getServiceLink('managed-it-services') },
      ],
      link: getServiceLink('managed-it-services'),
    },
    {
      id: 'mobile-app',
      number: '07',
      title: 'Mobile App Engineering',
      icon: Smartphone,
      slug: 'mobile-app-development',
      heading: 'Native & Cross-Platform Mobile Applications',
      tagline: 'High-performance iOS, Android, and Flutter applications with offline-first sync.',
      description1:
        'Deliver fluid, responsive mobile experiences loved by end-users. We design and build native iOS/Android and cross-platform Flutter or React Native apps featuring biometrics, push alerts, and offline-first sync.',
      description2:
        'Engineered for top store ratings, battery efficiency, and rigorous security compliance across enterprise and consumer mobile use cases.',
      specs: [
        { label: 'Platforms', value: 'iOS • Android' },
        { label: 'Motion', value: '60 / 120 FPS UI' },
        { label: 'Payments', value: 'M-Pesa • Stripe' },
      ],
      subServices: [
        { name: 'Cross-Platform Flutter Development', href: getServiceLink('mobile-app-development') },
        { name: 'Native iOS (Swift) & Android (Kotlin)', href: getServiceLink('mobile-app-development') },
        { name: 'Offline-First Data Sync & Local SQLite', href: getServiceLink('mobile-app-development') },
        { name: 'Biometric & FinTech Security Layers', href: getServiceLink('mobile-app-development') },
      ],
      link: getServiceLink('mobile-app-development'),
    },
    {
      id: 'core-enterprise',
      number: '08',
      title: 'Core & Enterprise Systems',
      icon: Layers,
      slug: 'core-enterprise-systems',
      heading: 'Mission-Critical Enterprise Core Systems',
      tagline: 'High-concurrency banking ledgers, supply chain ERPs, and compliance-driven engines.',
      description1:
        'Enterprise operations demand flawless precision. We architect core transaction ledgers, distributed logistics engines, and automated clearing networks with strict ACID compliance, audit trails, and zero balance drift.',
      description2:
        'Trusted by regulated enterprises for bank-grade reliability, multi-party reconciliation, and rigorous compliance reporting.',
      specs: [
        { label: 'Ledgers', value: 'ACID Verified' },
        { label: 'Access', value: 'Multi-Tier RBAC' },
        { label: 'Auditability', value: 'Immutable Logs' },
      ],
      subServices: [
        { name: 'Core Banking & Ledger Engines', href: getServiceLink('core-enterprise-systems') },
        { name: 'Supply Chain & Telematics Hubs', href: getServiceLink('core-enterprise-systems') },
        { name: 'Payment Gateway & Switch Integrations', href: getServiceLink('core-enterprise-systems') },
        { name: 'Automated Regulatory Reporting', href: `${regionPrefix}/compliance` },
      ],
      link: getServiceLink('core-enterprise-systems'),
    },
  ];
}

export const TECH_CATEGORIES = [
  {
    name: 'Front-end',
    categorySlug: 'hire-web-developers',
    description:
      'We build intuitive, lightning-fast user interfaces using modern reactive frameworks and component systems. Optimized for core web vitals, accessibility, and dynamic performance across all form factors.',
    frameworks: 'Next.js, React, Vue, Angular, TypeScript, Tailwind CSS, HTML5, GraphQL, WebAssembly',
    techs: [
      { name: 'React', role: 'Component Framework', slug: 'hire-react-developers' },
      { name: 'Angular', role: 'Enterprise UI Engine', slug: 'hire-web-developers' },
      { name: 'Vue.js', role: 'Progressive Framework', slug: 'hire-vue-js-developer' },
      { name: 'Next.js', role: 'Full-Stack SSR / SSG', slug: 'hire-next-js-developers' },
      { name: 'TypeScript', role: 'Static Type Safety', slug: 'hire-web-developers' },
      { name: 'HTML5 / CSS3', role: 'Modern Semantic Web', slug: 'hire-web-developers' },
      { name: 'Tailwind CSS', role: 'Design Systems', slug: 'hire-web-developers' },
      { name: 'GraphQL', role: 'Efficient API Querying', slug: 'hire-api-developers' },
      { name: 'WebAssembly', role: 'High-Performance Engine', slug: 'hire-rust-developers' },
    ],
  },
  {
    name: 'Back-end',
    categorySlug: 'hire-api-developers',
    description:
      'Robust microservices architectures, asynchronous event loops, and high-throughput transactional APIs engineered in Node.js, Go, Python, and Java for maximum scalability and zero downtime.',
    frameworks: 'Node.js, Go, Python, Java Spring, Express, FastAPI, NestJS, gRPC, Kafka',
    techs: [
      { name: 'Node.js', role: 'Event-Driven Runtime', slug: 'hire-mern-stack-developers' },
      { name: 'Go (Golang)', role: 'High-Concurrency Services', slug: 'hire-golang-developers' },
      { name: 'Python', role: 'AI & Data Processing', slug: 'hire-python-developers' },
      { name: 'Java Spring', role: 'Enterprise Core Systems', slug: 'hire-spring-boot-developers' },
      { name: 'FastAPI', role: 'Asynchronous APIs', slug: 'hire-python-developers' },
      { name: 'gRPC / Protobuf', role: 'Low-Latency RPCs', slug: 'hire-api-developers' },
      { name: 'Kafka', role: 'Distributed Event Streaming', slug: 'hire-big-data-developers' },
      { name: 'Redis', role: 'In-Memory Caching', slug: 'hire-cloud-application-developers' },
    ],
  },
  {
    name: 'Mobile',
    categorySlug: 'hire-mobile-app-developers',
    description:
      'Native and hybrid mobile applications built for optimal battery efficiency, fluid 120Hz gesture navigation, offline-first SQLite sync, and secure biometric authentication.',
    frameworks: 'Flutter, React Native, Swift (iOS), Kotlin (Android), SQLite, Firebase',
    techs: [
      { name: 'Flutter', role: 'Multi-Platform Native UI', slug: 'hire-cross-platform-mobile-app-developers' },
      { name: 'React Native', role: 'Cross-Platform Engine', slug: 'hire-cross-platform-mobile-app-developers' },
      { name: 'Swift (iOS)', role: 'Native Apple Ecosystem', slug: 'hire-swift-developers' },
      { name: 'Kotlin', role: 'Modern Android Core', slug: 'hire-kotlin-programmer' },
      { name: 'SQLite / Realm', role: 'Offline-First Storage', slug: 'hire-mobile-app-developers' },
      { name: 'Firebase', role: 'Push Notifications & Auth', slug: 'hire-mobile-app-developers' },
    ],
  },
  {
    name: 'Cloud & DevOps',
    categorySlug: 'hire-aws-devops-engineers',
    description:
      'Cloud-native infrastructure orchestrated through Terraform and Kubernetes. Automated zero-downtime CI/CD pipelines with comprehensive Prometheus and Datadog monitoring.',
    frameworks: 'AWS, Google Cloud, Docker, Kubernetes, Terraform, GitHub Actions, Datadog',
    techs: [
      { name: 'Amazon AWS', role: 'Cloud Infrastructure', slug: 'hire-aws-developers' },
      { name: 'Google Cloud', role: 'Big Data & AI Cloud', slug: 'hire-google-cloud-developers' },
      { name: 'Docker', role: 'Containerization', slug: 'hire-devops-engineers' },
      { name: 'Kubernetes', role: 'Container Orchestration', slug: 'hire-devops-engineers' },
      { name: 'Terraform', role: 'Infrastructure as Code', slug: 'hire-devops-engineers' },
      { name: 'GitHub Actions', role: 'Automated CI/CD', slug: 'hire-devops-engineers' },
      { name: 'Cloudflare', role: 'DDoS & Global CDN', slug: 'hire-cloud-application-developers' },
      { name: 'Datadog / APM', role: '24/7 Observability', slug: 'hire-devops-engineers' },
    ],
  },
  {
    name: 'AI & Big Data',
    categorySlug: 'hire-ai-developers',
    description:
      'Autonomous agentic pipelines, RAG frameworks, vector databases, and predictive machine learning models integrated with enterprise ERP and CRM systems.',
    frameworks: 'PyTorch, LangChain, LlamaIndex, OpenAI, Anthropic Claude, Pinecone, BigQuery',
    techs: [
      { name: 'OpenAI / Claude', role: 'Foundation LLM APIs', slug: 'hire-ai-prompt-experts' },
      { name: 'LangChain', role: 'Agentic Workflows', slug: 'hire-ai-developers' },
      { name: 'Pinecone / Qdrant', role: 'Vector Search Indexes', slug: 'hire-ai-ml-consulting-experts' },
      { name: 'PyTorch', role: 'Deep Learning Models', slug: 'hire-machine-learning-developers' },
      { name: 'BigQuery / Snowflake', role: 'Cloud Data Lakes', slug: 'hire-big-data-developers' },
      { name: 'Apache Spark', role: 'Large-Scale ETL', slug: 'hire-big-data-architects' },
    ],
  },
  {
    name: 'Databases',
    categorySlug: 'hire-mongodb-developers',
    description:
      'ACID-compliant relational databases, ultra-fast distributed NoSQL stores, and memory caches engineered for high write throughput and zero balance drift.',
    frameworks: 'PostgreSQL, MySQL, MongoDB, Redis, Cassandra, DynamoDB, ClickHouse',
    techs: [
      { name: 'PostgreSQL', role: 'ACID Relational Core', slug: 'hire-api-developers' },
      { name: 'Redis', role: 'In-Memory Sub-ms Cache', slug: 'hire-cloud-application-developers' },
      { name: 'MongoDB', role: 'Document Datastore', slug: 'hire-mongodb-developers' },
      { name: 'ClickHouse', role: 'Real-Time Analytics DB', slug: 'hire-big-data-developers' },
      { name: 'DynamoDB', role: 'Serverless Key-Value', slug: 'hire-aws-developers' },
      { name: 'Elasticsearch', role: 'Full-Text Search', slug: 'hire-big-data-developers' },
    ],
  },
];
