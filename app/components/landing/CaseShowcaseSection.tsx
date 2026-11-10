'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Layers } from 'lucide-react';
import { SPOTLIGHT_CASES } from './landing-data';

const SECONDARY_CARDS = [
  {
    id: 'haoswipe-real-estate',
    badge: 'PropTech • Kenya',
    badgeColor: 'text-[#E5A83B]',
    image: '/images/marketing-ui-spotlight.png',
    alt: 'HaoSwipe: Elite Real Estate Discovery Platform',
    title: 'HaoSwipe: Elite Real Estate Discovery Platform',
    summary:
      'Interactive mobile marketplace redefining luxury property discovery in Kenya with 60 FPS cinematic tours, verified agent chat, and instant M-Pesa deposits.',
    metric: '60 FPS Native Tours',
  },
  {
    id: 'mediconsult',
    badge: 'HealthTech • Telehealth',
    badgeColor: 'text-[#00C896]',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
    alt: 'MediConsult: Digital Healthcare Booking Engine',
    title: 'MediConsult: Digital Healthcare Booking Engine',
    summary:
      'Comprehensive clinic scheduling, automated Twilio SMS reminders, and instant M-Pesa billing reducing missed appointments by 60% and doubling bookings.',
    metric: '+200% Online Bookings',
  },
  {
    id: 'agritech-analytics',
    badge: 'AgriTech • Predictive AI',
    badgeColor: 'text-[#4ADE80]',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800',
    alt: 'AgriTech Analytics: Supply Chain & Yield Forecasting',
    title: 'AgriTech Analytics: Supply Chain & Yield Forecasting',
    summary:
      'Real-time supply chain telemetry, TensorFlow demand predictions, and weather data integration cutting post-harvest waste by 50% across farms.',
    metric: '50% Waste Reduction',
  },
];

export default function CaseShowcaseSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = SPOTLIGHT_CASES[selectedIdx] || SPOTLIGHT_CASES[0];

  return (
    <section id="cases" className="py-16 sm:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Interactive Case Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Selected Production Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] uppercase tracking-tight">
              Case Studies Built For Scale
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Explore live systems engineered across banking, real estate, telehealth, and predictive analytics.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-slate-100 border border-slate-200 self-start lg:self-auto"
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
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#081836] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#081836] hover:bg-white/70'
                  }`}
                >
                  {cs.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Featured Spotlight Card */}
        <div className="bg-gradient-to-br from-[#F8FAFC] to-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 lg:p-10 mb-10 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Visual Stage (Device-Aware Framing — No Portrait Crop Clipping) */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#07162C] border border-slate-800 shadow-xl overflow-hidden">
                  {/* Top Browser Chrome */}
                  <div className="px-4 py-2.5 bg-[#0C2142] border-b border-white/10 flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-mono text-slate-300 bg-[#07162C] px-3 py-0.5 rounded border border-white/10 truncate max-w-[230px] sm:max-w-none">
                      {current.urlBar}
                    </div>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[9px] font-mono font-bold uppercase whitespace-nowrap">
                      {current.badgeText}
                    </span>
                  </div>

                  {current.layout === 'dual-phone' && current.secondaryImage ? (
                    <div className="relative p-6 sm:p-8 min-h-[340px] sm:min-h-[380px] flex items-center justify-center gap-4 sm:gap-6 bg-[radial-gradient(circle_at_top,_rgba(0,71,171,0.35),_rgba(7,22,44,1)_70%)]">
                      {/* Primary Mobile Device Frame */}
                      <div className="relative w-[140px] sm:w-[175px] aspect-[9/19.2] rounded-[24px] p-1.5 bg-slate-800 border-2 border-slate-600/80 shadow-2xl -rotate-2 hover:rotate-0 transition-transform duration-300">
                        <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-white">
                          <Image
                            src={current.primaryImage}
                            alt={current.primaryAlt}
                            fill
                            className="object-cover object-top"
                            sizes="(min-width: 1024px) 180px, 140px"
                          />
                        </div>
                      </div>

                      {/* Secondary Mobile Device Frame */}
                      <div className="relative w-[132px] sm:w-[162px] aspect-[9/19.2] rounded-[24px] p-1.5 bg-slate-800 border-2 border-slate-600/80 shadow-2xl translate-y-4 rotate-2 hover:rotate-0 transition-transform duration-300">
                        <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-white">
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
                    <div className="relative w-full h-[300px] sm:h-[360px] bg-slate-900">
                      <Image
                        src={current.primaryImage}
                        alt={current.primaryAlt}
                        fill
                        className="object-cover object-center"
                        sizes="(min-width: 1024px) 580px, 100vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07162C]/85 via-transparent to-transparent" />
                    </div>
                  )}
                </div>
              </div>

              {/* Project Narrative, Stack & Verified KPIs */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0047AB] text-[10px] font-mono font-bold uppercase tracking-wider mb-3">
                    {current.sector}
                  </span>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#081836] tracking-tight leading-snug">
                    {current.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2.5">
                    {current.summary}
                  </p>
                </div>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {current.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-mono font-semibold text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Real Outcome KPI Tiles */}
                <div className="grid grid-cols-2 gap-3">
                  {current.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-xs"
                    >
                      <div className="text-[10px] text-slate-500 uppercase font-mono">{m.label}</div>
                      <div className={`text-xl sm:text-2xl font-black mt-0.5 ${m.accentClass}`}>
                        {m.value}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-600 mt-0.5">{m.sub}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Link
                    href={current.href}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0047AB] hover:bg-[#003A8A] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all hover:scale-[1.02]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#081836] hover:text-[#0047AB] transition-colors"
                  >
                    <span>Build Something Similar</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3 Secondary Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SECONDARY_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-[#0047AB] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 rounded-xl overflow-hidden mb-4 bg-slate-900 border border-slate-200">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081836]/40 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 z-10">
                    <span
                      className={`px-2.5 py-1 bg-[#081836]/90 backdrop-blur-md ${card.badgeColor} text-[10px] font-black uppercase tracking-wider rounded-md border border-white/10`}
                    >
                      {card.badge}
                    </span>
                  </div>
                </div>
                <h4 className="text-base font-bold text-[#081836] mb-1.5 group-hover:text-[#0047AB] transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {card.summary}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-600">{card.metric}</span>
                <Link
                  href={`/portfolio/${card.id}`}
                  className="text-xs font-bold text-[#0047AB] group-hover:underline flex items-center gap-1"
                >
                  <span>READ CASE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Centered CTA */}
        <div className="text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-xs uppercase tracking-wider shadow-md transition-all hover:scale-105"
          >
            <span>Explore All Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
