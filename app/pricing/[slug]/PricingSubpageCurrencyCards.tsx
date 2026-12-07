'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Clock, ArrowRight } from 'lucide-react';
import type { SubPricingTier } from '@/lib/pricing-subpages-data';

type Currency = 'KES' | 'USD' | 'GBP';

export default function PricingSubpageCurrencyCards({
  tiers,
  defaultCurrency,
}: {
  tiers: SubPricingTier[];
  defaultCurrency: Currency;
}) {
  const [currency, setCurrency] = useState<Currency>(defaultCurrency);

  const getPrice = (tier: SubPricingTier) => {
    if (currency === 'USD') return tier.usd;
    if (currency === 'GBP') return tier.gbp;
    return tier.kes;
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
        <div>
          <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
            Transparent Investment Matrix
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.08]">
            Compare Packages &amp; Deliverables
          </h2>
        </div>

        {/* Landing-Page Rounded Pill Sliding Currency Switch */}
        <div className="inline-flex items-center gap-1 bg-slate-200/70 p-1 rounded-full border border-slate-200">
          {(['KES', 'USD', 'GBP'] as const).map((curr) => {
            const active = currency === curr;
            return (
              <button
                key={curr}
                type="button"
                onClick={() => setCurrency(curr)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
                  active ? 'text-white' : 'text-slate-600 hover:text-[#071124]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-currency-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#071124] shadow-sm"
                  />
                )}
                <span className="relative z-10">{curr}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Swiss Editorial Matrix Matched to Landing Page Palette */}
      <div
        className={`grid grid-cols-1 border border-slate-200 rounded-3xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-white ${
          tiers.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
        }`}
      >
        {tiers.map((tier, idx) => (
          <div
            key={tier.name}
            className={`relative p-6 sm:p-8 flex flex-col justify-between ${
              tier.popular ? 'bg-[#050C1B] text-white' : 'bg-white text-[#071124]'
            }`}
          >
            {tier.popular && (
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#0047AB] via-[#00C896] to-[#E5A83B]"
              />
            )}

            <div>
              <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px]">
                <span
                  className={`inline-flex items-center gap-1.5 uppercase tracking-wider ${
                    tier.popular ? 'text-[#00C896]' : 'text-[#0047AB] font-bold'
                  }`}
                >
                  <span>TIER {String(idx + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true">·</span>
                  <Clock className="w-3 h-3" aria-hidden="true" />
                  <span>{tier.timeline}</span>
                </span>
                {tier.popular && (
                  <span className="text-[10px] font-mono uppercase tracking-widest bg-[#E5A83B]/15 text-[#E5A83B] border border-[#E5A83B]/35 px-2.5 py-0.5 rounded-full">
                    Recommended
                  </span>
                )}
              </div>

              <h3 className="text-xl font-extrabold tracking-tight">{tier.name}</h3>
              <div className="mt-4 pb-5 border-b border-current/10">
                <div
                  className={`text-2xl sm:text-3xl font-extrabold font-mono tracking-tight tabular-nums ${
                    tier.popular ? 'text-[#E5A83B]' : 'text-[#071124]'
                  }`}
                >
                  {getPrice(tier)}
                </div>
                <div className={`text-xs font-mono mt-1 ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                  {currency === 'KES' ? `${tier.usd} equivalent` : `${tier.kes} equivalent`}
                </div>
              </div>

              <p
                className={`text-xs sm:text-sm mt-4 leading-relaxed ${
                  tier.popular ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {tier.summary}
              </p>

              <ul className="mt-5 pt-5 border-t border-current/10 space-y-2.5">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
                    <Check
                      className={`w-4 h-4 shrink-0 mt-0.5 ${tier.popular ? 'text-[#00C896]' : 'text-[#0047AB]'}`}
                      aria-hidden="true"
                    />
                    <span className={tier.popular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <Link
                href={`/get-a-quote?service=${tier.quoteQuery}&currency=${currency}`}
                className={`w-full py-3.5 px-6 rounded-full font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-all ${
                  tier.popular
                    ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)]'
                    : 'bg-[#071124] hover:bg-[#0047AB] text-white'
                }`}
              >
                <span>Quote This Tier ({currency})</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
