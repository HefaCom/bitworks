import { cache } from 'react';
import { Metadata } from 'next';
import { projects, parseProjectComparison } from '../../data/projects';
import ProjectDetailClient from './ProjectDetailClient';
import { runQuery } from '@/lib/cloudflare-db';

export const revalidate = 3600;

interface Props {
  params: Promise<{ id: string }>;
}

const getProjectData = cache(async function getProjectData(id: string) {
  try {
    const res = await runQuery<any>('SELECT * FROM case_studies WHERE id = ?', [id]);
    if (res.success && res.results && res.results.length > 0) {
      const p = res.results[0];
      return {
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
        comparison: parseProjectComparison(p.comparison),
        images: typeof p.images === 'string' ? JSON.parse(p.images || '[]') : (p.images || []),
      };
    }
  } catch (err) {
    console.error('Failed to load project from DB:', err);
  }

  return projects.find((p) => p.id === id) || null;
});

export async function generateStaticParams() {
  try {
    const res = await runQuery<any>('SELECT id FROM case_studies');
    if (res.success && res.results && res.results.length > 0) {
      return res.results.map((p: any) => ({
        id: p.id,
      }));
    }
  } catch {}

  return projects.map((p) => ({
    id: p.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectData(id);

  if (!project) {
    return {
      title: 'Project Not Found | BitWorks Portfolio',
      description: 'The requested engineering case study could not be found.',
    };
  }

  const canonicalUrl = `https://www.bitworkske.com/portfolio/${project.id}`;
  const firstImage = Array.isArray(project.images) && project.images.length > 0
    ? project.images[0]
    : 'https://www.bitworkske.com/images/og/og-default.jpg';

  return {
    title: `${project.title} | BitWorks Case Study & Portfolio`,
    description: project.longDescription || project.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} | BitWorks Case Study`,
      description: project.description,
      url: canonicalUrl,
      type: 'article',
      images: [
        {
          url: firstImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | BitWorks Case Study`,
      description: project.description,
      images: [firstImage],
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const project = await getProjectData(id);

  const breadcrumbJsonLd = project
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.bitworkske.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Portfolio',
            item: 'https://www.bitworkske.com/portfolio',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `https://www.bitworkske.com/portfolio/${project.id}`,
          },
        ],
      }
    : null;

  const caseStudyJsonLd = project
    ? {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: project.title,
        applicationCategory: project.category,
        operatingSystem: 'All',
        description: project.longDescription || project.description,
        author: {
          '@type': 'Organization',
          name: 'BitWorks',
          url: 'https://www.bitworkske.com',
        },
      }
    : null;

  return (
    <>
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      {caseStudyJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
        />
      )}
      <ProjectDetailClient initialId={id} initialProject={project} />
    </>
  );
}
