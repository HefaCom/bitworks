import Link from 'next/link';
import { ArrowRight, Check, Clock, Globe2, ShieldCheck } from 'lucide-react';
import GeoNavigation from '@/app/components/geo/GeoNavigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import InteractiveSequenceStepper from '@/app/components/studio/InteractiveSequenceStepper';
import TimezoneOverlapStage from '@/app/components/studio/TimezoneOverlapStage';
import type { InternationalSquadPageData } from '@/lib/international-squads-data';

export default function InternationalSquadPageView({
  page,
}: {
  page: InternationalSquadPageData;
}) {
  const isUk = page.region === 'uk';
  const currency = isUk ? 'GBP' : 'USD';
  const areaServed = isUk ? 'United Kingdom' : 'United States';
  const baseHref = isUk ? '/uk' : '/us';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${page.h1} ${page.accentWord}`,
        description: page.metaDescription,
        url: `https://www.bitworkske.com${baseHref}/${page.slug}`,
        provider: {
          '@type': 'Organization',
          name: 'BitWorks Software Limited',
          url: 'https://www.bitworkske.com',
        },
        areaServed: { '@type': 'Country', name: areaServed },
        offers: {
          '@type': 'Offer',
          priceCurrency: currency,
          description: `${page.rateRange} · ${page.secondaryRateNote}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `https://www.bitworkske.com${baseHref}` },
          {
            '@type': 'ListItem',
            position: 2,
            name: isUk ? 'UK Engineering' : 'US Engineering',
            item: `https://www.bitworkske.com${baseHref}/services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${page.h1} ${page.accentWord}`,
            item: `https://www.bitworkske.com${baseHref}/${page.slug}`,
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

  const heroRightCard = (
    <DeviceStageFrame
      pathLabel={`squad.retainer / ${page.region}-${currency.toLowerCase()}`}
      badge="5–10 Days Start"
    >
      <div className="space-y-5">
        <div className="pb-4 border-b border-white/[0.08]">
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 block">
            Transparent {currency} Engagement
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-1.5 tabular-nums">
            {page.rateRange}
          </div>
          <div className="text-xs font-mono text-[#00C896] mt-1">{page.secondaryRateNote}</div>
        </div>

        <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5 text-xs text-slate-300 leading-relaxed">
          <strong className="text-white font-mono text-[11px] uppercase tracking-wider block mb-1">
            Daily Co-Working Window
          </strong>
          {page.overlapWindow}
        </div>

        <div className="space-y-2.5 pt-1">
          <Link
            href={`/book-a-call?segment=us_uk&region=${page.region}&stack=${page.slug}`}
            className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
          >
            <span>Book {isUk ? 'UK' : 'US'} Engineering Call</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            href="/pricing/hire-developers-usd"
            className="w-full py-2.5 px-5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.14] text-slate-200 font-semibold text-xs inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Clock className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
            <span>Compare Monthly {currency} Tiers</span>
          </Link>
        </div>
      </div>
    </DeviceStageFrame>
  );

  const rampStepper = page.rampSteps.map((step) => ({
    phase: step.week,
    title: step.title,
    detail: step.outcome,
    deliverable: `Direct PRs merged inside client GitHub with CI checks (${currency} squad)`,
  }));

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GeoNavigation region={page.region} />

      <StudioPageHero
        variant="blueprint"
        specCode={`SQUAD // ${page.region.toUpperCase()} OVERLAP`}
        breadcrumbs={[
          { label: isUk ? 'UK Home' : 'US Home', href: baseHref },
          { label: page.accentWord },
        ]}
        eyebrow={page.eyebrow}
        eyebrowIcon={<Globe2 className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title={page.h1}
        accentWord={page.accentWord}
        subtitle={page.subtitle}
        primaryCta={{
          label: `Hire ${isUk ? 'UK-Overlap' : 'US-Overlap'} Engineers`,
          href: `/book-a-call?segment=us_uk&region=${page.region}&stack=${page.slug}`,
        }}
        secondaryCta={{ label: 'View Monthly USD / GBP Pricing', href: '/pricing/hire-developers-usd' }}
        rightCard={heroRightCard}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* Live Interactive Timezone & PR Handoff Stage */}
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Working Hours Architecture"
            title={`Nairobi Studio ↔ ${areaServed} Co-Working Cadence`}
            subtitle="Inspect real synchronous overlap hours and our nightly CI merge cycle."
          />
          <TimezoneOverlapStage region={page.region} />
        </section>

        {/* Delivery Advantages Hairline Grid */}
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Studio Delivery Advantages"
            title={`Why ${areaServed} CTOs Embed BitWorks Nairobi Teams`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {page.pillars.map((pil, idx) => (
              <div key={pil.title} className="p-6 sm:p-8 border-b border-slate-200 flex items-start gap-3.5">
                <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#0047AB]">
                    ADVANTAGE // {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071124] mt-1">{pil.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{pil.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stack Focus inside Obsidian Frame */}
        <DeviceStageFrame pathLabel={`stack.matrix / ${page.slug}`} badge="Focused Capabilities">
          <div className="space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Focused Stack Combinations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 border border-white/[0.08] rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.08] bg-white/[0.02]">
              {page.stackFocus.map((st, idx) => (
                <div key={st.name} className="p-5 border-b border-white/[0.08]">
                  <span className="text-[10px] font-mono text-[#00C896]">STACK // {String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="text-base font-bold text-white mt-1">{st.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">{st.usage}</p>
                </div>
              ))}
            </div>
          </div>
        </DeviceStageFrame>

        {/* Interactive Sprint Integration Stepper */}
        <InteractiveSequenceStepper
          eyebrow="Zero-Friction Ramp"
          heading="Sprint Integration Timeline"
          steps={rampStepper}
        />

        {/* IP & NDA Governance Bar */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>100% Client IP, Mutual NDA &amp; Transparent Governance</span>
            </div>
            <h2 className="text-xl font-extrabold text-[#071124] tracking-tight">
              Direct Westlands, Nairobi Studio — Zero Subcontractor Chain
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every engineer works under direct NDA, assigns full repository IP cleanly to your {areaServed} entity, and
              deploys to your AWS/GCP/Vercel cloud org.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/about/how-we-work"
              className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#071124] transition-colors"
            >
              How We Work
            </Link>
            <Link
              href="/about/security-and-compliance"
              className="px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#071124] transition-colors"
            >
              Security &amp; GDPR
            </Link>
            <Link
              href="/pricing/hire-developers-usd"
              className="px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Monthly {currency} Rates</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <FaqAccordion faqs={page.faqs} />
      <Footer />
    </div>
  );
}
