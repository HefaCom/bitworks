import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Info, Layers, ShieldCheck, Clock } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getAllSolutionSlugs, getSolutionBySlug } from '@/lib/solutions-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import InteractiveSequenceStepper from '@/app/components/studio/InteractiveSequenceStepper';
import NgoMePreviewStage from '@/app/components/studio/NgoMePreviewStage';

interface SolutionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSolutionSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) {
    return buildPageMetadata({
      path: `/solutions/${slug}`,
      title: 'Solution Not Found | BitWorks',
      description: 'Requested software solution page not found.',
      robots: { index: false, follow: true },
    });
  }
  return buildPageMetadata({
    path: `/solutions/${sol.slug}`,
    title: sol.title,
    description: sol.metaDescription,
  });
}

export default async function SolutionDetailPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const sol = getSolutionBySlug(slug);
  if (!sol) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${sol.h1} ${sol.accentWord}`,
        description: sol.metaDescription,
        url: `https://www.bitworkske.com/solutions/${sol.slug}`,
        provider: {
          '@type': 'Organization',
          name: 'BitWorks Software Limited',
          url: 'https://www.bitworkske.com',
        },
        areaServed: ['Kenya', 'East Africa'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${sol.h1} Tiers`,
          itemListElement: sol.pricingCards.map((c, i) => ({
            '@type': 'Offer',
            position: i + 1,
            name: c.label,
            priceCurrency: 'KES',
            description: `${c.kes} (${c.usd}) · ${c.timeline}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          {
            '@type': 'ListItem',
            position: 2,
            name: sol.segment === 'NGO & M&E' ? 'NGOs & M&E' : 'Solutions',
            item: sol.segment === 'NGO & M&E' ? 'https://www.bitworkske.com/ngo' : 'https://www.bitworkske.com/solutions',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${sol.h1} ${sol.accentWord}`,
            item: `https://www.bitworkske.com/solutions/${sol.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: sol.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const quoteHref = sol.quoteQuery.includes('=')
    ? `/get-a-quote?${sol.quoteQuery}`
    : `/get-a-quote?service=${sol.quoteQuery}`;

  const showNgoWorkbench =
    sol.segment === 'NGO & M&E' &&
    (sol.slug.includes('ngo-me') ||
      sol.slug.includes('donor-reporting') ||
      sol.slug.includes('beneficiary') ||
      sol.slug.includes('cash-transfer'));

  const architectureStepperSteps = sol.architectureSteps.map((s) => ({
    phase: s.step,
    title: s.title,
    detail: s.detail,
    deliverable: `Audited system layer with client-owned repository access (${sol.categoryTag})`,
  }));

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant={sol.segment === 'NGO & M&E' ? 'blueprint' : 'obsidian'}
        specCode={`ARCHITECTURE // ${sol.categoryTag.toUpperCase()}`}
        breadcrumbs={[
          sol.segment === 'NGO & M&E' ? { label: 'NGOs & M&E', href: '/ngo' } : { label: 'Solutions', href: '/solutions' },
          { label: sol.categoryTag },
        ]}
        eyebrow={`${sol.segment} Architecture · Kenya & East Africa`}
        eyebrowIcon={<Layers className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title={sol.h1}
        accentWord={sol.accentWord}
        subtitle={sol.subtitle}
        primaryCta={{ label: 'Scope This Solution', href: quoteHref }}
        secondaryCta={sol.secondaryCta}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {sol.syntheticNotice && (
          <div className="rounded-xl bg-amber-50/90 border border-amber-300/70 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{sol.syntheticNotice}</span>
          </div>
        )}

        {/* Failure Modes Eliminated: Hairline 2-Col Architectural Grid */}
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Operational Failures Eliminated"
            title="Why Legacy Workflows Break in Production"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {sol.pains.map((p, idx) => (
              <div key={p.title} className="p-6 sm:p-7 border-b border-slate-200">
                <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                  RISK // {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-extrabold text-[#071124] mt-1.5">{p.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{p.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive End-to-End Architecture Stepper */}
        <InteractiveSequenceStepper
          eyebrow="End-to-End Pipeline"
          heading="Interactive Production Engineering Architecture"
          steps={architectureStepperSteps}
        />

        {/* Embedded Interactive NGO M&E Preview Bench where relevant */}
        {showNgoWorkbench && (
          <section className="space-y-6">
            <SectionHeader
              eyebrow="Live Synthetic Schema"
              title="Inspect Indicator Tracking, Deduplication &amp; Acquittal Tables"
            />
            <NgoMePreviewStage />
          </section>
        )}

        {/* Pricing Tiers + Candid Fit Assessment Split Ledger */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-2xl overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-1.5">
                Investment Options
              </span>
              <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">
                Pricing &amp; Delivery Timelines
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {sol.pricingCards.map((card, idx) => (
                <div
                  key={card.label}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] font-mono text-slate-400">
                      PACKAGE {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-base font-extrabold text-[#071124] mt-0.5">{card.label}</h3>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 mt-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {card.timeline}
                    </span>
                  </div>
                  <div className="sm:text-right">
                    <div className="text-lg font-mono font-extrabold text-[#0047AB] tabular-nums">
                      {card.kes}
                    </div>
                    <div className="text-xs font-mono text-slate-600">{card.usd}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#050C1B] text-white p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#E5A83B] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <span>Honest Fit Check</span>
              </div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">{sol.honestAdviceTitle}</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{sol.honestAdviceBody}</p>
            </div>
            <Link
              href={quoteHref}
              className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
            >
              <span>Request Technical Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Cross Links */}
        <section className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-500">
            Related Architecture, Tools &amp; Pricing
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {sol.relatedLinks.map((lnk) => (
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

      <FaqAccordion faqs={sol.faqs} />
      <Footer />
    </div>
  );
}
