import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, ArrowRight, Check, Info } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { getAllLocationSlugs, getLocationBySlug } from '@/lib/locations-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';

interface LocationProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LocationProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) {
    return buildPageMetadata({
      path: `/locations/${slug}`,
      title: 'Location Not Found | BitWorks',
      description: 'Requested city engineering hub not found.',
      robots: { index: false, follow: true },
    });
  }
  return buildPageMetadata({
    path: `/locations/${loc.slug}`,
    title: loc.title,
    description: loc.metaDescription,
  });
}

export default async function LocationDetailPage({ params }: LocationProps) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `Software & System Engineering in ${loc.city}`,
        description: loc.metaDescription,
        url: `https://www.bitworkske.com/locations/${loc.slug}`,
        areaServed: { '@type': 'City', name: loc.city },
        provider: { '@type': 'Organization', name: 'BitWorks Software Limited', url: 'https://www.bitworkske.com' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://www.bitworkske.com/locations' },
          {
            '@type': 'ListItem',
            position: 3,
            name: loc.city,
            item: `https://www.bitworkske.com/locations/${loc.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((f) => ({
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
        specCode={`REGION // ${loc.city.toUpperCase()}`}
        breadcrumbs={[{ label: 'Locations', href: '/locations' }, { label: loc.city }]}
        eyebrow={`${loc.city}, ${loc.country} · East Africa Engineering Hub`}
        eyebrowIcon={<MapPin className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title={loc.h1}
        accentWord={loc.accentWord}
        subtitle={loc.subtitle}
        primaryCta={{ label: 'Get a Scoped Quote', href: `/get-a-quote?city=${loc.slug}` }}
        secondaryCta={{ label: 'View All Regional Pricing', href: '/pricing' }}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        <div className="rounded-xl bg-blue-50/80 border border-blue-200/80 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-blue-950">
          <Info className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{loc.presenceNote}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
              Sector Demand
            </span>
            <h2 className="text-xl font-extrabold text-[#071124] tracking-tight">
              Key Systems Delivered for {loc.city} Teams
            </h2>
            <ul className="space-y-3 text-sm text-slate-700 pt-2">
              {loc.keyIndustries.map((ind) => (
                <li key={ind} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="lg:col-span-6">
            <DeviceStageFrame pathLabel={`sprints.regional / ${loc.slug}`} badge={loc.country}>
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-white tracking-tight">Relevant Sprints &amp; Solutions</h2>
                <div className="border border-white/[0.08] rounded-xl overflow-hidden divide-y divide-white/[0.08] bg-white/[0.02]">
                  {loc.popularOffers.map((o) => (
                    <Link
                      key={o.href}
                      href={o.href}
                      className="p-4 hover:bg-white/[0.05] text-xs sm:text-sm font-bold text-white flex items-center justify-between transition-colors"
                    >
                      <span>{o.label}</span>
                      <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </DeviceStageFrame>
          </div>
        </div>
      </main>

      <FaqAccordion faqs={loc.faqs} />
      <Footer />
    </div>
  );
}
