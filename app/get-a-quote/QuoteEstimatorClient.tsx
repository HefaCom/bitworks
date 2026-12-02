'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import { submitContactInquiry } from '@/lib/contact-client';
import { trackEvent, captureAttributionParams, type SegmentType } from '@/lib/analytics';

interface FaqItem {
  q: string;
  a: string;
}

type QuoteSegment = 'ke_sme' | 'ngo_me' | 'us_uk';
type CurrencyCode = 'KES' | 'USD' | 'GBP';

interface ScopeOption {
  id: string;
  title: string;
  subtitle: string;
  usdRange: [number, number];
  weeks: string;
}

const SEGMENTS: {
  id: QuoteSegment;
  label: string;
  description: string;
  defaultCurrency: CurrencyCode;
  allowedCurrencies: CurrencyCode[];
}[] = [
  {
    id: 'ke_sme',
    label: 'Kenya / East Africa Business',
    description: 'Websites, custom SaaS, mobile apps, M-Pesa Daraja & KRA eTIMS automation.',
    defaultCurrency: 'KES',
    allowedCurrencies: ['KES', 'USD'],
  },
  {
    id: 'ngo_me',
    label: 'NGO / Donor Program',
    description: 'KoboToolbox / ODK pipelines, beneficiary registries & donor reporting portals.',
    defaultCurrency: 'USD',
    allowedCurrencies: ['USD', 'KES'],
  },
  {
    id: 'us_uk',
    label: 'US / UK Engineering Squad',
    description: 'Dedicated senior engineers or managed full-stack pods working GMT / EST overlap.',
    defaultCurrency: 'USD',
    allowedCurrencies: ['USD', 'GBP'],
  },
];

const SCOPE_OPTIONS: ScopeOption[] = [
  {
    id: 'web-platform',
    title: 'Conversion Website or SME Portal',
    subtitle: 'Next.js marketing site, client login, CMS, or booking workflow',
    usdRange: [950, 2800],
    weeks: '2–5 weeks',
  },
  {
    id: 'mpesa-etims',
    title: 'M-Pesa Daraja & KRA eTIMS Sprint',
    subtitle: 'STK Push, C2B/B2C webhooks, automated tax invoicing & reconciliation',
    usdRange: [1200, 3800],
    weeks: '2–4 weeks',
  },
  {
    id: 'custom-saas',
    title: 'Custom Web Application / SaaS MVP',
    subtitle: 'Full-stack React/Next.js + API backend, roles, billing & analytics',
    usdRange: [4500, 14000],
    weeks: '6–12 weeks',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App (iOS & Android)',
    subtitle: 'Flutter/React Native app with offline sync, push alerts & payments',
    usdRange: [5500, 16500],
    weeks: '8–14 weeks',
  },
  {
    id: 'ngo-me',
    title: 'NGO M&E System (30-Day Core)',
    subtitle: 'Kobo/ODK ingestion, beneficiary tracking, RBAC & donor dashboards',
    usdRange: [3800, 11500],
    weeks: '4–8 weeks',
  },
  {
    id: 'dedicated-squad',
    title: 'Dedicated Engineering Pod (Monthly)',
    subtitle: 'Senior React, Node/Python, or Flutter developers in your Slack/Jira',
    usdRange: [3500, 9500],
    weeks: 'Monthly retainer',
  },
];

const INTEGRATIONS = [
  'M-Pesa Daraja (STK / C2B / B2C)',
  'KRA eTIMS Tax API',
  'KoboToolbox / ODK Central',
  'DHIS2 / PowerBI / Metabase',
  'Stripe / Paystack Cards',
  'WhatsApp Business / SMS Alerts',
];

const TIMELINES = [
  'Urgent (< 30 days)',
  '1–3 months',
  '3–6 months',
  'Flexible / RFP Planning',
];

function formatEstimate(
  usdRange: [number, number],
  extraCount: number,
  currency: CurrencyCode,
  segment: QuoteSegment
): string {
  const uplift = 1 + extraCount * 0.14;
  const urgencyMin = Math.round(usdRange[0] * uplift);
  const urgencyMax = Math.round(usdRange[1] * uplift);

  if (currency === 'KES' && segment !== 'us_uk') {
    const minKes = Math.round((urgencyMin * 129) / 5000) * 5000;
    const maxKes = Math.round((urgencyMax * 129) / 5000) * 5000;
    return `KSh ${minKes.toLocaleString('en-US')} – KSh ${maxKes.toLocaleString('en-US')}`;
  }

  if (currency === 'GBP') {
    const minGbp = Math.round((urgencyMin * 0.79) / 100) * 100;
    const maxGbp = Math.round((urgencyMax * 0.79) / 100) * 100;
    return `£${minGbp.toLocaleString('en-US')} – £${maxGbp.toLocaleString('en-US')}`;
  }

  const minUsd = Math.round(urgencyMin / 100) * 100;
  const maxUsd = Math.round(urgencyMax / 100) * 100;
  return `$${minUsd.toLocaleString('en-US')} – $${maxUsd.toLocaleString('en-US')}`;
}

