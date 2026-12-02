'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldCheck, Cpu, Code2, GitBranch } from 'lucide-react';
import { HERO_BLUEPRINTS } from './landing-data';
import { COMPANY_STATS } from '../../../lib/company-stats';

const TRACE_PAYLOADS: Record<string, string[]> = {
  fintech: [
    'POST /api/webhooks/daraja/stk-callback HTTP/1.1',
    'Signature: HMAC-SHA256 verified (Safaricom-CA)',
    '{',
    '  "MerchantRequestID": "29115-34620561-1",',
    '  "ResultCode": 0,',
    '  "AmountKES": 14500,',
    '  "eTIMS_Receipt": "KRA-VSCU-992841-KE",',
    '  "LedgerStatus": "RECONCILED_IDEMPOTENT"',
    '}',
  ],
  ngo: [
    'SYNC kobo-odk://west-pokot-health-survey -> d1-edge',
    'Batch: 412 offline records • SHA256 deduplicated',
    '{',
    '  "program": "WASH_COUNTIES_Q4",',
    '  "offlineQueueSynced": true,',
    '  "beneficiariesVerified": 412,',
    '  "donorExport": ["IATI-XML", "PowerBI-Live"],',
    '  "odpcPiiMasked": true',
    '}',
  ],
  saas: [
    'DEPLOY edge-pod://nbo-iad-lon :: Multi-Region CI',
    'Latency: 42ms p95 edge • Zero-downtime rollout',
    '{',
    '  "squadOverlap": "EAT + GMT + EST",',
    '  "ciChecks": "tsc + playwright + vitest PASSED",',
    '  "ownership": "100% Client GitHub + Cloud",',
    '  "encryption": "TLS 1.3 + KMS Envelope"',
    '}',
  ],
};

