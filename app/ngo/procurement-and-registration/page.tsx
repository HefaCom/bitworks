import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, FileText, ArrowRight, Check, Lock, Info } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { BUSINESS_INFO } from '@/lib/business-info';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';

export const metadata: Metadata = buildPageMetadata({
  path: '/ngo/procurement-and-registration',
  title: 'Procurement & Registration for NGO Buyers | BitWorks',
  description:
    'Verify BitWorks corporate registration, KRA tax compliance, Kenya ODPC data protection posture, PSEAH safeguarding policy, and RFP tender readiness.',
});

const STATUTORY_ITEMS = [
  {
    doc: 'Certificate of Incorporation & Recent CR12',
    status: 'Verified · Furnished Upon Formal RFP Shortlist',
    note: 'Never exposed openly to scrape bots; PDF supplied cleanly to evaluation panels.',
  },
  {
    doc: 'Valid KRA Tax Compliance Certificate (TCC)',
    status: 'Active iTax Compliance · Furnished Upon Request',
    note: 'All Kenyan NGO invoices emit KRA eTIMS QR tax fiscalization.',
  },
  {
    doc: 'Nairobi City County Unified Business Permit',
    status: 'Current Annual Permit · Furnished Upon Request',
    note: 'Westlands, Nairobi County registered office.',
  },
  {
    doc: 'Kenya Data Protection Act (2019) / ODPC Alignment',
    status: 'Privacy-by-Design Architecture & Client-Owned Hosting',
    note: 'Supports Data Processor DPA agreements & ODPC DPIA support for beneficiary workflows.',
  },
  {
    doc: 'Signed Safeguarding & PSEAH Code of Conduct',
    status: 'Zero-Tolerance Active Vendor Policy',
    note: 'Signed by leadership and required across field-supporting engineers & subcontractors.',
  },
  {
    doc: 'Anti-Corruption & Non-Debarment Declaration',
    status: 'Active Compliance Sign-Off Ready for RFP Pack',
    note: 'Full adherence to UN, World Bank, USAID & Kenya PPRA anti-bribery obligations.',
  },
];

