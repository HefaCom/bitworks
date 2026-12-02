'use client';

import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { DollarSign, ArrowRight, Code, Copy, Check, PieChart, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../../../lib/analytics';

// Kenyan Statutory Tax & Deduction Rules (2025/2026 Bands)
function calculateKenyanPayroll(grossSalary: number) {
  if (grossSalary <= 0) {
    return {
      grossSalary: 0,
      nssfTier1: 0,
      nssfTier2: 0,
      totalNssf: 0,
      taxablePay: 0,
      grossPaye: 0,
      personalRelief: 0,
      housingRelief: 0,
      shifRelief: 0,
      netPaye: 0,
      shif: 0,
      housingLevy: 0,
      totalDeductions: 0,
      netSalary: 0,
    };
  }

  // 1. NSSF Deductions (2024/2026 Act: Tier 1 up to KES 8,000; Tier 2 up to KES 72,000 at 6%)
  const nssfTier1Limit = 8000;
  const nssfTier2Limit = 72000;

  const nssfTier1 = Math.min(grossSalary, nssfTier1Limit) * 0.06;
  const nssfTier2 = grossSalary > nssfTier1Limit
    ? (Math.min(grossSalary, nssfTier2Limit) - nssfTier1Limit) * 0.06
    : 0;
  const totalNssf = nssfTier1 + nssfTier2;

  // 2. Affordable Housing Levy (1.5% of Gross Salary)
  const housingLevy = grossSalary * 0.015;

  // 3. Social Health Insurance Fund - SHIF (2.75% of Gross Salary, minimum KES 300)
  const shif = Math.max(300, grossSalary * 0.0275);

  // 4. Taxable Pay (Gross minus NSSF, minus Housing Levy / allowable deductions)
  const taxablePay = Math.max(0, grossSalary - totalNssf);

  // 5. KRA PAYE Individual Tax Bands (Monthly)
  // First 24,000 @ 10%
  // Next 8,333 (24,001 - 32,333) @ 25%
  // Next 467,667 (32,334 - 500,000) @ 30%
  // Next 300,000 (500,001 - 800,000) @ 32.5%
  // Above 800,000 @ 35%
  let grossPaye = 0;
  let remaining = taxablePay;

  if (remaining > 0) {
    const band1 = Math.min(remaining, 24000);
    grossPaye += band1 * 0.10;
    remaining -= band1;
  }
  if (remaining > 0) {
    const band2 = Math.min(remaining, 8333.33);
    grossPaye += band2 * 0.25;
    remaining -= band2;
  }
  if (remaining > 0) {
    const band3 = Math.min(remaining, 467666.67);
    grossPaye += band3 * 0.30;
    remaining -= band3;
  }
  if (remaining > 0) {
    const band4 = Math.min(remaining, 300000);
    grossPaye += band4 * 0.325;
    remaining -= band4;
  }
  if (remaining > 0) {
    grossPaye += remaining * 0.35;
  }

  // 6. Reliefs
  const personalRelief = 2400; // KES 2,400 per month
  const housingRelief = housingLevy * 0.15; // 15% of housing levy paid
  const shifRelief = shif * 0.15; // 15% insurance relief

  const totalRelief = personalRelief + housingRelief + shifRelief;
  const netPaye = Math.max(0, grossPaye - totalRelief);

  // 7. Total Employee Deductions & Net Salary
  const totalDeductions = totalNssf + netPaye + shif + housingLevy;
  const netSalary = Math.max(0, grossSalary - totalDeductions);

  return {
    grossSalary,
    nssfTier1,
    nssfTier2,
    totalNssf,
    taxablePay,
    grossPaye,
    personalRelief,
    housingRelief,
    shifRelief,
    netPaye,
    shif,
    housingLevy,
    totalDeductions,
    netSalary,
  };
}

export default function PayrollCalculatorPage() {
  const [gross, setGross] = useState<number>(85000);
  const [copied, setCopied] = useState(false);

  const res = calculateKenyanPayroll(gross);

  const embedCode = `<iframe src="https://www.bitworkske.com/tools/payroll-calculator?embed=true" width="100%" height="600" frameborder="0" style="border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <div className="text-xs text-gray-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-[#0047AB]">Home</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#0047AB]">Tools</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Kenyan Payroll & Tax Calculator</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Calculator */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-[#FFD700]">
                <DollarSign className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Kenya Payroll & PAYE Tax Calculator</h1>
                <p className="text-xs text-gray-500">Updated for 2025/2026 KRA PAYE Bands, SHIF, NSSF & Housing Levy</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Monthly Gross Salary (KES)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">KES</span>
                  <input
                    type="number"
                    min="1000"
                    max="5000000"
                    value={gross || ''}
                    onChange={(e) => setGross(Math.max(0, Number(e.target.value)))}
                    onBlur={() => trackEvent('tool_calculation', { tool_name: 'kenya_payroll_calculator', gross_salary: gross })}
                    className="w-full pl-16 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-2xl text-xl font-bold text-gray-900 focus:bg-white focus:border-[#0047AB] focus:ring-2 focus:ring-[#0047AB]/20 outline-none transition-all"
                    placeholder="e.g. 85000"
                  />
                </div>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap gap-2">
                {[35000, 60000, 85000, 120000, 200000, 350000].map((val) => (
                  <button
                    key={val}
                    onClick={() => {
                      setGross(val);
                      trackEvent('tool_calculation', { tool_name: 'kenya_payroll_calculator', gross_salary: val });
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      gross === val
                        ? 'bg-[#0047AB] text-white border-[#0047AB]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    KES {val.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Net Pay Highlight Banner */}
              <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-2xl shadow-md flex justify-between items-center">
                <div>
                  <span className="text-xs font-semibold text-emerald-100 uppercase tracking-wider">Take-Home Pay</span>
                  <div className="text-3xl font-extrabold mt-1">
                    KES {Math.round(res.netSalary).toLocaleString()}
                  </div>
                  <span className="text-xs text-emerald-200">Net Monthly Salary after All Deductions</span>
                </div>
                <div className="text-right">
                  <div className="text-xs text-emerald-200">Total Deductions</div>
                  <div className="text-xl font-bold text-white">
                    KES {Math.round(res.totalDeductions).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Itemized Deduction Table */}
              <div className="border border-gray-200 rounded-2xl overflow-hidden">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Itemized Payroll Deductions Breakdown
                </div>
                <div className="divide-y divide-gray-100 text-sm">
                  <div className="flex justify-between p-3.5">
                    <span className="text-gray-700">Gross Salary</span>
                    <span className="font-bold text-gray-900">KES {gross.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3.5 bg-gray-50/50">
                    <span className="text-gray-600">NSSF Contribution (Tier 1 + Tier 2)</span>
                    <span className="font-semibold text-red-600">- KES {Math.round(res.totalNssf).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <span className="text-gray-600">SHIF (Social Health Insurance - 2.75%)</span>
                    <span className="font-semibold text-red-600">- KES {Math.round(res.shif).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3.5 bg-gray-50/50">
                    <span className="text-gray-600">Affordable Housing Levy (1.5%)</span>
                    <span className="font-semibold text-red-600">- KES {Math.round(res.housingLevy).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between p-3.5">
                    <div>
                      <span className="text-gray-600 block">PAYE Income Tax (KRA Net)</span>
                      <span className="text-[11px] text-gray-400">After Personal (KES 2,400) & Insurance Reliefs</span>
                    </div>
                    <span className="font-semibold text-red-600">- KES {Math.round(res.netPaye).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar & Embed Code */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-2 text-sm font-bold text-gray-900 mb-3">
                <Code className="w-4 h-4 text-[#0047AB]" />
                <span>Embed Payroll Calculator</span>
              </div>
              <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                Embed this accurate 2026 Kenyan tax and payroll calculator widget directly on your website:
              </p>
              <div className="bg-gray-900 p-3 rounded-xl text-gray-300 font-mono text-[11px] overflow-x-auto mb-3">
                <code>{embedCode}</code>
              </div>
              <button
                onClick={copyEmbed}
                className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Embed HTML'}</span>
              </button>
            </div>

            <div className="bg-gradient-to-br from-[#0047AB] to-[#003A8A] p-6 rounded-3xl text-white shadow-md">
              <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider">
                HR & Enterprise Systems
              </span>
              <h2 className="text-lg font-bold mt-1 mb-2">
                Automate Payroll & eTIMS Invoicing
              </h2>
              <p className="text-xs text-white/80 leading-relaxed mb-4">
                BitWorks builds custom payroll, automated M-Pesa B2C salary disbursements, and KRA compliance systems for enterprises.
              </p>
              <Link
                href="/get-a-quote?service=etims"
                className="inline-flex items-center space-x-1 text-xs font-bold text-[#FFD700] hover:underline"
              >
                <span>Request eTIMS Integration Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
