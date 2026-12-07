import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Calculator,
  DollarSign,
  Terminal,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Receipt,
  Layers,
  ClipboardCheck,
} from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools',
  title: 'Free Kenya Software, Tax & M&E Calculators | BitWorks',
  description:
    'Free interactive developer, M&E, payroll, eTIMS VAT, and M-Pesa fee calculators engineered by BitWorks for Kenya businesses and NGO teams.',
});

const tools = [
  {
    slug: 'mpesa-fee-calculator',
    name: 'M-Pesa Transaction Fee Calculator (2026)',
    description:
      'Compute Safaricom P2P Send Money, Agent/ATM withdrawals, 0.5% Buy Goods Till, Paybill C2B, and monthly B2C disbursement batch costs.',
    icon: Calculator,
    tag: 'FinTech & Payments',
    href: '/tools/mpesa-fee-calculator',
  },
  {
    slug: 'payroll-calculator',
    name: 'Kenyan Payroll & Tax Calculator (PAYE, NSSF, SHIF)',
    description:
      'Calculate 2026 KRA PAYE bands, NSSF Tier I/II, SHIF (2.75%), Affordable Housing Levy (1.5%), and export clean payslip CSVs.',
    icon: DollarSign,
    tag: 'Tax & HR Tool',
    href: '/tools/payroll-calculator',
  },
  {
    slug: 'daraja-error-decoder',
    name: 'Safaricom Daraja API Error Decoder',
    description:
      'Search 420+ Safaricom Daraja, KRA eTIMS, and Kenyan gateway codes to get plain-English root causes, retry rules & working JSON/code fixes.',
    icon: Terminal,
    tag: 'Developer Utility',
    href: '/tools/daraja-error-decoder',
  },
  {
    slug: 'sample-size-calculator',
    name: 'NGO Survey Sample Size Calculator (Cochran + DEFF)',
    description:
      'Statistically defensible M&E survey sample size planning incorporating Finite Population Correction, Design Effect (DEFF), and attrition margins.',
    icon: ClipboardCheck,
    tag: 'NGO & M&E Planning',
    href: '/tools/sample-size-calculator',
  },
  {
    slug: 'ngo-data-readiness-assessment',
    name: 'NGO M&E Data Readiness Assessment (5-Min Score)',
    description:
      'Score program data maturity across ASAL offline capture, DQA audit lineage, duplicate beneficiaries, M-Pesa CVA, and Kenya ODPC privacy.',
    icon: ShieldCheck,
    tag: 'NGO Compliance Diagnostic',
    href: '/tools/ngo-data-readiness-assessment',
  },
  {
    slug: 'etims-vat-calculator',
    name: 'KRA eTIMS VAT & Invoice Line Calculator',
    description:
      'Model Tax Categories A–E inclusive/exclusive VAT splits, discounts, taxable `taxblAmt`, and KRA eTIMS JSON payload totals.',
    icon: Receipt,
    tag: 'KRA Fiscal Math',
    href: '/tools/etims-vat-calculator',
  },
  {
    slug: 'app-cost-estimator',
    name: 'Website, Mobile & Hybrid App Cost Estimator',
    description:
      'Estimate KES & USD ranges across KES 15k trade sites, corporate portals, mobile apps, and combined Hybrid Web + Mobile systems.',
    icon: Layers,
    tag: 'Budget Planning',
    href: '/tools/app-cost-estimator',
  },
];

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        variant="obsidian"
        specCode="WORKBENCH // 7 UTILITIES"
        breadcrumbs={[{ label: 'Free Tools & Calculators' }]}
        eyebrow="7 Live Engineering & Compliance Utilities · KES 0 Forever"
        eyebrowIcon={<Sparkles className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Free Developer, Finance &amp; M&amp;E"
        accentWord="Calculators"
        subtitle="Built by BitWorks engineers to eliminate guesswork around Safaricom M-Pesa tariffs, Kenyan statutory payroll deductions, Daraja debugging, eTIMS math, and NGO baseline sampling."
        primaryCta={{ label: 'Request Free 48-Hr Site Audit', href: '/free-technical-audit' }}
        secondaryCta={{ label: 'Explore Fixed-Price Sprints', href: '/offers' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {tools.map((t, idx) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.slug}
                href={t.href}
                className="group p-6 sm:p-7 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                      UTIL // {String(idx + 1).padStart(2, '0')} · {t.tag.toUpperCase()}
                    </span>
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB] transition-colors" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#071124] mb-2 group-hover:text-[#0047AB] transition-colors tracking-tight">
                    {t.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">{t.description}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0047AB]">
                  <span>Launch Utility</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>

        <DeviceStageFrame pathLabel="automation.sprints / production" badge="Fixed Pricing">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Book Fixed-Price M-Pesa, eTIMS &amp; NGO Data Sprints
              </h2>
              <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                Move cleanly from calculator modeling straight into verified STK Push checkouts, Paybill invoice matching,
                Kobo-to-SQL warehouses, or full custom software.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/offers"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
              >
                <span>Explore Sprints</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/get-a-quote"
                className="px-6 py-3 rounded-full bg-white/[0.05] border border-white/[0.14] text-white font-semibold text-xs sm:text-sm hover:bg-white/[0.1] transition-colors"
              >
                Get Scoped Quote
              </Link>
            </div>
          </div>
        </DeviceStageFrame>
      </main>
      <Footer />
    </div>
  );
}