const PROCUREMENT_FAQS: FaqEntry[] = [
  {
    q: 'How do NGO procurement officers request copies of BitWorks’ CR12 and KRA TCC?',
    a: 'Use our RFP Onboarding request link (`segment=ngo_me`) or email hello@bitworkske.com from your institutional domain. Confidential prequalification packs ship within 1 business day.',
  },
  {
    q: 'Is BitWorks aligned with Kenya’s Data Protection Act (ODPC), and how is beneficiary data isolated?',
    a: 'Yes. Because NGOs do not qualify for small-entity ODPC exemptions, our systems enforce data minimization, explicit consent capture, AES-256 encryption at rest, role segregation, and hosting under your NGO’s own cloud custody.',
  },
  {
    q: 'Do all staff and subcontractors sign a PSEAH Safeguarding Code of Conduct?',
    a: 'Yes. Every contractor touching beneficiary databases or visiting field partner offices completes reference vetting and signs our zero-tolerance PSEAH Safeguarding Declaration.',
  },
  {
    q: 'Does BitWorks issue KRA eTIMS-compliant tax invoices and accept NGO Local Purchase Orders (LPOs)?',
    a: 'Yes. We issue full KRA eTIMS-signed tax invoices with QR validation codes and contract cleanly against formal NGO LPOs with milestone payment splits.',
  },
  {
    q: 'Can BitWorks contract in either KES or USD depending on our donor grant currency?',
    a: 'Yes. Both Kenya Shilling (`KES`) local bank transfers and `USD`/`GBP` international institutional wires are supported seamlessly.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'Procurement & Compliance Guide for NGO and Donor Buyers',
      url: 'https://www.bitworkske.com/ngo/procurement-and-registration',
    },
    {
      '@type': 'Organization',
      name: BUSINESS_INFO.legalName,
      url: BUSINESS_INFO.website,
      email: BUSINESS_INFO.email,
      telephone: BUSINESS_INFO.telephone,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'NGOs & M&E', item: 'https://www.bitworkske.com/ngo' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Procurement & Registration',
          item: 'https://www.bitworkske.com/ngo/procurement-and-registration',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: PROCUREMENT_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function NgoProcurementPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode="DUE DILIGENCE // CR12 · ODPC · PSEAH"
        breadcrumbs={[{ label: 'NGOs & M&E', href: '/ngo' }, { label: 'Procurement & Registration' }]}
        eyebrow="Vendor Prequalification · SLA: 3–5 Business Days"
        eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Procurement &amp; Compliance Guide for"
        accentWord="NGO & Donor Buyers"
        subtitle="Verify statutory vendor documentation readiness, Kenya Data Protection Act (2019) safeguards, signed PSEAH commitments, and KRA eTIMS LPO billing terms before onboarding BitWorks."
        primaryCta={{ label: 'Request Vendor Onboarding Pack', href: '/get-a-quote?segment=ngo_me&topic=procurement' }}
        secondaryCta={{ label: 'View Capability Statement', href: '/ngo/capability-statement' }}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-16">
        {/* Statutory Checklist Table */}
        <section className="space-y-6">
          <SectionHeader
            eyebrow="Due Diligence Matrix"
            title="Statutory &amp; Governance Documentation Readiness"
            subtitle="To prevent identity scraping, raw CR12 and iTax PDFs are furnished confidentially to institutional procurement panels rather than indexed publicly."
          />

          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200">
            {STATUTORY_ITEMS.map((item, idx) => (
              <div
                key={item.doc}
                className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-3 items-center hover:bg-[#F5F8FC] transition-colors"
              >
                <div className="md:col-span-7">
                  <div className="font-bold text-sm text-[#071124] flex items-center gap-2.5">
                    <span className="font-mono text-xs text-slate-400">{String(idx + 1).padStart(2, '0')}</span>
                    <FileText className="w-4 h-4 text-[#0047AB] shrink-0" aria-hidden="true" />
                    <span>{item.doc}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 pl-12">{item.note}</p>
                </div>
                <div className="md:col-span-5 md:text-right">
                  <span className="inline-block text-[11px] font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Kenya ODPC 2019 & PSEAH Safeguarding Two-Pane Split */}
        <section className="grid grid-cols-1 md:grid-cols-2 border border-slate-200 rounded-2xl overflow-hidden bg-white divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-[#0047AB] uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kenya Data Protection Act (2019)</span>
            </div>
            <h2 className="text-xl font-extrabold text-[#071124]">Beneficiary Privacy By Design</h2>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#071124]">Data Minimization:</strong> Capture only identifiers genuinely required for
                  indicator disaggregation or CVA reconciliation.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#071124]">Role Segregation:</strong> Enumerators see only assigned field queues; sensitive
                  health/protection notes isolate behind strict least-privilege RBAC.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#071124]">100% Synthetic Demo Policy:</strong> Live client/beneficiary data is strictly
                  prohibited inside public sandboxes or sales previews.
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-[#050C1B] text-white p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-[#00C896] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Safeguarding &amp; PSEAH Commitment</span>
              </div>
              <h2 className="text-xl font-extrabold mt-2">Zero-Tolerance Code of Conduct</h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed">
                BitWorks enforces zero tolerance for sexual exploitation, abuse, harassment, or child endangerment across
                every full-time engineer and external contractor—backed by mandatory reference checks and rapid leadership
                reporting escalation ({BUSINESS_INFO.email}).
              </p>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] p-4 text-xs text-slate-300 flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Honest disclosure: BitWorks aligns engineering with OWASP ASVS and Kenya ODPC principles without falsely
                advertising unissued ISO 27001 or SOC 2 certifications.
              </span>
            </div>
          </div>
        </section>

        {/* Contracts & LPO Footer */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
              Contracts &amp; Billing
            </span>
            <h2 className="text-xl font-extrabold text-[#071124] mt-1">
              LPO Friendly · KRA eTIMS Invoicing · 3–5 Day Tender SLA
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Full technical proposal + financial budget + statutory compliance dossier delivered cleanly in 3–5 business
              days.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/get-a-quote?segment=ngo_me&topic=procurement"
              className="px-6 py-3 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Request Vendor Dossier</span>
              <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
            </Link>
            <Link
              href="/about/security-and-compliance"
              className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-[#071124] font-bold text-xs sm:text-sm transition-colors"
            >
              Technical Security Posture
            </Link>
          </div>
        </section>
      </main>

      <FaqAccordion faqs={PROCUREMENT_FAQS} />
      <Footer />
    </div>
  );
}
