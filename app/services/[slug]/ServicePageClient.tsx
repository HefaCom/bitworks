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
import type { Service } from '../../data/services';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { trackEvent } from '../../../lib/analytics';
import { titleToIndustrySlugMap } from '@/app/data/industryDetails';
import { getTechHireHref } from '../../utils/techHireLinks';

interface ServicePageClientProps {
  service: Service;
}

export default function ServicePageClient({ service }: ServicePageClientProps) {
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

  // Dynamic 4-stat cards derived from predefined service.heroStats or COMPANY_STATS
  const heroStatCards = [
    service.heroStats?.[0] || { value: COMPANY_STATS.projectsDelivered, label: COMPANY_STATS.projectsDeliveredLabel },
    service.heroStats?.[1] || { value: COMPANY_STATS.clientRating, label: COMPANY_STATS.clientRatingLabel },
    service.heroStats?.[2] || { value: `${COMPANY_STATS.yearsOfExperience} Years`, label: COMPANY_STATS.yearsOfExperienceLabel },
    { value: COMPANY_STATS.uptimeSLA, label: COMPANY_STATS.uptimeSLALabel },
  ];

  const subNavItems = [
    'Why Choose Us',
    'Our Expertise',
    'Our Process',
    'Industries',
    ...(service.testimonials.length > 0 ? ['Testimonials'] : []),
    'Cases',
    'FAQ',
  ];

  return (
    <div>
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
            <Link href="/services" className="hover:text-slate-700 transition-colors">
              Services
            </Link>
            {service.breadcrumbParent && (
              <>
                <span>/</span>
                <Link
                  href={`/services/${service.breadcrumbParent}`}
                  className="hover:text-slate-700 transition-colors"
                >
                  {service.breadcrumbParent.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                </Link>
              </>
            )}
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
            {/* Left: Headline + Paragraph + Accessible Amber CTA (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black text-[#0B1B3D] tracking-tight leading-[1.08] uppercase">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center space-x-2 bg-[#E5A83B] hover:bg-[#D4972A] text-[#040914] font-bold px-8 py-3.5 rounded-lg shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 text-sm uppercase tracking-wider"
                >
                  <span>Request a Quote</span>
                </Link>
                <a
                  href="#cases"
                  className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-6 py-3.5 rounded-lg transition-colors text-sm uppercase tracking-wider"
                >
                  <span>Explore Case Studies</span>
                </a>
              </div>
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
              { name: 'SAFARICOM', sub: 'M-PESA DARAJA' },
              { name: 'PESAPAL', sub: 'PAYMENTS' },
              { name: 'FLUTTERWAVE', sub: 'PAN-AFRICA' },
              { name: 'PAYSTACK', sub: 'CHECKOUT' },
              { name: 'AWS CLOUD', sub: 'INFRASTRUCTURE' },
              { name: 'GOOGLE CLOUD', sub: 'AI & HOSTING' },
              { name: 'NEXT.JS', sub: 'FRAMEWORK' },
              { name: 'TWILIO', sub: 'SMS & OTP' },
              { name: 'POSTGRESQL', sub: 'ENCRYPTED DB' },
              { name: 'HUBSPOT', sub: 'GROWTH CRM' },
              // Duplicated for continuous loop
              { name: 'SAFARICOM', sub: 'M-PESA DARAJA' },
              { name: 'PESAPAL', sub: 'PAYMENTS' },
              { name: 'FLUTTERWAVE', sub: 'PAN-AFRICA' },
              { name: 'PAYSTACK', sub: 'CHECKOUT' },
              { name: 'AWS CLOUD', sub: 'INFRASTRUCTURE' },
              { name: 'GOOGLE CLOUD', sub: 'AI & HOSTING' },
              { name: 'NEXT.JS', sub: 'FRAMEWORK' },
              { name: 'TWILIO', sub: 'SMS & OTP' },
              { name: 'POSTGRESQL', sub: 'ENCRYPTED DB' },
              { name: 'HUBSPOT', sub: 'GROWTH CRM' },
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
         WHOM WE SERVE
         ═══════════════════════════════════════ */}
      <section className="bg-[#081836] py-14 lg:py-20 text-white relative overflow-hidden">
        {/* Background ambient lighting */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#0047AB]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* WHOM WE SERVE */}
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
            {subNavItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-gray-600 hover:text-[#0047AB] whitespace-nowrap font-semibold transition-colors"
              >
                {item}
              </a>
            ))}
            <Link
              href="/get-a-quote"
              className="ml-auto text-[#0047AB] font-bold whitespace-nowrap flex items-center space-x-1.5 hover:text-[#003A8A] transition-colors"
            >
              <span>Get Free Quote</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════
         7. Why Choose Us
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
            WHY CHOOSE US
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Lock className="w-6 h-6 text-[#0047AB]" />,
                stat: COMPANY_STATS.projectsDelivered,
                title: 'Full Source-Code & Cloud Ownership',
                description: `Every repository, schema, and cloud account built under our ${service.title.toLowerCase()} engagements stays permanently in your organization’s name.`,
              },
              {
                icon: <Code2 className="w-6 h-6 text-[#00C896]" />,
                stat: COMPANY_STATS.deliveryVelocity,
                title: 'Fixed-Scope Milestone Delivery',
                description: 'Clear written scope, weekly reviewable staging links, and transparent 40/40/20 milestone sign-offs with no runaway agency billing.',
              },
              {
                icon: <ShieldCheck className="w-6 h-6 text-[#0047AB]" />,
                stat: COMPANY_STATS.uptimeSLA,
                title: 'Security & Production Discipline',
                description: 'TLS 1.3 encryption, least-privilege RBAC, automated testing, and Kenya ODPC privacy awareness embedded into every release.',
              },
              {
                icon: <Zap className="w-6 h-6 text-[#00C896]" />,
                stat: 'Daraja & eTIMS',
                title: 'Kenya Payment & Tax Fluency',
                description: 'First-class experience shipping Safaricom M-Pesa STK/C2B/B2C, KRA eTIMS OSCU/VSCU, and local bank/SMS rails in production.',
              },
              {
                icon: <Clock className="w-6 h-6 text-[#0047AB]" />,
                stat: COMPANY_STATS.responseTime,
                title: 'Direct Access to Senior Engineers',
                description: 'Communicate directly with the Westlands, Nairobi engineers architecting and coding your system—never through layers of account managers.',
              },
              {
                icon: <Building2 className="w-6 h-6 text-[#00C896]" />,
                stat: COMPANY_STATS.businessesServed,
                title: 'East Africa & Global Delivery',
                description: 'Serving SMEs, SACCOs, NGOs, and startups across Kenya and Uganda alongside dedicated remote squads for UK and US clients.',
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
        </div>
      </section>

      {/* ═══════════════════════════════════════
         8. Our Expertise — Tabbed Interface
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
              {service.expertise.map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveExpertise(idx)}
                  className={`w-full text-left px-6 py-4 border-b border-gray-200 last:border-b-0 transition-colors font-medium text-sm ${activeExpertise === idx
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
              {service.expertise[activeExpertise] && (
                <div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    {service.expertise[activeExpertise].description}
                  </p>
                  <ul className="space-y-3">
                    {service.expertise[activeExpertise].bullets.map((bullet, idx) => (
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
         9. Our Process — 6 Steps Timeline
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
            BUILD YOUR {service.title.toUpperCase()} PROJECT IN {service.process.length} STEPS
          </motion.h2>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          {service.process.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 * index }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 py-8 ${index !== service.process.length - 1 ? 'border-b border-gray-200' : ''
                }`}
            >
              {/* Left: Step Name */}
              <div className="md:col-span-4 flex items-start space-x-4">
                <div className="w-10 h-10 bg-[#0047AB] rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {step.step}
                </div>
                <h3 className="text-lg font-bold text-[#1C1C1C] pt-1.5">{step.title}</h3>
              </div>

              {/* Right: Description + Details */}
              <div className="md:col-span-8">
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">
                  {step.description}
                </p>
                {step.details && step.details.length > 0 && (
                  <ul className="space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start space-x-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-[#00C896] rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-500">{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════
         10. CTA Banner with Stats
         ═══════════════════════════════════════ */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] leading-tight max-w-lg">
              READY TO START YOUR {service.title.toUpperCase()} PROJECT?
            </h2>

            <div className="flex flex-wrap items-center gap-6 lg:gap-10">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.businessesServed}</div>
                <div className="text-xs text-gray-500 mt-1">{COMPANY_STATS.businessesServedLabel}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.projectsDelivered}</div>
                <div className="text-xs text-gray-500 mt-1">{COMPANY_STATS.projectsDeliveredLabel}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0047AB]">{COMPANY_STATS.yearsOfExperience}</div>
                <div className="text-xs text-gray-500 mt-1">{COMPANY_STATS.yearsOfExperienceLabel}</div>
              </div>

              <Link
                href="/book-a-call"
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
         11. Industries We Serve
         ═══════════════════════════════════════ */}
      <section id="industries" className="py-16 bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-white"
            >
              INDUSTRIES WE SERVE
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.industries.map((industry, idx) => {
              const slug = titleToIndustrySlugMap[industry.title.toLowerCase().trim()] || 'fintech-payments';
              const href = `/industries/${slug}`;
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
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="text-[#FFD700] group-hover:scale-110 transition-transform">{industry.icon}</div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-wide group-hover:text-[#FFD700] transition-colors">
                          {industry.title}
                        </h3>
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
         12. Testimonials (Only render when verified testimonials exist)
         ═══════════════════════════════════════ */}
      {service.testimonials.length > 0 && (
        <section id="testimonials" className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-4"
            >
              TESTIMONIALS
            </motion.h2>
            <p className="text-gray-600 mb-10 max-w-2xl">
              Hear from businesses that have worked with us on {service.title.toLowerCase()} projects.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.testimonials.map((testimonial, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 * idx }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-100"
                >
                  <div className="flex items-center space-x-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FFD700] fill-current" />
                    ))}
                  </div>
                  <div className="relative mb-6">
                    <Quote className="w-8 h-8 text-gray-200 absolute -top-1 -left-1" />
                    <p className="text-gray-700 leading-relaxed text-sm pl-6 italic">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                    <div className="w-10 h-10 bg-[#0047AB] rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-[#1C1C1C] text-sm">{testimonial.name}</div>
                      <div className="text-xs text-gray-500">{testimonial.role}, {testimonial.company}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════
         13. Technologies We Use
         ═══════════════════════════════════════ */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#1C1C1C] mb-6">TECH STACK</h2>
          <div className="flex flex-wrap gap-3">
            {service.technologies.map((tech, index) => {
              const hireHref = getTechHireHref(tech);
              if (hireHref) {
                return (
                  <Link
                    key={index}
                    href={hireHref}
                    title={`Hire Dedicated ${tech} Developers`}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-[#0047AB] hover:text-[#0047AB] hover:shadow-sm transition-all"
                  >
                    {tech} →
                  </Link>
                );
              }
              return (
                <span
                  key={index}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:border-[#0047AB] hover:text-[#0047AB] transition-colors"
                >
                  {tech}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         14. Cases / Featured Case Studies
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
              Discover how our {service.title.toLowerCase()} services have transformed ambitious ideas into reliable, high-performing digital products across East Africa.
            </p>
          </motion.div>

          {/* Hero Featured Case Study */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-200 mb-8 hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 w-full bg-gray-100">
                <Image
                  src="/images/haoswipe1.png"
                  alt="HaoSwipe Nairobi property discovery mobile interface"
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#0047AB]/10 text-[#0047AB] px-2.5 py-1 rounded">
                    PropTech • Kenya
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-[#00C896]/10 text-[#00C896] px-2.5 py-1 rounded">
                    Cross-Platform Mobile
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1C1C1C] mb-3">
                  HaoSwipe: Kenyan Property Discovery &amp; Landlord Portal
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  A mobile property discovery platform built for Kenyan 4G networks with progressive WebP media loading, geospatial neighborhood filtering, and verified landlord enquiry routing.
                </p>
                <div className="flex items-center space-x-4">
                  <Link
                    href="/case-studies/haoswipe-real-estate-app"
                    onClick={() => trackEvent('portfolio_engagement', { project: 'HaoSwipe', location: service.id })}
                    className="inline-flex items-center space-x-2 text-[#0047AB] font-bold text-sm hover:text-[#003A8A] group"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Verified Canonical Case Studies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                slug: 'penta-o-sacco-core-banking',
                title: 'Penta-O SACCO Core Ledger',
                category: 'FinTech & Banking',
                country: 'Kenya',
                image: '/images/dashboard.png',
                alt: 'Penta-O SACCO digital savings, loan underwriting, and M-Pesa reconciliation portal',
                desc: 'Atomic double-entry savings & loan core ledger with automated Safaricom Daraja STK Push and C2B Paybill reconciliation.',
              },
              {
                slug: 'mediconsult-clinic-booking',
                title: 'MediConsult Clinic Scheduling',
                category: 'Healthcare (Demo View)',
                country: 'Kenya',
                image: '/images/cases/mediconsult-ui.jpg',
                alt: 'MediConsult clinic appointment calendar and outpatient scheduling demonstration view',
                desc: 'Outpatient triage, multi-doctor slot locking, ODPC-aware role permissions, and M-Pesa pre-consultation billing.',
              },
              {
                slug: 'agritech-yield-forecasting',
                title: 'AgriTech Yield & Telemetry Platform',
                category: 'Data & Analytics',
                country: 'Kenya',
                image: '/images/og/og-agriculture.jpg',
                alt: 'AgriTech regional crop telemetry and yield forecasting analytics platform',
                desc: 'Offline-tolerant field harvest ingestion, unit normalization pipelines, weather telemetry feeds, and forecasting dashboards.',
              },
            ].map((caseItem) => (
              <div
                key={caseItem.slug}
                className="group bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-[#0047AB]/30 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-gray-200 overflow-hidden">
                    <Image
                      src={caseItem.image}
                      alt={caseItem.alt}
                      fill
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-bold text-[#0047AB] uppercase tracking-wide mb-1.5">
                      {caseItem.category} • {caseItem.country}
                    </div>
                    <h3 className="font-bold text-base text-[#1C1C1C] mb-2 group-hover:text-[#0047AB] transition-colors leading-snug">
                      {caseItem.title}
                    </h3>
                    <p className="text-xs text-gray-600 leading-relaxed mb-4">
                      {caseItem.desc}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-0">
                  <Link
                    href={`/case-studies/${caseItem.slug}`}
                    onClick={() => trackEvent('portfolio_engagement', { project: caseItem.title, location: service.id })}
                    className="inline-flex items-center text-xs font-bold text-[#0047AB] group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>View Case Study</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* All Cases CTA Button */}
          <div className="text-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center space-x-2 bg-[#FFD700] hover:bg-[#E6C200] text-[#1C1C1C] px-8 py-3 rounded-lg font-bold text-sm shadow-md transition-colors"
            >
              <span>VIEW ALL CASE STUDIES</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         15. Pricing
         ═══════════════════════════════════════ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-3">
              FLEXIBLE PRICING
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              Transparent pricing that scales with your project scope and budget.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {Object.entries(service.pricing).map(([key, plan], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`rounded-xl p-6 transition-all duration-300 ${
                  'popular' in plan && plan.popular
                    ? 'bg-[#0047AB] text-white ring-2 ring-[#0047AB] shadow-xl scale-[1.03]'
                    : 'bg-white border border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                {'popular' in plan && plan.popular && (
                  <div className="bg-[#FFD700] text-[#1C1C1C] text-center py-1.5 px-4 rounded-full text-xs font-bold mb-4 inline-block">
                    Most Popular
                  </div>
                )}

                <h3 className={`text-xl font-bold mb-2 ${'popular' in plan && plan.popular ? 'text-white' : 'text-[#1C1C1C]'}`}>
                  {plan.name}
                </h3>
                <div className={`text-3xl font-bold mb-6 ${'popular' in plan && plan.popular ? 'text-[#FFD700]' : 'text-[#0047AB]'}`}>
                  {plan.price}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature: string, featureIndex: number) => (
                    <li key={featureIndex} className="flex items-start space-x-2">
                      <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${'popular' in plan && plan.popular ? 'text-[#FFD700]' : 'text-[#00C896]'}`} />
                      <span className={`text-sm ${'popular' in plan && plan.popular ? 'text-white/90' : 'text-gray-600'}`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`w-full py-3 px-6 rounded-lg font-bold text-sm text-center block transition-colors ${
                    'popular' in plan && plan.popular
                      ? 'bg-[#FFD700] text-[#1C1C1C] hover:bg-[#E6C200]'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         15. FAQ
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
              Common questions about our {service.title.toLowerCase()} services.
            </p>
          </motion.div>

          <div className="max-w-3xl space-y-3">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-gray-100"
                >
                  <button
                    id={`service-faq-btn-${index}`}
                    type="button"
                    className="flex justify-between items-center w-full p-5 text-left font-semibold text-[#1C1C1C] text-sm cursor-pointer"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`service-faq-answer-${index}`}
                  >
                    <span>{faq.question}</span>
                    <HelpCircle className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ml-4 ${isOpen ? 'rotate-180 text-[#0047AB]' : ''}`} />
                  </button>
                  <div
                    id={`service-faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`service-faq-btn-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 text-gray-600 leading-relaxed text-sm border-t border-gray-50 pt-3">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
         16. Final CTA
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
              BITWORKS — YOUR TRUSTED PARTNER FOR {service.title.toUpperCase()}
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Let&apos;s discuss your project requirements and build a solution that drives real business results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-[#FFD700] text-[#1C1C1C] px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-[#E6C200] transition-colors flex items-center justify-center space-x-2 shadow-lg"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies"
                className="border border-white/20 text-white px-8 py-3.5 rounded-lg font-bold text-sm hover:bg-white/10 transition-colors"
              >
                View Case Studies
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}