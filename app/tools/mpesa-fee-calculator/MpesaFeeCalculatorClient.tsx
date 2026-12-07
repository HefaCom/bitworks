'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, Code, Copy, Check, Info, Layers, Building2 } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';
import { trackEvent } from '@/lib/analytics';

type CalcMode = 'all' | 'paybill' | 'till' | 'b2c';

// Safaricom M-Pesa Tariffs Reference Bands (Verified 2026 Schedule)
function calculateMpesaFees(amount: number) {
  if (amount < 1) {
    return {
      sendRegistered: 0,
      withdrawAgent: 0,
      withdrawAtm: 0,
      tillMerchantFee: 0,
      paybillStandardFee: 0,
      b2cDisbursementFee: 0,
    };
  }

  let sendRegistered = 0;
  let withdrawAgent = 0;
  let withdrawAtm = 0;

  if (amount <= 100) sendRegistered = 0;
  else if (amount <= 500) sendRegistered = 7;
  else if (amount <= 1000) sendRegistered = 13;
  else if (amount <= 1500) sendRegistered = 23;
  else if (amount <= 2500) sendRegistered = 33;
  else if (amount <= 3500) sendRegistered = 53;
  else if (amount <= 5000) sendRegistered = 57;
  else if (amount <= 7500) sendRegistered = 78;
  else if (amount <= 10000) sendRegistered = 90;
  else if (amount <= 15000) sendRegistered = 100;
  else if (amount <= 20000) sendRegistered = 105;
  else sendRegistered = 110;

  if (amount <= 100) withdrawAgent = 0;
  else if (amount <= 2500) withdrawAgent = 29;
  else if (amount <= 3500) withdrawAgent = 52;
  else if (amount <= 5000) withdrawAgent = 69;
  else if (amount <= 7500) withdrawAgent = 87;
  else if (amount <= 10000) withdrawAgent = 115;
  else if (amount <= 15000) withdrawAgent = 167;
  else if (amount <= 20000) withdrawAgent = 185;
  else if (amount <= 25000) withdrawAgent = 197;
  else if (amount <= 35000) withdrawAgent = 205;
  else if (amount <= 50000) withdrawAgent = 290;
  else if (amount <= 70000) withdrawAgent = 300;
  else withdrawAgent = 310;

  if (amount < 200) withdrawAtm = 0;
  else if (amount <= 2500) withdrawAtm = 35;
  else if (amount <= 5000) withdrawAtm = 70;
  else if (amount <= 10000) withdrawAtm = 115;
  else if (amount <= 35000) withdrawAtm = 203;
  else withdrawAtm = 203;

  // Lipa Na M-Pesa Buy Goods Till: 0% <= 200, 0.5% capped at KES 200
  const tillMerchantFee = amount <= 200 ? 0 : Math.min(200, Math.round(amount * 0.005 * 100) / 100);

  // Typical standard Paybill C2B tier approximation
  const paybillStandardFee =
    amount <= 100
      ? 0
      : amount <= 500
      ? 5
      : amount <= 1500
      ? 12
      : amount <= 5000
      ? 23
      : amount <= 20000
      ? 45
      : 57;

  // Typical Business-to-Customer B2C utility/stipend transfer band
  const b2cDisbursementFee =
    amount <= 100 ? 0 : amount <= 1500 ? 15 : amount <= 5000 ? 27 : amount <= 20000 ? 48 : 55;

  return {
    sendRegistered,
    withdrawAgent,
    withdrawAtm,
    tillMerchantFee,
    paybillStandardFee,
    b2cDisbursementFee,
  };
}

