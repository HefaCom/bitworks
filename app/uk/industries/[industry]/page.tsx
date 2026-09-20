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
  if (!ind) return { title: 'Industry Solution Not Found | BitWorks UK' };

  return {
    title: `${ind.title} for UK Businesses | BitWorks`,
    description: `${ind.metaDescription} Engineered for UK enterprises, FCA compliance, and GDPR privacy standards.`,
    alternates: {
      canonical: `https://www.bitworkske.com/uk/industries/${industry}`,
    },
    openGraph: {
      title: `${ind.title} for UK Businesses | BitWorks`,
      description: ind.metaDescription,
      url: `https://www.bitworkske.com/uk/industries/${industry}`,
      type: 'website',
      siteName: 'BitWorks UK',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${ind.title} for UK Businesses | BitWorks`,
      description: ind.metaDescription,
    },
  };
}

export default async function UKIndustryPage({ params }: Props) {
  const { industry } = await params;
  const ind = getIndustryDetail(industry);

  if (!ind) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${ind.title} - UK`,
    description: ind.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'BitWorks UK',
      url: 'https://www.bitworkske.com/uk',
    },
    serviceType: ind.h1,
    areaServed: 'GB',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IndustryPageClient industry={ind} region="uk" />
    </>
  );
}
