'use client';

import React, { useState } from 'react';
import { ArrowRight, MessageSquare, ShieldCheck, CheckCircle2, Zap, Sparkles } from 'lucide-react';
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
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-gray-900 via-[#002766] to-[#0047AB] text-white p-8 sm:p-10 shadow-xl border border-blue-900/40 my-10 ${className}`}
      >
        {/* Background glow & mesh */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-blue-200 border border-white/20 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              <span>{badge}</span>
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              Senior Engineers Ready
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3 text-white">
            Hire BitWorks to Implement {context.entityName || context.title}
          </h3>

          <p className="text-sm sm:text-base text-blue-100 leading-relaxed mb-6">
            {tagline ||
              `Skip the integration roadblocks, edge-case failure modes, and compliance fines. Our Nairobi-based engineering team builds, audits, and maintains production-grade ${context.category || 'software solutions'} with guaranteed SLAs.`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 text-xs text-blue-100">
            <div className="flex items-center space-x-2 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Full Codebase Ownership</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-4 h-4 text-blue-300 flex-shrink-0" />
              <span>Tested Sandbox & Prod</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
              <Zap className="w-4 h-4 text-yellow-300 flex-shrink-0" />
              <span>Milestone-Based Billing</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <button
              onClick={() => setModalOpen(true)}
              className="px-7 py-3.5 bg-white hover:bg-blue-50 text-[#0047AB] rounded-full font-extrabold text-sm tracking-wide shadow-lg hover:shadow-2xl transition-all flex items-center justify-center space-x-2 group cursor-pointer"
            >
              <span>Request Technical Proposal & Pricing</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-full font-bold text-sm flex items-center justify-center space-x-2 transition-all"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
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
