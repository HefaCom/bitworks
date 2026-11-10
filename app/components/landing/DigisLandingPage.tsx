'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Mail,
  ChevronRight,
  Lock,
  Play,
  Shield,
  Phone,
  Clock,
  X,
  MessageSquare,
  CheckCircle2,
  Quote,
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
} from '../icons/PartnerLogos';
import { CompanyMarquee, CertificationsMarquee } from '../ui/CompanyMarquee';
import HeroArchitectureShowcase from './HeroArchitectureShowcase';
import CaseShowcaseSection from './CaseShowcaseSection';
import {
  VIDEO_TESTIMONIALS,
  VideoTestimonialCase,
  DELIVERY_STAGES,
  ABOUT_METRICS,
  WHY_CHOOSE_ITEMS,
  CLUTCH_REVIEWS,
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
  const [activeVideoCase, setActiveVideoCase] = useState<VideoTestimonialCase | null>(null);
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

  const heroContent = {
    title: 'AI-NATIVE OFFSHORE SOFTWARE DEVELOPMENT COMPANY',
    subtitle:
      region === 'uk'
        ? `Hire dedicated developers who ship ${COMPANY_STATS.deliveryVelocity} faster with AI. Certified AI-native software delivery by verified engineering squads with London timezone overlap and full GDPR compliance.`
        : region === 'us'
          ? `Hire dedicated developers who ship ${COMPANY_STATS.deliveryVelocity} faster with AI. Certified AI-native software delivery by verified engineering squads with daily EST/PST co-working overlap and US-standard MSAs.`
          : `Hire dedicated developers who ship ${COMPANY_STATS.deliveryVelocity} faster with AI. Certified AI-native software delivery by verified engineering squads with ${COMPANY_STATS.projectsDelivered} delivered systems.`,
    secondarySubtitle:
      'Accelerate time-to-market with specialized architectural pods, strict SLA uptime, and full IP ownership.',
    phone: region === 'uk' ? '+44 20 7946 0912' : '+254 707 615 535',
    ctaBtn: 'SCHEDULE A CALL WITH AN EXPERT',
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

  const partners = [
    { label: 'Select Tier Partner', logo: <AwsPartnerLogo className="h-8 w-auto" /> },
    { label: 'Build Partner', logo: <GoogleCloudPartnerLogo className="h-8 w-auto" /> },
    { label: 'Verified Partner', logo: <StripePartnerLogo className="h-7 w-auto" /> },
    { label: 'Solutions Partner', logo: <MicrosoftPartnerLogo className="h-8 w-auto" /> },
    { label: 'InfoSec Certified', logo: <Iso27001Logo className="h-9 w-auto" /> },
    { label: 'Privacy Audited', logo: <GdprAuditLogo className="h-9 w-auto" /> },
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
              {/* Left Column: Positioning, Dual CTAs & Verifiable Trust Metrics */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="lg:col-span-6"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono font-bold text-[#E5A83B] tracking-wider uppercase mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ISO 27001 • {COMPANY_STATS.deliveryVelocity} AI-Native Velocity</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-white tracking-tight uppercase leading-[1.08] mb-4">
                  AI-Native Offshore{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5A83B] to-[#F7D184]">
                    Software Development
                  </span>{' '}
                  Company
                </h1>

                <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-3 max-w-xl">
                  {heroContent.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-slate-400 mb-6 max-w-xl">
                  {heroContent.secondarySubtitle}
                </p>

                {/* Primary + Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3 mb-7">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider shadow-xl shadow-[#E5A83B]/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{heroContent.ctaBtn}</span>
                  </a>

                  <a
                    href="#cases"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/15 font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
                  >
                    <span>View Live Systems</span>
                    <ArrowRight className="w-4 h-4 text-[#E5A83B]" />
                  </a>
                </div>

                {/* High-Contrast Metric Bar */}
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

                  <a
                    href="https://clutch.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 group hover:opacity-90 transition-opacity whitespace-nowrap"
                  >
                    <div className="w-7 h-7 rounded-full bg-white text-[#081836] flex items-center justify-center font-black text-xs shadow-sm shrink-0">
                      C
                    </div>
                    <div>
                      <div className="flex items-center space-x-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-[#E5A83B] fill-current" />
                        ))}
                      </div>
                      <div className="text-[11px] font-bold text-white">
                        {COMPANY_STATS.clientRating}{' '}
                        <span className="font-normal text-slate-400">on Clutch</span>
                      </div>
                    </div>
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Interactive Architecture & Delivery Control Plane */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="lg:col-span-6"
              >
                <HeroArchitectureShowcase />
              </motion.div>
            </div>

            {/* Seamless Dark Brand & Cloud Partner Marquee */}
            <div className="mt-12 sm:mt-14 pt-8 border-t border-white/10">
              <div className="text-center mb-4">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                  Trusted by Forward-Thinking Enterprises &amp; Fast-Scaling Startups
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
                  How BitWorks Ships {COMPANY_STATS.deliveryVelocity} Faster
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#081836] uppercase tracking-tight">
                  Dedicated Squads From Spec to Production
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

            {/* Integrated Certified AI Banner with Bespoke Geometric Seal */}
            <div className="mt-14 p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-white/[0.07] via-[#0B234D] to-white/[0.05] border border-white/15 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                {/* Crisp Geometric Vector Certified Seal */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
                    <circle
                      cx="60"
                      cy="60"
                      r="54"
                      fill="#06122B"
                      stroke="#E5A83B"
                      strokeWidth="2.5"
                      strokeDasharray="6 3"
                    />
                    <circle cx="60" cy="60" r="44" fill="#0B234D" stroke="#3B82F6" strokeWidth="1.5" />
                    <path
                      d="M60 22 L66 34 L79 34 L69 42 L72 55 L60 47 L48 55 L51 42 L41 34 L54 34 Z"
                      fill="#E5A83B"
                    />
                    <text
                      x="60"
                      y="73"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9.5"
                      fontWeight="900"
                      fontFamily="monospace"
                    >
                      CERTIFIED
                    </text>
                    <text
                      x="60"
                      y="86"
                      textAnchor="middle"
                      fill="#E5A83B"
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      AI PARTNER
                    </text>
                  </svg>
                </div>

                <div>
                  <h3 className="text-lg sm:text-2xl font-black text-white uppercase tracking-tight mb-2 text-center sm:text-left">
                    We didn&apos;t just add AI to our pitch deck. We got certified.
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl text-center sm:text-left">
                    True innovation requires disciplined mastery. Our architects undergo rigorous verification in AI-native engineering, automated test harnesses, and cloud security before shipping production code.
                  </p>
                </div>
              </div>

              <a
                href="#contact-form"
                className="px-6 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider whitespace-nowrap flex-shrink-0 shadow-lg transition-transform hover:scale-105"
              >
                Verify Credentials
              </a>
            </div>

            {/* Partnership & Certifications 6-Card Grid */}
            <div className="mt-14">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    Cloud Ecosystem &amp; Security Accreditations
                  </span>
                </div>
                <Link
                  href={`${regionPrefix}/compliance`}
                  className="text-xs font-bold text-[#E5A83B] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore Security &amp; Compliance</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
                {partners.map((p) => (
                  <div
                    key={p.label}
                    className="p-4 bg-white rounded-xl border border-slate-200/90 shadow-sm flex flex-col items-center justify-center text-center hover:scale-[1.03] transition-transform min-h-[100px]"
                  >
                    <div className="mb-1.5">{p.logo}</div>
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wide">
                      {p.label}
                    </span>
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
           8. TESTIMONIALS (Video Case Studies + Clutch Proof)
           ═══════════════════════════════════════ */}
        <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
                Verified Client Voices
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight">
                Testimonials &amp; Executive Proof
              </h2>
            </div>

            {/* 2 Large Video Case Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              {VIDEO_TESTIMONIALS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveVideoCase(item)}
                  aria-label={`Play video case study from ${item.name}, ${item.role}`}
                  className="relative rounded-3xl overflow-hidden bg-slate-900 text-white text-left shadow-lg border border-slate-800 hover:border-[#E5A83B]/60 min-h-[300px] sm:min-h-[340px] flex flex-col justify-between group p-6 sm:p-8 cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0047AB] transition-all"
                >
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

                  <div className="absolute inset-0 bg-gradient-to-t from-[#081836] via-[#081836]/75 to-[#081836]/20 z-10" />

                  <div className="relative z-20 flex items-center justify-between w-full">
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#081836]/80 backdrop-blur-sm text-[#E5A83B] border border-white/20">
                      {item.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-200 opacity-80 group-hover:opacity-100">
                      Watch Story →
                    </span>
                  </div>

                  <div className="relative z-20 flex-1 flex items-center justify-center my-4 w-full">
                    <div className="w-16 h-16 rounded-full bg-[#081836]/90 border-2 border-white/75 text-white flex items-center justify-center group-hover:scale-110 group-hover:bg-[#E5A83B] group-hover:text-[#081836] group-hover:border-[#E5A83B] transition-all shadow-2xl">
                      <Play className="w-6 h-6 fill-current ml-1" />
                    </div>
                  </div>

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
                    <p className="text-xs sm:text-sm text-slate-200 italic">&ldquo;{item.quote}&rdquo;</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Interactive Video Modal */}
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

            {/* 3 Executive Clutch Review Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CLUTCH_REVIEWS.map((rev) => (
                <div
                  key={rev.name}
                  className="p-6 bg-[#F8FAFC] rounded-2xl border border-slate-200 flex flex-col justify-between relative overflow-hidden"
                >
                  <Quote className="w-8 h-8 text-slate-200 absolute top-5 right-5 pointer-events-none" />
                  <div>
                    <div className="flex items-center space-x-1 mb-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 text-[#E5A83B] fill-current" />
                      ))}
                      <span className="text-[11px] font-bold text-[#081836] ml-2">Clutch 5.0</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-5 relative z-10">
                      &ldquo;{rev.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-200">
                    <div className="text-xs font-bold text-[#081836]">{rev.name}</div>
                    <div className="text-[11px] text-slate-500">{rev.role}</div>
                  </div>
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
                      <strong>Compliance:</strong> ISO 27001 &amp; GDPR Ready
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
