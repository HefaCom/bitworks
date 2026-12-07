'use client';

import { useState } from 'react';
import { Clock, GitPullRequest } from 'lucide-react';

export default function TimezoneOverlapStage({ region }: { region: 'us' | 'uk' }) {
  const [focusMode, setFocusMode] = useState<'overlap' | 'handoff'>('overlap');
  const isUk = region === 'uk';

  const hours = isUk
    ? [
        { nairobi: '09:00 EAT', partner: '06:00 GMT', status: 'nairobi', note: 'Nairobi builds & opens PRs' },
        { nairobi: '10:30 EAT', partner: '07:30 GMT', status: 'overlap', note: 'UK morning PR review' },
        { nairobi: '12:00 EAT', partner: '09:00 GMT', status: 'overlap', note: 'Daily live standup' },
        { nairobi: '14:30 EAT', partner: '11:30 GMT', status: 'overlap', note: 'Pair debugging & QA' },
        { nairobi: '17:00 EAT', partner: '14:00 GMT', status: 'overlap', note: 'Staging demo merge' },
        { nairobi: '18:30 EAT', partner: '15:30 GMT', status: 'partner', note: 'UK async wrap-up' },
      ]
    : [
        { nairobi: '09:00 EAT', partner: '02:00 EST', status: 'nairobi', note: 'Nairobi uninterrupted deep work' },
        { nairobi: '13:00 EAT', partner: '06:00 EST', status: 'nairobi', note: 'PRs staged before US wakes' },
        { nairobi: '15:30 EAT', partner: '08:30 EST', status: 'overlap', note: 'US East morning standup' },
        { nairobi: '17:00 EAT', partner: '10:00 EST', status: 'overlap', note: 'Architecture & ticket refinement' },
        { nairobi: '19:30 EAT', partner: '12:30 EST', status: 'overlap', note: 'Afternoon PR sign-off' },
        { nairobi: '21:00 EAT', partner: '14:00 EST', status: 'partner', note: 'US sprint priority queue' },
      ];

  return (
    <div className="relative rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] overflow-hidden">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/25 blur-[90px]"
      />

      <div className="relative z-10 px-5 sm:px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-300">
          <Clock className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
          <span>
            Nairobi (UTC+3) <span className="text-slate-500">↔</span>{' '}
            {isUk ? 'London (GMT / BST)' : 'New York (EST / EDT)'}
          </span>
        </div>

        <div className="inline-flex rounded-lg bg-white/[0.04] p-0.5 border border-white/[0.08]">
          <button
            type="button"
            onClick={() => setFocusMode('overlap')}
            className={`px-3 py-1 rounded-md text-[10px] font-mono font-bold cursor-pointer transition-colors ${
              focusMode === 'overlap'
                ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Live Overlap Grid
          </button>
          <button
            type="button"
            onClick={() => setFocusMode('handoff')}
            className={`px-3 py-1 rounded-md text-[10px] font-mono font-bold cursor-pointer transition-colors ${
              focusMode === 'handoff'
                ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Follow-the-Sun PR Loop
          </button>
        </div>
      </div>

      <div className="relative z-10 p-5 sm:p-7">
        {focusMode === 'overlap' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {hours.map((slot) => (
              <div
                key={slot.nairobi}
                className={`p-4 rounded-2xl border text-xs ${
                  slot.status === 'overlap'
                    ? 'bg-[#0D1E40]/70 border-[#E5A83B]/35'
                    : 'bg-[#040914] border-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] mb-1">
                  <span className="text-white font-bold">{slot.nairobi}</span>
                  <span className={slot.status === 'overlap' ? 'text-[#E5A83B]' : 'text-slate-400'}>
                    {slot.partner}
                  </span>
                </div>
                <div className="text-slate-300">{slot.note}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {[
              {
                step: '01 / Nairobi Morning',
                detail:
                  'Heavy schema migrations, backend endpoints, and automated test suites run uninterrupted before partner standup.',
              },
              {
                step: isUk ? '02 / 07:30–15:30 GMT Live' : '02 / 08:00–12:30 EST Live',
                detail:
                  'Synchronous Slack debugging, architecture whiteboard calls, and interactive staging walkthroughs with your CTO/PM.',
              },
              {
                step: '03 / Nightly Clean Merge',
                detail:
                  'Reviewed PRs merge via CI pipeline into your GitHub/GitLab repository so features are live for your next business day.',
              },
            ].map((item) => (
              <div key={item.step} className="p-4 rounded-2xl bg-[#040914] border border-white/[0.08] space-y-1.5">
                <div className="font-mono font-bold text-[#E5A83B] flex items-center gap-1.5">
                  <GitPullRequest className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                  <span>{item.step}</span>
                </div>
                <p className="text-slate-300 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
