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
  title: 'BitWorks | Software Development Company in Kenya (Nairobi)',
  description:
    'Nairobi software development company building business websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership.',
  authors: [{ name: BUSINESS_INFO.legalName, url: BUSINESS_INFO.website }],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/images/branding/logo-full-transparent.png' },
    ],
  },
  openGraph: {
    title: 'BitWorks | Software Development Company in Kenya (Nairobi)',
    description:
      'Nairobi software development company building business websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership.',
    type: 'website',
    locale: 'en_KE',
    url: 'https://www.bitworkske.com',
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
      'Nairobi software development company building business websites, custom software, mobile apps, M-Pesa & KRA eTIMS integrations with full code ownership.',
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [
    BUSINESS_INFO.socialProfiles.linkedin,
    BUSINESS_INFO.socialProfiles.instagram,
    BUSINESS_INFO.socialProfiles.twitter,
    ...(BUSINESS_INFO.socialProfiles.googleBusinessProfile
      ? [BUSINESS_INFO.socialProfiles.googleBusinessProfile]
      : []),
  ];

  const rootSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.bitworkske.com/#organization',
        name: BUSINESS_INFO.name,
        legalName: BUSINESS_INFO.legalName,
        url: BUSINESS_INFO.website,
        logo: {
          '@type': 'ImageObject',
          url: BUSINESS_INFO.logoUrl,
        },
        email: BUSINESS_INFO.email,
        telephone: BUSINESS_INFO.telephoneRaw,
        sameAs,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: BUSINESS_INFO.telephoneRaw,
          email: BUSINESS_INFO.email,
          contactType: 'sales',
          areaServed: ['KE', 'UG'],
          availableLanguage: ['English', 'Swahili'],
        },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.bitworkske.com/#website',
        url: BUSINESS_INFO.website,
        name: BUSINESS_INFO.name,
        publisher: {
          '@id': 'https://www.bitworkske.com/#organization',
        },
        inLanguage: 'en-KE',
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
