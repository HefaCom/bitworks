'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coins,
  Layers,
  ShieldCheck,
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

interface PriceLineItem {
  category: string;
  scope: string;
  timeline: string;
  kesRange: string;
  usdRange: string;
  ctaHref: string;
}

const PRICE_LINES: PriceLineItem[] = [
  {
    category: 'M-Pesa Daraja Integration & Rescue',
    scope: 'STK Push, C2B/B2C webhooks, idempotent callback verification & settlement ledger',
    timeline: '5–10 days',
    kesRange: 'KSh 35,000 – KSh 140,000',
    usdRange: '$270 – $1,100',
    ctaHref: '/get-a-quote?service=mpesa',
  },
  {
    category: 'Business Websites & E-Commerce',
    scope: 'Custom Next.js performance build, SEO structure, mobile checkout & CMS',
    timeline: '2–5 weeks',
    kesRange: 'KSh 45,000 – KSh 280,000',
    usdRange: '$350 – $2,150',
    ctaHref: '/get-a-quote?service=web',
  },
  {
    category: 'KRA eTIMS / Tax API Integration',
    scope: 'VSCU/OSCU invoice signing, QR receipt generation & POS/ERP tax sync',
    timeline: '2–3 weeks',
    kesRange: 'KSh 75,000 – KSh 350,000',
    usdRange: '$580 – $2,700',
    ctaHref: '/get-a-quote?service=etims',
  },
  {
    category: 'Custom SaaS & Web Platforms',
    scope: 'Multi-role web portal, API architecture, billing, audit logs & analytics',
    timeline: '6–12 weeks',
    kesRange: 'KSh 450,000 – KSh 2,500,000',
    usdRange: '$3,500 – $19,500',
    ctaHref: '/get-a-quote?service=saas',
  },
  {
    category: 'Mobile Apps (Android & iOS)',
    scope: 'Flutter/React Native app, offline field storage, push alerts & store publishing',
    timeline: '8–14 weeks',
    kesRange: 'KSh 650,000 – KSh 3,200,000',
    usdRange: '$5,000 – $24,500',
    ctaHref: '/get-a-quote?service=mobile',
  },
  {
    category: 'NGO M&E Systems & Kobo/ODK Pipelines',
    scope: 'Field data ingestion, beneficiary deduplication, RBAC & donor dashboards',
    timeline: '4–8 weeks',
    kesRange: 'KSh 490,000 – KSh 1,950,000',
    usdRange: '$3,800 – $15,000',
    ctaHref: '/get-a-quote?offer=me-30d',
  },
  {
    category: 'Multi-County / Enterprise Custom Systems',
    scope: 'High-availability distributed architecture, ERP sync, pen-testing & SLA support',
    timeline: '12–24+ weeks',
    kesRange: 'KSh 2,500,000 – KSh 7,800,000+',
    usdRange: '$19,500 – $60,000+',
    ctaHref: '/get-a-quote?service=enterprise',
  },
  {
    category: 'Dedicated US / UK Engineering Squads',
    scope: 'Senior React, Node, Python & Flutter developers overlapping GMT / EST hours',
    timeline: 'Monthly retainer',
    kesRange: 'USD / GBP Billed',
    usdRange: '$3,500 – $9,500 / mo per pod',
    ctaHref: '/us',
  },
];

