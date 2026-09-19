import type { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: 'About Us | BitWorks - Digital Agency Nairobi',
  description: 'Learn about BitWorks, a Nairobi-based digital agency building custom web applications, mobile apps, and data systems for businesses in East Africa.',
  openGraph: {
    title: 'About Us | BitWorks - Digital Agency Nairobi',
    description: 'Learn about BitWorks, a Nairobi-based digital agency building custom web applications, mobile apps, and data systems.',
    type: 'website',
    url: 'https://www.bitworkske.com/about',
    locale: 'en_KE',
    siteName: 'BitWorks',
    images: [
      {
        url: 'https://www.bitworkske.com/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About BitWorks Nairobi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us | BitWorks - Digital Agency Nairobi',
    description: 'Learn about BitWorks, a Nairobi-based digital agency building custom web applications, mobile apps, and data systems.',
    images: ['https://www.bitworkske.com/images/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/about',
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
