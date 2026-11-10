import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import BusinessLandingClient from '@/app/components/business/BusinessLandingClient';
import { getBusinessBySlug, getAllBusinessSlugs, resolveTemplate } from '@/app/data/businessLandings';

interface Props {
  params: Promise<{ business: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBusinessSlugs();
  return slugs.map((slug) => ({ business: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { business } = await params;
  const biz = getBusinessBySlug(business);
  if (!biz) return { title: 'Page Not Found | BitWorks' };

  const regional = biz.regional.ke;
  const title = resolveTemplate(biz.titleTemplate, regional.primaryCity, 'Kenya');
  const description = resolveTemplate(biz.metaDescriptionTemplate, regional.primaryCity, 'Kenya');

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.bitworkske.com/website-design/${business}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.bitworkske.com/website-design/${business}`,
      type: 'website',
      siteName: 'BitWorks',
      images: [
        {
          url: `https://www.bitworkske.com/images/business-landings/${business}-hero.webp`,
          width: 1200,
          height: 630,
          alt: biz.ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`https://www.bitworkske.com/images/business-landings/${business}-hero.webp`],
    },
  };
}

export default async function BusinessLandingPage({ params }: Props) {
  const { business } = await params;
  const biz = getBusinessBySlug(business);

  if (!biz) {
    notFound();
  }

  const regional = biz.regional.ke;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: resolveTemplate(biz.titleTemplate, regional.primaryCity, 'Kenya'),
    description: resolveTemplate(biz.metaDescriptionTemplate, regional.primaryCity, 'Kenya'),
    provider: {
      '@type': 'Organization',
      name: 'BitWorks',
      url: 'https://www.bitworkske.com',
      logo: 'https://www.bitworkske.com/images/logo.png',
      telephone: '+254707615535',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
    },
    serviceType: `Website Design for ${biz.businessType}`,
    areaServed: {
      '@type': 'Country',
      name: 'Kenya',
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'Website Design', item: 'https://www.bitworkske.com/website-design' },
      { '@type': 'ListItem', position: 3, name: `${biz.businessType}`, item: `https://www.bitworkske.com/website-design/${business}` },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: biz.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), // Strip markdown links for schema
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <BusinessLandingClient business={biz} />
    </>
  );
}

