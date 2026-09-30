import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About BitWorks | Elite Digital Engineering Studio & Software Leadership',
  description:
    'Discover BitWorks, an elite digital engineering studio partnering with high-growth companies to build scalable web applications, mobile platforms, and AI systems. 80+ delivered projects.',
  openGraph: {
    title: 'About BitWorks | Elite Digital Engineering Studio & Software Leadership',
    description:
      'Discover BitWorks, an elite digital engineering studio partnering with high-growth companies to build scalable web applications, mobile platforms, and AI systems.',
    type: 'website',
    url: 'https://www.bitworkske.com/about',
    locale: 'en_US',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'About BitWorks Digital Engineering Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About BitWorks | Elite Digital Engineering Studio',
    description:
      'Discover BitWorks, an elite digital engineering studio partnering with high-growth companies to build scalable software and AI systems.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/about',
  },
};

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        name: 'About BitWorks Digital Engineering Studio',
        url: 'https://www.bitworkske.com/about',
        description:
          'BitWorks is an elite software engineering studio designing and developing mission-critical digital products, cloud architectures, and autonomous AI systems.',
      },
      {
        '@type': 'Organization',
        name: 'BitWorks',
        url: 'https://www.bitworkske.com',
        logo: 'https://www.bitworkske.com/logo.png',
        foundingDate: '2021',
        founder: {
          '@type': 'Person',
          name: 'Hezron Okoko',
          jobTitle: 'Founder & Chief Technology Architect',
          sameAs: [
            'https://www.linkedin.com/in/hezron-okoko',
            'https://github.com/HefaCom',
            'https://x.com/_hezron__',
          ],
        },
        numberOfEmployees: {
          '@type': 'QuantitativeValue',
          minValue: 15,
          maxValue: 50,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nairobi',
          addressCountry: 'Kenya',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutClient />
    </>
  );
}
