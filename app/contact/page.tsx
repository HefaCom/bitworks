import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { BUSINESS_INFO } from '../../lib/business-info';

export const metadata: Metadata = {
  title: 'Contact Our Engineering Leadership | BitWorks Digital Agency',
  description:
    'Schedule a technical discovery call or submit your project specifications to BitWorks. Response within 2 hours under mutual NDA. Full-stack software, mobile & AI engineering.',
  openGraph: {
    title: 'Contact Our Engineering Leadership | BitWorks Digital Agency',
    description:
      'Schedule a technical discovery call or submit your project specifications to BitWorks. Response within 2 hours under mutual NDA.',
    type: 'website',
    url: 'https://www.bitworkske.com/contact',
    locale: 'en_US',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact BitWorks Engineering Team',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Our Engineering Leadership | BitWorks',
    description:
      'Schedule a technical discovery call or submit your project specifications to BitWorks. Response within 2 hours under mutual NDA.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/contact',
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'Contact BitWorks Engineering Leadership',
        url: 'https://www.bitworkske.com/contact',
        description:
          'Connect directly with BitWorks software architects for technical discovery, milestone scoping, and mutual NDA execution.',
      },
      {
        '@type': 'LocalBusiness',
        name: BUSINESS_INFO.name,
        legalName: BUSINESS_INFO.legalName,
        url: BUSINESS_INFO.website,
        telephone: BUSINESS_INFO.telephoneFormatted,
        email: BUSINESS_INFO.email,
        priceRange: BUSINESS_INFO.priceRange,
        address: {
          '@type': 'PostalAddress',
          streetAddress: BUSINESS_INFO.address.streetAddress,
          addressLocality: BUSINESS_INFO.address.addressLocality,
          addressRegion: BUSINESS_INFO.address.addressRegion,
          postalCode: BUSINESS_INFO.address.postalCode,
          addressCountry: BUSINESS_INFO.address.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: BUSINESS_INFO.geo.latitude,
          longitude: BUSINESS_INFO.geo.longitude,
        },
        openingHoursSpecification: BUSINESS_INFO.openingHoursSpecification,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How quickly will a technical director respond to our inquiry?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We review all submissions under strict operational SLAs. You will receive an initial response from a software architect within under 2 hours during standard business hours.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can we execute a Non-Disclosure Agreement (NDA) before sharing specifications?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Check the mutual NDA checkbox in the intake form, and our legal team will execute our standard mutual NDA before any proprietary project details or database schemas are shared.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you offer fixed-price contracts or dedicated developer squads?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We provide both models: fixed-price milestone contracts for defined scopes/MVPs and dedicated developer squads who integrate directly into your Jira and GitHub sprints.',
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
      <ContactClient />
    </>
  );
}
