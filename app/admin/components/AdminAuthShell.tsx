import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Shield } from 'lucide-react';

interface AdminAuthShellProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
}

export default function AdminAuthShell({
  title,
  subtitle,
  badgeText = 'Encrypted Studio Console',
  backHref,
  backLabel,
  children,
}: AdminAuthShellProps) {
  return (
    <div className="min-h-screen bg-[#040914] relative overflow-hidden flex flex-col items-center justify-center p-4 sm:p-6 font-sans">
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff07_1px,transparent_1px),linear-gradient(to_bottom,#ffffff07_1px,transparent_1px)] bg-[size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[520px] h-[360px] rounded-full bg-[#0047AB]/25 blur-[130px]"
      />

      <div className="relative z-10 w-full max-w-md space-y-6">
        <div className="flex items-center justify-between px-1">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="relative w-32 h-8">
              <Image
                src="/images/branding/logo-full-transparent.png"
                alt="BitWorks"
                fill
                sizes="128px"
                className="object-contain object-left brightness-0 invert"
                priority
              />
            </div>
          </Link>

          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[10px] font-mono text-slate-300">
            <Shield className="w-3 h-3 text-[#00C896]" aria-hidden="true" />
            <span>{badgeText}</span>
          </span>
        </div>

        <div className="bg-white text-[#071124] border border-slate-200/80 rounded-3xl p-7 sm:p-9 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]">
          {backHref && (
            <Link
              href={backHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0047AB] transition-colors mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{backLabel || 'Back'}</span>
            </Link>
          )}

          <div className="mb-7 space-y-1.5">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#071124]">{title}</h1>
            <p className="text-xs text-slate-500 leading-relaxed">{subtitle}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
