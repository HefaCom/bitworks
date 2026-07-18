'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, CheckCircle, ChevronDown, Clock,
  Quote, Star, TrendingUp, Zap, Users
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import GeoPricing from './GeoPricing';
import type { GeoRegion, GeoServiceData } from '../../data/geoServices';

interface GeoServicePageClientProps {
  region: GeoRegion;
  service: GeoServiceData;
}

/* ── tiny helpers ── */
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0047AB]/10 border border-[#0047AB]/20 text-sm font-bold text-[#0047AB] tracking-wide">
      {children}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center mb-6">
      <Tag>{children}</Tag>
    </div>
  );
}

/* ══════════════════════════════════════════════
   HERO
══════════════════════════════════════════════ */
function Hero({ service, region }: { service: GeoServiceData; region: GeoRegion }) {
  const symbol = region === 'us' ? '$' : '£';
  const startPrice = region === 'us' ? '249' : '199';

  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#0A0F1C] pt-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[55%] bg-[#0047AB]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-0 w-[35%] h-[50%] bg-[#00C896]/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C896]/10 border border-[#00C896]/20 mb-8"
          >
            <span className="text-sm font-semibold text-[#00C896]">{service.hero.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight"
          >
            {service.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl"
          >
            {service.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0047AB] to-[#00C896] text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-[#0047AB]/30 hover:-translate-y-1 transition-all duration-300"
            >
              Get a Free Strategy Call <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              See Pricing Plans
            </a>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="grid grid-cols-3 gap-4 max-w-xl"
          >
            {[service.hero.stat1, service.hero.stat2, service.hero.stat3].map((stat, i) => (
              <div key={i} className="text-center p-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-gray-400 mt-1 leading-snug">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Trust note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-2 mt-8 text-gray-500 text-sm"
          >
            <Zap className="w-4 h-4 text-[#FFD700]" />
            Plans from {symbol}{startPrice}/mo · No contracts · Cancel anytime
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   PAIN POINTS
══════════════════════════════════════════════ */
function PainPoints({ service }: { service: GeoServiceData }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>Sound Familiar?</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-[#1C1C1C] tracking-tight">
            The Problems We Were Built to Solve
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {service.painPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative p-8 bg-gray-50 rounded-3xl border border-gray-100 hover:border-[#0047AB]/20 hover:shadow-lg transition-all duration-400 group"
            >
              <div className="absolute top-8 right-8 w-8 h-8 rounded-full bg-[#0047AB]/8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <CheckCircle className="w-4 h-4 text-[#0047AB]" />
              </div>
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mb-5">
                <span className="text-red-500 text-sm font-black">✗</span>
              </div>
              <h3 className="text-lg font-bold text-[#1C1C1C] mb-3">{point.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{point.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   WHAT YOU GET
══════════════════════════════════════════════ */
function WhatYouGet({ service }: { service: GeoServiceData }) {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:14px_24px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <SectionLabel>What's Included</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-[#1C1C1C] mb-5 tracking-tight">
            Everything You Get on Every Plan
          </h2>
          <p className="text-lg text-gray-600">
            No hidden extras. No "add-on" surprises. What you see below is what gets built.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.whatYouGet.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#0047AB]/20 transition-all duration-500 group"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-[#1C1C1C] text-base mb-2 group-hover:text-[#0047AB] transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   PROCESS
══════════════════════════════════════════════ */
function Process({ service }: { service: GeoServiceData }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-[#1C1C1C] tracking-tight">
            From Day One to Launch
          </h2>
        </div>

        <div className="space-y-0">
          {service.process.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative flex gap-8 pb-12 last:pb-0"
            >
              {/* Connector line */}
              {i < service.process.length - 1 && (
                <div className="absolute left-[28px] top-14 bottom-0 w-px bg-gray-200" />
              )}

              {/* Step number */}
              <div className="shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0047AB] to-[#00C896] flex items-center justify-center text-white font-black text-sm shadow-lg">
                  {step.step}
                </div>
              </div>

              {/* Content */}
              <div className="pt-2 flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold text-[#1C1C1C]">{step.title}</h3>
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-500">
                    <Clock className="w-3 h-3" /> {step.duration}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">{step.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   SOCIAL PROOF
══════════════════════════════════════════════ */
function Proof({ service }: { service: GeoServiceData }) {
  return (
    <section className="py-24 bg-[#0A0F1C] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-80 h-80 bg-[#0047AB]/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#00C896]/10 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <SectionLabel>{service.proof.headline}</SectionLabel>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {service.proof.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="text-center p-6 bg-white/5 border border-white/10 rounded-2xl"
            >
              <div className="text-3xl md:text-4xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-xs text-gray-400 leading-snug">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white/5 border border-white/10 rounded-3xl p-10 relative">
            <Quote className="w-10 h-10 text-[#00C896]/30 mb-6" />
            <p className="text-xl text-gray-200 leading-relaxed mb-8 italic">
              "{service.proof.testimonial.quote}"
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0047AB] to-[#00C896] flex items-center justify-center text-white font-black text-lg">
                {service.proof.testimonial.author[0]}
              </div>
              <div>
                <div className="font-bold text-white">{service.proof.testimonial.author}</div>
                <div className="text-sm text-gray-400">
                  {service.proof.testimonial.role}, {service.proof.testimonial.company}
                </div>
              </div>
              <div className="ml-auto flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   FAQ
══════════════════════════════════════════════ */
function FAQ({ service }: { service: GeoServiceData }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black text-[#1C1C1C] tracking-tight">
            Questions Worth Asking
          </h2>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${isOpen ? 'border-[#0047AB]/20 bg-white shadow-md' : 'border-gray-100 bg-white hover:border-gray-200'}`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left gap-4"
                >
                  <span className={`font-bold text-base leading-snug ${isOpen ? 'text-[#0047AB]' : 'text-[#1C1C1C]'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#0047AB]' : 'text-gray-400'}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <p className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-50 pt-4 text-sm">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   FINAL CTA
══════════════════════════════════════════════ */
function FinalCTA({ service, region }: { service: GeoServiceData; region: GeoRegion }) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#0A0F1C] to-[#0D1F4E] rounded-3xl p-12 border border-white/10"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#FFD700] text-[#FFD700]" />
            ))}
            <span className="text-white/60 text-sm ml-2">4.9/5 from 500+ clients</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-black text-white mb-5 tracking-tight leading-tight">
            {service.ctaHeadline}
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
            {service.ctaBody}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0047AB] to-[#00C896] text-white rounded-2xl font-bold text-lg hover:-translate-y-1 transition-all duration-300 shadow-2xl"
            >
              Book My Free Call <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/20 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              View Pricing
            </a>
          </div>
          <p className="text-gray-500 text-sm mt-6">No contracts · No setup fees · Cancel anytime</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════
   ROOT COMPONENT
══════════════════════════════════════════════ */
export default function GeoServicePageClient({ region, service }: GeoServicePageClientProps) {
  return (
    <div className="min-h-screen">
      <Hero service={service} region={region} />
      <PainPoints service={service} />
      <WhatYouGet service={service} />
      <Process service={service} />
      <Proof service={service} />
      {/* Pricing — service-specific plans from geoServices data */}
      <div id="pricing">
        <GeoPricing region={region} customPlans={service.pricing} />
      </div>
      <FAQ service={service} />
      <FinalCTA service={service} region={region} />
    </div>
  );
}