export default function QuoteEstimatorClient({ faqs }: { faqs: FaqItem[] }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [segment, setSegment] = useState<QuoteSegment>('ke_sme');
  const [scopeId, setScopeId] = useState<string>('custom-saas');
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>('KES');
  const [timeline, setTimeline] = useState<string>('1–3 months');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [briefUrl, setBriefUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [requestNda, setRequestNda] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const regionParam = (params.get('region') || params.get('segment') || '').toLowerCase();
      const serviceParam = (params.get('service') || params.get('offer') || '').toLowerCase();

      if (regionParam === 'us' || regionParam === 'uk' || regionParam === 'us_uk') {
        setSegment('us_uk');
        setCurrency(regionParam === 'uk' ? 'GBP' : 'USD');
        setScopeId('dedicated-squad');
      } else if (regionParam === 'ngo' || regionParam === 'ngo_me' || serviceParam.includes('me')) {
        setSegment('ngo_me');
        setCurrency('USD');
        setScopeId('ngo-me');
      }

      if (serviceParam.includes('mpesa') || serviceParam.includes('etims')) {
        setScopeId('mpesa-etims');
        setSelectedIntegrations(['M-Pesa Daraja (STK / C2B / B2C)']);
      } else if (serviceParam.includes('mobile')) {
        setScopeId('mobile-app');
      } else if (serviceParam.includes('web')) {
        setScopeId('web-platform');
      } else if (serviceParam.includes('hire') || serviceParam.includes('squad')) {
        setSegment('us_uk');
        setCurrency('USD');
        setScopeId('dedicated-squad');
      }
    } catch {
      // Ignore query errors
    }
  }, []);

  const currentSegmentConfig = SEGMENTS.find((s) => s.id === segment) || SEGMENTS[0];
  const currentScope = SCOPE_OPTIONS.find((s) => s.id === scopeId) || SCOPE_OPTIONS[0];
  const safeCurrency: CurrencyCode = currentSegmentConfig.allowedCurrencies.includes(currency)
    ? currency
    : currentSegmentConfig.defaultCurrency;

  const estimatedBand = formatEstimate(
    currentScope.usdRange,
    selectedIntegrations.length,
    safeCurrency,
    segment
  );

  const handleSelectSegment = (nextSegment: QuoteSegment) => {
    setSegment(nextSegment);
    const config = SEGMENTS.find((s) => s.id === nextSegment);
    if (config && !config.allowedCurrencies.includes(currency)) {
      setCurrency(config.defaultCurrency);
    }
    if (nextSegment === 'ngo_me' && scopeId === 'web-platform') {
      setScopeId('ngo-me');
    } else if (nextSegment === 'us_uk' && scopeId === 'web-platform') {
      setScopeId('dedicated-squad');
    }
  };

  const toggleIntegration = (item: string) => {
    setSelectedIntegrations((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and work email.');
      return;
    }

    setSubmitting(true);
    setError('');

    const attribution = captureAttributionParams();
    const compiledMessage = [
      `[Quote Estimator Submission]`,
      `Selected Scope: ${currentScope.title} (${currentScope.weeks})`,
      `Estimated Range Displayed: ${estimatedBand}`,
      `Integrations: ${selectedIntegrations.length ? selectedIntegrations.join(', ') : 'None selected'}`,
      `Mutual NDA First: ${requestNda ? 'Yes' : 'No'}`,
      briefUrl.trim() ? `Brief / TOR Link: ${briefUrl.trim()}` : '',
      notes.trim() ? `Project Details: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const res = await submitContactInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim() || undefined,
      company: company.trim() || undefined,
      service: currentScope.title,
      budget: estimatedBand,
      currency: safeCurrency,
      segment,
      timeline,
      message: compiledMessage,
      website_url: honeypot,
      ...attribution,
    });

    setSubmitting(false);

    if (res.ok) {
      setSubmitted(true);
      trackEvent('generate_lead', {
        lead_source: 'quote_estimator',
        segment: segment as SegmentType,
        currency: safeCurrency,
        service: currentScope.id,
        budget_band: estimatedBand,
        nda_requested: requestNda,
        source_page: '/get-a-quote',
      });
    } else {
      setError(res.error || 'Could not submit your quote request. Please email hello@bitworkske.com.');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      {/* Obsidian Studio Hero */}
      <section className="pt-28 sm:pt-32 pb-24 sm:pb-28 bg-[#040914] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] rounded-full bg-[#0047AB]/25 blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#00C896]/12 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200 mb-5">
              <Layers className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              <span>Interactive 2-Minute Engineering Estimator</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] mb-4">
              Get a scoped software quote{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00C896] to-[#E5A83B]">
                in 24 hours
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Configure your buyer profile, core architecture scope, and billing currency (KES, USD, or GBP) for an immediate planning range and a written milestone proposal.
            </p>
          </div>
        </div>
      </section>

      {/* Overlapping Scoping Workbench + Live Dark Proposal Pass */}
      <section className="-mt-14 pb-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-[0_24px_60px_-22px_rgba(4,9,20,0.2)] p-6 sm:p-9">
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#00C896]/15 text-[#008f6b] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">Quote Request Received</h2>
                <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#071124]">{name}</strong>. Our engineering team has logged your scope for{' '}
                  <strong className="text-[#071124]">{currentScope.title}</strong> ({estimatedBand}) and will send a written proposal to{' '}
                  <strong className="text-[#071124]">{email}</strong> within 24 business hours.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-3">
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071124] text-white text-xs font-bold hover:bg-[#0047AB] transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" /> Book 15-Min Walkthrough
                  </Link>
                  <a
                    href="https://wa.me/254707615535"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('whatsapp_click', {
                        location: 'quote_confirmation',
                        segment: segment as SegmentType,
                      })
                    }
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366]/15 text-[#128C7E] text-xs font-bold hover:bg-[#25D366]/25 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> Express WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div>
                {/* Connected Step Progress Rail */}
                <div className="grid grid-cols-4 border-b border-slate-200 mb-7">
                  {[
                    { num: 1, label: '01 Profile' },
                    { num: 2, label: '02 Scope' },
                    { num: 3, label: '03 Budget' },
                    { num: 4, label: '04 Brief' },
                  ].map((item) => {
                    const active = step === item.num;
                    const done = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
                        className={`relative pb-3.5 text-left sm:text-center text-xs font-bold transition-colors cursor-pointer ${
                          active ? 'text-[#071124]' : done ? 'text-[#0047AB]' : 'text-slate-400 hover:text-slate-700'
                        }`}
                      >
                        <span className="font-mono">{item.label}</span>
                        {active && (
                          <motion.span
                            layoutId="quote-step-bar"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0047AB] to-[#00C896]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Step 1: Buyer Segment */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
                        Choose your organization profile
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Currency options, tax compliance rails, and timezone coverage automatically adapt to your segment.
                      </p>
                    </div>
                    <div className="grid gap-3">
                      {SEGMENTS.map((seg) => {
                        const selected = segment === seg.id;
                        return (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => handleSelectSegment(seg.id)}
                            className={`p-5 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                              selected
                                ? 'border-[#071124] bg-[#071124] text-white shadow-md'
                                : 'border-slate-200 hover:border-slate-300 bg-[#FAFBFD]'
                            }`}
                          >
                            <Globe2
                              className={`w-5 h-5 mt-0.5 shrink-0 ${selected ? 'text-[#00C896]' : 'text-[#0047AB]'}`}
                              aria-hidden="true"
                            />
                            <div>
                              <div className="font-bold text-base">{seg.label}</div>
                              <div className={`text-xs sm:text-sm mt-0.5 ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                                {seg.description}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#071124] text-white text-xs font-bold hover:bg-[#0047AB] transition-colors cursor-pointer"
                      >
                        Next: Select Solution Scope <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Scope & Integrations */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
                        Solution scope &amp; core integrations
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Choose your primary deliverable and toggle any required payment, tax, or M&amp;E integrations.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      {SCOPE_OPTIONS.map((opt) => {
                        const selected = scopeId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setScopeId(opt.id)}
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                              selected
                                ? 'border-[#071124] bg-[#071124] text-white shadow-sm'
                                : 'border-slate-200 hover:border-slate-300 bg-[#FAFBFD]'
                            }`}
                          >
                            <div className="font-bold text-sm">{opt.title}</div>
                            <div className={`text-xs mt-1 ${selected ? 'text-slate-300' : 'text-slate-600'}`}>
                              {opt.subtitle}
                            </div>
                            <div className={`text-[11px] font-mono mt-2.5 ${selected ? 'text-[#00C896]' : 'text-[#0047AB]'}`}>
                              Delivery: {opt.weeks}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                        Required Integrations (Optional)
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {INTEGRATIONS.map((item) => {
                          const active = selectedIntegrations.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleIntegration(item)}
                              aria-pressed={active}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#0047AB] text-white border-[#0047AB]'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#0047AB]'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#071124] text-white text-xs font-bold hover:bg-[#0047AB] cursor-pointer"
                      >
                        Next: Currency &amp; Timeline <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Preferred Currency & Target Window */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
                        Billing currency &amp; launch window
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Select preferred invoicing currency ({currentSegmentConfig.allowedCurrencies.join(' or ')}) and target timeline.
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                        Preferred Currency
                      </p>
                      <div className="inline-flex gap-2">
                        {currentSegmentConfig.allowedCurrencies.map((cur) => (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => setCurrency(cur)}
                            className={`px-6 py-2.5 rounded-full font-bold text-xs border transition-all cursor-pointer ${
                              safeCurrency === cur
                                ? 'bg-[#071124] text-white border-[#071124]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-[#071124]'
                            }`}
                          >
                            {cur}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                        Target Launch Window
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {TIMELINES.map((win) => (
                          <button
                            key={win}
                            type="button"
                            onClick={() => setTimeline(win)}
                            className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold text-left transition-all cursor-pointer ${
                              timeline === win
                                ? 'border-[#071124] bg-[#071124] text-white'
                                : 'border-slate-200 text-slate-700 hover:border-slate-300 bg-[#FAFBFD]'
                            }`}
                          >
                            {win}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-[#050C1B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-[#00C896]">
                          Instant Estimated Band ({safeCurrency})
                        </span>
                        <div className="text-2xl font-extrabold text-[#E5A83B] mt-0.5">{estimatedBand}</div>
                      </div>
                      <span className="text-xs font-mono text-slate-300">Timeline: {currentScope.weeks}</span>
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#071124] text-white text-xs font-bold hover:bg-[#0047AB] cursor-pointer"
                      >
                        Next: Send Formal Proposal <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact & NDA */}
                {step === 4 && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight">
                        Where should we send your proposal?
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Scoped estimate: <strong className="text-[#071124]">{estimatedBand}</strong> ({safeCurrency}) · Architect reply within 24 hours.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label htmlFor="quote-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Phone / WhatsApp (Optional)
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+254 / +44 / +1..."
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label htmlFor="quote-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Organization / Business Name
                        </label>
                        <input
                          id="quote-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company or NGO name"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="quote-brief" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        RFP / TOR / Specification Document Link (Optional)
                      </label>
                      <input
                        id="quote-brief"
                        type="url"
                        value={briefUrl}
                        onChange={(e) => setBriefUrl(e.target.value)}
                        placeholder="https://drive.google.com/... or Notion link"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Additional Scope Notes
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="User workflows, expected traffic, donor reporting cadence, or legacy constraints..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                      />
                    </div>

                    <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAFBFD] border border-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requestNda}
                        onChange={(e) => setRequestNda(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0047AB] focus:ring-[#0047AB]"
                      />
                      <span className="text-xs sm:text-sm text-slate-700">
                        <strong className="font-bold text-[#071124]">Send Mutual NDA First</strong> — execute confidentiality agreements before reviewing specs or RFPs.
                      </span>
                    </label>

                    <input
                      type="text"
                      name="website_url"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />

                    {error && (
                      <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700" role="alert">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#071124] to-[#0047AB] hover:brightness-110 disabled:opacity-60 text-white font-bold text-xs shadow-lg transition-all cursor-pointer"
                      >
                        <span>{submitting ? 'Submitting Quote Request...' : 'Submit Quote Request'}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right 4 cols: Floating Obsidian Live Proposal Pass */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] p-7 shadow-[0_28px_70px_-20px_rgba(4,9,20,0.45)] space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.1] pb-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#00C896]">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Live Proposal Pass
                </span>
                <span className="text-[11px] font-mono text-slate-400">{safeCurrency}</span>
              </div>

              <div>
                <div className="text-[10px] font-mono uppercase text-slate-400">Estimated Investment</div>
                <div className="text-2xl font-extrabold text-[#E5A83B] tracking-tight mt-0.5">
                  {estimatedBand}
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/[0.08] text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Segment</span>
                  <span className="font-semibold text-white text-right">{currentSegmentConfig.label}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Primary Build</span>
                  <span className="font-semibold text-white text-right">{currentScope.title}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Window</span>
                  <span className="font-semibold text-white text-right">{timeline}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400">Integrations</span>
                  <span className="font-mono text-[#00C896] text-right">
                    {selectedIntegrations.length} added
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.1]">
                <Link
                  href="/book-a-call"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.14] text-white text-xs font-bold transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" /> Book Call Directly
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-[#071124]">24-Hour Architect Turnaround</h2>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Reviewed by an engineering lead under Kenya ODPC-aligned data practices—we never share client briefs.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs pt-2 border-t border-slate-100">
                <Lock className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
                <Link href="/privacy" className="text-[#0047AB] font-semibold hover:underline">
                  Privacy &amp; ODPC Protection →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQs */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight mb-8">
            Quote &amp; procurement FAQs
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
