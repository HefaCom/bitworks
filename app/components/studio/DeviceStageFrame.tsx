import type { ReactNode } from 'react';

export default function DeviceStageFrame({
  pathLabel,
  badge,
  children,
}: {
  pathLabel: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <div className="relative rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)] overflow-hidden">
      {/* Top landing-page prism hairline + subtle cobalt corner light */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#0047AB]/25 blur-[90px]"
      />

      <div className="relative z-10 px-5 sm:px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-[#00C896]" />
          </div>
          <span className="text-[11px] font-mono text-slate-300 tracking-wide">{pathLabel}</span>
        </div>
        {badge && (
          <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-[#E5A83B] bg-[#E5A83B]/10 border border-[#E5A83B]/30 px-2.5 py-0.5 rounded-full">
            {badge}
          </span>
        )}
      </div>
      <div className="relative z-10 p-5 sm:p-7">{children}</div>
    </div>
  );
}
