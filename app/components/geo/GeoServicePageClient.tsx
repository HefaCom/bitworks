'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Star,
  ChevronRight,
  Award,
  Building2,
  Rocket,
  Briefcase,
  Quote,
  ExternalLink,
  Clock,
  Shield,
  ShieldCheck,
  Zap,
  Layers,
  Sparkles,
  Lock,
  Cloud,
  Code2,
} from 'lucide-react';
import { useHydration } from '../../hooks/useHydration';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import GeoPricing from './GeoPricing';
import type { GeoRegion, GeoServiceData } from '../../data/geoServices';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { titleToIndustrySlugMap } from '@/app/data/industryDetails';

interface GeoServicePageClientProps {
  region: GeoRegion;
  service: GeoServiceData;
}

export default function GeoServicePageClient({ region, service }: GeoServicePageClientProps) {
  const isHydrated = useHydration();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeExpertise, setActiveExpertise] = useState(0);
  const [showSubNav, setShowSubNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating sub-navigation only when scrolled past the top hero/challenges section (650px)
      setShowSubNav(window.scrollY > 650);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const currencySymbol = region === 'us' ? '$' : '£';
  const countryName = region === 'us' ? 'United States' : 'United Kingdom';
  const flag = region === 'us' ? '🇺🇸' : '🇬🇧';
  const base = `/${region}`;

  // Default expertise tabs if not provided directly in service data
  const expertiseTabs = service.expertise && service.expertise.length > 0
    ? service.expertise
    : [
        {
          title: 'Core Architecture & Planning',
          description: `Custom technical planning, architecture design, and strategic roadmapping for ${service.title.toLowerCase()} tailored to ${countryName} compliance standards.`,
          bullets: [
            'End-to-end technical requirement specification',
            'Scalable cloud infrastructure design (AWS / Google Cloud)',
            'Compliance with local data regulations (ADA / GDPR)',
            'Strict security benchmarks and encrypted database schemas',
          ],
        },
        {
          title: 'Full-Stack Implementation',
          description: `High-velocity, agile engineering in modern frameworks (Next.js, TypeScript, React, Node.js) with clean modular code.`,
          bullets: [
            'Component-driven, modular UI engineering',
            'Robust REST & GraphQL API microservices',
            'Automated testing suites with continuous CI/CD pipelines',
            'Comprehensive technical and user documentation',
          ],
        },
        {
          title: 'System Integration & APIs',
          description: `Seamless two-way synchronization with your existing SaaS tools, CRMs, payment gateways, and backend databases.`,
          bullets: [
            'Stripe, PayPal, QuickBooks & Xero payment pipelines',
            'HubSpot, Salesforce, and custom CRM webhooks',
            'Automated background queues and event monitoring',
            'Zero-downtime data migration and synchronization',
          ],
        },
        {
          title: 'Ongoing Optimization & Support',
          description: `Proactive monitoring, performance tuning, and continuous feature expansion backed by guaranteed SLAs.`,
          bullets: [
            '24/7 uptime monitoring with rapid incident resolution',
            'Continuous Core Web Vitals and speed optimization',
            'Dedicated Slack communication channel',
            'Scheduled roadmap reviews and sprint deliverables',
          ],
        },
      ];

  // Default industries served
  const industriesList = service.industries && service.industries.length > 0
    ? service.industries
    : [
        { title: 'FinTech & Payments', description: 'PCI-compliant transaction flows, banking dashboards, and multi-currency billing.' },
        { title: 'HealthTech & Telehealth', description: 'HIPAA & GDPR-aligned patient portals, telehealth booking, and intake workflows.' },
        { title: 'Real Estate & PropTech', description: 'Luxury property listings, virtual tours, tenant portals, and automated CRM pipelines.' },
        { title: 'Logistics & Supply Chain', description: 'Fleet telemetry tracking, freight documentation, and warehouse dispatch software.' },
        { title: 'E-Commerce & Retail', description: 'High-conversion headless storefronts, custom checkout funnels, and inventory sync.' },
        { title: 'Professional Services', description: 'Client client intake, automated proposals, and practice management platforms.' },
      ];

  // Combine 4 hero stats derived from predefined service.hero or COMPANY_STATS
  const heroStatCards = [
    service.hero.stat1,
    service.hero.stat2,
    service.hero.stat3,
    service.hero.stat4 ?? { value: COMPANY_STATS.uptimeSLA, label: 'Platform Reliability & SLA' },
  ];

  return (
    <main>
      {/* ═══════════════════════════════════════
         1. Breadcrumb
         ═══════════════════════════════════════ */}
      {/* ═══════════════════════════════════════
         1. Breadcrumb (Digiscorp Reference Style - Clean on White)
         ═══════════════════════════════════════ */}
      <div className="bg-white pt-24 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-slate-700 transition-colors">
              BitWorks
            </Link>
            <span>/</span>
            <Link href={base} className="hover:text-slate-700 transition-colors">
              {countryName}
            </Link>
            <span>/</span>
            <Link href={`${base}/services`} className="hover:text-slate-700 transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         2. Hero Section (Digiscorp Reference: White Background, Bold Uppercase Title, 2x2 Navy Cards with Wave Texture)
         ═══════════════════════════════════════ */}
      <section className="bg-white pb-14 lg:pb-18 pt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Headline + Paragraph with Bold Highlights + Amber CTA (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#0B1B3D] tracking-tight leading-[1.08] uppercase"
              >
                {service.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal"
              >
                We specialize in{' '}
                <strong className="font-bold text-[#0B1B3D]">
                  {service.title.toLowerCase()} services
                </strong>{' '}
                that are designed to create{' '}
                <strong className="font-bold text-[#0B1B3D]">
                  bespoke business solutions
                </strong>
                , transforming your unique challenges into innovative, efficient, and scalable software applications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap gap-4 pt-1"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-white font-bold px-8 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider"
                >
                  <span>✉ CONTACT US</span>
                </Link>
                <a
                  href="#pricing"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                >
                  <span>SEE PRICING PLANS</span>
                </a>
              </motion.div>
            </div>

            {/* Right: 2x2 Dark Navy Cards with Wave Texture & Gold Stats (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {heroStatCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  animate={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 * index }}
                  className="relative bg-[#091836] border border-[#162D58] rounded-xl p-5 sm:p-6 text-white overflow-hidden group hover:border-[#E5A83B]/60 transition-all duration-300 shadow-md min-h-[140px] flex flex-col justify-between"
                >
                  {/* Subtle Concentric Wave Arcs in Top Right (Identical to Digiscorp) */}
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
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         Client / Ecosystem Marquee Strip (Digiscorp Reference: White Background, Monochrome Logos)
         ═══════════════════════════════════════ */}
      <section className="bg-white py-8 border-y border-slate-100 relative overflow-hidden">
        {/* Left and right fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="overflow-hidden">
          <div className="animate-marquee flex gap-12 sm:gap-16 items-center">
            {[
              { name: 'HUMA', sub: 'HEALTH' },
              { name: 'audibene', sub: 'HEARING' },
              { name: 'dario', sub: 'DIGITAL HEALTH' },
              { name: 'TOYOTA', sub: 'MOBILITY' },
              { name: 'GemLightbox', sub: 'E-COMMERCE' },
              { name: 'edp', sub: 'ENERGY' },
              { name: 'Stripe', sub: 'PAYMENTS' },
              { name: 'AWS Cloud', sub: 'INFRASTRUCTURE' },
              { name: 'Google Cloud', sub: 'AI & CLOUD' },
              { name: 'Next.js', sub: 'FRAMEWORK' },
              { name: 'Salesforce', sub: 'ENTERPRISE CRM' },
              { name: 'HubSpot', sub: 'GROWTH' },
              // Duplicated for continuous loop
              { name: 'HUMA', sub: 'HEALTH' },
              { name: 'audibene', sub: 'HEARING' },
              { name: 'dario', sub: 'DIGITAL HEALTH' },
              { name: 'TOYOTA', sub: 'MOBILITY' },
              { name: 'GemLightbox', sub: 'E-COMMERCE' },
              { name: 'edp', sub: 'ENERGY' },
              { name: 'Stripe', sub: 'PAYMENTS' },
              { name: 'AWS Cloud', sub: 'INFRASTRUCTURE' },
              { name: 'Google Cloud', sub: 'AI & CLOUD' },
              { name: 'Next.js', sub: 'FRAMEWORK' },
              { name: 'Salesforce', sub: 'ENTERPRISE CRM' },
              { name: 'HubSpot', sub: 'GROWTH' },
            ].map((logo, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 text-slate-400 hover:text-slate-800 transition-colors shrink-0 cursor-default"
              >
                <span className="text-base sm:text-lg font-black tracking-wider uppercase">
                  {logo.name}
                </span>
                <span className="text-[9px] uppercase tracking-widest font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                  {logo.sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         OUR AWARDS & WHOM WE SERVE (Digiscorp Reference: Continuous Dark Navy Flow)
         ═══════════════════════════════════════ */}
      <section className="bg-[#081836] py-14 lg:py-20 text-white relative overflow-hidden">
        {/* Ambient subtle background glow */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#0047AB]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 lg:space-y-20">
          {/* 1. OUR AWARDS Container Box */}
          <div className="bg-[#0B1E43]/70 border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl text-center backdrop-blur-sm">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-wider uppercase mb-4">
              OUR AWARDS
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
              Recognized for our dedication to delivering{' '}
              <strong className="text-white font-bold">
                {service.title.toLowerCase()} services
              </strong>
              , BitWorks is a trusted leader in providing{' '}
              <strong className="text-white font-bold">bespoke software solutions</strong> to businesses worldwide.
            </p>

            {/* 8 Authentic Badge Seals Displayed in a Row (Matching Digiscorp Reference) */}
            <div className="flex items-center justify-center flex-wrap gap-5 sm:gap-8 lg:gap-10 pt-2">
              {[
                // 1. Red ribbon round medal
                {
                  name: 'Top B2B Leader',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M22 46L16 76L32 68L28 46" fill="#C53030" />
                      <path d="M42 46L48 76L32 68L36 46" fill="#9B2C2C" />
                      <circle cx="32" cy="32" r="26" fill="#1A202C" stroke="#D69E2E" strokeWidth="3" />
                      <circle cx="32" cy="32" r="21" stroke="#D69E2E" strokeWidth="1" strokeDasharray="3 2" />
                      <path d="M32 18L35 25H42L36 29L38 36L32 32L26 36L28 29L22 25H29L32 18Z" fill="#D69E2E" />
                      <text x="32" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="bold">TOP B2B</text>
                    </svg>
                  ),
                },
                // 2. Blue & Gold Rosette (Clutch 5.0)
                {
                  name: `Clutch ${region.toUpperCase()} 5.0`,
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M20 46L14 76L32 68L26 46" fill="#2B6CB0" />
                      <path d="M44 46L50 76L32 68L38 46" fill="#1A365D" />
                      <circle cx="32" cy="32" r="26" fill="#0F294D" stroke="#ECC94B" strokeWidth="2.5" />
                      <circle cx="32" cy="32" r="20" fill="#1A365D" stroke="#ECC94B" strokeWidth="1" />
                      <text x="32" y="27" textAnchor="middle" fill="#ECC94B" fontSize="9">★★★★★</text>
                      <text x="32" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="black">CLUTCH</text>
                      <text x="32" y="45" textAnchor="middle" fill="#ECC94B" fontSize="6" fontWeight="bold">5.0 RATED</text>
                    </svg>
                  ),
                },
                // 3. GoodFirms Certified Round Seal
                {
                  name: 'GoodFirms Certified',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <circle cx="32" cy="32" r="26" fill="#FFFFFF" stroke="#D69E2E" strokeWidth="3" />
                      <circle cx="32" cy="32" r="22" stroke="#2B6CB0" strokeWidth="1.5" strokeDasharray="2 2" />
                      <circle cx="32" cy="32" r="17" fill="#F7FAFC" />
                      <text x="32" y="26" textAnchor="middle" fill="#2B6CB0" fontSize="6" fontWeight="bold">GOODFIRMS</text>
                      <path d="M26 33L30 37L38 29" stroke="#38A169" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <text x="32" y="44" textAnchor="middle" fill="#2D3748" fontSize="5.5" fontWeight="bold">TOP FIRM</text>
                    </svg>
                  ),
                },
                // 4. Emerald Green Shield (Clutch 100)
                {
                  name: 'Clutch Top 100',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M32 8L54 18V40C54 54 44 67 32 72C20 67 10 54 10 40V18L32 8Z" fill="#1C4532" stroke="#48BB78" strokeWidth="2.5" />
                      <path d="M32 14L48 22V39C48 50 40 61 32 65C24 61 16 50 16 39V22L32 14Z" stroke="#ECC94B" strokeWidth="1" strokeDasharray="2 2" />
                      <text x="32" y="32" textAnchor="middle" fill="#ECC94B" fontSize="6.5" fontWeight="bold">CLUTCH</text>
                      <text x="32" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="black">100</text>
                      <text x="32" y="54" textAnchor="middle" fill="#68D391" fontSize="5.5" fontWeight="bold">GLOBAL</text>
                    </svg>
                  ),
                },
                // 5. Silver Octagon Crest (Top Software Dev)
                {
                  name: 'Top Developer',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <polygon points="20,8 44,8 56,20 56,44 44,56 20,56 8,44 8,20" fill="#1A202C" stroke="#A0AEC0" strokeWidth="2.5" />
                      <polygon points="22,12 42,12 52,22 52,42 42,52 22,52 12,42 12,22" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 2" />
                      <text x="32" y="27" textAnchor="middle" fill="#E2E8F0" fontSize="6" fontWeight="bold">DEVELOPER</text>
                      <text x="32" y="36" textAnchor="middle" fill="#ECC94B" fontSize="8">★★★★★</text>
                      <text x="32" y="46" textAnchor="middle" fill="#63B3ED" fontSize="6" fontWeight="bold">VERIFIED</text>
                    </svg>
                  ),
                },
                // 6. Gold & Royal Blue Rosette Medal
                {
                  name: 'Excellence Award',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M22 46L16 76L32 68L28 46" fill="#ECC94B" />
                      <path d="M42 46L48 76L32 68L36 46" fill="#D69E2E" />
                      <circle cx="32" cy="32" r="26" fill="#2B6CB0" stroke="#ECC94B" strokeWidth="3" />
                      <circle cx="32" cy="32" r="20" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 2" />
                      <path d="M25 22H39V28C39 31.9 35.9 35 32 35C28.1 35 25 31.9 25 28V22Z" fill="#ECC94B" />
                      <path d="M30 35H34V39H30V35Z" fill="#ECC94B" />
                      <path d="M27 39H37V41H27V39Z" fill="#ECC94B" />
                      <text x="32" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="5" fontWeight="bold">HONOREE</text>
                    </svg>
                  ),
                },
                // 7. Blue Chevron Banner (Cloud Architecture)
                {
                  name: 'Cloud Architecture',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <path d="M10 10H54V54L32 72L10 54V10Z" fill="#1A365D" stroke="#3182CE" strokeWidth="2.5" />
                      <path d="M16 16H48V50L32 63L16 50V16Z" stroke="#63B3ED" strokeWidth="1" strokeDasharray="2 2" />
                      <text x="32" y="28" textAnchor="middle" fill="#63B3ED" fontSize="6.5" fontWeight="bold">AWS & GCP</text>
                      <text x="32" y="38" textAnchor="middle" fill="#ECC94B" fontSize="7" fontWeight="black">DEVOPS</text>
                      <text x="32" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="6">CERTIFIED</text>
                    </svg>
                  ),
                },
                // 8. Dark Octagon Crest (100% IP & Code Ownership)
                {
                  name: '100% Ownership',
                  badge: (
                    <svg className="w-16 h-20" viewBox="0 0 64 80" fill="none">
                      <polygon points="20,8 44,8 56,20 56,44 44,56 20,56 8,44 8,20" fill="#1A202C" stroke="#ECC94B" strokeWidth="2.5" />
                      <circle cx="32" cy="32" r="16" stroke="#ECC94B" strokeWidth="1" />
                      <text x="32" y="27" textAnchor="middle" fill="#ECC94B" fontSize="6" fontWeight="bold">CLIENT</text>
                      <text x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="black">100%</text>
                      <text x="32" y="45" textAnchor="middle" fill="#ECC94B" fontSize="5.5" fontWeight="bold">OWNERSHIP</text>
                    </svg>
                  ),
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center group cursor-pointer transition-transform duration-300 hover:scale-110"
                >
                  <div className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.4)]">
                    {item.badge}
                  </div>
                  <span className="text-[10px] text-slate-300 font-semibold mt-1 opacity-80 group-hover:opacity-100 group-hover:text-[#E5A83B] transition-colors text-center max-w-[80px] leading-tight">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 2. WHOM WE SERVE (Exact Digiscorp Reference Layout & Typography) */}
          <div className="pt-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-wider uppercase mb-10 text-left">
              WHOM WE SERVE
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Card 1: SMES */}
              <div className="bg-[#0B1E43]/90 border border-[#182C54] hover:border-[#E5A83B]/50 rounded-xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142C59] border border-blue-400/20 flex items-center justify-center text-blue-300 mb-6">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wider uppercase mb-3">
                    SMALL TO MEDIUM-SIZED ENTERPRISES (SMES)
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    We deliver <strong className="text-white font-bold">{service.title.toLowerCase()} services</strong> specifically designed for SMEs, helping optimize processes, integrate new technologies, and support business growth with our <strong className="text-white font-bold">bespoke software solutions</strong>.
                  </p>
                </div>
              </div>

              {/* Card 2: ENTERPRISES */}
              <div className="bg-[#0B1E43]/90 border border-[#182C54] hover:border-[#E5A83B]/50 rounded-xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142C59] border border-blue-400/20 flex items-center justify-center text-blue-300 mb-6">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wider uppercase mb-3">
                    ENTERPRISES
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    With extensive experience, we provide <strong className="text-white font-bold">custom application development services</strong> for large enterprises, streamlining operations, manual tasks and enhance accuracy across business processes.
                  </p>
                </div>
              </div>

              {/* Card 3: STARTUPS */}
              <div className="bg-[#0B1E43]/90 border border-[#182C54] hover:border-[#E5A83B]/50 rounded-xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#142C59] border border-blue-400/20 flex items-center justify-center text-blue-300 mb-6">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white tracking-wider uppercase mb-3">
                    STARTUPS
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    We specialize in offering comprehensive <strong className="text-white font-bold">custom software engineering services</strong> and consulting, helping startups establish efficient processes and scale their businesses effectively.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         ADDRESSING CORE BUSINESS CHALLENGES (Digiscorp Reference: Pure White Section, 2x3 Grid with Bold Keywords)
         ═══════════════════════════════════════ */}
      <section id="business-challenges" className="bg-white py-16 sm:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B1B3D] uppercase tracking-tight mb-12 text-left">
            ADDRESSING CORE BUSINESS CHALLENGES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {/* 1. Integration Challenges */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                INTEGRATION CHALLENGES
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Resolve inefficiencies and eliminate data silos with our <strong className="text-[#0B1B3D] font-bold">{service.title.toLowerCase()} services</strong>. We offer <strong className="text-[#0B1B3D] font-bold">tailored integration solutions</strong> for seamless data management and workflow optimization.
              </p>
            </div>

            {/* 2. Inefficient Processes */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                INEFFICIENT PROCESSES
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Improve operational efficiency through our <strong className="text-[#0B1B3D] font-bold">custom application development services</strong> that automate manual tasks and enhance accuracy across business processes.
              </p>
            </div>

            {/* 3. Unique Business Needs */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                UNIQUE BUSINESS NEEDS
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Gain a competitive edge with <strong className="text-[#0B1B3D] font-bold">bespoke software development services</strong> crafted specifically for your unique business requirements and challenges.
              </p>
            </div>

            {/* 4. Data Management and Analytics */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                DATA MANAGEMENT AND ANALYTICS
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Utilize our <strong className="text-[#0B1B3D] font-bold">custom software engineering services</strong> to streamline data organization, management, and analytics, enabling strategic decision-making with data-driven insights.
              </p>
            </div>

            {/* 5. Legacy System Modernization */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                LEGACY SYSTEM MODERNIZATION
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Modernize legacy systems using our <strong className="text-[#0B1B3D] font-bold">custom software solutions</strong>, maintaining core functionalities while improving flexibility, scalability, and performance.
              </p>
            </div>

            {/* 6. Lack of Expertise */}
            <div>
              <h3 className="text-sm sm:text-base font-black text-[#0B1B3D] uppercase tracking-wide mb-3">
                LACK OF EXPERTISE
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Close technical gaps and achieve high-quality product design and development with our <strong className="text-[#0B1B3D] font-bold">custom programming services</strong>, tailored to meet market standards and customer expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         Floating In-Page Navigation (Hidden at top, slides down smoothly when scrolled)
         ═══════════════════════════════════════ */}
      <div
        className={`fixed top-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-md transition-all duration-300 ease-in-out ${
          showSubNav
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8 overflow-x-auto scrollbar-hide py-3 text-sm">
            {['Why Choose Us', 'Our Expertise', 'Our Process', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-gray-600 hover:text-[#0047AB] whitespace-nowrap font-semibold transition-colors"
              >
                {item}
              </a>
            ))}
            <a
              href="/contact"
              className="ml-auto text-[#0047AB] font-bold whitespace-nowrap flex items-center space-x-1.5 hover:text-[#003A8A] transition-colors"
            >
              <span>Get Free Quote</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         6. Why Choose Us
         ═══════════════════════════════════════ */}
      <section id="why-choose-us" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-12"
          >
            WHY {countryName.toUpperCase()} BUSINESSES CHOOSE BITWORKS
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Clock className="w-6 h-6 text-[#0047AB]" />,
                stat: 'Daily Overlap',
                title: 'Timezone Synchronization',
                description: `Scheduled daily working overlap with your business hours for live standups, instant Slack messaging, and rapid code reviews.`,
              },
              {
                icon: <Shield className="w-6 h-6 text-[#00C896]" />,
                stat: '100% Owned',
                title: 'Full Code & IP Ownership',
                description: `All repositories, commits, design Figma files, and intellectual property belong exclusively to you from sprint one. Zero lock-in.`,
              },
              {
                icon: <Award className="w-6 h-6 text-[#FFD700]" />,
                stat: 'Top 5%',
                title: 'Senior Engineering Talent',
                description: `Every developer on your project has 4+ years of production experience in TypeScript, React, Next.js, and cloud backends.`,
              },
              {
                icon: <CheckCircle className="w-6 h-6 text-[#00C896]" />,
                stat: 'Zero Contracts',
                title: 'Month-to-Month Flexibility',
                description: `Transparent flat monthly pricing or milestone-based sprints. Upgrade, pause, or cancel at any time with zero long-term commitment.`,
              },
              {
                icon: <Star className="w-6 h-6 text-[#FFD700]" />,
                stat: '98%',
                title: 'Client Satisfaction Rate',
                description: `Consistently verified on Clutch and GoodFirms with 5-star ratings across communication, code quality, and delivery speed.`,
              },
              {
                icon: <Zap className="w-6 h-6 text-[#0047AB]" />,
                stat: '2-Wk Sprints',
                title: 'Continuous Velocity',
                description: `Bi-weekly sprint demos where you review working software, inspect test results, and set priorities for upcoming releases.`,
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.06 * idx }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-3 mb-3">
                  {item.icon}
                  <span className="text-xl font-bold text-[#0047AB]">{item.stat}</span>
                </div>
                <h3 className="text-base font-bold text-[#1C1C1C] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Mini Review Cards (Clutch 5.0 Verified) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {[
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'BitWorks built our portal in 6 weeks with incredible speed and clean TypeScript code.',
                author: region === 'us' ? 'Marcus Vance 🇺🇸' : 'Simon H. 🇬🇧',
                role: region === 'us' ? 'CEO, Vance Logistics Chicago' : 'MD, Apex Capital London',
              },
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'The timezone alignment was perfect. Standups felt like they were sitting in our office.',
                author: region === 'us' ? 'David Chen 🇺🇸' : 'Emma Richardson 🇬🇧',
                role: region === 'us' ? 'Product Lead, Austin Health' : 'Ops Director, Birmingham',
              },
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: 'No agency in our city could match their delivery speed and engineering depth for the cost.',
                author: region === 'us' ? 'Sarah Jenkins 🇺🇸' : 'Colin B. 🇬🇧',
                role: region === 'us' ? 'Founder, Jenkins Retail NY' : 'Founder, Apex Logistics UK',
              },
              {
                source: 'Clutch 5.0 ★★★★★',
                quote: '100% code ownership from day one. Transparent, honest, and technically brilliant.',
                author: region === 'us' ? 'Elena Rostova 🇺🇸' : 'David M. 🇬🇧',
                role: region === 'us' ? 'CTO, NextGen SaaS Boston' : 'CTO, FinEdge UK',
              },
            ].map((review, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex flex-col justify-between hover:border-[#0047AB]/30 transition-colors">
                <div>
                  <div className="text-xs font-bold text-[#FF9900] mb-2">{review.source}</div>
                  <p className="text-xs text-gray-600 italic leading-relaxed mb-4">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-2">
                  <div className="text-xs font-bold text-[#1C1C1C]">{review.author}</div>
                  <div className="text-[11px] text-gray-500">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         7. Our Expertise — Tabbed Interface
         ═══════════════════════════════════════ */}
      <section id="our-expertise" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-10"
          >
            OUR EXPERTISE IN {service.title.toUpperCase()}
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-gray-200 rounded-xl overflow-hidden">
            {/* Left: Tab Labels */}
            <div className="lg:col-span-4 bg-gray-50 border-b lg:border-b-0 lg:border-r border-gray-200">
              {expertiseTabs.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveExpertise(idx)}
                  className={`w-full text-left px-6 py-4 border-b border-gray-200 last:border-b-0 transition-colors font-medium text-sm ${
                    activeExpertise === idx
                      ? 'bg-white text-[#0047AB] border-l-4 border-l-[#0047AB]'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-[#1C1C1C] border-l-4 border-l-transparent'
                  }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {/* Right: Tab Content */}
            <div className="lg:col-span-8 p-6 lg:p-8">
              {expertiseTabs[activeExpertise] && (
                <div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {expertiseTabs[activeExpertise].description}
                  </p>
                  <ul className="space-y-3">
                    {expertiseTabs[activeExpertise].bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-[#0047AB] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-600 text-sm">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center space-x-2 bg-[#0047AB] text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-[#003A8A] transition-colors"
                    >
                      <span>Discuss Your Project</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         8. Our Process — 6 Steps Timeline
         ═══════════════════════════════════════ */}
      <section id="our-process" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-4"
          >
            HOW WE BUILD YOUR PROJECT IN 6 AGILE STEPS
          </motion.h2>
          <p className="text-gray-600 max-w-2xl">
            A battle-tested engineering methodology designed for transparency, rapid turnaround, and zero surprises.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          {(service.process.length >= 4 ? service.process : [
            { step: '01', title: 'Discovery & System Scoping', body: 'We assess technical requirements, third-party integrations, and define your delivery milestones.', duration: 'Week 1' },
            { step: '02', title: 'Architecture & UX Prototypes', body: 'Figma interactive wireframes, database schemas, and API documentation for validation.', duration: 'Week 2' },
            { step: '03', title: 'Iterative Sprint Development', body: 'Bi-weekly sprints in Next.js/React with continuous automated deployments to staging environments.', duration: 'Weeks 3–6' },
            { step: '04', title: 'QA, Security & Compliance Testing', body: 'Thorough penetration tests, cross-browser audits, accessibility compliance, and load testing.', duration: 'Week 7' },
            { step: '05', title: 'Production Cloud Launch', body: 'Zero-downtime deployment to AWS/Google Cloud with telemetry, SSL, and error reporting configured.', duration: 'Week 8' },
            { step: '06', title: 'Ongoing Support & Optimization', body: 'SLA-backed bug resolution, speed tuning, and continuous feature expansion.', duration: 'Ongoing' },
          ]).map((step, index, arr) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 * index }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-8 ${
                index !== arr.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <div className="md:col-span-4 flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#0047AB] rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1C1C1C] pt-1">{step.title}</h3>
                  {'duration' in step && (
                    <span className="text-xs text-[#00C896] font-semibold">{step.duration}</span>
                  )}
                </div>
              </div>

              <div className="md:col-span-8">
                <p className="text-gray-600 leading-relaxed text-sm">
                  {step.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
         9. CTA Banner with Stats
         ═══════════════════════════════════════ */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] leading-tight max-w-lg">
              READY TO ACCELERATE YOUR {service.title.toUpperCase()} ROADMAP?
            </h2>

            <div className="flex items-center space-x-8 lg:space-x-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.businessesServed}</div>
                <div className="text-xs text-gray-500 mt-1">businesses<br />scaled</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.projectsDelivered}</div>
                <div className="text-xs text-gray-500 mt-1">projects<br />delivered</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.yearsOfExperience}</div>
                <div className="text-xs text-gray-500 mt-1">years<br />experience</div>
              </div>

              <Link
                href="/contact"
                className="bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-6 py-3 rounded-lg font-bold text-sm transition-colors flex items-center space-x-2 whitespace-nowrap shadow-lg"
              >
                <span>Book a Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         10. Industries We Serve
         ═══════════════════════════════════════ */}
      <section id="industries" className="py-16 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-white mb-10"
          >
            INDUSTRIES WE SERVE IN THE {countryName.toUpperCase()}
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesList.map((industry, idx) => {
              const slug = titleToIndustrySlugMap[industry.title.toLowerCase().trim()] || 'fintech-payments';
              const href = `/${region}/industries/${slug}`;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.06 * idx }}
                  viewport={{ once: true }}
                  className="h-full"
                >
                  <Link
                    href={href}
                    className="block h-full bg-white/5 border border-white/10 rounded-xl p-6 hover:border-[#FFD700] hover:bg-white/[0.08] transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-bold text-[#FFD700] uppercase tracking-wide group-hover:text-white transition-colors">
                          {industry.title}
                        </h3>
                        <ArrowRight className="w-4 h-4 text-[#FFD700] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        {industry.description}
                      </p>
                    </div>
                    <div className="text-xs font-semibold text-[#FFD700] flex items-center gap-1.5 pt-3 border-t border-white/10 group-hover:underline">
                      <span>Explore {industry.title} Blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         11. Cases & Success Stories
         ═══════════════════════════════════════ */}
      <section id="cases" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-3">
              CASES & SUCCESS STORIES
            </h2>
            <p className="text-gray-600 max-w-2xl">
              Explore how we have engineered real business impact across international and regional digital platforms.
            </p>
          </motion.div>

          {/* Featured Hero Case Study */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 mb-8 hover:shadow-lg transition-shadow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 w-full bg-gray-100">
                <Image
                  src="/images/marketing-ui-spotlight.png"
                  alt="HaoSwipe Elite Platform"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0047AB]/10 text-[#0047AB] px-2.5 py-1 rounded">
                    PropTech Platform
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#00C896]/10 text-[#00C896] px-2.5 py-1 rounded">
                    Mobile & Web App
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1C1C1C] mb-3">
                  HaoSwipe: High-End Interactive Property Discovery Platform
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  Engineered with 60FPS cinematic motion tours, real-time agent messaging, automated deposit processing, and role-based workflows for tenants and property managers.
                </p>
                <Link
                  href="/portfolio/haoswipe-real-estate"
                  className="inline-flex items-center space-x-2 text-[#0047AB] font-bold text-sm hover:text-[#003A8A] group"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* 4 Case Studies Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              {
                id: 'pentao-sacco',
                title: 'Financial Core & Automation Engine',
                category: 'FinTech & Banking',
                image: '/images/dashboard.png',
                desc: 'Underwriting engines, automated ledger reconciliation, and payment gateway disbursement.',
              },
              {
                id: 'quickcart-ecommerce',
                title: 'QuickCart Headless Storefront',
                category: 'E-Commerce Platform',
                image: '/images/marketing-showcase.png',
                desc: 'Sub-second page speeds, dynamic tax calculation, and multi-currency Stripe checkout.',
              },
              {
                id: 'agritech-analytics',
                title: 'Data & Telemetry Analytics Suite',
                category: 'AI & Data Dashboard',
                image: '/images/savingsdetails.png',
                desc: 'Real-time telemetry ingestion, predictive yield modeling, and customized executive reporting.',
              },
              {
                id: 'influencer-campaign-manager',
                title: 'Creator & Campaign Automation',
                category: 'Marketing Systems',
                image: '/images/haoswipe2.png',
                desc: 'Influencer discovery algorithms, contract milestone tracking, and automated payout pipelines.',
              },
            ].map((caseItem, idx) => (
              <motion.div
                key={caseItem.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 * idx }}
                viewport={{ once: true }}
                className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-[#0047AB]/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-gray-200 overflow-hidden">
                    <Image
                      src={caseItem.image}
                      alt={caseItem.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-bold text-[#0047AB] uppercase tracking-wide mb-1.5">
                      {caseItem.category}
                    </div>
                    <h4 className="font-bold text-base text-[#1C1C1C] mb-2 group-hover:text-[#0047AB] transition-colors leading-snug">
                      {caseItem.title}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">
                      {caseItem.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-0">
                  <Link
                    href={`/portfolio/${caseItem.id}`}
                    className="inline-flex items-center text-xs font-bold text-[#0047AB] group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>View More</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center space-x-2 bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-3 rounded-lg font-bold text-sm shadow-md transition-colors"
            >
              <span>ALL CASES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         12. Pricing Section (USD / GBP Localized)
         ═══════════════════════════════════════ */}
      <section id="pricing">
        <GeoPricing region={region} customPlans={service.pricing} />
      </section>

      {/* ═══════════════════════════════════════
         13. Testimonials
         ═══════════════════════════════════════ */}
      <section id="testimonials" className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-4"
          >
            TESTIMONIALS & PROOF
          </motion.h2>
          <p className="text-gray-600 mb-10 max-w-2xl">
            What business owners and founders say about our {service.title.toLowerCase()} collaboration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Primary proof testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#FFD700] fill-current" />
                ))}
              </div>
              <div className="relative mb-6">
                <Quote className="w-8 h-8 text-gray-200 absolute -top-1 -left-1" />
                <p className="text-gray-700 leading-relaxed text-sm pl-6 italic">
                  &ldquo;{service.proof.testimonial.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                <div className="w-10 h-10 bg-[#0047AB] rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {service.proof.testimonial.author.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="font-semibold text-[#1C1C1C] text-sm">{service.proof.testimonial.author}</div>
                  <div className="text-xs text-gray-500">
                    {service.proof.testimonial.role}, {service.proof.testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Regional Clutch verification testimonial */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100"
            >
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#FFD700] fill-current" />
                ))}
              </div>
              <div className="relative mb-6">
                <Quote className="w-8 h-8 text-gray-200 absolute -top-1 -left-1" />
                <p className="text-gray-700 leading-relaxed text-sm pl-6 italic">
                  &ldquo;BitWorks gave us direct senior engineer access with zero fluff. Every sprint was on time, our code was fully documented, and our application handles thousands of daily users with zero lag.&rdquo;
                </p>
              </div>
              <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                <div className="w-10 h-10 bg-[#00C896] rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {region === 'us' ? 'AR' : 'JW'}
                </div>
                <div>
                  <div className="font-semibold text-[#1C1C1C] text-sm">
                    {region === 'us' ? 'Alex Rivera' : 'James Wood'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {region === 'us' ? 'VP of Technology, Meridian SaaS (San Francisco CA)' : 'Head of Digital, Horizon Media (Manchester UK)'}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         14. Frequently Asked Questions
         ═══════════════════════════════════════ */}
      <section id="faq" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-3">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="text-gray-600">
              Clear answers to common questions about working with BitWorks in the {countryName}.
            </p>
          </motion.div>

          <div className="max-w-3xl space-y-3">
            {service.faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-sm border border-gray-100"
              >
                <button
                  id={`geo-faq-btn-${index}`}
                  className="flex justify-between items-center w-full p-5 text-left font-semibold text-[#1C1C1C] text-sm"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={openFaq === index}
                  aria-controls={`geo-faq-answer-${index}`}
                >
                  <span>{faq.question}</span>
                  <HelpCircle
                    className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${
                      openFaq === index ? 'rotate-180 text-[#0047AB]' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div
                    id={`geo-faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`geo-faq-btn-${index}`}
                    className="px-5 pb-5 text-gray-600 leading-relaxed text-sm border-t border-gray-50 pt-3"
                  >
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         15. Final CTA
         ═══════════════════════════════════════ */}
      <section className="py-16 bg-[#0A1628]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              BITWORKS — YOUR TRUSTED PARTNER FOR {service.title.toUpperCase()} IN THE {countryName.toUpperCase()}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              {service.ctaBody || 'Let us discuss your project requirements and build a scalable solution with senior engineers and guaranteed delivery.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#FFD700] text-[#1C1C1C] px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portfolio"
                className="border border-white/20 text-white px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-white/10 transition-colors"
              >
                View International Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
