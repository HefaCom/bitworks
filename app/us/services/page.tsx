import type { Metadata } from 'next';
import ServicesDirectoryClient from '../../components/services/ServicesDirectoryClient';

export const metadata: Metadata = {
  title: 'Consulting & Technology Services for US Businesses | BitWorks US',
  description:
    'Explore BitWorks technology and software engineering services for US enterprises: custom web applications, cloud DevOps, AI automation, and senior engineering squads with daily US timezone overlap.',
  openGraph: {
    title: 'Consulting & Technology Services for US Businesses | BitWorks US',
    description:
      'Explore BitWorks technology and software engineering services for US enterprises: custom web applications, cloud DevOps, AI automation, and senior engineering squads with daily US timezone overlap.',
    type: 'website',
    locale: 'en_US',
    siteName: 'BitWorks US',
    url: 'https://www.bitworkske.com/us/services',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Consulting & Technology Services for US Businesses | BitWorks US',
    description:
      'Custom web applications, cloud DevOps, AI automation, and senior engineering squads with daily US timezone overlap.',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/us/services',
  },
};

export default function USServicesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Consulting & Technology Services for US Businesses | BitWorks US',
        url: 'https://www.bitworkske.com/us/services',
        description:
          'Software engineering, cloud infrastructure, and AI solutions tailored for US enterprises with daily EST/PST co-working overlap.',
        provider: {
          '@type': 'Organization',
          name: 'BitWorks US',
          url: 'https://www.bitworkske.com',
          telephone: '+254707615535',
        },
        areaServed: {
          '@type': 'Country',
          name: 'United States',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What timezones do your engineering squads support for US companies?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our engineering hubs provide 4 to 6 hours of synchronous daily co-working overlap with US Eastern (EST) and Pacific (PST) business hours, complete with direct Slack access and daily video standups.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are contracts governed by US standard legal terms?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. We offer standard US Master Services Agreements (MSAs), strict mutual NDAs, and full intellectual property assignment governed under US jurisdiction.',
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
      <ServicesDirectoryClient region="us" />
    </>
  );
}
