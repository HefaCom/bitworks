import type { Metadata } from 'next';
import { Open_Sans, Montserrat, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import GeoBanner from './components/GeoBanner';
import AnalyticsAndConsent from './components/AnalyticsAndConsent';
import { BUSINESS_INFO } from '../lib/business-info';

const openSans = Open_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
});

const montserrat = Montserrat({
  weight: ['500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bitworkske.com'),
  title: 'BitWorks - Turning Ideas into Digital Reality',
  description: 'Web, mobile app, and data science agency helping businesses, startups, and influencers digitize, scale, and grow through smart technology and data-driven innovation.',
  authors: [{ name: 'BitWorks' }],
  openGraph: {
    title: 'BitWorks - Turning Ideas into Digital Reality',
    description: 'Professional web development, mobile apps, and data analytics services in Kenya and East Africa.',
    type: 'website',
    locale: 'en_KE',
    url: 'https://www.bitworkske.com',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'BitWorks - Digital Engineering Agency | Web, Apps & AI Solutions Nairobi Kenya',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BitWorks - Turning Ideas into Digital Reality',
    description: 'Professional web development, mobile apps, and data analytics services in Kenya.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.bitworkske.com/#organization',
        name: BUSINESS_INFO.name,
        legalName: BUSINESS_INFO.legalName,
        url: BUSINESS_INFO.website,
        logo: 'https://www.bitworkske.com/images/branding/logo-full-transparent.png',
        sameAs: [
          BUSINESS_INFO.socialProfiles.linkedin,
          BUSINESS_INFO.socialProfiles.instagram,
          BUSINESS_INFO.socialProfiles.twitter,
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: BUSINESS_INFO.telephoneRaw,
          contactType: 'customer service',
          areaServed: ['KE', 'UG'],
          availableLanguage: ['English', 'Swahili'],
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://www.bitworkske.com/#localbusiness',
        name: BUSINESS_INFO.name,
        legalName: BUSINESS_INFO.legalName,
        image: 'https://www.bitworkske.com/images/branding/logo-full-transparent.png',
        telephone: BUSINESS_INFO.telephoneFormatted,
        email: BUSINESS_INFO.email,
        url: BUSINESS_INFO.website,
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
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Remove browser extension attributes that cause hydration mismatches
              (function() {
                if (typeof window !== 'undefined') {
                  const removeExtensionAttributes = () => {
                    const html = document.documentElement;
                    const body = document.body;
                    
                    const attributesToRemove = [
                      'webcrx',
                      'data-new-gr-c-s-check-loaded',
                      'data-gr-ext-installed',
                      'data-gramm',
                      'data-gramm_editor',
                      'data-grammarly-shadow-root'
                    ];
                    
                    attributesToRemove.forEach(attr => {
                      if (html) html.removeAttribute(attr);
                      if (body) body.removeAttribute(attr);
                    });
                  };
                  
                  removeExtensionAttributes();
                  if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', removeExtensionAttributes);
                  }
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${openSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <GeoBanner />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0047AB] focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#00C896]"
        >
          Skip to main content
        </a>
        <main id="main-content">
          {children}
        </main>
        <AnalyticsAndConsent />
      </body>
    </html>
  );
}
