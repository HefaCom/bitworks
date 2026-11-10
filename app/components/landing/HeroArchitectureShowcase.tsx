'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldCheck, Cpu, ArrowLeftRight } from 'lucide-react';
import { HERO_BLUEPRINTS } from './landing-data';
import { COMPANY_STATS } from '../../../lib/company-stats';

export default function HeroArchitectureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_BLUEPRINTS[activeIndex] || HERO_BLUEPRINTS[0];

  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0">
      {/* Subtle outer halo */}
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-[28px] bg-gradient-to-br from-[#0047AB]/35 via-[#00C896]/15 to-[#E5A83B]/25 blur-xl opacity-75 pointer-events-none"
      />

      <div className="relative rounded-3xl bg-[#0B1D3F]/95 border border-white/15 shadow-2xl backdrop-blur-md overflow-hidden">
        {/* Top Window Chrome + Live Pill */}
        <div className="px-4 sm:px-5 py-3 border-b border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[10px] font-mono text-slate-300 tracking-wider uppercase ml-1">
              BITWORKS.ARCH // v4.2
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-mono font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {current.latencyTag}
          </span>
        </div>

        {/* Interactive Blueprint Track Tabs */}
        <div className="px-4 sm:px-5 pt-3.5 flex flex-wrap gap-1.5" role="tablist" aria-label="Architecture showcase modes">
          {HERO_BLUEPRINTS.map((bp, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#081836]'
                    : 'text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-blueprint-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-[#E5A83B]"
                  />
                )}
                <span className="relative z-10">{bp.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Blueprint Body */}
        <div className="p-4 sm:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div>
                <div className="text-[10px] font-mono font-bold text-[#E5A83B] tracking-widest uppercase">
                  {current.eyebrow}
                </div>
                <h2 className="text-base sm:text-lg font-black text-white mt-0.5">
                  {current.headline}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">
                  {current.summary}
                </p>
              </div>

              {/* Clean Responsive 3-Node Topology Diagram (Zero Text Clipping) */}
              <div className="rounded-2xl bg-[#06122B]/90 border border-white/10 p-3.5 sm:p-4 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {/* Left Ingress Node */}
                  <div className="sm:flex-1 rounded-xl bg-white/[0.04] border border-blue-400/25 p-2.5 text-center sm:text-left">
                    <span className="inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 mb-1">
                      {current.nodes.left.code}
                    </span>
                    <div className="text-xs font-bold text-white leading-tight">
                      {current.nodes.left.label}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                      {current.nodes.left.sub}
                    </div>
                  </div>

                  {/* Connector arrow */}
                  <div className="hidden sm:flex justify-center text-blue-400/70 shrink-0">
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                  </div>

                  {/* Center Code Engine Node */}
                  <div className="sm:flex-[1.65] rounded-xl bg-[#0F244D] border border-[#E5A83B]/40 p-2.5 shadow-inner min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1.5 pb-1 border-b border-white/10">
                      <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-[#E5A83B]">
                        <Terminal className="w-2.5 h-2.5" />
                        {current.nodes.center.title}
                      </span>
                    </div>
                    <div className="space-y-1 font-mono text-[10px] leading-snug text-slate-200 overflow-x-auto hide-scrollbar">
                      {current.nodes.center.lines.map((line, i) => (
                        <div key={i} className="whitespace-nowrap text-sky-300/95">
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Connector arrow */}
                  <div className="hidden sm:flex justify-center text-emerald-400/70 shrink-0">
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                  </div>

                  {/* Right Output/Security Node */}
                  <div className="sm:flex-1 rounded-xl bg-white/[0.04] border border-emerald-400/25 p-2.5 text-center sm:text-left">
                    <span className="inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 mb-1">
                      {current.nodes.right.code}
                    </span>
                    <div className="text-xs font-bold text-white leading-tight">
                      {current.nodes.right.label}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">
                      {current.nodes.right.sub}
                    </div>
                  </div>
                </div>

                {/* Stack Pills Row */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/10">
                  {current.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 text-[10px] font-mono text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Telemetry Bar */}
          <div className="grid grid-cols-3 gap-2.5 mt-4 pt-3.5 border-t border-white/10 text-center">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Velocity</span>
              <span className="text-xs sm:text-sm font-black text-[#E5A83B] inline-flex items-center gap-1 justify-center mt-0.5">
                <Cpu className="w-3 h-3" />
                {COMPANY_STATS.deliveryVelocity} Faster
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Uptime SLA</span>
              <span className="text-xs sm:text-sm font-black text-white block mt-0.5">
                {COMPANY_STATS.uptimeSLA}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Compliance</span>
              <span className="text-xs sm:text-sm font-black text-emerald-400 inline-flex items-center gap-1 justify-center mt-0.5">
                <ShieldCheck className="w-3 h-3" />
                ISO 27001
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
