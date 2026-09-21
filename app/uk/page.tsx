import type { Metadata } from 'next';
import DigisLandingPage from '../components/landing/DigisLandingPage';

export const metadata: Metadata = {
  title: 'Custom Software Development & Cloud Engineering UK | BitWorks',
  description:
    'Premier custom software development, mobile apps, and cloud engineering for UK enterprises. Top 3.5% vetted developers, London timezone overlap, and GDPR/FCA compliance.',
  openGraph: {
    title: 'Custom Software Development & Cloud Engineering UK | BitWorks',
    description:
      'Premier custom software development, mobile apps, and cloud engineering for UK enterprises. Top 3.5% vetted developers, London timezone overlap, and GDPR/FCA compliance.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'BitWorks UK',
    url: 'https://www.bitworkske.com/uk',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development & Cloud Engineering UK | BitWorks',
    description: 'Premier custom software development and cloud engineering for UK enterprises. GDPR compliant.',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/uk',
    languages: {
      'en-KE': 'https://www.bitworkske.com',
      'en-US': 'https://www.bitworkske.com/us',
      'en-GB': 'https://www.bitworkske.com/uk',
      'x-default': 'https://www.bitworkske.com',
    },
  },
};

export default function UKPage() {
  return (
    <>
      {/* UK-specific structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'BitWorks – Software Engineering & Cloud Solutions UK',
            description:
              'Professional custom software engineering, mobile apps, and cloud infrastructure for UK businesses. GDPR compliant.',
            url: 'https://www.bitworkske.com/uk',
            areaServed: {
              '@type': 'Country',
              name: 'United Kingdom',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'UK Engineering Services',
              itemListElement: [
                {
                  '@type': 'Offer',
                  name: 'Custom Software Development',
                  priceCurrency: 'GBP',
                },
                {
                  '@type': 'Offer',
                  name: 'Mobile App Engineering',
                  priceCurrency: 'GBP',
                },
                {
                  '@type': 'Offer',
                  name: 'Cloud Infrastructure & DevOps',
                  priceCurrency: 'GBP',
                },
              ],
            },
          }),
        }}
      />
      <DigisLandingPage region="uk" />
    </>
  );
}
