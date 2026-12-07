'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Layers, ArrowRight } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import { trackEvent } from '@/lib/analytics';

const BASES = [
  { id: 'starter-site', label: 'Small Trade / Portfolio Site (Plumbers, Trades, Portfolios)', minKes: 15000, maxKes: 45000, wks: '5–7 Days' },
  { id: 'corp-site', label: 'Corporate Lead-Gen Website (Next.js)', minKes: 85000, maxKes: 180000, wks: '2–3 Weeks' },
  { id: 'web-portal', label: 'Custom Web Application / Portal', minKes: 380000, maxKes: 950000, wks: '4–7 Weeks' },
  { id: 'mobile-app', label: 'Mobile App (Flutter / React Native iOS + Android)', minKes: 550000, maxKes: 1450000, wks: '5–10 Weeks' },
  { id: 'hybrid', label: 'Hybrid Combined (Web Portal + Mobile App)', minKes: 950000, maxKes: 2200000, wks: '7–14 Weeks' },
] as const;

const ADDONS = [
  { id: 'mpesa', label: 'Safaricom M-Pesa STK + C2B Paybill Integration', kes: 85000 },
  { id: 'etims', label: 'KRA eTIMS Automated Fiscal Signing', kes: 190000 },
  { id: 'offline', label: 'Offline SQLite Field Data Sync', kes: 160000 },
  { id: 'bi', label: 'Custom KPI & Donor Reporting Dashboard', kes: 140000 },
] as const;

export default function AppCostEstimatorClient() {
  const [baseId, setBaseId] = useState<string>('hybrid');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['mpesa']);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    trackEvent('tool_calculation', { tool_name: 'app_cost_estimator', base: baseId });
  };

  const est = useMemo(() => {
    const base = BASES.find((b) => b.id === baseId) || BASES[0];
    const addonTotal = ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce((s, a) => s + a.kes, 0);
    const minKes = base.minKes + addonTotal;
    const maxKes = base.maxKes + addonTotal;
    const minUsd = Math.round(minKes / 130);
    const maxUsd = Math.round(maxKes / 130);
    return { base, minKes, maxKes, minUsd, maxUsd };
  }, [baseId, selectedAddons]);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />
      <StudioPageHero
        breadcrumbs={[{ label: 'Tools', href: '/tools' }, { label: 'Software & App Cost Estimator' }]}
        eyebrow="Budget Planning · Websites, Mobile, Hybrid & Integrations"
        eyebrowIcon={<Layers className="w-3.5 h-3.5 text-[#00C896]" />}
        title="Software, Website & App Cost"
        accentWord="Estimator"
        subtitle="Compare realistic budget bands from KES 15,000 ($150) trade sites through standalone mobile apps and unified Hybrid Web + Mobile platforms."
        primaryCta={{ label: 'Get Formal 24-Hr Quote', href: `/get-a-quote?service=${baseId}` }}
        secondaryCta={{ label: 'Full Pricing Configurator', href: '/pricing' }}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#071124] mb-3">1. Select Core Architecture</h2>
            <div className="space-y-2">
              {BASES.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBaseId(b.id)}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex justify-between items-center gap-2 ${
                    baseId === b.id
                      ? 'bg-[#071124] text-white border-[#071124]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <span>{b.label}</span>
                  <span className="font-mono shrink-0 text-xs opacity-80">From KES {b.minKes.toLocaleString()}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#071124] mb-3">2. Optional Integrations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ADDONS.map((a) => {
                const active = selectedAddons.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggleAddon(a.id)}
                    className={`p-3.5 rounded-xl border text-left text-xs font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-blue-50 border-[#0047AB] text-[#0047AB]'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <div className="font-bold">{a.label}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">+KES {a.kes.toLocaleString()}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-[#040914] text-white p-6 sm:p-8 border border-white/[0.12] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00C896]">Estimated Budget Range</span>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">
                KES {est.minKes.toLocaleString()} – {est.maxKes.toLocaleString()}
              </div>
              <div className="text-sm font-bold text-[#E5A83B] mt-1">
                ~${est.minUsd.toLocaleString()} – ${est.maxUsd.toLocaleString()} USD · {est.base.wks}
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Includes full source code repository ownership, staging verification, and 30-day warranty.
            </p>
          </div>
          <div className="space-y-2.5">
            <Link
              href={`/get-a-quote?service=${baseId}`}
              className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
            >
              <span>Lock Exact Proposal Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="w-full py-3 px-5 rounded-full bg-white/[0.07] border border-white/[0.14] text-white font-semibold text-xs inline-flex items-center justify-center"
            >
              View Full Pricing Sub-Guides
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
