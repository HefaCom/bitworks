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
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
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
type PriceFilter = 'all' | 'small_biz' | 'apps' | 'integrations' | 'ngo_squads';

interface SmallBizNiche {
  id: string;
  label: string;
  href: string;
  hasDedicatedShowcase: boolean;
  exampleFeatures: string;
  starterKes: string;
  starterUsd: string;
}

const SMALL_BIZ_NICHES: SmallBizNiche[] = [
  {
    id: 'plumbing',
    label: 'Plumbing Services',
    href: '/website-design/plumbers',
    hasDedicatedShowcase: true,
    exampleFeatures: '24/7 emergency callout bar, Estate coverage map, WhatsApp dispatch & Google Maps SEO',
    starterKes: 'KSh 15,000 – KSh 55,000',
    starterUsd: '$150 – $430',
  },
  {
    id: 'electricians',
    label: 'Electricians',
    href: '/website-design/electricians',
    hasDedicatedShowcase: true,
    exampleFeatures: 'EPRA compliance badge block, Service estimator checklist, Instant click-to-call & WhatsApp',
    starterKes: 'KSh 15,000 – KSh 55,000',
    starterUsd: '$150 – $430',
  },
  {
    id: 'hvac',
    label: 'HVAC & AC Repair',
    href: '/website-design/hvac-companies',
    hasDedicatedShowcase: true,
    exampleFeatures: 'Maintenance contract forms, Commercial HVAC portfolio, Service request scheduler',
    starterKes: 'KSh 15,000 – KSh 65,000',
    starterUsd: '$150 – $500',
  },
  {
    id: 'groceries',
    label: 'Groceries & Mini-Marts',
    href: '/website-design',
    hasDedicatedShowcase: false,
    exampleFeatures: 'Fresh produce & household catalog, Cart + M-Pesa STK checkout, Neighborhood delivery zones',
    starterKes: 'KSh 15,000 – KSh 95,000',
    starterUsd: '$150 – $750',
  },
  {
    id: 'portfolio',
    label: 'Professional Portfolios',
    href: '/website-design',
    hasDedicatedShowcase: false,
    exampleFeatures: 'Consultants, lawyers, architects & creatives: case gallery, CV/credentials & booking link',
    starterKes: 'KSh 15,000 – KSh 45,000',
    starterUsd: '$150 – $350',
  },
  {
    id: 'cleaning',
    label: 'Cleaning Companies',
    href: '/website-design/cleaning-companies',
    hasDedicatedShowcase: true,
    exampleFeatures: 'Room/sqft quote checklist, Deep-clean packages, Before/after proof & WhatsApp booking',
    starterKes: 'KSh 15,000 – KSh 55,000',
    starterUsd: '$150 – $430',
  },
  {
    id: 'solar',
    label: 'Solar & Borehole',
    href: '/website-design/solar-companies',
    hasDedicatedShowcase: true,
    exampleFeatures: 'kVA sizing guide, Completed site installations, County coverage & quote capture',
    starterKes: 'KSh 15,000 – KSh 75,000',
    starterUsd: '$150 – $580',
  },
  {
    id: 'real-estate',
    label: 'Real Estate Agents',
    href: '/website-design/real-estate',
    hasDedicatedShowcase: true,
    exampleFeatures: 'Property listings filter, Viewing booking calendar, WhatsApp agent routing & SEO',
    starterKes: 'KSh 25,000 – KSh 95,000',
    starterUsd: '$195 – $750',
  },
  {
    id: 'dental',
    label: 'Dental & Clinics',
    href: '/website-design/dental-clinics',
    hasDedicatedShowcase: true,
    exampleFeatures: 'Doctor profiles, Insurance accepted list, Patient appointment form & clinic location',
    starterKes: 'KSh 18,000 – KSh 75,000',
    starterUsd: '$150 – $580',
  },
  {
    id: 'restaurants',
    label: 'Hotels & Restaurants',
    href: '/website-design/restaurants',
    hasDedicatedShowcase: true,
    exampleFeatures: 'QR digital menu, Table/room reservation form, Event catering inquiries & gallery',
    starterKes: 'KSh 15,000 – KSh 85,000',
    starterUsd: '$150 – $650',
  },
  {
    id: 'schools',
    label: 'Private Schools',
    href: '/website-design/private-schools',
    hasDedicatedShowcase: true,
    exampleFeatures: 'Admissions portal info, Term calendar & downloads, Fee inquiry & campus showcase',
    starterKes: 'KSh 20,000 – KSh 85,000',
    starterUsd: '$155 – $650',
  },
  {
    id: 'trades',
    label: 'Roofing, CCTV & Movers',
    href: '/website-design/cctv-security',
    hasDedicatedShowcase: true,
    exampleFeatures: 'Service area SEO pages, Security/roofing package breakdowns & direct dispatch CTA',
    starterKes: 'KSh 15,000 – KSh 60,000',
    starterUsd: '$150 – $470',
  },
];

