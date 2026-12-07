import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface AdminPageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  actions?: React.ReactNode;
}

export default function AdminPageHeader({
  eyebrow,
  title,
  subtitle,
  backHref,
  backLabel,
  actions,
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200/80">
      <div className="space-y-1.5 min-w-0">
        {backHref && (
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0047AB] transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{backLabel || 'Back'}</span>
          </Link>
        )}
        <span className="block text-[11px] font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
          {eyebrow}
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#071124]">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>

      {actions && (
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div>
      )}
    </div>
  );
}
