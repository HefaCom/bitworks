'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Terminal } from 'lucide-react';

export interface SequenceStep {
  phase: string;
  title: string;
  detail: string;
  deliverable?: string;
}

export default function InteractiveSequenceStepper({
  eyebrow,
  heading,
  steps,
}: {
  eyebrow: string;
  heading: string;
  steps: SequenceStep[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = steps[activeIdx] || steps[0];

  if (!steps.length) return null;

  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
            {eyebrow}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
            {heading}
          </h2>
        </div>
        <span className="text-xs font-mono font-semibold text-slate-500">
          {String(activeIdx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')} SELECTED
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation Index List — Matching DigisLandingPage Practice Index */}
        <div className="lg:col-span-5 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
          {steps.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={`${step.phase}-${step.title}`}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="relative w-full text-left py-4 px-4 flex items-start gap-3.5 transition-colors cursor-pointer hover:bg-white/80"
              >
                {isActive && (
                  <motion.span
                    layoutId="stepper-rail-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#0047AB] to-[#00C896]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`text-xs font-mono font-bold pt-0.5 shrink-0 ${
                    isActive ? 'text-[#0047AB]' : 'text-slate-400'
                  }`}
                >
                  {step.phase}
                </span>
                <div className="min-w-0">
                  <div className={`text-sm sm:text-base ${isActive ? 'font-extrabold text-[#071124]' : 'font-semibold text-slate-700'}`}>
                    {step.title}
                  </div>
                  {!isActive && (
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{step.detail}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Obsidian Studio Spec Sheet (#050C1B + Subtle Cobalt Glow) */}
        <div className="lg:col-span-7 relative rounded-3xl bg-[#050C1B] text-white border border-white/[0.1] shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/30 blur-[90px]"
          />

          <div className="relative z-10 px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              <span className="text-[11px] font-mono text-slate-300 tracking-wide">
                pipeline.phase / {current.phase.toLowerCase()}
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#00C896]">
              Accepted Gate
            </span>
          </div>

          <div className="relative z-10 p-6 sm:p-9 flex flex-col justify-between min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.phase + current.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-5"
              >
                <div>
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#E5A83B]">
                    {current.phase}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1.5 tracking-tight">
                    {current.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {current.detail}
                </p>

                {current.deliverable && (
                  <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 flex items-start gap-3">
                    <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs text-slate-200 leading-relaxed">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block mb-0.5">
                        Primary Release Artifact
                      </span>
                      {current.deliverable}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Select any phase on left to inspect deliverables</span>
              <div className="flex items-center gap-1.5">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Select step ${i + 1}`}
                    onClick={() => setActiveIdx(i)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      i === activeIdx ? 'w-5 bg-[#E5A83B]' : 'w-1.5 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
