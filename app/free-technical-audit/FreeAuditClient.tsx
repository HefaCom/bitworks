'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Gauge,
  Smartphone,
  Search,
  CreditCard,
  Clock,
  FileCheck2,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import { submitContactInquiry } from '@/lib/contact-client';
import { captureAttributionParams, trackEvent } from '@/lib/analytics';

const FRUSTRATION_OPTIONS = [
  'Slow Speed / Poor Core Web Vitals',
  'Low Leads & Weak Conversion Funnel',
  'Broken M-Pesa / Checkout / Forms',
  'Security Warnings or Technical SEO Drops',
];

const INSPECTION_PILLARS = [
  {
    icon: Gauge,
    title: 'Core Web Vitals & LCP Bottlenecks',
    desc: 'Render-blocking scripts, unoptimized hero images, TTFB latency on Kenya/global CDNs, and hydration stalls hurting bounce rates.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Usability & Low-Bandwidth UX',
    desc: 'Layout shifts, clipped CTAs, broken mobile nav drawers, and heavy bundle weights tested across Safari/Safaricom 3G/4G throttling.',
  },
  {
    icon: Search,
    title: 'Search Console, Canonicals & Indexing',
    desc: 'Self-canonical conflicts, unintended noindex tags, redirect chains, broken internal links, and missing Product/Service structured data.',
  },
  {
    icon: ShieldCheck,
    title: 'TLS, Headers & Dependency Hygiene',
    desc: 'Expired SSL chains, exposed admin endpoints, outdated WordPress/Node plugins, missing CSP/HSTS headers, and public error leaks.',
  },
  {
    icon: CreditCard,
    title: 'M-Pesa STK & Lead Funnel Friction',
    desc: 'Abandonment points inside Paybill/STK Push checkout flows, missing callback reconciliation retries, and broken form confirmations.',
  },
];

const SAMPLE_FINDINGS = [
  {
    id: 'mpesa',
    tab: 'M-Pesa Checkout',
    sev: 'P0 CRITICAL',
    area: 'M-Pesa STK Callback Timeout',
    beforeMetric: '18.4% Unpaid Paid Orders',
    afterMetric: '0% Silent Drops (Idempotent)',
    finding: 'Webhook synchronous DB lock caused Daraja 1037 timeouts; orders stayed Unpaid despite M-Pesa SMS.',
    fix: 'Move stock reservation to idempotent async queue + STK Query fallback cron.',
  },
  {
    id: 'cwv',
    tab: 'Core Web Vitals',
    sev: 'P0 HIGH IMPACT',
    area: 'Mobile LCP Render Delay (6.4s)',
    beforeMetric: 'LCP: 6.4s (Poor)',
    afterMetric: 'LCP: 1.9s (Good)',
    finding: '4.1MB unresized homepage hero PNG and synchronous chat bundle blocked First Contentful Paint.',
    fix: 'Preload responsive WebP hero + defer third-party scripts cleanly -> LCP dropped under 2.0s.',
  },
  {
    id: 'seo',
    tab: 'Technical SEO',
    sev: 'P1 INDEXING',
    area: 'Duplicate Canonicals on Category Pages',
    beforeMetric: '38 Money Pages De-indexed',
    afterMetric: '100% Clean Indexation',
    finding: 'All product category routes emitted homepage `/` canonical tag, hiding commercial category URLs.',
    fix: 'Server-rendered dynamic generateMetadata canonicals + segmented XML sitemaps.',
  },
];

