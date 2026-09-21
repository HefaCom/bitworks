import type { Metadata } from 'next';
import ServicesDirectoryClient from '../components/services/ServicesDirectoryClient';

export const metadata: Metadata = {
  title: 'Consulting & Technology Services | Custom Software, Cloud & AI | BitWorks',
  description:
    'Explore BitWorks comprehensive technology services: custom software development, cloud infrastructure, AI automation, and dedicated engineering squads with 100% IP ownership.',
  openGraph: {
    title: 'Consulting & Technology Services | Custom Software, Cloud & AI | BitWorks',
    description:
      'Explore BitWorks comprehensive technology services: custom software development, cloud infrastructure, AI automation, and dedicated engineering squads with 100% IP ownership.',
    type: 'website',
    url: 'https://www.bitworkske.com/services',
    locale: 'en_US',
    siteName: 'BitWorks',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Consulting & Technology Services | BitWorks',
    description:
      'Explore BitWorks comprehensive technology services: custom software development, cloud infrastructure, AI automation, and dedicated engineering squads.',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/services',
  },
};

export default function ServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Consulting & Technology Services | BitWorks',
        url: 'https://www.bitworkske.com/services',
        description:
          'End-to-end digital engineering, bespoke software development, and AI solutions tailored to accelerate your business growth.',
        provider: {
          '@type': 'Organization',
          name: 'BitWorks',
          url: 'https://www.bitworkske.com',
          logo: 'https://www.bitworkske.com/logo.png',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What core technology services does BitWorks provide?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'BitWorks specializes in enterprise-grade digital engineering across six core service areas: bespoke custom software development, reactive Next.js web apps, cross-platform mobile apps (Flutter / React Native), high-throughput APIs, and AI workflow automation.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I hire dedicated engineers or complete product squads for our projects?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. You can hire dedicated individual senior specialists or onboard complete agile engineering squads that integrate directly into your Jira, GitHub, and daily standups within 48 hours.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does BitWorks ensure code quality, intellectual property, and data security?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'You retain 100% exclusive intellectual property (IP) and copyright ownership over all source code, deployment scripts, and architecture assets. Our infrastructure adheres to bank-grade encryption, ISO 27001 readiness, and GDPR/HIPAA standards.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesDirectoryClient />
    </>
  );
}
