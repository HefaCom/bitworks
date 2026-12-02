'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Coins,
  Layers,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import { trackEvent } from '@/lib/analytics';

interface FaqItem {
  q: string;
  a: string;
}

type DisplayCurrency = 'KES' | 'USD';
type PriceFilter = 'all' | 'integrations' | 'platforms' | 'ngo_squads';

interface PriceLineItem {
  category: string;
  group: Exclude<PriceFilter, 'all'>;
  scope: string;
  timeline: string;
  kesRange: string;
  usdRange: string;
  ctaHref: string;
}

const FLAGSHIP_TIERS = [
  {
    badge: 'Fixed-Scope Sprints',
    name: 'Integrations & Rescue',
    kesPrice: 'From KSh 35,000',
    usdPrice: 'From $270',
    timeline: '5–15 business days',
    summary: 'Ideal when your app is live or stalled on M-Pesa Daraja callbacks, STK timeouts, or KRA eTIMS tax signing.',
    highlights: [
      'Daraja STK / C2B / B2C webhook reconciliation',
      'KRA eTIMS OSCU / VSCU fiscal integration',
      'Signature verification & idempotent ledger safety',
      'Staging sandbox + production cutover support',
    ],
    ctaLabel: 'Scope Integration Sprint',
    ctaHref: '/get-a-quote?service=mpesa',
    featured: false,
  },
  {
    badge: 'Most Requested Build',
    name: 'Custom Web, Mobile & M&E',
    kesPrice: 'From KSh 450,000',
    usdPrice: 'From $3,500',
    timeline: '4–12 weeks milestone delivery',
    summary: 'End-to-end production platforms: customer portals, cross-platform mobile apps, SACCO systems, and NGO M&E pipelines.',
    highlights: [
      'Architecture blueprint & interactive UI system',
      'Role-based access, M-Pesa/Card rails & reporting',
      '40 / 40 / 20 milestone-tied payment protection',
      '100% source code & cloud ownership from day one',
    ],
    ctaLabel: 'Calculate Project Estimate',
    ctaHref: '/get-a-quote?service=saas',
    featured: true,
  },
  {
    badge: 'US / UK & Scale-Ups',
    name: 'Dedicated Squad Pods',
    kesPrice: 'From $3,500 / mo',
    usdPrice: 'From $3,500 / mo',
    timeline: '48-hour engineer onboarding',
    summary: 'Senior React, Next.js, Node, Python, or Flutter engineers working GMT/BST & EST overlap directly in your Slack and GitHub.',
    highlights: [
      '6+ hrs London / US East overlap daily',
      'Bi-weekly sprint velocity & automated CI/CD',
      'Transparent monthly USD or GBP invoicing',
      'Mutual NDA & clean IP assignment agreements',
    ],
    ctaLabel: 'Book Squad Scoping Call',
    ctaHref: '/book-a-call',
    featured: false,
  },
];

const PRICE_LINES: PriceLineItem[] = [
  {
    category: 'M-Pesa Daraja Integration & Rescue',
    group: 'integrations',
    scope: 'STK Push, C2B/B2C webhooks, idempotent callback verification & settlement ledger',
    timeline: '5–10 days',
    kesRange: 'KSh 35,000 – KSh 140,000',
    usdRange: '$270 – $1,100',
    ctaHref: '/get-a-quote?service=mpesa',
  },
  {
    category: 'KRA eTIMS / Tax API Integration',
    group: 'integrations',
    scope: 'VSCU/OSCU invoice signing, QR receipt generation & POS/ERP tax sync',
    timeline: '2–3 weeks',
    kesRange: 'KSh 75,000 – KSh 350,000',
    usdRange: '$580 – $2,700',
    ctaHref: '/get-a-quote?service=etims',
  },
  {
    category: 'Business Websites & E-Commerce',
    group: 'platforms',
    scope: 'Custom Next.js performance build, SEO structure, mobile checkout & CMS',
    timeline: '2–5 weeks',
    kesRange: 'KSh 45,000 – KSh 280,000',
    usdRange: '$350 – $2,150',
    ctaHref: '/get-a-quote?service=web',
  },
  {
    category: 'Custom SaaS & Web Platforms',
    group: 'platforms',
    scope: 'Multi-role web portal, API architecture, billing, audit logs & analytics',
    timeline: '6–12 weeks',
    kesRange: 'KSh 450,000 – KSh 2,500,000',
    usdRange: '$3,500 – $19,500',
    ctaHref: '/get-a-quote?service=saas',
  },
  {
    category: 'Mobile Apps (Android & iOS)',
    group: 'platforms',
    scope: 'Flutter/React Native app, offline field storage, push alerts & store publishing',
    timeline: '8–14 weeks',
    kesRange: 'KSh 650,000 – KSh 3,200,000',
    usdRange: '$5,000 – $24,500',
    ctaHref: '/get-a-quote?service=mobile',
  },
  {
    category: 'NGO M&E Systems & Kobo/ODK Pipelines',
    group: 'ngo_squads',
    scope: 'Field data ingestion, beneficiary deduplication, RBAC & donor dashboards',
    timeline: '4–8 weeks',
    kesRange: 'KSh 490,000 – KSh 1,950,000',
    usdRange: '$3,800 – $15,000',
    ctaHref: '/get-a-quote?offer=me-30d',
  },
  {
    category: 'Multi-County / Enterprise Custom Systems',
    group: 'ngo_squads',
    scope: 'High-availability distributed architecture, ERP sync, hardening & SLA support',
    timeline: '12–24+ weeks',
    kesRange: 'KSh 2,500,000 – KSh 7,800,000+',
    usdRange: '$19,500 – $60,000+',
    ctaHref: '/get-a-quote?service=enterprise',
  },
  {
    category: 'Dedicated US / UK Engineering Squads',
    group: 'ngo_squads',
    scope: 'Senior React, Node, Python & Flutter developers overlapping GMT / EST hours',
    timeline: 'Monthly retainer',
    kesRange: 'USD / GBP Billed',
    usdRange: '$3,500 – $9,500 / mo per pod',
    ctaHref: '/us',
  },
];

