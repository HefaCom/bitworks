import Link from 'next/link';
import { ShieldCheck, Lock, FileCheck2, ArrowRight } from 'lucide-react';
import GeoNavigation from '../geo/GeoNavigation';
import Footer from '../Footer';
import ComplianceExplorer from './ComplianceExplorer';
import { getValidatedComplianceGuides } from '@/lib/programmatic/loader';

interface RegionalCompliancePageProps {
  region: 'us' | 'uk';
}

const REGION_FRAMEWORKS = {
  us: {
    badge: 'US Security & Regulatory Readiness',
    headline: 'Enterprise Compliance & Security Engineering for US Teams',
    intro:
      'BitWorks architects software aligned with HIPAA, SOC 2 Type II readiness, PCI-DSS Level 1, and ADA / WCAG 2.1 AA requirements—backed by mutual NDAs, AES-256 encryption, and audit-logged CI/CD workflows.',
    standards: [
      {
        title: 'HIPAA & HealthTech Privacy',
        detail: 'PHI encryption at rest/in transit, BAA-ready cloud VPCs, and immutable clinical audit logs.',
      },
      {
        title: 'SOC 2 Type II & ISO 27001 Controls',
        detail: 'Role-based access controls, least-privilege IAM, secret rotation, and automated vulnerability scanning.',
      },
      {
        title: 'ADA / WCAG Accessibility',
        detail: 'Semantic ARIA interfaces, keyboard navigation audits, and automated accessibility CI checks.',
      },
      {
        title: 'PCI-DSS Payment Isolation',
        detail: 'Tokenized Stripe, Plaid, and ACH payment pipelines with zero cardholder storage footprint.',
      },
    ],
    ctaHref: '/contact',
  },
  uk: {
    badge: 'UK Security & Regulatory Readiness',
    headline: 'Enterprise Compliance & Security Engineering for UK Organisations',
    intro:
      'BitWorks builds software aligned with UK GDPR, Data Protection Act 2019, Cyber Essentials Plus principles, Open Banking (CMA9), and FCA/NHS security standards—backed by full London timezone overlap.',
    standards: [
      {
        title: 'UK GDPR & DPA Privacy Engineering',
        detail: 'Data minimization, EU/UK region residency controls, DSR automation, and encrypted telemetry.',
      },
      {
        title: 'FCA & Open Banking Alignment',
        detail: 'Double-entry core ledgers, Maker-Checker approvals, and ISO 20022 financial audit trails.',
      },
      {
        title: 'Cyber Essentials & ISO 27001 Readiness',
        detail: 'Hardened container baselines, automated dependency scanning, and RBAC permission boundaries.',
      },
      {
        title: 'NHS Interoperability & Accessibility',
        detail: 'WCAG 2.1 AA public-sector UI compliance and HL7/FHIR healthcare data integration security.',
      },
    ],
    ctaHref: '/contact',
  },
} as const;

export default function RegionalCompliancePage({ region }: RegionalCompliancePageProps) {
  const complianceGuides = getValidatedComplianceGuides();
  const content = REGION_FRAMEWORKS[region];

  return (
    <div className="min-h-screen bg-slate-50 mt-16">
      <GeoNavigation region={region} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-14">
        <div className="rounded-3xl bg-[#07162C] text-white p-8 sm:p-12 border border-white/10 shadow-xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/10 text-[#E5A83B] mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{content.badge}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 max-w-4xl">
            {content.headline}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl mb-8">
            {content.intro}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {content.standards.map((std) => (
              <div
                key={std.title}
                className="p-5 rounded-2xl bg-white/[0.05] border border-white/10 space-y-2"
              >
                <FileCheck2 className="w-5 h-5 text-[#E5A83B]" />
                <h2 className="text-sm font-bold text-white">{std.title}</h2>
                <p className="text-xs text-slate-300 leading-relaxed">{std.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={content.ctaHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] text-xs font-extrabold uppercase tracking-wider transition-colors"
            >
              <Lock className="w-4 h-4" />
              <span>Request Security &amp; Compliance Review</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/compliance"
              className="text-xs font-bold text-slate-300 hover:text-white transition-colors"
            >
              View Global Compliance Hub →
            </Link>
          </div>
        </div>

        <section>
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#081836] tracking-tight">
              Statutory &amp; Technical Compliance Guides
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Explore detailed engineering implementation guides published by our compliance architecture team.
            </p>
          </div>
          <ComplianceExplorer initialComplianceGuides={complianceGuides} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

