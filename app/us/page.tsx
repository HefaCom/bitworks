import type { Metadata } from 'next';
import DigisLandingPage from '../components/landing/DigisLandingPage';

export const metadata: Metadata = {
  title: 'Custom Software Development & Cloud Engineering USA | BitWorks',
  description:
    'Dedicated software engineering squads, full-stack developers, and cloud infrastructure for US companies. Daily EST/PST morning overlap, transparent USD monthly retainers, and direct US IP terms.',
  openGraph: {
    title: 'Custom Software Development & Cloud Engineering USA | BitWorks',
    description:
      'Dedicated software engineering squads, mobile apps, and cloud infrastructure for US companies with daily EST/PST overlap and direct IP ownership.',
    type: 'website',
    locale: 'en_US',
    siteName: 'BitWorks US',
    url: 'https://www.bitworkske.com/us',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'BitWorks US Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development & Cloud Engineering USA | BitWorks',
    description: 'Premier custom software development and cloud engineering for US enterprises. EST/PST timezone overlap.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/us',
    languages: {
      'en-KE': 'https://www.bitworkske.com',
      'en-US': 'https://www.bitworkske.com/us',
      'en-GB': 'https://www.bitworkske.com/uk',
      'x-default': 'https://www.bitworkske.com',
    },
  },
};

export default function USPage() {
  return (
    <>
      {/* Geo-aware structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'BitWorks – Software Engineering & Cloud Solutions USA',
            description:
              'Professional custom software engineering, mobile apps, and cloud infrastructure for US enterprises.',
            url: 'https://www.bitworkske.com/us',
            areaServed: {
              '@type': 'Country',
              name: 'United States',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'US Engineering Services',
              itemListElement: [
                {
                  '@type': 'Offer',
                  name: 'Custom Software Development',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: 'Mobile App Engineering',
                  priceCurrency: 'USD',
                },
                {
                  '@type': 'Offer',
                  name: 'Cloud Infrastructure & DevOps',
                  priceCurrency: 'USD',
                },
              ],
            },
          }),
        }}
      />
      <DigisLandingPage region="us" />
    </>
  );
}
