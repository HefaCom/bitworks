import type { Metadata } from 'next';
import DigisLandingPage from './components/landing/DigisLandingPage';
import { HOMEPAGE_FAQS } from './components/landing/landing-data';

export const metadata: Metadata = {
  title: 'BitWorks | Software Development Company in Kenya (Nairobi)',
  description:
    'Nairobi software development company building websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership. Request a quote.',
  openGraph: {
    title: 'BitWorks | Software Development Company in Kenya (Nairobi)',
    description:
      'Nairobi software development company building websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership.',
    type: 'website',
    url: 'https://www.bitworkske.com',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'BitWorks — Software Development Company in Nairobi, Kenya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BitWorks | Software Development Company in Kenya (Nairobi)',
    description:
      'Nairobi software development company building websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com',
    languages: {
      'en-KE': 'https://www.bitworkske.com',
      'en-US': 'https://www.bitworkske.com/us',
      'en-GB': 'https://www.bitworkske.com/uk',
      'x-default': 'https://www.bitworkske.com',
    },
  },
};

const homepageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <DigisLandingPage />
    </>
  );
}
