import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import type { ReactNode } from 'react';

export interface BreadcrumbCrumb {
  label: string;
  href?: string;
}

export type StudioHeroVariant = 'obsidian' | 'blueprint' | 'porcelain';

export interface StudioPageHeroProps {
  breadcrumbs?: BreadcrumbCrumb[];
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  accentWord?: string;
  subtitle: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  rightCard?: ReactNode;
  variant?: StudioHeroVariant;
  specCode?: string;
}

export default function StudioPageHero({
  breadcrumbs,
  eyebrow,
  eyebrowIcon,
  title,
  accentWord,
  subtitle,
  primaryCta,
  secondaryCta,
  rightCard,
  variant = 'obsidian',
  specCode,
}: StudioPageHeroProps) {
  const isLight = variant === 'porcelain';

  return (
    <section
      className={`relative overflow-hidden border-b pt-28 sm:pt-32 pb-16 sm:pb-20 ${
        isLight
          ? 'bg-[#FAFBFD] text-[#071124] border-slate-200/80'
          : 'bg-[#040914] text-white border-white/[0.08]'
      }`}
    >
      {/* Landing-Page Architectural Coordinate Grid & Subtle Cobalt / Emerald Ambient Spotlights */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[size:56px_56px] ${
          isLight
            ? 'bg-[linear-gradient(to_right,rgba(7,17,36,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(7,17,36,0.035)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)]'
            : 'bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]'
        }`}
      />
      {!isLight && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 w-[560px] h-[560px] rounded-full bg-[#0047AB]/25 blur-[140px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#00C896]/12 blur-[140px]"
          />
        </>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Navigation Breadcrumb & Spec Index */}
        {(breadcrumbs && breadcrumbs.length > 0) || specCode ? (
          <div
            className={`flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b text-xs ${
              isLight ? 'border-slate-200/80 text-slate-500' : 'border-white/[0.08] text-slate-400'
            }`}
          >
            {breadcrumbs && breadcrumbs.length > 0 ? (
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-medium">
                <Link
                  href="/"
                  className={isLight ? 'hover:text-[#0047AB] transition-colors' : 'hover:text-white transition-colors'}
                >
                  Home
                </Link>
                {breadcrumbs.map((bc) => (
                  <span key={bc.label} className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className={isLight ? 'text-slate-300' : 'text-slate-600'}>
                      /
                    </span>
                    {bc.href ? (
                      <Link
                        href={bc.href}
                        className={
                          isLight ? 'hover:text-[#0047AB] transition-colors' : 'hover:text-white transition-colors'
                        }
                      >
                        {bc.label}
                      </Link>
                    ) : (
                      <span className={isLight ? 'text-[#071124] font-semibold' : 'text-slate-200 font-semibold'}>
                        {bc.label}
                      </span>
                    )}
                  </span>
                ))}
              </nav>
            ) : (
              <span />
            )}

            {specCode && (
              <span
                className={`text-[11px] font-mono font-semibold uppercase tracking-widest px-3 py-1 rounded-full border ${
                  isLight
                    ? 'bg-white border-slate-200 text-[#0047AB]'
                    : 'bg-white/[0.05] border-white/[0.1] text-[#00C896]'
                }`}
              >
                {specCode}
              </span>
            )}
          </div>
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className={rightCard ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {/* Landing Page Matching Pill Eyebrow */}
            {isLight ? (
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-4">
                {eyebrowIcon}
                <span>{eyebrow}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200 mb-6">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C896]" />
                </span>
                {eyebrowIcon && <span className="inline-flex items-center">{eyebrowIcon}</span>}
                <span>{eyebrow}</span>
              </div>
            )}

            <h1
              className={`text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.06] mb-5 ${
                isLight ? 'text-[#071124]' : 'text-white'
              }`}
            >
              {title}{' '}
              {accentWord && (
                <span className={isLight ? 'text-[#0047AB]' : 'text-[#E5A83B]'}>{accentWord}</span>
              )}
            </h1>

            <p
              className={`text-base sm:text-lg leading-relaxed max-w-2xl mb-8 ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              {subtitle}
            </p>

            {(primaryCta || secondaryCta) && (
              <div className="flex flex-wrap items-center gap-3.5">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className={`group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-tight transition-all hover:-translate-y-0.5 ${
                      isLight
                        ? 'bg-[#071124] hover:bg-[#0047AB] text-white shadow-sm'
                        : 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-[0_12px_32px_-8px_rgba(229,168,59,0.45)]'
                    }`}
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${
                        isLight ? 'text-[#00C896]' : 'text-[#040914]'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm border transition-all ${
                      isLight
                        ? 'bg-white border-slate-300 hover:border-[#071124] hover:bg-[#071124] hover:text-white text-[#071124]'
                        : 'bg-white/[0.05] hover:bg-white/[0.11] border-white/[0.14] text-white'
                    }`}
                  >
                    <Calendar
                      className={`w-4 h-4 ${isLight ? 'text-[#0047AB] group-hover:text-[#00C896]' : 'text-[#00C896]'}`}
                      aria-hidden="true"
                    />
                    <span>{secondaryCta.label}</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          {rightCard && <div className="lg:col-span-5 w-full">{rightCard}</div>}
        </div>
      </div>
    </section>
  );
}