export default function PricingClient({ faqs }: { faqs: FaqItem[] }) {
  const [currency, setCurrency] = useState<DisplayCurrency>('KES');
  const [filter, setFilter] = useState<PriceFilter>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleLines = filter === 'all' ? PRICE_LINES : PRICE_LINES.filter((r) => r.group === filter);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      {/* Obsidian Studio Hero */}
      <section className="pt-28 sm:pt-32 pb-28 sm:pb-36 bg-[#040914] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#0047AB]/25 blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-[440px] h-[440px] rounded-full bg-[#00C896]/12 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200 mb-5">
                <Coins className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                <span>2026 Transparent Planning Index</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] mb-4">
                Software development pricing in Kenya:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] to-[#E5A83B]">
                  real 2026 investment bands
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Clear planning budgets from KSh 35,000 Daraja sprint rescues to enterprise multi-county systems and US/UK pods—zero hidden retainers or vendor lock-in.
              </p>
            </div>

            {/* Currency Switcher */}
            <div className="bg-white/[0.04] border border-white/[0.12] rounded-2xl p-3.5 backdrop-blur-md shrink-0">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                Currency (1 USD ≈ 130 KES)
              </div>
              <div className="inline-flex rounded-full bg-[#040914] p-1 border border-white/[0.1]">
                {(['KES', 'USD'] as DisplayCurrency[]).map((cur) => {
                  const active = currency === cur;
                  return (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      aria-pressed={active}
                      className={`relative px-5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        active ? 'text-[#040914]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="pricing-currency-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#00C896]"
                        />
                      )}
                      <span className="relative z-10">{cur === 'KES' ? 'KES (KSh)' : 'USD ($)'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Flagship Tier Spotlight Cards */}
      <section className="-mt-20 pb-14 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {FLAGSHIP_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                tier.featured
                  ? 'bg-[#060E20] text-white border border-white/[0.14] shadow-[0_32px_70px_-20px_rgba(4,9,20,0.65)]'
                  : 'bg-white text-[#071124] border border-slate-200/80 shadow-[0_18px_45px_-24px_rgba(7,17,36,0.18)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      tier.featured
                        ? 'bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30'
                        : 'bg-slate-100 text-[#0047AB]'
                    }`}
                  >
                    {tier.featured && <Sparkles className="w-3 h-3" aria-hidden="true" />}
                    {tier.badge}
                  </span>
                  <span className={`text-[11px] font-mono ${tier.featured ? 'text-slate-400' : 'text-slate-500'}`}>
                    {tier.timeline}
                  </span>
                </div>

                <h2 className="text-xl font-extrabold tracking-tight">{tier.name}</h2>
                <div className="mt-3 mb-3">
                  <span className={`text-3xl font-extrabold tracking-tight ${tier.featured ? 'text-[#E5A83B]' : 'text-[#071124]'}`}>
                    {currency === 'KES' ? tier.kesPrice : tier.usdPrice}
                  </span>
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${tier.featured ? 'text-slate-300' : 'text-slate-600'}`}>
                  {tier.summary}
                </p>

                <ul className={`space-y-3 border-t pt-5 mb-7 text-xs sm:text-sm ${tier.featured ? 'border-white/[0.1]' : 'border-slate-100'}`}>
                  {tier.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${tier.featured ? 'text-[#00C896]' : 'text-[#0047AB]'}`}
                        aria-hidden="true"
                      />
                      <span className={tier.featured ? 'text-slate-200' : 'text-slate-700'}>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tier.ctaHref}
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  tier.featured
                    ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-lg'
                    : 'bg-[#071124] hover:bg-[#0047AB] text-white'
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Filterable Full Rate Card */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_36px_-20px_rgba(7,17,36,0.12)] overflow-hidden">
            <div className="px-6 sm:px-8 py-6 border-b border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
                  Complete Engineering &amp; Integration Index
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Written milestone quotes delivered within 24 hours of discovery.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200/70 self-start lg:self-auto">
                {[
                  { id: 'all', label: 'All Lines' },
                  { id: 'integrations', label: 'M-Pesa & eTIMS' },
                  { id: 'platforms', label: 'Web & Mobile' },
                  { id: 'ngo_squads', label: 'NGO & Squads' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as PriceFilter)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      filter === tab.id ? 'bg-[#071124] text-white shadow-xs' : 'text-slate-600 hover:text-[#071124]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-200/70">
              {visibleLines.map((row) => (
                <div
                  key={row.category}
                  className="px-6 sm:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-bold text-base text-[#071124]">{row.category}</h3>
                      <span className="text-[11px] font-mono text-[#0047AB] bg-blue-50 px-2 py-0.5 rounded-full">
                        {row.timeline}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{row.scope}</p>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                    <div className="md:text-right">
                      <div className="text-[10px] font-mono uppercase text-slate-400">Range ({currency})</div>
                      <div className="text-base sm:text-lg font-extrabold text-[#071124]">
                        {currency === 'KES' ? row.kesRange : row.usdRange}
                      </div>
                    </div>
                    <Link
                      href={row.ctaHref}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 hover:border-[#071124] hover:bg-[#071124] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2-Col Editorial Split: Cost Drivers + Dark Ownership Standard */}
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-9 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Scope &amp; Cost Variables</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">
                What shifts engineering investment up or down
              </h2>
              <div className="divide-y divide-slate-200/70 border-t border-slate-200/70">
                <div className="py-4">
                  <div className="text-sm font-bold text-[#071124]">01 / Payment, Tax &amp; Legacy APIs</div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Daraja STK/B2C, KRA eTIMS VSCU signing, DHIS2, or legacy ERP adapters require automated retry queues and signature hardening.
                  </p>
                </div>
                <div className="py-4">
                  <div className="text-sm font-bold text-[#071124]">02 / Offline Field Sync &amp; Conflict Resolution</div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    NGO and agricultural deployments operating without continuous 4G need deterministic local SQLite queueing and deduplication.
                  </p>
                </div>
                <div className="pt-4">
                  <div className="text-sm font-bold text-[#071124]">03 / Maker-Checker Governance &amp; Audit Logs</div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Multi-stage SACCO/grant approvals and ODPC-compliant access logs add dedicated RBAC and test coverage sprints.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl bg-[#050C1B] text-white p-7 sm:p-9 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-mono font-semibold uppercase tracking-widest text-[#00C896] mb-3">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Zero Lock-In Guarantee</span>
                </div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight mb-4">
                  40 / 40 / 20 milestones &amp; 100% client IP ownership
                </h2>
                <div className="divide-y divide-white/[0.1] border-t border-white/[0.1] text-sm">
                  <div className="py-4">
                    <div className="font-bold text-white">Tie payments to live working staging</div>
                    <p className="text-xs text-slate-300 mt-1">
                      Never risk 100% upfront fees. Approved NGOs &amp; corporates may procure via formal LPO schedules.
                    </p>
                  </div>
                  <div className="py-4">
                    <div className="font-bold text-white">Pass-through third-party billing</div>
                    <p className="text-xs text-slate-300 mt-1">
                      Apple ($99/yr), Google Play ($25 once), domains, SMS bundles &amp; VPS accounts stay registered in your own organization name.
                    </p>
                  </div>
                  <div className="pt-4">
                    <div className="font-bold text-white">Full repo &amp; architecture transfer</div>
                    <p className="text-xs text-slate-300 mt-1">
                      Git history, runbooks, schema migrations, and CI pipelines remain yours completely at handover.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.1] flex flex-wrap gap-3">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs"
                >
                  Open Custom Estimator <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/book-a-call"
                  onClick={() => trackEvent('book_call_click', { location: 'pricing_cta' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-white text-xs font-semibold border border-white/[0.12]"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" /> Book Scoping Call
                </Link>
              </div>
            </div>
          </div>

          {/* Utility Cross-Links Strip */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Wrench className="w-5 h-5 text-[#0047AB] shrink-0" aria-hidden="true" />
              <p className="text-sm font-medium text-slate-700">
                Benchmark payment fees or explore shipped platforms before locking your scope.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs font-bold shrink-0">
              <Link href="/tools/mpesa-fee-calculator" className="text-[#0047AB] hover:underline">
                M-Pesa Calculator →
              </Link>
              <Link href="/cost" className="text-[#071124] hover:text-[#0047AB]">
                Cost Survey Hub →
              </Link>
              <Link href="/portfolio" className="text-[#071124] hover:text-[#0047AB]">
                Portfolio →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQs */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight mb-8">
            Software pricing questions answered
          </h2>
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-base text-[#071124]">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#0047AB]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-slate-600 leading-relaxed pr-8">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
