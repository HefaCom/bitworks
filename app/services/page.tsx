import type { Metadata } from 'next';
import ServicesClient from './ServicesClient';

export const metadata: Metadata = {
  title: 'Our Services | BitWorks Kenya - Web, Mobile & AI Solutions',
  description: 'Explore our comprehensive digital services including Web Development, Mobile Apps, Data Analytics, and AI Automation. Custom solutions for Kenyan businesses.',
  openGraph: {
    title: 'Our Services | BitWorks Kenya - Web, Mobile & AI Solutions',
    description: 'Explore our comprehensive digital services including Web Development, Mobile Apps, Data Analytics, and AI Automation. Custom solutions for Kenyan businesses.',
    type: 'website',
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
