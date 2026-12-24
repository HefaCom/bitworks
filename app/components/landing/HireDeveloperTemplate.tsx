'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Award,
  Zap,
  ShieldCheck,
  Star,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageSquare,
  Clock,
  Layers,
  Code2,
  Cpu,
  ChevronDown,
  Building2,
  Lock,
  Users,
  Send,
  Loader2,
  Sparkles,
  ExternalLink,
  Plus,
  Minus,
  Mail,
  Check,
} from 'lucide-react';
import { HireDeveloperPageData } from '../../data/hire-developers/hireDeveloperTypes';
import HireModal, { HireModalContext } from '../programmatic/HireModal';
import { projects } from '../../data/projects';
import { getTechHireHref } from '../../utils/techHireLinks';
import { submitContactInquiry } from '../../../lib/contact-client';
import { captureAttributionParams, trackEvent } from '../../../lib/analytics';

const CANONICAL_CASE_STUDY_PATHS: Record<string, string> = {
  'pentao-sacco': '/case-studies/penta-o-sacco-core-banking',
  'haoswipe-real-estate': '/case-studies/haoswipe-real-estate-app',
  mediconsult: '/case-studies/mediconsult-clinic-booking',
  'agritech-analytics': '/case-studies/agritech-yield-forecasting',
};

interface HireDeveloperTemplateProps {
  data: HireDeveloperPageData;
  region?: 'us' | 'uk';
}

