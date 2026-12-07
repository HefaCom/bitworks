import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Check, Minus, ArrowRight, Clock, ShieldCheck, Info } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getAllOfferSlugs, getOfferBySlug } from '@/lib/offers-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import InteractiveSequenceStepper from '@/app/components/studio/InteractiveSequenceStepper';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import SectionHeader from '@/app/components/studio/SectionHeader';

interface OfferPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllOfferSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: OfferPageProps): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) {
    return buildPageMetadata({
      path: `/offers/${slug}`,
      title: 'Offer Not Found | BitWorks',
      description: 'Requested sprint offer not found.',
      robots: { index: false, follow: true },
    });
  }
  return buildPageMetadata({
    path: `/offers/${offer.slug}`,
    title: offer.title,
    description: offer.metaDescription,
  });
}

export default async function OfferDetailPage({ params }: OfferPageProps) {
  const { slug } = await params;
  const offer = getOfferBySlug(slug);
  if (!offer) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${offer.h1} ${offer.accentWord}`,
        description: offer.metaDescription,
        url: `https://www.bitworkske.com/offers/${offer.slug}`,
        provider: {
          '@type': 'Organization',
          name: 'BitWorks Software Limited',
          url: 'https://www.bitworkske.com',
        },
        areaServed: ['Kenya', 'East Africa'],
        offers: {
          '@type': 'Offer',
          priceCurrency: 'KES',
          description: `${offer.kesPrice} (${offer.usdPrice}) · ${offer.timeline}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Offers', item: 'https://www.bitworkske.com/offers' },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${offer.h1} ${offer.accentWord}`,
            item: `https://www.bitworkske.com/offers/${offer.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: offer.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const heroRightCard = (
    <DeviceStageFrame pathLabel={`sprint.spec / ${offer.quoteParam}`} badge={offer.timeline}>
      <div className="space-y-5">
        <div className="pb-4 border-b border-white/[0.08]">
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 block">
            Fixed Sprint Investment
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-1.5 tabular-nums">
            {offer.kesPrice}
          </div>
          <div className="text-xs font-mono text-[#00C896] mt-1">{offer.usdPrice}</div>
        </div>

        <div className="space-y-2.5 text-xs text-slate-300">
          {offer.included.slice(0, 4).map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
          <Link
            href={`/get-a-quote?offer=${offer.quoteParam}`}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
          >
            <span>Book This Fixed Sprint</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/book-a-call"
            className="w-full py-2.5 px-5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.14] text-slate-200 font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Clock className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
            <span>Schedule 15-Min Engineer Call</span>
          </Link>
        </div>
      </div>
    </DeviceStageFrame>
  );

  const stepperItems = offer.milestones.map((step) => ({
    phase: step.phase,
    title: step.title,
    detail: step.detail,
    deliverable: `Staging release sign-off & repository PR verification (${offer.categoryTag})`,
  }));

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="blueprint"
        specCode={`SPRINT // ${offer.categoryTag.toUpperCase()}`}
        breadcrumbs={[{ label: 'Offers', href: '/offers' }, { label: offer.categoryTag }]}
        eyebrow={`${offer.segment} · ${offer.timeline}`}
        eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title={offer.h1}
        accentWord={offer.accentWord}
        subtitle={offer.subtitle}
        primaryCta={{ label: 'Reserve This Sprint', href: `/get-a-quote?offer=${offer.quoteParam}` }}
        secondaryCta={offer.secondaryCta}
        rightCard={heroRightCard}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {offer.noticeBanner && (
          <div className="rounded-xl bg-amber-50/90 border border-amber-300/70 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{offer.noticeBanner}</span>
          </div>
        )}

        {/* Scope Matrix: Hairline Two-Pane Engineering Specification */}
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Contractual Specification"
            title="Clear Scope Boundary: Included vs Excluded"
            subtitle="Eliminates scope ambiguity before day one so sprint dates hold without surprise billing."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-700">
                  01 / Included Deliverables
                </span>
                <span className="text-[11px] font-mono text-slate-400">{offer.included.length} ITEMS</span>
              </div>
              <ul className="space-y-3.5">
                {offer.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between bg-[#FAFBFC]">
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    02 / Explicit Exclusions
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{offer.excluded.length} BOUNDARIES</span>
                </div>
                <ul className="space-y-3.5">
                  {offer.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-600 leading-relaxed">
                      <Minus className="w-4 h-4 text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 text-xs text-slate-600">
                Need an adjacent add-on module bundled into your sprint? Specify it on your{' '}
                <Link href={`/get-a-quote?offer=${offer.quoteParam}`} className="font-bold text-[#0047AB] hover:underline">
                  quote request
                </Link>{' '}
                for one consolidated fixed milestone contract.
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Milestone Walkthrough */}
        <InteractiveSequenceStepper
          eyebrow="Sprint Cadence"
          heading="Interactive Milestone Execution Plan"
          steps={stepperItems}
        />

        {/* Production Architecture Safeguards Inside Obsidian Terminal Stage */}
        <DeviceStageFrame pathLabel={`safeguards.ts / ${offer.slug}`} badge="Zero Vendor Lock-In">
          <div className="space-y-6">
            <div className="max-w-3xl">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                {offer.architectureTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">{offer.architectureSummary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/[0.08] rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.08] bg-white/[0.02]">
              {offer.architecturePoints.map((pt, idx) => (
                <div key={pt.label} className="p-5 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#00C896]">
                    CTRL // {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm font-bold text-white">{pt.label}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono text-slate-300">
                Sprint Fee: <strong className="text-white">{offer.kesPrice}</strong> ({offer.usdPrice}) · Timeline:{' '}
                <strong className="text-[#00C896]">{offer.timeline}</strong>
              </div>
              <Link
                href={`/get-a-quote?offer=${offer.quoteParam}`}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
              >
                <span>Lock This Fixed Sprint</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </DeviceStageFrame>

        {/* Cross-Linking Architectural Index */}
        <section className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-widest text-slate-500">
            Adjacent Specifications &amp; Calculators
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            {offer.relatedLinks.map((lnk) => (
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

      <FaqAccordion faqs={offer.faqs} />
      <Footer />
    </div>
  );
}
