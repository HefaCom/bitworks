'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  Globe,
  FileText,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import { submitContactInquiry } from '@/lib/contact-client';
import { trackEvent, captureAttributionParams, type SegmentType } from '@/lib/analytics';

interface FaqItem {
  q: string;
  a: string;
}

type BookingSegment = 'us_uk' | 'ke_sme' | 'ngo_me';
type TimezoneKey = 'EAT' | 'GMT' | 'EST';
type CallLength = '15min' | '30min';

const SEGMENT_LABELS: Record<BookingSegment, { label: string; currency: string; hint: string }> = {
  us_uk: {
    label: 'US/UK Engineering Squad',
    currency: 'USD',
    hint: 'Dedicated senior developers & full-stack delivery pods (billed in USD/GBP)',
  },
  ke_sme: {
    label: 'Kenya Software / M-Pesa / eTIMS',
    currency: 'KES',
    hint: 'Custom web platforms, mobile apps, Daraja & KRA eTIMS systems (KES/USD)',
  },
  ngo_me: {
    label: 'NGO & M&E System',
    currency: 'USD',
    hint: 'Donor-ready Kobo/ODK pipelines, beneficiary registries & grant dashboards',
  },
};

const TIMEZONE_SLOTS: Record<TimezoneKey, { label: string; hours: string; slots: string[] }> = {
  EAT: {
    label: 'EAT (Nairobi, UTC+3)',
    hours: 'Mon–Fri, 08:30–18:00 EAT',
    slots: ['09:30 EAT', '11:30 EAT', '14:30 EAT', '16:30 EAT'],
  },
  GMT: {
    label: 'GMT/BST (London)',
    hours: 'Mon–Fri, 07:00–16:00 GMT',
    slots: ['08:00 GMT', '10:30 GMT', '13:30 GMT', '15:00 GMT'],
  },
  EST: {
    label: 'EST/PST (US Remote)',
    hours: 'Mon–Fri, 08:00–12:30 EST',
    slots: ['08:30 EST', '09:30 EST', '10:30 EST', '11:30 EST'],
  },
};

const CAL_EMBED_BASE =
  typeof process !== 'undefined' ? (process.env.NEXT_PUBLIC_CAL_LINK || '').trim() : '';

function getUpcomingBusinessDates(): { value: string; label: string }[] {
  const dates: { value: string; label: string }[] = [];
  const d = new Date();
  let guard = 0;
  while (dates.length < 5 && guard < 14) {
    d.setDate(d.getDate() + 1);
    guard += 1;
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      const iso = d.toISOString().split('T')[0];
      const formatted = d.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      dates.push({ value: iso, label: formatted });
    }
  }
  return dates;
}

