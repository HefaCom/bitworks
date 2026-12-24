'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { SPOTLIGHT_CASES } from './landing-data';
import { trackEvent } from '@/lib/analytics';

const SECONDARY_CARDS = [
  {
    id: 'haoswipe-real-estate-app',
    href: '/case-studies/haoswipe-real-estate-app',
    badge: 'PropTech • Nairobi',
    image: '/images/marketing-ui-spotlight.png',
    alt: 'HaoSwipe mobile property discovery interface built by BitWorks',
    title: 'HaoSwipe: Real Estate Discovery Platform',
    summary:
      'Mobile marketplace for Kenyan property discovery engineered with progressive WebP media loading over 4G, verified agent chat, and M-Pesa reservation prompts.',
    metric: 'iOS + Android • M-Pesa',
  },
  {
    id: 'mediconsult-clinic-booking',
    href: '/case-studies/mediconsult-clinic-booking',
    badge: 'HealthTech • Scheduling',
    image: '/images/cases/mediconsult-ui.jpg',
    alt: 'MediConsult clinic appointment scheduling interface (demonstration view)',
    title: 'MediConsult: Clinic Booking & Billing Engine',
    summary:
      'Outpatient appointment scheduling with atomic slot locking, automated SMS reminders, M-Pesa consultation billing, and ODPC-aligned RBAC privacy.',
    metric: 'Slot Locking • ODPC RBAC',
  },
  {
    id: 'agritech-yield-forecasting',
    href: '/case-studies/agritech-yield-forecasting',
    badge: 'AgriTech • Data Pipelines',
    image: '/images/og/og-agriculture.jpg',
    alt: 'AgriTech multi-county field telemetry and analytics illustration',
    title: 'AgriTech: Field Telemetry & Yield Analytics',
    summary:
      'Spatial PostgreSQL data warehouse unifying offline multi-county field agent reports, weather feeds, and executive seasonal planning dashboards.',
    metric: 'Python ETL • Spatial SQL',
  },
];

export default function CaseShowcaseSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SPOTLIGHT_CASES[selectedIdx] || SPOTLIGHT_CASES[0];

  return (
    <section id="cases" className="py-20 sm:py-28 bg-white border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header + Pill Tab Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-3">
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Selected Production Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
              Software shipped across fintech, healthcare &amp; field data
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              Every build ships with production telemetry, automated reconciliation, and clean code ownership.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-slate-100 border border-slate-200/80 self-start lg:self-auto"
            role="tablist"
            aria-label="Featured case studies"
          >
            {SPOTLIGHT_CASES.map((cs, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={cs.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-slate-600 hover:text-[#071124]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="case-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#071124] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cs.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Theater Spotlight (No Boxy Gray Borders) */}
        <div className="mb-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Dark Studio Device Stage */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-[#050C1B] border border-slate-800/80 shadow-[0_28px_70px_-20px_rgba(7,17,36,0.35)] overflow-hidden relative">
                  <div className="px-5 py-3 bg-white/[0.03] border-b border-white/[0.07] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[11px] font-mono text-slate-300 truncate">
                      <span className="w-2 h-2 rounded-full bg-[#00C896] shrink-0" />
                      <span className="truncate">{current.urlBar}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-emerald-300 text-[10px] font-mono font-semibold uppercase whitespace-nowrap">
                      {current.badgeText}
                    </span>
                  </div>

                  {current.layout === 'dual-phone' && current.secondaryImage ? (
                    <div className="relative p-8 sm:p-10 min-h-[360px] sm:min-h-[400px] flex items-center justify-center gap-5 sm:gap-7 bg-[radial-gradient(circle_at_50%_20%,rgba(0,71,171,0.38),rgba(5,12,27,1)_72%)]">
                      <div className="relative w-[142px] sm:w-[178px] aspect-[9/19.2] rounded-[28px] p-1.5 bg-slate-800/90 border border-white/15 shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-300">
                        <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-white">
                          <Image
                            src={current.primaryImage}
                            alt={current.primaryAlt}
                            fill
                            className="object-cover object-top"
                            sizes="(min-width: 1024px) 180px, 140px"
                          />
                        </div>
                      </div>

                      <div className="relative w-[134px] sm:w-[164px] aspect-[9/19.2] rounded-[28px] p-1.5 bg-slate-800/90 border border-white/15 shadow-2xl translate-y-5 rotate-2 hover:rotate-0 transition-transform duration-300">
                        <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-white">
                          <Image
                            src={current.secondaryImage}
                            alt={current.secondaryAlt || current.primaryAlt}
                            fill
                            className="object-cover object-top"
                            sizes="(min-width: 1024px) 165px, 132px"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-[320px] sm:h-[380px] bg-slate-900">
                      <Image
                        src={current.primaryImage}
                        alt={current.primaryAlt}
                        fill
                        className="object-cover object-center"
                        sizes="(min-width: 1024px) 580px, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050C1B]/80 via-transparent to-transparent" />
                    </div>
                  )}
                </div>
              </div>

              {/* Open Editorial Spec Column (Zero Heavy Card Boxes) */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] block mb-2">
                    {current.sector}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight leading-snug">
                    {current.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                    {current.summary}
                  </p>
                </div>

                {/* Hairline Metric Grid */}
                <div className="grid grid-cols-2 gap-6 py-5 border-y border-slate-200/80">
                  {current.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[11px] text-slate-500 uppercase font-mono">{m.label}</div>
                      <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight mt-0.5 ${m.accentClass}`}>
                        {m.value}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">{m.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2">
                  {current.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <Link
                    href={current.href}
                    onClick={() =>
                      trackEvent('portfolio_engagement', {
                        case_study_slug: current.id,
                        interaction_type: 'spotlight_cta_click',
                        source_page: '/',
                      })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold tracking-wide transition-colors shadow-sm"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0047AB] hover:underline"
                  >
                    <span>Scope Similar Build</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Clean Studio Gallery Trio (Zero Text-over-Text Collision) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SECONDARY_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              onClick={() =>
                trackEvent('portfolio_engagement', {
                  case_study_slug: card.id,
                  interaction_type: 'card_click',
                  source_page: '/',
                })
              }
              className="group rounded-2xl overflow-hidden bg-[#060D1E] border border-slate-800/80 shadow-[0_18px_45px_-20px_rgba(7,17,36,0.35)] flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_24px_55px_-18px_rgba(0,71,171,0.35)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A162E]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover object-right-top group-hover:scale-105 transition-transform duration-700"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060D1E] via-transparent to-black/25" />
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#040914]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
                    {card.badge}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#040914]/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[#E5A83B] group-hover:text-[#040914] transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-[11px] font-mono font-semibold text-[#00C896] mb-1.5">
                    {card.metric}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:text-[#E5A83B] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{card.summary}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-slate-200 group-hover:text-[#00C896]">
                  <span>Inspect Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Clean Case Studies Archive Link */}
        <div className="flex justify-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-300 hover:border-[#071124] hover:bg-[#071124] hover:text-white text-[#071124] font-bold text-xs tracking-wide transition-all"
          >
            <span>Explore Flagship Case Studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
