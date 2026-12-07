'use client';

import { useState } from 'react';
import { Download, CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import { trackEvent, type SegmentType } from '@/lib/analytics';

interface LeadMagnetEmailGateProps {
  title: string;
  subtitle: string;
  buttonLabel: string;
  sourcePage: string;
  segment?: SegmentType;
  resourceLabel: string;
  onUnlock?: (email: string) => void;
  variant?: 'obsidian' | 'porcelain';
}

export default function LeadMagnetEmailGate({
  title,
  subtitle,
  buttonLabel,
  sourcePage,
  segment = 'ke_sme',
  resourceLabel,
  onUnlock,
  variant = 'obsidian',
}: LeadMagnetEmailGateProps) {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'unlocked' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMsg('Please enter a valid work or personal email address.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: trimmed,
          source: `${sourcePage} | ${resourceLabel}`,
          segment,
          website_url: honeypot,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok && data?.error) {
        setStatus('error');
        setErrorMsg(data.error);
        return;
      }
      setStatus('unlocked');
      trackEvent('lead_magnet_submit', {
        source_page: sourcePage,
        segment,
        resource: resourceLabel,
      });
      if (onUnlock) {
        onUnlock(trimmed);
      }
    } catch {
      setStatus('error');
      setErrorMsg('Unable to connect right now. Please try again.');
    }
  };

  const isDark = variant === 'obsidian';

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border ${
        isDark
          ? 'bg-[#050C1B] border-white/[0.12] text-white shadow-[0_30px_75px_-20px_rgba(5,12,27,0.5)]'
          : 'bg-white border-slate-200/80 text-[#071124] shadow-sm'
      }`}
    >
      <div
        aria-hidden="true"
        className={`h-px w-full ${
          isDark
            ? 'bg-gradient-to-r from-transparent via-[#00C896]/70 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#0047AB]/45 to-transparent'
        }`}
      />

      <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div
            className={`inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest mb-2 ${
              isDark ? 'text-[#00C896]' : 'text-[#0047AB]'
            }`}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Free Engineering Export</span>
          </div>
          <h3 className={`text-lg sm:text-xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-[#071124]'}`}>
            {title}
          </h3>
          <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            {subtitle}
          </p>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[400px]">
          {status === 'unlocked' ? (
            <div
              className={`p-4 rounded-xl border flex items-center gap-3 text-xs sm:text-sm font-medium ${
                isDark
                  ? 'bg-[#00C896]/10 border-[#00C896]/30 text-[#00C896]'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>
                Unlocked — preparing <strong>{resourceLabel}</strong>. Check your browser download bar or inbox.
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail
                    className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.co.ke"
                    aria-label="Work email address"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm border outline-none transition-colors ${
                      isDark
                        ? 'bg-white/[0.04] border-white/[0.15] text-white placeholder-slate-400 focus:border-[#00C896]'
                        : 'bg-[#FAFBFD] border-slate-200 text-[#071124] placeholder-slate-400 focus:border-[#0047AB]'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={`px-6 py-3 rounded-full font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all whitespace-nowrap cursor-pointer disabled:opacity-60 ${
                    isDark
                      ? 'bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] shadow-[0_10px_24px_-8px_rgba(229,168,59,0.4)]'
                      : 'bg-[#071124] hover:bg-[#0047AB] text-white'
                  }`}
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Preparing...' : buttonLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              {status === 'error' && (
                <p className="text-xs text-rose-500 font-medium">{errorMsg}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
