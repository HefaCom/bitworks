import type { Metadata } from 'next';
import Link from 'next/link';
import {
  HeartHandshake,
  ArrowRight,
  WifiOff,
  Database,
  Users,
  Smartphone,
  ShieldCheck,
  FileCheck2,
  Calculator,
  BookOpen,
  Info,
} from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import NgoMePreviewStage from '@/app/components/studio/NgoMePreviewStage';

export const metadata: Metadata = buildPageMetadata({
  path: '/ngo',
  title: 'Software for NGOs in Kenya: M&E, Reporting, Disbursement',
  description:
    'Custom NGO software engineering in Kenya: offline M&E systems, Kobo/ODK dashboards, beneficiary deduplication, and M-Pesa CVA reconciliation.',
});

const PAIN_SOLUTIONS = [
  {
    icon: WifiOff,
    title: 'Offline ASAL Field Capture',
    desc: 'Zero-connectivity XLSForm & Flutter SQLite apps built for Turkana, Marsabit, Garissa, Wajir & rural clinics with UUID duplicate protection.',
    href: '/solutions/offline-data-collection-app-kenya',
  },
  {
    icon: Database,
    title: 'Kobo / ODK Central Pipelines',
    desc: 'Break free of Kobo 5,000-row community ceilings & broken OData timeouts. Auto-flatten nested repeat groups cleanly into PostgreSQL.',
    href: '/offers/kobotoolbox-odk-custom-integration',
  },
  {
    icon: Users,
    title: 'Beneficiary Deduplication',
    desc: 'Fuzzy name/phone/ID matching, household registries, and QR voucher controls engineered under Kenya Data Protection Act rules.',
    href: '/solutions/beneficiary-management-system-kenya',
  },
  {
    icon: Smartphone,
    title: 'M-Pesa CVA Reconciliation',
    desc: 'Dual-approved Daraja B2C relief disbursements linking Safaricom ConversationIDs directly to beneficiary IDs & donor acquittals.',
    href: '/solutions/cash-transfer-mpesa-disbursement-ngo',
  },
  {
    icon: ShieldCheck,
    title: 'USAID / FCDO DQA Readiness',
    desc: 'Audit-traceable Indicator Tracking Tables (ITT) linking every rolled-up quarterly figure back to verified field records.',
    href: '/solutions/donor-reporting-software-ngo',
  },
  {
    icon: FileCheck2,
    title: '30-Day M&E System Sprint',
    desc: 'Hit tight 30–60 day grant inception windows with live logframe dashboards and unlimited sub-grantee logins on NGO-owned hosting.',
    href: '/offers/me-system-in-30-days',
  },
];

