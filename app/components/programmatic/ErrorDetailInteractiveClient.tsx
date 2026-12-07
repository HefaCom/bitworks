'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Code2,
  Braces,
  RefreshCw,
} from 'lucide-react';

interface RetryStep {
  phase: string;
  label: string;
  detail: string;
}

interface ErrorDetailInteractiveProps {
  providerShort: string;
  providerId: string;
  errorCode: string;
  literalString: string;
  isRetryable: boolean;
  httpHint: string;
  codeFixSnippet: string;
  triggers: string[];
  resolutionSteps: string[];
  retrySteps: RetryStep[];
}

export default function ErrorDetailInteractiveClient({
  providerShort,
  providerId,
  errorCode,
  literalString,
  isRetryable,
  httpHint,
  codeFixSnippet,
  triggers,
  resolutionSteps,
  retrySteps,
}: ErrorDetailInteractiveProps) {
  const [activeTab, setActiveTab] = useState<'handler' | 'payload' | 'policy'>('handler');
  const [copied, setCopied] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});

  const mockJsonPayload = JSON.stringify(
    {
      provider: providerId,
      status: isRetryable ? 503 : 400,
      errorCode,
      literal: literalString,
      category: httpHint,
      retryAllowed: isRetryable,
      recommendedAction: isRetryable ? 'ENQUEUE_BACKOFF_RETRY' : 'HALT_AND_VALIDATE_REQUEST',
    },
    null,
    2
  );

  const handleCopy = async () => {
    const content = activeTab === 'payload' ? mockJsonPayload : codeFixSnippet;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = resolutionSteps.filter((_, i) => checkedSteps[i]).length;

  return (
    <div className="space-y-10">
      {/* Interactive #050C1B Developer Diagnostic Workbench */}
      <div className="relative rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] overflow-hidden">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/25 blur-[90px]"
        />

        {/* Chrome Toolbar */}
        <div className="relative z-10 px-5 sm:px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-white/20" />
              <span className="w-2 h-2 rounded-full bg-[#00C896]" />
            </div>
            <span className="text-[11px] font-mono text-slate-300 tracking-wide">
              diag.bitworks <span className="text-slate-500">/</span> {providerId} <span className="text-slate-500">/</span>{' '}
              {errorCode}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[11px] font-mono font-semibold text-slate-200 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                <span className="text-[#00C896]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
                <span>Copy {activeTab === 'payload' ? 'JSON' : 'Handler'}</span>
              </>
            )}
          </button>
        </div>

        {/* Amber Gold Signature Mode Switcher */}
        <div className="relative z-10 px-5 sm:px-6 pt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Diagnostic view mode">
          {[
            { id: 'handler' as const, label: 'Remediation Handler', icon: Code2 },
            { id: 'payload' as const, label: 'Exception Payload Trace', icon: Braces },
            { id: 'policy' as const, label: 'Retry & Recovery Workflow', icon: RefreshCw },
          ].map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'text-[#050B18] font-bold'
                    : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="error-stage-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#E5A83B] to-[#F3C969]"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Code / Telemetry Canvas */}
        <div className="relative z-10 p-5 sm:p-7">
          <AnimatePresence mode="wait">
            {activeTab === 'handler' && (
              <motion.div
                key="handler"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
                  <span>Production Interceptor Pattern ({providerShort})</span>
                  <span className="text-[#00C896]">{literalString}</span>
                </div>
                <pre className="p-4 sm:p-5 rounded-2xl bg-[#040914] border border-white/[0.08] font-mono text-xs text-sky-200 leading-relaxed overflow-x-auto">
                  <code>{codeFixSnippet}</code>
                </pre>
              </motion.div>
            )}

            {activeTab === 'payload' && (
              <motion.div
                key="payload"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-3">
                  <span>Structured Gateway Error Signature</span>
                  <span className={isRetryable ? 'text-[#00C896]' : 'text-[#E5A83B]'}>{httpHint}</span>
                </div>
                <pre className="p-4 sm:p-5 rounded-2xl bg-[#040914] border border-white/[0.08] font-mono text-xs text-[#00C896] leading-relaxed overflow-x-auto">
                  <code>{mockJsonPayload}</code>
                </pre>
              </motion.div>
            )}

            {activeTab === 'policy' && (
              <motion.div
                key="policy"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-3.5"
              >
                {retrySteps.map((step) => (
                  <div
                    key={step.phase}
                    className="p-4 rounded-2xl bg-[#040914] border border-white/[0.08] space-y-2"
                  >
                    <span className="text-[10px] font-mono font-bold text-[#E5A83B]">{step.phase}</span>
                    <div className="text-sm font-bold text-white">{step.label}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Unified Swiss Architectural Two-Pane: Triggers vs Interactive Checkable Resolution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 bg-white border border-slate-200/90 rounded-3xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
        {/* Left: Root Causes */}
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                01 // Root Cause Analysis
              </span>
              <h2 className="text-xl font-extrabold text-[#071124] mt-1 tracking-tight">
                What Triggers {providerShort} {errorCode}?
              </h2>
            </div>
            <AlertCircle className="w-5 h-5 text-[#E5A83B] shrink-0" aria-hidden="true" />
          </div>

          <ul className="space-y-4">
            {triggers.map((t, idx) => (
              <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="text-[11px] font-mono font-bold text-[#0047AB] pt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Interactive Debug Checklist */}
        <div className="p-6 sm:p-8 bg-[#FAFBFD] space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-700">
                02 // Interactive Verification Checklist
              </span>
              <h2 className="text-xl font-extrabold text-[#071124] mt-1 tracking-tight">
                Step-by-Step Staging Fix
              </h2>
            </div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[#071124]">
              {completedCount} / {resolutionSteps.length} checked
            </span>
          </div>

          <div className="space-y-2.5">
            {resolutionSteps.map((step, idx) => {
              const isDone = Boolean(checkedSteps[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={isDone}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isDone
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                      : 'bg-white border-slate-200/90 hover:border-[#0047AB]/50 text-slate-700'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 transition-colors ${
                      isDone ? 'text-[#00C896]' : 'text-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  <span className={`text-xs sm:text-sm leading-relaxed ${isDone ? 'line-through opacity-75' : ''}`}>
                    {step}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
