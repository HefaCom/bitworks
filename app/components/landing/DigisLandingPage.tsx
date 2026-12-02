'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  ChevronRight,
  Lock,
  Shield,
  Phone,
  Clock,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import Navigation from '../Navigation';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import { submitContactInquiry, DEFAULT_CONTACT_ERROR } from '@/lib/contact-client';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { getTechHireHref } from '../../utils/techHireLinks';
import {
  NextJsStackLogo,
  DarajaStackLogo,
  KoboOdkStackLogo,
  PythonLaravelStackLogo,
  SecurityTlsBadge,
  ClientIpBadge,
} from '../icons/PartnerLogos';
import { CompanyMarquee, CertificationsMarquee } from '../ui/CompanyMarquee';
import HeroArchitectureShowcase from './HeroArchitectureShowcase';
import CaseShowcaseSection from './CaseShowcaseSection';
import {
  DELIVERY_STAGES,
  ABOUT_METRICS,
  WHY_CHOOSE_ITEMS,
  VERIFIED_PROOF_HIGHLIGHTS,
  TECH_CATEGORIES,
  getServicesList,
} from './landing-data';

export interface DigisLandingPageProps {
  region?: 'uk' | 'us';
}

export default function DigisLandingPage({ region }: DigisLandingPageProps) {
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [activeDeliveryStep, setActiveDeliveryStep] = useState(0);
  const [activeTechCategory, setActiveTechCategory] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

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

  const heroContent = {
    badge: region === 'uk' ? 'UK / GMT Overlap Squads' : region === 'us' ? 'US / EST Overlap Squads' : 'Nairobi Software & Integration Studio',
    headlineTop: region ? 'Dedicated Engineering' : 'Software, M-Pesa & M&E',
    headlineAccent: region ? 'Squads From' : 'Systems Built in',
    headlineBottom: region ? 'Nairobi to Your Stack' : 'Kenya for Growth',
    subtitle:
      region === 'uk'
        ? 'Dedicated React, Next.js, Laravel, Python, and AI engineers in Westlands, Nairobi with 6+ hours daily London GMT/BST overlap, transparent GBP rates, and direct GitHub ownership.'
        : region === 'us'
          ? 'Senior Next.js, Python, Go, Mobile, and AI engineers integrated directly into your Slack, Linear, and GitHub workflows with EST morning overlap and clean US IP terms.'
          : 'Productized M-Pesa Daraja sprints, KRA eTIMS integrations, custom SACCO/SME web & mobile apps, and offline NGO M&E platforms—engineered in Westlands, Nairobi with upfront KES/USD pricing.',
    secondarySubtitle:
      region
        ? 'Scale delivery capacity without recruiting delays, strict NDAs, and clean IP ownership from Day 1.'
        : 'Serving Kenyan & East African SMEs, NGOs & donors (/ngo), and dedicated US (/us) & UK (/uk) product squads.',
    phone: '+254 707 615 535',
    ctaBtn: region ? 'Book a 30-Min Engineering Call' : 'Get a Scoped Quote in 24h',
    ctaHref: region ? '/book-a-call' : '/get-a-quote',
  };

  const getServiceLink = (slug: string) => {
    if (region === 'uk') return `/uk/services/${slug}`;
    if (region === 'us') return `/us/services/${slug}`;
    return `/services/${slug}`;
  };

  const servicesList = getServicesList(getServiceLink, regionPrefix);
  const activeService = servicesList[activeServiceTab] || servicesList[0];
  const activeStage = DELIVERY_STAGES[activeDeliveryStep] || DELIVERY_STAGES[0];
  const activeTech = TECH_CATEGORIES[activeTechCategory] || TECH_CATEGORIES[0];

  const verifiedStandards = [
    { label: 'Core Web Stack', badge: <NextJsStackLogo className="w-full justify-center" /> },
    { label: 'Kenya Payments', badge: <DarajaStackLogo className="w-full justify-center" /> },
    { label: 'NGO & M&E Data', badge: <KoboOdkStackLogo className="w-full justify-center" /> },
    { label: 'API Engineering', badge: <PythonLaravelStackLogo className="w-full justify-center" /> },
    { label: 'Encryption Controls', badge: <SecurityTlsBadge className="w-full justify-center" /> },
    { label: 'Source Ownership', badge: <ClientIpBadge className="w-full justify-center" /> },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/25 selection:text-[#081836]">
        {/* ═══════════════════════════════════════
           1. Header Navigation
           ═══════════════════════════════════════ */}
        {region ? <GeoNavigation region={region} /> : <Navigation />}

        {/* ═══════════════════════════════════════
           2. Deep Midnight Studio Hero Canvas
           ═══════════════════════════════════════ */}
        <section className="pt-24 sm:pt-28 pb-10 sm:pb-14 bg-[#07162C] text-white relative overflow-hidden">
          {/* Architectural grid + subtle atmospheric glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] rounded-full bg-[#0047AB]/25 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-0 w-[420px] h-[420px] rounded-full bg-[#E5A83B]/10 blur-[120px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Immediate SSR Paint (no opacity: 0 delay blocking LCP) */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono font-bold text-[#E5A83B] tracking-wider uppercase mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{heroContent.badge}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight uppercase leading-[1.08] mb-4">
                  {heroContent.headlineTop}{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5A83B] to-[#F7D184]">
                    {heroContent.headlineAccent}
                  </span>{' '}
                  {heroContent.headlineBottom}
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-3 max-w-xl">
                  {heroContent.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-300 mb-6 max-w-xl">
                  {heroContent.secondarySubtitle}
                </p>

                {/* Primary + Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3 mb-7">
                  <Link
                    href={heroContent.ctaHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-[#E5A83B]/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{heroContent.ctaBtn}</span>
                  </Link>

                  <Link
                    href={region ? '/book-a-call' : '/pricing'}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
                  >
                    <span>{region ? 'View Calendar Slots' : 'View KES / USD Pricing'}</span>
                    <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
                  </Link>

                  {!region && (
                    <div className="w-full flex flex-wrap gap-3 text-xs pt-1">
                      <Link href="/us" className="text-slate-300 hover:text-[#E5A83B] underline">
                        Hiring US-Overlap Squads? → /us
                      </Link>
                      <span className="text-slate-600">·</span>
                      <Link href="/uk" className="text-slate-300 hover:text-[#E5A83B] underline">
                        UK GMT Teams → /uk
                      </Link>
                      <span className="text-slate-600">·</span>
                      <Link href="/tools/daraja-error-decoder" className="text-slate-300 hover:text-[#E5A83B] underline">
                        Daraja Error Decoder
                      </Link>
                    </div>
                  )}
                </div>

                {/* Verifiable Operational Pillars Bar */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-nowrap items-center gap-4 pt-5 border-t border-white/15">
                  <div className="sm:pr-4 sm:border-r sm:border-white/15 whitespace-nowrap">
                    <div className="text-xl sm:text-2xl font-black text-white leading-none mb-1">
                      {COMPANY_STATS.projectsDelivered}
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium">
                      {COMPANY_STATS.projectsDeliveredLabel}
                    </div>
                  </div>

                  <div className="sm:pr-4 sm:border-r sm:border-white/15 whitespace-nowrap">
                    <div className="text-xl sm:text-2xl font-black text-white leading-none mb-1">
                      {COMPANY_STATS.businessesServed}
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium">
                      {COMPANY_STATS.businessesServedLabel}
                    </div>
                  </div>

                  <div className="sm:pr-4 sm:border-r sm:border-white/15 whitespace-nowrap">
                    <div className="text-xl sm:text-2xl font-black text-white leading-none mb-1">
                      {COMPANY_STATS.yearsOfExperience}
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium">
                      {COMPANY_STATS.yearsOfExperienceLabel}
                    </div>
                  </div>

                  <Link
                    href="/reviews"
                    className="flex items-center space-x-2 group hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#E5A83B] text-[#081836] flex items-center justify-center font-black text-xs shadow-sm shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white">
                        {COMPANY_STATS.clientRating}
                      </div>
                      <div className="text-[10px] text-slate-300 group-hover:underline">
                        Inspect Work &amp; References
                      </div>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Architecture & Delivery Control Plane */}
              <div className="lg:col-span-6">
                <HeroArchitectureShowcase />
              </div>
            </div>

            {/* Clean Core Stack & Ecosystem Marquee */}
            <div className="mt-12 sm:mt-14 pt-8 border-t border-white/10">
              <div className="text-center mb-4">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-300 uppercase tracking-widest">
                  Core Engineering Platforms &amp; Payment Rails We Build On
                </span>
              </div>
              <CompanyMarquee variant="dark" speed="normal" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           3. Interactive Engineering Delivery Pipeline
           ═══════════════════════════════════════ */}
        <section className="py-14 sm:py-20 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
                  How BitWorks Ships Production Systems
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#081836] uppercase tracking-tight">
                  From Scoped Blueprint to Clean Ownership
                </h2>
              </div>
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#081836] hover:bg-[#0047AB] text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-colors self-start lg:self-auto"
              >
                <span>Start Discovery Call</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5A83B]" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* 4 Step Cards Selector */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DELIVERY_STAGES.map((stage, idx) => {
                  const StageIcon = stage.icon;
                  const active = idx === activeDeliveryStep;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveDeliveryStep(idx)}
                      className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        active
                          ? 'bg-[#081836] text-white border-[#081836] shadow-lg ring-2 ring-[#E5A83B]/40'
                          : 'bg-[#F8FAFC] hover:bg-white text-[#081836] border-slate-200 hover:border-[#0047AB]/50'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`text-xs font-mono font-black px-2 py-0.5 rounded ${
                              active ? 'bg-[#E5A83B] text-[#081836]' : 'bg-blue-50 text-[#0047AB]'
                            }`}
                          >
                            STEP {stage.step}
                          </span>
                          <StageIcon className={`w-4 h-4 ${active ? 'text-[#E5A83B]' : 'text-slate-400'}`} />
                        </div>
                        <h3 className={`text-sm sm:text-base font-black mb-1 ${active ? 'text-white' : 'text-[#081836]'}`}>
                          {stage.title}
                        </h3>
                      </div>
                      <div className={`text-[11px] font-mono mt-3 ${active ? 'text-emerald-300' : 'text-slate-500'}`}>
                        Cadence: {stage.cadence}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Deliverable Inspector */}
              <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.step}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                        Phase {activeStage.step} • {activeStage.cadence}
                      </span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <h3 className="text-xl font-black text-[#081836]">{activeStage.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeStage.summary}</p>
                    <div className="pt-3 border-t border-slate-200 space-y-2.5">
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Concrete Phase Deliverables
                      </div>
                      {activeStage.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs font-semibold text-[#081836]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           4. OUR SERVICES (Asymmetric Blueprint Explorer)
           ═══════════════════════════════════════ */}
        <section
          id="services"
          className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl mb-12">
              <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
                Full-Lifecycle Capabilities
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight">
                Our Engineering Services
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Numbered Service Selector */}
              <div className="lg:col-span-5 space-y-2">
                {servicesList.map((srv, idx) => {
                  const isActive = activeServiceTab === idx;
                  const SrvIcon = srv.icon;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setActiveServiceTab(idx)}
                      className={`relative w-full text-left p-4 rounded-xl transition-all flex items-center justify-between group cursor-pointer ${
                        isActive
                          ? 'text-white font-extrabold shadow-lg'
                          : 'bg-white hover:bg-slate-50 text-[#081836] border border-slate-200/90 font-bold'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="service-active-indicator"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-[#081836] border-l-4 border-l-[#E5A83B]"
                        />
                      )}
                      <div className="relative z-10 flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            isActive ? 'bg-white/10 text-[#E5A83B]' : 'bg-slate-100 text-[#0047AB]'
                          }`}
                        >
                          <SrvIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <span
                            className={`text-[10px] font-mono block leading-none mb-0.5 ${
                              isActive ? 'text-[#E5A83B]' : 'text-slate-400'
                            }`}
                          >
                            {srv.number}
                          </span>
                          <span className="text-sm sm:text-base">{srv.title}</span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`relative z-10 w-5 h-5 flex-shrink-0 transition-transform ${
                          isActive ? 'rotate-90 text-[#E5A83B]' : 'text-slate-400 group-hover:translate-x-1'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Animated Capability Detail Card */}
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB] bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                        Practice {activeService.number}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-[#081836] mb-2">
                      {activeService.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#0047AB] font-bold mb-5">
                      {activeService.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3.5">
                      {activeService.description1}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {activeService.description2}
                    </p>

                    {/* Architectural Spec Strip */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {activeService.specs.map((sp) => (
                        <div
                          key={sp.label}
                          className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/80"
                        >
                          <div className="text-[10px] font-mono uppercase text-slate-400">{sp.label}</div>
                          <div className="text-xs sm:text-sm font-black text-[#081836] mt-0.5">{sp.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Sub-services Grid */}
                    <div className="border-t border-slate-200 pt-6 mb-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeService.subServices.map((sub, sIdx) => (
                          <Link
                            key={sIdx}
                            href={sub.href}
                            className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#0047AB] hover:bg-white text-xs font-semibold text-[#081836] hover:text-[#0047AB] transition-all group"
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
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider transition-colors shadow-sm"
                      >
                        <span>Explore Practice</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href="#contact-form"
                        className="text-xs font-bold text-[#0047AB] hover:underline"
                      >
                        Schedule Engineering Discovery →
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           5. CASES (Interactive Spotlight + 3-Card Bento Grid)
           ═══════════════════════════════════════ */}
        <CaseShowcaseSection />

        {/* ═══════════════════════════════════════
           6. STUDIO ETHOS, CERTIFIED AI SEAL & CLOUD PARTNERS (Deep Midnight #07162C)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-[#07162C] text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-[#0047AB]/20 blur-[120px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: About BitWorks (6-tile bento) */}
              <div className="lg:col-span-6">
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#E5A83B] mb-2">
                  Who Builds Your Systems
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-8">
                  About BitWorks
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  {ABOUT_METRICS.map((item) => (
                    <div
                      key={item.label}
                      className="p-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-[#E5A83B]/40 transition-all"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">
                        {item.value}
                      </div>
                      <div className="text-xs font-bold uppercase text-white mb-1">{item.label}</div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Why Choose Us */}
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#E5A83B] mb-2">
                  The Engineering Standard
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-8">
                  Why Choose Us
                </h2>

                {WHY_CHOOSE_ITEMS.map((item) => {
                  const IconComp = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 hover:border-[#E5A83B]/40 transition-colors flex items-start space-x-4"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0047AB] to-blue-700 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Engineering Controls & Ownership Banner (Zero Self-Issued Cert Seals) */}
            <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-white/[0.07] via-[#0B234D] to-white/[0.05] border border-white/15 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-[#E5A83B]/15 border border-[#E5A83B]/40 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-8 h-8 text-[#E5A83B]" />
                </div>

                <div>
                  <h3 className="text-lg sm:text-2xl font-black text-white uppercase tracking-tight mb-2 text-center sm:text-left">
                    Honest Engineering Security &amp; Direct Code Ownership
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl text-center sm:text-left">
                    Every repository uses TLS 1.3 in transit, encryption at rest, parameterized queries, least-privilege RBAC, and automated CI checks inside cloud accounts controlled directly by your organization.
                  </p>
                </div>
              </div>

              <Link
                href="/about"
                className="px-6 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider whitespace-nowrap flex-shrink-0 shadow-lg transition-transform hover:scale-105"
              >
                Review Our Practices
              </Link>
            </div>

            {/* Verified Stack & Practice 6-Card Grid */}
            <div className="mt-14">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-widest block">
                    Core Platforms &amp; Implemented Security Controls
                  </span>
                </div>
                <Link
                  href="/about"
                  className="text-xs font-bold text-[#E5A83B] hover:underline inline-flex items-center gap-1"
                >
                  <span>About Our Studio &amp; Team</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
                {verifiedStandards.map((item) => (
                  <div
                    key={item.label}
                    className="p-3 bg-white rounded-xl border border-slate-200/90 shadow-sm flex flex-col items-center justify-center text-center min-h-[84px]"
                  >
                    {item.badge}
                  </div>
                ))}
              </div>

              <CertificationsMarquee variant="dark" speed="normal" />
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           7. TECH STACK MATRIX
           ═══════════════════════════════════════ */}
        <section
          id="tech-stack"
          className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200 relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
                  Vetted Talent By Specialization
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight">
                  Tech Stack: Our Engineering Depth
                </h2>
              </div>

              {/* Segmented Category Tabs */}
              <div
                className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 border border-slate-200"
                role="tablist"
                aria-label="Technology stack categories"
              >
                {TECH_CATEGORIES.map((cat, idx) => {
                  const isActive = activeTechCategory === idx;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTechCategory(idx)}
                      className={`relative px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                        isActive ? 'text-white' : 'text-slate-700 hover:text-[#081836]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tech-cat-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-[#081836] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{cat.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-[#0047AB] block mb-2">
                      Category Overview
                    </span>
                    <h3 className="text-xl font-black text-[#081836] mb-3">{activeTech.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {activeTech.description}
                    </p>
                    <div className="mb-6 pt-4 border-t border-slate-100">
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-400 block mb-2.5">
                        FRAMEWORKS &amp; TOOLING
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
                                className="inline-block px-2.5 py-1 rounded-md bg-slate-100 hover:bg-[#0047AB] hover:text-white text-slate-700 text-[11px] font-mono transition-colors"
                              >
                                {fwClean}
                              </Link>
                            );
                          }
                          return (
                            <span
                              key={fwIdx}
                              className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-mono"
                            >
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
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider transition-all hover:shadow-md"
                  >
                    <span>Hire {activeTech.name} Team</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="lg:col-span-8">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {activeTech.techs.map((t) => {
                      const href = regionPrefix ? `${regionPrefix}/${t.slug}` : `/${t.slug}`;
                      return (
                        <Link
                          key={t.name}
                          href={href}
                          title={`Hire ${t.name} Developers`}
                          className="p-5 bg-white rounded-2xl border border-slate-200 shadow-xs hover:border-[#0047AB] hover:shadow-md transition-all flex flex-col justify-between group"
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
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           8. VERIFIABLE ENGINEERING PROOF & PUBLIC TOOLS
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
                Show, Don&apos;t Claim
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight">
                Live Engineering Proof &amp; Public Utilities
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_PROOF_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-[#0047AB]/40 transition-colors"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#081836] mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                      {item.summary}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:underline"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           9. STUDIO CONSULTATION & NDA BRIEF (#contact-form)
           ═══════════════════════════════════════ */}
        <section
          id="contact-form"
          className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#F8FAFC] border-t border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-[#07162C] text-white border border-white/10 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left 5 Columns: Engagement Roadmap & Direct Channels */}
              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 bg-gradient-to-br from-[#0B234D] to-[#07162C] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between space-y-8">
                <div>
                  <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#E5A83B] mb-2">
                    Start A Conversation
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight mb-3">
                    Tell Us About Your Project
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-8">
                    Speak directly with a senior BitWorks solutions architect—no scripted sales layers.
                  </p>

                  {/* 3-Step Onboarding Expectations */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#E5A83B] text-[#081836] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">Architect Response ({COMPANY_STATS.responseTime})</div>
                        <div className="text-[11px] text-slate-300">We review your technical scope and match domain leads.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-white/15 text-[#E5A83B] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">Mutual NDA &amp; Architecture Brief (24h)</div>
                        <div className="text-[11px] text-slate-300">Receive timeline milestones, pod composition, and transparent pricing.</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-white/15 text-[#E5A83B] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">Engineering Squad Kickoff (48h)</div>
                        <div className="text-[11px] text-slate-300">Direct Slack/Jira integration with 100% IP &amp; source ownership.</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Contact Links */}
                <div className="pt-6 border-t border-white/15 space-y-3">
                  <div className="flex items-center space-x-2.5 text-xs text-slate-200">
                    <Phone className="w-4 h-4 text-[#E5A83B]" />
                    <span>
                      <strong>Direct Line:</strong> {heroContent.phone}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-xs text-slate-200">
                    <Clock className="w-4 h-4 text-sky-400" />
                    <span>
                      <strong>Turnaround:</strong> NDA &amp; estimate within 24 hours
                    </span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-xs text-slate-200">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    <span>
                      <strong>Security:</strong> Mutual NDA, TLS 1.3 &amp; 100% Client IP
                    </span>
                  </div>

                  <a
                    href="https://wa.me/254707615535"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-xs font-bold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Chat Directly on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right 7 Columns: Consultation Brief Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-7 p-8 sm:p-10 lg:p-12 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="e.g. David Morrison"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Business Email *
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      placeholder="david@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      placeholder={heroContent.phone}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-company"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      id="lead-company"
                      type="text"
                      placeholder="e.g. Acme FinTech Corp"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-message"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-2"
                  >
                    Project Scope &amp; Requirements *
                  </label>
                  <textarea
                    id="lead-message"
                    required
                    rows={4}
                    placeholder="Tell us about your project goals, timeline, and stack..."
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
                  <label
                    htmlFor="nda-checkbox"
                    className="text-xs text-slate-300 flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#E5A83B]" />
                    <span>
                      I would like a Non-Disclosure Agreement (NDA) executed before sharing project specs
                    </span>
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
                    className="w-full sm:w-auto px-10 py-4 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                  >
                    {formStatus === 'submitting' ? 'Submitting...' : 'Send Project Brief'}
                  </button>
                  <span className="text-[11px] text-slate-400">
                    Protected under mutual NDA confidentiality.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════
           10. Footer
           ═══════════════════════════════════════ */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
