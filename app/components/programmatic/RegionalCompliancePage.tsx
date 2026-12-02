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
    badge: 'US Security & Engineering Controls',
    headline: 'Security-First Software Engineering for US Teams',
    intro:
      'BitWorks implements practical engineering security controls—TLS 1.3 transport encryption, AES-256 encryption at rest, RBAC, tokenized Stripe/Plaid billing (reducing PCI scope), and WCAG 2.1 accessibility—hosted inside your US cloud VPC under mutual NDA.',
    standards: [
      {
        title: 'HealthTech Privacy Controls',
        detail: 'PHI encryption at rest/in transit, BAA-aligned client cloud VPC isolation, and immutable clinical audit logs.',
      },
      {
        title: 'Access & Change Control Practices',
        detail: 'Role-based access controls, least-privilege IAM, secret rotation, and automated CI dependency scanning.',
      },
      {
        title: 'ADA / WCAG Accessibility',
        detail: 'Semantic ARIA interfaces, keyboard navigation audits, and automated accessibility CI checks.',
      },
      {
        title: 'Tokenized Payment Isolation',
        detail: 'Hosted Stripe, Plaid, and ACH payment pipelines avoiding direct cardholder data storage.',
      },
    ],
    ctaHref: '/get-a-quote',
  },
  uk: {
    badge: 'UK Data Privacy & Engineering Controls',
    headline: 'Security-First Software Engineering for UK Organisations',
    intro:
      'BitWorks builds software aligned with UK data protection principles—data minimization, uk-london AWS residency, RBAC permissions, audit trails, and mutual NDAs—delivered during UK GMT/BST working hours.',
    standards: [
      {
        title: 'UK Data Protection By Design',
        detail: 'Data minimization, EU/UK region residency controls, DSR support workflows, and encrypted telemetry.',
      },
      {
        title: 'FinTech & Ledger Integrity',
        detail: 'Double-entry core ledgers, Maker-Checker approvals, and immutable financial transaction trails.',
      },
      {
        title: 'Hardened Infrastructure Baselines',
        detail: 'Minimal container images, automated dependency scanning, and RBAC permission boundaries.',
      },
      {
        title: 'Accessibility & Public Sector UI',
        detail: 'Semantic HTML, keyboard navigation, and WCAG 2.1 AA contrast and screen-reader standards.',
      },
    ],
    ctaHref: '/get-a-quote',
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

