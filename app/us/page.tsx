import type { Metadata } from 'next';
import GeoNavigation from '../components/geo/GeoNavigation';
import GeoHero from '../components/geo/GeoHero';
import GeoServices from '../components/geo/GeoServices';
import GeoPricing from '../components/geo/GeoPricing';
import GeoFAQ from '../components/geo/GeoFAQ';
import GeoCTA from '../components/geo/GeoCTA';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Web Design & Digital Marketing Services USA | BitWorks',
  description:
    'Professional web design, SEO, and digital marketing services for US businesses. Custom websites from $249/mo. No contracts. Start growing today.',
  openGraph: {
    title: 'Web Design & Digital Marketing Services USA | BitWorks',
    description:
      'Professional web design, SEO, and digital marketing for US businesses. Plans from $249/mo. No contracts.',
    type: 'website',
    locale: 'en_US',
    siteName: 'BitWorks',
    url: 'https://www.bitworkske.com/us',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BitWorks US Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & Digital Marketing Services USA | BitWorks',
    description: 'Professional web design and SEO for US businesses. From $249/mo. No contracts.',
    images: ['https://www.bitworkske.com/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/us',
    languages: {
      'en-KE': 'https://www.bitworkske.com',
      'en-US': 'https://www.bitworkske.com/us',
      'x-default': 'https://www.bitworkske.com',
    },
  },
};

export default function USPage() {
  return (
    <div className="min-h-screen">
      {/* Geo-aware structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'BitWorks – Web Design & Digital Marketing USA',
            description:
              'Professional web design, SEO, and digital marketing services for US businesses. Custom websites from $249/mo.',
            url: 'https://www.bitworkske.com/us',
            areaServed: {
              '@type': 'Country',
              name: 'United States',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'US Service Plans',
              itemListElement: [
                {
                  '@type': 'Offer',
                  name: 'Starter Plan',
                  price: '249',
                  priceCurrency: 'USD',
                  priceSpecification: { '@type': 'UnitPriceSpecification', billingDuration: 'P1M' },
                },
                {
                  '@type': 'Offer',
                  name: 'Professional Plan',
                  price: '449',
                  priceCurrency: 'USD',
                  priceSpecification: { '@type': 'UnitPriceSpecification', billingDuration: 'P1M' },
                },
                {
                  '@type': 'Offer',
                  name: 'Business Plan',
                  price: '749',
                  priceCurrency: 'USD',
                  priceSpecification: { '@type': 'UnitPriceSpecification', billingDuration: 'P1M' },
                },
              ],
            },
          }),
        }}
      />

      <GeoNavigation region="us" />
      <main>
        <GeoHero region="us" />
        <GeoServices region="us" />
        <GeoPricing region="us" />
        <GeoFAQ region="us" />
        <GeoCTA region="us" />
      </main>
      <Footer />
    </div>
  );
}