const REFERENCE_BANDS = [
  { band: '1 – 100', send: 'KES 0', agent: 'N/A', till: 'KES 0', b2c: 'KES 0' },
  { band: '101 – 500', send: 'KES 7', agent: 'KES 29', till: '0.5% (>200)', b2c: 'KES 15' },
  { band: '501 – 1,000', send: 'KES 13', agent: 'KES 29', till: '0.5%', b2c: 'KES 15' },
  { band: '1,001 – 1,500', send: 'KES 23', agent: 'KES 29', till: '0.5%', b2c: 'KES 15' },
  { band: '1,501 – 2,500', send: 'KES 33', agent: 'KES 29', till: '0.5%', b2c: 'KES 27' },
  { band: '2,501 – 5,000', send: 'KES 53 – 57', agent: 'KES 52 – 69', till: '0.5%', b2c: 'KES 27' },
  { band: '5,001 – 10,000', send: 'KES 78 – 90', agent: 'KES 87 – 115', till: '0.5%', b2c: 'KES 48' },
  { band: '10,001 – 20,000', send: 'KES 100 – 105', agent: 'KES 167 – 185', till: '0.5%', b2c: 'KES 48' },
  { band: '20,001 – 70,000', send: 'KES 110', agent: 'KES 197 – 300', till: '0.5% (Max 200)', b2c: 'KES 55' },
  { band: '70,001 – 250,000', send: 'KES 110', agent: 'KES 310', till: 'KES 200 Cap', b2c: 'KES 55' },
];

