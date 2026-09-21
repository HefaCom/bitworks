import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import IndustryPageClient from '@/app/components/industry/IndustryPageClient';
import { getIndustryDetail, getAllIndustrySlugs } from '@/app/data/industryDetails';

interface Props {
  params: Promise<{ industry: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  return slugs.map((slug) => ({
    industry: slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const ind = getIndustryDetail(industry);
  if (!ind) return { title: 'Industry Solution Not Found | BitWorks' };

  return {
    title: `${ind.title} | BitWorks`,
    description: ind.metaDescription,
    alternates: {
      canonical: `https://www.bitworkske.com/industries/${industry}`,
    },
    openGraph: {
      title: `${ind.title} | BitWorks`,
      description: ind.metaDescription,
      url: `https://www.bitworkske.com/industries/${industry}`,
      type: 'website',
      siteName: 'BitWorks',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${ind.title} | BitWorks`,
      description: ind.metaDescription,
    },
  };
}

export default async function IndustryLeafPage({ params }: Props) {
  const { industry } = await params;
  const ind = getIndustryDetail(industry);

  if (!ind) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: ind.title,
    description: ind.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'BitWorks',
      url: 'https://www.bitworkske.com',
    },
    serviceType: ind.h1,
    areaServed: ['US', 'GB', 'KE', 'Worldwide'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IndustryPageClient industry={ind} />
    </>
  );
}
