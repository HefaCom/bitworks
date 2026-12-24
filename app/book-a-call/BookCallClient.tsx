'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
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
  ChevronDown,
  Video,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import { submitContactInquiry } from '@/lib/contact-client';
import { trackEvent, captureAttributionParams, type SegmentType } from '@/lib/analytics';
import { BUSINESS_INFO } from '@/lib/business-info';

interface FaqItem {
  q: string;
  a: string;
}

type BookingSegment = 'us_uk' | 'ke_sme' | 'ngo_me';
type TimezoneKey = 'EAT' | 'GMT' | 'EST';
type CallLength = '15min' | '30min';

const SEGMENT_LABELS: Record<BookingSegment, { label: string; currency: string; hint: string }> = {
  us_uk: {
    label: 'US / UK Engineering Squad',
    currency: 'USD',
    hint: 'Senior engineers & full-stack squads overlapping London GMT or US East EST.',
  },
  ke_sme: {
    label: 'Kenya Software / M-Pesa / eTIMS',
    currency: 'KES',
    hint: 'Custom platforms, mobile apps, Daraja webhooks & KRA eTIMS systems (KES/USD).',
  },
  ngo_me: {
    label: 'NGO & M&E System',
    currency: 'USD',
    hint: 'Donor-ready Kobo/ODK pipelines, beneficiary registries & grant reporting.',
  },
};

const TIMEZONE_SLOTS: Record<TimezoneKey, { label: string; hours: string; slots: string[] }> = {
  EAT: {
    label: 'EAT · Nairobi (UTC+3)',
    hours: '08:30–18:00 EAT',
    slots: ['09:30 EAT', '11:30 EAT', '14:30 EAT', '16:30 EAT'],
  },
  GMT: {
    label: 'GMT / BST · London',
    hours: '07:00–16:00 GMT',
    slots: ['08:00 GMT', '10:30 GMT', '13:30 GMT', '15:00 GMT'],
  },
  EST: {
    label: 'EST / PST · US Remote',
    hours: '08:00–12:30 EST',
    slots: ['08:30 EST', '09:30 EST', '10:30 EST', '11:30 EST'],
  },
};

