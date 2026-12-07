import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Scale, Check, Info } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getAllComparisonGuideSlugs, getComparisonGuideBySlug } from '@/lib/compare-guides-data';
import { getValidatedComparisons } from '@/lib/programmatic/loader';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';

interface ComparePageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const guideSlugs = getAllComparisonGuideSlugs().map((category) => ({ category }));
  const cats = Array.from(new Set(getValidatedComparisons().map((c) => c.category))).map((category) => ({ category }));
  return [...guideSlugs, ...cats];
}

export async function generateMetadata({ params }: ComparePageProps): Promise<Metadata> {
  const { category } = await params;
  const guide = getComparisonGuideBySlug(category);
  if (guide) {
    return buildPageMetadata({
      path: `/compare/${guide.slug}`,
      title: guide.title,
      description: guide.metaDescription,
    });
  }

  const catItems = getValidatedComparisons().filter((c) => c.category === category);
  if (catItems.length > 0) {
    const label = category.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    return buildPageMetadata({
      path: `/compare/${category}`,
      title: `${label} Comparisons (Kenya 2026) | BitWorks`,
      description: `Compare ${label.toLowerCase()} platforms, pricing, settlements, and engineering benchmarks in Kenya (${catItems.length} comparisons).`,
    });
  }

  return buildPageMetadata({
    path: `/compare/${category}`,
    title: 'Comparison Not Found | BitWorks',
    description: 'Requested technical comparison guide not found.',
    robots: { index: false, follow: true },
  });
}

export default async function ComparisonCategoryOrGuidePage({ params }: ComparePageProps) {
  const { category } = await params;
  const guide = getComparisonGuideBySlug(category);

  if (!guide) {
    const catItems = getValidatedComparisons().filter((c) => c.category === category);
    if (catItems.length === 0) {
      notFound();
    }
    const label = category.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    return (
      <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
        <Navigation />
        <StudioPageHero
          variant="porcelain"
          specCode={`CATEGORY // ${catItems.length} GUIDES`}
          breadcrumbs={[{ label: 'Compare', href: '/compare' }, { label }]}
          eyebrow={`Category Directory · ${catItems.length} Technical Comparisons`}
          eyebrowIcon={<Scale className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
          title={`${label}`}
          accentWord="Comparisons"
          subtitle={`Browse structured unit economics, settlement timelines, and engineering breakdowns across ${label.toLowerCase()} in Kenya.`}
          primaryCta={{ label: 'Get Architecture Advice', href: '/get-a-quote' }}
          secondaryCta={{ label: 'All Comparisons Hub', href: '/compare' }}
        />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {catItems.slice(0, 60).map((item, idx) => (
              <Link
                key={item.slug}
                href={`/compare/${item.category}/${item.slug}`}
                className="group p-6 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#0047AB] font-bold">
                    {String(idx + 1).padStart(2, '0')} // BENCHMARK
                  </span>
                  <h2 className="text-base font-extrabold text-[#071124] mt-1 group-hover:text-[#0047AB] transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">{item.metaDescription}</p>
                </div>
                <span className="text-xs font-mono font-bold text-[#0047AB] mt-4 inline-flex items-center gap-1">
                  Read Comparison <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: `${guide.h1} ${guide.accentWord}`,
        description: guide.metaDescription,
        url: `https://www.bitworkske.com/compare/${guide.slug}`,
        dateModified: guide.lastVerified,
        author: { '@type': 'Organization', name: 'BitWorks Engineering' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: 'https://www.bitworkske.com/compare' },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${guide.h1} ${guide.accentWord}`,
            item: `https://www.bitworkske.com/compare/${guide.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode={`VERIFIED // ${guide.lastVerified}`}
        breadcrumbs={[{ label: 'Compare', href: '/compare' }, { label: guide.categoryTag }]}
        eyebrow={`${guide.segment} · Engineering Verdict`}
        eyebrowIcon={<Scale className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title={guide.h1}
        accentWord={guide.accentWord}
        subtitle={guide.subtitle}
        primaryCta={guide.primaryCta}
        secondaryCta={guide.secondaryCta}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        {/* Verdict Matrix Hairline Bar */}
        <section
          className={`grid grid-cols-1 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 ${
            guide.verdictBoxes.length === 2 ? 'md:grid-cols-2' : 'lg:grid-cols-3'
          }`}
        >
          {guide.verdictBoxes.map((box, idx) => (
            <div key={box.title} className="p-6 sm:p-7 space-y-2.5">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                PICK {String(idx + 1).padStart(2, '0')} // {box.title}
              </span>
              <h2 className="text-xl font-extrabold text-[#071124] flex items-center gap-2 tracking-tight">
                <Check className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                <span>{box.winner}</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{box.detail}</p>
            </div>
          ))}
        </section>

        {/* Tabular Technical Matrix */}
        <section className="space-y-6">
          <SectionHeader
            eyebrow="Decision Matrix"
            title="Side-by-Side Technical Comparison"
            rightSlot={
              <span className="text-[11px] font-mono text-slate-600 bg-white border border-slate-200 px-3 py-1 rounded">
                Verified {guide.lastVerified}
              </span>
            }
          />

          <div className="bg-white border border-slate-200 rounded-2xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8FAFC] text-slate-500 font-mono uppercase text-[11px] tracking-wider">
                  {guide.headers.map((h) => (
                    <th key={h} className="py-4 px-5 font-bold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {guide.rows.map((r) => (
                  <tr key={r.criterion} className="hover:bg-[#F5F8FC] transition-colors">
                    <td className="py-4 px-5 font-bold text-[#071124] whitespace-nowrap">{r.criterion}</td>
                    {r.options.map((opt, idx) => (
                      <td key={idx} className="py-4 px-5 text-slate-700 leading-relaxed">
                        {opt}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Field Notes + Candid Recommendation */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <DeviceStageFrame pathLabel={`field-notes.ts / ${guide.slug}`} badge="Production Benchmarks">
              <div className="space-y-5">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {guide.technicalNotesTitle}
                </h2>
                <div className="space-y-4">
                  {guide.technicalNotes.map((n, idx) => (
                    <div key={n.label} className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4 space-y-2">
                      <span className="text-[10px] font-mono text-[#00C896] uppercase tracking-widest block">
                        NOTE // {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-sm font-bold text-white">{n.label}</h3>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{n.detail}</p>
                      {n.code && (
                        <pre className="mt-2 p-3 rounded-lg bg-black/50 text-xs font-mono text-[#00C896] overflow-x-auto border border-white/[0.06]">
                          {n.code}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </DeviceStageFrame>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col justify-between space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-[#0047AB] uppercase tracking-wider mb-3">
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Candid Recommendation</span>
              </div>
              <h2 className="text-xl font-extrabold text-[#071124] tracking-tight">{guide.candidNoteTitle}</h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{guide.candidNoteBody}</p>
            </div>
            <Link
              href={guide.primaryCta.href}
              className="w-full py-3.5 px-6 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{guide.primaryCta.label}</span>
              <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-500">
            Related Comparisons, Tools &amp; Sprints
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {guide.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="group p-4 sm:p-5 hover:bg-[#F5F8FC] transition-colors flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#071124] hover:text-[#0047AB]"
              >
                <span>{lnk.label}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <FaqAccordion faqs={guide.faqs} />
      <Footer />
    </div>
  );
}
