import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Our Services | BitWorks - Web, Mobile & AI Solutions',
  description: 'Explore our comprehensive digital services including Web Development, Mobile Apps, Data Analytics, and AI Automation. Custom solutions for Kenyan businesses.',
  openGraph: {
    title: 'Our Services | BitWorks - Web, Mobile & AI Solutions',
    description: 'Explore our comprehensive digital services including Web Development, Mobile Apps, Data Analytics, and AI Automation.',
    type: 'website',
    url: 'https://www.bitworkske.com/services',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BitWorks Digital Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Services | BitWorks - Web, Mobile & AI Solutions',
    description: 'Explore our comprehensive digital services including Web Development, Mobile Apps, Data Analytics, and AI Automation.',
    images: ['https://www.bitworkske.com/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/services',
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
