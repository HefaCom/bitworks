'use client';

import React, { useState } from 'react';
import { Briefcase, MessageSquare, ArrowRight } from 'lucide-react';
import HireModal, { HireModalContext } from './HireModal';

interface StickyHireCtaProps {
  context: HireModalContext;
}

export default function StickyHireCta({ context }: StickyHireCtaProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Floating CTA Pill */}
      <div className="fixed bottom-6 right-6 z-40 animate-in fade-in slide-in-from-bottom-5 duration-300">
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center space-x-2.5 px-5 py-3.5 bg-[#0047AB] hover:bg-blue-800 text-white rounded-full shadow-2xl hover:shadow-blue-500/40 border border-blue-400/30 transition-all transform hover:-translate-y-0.5 group cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <Briefcase className="w-4 h-4 text-blue-200" />
          <span className="text-xs sm:text-sm font-extrabold tracking-wide">
            Hire Us for This Project
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-blue-200 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <HireModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        context={context}
      />
    </>
  );
}