export default function HeroArchitectureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'flow' | 'trace'>('flow');
  const current = HERO_BLUEPRINTS[activeIndex] || HERO_BLUEPRINTS[0];
  const traceKey = current.id.includes('ngo') ? 'ngo' : current.id.includes('fintech') || current.id.includes('mpesa') ? 'fintech' : 'saas';
  const traceLines = TRACE_PAYLOADS[traceKey] || TRACE_PAYLOADS.fintech;

  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0">
      {/* Subtle studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(ellipse_at_top_right,rgba(0,200,150,0.18),rgba(0,71,171,0.22),transparent_70%)] blur-2xl"
      />

      <div className="relative rounded-2xl bg-[#060D1E]/95 border border-white/[0.12] shadow-[0_32px_90px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden">
        {/* Top prism hairline */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent"
        />

        {/* Top Chrome + View Toggle */}
        <div className="px-4 sm:px-5 py-3 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-[#00C896]" />
            </div>
            <span className="text-[11px] font-mono text-slate-300 tracking-wide">
              bitworks.sys <span className="text-slate-500">/</span> {current.latencyTag}
            </span>
          </div>

          <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setViewMode('flow')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                viewMode === 'flow' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <GitBranch className="w-3 h-3 text-[#00C896]" aria-hidden="true" />
              Topology
            </button>
            <button
              type="button"
              onClick={() => setViewMode('trace')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold transition-colors cursor-pointer ${
                viewMode === 'trace' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Code2 className="w-3 h-3 text-[#E5A83B]" aria-hidden="true" />
              Payload
            </button>
          </div>
        </div>

        {/* Blueprint Track Selector */}
        <div
          className="px-4 sm:px-5 pt-3.5 flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Architecture showcase modes"
        >
          {HERO_BLUEPRINTS.map((bp, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={bp.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative px-3 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#050B18] font-bold'
                    : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-blueprint-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#E5A83B] to-[#F3C969]"
                  />
                )}
                <span className="relative z-10">{bp.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Stage */}
        <div className="p-4 sm:p-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-${viewMode}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-semibold text-[#00C896] tracking-wider uppercase">
                    {current.eyebrow}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight mt-1">
                  {current.headline}
                </h2>
                <p className="text-xs text-slate-300 leading-relaxed mt-1">{current.summary}</p>
              </div>

              {viewMode === 'flow' ? (
                <div className="rounded-xl bg-[#040915] border border-white/[0.08] p-3.5 sm:p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    {/* Ingress Node */}
                    <div className="sm:flex-1 rounded-xl bg-white/[0.03] border border-white/[0.08] p-3 text-center sm:text-left">
                      <span className="inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 mb-1.5">
                        {current.nodes.left.code}
                      </span>
                      <div className="text-xs font-semibold text-white leading-tight">
                        {current.nodes.left.label}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 leading-tight">
                        {current.nodes.left.sub}
                      </div>
                    </div>

                    {/* Signal Connector */}
                    <div className="hidden sm:flex items-center w-6 shrink-0" aria-hidden="true">
                      <div className="relative h-px w-full bg-gradient-to-r from-sky-400/50 to-[#E5A83B]/70 overflow-hidden">
                        <motion.span
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                          className="absolute inset-y-0 w-3 bg-white shadow-[0_0_6px_#fff]"
                        />
                      </div>
                    </div>

                    {/* Core Orchestrator Node */}
                    <div className="sm:flex-[1.55] rounded-xl bg-gradient-to-b from-[#0D1E40] to-[#08132B] border border-[#E5A83B]/35 p-3 shadow-inner min-w-0">
                      <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-white/[0.08]">
                        <Terminal className="w-3 h-3 text-[#E5A83B]" aria-hidden="true" />
                        <span className="text-[10px] font-mono font-semibold text-[#E5A83B]">
                          {current.nodes.center.title}
                        </span>
                      </div>
                      <div className="space-y-1 font-mono text-[10px] leading-snug text-slate-200 overflow-x-auto hide-scrollbar">
                        {current.nodes.center.lines.map((line, i) => (
                          <div key={i} className="whitespace-nowrap text-sky-200/90">
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Signal Connector */}
                    <div className="hidden sm:flex items-center w-6 shrink-0" aria-hidden="true">
                      <div className="relative h-px w-full bg-gradient-to-r from-[#E5A83B]/70 to-[#00C896]/70 overflow-hidden">
                        <motion.span
                          animate={{ x: ['-100%', '200%'] }}
                          transition={{ repeat: Infinity, duration: 1.6, delay: 0.4, ease: 'linear' }}
                          className="absolute inset-y-0 w-3 bg-[#00C896] shadow-[0_0_6px_#00C896]"
                        />
                      </div>
                    </div>

                    {/* Output / Security Node */}
                    <div className="sm:flex-1 rounded-xl bg-white/[0.03] border border-[#00C896]/25 p-3 text-center sm:text-left">
                      <span className="inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#00C896]/15 text-[#00C896] mb-1.5">
                        {current.nodes.right.code}
                      </span>
                      <div className="text-xs font-semibold text-white leading-tight">
                        {current.nodes.right.label}
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 leading-tight">
                        {current.nodes.right.sub}
                      </div>
                    </div>
                  </div>

                  {/* Stack Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-white/[0.06]">
                    {current.stackTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-white/[0.04] text-[10px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-[#040915] border border-white/[0.08] p-4 font-mono text-[11px] leading-relaxed overflow-x-auto">
                  {traceLines.map((line, i) => (
                    <div
                      key={i}
                      className={
                        i === 0
                          ? 'text-[#00C896] font-semibold'
                          : i === 1
                            ? 'text-slate-400 mb-2'
                            : 'text-sky-200/90'
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Clean Hairline Telemetry Footer (Zero Box Clutter) */}
          <div className="grid grid-cols-3 divide-x divide-white/[0.08] mt-4 pt-3.5 border-t border-white/[0.08] text-center">
            <div className="px-2">
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Delivery</span>
              <span className="text-xs font-bold text-[#E5A83B] inline-flex items-center gap-1 justify-center mt-0.5">
                <Cpu className="w-3 h-3" aria-hidden="true" />
                {COMPANY_STATS.deliveryVelocity}
              </span>
            </div>
            <div className="px-2">
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Architecture</span>
              <span className="text-xs font-bold text-white block mt-0.5">{COMPANY_STATS.uptimeSLA}</span>
            </div>
            <div className="px-2">
              <span className="text-[9px] font-mono text-slate-400 block uppercase">Hardening</span>
              <span className="text-xs font-bold text-[#00C896] inline-flex items-center gap-1 justify-center mt-0.5">
                <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                TLS 1.3 + RBAC
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