const FLAGSHIP_TIERS = [
  {
    badge: 'Lowest Entry Tier',
    name: 'Small Business & Portfolios',
    kesPrice: 'KSh 15,000 – KSh 95,000',
    usdPrice: '$150 – $750',
    timeline: '5–14 business days',
    summary: 'Fast, mobile-first websites for plumbers, electricians, HVAC, groceries, clinics, and personal/professional portfolios.',
    highlights: [
      'Starter site / portfolio from KSh 15,000 ($150)',
      'WhatsApp inquiry routing & Google Maps SEO',
      'Optional grocery catalog + M-Pesa checkout tier',
      'Free SSL & fast mobile loading out of the box',
    ],
    ctaLabel: 'Browse Small Biz Pricing',
    ctaHref: '#small-business-selector',
    featured: false,
  },
  {
    badge: 'Web Apps & API Sprints',
    name: 'Custom Web & Integrations',
    kesPrice: 'KSh 35,000 – KSh 1,800,000',
    usdPrice: '$270 – $14,000',
    timeline: '1–12 weeks',
    summary: 'Covers Daraja M-Pesa rescues (from KSh 35k), KRA eTIMS APIs (from KSh 75k), and custom Web/SaaS platforms (from KSh 180k).',
    highlights: [
      'Daraja STK / B2C / C2B webhook integration',
      'Custom Next.js + API dashboards & portals',
      'Role-based permissions & reporting exports',
      '40 / 40 / 20 milestone-protected delivery',
    ],
    ctaLabel: 'Scope Web Platform',
    ctaHref: '/get-a-quote?service=web',
    featured: false,
  },
  {
    badge: 'Mobile & Combined Bundles',
    name: 'Mobile & Hybrid (Web + Mobile)',
    kesPrice: 'KSh 350,000 – KSh 3,800,000',
    usdPrice: '$2,700 – $29,000',
    timeline: '6–16 weeks',
    summary: 'Distinct native mobile apps (from KSh 350k) or unified Hybrid Web + Mobile bundles (from KSh 500k) sharing one backend.',
    highlights: [
      'Mobile Only (iOS & Android): KSh 350k – 2.8M',
      'Hybrid Combined (Web + Mobile): KSh 500k – 3.8M',
      'Shared API & auth saves ~25% vs dual builds',
      'Play Store & App Store deployment included',
    ],
    ctaLabel: 'Scope Mobile / Hybrid App',
    ctaHref: '/get-a-quote?service=hybrid',
    featured: true,
  },
  {
    badge: 'NGO & US / UK Squads',
    name: 'NGO M&E & Dedicated Pods',
    kesPrice: 'KSh 490,000 – KSh 7,800,000+',
    usdPrice: '$3,500/mo – $60,000+',
    timeline: '30-day launch or monthly',
    summary: 'Kobo/ODK pipelines, beneficiary registries, multi-county systems, and dedicated engineers overlapping GMT/EST hours.',
    highlights: [
      'NGO M&E 30-day core from $3,800 (KSh 490k)',
      'Dedicated US / UK engineer pods from $3,500/mo',
      'LPO & donor grant billing supported',
      '100% source code & IP ownership from Day 1',
    ],
    ctaLabel: 'Book Scoping Session',
    ctaHref: '/book-a-call',
    featured: false,
  },
];

