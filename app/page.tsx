import type { Metadata } from 'next';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Features from './components/Features';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Reviews from './components/Reviews';

export const metadata: Metadata = {
  title: 'BitWorks - Digital Agency Nairobi | Web, Apps & AI Solutions',
  description: 'BitWorks is a premier Nairobi digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation for businesses in East Africa.',
  openGraph: {
    title: 'BitWorks - Digital Agency Nairobi | Web, Apps & AI Solutions',
    description: 'Premier Nairobi digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation.',
    type: 'website',
    url: 'https://www.bitworkske.com',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BitWorks Digital Agency Nairobi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BitWorks - Digital Agency Nairobi | Web, Apps & AI Solutions',
    description: 'Premier Nairobi digital engineering agency building high-performance web applications, mobile apps, M-Pesa checkouts, and AI automation.',
    images: ['https://www.bitworkske.com/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com',
    languages: {
      'en-KE': 'https://www.bitworkske.com',
      'en-US': 'https://www.bitworkske.com/us',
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
      name: 'How much does web design cost in Kenya?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Our web design pricing is tailored to your specific needs, ranging from starter packages (KSh 25,000–50,000) to custom corporate solutions (KSh 50,000–150,000) and full-scale e-commerce platforms with M-Pesa integration.',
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
        text: 'Absolutely. We develop high-performance cross-platform mobile applications using React Native and Flutter, with native M-Pesa mobile payment integration.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is data analytics and how can it help my business?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Data analytics converts raw business transactions and website interactions into actionable dashboards and insights, helping you increase customer retention and optimize marketing spend.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do I start a project with BitWorks?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Starting is easy. Visit our contact page or message us on WhatsApp (+254 707 615 535) for a free consultation and project quotation.',
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqSchema) }}
      />
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Services />
        <Stats />
        <FAQ />
        <Reviews />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
