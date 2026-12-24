'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Lock,
  Shield,
  Phone,
  Clock,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import Navigation from '../Navigation';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import { submitContactInquiry, DEFAULT_CONTACT_ERROR } from '@/lib/contact-client';
import { trackEvent, captureAttributionParams, type SegmentType } from '@/lib/analytics';
import { COMPANY_STATS } from '../../../lib/company-stats';
import { getTechHireHref } from '../../utils/techHireLinks';
import { CompanyMarquee } from '../ui/CompanyMarquee';
import HeroArchitectureShowcase from './HeroArchitectureShowcase';
import CaseShowcaseSection from './CaseShowcaseSection';
import FaqAccordion from '../studio/FaqAccordion';
import {
  DELIVERY_STAGES,
  ABOUT_METRICS,
  WHY_CHOOSE_ITEMS,
  VERIFIED_PROOF_HIGHLIGHTS,
  TECH_CATEGORIES,
  HOMEPAGE_KENYA_SERVICES,
  HOMEPAGE_FAQS,
  getServicesList,
} from './landing-data';

export interface DigisLandingPageProps {
  region?: 'uk' | 'us';
}

export default function DigisLandingPage({ region }: DigisLandingPageProps) {
  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [activeDeliveryStep, setActiveDeliveryStep] = useState(0);
  const [activeTechCategory, setActiveTechCategory] = useState(0);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    nda: false,
    website_url: '',
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.website_url) return;
    setFormStatus('submitting');
    setFormError('');

    const attribution = captureAttributionParams();
    const segment: SegmentType = region ? 'us_uk' : 'ke_sme';
    const result = await submitContactInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company,
      segment: region ? 'us_uk' : 'ke_sme',
      currency: region === 'uk' ? 'GBP' : region === 'us' ? 'USD' : 'KES',
      message: `[Homepage Lead - Region: ${region || 'Global'}] (Company: ${formData.company}) ${formData.message} (NDA requested: ${formData.nda})`,
      website_url: formData.website_url,
      ...attribution,
    });
    if (result.ok) {
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', company: '', message: '', nda: false, website_url: '' });
      trackEvent('generate_lead', {
        lead_source: 'homepage_brief',
        segment,
        source_page: region ? `/${region}` : '/',
      });
    } else {
      setFormError(result.error || DEFAULT_CONTACT_ERROR);
      setFormStatus('error');
    }
  };

  const regionPrefix = region ? `/${region}` : '';

  const heroContent = {
    badge:
      region === 'uk'
        ? 'UK / GMT Overlap Squads'
        : region === 'us'
          ? 'US / EST Overlap Squads'
          : 'Westlands, Nairobi · Software Engineering & Systems Integration',
    headlineLead: region ? 'Dedicated engineering squads ' : 'Custom Software, Web & Mobile Applications ',
    headlineAccent: region ? 'shipped from Nairobi' : 'Built for Kenyan',
    headlineTail: region ? ' into your stack.' : ' Businesses.',
    subtitle:
      region === 'uk'
        ? 'Senior React, Next.js, Laravel, Python, and AI engineers in Nairobi working 6+ hours of daily London GMT/BST overlap with transparent GBP retainers and full source ownership.'
        : region === 'us'
          ? 'Senior Next.js, Python, Go, Mobile, and AI engineers embedded directly into your Slack, Linear, and GitHub workflows with EST morning overlap and clean US IP terms.'
          : 'BitWorks is a Nairobi software development company helping Kenyan businesses, SACCOs, and NGOs replace slow manual processes and launch dependable websites, custom operational software, mobile apps, M-Pesa Daraja & KRA eTIMS integrations, and AI workflows—with 100% source-code ownership.',
    phone: '+254 707 615 535',
    ctaBtn: region ? 'Book a 30-Min Discovery Call' : 'Request a Project Quote',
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#071124] selection:bg-[#00C896]/25 selection:text-[#071124]">
        {/* 1. Navigation */}
        {region ? <GeoNavigation region={region} /> : <Navigation />}

        {/* 2. Obsidian Studio Hero */}
        <section className="pt-28 sm:pt-32 pb-12 sm:pb-16 bg-[#040914] text-white relative overflow-hidden">
          {/* Architectural coordinate hairline grid + radial spotlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 w-[640px] h-[640px] rounded-full bg-[#0047AB]/25 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-24 w-[480px] h-[480px] rounded-full bg-[#00C896]/12 blur-[140px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Editorial Copy Column (Immediate SSR LCP Paint) */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200 mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C896]" />
                  </span>
                  <span>{heroContent.badge}</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-[-0.035em] leading-[1.06] mb-5">
                  {heroContent.headlineLead}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] via-[#6EE7B7] to-[#E5A83B]">
                    {heroContent.headlineAccent}
                  </span>
                  {heroContent.headlineTail}
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7 max-w-xl font-normal">
                  {heroContent.subtitle}
                </p>

                {/* Primary + Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3.5 mb-8">
                  <Link
                    href={heroContent.ctaHref}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-sm tracking-tight shadow-[0_12px_32px_-8px_rgba(229,168,59,0.45)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{heroContent.ctaBtn}</span>
                  </Link>

                  <Link
                    href={region ? '/book-a-call' : '/book-a-call'}
                    onClick={() => trackEvent('book_call_click', { location: 'homepage_hero', source_page: region ? `/${region}` : '/' })}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.11] text-white border border-white/[0.14] font-semibold text-sm transition-all whitespace-nowrap"
                  >
                    <span>{region ? 'View Calendar Slots' : 'Book a Technical Discovery Call'}</span>
                    <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                  </Link>
                </div>

                {!region && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 mb-8">
                    <Link href="/pricing" className="hover:text-[#E5A83B] transition-colors inline-flex items-center gap-1 font-semibold">
                      2026 KES / USD Pricing <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link href="/locations/nairobi" className="hover:text-[#00C896] transition-colors inline-flex items-center gap-1">
                      Nairobi Studio <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link href="/us" className="hover:text-[#00C896] transition-colors inline-flex items-center gap-1">
                      US Squads <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                    <Link href="/uk" className="hover:text-[#00C896] transition-colors inline-flex items-center gap-1">
                      UK Squads <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                )}

                {/* Minimal Hairline Metrics Strip (4 Distinct Verified Facts) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/[0.1]">
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      100% IP
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Full Source &amp; Repo Ownership</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Fixed Sprints
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Weekly Staging Demos</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      {COMPANY_STATS.responseTime}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Engineer Scoping Reply</div>
                  </div>
                  <Link href="/locations/nairobi" className="group block">
                    <div className="text-xl sm:text-2xl font-extrabold text-[#00C896] tracking-tight group-hover:underline">
                      Nairobi HQ
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">Westlands · KE &amp; EA</div>
                  </Link>
                </div>
              </div>

              {/* Right Column: Interactive Topology / Payload Canvas */}
              <div className="lg:col-span-6">
                <HeroArchitectureShowcase />
              </div>
            </div>

            {/* Quiet Platform Marquee Strip */}
            <div className="mt-14 pt-8 border-t border-white/[0.08]">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
                  Core Engineering Stack &amp; Payment Rails
                </span>
                <span className="text-[11px] text-slate-400">
                  Safaricom Daraja • KRA eTIMS • KoboToolbox • AWS / Cloudflare
                </span>
              </div>
              <CompanyMarquee variant="dark" speed="normal" />
            </div>
          </div>
        </section>

        {/* 3. Core Services Section (Moved ABOVE Process; Always SSR-Visible 6-Card Grid for Kenya Root) */}
        {!region ? (
          <section id="services" className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
                    Core Services · Kenya &amp; East Africa
                  </span>
                  <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
                    Core Software &amp; Digital Engineering Services in Kenya
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                    Whether you need a conversion-focused company website or a custom ledger tied to Safaricom M-Pesa and KRA eTIMS, every system is scoped clearly and built to last.
                  </p>
                </div>
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-semibold text-xs tracking-wide transition-colors self-start lg:self-auto"
                >
                  <span>Open Interactive Quote Estimator</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {HOMEPAGE_KENYA_SERVICES.map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-7 flex flex-col justify-between hover:border-[#0047AB]/50 hover:shadow-[0_18px_40px_-20px_rgba(7,17,36,0.18)] transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono font-bold text-[#0047AB]">
                          {srv.number} // SERVICE
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-extrabold text-[#071124] tracking-tight mb-2.5">
                        <Link href={srv.href} className="hover:text-[#0047AB] transition-colors">
                          {srv.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">
                        {srv.summary}
                      </p>
                      <ul className="space-y-2 mb-6 pt-4 border-t border-slate-100">
                        {srv.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00C896] shrink-0" aria-hidden="true" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={srv.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:text-[#071124] transition-colors"
                      >
                        <span>{srv.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                      {srv.secondaryLink && (
                        <Link
                          href={srv.secondaryLink.href}
                          className="text-[11px] font-semibold text-slate-500 hover:text-[#0047AB] transition-colors"
                        >
                          {srv.secondaryLink.label}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : (
          <section id="services" className="py-14 sm:py-20 lg:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 lg:mb-12">
                <div className="max-w-2xl">
                  <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
                    Full-Lifecycle Capabilities
                  </span>
                  <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
                    Engineering practices built for reliability
                  </h2>
                </div>
                <Link
                  href="/get-a-quote"
                  className="text-xs font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1"
                >
                  <span>Open Interactive Estimator</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex lg:hidden gap-2 overflow-x-auto pb-4 mb-4 hide-scrollbar" role="tablist" aria-label="Select engineering practice">
                {servicesList.map((srv, idx) => {
                  const isActive = activeServiceTab === idx;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveServiceTab(idx)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors shrink-0 ${
                        isActive
                          ? 'bg-[#071124] text-white border-[#071124]'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {srv.number} {srv.title}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="hidden lg:block lg:col-span-5 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                  {servicesList.map((srv, idx) => {
                    const isActive = activeServiceTab === idx;
                    const SrvIcon = srv.icon;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => setActiveServiceTab(idx)}
                        className="relative w-full text-left py-4 px-3 flex items-center justify-between group cursor-pointer transition-colors hover:bg-white/70"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="service-active-bar"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#0047AB] to-[#00C896]"
                          />
                        )}
                        <div className="flex items-center gap-3.5 pl-2">
                          <span className={`text-xs font-mono font-bold ${isActive ? 'text-[#0047AB]' : 'text-slate-400'}`}>
                            {srv.number}
                          </span>
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${isActive ? 'bg-[#071124] text-[#00C896]' : 'bg-slate-100 text-slate-600'}`}>
                            <SrvIcon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <span className={`text-sm sm:text-base transition-colors ${isActive ? 'font-extrabold text-[#071124]' : 'font-semibold text-slate-700 group-hover:text-[#071124]'}`}>
                            {srv.title}
                          </span>
                        </div>
                        <ArrowRight className={`w-4 h-4 shrink-0 transition-all ${isActive ? 'text-[#0047AB] translate-x-0.5' : 'text-slate-300 group-hover:text-slate-600 group-hover:translate-x-0.5'}`} aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 rounded-3xl bg-[#050C1B] text-white p-7 sm:p-10 shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] relative overflow-hidden">
                  <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/30 blur-[90px]" />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="relative z-10"
                    >
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#00C896]">
                          Practice {activeService.number}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400">Production SLA</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">{activeService.heading}</h3>
                      <p className="text-sm font-semibold text-[#E5A83B] mb-4">{activeService.tagline}</p>
                      <p className="text-sm text-slate-300 leading-relaxed mb-3">{activeService.description1}</p>
                      <p className="text-sm text-slate-400 leading-relaxed mb-7">{activeService.description2}</p>
                      <div className="grid grid-cols-3 divide-x divide-white/[0.1] border-y border-white/[0.1] py-4 mb-7">
                        {activeService.specs.map((sp) => (
                          <div key={sp.label} className="px-3 first:pl-0">
                            <div className="text-[10px] font-mono uppercase text-slate-400">{sp.label}</div>
                            <div className="text-sm font-bold text-white mt-0.5">{sp.value}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {activeService.subServices.map((sub, sIdx) => (
                          <Link key={sIdx} href={sub.href} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-medium text-slate-200 hover:text-white transition-colors">
                            <span>{sub.name}</span>
                            <ArrowUpRight className="w-3 h-3 text-[#00C896]" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-4">
                        <Link href={activeService.link} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E5A83B] hover:bg-[#F3C969] text-[#040914] font-bold text-xs tracking-wide transition-colors">
                          <span>Explore Practice</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                        <a href="#contact-form" className="text-xs font-semibold text-slate-300 hover:text-[#00C896] transition-colors">
                          Schedule Discovery →
                        </a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. Case Studies Gallery */}
        <CaseShowcaseSection />

        {/* 5. Delivery Pipeline: SSR-Visible 4-Stage Engineering Process */}
        <section className="py-16 sm:py-24 bg-[#FAFBFD] border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
                  Delivery Cadence
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
                  How We Deliver: Scoped Milestones to Clean Code Ownership
                </h2>
              </div>
              <Link
                href="/about/how-we-work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-semibold text-xs tracking-wide transition-colors self-start lg:self-auto"
              >
                <span>See Our 40/40/20 Delivery Process</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {DELIVERY_STAGES.map((stage) => {
                const StageIcon = stage.icon;
                return (
                  <div
                    key={stage.step}
                    className="rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono font-bold text-[#0047AB]">
                          {stage.step} // {stage.cadence}
                        </span>
                        <StageIcon className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-extrabold text-[#071124] tracking-tight mb-2">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {stage.summary}
                      </p>
                    </div>
                    <ul className="space-y-2 pt-3 border-t border-slate-100">
                      {stage.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00C896] shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Studio Manifesto & Architectural Standards (Zero 16-Box Clutter) */}
        <section className="py-20 sm:py-28 bg-[#040914] text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[320px] rounded-full bg-[#0047AB]/20 blur-[130px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left 6 Cols: Editorial Statement + Clean Hairline Metrics */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#00C896] mb-3">
                    Studio Manifesto
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] leading-[1.08] mb-4">
                    Zero vendor lock-in. Engineers talking directly to decision-makers.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Every codebase we write deploys into repositories and cloud environments under your organization&apos;s own control—hardened for Kenyan fintech, donor compliance, and global scale.
                  </p>
                </div>

                {/* Borderless Typographic Grid (Hairline Top Rules Only) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-7 pt-2">
                  {ABOUT_METRICS.map((item) => (
                    <div key={item.label} className="border-t border-white/[0.12] pt-4">
                      <div className="text-2xl font-extrabold text-[#E5A83B] tracking-tight">{item.value}</div>
                      <div className="text-xs font-bold text-white mt-1">{item.label}</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 Cols: Numbered Architectural Guarantees */}
              <div className="lg:col-span-6 divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
                {WHY_CHOOSE_ITEMS.map((item, idx) => {
                  const IconComp = item.icon;
                  return (
                    <div key={item.title} className="py-6 flex items-start gap-5">
                      <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.12] flex items-center justify-center text-[#00C896] shrink-0 mt-0.5">
                        <IconComp className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-slate-400 mb-1">0{idx + 1}</div>
                        <h3 className="text-lg font-bold text-white tracking-tight mb-1.5">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clean Security & Ownership Strip */}
            <div className="mt-16 pt-8 border-t border-white/[0.1] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 max-w-3xl">
                <ShieldCheck className="w-6 h-6 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white">
                    Security-hardened repos: TLS 1.3, parameterized queries, least-privilege RBAC &amp; ODPC awareness
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Full automated CI checks inside cloud accounts owned by your company from sprint one.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 self-start lg:self-auto">
                <Link
                  href="/locations/nairobi"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E5A83B] hover:bg-[#F3C969] text-[#040914] text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <span>Meet Our Nairobi Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/about/security-and-compliance"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Security Practices</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Tech Stack Ecosystem */}
        <section id="tech-stack" className="py-20 sm:py-28 bg-[#FAFBFD] border-b border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2.5">
                  Engineering Specialization
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
                  Proven modern stack, zero bloat
                </h2>
              </div>

              <div
                className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-slate-200/70 border border-slate-200"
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
                      className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        isActive ? 'text-white' : 'text-slate-600 hover:text-[#071124]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="tech-cat-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#071124] shadow-sm"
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
                <div className="lg:col-span-4 space-y-5">
                  <p className="text-sm text-slate-600 leading-relaxed">{activeTech.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeTech.frameworks.split(',').map((fw, fwIdx) => {
                      const fwClean = fw.trim();
                      const fwHref = getTechHireHref(fwClean, region);
                      if (fwHref) {
                        return (
                          <Link
                            key={fwIdx}
                            href={fwHref}
                            className="px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-[#0047AB] hover:text-[#0047AB] text-slate-700 text-xs font-mono transition-colors"
                          >
                            {fwClean}
                          </Link>
                        );
                      }
                      return (
                        <span
                          key={fwIdx}
                          className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-mono"
                        >
                          {fwClean}
                        </span>
                      );
                    })}
                  </div>
                  <Link
                    href={regionPrefix ? `${regionPrefix}/${activeTech.categorySlug}` : `/${activeTech.categorySlug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-semibold text-xs transition-colors"
                  >
                    <span>Hire {activeTech.name} Team</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {activeTech.techs.map((t) => {
                    const href = regionPrefix ? `${regionPrefix}/${t.slug}` : `/${t.slug}`;
                    return (
                      <Link
                        key={t.name}
                        href={href}
                        className="p-5 bg-white rounded-2xl border border-slate-200/70 shadow-[0_1px_2px_rgba(0,0,0,0.02),0_12px_28px_-18px_rgba(7,17,36,0.12)] hover:border-[#0047AB]/50 hover:shadow-[0_16px_36px_-14px_rgba(0,71,171,0.18)] transition-all flex flex-col justify-between group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-bold text-[#071124] group-hover:text-[#0047AB] text-base transition-colors">
                              {t.name}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">{t.role}</div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-[#0047AB] transition-colors shrink-0" aria-hidden="true" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* 8. Live Engineering Public Utilities */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  Open Developer &amp; Finance Utilities
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight">
                  Public engineering tools you can run right now
                </h2>
              </div>
              <Link href="/tools" className="text-xs font-bold text-[#0047AB] hover:underline">
                View All Tools →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VERIFIED_PROOF_HIGHLIGHTS.map((item, idx) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group p-6 rounded-2xl bg-[#FAFBFD] border border-slate-200/80 hover:border-[#071124] hover:bg-white transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-mono text-slate-400 mb-2">0{idx + 1} / LIVE UTILITY</div>
                    <h3 className="text-base font-bold text-[#071124] group-hover:text-[#0047AB] transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">{item.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071124] group-hover:text-[#0047AB]">
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 8b. Visible SSR-Crawlable FAQ Section (Matches app/page.tsx FAQPage JSON-LD) */}
        {!region && (
          <FaqAccordion
            heading="Frequently asked questions"
            faqs={HOMEPAGE_FAQS}
          />
        )}

        {/* 9. Full-Bleed Obsidian Consultation Band */}
        <section
          id="contact-form"
          className="py-20 sm:py-28 bg-[#040914] text-white border-t border-white/[0.08] relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[520px] rounded-full bg-[#0047AB]/20 blur-[140px]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#00C896] mb-3">
                  Start A Conversation
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em] leading-[1.08] mb-4">
                  Tell us what you are building
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Speak directly with a Principal Engineer—receive technical feedback, timeline realism, and an honest estimate in 24 hours.
                </p>
              </div>

              <div className="space-y-4 border-t border-white/[0.1] pt-6">
                <div className="flex items-start gap-3.5">
                  <span className="text-xs font-mono font-bold text-[#00C896] mt-0.5">01</span>
                  <div>
                    <div className="text-sm font-bold text-white">Architect Review ({COMPANY_STATS.responseTime})</div>
                    <div className="text-xs text-slate-400">Direct matching with domain engineers—no sales gatekeepers.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="text-xs font-mono font-bold text-[#00C896] mt-0.5">02</span>
                  <div>
                    <div className="text-sm font-bold text-white">Mutual NDA &amp; Scoped Quote (24h)</div>
                    <div className="text-xs text-slate-400">Transparent milestones in KES, USD, or GBP.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="text-xs font-mono font-bold text-[#00C896] mt-0.5">03</span>
                  <div>
                    <div className="text-sm font-bold text-white">Clean Repository Kickoff</div>
                    <div className="text-xs text-slate-400">Slack/Linear integration and 100% client IP ownership.</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                <a
                  href={`tel:${heroContent.phone.replace(/\s+/g, '')}`}
                  onClick={() => trackEvent('tel_click', { location: 'homepage_brief' })}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
                  <span>{heroContent.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  24h estimate SLA
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <Shield className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                  Mutual NDA ready
                </span>
              </div>

              <div>
                <a
                  href="https://wa.me/254707615535"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'homepage_brief' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-xs font-semibold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp Nairobi Engineering Desk</span>
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Sleek Frosted Glass Brief Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 rounded-3xl bg-white/[0.03] border border-white/[0.1] p-6 sm:p-10 space-y-5 backdrop-blur-md"
            >
              <input
                type="text"
                name="website_url"
                value={formData.website_url}
                onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    placeholder="Jane Wanjiku"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.12] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C896]"
                  />
                </div>
                <div>
                  <label htmlFor="lead-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    placeholder="you@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.12] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C896]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    placeholder={heroContent.phone}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.12] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C896]"
                  />
                </div>
                <div>
                  <label htmlFor="lead-company" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Company or Organization
                  </label>
                  <input
                    id="lead-company"
                    type="text"
                    placeholder="Company or NGO name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.12] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C896]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-message" className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Project Scope &amp; Goals *
                </label>
                <textarea
                  id="lead-message"
                  required
                  rows={4}
                  placeholder="Briefly describe your product, required integrations (Daraja, eTIMS, Kobo), timeline, or team size..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.12] text-white placeholder-slate-500 text-sm focus:outline-none focus:border-[#00C896]"
                />
              </div>

              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  id="nda-checkbox"
                  checked={formData.nda}
                  onChange={(e) => setFormData({ ...formData, nda: e.target.checked })}
                  className="w-4 h-4 rounded text-[#00C896] focus:ring-[#00C896] bg-white/10 border-white/20"
                />
                <Lock className="w-3.5 h-3.5 text-[#E5A83B] shrink-0" aria-hidden="true" />
                <span>Send a mutual NDA before sharing full technical specifications</span>
              </label>

              {formStatus === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-sm font-medium text-center">
                  Brief received! Our Principal Architect will respond within 24 hours.
                </div>
              )}

              {formStatus === 'error' && (
                <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-sm font-medium text-center">
                  {formError || DEFAULT_CONTACT_ERROR}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-sm shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                >
                  {formStatus === 'submitting' ? 'Submitting...' : 'Send Project Brief'}
                </button>
                <Link href="/get-a-quote" className="text-xs font-semibold text-slate-300 hover:text-[#00C896]">
                  Or use 4-step Quote Estimator →
                </Link>
              </div>
              <p className="text-[11px] text-slate-400">
                Protected under our{' '}
                <Link href="/privacy" className="text-[#E5A83B] hover:underline">
                  Privacy Policy
                </Link>
                {' '}· Direct engineering reply within 1 business day (24h).
              </p>
            </form>
          </div>
        </section>

        {/* 10. Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}
