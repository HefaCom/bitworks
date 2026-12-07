'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Users, Smartphone, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

interface TabKeyData {
  id: 'itt' | 'dedup' | 'cva';
  label: string;
}

const TABS: TabKeyData[] = [
  { id: 'itt', label: 'Indicator Tracking (ITT)' },
  { id: 'dedup', label: 'Beneficiary Dedup Queue' },
  { id: 'cva', label: 'M-Pesa CVA Acquittal' },
];

const ITT_ROWS = [
  { code: 'WASH-1.1', indicator: 'Functional borehole water points commissioned', target: '48', actual: '46', status: 'On Track (95.8%)' },
  { code: 'NUT-2.3', indicator: 'Children 6–59m screened in Turkana West', target: '3,200', actual: '3,412', status: 'Exceeded (106.6%)' },
  { code: 'CVA-3.0', indicator: 'Unconditional transfers reconciled via Daraja', target: '1,500', actual: '1,488', status: 'DQA Verified (99.2%)' },
];

const DEDUP_ROWS = [
  { householdId: 'HH-TK-88412', matchReason: 'Phone Suffix + Sub-Location Similarity (0.94)', fieldAgent: 'Enumerator #14 (Lodwar)', state: 'Flagged for Supervisor' },
  { householdId: 'HH-MB-40219', matchReason: 'Salted National ID SHA-256 Collision', fieldAgent: 'Enumerator #07 (Moyale)', state: 'Auto-Merged Duplicate' },
  { householdId: 'HH-GR-19304', matchReason: 'Clean UUID — Unique Guardian Fingerprint', fieldAgent: 'Enumerator #22 (Dadaab)', state: 'Verified Unique' },
];

const CVA_ROWS = [
  { convId: 'AG_20261114_204073f8', cohort: 'Drought Relief Cycle 03', recipients: '420 Households', amount: 'KSh 2,100,000', state: '100% Callback Settled' },
  { convId: 'AG_20261114_204091b2', cohort: 'Clinic Transport Voucher', recipients: '185 Mothers', amount: 'KSh 277,500', state: '2 Unregistered — Retry Queue' },
];

export default function NgoMePreviewStage() {
  const [activeTab, setActiveTab] = useState<'itt' | 'dedup' | 'cva'>('itt');

  return (
    <div className="relative rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] overflow-hidden">
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/25 blur-[90px]"
      />

      {/* Top Chrome */}
      <div className="relative z-10 px-5 sm:px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#00C896]" />
          </div>
          <span className="text-[11px] font-mono text-slate-300 tracking-wide">
            me-warehouse.bitworks <span className="text-slate-500">/</span> live-schema
          </span>
        </div>

        <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5A83B] bg-[#E5A83B]/10 border border-[#E5A83B]/30 px-2.5 py-0.5 rounded-full">
          100% Synthetic Program Demo Data
        </span>
      </div>

      {/* Gold-Gradient Signature Tab Switcher matching HeroArchitectureShowcase */}
      <div className="relative z-10 px-5 sm:px-6 pt-4 flex flex-wrap gap-1.5">
        {TABS.map((t) => {
          const active = t.id === activeTab;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-2 ${
                active
                  ? 'text-[#050B18] font-bold'
                  : 'text-slate-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="ngo-stage-tab"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#E5A83B] to-[#F3C969]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {t.id === 'itt' && <Database className="w-3.5 h-3.5" aria-hidden="true" />}
                {t.id === 'dedup' && <Users className="w-3.5 h-3.5" aria-hidden="true" />}
                {t.id === 'cva' && <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />}
                <span>{t.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Canvas */}
      <div className="relative z-10 p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'itt' && (
            <motion.div
              key="itt"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                <span>Source: ODK Central v2024 + Kobo Repeat-Group Flattener</span>
                <span className="text-[#00C896]">Audit Hash Verified (SHA-256)</span>
              </div>
              <div className="overflow-x-auto border border-white/[0.08] rounded-2xl bg-[#040914]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.08] bg-white/[0.02] text-slate-400 font-mono uppercase text-[10px]">
                      <th className="py-3 px-4">Code</th>
                      <th className="py-3 px-4">Logframe Indicator</th>
                      <th className="py-3 px-4">Target</th>
                      <th className="py-3 px-4">Actual</th>
                      <th className="py-3 px-4">DQA State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {ITT_ROWS.map((r) => (
                      <tr key={r.code} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-4 font-mono text-[#E5A83B]">{r.code}</td>
                        <td className="py-3 px-4 text-slate-200 font-medium">{r.indicator}</td>
                        <td className="py-3 px-4 font-mono text-slate-400">{r.target}</td>
                        <td className="py-3 px-4 font-mono text-white font-bold">{r.actual}</td>
                        <td className="py-3 px-4">
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#00C896]">
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'dedup' && (
            <motion.div
              key="dedup"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                <span>PII Guard: Salted National ID + Masked MSISDN (ODPC s.41)</span>
                <span className="text-[#00C896]">Zero Cleartext Exports</span>
              </div>
              <div className="space-y-2.5">
                {DEDUP_ROWS.map((r) => (
                  <div
                    key={r.householdId}
                    className="p-3.5 rounded-2xl bg-[#040914] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-mono font-bold text-[#E5A83B] mr-2.5">{r.householdId}</span>
                      <span className="text-white font-semibold">{r.matchReason}</span>
                      <div className="text-slate-400 font-mono text-[11px] mt-1">{r.fieldAgent}</div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-slate-200 shrink-0">
                      {r.state.includes('Flagged') ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                      )}
                      {r.state}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'cva' && (
            <motion.div
              key="cva"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
                <span>Disbursement Engine: Maker-Checker Batch + Daraja ConversationID Lock</span>
                <span className="text-[#00C896]">Double-Spend Protected</span>
              </div>
              <div className="space-y-2.5">
                {CVA_ROWS.map((r) => (
                  <div
                    key={r.convId}
                    className="p-4 rounded-2xl bg-[#040914] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <span className="font-mono text-[11px] text-slate-400 block">{r.convId}</span>
                      <span className="text-sm font-bold text-white block mt-0.5">{r.cohort}</span>
                      <span className="text-slate-300 font-mono text-[11px]">{r.recipients}</span>
                    </div>
                    <div className="sm:text-right">
                      <span className="text-sm font-mono font-bold text-[#E5A83B] block">{r.amount}</span>
                      <span className="text-[11px] text-[#00C896] mt-0.5 block">{r.state}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