const NGO_FAQS: FaqEntry[] = [
  {
    q: 'Does BitWorks work with local Kenyan CBOs as well as large international implementing partners?',
    a: 'Yes. Engagement sizes scale flexibly—from 5-day Data Quality Audits ($750) and Kobo-to-Power BI pipelines ($3,500+) for lean regional NGOs up to multi-county M&E + M-Pesa CVA platforms ($29,000–$60,000) for prime implementing consortiums.',
  },
  {
    q: 'Can we hire BitWorks just to connect KoboToolbox to Power BI instead of rebuilding everything?',
    a: 'Yes. Keep your enumerators running KoboCollect or ODK Collect; we deploy a 2–3 week ETL warehouse sync solving broken OData refreshes and nested repeat-group flattening cleanly.',
  },
  {
    q: 'How do you ensure software sustainability after a donor grant closes?',
    a: 'Every BitWorks M&E build grants 100% source-code and database ownership hosted inside your NGO’s own cloud VPS (~$15–$50/mo) with zero per-seat recurring software rent.',
  },
  {
    q: 'Does BitWorks meet standard Kenyan NGO procurement requirements (CR12, KRA TCC, ODPC, PSEAH)?',
    a: 'Yes. Our prequalification profile documents company registration, KRA eTIMS invoicing, Kenya ODPC engineering controls, and a signed Safeguarding & PSEAH Code of Conduct—available upon RFP tender shortlist.',
  },
  {
    q: 'How quickly can BitWorks prepare a technical quote for an upcoming grant proposal or RFP?',
    a: 'Budgetary grant proposal line items and full technical scope notes are returned within 24–48 business hours, and formal RFP compliance responses ship within 3–5 business days.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Software for NGOs & M&E Programs in Kenya',
      url: 'https://www.bitworkske.com/ngo',
      provider: {
        '@type': 'Organization',
        name: 'BitWorks Software Limited',
        url: 'https://www.bitworkske.com',
      },
      areaServed: ['Kenya', 'East Africa'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'NGO M&E & Cash Transfer Sprints',
        itemListElement: [
          { '@type': 'Offer', name: 'NGO Data Quality Audit (5–7 Days)', priceCurrency: 'USD', description: '$750 – $1,150' },
          { '@type': 'Offer', name: 'Kobo/ODK Pipeline Sprint (2–3 Weeks)', priceCurrency: 'USD', description: '$3,500 – $7,300' },
          { '@type': 'Offer', name: '30-Day Core M&E System Sprint', priceCurrency: 'USD', description: '$8,500 – $12,300' },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'NGOs & M&E Software', item: 'https://www.bitworkske.com/ngo' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: NGO_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function NgoHubPage() {
  const heroRightCard = (
    <DeviceStageFrame pathLabel="grant-ops.bitworks / posture" badge="Zero Per-Seat Rent">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            { k: 'Source Ownership', v: '100% NGO Custody' },
            { k: 'Post-Grant Hosting', v: '~$15–$50 / mo VPS' },
            { k: 'ODPC (2019)', v: 'Privacy By Design' },
            { k: 'RFP Tender SLA', v: '3–5 Business Days' },
          ].map((stat) => (
            <div key={stat.k} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 block">
                {stat.k}
              </span>
              <span className="font-mono font-bold text-white mt-1 block">{stat.v}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-400 font-mono">Statutory Docs · CR12 · TCC · PSEAH</span>
          <Link
            href="/ngo/procurement-and-registration"
            className="text-[#00C896] font-mono font-bold hover:underline inline-flex items-center gap-1"
          >
            <span>Verify Readiness</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </DeviceStageFrame>
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="blueprint"
        specCode="PRACTICE // NGO & M&E SYSTEMS"
        breadcrumbs={[{ label: 'Solutions for NGOs & M&E' }]}
        eyebrow="Open M&E Pipelines · Kenya ODPC · Grant-Cycle Sprints"
        eyebrowIcon={<HeartHandshake className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Software for NGOs in Kenya: M&E, Reporting &"
        accentWord="Disbursements"
        subtitle="Connect KoboToolbox and ODK Central offline field teams, deduplicate beneficiary registries, pass USAID/FCDO Data Quality Assessments, and reconcile M-Pesa CVA cash transfers on systems your organization owns outright."
        primaryCta={{ label: 'Schedule NGO Discovery Call', href: '/book-a-call?segment=ngo_me' }}
        secondaryCta={{ label: 'Capability Statement & Procurement', href: '/ngo/capability-statement' }}
        rightCard={heroRightCard}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* Non-Endorsement & Synthetic Data Notice */}
        <div className="rounded-xl bg-amber-50/90 border border-amber-300/70 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            <strong>Transparency &amp; Safeguarding Policy:</strong> BitWorks operates as an independent private Kenyan
            engineering contractor—holding no implied UN, USAID, FCDO, or NGO endorsement. All public UI previews use{' '}
            <strong>100% Synthetic Program Demo Data</strong>, never real beneficiary records.
          </span>
        </div>

        {/* Interactive Synthetic Program M&E Showcase */}
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Interactive Architecture Demo"
            title="Inspect How Our Field-to-Donor Pipelines Operate"
            subtitle="Switch tabs below to inspect synthetic Indicator Tracking Tables, Kenya ODPC beneficiary deduplication rules, and Daraja B2C CVA reconciliation logs."
          />
          <NgoMePreviewStage />
        </section>

        {/* Core Implementing Partner Bottlenecks: 6-Cell Hairline Matrix */}
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Engineered for Program Reality"
            title="6 Bottlenecks Solved for Kenya &amp; East Africa Programs"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {PAIN_SOLUTIONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group p-6 sm:p-7 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                        MODULE // {String(idx + 1).padStart(2, '0')}
                      </span>
                      <Icon className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB] transition-colors" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0047AB]">
                    <span>Architecture Spec</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Open-Standards Engineering & Grant Budget Matrix inside DeviceStageFrame */}
        <DeviceStageFrame pathLabel="tco-comparison.ts / open-standards" badge="Zero SaaS Seat Tax">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#00C896]">
                <Database className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Standards First</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Why We Integrate KoboToolbox, ODK Central &amp; DHIS2 Instead of Locking You Into Proprietary SaaS
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Your enumerators already know KoboCollect and ODK Collect. Rather than forcing recurring $28k–$91k/yr
                per-seat SaaS rent, BitWorks builds custom PostgreSQL warehouses, deduplication queues, and donor portals
                directly inside your NGO’s own cloud infrastructure (~$15–$50/mo) with 100% repository handover.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/compare/kobotoolbox-vs-odk-vs-commcare"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs inline-flex items-center gap-1.5 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
                >
                  <span>Kobo vs ODK vs CommCare Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/compare/custom-me-system-vs-off-the-shelf"
                  className="px-5 py-3 rounded-full bg-white/[0.05] border border-white/[0.14] text-slate-200 font-semibold text-xs hover:bg-white/[0.1] transition-colors"
                >
                  Build vs Buy M&amp;E 3-Yr TCO
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border border-white/[0.1] rounded-xl overflow-hidden divide-y divide-white/[0.08] bg-white/[0.02] text-xs">
              {[
                { label: 'Data Quality Audit', price: 'KES 95k–150k', usd: '$750 – $1,150', href: '/offers/ngo-data-quality-audit' },
                { label: 'Kobo/ODK Pipeline', price: 'KES 450k–950k', usd: '$3,500 – $7,300', href: '/offers/kobotoolbox-odk-custom-integration' },
                { label: '30-Day M&E Sprint', price: 'KES 1.1M–1.6M', usd: '$8,500 – $12,300', href: '/offers/me-system-in-30-days' },
                { label: 'Multi-Donor + CVA', price: 'KES 3.8M–7.8M', usd: '$29k – $60k', href: '/pricing/me-system' },
              ].map((card) => (
                <Link
                  key={card.label}
                  href={card.href}
                  className="p-4 hover:bg-white/[0.05] transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="text-white font-bold block">{card.label}</span>
                    <span className="text-[11px] font-mono text-slate-400 mt-0.5 block">{card.price}</span>
                  </div>
                  <span className="font-mono font-bold text-[#00C896] tabular-nums">{card.usd} →</span>
                </Link>
              ))}
            </div>
          </div>
        </DeviceStageFrame>

        {/* Free Utilities + RFP Procurement Two-Pane Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-2xl overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                TOR &amp; Grant Planning Workbench
              </span>
              <h2 className="text-2xl font-extrabold text-[#071124] mt-1 tracking-tight">
                Free M&amp;E Utilities &amp; Buyer Handbooks
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-t border-slate-200">
              <Link
                href="/tools/sample-size-calculator"
                className="group py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <Calculator className="w-4 h-4 text-[#0047AB] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[#071124] group-hover:text-[#0047AB]">
                      Survey Sample Size Calculator
                    </div>
                    <div className="text-xs text-slate-500">Cochran, finite-population &amp; cluster DEFF adjustment</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB]" aria-hidden="true" />
              </Link>

              <Link
                href="/tools/ngo-data-readiness-assessment"
                className="group py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#00C896] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[#071124] group-hover:text-[#0047AB]">
                      5-Minute DQA &amp; ODPC Readiness Scorer
                    </div>
                    <div className="text-xs text-slate-500">Benchmark offline capture, deduplication &amp; audit lineage</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB]" aria-hidden="true" />
              </Link>

              <Link
                href="/resources/me-systems-buyers-guide"
                className="group py-4 flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <BookOpen className="w-4 h-4 text-amber-600 shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[#071124] group-hover:text-[#0047AB]">
                      M&amp;E Systems Buyer’s Guide (TOR Clauses)
                    </div>
                    <div className="text-xs text-slate-500">Mandatory RFP clauses &amp; 3-year SaaS TCO audit</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0047AB]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAFBFC] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-700">
                RFP Procurement Desk
              </span>
              <h2 className="text-xl font-extrabold text-[#071124] mt-1 tracking-tight">
                Ready for Institutional Due Diligence
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                Export our formatted NGO Capability Statement (print/PDF ready), verify Kenya Data Protection Act (2019)
                safeguards, and inspect CR12, KRA TCC, and PSEAH onboarding protocols.
              </p>
            </div>
            <div className="space-y-2.5">
              <Link
                href="/ngo/capability-statement"
                className="w-full py-3.5 px-6 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Capability Statement (PDF)</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              </Link>
              <Link
                href="/ngo/procurement-and-registration"
                className="w-full py-3 px-6 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-[#071124] font-bold text-xs inline-flex items-center justify-center"
              >
                CR12, KRA TCC &amp; ODPC Guide
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FaqAccordion faqs={NGO_FAQS} />
      <Footer />
    </div>
  );
}
