import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import GeoNavigation from '../../../components/geo/GeoNavigation';
import GeoServicePageClient from '../../../components/geo/GeoServicePageClient';
import Footer from '../../../components/Footer';
import { getGeoService, getAllGeoServiceSlugs } from '../../../data/geoServices';

interface Props {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return getAllGeoServiceSlugs().map((service) => ({ service }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getGeoService('us', slug);
  if (!service) return { title: 'Service Not Found | BitWorks' };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      type: 'website',
      locale: 'en_US',
      siteName: 'BitWorks',
      url: `https://www.bitworkske.com/us/services/${service.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: service.metaTitle,
      description: service.metaDescription,
    },
    alternates: {
      canonical: `https://www.bitworkske.com/us/services/${service.slug}`,
    },
  };
}

export default async function USSubServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getGeoService('us', slug);
  if (!service) notFound();

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                name: service.title,
                description: service.metaDescription,
                provider: {
                  '@type': 'Organization',
                  name: 'BitWorks',
                  url: 'https://www.bitworkske.com',
                },
                areaServed: { '@type': 'Country', name: 'United States' },
                url: `https://www.bitworkske.com/us/services/${service.slug}`,
                offers: {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'USD',
                  lowPrice: typeof service.pricing.starter.price === 'number' ? service.pricing.starter.price : 249,
                  highPrice: typeof service.pricing.business.price === 'number' ? service.pricing.business.price : 749,
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    billingDuration: 'P1M',
                  },
                },
              },
              {
                '@type': 'FAQPage',
                mainEntity: service.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                  },
                })),
              },
            ],
          }),
        }}
      />
      <GeoNavigation region="us" />
      <GeoServicePageClient region="us" service={service} />
      <Footer />
    </div>
  );
}
