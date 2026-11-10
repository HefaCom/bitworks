'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Award,
  Zap,
  ShieldCheck,
  Globe,
  Layers,
  Star,
  Quote,
  Mail,
  Send,
  Sparkles,
  ChevronRight,
  Lock,
  Building2,
  Server,
  Code2,
  Cpu,
} from 'lucide-react';
import Navigation from '../Navigation';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import { submitContactInquiry, DEFAULT_CONTACT_ERROR } from '@/lib/contact-client';
import type { IndustryDetail } from '../../data/industryDetails';

interface IndustryPageClientProps {
  industry: IndustryDetail;
  region?: 'uk' | 'us';
}

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-6 h-6 text-[#0047AB]" />,
  Award: <Award className="w-6 h-6 text-[#E5A83B]" />,
  Zap: <Zap className="w-6 h-6 text-[#0047AB]" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
  Globe: <Globe className="w-6 h-6 text-[#0047AB]" />,
  CheckCircle2: <CheckCircle2 className="w-6 h-6 text-emerald-600" />,
};

export default function IndustryPageClient({ industry, region }: IndustryPageClientProps) {
  const [activeTransformationTab, setActiveTransformationTab] = useState(0);
  const [activeTechCategory, setActiveTechCategory] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    nda: false,
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const activeTransformation = industry.digitalTransformations[activeTransformationTab] || industry.digitalTransformations[0];
  const activeTech = industry.techStack[activeTechCategory] || industry.techStack[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormError('');
    const result = await submitContactInquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: industry.title,
      message: `[Industry: ${industry.title}] ${formData.message} (NDA requested: ${formData.nda})`,
    });
    if (result.ok) {
      setFormStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', nda: false });
    } else {
      setFormError(result.error || DEFAULT_CONTACT_ERROR);
      setFormStatus('error');
    }
  };

  const regionPrefix = region ? `/${region}` : '';

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836]">
      {/* 1. Header Navigation */}
      {region ? (
        <GeoNavigation region={region} />
      ) : (
        <Navigation />
      )}

      {/* 2. Breadcrumbs (Digiscorp Reference: Clean line on light background) */}
      <div className="bg-slate-50 border-b border-slate-100 pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-500 font-medium">
            <Link href={regionPrefix || '/'} className="hover:text-[#0047AB] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href={`${regionPrefix}/industries`} className="hover:text-[#0047AB] transition-colors">
              Industries
            </Link>
            <span>/</span>
            <span className="text-[#081836] font-semibold line-clamp-1">{industry.title}</span>
          </nav>
        </div>
      </div>

      {/* 3. Hero Section (Digiscorp Reference: White left copy + Right 2x2 Dark Blue Stats Block) */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Heading, Subtitle & Amber CTA */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#0047AB] uppercase tracking-wider mb-6 border border-blue-100">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>Industry Specialized Engineering</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#081836] tracking-tight uppercase leading-[1.12] mb-6">
                {industry.h1}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl">
                {industry.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Us</span>
                </a>
                <a
                  href="#transformations"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#081836] font-bold text-sm uppercase tracking-wider transition-colors"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: 2x2 Dark Blue Stats Block */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4 bg-[#081836] p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-800">
                {industry.heroStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-white/[0.04] border border-white/10 flex flex-col justify-center"
                  >
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#E5A83B] mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-300 font-medium leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why BitWorks is Your IT Partner (Digiscorp Reference: 6 light cards with icons) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight leading-tight mb-4">
              {industry.whyPartnerTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Battle-tested domain engineering squads with specialized knowledge in regulatory compliance, high-load transaction throughput, and resilient cloud architectures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {industry.whyPartnerCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={isHydrated ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all hover:border-[#0047AB]/30 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-5">
                    {iconMap[card.iconName] || <Zap className="w-6 h-6 text-[#0047AB]" />}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#081836] mb-3 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Digital Transformations (Digiscorp Reference: Dark Navy Section with Left Tabs + Right Detail Panel) */}
      <section id="transformations" className="py-16 sm:py-24 bg-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-4">
              {industry.digitalTransformationsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Turnkey engineering modules tailored to modernize workflows, cut operational overhead, and deliver superior customer experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Interactive Tabs List */}
            <div className="lg:col-span-5 space-y-2.5">
              {industry.digitalTransformations.map((trans, idx) => {
                const isActive = activeTransformationTab === idx;
                return (
                  <button
                    key={trans.id}
                    onClick={() => setActiveTransformationTab(idx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-xl transition-all flex items-center justify-between group ${isActive
                        ? 'bg-[#E5A83B] text-[#081836] font-extrabold shadow-lg'
                        : 'bg-white/[0.05] hover:bg-white/[0.08] text-white border border-white/10'
                      }`}
                  >
                    <span className="text-sm sm:text-base font-bold pr-2">{trans.tabTitle}</span>
                    <ChevronRight
                      className={`w-5 h-5 flex-shrink-0 transition-transform ${isActive ? 'rotate-90 text-[#081836]' : 'text-slate-400 group-hover:translate-x-1'
                        }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Tab Content Card */}
            <div className="lg:col-span-7 bg-white/[0.04] border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl">
              <span className="inline-block text-xs font-black uppercase tracking-wider text-[#E5A83B] mb-2">
                Transformation Capability
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight">
                {activeTransformation.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-8">
                {activeTransformation.description}
              </p>

              <div className="border-t border-white/10 pt-6 mb-8">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                  Key Technical Deliverables:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTransformation.capabilities.map((cap, cIdx) => (
                    <div key={cIdx} className="flex items-start space-x-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#E5A83B] flex-shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <span>{activeTransformation.ctaText || 'Discuss This Solution'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Tech Stack (Digiscorp Reference: Category Switcher Tabs + Technology Badges) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
              TECH STACK
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Modern, battle-tested technologies carefully curated for fault tolerance, ultra-low latency, and elastic horizontal scalability.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2.5 mb-10 pb-4 border-b border-slate-200">
            {industry.techStack.map((cat, idx) => {
              const isActive = activeTechCategory === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveTechCategory(idx)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${isActive
                      ? 'bg-[#081836] text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                >
                  {cat.category}
                </button>
              );
            })}
          </div>

          {/* Active Category Display */}
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200">
            <p className="text-sm text-slate-700 mb-6 font-medium">
              {activeTech.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {activeTech.technologies.map((tech, tIdx) => (
                <div
                  key={tIdx}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between"
                >
                  <div className="font-extrabold text-[#081836] text-sm mb-1">{tech.name}</div>
                  <div className="text-xs text-slate-500">{tech.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Cases & Success Stories (Digiscorp Reference: Featured Projects Cards) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
                CASES & SUCCESS STORIES
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
                Measurable business outcomes achieved through custom software engineering in {industry.title.toLowerCase()}.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-bold text-[#0047AB] hover:underline"
            >
              <span>See All Cases</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industry.cases.map((cs, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cs.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded text-[11px] font-bold bg-blue-50 text-[#0047AB]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-lg font-bold text-[#081836] mb-2">{cs.title}</h3>
                  <p className="text-xs text-slate-500 mb-6">{cs.subtitle}</p>

                  <div className="space-y-3.5 text-xs text-slate-600 border-t border-slate-100 pt-4 mb-6">
                    <div>
                      <strong className="text-slate-900 block mb-0.5">Challenge:</strong>
                      {cs.challenge}
                    </div>
                    <div>
                      <strong className="text-slate-900 block mb-0.5">Solution:</strong>
                      {cs.solution}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-emerald-800 font-medium">{cs.metricLabel}</div>
                    <div className="text-xl font-black text-emerald-700">{cs.metricValue}</div>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Benefit from BitWorks Expertise (Digiscorp Reference: 6 Bordered Cards with Titles) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
              {industry.benefitsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Why leading enterprises and disruptive startups choose BitWorks as their long-term digital engineering partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industry.benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl border border-blue-100 bg-[#FAFBFD] hover:border-[#0047AB] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-black text-[#081836] uppercase tracking-wide mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Product Delivery Roadmap (Digiscorp Reference: 4-Phase Timeline) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
              {industry.roadmapTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Predictable, milestone-driven agile delivery from technical discovery to production cutover and 24/7 SLA monitoring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industry.roadmap.map((step, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-[#0047AB]">{step.step}</span>
                    <span className="text-xs font-bold text-[#E5A83B] bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                      {step.timeline}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#081836] mb-3">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Callout Banner (Digiscorp Reference: High-Impact CTA) */}
      <section className="py-16 bg-gradient-to-r from-[#081836] via-[#0D2554] to-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3 leading-tight">
                {industry.calloutTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-300">{industry.calloutSubtitle}</p>
            </div>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-xl transition-transform hover:scale-105"
            >
              <span>{industry.calloutCta}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 11. Whom We Serve (Digiscorp Reference: Dark Navy 4-Card Section) */}
      <section className="py-16 sm:py-24 bg-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-4">
              {industry.whomWeServeTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Specialized domain solutions tailored to specific market segments and business operating models.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industry.whomWeServe.map((sub, idx) => (
              <div
                key={idx}
                className="bg-white/[0.04] p-6 rounded-2xl border border-white/10 hover:border-[#E5A83B]/40 transition-colors"
              >
                <h3 className="text-base font-bold text-[#E5A83B] mb-2">{sub.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {sub.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Testimonials (Digiscorp Reference: Verified Client Reviews) */}
      {industry.testimonials.length > 0 && (
        <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight mb-4">
                TESTIMONIALS & CLIENT TRUST
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Verified reviews from founders, CTOs, and operations leaders who partner with BitWorks.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {industry.testimonials.map((test, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 p-8 rounded-2xl border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center space-x-1 mb-4">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#E5A83B] fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-700 text-sm italic leading-relaxed mb-6">
                      &ldquo;{test.quote}&rdquo;
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-4 flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-[#0047AB] text-white flex items-center justify-center font-bold text-sm">
                      {test.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#081836]">{test.name}</div>
                      <div className="text-xs text-slate-500">
                        {test.role}, {test.company}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. FAQ Section */}
      {industry.faq.length > 0 && (
        <section className="py-16 bg-[#F8FAFC] border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#081836] uppercase tracking-tight mb-8 text-center">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <div className="space-y-4">
              {industry.faq.map((f, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-[#081836] text-sm sm:text-base mb-2">{f.question}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 14. Tell Us About Your Needs (Digiscorp Reference: Full-Width Contact Form on Dark Navy) */}
      <section id="contact-form" className="py-16 sm:py-24 bg-[#081836] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white uppercase tracking-tight mb-3">
              TELL US ABOUT YOUR NEEDS
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Schedule a 30-minute discovery call with our senior solutions architects. Receive a concrete technical proposal and estimate within 48 hours.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/[0.04] border border-white/10 p-8 sm:p-12 rounded-3xl space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexander Wright"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                placeholder="+44 20 7946 0912 / +254 707 615 535"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Project Scope & Requirements *
              </label>
              <textarea
                required
                rows={4}
                placeholder={`Briefly outline your goals, timeline, and key requirements for ${industry.title}...`}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#E5A83B]"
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
                Thank you! Your request has been received. A senior solutions architect will contact you within 24 hours.
              </div>
            )}

            {formStatus === 'error' && (
              <div className="p-4 rounded-xl bg-rose-500/20 border border-rose-500 text-rose-300 text-sm font-semibold text-center">
                {formError || DEFAULT_CONTACT_ERROR}
              </div>
            )}

            <button
              type="submit"
              disabled={formStatus === 'submitting'}
              className="w-full py-4 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {formStatus === 'submitting' ? 'Sending Your Request...' : 'Send Project Request'}
            </button>
          </form>
        </div>
      </section>

      {/* 15. Footer */}
      <Footer />
    </div>
  );
}
