import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import { getValidatedGlossaryTerms, getGlossaryTermBySlug } from '@/lib/programmatic/loader';
import { buildMetadata, generateGlossarySchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { BookOpen, AlertTriangle, Layers } from 'lucide-react';

interface Props {
  params: Promise<{ term: string }>;
}

export async function generateStaticParams() {
  const terms = getValidatedGlossaryTerms();
  return terms.map((t) => ({
    term: t.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { term } = await params;
  const glossary = getGlossaryTermBySlug(term);
  if (!glossary) return { title: 'Term Not Found | BitWorks' };

  return buildMetadata(
    glossary.title,
    glossary.metaDescription,
    `/glossary/${term}`,
    glossary.lastVerified
  );
}

export default async function GlossaryLeafPage({ params }: Props) {
  const { term } = await params;
  const glossary = getGlossaryTermBySlug(term);

  if (!glossary) {
    notFound();
  }

  const links = getInternalLinksForPage(glossary.slug, 'glossary');
  const schema = generateGlossarySchema(glossary);

  const hireContext = {
    title: `${glossary.term} Implementation`,
    category: 'Fintech Engineering & Custom Architecture',
    entityName: glossary.term,
    defaultService: 'Web & Mobile Development',
    suggestedScope: `Engineering consultation and custom implementation of ${glossary.term} within our production platform.`,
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
          <Link href="/glossary" className="hover:text-[#0047AB]">Glossary</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{glossary.term}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#0047AB] uppercase tracking-wider">
              Fintech & API Architecture
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {glossary.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
            {glossary.h1}
          </h1>

          <div className="p-6 bg-blue-50/70 border border-blue-200 rounded-2xl mb-8">
            <strong className="text-xs font-bold uppercase tracking-wider text-[#0047AB] block mb-2">
              Official Definition
            </strong>
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed font-medium">
              {glossary.shortDefinition}
            </p>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed">
            <div>
              <strong className="text-gray-900 block font-bold mb-1">Kenyan Production Context & Case:</strong>
              <p className="bg-gray-50 p-4 rounded-xl border border-gray-200">{glossary.kenyanContextExample}</p>
            </div>
            <div>
              <strong className="text-gray-900 block font-bold mb-1">Technical Architecture Deep-Dive:</strong>
              <p className="bg-gray-50 p-4 rounded-xl border border-gray-200">{glossary.technicalDeepDive}</p>
            </div>
          </div>
        </div>

        {/* Common Misconceptions */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold text-gray-900">Common Misconceptions</h2>
          </div>
          <ul className="space-y-3">
            {glossary.commonMisconceptions.map((m, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-gray-700">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-100 text-amber-900 font-bold text-xs flex items-center justify-center mt-0.5">
                  !
                </span>
                <span className="leading-relaxed">{m}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related Terms */}
        {glossary.relatedTerms && glossary.relatedTerms.length > 0 && (
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Related Fintech & Developer Terms</h3>
            <div className="flex flex-wrap gap-2">
              {glossary.relatedTerms.map((t, idx) => (
                <span key={idx} className="px-3.5 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                  {t}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Substantive Body rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={glossary.body} />
        </section>

        {/* Dynamic Contextual Hire Us Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Architecture & Engineering Support"
          tagline={`Need custom implementation or engineering consultation around ${glossary.term}? BitWorks builds robust East African payment integrations and cloud services.`}
        />

        {/* Mandatory 6-Slot Internal Link Module */}
        <InternalLinkSlots links={links} />
      </main>

      <StickyHireCta context={hireContext} />
      <Footer />
    </div>
  );
}
