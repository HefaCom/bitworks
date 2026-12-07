import type { Metadata } from 'next';
import ServicesDirectoryClient from '../../components/services/ServicesDirectoryClient';

export const metadata: Metadata = {
  title: 'Consulting & Technology Services for UK Businesses | BitWorks UK',
  description:
    'Explore BitWorks technology and software engineering services for UK enterprises: custom web applications, cloud DevOps, AI automation, and dedicated engineering squads with full London GMT overlap and GDPR compliance.',
  openGraph: {
    title: 'Consulting & Technology Services for UK Businesses | BitWorks UK',
    description:
      'Explore BitWorks technology and software engineering services for UK enterprises: custom web applications, cloud DevOps, AI automation, and dedicated engineering squads with full London GMT overlap and GDPR compliance.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'BitWorks UK',
    url: 'https://www.bitworkske.com/uk/services',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Consulting & Technology Services for UK Businesses | BitWorks UK',
    description:
      'Custom web applications, cloud DevOps, AI automation, and dedicated engineering squads with London GMT overlap and GDPR compliance.',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/uk/services',
  },
};

export default function UKServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Consulting & Technology Services for UK Businesses | BitWorks UK',
        url: 'https://www.bitworkske.com/uk/services',
        description:
          'Software engineering, cloud infrastructure, and AI solutions tailored for UK enterprises with full London GMT overlap and GDPR compliance.',
        provider: {
          '@type': 'Organization',
          name: 'BitWorks Software Limited',
          url: 'https://www.bitworkske.com',
          telephone: '+254707615535',
        },
        areaServed: {
          '@type': 'Country',
          name: 'United Kingdom',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What timezones do your engineering squads support for UK companies?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our engineering teams provide near-100% synchronous working day overlap with London (GMT/BST) working hours, allowing effortless collaboration via Slack and daily video standups.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are all systems compliant with UK GDPR and Data Protection regulations?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. All data pipelines, cloud deployments, and storage architectures strictly comply with UK GDPR and Data Protection Act standards, featuring encrypted databases and zero-trust IAM boundaries.',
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
      <ServicesDirectoryClient region="uk" />
    </>
  );
}
