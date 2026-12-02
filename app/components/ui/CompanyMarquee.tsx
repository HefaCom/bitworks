'use client';

import React from 'react';
import { ShieldCheck, Lock, Code2, FileCheck2, Database, Server, KeyRound, GitBranch } from 'lucide-react';

interface MarqueeProps {
  className?: string;
  speed?: 'normal' | 'slow' | 'fast';
  direction?: 'left' | 'right';
  variant?: 'light' | 'dark';
}

/**
 * 1. Core Engineering Stack & Ecosystem Capabilities Marquee
 * Replaces unverified enterprise client logos with verifiable platforms BitWorks engineers build on.
 */
export function CompanyMarquee({
  className = '',
  speed = 'normal',
  direction = 'left',
  variant = 'light',
}: MarqueeProps) {
  const capabilities = [
    { id: 'nextjs', label: 'Next.js & TypeScript', sub: 'SSR Web Apps', icon: <Code2 className="w-4 h-4 text-[#0047AB]" /> },
    { id: 'daraja', label: 'Safaricom Daraja', sub: 'STK · C2B · B2C', icon: <KeyRound className="w-4 h-4 text-emerald-500" /> },
    { id: 'etims', label: 'KRA eTIMS', sub: 'OSCU & VSCU', icon: <FileCheck2 className="w-4 h-4 text-amber-500" /> },
    { id: 'kobo', label: 'KoboToolbox & ODK', sub: 'NGO M&E Data', icon: <Database className="w-4 h-4 text-sky-500" /> },
    { id: 'python', label: 'Python & Django', sub: 'APIs & AI RAG', icon: <Server className="w-4 h-4 text-indigo-500" /> },
    { id: 'laravel', label: 'Laravel & Postgres', sub: 'FinTech Ledgers', icon: <Database className="w-4 h-4 text-rose-500" /> },
    { id: 'mobile', label: 'Flutter & React Native', sub: 'Offline Mobile', icon: <Code2 className="w-4 h-4 text-cyan-500" /> },
    { id: 'cicd', label: 'Docker & CI/CD', sub: 'Automated QA', icon: <GitBranch className="w-4 h-4 text-teal-500" /> },
  ];

  const isDark = variant === 'dark';
  const duration = speed === 'fast' ? '22s' : speed === 'slow' ? '45s' : '32s';

  return (
    <div
      role="region"
      aria-label="Core engineering technologies and API platforms"
      className={`relative w-full overflow-hidden select-none group ${className}`}
    >
      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-r from-[#040914] via-[#040914]/85 to-transparent'
            : 'bg-gradient-to-r from-white via-white/90 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-l from-[#040914] via-[#040914]/85 to-transparent'
            : 'bg-gradient-to-l from-white via-white/90 to-transparent'
        }`}
      />

      <div
        className={`flex w-max items-center group-hover:[animation-play-state:paused] active:[animation-play-state:paused] ${
          direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'
        }`}
        style={{ animationDuration: duration }}
      >
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 py-2"
          >
            {capabilities.map((item) => (
              <div
                key={`stack-${trackIdx}-${item.id}`}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full shrink-0 ${
                  isDark
                    ? 'bg-white/[0.03] border border-white/[0.08] text-white'
                    : 'bg-[#F8FAFC] border border-slate-200/80 text-slate-900 shadow-2xs'
                }`}
              >
                {item.icon}
                <div className="leading-tight">
                  <div className="text-xs sm:text-sm font-bold whitespace-nowrap">{item.label}</div>
                  <div className={`text-[10px] font-mono whitespace-nowrap ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 2. Implemented Engineering & Security Controls Marquee
 * Replaces unverified ISO 27001 / SOC 2 / GDPR certification badges with factual implemented practices.
 */
export function CertificationsMarquee({
  className = '',
  speed = 'normal',
  variant = 'light',
}: MarqueeProps) {
  const controls = [
    { id: 'tls', label: 'TLS 1.3 + AES-256', sub: 'Encryption Controls', icon: <Lock className="w-4 h-4 text-emerald-500" /> },
    { id: 'ip', label: '100% Client IP', sub: 'Direct Repo Ownership', icon: <GitBranch className="w-4 h-4 text-[#E5A83B]" /> },
    { id: 'rbac', label: 'RBAC & Audit Logs', sub: 'Least-Privilege Auth', icon: <ShieldCheck className="w-4 h-4 text-sky-500" /> },
    { id: 'odpc', label: 'Kenya ODPC Aware', sub: 'Consent & Minimization', icon: <FileCheck2 className="w-4 h-4 text-teal-500" /> },
    { id: 'nda', label: 'Mutual NDA Available', sub: 'Pre-Scoping Protection', icon: <KeyRound className="w-4 h-4 text-indigo-400" /> },
    { id: 'recon', label: 'Idempotent Webhooks', sub: 'FinTech & CVA Safe', icon: <Database className="w-4 h-4 text-amber-400" /> },
  ];

  const isDark = variant === 'dark';
  const duration = speed === 'fast' ? '24s' : speed === 'slow' ? '48s' : '32s';

  return (
    <div
      role="region"
      aria-label="Implemented engineering security and privacy controls"
      className={`relative w-full overflow-hidden select-none group ${className}`}
    >
      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-r from-[#081836] via-[#081836]/80 to-transparent'
            : 'bg-gradient-to-r from-white via-white/90 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-l from-[#081836] via-[#081836]/80 to-transparent'
            : 'bg-gradient-to-l from-white via-white/90 to-transparent'
        }`}
      />

      <div
        className="flex w-max items-center group-hover:[animation-play-state:paused] active:[animation-play-state:paused] animate-marquee"
        style={{ animationDuration: duration }}
      >
        {[0, 1].map((trackIdx) => (
          <div
            key={trackIdx}
            aria-hidden={trackIdx === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-3.5 sm:gap-5 pr-3.5 sm:pr-5 py-2"
          >
            {controls.map((item) => (
              <div
                key={`ctrl-${trackIdx}-${item.id}`}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full shrink-0 ${
                  isDark
                    ? 'bg-white/[0.03] border border-white/[0.08] text-white'
                    : 'bg-[#F8FAFC] border border-slate-200/80 text-slate-900 shadow-2xs'
                }`}
              >
                {item.icon}
                <div className="leading-tight">
                  <div className="text-xs sm:text-sm font-bold whitespace-nowrap">{item.label}</div>
                  <div className={`text-[10px] font-mono whitespace-nowrap ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
