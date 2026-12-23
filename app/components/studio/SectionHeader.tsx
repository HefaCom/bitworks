import type { ReactNode } from 'react';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  rightSlot,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b ${
        dark ? 'border-white/[0.1]' : 'border-slate-200/80'
      }`}
    >
      <div className="max-w-2xl">
        <span
          className={`inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-[0.16em] mb-2.5 ${
            dark ? 'text-[#00C896]' : 'text-[#0047AB]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`w-5 h-0.5 rounded-full ${dark ? 'bg-[#00C896]' : 'bg-[#0047AB]'}`}
          />
          <span>{eyebrow}</span>
        </span>
        <h2
          className={`text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] ${
            dark ? 'text-white' : 'text-[#071124]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-sm sm:text-base mt-2 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {subtitle}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
}
