'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Globe2, ShieldCheck, Zap, Sparkles } from 'lucide-react';

interface BusinessWebsitesBridgeProps {
  region?: 'ke' | 'us' | 'uk';
}

export default function BusinessWebsitesBridge({ region = 'ke' }: BusinessWebsitesBridgeProps) {
  const getHref = () => {
    if (region === 'us') return '/us/website-design';
    if (region === 'uk') return '/uk/website-design';
    return '/website-design';
  };

  const title =
    region === 'us'
      ? 'Looking for Local Trade & Professional Practice Websites in the US?'
      : region === 'uk'
      ? 'Looking for Local Trade & SME Business Websites in the UK?'
      : 'Looking for SME, Trade & Local Business Websites in Kenya?';

  const subtitle =
    region === 'us'
      ? 'Beyond multi-tenant enterprise software, we build high-converting, local SEO-optimized websites for 15+ business sectors: Plumbers, Dental Practices, HVAC Contractors, Roofing, Private Schools, Hotels, and more.'
      : region === 'uk'
      ? 'Beyond complex enterprise architectures, we engineer high-converting, local SEO-optimized websites for 15+ trade and professional categories across the UK with instant booking, mobile-first UX, and zero monthly platform cuts.'
      : 'Beyond complex enterprise architectures, we engineer high-converting, local SEO-optimized websites for 15+ trade and service categories across Kenya with direct WhatsApp lead capture, M-Pesa integration, and Google Top 3 ranking architectures.';

  const ctaLabel =
    region === 'us'
      ? 'Explore US Business Website Packages'
      : region === 'uk'
      ? 'Explore UK Business Website Packages'
      : 'Explore Kenya Business Website Packages';

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#081836] via-[#0d2552] to-[#081836] p-7 sm:p-10 border border-slate-700/60 shadow-xl text-white">
      {/* Ambient background glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#0047AB]/20 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#E5A83B]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 text-blue-300 border border-blue-400/30">
            <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
            <span>Dedicated Business Website Landing Pages</span>
          </div>

          <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
            {title}
          </h3>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              'Plumbing & HVAC',
              'Dental & Medical',
              'Solar & Roofing',
              'Hotels & Lodges',
              'Private Schools',
              'Pest & Cleaning',
              'Real Estate & CCTV',
            ].map((sector) => (
              <span
                key={sector}
                className="px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 text-xs font-medium border border-white/10"
              >
                {sector}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
          <Link
            href={getHref()}
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#E5A83B] hover:bg-yellow-400 text-[#081836] font-extrabold text-sm sm:text-base transition-all shadow-lg hover:shadow-yellow-500/20"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <span className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>1000+ words unique SEO structure per vertical</span>
          </span>
        </div>
      </div>
    </div>
  );
}

