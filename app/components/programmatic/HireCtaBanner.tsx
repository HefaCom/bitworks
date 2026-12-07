'use client';

import React, { useState } from 'react';
import { ArrowRight, MessageSquare, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import HireModal, { HireModalContext } from './HireModal';

interface HireCtaBannerProps {
  context: HireModalContext;
  tagline?: string;
  badge?: string;
  className?: string;
}

export default function HireCtaBanner({
  context,
  tagline,
  badge = 'Need This Built & Deployed?',
  className = '',
}: HireCtaBannerProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `Hi BitWorks! I'm reading "${context.title}" and would like to speak to an engineer about implementing this for our system.`
  );
  const whatsappUrl = `https://wa.me/254707615535?text=${whatsappMessage}`;

  return (
    <>
      <div
        className={`relative overflow-hidden rounded-3xl bg-[#050C1B] text-white p-7 sm:p-10 shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] border border-white/[0.12] my-10 ${className}`}
      >
        <div
          aria-hidden="true"
          className="h-px w-full absolute top-0 inset-x-0 bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/30 blur-[100px]"
        />

        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/[0.06] text-[#E5A83B] border border-white/[0.12]">
              <Zap className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
              <span>{badge}</span>
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30">
              Senior Engineers Ready
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] mb-3 text-white">
            Hire BitWorks to Implement {context.entityName || context.title}
          </h3>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7">
            {tagline ||
              `Skip the integration roadblocks, edge-case failure modes, and webhook drops. Our Nairobi-based engineering team builds, audits, and hardens production-grade ${context.category || 'software systems'} cleanly.`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 text-xs text-slate-200">
            <div className="flex items-center gap-2.5 bg-white/[0.04] px-3.5 py-3 rounded-2xl border border-white/[0.08]">
              <CheckCircle2 className="w-4 h-4 text-[#00C896] flex-shrink-0" aria-hidden="true" />
              <span>100% Client IP Custody</span>
            </div>
            <div className="flex items-center gap-2.5 bg-white/[0.04] px-3.5 py-3 rounded-2xl border border-white/[0.08]">
              <ShieldCheck className="w-4 h-4 text-[#00C896] flex-shrink-0" aria-hidden="true" />
              <span>Tested Sandbox &amp; Prod</span>
            </div>
            <div className="flex items-center gap-2.5 bg-white/[0.04] px-3.5 py-3 rounded-2xl border border-white/[0.08]">
              <Zap className="w-4 h-4 text-[#E5A83B] flex-shrink-0" aria-hidden="true" />
              <span>Fixed Milestone Sprints</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm tracking-tight shadow-[0_12px_30px_-8px_rgba(229,168,59,0.4)] transition-all inline-flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Request Technical Proposal &amp; Pricing</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-white/[0.05] hover:bg-white/[0.11] text-white border border-white/[0.14] rounded-full font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
              <span>WhatsApp an Engineer</span>
            </a>
          </div>
        </div>
      </div>

      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={context}
      />
    </>
  );
}
