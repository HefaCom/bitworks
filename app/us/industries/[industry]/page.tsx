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
  if (!ind) return { title: 'Industry Solution Not Found | BitWorks US' };

  return {
    title: `${ind.title} for US Enterprises | BitWorks`,
    description: `${ind.metaDescription} Custom software engineering for US companies with dedicated EST/PST timezone overlap and top 3.5% vetted talent.`,
    alternates: {
      canonical: `https://www.bitworkske.com/us/industries/${industry}`,
    },
    openGraph: {
      title: `${ind.title} for US Enterprises | BitWorks`,
      description: ind.metaDescription,
      url: `https://www.bitworkske.com/us/industries/${industry}`,
      type: 'website',
      siteName: 'BitWorks US',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${ind.title} for US Enterprises | BitWorks`,
      description: ind.metaDescription,
    },
  };
}

export default async function USIndustryPage({ params }: Props) {
  const { industry } = await params;
  const ind = getIndustryDetail(industry);

  if (!ind) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${ind.title} - US`,
    description: ind.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'BitWorks US',
      url: 'https://www.bitworkske.com/us',
    },
    serviceType: ind.h1,
    areaServed: 'US',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IndustryPageClient industry={ind} region="us" />
    </>
  );
}
