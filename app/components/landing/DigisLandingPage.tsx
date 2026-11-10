'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  Zap,
  ShieldCheck,
  Star,
  Mail,
  ChevronRight,
  Lock,
  Code2,
  Cpu,
  Smartphone,
  Cloud,
  Play,
  Database,
  Layers,
  Sparkles,
  Server,
  Settings,
  TrendingUp,
  Users,
  Shield,
  Building,
  CheckCircle,
  ExternalLink,
  Phone,
  Clock,
  X,
} from 'lucide-react';
import Navigation from '../Navigation';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import { submitContactInquiry, DEFAULT_CONTACT_ERROR } from '@/lib/contact-client';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { getTechHireHref } from '../../utils/techHireLinks';
import {
  AwsPartnerLogo,
  GoogleCloudPartnerLogo,
  StripePartnerLogo,
  MicrosoftPartnerLogo,
  Iso27001Logo,
  GdprAuditLogo,
  Soc2Type2Logo,
  HubSpotLogo,
  BlaBlaCarLogo,
  RoomsterLogo,
  CloudflareLogo,
  ClutchBadge,
  GoodFirmsBadge,
  UpworkBadge,
} from '../icons/PartnerLogos';
import { CompanyMarquee, CertificationsMarquee } from '../ui/CompanyMarquee';

export interface DigisLandingPageProps {
  region?: 'uk' | 'us';
}

interface VideoTestimonialCase {
  id: string;
  badge: string;
  name: string;
  role: string;
  initial: string;
  avatarClass: string;
  quote: string;
  videoSrc: string;
}

const VIDEO_TESTIMONIALS: VideoTestimonialCase[] = [
  {
    id: 'arthur-darde',
    badge: 'VIDEO CASE STUDY',
    name: 'Arthur Darde',
    role: 'CTO at Otoqi Global',
    initial: 'O',
    avatarClass: 'bg-rose-600',
    quote:
      'BitWorks built our high-throughput payment routing platform from scratch. We scaled to 450,000 monthly transactions without a single downtime incident.',
    videoSrc: '/videos/testimonials/arthur-darde-otoqi-global.mp4',
  },
  {
    id: 'ian-dequeiroz',
    badge: 'VIDEO CASE STUDY',
    name: 'Ian deQueiroz',
    role: 'CEO at SENDY Logistics',
    initial: 'S',
    avatarClass: 'bg-emerald-600',
    quote:
      'Their engineering discipline and daily timezone alignment made them feel like an extension of our in-house London team.',
    videoSrc: '/videos/testimonials/ian-dequeiroz-sendy-logistics.mp4',
  },
];

