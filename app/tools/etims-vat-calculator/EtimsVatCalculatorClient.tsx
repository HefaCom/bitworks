'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Receipt, ArrowRight, Info } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import { trackEvent } from '@/lib/analytics';

const TAX_CLASSES = [
  { code: 'B', label: 'Type B — Standard 16% VAT', rate: 0.16 },
  { code: 'A', label: 'Type A — VAT Exempt (0%)', rate: 0 },
  { code: 'C', label: 'Type C — Zero Rated (0%)', rate: 0 },
  { code: 'D', label: 'Type D — Non-VAT (0%)', rate: 0 },
  { code: 'E', label: 'Type E — Special 8% Fuel/Rate', rate: 0.08 },
] as const;

export default function EtimsVatCalculatorClient({ faqs }: { faqs: FaqEntry[] }) {
  const [unitPrice, setUnitPrice] = useState<number>(2500);
  const [qty, setQty] = useState<number>(4);
  const [discountPct, setDiscountPct] = useState<number>(0);
  const [taxType, setTaxType] = useState<'B' | 'A' | 'C' | 'D' | 'E'>('B');
  const [priceMode, setPriceMode] = useState<'inclusive' | 'exclusive'>('inclusive');

  const calc = useMemo(() => {
    const rate = TAX_CLASSES.find((t) => t.code === taxType)?.rate ?? 0.16;
    const grossSupply = unitPrice * qty;
    const discountAmt = Math.round(grossSupply * (discountPct / 100) * 100) / 100;
    const discountedTotal = Math.max(0, Math.round((grossSupply - discountAmt) * 100) / 100);

    let taxblAmt = discountedTotal;
    let taxAmt = 0;
    let totAmt = discountedTotal;

    if (priceMode === 'inclusive') {
      taxblAmt = Math.round((discountedTotal / (1 + rate)) * 100) / 100;
      taxAmt = Math.round((discountedTotal - taxblAmt) * 100) / 100;
      totAmt = discountedTotal;
    } else {
      taxblAmt = discountedTotal;
      taxAmt = Math.round(discountedTotal * rate * 100) / 100;
      totAmt = Math.round((taxblAmt + taxAmt) * 100) / 100;
    }

    return { rate, grossSupply, discountAmt, taxblAmt, taxAmt, totAmt };
  }, [unitPrice, qty, discountPct, taxType, priceMode]);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />
      <StudioPageHero
        breadcrumbs={[{ label: 'Tools', href: '/tools' }, { label: 'KRA eTIMS VAT Calculator' }]}
        eyebrow="Kenya Tax & POS Engineering · Categories A–E Payload Math"
        eyebrowIcon={<Receipt className="w-3.5 h-3.5 text-[#00C896]" />}
        title="KRA eTIMS VAT & Invoice Rounding"
        accentWord="Calculator"
        subtitle="Compute inclusive vs exclusive VAT splits, line-item discount percentages, taxable `taxblAmt`, and exact `taxAmt` sums matching KRA eTIMS OSCU & VSCU JSON schemas."
        primaryCta={{ label: 'Book eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' }}
        secondaryCta={{ label: 'eTIMS Readiness Audit', href: '/offers/etims-readiness-audit' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-extrabold text-[#071124]">Invoice Line-Item &amp; Tax Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Unit Price (KES)</label>
              <input
                type="number"
                min="0"
                value={unitPrice || ''}
                onChange={(e) => {
                  setUnitPrice(Math.max(0, Number(e.target.value)));
                  trackEvent('tool_calculation', { tool_name: 'etims_vat_calculator' });
                }}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Quantity</label>
              <input
                type="number"
                min="1"
                value={qty || ''}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Tax Type Category</label>
              <select
                value={taxType}
                onChange={(e) => setTaxType(e.target.value as 'B' | 'A' | 'C' | 'D' | 'E')}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold"
              >
                {TAX_CLASSES.map((tc) => (
                  <option key={tc.code} value={tc.code}>
                    {tc.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Discount (%)</label>
              <input
                type="number"
                min="0"
                max="99"
                value={discountPct || ''}
                onChange={(e) => setDiscountPct(Math.max(0, Math.min(99, Number(e.target.value))))}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold"
              />
            </div>
          </div>

          <div className="flex gap-2">
            {(['inclusive', 'exclusive'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setPriceMode(m)}
                className={`px-4 py-2 rounded-full text-xs font-bold capitalize cursor-pointer ${
                  priceMode === m ? 'bg-[#071124] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                VAT-{m} Unit Price
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>For technical invoice modeling—confirm item tax classifications with your certified Kenyan CPA.</span>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-[#040914] text-white p-6 sm:p-8 border border-white/[0.12] space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00C896]">eTIMS JSON Line Totals</span>
          <div className="space-y-3 text-xs sm:text-sm divide-y divide-white/[0.08]">
            <div className="pt-2 flex justify-between">
              <span className="text-slate-400">Taxable Net (`taxblAmt`)</span>
              <span className="font-mono font-bold">KES {calc.taxblAmt.toLocaleString()}</span>
            </div>
            <div className="pt-2 flex justify-between">
              <span className="text-slate-400">VAT Amount (`taxAmt` @ {Math.round(calc.rate * 100)}%)</span>
              <span className="font-mono font-bold text-[#E5A83B]">KES {calc.taxAmt.toLocaleString()}</span>
            </div>
            <div className="pt-2 flex justify-between">
              <span className="text-slate-400">Discount (`dcAmt`)</span>
              <span className="font-mono">KES {calc.discountAmt.toLocaleString()}</span>
            </div>
            <div className="pt-3 flex justify-between text-base">
              <span className="font-bold">Grand Total (`totAmt`)</span>
              <span className="font-mono font-extrabold text-[#00C896]">KES {calc.totAmt.toLocaleString()}</span>
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-black/50 text-[11px] font-mono text-slate-300 overflow-x-auto">
            {JSON.stringify(
              {
                taxTyCd: taxType,
                dcRt: discountPct,
                dcAmt: calc.discountAmt,
                taxblAmt: calc.taxblAmt,
                taxAmt: calc.taxAmt,
                totAmt: calc.totAmt,
              },
              null,
              2
            )}
          </pre>

          <Link
            href="/offers/etims-integration-sprint"
            className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
          >
            <span>Automate eTIMS Signing in Your POS/ERP</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <FaqAccordion faqs={ETIMS_FAQS} />
      <Footer />
    </div>
  );
}

const ETIMS_FAQS: FaqEntry[] = [
  {
    q: 'What are KRA eTIMS Tax Categories A–E?',
    a: 'B = 16% standard VAT, A = Exempt, C = Zero-rated 0%, D = Non-VAT, E = 8% petroleum/special.',
  },
];
