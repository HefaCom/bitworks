import type { Metadata } from 'next';
import Link from 'next/link';
import { FileCheck2, ShieldCheck, ArrowRight, Building2, Check, Info } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { BUSINESS_INFO } from '@/lib/business-info';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import CapabilityStatementClient from './CapabilityStatementClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/ngo/capability-statement',
  title: 'BitWorks Capability Statement for NGOs & Donors',
  description:
    'Review BitWorks technical capability statement for NGO and donor-funded software projects in Kenya: M&E pipelines, M-Pesa CVA, ODPC security, and SLAs.',
});

const CAPABILITY_FAQS: FaqEntry[] = [
  {
    q: 'Can we save a clean PDF copy of this capability statement for our RFP vendor file?',
    a: 'Yes—click "Save Capability Statement (PDF)" above to export or print a clean formatted vendor profile straight to PDF, or download our plain-text summary annex.',
  },
  {
    q: 'Does BitWorks claim pre-endorsement from the UN, USAID, FCDO, or EU?',
    a: 'No. BitWorks is an independent private Kenyan software engineering contractor fulfilling institutional statutory, data protection, and technical RFP criteria with zero implied donor endorsement.',
  },
  {
    q: 'Who owns software intellectual property and beneficiary databases after grant closeout?',
    a: 'Your contracting organization owns 100% of custom source code repositories, PostgreSQL databases, and deployment accounts permanently upon milestone completion.',
  },
  {
    q: 'Can BitWorks submit full CR12, KRA TCC, and County Permit PDFs upon shortlist?',
    a: 'Yes. Statutory registration certificates, signed PSEAH Safeguarding declarations, and KRA iTax compliance documentation are shared confidentially in response to formal RFP tender requests.',
  },
  {
    q: 'What commercial case studies prove BitWorks’ M-Pesa, security, and offline engineering depth?',
    a: 'Explore Penta-O SACCO Core Banking (double-entry ledgers + M-Pesa STK/B2C reconciliation), MediConsult (role-isolated clinical EMR & bookings), and HaoSwipe / AgriTech field apps.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'BitWorks Capability Statement for NGOs and Donor Programs',
      url: 'https://www.bitworkske.com/ngo/capability-statement',
    },
    {
      '@type': 'Organization',
      name: BUSINESS_INFO.legalName,
      url: BUSINESS_INFO.website,
      email: BUSINESS_INFO.email,
      telephone: BUSINESS_INFO.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS_INFO.address.streetAddress,
        addressLocality: BUSINESS_INFO.address.addressLocality,
        addressCountry: 'KE',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'NGOs & M&E', item: 'https://www.bitworkske.com/ngo' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Capability Statement',
          item: 'https://www.bitworkske.com/ngo/capability-statement',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: CAPABILITY_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function CapabilityStatementPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="print:hidden">
        <Navigation />
        <StudioPageHero
          variant="porcelain"
          specCode="RFP DOSSIER // BW-NGO-01"
          breadcrumbs={[{ label: 'NGOs & M&E', href: '/ngo' }, { label: 'Capability Statement' }]}
          eyebrow="RFP Vendor Prequalification Profile · East Africa"
          eyebrowIcon={<FileCheck2 className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
          title="BitWorks Capability Statement for"
          accentWord="NGOs & Donors"
          subtitle="Structured corporate profile, M&E engineering competencies, Kenya ODPC security controls, and milestone SLAs formatted directly for evaluation panels."
          primaryCta={{ label: 'Request Full RFP Tender Pack', href: '/get-a-quote?segment=ngo_me&topic=rfp' }}
          secondaryCta={{ label: 'CR12, KRA & ODPC Compliance', href: '/ngo/procurement-and-registration' }}
        />
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <CapabilityStatementClient
          legalName={BUSINESS_INFO.legalName}
          address={BUSINESS_INFO.address.displayAddress}
          email={BUSINESS_INFO.email}
          phone={BUSINESS_INFO.telephone}
        />

        {/* Swiss Institutional Briefing Document */}
        <article className="bg-white rounded-3xl border border-slate-200 overflow-hidden print:border-0">
          <div className="px-6 sm:px-10 py-6 bg-[#050C1B] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:bg-white print:text-[#071124] print:border-b print:border-slate-300">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#E5A83B] print:text-[#0047AB]">
                Institutional Software &amp; M&amp;E Engineering Dossier
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-1 tracking-tight">
                {BUSINESS_INFO.legalName} — Vendor Capability Profile
              </h2>
            </div>
            <span className="text-[11px] font-mono text-slate-300 border border-white/15 px-3 py-1 rounded-full print:text-slate-600 print:border-slate-300">
              NAIROBI, KENYA // EAST AFRICA
            </span>
          </div>

          <div className="p-6 sm:p-10 space-y-12">
            {/* Section 1: Corporate Identity Ledger */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <span className="text-xs font-mono font-bold text-[#0047AB]">01</span>
                <h2 className="text-lg font-extrabold text-[#071124]">Corporate Identity &amp; Statutory Standing</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs sm:text-sm">
                <div className="divide-y divide-slate-200">
                  <div className="p-4">
                    <span className="text-[11px] font-mono uppercase text-slate-400 block">Operating Entity Name</span>
                    <strong className="text-[#071124] mt-0.5 block">{BUSINESS_INFO.legalName}</strong>
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-mono uppercase text-slate-400 block">RFP &amp; Procurement Desk</span>
                    <strong className="text-[#071124] mt-0.5 block">
                      {BUSINESS_INFO.email} · {BUSINESS_INFO.telephone}
                    </strong>
                  </div>
                </div>
                <div className="divide-y divide-slate-200">
                  <div className="p-4">
                    <span className="text-[11px] font-mono uppercase text-slate-400 block">Registered Studio Office</span>
                    <strong className="text-[#071124] mt-0.5 block">{BUSINESS_INFO.address.displayAddress}</strong>
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-mono uppercase text-slate-400 block">
                      Statutory Pack (CR12, KRA TCC, Permit)
                    </span>
                    <strong className="text-[#0047AB] mt-0.5 block">
                      Furnished upon confidential tender shortlist
                    </strong>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Executive Summary */}
            <section className="space-y-3">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <span className="text-xs font-mono font-bold text-[#0047AB]">02</span>
                <h2 className="text-lg font-extrabold text-[#071124]">Executive Mandate</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                BitWorks is a Nairobi-based software engineering studio building reliable M&amp;E data pipelines, open-source
                KoboToolbox &amp; ODK Central integrations, beneficiary management &amp; deduplication systems, and Safaricom
                Daraja M-Pesa CVA reconciliation platforms for implementing partners operating across Kenya and East Africa.
              </p>
            </section>

            {/* Section 3: Technical Competencies Table */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <span className="text-xs font-mono font-bold text-[#0047AB]">03</span>
                <h2 className="text-lg font-extrabold text-[#071124]">Five Core NGO Technical Competencies</h2>
              </div>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden text-sm">
                {[
                  {
                    title: 'Open M&E Pipelines (Kobo / ODK Central)',
                    body: 'Self-hosted ODK Central & Kobo v2 API sync engines, repeat-group SQL flattening, PostgreSQL warehouses, and live Power BI or Web ITT dashboards.',
                  },
                  {
                    title: 'Offline-First ASAL Field Systems',
                    body: 'Android/Flutter & PWA SQLite data collection resilient to zero connectivity in ASAL counties with conflict-safe background UUID sync.',
                  },
                  {
                    title: 'Beneficiary Registries & Deduplication',
                    body: 'Fuzzy matching, salted National ID/phone hashes, household graph mapping, and strict role-based isolation.',
                  },
                  {
                    title: 'M-Pesa CVA B2C Reconciliation',
                    body: 'Maker-checker B2C disbursement pipelines tying Safaricom ConversationIDs directly to approved recipient rosters & acquittal CSVs.',
                  },
                  {
                    title: 'National Health & Donor Reporting Sync',
                    body: 'Integration middleware linking field pipelines cleanly into DHIS2 indicators and USAID, FCDO & EU quarterly exports.',
                  },
                ].map((item, idx) => (
                  <div key={item.title} className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                    <div className="md:col-span-5 font-bold text-[#071124] flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#00C896]">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{item.title}</span>
                    </div>
                    <p className="md:col-span-7 text-xs sm:text-sm text-slate-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: Security & ODPC Controls */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <span className="text-xs font-mono font-bold text-[#0047AB]">04</span>
                <h2 className="text-lg font-extrabold text-[#071124] flex items-center gap-2">
                  <span>Technical Security &amp; Kenya ODPC Commitments</span>
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs sm:text-sm">
                <div className="p-4 space-y-1.5">
                  <div className="font-bold text-[#071124] flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                    100% Client IP Custody
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Deployed inside NGO-owned cloud VPS or AWS accounts with complete repository handover and zero per-seat fees.
                  </p>
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="font-bold text-[#071124] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
                    Controls Implemented
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    TLS 1.3 encryption, AES-256 daily snapshots, RBAC least-privilege isolation, and immutable DQA edit audit logs.
                  </p>
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="font-bold text-[#071124]">Honest Certification Posture</div>
                  <p className="text-slate-600 leading-relaxed">
                    Engineered around OWASP ASVS and Kenya Data Protection Act (2019); we make zero unissued ISO 27001 or SOC 2 claims.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 5: Verifiable Case Precedents */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 pb-2 border-b border-slate-200">
                <span className="text-xs font-mono font-bold text-[#0047AB]">05</span>
                <h2 className="text-lg font-extrabold text-[#071124]">
                  Selected Verifiable Engineering Precedents
                </h2>
              </div>
              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-[#0047AB] shrink-0" aria-hidden="true" />
                <span>
                  Commercial architectures demonstrating audited M-Pesa ledgers, offline field resilience, and role isolation.
                </span>
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 border border-slate-200 rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 text-xs sm:text-sm">
                <Link
                  href="/case-studies/penta-o-sacco-core-banking"
                  className="p-4 hover:bg-[#F5F8FC] transition-colors block"
                >
                  <Building2 className="w-4 h-4 text-[#0047AB] mb-2" aria-hidden="true" />
                  <strong className="block text-[#071124]">Penta-O SACCO Core Ledger</strong>
                  <span className="text-slate-600 mt-1 block">FinTech: Atomic ledger + M-Pesa C2B/B2C reconciliation.</span>
                </Link>
                <Link
                  href="/case-studies/mediconsult-clinic-booking"
                  className="p-4 hover:bg-[#F5F8FC] transition-colors block"
                >
                  <ShieldCheck className="w-4 h-4 text-[#00C896] mb-2" aria-hidden="true" />
                  <strong className="block text-[#071124]">MediConsult HealthTech EMR</strong>
                  <span className="text-slate-600 mt-1 block">HealthTech: Role-segregated clinical vs billing workflows.</span>
                </Link>
                <Link
                  href="/case-studies/agritech-yield-forecasting"
                  className="p-4 hover:bg-[#F5F8FC] transition-colors block"
                >
                  <FileCheck2 className="w-4 h-4 text-amber-600 mb-2" aria-hidden="true" />
                  <strong className="block text-[#071124]">AgriTech Yield Analytics</strong>
                  <span className="text-slate-600 mt-1 block">Field Data: Low-bandwidth multi-county aggregation &amp; charts.</span>
                </Link>
              </div>
            </section>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 print:hidden">
              <Link href="/ngo/procurement-and-registration" className="text-xs sm:text-sm font-mono font-bold text-[#0047AB] hover:underline inline-flex items-center gap-1">
                <span>Inspect CR12, KRA TCC &amp; PSEAH Procurement Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/pricing/me-system" className="text-xs sm:text-sm font-mono font-bold text-[#071124] hover:text-[#0047AB] inline-flex items-center gap-1">
                <span>View Grant-Cycle M&amp;E Pricing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <div className="print:hidden">
        <FaqAccordion faqs={CAPABILITY_FAQS} />
        <Footer />
      </div>
    </div>
  );
}
