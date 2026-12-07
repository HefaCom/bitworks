import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Layers, ShieldCheck } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getAllCaseStudySlugs, getCaseStudyBySlug } from '@/lib/case-studies-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';

interface CaseStudyProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) {
    return buildPageMetadata({
      path: `/case-studies/${slug}`,
      title: 'Case Study Not Found | BitWorks',
      description: 'Requested case study not found.',
      robots: { index: false, follow: true },
    });
  }
  return buildPageMetadata({
    path: `/case-studies/${cs.slug}`,
    title: cs.title,
    description: cs.metaDescription,
    image: cs.screenshots[0]?.src,
  });
}

export default async function FlagshipCaseStudyPage({ params }: CaseStudyProps) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  if (!cs) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: cs.client,
        applicationCategory: cs.sector,
        operatingSystem: 'Web, Android, iOS',
        description: cs.metaDescription,
        url: `https://www.bitworkske.com/case-studies/${cs.slug}`,
        creator: { '@type': 'Organization', name: 'BitWorks Software Limited' },
      },
      {
        '@type': 'Article',
        headline: `${cs.h1} ${cs.accentWord}`,
        description: cs.metaDescription,
        url: `https://www.bitworkske.com/case-studies/${cs.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Case Studies', item: 'https://www.bitworkske.com/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: cs.client,
            item: `https://www.bitworkske.com/case-studies/${cs.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: cs.faqs.map((f) => ({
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
        variant="obsidian"
        specCode={`CASE STUDY // ${cs.sector.toUpperCase()}`}
        breadcrumbs={[{ label: 'Case Studies', href: '/case-studies' }, { label: cs.client }]}
        eyebrow={`${cs.sector} · ${cs.timeline}`}
        eyebrowIcon={<Layers className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title={cs.h1}
        accentWord={cs.accentWord}
        subtitle={cs.subtitle}
        primaryCta={{ label: 'Build a Similar System', href: `/get-a-quote?case=${cs.portfolioId}` }}
        secondaryCta={{ label: 'Full Project Archive', href: `/portfolio/${cs.portfolioId}` }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* Snapshot Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
              Project Snapshot
            </span>
            <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">The Operational Problem</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{cs.challenge}</p>
            <div className="pt-4 border-t border-slate-200 space-y-3 text-xs">
              <div>
                <span className="text-slate-400 font-mono uppercase text-[10px] block">Typical Comparable Scope</span>
                <strong className="text-[#071124] font-mono">{cs.budgetRange}</strong>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cs.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded border border-slate-200 bg-[#F8FAFC] text-slate-700 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DeviceStageFrame pathLabel={`architecture.log / ${cs.portfolioId}`} badge="Production Spec">
              <div className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Architecture Implemented
                </h2>
                <ul className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {cs.architecture.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </DeviceStageFrame>
          </div>
        </section>

        {/* Verified Local Product Screenshots Framed cleanly */}
        <section className="space-y-8">
          <SectionHeader eyebrow="Product Visuals" title="Interface &amp; System Screens" />
          <div className={`grid grid-cols-1 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200 ${cs.screenshots.length === 2 ? 'md:grid-cols-2' : 'lg:grid-cols-3'}`}>
            {cs.screenshots.map((img) => (
              <figure key={img.caption} className="overflow-hidden">
                <div className="relative h-64 w-full bg-[#050C1B] border-b border-slate-200">
                  <Image src={img.src} alt={img.alt} fill className="object-cover object-top" />
                </div>
                <figcaption className="p-4 text-xs font-mono text-slate-600">{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Honest Outcomes + Related Links */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{cs.outcomesTitle}</span>
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {cs.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {cs.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="p-3.5 hover:bg-[#F5F8FC] text-xs font-bold text-[#071124] hover:text-[#0047AB] flex items-center justify-between transition-colors"
              >
                <span>{lnk.label}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      </main>

      <FaqAccordion faqs={cs.faqs} />
      <Footer />
    </div>
  );
}
