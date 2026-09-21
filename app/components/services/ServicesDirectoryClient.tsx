'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Users,
  Server,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  Zap,
  Star,
  Play,
  HelpCircle,
  Building2,
  TrendingUp,
  Heart,
  ShoppingCart,
  Truck,
  Film,
  Phone,
  Mail,
  Lock,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Layers,
  Check,
} from 'lucide-react';
import Navigation from '../Navigation';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import { useHydration } from '../../hooks/useHydration';
import { COMPANY_STATS } from '../../../lib/company-stats';
import {
  AwsPartnerLogo,
  GoogleCloudPartnerLogo,
  StripePartnerLogo,
  MicrosoftPartnerLogo,
  Iso27001Logo,
  GdprAuditLogo,
  Soc2Type2Logo,
  HubSpotLogo,
  ClutchBadge,
  GoodFirmsBadge,
  UpworkBadge,
} from '../icons/PartnerLogos';
import { getTechHireHref } from '../../utils/techHireLinks';
import HireModal, { HireModalContext } from '../programmatic/HireModal';

export interface ServicesDirectoryClientProps {
  region?: 'us' | 'uk';
}

export default function ServicesDirectoryClient({ region }: ServicesDirectoryClientProps) {
  const isHydrated = useHydration();
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [activeTechCategory, setActiveTechCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // HireModal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Consultation & Technology Discovery',
    category: 'Consulting & Technology Services',
    defaultService: 'Custom Software Development',
  });

  const triggerModal = (title: string, subService?: string) => {
    setModalContext({
      title,
      defaultService: subService || 'Custom Software Development',
      category: 'Services Consultation',
    });
    setModalOpen(true);
  };

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    nda: false,
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          message: `[Services Directory Lead - Region: ${region || 'Global'}] (Company: ${formData.company}) ${formData.message} (NDA requested: ${formData.nda})`,
        }),
      });
      if (res.ok) {
        setFormStatus('success');
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const regionPrefix = region ? `/${region}` : '';
  const countryLabel = region === 'us' ? 'United States' : region === 'uk' ? 'United Kingdom' : 'Global';
  const phoneDisplay = region === 'us' ? '+254 707 615 535' : region === 'uk' ? '+254 707 615 535' : '+254 707 615 535';
  const phoneTel = region === 'us' ? '+14155552671' : region === 'uk' ? '+442079460991' : '+254707615535';

  const getGeoLink = (path: string) => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return region ? `/${region}${cleanPath}` : cleanPath;
  };

  // 1. Services Tabbed Data (Digis Layout)
  const serviceCategories = [
    {
      id: 'custom-software',
      name: 'Custom Software Development',
      badge: 'Core Competency',
      tagline: 'Tailored enterprise software, mission-critical platforms, and automated workflow backends.',
      description:
        'We engineer bespoke digital systems designed specifically around your operational bottlenecks. Using modern domain-driven design and strict automated testing, our codebases deliver enterprise-grade performance and 100% intellectual property ownership.',
      subServices: [
        {
          title: 'Bespoke Enterprise Web Applications',
          href: getGeoLink('/services/custom-software-development'),
          description: 'High-availability SaaS platforms, customer portals, and internal business engines with microservices architecture.',
          badge: 'Most Requested',
        },
        {
          title: 'Custom API & Microservices Engineering',
          href: getGeoLink('/services/custom-api-development'),
          description: 'High-throughput RESTful, gRPC, and GraphQL APIs built with zero-trust security, caching, and sub-10ms response times.',
          badge: 'Scalable',
        },
        {
          title: 'CRM & ERP System Integration',
          href: getGeoLink('/services/crm-erp-integration'),
          description: 'Two-way synchronization connecting Salesforce, HubSpot, SAP, NetSuite, and custom internal accounting ledgers.',
          badge: 'Automation',
        },
        {
          title: 'Automated Payment & Transaction Engines',
          href: getGeoLink('/services/payment-automation'),
          description: 'PCI-compliant checkout pipelines integrating Stripe, M-Pesa Daraja, PayPal, and multi-currency billing engines.',
          badge: 'FinTech',
        },
      ],
      ctaText: 'Hire Custom Software Developers',
      ctaSlug: 'hire-web-developers',
    },
    {
      id: 'cloud-apps',
      name: 'Web & Cloud Applications',
      badge: 'Cloud-Native',
      tagline: 'High-performance cloud architectures, reactive frontends, and automated CI/CD.',
      description:
        'Eliminate downtime and scale seamlessly to millions of requests. We build cloud-native applications orchestrated through AWS, Google Cloud, and Kubernetes with sub-second page loads and zero-downtime automated deployment pipelines.',
      subServices: [
        {
          title: 'Next.js & React Frontend Engineering',
          href: getGeoLink('/hire-next-js-developers'),
          description: 'Server-side rendered (SSR) and statically generated (SSG) web applications optimized for perfect 100 Core Web Vitals.',
          badge: 'Fast SSR',
        },
        {
          title: 'AWS & Google Cloud Infrastructure',
          href: getGeoLink('/hire-aws-devops-engineers'),
          description: 'Automated Terraform infrastructure as code (IaC), container orchestration with Kubernetes, and multi-region failover.',
          badge: 'DevOps',
        },
        {
          title: 'High-Load E-Commerce Platforms',
          href: getGeoLink('/industries/e-commerce-retail'),
          description: 'Headless storefronts with custom inventory pipelines, flash-sale load balancing, and instant global edge caching.',
          badge: 'E-Commerce',
        },
        {
          title: '24/7 Site Reliability & Monitoring',
          href: getGeoLink('/services/workflow-automation'),
          description: 'Proactive observability with Datadog and Prometheus, automated incident recovery, and 99.9% uptime SLAs.',
          badge: 'Reliability',
        },
      ],
      ctaText: 'Hire Cloud & DevOps Engineers',
      ctaSlug: 'hire-aws-devops-engineers',
    },
    {
      id: 'mobile-apps',
      name: 'Mobile App Development',
      badge: 'iOS & Android',
      tagline: 'Fluid native and cross-platform apps with 120Hz gesture navigation and offline sync.',
      description:
        'Deliver polished mobile applications that engage users and drive repeat transactions. We engineer cross-platform Flutter and React Native apps, alongside native iOS (Swift) and Android (Kotlin) codebases with offline SQLite synchronization.',
      subServices: [
        {
          title: 'Cross-Platform Mobile Apps (Flutter / React Native)',
          href: getGeoLink('/hire-cross-platform-mobile-app-developers'),
          description: 'Unified codebase delivering 60-120fps native performance across both iOS and Android at 40% lower development cost.',
          badge: 'Popular',
        },
        {
          title: 'Native iOS & Swift Applications',
          href: getGeoLink('/hire-swift-developers'),
          description: 'Apple-ecosystem applications leveraging SwiftUI, Apple Pay, biometric Keychain authentication, and background sync.',
          badge: 'Apple iOS',
        },
        {
          title: 'Modern Android (Kotlin) Development',
          href: getGeoLink('/hire-kotlin-programmer'),
          description: 'Modern Android architectures utilizing Jetpack Compose, Coroutines, material design, and Google Play billing.',
          badge: 'Android',
        },
        {
          title: 'Offline-First Data Storage & Push Sync',
          href: getGeoLink('/hire-mobile-app-developers'),
          description: 'Robust local database caching with Realm and SQLite, ensuring flawless user operation in low-connectivity zones.',
          badge: 'Offline-Ready',
        },
      ],
      ctaText: 'Hire Mobile App Developers',
      ctaSlug: 'hire-mobile-app-developers',
    },
    {
      id: 'ai-automation',
      name: 'AI, Data & Automation',
      badge: 'AI-Native',
      tagline: 'Autonomous AI agents, predictive machine learning models, and real-time BI pipelines.',
      description:
        'Harness the practical business value of generative AI and machine learning. We develop retrieval-augmented generation (RAG) systems, autonomous customer-support agents, and real-time predictive analytics pipelines that reduce operational costs.',
      subServices: [
        {
          title: 'Autonomous AI Agents & LLM Integration',
          href: getGeoLink('/hire-ai-prompt-experts'),
          description: 'Custom fine-tuned OpenAI, Anthropic Claude, and open-source Llama agents integrated into your internal knowledge base.',
          badge: 'GenAI',
        },
        {
          title: 'Predictive Analytics & Machine Learning',
          href: getGeoLink('/services/predictive-analytics'),
          description: 'Customer churn forecasting, fraud detection algorithms, automated credit scoring, and dynamic pricing engines.',
          badge: 'Predictive',
        },
        {
          title: 'Business Intelligence & Executive Dashboards',
          href: getGeoLink('/services/business-intelligence-dashboards'),
          description: 'Consolidated real-time operational metrics in Power BI, BigQuery, and custom web dashboards with automated exports.',
          badge: 'Data BI',
        },
        {
          title: 'End-to-End Enterprise Workflow Automation',
          href: getGeoLink('/services/workflow-automation'),
          description: 'Zero-touch document processing, webhook orchestration, and automated customer onboarding workflows.',
          badge: 'Automation',
        },
      ],
      ctaText: 'Hire AI & ML Engineers',
      ctaSlug: 'hire-ai-developers',
    },
    {
      id: 'staff-aug',
      name: 'Staff Augmentation & Squads',
      badge: 'Top 3.5% Talent',
      tagline: 'Dedicated software engineers and agile product squads ready to integrate in 48 hours.',
      description:
        'Scale your internal engineering velocity without lengthy hiring cycles. We provide senior full-stack developers, software architects, and QA automation engineers who seamlessly join your daily standups, Jira sprints, and GitHub workflows.',
      subServices: [
        {
          title: 'Dedicated Engineering Squads',
          href: getGeoLink('/hire-agile-developers'),
          description: 'Complete cross-functional teams including Senior Tech Lead, Frontend, Backend, and QA engineers working exclusively on your roadmap.',
          badge: 'Full Squad',
        },
        {
          title: 'Senior Full-Stack Developers',
          href: getGeoLink('/hire-mern-stack-developers'),
          description: 'Vetted senior engineers fluent in TypeScript, React, Next.js, Node.js, Python, and Go with 5+ years of enterprise experience.',
          badge: 'Full-Stack',
        },
        {
          title: 'Cloud DevOps & SRE Specialists',
          href: getGeoLink('/hire-aws-devops-engineers'),
          description: 'Certified AWS and Google Cloud engineers to audit, harden, and automate your production cloud infrastructure.',
          badge: 'Cloud Ops',
        },
        {
          title: 'Fractional CTO & Technical Architecture',
          href: getGeoLink('/hire-big-data-architects'),
          description: 'Strategic technology advisory, database schema planning, vendor technical due diligence, and code audits.',
          badge: 'Leadership',
        },
      ],
      ctaText: 'Hire Dedicated Developers',
      ctaSlug: 'hire-web-developers',
    },
    {
      id: 'consulting',
      name: 'IT Consulting & Architecture',
      badge: 'Enterprise Advisory',
      tagline: 'Modernize legacy codebases, eliminate technical debt, and plan scalable roadmaps.',
      description:
        'We help enterprise leaders de-risk technology investments, modernize monolithic legacy software, and align software architecture with ambitious revenue milestones. Our recommendations are practical, actionable, and backed by code.',
      subServices: [
        {
          title: 'Legacy Monolith Modernization',
          href: getGeoLink('/services/custom-software-development'),
          description: 'Phased, zero-downtime refactoring of legacy PHP, Java, or .NET monoliths into modular cloud microservices.',
          badge: 'Modernize',
        },
        {
          title: 'Security, Penetration Testing & Compliance Audits',
          href: getGeoLink('/compliance'),
          description: 'Thorough vulnerability scanning, OWASP top-10 audits, and preparation for ISO 27001, SOC 2, HIPAA, and GDPR certifications.',
          badge: 'Compliance',
        },
        {
          title: 'Database Architecture & Data Lake Design',
          href: getGeoLink('/hire-mongodb-developers'),
          description: 'Partitioning strategies, replication setups, and migration from legacy SQL databases to modern PostgreSQL and Snowflake.',
          badge: 'Data Engine',
        },
        {
          title: 'Technical Feasibility & MVP Roadmaps',
          href: getGeoLink('/hire-ai-ml-consulting-experts'),
          description: 'Detailed architectural blueprints, cost modeling, and rapid prototype specs to validate new product ideas in 4 weeks.',
          badge: 'Strategy',
        },
      ],
      ctaText: 'Consult an Enterprise Architect',
      ctaSlug: 'hire-ai-ml-consulting-experts',
    },
  ];

  // 2. Tech Stack Categories (with direct SEO hire links)
  const techCategories = [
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

  // 3. Why Choose Us (6 Quantifiable Value Drivers)
  const whyChooseUsCards = [
    {
      num: '01',
      title: '80+ Production Systems Delivered',
      description:
        'Our engineering teams have shipped high-load transactional software across fintech, real estate, healthcare, and enterprise logistics with zero launch failures.',
    },
    {
      num: '02',
      title: 'Top 3.5% Senior Engineering Talent',
      description:
        'Every software engineer undergoes strict technical vetting, algorithmic evaluations, architectural reviews, and communication assessments before client deployment.',
    },
    {
      num: '03',
      title: 'Guaranteed 99.9% Uptime SLAs',
      description:
        'We back our platforms with strict service level agreements, proactive 24/7 site reliability engineering, and automated incident recovery protocols.',
    },
    {
      num: '04',
      title: '100% IP & Source Code Ownership',
      description:
        'You retain complete, unrestricted ownership of all git repositories, deployment pipelines, design assets, and intellectual property from day one.',
    },
    {
      num: '05',
      title: 'Bank-Grade Security & Compliance',
      description:
        'Enterprise data encryption at rest and in transit, ISO 27001 readiness, and strict adherence to GDPR, HIPAA, and PCI-DSS data standards.',
    },
    {
      num: '06',
      title: 'Timezone Overlap & Direct Slack Access',
      description:
        'Seamless daily co-working hours, shared Slack channels, and live standups ensuring direct transparent communication without agency layers.',
    },
  ];

  // 4. Industries We Serve (Direct links to industry pages)
  const industriesList = [
    {
      title: 'FinTech & Payments',
      slug: 'fintech-payments',
      icon: <Building2 className="w-5 h-5 text-[#E5A83B]" />,
      description:
        'PCI-compliant digital wallets, core banking integrations, multi-currency ledger balances, and payment gateway automation (Stripe, M-Pesa).',
    },
    {
      title: 'HealthTech & Telehealth',
      slug: 'healthtech-telehealth',
      icon: <Heart className="w-5 h-5 text-[#E5A83B]" />,
      description:
        'HIPAA & GDPR-aligned patient portals, EHR database synchronization, encrypted telemedicine video consultation, and prescription workflows.',
    },
    {
      title: 'Real Estate & PropTech',
      slug: 'real-estate-proptech',
      icon: <Building2 className="w-5 h-5 text-[#E5A83B]" />,
      description:
        'Interactive property discovery apps with Tinder-style swiping, virtual tours, automated tenant intake, and lease contract signing.',
    },
    {
      title: 'E-Commerce & Retail',
      slug: 'e-commerce-retail',
      icon: <ShoppingCart className="w-5 h-5 text-[#E5A83B]" />,
      description:
        'Ultra-fast headless commerce, multi-warehouse inventory synchronization, dynamic product recommendations, and custom checkout funnels.',
    },
    {
      title: 'Logistics & Supply Chain',
      slug: 'logistics-supply-chain',
      icon: <Truck className="w-5 h-5 text-[#E5A83B]" />,
      description:
        'GPS fleet telemetry, dispatch route optimization, automated customs freight documentation, and real-time shipment milestone notifications.',
    },
    {
      title: 'Media & Entertainment',
      slug: 'media-entertainment',
      icon: <Film className="w-5 h-5 text-[#E5A83B]" />,
      description:
        'High-concurrency streaming video infrastructures, creator monetization payment splits, content distribution networks, and digital asset portals.',
    },
  ];

  // 5. Frequently Asked Questions with Rich Contextual Internal SEO Hrefs
  const faqs = [
    {
      question: 'What core technology services does BitWorks provide?',
      answer: (
        <>
          BitWorks specializes in enterprise-grade digital engineering across six core service areas: bespoke{' '}
          <Link href={getGeoLink('/services/custom-software-development')} className="text-[#0047AB] font-bold hover:underline">
            Custom Software Development
          </Link>
          , reactive{' '}
          <Link href={getGeoLink('/hire-next-js-developers')} className="text-[#0047AB] font-bold hover:underline">
            Next.js & React Web Applications
          </Link>
          , cross-platform{' '}
          <Link href={getGeoLink('/hire-cross-platform-mobile-app-developers')} className="text-[#0047AB] font-bold hover:underline">
            Mobile App Development (Flutter / React Native)
          </Link>
          , high-throughput{' '}
          <Link href={getGeoLink('/services/custom-api-development')} className="text-[#0047AB] font-bold hover:underline">
            API & Microservices Architecture
          </Link>
          , and automated{' '}
          <Link href={getGeoLink('/services/workflow-automation')} className="text-[#0047AB] font-bold hover:underline">
            AI & Business Automation Systems
          </Link>
          . Every solution is engineered for sub-second performance, strict data compliance, and verifiable commercial ROI.
        </>
      ),
    },
    {
      question: 'Can I hire dedicated engineers or complete product squads for our projects?',
      answer: (
        <>
          Yes. Through our flexible engagement models, you can hire dedicated individual senior specialists—such as{' '}
          <Link href={getGeoLink('/hire-react-developers')} className="text-[#0047AB] font-bold hover:underline">
            React Developers
          </Link>
          ,{' '}
          <Link href={getGeoLink('/hire-python-developers')} className="text-[#0047AB] font-bold hover:underline">
            Python & AI Engineers
          </Link>
          , or{' '}
          <Link href={getGeoLink('/hire-aws-devops-engineers')} className="text-[#0047AB] font-bold hover:underline">
            AWS DevOps Specialists
          </Link>
          —or onboard complete agile squads via our{' '}
          <Link href={getGeoLink('/hire-agile-developers')} className="text-[#0047AB] font-bold hover:underline">
            Dedicated Engineering Squads
          </Link>
          . Our vetted developers integrate directly into your internal Jira, GitHub, and daily standups within 48 hours.
        </>
      ),
    },
    {
      question: 'How does BitWorks ensure code quality, intellectual property, and data security?',
      answer: (
        <>
          We operate under zero-trust engineering standards. You retain 100% exclusive intellectual property (IP) and copyright ownership over all source code, deployment scripts, and architecture assets. Our infrastructure adheres to bank-grade encryption, ISO 27001 readiness, and regional standards including GDPR in Europe and HIPAA in the US. You can review our security benchmarks in our{' '}
          <Link href={getGeoLink('/compliance')} className="text-[#0047AB] font-bold hover:underline">
            Security & Compliance Center
          </Link>
          .
        </>
      ),
    },
    {
      question: 'Can we review past software platforms BitWorks has built and shipped?',
      answer: (
        <>
          Absolutely. We maintain an extensive directory of delivered production systems on our{' '}
          <Link href={getGeoLink('/portfolio')} className="text-[#0047AB] font-bold hover:underline">
            Portfolio & Case Studies Directory
          </Link>
          . Explore flagship implementations including{' '}
          <Link href={getGeoLink('/portfolio/haoswipe-real-estate-mobile-app')} className="text-[#0047AB] font-bold hover:underline">
            HaoSwipe Real Estate Mobile App
          </Link>
          , enterprise banking platforms, and automated SACCO lending portals handling millions of dollars in monthly transaction volume.
        </>
      ),
    },
    {
      question: 'What timezones do your engineering squads support?',
      answer: (
        <>
          Our software engineering hubs provide full daily co-working overlap with clients across East Africa (EAT), Europe and the United Kingdom (GMT/BST), and North America (EST/PST). We maintain continuous communication through direct Slack channels, daily virtual standups, and bi-weekly sprint demos. Discover our dedicated regional hubs for the{' '}
          <Link href="/us/services" className="text-[#0047AB] font-bold hover:underline">
            United States
          </Link>{' '}
          and the{' '}
          <Link href="/uk/services" className="text-[#0047AB] font-bold hover:underline">
            United Kingdom
          </Link>
          .
        </>
      ),
    },
    {
      question: 'How do we kick off a new software project or consultation?',
      answer: (
        <>
          Getting started is rapid and straightforward. You can{' '}
          <button
            onClick={() => triggerModal('Project Discovery Kickoff')}
            className="text-[#0047AB] font-bold hover:underline cursor-pointer inline-flex items-center"
          >
            schedule a 30-minute technical discovery call
          </button>{' '}
          or send your project requirements directly via our{' '}
          <Link href={getGeoLink('/contact')} className="text-[#0047AB] font-bold hover:underline">
            Contact & Estimation Portal
          </Link>
          . We review your specifications under mutual NDA and deliver a detailed architectural proposal, technical milestone roadmap, and transparent quote within 24 to 48 hours.
        </>
      ),
    },
  ];

  const activeCategory = serviceCategories[activeServiceTab] || serviceCategories[0];
  const activeTech = techCategories[activeTechCategory] || techCategories[0];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836]">
      {/* ═══════════════════════════════════════
         1. Header Navigation
         ═══════════════════════════════════════ */}
      {region ? <GeoNavigation region={region} /> : <Navigation />}

      {/* ═══════════════════════════════════════
         2. Breadcrumbs (Clean Digiscorp Style on White)
         ═══════════════════════════════════════ */}
      <div className="bg-white pt-24 pb-3 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium" aria-label="Breadcrumb">
            <Link href={getGeoLink('/')} className="hover:text-slate-700 transition-colors">
              BitWorks
            </Link>
            <span>/</span>
            {region && (
              <>
                <Link href={getGeoLink('/')} className="hover:text-slate-700 transition-colors">
                  {countryLabel}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-slate-800 font-semibold">Services</span>
          </nav>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         3. Hero Section (Digiscorp Reference: White Canvas, Bold Uppercase Title, 2x2 Navy Stat Cards)
         ═══════════════════════════════════════ */}
      <section className="bg-white pt-8 pb-14 lg:pb-20 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Headline + Intro + CTA (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>Enterprise Digital Engineering & Consulting</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-[#081836] tracking-tight leading-[1.08] uppercase">
                Our Consulting and Technology Services
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                End-to-end digital engineering, bespoke software development, and AI solutions tailored to accelerate your business growth. We help forward-thinking companies ship scalable digital products with guaranteed velocity and zero technical debt.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => triggerModal('Services Overview Discovery')}
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold px-8 py-4 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>SCHEDULE A FREE CONSULTATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#services-catalog"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-4 rounded-lg transition-colors text-xs uppercase tracking-wider"
                >
                  <span>EXPLORE ALL SERVICES</span>
                </a>
              </div>
            </div>

            {/* Right: 2x2 Dark Navy Cards with Concentric Wave Texture & Gold Stats (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { value: COMPANY_STATS.projectsDelivered, label: 'Completed Production Systems' },
                { value: 'Top 3.5%', label: 'Vetted Senior Engineers' },
                { value: COMPANY_STATS.yearsOfExperience, label: 'Proven Delivery Track Record' },
                { value: '100%', label: 'In-House Engineers & IP Ownership' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden group hover:border-[#E5A83B]/60 transition-all duration-300 shadow-md min-h-[140px] flex flex-col justify-between"
                >
                  {/* Concentric Wave Arcs in Top Right */}
                  <svg
                    className="absolute -top-6 -right-6 w-36 h-36 opacity-25 text-blue-400 pointer-events-none group-hover:opacity-40 transition-opacity"
                    fill="none"
                    viewBox="0 0 100 100"
                  >
                    <circle cx="100" cy="0" r="30" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="100" cy="0" r="52" stroke="currentColor" strokeWidth="2" />
                    <circle cx="100" cy="0" r="75" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                    <circle cx="100" cy="0" r="98" stroke="currentColor" strokeWidth="1.5" />
                  </svg>

                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#E5A83B] mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-300 leading-snug font-normal relative z-10">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         4. Partner / Ecosystem Certifications Bar (White with Monochrome Logos)
         ═══════════════════════════════════════ */}
      <section className="bg-white py-8 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-80 hover:opacity-100 transition-opacity">
            <AwsPartnerLogo className="h-7 w-auto" />
            <GoogleCloudPartnerLogo className="h-7 w-auto" />
            <StripePartnerLogo className="h-7 w-auto" />
            <MicrosoftPartnerLogo className="h-7 w-auto" />
            <Iso27001Logo className="h-8 w-auto" />
            <GdprAuditLogo className="h-8 w-auto" />
            <Soc2Type2Logo className="h-8 w-auto" />
            <ClutchBadge className="h-8 w-auto" />
            <UpworkBadge className="h-8 w-auto" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         5. OUR SERVICES (Digiscorp Interactive Tab Component)
         ═══════════════════════════════════════ */}
      <section id="services-catalog" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-3">
              Our Services
            </h2>
            <p className="text-slate-600 max-w-2xl text-sm sm:text-base">
              Explore our full catalog of software development, cloud infrastructure, and AI engineering services tailored to your strategic milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Vertical Tab Buttons (4 cols) */}
            <div className="lg:col-span-4 space-y-2">
              {serviceCategories.map((cat, idx) => {
                const isActive = activeServiceTab === idx;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveServiceTab(idx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl transition-all flex items-center justify-between cursor-pointer border ${isActive
                      ? 'bg-[#081836] text-white border-[#081836] shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-100/80 border-slate-200 hover:border-slate-300'
                      }`}
                  >
                    <div>
                      <div className="text-xs font-black uppercase tracking-wider">{cat.name}</div>
                      <div
                        className={`text-[11px] mt-0.5 font-normal ${isActive ? 'text-slate-300' : 'text-slate-400'
                          }`}
                      >
                        {cat.badge}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 transition-transform ${isActive ? 'text-[#E5A83B] translate-x-1' : 'text-slate-400'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Active Service Content & Sub-Services Grid (8 cols) */}
            <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
              <div>
                <div className="inline-block px-3 py-1 rounded bg-blue-50 text-[#0047AB] text-xs font-bold uppercase tracking-wider mb-3">
                  {activeCategory.badge}
                </div>
                <h3 className="text-2xl font-black text-[#081836] uppercase tracking-tight mb-2">
                  {activeCategory.name}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {activeCategory.description}
                </p>
              </div>

              {/* Sub-services Grid (2x2) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {activeCategory.subServices.map((sub, sIdx) => (
                  <Link
                    key={sIdx}
                    href={sub.href}
                    title={sub.title}
                    className="p-5 rounded-xl border border-slate-200 hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between group bg-slate-50/50 hover:bg-white cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-200/70 text-slate-700">
                          {sub.badge}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#0047AB] group-hover:translate-x-1 transition-all" />
                      </div>
                      <h4 className="font-bold text-[#0047AB] group-hover:text-[#003A8A] text-sm sm:text-base leading-snug mb-2 transition-colors">
                        {sub.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {sub.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-2 border-t border-slate-100 flex items-center text-[11px] font-bold text-[#081836] uppercase tracking-wider group-hover:text-[#0047AB]">
                      <span>View Capability & Pricing →</span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Category Bottom CTA */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => triggerModal(`Service Discovery: ${activeCategory.name}`)}
                  className="px-6 py-3 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold rounded-lg text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                >
                  <span>{activeCategory.ctaText}</span>
                </button>
                <Link
                  href={getGeoLink(`/${activeCategory.ctaSlug}`)}
                  className="text-xs font-bold text-[#0047AB] hover:text-[#003A8A] flex items-center gap-1 group"
                >
                  <span>View Dedicated Talent Profile</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         6. TECH STACK: OUR EXPERTISE (Digiscorp Reference: Category Tabs across top + White Cards Grid)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Tech Stack: Our Expertise in Software Development
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Click on any technology stack below to view dedicated developer listings and hire verified engineering talent.
            </p>
          </div>

          {/* Category Tabs across Top */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 pb-4 border-b border-slate-200">
            {techCategories.map((cat, idx) => {
              const isActive = activeTechCategory === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTechCategory(idx)}
                  className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${isActive
                    ? 'bg-[#081836] text-white shadow-md'
                    : 'bg-[#F8FAFC] text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                    }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Grid Layout: Left Overview Card + Right 3x3 White Tech Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 bg-[#F8FAFC] p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase text-[#0047AB] block mb-2">
                  Category Overview
                </span>
                <h3 className="text-xl font-bold text-[#081836] mb-3">{activeTech.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {activeTech.description}
                </p>
                <div className="mb-6 pt-4 border-t border-slate-200">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block mb-2">
                    FRAMEWORKS & LIBS
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTech.frameworks.split(',').map((fw, fwIdx) => {
                      const fwClean = fw.trim();
                      const fwHref = getTechHireHref(fwClean, region);
                      if (fwHref) {
                        return (
                          <Link
                            key={fwIdx}
                            href={fwHref}
                            title={`Hire ${fwClean} Developers`}
                            className="inline-block px-2.5 py-1 rounded bg-white border border-slate-200 hover:bg-[#0047AB] hover:text-white text-slate-700 text-[11px] font-mono transition-colors shadow-2xs"
                          >
                            {fwClean}
                          </Link>
                        );
                      }
                      return (
                        <span key={fwIdx} className="inline-block px-2.5 py-1 rounded bg-white border border-slate-200 text-slate-700 text-[11px] font-mono">
                          {fwClean}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
              <Link
                href={regionPrefix ? `${regionPrefix}/${activeTech.categorySlug}` : `/${activeTech.categorySlug}`}
                title={`Hire Dedicated ${activeTech.name} Developers`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider transition-all hover:shadow-md"
              >
                <span>Hire {activeTech.name} Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {activeTech.techs.map((t, tIdx) => {
                  const href = regionPrefix ? `${regionPrefix}/${t.slug}` : `/${t.slug}`;
                  return (
                    <Link
                      key={tIdx}
                      href={href}
                      title={`Hire ${t.name} Developers`}
                      className="p-5 bg-white rounded-xl border border-slate-200 shadow-sm hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
                    >
                      <div>
                        <div className="font-black text-[#081836] group-hover:text-[#0047AB] text-base mb-1 transition-colors flex items-center justify-between">
                          <span>{t.name}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#0047AB] group-hover:translate-x-1 transition-transform" />
                        </div>
                        <div className="text-[11px] text-slate-500 font-medium">{t.role}</div>
                      </div>
                      <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center text-[10px] font-bold text-[#0047AB] uppercase tracking-wider group-hover:underline">
                        <span>Hire {t.name} Talent →</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         7. WHY CHOOSE US (White background with 6 Numbered Cards)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-3">
              Why Choose BitWorks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              We eliminate technical risks with proven engineering rigor, absolute IP transfer, transparent sprint tracking, and guaranteed velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUsCards.map((card, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] font-black text-sm flex items-center justify-center mb-4">
                    {card.num}
                  </div>
                  <h3 className="font-bold text-[#081836] text-lg uppercase tracking-tight mb-3">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         8. INDUSTRIES BITWORKS SERVES (Dark Navy Section #07162c)
         ═══════════════════════════════════════ */}
      <section className="py-20 bg-[#07162c] text-white border-b border-blue-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider block mb-1">
                Domain Specialization
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
                Industries BitWorks Serves
              </h2>
            </div>
            <Link
              href={getGeoLink('/industries')}
              className="px-6 py-3 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-all"
            >
              <span>EXPLORE ALL INDUSTRIES →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesList.map((ind, idx) => (
              <Link
                key={idx}
                href={getGeoLink(`/industries/${ind.slug}`)}
                title={`Software Solutions for ${ind.title}`}
                className="p-6 rounded-xl bg-[#0b1e38] border border-blue-900/50 hover:border-[#E5A83B]/80 hover:bg-[#0e2444] transition-all group flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#162D58] flex items-center justify-center">
                      {ind.icon}
                    </div>
                    <h3 className="font-bold text-white text-base group-hover:text-[#E5A83B] transition-colors">
                      {ind.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {ind.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-blue-900/40 flex items-center text-[11px] font-bold text-[#E5A83B] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  <span>View Industry Case Studies →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         9. TESTIMONIALS (Digiscorp Reference: Video Interview Thumbnails + Verified Review Cards)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Testimonials & Proven Impact
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Verified feedback from enterprise directors, startup founders, and technical leaders who scale their technology with BitWorks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Video Card 1 */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white shadow-md min-h-[280px] flex flex-col justify-between group p-6 sm:p-8">
              <div className="absolute inset-0 bg-gradient-to-t from-[#081836] via-[#081836]/70 to-transparent z-10" />
              <div className="relative z-20 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/20 backdrop-blur-sm text-white border border-white/20">
                  ENTERPRISE FINTECH CASE
                </span>
                <div className="flex items-center text-amber-400 text-xs">
                  {'★'.repeat(5)}
                </div>
              </div>
              <div className="relative z-20 my-6 flex justify-center">
                <div className="w-14 h-14 rounded-full bg-[#E5A83B] text-[#081836] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg cursor-pointer">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
              <div className="relative z-20">
                <div className="text-sm font-bold text-white mb-1">Arthur Darde</div>
                <div className="text-xs text-slate-300">
                  Chief Technology Officer, Pan-Africa Sacco & Payments Network
                </div>
              </div>
            </div>

            {/* Video Card 2 */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 text-white shadow-md min-h-[280px] flex flex-col justify-between group p-6 sm:p-8">
              <div className="absolute inset-0 bg-gradient-to-t from-[#081836] via-[#081836]/70 to-transparent z-10" />
              <div className="relative z-20 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/20 backdrop-blur-sm text-white border border-white/20">
                  REAL ESTATE PROPTECH CASE
                </span>
                <div className="flex items-center text-amber-400 text-xs">
                  {'★'.repeat(5)}
                </div>
              </div>
              <div className="relative z-20 my-6 flex justify-center">
                <div className="w-14 h-14 rounded-full bg-[#E5A83B] text-[#081836] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg cursor-pointer">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
              <div className="relative z-20">
                <div className="text-sm font-bold text-white mb-1">Sarah Jenkins</div>
                <div className="text-xs text-slate-300">
                  Head of Product, HaoSwipe Real Estate Platform
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         10. FREQUENTLY ASKED QUESTIONS (Rich SEO Internal Anchor Links)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0047AB] block mb-2">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-3">
              Everything You Need to Know About Our Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Explore answers on project kickoffs, contract terms, technology stacks, IP transfer, and engagement models.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/60 transition-colors"
                  >
                    <span className="font-bold text-[#081836] text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform ${isOpen ? 'bg-[#081836] text-white rotate-180' : 'bg-slate-100 text-slate-600'
                        }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-6 pb-6 pt-2 text-slate-600 text-sm leading-relaxed border-t border-slate-100 font-normal">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         11. TELL US ABOUT YOUR NEEDS (Interactive Lead Form & CTAs)
         ═══════════════════════════════════════ */}
      <section id="contact-form" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Headline & Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block">
                Start Your Project Today
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight leading-tight">
                Tell Us About Your Needs
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Connect with our senior engineering architects. We provide full NDA protection, free technical feasibility reviews, and transparent milestone estimates within 48 hours.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-3 text-sm text-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>hello@bitworkske.com</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-slate-700">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0047AB] flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <a href={`tel:${phoneTel}`} className="hover:text-[#0047AB] font-semibold">
                    {phoneDisplay} ({countryLabel} Office)
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Dark Navy Form Box (Exact Digiscorp Reference) */}
            <div className="lg:col-span-7 bg-[#07162c] rounded-2xl p-6 sm:p-10 text-white shadow-xl border border-blue-950">
              {formStatus === 'success' ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-black uppercase text-white">Message Received</h3>
                  <p className="text-slate-300 text-sm max-w-md mx-auto">
                    Thank you. A senior technology director will contact you within 24 hours under mutual NDA.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. David Miller"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="david@company.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder={phoneDisplay}
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Acme Health Corp"
                        className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      How Can We Help? *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly tell us about your software specifications, timeline, or required team size..."
                      className="w-full px-4 py-3 rounded-lg bg-[#0b1e38] border border-blue-900/60 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#E5A83B]"
                    />
                  </div>

                  <div className="flex items-center space-x-2 pt-1">
                    <input
                      type="checkbox"
                      id="services-nda-check"
                      checked={formData.nda}
                      onChange={(e) => setFormData({ ...formData, nda: e.target.checked })}
                      className="rounded text-[#E5A83B] focus:ring-0 bg-[#0b1e38] border-blue-900 cursor-pointer"
                    />
                    <label htmlFor="services-nda-check" className="text-xs text-slate-400 cursor-pointer">
                      Send me a mutual Non-Disclosure Agreement (NDA) before discovery.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full py-4 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider rounded-lg shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    {formStatus === 'submitting' ? 'Submitting...' : 'Send Message & Book Technical Review'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         12. Footer
         ═══════════════════════════════════════ */}
      <Footer />

      {/* Interactive HireModal */}
      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={modalContext}
      />
    </div>
  );
}
