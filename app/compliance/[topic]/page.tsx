import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import { getValidatedComplianceGuides, getComplianceGuideBySlug } from '@/lib/programmatic/loader';
import { buildMetadata, generateComplianceSchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { ShieldCheck, AlertOctagon, CheckCircle2, FileText, HelpCircle, ExternalLink } from 'lucide-react';

interface Props {
  params: Promise<{ topic: string }>;
}

export async function generateStaticParams() {
  const guides = getValidatedComplianceGuides();
  return guides.map((g) => ({
    topic: g.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const guide = getComplianceGuideBySlug(topic);
  if (!guide) return { title: 'Compliance Guide Not Found | BitWorks' };

  return buildMetadata(
    guide.title,
    guide.metaDescription,
    `/compliance/${topic}`,
    guide.lastVerified
  );
}

export default async function ComplianceLeafPage({ params }: Props) {
  const { topic } = await params;
  const guide = getComplianceGuideBySlug(topic);

  if (!guide) {
    notFound();
  }

  const links = getInternalLinksForPage(guide.slug, 'compliance');
  const schema = generateComplianceSchema(guide);

  const hireContext = {
    title: guide.h1,
    category: `${guide.authority} Statutory Compliance`,
    entityName: guide.authority,
    defaultService: 'Automation & Integration',
    suggestedScope: `Audit existing codebase and implement compliance architecture for ${guide.authority} (${guide.legalBasis}).`,
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navigation />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <div className="text-xs text-gray-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-[#0047AB]">Home</Link>
          <span>/</span>
          <Link href="/compliance" className="hover:text-[#0047AB]">Compliance Guides</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{guide.h1}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">
              Regulator: {guide.authority}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
              Deadline: {guide.deadlineOrFrequency}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {guide.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
            {guide.h1}
          </h1>

          <p className="text-xs text-gray-500 font-mono mb-6">
            Statutory Legal Basis: {guide.legalBasis}
          </p>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
            {guide.summary}
          </p>

          <div className="p-5 bg-red-50 rounded-2xl border border-red-200 text-xs text-red-900 space-y-1">
            <div className="flex items-center space-x-2 font-bold text-red-800">
              <AlertOctagon className="w-4 h-4" />
              <span>Statutory Penalty for Non-Compliance</span>
            </div>
            <p className="leading-relaxed">{guide.penaltyForNonCompliance}</p>
          </div>
        </div>

        {/* Applicability & Exemptions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Who Must Comply?</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 list-disc list-inside">
              {guide.applicableTo.map((a, i) => (
                <li key={i} className="leading-relaxed">{a}</li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>Permitted Exemptions</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 list-disc list-inside">
              {guide.exemptions.map((e, i) => (
                <li key={i} className="leading-relaxed">{e}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Step-by-Step Obligations Checklist */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <FileText className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Step-by-Step Compliance Checklist</h2>
          </div>
          <ol className="space-y-4">
            {guide.stepByStepObligations.map((step, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-gray-700">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-800 font-bold text-xs flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Substantive Technical Body rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={guide.body} />
        </section>

        {/* Dynamic Contextual Hire Us CTA Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Statutory Compliance Engineering"
          tagline={`Need guaranteed ${guide.authority} compliance? Our senior engineers perform rigorous technical audits, implement cryptographic fiscalization hooks, and secure statutory verification.`}
        />

        {/* Official Source Link */}
        <section className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm mb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-gray-600">
          <div>
            <strong className="text-gray-900 block">Official Regulator Resource:</strong>
            <span>Verified against {guide.authority} statutory gazettes and API specifications.</span>
          </div>
          <a
            href={guide.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-900 rounded-full font-bold transition-colors"
          >
            <span>Visit {guide.authority} Portal</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </section>

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <HelpCircle className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {guide.faq.map((f, idx) => (
              <div key={idx} className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{f.question}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mandatory 6-Slot Internal Link Module */}
        <InternalLinkSlots links={links} />
      </main>

      <StickyHireCta context={hireContext} />
      <Footer />
    </div>
  );
}
