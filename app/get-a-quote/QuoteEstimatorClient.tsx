'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Globe2,
  Layers,
  Lock,
  MessageCircle,
  ShieldCheck,
  AlertCircle,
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
    description: 'KoboToolbox / ODK pipelines, beneficiary registries, and donor reporting portals.',
    defaultCurrency: 'USD',
    allowedCurrencies: ['USD', 'KES'],
  },
  {
    id: 'us_uk',
    label: 'US/UK Engineering Squad',
    description: 'Dedicated senior engineers or managed full-stack pods working GMT/EST overlap.',
    defaultCurrency: 'USD',
    allowedCurrencies: ['USD', 'GBP'],
  },
];

const SCOPE_OPTIONS: ScopeOption[] = [
  {
    id: 'web-platform',
    title: 'Conversion Website or SME Web Portal',
    subtitle: 'Next.js marketing site, client login, CMS, or booking workflow',
    usdRange: [950, 2800],
    weeks: '2–5 weeks',
  },
  {
    id: 'mpesa-etims',
    title: 'M-Pesa Daraja & KRA eTIMS Integration',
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
    title: 'Cross-Platform Mobile App (iOS & Android)',
    subtitle: 'Flutter/React Native app with offline sync, push alerts & payments',
    usdRange: [5500, 16500],
    weeks: '8–14 weeks',
  },
  {
    id: 'ngo-me',
    title: 'NGO M&E System & Data Pipeline (30-Day Launch)',
    subtitle: 'Kobo/ODK ingestion, beneficiary tracking, RBAC & donor dashboards',
    usdRange: [3800, 11500],
    weeks: '4–8 weeks',
  },
  {
    id: 'dedicated-squad',
    title: 'Dedicated Developer / Engineering Pod (Monthly)',
    subtitle: 'Senior React, Node/Python, or Flutter engineers embedded in your Slack/Jira',
    usdRange: [3500, 9500],
    weeks: 'Ongoing monthly retainer',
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

function formatEstimate(usdRange: [number, number], extraCount: number, currency: CurrencyCode, segment: QuoteSegment): string {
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

  // Pre-fill from query params like ?service=mpesa, ?offer=me-30d, ?region=us, ?segment=us_uk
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
      } else if (serviceParam.includes('hire') || serviceParam.includes('squad')) {
        setSegment('us_uk');
        setCurrency('USD');
        setScopeId('dedicated-squad');
      }
    } catch {
      // Ignore invalid URL query params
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
    <div className="min-h-screen bg-slate-50 text-[#1C1C1C]">
      <Navigation />

      {/* Header Banner */}
      <section className="pt-28 pb-10 bg-gradient-to-br from-[#0F274A] via-[#0A316B] to-[#0047AB] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-[#00C896] border border-white/15 mb-4">
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            2-Minute Interactive Project Estimator
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-3">
            Get a Scoped Software Quote in 24 Hours
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl">
            Configure your buyer profile, core system scope, and currency (KES, USD, or GBP) to see an instant budget range and receive a written engineering proposal within 24 hours.
          </p>
        </div>
      </section>

      {/* Main 4-Step Wizard + Live Estimate Sidebar */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 cols */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#00C896]/15 text-[#008f6b] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#1C1C1C]">Quote Request Received</h2>
                <p className="text-slate-600 max-w-lg mx-auto">
                  Thank you, <strong className="text-[#1C1C1C]">{name}</strong>. Our Nairobi engineering team has logged your scope for{' '}
                  <strong className="text-[#1C1C1C]">{currentScope.title}</strong> ({estimatedBand}) and will send a structured written proposal to{' '}
                  <strong className="text-[#1C1C1C]">{email}</strong> within 24 business hours.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-3">
                  <Link
                    href="/book-a-call"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0047AB] text-white font-semibold hover:bg-[#003A8A] transition-colors"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" /> Book a 15-Min Walkthrough Slot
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
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366]/15 text-[#128C7E] font-semibold hover:bg-[#25D366]/25 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" /> Express WhatsApp Chat
                  </a>
                </div>
              </div>
            ) : (
              <div>
                {/* Step Indicator */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  {[
                    { num: 1, label: 'Segment' },
                    { num: 2, label: 'Scope' },
                    { num: 3, label: 'Budget & Timeline' },
                    { num: 4, label: 'Contact & NDA' },
                  ].map((item) => {
                    const active = step === item.num;
                    const done = step > item.num;
                    return (
                      <button
                        key={item.num}
                        type="button"
                        onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
                        className="flex items-center gap-2 text-left"
                      >
                        <span
                          className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition-colors ${
                            active
                              ? 'bg-[#0047AB] text-white'
                              : done
                                ? 'bg-[#00C896] text-[#0F274A]'
                                : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`hidden sm:inline text-xs font-semibold ${
                            active ? 'text-[#0047AB]' : 'text-slate-600'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Step 1: Buyer Segment */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-xl font-bold text-[#1C1C1C]">Step 1: Choose Your Buyer Segment</h2>
                      <p className="text-sm text-slate-600 mt-1">
                        We automatically align pricing currency, compliance standards, and engineering overlap to your organization.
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
                            className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                              selected
                                ? 'border-[#0047AB] bg-blue-50/70 ring-1 ring-[#0047AB]'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <Globe2 className="w-5 h-5 text-[#0047AB] mt-0.5 shrink-0" aria-hidden="true" />
                            <div>
                              <div className="font-bold text-base text-[#1C1C1C]">{seg.label}</div>
                              <div className="text-sm text-slate-600 mt-0.5">{seg.description}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0047AB] text-white font-semibold hover:bg-[#003A8A] transition-colors"
                      >
                        Next: Select Solution Scope <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Scope & Integrations */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-[#1C1C1C]">Step 2: Solution Scope &amp; Core Integrations</h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Select the primary build type plus any required payment, tax, or data integrations.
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
                            className={`p-4 rounded-xl border text-left transition-all ${
                              selected
                                ? 'border-[#0047AB] bg-blue-50/70 ring-1 ring-[#0047AB]'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="font-bold text-sm text-[#1C1C1C]">{opt.title}</div>
                            <div className="text-xs text-slate-600 mt-1">{opt.subtitle}</div>
                            <div className="text-xs font-semibold text-[#0047AB] mt-2">Typical delivery: {opt.weeks}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-2">Required Integrations (Optional)</p>
                      <div className="flex flex-wrap gap-2">
                        {INTEGRATIONS.map((item) => {
                          const active = selectedIntegrations.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleIntegration(item)}
                              aria-pressed={active}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                                active
                                  ? 'bg-[#0047AB] text-white border-[#0047AB]'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0047AB]'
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
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0047AB] text-white font-semibold hover:bg-[#003A8A]"
                      >
                        Next: Currency &amp; Timeline <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Preferred Currency & Target Window */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-[#1C1C1C]">Step 3: Billing Currency &amp; Target Launch Window</h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Choose your invoicing currency ({currentSegmentConfig.allowedCurrencies.join(' or ')}) and launch target.
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-2">Preferred Currency</p>
                      <div className="flex gap-3">
                        {currentSegmentConfig.allowedCurrencies.map((cur) => (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => setCurrency(cur)}
                            className={`px-5 py-2.5 rounded-xl font-bold text-sm border transition-all ${
                              safeCurrency === cur
                                ? 'bg-[#0047AB] text-white border-[#0047AB]'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-[#0047AB]'
                            }`}
                          >
                            {cur}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-700 mb-2">Target Launch Window</p>
                      <div className="grid grid-cols-2 gap-3">
                        {TIMELINES.map((win) => (
                          <button
                            key={win}
                            type="button"
                            onClick={() => setTimeline(win)}
                            className={`p-3 rounded-xl border text-sm font-semibold text-left transition-all ${
                              timeline === win
                                ? 'border-[#0047AB] bg-blue-50/70 text-[#0047AB]'
                                : 'border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {win}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-[#00C896] font-semibold">
                          Instant Estimated Range ({safeCurrency})
                        </span>
                        <div className="text-2xl font-bold mt-0.5">{estimatedBand}</div>
                      </div>
                      <span className="text-xs text-slate-300">Typical timeline: {currentScope.weeks}</span>
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0047AB] text-white font-semibold hover:bg-[#003A8A]"
                      >
                        Next: Receive Formal Proposal <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact & NDA */}
                {step === 4 && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="text-xl font-bold text-[#1C1C1C]">Step 4: Where Should We Send Your Proposal?</h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Estimated budget <strong className="text-[#1C1C1C]">{estimatedBand}</strong> ({safeCurrency}) — reply guaranteed within 24 hours.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-name" className="block text-sm font-semibold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label htmlFor="quote-email" className="block text-sm font-semibold text-slate-700 mb-1">
                          Work Email *
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-phone" className="block text-sm font-semibold text-slate-700 mb-1">
                          Phone / WhatsApp (Optional)
                        </label>
                        <input
                          id="quote-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+254 / +44 / +1..."
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                      <div>
                        <label htmlFor="quote-company" className="block text-sm font-semibold text-slate-700 mb-1">
                          Organization / Business Name
                        </label>
                        <input
                          id="quote-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company or NGO name"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="quote-brief" className="block text-sm font-semibold text-slate-700 mb-1">
                        RFP / TOR / Specification Document Link (Optional)
                      </label>
                      <input
                        id="quote-brief"
                        type="url"
                        value={briefUrl}
                        onChange={(e) => setBriefUrl(e.target.value)}
                        placeholder="https://drive.google.com/... or Notion link"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-notes" className="block text-sm font-semibold text-slate-700 mb-1">
                        Additional Scope Notes
                      </label>
                      <textarea
                        id="quote-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Key user roles, expected traffic, donor reporting cadence, or legacy system constraints..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                      />
                    </div>

                    <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requestNda}
                        onChange={(e) => setRequestNda(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0047AB] focus:ring-[#0047AB]"
                      />
                      <span className="text-sm text-slate-700">
                        <strong className="font-semibold text-[#1C1C1C]">Send Mutual NDA First</strong> — we execute confidentiality agreements before reviewing proprietary product or RFP details.
                      </span>
                    </label>

                    {/* Honeypot */}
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
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0047AB] hover:bg-[#003A8A] disabled:opacity-60 text-white font-bold shadow-md transition-all"
                      >
                        {submitting ? 'Submitting Quote Request...' : 'Submit Quote Request'}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Right 4 cols: Live Preview + Trust */}
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0047AB]">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                Live Scope Summary
              </div>
              <div>
                <div className="text-xs text-slate-500">Buyer Segment</div>
                <div className="font-semibold text-sm text-[#1C1C1C]">{currentSegmentConfig.label}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Primary Build</div>
                <div className="font-semibold text-sm text-[#1C1C1C]">{currentScope.title}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Estimated Investment ({safeCurrency})</div>
                <div className="text-xl font-bold text-[#0047AB]">{estimatedBand}</div>
              </div>
              <div>
                <div className="text-xs text-slate-500">Target Delivery Window</div>
                <div className="font-semibold text-sm text-[#1C1C1C]">{timeline}</div>
              </div>
              <div className="pt-3 border-t border-slate-100">
                <Link
                  href="/book-a-call"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#0047AB] text-[#0047AB] text-sm font-semibold hover:bg-blue-50 transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" /> Book Call Directly
                </Link>
              </div>
            </div>

            <div className="bg-[#0F274A] text-white rounded-2xl p-6 space-y-3">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold">24-Hour Engineering Turnaround</h2>
                  <p className="text-xs text-blue-100 mt-1 leading-relaxed">
                    Every estimate is reviewed by an architect. Protected under Kenya ODPC-aligned data practices—we never sell or share client inquiry data.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs pt-2 border-t border-white/15">
                <Lock className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                <Link href="/privacy" className="text-blue-100 hover:underline">
                  Privacy Policy &amp; Data Protection →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] mb-6">Software Quote &amp; Procurement FAQs</h2>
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