const CAL_LINKS: Record<CallLength, string> = {
  '15min': BUSINESS_INFO.socialProfiles.bookingUrl15Min,
  '30min': BUSINESS_INFO.socialProfiles.bookingUrl30Min,
};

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
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [bookingMode, setBookingMode] = useState<'cal' | 'form'>('cal');
  const activeCalUrl = CAL_LINKS[callLength];
  const activeCalEmbedUrl = `${activeCalUrl}?embed=true`;
  const selectedDateLabel = businessDates.find((b) => b.value === selectedDate)?.label || selectedDate;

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
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      {/* Obsidian Studio Hero */}
      <section className="pt-28 sm:pt-32 pb-24 sm:pb-28 bg-[#040914] text-white relative overflow-hidden border-b border-white/[0.08]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_100%)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#0047AB]/25 blur-[130px]" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#00C896]/12 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-xs font-medium text-slate-200 mb-5">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C896] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C896]" />
              </span>
              <Calendar className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              <span>Direct Principal Engineer Discovery</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] mb-4">
              Book a 15- or 30-minute{' '}
              <span className="text-[#E5A83B]">
                software discovery call
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-7">
              Speak directly with our Principal Architect &amp; Delivery Lead—zero scripted sales pitches. Scope M-Pesa/eTIMS builds, NGO M&amp;E systems, or US/UK developer squads.
            </p>

            {/* Animated Segment Selector Pills */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                Select engineering track
              </p>
              <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl bg-white/[0.04] border border-white/[0.1]" role="group" aria-label="Select project focus">
                {(Object.keys(SEGMENT_LABELS) as BookingSegment[]).map((key) => {
                  const active = segment === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSegmentChange(key)}
                      aria-pressed={active}
                      className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                        active ? 'text-[#040914] font-bold' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="book-segment-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#00C896] to-[#6EE7B7]"
                        />
                      )}
                      <span className="relative z-10">{SEGMENT_LABELS[key].label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-300 pt-1">{SEGMENT_LABELS[segment].hint}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Executive Scheduling Console */}
      <section className="-mt-14 pb-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Scheduler Workbench (Live Cal.com Embed + Async NDA Fallback) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-[0_24px_60px_-22px_rgba(4,9,20,0.2)] p-6 sm:p-9">
            {/* Call Duration & Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
              <div className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200/70">
                {(['15min', '30min'] as CallLength[]).map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => {
                      setCallLength(len);
                      trackEvent('book_call_click', {
                        segment: segment as SegmentType,
                        call_length: len,
                        location: 'duration_toggle',
                        source_page: '/book-a-call',
                      });
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      callLength === len
                        ? 'bg-[#071124] text-white shadow-xs'
                        : 'text-slate-600 hover:text-[#071124]'
                    }`}
                  >
                    {len === '15min' ? '15-min Fit Check' : '30-min Deep Scope'}
                  </button>
                ))}
              </div>

              <div className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200/70">
                <button
                  type="button"
                  onClick={() => setBookingMode('cal')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    bookingMode === 'cal'
                      ? 'bg-[#0047AB] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#071124]'
                  }`}
                >
                  Instant Cal.com Calendar
                </button>
                <button
                  type="button"
                  onClick={() => setBookingMode('form')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    bookingMode === 'form'
                      ? 'bg-[#0047AB] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#071124]'
                  }`}
                >
                  Request Slot / NDA First
                </button>
              </div>
            </div>

            {bookingMode === 'cal' ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#071124]">
                      Live Engineering Calendar ({callLength === '15min' ? '15 min' : '30 min'})
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Pick an available slot directly on our Cal.com schedule (timezone auto-detected).
                    </p>
                  </div>
                  <a
                    href={activeCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('book_call_click', {
                        segment: segment as SegmentType,
                        call_length: callLength,
                        location: 'external_cal_link',
                        source_page: '/book-a-call',
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:underline"
                  >
                    Open Cal.com in new tab <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                  <iframe
                    key={activeCalEmbedUrl}
                    src={activeCalEmbedUrl}
                    title={`BitWorks ${callLength === '15min' ? '15-Minute' : '30-Minute'} Discovery Call Calendar`}
                    className="w-full h-[640px] border-0"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
                  <span>Direct calendar links:</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={CAL_LINKS['15min']}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('book_call_click', {
                          segment: segment as SegmentType,
                          call_length: '15min',
                          location: 'direct_15min_link',
                          source_page: '/book-a-call',
                        })
                      }
                      className="font-semibold text-[#0047AB] hover:underline"
                    >
                      15-Min Quick Scope (cal.com/bitworkske/15min)
                    </a>
                    <a
                      href={CAL_LINKS['30min']}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('book_call_click', {
                          segment: segment as SegmentType,
                          call_length: '30min',
                          location: 'direct_30min_link',
                          source_page: '/book-a-call',
                        })
                      }
                      className="font-semibold text-[#0047AB] hover:underline"
                    >
                      30-Min Architecture Review (cal.com/bitworkske/30min)
                    </a>
                  </div>
                </div>
                <p className="text-xs text-slate-500">
                  Need a mutual NDA executed before choosing a slot? Switch to{' '}
                  <button
                    type="button"
                    onClick={() => setBookingMode('form')}
                    className="text-[#0047AB] font-semibold hover:underline cursor-pointer"
                  >
                    Request Slot / NDA First
                  </button>
                  . Your details are protected under our{' '}
                  <Link href="/privacy" className="text-[#0047AB] hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            ) : confirmed ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#00C896]/15 text-[#008f6b] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">
                  Calendar Slot Request Confirmed
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Reserved preference: <strong className="text-[#071124]">{selectedDateLabel} at {selectedSlot} ({timezone})</strong>. Our Solutions Architect will email a calendar invite to{' '}
                  <strong className="text-[#071124]">{email}</strong> within 1 business day (24 hours).
                </p>
                {requestNda && (
                  <p className="text-xs text-[#0047AB] bg-blue-50 border border-blue-100 rounded-full px-4 py-2 inline-block font-semibold">
                    Mutual NDA queued prior to session start.
                  </p>
                )}
                <div className="pt-4 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/get-a-quote"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#071124] text-white text-xs font-bold hover:bg-[#0047AB] transition-colors"
                  >
                    Generate Instant Estimate <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="px-6 py-3 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Change Time Slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#071124] tracking-tight">
                      Configure Discovery Slot
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">Free 100% engineering session · zero obligation</p>
                  </div>
                  <div className="inline-flex rounded-full bg-slate-100 p-1 border border-slate-200/70">
                    {(['15min', '30min'] as CallLength[]).map((len) => (
                      <button
                        key={len}
                        type="button"
                        onClick={() => setCallLength(len)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          callLength === len
                            ? 'bg-[#071124] text-white shadow-xs'
                            : 'text-slate-600 hover:text-[#071124]'
                        }`}
                      >
                        {len === '15min' ? '15-min Fit Check' : '30-min Deep Scope'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Timezone Selection */}
                <div>
                  <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    01 / Select Timezone Window
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {(Object.keys(TIMEZONE_SLOTS) as TimezoneKey[]).map((tz) => {
                      const active = timezone === tz;
                      return (
                        <button
                          key={tz}
                          type="button"
                          onClick={() => handleTimezoneChange(tz)}
                          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-[#071124] bg-[#071124] text-white shadow-sm'
                              : 'border-slate-200 hover:border-slate-300 bg-[#FAFBFD]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 text-xs font-bold">
                            <Globe className={`w-3.5 h-3.5 ${active ? 'text-[#00C896]' : 'text-[#0047AB]'}`} aria-hidden="true" />
                            <span>{TIMEZONE_SLOTS[tz].label}</span>
                          </div>
                          <div className={`text-[11px] font-mono mt-1 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                            {TIMEZONE_SLOTS[tz].hours}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Day + Slot */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="booking-date" className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      02 / Preferred Business Day
                    </label>
                    <select
                      id="booking-date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    >
                      {businessDates.map((d) => (
                        <option key={d.value} value={d.value}>
                          {d.label} ({d.value})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      03 / {timezone} Slot
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {TIMEZONE_SLOTS[timezone].slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            selectedSlot === slot
                              ? 'bg-[#0047AB] text-white border-[#0047AB] shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#0047AB]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                  <div>
                    <label htmlFor="call-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="call-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Wanjiku / David Smith"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    />
                  </div>
                  <div>
                    <label htmlFor="call-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Work Email (Calendar Invite) *
                    </label>
                    <input
                      id="call-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organization.org"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="call-company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Organization / Company
                    </label>
                    <input
                      id="call-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    />
                  </div>
                  <div>
                    <label htmlFor="call-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Discussion Focus (Optional)
                    </label>
                    <input
                      id="call-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="M-Pesa, eTIMS, Kobo M&E, React squad..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
                    />
                  </div>
                </div>

                {/* NDA Toggle */}
                <label className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAFBFD] border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requestNda}
                    onChange={(e) => setRequestNda(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0047AB] focus:ring-[#0047AB]"
                  />
                  <span className="text-xs sm:text-sm text-slate-700">
                    <strong className="font-bold text-[#071124]">Send Mutual NDA First</strong> — check to receive our pre-signed confidentiality agreement prior to technical review.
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

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#071124] to-[#0047AB] hover:brightness-110 disabled:opacity-60 text-white font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{submitting ? 'Reserving Calendar Slot...' : 'Confirm Calendar Slot'}</span>
                  <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                </button>
                <p className="text-[11px] text-slate-500 text-center">
                  Protected under our{' '}
                  <Link href="/privacy" className="text-[#0047AB] font-semibold hover:underline">
                    Privacy Policy
                  </Link>
                  {' '}· Zero obligation.
                </p>
              </form>
            )}
          </div>

          {/* Right 5 cols: Obsidian Live Meeting Pass + Agenda */}
          <div className="lg:col-span-5 space-y-6">
            {/* Dark Meeting Pass Preview */}
            <div className="rounded-3xl bg-[#050C1B] text-white border border-white/[0.12] p-7 shadow-[0_28px_70px_-20px_rgba(4,9,20,0.45)] space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.1] pb-4">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00C896]">
                  <Video className="w-4 h-4" aria-hidden="true" />
                  <span>SESSION BRIEF // GOOGLE MEET</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  {callLength === '15min' ? '15 MIN' : '30 MIN'}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-2 border-b border-white/[0.06] pb-2.5">
                  <span className="text-slate-400 text-xs">Track</span>
                  <span className="font-semibold text-right text-xs text-white">{SEGMENT_LABELS[segment].label}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-white/[0.06] pb-2.5">
                  <span className="text-slate-400 text-xs">Date &amp; Slot</span>
                  <span className="font-bold text-[#E5A83B] text-xs">{selectedDateLabel} · {selectedSlot}</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-white/[0.06] pb-2.5">
                  <span className="text-slate-400 text-xs">With</span>
                  <span className="font-semibold text-xs text-white">Principal Architect · Nairobi</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-400 text-xs">Pre-Call NDA</span>
                  <span className={`font-mono text-xs ${requestNda ? 'text-[#00C896]' : 'text-slate-400'}`}>
                    {requestNda ? 'MUTUAL NDA QUEUED' : 'OPTIONAL'}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.1] flex flex-wrap gap-4 text-[11px] text-slate-300">
                <Link href="/about" className="text-[#00C896] hover:underline font-semibold">
                  About Our Team →
                </Link>
                <Link href="/pricing" className="hover:text-white">
                  2026 Pricing →
                </Link>
                <Link href="/privacy" className="hover:text-white">
                  ODPC Privacy →
                </Link>
              </div>
            </div>

            {/* 3-Step Agenda (Borderless Hairline List) */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Call Agenda</span>
              </div>
              <div className="divide-y divide-slate-200/70">
                <div className="py-3 flex gap-3.5">
                  <span className="text-xs font-mono font-bold text-[#0047AB] mt-0.5">01</span>
                  <div>
                    <div className="text-sm font-bold text-[#071124]">Workflow &amp; Integration Mapping</div>
                    <p className="text-xs text-slate-600 mt-0.5">Review user roles, Daraja/eTIMS/Kobo requirements, and launch constraints.</p>
                  </div>
                </div>
                <div className="py-3 flex gap-3.5">
                  <span className="text-xs font-mono font-bold text-[#0047AB] mt-0.5">02</span>
                  <div>
                    <div className="text-sm font-bold text-[#071124]">Honest Build vs. Buy Tradeoffs</div>
                    <p className="text-xs text-slate-600 mt-0.5">Cut bloat early with the leanest proven stack for your budget.</p>
                  </div>
                </div>
                <div className="pt-3 flex gap-3.5">
                  <span className="text-xs font-mono font-bold text-[#0047AB] mt-0.5">03</span>
                  <div>
                    <div className="text-sm font-bold text-[#071124]">Written Quote Within 24h</div>
                    <p className="text-xs text-slate-600 mt-0.5">Receive milestone roadmap and clear pricing in KES, USD, or GBP.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Async Alternative Strip */}
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#071124]">
                <FileText className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
                <span>Prefer Async Scoping?</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Generate an instant estimate band without a call or reach our Nairobi engineering desk on WhatsApp.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#071124] text-white text-xs font-semibold hover:bg-[#0047AB] transition-colors"
                >
                  Open Quote Estimator <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <a
                  href="https://wa.me/254707615535"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { location: 'book_call_async_bar', source_page: '/book-a-call' })}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366]/15 text-[#128C7E] text-xs font-semibold hover:bg-[#25D366]/25 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> WhatsApp Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQs */}
      <section className="py-16 bg-white border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight mb-8">
            Discovery call FAQs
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
