import type { Metadata } from 'next';
import GeoNavigation from '../components/geo/GeoNavigation';
import GeoHero from '../components/geo/GeoHero';
import GeoServices from '../components/geo/GeoServices';
import GeoPricing from '../components/geo/GeoPricing';
import GeoFAQ from '../components/geo/GeoFAQ';
import GeoCTA from '../components/geo/GeoCTA';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Web Design & Digital Marketing Services UK | BitWorks',
  description:
    'Professional web design, SEO, and digital marketing services for UK businesses. Custom websites from £199/mo. No contracts. GDPR compliant.',
  keywords: [
    'web design UK',
    'digital marketing agency United Kingdom',
    'small business website UK',
    'SEO services UK',
    'local SEO United Kingdom',
    'website design company UK',
    'affordable web design UK',
    'Google Business Profile management UK',
    'GDPR compliant web design',
  ],
  openGraph: {
    title: 'Web Design & Digital Marketing Services UK | BitWorks',
    description:
      'Professional web design, SEO, and digital marketing for UK businesses. Plans from £199/mo. No contracts. GDPR compliant.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'BitWorks',
    url: 'https://www.bitworkske.com/uk',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Design & Digital Marketing Services UK | BitWorks',
    description: 'Professional web design and SEO for UK businesses. From £199/mo. No contracts.',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/uk',
  },
};

export default function UKPage() {
  return (
    <div className="min-h-screen">
      {/* UK-specific structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'BitWorks – Web Design & Digital Marketing UK',
            description:
              'Professional web design, SEO, and digital marketing services for UK businesses. Custom websites from £199/mo. GDPR compliant.',
            url: 'https://www.bitworkske.com/uk',
            areaServed: {
              '@type': 'Country',
              name: 'United Kingdom',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'UK Service Plans',
              itemListElement: [
                {
                  '@type': 'Offer',
                  name: 'Starter Plan',
                  price: '199',
                  priceCurrency: 'GBP',
                  priceSpecification: { '@type': 'UnitPriceSpecification', billingDuration: 'P1M' },
                },
                {
                  '@type': 'Offer',
                  name: 'Professional Plan',
                  price: '349',
                  priceCurrency: 'GBP',
                  priceSpecification: { '@type': 'UnitPriceSpecification', billingDuration: 'P1M' },
                },
                {
                  '@type': 'Offer',
                  name: 'Business Plan',
                  price: '599',
                  priceCurrency: 'GBP',
                  priceSpecification: { '@type': 'UnitPriceSpecification', billingDuration: 'P1M' },
                },
              ],
            },
          }),
        }}
      />

      <GeoNavigation region="uk" />
      <main>
        <GeoHero region="uk" />
        <GeoServices region="uk" />
        <GeoPricing region="uk" />
        <GeoFAQ region="uk" />
        <GeoCTA region="uk" />
      </main>
      <Footer />
    </div>
  );
}
