import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import { getValidatedIndustrySolutions, getIndustrySolutionBySlug } from '@/lib/programmatic/loader';
import { buildMetadata, generateIndustrySchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { Building2, CheckCircle2, ShieldCheck, Layers, HelpCircle, ArrowRight } from 'lucide-react';

interface Props {
  params: Promise<{ industry: string }>;
}

export async function generateStaticParams() {
  const industries = getValidatedIndustrySolutions();
  return industries.map((i) => ({
    industry: i.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const ind = getIndustrySolutionBySlug(industry);
  if (!ind) return { title: 'Industry Solution Not Found | BitWorks' };

  return buildMetadata(
    ind.title,
    ind.metaDescription,
    `/industries/${industry}`,
    ind.lastVerified
  );
}

export default async function IndustryLeafPage({ params }: Props) {
  const { industry } = await params;
  const ind = getIndustrySolutionBySlug(industry);

  if (!ind) {
    notFound();
  }

  const links = getInternalLinksForPage(ind.slug, 'industry');
  const schema = generateIndustrySchema(ind);

  const hireContext = {
    title: `${ind.industryName} Digital Transformation`,
    category: `${ind.industryName} Enterprise Architecture`,
    entityName: ind.industryName,
    defaultService: 'Web & Mobile Development',
    suggestedScope: `Custom enterprise digital system architecture, automated workflows, and payment integrations for ${ind.industryName}.`,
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
          <Link href="/industries" className="hover:text-[#0047AB]">Industries</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{ind.industryName}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#0047AB] uppercase tracking-wider">
              {ind.industryName}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {ind.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
            {ind.h1}
          </h1>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
            {ind.summary}
          </p>

          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200">
            <strong className="text-xs font-bold text-gray-900 uppercase tracking-wider block mb-2">
              Core Industry Workflow Architecture:
            </strong>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{ind.coreWorkflow}</p>
          </div>
        </div>

        {/* Tech Stack & Key Integrations */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <Layers className="w-5 h-5 text-[#0047AB]" />
              <span>Recommended Architecture Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {ind.typicalTechStack.map((tech, idx) => (
                <span key={idx} className="px-3.5 py-1.5 bg-blue-50 text-[#0047AB] rounded-full text-xs font-semibold border border-blue-100">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>Key Integrations & Payment Rails</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {ind.keyIntegrations.map((integ, idx) => (
                <span key={idx} className="px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold border border-emerald-100">
                  {integ}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study Highlight */}
        <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8 sm:p-10 rounded-3xl shadow-xl mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 block mb-2">
            Verified Case Study
          </span>
          <h2 className="text-2xl font-extrabold mb-4">{ind.caseStudyHighlight.title}</h2>
          <div className="space-y-4 text-xs sm:text-sm text-gray-300">
            <div>
              <strong className="text-white block mb-1">Operational Challenge:</strong>
              {ind.caseStudyHighlight.challenge}
            </div>
            <div>
              <strong className="text-white block mb-1">Engineered Solution:</strong>
              {ind.caseStudyHighlight.solution}
            </div>
            <div className="text-emerald-400 font-semibold pt-1 border-t border-gray-700/60">
              <strong className="text-white block mb-1">Measurable Business Outcome:</strong>
              {ind.caseStudyHighlight.outcome}
            </div>
          </div>
        </section>

        {/* Substantive Technical Body rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={ind.body} />
        </section>

        {/* Dynamic Contextual Hire Us Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Enterprise Industry Engineering"
          tagline={`Need custom software tailored to the unique operational workflows of ${ind.industryName}? BitWorks engineers build, deploy, and support enterprise-grade systems.`}
        />

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <HelpCircle className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {ind.faq.map((f, idx) => (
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
