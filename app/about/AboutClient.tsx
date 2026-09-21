'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  Heart,
  Users,
  Award,
  Clock,
  CheckCircle2,
  ArrowRight,
  Linkedin,
  Twitter,
  Github,
  TrendingUp,
  ShieldCheck,
  Zap,
  Code2,
  Cpu,
  Globe,
  Sparkles,
  Calendar,
  Lock,
  Building2,
  Check,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { useHydration } from '../hooks/useHydration';
import { COMPANY_STATS } from '../../lib/company-stats';
import {
  AwsPartnerLogo,
  GoogleCloudPartnerLogo,
  StripePartnerLogo,
  MicrosoftPartnerLogo,
  Iso27001Logo,
  GdprAuditLogo,
  Soc2Type2Logo,
  ClutchBadge,
  UpworkBadge,
} from '../components/icons/PartnerLogos';
import HireModal, { HireModalContext } from '../components/programmatic/HireModal';

export default function AboutClient() {
  const isHydrated = useHydration();

  // HireModal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: 'Consult with Our Engineering Leadership',
    category: 'General About Consultation',
    defaultService: 'Custom Software Development',
  });

  const triggerModal = (title: string) => {
    setModalContext({
      title,
      defaultService: 'Custom Software Development',
      category: 'About Leadership Consultation',
    });
    setModalOpen(true);
  };

  // 1. Core Engineering Pillars
  const engineeringPillars = [
    {
      number: '01',
      title: 'Architectural Rigor & Zero Debt',
      description:
        'We engineer maintainable, modular software using domain-driven design, clean microservices, and strict automated testing suites. We don’t cut corners; our codebases are built to scale effortlessly from MVP to millions of concurrent sessions.',
      icon: <Code2 className="w-5 h-5 text-[#0047AB]" />,
    },
    {
      number: '02',
      title: '100% IP & Code Ownership',
      description:
        'You retain complete, unencumbered ownership of all git repositories, CI/CD deployment keys, architecture documentation, and intellectual property from Day 1. No vendor lock-in, no hidden IP clauses.',
      icon: <Lock className="w-5 h-5 text-[#0047AB]" />,
    },
    {
      number: '03',
      title: 'Measurable Commercial Outcomes',
      description:
        'Every technology choice we make—from framework selection to database sharding—is tied directly to your commercial velocity: lowering customer acquisition costs, accelerating time to market, and eliminating platform downtime.',
      icon: <TrendingUp className="w-5 h-5 text-[#0047AB]" />,
    },
  ];

  // 2. Core Leadership Profiles
  const leadershipTeam = [
    {
      name: 'Hezron Okoko',
      role: 'Founder & Chief Technology Architect',
      bio: 'Enterprise software architect with 8+ years building high-load transactional software, distributed cloud systems, and AI automation across East Africa, North America, and Europe. Pioneer in Silicon Savannah digital engineering.',
      image: '/images/team/hezron-okoko.svg',
      social: {
        linkedin: 'https://www.linkedin.com/in/hezron-okoko',
        github: 'https://github.com/HefaCom',
        twitter: 'https://x.com/_hezron__',
      },
      expertise: ['Distributed Systems', 'Next.js', 'Python', 'AWS Cloud', 'PostgreSQL', 'AI & ML', 'FinTech Architecture'],
    },
    {
      name: 'Sarah Wanjiku',
      role: 'Lead UI/UX & Design Systems Architect',
      bio: 'Design systems lead with extensive experience shaping enterprise SaaS dashboards and mobile applications for maximum conversion and frictionless usability.',
      image: '/images/team/sarah-wanjiku.svg',
      social: {
        linkedin: 'https://www.linkedin.com/company/bitworkske/',
        github: '',
        twitter: '',
      },
      expertise: ['Figma Design Systems', 'User Research', 'Conversion Rate Optimization', 'Accessibility (WCAG 2.1)'],
    },
    {
      name: 'David Kimani',
      role: 'Senior Data & Cloud Infrastructure Engineer',
      bio: 'Cloud and data engineer specializing in high-throughput real-time Kafka pipelines, multi-region Kubernetes clusters, and automated continuous deployment.',
      image: '/images/team/david-kimani.svg',
      social: {
        linkedin: 'https://www.linkedin.com/company/bitworkske/',
        github: '',
        twitter: '',
      },
      expertise: ['AWS Architecture', 'Kubernetes', 'Terraform (IaC)', 'BigQuery', 'ETL Streaming', 'Security Audits'],
    },
  ];

  // 3. Milestone Journey Timeline
  const milestones = [
    {
      year: '2021',
      title: 'Company Foundation in Silicon Savannah',
      description:
        'BitWorks was established in Nairobi, Kenya with a clear mission: provide venture-backed companies and established enterprises with elite software engineering that rivals top global studios.',
      badge: 'Genesis',
    },
    {
      year: '2022',
      title: 'FinTech & High-Throughput Engines',
      description:
        'Engineered core transaction platforms, PCI-compliant payment integrations (Stripe, M-Pesa Daraja), and multi-currency banking portals managing over $10M in processed volume.',
      badge: 'Scale',
    },
    {
      year: '2023',
      title: 'AI Modernization & Cloud Infrastructure',
      description:
        'Pioneered AI-native engineering workflows, generative LLM fine-tuning, automated RAG pipelines, and cloud migrations across AWS, Google Cloud, and Kubernetes.',
      badge: 'Innovation',
    },
    {
      year: '2024+',
      title: 'Global Delivery & Regional Hubs',
      description:
        'Expanded dedicated software engineering squads serving clients across East Africa, North America (US Hub), and the United Kingdom (London GMT Desk) with 80+ delivered production platforms.',
      badge: 'Expansion',
    },
  ];

  // 4. Value Drivers
  const whyUsPoints = [
    {
      title: 'Top 3.5% Elite Talent Only',
      description: 'Zero junior experimenters. Every engineer on your project is an evaluated senior with proven enterprise production tenure.',
    },
    {
      title: 'Strict Timezone Co-Working Overlap',
      description: 'Direct daily standups, shared Slack channels, and synchronous sprints across US (EST/PST), UK (GMT), and East Africa (EAT).',
    },
    {
      title: 'Guaranteed 99.9% Uptime SLAs',
      description: 'We build high-availability architectures equipped with real-time Datadog monitoring and automated incident failover.',
    },
    {
      title: 'Clean Code & Full Documentation',
      description: 'Comprehensive API documentation, unit/integration test suites, and clean architecture that any team can maintain.',
    },
    {
      title: 'Bank-Grade Security Benchmarks',
      description: 'End-to-end data encryption at rest and in transit, ISO 27001 readiness, and full GDPR / HIPAA compliance protocols.',
    },
    {
      title: 'Rapid 48-Hour Team Onboarding',
      description: 'Start immediate sprint execution without the traditional 3-month recruitment delays of internal agency hiring.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836]">
      <Navigation />

      {/* ═══════════════════════════════════════
         1. Breadcrumbs
         ═══════════════════════════════════════ */}
      <div className="bg-white pt-24 pb-3 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-700 transition-colors">
              BitWorks
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">About Us</span>
          </nav>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         2. Hero Section (White Canvas, Bold Uppercase Title, 2x2 Navy Stat Cards)
         ═══════════════════════════════════════ */}
      <section className="bg-white pt-8 pb-14 lg:pb-20 border-b border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Headline + Intro + Dual Action Buttons (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>Elite Digital Engineering Studio</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-[#081836] tracking-tight leading-[1.08] uppercase">
                Engineering Scale, Delivering Excellence
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                We are BitWorks — an elite digital engineering studio partnering with venture-backed startups and enterprises to build mission-critical software, high-throughput cloud architectures, and autonomous AI systems.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => triggerModal('About Page Leadership Consultation')}
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold px-8 py-4 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-xs uppercase tracking-wider cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>CONSULT OUR ENGINEERING LEADERSHIP</span>
                </button>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-4 rounded-lg transition-colors text-xs uppercase tracking-wider"
                >
                  <span>VIEW DELIVERED PLATFORMS</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right: 2x2 Dark Navy Cards with Concentric Wave Texture & Gold Stats (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { value: COMPANY_STATS.projectsDelivered, label: 'Completed Production Systems' },
                { value: 'Top 3.5%', label: 'Vetted Senior Engineers' },
                { value: COMPANY_STATS.yearsOfExperience, label: 'Proven Delivery Track Record' },
                { value: '$45M+', label: 'Processed Client Transaction Volume' },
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
         3. Partner & Certifications Bar
         ═══════════════════════════════════════ */}
      <section className="bg-white py-7 border-b border-slate-100 relative overflow-hidden">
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
         4. Core Engineering Pillars (3-Column White Grid)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-1">
              Our Core Philosophy
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              The Three Pillars of BitWorks Engineering
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Every system we build adheres to strict architectural standards, complete transparency, and verifiable commercial impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engineeringPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 bg-white rounded-2xl border border-slate-200 shadow-2xs hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-lg bg-blue-50 text-[#0047AB] font-black text-sm flex items-center justify-center">
                      {pillar.number}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                      {pillar.icon}
                    </div>
                  </div>
                  <h3 className="font-bold text-[#081836] text-lg uppercase tracking-tight mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         5. Engineering Leadership (Clean White Profile Cards)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-1">
                Technical Architects
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight">
                Meet Our Engineering Leadership
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-bold text-[#0047AB] hover:text-[#003A8A] flex items-center space-x-1"
            >
              <span>Explore All Engineering Squads →</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipTeam.map((member, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#0047AB] hover:shadow-md transition-all group"
              >
                <div>
                  <div className="flex items-center space-x-4 mb-5">
                    <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden border-2 border-slate-200 group-hover:border-[#0047AB] shadow-sm transition-colors flex-shrink-0 bg-slate-900">
                      <Image
                        src={member.image}
                        alt={member.name}
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#081836] leading-tight">
                        {member.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#0047AB] mt-0.5">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal mb-5">
                    {member.bio}
                  </p>

                  {/* Expertise Tags */}
                  <div className="mb-4">
                    <div className="text-[10px] font-bold uppercase text-slate-400 mb-2 tracking-wider">
                      CORE SPECIALIZATIONS
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {member.expertise.map((exp, eIdx) => (
                        <span
                          key={eIdx}
                          className="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 text-[11px] font-medium"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-slate-200 flex items-center space-x-3">
                  {member.social.linkedin && (
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#0077B5] transition-colors"
                      title={`${member.name} on LinkedIn`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.github && (
                    <a
                      href={member.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#333] transition-colors"
                      title={`${member.name} on GitHub`}
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-[#1DA1F2] transition-colors"
                      title={`${member.name} on X`}
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         6. Milestone Journey Timeline (Clean Vertical Cards)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#0047AB] uppercase tracking-wider block mb-1">
              Our Journey
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              The Evolution of BitWorks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              From our Nairobi roots to supporting international clients across the United States and United Kingdom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs hover:border-[#0047AB] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black text-[#E5A83B]">{m.year}</span>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {m.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#081836] text-base mb-2">{m.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         7. Why Enterprises Choose BitWorks (3x2 Grid)
         ═══════════════════════════════════════ */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-black text-[#081836] uppercase tracking-tight mb-2">
              Why Global Enterprises Choose BitWorks
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Predictable engineering sprints, zero onboarding friction, and absolute intellectual property security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUsPoints.map((pt, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#F8FAFC] rounded-xl border border-slate-200 shadow-2xs flex items-start space-x-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-[#081836] text-sm uppercase tracking-tight mb-1">
                    {pt.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {pt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         8. Bottom CTA (Dark Navy #07162c)
         ═══════════════════════════════════════ */}
      <section className="py-20 bg-[#07162c] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#E5A83B] block">
            Start Your Partnership
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
            Ready to Build With Elite Engineers?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto font-normal leading-relaxed">
            Let’s discuss your technical architecture, sprint deliverables, and release schedule. Receive a detailed technical roadmap within 48 hours under mutual NDA.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold px-8 py-4 rounded-lg text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              <span>SCHEDULE ARCHITECTURE DISCOVERY</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-4 rounded-lg text-xs uppercase tracking-wider transition-all border border-white/20"
            >
              <span>EXPLORE ALL SERVICES</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Interactive Consultation Modal */}
      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={modalContext}
      />
    </div>
  );
}