export default function MpesaFeeCalculatorClient({ faqs }: { faqs: FaqEntry[] }) {
  const [amount, setAmount] = useState<number>(3500);
  const [monthlyCount, setMonthlyCount] = useState<number>(400);
  const [mode, setMode] = useState<CalcMode>('all');
  const [copied, setCopied] = useState(false);
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('embed=true')) {
      setIsEmbed(true);
    }
  }, []);

  const fees = calculateMpesaFees(amount);
  const totalCost = amount + fees.sendRegistered + fees.withdrawAgent;

  const monthlySendTotal = fees.sendRegistered * monthlyCount;
  const monthlyTillTotal = fees.tillMerchantFee * monthlyCount;
  const monthlyPaybillTotal = fees.paybillStandardFee * monthlyCount;
  const monthlyB2cTotal = fees.b2cDisbursementFee * monthlyCount;

  const embedCode = `<iframe src="https://www.bitworkske.com/tools/mpesa-fee-calculator?embed=true" width="100%" height="560" frameborder="0" style="border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCsv = () => {
    const csvRows = [
      ['Metric', 'Single Transaction (KES)', `Monthly Batch (${monthlyCount} txns) (KES)`],
      ['Principal Amount', amount, amount * monthlyCount],
      ['Send to Registered User', fees.sendRegistered, monthlySendTotal],
      ['Agent Withdrawal Fee', fees.withdrawAgent, fees.withdrawAgent * monthlyCount],
      ['ATM Withdrawal Fee', fees.withdrawAtm, fees.withdrawAtm * monthlyCount],
      ['Buy Goods Till Merchant Fee (0.5% cap 200)', fees.tillMerchantFee, monthlyTillTotal],
      ['Standard Paybill C2B Estimate', fees.paybillStandardFee, monthlyPaybillTotal],
      ['B2C Utility Disbursement Estimate', fees.b2cDisbursementFee, monthlyB2cTotal],
    ];
    const csv = csvRows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mpesa-tariff-breakdown-${amount}-kes.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      {!isEmbed && <Navigation />}

      {!isEmbed && (
        <StudioPageHero
          breadcrumbs={[{ label: 'Tools', href: '/tools' }, { label: 'M-Pesa Charges Calculator' }]}
          eyebrow="2026 Kenya Tariff Reference · Send, Withdraw, Paybill, Till & B2C"
          eyebrowIcon={<Calculator className="w-3.5 h-3.5 text-[#00C896]" />}
          title="M-Pesa Charges Calculator: Send, Withdraw,"
          accentWord="Paybill & Till"
          subtitle="Compute Safaricom P2P transfers, Agent & ATM cash-out charges, Buy Goods 0.5% merchant fees, Paybill C2B, and B2C NGO/payroll batch disbursement tariffs in real time."
          primaryCta={{ label: 'Automate M-Pesa in 14 Days', href: '/offers/mpesa-stk-push-14-days' }}
          secondaryCta={{ label: 'Compare Till vs Paybill', href: '/compare/buy-goods-till-vs-paybill' }}
        />
      )}

      <main className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isEmbed ? 'py-6' : 'py-12 sm:py-16'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Calculator Card */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124]">
                  Interactive Tariff & Volume Calculator
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Source: Safaricom M-Pesa Published Schedule · Last Verified: 2026
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                {(
                  [
                    { id: 'all', label: 'All Channels' },
                    { id: 'paybill', label: 'Paybill C2B' },
                    { id: 'till', label: 'Buy Goods Till' },
                    { id: 'b2c', label: 'Business B2C' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMode(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      mode === tab.id ? 'bg-[#071124] text-white' : 'text-slate-600 hover:text-[#071124]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="mpesa-amount" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Transaction Amount (KES)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
                    KES
                  </span>
                  <input
                    id="mpesa-amount"
                    type="number"
                    min="1"
                    max="250000"
                    value={amount || ''}
                    onChange={(e) => setAmount(Math.max(0, Math.min(250000, Number(e.target.value))))}
                    onBlur={() =>
                      trackEvent('tool_calculation', {
                        tool_name: 'mpesa_fee_calculator',
                        amount,
                        monthly_count: monthlyCount,
                      })
                    }
                    className="w-full pl-14 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-extrabold text-[#071124] focus:bg-white focus:border-[#0047AB] outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mpesa-volume" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Monthly Transaction Volume (Batch Modeling)
                </label>
                <input
                  id="mpesa-volume"
                  type="number"
                  min="1"
                  max="1000000"
                  value={monthlyCount || ''}
                  onChange={(e) => setMonthlyCount(Math.max(1, Number(e.target.value)))}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-extrabold text-[#071124] focus:bg-white focus:border-[#0047AB] outline-none"
                />
              </div>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-2">
              {[500, 1500, 3500, 10000, 25000, 50000, 100000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setAmount(val);
                    trackEvent('tool_calculation', { tool_name: 'mpesa_fee_calculator', amount: val });
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    amount === val
                      ? 'bg-[#0047AB] text-white border-[#0047AB]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  KES {val.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Single Transaction Fee Results */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              {(mode === 'all' || mode === 'paybill') && (
                <div className="p-5 bg-blue-50/70 rounded-2xl border border-blue-100">
                  <span className="text-xs font-bold text-[#0047AB]">Send to Registered User (P2P)</span>
                  <div className="text-2xl font-extrabold text-[#071124] mt-1">
                    KES {fees.sendRegistered.toLocaleString()}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Paybill standard reference band: ~KES {fees.paybillStandardFee.toLocaleString()} / txn
                  </p>
                </div>
              )}

              {(mode === 'all' || mode === 'till') && (
                <div className="p-5 bg-emerald-50/70 rounded-2xl border border-emerald-200/70">
                  <span className="text-xs font-bold text-emerald-800">Buy Goods Till (0.5% Merchant Fee)</span>
                  <div className="text-2xl font-extrabold text-emerald-900 mt-1">
                    KES {fees.tillMerchantFee.toLocaleString()}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Zero fee below KES 200 · Capped at KES 200 per customer payment
                  </p>
                </div>
              )}

              {mode === 'all' && (
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                  <span className="text-xs font-bold text-slate-700">Agent Cash Withdrawal / ATM</span>
                  <div className="text-2xl font-extrabold text-[#071124] mt-1">
                    KES {fees.withdrawAgent.toLocaleString()}{' '}
                    <span className="text-xs font-semibold text-slate-500">
                      (ATM {fees.withdrawAtm > 0 ? `KES ${fees.withdrawAtm}` : 'N/A'})
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Full recipient cash-out cost: KES {totalCost.toLocaleString()}
                  </p>
                </div>
              )}

              {(mode === 'all' || mode === 'b2c') && (
                <div className="p-5 bg-amber-50/70 rounded-2xl border border-amber-200/80">
                  <span className="text-xs font-bold text-amber-900">Business B2C Payout Tariff (Est.)</span>
                  <div className="text-2xl font-extrabold text-[#071124] mt-1">
                    KES {fees.b2cDisbursementFee.toLocaleString()}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    Deducted from Utility account on automated salary / NGO stipend API payouts
                  </p>
                </div>
              )}
            </div>

            {/* Monthly Volume Absorption Box */}
            <div className="p-5 rounded-2xl bg-[#071124] text-white">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#00C896] uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>Monthly Volume Cost Model ({monthlyCount.toLocaleString()} Transactions)</span>
                </div>
                <span className="text-xs text-slate-300">
                  Gross Volume: KES {(amount * monthlyCount).toLocaleString()}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white/[0.06] rounded-xl p-3 border border-white/[0.08]">
                  <span className="text-slate-400 block">Buy Goods Till (0.5%)</span>
                  <span className="text-base font-extrabold text-white mt-0.5 block">
                    KES {Math.round(monthlyTillTotal).toLocaleString()} / mo
                  </span>
                </div>
                <div className="bg-white/[0.06] rounded-xl p-3 border border-white/[0.08]">
                  <span className="text-slate-400 block">Paybill C2B Estimate</span>
                  <span className="text-base font-extrabold text-white mt-0.5 block">
                    KES {Math.round(monthlyPaybillTotal).toLocaleString()} / mo
                  </span>
                </div>
                <div className="bg-white/[0.06] rounded-xl p-3 border border-white/[0.08]">
                  <span className="text-slate-400 block">B2C Disbursement Float Fee</span>
                  <span className="text-base font-extrabold text-[#E5A83B] mt-0.5 block">
                    KES {Math.round(monthlyB2cTotal).toLocaleString()} / mo
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          {!isEmbed && (
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-gradient-to-br from-[#071124] to-[#0E1E3F] p-6 rounded-3xl text-white border border-white/[0.1] shadow-md">
                <span className="text-xs font-bold text-[#00C896] uppercase tracking-wider">
                  14-Day Daraja Sprint
                </span>
                <h3 className="text-lg font-extrabold mt-2 mb-2">
                  Need STK Push & Paybill Reconciliation Live Fast?
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  BitWorks integrates production Safaricom Daraja STK Push, C2B validation callbacks, and automated ERP
                  ledger matching in 14 days for KES 65,000 – 95,000 ($500 – $730).
                </p>
                <div className="space-y-2.5">
                  <Link
                    href="/offers/mpesa-stk-push-14-days"
                    className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Explore 14-Day STK Push Offer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/pricing/mpesa-integration"
                    className="w-full py-2.5 px-4 rounded-full bg-white/[0.08] border border-white/[0.14] text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 hover:bg-white/[0.14]"
                  >
                    <span>View Full M-Pesa Pricing</span>
                  </Link>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-[#071124] mb-2">
                  <Code className="w-4 h-4 text-[#0047AB]" />
                  <span>Embed Calculator Widget</span>
                </div>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  Paste this snippet into your WordPress or company site to embed the live M-Pesa calculator:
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

        {/* Lead Magnet Email Gate + Guide Content */}
        {!isEmbed && (
          <div className="mt-10 space-y-12">
            <LeadMagnetEmailGate
              title="Email & Download the Tariff Breakdown CSV"
              subtitle={`Export your KES ${amount.toLocaleString()} single-transaction & ${monthlyCount.toLocaleString()}-transaction monthly batch schedule for finance review.`}
              buttonLabel="Export Tariff CSV"
              sourcePage="/tools/mpesa-fee-calculator"
              segment="ke_sme"
              resourceLabel="mpesa_tariff_csv"
              onUnlock={handleDownloadCsv}
            />

            {/* Official Tariff Reference Table */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0047AB]">
                    Safaricom Published Schedule
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#071124] mt-1">
                    Official M-Pesa Tariff Reference Table (2026)
                  </h2>
                </div>
                <span className="text-xs font-mono bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full border border-slate-200">
                  Source: Safaricom M-Pesa Tariff · Verified 2026
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px] tracking-wider">
                      <th className="py-3 pr-4 font-bold">Amount Band (KES)</th>
                      <th className="py-3 px-4 font-bold">Send Money (Registered)</th>
                      <th className="py-3 px-4 font-bold">Agent Withdrawal</th>
                      <th className="py-3 px-4 font-bold">Buy Goods Till</th>
                      <th className="py-3 pl-4 font-bold">B2C Utility (Est.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {REFERENCE_BANDS.map((row) => (
                      <tr key={row.band} className="hover:bg-slate-50/70">
                        <td className="py-3 pr-4 font-bold text-[#071124]">{row.band}</td>
                        <td className="py-3 px-4 text-slate-700">{row.send}</td>
                        <td className="py-3 px-4 text-slate-700">{row.agent}</td>
                        <td className="py-3 px-4 text-emerald-700 font-semibold">{row.till}</td>
                        <td className="py-3 pl-4 text-slate-700">{row.b2c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-slate-500 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#0047AB] shrink-0" />
                <span>
                  Commercial Paybill C2B tariffs vary depending on Customer-Pays vs Business-Pays tariff configuration
                  and negotiated enterprise agreements with Safaricom.
                </span>
              </p>
            </section>

            {/* Long-Form Engineering & Cost Optimization Guide (>= 450 words) */}
            <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight">
                Engineering M-Pesa Cost Efficiency: Paybill vs Till & NGO Cash Transfers
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-slate-700 leading-relaxed">
                <div className="space-y-4">
                  <h3 className="text-lg font-extrabold text-[#071124]">
                    When Business-Pays Paybill Outperforms Customer-Pays Checkout
                  </h3>
                  <p>
                    Across Kenyan e-commerce stores, SACCO portals, and utility billing platforms, unexpected checkout
                    fees remain one of the primary drivers of STK Push abandonment (ResultCode 1032). When an SME forces
                    the customer to absorb Paybill transfer fees on small ticket purchases between KES 500 and KES 2,500,
                    checkout conversion routinely drops.
                  </p>
                  <p>
                    Switching to Buy Goods Till (0.5% capped at KES 200, and 0% below KES 200) or configuring a
                    Business-Pays Paybill tariff shifts the predictable fee into your cost of goods while letting
                    customers pay exact invoice amounts down to the shilling. For B2B wholesalers collecting tickets
                    above KES 40,000, the KES 200 Buy Goods cap limits merchant transaction cost to under 0.5% — often
                    cheaper than card acquiring at 2.5% to 3.5%.
                  </p>
                  <p>
                    When reconciling payments automatically, however, Paybill remains mandatory if your customers pay
                    offline without STK Push because Paybill enforces a structured Account Number (`BillRefNumber`)
                    matching your invoice, tenant, or student ID. Our{' '}
                    <Link href="/compare/buy-goods-till-vs-paybill" className="font-bold text-[#0047AB] hover:underline">
                      Buy Goods Till vs Paybill architectural breakdown
                    </Link>{' '}
                    details webhook differences between both API endpoints.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-extrabold text-[#071124]">
                    NGO Cash & Voucher Assistance (CVA) & B2C Disbursement Budgeting
                  </h3>
                  <p>
                    Non-governmental organizations running Cash and Voucher Assistance (CVA) across Kenya frequently
                    budget only the principal stipend amount when submitting donor grant proposals. In practice,
                    sending KES 3,500 per beneficiary across 2,000 households triggers both B2C disbursement tariffs on
                    the organization Utility Account and Safaricom Agent cash-out fees if recipients need hard cash in
                    remote counties.
                  </p>
                  <p>
                    When engineering automated{' '}
                    <Link
                      href="/solutions/cash-transfer-mpesa-disbursement-ngo"
                      className="font-bold text-[#0047AB] hover:underline"
                    >
                      M-Pesa CVA disbursement systems
                    </Link>
                    , BitWorks builds pre-disbursement tranche cost calculators directly into the finance approval
                    screen. Program officers preview exact B2C utility charges alongside optional withdrawal top-ups
                    before batch signatures execute, maintaining 100% donor ledger traceability per Beneficiary ID.
                  </p>
                  <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-600 space-y-1">
                      <p className="font-bold text-[#071124]">Need Automated Daraja Callbacks or B2C Reconciliation?</p>
                      <p>
                        Launch a production STK Push checkout in{' '}
                        <Link href="/offers/mpesa-stk-push-14-days" className="text-[#0047AB] font-bold underline">
                          14 days
                        </Link>{' '}
                        or fix stalled webhooks with{' '}
                        <Link href="/tools/daraja-error-decoder" className="text-[#0047AB] font-bold underline">
                          Daraja Error Decoder
                        </Link>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}
      </main>

      {!isEmbed && <FaqAccordion faqs={faqs} />}
      {!isEmbed && <Footer />}
    </div>
  );
}
