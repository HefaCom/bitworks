import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Lock, ShieldCheck, Check, FileCheck2 } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: '/about/security-and-compliance',
  title: 'Security & Compliance Practices | BitWorks',
  description:
    'Inspect BitWorks’ implemented security controls: TLS 1.3, RBAC, IP ownership, mutual NDAs, Kenya Data Protection Act 2019 alignment, and clean SSDLC.',
});

const SECURITY_CONTROLS = [
  {
    title: 'Transport & Data Encryption',
    detail: 'TLS 1.3 enforced on all endpoints alongside KMS-backed AES-256 encryption at rest in client-controlled cloud regions.',
  },
  {
    title: 'Least-Privilege RBAC & Audit Logs',
    detail: 'Maker-checker approval workflows, role-scoped JWT/session checks, and immutable ledger/mutation audit trails.',
  },
  {
    title: 'Parameterized Queries & Input Hygiene',
    detail: 'Strict Zod payload validation, prepared SQL statements (eliminating SQL injection), rate limiting, and CSP/security headers.',
  },
  {
    title: 'Synthetic Staging Seed Policy',
    detail: 'Developers never download live customer or beneficiary PII onto local machines—staging uses synthetic test fixtures only.',
  },
  {
    title: '100% Client IP & Mutual NDAs',
    detail: 'Mutual confidentiality agreements signed pre-discovery; code pushes directly into client-owned repositories.',
  },
  {
    title: 'Regional Privacy Alignment (ODPC / GDPR)',
    detail: 'Systems architected around Kenya Data Protection Act (2019) lawful-basis controls and EU/UK GDPR regional VPC data residency.',
  },
];

const SECURITY_FAQS = [
  {
    q: 'Is BitWorks ISO 27001 or SOC 2 certified?',
    a: 'No — we do not display unverified audit certifications. Instead, we implement concrete OWASP ASVS, TLS 1.3, least-privilege RBAC, and automated CI dependency checks inside your own cloud VPC environments.',
  },
  {
    q: 'Where is production application and beneficiary data hosted?',
    a: 'Your organization chooses and owns the AWS, Google Cloud, Azure, DigitalOcean, or local Kenyan hosting account in Kenya/South Africa, EU, UK, or US regions.',
  },
  {
    q: 'Do developers download live customer or beneficiary PII onto personal laptops?',
    a: 'No. Local development and staging environments run on anonymized or synthetic datasets only, keeping production PII locked behind strict IAM.',
  },
  {
    q: 'How do US and UK companies secure intellectual property (IP) under BitWorks contracts?',
    a: 'All master service agreements assign 100% source code ownership and commercial IP to your company upon payment, backed by direct commits into your own GitHub organization.',
  },
  {
    q: 'How does BitWorks handle NGO beneficiary data under Kenya Data Protection Act (2019)?',
    a: 'We build consent tracking flags, role-restricted exports (separating PII from aggregate M&E indicators), encrypted field sync, and audit logs aligned with ODPC principles.',
  },
];

export default function SecurityAndCompliancePage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.bitworkske.com/about' },
      { '@type': 'ListItem', position: 3, name: 'Security & Compliance', item: 'https://www.bitworkske.com/about/security-and-compliance' },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SECURITY_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode="SECURITY // OWASP + ODPC"
        breadcrumbs={[{ label: 'About', href: '/about' }, { label: 'Security & Compliance' }]}
        eyebrow="Honest Application Security Posture"
        eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Security, IP ownership &amp;"
        accentWord="compliance controls"
        subtitle="Practical security engineering implemented across every repository—aligning with OWASP ASVS, Kenya Data Protection Act (2019), and client VPC compliance without inflated paper claims."
        primaryCta={{ label: 'Schedule Security Review', href: '/book-a-call' }}
        secondaryCta={{ label: 'NGO Procurement Portal', href: '/ngo/procurement-and-registration' }}
      />

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            eyebrow="Implemented Architecture Controls"
            title="Six Baseline Security &amp; Custody Safeguards"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {SECURITY_CONTROLS.map((ctrl, idx) => (
              <div key={ctrl.title} className="p-6 sm:p-8 space-y-3 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                    CTRL // {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Check className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                </div>
                <h2 className="text-lg font-extrabold text-[#071124] tracking-tight">{ctrl.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ctrl.detail}</p>
              </div>
            ))}
          </div>

          <DeviceStageFrame pathLabel="hardening.sprint / owasp-odpc" badge="Dedicated Sprint">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[#00C896] uppercase tracking-wider">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hardening Sprint Available</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Need an OWASP, Daraja Security, or ODPC Readiness Hardening Pass?
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Start with our free 48-hour technical audit or commission a dedicated Security &amp; ODPC Hardening
                  Sprint (KSh 95,000 – KSh 220,000).
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/free-technical-audit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
                >
                  Free 48h Audit <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/ngo/procurement-and-registration"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.14] text-white text-xs font-semibold transition-colors"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" /> NGO Procurement Pack
                </Link>
              </div>
            </div>
          </DeviceStageFrame>
        </div>
      </section>

      <FaqAccordion faqs={SECURITY_FAQS} />
      <Footer />
    </div>
  );
}
