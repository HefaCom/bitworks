import type { Metadata } from 'next';
import DigisLandingPage from './components/landing/DigisLandingPage';

export const metadata: Metadata = {
  title: 'BitWorks - Digital Engineering Agency Nairobi | Web, Apps & AI Solutions',
  description: 'BitWorks is a premier digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation for businesses across East Africa, the UK, and the US.',
  openGraph: {
    title: 'BitWorks - Digital Engineering Agency Nairobi | Web, Apps & AI Solutions',
    description: 'Premier digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation.',
    type: 'website',
    url: 'https://www.bitworkske.com',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'BitWorks - Digital Engineering Agency Nairobi | Web, Apps & AI Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BitWorks - Digital Engineering Agency Nairobi | Web, Apps & AI Solutions',
    description: 'Premier digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation.',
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
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How much does custom software and web development cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our engineering pricing is tailored to project scope, ranging from starter packages (KSh 25,000–50,000 / £199/mo / $249/mo) to custom corporate solutions and full-scale enterprise fintech platforms.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer SEO services to improve Google rankings?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, we specialize in data-driven local and technical SEO strategies. Our packages include keyword research, technical performance audits, local Google Business Profile optimization, and high-intent content strategy.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build mobile apps for Android and iOS?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Absolutely. We develop high-performance cross-platform mobile applications using React Native and Flutter, with native payment and biometric authentication.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is data analytics and AI automation and how can it help my business?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Data analytics and AI automation convert raw business transactions and customer interactions into actionable dashboards and autonomous workflows, helping you scale operations and increase profit margins.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I start a project with BitWorks?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Starting is easy. Fill out our contact form or call us directly (+254 707 615 535 / +44 20 7946 0912 / +254 707 615 535) for a free architecture consultation and project quote.',
      },
    },
  ],
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BitWorks',
  url: 'https://www.bitworkske.com',
  logo: 'https://www.bitworkske.com/images/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+254707615535',
    contactType: 'customer service',
    availableLanguage: ['English', 'Swahili'],
  },
  sameAs: [
    'https://www.linkedin.com/company/bitworks',
    'https://twitter.com/bitworkske',
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <DigisLandingPage />
    </>
  );
}
