import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import GeoNavigation from '../../components/geo/GeoNavigation';
import GeoServicePageClient from '../../components/geo/GeoServicePageClient';
import Footer from '../../components/Footer';
import { getGeoService, getAllGeoServiceSlugs } from '../../data/geoServices';

interface Props {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return getAllGeoServiceSlugs().map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getGeoService('uk', slug);
  if (!service) return { title: 'Service Not Found | BitWorks' };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords.join(', '),
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: 'website',
      locale: 'en_GB',
      siteName: 'BitWorks',
      url: `https://www.bitworkske.com/uk/${service.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
    },
    alternates: {
      canonical: `https://www.bitworkske.com/uk/${service.slug}`,
    },
  };
}

export default async function UKServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getGeoService('uk', slug);
  if (!service) notFound();

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.metaDescription,
            provider: {
              '@type': 'Organization',
              name: 'BitWorks',
              url: 'https://www.bitworkske.com',
            },
            areaServed: { '@type': 'Country', name: 'United Kingdom' },
            url: `https://www.bitworkske.com/uk/${service.slug}`,
            offers: {
              '@type': 'AggregateOffer',
              priceCurrency: 'GBP',
              lowPrice: '199',
              highPrice: '599',
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                billingDuration: 'P1M',
              },
            },
          }),
        }}
      />
      <GeoNavigation region="uk" />
      <GeoServicePageClient region="uk" service={service} />
      <Footer />
    </div>
  );
}
