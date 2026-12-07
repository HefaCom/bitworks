'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FaqEntry {
  q: string;
  a: string;
}

export default function FaqAccordion({
  heading = 'Frequently asked questions',
  faqs,
}: {
  heading?: string;
  faqs: FaqEntry[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Specification Notes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.03em] leading-tight">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Need an architecture edge-case verified or milestone governance clarified in writing?
            </p>
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:underline pt-1"
            >
              <span>Ask a Solutions Architect</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div key={item.q} className="group">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`text-xs font-mono pt-1 shrink-0 transition-colors ${
                          isOpen ? 'text-[#0047AB] font-bold' : 'text-slate-400'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="font-bold text-sm sm:text-base text-[#071124] group-hover:text-[#0047AB] transition-colors leading-snug">
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isOpen
                          ? 'bg-[#071124] border-[#071124] text-[#00C896]'
                          : 'border-slate-200 text-slate-500 group-hover:border-[#0047AB] group-hover:text-[#0047AB]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-9 pr-4 sm:pr-10 text-sm text-slate-600 leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