export default function HireDeveloperTemplate({ data, region }: HireDeveloperTemplateProps) {
  const isHireSlug = data.slug.startsWith('hire-');
  const displayHeadline = isHireSlug
    ? data.headline || `Hire ${data.techName} Developers`
    : data.headline || data.techName;
  const breadcrumbLabel = isHireSlug ? `Hire ${data.techName} Developers` : data.techName;
  const ctaEntityLabel = isHireSlug ? `Hire ${data.techName} Developers` : `${data.techName}`;

  const [activeServiceTab, setActiveServiceTab] = useState(0);
  const [activeTechCategory, setActiveTechCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<HireModalContext>({
    title: isHireSlug ? `Hire Our ${data.techName} Engineers` : `Discuss ${data.techName}`,
    category: data.techCategory,
    defaultService: `${data.techName} Development`,
    suggestedScope: `We would like to discuss ${data.techName} engineering for our organization...`,
  });

  // Select 4 showcase portfolio projects, prioritizing matching technology or category
  const portfolioCases = React.useMemo(() => {
    const techLower = data.techName.toLowerCase();
    const matching = projects.filter((p) =>
      p.technologies.some((t) => t.toLowerCase().includes(techLower)) ||
      p.category.toLowerCase().includes(techLower)
    );
    if (matching.length >= 4) return matching.slice(0, 4);
    const nonMatching = projects.filter((p) => !matching.some((m) => m.id === p.id));
    return [...matching, ...nonMatching].slice(0, 4);
  }, [data.techName]);

  // Sticky bottom bar visibility
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 450) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Regional configurations
  const phoneDisplay = '+254 707 615 535';
  const phoneTel = '+254707615535';

  const regionTag = region ? region.toUpperCase() : 'KENYA';
  const whatsappMsg = encodeURIComponent(
    isHireSlug
      ? `Hello BitWorks! [${regionTag}] I want to hire senior ${data.techName} developers for our engineering team.`
      : `Hello BitWorks! [${regionTag}] I would like a scoped proposal for ${data.techName}.`
  );
  const whatsappUrl = `https://wa.me/254707615535?text=${whatsappMsg}`;

  // Helper to trigger HireModal with clean context
  const triggerModal = (_actionTitle?: string, _hint?: string) => {
    setModalContext({
      title: isHireSlug ? `Hire ${data.techName} Developers` : `Scope ${data.techName}`,
      category: data.techCategory,
      defaultService: `${data.techName} Development`,
      suggestedScope: '',
    });
    setModalOpen(true);
  };

  // Inline Contact Form State (Section 10)
  const defaultBudget =
    region === 'us'
      ? '$2,000 - $5,000'
      : region === 'uk'
        ? '£1,500 - £4,000'
        : 'KSh 50,000 – 150,000';

  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    budget: defaultBudget,
    message: '',
    agreeTerms: true,
    website_url: '', // honeypot
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');

    try {
      const attribution = captureAttributionParams();
      const result = await submitContactInquiry({
        name: `${formState.firstName} ${formState.lastName}`.trim(),
        email: formState.email,
        phone: formState.phone,
        company: formState.company,
        service: `${data.techName} Development`,
        budget: formState.budget,
        segment: region ? 'us_uk' : 'ke_sme',
        message: `[${regionTag} Lead - ${data.slug}]\nCompany: ${formState.company}\nBudget: ${formState.budget}\nMessage: ${formState.message}`,
        website_url: formState.website_url,
        ...attribution,
        source_page: attribution.source_page || `/${data.slug}`,
      });

      if (!result.ok) {
        throw new Error(result.error || 'Failed to submit inquiry.');
      }

      trackEvent('generate_lead', {
        form_name: 'landing_inline_form',
        page_slug: data.slug,
        region: region || 'ke',
        service: data.techName,
      });
      setFormSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred. Please contact us via WhatsApp.';
      setFormError(msg);
    } finally {
      setFormLoading(false);
    }
  };

  const regionPrefix = region ? `/${region}` : '';

  return (
    <div className="bg-white text-slate-900 font-sans selection:bg-[#FF9900] selection:text-white">
      {/* 1. HERO SECTION (White Background with 2x2 Dark Navy Stats Cards on the right) */}
      <section className="relative pt-32 pb-16 md:pt-36 md:pb-20 overflow-hidden bg-white border-b border-slate-100">
        {/* Subtle decorative wavy watermark on the left */}
        <div className="absolute top-10 left-0 -translate-x-1/4 w-[500px] h-[500px] pointer-events-none opacity-40">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-200">
            <path d="M-100 200 C 50 100, 150 300, 300 200 S 450 100, 600 200" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M-100 230 C 50 130, 150 330, 300 230 S 450 130, 600 230" stroke="currentColor" strokeWidth="1.5" />
            <path d="M-100 260 C 50 160, 150 360, 300 260 S 450 160, 600 260" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-xs font-semibold text-blue-600 mb-6 uppercase tracking-wider" aria-label="Breadcrumb">
            <Link href={regionPrefix || '/'} className="hover:underline">Home</Link>
            <span>&gt;</span>
            <span className="text-slate-500">{breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Headline, Copy & CTA Buttons */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#061838] leading-[1.12]">
                {displayHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                {data.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  onClick={() => triggerModal(`Schedule a Call for ${data.techName} Project`, 'Hero CTA')}
                  className="px-8 py-4 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold uppercase text-sm tracking-wider rounded-md shadow-md hover:shadow-lg transition-all cursor-pointer text-center"
                >
                  SCHEDULE A CALL
                </button>

                <Link
                  href="/get-a-quote"
                  className="px-7 py-4 bg-slate-100 hover:bg-slate-200 text-[#061838] font-bold uppercase text-sm tracking-wider rounded-md transition-all cursor-pointer text-center border border-slate-200"
                >
                  {isHireSlug ? 'REQUEST TEAM ESTIMATE' : 'REQUEST PROJECT QUOTE'}
                </Link>
              </div>

              {/* Trust Micro-Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-slate-500 font-medium">
                <span className="flex items-center space-x-1.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold" />
                  <span>Direct Senior Engineers</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold" />
                  <span>Mutual NDA &amp; 100% IP Ownership</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Check className="w-4 h-4 text-emerald-600 font-bold" />
                  <span>Fixed-Scope Weekly Sprints</span>
                </span>
              </div>
            </div>

            {/* Right Column: 2x2 Dark Navy Stat Cards with Gold Numbers */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {data.heroStats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-[#07162c] text-white rounded-xl p-6 shadow-md border border-[#0d2242] flex flex-col justify-center min-h-[140px]"
                >
                  <div className="text-3xl sm:text-4xl font-black text-[#FFB800] tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mt-2 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OUR SERVICES SECTION (White Background with Left Tabs and Right Detail Box) */}
      <section className="py-20 bg-white relative overflow-hidden border-b border-slate-100">
        {/* Subtle wavy watermark on right */}
        <div className="absolute bottom-0 right-0 translate-x-1/4 w-[500px] h-[500px] pointer-events-none opacity-40">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-200">
            <path d="M-100 200 C 50 100, 150 300, 300 200 S 450 100, 600 200" stroke="currentColor" strokeWidth="1.5" />
            <path d="M-100 230 C 50 130, 150 330, 300 230 S 450 130, 600 230" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight mb-12">
            OUR {data.techName} DEVELOPMENT SERVICES
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Vertical Tabs */}
            <div role="tablist" aria-label={`${data.techName} Services`} className="lg:col-span-5 space-y-2.5">
              {data.services.map((svc, idx) => {
                const isActive = activeServiceTab === idx;
                return (
                  <button
                    key={idx}
                    role="tab"
                    id={`service-tab-${idx}`}
                    aria-selected={isActive}
                    aria-controls={`service-panel-${idx}`}
                    onClick={() => setActiveServiceTab(idx)}
                    className={`w-full text-left px-6 py-4 rounded-lg font-bold text-xs sm:text-sm uppercase tracking-wide transition-all cursor-pointer flex items-center justify-between border ${isActive
                      ? 'bg-[#07162c] text-white border-[#07162c] shadow-md'
                      : 'bg-[#f0f5ff] hover:bg-[#e4edfd] text-[#061838] border-transparent'
                      }`}
                  >
                    <span>{svc.title}</span>
                    <ArrowRight className={`w-4 h-4 ${isActive ? 'text-[#FF9900]' : 'opacity-40'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Service Details & Orange Button */}
            <div
              role="tabpanel"
              id={`service-panel-${activeServiceTab}`}
              aria-labelledby={`service-tab-${activeServiceTab}`}
              className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-8 shadow-sm"
            >
              <h3 className="text-xl sm:text-2xl font-black text-[#061838] uppercase mb-4">
                {data.services[activeServiceTab]?.title}
              </h3>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {data.services[activeServiceTab]?.description}
              </p>

              <div className="mb-6">
                <div className="text-xs font-black uppercase tracking-wider text-[#061838] mb-3">
                  WHAT WE PROVIDE:
                </div>
                <div className="space-y-2.5">
                  {data.services[activeServiceTab]?.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-700">
                      <span className="text-[#FF9900] font-bold text-base leading-none">•</span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-500">
                  Sprint Kickoff: Within 48 Hours
                </span>
                <button
                  onClick={() => triggerModal(`Hire Specialists for ${data.services[activeServiceTab]?.title}`)}
                  className="px-7 py-3.5 bg-[#FF9900] hover:bg-[#ea8800] text-white font-extrabold uppercase text-xs tracking-wider rounded-md shadow-sm transition-all cursor-pointer"
                >
                  SCHEDULE A CALL
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US (DARK NAVY FULL-WIDTH BACKGROUND #07162c with 6 Cards) */}
      <section className="py-20 bg-[#07162c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight text-center mb-14">
            {isHireSlug
              ? `WHY CHOOSE US TO HIRE ${data.techName} DEVELOPERS`
              : `WHY CHOOSE BITWORKS FOR ${data.techName}`}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0b1e38] border border-blue-900/40 rounded-xl p-7 flex flex-col justify-between hover:border-blue-700/60 transition-all shadow-sm"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="w-8 h-8 rounded bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold uppercase text-white tracking-wide">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {item.metric && (
                  <div className="pt-4 mt-4 border-t border-blue-900/40">
                    <span className="text-[11px] font-bold text-[#FFB800] uppercase tracking-wider">
                      {item.metric}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BENEFITS OF HIRING [TECH] DEVELOPERS (White Background + Top Orange CTA + Clutch Reviews) */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row with Title and Orange CTA */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight">
              {isHireSlug
                ? `BENEFITS OF HIRING ${data.techName} DEVELOPERS`
                : `KEY ADVANTAGES OF OUR ${data.techName} ARCHITECTURE`}
            </h2>

            <button
              onClick={() => triggerModal(`Schedule a Call for Benefits of ${data.techName}`)}
              className="px-7 py-3.5 bg-[#FF9900] hover:bg-[#ea8800] text-white font-extrabold uppercase text-xs tracking-wider rounded-md shadow-sm transition-all cursor-pointer shrink-0"
            >
              SCHEDULE A CALL
            </button>
          </div>

          {/* 6 Light Blue Benefit Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {data.benefits.map((b, idx) => (
              <div
                key={idx}
                className="bg-[#f0f5ff] border border-blue-100 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-bold uppercase text-[#061838] mb-2">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {b.description}
                  </p>
                </div>

                {b.highlight && (
                  <div className="pt-3 mt-3 border-t border-blue-200/50">
                    <span className="text-[11px] font-bold text-blue-700 uppercase tracking-wider">
                      {b.highlight}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Delivery Assurance Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {[
              { title: 'Direct GitHub & Jira Access', detail: 'Code commits land straight inside client-owned repositories.' },
              { title: 'EAT · GMT · EST Overlap', detail: 'Daily standups and real-time Slack collaboration.' },
              { title: 'Mutual NDA & Clear IP', detail: '100% source code ownership and transparent monthly billing.' },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                <div className="text-xs font-bold text-[#061838] mb-1">{item.title}</div>
                <p className="text-xs text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECH STACK (White Background with Tabs + Left Copy + Right 2x3 Logo Grid) */}
      <section className="py-20 bg-white border-b border-slate-100 relative overflow-hidden">
        {/* Watermark */}
        <div className="absolute bottom-0 right-0 translate-x-1/3 w-[450px] h-[450px] pointer-events-none opacity-30">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-200">
            <path d="M-100 200 C 50 100, 150 300, 300 200 S 450 100, 600 200" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight mb-8">
            {data.techName} DEVELOPMENT TECH STACK
          </h2>

          {/* Top Category Tabs */}
          <div role="tablist" aria-label={`${data.techName} Tech Stack Categories`} className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 mb-10">
            {data.techStack.map((cat, idx) => (
              <button
                key={idx}
                role="tab"
                id={`tech-tab-${idx}`}
                aria-selected={activeTechCategory === idx}
                aria-controls={`tech-panel-${idx}`}
                onClick={() => setActiveTechCategory(idx)}
                className={`px-5 py-2.5 rounded-md text-xs sm:text-sm font-bold uppercase tracking-wide transition-all cursor-pointer ${activeTechCategory === idx
                  ? 'bg-[#07162c] text-white shadow-sm'
                  : 'bg-[#f0f5ff] text-slate-700 hover:bg-slate-200'
                  }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`tech-panel-${activeTechCategory}`}
            aria-labelledby={`tech-tab-${activeTechCategory}`}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left: Description & Orange CTA */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="text-xl sm:text-2xl font-black uppercase text-[#061838]">
                {data.techStack[activeTechCategory]?.category}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                Our senior {data.techName} developers engineer with battle-tested architectures, type safety, modular microservices, and automated testing suites.
              </p>

              <div>
                <div className="text-xs font-black uppercase tracking-wider text-[#061838] mb-3">
                  WHAT WE SPECIALIZE IN:
                </div>
                <div className="space-y-2">
                  {data.techStack[activeTechCategory]?.items.map((item, iIdx) => (
                    <div key={iIdx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF9900]" />
                      <span className="font-bold text-[#061838]">{item.name}</span>
                      <span className="text-slate-500">— {item.role}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => triggerModal(`Hire Developers for ${data.techName} Tech Stack`)}
                  className="px-7 py-3.5 bg-[#FF9900] hover:bg-[#ea8800] text-white font-extrabold uppercase text-xs tracking-wider rounded-md shadow-sm transition-all cursor-pointer"
                >
                  HIRE DEVELOPERS
                </button>
              </div>
            </div>

            {/* Right: 2x3 Grid of Clean White Logo Cards */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {data.techStack[activeTechCategory]?.items.map((item, iIdx) => {
                const hireHref = getTechHireHref(item.name, region);
                if (hireHref) {
                  return (
                    <Link
                      key={iIdx}
                      href={hireHref}
                      title={`Hire ${item.name} Developers`}
                      className="bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all group min-h-[140px] cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#f0f5ff] group-hover:bg-blue-600 text-[#061838] group-hover:text-white flex items-center justify-center font-black text-sm mb-3 transition-colors">
                        <Code2 className="w-6 h-6" />
                      </div>
                      <div className="text-xs font-bold uppercase text-[#061838] group-hover:text-blue-600 tracking-wider transition-colors">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                        {item.role}
                      </div>
                      <div className="text-[10px] font-bold text-[#FF9900] mt-2 uppercase tracking-wider group-hover:underline">
                        Hire Experts →
                      </div>
                    </Link>
                  );
                }
                return (
                  <div
                    key={iIdx}
                    className="bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-all group min-h-[140px]"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#f0f5ff] group-hover:bg-blue-600 text-[#061838] group-hover:text-white flex items-center justify-center font-black text-sm mb-3 transition-colors">
                      <Code2 className="w-6 h-6" />
                    </div>
                    <div className="text-xs font-bold uppercase text-[#061838] tracking-wider">
                      {item.name}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      {item.role}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT TO EXPECT (DARK NAVY FULL-WIDTH BACKGROUND #07162c with 5-Step Process) */}
      <section className="py-20 bg-[#07162c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white tracking-tight text-center mb-14">
            WHAT TO EXPECT WHEN WORKING WITH OUR {data.techName} TEAM
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {data.process.map((step, idx) => (
              <div
                key={idx}
                className="bg-[#0b1e38] border border-blue-900/40 rounded-xl p-6 flex flex-col justify-between hover:border-blue-700/60 transition-all shadow-sm"
              >
                <div>
                  <div className="text-xs font-black uppercase text-blue-400 tracking-widest mb-2">
                    STEP {step.step}
                  </div>
                  <h3 className="text-sm font-bold uppercase text-white tracking-wide mb-3">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-blue-900/40 text-[10px] font-bold text-[#FFB800] uppercase tracking-wider">
                  {step.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CASES (Portfolio) (White Background with 4 Visual Cards + Orange View More) */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight">
              CASES
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Explore Our Featured Client Deliveries and Proven Engineering Results
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {portfolioCases.map((project) => {
              const displayImage =
                project.images && project.images.length > 0
                  ? project.images[0]
                  : '/images/marketing-ui-spotlight.png';

              return (
                <div
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  {/* Real Project Thumbnail Header */}
                  <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={displayImage}
                      alt={project.title}
                      fill
                      loading="lazy"
                      decoding="async"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07162c]/85 via-[#07162c]/20 to-transparent" />
                    <div className="absolute top-3 left-3 z-10">
                      <span className="px-2.5 py-1 bg-[#07162c]/90 backdrop-blur-sm rounded text-[10px] font-black uppercase tracking-wider text-white">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold uppercase text-[#061838] tracking-wide line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mt-2 font-normal">
                        {project.description}
                      </p>
                    </div>

                    {project.results && project.results.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        {project.results.slice(0, 2).map((r, rIdx) => (
                          <div key={rIdx} className="text-[11px] font-bold text-emerald-700 flex items-center space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{r.metric}: {r.description}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-100">
                      <Link
                        href={CANONICAL_CASE_STUDY_PATHS[project.id] || `/portfolio/${project.id}`}
                        onClick={() =>
                          trackEvent('portfolio_engagement', {
                            project: project.title,
                            location: data.slug,
                          })
                        }
                        className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-1 uppercase tracking-wider group/link cursor-pointer"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold uppercase text-xs tracking-wider rounded-md shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              VIEW ALL CASE STUDIES
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS (White Background with Light Blue Accordion Bars) */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight text-center mb-12">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-lg overflow-hidden transition-all border border-slate-200/60"
                >
                  <button
                    id={`faq-btn-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left px-6 py-4 bg-[#f0f5ff] hover:bg-[#e4edfd] flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold uppercase text-[#061838] tracking-wide pr-4">
                      {faq.question}
                    </span>
                    <span className="text-blue-600 font-bold text-lg leading-none shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out bg-white ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 py-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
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

      {/* 10. TELL US ABOUT YOUR NEEDS (White Background with Sleek Dark Navy Form Card #07162c) */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-4xl font-black uppercase text-[#061838] tracking-tight">
                TELL US ABOUT YOUR PROJECT
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                A senior solutions architect will review your project scope and reply within 1 business day.
              </p>
            </div>

            <div className="text-xs text-slate-600 space-y-1 sm:text-right shrink-0">
              <a
                href="mailto:hello@bitworkske.com"
                onClick={() => trackEvent('email_click', { location: `${data.slug}_form_header` })}
                className="flex items-center sm:justify-end space-x-1.5 hover:text-blue-600 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-semibold">hello@bitworkske.com</span>
              </a>
              <a
                href={`tel:${phoneTel}`}
                onClick={() => trackEvent('tel_click', { location: `${data.slug}_form_header` })}
                className="flex items-center sm:justify-end space-x-1.5 hover:text-blue-600 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-semibold">{phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Dark Navy Form Container */}
          <div className="bg-[#07162c] text-white rounded-2xl p-8 sm:p-12 shadow-xl border border-blue-900/50">
            {formSuccess ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black uppercase text-white">Inquiry Received!</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you! Our senior team has received your {data.techName} specification. We will review and respond within 1 business day.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: `${data.slug}_form_success` })}
                    className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md font-bold text-xs uppercase tracking-wider transition-all shadow"
                  >
                    Chat on WhatsApp Now
                  </a>
                  <button
                    onClick={() => setFormSuccess(false)}
                    className="px-6 py-3 bg-[#0b1e38] hover:bg-blue-900 text-slate-200 rounded-md font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Submit Another Scope
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInlineSubmit} className="space-y-4">
                {formError && (
                  <div className="p-3 bg-red-900/60 border border-red-700 text-red-200 rounded text-xs">
                    {formError}
                  </div>
                )}

                {/* Honeypot */}
                <input
                  type="text"
                  name="website_url"
                  value={formState.website_url}
                  onChange={(e) => setFormState({ ...formState, website_url: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="hire-first-name" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      First Name *
                    </label>
                    <input
                      id="hire-first-name"
                      type="text"
                      required
                      placeholder="e.g. David"
                      value={formState.firstName}
                      onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9900] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="hire-last-name" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Last Name *
                    </label>
                    <input
                      id="hire-last-name"
                      type="text"
                      required
                      placeholder="e.g. Miller"
                      value={formState.lastName}
                      onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9900] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="hire-email" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Work Email *
                    </label>
                    <input
                      id="hire-email"
                      type="email"
                      required
                      placeholder="e.g. david@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9900] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="hire-phone" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="hire-phone"
                      type="tel"
                      required
                      placeholder="Phone with country code"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9900] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="hire-company" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Company Name
                    </label>
                    <input
                      id="hire-company"
                      type="text"
                      placeholder="e.g. Acme Corp"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9900] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="hire-budget" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Estimated Budget Range
                    </label>
                    <select
                      id="hire-budget"
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white focus:outline-none focus:border-[#FF9900] transition-colors"
                    >
                      {region === 'us' ? (
                        <>
                          <option value="$2,000 - $5,000">$2,000 - $5,000 (Starter)</option>
                          <option value="$5,000 - $15,000">$5,000 - $15,000 (Growth)</option>
                          <option value="$15,000 - $35,000">$15,000 - $35,000 (Scale)</option>
                          <option value="$35,000+">$35,000+ (Enterprise Contract)</option>
                        </>
                      ) : region === 'uk' ? (
                        <>
                          <option value="£1,500 - £4,000">£1,500 - £4,000 (Starter)</option>
                          <option value="£4,000 - £12,000">£4,000 - £12,000 (Growth)</option>
                          <option value="£12,000 - £25,000">£12,000 - £25,000 (Scale)</option>
                          <option value="£25,000+">£25,000+ (Enterprise Contract)</option>
                        </>
                      ) : (
                        <>
                          <option value="Under KSh 50,000">Under KSh 50,000</option>
                          <option value="KSh 50,000 – 150,000">KSh 50,000 – 150,000 (Starter)</option>
                          <option value="KSh 150,000 – 500,000">KSh 150,000 – 500,000 (Professional)</option>
                          <option value="KSh 500,000+">KSh 500,000+ (Enterprise Scope)</option>
                          <option value="Not sure yet">Not sure yet (Exploring Options)</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="hire-message" className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Project Scope & Technical Goals *
                  </label>
                  <textarea
                    id="hire-message"
                    rows={3}
                    required
                    placeholder={`e.g. We need BitWorks' senior ${data.techName} team to architect and build our platform...`}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0b1e38] border border-blue-900/60 rounded text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#FF9900] transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
                  <label htmlFor="hire-terms" className="flex items-center space-x-2 text-xs text-slate-400 cursor-pointer">
                    <input
                      id="hire-terms"
                      type="checkbox"
                      required
                      checked={formState.agreeTerms}
                      onChange={(e) => setFormState({ ...formState, agreeTerms: e.target.checked })}
                      className="rounded text-[#FF9900] focus:ring-[#FF9900]"
                    />
                    <span>
                      I agree to the mutual NDA &amp;{' '}
                      <Link href="/privacy" className="text-[#E5A83B] hover:underline">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="px-9 py-4 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-black uppercase text-sm tracking-wider rounded-md shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 text-center"
                  >
                    {formLoading ? (
                      <span className="flex items-center justify-center space-x-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>SENDING...</span>
                      </span>
                    ) : (
                      'SEND'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 11. INTERNAL LINKING / RELATED TECHNOLOGIES */}
      {data.relatedPages && data.relatedPages.length > 0 && (
        <section className="py-12 bg-[#f8faff] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest text-center mb-6">
              Explore Related Engineering Specialties
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {data.relatedPages.map((rel, rIdx) => (
                <Link
                  key={rIdx}
                  href={`${regionPrefix}/${rel.slug}`}
                  className="px-4 py-2 rounded-md bg-white hover:bg-[#07162c] text-slate-700 hover:text-white border border-slate-200 text-xs font-bold uppercase tracking-wider transition-all shadow-2xs"
                >
                  {rel.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. STICKY FLOATING BOTTOM CTA (Appears on Scroll — padded clear of floating WhatsApp on mobile) */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-3 pl-4 pr-20 sm:px-4 shadow-2xl transition-all animate-in slide-in-from-bottom duration-300">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="hidden sm:flex items-center space-x-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div className="text-xs font-black uppercase tracking-wider text-[#061838]">
                {ctaEntityLabel}
              </div>
              <div className="text-xs text-slate-500 flex items-center space-x-1">
                <span className="font-semibold text-emerald-700">100% Client IP</span>
                <span>· Direct Git Access</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
              <a
                href={`tel:${phoneTel}`}
                onClick={() => trackEvent('tel_click', { location: `${data.slug}_sticky_bar` })}
                className="hidden md:flex items-center space-x-1.5 text-xs text-slate-700 hover:text-blue-600 px-3 py-2 rounded-md bg-slate-100 hover:bg-slate-200 transition-all font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600" />
                <span>{phoneDisplay}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: `${data.slug}_sticky_bar` })}
                className="hidden lg:flex items-center space-x-1.5 text-xs text-emerald-700 hover:text-emerald-800 px-3 py-2 rounded-md bg-emerald-50 border border-emerald-200 transition-all font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={() => triggerModal(`Scope ${data.techName}`, 'Sticky bar action')}
                className="w-full sm:w-auto px-6 py-2.5 bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-black text-xs uppercase tracking-wider rounded-md shadow transition-all cursor-pointer"
              >
                {isHireSlug ? `HIRE ${data.techName} TEAM` : 'REQUEST A QUOTE'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LEAD CAPTURE MODAL */}
      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={modalContext}
        region={region}
      />
    </div>
  );
}
