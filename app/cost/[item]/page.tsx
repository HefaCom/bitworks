import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import { getValidatedCostPages, getCostDataBySlug } from '@/lib/programmatic/loader';
import { buildMetadata, generateCostSchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { Coins, AlertTriangle, CheckCircle2, BarChart3, HelpCircle, ShieldCheck } from 'lucide-react';

interface Props {
  params: Promise<{ item: string }>;
}

export async function generateStaticParams() {
  const costPages = getValidatedCostPages();
  return costPages.map((c) => ({
    item: c.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item } = await params;
  const cost = getCostDataBySlug(item);
  if (!cost) return { title: 'Cost Guide Not Found | BitWorks' };

  return buildMetadata(
    cost.title,
    cost.metaDescription,
    `/cost/${item}`,
    cost.lastVerified
  );
}

export default async function CostLeafPage({ params }: Props) {
  const { item } = await params;
  const cost = getCostDataBySlug(item);

  if (!cost) {
    notFound();
  }

  const links = getInternalLinksForPage(cost.slug, 'cost');
  const schema = generateCostSchema(cost);

  const hireContext = {
    title: cost.h1,
    category: 'Fixed-Price Software Development',
    entityName: cost.h1,
    defaultService: 'Web & Mobile Development',
    suggestedScope: `Requesting a milestone-based, fixed-quote proposal for ${cost.h1} with guaranteed deliverables and timeline.`,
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
          <Link href="/cost" className="hover:text-[#0047AB]">Cost Guides</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{cost.h1}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              Survey Year: {cost.surveyYear} (n={cost.sampleSize})
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
              Currency: {cost.currency}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {cost.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            {cost.h1}
          </h1>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
            {cost.summary}
          </p>

          {/* Pricing Highlight Box */}
          <div className="bg-emerald-50/70 border border-emerald-200 p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Typical Kenya Agency Market Range
              </span>
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-900 mt-1">
                {cost.currency} {cost.priceRangeLow.toLocaleString()} – {cost.priceRangeHigh.toLocaleString()}
              </div>
              <span className="text-xs text-emerald-700 mt-1 block">
                Median benchmark price: {cost.currency} {cost.priceRangeTypical.toLocaleString()}
              </span>
            </div>

            <div className="p-4 bg-white rounded-xl border border-emerald-200 shadow-sm text-xs text-gray-600 max-w-xs">
              <div className="font-bold text-gray-900 mb-1 flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Survey Methodology</span>
              </div>
              <p className="line-clamp-3">{cost.methodology}</p>
            </div>
          </div>
        </div>

        {/* Itemized Cost Breakdown Table */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <BarChart3 className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Itemized Cost Breakdown</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-xs sm:text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 font-bold text-gray-900">Component / Deliverable</th>
                  <th className="px-4 py-3 font-bold text-gray-900">Low End ({cost.currency})</th>
                  <th className="px-4 py-3 font-bold text-gray-900">High End ({cost.currency})</th>
                  <th className="px-4 py-3 font-bold text-gray-900">Scope Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {cost.costBreakdown.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5 font-semibold text-gray-900">{row.item}</td>
                    <td className="px-4 py-3.5 text-gray-700 font-mono">
                      {typeof row.low === 'number' ? row.low.toLocaleString() : row.low}
                    </td>
                    <td className="px-4 py-3.5 text-gray-700 font-mono">
                      {typeof row.high === 'number' ? row.high.toLocaleString() : row.high}
                    </td>
                    <td className="px-4 py-3.5 text-gray-600 text-xs">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Factors & Hidden Costs */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Factors That Drive Cost Up or Down</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 list-disc list-inside">
              {cost.factorsAffectingCost.map((f, i) => (
                <li key={i} className="leading-relaxed">{f}</li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Hidden Costs & Budget Traps to Avoid</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 list-disc list-inside">
              {cost.hiddenCostsToAvoid.map((h, i) => (
                <li key={i} className="leading-relaxed">{h}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Substantive Technical Body rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={cost.body} />
        </section>

        {/* Dynamic Contextual Hire Us Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Guaranteed Fixed Pricing"
          tagline={`Need an upfront, transparent contract without scope creep or surprise invoices? BitWorks provides fixed milestone quotes with explicit line items for ${cost.h1}.`}
        />

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <HelpCircle className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {cost.faq.map((f, idx) => (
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