export default function PricingClient({ faqs }: { faqs: FaqItem[] }) {
  const [currency, setCurrency] = useState<DisplayCurrency>('KES');

  return (
    <div className="min-h-screen bg-slate-50 text-[#1C1C1C]">
      <Navigation />

      {/* Hero + Currency Toggle */}
      <section className="pt-28 pb-12 bg-gradient-to-br from-[#0F274A] via-[#0A316B] to-[#0047AB] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-[#00C896] border border-white/15 mb-4">
                <Coins className="w-3.5 h-3.5" aria-hidden="true" />
                2026 Transparent Planning Index
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
                Software Development Pricing in Kenya: Real 2026 Cost Ranges
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed">
                Verified engineering planning bands from KSh 35,000 Daraja sprint rescues to enterprise multi-county systems—so you can budget realistically before speaking with anyone.
              </p>
            </div>

            {/* Currency Toggle (CLS = 0 fixed-height pill group) */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 shrink-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-100 mb-2">
                Display Currency (1 USD ≈ 130 KES guide)
              </p>
              <div className="inline-flex rounded-lg bg-[#081836] p-1 border border-white/15">
                {(['KES', 'USD'] as DisplayCurrency[]).map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => setCurrency(cur)}
                    aria-pressed={currency === cur}
                    className={`px-4 py-1.5 rounded-md text-xs font-bold transition-colors ${
                      currency === cur
                        ? 'bg-[#00C896] text-[#0F274A]'
                        : 'text-blue-100 hover:text-white'
                    }`}
                  >
                    {cur === 'KES' ? 'KES (KSh)' : 'USD ($)'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Price Index Table */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#1C1C1C]">2026 Engineering &amp; Integration Investment Guide</h2>
                <p className="text-sm text-slate-600">
                  Fixed-price baselines apply to scoped sprints; multi-module platforms receive written milestone quotes within 24 hours.
                </p>
              </div>
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0047AB] text-white text-sm font-bold hover:bg-[#003A8A] transition-colors"
              >
                Calculate Custom Estimate <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="divide-y divide-slate-100">
              {PRICE_LINES.map((row) => (
                <div
                  key={row.category}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="max-w-xl">
                    <h3 className="font-bold text-base text-[#1C1C1C]">{row.category}</h3>
                    <p className="text-sm text-slate-600 mt-1">{row.scope}</p>
                    <span className="inline-block text-xs font-semibold text-[#0047AB] mt-1.5">
                      Typical Delivery: {row.timeline}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                    <div className="text-left md:text-right">
                      <div className="text-xs uppercase tracking-wider text-slate-500 font-semibold">
                        Estimated Range ({currency})
                      </div>
                      <div className="text-lg font-extrabold text-[#1C1C1C]">
                        {currency === 'KES' ? row.kesRange : row.usdRange}
                      </div>
                    </div>
                    <Link
                      href={row.ctaHref}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#1C1C1C] hover:border-[#0047AB] hover:text-[#0047AB] transition-colors whitespace-nowrap"
                    >
                      Scope This <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Drivers + Hidden Costs */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#1C1C1C] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#0047AB]" aria-hidden="true" />
                What Drives Software Cost Up or Down
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Third-party integrations:</strong> Daraja STK/B2C, KRA eTIMS signing, DHIS2, or legacy ERP sync add QA &amp; error-recovery logic.</span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Offline-first field capability:</strong> NGOs &amp; logistics apps working with zero connectivity need local SQLite sync &amp; conflict resolution.</span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>User roles &amp; audit trails:</strong> Maker-checker financial approvals and ODPC audit logs require strict RBAC testing.</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#1C1C1C] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#0047AB]" aria-hidden="true" />
                Milestone Terms &amp; 100% IP Ownership
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>40 / 40 / 20 Milestone Schedule:</strong> Tie payments directly to live staging &amp; production sign-offs—never 100% upfront risk.</span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Pass-through transparency:</strong> Apple Developer ($99/yr), Google Play ($25 once), domains &amp; VPS stay registered directly in your name.</span>
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span><strong>Zero vendor lock-in:</strong> Full Git repository, architecture docs, and cloud access transferred cleanly at handover.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Proof & Cross-links Bar */}
          <div className="bg-[#0F274A] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Wrench className="w-5 h-5 text-[#00C896]" aria-hidden="true" />
                Explore Cost Benchmarks, Calculators &amp; Shipped Systems
              </h2>
              <p className="text-sm text-blue-100">
                Check exact M-Pesa transaction tariffs before building your checkout flow, browse Kenya survey cost benchmarks, or inspect shipped platforms in our portfolio.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold">
                <Link href="/tools/mpesa-fee-calculator" className="text-[#00C896] hover:underline">
                  M-Pesa Fee Calculator →
                </Link>
                <Link href="/cost" className="text-blue-100 hover:underline">
                  Kenyan Cost Benchmark Hub →
                </Link>
                <Link href="/portfolio" className="text-blue-100 hover:underline">
                  Shipped Case Studies →
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00C896] text-[#0F274A] font-bold text-sm hover:bg-[#00b386] transition-colors"
              >
                Calculate Custom Estimate <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/book-a-call"
                onClick={() => trackEvent('book_call_click', { location: 'pricing_cta' })}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-colors"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" /> Book Scoping Call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] mb-6">Software Pricing Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-base text-[#1C1C1C] mb-1.5">{item.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
