import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import {
  getValidatedComparisons,
  getComparisonByCategoryAndSlug,
  getValidatedVendors,
} from '@/lib/programmatic/loader';
import { buildMetadata, generateComparisonSchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { Scale, CheckCircle2, HelpCircle, Trophy } from 'lucide-react';

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const comparisons = getValidatedComparisons();
  return comparisons.map((c) => ({
    category: c.category,
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const comp = getComparisonByCategoryAndSlug(category, slug);
  if (!comp) return { title: 'Comparison Not Found | BitWorks' };

  return buildMetadata(
    comp.title,
    comp.metaDescription,
    `/compare/${category}/${slug}`,
    comp.lastVerified
  );
}

export default async function ComparisonLeafPage({ params }: Props) {
  const { category, slug } = await params;
  const comp = getComparisonByCategoryAndSlug(category, slug);

  if (!comp) {
    notFound();
  }

  const vendors = getValidatedVendors();
  const vendorA = vendors.find((v) => v.id === comp.vendorAId);
  const vendorB = vendors.find((v) => v.id === comp.vendorBId);

  const links = getInternalLinksForPage(comp.slug, 'comparison');
  const schema = generateComparisonSchema(comp);

  const hireContext = {
    title: `${vendorA?.name || comp.vendorAId} vs ${vendorB?.name || comp.vendorBId}`,
    category: comp.category.replace('-', ' '),
    entityName: `${vendorA?.name || comp.vendorAId} & ${vendorB?.name || comp.vendorBId}`,
    defaultService: 'Web & Mobile Development',
    suggestedScope: `Architectural consultation and bespoke implementation of payment rails or infrastructure with ${vendorA?.name || comp.vendorAId} or ${vendorB?.name || comp.vendorBId}.`,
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
          <Link href="/compare" className="hover:text-[#0047AB]">Comparisons</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{comp.h1}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#0047AB] uppercase tracking-wider">
              {comp.category.replace('-', ' ')}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
              Difference Score: {comp.differenceScore}/5
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {comp.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            {comp.h1}
          </h1>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
            {comp.summary}
          </p>

          {/* Quick Verdict Callout */}
          <div className="p-6 bg-blue-50/70 rounded-2xl border border-blue-200 text-sm text-gray-800">
            <div className="flex items-center space-x-2 font-extrabold text-[#0047AB] mb-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <span>BitWorks Engineering Verdict</span>
            </div>
            <p className="leading-relaxed">{comp.verdict}</p>
          </div>
        </div>

        {/* Multi-Dimensional Comparison Table */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <Scale className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Side-by-Side Architectural Evaluation</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-xs sm:text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-bold text-gray-900">Evaluation Dimension</th>
                  <th className="px-4 py-3 font-bold text-[#0047AB]">{vendorA?.name || comp.vendorAId}</th>
                  <th className="px-4 py-3 font-bold text-emerald-700">{vendorB?.name || comp.vendorBId}</th>
                  <th className="px-4 py-3 font-bold text-gray-900">Advantage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {comp.dimensions.map((dim, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5 font-semibold text-gray-900">{dim.dimensionName}</td>
                    <td className="px-4 py-3.5 text-gray-700">{dim.vendorAValue}</td>
                    <td className="px-4 py-3.5 text-gray-700">{dim.vendorBValue}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                          dim.winner === 'A'
                            ? 'bg-blue-100 text-[#0047AB]'
                            : dim.winner === 'B'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {dim.winner === 'A' ? vendorA?.name || 'Vendor A' : dim.winner === 'B' ? vendorB?.name || 'Vendor B' : 'Tie'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Best For Profiles */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-[#0047AB] mb-3">When to Choose {vendorA?.name || comp.vendorAId}</h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{comp.bestForA}</p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-emerald-700 mb-3">When to Choose {vendorB?.name || comp.vendorBId}</h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{comp.bestForB}</p>
          </div>
        </section>

        {/* Substantive Technical Body rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={comp.body} />
        </section>

        {/* Dynamic Contextual Hire Us Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Vendor-Agnostic Engineering"
          tagline={`Not sure whether to build with ${vendorA?.name || comp.vendorAId} or ${vendorB?.name || comp.vendorBId}? BitWorks designs, builds, and maintains custom payment engines tailored to your transaction volumes.`}
        />

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <HelpCircle className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {comp.faq.map((f, idx) => (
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