export default function DigisLandingPage({ region }: DigisLandingPageProps) {
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [activeTechCategory, setActiveTechCategory] = useState(0);
  const [activeVideoCase, setActiveVideoCase] = useState<VideoTestimonialCase | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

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
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!activeVideoCase) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveVideoCase(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideoCase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormError('');
    const result = await submitContactInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      message: `[Homepage Lead - Region: ${region || 'Global'}] (Company: ${formData.company}) ${formData.message} (NDA requested: ${formData.nda})`,
    });
    if (result.ok) {
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', message: '', nda: false });
    } else {
      setFormError(result.error || DEFAULT_CONTACT_ERROR);
      setFormStatus('error');
    }
  };

  const regionPrefix = region ? `/${region}` : '';

  // Regional copy customizations
  const heroContent = {
    title:
      region === 'uk'
        ? 'AI-NATIVE OFFSHORE SOFTWARE DEVELOPMENT COMPANY'
        : region === 'us'
          ? 'AI-NATIVE OFFSHORE SOFTWARE DEVELOPMENT COMPANY'
          : 'AI-NATIVE OFFSHORE SOFTWARE DEVELOPMENT COMPANY',
    subtitle:
      region === 'uk'
        ? `Hire dedicated developers who ship ${COMPANY_STATS.deliveryVelocity} faster with AI. Certified AI-native software delivery by verified engineering squads with London timezone overlap and full GDPR compliance.`
        : region === 'us'
          ? `Hire dedicated developers who ship ${COMPANY_STATS.deliveryVelocity} faster with AI. Certified AI-native software delivery by verified engineering squads with daily EST/PST co-working overlap and US-standard MSAs.`
          : `Hire dedicated developers who ship ${COMPANY_STATS.deliveryVelocity} faster with AI. Certified AI-native software delivery by verified engineering squads with ${COMPANY_STATS.projectsDelivered} delivered systems.`,
    secondarySubtitle:
      'Accelerate time-to-market with specialized, top-tier engineering talent.',
    phone: region === 'uk' ? '+44 20 7946 0912' : region === 'us' ? '+254 707 615 535' : '+254 707 615 535',
    ctaBtn: 'SCHEDULE A CALL WITH AN EXPERT',
  };

  // Helper to generate geo-sensitive service links
  const getServiceLink = (slug: string) => {
    if (region === 'uk') return `/uk/services/${slug}`;
    if (region === 'us') return `/us/services/${slug}`;
    return `/services/${slug}`;
  };

  // 1. 8 Services matching Digiscorp exact layout
  const servicesList = [
    {
      id: 'ai-ml',
      title: 'AI & ML Development',
      icon: Sparkles,
      slug: 'data-analytics-ai',
      heading: 'AI Development Services & ML Solutions',
      tagline: 'Custom AI solutions, fine-tuned LLMs, and autonomous agentic workflows.',
      description1:
        'Transform your enterprise data into autonomous competitive advantages. We build custom RAG pipelines, fine-tuned domain LLM agents, and real-time predictive analytics models that integrate cleanly into your existing architecture.',
      description2:
        'Our certified AI architects ensure enterprise-grade security, deterministic outputs, and cost-efficient token routing across proprietary and open-source models.',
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
      title: 'Data & Cloud',
      icon: Cloud,
      slug: 'cloud-infrastructure-devops',
      heading: 'Data Warehousing & Cloud Engineering',
      tagline: 'Zero-trust AWS, Google Cloud, and Kubernetes infrastructure that auto-scales.',
      description1:
        'Eliminate system downtime and accelerate deployment velocity. Our certified cloud architects automate infrastructure as code (IaC), establish zero-trust VPC networks, and optimize cloud workloads to cut monthly bills by up to 35%.',
      description2:
        'From high-throughput real-time Kafka streams to Snowflake and BigQuery data lakes, we engineer unified data architectures that scale gracefully with your business.',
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
      title: 'Staff Augmentation',
      icon: Users,
      slug: 'staff-augmentation',
      heading: 'Dedicated Software Engineering Squads',
      tagline: 'Top 3.5% vetted senior software engineers ready to integrate in 48 hours.',
      description1:
        'Scale your internal engineering capacity without the friction and delay of conventional recruitment. We supply senior full-stack developers, software architects, and QA engineers who adapt to your Jira, GitHub, and daily standup rhythms.',
      description2:
        'Every engineer is strictly vetted for technical mastery, communication fluency, and timezone overlap with zero onboarding latency.',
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
      title: 'Transformation & Strategy',
      icon: TrendingUp,
      slug: 'transformation-strategy',
      heading: 'Enterprise Modernization & Technology Strategy',
      tagline: 'Modernize legacy codebases, eliminate technical debt, and plan future roadmaps.',
      description1:
        'We help forward-thinking organizations untangle monolithic legacy systems and transition to cloud-native microservices architectures with zero operational downtime or customer disruption.',
      description2:
        'We provide detailed architectural audits, modernization blueprints, and phased migration roadmaps that reduce operational risk and unlock cloud agility.',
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
      title: 'Custom Software Development',
      icon: Code2,
      slug: 'custom-software-development',
      heading: 'Bespoke Web & Enterprise Software Development',
      tagline: 'Bespoke web and enterprise systems engineered around unique operational workflows.',
      description1:
        'From high-load transaction ledgers to complex ERP platforms, we engineer tailor-made software solutions that deliver high reliability, strict data compliance, and full intellectual property ownership.',
      description2:
        'Using modern domain-driven design, clean architecture patterns, and strict automated testing, our codebases are built for longevity and extreme reliability.',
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
      title: 'Managed IT Services',
      icon: Server,
      slug: 'managed-it-services',
      heading: '24/7 Managed Infrastructure & SRE Operations',
      tagline: 'Proactive 24/7 systems monitoring, automated security patching, and SLA support.',
      description1:
        'Keep mission-critical platforms operating at peak performance with round-the-clock site reliability engineering (SRE). We provide real-time alerting, proactive vulnerability scanning, and guaranteed recovery time objectives (RTO).',
      description2:
        'Our tier-3 infrastructure engineers ensure high availability, load balancing, continuous data backups, and disaster recovery readiness across multi-region deployments.',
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
      title: 'Mobile App Engineering',
      icon: Smartphone,
      slug: 'mobile-app-development',
      heading: 'Native & Cross-Platform Mobile Applications',
      tagline: 'High-performance iOS, Android, and Flutter applications with offline-first sync.',
      description1:
        'Deliver fluid, responsive mobile experiences loved by end-users. We design and build native iOS/Android and cross-platform Flutter apps that feature biometrics, background push notifications, and offline-first database sync.',
      description2:
        'Engineered for top store ratings, battery efficiency, and rigorous security compliance across enterprise and consumer mobile use cases.',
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
      title: 'Core & Enterprise Systems',
      icon: Layers,
      slug: 'core-enterprise-systems',
      heading: 'Mission-Critical Enterprise Core Systems',
      tagline: 'High-concurrency banking ledgers, supply chain ERPs, and compliance-driven engines.',
      description1:
        'Enterprise operations demand flawless precision. We architect core transaction ledgers, distributed logistics engines, and automated clearing networks with strict ACID compliance, audit trails, and zero balance drift.',
      description2:
        'Trusted by regulated enterprises for bank-grade reliability, multi-party reconciliation, and rigorous compliance reporting.',
      subServices: [
        { name: 'Core Banking & Ledger Engines', href: getServiceLink('core-enterprise-systems') },
        { name: 'Supply Chain & Telematics Hubs', href: getServiceLink('core-enterprise-systems') },
        { name: 'Payment Gateway & Switch Integrations', href: getServiceLink('core-enterprise-systems') },
        { name: 'Automated Regulatory Reporting', href: `${regionPrefix}/compliance` },
      ],
      link: getServiceLink('core-enterprise-systems'),
    },
  ];

  // 2. Tech Stack categories matching Digiscorp layout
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

  const activeService = servicesList[activeServiceTab] || servicesList[0];
  const activeTech = techCategories[activeTechCategory] || techCategories[0];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836]">
      {/* ═══════════════════════════════════════
         1. Header Navigation
         ═══════════════════════════════════════ */}
      {region ? <GeoNavigation region={region} /> : <Navigation />}

      {/* ═══════════════════════════════════════
         2. Hero Section (Digiscorp Exact Reference: m-hero module-grey content-image)
         ═══════════════════════════════════════ */}
      <section className="pt-28 pb-12 sm:pb-16 bg-[#F8FAFC] border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Title, Subtitle, Bold Phrases, CTA Button, and Trust Stats Strip */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#081836] tracking-tight uppercase leading-[1.12] mb-5">
                {heroContent.title}
              </h1>

              <div className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4 max-w-2xl">
                <p>
                  {heroContent.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 mb-7">
                {heroContent.secondarySubtitle}
              </p>

              {/* Main Yellow/Amber CTA Button */}
              <div className="mb-8">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" />
                  <span>{heroContent.ctaBtn}</span>
                </a>
              </div>

              {/* Trust Metric Row Directly Under CTA Button (Digiscorp Reference) */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-slate-200">
                <div className="pr-4 sm:pr-6 border-r border-slate-300">
                  <div className="text-xl sm:text-2xl font-black text-[#081836] leading-none mb-1">
                    {COMPANY_STATS.projectsDelivered}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    {COMPANY_STATS.projectsDeliveredLabel}
                  </div>
                </div>

                <div className="pr-4 sm:pr-6 border-r border-slate-300">
                  <div className="text-xl sm:text-2xl font-black text-[#081836] leading-none mb-1">
                    {COMPANY_STATS.businessesServed}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    {COMPANY_STATS.businessesServedLabel}
                  </div>
                </div>

                <div className="pr-4 sm:pr-6 border-r border-slate-300">
                  <div className="text-xl sm:text-2xl font-black text-[#081836] leading-none mb-1">
                    {COMPANY_STATS.yearsOfExperience}
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    {COMPANY_STATS.yearsOfExperienceLabel}
                  </div>
                </div>

                <a
                  href="https://clutch.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 group hover:opacity-80 transition-opacity"
                >
                  <div className="w-7 h-7 rounded-full bg-[#081836] text-white flex items-center justify-center font-black text-xs">
                    C
                  </div>
                  <div>
                    <div className="flex items-center space-x-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 text-[#E5A83B] fill-current" />
                      ))}
                    </div>
                    <div className="text-[11px] font-bold text-[#081836]">
                      Rating {COMPANY_STATS.clientRating} <span className="font-normal text-slate-400">on Clutch</span>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Column: Isometric Software Developer Workstation Illustration (Digis Reference) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-lg p-6 bg-white/95 rounded-3xl border border-slate-200/90 shadow-xl">
                {/* Visual Top Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#0047AB] bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                    AI-NATIVE ARCHITECTURE & DELIVERY
                  </span>
                </div>

                {/* Developer Workspace Isometric SVG Graphic */}
                <div className="relative py-2">
                  <svg viewBox="0 0 400 240" className="w-full h-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Background Grid & Cloud Nodes */}
                    <path d="M40 180 L200 230 L360 180 L200 130 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
                    <circle cx="90" cy="80" r="18" fill="#EBF3FE" stroke="#3B82F6" strokeWidth="1.5" />
                    <path d="M82 80 L98 80 M90 72 L90 88" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" />
                    <text x="90" y="110" textAnchor="middle" fill="#0047AB" fontSize="8" fontWeight="bold" fontFamily="monospace">CLOUD API</text>

                    <circle cx="310" cy="80" r="18" fill="#FEF3C7" stroke="#E5A83B" strokeWidth="1.5" />
                    <path d="M304 80 L310 74 L316 80 L310 86 Z" fill="#E5A83B" />
                    <text x="310" y="110" textAnchor="middle" fill="#92400E" fontSize="8" fontWeight="bold" fontFamily="monospace">AI AGENTS</text>

                    {/* Central Workstation / Developer Silhouette with Screens */}
                    <rect x="140" y="50" width="120" height="70" rx="6" fill="#081836" stroke="#1E293B" strokeWidth="2" />
                    <rect x="146" y="56" width="108" height="58" rx="3" fill="#0F172A" />
                    {/* Code Lines on Screen */}
                    <line x1="154" y1="68" x2="190" y2="68" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
                    <line x1="154" y1="76" x2="235" y2="76" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" />
                    <line x1="162" y1="84" x2="210" y2="84" stroke="#F472B6" strokeWidth="2" strokeLinecap="round" />
                    <line x1="162" y1="92" x2="228" y2="92" stroke="#E5A83B" strokeWidth="2" strokeLinecap="round" />
                    <line x1="154" y1="100" x2="185" y2="100" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

                    {/* Monitor Stand & Desk */}
                    <path d="M195 120 L205 120 L208 140 L192 140 Z" fill="#64748B" />
                    <rect x="175" y="140" width="50" height="4" rx="2" fill="#475569" />

                    {/* Left & Right Peripheral Monitors */}
                    <rect x="90" y="95" width="45" height="35" rx="3" fill="#1E293B" stroke="#334155" />
                    <line x1="96" y1="105" x2="125" y2="105" stroke="#38BDF8" strokeWidth="1.5" />
                    <line x1="96" y1="112" x2="120" y2="112" stroke="#38BDF8" strokeWidth="1.5" />
                    <line x1="96" y1="119" x2="115" y2="119" stroke="#E5A83B" strokeWidth="1.5" />

                    <rect x="265" y="95" width="45" height="35" rx="3" fill="#1E293B" stroke="#334155" />
                    <circle cx="280" cy="112" r="6" stroke="#4ADE80" strokeWidth="1.5" fill="none" />
                    <line x1="292" y1="105" x2="304" y2="105" stroke="#94A3B8" strokeWidth="1.5" />
                    <line x1="292" y1="112" x2="302" y2="112" stroke="#94A3B8" strokeWidth="1.5" />

                    {/* Connection Lines linking monitors to nodes */}
                    <path d="M108 80 L140 70" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path d="M292 80 L260 70" stroke="#E5A83B" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path d="M200 130 L200 160" stroke="#64748B" strokeWidth="1.5" />

                    {/* Developer Seat Silhouette */}
                    <circle cx="200" cy="170" r="14" fill="#081836" />
                    <path d="M178 205 C178 188 188 184 200 184 C212 184 222 188 222 205 Z" fill="#081836" />
                  </svg>
                </div>

                {/* Bottom Architecture Callouts */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100 text-center">
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono block">VELOCITY</span>
                    <span className="text-xs font-black text-emerald-600">{COMPANY_STATS.deliveryVelocity} Faster</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono block">UPTIME SLA</span>
                    <span className="text-xs font-black text-[#081836]">{COMPANY_STATS.uptimeSLA}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <span className="text-[10px] text-slate-500 font-mono block">SECURITY</span>
                    <span className="text-xs font-black text-emerald-600">ISO 27001</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Logo Ticker / Creative Marquee of Trusted Brands */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <div className="text-center mb-5">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                Trusted by Forward-Thinking Enterprises &amp; Fast-Scaling Startups
              </span>
            </div>
            <CompanyMarquee speed="normal" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         3. Mid-Hero Callout: Accelerate Digital Growth (Digiscorp Exact Reference: m-additional-blocks)
         ═══════════════════════════════════════ */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            <div className="max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-black text-[#081836] uppercase tracking-tight">
                Accelerate Your Digital Growth with Our Dedicated Development Teams
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                Start your digital transformation with BitWorks. Our <strong className="text-[#081836]">software engineering staffing</strong> and <strong className="text-[#081836]">dedicated software development</strong> solutions drive business growth and help you seize new market opportunities with cutting-edge software solutions.
              </p>
            </div>
            <a
              href="#contact-form"
              className="px-7 py-3.5 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider whitespace-nowrap shadow-md transition-all hover:scale-105 flex-shrink-0"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         4. OUR SERVICES (Digiscorp Exact Reference: 8 Vertical Pill Tabs on Left + Rich Right Detail)
         ═══════════════════════════════════════ */}
      <section id="services" className="py-16 sm:py-24 bg-white border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-3">
              Our Services
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: 8 Vertical Service Pill Buttons with Icons */}
            <div className="lg:col-span-5 space-y-2.5">
              {servicesList.map((srv, idx) => {
                const isActive = activeServiceTab === idx;
                const SrvIcon = srv.icon;
                return (
                  <button
                    key={srv.id}
                    onClick={() => setActiveServiceTab(idx)}
                    className={`w-full text-left p-4 sm:p-4.5 rounded-xl transition-all flex items-center justify-between group ${isActive
                      ? 'bg-[#081836] text-white font-extrabold shadow-lg border-l-4 border-l-[#E5A83B]'
                      : 'bg-[#F8FAFC] hover:bg-slate-100 text-[#081836] border border-slate-200/80 font-bold'
                      }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${isActive ? 'bg-white/10 text-[#E5A83B]' : 'bg-slate-200/70 text-slate-700'
                          }`}
                      >
                        <SrvIcon className="w-4 h-4" />
                      </div>
                      <span className="text-sm sm:text-base">{srv.title}</span>
                    </div>
                    <ChevronRight
                      className={`w-5 h-5 flex-shrink-0 transition-transform ${isActive ? 'rotate-90 text-[#E5A83B]' : 'text-slate-400 group-hover:translate-x-1'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Service Detail Panel (Digiscorp Reference) */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm relative">
              <h3 className="text-xl sm:text-2xl font-black text-[#081836] mb-2">
                {activeService.heading}
              </h3>
              <p className="text-xs sm:text-sm text-[#0047AB] font-bold mb-5">
                {activeService.tagline}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {activeService.description1}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-7">
                {activeService.description2}
              </p>

              {/* Sub-services list with blue links and arrows (Digiscorp exact style) */}
              <div className="border-t border-slate-200 pt-6 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.subServices.map((sub, sIdx) => (
                    <Link
                      key={sIdx}
                      href={sub.href}
                      className="flex items-center justify-between p-3 rounded-lg bg-white border border-slate-200 hover:border-[#0047AB] text-xs font-semibold text-[#0047AB] hover:underline transition-colors group"
                    >
                      <span>{sub.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0047AB] group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href={activeService.link}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#contact-form"
                  className="text-xs font-bold text-[#0047AB] hover:underline"
                >
                  Schedule Engineering Discovery →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Wireframe Contour Watermark on Right Edge */}
        <div className="absolute right-0 bottom-0 pointer-events-none opacity-20 translate-x-12 translate-y-12">
          <svg width="400" height="300" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 250 C100 200, 200 300, 300 220 C350 180, 380 210, 400 200" stroke="#0047AB" strokeWidth="1.5" />
            <path d="M20 270 C120 220, 220 320, 320 240 C370 200, 390 230, 420 220" stroke="#0047AB" strokeWidth="1.5" />
            <path d="M40 290 C140 240, 240 340, 340 260 C390 220, 400 250, 440 240" stroke="#0047AB" strokeWidth="1.5" />
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         5. PARTNERSHIP & CERTIFICATIONS (Digiscorp Reference: m-about module-grey with Amber VIEW ALL button)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#081836] uppercase tracking-tight">
              Partnership & Certifications
            </h2>
            <a
              href="#contact-form"
              className="px-6 py-2.5 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider self-start md:self-auto shadow-sm transition-transform hover:scale-105"
            >
              View All
            </a>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-3xl mb-10 leading-relaxed">
            Partnership is a critical catalyst for driving growth and transformation, bringing together shared expertise, resources, and vision to achieve goals that no single entity could accomplish alone.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-[#0047AB] transition-colors min-h-[105px]">
              <AwsPartnerLogo className="h-8 w-auto mb-1.5" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Select Tier Partner</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-[#0047AB] transition-colors min-h-[105px]">
              <GoogleCloudPartnerLogo className="h-8 w-auto mb-1.5" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Build Partner</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-[#0047AB] transition-colors min-h-[105px]">
              <StripePartnerLogo className="h-7 w-auto mb-1.5" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Verified Partner</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-[#0047AB] transition-colors min-h-[105px]">
              <MicrosoftPartnerLogo className="h-8 w-auto mb-1.5" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Solutions Partner</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-[#0047AB] transition-colors min-h-[105px]">
              <Iso27001Logo className="h-9 w-auto mb-1" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">InfoSec Certified</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-[#0047AB] transition-colors min-h-[105px]">
              <GdprAuditLogo className="h-9 w-auto mb-1" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Privacy Audited</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         6. CASES (Digiscorp Exact Reference: Centered title, Prime Project Dashboard + 3-column subgrid)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Cases
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              We help our clients achieve their business goals by providing custom software development services.
            </p>
          </div>

          {/* Featured / Prime Project Showcase (Real Production Screenshot inside Browser Frame) */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-3xl p-6 sm:p-10 mb-8 shadow-sm">
            {/* Top Browser Frame Chrome */}
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden mb-6">
              <div className="px-4 py-2.5 bg-slate-100/80 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[11px] font-mono text-slate-500 bg-white px-3 py-0.5 rounded border border-slate-200">
                  app.pentaosacco.com/dashboard/analytics
                </div>
                <div className="w-8" />
              </div>

              {/* Real Project Image inside Browser Mockup */}
              <div className="relative w-full h-[280px] sm:h-[400px] lg:h-[480px] bg-slate-900 overflow-hidden group">
                <Image
                  src="/images/penta-o sacco mobile app.svg"
                  alt="Penta-O SACCO Management & Core Banking Platform"
                  fill
                  className="object-cover object-top group-hover:scale-[1.01] transition-transform duration-700"
                  priority
                  sizes="(min-width: 1024px) 1200px, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081836]/80 via-[#081836]/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3 z-10">
                  <div className="flex items-center space-x-3 bg-white/95 backdrop-blur-md px-4 py-2 rounded-xl border border-white/40 shadow-lg">
                    <div className="w-8 h-8 rounded-lg bg-[#14b8a6] text-white flex items-center justify-center font-black text-xs">
                      PO
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-black text-[#081836]">Penta-O SACCO Core Banking Platform</div>
                      <div className="text-[10px] text-slate-500">Full-Stack Digital Mobile Banking, Automated Loans & Ledger Sync</div>
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black tracking-wide shadow-md backdrop-blur-md">
                    LIVE IN PRODUCTION • 100% PAPERLESS
                  </span>
                </div>
              </div>
            </div>

            {/* Real Project Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase font-mono">RECORD DIGITIZATION</div>
                <div className="text-xl sm:text-2xl font-black text-[#081836]">100%</div>
                <div className="text-xs font-bold text-emerald-600 mt-1">Paper Records Eliminated</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase font-mono">LOAN PROCESSING TIME</div>
                <div className="text-xl sm:text-2xl font-black text-[#0047AB]">-90%</div>
                <div className="text-xs font-bold text-emerald-600 mt-1">Instant Automated Underwriting</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase font-mono">MEMBER FINANCIAL ACCESS</div>
                <div className="text-xl sm:text-2xl font-black text-[#E5A83B]">24/7/365</div>
                <div className="text-xs font-bold text-emerald-600 mt-1">Real-Time Mobile Balance Sync</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase font-mono">USER RBAC TIERS</div>
                <div className="text-xl sm:text-2xl font-black text-emerald-600">4 Roles</div>
                <div className="text-xs font-bold text-slate-500 mt-1">Super Admin, Admin, Member, Staff</div>
              </div>
            </div>

            {/* Bottom bar of featured card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-slate-200 gap-3">
              <div>
                <div className="text-sm sm:text-base font-black text-[#081836]">
                  Penta-O SACCO — Comprehensive Core Banking & Mobile Platform
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  A modern, full-featured digital platform replacing manual paper-based processes with automated loan underwriting, savings tracking, and instant M-Pesa ledger sync.
                </p>
              </div>
              <Link
                href="/portfolio/pentao-sacco"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0047AB] hover:bg-[#003A8A] text-white text-xs font-bold whitespace-nowrap transition-colors self-start sm:self-center"
              >
                <span>READ CASE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 3 Secondary Project Cards in a 3-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* Card 1: HaoSwipe Real Estate */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#0047AB] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-slate-900 border border-slate-200">
                  <Image
                    src="/images/marketing-ui-spotlight.png"
                    alt="HaoSwipe: Elite Real Estate Discovery Platform"
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 bg-[#081836]/90 backdrop-blur-md text-[#E5A83B] text-[10px] font-black uppercase tracking-wider rounded-md border border-white/10">
                      PropTech • Kenya
                    </span>
                  </div>
                </div>
                <h4 className="text-base font-bold text-[#081836] mb-1.5 group-hover:text-[#0047AB] transition-colors">
                  HaoSwipe: Elite Real Estate Discovery Platform
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  A premium, highly interactive mobile application redefining luxury property discovery in Kenya with 60FPS bespoke cinematic tours, verified agent chat, and instant M-Pesa deposits.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-600">60 FPS Native Tours</span>
                <Link href="/portfolio/haoswipe-real-estate" className="text-xs font-bold text-[#0047AB] group-hover:underline flex items-center gap-1">
                  <span>READ CASE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 2: MediConsult Healthcare Platform */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#0047AB] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-slate-900 border border-slate-200">
                  <Image
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
                    alt="MediConsult: Digital Healthcare Booking Engine"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 bg-[#081836]/90 backdrop-blur-md text-[#00C896] text-[10px] font-black uppercase tracking-wider rounded-md border border-white/10">
                      HealthTech • Telehealth
                    </span>
                  </div>
                </div>
                <h4 className="text-base font-bold text-[#081836] mb-1.5 group-hover:text-[#0047AB] transition-colors">
                  MediConsult: Digital Healthcare Booking Engine
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Comprehensive clinic scheduling, automated SMS reminders, and integrated payment gateways reducing missed appointments by 60% and doubling online patient bookings.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-600">+200% Online Bookings</span>
                <Link href="/portfolio/mediconsult" className="text-xs font-bold text-[#0047AB] group-hover:underline flex items-center gap-1">
                  <span>READ CASE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 3: AgriTech Analytics Dashboard */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#0047AB] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-slate-900 border border-slate-200">
                  <Image
                    src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800"
                    alt="AgriTech Analytics: Supply Chain & Yield Forecasting"
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 bg-[#081836]/90 backdrop-blur-md text-[#4ADE80] text-[10px] font-black uppercase tracking-wider rounded-md border border-white/10">
                      AgriTech • Predictive AI
                    </span>
                  </div>
                </div>
                <h4 className="text-base font-bold text-[#081836] mb-1.5 group-hover:text-[#0047AB] transition-colors">
                  AgriTech Analytics: Supply Chain & Yield Forecasting
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Real-time supply chain monitoring, machine learning yield predictions, and weather data integration delivering 50% post-harvest waste reduction across regional farm supply chains.
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-600">50% Waste Reduction</span>
                <Link href="/portfolio/agritech-analytics" className="text-xs font-bold text-[#0047AB] group-hover:underline flex items-center gap-1">
                  <span>READ CASE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Centered Yellow/Amber CTA Button (Digiscorp Reference) */}
          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider shadow-md transition-all hover:scale-105"
            >
              <span>See All Cases</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         7. ABOUT BITWORKS & WHY CHOOSE US (Digiscorp Exact Reference: Deep Navy #081836)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: About BitWorks (6 equal rectangular metric cards: 2 cols x 3 rows) */}
            <div className="lg:col-span-6">
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-8">
                About BitWorks
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">
                    {COMPANY_STATS.projectsDelivered}
                  </div>
                  <div className="text-xs font-bold uppercase text-white mb-1">
                    {COMPANY_STATS.projectsDeliveredLabel}
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Production-grade software architectures, mobile apps, and cloud systems delivered.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">Top 3.5%</div>
                  <div className="text-xs font-bold uppercase text-white mb-1">talent selection</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Only top specialists pass our comprehensive 4-stage technical vetting.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">100%</div>
                  <div className="text-xs font-bold uppercase text-white mb-1">code ownership</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Strict NDA execution and complete source code and IP transfer upon sign-off.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">Dedicated</div>
                  <div className="text-xs font-bold uppercase text-white mb-1">squads</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Custom product teams assembled around your exact technical stack.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">0 Friction</div>
                  <div className="text-xs font-bold uppercase text-white mb-1">timezone overlap</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Scheduled daily overlap with London (GMT), New York (EST), and SF (PST).
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
                  <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">Flexible</div>
                  <div className="text-xs font-bold uppercase text-white mb-1">engagement</div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Dedicated product squads, staff augmentation, or fixed-scope milestones.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Why Choose Us (3 taller stacked cards with Blue Square Badge on Left) */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-8">
                Why Choose Us
              </h2>

              <div className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#E5A83B]/40 transition-colors flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-[#0047AB] flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">Smart Outsourcing Automation</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    We don’t just write code; we accelerate standard development cycles by 40% utilizing internal code generators, automated test harnesses, and modern AI-augmented sprint workflows.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#E5A83B]/40 transition-colors flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-[#0047AB] flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">Deep Domain Expertise</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Every project is overseen by principal architects with over 10+ years of enterprise experience in FinTech transaction rails, HIPAA telehealth, logistics telematics, and high-concurrency systems.
                  </p>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#E5A83B]/40 transition-colors flex items-start space-x-4">
                <div className="w-10 h-10 rounded-lg bg-[#0047AB] flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">Guaranteed Continuity & SLAs</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Backed by enterprise Service Level Agreements (SLAs) with 24/7/365 on-call emergency response, continuous security patching, and zero single points of failure.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Awards & Badges Continuous Marquee across Bottom of Dark Section */}
          <div className="mt-16 pt-10 border-t border-white/10">
            <div className="text-center mb-6">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Enterprise Accreditations &amp; Global Certifications
              </span>
            </div>
            <CertificationsMarquee variant="dark" speed="normal" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         8. CERTIFIED BANNER: WE DIDN'T JUST ADD AI TO OUR PITCH DECK. WE GOT CERTIFIED
         ═══════════════════════════════════════ */}
      <section className="py-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-[#F8FAFC] border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-8">
              {/* Official Terracotta / Scalloped Circular Stamp Seal (Digiscorp Reference) */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#E08A68]/15 border-4 border-[#C86D4B] flex items-center justify-center text-center p-3 flex-shrink-0 shadow-md">
                <span className="text-[10px] sm:text-[11px] font-black uppercase text-[#8A3B1C] leading-tight tracking-wider">
                  OFFICIAL<br />
                  <span className="text-xs sm:text-sm font-extrabold text-[#732B0F]">CERTIFIED</span><br />
                  AI PARTNER
                </span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#081836] uppercase tracking-tight mb-2 text-center sm:text-left">
                  We didn&apos;t just add AI to our pitch deck. We got certified
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl text-center sm:text-left">
                  At BitWorks, we believe that true innovation requires more than just adoption — it demands mastery. That&apos;s why our software architects and engineers undergo rigorous certification in AI-native engineering, automated code verification, and secure cloud model deployments.
                </p>
              </div>
            </div>
            <a
              href="#contact-form"
              className="px-6 py-3.5 rounded-lg bg-[#081836] hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider whitespace-nowrap flex-shrink-0"
            >
              Verify Certifications
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         9. TECH STACK: OUR EXPERTISE (Digiscorp Reference: Category Tabs across top + White Cards Grid)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Tech Stack: Our Expertise in Software Development
            </h2>
          </div>

          {/* Category Tabs across Top (Digiscorp Style) */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 pb-4 border-b border-slate-200">
            {techCategories.map((cat, idx) => {
              const isActive = activeTechCategory === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTechCategory(idx)}
                  className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${isActive
                    ? 'bg-[#081836] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                    }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>

          {/* Grid Layout: Left Overview Card + Right 3x3 White Tech Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase text-[#0047AB] block mb-2">
                  Category Overview
                </span>
                <h3 className="text-xl font-bold text-[#081836] mb-3">{activeTech.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {activeTech.description}
                </p>
                <div className="mb-6 pt-4 border-t border-slate-100">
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
                            className="inline-block px-2.5 py-1 rounded bg-slate-100 hover:bg-[#0047AB] hover:text-white text-slate-700 text-[11px] font-mono transition-colors"
                          >
                            {fwClean}
                          </Link>
                        );
                      }
                      return (
                        <span key={fwIdx} className="inline-block px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-[11px] font-mono">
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
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider transition-all hover:shadow-md"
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

        {/* Decorative Wireframe Watermark */}
        <div className="absolute right-0 bottom-0 pointer-events-none opacity-20 translate-x-10 translate-y-10">
          <svg width="350" height="250" viewBox="0 0 350 250" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 200 C80 150, 160 220, 240 180 C290 150, 330 190, 350 170" stroke="#0047AB" strokeWidth="1.5" />
            <path d="M20 220 C100 170, 180 240, 260 200 C310 170, 340 200, 370 190" stroke="#0047AB" strokeWidth="1.5" />
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         10. TESTIMONIALS (Digiscorp Exact Reference: 2 Video Interview Cards + 3 Clutch Review Cards)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Testimonials
            </h2>
          </div>

          {/* 2 Large Video Case Cards Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {VIDEO_TESTIMONIALS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveVideoCase(item)}
                aria-label={`Play video case study from ${item.name}, ${item.role}`}
                className="relative rounded-3xl overflow-hidden bg-slate-900 text-white text-left shadow-lg min-h-[300px] sm:min-h-[330px] flex flex-col justify-between group p-6 sm:p-8 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0047AB]"
              >
                {/* Live muted video backdrop (mounted client-side to prevent extension attribute hydration mismatch) */}
                {isHydrated && (
                  <video
                    src={item.videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-500 opacity-75 group-hover:opacity-90"
                  />
                )}

                {/* Dark gradient scrim preserving card text legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#081836] via-[#081836]/80 to-[#081836]/20 z-10" />

                {/* Top Tag */}
                <div className="relative z-20 flex items-center justify-between w-full">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#081836]/75 backdrop-blur-sm text-white border border-white/25">
                    {item.badge}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="relative z-20 flex-1 flex items-center justify-center my-4 w-full">
                  <div className="w-16 h-16 rounded-full bg-[#081836]/90 border-2 border-white/70 text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0047AB] transition-all shadow-2xl">
                    <Play className="w-6 h-6 fill-white ml-1 text-white" />
                  </div>
                </div>

                {/* Bottom Client Badge & Quote */}
                <div className="relative z-20 min-h-[108px] flex flex-col justify-end">
                  <div className="flex items-center space-x-3 mb-2">
                    <div
                      className={`w-8 h-8 rounded-full ${item.avatarClass} text-white flex items-center justify-center font-black text-xs`}
                    >
                      {item.initial}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{item.name}</div>
                      <div className="text-[11px] text-slate-300">{item.role}</div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Interactive Video Case Study Modal */}
          {isHydrated &&
            activeVideoCase &&
            createPortal(
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${activeVideoCase.name} video testimonial`}
                onClick={() => setActiveVideoCase(null)}
                className="fixed inset-0 z-[9999] bg-[#081836]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#081836] border border-white/15 shadow-2xl text-white"
                >
                  <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-9 h-9 rounded-full ${activeVideoCase.avatarClass} text-white flex items-center justify-center font-black text-sm`}
                      >
                        {activeVideoCase.initial}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{activeVideoCase.name}</div>
                        <div className="text-xs text-slate-300">{activeVideoCase.role}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveVideoCase(null)}
                      aria-label="Close video player"
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  <div className="aspect-video w-full bg-black">
                    <video
                      key={activeVideoCase.id}
                      src={activeVideoCase.videoSrc}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="px-5 py-4 bg-[#081836] border-t border-white/10">
                    <p className="text-xs sm:text-sm text-slate-200 italic">
                      &ldquo;{activeVideoCase.quote}&rdquo;
                    </p>
                  </div>
                </div>
              </div>,
              document.body
            )}

          {/* 3 Clutch Reviews below (Digiscorp Exact Reference: 3-column cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#E5A83B] fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#081836]">Clutch 5.0</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-4">
                  &ldquo;BitWorks took over our core ledger architecture and cut our transaction latency by 75%. Their speed and engineering quality are exceptional.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <div className="text-xs font-bold text-[#081836]">James Mwangi</div>
                <div className="text-[11px] text-slate-500">CTO, FinTech Payments</div>
              </div>
            </div>

            <div className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#E5A83B] fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#081836]">Clutch 5.0</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-4">
                  &ldquo;The mobile app they engineered for our fleet operators works flawlessly even in remote regions with spotty cellular coverage.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <div className="text-xs font-bold text-[#081836]">Samuel Kiprop</div>
                <div className="text-[11px] text-slate-500">Operations Director, Global Cargo</div>
              </div>
            </div>

            <div className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#E5A83B] fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#081836]">Clutch 5.0</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-4">
                  &ldquo;They helped us navigate complex healthcare compliance rules and delivered a rock-solid telehealth consultation platform.&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <div className="text-xs font-bold text-[#081836]">Dr. Arthur Campbell</div>
                <div className="text-[11px] text-slate-500">Medical Director, Telehealth Corp</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         11. TELL US ABOUT YOUR PROJECT (Digiscorp Reference: White header with hotline bullets + Dark Navy Form #081836)
         ═══════════════════════════════════════ */}
      <section id="contact-form" className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header row on clean white background: Left heading, Right trust bullets (Exact Digiscorp layout) */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-8 border-b border-slate-200">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
                Tell us about your project
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Drop us a line and get a response within 2 hours.
              </p>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#0047AB]" />
                <span><strong>Direct Line:</strong> {heroContent.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#E5A83B]" />
                <span><strong>Rapid Turnaround:</strong> NDA & estimate within 24 hours</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span><strong>Strict Confidentiality:</strong> ISO 27001 verified</span>
              </div>
            </div>
          </div>

          {/* Dark Navy Form Container (#081836) */}
          <form onSubmit={handleSubmit} className="bg-[#081836] text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. David Morrison"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Business Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="david@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder={heroContent.phone}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Acme FinTech Corp"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Project Scope & Requirements *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Tell us about your project, timeline, and tech stack..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
              />
            </div>

            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="nda-checkbox"
                checked={formData.nda}
                onChange={(e) => setFormData({ ...formData, nda: e.target.checked })}
                className="w-4 h-4 rounded text-[#E5A83B] focus:ring-[#E5A83B] bg-white/10 border-white/20"
              />
              <label htmlFor="nda-checkbox" className="text-xs text-slate-300 flex items-center space-x-1.5 cursor-pointer">
                <Lock className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>I would like a Non-Disclosure Agreement (NDA) executed before sharing project specs</span>
              </label>
            </div>

            {formStatus === 'success' && (
              <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500 text-emerald-300 text-sm font-semibold text-center">
                Thank you! Your project request has been submitted. A senior solutions architect will contact you within 24 hours.
              </div>
            )}

            {formStatus === 'error' && (
              <div className="p-4 rounded-xl bg-rose-500/20 border border-rose-500 text-rose-300 text-sm font-semibold text-center">
                {formError || DEFAULT_CONTACT_ERROR}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full sm:w-auto px-10 py-4 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
              >
                {formStatus === 'submitting' ? 'Submitting...' : 'Send Request'}
              </button>
              <span className="text-[11px] text-slate-400">
                🔒 We respect your privacy. All inquiries are covered under a mutual NDA.
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         12. Footer
         ═══════════════════════════════════════ */}
      <Footer />
    </div>
  );
}