export default function FreeAuditClient({ faqs }: { faqs: FaqEntry[] }) {
  const [url, setUrl] = useState('');
  const [frustration, setFrustration] = useState(FRUSTRATION_OPTIONS[0]);
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [activeFindingId, setActiveFindingId] = useState<'mpesa' | 'cwv' | 'seo'>('mpesa');

  const activeFinding = SAMPLE_FINDINGS.find((f) => f.id === activeFindingId) || SAMPLE_FINDINGS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedUrl = url.trim();
    const cleanedEmail = email.trim();
    if (!cleanedUrl || !cleanedEmail) {
      setError('Please enter your website/app URL and work email.');
      return;
    }

    setSubmitting(true);
    setError('');
    const utm = captureAttributionParams();

    const result = await submitContactInquiry({
      name: `Audit Request (${cleanedUrl.replace(/^https?:\/\//i, '').slice(0, 48)})`,
      email: cleanedEmail,
      phone: whatsapp.trim() || undefined,
      company: cleanedUrl,
      service: 'Free 48-Hr Website & Technical Audit',
      budget: 'Free (KES 0)',
      segment: 'ke_sme',
      timeline: '48 business hours',
      message: [
        `Target URL: ${cleanedUrl}`,
        `Primary Frustration: ${frustration}`,
        whatsapp.trim() ? `WhatsApp: ${whatsapp.trim()}` : '',
        `Source: /free-technical-audit`,
      ]
        .filter(Boolean)
        .join('\n'),
      source_page: utm.source_page || '/free-technical-audit',
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
      website_url: honeypot,
    });

    setSubmitting(false);
    if (!result.ok) {
      setError(result.error || 'Could not queue your audit request. Please try again.');
      return;
    }

    setSubmitted(true);
    trackEvent('generate_lead', {
      lead_type: 'free_technical_audit',
      frustration,
      audit_url: cleanedUrl,
      segment: 'ke_sme',
      source_page: '/free-technical-audit',
    });
  };

  const inlineFormCard = (
    <DeviceStageFrame pathLabel="audit.queue / manual-review" badge="Max 10 / Week · KES 0">
      {submitted ? (
        <div className="py-4 space-y-4">
          <div className="w-11 h-11 rounded-xl bg-[#00C896]/15 border border-[#00C896]/30 flex items-center justify-center text-[#00C896]">
            <Check className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-extrabold text-white">Audit Request Queued</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            A senior engineer has received <span className="font-mono text-white">{url}</span>. Expect your 1-page
            prioritized scorecard and Loom walkthrough at <span className="text-white font-semibold">{email}</span> within
            48 business hours.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
            <Link
              href="/offers/mpesa-stk-push-14-days"
              className="font-bold text-[#00C896] hover:underline inline-flex items-center gap-1"
            >
              <span>14-Day M-Pesa Sprint</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/pricing"
              className="font-bold text-slate-300 hover:text-white inline-flex items-center gap-1"
            >
              <span>View Pricing</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-lg font-extrabold text-white tracking-tight">Request My Free 48-Hr Audit</h2>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="audit-website-hp">Leave empty</label>
            <input
              id="audit-website-hp"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="audit-url" className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
              Website or Web App URL *
            </label>
            <input
              id="audit-url"
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://yourcompany.co.ke"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.14] text-sm text-white placeholder:text-slate-500 focus:border-[#00C896] outline-none"
            />
          </div>

          <div>
            <label htmlFor="audit-frustration" className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
              Primary Frustration *
            </label>
            <select
              id="audit-frustration"
              value={frustration}
              onChange={(e) => setFrustration(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B162C] border border-white/[0.14] text-sm text-white focus:border-[#00C896] outline-none"
            >
              {FRUSTRATION_OPTIONS.map((opt) => (
                <option key={opt} value={opt} className="bg-[#0B162C] text-white">
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="audit-email" className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                Work Email *
              </label>
              <input
                id="audit-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.co.ke"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.14] text-sm text-white placeholder:text-slate-500 focus:border-[#00C896] outline-none"
              />
            </div>
            <div>
              <label htmlFor="audit-whatsapp" className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                WhatsApp (Optional)
              </label>
              <input
                id="audit-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+254 7XX XXX XXX"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.14] text-sm text-white placeholder:text-slate-500 focus:border-[#00C896] outline-none"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all cursor-pointer disabled:opacity-60"
          >
            <span>{submitting ? 'Submitting Request...' : 'Request My Free 48-Hr Audit'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
            Public URL only — zero passwords or repo access needed.
          </p>
        </form>
      )}
    </DeviceStageFrame>
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        variant="blueprint"
        specCode="DIAGNOSTIC // 48-HR TEARDOWN"
        breadcrumbs={[{ label: 'Free Technical Audit' }]}
        eyebrow="48-Business-Hour Manual Review · Kenya & Global"
        eyebrowIcon={<Gauge className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Free Website, Speed &amp; Technical Architecture"
        accentWord="Audit"
        subtitle="Get a senior engineer's manual teardown of your Core Web Vitals, mobile UX, Search Console indexing, and M-Pesa checkout drop-offs — delivered as a 1-page scorecard + Loom walkthrough."
        secondaryCta={{ label: 'Talk to an Engineer', href: '/book-a-call' }}
        rightCard={inlineFormCard}
      />

      {/* Section 2: 5-Point Diagnostic Hairline Grid */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            eyebrow="5-Point Diagnostic Protocol"
            title="What Our Engineers Manually Inspect"
            subtitle="Generic SEO crawlers dump 800-line spreadsheets nobody reads. We isolate the 5 technical bottlenecks directly suppressing rankings and paid conversions."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {INSPECTION_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 sm:p-8 border-b border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                      CHECK // {String(idx + 1).padStart(2, '0')}
                    </span>
                    <Icon className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#071124] tracking-tight">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}

            <div className="bg-[#050C1B] text-white p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#E5A83B] uppercase tracking-wider mb-3">
                  <Clock className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                  <span>Zero-Fluff Guarantee</span>
                </div>
                <h3 className="text-lg font-extrabold tracking-tight">
                  Written by an Engineer — Never an Automated PDF Bot
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                  Because senior engineers review every submission manually, we strictly cap reviews at 10 qualified
                  companies and NGOs per week.
                </p>
              </div>
              <Link
                href="/about/how-we-work"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#E5A83B] hover:underline"
              >
                <span>See our engineering workflow</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Scorecard Preview Window */}
      <section className="py-16 bg-white border-y border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Sample Deliverable
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight">
              Your 1-Page Scorecard &amp; Prioritized Fix Backlog
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every free audit delivers concrete before/after priority notes tailored to your codebase — whether you
              implement in-house or commission BitWorks for a sprint.
            </p>
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-[#FAFBFD] text-xs sm:text-sm">
              <div className="px-4 py-3 flex justify-between">
                <span className="text-slate-500">5-Point Scorecard Audit</span>
                <span className="font-mono font-extrabold text-[#071124]">Free (KES 0)</span>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <span className="text-slate-500">Turnaround</span>
                <span className="font-mono font-bold text-[#0047AB]">48 Business Hours</span>
              </div>
              <div className="px-4 py-3 flex justify-between">
                <span className="text-slate-500">Format</span>
                <span className="font-mono font-semibold text-slate-800">Loom + 1-Page Spec</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DeviceStageFrame pathLabel="scorecard.sample / retail-sme" badge={activeFinding.sev}>
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2 pb-4 border-b border-white/[0.08]">
                  {SAMPLE_FINDINGS.map((tab) => {
                    const isActive = tab.id === activeFindingId;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveFindingId(tab.id as 'mpesa' | 'cwv' | 'seo')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914]'
                            : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08] border border-white/[0.08]'
                        }`}
                      >
                        {tab.tab}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-white">
                      <FileCheck2 className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                      <span>{activeFinding.area}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-400/20">
                      <span className="text-slate-400 block text-[10px]">BEFORE AUDIT</span>
                      <span className="text-rose-300 font-bold">{activeFinding.beforeMetric}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#00C896]/10 border border-[#00C896]/30">
                      <span className="text-slate-400 block text-[10px]">POST FIX TARGET</span>
                      <span className="text-[#00C896] font-bold">{activeFinding.afterMetric}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{activeFinding.finding}</p>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-[#00C896]">
                    Fix: {activeFinding.fix}
                  </div>
                </div>
              </div>
            </DeviceStageFrame>
          </div>
        </div>
      </section>

      {/* Section 4: Paid Deep Audits Cross-Links */}
      <section className="py-16 bg-[#FAFBFD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader eyebrow="Need Code-Level Compliance?" title="Specialized Deep Engineering Audits" />

          <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <Link
              href="/offers/etims-readiness-audit"
              className="group p-6 sm:p-8 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                  AUDIT 01 // KRA TAX SYSTEMS
                </span>
                <h3 className="text-xl font-extrabold text-[#071124] mt-2 group-hover:text-[#0047AB] transition-colors">
                  KRA eTIMS Readiness Audit
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Architecture assessment choosing between VSCU and OSCU for your ERP/POS, SKU mapping, and credit-note
                  flows before committing engineering budget.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0047AB]">
                <span>View eTIMS Audit Scope</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>

            <Link
              href="/offers/ngo-data-quality-audit"
              className="group p-6 sm:p-8 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700">
                  AUDIT 02 // NGO &amp; M&amp;E PROGRAMS
                </span>
                <h3 className="text-xl font-extrabold text-[#071124] mt-2 group-hover:text-[#0047AB] transition-colors">
                  NGO Beneficiary &amp; M&amp;E Data Quality Audit
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Independent diagnostic across Kobo/ODK pipelines, duplicate beneficiaries, missing skip-logic checks,
                  and donor reporting reconciliation bottlenecks.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0047AB]">
                <span>View NGO Data Quality Audit</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <FaqAccordion faqs={faqs} />
      <Footer />
    </div>
  );
}