interface PriceLineItem {
  category: string;
  group: Exclude<PriceFilter, 'all'>;
  scope: string;
  timeline: string;
  kesRange: string;
  usdRange: string;
  ctaHref: string;
}

const PRICE_LINES: PriceLineItem[] = [
  {
    category: 'Starter Small Business & Portfolio Website',
    group: 'small_biz',
    scope: 'Plumbing, electricians, HVAC, cleaning, trades, clinics, or professional CV portfolio (3–5 pages + WhatsApp + Maps)',
    timeline: '5–10 days',
    kesRange: 'KSh 15,000 – KSh 35,000',
    usdRange: '$150 – $275',
    ctaHref: '/get-a-quote?service=small-business',
  },
  {
    category: 'Small Business Shop / Grocery Catalog + M-Pesa',
    group: 'small_biz',
    scope: 'Product catalog, grocery/retail inventory, order notifications & M-Pesa STK Push checkout',
    timeline: '2–3 weeks',
    kesRange: 'KSh 45,000 – KSh 95,000',
    usdRange: '$350 – $750',
    ctaHref: '/get-a-quote?service=small-business&niche=groceries',
  },
  {
    category: 'Custom Web Application / SaaS Portal (Web Only)',
    group: 'apps',
    scope: 'Next.js web platform, relational database, multi-user dashboards, billing & admin workflows',
    timeline: '4–12 weeks',
    kesRange: 'KSh 180,000 – KSh 1,800,000',
    usdRange: '$1,400 – $14,000',
    ctaHref: '/get-a-quote?service=web',
  },
  {
    category: 'Mobile App Development Only (Android & iOS)',
    group: 'apps',
    scope: 'Flutter / React Native mobile app, offline local sync, biometric/push notifications & store publishing',
    timeline: '6–14 weeks',
    kesRange: 'KSh 350,000 – KSh 2,800,000',
    usdRange: '$2,700 – $21,500',
    ctaHref: '/get-a-quote?service=mobile',
  },
  {
    category: 'Hybrid Platform (Web App + Mobile App Combined)',
    group: 'apps',
    scope: 'Unified backend API powering both a customer/field iOS & Android app AND a web admin/operations portal',
    timeline: '8–16 weeks',
    kesRange: 'KSh 500,000 – KSh 3,800,000',
    usdRange: '$3,850 – $29,000',
    ctaHref: '/get-a-quote?service=hybrid',
  },
  {
    category: 'M-Pesa Daraja Integration & Rescue Sprint',
    group: 'integrations',
    scope: 'STK Push, C2B/B2C webhooks, idempotent callback verification & settlement reconciliation',
    timeline: '5–10 days',
    kesRange: 'KSh 35,000 – KSh 140,000',
    usdRange: '$270 – $1,100',
    ctaHref: '/get-a-quote?service=mpesa',
  },
  {
    category: 'KRA eTIMS / Tax API Compliance Sprint',
    group: 'integrations',
    scope: 'VSCU/OSCU invoice signing, QR receipt generation & POS/ERP tax synchronization',
    timeline: '2–3 weeks',
    kesRange: 'KSh 75,000 – KSh 350,000',
    usdRange: '$580 – $2,700',
    ctaHref: '/get-a-quote?service=etims',
  },
  {
    category: 'NGO M&E Systems & Kobo/ODK Pipelines',
    group: 'ngo_squads',
    scope: 'Field data ingestion, beneficiary deduplication, RBAC & donor reporting dashboards',
    timeline: '4–8 weeks',
    kesRange: 'KSh 490,000 – KSh 1,950,000',
    usdRange: '$3,800 – $15,000',
    ctaHref: '/get-a-quote?offer=me-30d',
  },
  {
    category: 'Multi-County / Enterprise Custom Systems',
    group: 'ngo_squads',
    scope: 'High-availability distributed architecture, ERP sync, hardening & SLA maintenance',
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
  const [selectedNicheId, setSelectedNicheId] = useState<string>('plumbing');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedNiche =
    SMALL_BIZ_NICHES.find((n) => n.id === selectedNicheId) || SMALL_BIZ_NICHES[0];
  const visibleLines =
    filter === 'all' ? PRICE_LINES : PRICE_LINES.filter((r) => r.group === filter);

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
                <span>2026 Transparent Planning Index · Starting From KSh 15,000 ($150)</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] mb-4">
                Software &amp; website pricing in Kenya:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] to-[#E5A83B]">
                  real 2026 investment bands
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Starting from KSh 15,000 ($150) small business &amp; portfolio sites up to dedicated web applications, mobile apps, and combined Hybrid (Web + Mobile) platforms.
              </p>
            </div>

            {/* Currency Switcher */}
            <div className="bg-white/[0.04] border border-white/[0.12] rounded-2xl p-3.5 backdrop-blur-md shrink-0">
              <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                Display Currency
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

      {/* Overlapping 4-Card Tier Grid (Lowest → Highest per Category) */}
      <section className="-mt-20 pb-14 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {FLAGSHIP_TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                tier.featured
                  ? 'bg-[#060E20] text-white border border-white/[0.14] shadow-[0_32px_70px_-20px_rgba(4,9,20,0.65)]'
                  : 'bg-white text-[#071124] border border-slate-200/80 shadow-[0_18px_45px_-24px_rgba(7,17,36,0.18)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      tier.featured
                        ? 'bg-[#00C896]/15 text-[#00C896] border border-[#00C896]/30'
                        : 'bg-slate-100 text-[#0047AB]'
                    }`}
                  >
                    {tier.featured && <Sparkles className="w-3 h-3" aria-hidden="true" />}
                    {tier.badge}
                  </span>
                  <span className={`text-[10px] font-mono ${tier.featured ? 'text-slate-400' : 'text-slate-500'}`}>
                    {tier.timeline}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold tracking-tight">{tier.name}</h2>
                <div className="mt-2.5 mb-2.5">
                  <span className={`text-xl sm:text-2xl font-extrabold tracking-tight ${tier.featured ? 'text-[#E5A83B]' : 'text-[#071124]'}`}>
                    {currency === 'KES' ? tier.kesPrice : tier.usdPrice}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed mb-5 ${tier.featured ? 'text-slate-300' : 'text-slate-600'}`}>
                  {tier.summary}
                </p>

                <ul className={`space-y-2.5 border-t pt-4 mb-6 text-xs ${tier.featured ? 'border-white/[0.1]' : 'border-slate-100'}`}>
                  {tier.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${tier.featured ? 'text-[#00C896]' : 'text-[#0047AB]'}`}
                        aria-hidden="true"
                      />
                      <span className={tier.featured ? 'text-slate-200' : 'text-slate-700'}>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tier.ctaHref}
                className={`w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full text-xs font-bold tracking-wide transition-all ${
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

      {/* Interactive Small Business & Trade Portfolio Website Selector (KSh 15,000 / $150+) */}
      <section id="small-business-selector" className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_12px_40px_-22px_rgba(7,17,36,0.12)] p-6 sm:p-9 space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-2">
                  <Store className="w-3.5 h-3.5" aria-hidden="true" />
                  Small Business, Trades &amp; Portfolio Websites
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight">
                  Select your industry or portfolio type (from{' '}
                  <span className="text-[#0047AB]">{currency === 'KES' ? 'KSh 15,000' : '$150'}</span>)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Pick a trade or portfolio category below to inspect typical features, exact local pricing range, and industry showcase links.
                </p>
              </div>
              <Link
                href="/website-design"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:underline shrink-0"
              >
                <span>Browse All Industry Websites</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Interactive Industry Selection Grid */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select small business or portfolio category">
              {SMALL_BIZ_NICHES.map((niche) => {
                const active = niche.id === selectedNiche.id;
                return (
                  <button
                    key={niche.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedNicheId(niche.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#071124] text-white border-[#071124] shadow-sm'
                        : 'bg-[#FAFBFD] text-slate-700 border-slate-200 hover:border-[#0047AB] hover:text-[#0047AB]'
                    }`}
                  >
                    {niche.label}
                  </button>
                );
              })}
            </div>

            {/* Live Niche Detail Workbench */}
            <div className="grid lg:grid-cols-12 gap-6 items-center rounded-2xl bg-[#050C1B] text-white p-6 sm:p-8">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-full bg-[#00C896]/15 text-[#00C896] text-[10px] font-mono font-bold uppercase tracking-wider">
                    {selectedNiche.label}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Lowest Starter: {currency === 'KES' ? 'KSh 15,000' : '$150'} · 5–14 days
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {selectedNiche.label} Website &amp; Lead Engine
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Included modules: {selectedNiche.exampleFeatures}.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/get-a-quote?service=small-business&niche=${selectedNiche.id}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs hover:brightness-105 transition-all"
                  >
                    <span>Configure {selectedNiche.label} Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href={selectedNiche.href}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-white text-xs font-semibold transition-colors"
                  >
                    <span>
                      {selectedNiche.hasDedicatedShowcase
                        ? `Explore ${selectedNiche.label} Showcase`
                        : 'Browse Small Business Catalog'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-3 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-5 lg:pt-0 lg:pl-6">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                  <div>
                    <div className="text-xs font-bold text-white">Starter Website / Portfolio</div>
                    <div className="text-[11px] text-slate-400">3–5 pages · WhatsApp · Maps SEO</div>
                  </div>
                  <div className="text-sm font-extrabold text-[#00C896]">
                    {currency === 'KES' ? 'KSh 15,000 – 28,000' : '$150 – $220'}
                  </div>
                </div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                  <div>
                    <div className="text-xs font-bold text-white">Category Range ({selectedNiche.label})</div>
                    <div className="text-[11px] text-slate-400">Multi-service, quote forms &amp; gallery</div>
                  </div>
                  <div className="text-sm font-extrabold text-[#E5A83B]">
                    {currency === 'KES' ? selectedNiche.starterKes : selectedNiche.starterUsd}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">Catalog + M-Pesa Checkout</div>
                    <div className="text-[11px] text-slate-400">Online orders &amp; STK Push receipts</div>
                  </div>
                  <div className="text-sm font-extrabold text-white">
                    {currency === 'KES' ? 'KSh 55,000 – 95,000' : '$430 – $750'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Distinct Web vs. Mobile vs. Hybrid Combined Comparison Band */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Architecture &amp; Platform Split
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight mt-1">
              Web App vs. Mobile App vs. Hybrid (Combined) Pricing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Web Only */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0047AB] flex items-center justify-center mb-4">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#071124]">Custom Web App / SaaS Only</h3>
                <div className="text-2xl font-extrabold text-[#0047AB] mt-2">
                  {currency === 'KES' ? 'KSh 180,000 – KSh 1,800,000' : '$1,400 – $14,000'}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Responsive browser platform, admin dashboards, API endpoints, database &amp; payment/tax integrations. Ideal when users operate primarily on desktop or mobile browsers.
                </p>
              </div>
              <Link
                href="/get-a-quote?service=web"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#071124] hover:text-[#0047AB]"
              >
                <span>Estimate Web-Only Scope</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile Only */}
            <div className="rounded-3xl bg-white border border-slate-200/80 p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#008f6b] flex items-center justify-center mb-4">
                  <Smartphone className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-extrabold text-[#071124]">Mobile App Only (iOS &amp; Android)</h3>
                <div className="text-2xl font-extrabold text-[#008f6b] mt-2">
                  {currency === 'KES' ? 'KSh 350,000 – KSh 2,800,000' : '$2,700 – $21,500'}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  Flutter or React Native installable app with offline caching, biometrics, camera/GPS, push alerts, and App Store + Google Play publishing.
                </p>
              </div>
              <Link
                href="/get-a-quote?service=mobile"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#071124] hover:text-[#0047AB]"
              >
                <span>Estimate Mobile-Only Scope</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Hybrid Combined */}
            <div className="rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] p-7 flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.08] text-[#00C896] flex items-center justify-center">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#E5A83B]/15 text-[#E5A83B] text-[10px] font-mono font-bold uppercase">
                    Shared API Efficiency
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-white">Hybrid Platform (Web + Mobile Combined)</h3>
                <div className="text-2xl font-extrabold text-[#E5A83B] mt-2">
                  {currency === 'KES' ? 'KSh 500,000 – KSh 3,800,000' : '$3,850 – $29,000'}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                  One unified API &amp; ledger powering both your mobile apps (iOS + Android) and a full Web Admin / Customer Portal—saving ~25% over commissioning separate backends.
                </p>
              </div>
              <Link
                href="/get-a-quote?service=hybrid"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#00C896] hover:underline"
              >
                <span>Estimate Hybrid (Web + Mobile) Bundle</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Full Rate Card */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_12px_36px_-20px_rgba(7,17,36,0.12)] overflow-hidden">
            <div className="px-6 sm:px-8 py-6 border-b border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
                  Complete Engineering &amp; Website Rate Index
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Every range reflects the lowest baseline up to full custom scope in that category.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 p-1 rounded-full bg-slate-100 border border-slate-200/70 self-start lg:self-auto">
                {[
                  { id: 'all', label: 'All Categories' },
                  { id: 'small_biz', label: 'Small Biz (15k+)' },
                  { id: 'apps', label: 'Web, Mobile & Hybrid' },
                  { id: 'integrations', label: 'M-Pesa & eTIMS' },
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
                  <div className="text-sm font-bold text-[#071124]">01 / Web vs. Mobile vs. Hybrid Architecture</div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Web apps deploy straight to browsers; native/Flutter apps add device testing &amp; App Store compliance. Hybrid bundles share one backend across both.
                  </p>
                </div>
                <div className="py-4">
                  <div className="text-sm font-bold text-[#071124]">02 / Payment, Tax &amp; Legacy APIs</div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Daraja STK/B2C, KRA eTIMS VSCU signing, DHIS2, or ERP sync add automated retry queues and signature verification.
                  </p>
                </div>
                <div className="pt-4">
                  <div className="text-sm font-bold text-[#071124]">03 / Offline Field Sync &amp; Audit Trails</div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    NGO field tools and multi-role SACCO approvals require SQLite offline queueing and strict ODPC RBAC permissions.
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
                      Approved NGOs &amp; corporates may procure via formal LPO milestone schedules.
                    </p>
                  </div>
                  <div className="py-4">
                    <div className="font-bold text-white">Pass-through third-party billing</div>
                    <p className="text-xs text-slate-300 mt-1">
                      Apple ($99/yr), Google Play ($25 once), domains, SMS &amp; VPS stay registered directly in your name.
                    </p>
                  </div>
                  <div className="pt-4">
                    <div className="font-bold text-white">Full repository &amp; architecture transfer</div>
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

          {/* Dedicated Category Pricing Guides */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <Wrench className="w-5 h-5 text-[#0047AB] shrink-0" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#071124]">
                Detailed Line-Item Cost Guides &amp; Budget Tools
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5 text-xs font-bold">
              {[
                { label: 'Website Cost Guide', href: '/pricing/website' },
                { label: 'E-Commerce Cost', href: '/pricing/ecommerce-website' },
                { label: 'Mobile App Pricing', href: '/pricing/mobile-app' },
                { label: 'Hybrid Web + Mobile', href: '/pricing/hybrid-platform' },
                { label: 'M-Pesa Integration Cost', href: '/pricing/mpesa-integration' },
                { label: 'KRA eTIMS Cost', href: '/pricing/etims-integration' },
                { label: 'NGO M&E System Cost', href: '/pricing/me-system' },
                { label: 'USD / GBP Squad Rates', href: '/pricing/hire-developers-usd' },
                { label: 'SACCO Software Cost', href: '/pricing/sacco-system' },
                { label: 'App Cost Estimator', href: '/tools/app-cost-estimator' },
                { label: 'M-Pesa Fee Calculator', href: '/tools/mpesa-fee-calculator' },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3.5 py-2 rounded-full bg-slate-50 hover:bg-blue-50 text-[#071124] hover:text-[#0047AB] border border-slate-200 transition-colors"
                >
                  {item.label} →
                </Link>
              ))}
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