export default function BookCallClient({ faqs }: { faqs: FaqItem[] }) {
  const businessDates = getUpcomingBusinessDates();
  const [segment, setSegment] = useState<BookingSegment>('ke_sme');
  const [timezone, setTimezone] = useState<TimezoneKey>('EAT');
  const [callLength, setCallLength] = useState<CallLength>('30min');
  const [selectedDate, setSelectedDate] = useState<string>(businessDates[0]?.value || 'Next business day');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIMEZONE_SLOTS.EAT.slots[1]);
  const [requestNda, setRequestNda] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const hasExternalCal = CAL_EMBED_BASE.startsWith('http://') || CAL_EMBED_BASE.startsWith('https://');

  const handleSegmentChange = (next: BookingSegment) => {
    setSegment(next);
    if (next === 'us_uk' && timezone === 'EAT') {
      setTimezone('GMT');
      setSelectedSlot(TIMEZONE_SLOTS.GMT.slots[1]);
    }
  };

  const handleTimezoneChange = (next: TimezoneKey) => {
    setTimezone(next);
    setSelectedSlot(TIMEZONE_SLOTS[next].slots[1] || TIMEZONE_SLOTS[next].slots[0]);
  };

  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and work email address.');
      return;
    }

    setSubmitting(true);
    setError('');

    trackEvent('book_call_click', {
      segment: segment as SegmentType,
      call_length: callLength,
      timezone,
      source_page: '/book-a-call',
    });

    const attribution = captureAttributionParams();
    const callSummary = [
      `[Discovery Call Booking Request]`,
      `Call Length: ${callLength === '15min' ? '15-min Rapid Fit Check' : '30-min Architecture & Budget Review'}`,
      `Preferred Date & Time: ${selectedDate} at ${selectedSlot} (${timezone})`,
      `Mutual NDA Before Call: ${requestNda ? 'Yes - Send NDA first' : 'No'}`,
      notes.trim() ? `Agenda / Scope Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const res = await submitContactInquiry({
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      service: `Discovery Call (${SEGMENT_LABELS[segment].label})`,
      budget: callLength === '15min' ? '15-min Rapid Fit Check' : '30-min Architecture Review',
      currency: SEGMENT_LABELS[segment].currency,
      segment,
      timeline: `${selectedDate} ${selectedSlot} (${timezone})`,
      message: callSummary,
      website_url: honeypot,
      ...attribution,
    });

    setSubmitting(false);

    if (res.ok) {
      setConfirmed(true);
      trackEvent('schedule_confirmed', {
        segment: segment as SegmentType,
        call_length: callLength,
        timezone,
        nda_requested: requestNda,
        source_page: '/book-a-call',
      });
    } else {
      setError(res.error || 'Unable to confirm slot right now. Please email hello@bitworkske.com.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-[#1C1C1C]">
      <Navigation />

      {/* Compact Conversion Hero */}
      <section className="pt-28 pb-12 bg-gradient-to-br from-[#0F274A] via-[#0A316B] to-[#0047AB] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-[#00C896] border border-white/15 mb-4">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              Direct Principal Engineer Session
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
              Book a 15- or 30-Minute Software Discovery Call
            </h1>
            <p className="text-lg text-blue-100 leading-relaxed mb-6">
              Speak directly with our Principal Architect &amp; Delivery Lead—zero scripted sales pitches.
              Review technical architecture, M-Pesa/eTIMS integration, NGO M&amp;E scope, or dedicated squad availability.
            </p>

            {/* Segment Selector Pills */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Select your project focus
              </p>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Select project focus">
                {(Object.keys(SEGMENT_LABELS) as BookingSegment[]).map((key) => {
                  const active = segment === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSegmentChange(key)}
                      aria-pressed={active}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                        active
                          ? 'bg-[#00C896] text-[#0F274A] border-[#00C896] shadow-md'
                          : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                      }`}
                    >
                      {SEGMENT_LABELS[key].label}
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-blue-100/90 pt-1">{SEGMENT_LABELS[segment].hint}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Booking Console + What Happens on the Call */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Interactive Scheduler */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
            {hasExternalCal ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-xl font-bold text-[#1C1C1C]">Live Engineering Calendar</h2>
                    <p className="text-sm text-slate-600">Select your preferred slot below (timezone auto-detected).</p>
                  </div>
                  <a
                    href={CAL_EMBED_BASE}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('book_call_click', {
                        segment: segment as SegmentType,
                        location: 'external_cal_link',
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0047AB] hover:underline"
                  >
                    Open in new tab <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <iframe
                    src={CAL_EMBED_BASE}
                    title="BitWorks Technical Discovery Calendar"
                    className="w-full h-[640px] border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : confirmed ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#00C896]/15 text-[#008f6b] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-bold text-[#1C1C1C]">Calendar Slot Request Confirmed</h2>
                <p className="text-slate-600 max-w-md mx-auto">
                  We have reserved your preferred window for{' '}
                  <strong className="text-[#1C1C1C]">
                    {selectedDate} at {selectedSlot} ({timezone})
                  </strong>
                  . Our Solutions Architect will send a Google Meet calendar invite to{' '}
                  <strong className="text-[#1C1C1C]">{email}</strong> within 2 business hours.
                </p>
                {requestNda && (
                  <p className="text-sm text-[#0047AB] bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5 inline-block">
                    Mutual NDA queued: you will receive our pre-signed NDA prior to the meeting.
                  </p>
                )}
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0047AB] text-white font-semibold hover:bg-[#003A8A] transition-colors"
                  >
                    Also Generate Instant Estimate <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Modify Time Slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-xl font-bold text-[#1C1C1C]">Select Call Length &amp; Timezone</h2>
                    <p className="text-sm text-slate-600">Free 100% technical scoping session—zero obligation.</p>
                  </div>
                  <div className="inline-flex rounded-lg bg-slate-100 p-1">
                    {(['15min', '30min'] as CallLength[]).map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() => setCallLength(len)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                          callLength === len
                            ? 'bg-white text-[#0047AB] shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {len === '15min' ? '15-min Fit Check' : '30-min Architecture Review'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timezone Tabs */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    1. Choose Your Timezone Window
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(Object.keys(TIMEZONE_SLOTS) as TimezoneKey[]).map((tz) => (
                      <button
                        key={tz}
                        type="button"
                        onClick={() => handleTimezoneChange(tz)}
                        className={`p-3 rounded-xl border text-left transition-all ${
                          timezone === tz
                            ? 'border-[#0047AB] bg-blue-50/70 ring-1 ring-[#0047AB]'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-sm font-bold text-[#1C1C1C]">
                          <Globe className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
                          {TIMEZONE_SLOTS[tz].label}
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">{TIMEZONE_SLOTS[tz].hours}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date + Slot Selection */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-date" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      2. Preferred Business Day
                    </label>
                    <select
                      id="booking-date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    >
                      {businessDates.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label} ({d.value})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      3. Available {timezone} Slot
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {TIMEZONE_SLOTS[timezone].slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                            selectedSlot === slot
                              ? 'bg-[#0047AB] text-white border-[#0047AB]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#0047AB]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="call-name" className="block text-sm font-semibold text-slate-700 mb-1">
                      Your Name *
                    </label>
                    <input
                      id="call-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Wanjiku / David Smith"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    />
                  </div>
                  <div>
                    <label htmlFor="call-email" className="block text-sm font-semibold text-slate-700 mb-1">
                      Work Email (Calendar Invite) *
                    </label>
                    <input
                      id="call-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organization.org"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="call-company" className="block text-sm font-semibold text-slate-700 mb-1">
                    Company or Organization
                  </label>
                  <input
                    id="call-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Optional organization or startup name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                  />
                </div>

                <div>
                  <label htmlFor="call-notes" className="block text-sm font-semibold text-slate-700 mb-1">
                    What would you like to cover? (Optional)
                  </label>
                  <textarea
                    id="call-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., M-Pesa Daraja + KRA eTIMS integration, NGO KoboToolbox M&E portal, or hiring a React/Node squad..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                  />
                </div>

                {/* Mutual NDA Toggle */}
                <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requestNda}
                    onChange={(e) => setRequestNda(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0047AB] focus:ring-[#0047AB]"
                  />
                  <span className="text-sm text-slate-700">
                    <strong className="font-semibold text-[#1C1C1C]">Send Mutual NDA First</strong> — check this if you would like our pre-signed mutual NDA before sharing architecture specs or an RFP TOR.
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

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0047AB] hover:bg-[#003A8A] disabled:opacity-60 text-white font-bold text-base shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {submitting ? 'Confirming Calendar Request...' : 'Confirm Calendar Slot'}
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* Right 5 cols: What Happens + Proof + Async Alternative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h2 className="text-lg font-bold text-[#1C1C1C] mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#0047AB]" aria-hidden="true" />
                What Happens on the Call
              </h2>
              <ol className="space-y-4">
                <li className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-[#0047AB] font-bold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <h3 className="font-semibold text-sm text-[#1C1C1C]">Workflow &amp; Integration Clarification</h3>
                    <p className="text-sm text-slate-600">
                      We map your core user flows, compliance gates (ODPC, eTIMS, M-Pesa, donor reporting), and launch deadline.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-[#0047AB] font-bold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <h3 className="font-semibold text-sm text-[#1C1C1C]">Honest Build vs. Buy Architecture Advice</h3>
                    <p className="text-sm text-slate-600">
                      We recommend the leanest reliable stack—avoiding unnecessary licensing or premature microservices.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-[#0047AB] font-bold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <h3 className="font-semibold text-sm text-[#1C1C1C]">Written Estimate &amp; Timeline Within 24 Hours</h3>
                    <p className="text-sm text-slate-600">
                      Leave with a clear milestone plan and fixed or sprint-based quote in KES, USD, or GBP.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="bg-[#0F274A] text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-6 h-6 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-bold">Confidentiality &amp; Engineer-Led Guarantee</h2>
                  <p className="text-sm text-blue-100 mt-1">
                    You meet our Delivery &amp; Architecture leadership directly from Nairobi. Client IP stays 100% yours from day one under ODPC-aligned data practices.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs pt-2 border-t border-white/15">
                <Link href="/about" className="text-[#00C896] hover:underline font-semibold">
                  About Our Team →
                </Link>
                <Link href="/pricing" className="text-blue-100 hover:underline">
                  View Pricing Tiers →
                </Link>
                <Link href="/privacy" className="text-blue-100 hover:underline">
                  Privacy &amp; ODPC Policy →
                </Link>
              </div>
            </div>

            {/* Async Alternative Bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold text-[#1C1C1C] flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#0047AB]" aria-hidden="true" />
                Prefer Async Scoping Without a Meeting?
              </h2>
              <p className="text-sm text-slate-600">
                Use our 2-minute interactive scope wizard to receive an instant budget range and a 24-hour proposal, or message us directly on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1C1C1C] text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                >
                  Get Async Quote Instead <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="https://wa.me/254707615535"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', {
                      location: 'book_call_async_bar',
                      source_page: '/book-a-call',
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366]/15 text-[#128C7E] text-sm font-semibold hover:bg-[#25D366]/25 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Nairobi Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] mb-6">Discovery Call Frequently Asked Questions</h2>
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
