import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ArrowRight, ShieldAlert, Check, FileText } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import BuyersGuideDownloadClient from './BuyersGuideDownloadClient';
import SectionHeader from '@/app/components/studio/SectionHeader';

export const metadata: Metadata = buildPageMetadata({
  path: '/resources/me-systems-buyers-guide',
  title: "M&E Systems Buyer's Guide for NGOs (2026) | BitWorks",
  description:
    "Practical buyer's guide for procuring NGO M&E software in East Africa: RFP checklists, build vs SaaS costs, ODPC clauses, and TOR scoping templates.",
});

const BUYER_FAQS: FaqEntry[] = [
  {
    q: 'What are the top 5 mandatory requirements to put inside an NGO M&E software RFP?',
    a: 'Require (1) 100% client source-code & PostgreSQL database ownership, (2) offline XLSForm/SQLite sync with UUID deduplication, (3) DQA audit lineage back to raw surveys, (4) role-isolated Kenya ODPC data controls, and (5) transparent Year-2 cloud/SLA estimates.',
  },
  {
    q: 'Should NGOs insist on source code and database ownership in custom vendor contracts?',
    a: 'Yes. Without clear repository IP ownership, vendors can hold program archives hostage behind recurring annual license renewals long after a grant ends.',
  },
  {
    q: 'How do we budget realistically for Year 2 maintenance inside a multi-year grant?',
    a: 'Allocate ~$15–$50/month for direct NGO cloud hosting plus an optional 10–15% annual maintenance SLA covering XLSForm updates and database backups.',
  },
  {
    q: 'What Kenya-specific data protection terms should every M&E vendor sign?',
    a: 'Require explicit Data Processor confidentiality clauses aligned with the Kenya Data Protection Act (2019), synthetic test-data rules, and DPIA support prior to any biometric collection.',
  },
  {
    q: 'When is it a mistake to commission a custom M&E platform?',
    a: 'When an organization collects under 5,000 simple forms per month inside one project—free KoboToolbox Community paired with clean Excel templates wins easily at that stage.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: "M&E Systems Buyer's Guide for NGOs and Grant Teams",
      description:
        "Practical buyer's guide for procuring NGO M&E software in East Africa: RFP checklists, build vs SaaS costs, ODPC clauses, and TOR scoping templates.",
      url: 'https://www.bitworkske.com/resources/me-systems-buyers-guide',
      author: { '@type': 'Organization', name: 'BitWorks Engineering' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'NGOs & M&E', item: 'https://www.bitworkske.com/ngo' },
        {
          '@type': 'ListItem',
          position: 3,
          name: "M&E Systems Buyer's Guide",
          item: 'https://www.bitworkske.com/resources/me-systems-buyers-guide',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: BUYER_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function MeSystemsBuyersGuidePage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode="HANDBOOK // NGO RFP TOR"
        breadcrumbs={[{ label: 'NGOs & M&E', href: '/ngo' }, { label: "M&E Buyer's Guide" }]}
        eyebrow="Free TOR & RFP Playbook · East Africa Grant Teams"
        eyebrowIcon={<BookOpen className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="M&amp;E Systems Buyer’s Guide for"
        accentWord="NGOs & Grant Teams"
        subtitle="An unbiased handbook for writing software Terms of Reference (TORs), auditing 3-year SaaS vs custom ownership costs, enforcing Kenya ODPC compliance, and spotting agency red flags."
        primaryCta={{ label: 'View BitWorks Capability Statement', href: '/ngo/capability-statement' }}
        secondaryCta={{ label: 'Compare Custom vs SaaS TCO', href: '/compare/custom-me-system-vs-off-the-shelf' }}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        <BuyersGuideDownloadClient />

        {/* Step 1 & Step 2 Editorial Two-Pane Sheet */}
        <section className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 rounded-2xl overflow-hidden bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="p-6 sm:p-8 space-y-4">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
              CHAPTER 01 // RIGHT-SIZE SCOPE
            </span>
            <h2 className="text-xl font-extrabold text-[#071124]">Map Your Real Program Complexity</h2>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="text-[#071124]">Single Grant (&lt;5,000 forms/mo):</strong> Use free KoboToolbox + structured Excel. Skip custom
                engineering.
              </li>
              <li>
                <strong className="text-[#071124]">Mid-Size Consortium (Multi-County):</strong> Keep ODK Collect or Kobo in field, add custom SQL
                warehouse + web/Power BI portal ($3.5k–$12k).
              </li>
              <li>
                <strong className="text-[#071124]">Cash Transfers / National Health / Multi-Donor:</strong> Require master beneficiary deduplication,
                Safaricom B2C approval controls &amp; DHIS2 sync.
              </li>
            </ul>
          </div>

          <div className="p-6 sm:p-8 space-y-4 bg-[#FAFBFC] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                CHAPTER 02 // 3-YEAR TCO AUDIT
              </span>
              <h2 className="text-xl font-extrabold text-[#071124]">Audit Build vs SaaS Costs Honestly</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                SaaS tools like ActivityInfo, TolaData, and DevResults deploy quickly for basic tracker forms—yet ongoing
                per-seat and annual USD/EUR charges accumulate over 3–5 year grants. Compare exact multi-year figures
                before publishing tender budgets.
              </p>
            </div>
            <div className="pt-2 flex flex-col gap-2 text-xs font-mono font-bold">
              <Link href="/compare/custom-me-system-vs-off-the-shelf" className="text-[#0047AB] hover:underline">
                Read Full Custom vs Off-the-Shelf Comparison →
              </Link>
              <Link href="/pricing/me-system" className="text-[#071124] hover:text-[#0047AB]">
                View Grant Pricing Models →
              </Link>
            </div>
          </div>
        </section>

        {/* Step 3: Mandatory RFP Clauses */}
        <section className="space-y-6">
          <SectionHeader
            eyebrow="Chapter 03 // Copy Into Every Software TOR"
            title="Five Non-Negotiable Technical &amp; Legal RFP Clauses"
            rightSlot={<FileText className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />}
          />

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200 text-xs sm:text-sm">
            {[
              {
                num: 'CLAUSE 01',
                t: 'Clean Source & Database Ownership',
                d: 'Source repositories and PostgreSQL/SQL schemas deploy inside the NGO’s cloud account with unrestricted access after handover.',
              },
              {
                num: 'CLAUSE 02',
                t: 'Zero-Signal ASAL Resilience',
                d: 'Handsets must store complete questionnaires offline with UUID collision safety rather than failing on patchy rural links.',
              },
              {
                num: 'CLAUSE 03',
                t: 'DQA Drill-Down Audit Trails',
                d: 'Every rolled-up indicator must preserve audit history linking figures straight to source surveyor IDs and timestamps.',
              },
              {
                num: 'CLAUSE 04',
                t: 'Kenya ODPC 2019 Safeguards',
                d: 'Strict role-based isolation, consent tracking, encrypted backups, and zero real PII inside staging/demo sandboxes.',
              },
              {
                num: 'CLAUSE 05',
                t: 'End-of-Grant Hosting Continuity',
                d: 'Must operate sustainably on low-cost generic VPS hosting (~$15–$50/mo) after donor funds conclude.',
              },
            ].map((item) => (
              <div key={item.num} className="p-5 flex items-start gap-4">
                <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#0047AB] block">{item.num}</span>
                  <strong className="text-[#071124] text-sm sm:text-base block mt-0.5">{item.t}</strong>
                  <span className="text-slate-600 mt-1 block leading-relaxed">{item.d}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Step 4: Agency Red Flags Obsidian Panel */}
        <section className="rounded-3xl bg-[#050C1B] text-white p-6 sm:p-8 border border-white/[0.12] space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#E5A83B]">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>Chapter 04 // Procurement Evaluation Guards</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Red Flags When Vetting Software Vendors</h2>
          <ul className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/[0.08] pt-4">
            <li>• Vendors claiming unverified ISO 27001 / SOC 2 Type II seals without sharing verifiable registration IDs.</li>
            <li>• Proposals refusing Git source code delivery—locking your program into closed proprietary subscriptions.</li>
            <li>• Custom hardcoding survey fields in static code rather than flexible XLSForm / Kobo / ODK schemas.</li>
            <li>• Inability to produce valid Kenyan CR12, KRA Tax Compliance Certificate, or PSEAH policies cleanly.</li>
          </ul>
          <div className="pt-2">
            <Link
              href="/ngo/procurement-and-registration"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs inline-flex items-center gap-1.5 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
            >
              <span>Check BitWorks Statutory Compliance Pack</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <FaqAccordion faqs={BUYER_FAQS} />
      <Footer />
    </div>
  );
}
