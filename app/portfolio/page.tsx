import type { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';

export const metadata: Metadata = {
  title: 'Our Portfolio | BitWorks - Case Studies & Delivered Work',
  description: 'Explore our track record of custom web applications, mobile apps, M-Pesa checkouts, and AI automation systems built for clients across East Africa.',
  openGraph: {
    title: 'Our Portfolio | BitWorks - Case Studies & Delivered Work',
    description: 'Explore custom web applications, mobile apps, and data systems built for clients across East Africa.',
    type: 'website',
    url: 'https://www.bitworkske.com/portfolio',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BitWorks Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Portfolio | BitWorks - Case Studies & Delivered Work',
    description: 'Explore custom web applications, mobile apps, and data systems built for clients across East Africa.',
    images: ['https://www.bitworkske.com/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/portfolio',
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
