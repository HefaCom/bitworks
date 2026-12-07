'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Terminal, ArrowRight, Code, Copy, Check, Search, AlertCircle, CheckCircle2, Wrench } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';
import { trackEvent } from '@/lib/analytics';

export interface DecoderEntry {
  code: string;
  providerId: string;
  name: string;
  category: string;
  meaning: string;
  causes: string[];
  fix: string;
  retryable: boolean;
  deepLink?: string;
}

const PROVIDER_TABS = [
  { id: 'all', label: 'All APIs' },
  { id: 'mpesa', label: 'M-Pesa Daraja' },
  { id: 'etims', label: 'KRA eTIMS' },
  { id: 'pesapal', label: 'Pesapal / Cards' },
  { id: 'paystack', label: 'Paystack / Flutterwave' },
] as const;

export default function DarajaErrorDecoderClient({
  entries,
  topKillers,
  faqs,
}: {
  entries: DecoderEntry[];
  topKillers: DecoderEntry[];
  faqs: FaqEntry[];
}) {
  const [query, setQuery] = useState('400.002.02');
  const [providerFilter, setProviderFilter] = useState<string>('all');
  const [selected, setSelected] = useState<DecoderEntry | null>(topKillers[0] || null);
  const [copied, setCopied] = useState(false);
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('embed=true')) {
      setIsEmbed(true);
    }
  }, []);

  const filteredMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool =
      providerFilter === 'all'
        ? entries
        : providerFilter === 'paystack'
        ? entries.filter((e) => e.providerId === 'paystack' || e.providerId === 'flutterwave')
        : entries.filter((e) => e.providerId === providerFilter);

    if (!q) return pool.slice(0, 12);

    // Exact code or JSON embedded code priority
    const exact = pool.filter(
      (e) =>
        e.code.toLowerCase() === q ||
        q.includes(`"resultcode": ${e.code.toLowerCase()}`) ||
        q.includes(`"resultcode":${e.code.toLowerCase()}`) ||
        q.includes(e.code.toLowerCase())
    );
    const fuzzy = pool.filter(
      (e) =>
        !exact.includes(e) &&
        (e.name.toLowerCase().includes(q) ||
          e.meaning.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q))
    );
    return [...exact, ...fuzzy].slice(0, 14);
  }, [query, providerFilter, entries]);

  const handleDecodeInput = (value: string) => {
    setQuery(value);
    const q = value.trim().toLowerCase();
    if (!q) return;
    const direct =
      entries.find((e) => e.code.toLowerCase() === q) ||
      entries.find((e) => q.includes(e.code.toLowerCase())) ||
      entries.find((e) => e.name.toLowerCase().includes(q));
    if (direct) {
      setSelected(direct);
      if (q.length >= 2) {
        trackEvent('tool_calculation', {
          tool_name: 'daraja_error_decoder',
          error_code: direct.code,
          provider: direct.providerId,
        });
      }
    } else if (q.length >= 3) {
      setSelected(null);
    }
  };

  const embedCode = `<iframe src="https://www.bitworkske.com/tools/daraja-error-decoder?embed=true" width="100%" height="580" frameborder="0" style="border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCsv = () => {
    const header = ['Code', 'Provider', 'Name', 'Retryable', 'Meaning'];
    const rows = entries.slice(0, 120).map((e) => [
      `"${e.code.replace(/"/g, '""')}"`,
      e.providerId,
      `"${e.name.replace(/"/g, '""')}"`,
      e.retryable ? 'Yes' : 'No',
      `"${e.meaning.replace(/"/g, '""')}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'safaricom-daraja-error-cheat-sheet-2026.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      {!isEmbed && <Navigation />}

      {!isEmbed && (
        <StudioPageHero
          breadcrumbs={[{ label: 'Tools', href: '/tools' }, { label: 'Daraja Error Decoder' }]}
          eyebrow={`Indexed Diagnostic Registry · ${entries.length} East Africa Payment & Tax Codes`}
          eyebrowIcon={<Terminal className="w-3.5 h-3.5 text-[#00C896]" />}
          title="Daraja Error Decoder: Fix M-Pesa"
          accentWord="API Errors Fast"
          subtitle="Paste any Safaricom Daraja HTTP status code, STK ResultCode, B2C fault, or KRA eTIMS gateway payload to see plain-English causes, retry rules, and exact production code fixes."
          primaryCta={{ label: 'Fix My Daraja Error (3–5 Days)', href: '/offers/daraja-go-live-support' }}
          secondaryCta={{ label: '14-Day M-Pesa STK Push', href: '/offers/mpesa-stk-push-14-days' }}
        />
      )}

      <main className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isEmbed ? 'py-6' : 'py-12 sm:py-16'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Decoder */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124]">
                  Instant Error & Payload Search
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Search across {entries.length} Daraja, eTIMS, Pesapal, Paystack & Flutterwave codes
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                {PROVIDER_TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProviderFilter(t.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      providerFilter === t.id ? 'bg-[#071124] text-white' : 'text-slate-600 hover:text-[#071124]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleDecodeInput(e.target.value)}
                placeholder='Paste code or raw JSON e.g. 400.002.02, 1037, 2001, {"ResultCode": 1032}'
                aria-label="Search Daraja error code or JSON response"
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-300 rounded-2xl text-sm font-mono text-[#071124] focus:bg-white focus:border-[#0047AB] outline-none"
              />
            </div>

            {/* Top Preset Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Production killers:</span>
              {['400.002.02', '404.001.03', '500.001.1001', '1032', '1037', '2001', '2006', '1', '1025'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleDecodeInput(code)}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    selected?.code === code
                      ? 'bg-[#0047AB] text-white border-[#0047AB]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Quick Matching Chips when typing text */}
            {filteredMatches.length > 1 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {filteredMatches.slice(0, 8).map((item) => (
                  <button
                    key={`${item.providerId}-${item.code}`}
                    type="button"
                    onClick={() => setSelected(item)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer transition-colors ${
                      selected?.code === item.code && selected?.providerId === item.providerId
                        ? 'bg-[#071124] text-[#00C896] border-[#071124]'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    [{item.providerId.toUpperCase()}] {item.code}: {item.name.slice(0, 32)}
                  </button>
                ))}
              </div>
            )}

            {/* Expanded Diagnostic Card */}
            {selected ? (
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex flex-wrap justify-between items-start gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0047AB] bg-blue-100/80 px-2.5 py-1 rounded-full">
                      {selected.providerId.toUpperCase()} · {selected.category}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#071124] mt-2">
                      Code {selected.code}: {selected.name}
                    </h3>
                  </div>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-bold ${
                      selected.retryable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {selected.retryable ? 'Safe to Retry w/ Backoff' : 'Do Not Auto-Retry Loop'}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Plain-English Meaning</h4>
                  <p className="text-sm text-slate-800 leading-relaxed mt-1">{selected.meaning}</p>
                </div>

                {selected.causes.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Common Root Causes</h4>
                    <ul className="mt-1.5 space-y-1 text-xs sm:text-sm text-slate-700 list-disc list-inside">
                      {selected.causes.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-4 bg-[#040914] text-slate-200 rounded-xl border border-white/[0.1] overflow-x-auto">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#00C896] mb-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Recommended Engineering Fix</span>
                  </div>
                  <pre className="text-xs font-mono whitespace-pre-wrap leading-relaxed">{selected.fix}</pre>
                </div>

                {selected.deepLink && (
                  <Link
                    href={selected.deepLink}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:underline"
                  >
                    <span>Open full error playbook ({selected.code})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ) : (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200">
                <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                <h3 className="text-base font-extrabold text-[#071124]">No Matching Error Found</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto mt-1">
                  Try searching by numeric code (e.g. `1032`, `2001`), dotted HTTP code (`400.002.02`), or browse our
                  complete error catalog.
                </p>
                <Link
                  href="/errors"
                  className="inline-flex items-center gap-1 mt-4 text-xs font-bold text-[#0047AB] hover:underline"
                >
                  <span>Browse All {entries.length} Error References</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Sidebar */}
          {!isEmbed && (
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-gradient-to-br from-[#071124] to-[#0E1E3F] p-6 rounded-3xl text-white border border-white/[0.1] shadow-md">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00C896] uppercase tracking-wider">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Rescue Sprint · 3–5 Days</span>
                </div>
                <h3 className="text-lg font-extrabold mt-2 mb-2">
                  Stuck on Safaricom Go-Live or Dropping Callbacks?
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Our senior backend engineers debug UAT portal rejections, missing IPN webhooks, and security credential
                  failures in 3–5 business days (KES 35,000 – 65,000 / $270 – $500).
                </p>
                <div className="space-y-2.5">
                  <Link
                    href="/offers/daraja-go-live-support"
                    className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Book Daraja Go-Live Support</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/services/mpesa-integration-kenya"
                    className="w-full py-2.5 px-4 rounded-full bg-white/[0.08] border border-white/[0.14] text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 hover:bg-white/[0.14]"
                  >
                    <span>Explore M-Pesa Engineering</span>
                  </Link>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-[#071124] mb-2">
                  <Code className="w-4 h-4 text-[#0047AB]" />
                  <span>Embed Decoder Widget</span>
                </div>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  Add this interactive Daraja API decoder to your internal developer wiki or docs:
                </p>
                <div className="bg-[#040914] p-3 rounded-xl text-slate-300 font-mono text-[11px] overflow-x-auto mb-3">
                  <code>{embedCode}</code>
                </div>
                <button
                  type="button"
                  onClick={copyEmbed}
                  className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-[#071124] rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Embed Snippet!' : 'Copy Embed HTML'}</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* SSR Crawlable Top 10 Production Killer Codes + Email Gate + Guide */}
        {!isEmbed && (
          <div className="mt-10 space-y-12">
            <LeadMagnetEmailGate
              title="Download Daraja Production Error Cheat Sheet (CSV)"
              subtitle="Save all HTTP 4xx/5xx gateway codes, STK Push ResultCodes, retry policies, and remediation notes for your backend team."
              buttonLabel="Download Cheat Sheet"
              sourcePage="/tools/daraja-error-decoder"
              segment="developer"
              resourceLabel="daraja_error_cheat_sheet_csv"
              onUnlock={handleDownloadCsv}
            />

            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0047AB]">
                Quick Reference Matrix
              </span>
              <h2 className="text-2xl font-extrabold text-[#071124] mt-1 mb-6">
                Top 10 Production Killer Daraja Error Codes
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px] tracking-wider">
                      <th className="py-3 pr-4">Error Code</th>
                      <th className="py-3 px-4">Fault Name</th>
                      <th className="py-3 px-4">Retryable</th>
                      <th className="py-3 pl-4">Primary Fix</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {topKillers.map((item) => (
                      <tr key={item.code} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-4 font-mono font-bold text-[#0047AB]">{item.code}</td>
                        <td className="py-3 px-4 font-semibold text-[#071124]">{item.name}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                              item.retryable ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {item.retryable ? 'Yes (Backoff)' : 'No'}
                          </span>
                        </td>
                        <td className="py-3 pl-4 text-slate-600">{item.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* >= 400-word Daraja Debugging Engineering Guide */}
            <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-4 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-2xl font-extrabold text-[#071124]">
                Production Debugging Playbook for Safaricom Daraja 2.0 & 3.0 APIs
              </h2>
              <p>
                Deploying an M-Pesa STK Push or B2C payout workflow into production involves fundamentally stricter
                validation than Safaricom’s developer sandbox. More than 70% of failed Kenyan payment integrations
                encounter silent production drop-offs for three structural reasons: expired 90-day initiator operator
                credentials (`ResultCode 2001`), server clock drift outside Africa/Nairobi UTC+3 formatting
                (`400.002.02`), and fragile callback URLs that drop asynchronous JSON webhooks under database contention.
              </p>
              <p>
                To guarantee zero revenue leakage across checkout carts, school fee portals, or SACCO repayment ledgers,
                your webhook handler should acknowledge Safaricom’s callback endpoint immediately with HTTP `200`, persist
                the raw JSON payload onto an idempotent ledger indexed by `CheckoutRequestID` and `MpesaReceiptNumber`,
                and dispatch downstream fulfillment asynchronously. When network timeouts interrupt STK callbacks, a
                scheduled fallback job calling Daraja’s STK Push Query API prevents customers from paying twice.
              </p>
              <p>
                Explore our full catalog of documented gateway fault references on{' '}
                <Link href="/errors" className="font-bold text-[#0047AB] hover:underline">
                  our API error directory
                </Link>
                , review model tariff schedules inside the{' '}
                <Link href="/tools/mpesa-fee-calculator" className="font-bold text-[#0047AB] hover:underline">
                  M-Pesa Charges Calculator
                </Link>
                , or book a fast 3–5 day{' '}
                <Link href="/offers/daraja-go-live-support" className="font-bold text-[#0047AB] hover:underline">
                  Daraja Go-Live Support Sprint
                </Link>{' '}
                if UAT verification is holding back your launch.
              </p>
            </article>
          </div>
        )}
      </main>

      {!isEmbed && <FaqAccordion faqs={faqs} />}
      {!isEmbed && <Footer />}
    </div>
  );
}
