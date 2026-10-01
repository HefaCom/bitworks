import type { Metadata } from 'next';
import PortfolioClient from './PortfolioClient';
import { runQuery } from '@/lib/cloudflare-db';
import { projects as fallbackProjects } from '../data/projects';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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
        url: 'https://www.bitworkske.com/images/og/og-default.jpg',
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
    images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/portfolio',
  },
};

export default async function PortfolioPage() {
  let dbProjects: any[] = [];
  try {
    const res = await runQuery<any>('SELECT * FROM case_studies WHERE status = ?', ['published']);
    if (res.success && res.results && res.results.length > 0) {
      dbProjects = res.results.map((p: any) => ({
        id: p.id,
        title: p.title,
        category: p.category,
        description: p.description,
        longDescription: p.long_description || p.description,
        client: p.client || 'Enterprise Client',
        duration: p.duration || '8 Weeks',
        budget: p.budget || 'Custom Scope',
        liveUrl: p.live_url || '',
        githubUrl: p.github_url || '',
        color: p.color || 'blue',
        technologies: typeof p.technologies === 'string' ? JSON.parse(p.technologies || '[]') : (p.technologies || []),
        features: typeof p.features === 'string' ? JSON.parse(p.features || '[]') : (p.features || []),
        results: typeof p.results === 'string' ? JSON.parse(p.results || '[]') : (p.results || []),
        images: typeof p.images === 'string' ? JSON.parse(p.images || '[]') : (p.images || []),
      }));
    }
  } catch (err) {
    console.error('Failed to load case studies from DB:', err);
  }

  const finalProjects = dbProjects.length > 0 ? dbProjects : fallbackProjects;

  return <PortfolioClient initialProjects={finalProjects} />;
}
