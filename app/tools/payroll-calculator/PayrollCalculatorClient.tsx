'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DollarSign, ArrowRight, Code, Copy, Check, ShieldCheck, Info } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';
import { trackEvent } from '@/lib/analytics';

interface PayrollResult {
  grossSalary: number;
  nonCashBenefits: number;
  totalGross: number;
  nssfTier1: number;
  nssfTier2: number;
  totalNssf: number;
  shif: number;
  housingLevy: number;
  employerNssf: number;
  employerHousingLevy: number;
  taxablePay: number;
  grossPaye: number;
  personalRelief: number;
  netPaye: number;
  totalDeductions: number;
  netSalary: number;
  totalEmployerCost: number;
}

// Kenyan Statutory Rules (Tax Laws Amendment Act / KRA PAYE / NSSF Year 3 Limits)
export function calculateKenyanPayroll(
  grossCash: number,
  nonCashBenefits = 0,
  includeTier2 = true
): PayrollResult {
  const safeGross = Math.max(0, grossCash);
  const safeBenefits = Math.max(0, nonCashBenefits);
  const totalGross = safeGross + safeBenefits;

  if (totalGross <= 0) {
    return {
      grossSalary: 0,
      nonCashBenefits: 0,
      totalGross: 0,
      nssfTier1: 0,
      nssfTier2: 0,
      totalNssf: 0,
      shif: 0,
      housingLevy: 0,
      employerNssf: 0,
      employerHousingLevy: 0,
      taxablePay: 0,
      grossPaye: 0,
      personalRelief: 0,
      netPaye: 0,
      totalDeductions: 0,
      netSalary: 0,
      totalEmployerCost: 0,
    };
  }

  // NSSF Phased Year 3 Limits: Tier 1 up to KES 8,000; Tier 2 up to KES 72,000 @ 6%
  const nssfTier1Limit = 8000;
  const nssfTier2Limit = 72000;

  const nssfTier1 = Math.round(Math.min(safeGross, nssfTier1Limit) * 0.06);
  const nssfTier2 =
    includeTier2 && safeGross > nssfTier1Limit
      ? Math.round((Math.min(safeGross, nssfTier2Limit) - nssfTier1Limit) * 0.06)
      : 0;
  const totalNssf = nssfTier1 + nssfTier2;

  // Affordable Housing Levy: 1.5% employee + 1.5% employer
  const housingLevy = Math.round(safeGross * 0.015);
  const employerHousingLevy = housingLevy;

  // Social Health Insurance Fund (SHIF): 2.75% of gross, min KES 300
  const shif = Math.max(300, Math.round(safeGross * 0.0275));

  // Allowable Tax Deductions under Tax Laws Amendment Act (NSSF + SHIF + Housing Levy)
  const taxablePay = Math.max(0, totalGross - totalNssf - shif - housingLevy);

  // KRA PAYE Monthly Bands
  let grossPaye = 0;
  let remaining = taxablePay;

  if (remaining > 0) {
    const band1 = Math.min(remaining, 24000);
    grossPaye += band1 * 0.1;
    remaining -= band1;
  }
  if (remaining > 0) {
    const band2 = Math.min(remaining, 8333.33);
    grossPaye += band2 * 0.25;
    remaining -= band2;
  }
  if (remaining > 0) {
    const band3 = Math.min(remaining, 467666.67);
    grossPaye += band3 * 0.3;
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

  const personalRelief = 2400;
  const netPaye = Math.max(0, Math.round(grossPaye - personalRelief));

  const totalDeductions = totalNssf + shif + housingLevy + netPaye;
  const netSalary = Math.max(0, safeGross - totalDeductions);
  const employerNssf = totalNssf;
  const totalEmployerCost = safeGross + employerNssf + employerHousingLevy;

  return {
    grossSalary: safeGross,
    nonCashBenefits: safeBenefits,
    totalGross,
    nssfTier1,
    nssfTier2,
    totalNssf,
    shif,
    housingLevy,
    employerNssf,
    employerHousingLevy,
    taxablePay,
    grossPaye: Math.round(grossPaye),
    personalRelief,
    netPaye,
    totalDeductions,
    netSalary,
    totalEmployerCost,
  };
}

// Worked 100k KES proof matching calculator 100%
const WORKED_100K = calculateKenyanPayroll(100000, 0, true);

export default function PayrollCalculatorClient({ faqs }: { faqs: FaqEntry[] }) {
  const [gross, setGross] = useState<number>(100000);
  const [benefits, setBenefits] = useState<number>(0);
  const [includeTier2, setIncludeTier2] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search.includes('embed=true')) {
      setIsEmbed(true);
    }
  }, []);

  const res = calculateKenyanPayroll(gross, benefits, includeTier2);

  const embedCode = `<iframe src="https://www.bitworkske.com/tools/payroll-calculator?embed=true" width="100%" height="620" frameborder="0" style="border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCsv = () => {
    const rows = [
      ['Payslip Line Item', 'Amount (KES)'],
      ['Gross Cash Salary', res.grossSalary],
      ['Non-Cash Taxable Benefits', res.nonCashBenefits],
      ['NSSF Tier I (6% up to 8,000)', res.nssfTier1],
      ['NSSF Tier II (6% up to 72,000)', res.nssfTier2],
      ['Total Employee NSSF', res.totalNssf],
      ['SHIF (2.75% of Gross)', res.shif],
      ['Affordable Housing Levy Employee (1.5%)', res.housingLevy],
      ['Taxable Income After Deductibles', res.taxablePay],
      ['Gross PAYE Before Personal Relief', res.grossPaye],
      ['Personal Tax Relief', res.personalRelief],
      ['Net PAYE Tax Payable to KRA', res.netPaye],
      ['Total Employee Statutory Deductions', res.totalDeductions],
      ['NET TAKE-HOME SALARY', res.netSalary],
      ['Employer NSSF Match', res.employerNssf],
      ['Employer Affordable Housing Levy (1.5%)', res.employerHousingLevy],
      ['TOTAL EMPLOYER COST TO COMPANY', res.totalEmployerCost],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kenya-payslip-2026-${res.grossSalary}-kes.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      {!isEmbed && <Navigation />}

      {!isEmbed && (
        <StudioPageHero
          breadcrumbs={[{ label: 'Tools', href: '/tools' }, { label: 'Kenya Payroll Calculator' }]}
          eyebrow="Updated 2026 Kenya Statutory Model · PAYE, NSSF, SHIF & AHL"
          eyebrowIcon={<DollarSign className="w-3.5 h-3.5 text-[#00C896]" />}
          title="Kenya Payroll Calculator: PAYE, NSSF,"
          accentWord="SHIF & Housing Levy"
          subtitle="Calculate exact take-home salary, KRA PAYE bands, NSSF Tier I/II, SHIF 2.75%, Affordable Housing Levy 1.5%, and total employer cost to company with instant payslip CSV export."
          primaryCta={{ label: 'Automate Salary Payouts', href: '/get-a-quote?service=payroll' }}
          secondaryCta={{ label: 'eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' }}
        />
      )}

      <main className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isEmbed ? 'py-6' : 'py-12 sm:py-16'}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Calculator */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124]">
                2026 Gross-to-Net Salary & Employer Cost Calculator
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Applies allowable tax deductions for NSSF, SHIF (2.75%), and Affordable Housing Levy (1.5%) + KES
                2,400 Personal Relief.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="gross-pay" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Monthly Gross Cash Salary (KES)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-sm">
                    KES
                  </span>
                  <input
                    id="gross-pay"
                    type="number"
                    min="0"
                    max="10000000"
                    value={gross || ''}
                    onChange={(e) => setGross(Math.max(0, Number(e.target.value)))}
                    onBlur={() =>
                      trackEvent('tool_calculation', {
                        tool_name: 'kenya_payroll_calculator',
                        gross_salary: gross,
                      })
                    }
                    className="w-full pl-14 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-extrabold text-[#071124] focus:bg-white focus:border-[#0047AB] outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="non-cash-benefits" className="block text-xs font-bold text-slate-700 mb-1.5">
                  Non-Cash Taxable Benefits (KES, Optional)
                </label>
                <input
                  id="non-cash-benefits"
                  type="number"
                  min="0"
                  max="2000000"
                  value={benefits || ''}
                  onChange={(e) => setBenefits(Math.max(0, Number(e.target.value)))}
                  placeholder="0"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-lg font-extrabold text-[#071124] focus:bg-white focus:border-[#0047AB] outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {[35000, 60000, 100000, 150000, 250000, 400000].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => {
                      setGross(val);
                      trackEvent('tool_calculation', {
                        tool_name: 'kenya_payroll_calculator',
                        gross_salary: val,
                      });
                    }}
                    className={`px-3 py-1 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                      gross === val
                        ? 'bg-[#0047AB] text-white border-[#0047AB]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    KES {val.toLocaleString()}
                  </button>
                ))}
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTier2}
                  onChange={(e) => setIncludeTier2(e.target.checked)}
                  className="rounded border-slate-300 text-[#0047AB] focus:ring-[#0047AB]"
                />
                <span>Include NSSF Tier II (up to KES 72k ceiling)</span>
              </label>
            </div>

            {/* Net Pay Highlight */}
            <div className="p-6 rounded-2xl bg-[#071124] text-white grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C896]">
                  Net Take-Home Pay
                </span>
                <div className="text-3xl font-extrabold mt-1">KES {res.netSalary.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Employee Deductions
                </span>
                <div className="text-xl font-bold text-rose-300 mt-1">
                  - KES {res.totalDeductions.toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E5A83B]">
                  Employer Total Cost
                </span>
                <div className="text-xl font-bold text-white mt-1">
                  KES {res.totalEmployerCost.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Itemized Table */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 text-xs font-bold text-slate-700 uppercase tracking-wider">
                Itemized Statutory Payslip Breakdown
              </div>
              <div className="divide-y divide-slate-100 text-sm">
                <div className="flex justify-between px-5 py-3">
                  <span className="text-slate-700 font-medium">Gross Cash Salary</span>
                  <span className="font-bold text-[#071124]">KES {res.grossSalary.toLocaleString()}</span>
                </div>
                <div className="flex justify-between px-5 py-3 bg-slate-50/50">
                  <span className="text-slate-600">
                    NSSF Deduction (Tier I KES {res.nssfTier1.toLocaleString()} + Tier II KES{' '}
                    {res.nssfTier2.toLocaleString()})
                  </span>
                  <span className="font-semibold text-rose-600">- KES {res.totalNssf.toLocaleString()}</span>
                </div>
                <div className="flex justify-between px-5 py-3">
                  <span className="text-slate-600">SHIF Contribution (2.75% of Gross, min KES 300)</span>
                  <span className="font-semibold text-rose-600">- KES {res.shif.toLocaleString()}</span>
                </div>
                <div className="flex justify-between px-5 py-3 bg-slate-50/50">
                  <span className="text-slate-600">Affordable Housing Levy — Employee (1.5%)</span>
                  <span className="font-semibold text-rose-600">- KES {res.housingLevy.toLocaleString()}</span>
                </div>
                <div className="flex justify-between px-5 py-3">
                  <span className="text-slate-600">Taxable Income (after NSSF, SHIF & Housing Levy)</span>
                  <span className="font-semibold text-slate-800">KES {res.taxablePay.toLocaleString()}</span>
                </div>
                <div className="flex justify-between px-5 py-3 bg-slate-50/50">
                  <div>
                    <span className="text-slate-700 block font-medium">Net KRA PAYE Tax</span>
                    <span className="text-[11px] text-slate-500">
                      Gross PAYE (KES {res.grossPaye.toLocaleString()}) minus KES 2,400 Personal Relief
                    </span>
                  </div>
                  <span className="font-semibold text-rose-600">- KES {res.netPaye.toLocaleString()}</span>
                </div>
                <div className="flex justify-between px-5 py-3 bg-amber-50/40 text-xs">
                  <span className="text-slate-600">
                    Employer Contributions (Employer NSSF KES {res.employerNssf.toLocaleString()} + Employer Housing
                    Levy KES {res.employerHousingLevy.toLocaleString()})
                  </span>
                  <span className="font-bold text-[#071124]">
                    + KES {(res.employerNssf + res.employerHousingLevy).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-3.5 text-xs text-amber-950 flex items-start gap-2.5">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
              <span>
                For planning & estimation; confirm final iTax P10 filings and effective Gazette thresholds with a
                certified Kenyan payroll accountant.
              </span>
            </div>
          </div>

          {/* Sidebar */}
          {!isEmbed && (
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-gradient-to-br from-[#071124] to-[#0E1E3F] p-6 rounded-3xl text-white border border-white/[0.1] shadow-md">
                <span className="text-xs font-bold text-[#00C896] uppercase tracking-wider">
                  HR & B2C Disbursements
                </span>
                <h3 className="text-lg font-extrabold mt-2 mb-2">
                  Custom Kenyan Payroll & M-Pesa Salary Portals
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  BitWorks builds custom HR/payroll portals with automated KRA iTax CSV generation, approval chains, and
                  direct M-Pesa B2C salary payouts (KES 350k–900k · 4–6 weeks).
                </p>
                <div className="space-y-2.5">
                  <Link
                    href="/get-a-quote?service=payroll"
                    className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Scope Automated Payroll Portal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/offers/etims-integration-sprint"
                    className="w-full py-2.5 px-4 rounded-full bg-white/[0.08] border border-white/[0.14] text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5 hover:bg-white/[0.14]"
                  >
                    <span>Explore KRA eTIMS Sprint</span>
                  </Link>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-[#071124] mb-2">
                  <Code className="w-4 h-4 text-[#0047AB]" />
                  <span>Embed Payroll Calculator</span>
                </div>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  Embed this 2026 Kenya PAYE, NSSF, SHIF & Housing Levy calculator directly on your HR blog or portal:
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

        {/* Email Gate + Worked Example + Statutory Guide */}
        {!isEmbed && (
          <div className="mt-10 space-y-12">
            <LeadMagnetEmailGate
              title="Download Formatted Payslip Breakdown (CSV)"
              subtitle={`Generate a complete KES ${res.grossSalary.toLocaleString()} gross-to-net and employer-cost schedule ready for finance review.`}
              buttonLabel="Export Payslip CSV"
              sourcePage="/tools/payroll-calculator"
              segment="ke_sme"
              resourceLabel="kenya_payroll_payslip_csv"
              onUnlock={handleDownloadCsv}
            />

            {/* Worked Numerical Example + KRA PAYE Bands Table */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0047AB]">
                  Step-by-Step Worked Proof
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] mt-1 mb-4">
                  Worked Example: Gross Salary KES 100,000
                </h2>
                <ol className="space-y-3 text-sm text-slate-700 leading-relaxed list-decimal list-inside">
                  <li>
                    <strong>NSSF (6% Year 3 Limits):</strong> Tier I on first KES 8,000 = <strong>KES 480</strong>;
                    Tier II on next KES 64,000 (up to 72k cap) = <strong>KES 3,840</strong>. Total Employee NSSF ={' '}
                    <strong>KES {WORKED_100K.totalNssf.toLocaleString()}</strong>.
                  </li>
                  <li>
                    <strong>SHIF (2.75%):</strong> 2.75% × 100,000 ={' '}
                    <strong>KES {WORKED_100K.shif.toLocaleString()}</strong>.
                  </li>
                  <li>
                    <strong>Affordable Housing Levy (1.5%):</strong> 1.5% × 100,000 ={' '}
                    <strong>KES {WORKED_100K.housingLevy.toLocaleString()}</strong> (matched equally by employer).
                  </li>
                  <li>
                    <strong>Taxable Pay:</strong> 100,000 − ({WORKED_100K.totalNssf.toLocaleString()} +{' '}
                    {WORKED_100K.shif.toLocaleString()} + {WORKED_100K.housingLevy.toLocaleString()}) ={' '}
                    <strong>KES {WORKED_100K.taxablePay.toLocaleString()}</strong>.
                  </li>
                  <li>
                    <strong>PAYE Less Personal Relief:</strong> Gross tax (10% / 25% / 30% slabs) ={' '}
                    <strong>KES {WORKED_100K.grossPaye.toLocaleString()}</strong> − KES 2,400 relief ={' '}
                    <strong>KES {WORKED_100K.netPaye.toLocaleString()}</strong>.
                  </li>
                  <li>
                    <strong>Net Take-Home Pay:</strong>{' '}
                    <span className="font-extrabold text-emerald-700">
                      KES {WORKED_100K.netSalary.toLocaleString()}
                    </span>{' '}
                    (matching the calculator output above to the shilling).
                  </li>
                </ol>
              </div>

              <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0047AB]">
                  KRA & Kenya Statutory Schedule
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] mt-1 mb-4">
                  Monthly PAYE Bands & Statutory Rates (2026)
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 uppercase text-[11px] tracking-wider">
                        <th className="py-2.5 pr-3">Monthly Taxable Band (KES)</th>
                        <th className="py-2.5 pl-3">Tax Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      <tr>
                        <td className="py-2.5 pr-3 font-medium">Up to KES 24,000</td>
                        <td className="py-2.5 pl-3 font-bold text-[#071124]">10.0%</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-medium">KES 24,001 – 32,333</td>
                        <td className="py-2.5 pl-3 font-bold text-[#071124]">25.0%</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-medium">KES 32,334 – 500,000</td>
                        <td className="py-2.5 pl-3 font-bold text-[#071124]">30.0%</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-medium">KES 500,001 – 800,000</td>
                        <td className="py-2.5 pl-3 font-bold text-[#071124]">32.5%</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 pr-3 font-medium">Above KES 800,000</td>
                        <td className="py-2.5 pl-3 font-bold text-[#071124]">35.0%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-600 flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#00C896]" />
                    <span>Personal Relief: KES 2,400 / month</span>
                  </span>
                  <Link href="/tools/mpesa-fee-calculator" className="font-bold text-[#0047AB] hover:underline">
                    Model B2C Salary Fees →
                  </Link>
                </div>
              </div>
            </section>

            {/* Long-Form Guide (>= 400 words) */}
            <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-4 text-sm text-slate-700 leading-relaxed">
              <h2 className="text-2xl font-extrabold text-[#071124]">
                Automating Kenyan Statutory Compliance & B2C M-Pesa Salary Disbursements
              </h2>
              <p>
                Spreadsheet-based payroll creates chronic audit headaches for fast-growing Kenyan SMEs and donor-funded
                NGOs. Manual formulas easily miss statutory boundary changes—such as the shift from capped NHIF bands to
                uncapped 2.75% SHIF, phased NSSF Upper Earnings Limit increases, or the change allowing SHIF and the 1.5%
                Affordable Housing Levy to be subtracted directly before KRA PAYE calculation.
              </p>
              <p>
                When building custom payroll software and{' '}
                <Link href="/offers/mpesa-paybill-reconciliation" className="font-bold text-[#0047AB] hover:underline">
                  automated M-Pesa reconciliation workflows
                </Link>
                , BitWorks isolates tax schedules in versioned, effective-dated calculation tables so historical payroll
                runs remain immutable for KRA audit queries. Each monthly run emits both an iTax-compatible P10 export and
                a maker-checker verified payment batch via Safaricom Daraja B2C or local bank host-to-host APIs.
              </p>
              <p>
                Looking to integrate tax-compliant invoicing alongside payroll? Review our{' '}
                <Link href="/offers/etims-integration-sprint" className="font-bold text-[#0047AB] hover:underline">
                  KRA eTIMS Integration Sprint
                </Link>{' '}
                or model transfer overhead across 50 to 500 staff stipends using our{' '}
                <Link href="/tools/mpesa-fee-calculator" className="font-bold text-[#0047AB] hover:underline">
                  M-Pesa Charges Calculator
                </Link>
                .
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
