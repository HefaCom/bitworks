import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { BUSINESS_INFO } from '../../lib/business-info';

export const metadata: Metadata = {
  title: 'Contact Us | BitWorks Digital Agency Nairobi',
  description: 'Get in touch with BitWorks. Request a free quote for web development, mobile apps, and data analytics in Kenya. Response within 2 hours.',
  openGraph: {
    title: 'Contact Us | BitWorks Digital Agency Nairobi',
    description: 'Get in touch with BitWorks. Request a free quote for web development, mobile apps, and data analytics in Kenya.',
    type: 'website',
    url: 'https://www.bitworkske.com/contact',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact BitWorks Nairobi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us | BitWorks Digital Agency Nairobi',
    description: 'Get in touch with BitWorks for digital engineering and software development in Kenya.',
    images: ['https://www.bitworkske.com/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/contact',
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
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
