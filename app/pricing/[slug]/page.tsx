import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Calculator, Info, ShieldCheck } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getAllPricingSubpageSlugs, getPricingSubpageBySlug } from '@/lib/pricing-subpages-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import PricingSubpageCurrencyCards from './PricingSubpageCurrencyCards';

interface PricingSubpageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPricingSubpageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PricingSubpageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPricingSubpageBySlug(slug);
  if (!page) {
    return buildPageMetadata({
      path: `/pricing/${slug}`,
      title: 'Pricing Guide Not Found | BitWorks',
      description: 'Requested pricing breakdown not found.',
      robots: { index: false, follow: true },
    });
  }
  return buildPageMetadata({
    path: `/pricing/${page.slug}`,
    title: page.title,
    description: page.metaDescription,
  });
}

export default async function PricingSubpage({ params }: PricingSubpageProps) {
  const { slug } = await params;
  const page = getPricingSubpageBySlug(slug);
  if (!page) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${page.h1} ${page.accentWord}`,
        description: page.metaDescription,
        url: `https://www.bitworkske.com/pricing/${page.slug}`,
        provider: {
          '@type': 'Organization',
          name: 'BitWorks Software Limited',
          url: 'https://www.bitworkske.com',
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${page.h1} Packages`,
          itemListElement: page.tiers.map((t, i) => ({
            '@type': 'Offer',
            position: i + 1,
            name: t.name,
            priceCurrency: 'KES',
            description: `${t.kes} (${t.usd}) — ${t.timeline}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://www.bitworkske.com/pricing' },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${page.h1} ${page.accentWord}`,
            item: `https://www.bitworkske.com/pricing/${page.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((f) => ({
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
        specCode={`RATE CARD // ${page.slug.toUpperCase()}`}
        breadcrumbs={[{ label: 'Pricing', href: '/pricing' }, { label: page.categoryTag }]}
        eyebrow={`${page.segment} · KES / USD / GBP Rate Guide`}
        eyebrowIcon={<Calculator className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title={page.h1}
        accentWord={page.accentWord}
        subtitle={page.subtitle}
        primaryCta={{ label: 'Request Scoped Quote', href: `/get-a-quote?service=${page.slug}` }}
        secondaryCta={{ label: 'Full Interactive Pricing Hub', href: '/pricing' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* Interactive Swiss Tier Comparison Matrix */}
        <PricingSubpageCurrencyCards tiers={page.tiers} defaultCurrency={page.defaultCurrency} />

        {/* Architectural Two-Pane Ledger: Line-Item Cost Drivers + Obsidian Engineering Note */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-2xl overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-1.5">
                Engineering Breakdown
              </span>
              <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">
                Line-Item Cost &amp; Scope Drivers
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-t border-slate-200">
              {page.costDrivers.map((drv, idx) => (
                <div key={drv.item} className="py-4 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-[#071124]">
                      <span className="font-mono text-xs text-slate-400 mr-2">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {drv.item}
                    </h3>
                    <span className="text-[11px] font-mono font-bold text-[#0047AB] bg-blue-50/80 border border-blue-100 px-2.5 py-0.5 rounded">
                      {drv.impact}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">{drv.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#050C1B] text-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#E5A83B] uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <span>Candid Ownership Note</span>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight">{page.candidNoteTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{page.candidNoteBody}</p>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-slate-300 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{page.annualOperatingNote}</span>
              </div>

              <Link
                href={`/book-a-call?topic=${page.slug}`}
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
              >
                <span>Book 15-Min Pricing Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Cross-Link Ledger */}
        <section className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-500">
            Related Services, Calculators &amp; Comparisons
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {page.relatedLinks.map((lnk) => (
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

      <FaqAccordion faqs={page.faqs} />
      <Footer />
    </div>
  );
}
