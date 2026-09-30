import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import GeoNavigation from '../../components/geo/GeoNavigation';
import GeoServicePageClient from '../../components/geo/GeoServicePageClient';
import HireDeveloperTemplate from '../../components/landing/HireDeveloperTemplate';
import Footer from '../../components/Footer';
import { getGeoService, getAllGeoServiceSlugs } from '../../data/geoServices';
import { getHireDeveloperData, getHireDeveloperSlugs } from '../../data/hire-developers/registry';
import { getCustomLandingData, getUsUkEligibleSlugs } from '../../data/custom-landings/registry';

interface Props {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  const geoSlugs = getAllGeoServiceSlugs().map((service) => ({ service }));
  const hireSlugs = getHireDeveloperSlugs().map((service) => ({ service }));
  const customSlugs = getUsUkEligibleSlugs().map((service) => ({ service }));
  return [...geoSlugs, ...hireSlugs, ...customSlugs];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getGeoService('uk', slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      openGraph: {
        title: service.metaTitle,
        description: service.metaDescription,
        type: 'website',
        locale: 'en_GB',
        siteName: 'BitWorks',
        url: `https://www.bitworkske.com/uk/${service.slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: service.metaTitle,
        description: service.metaDescription,
      },
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${service.slug}`,
      },
    };
  }

  const hireData = getHireDeveloperData(slug);
  if (hireData) {
    return {
      title: `${hireData.headline} (UK & London Timezone) | BitWorks`,
      description: `${hireData.metaDescription} Full London business hours overlap, GDPR-compliant engineering, and verified senior developers.`,
      keywords: [...hireData.keywords, 'hire developers uk', 'london timezone developers', 'uk software engineers'],
      openGraph: {
        title: `${hireData.headline} (UK & London Timezone) | BitWorks`,
        description: hireData.metaDescription,
        type: 'website',
        locale: 'en_GB',
        siteName: 'BitWorks',
        url: `https://www.bitworkske.com/uk/${hireData.slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${hireData.headline} (UK & London Timezone) | BitWorks`,
        description: hireData.metaDescription,
      },
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${hireData.slug}`,
      },
    };
  }

  // Custom landing page metadata (UK variant)
  const customData = getCustomLandingData(slug);
  if (customData) {
    return {
      title: `${customData.metaTitle.replace(' | BitWorks', '')} (UK & London Timezone) | BitWorks`,
      description: `${customData.metaDescription} Available for UK businesses with verified senior engineers, full London business hours overlap, and competitive rates.`,
      keywords: [...(customData.keywords || []), 'uk software development', 'nearshore developers london'],
      openGraph: {
        title: `${customData.metaTitle.replace(' | BitWorks', '')} (UK & London Timezone) | BitWorks`,
        description: customData.metaDescription,
        type: 'website',
        locale: 'en_GB',
        siteName: 'BitWorks',
        url: `https://www.bitworkske.com/uk/${slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${customData.metaTitle.replace(' | BitWorks', '')} (UK & London Timezone) | BitWorks`,
        description: customData.metaDescription,
      },
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${slug}`,
      },
    };
  }

  return { title: 'Service Not Found | BitWorks' };
}

export default async function UKServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getGeoService('uk', slug);

  if (!service) {
    const hireData = getHireDeveloperData(slug);
    if (hireData) {
      return (
        <div className="min-h-screen">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@graph': [
                  {
                    '@type': 'Product',
                    name: `${hireData.headline} | BitWorks UK`,
                    description: hireData.metaDescription,
                    brand: { '@type': 'Brand', name: 'BitWorks' },
                    aggregateRating: {
                      '@type': 'AggregateRating',
                      ratingValue: hireData.schemaRating,
                      reviewCount: hireData.schemaReviewCount,
                      bestRating: '5',
                    },
                    offers: {
                      '@type': 'AggregateOffer',
                      priceCurrency: 'GBP',
                      lowPrice: '1500',
                      highPrice: '12000',
                      priceSpecification: {
                        '@type': 'UnitPriceSpecification',
                        billingDuration: 'P1M',
                      },
                    },
                    areaServed: { '@type': 'Country', name: 'United Kingdom' },
                    url: `https://www.bitworkske.com/uk/${hireData.slug}`,
                  },
                  {
                    '@type': 'FAQPage',
                    mainEntity: hireData.faqs.map((faq) => ({
                      '@type': 'Question',
                      name: faq.question,
                      acceptedAnswer: {
                        '@type': 'Answer',
                        text: faq.answer,
                      },
                    })),
                  },
                  {
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                      {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Home',
                        item: 'https://www.bitworkske.com/uk',
                      },
                      {
                        '@type': 'ListItem',
                        position: 2,
                        name: 'Hire Developers',
                        item: 'https://www.bitworkske.com/uk/services',
                      },
                      {
                        '@type': 'ListItem',
                        position: 3,
                        name: hireData.headline,
                        item: `https://www.bitworkske.com/uk/${hireData.slug}`,
                      },
                    ],
                  },
                  {
                    '@type': 'Organization',
                    name: 'BitWorks',
                    url: 'https://www.bitworkske.com',
                    contactPoint: {
                      '@type': 'ContactPoint',
                      telephone: '+442079460912',
                      contactType: 'sales',
                      areaServed: 'GB',
                    },
                  },
                ],
              }),
            }}
          />
          <GeoNavigation region="uk" />
          <HireDeveloperTemplate data={hireData} region="uk" />
          <Footer />
        </div>
      );
    }

    // Check custom landing pages (UK-eligible only)
    const customData = getCustomLandingData(slug);
    if (customData) {
      return (
        <div className="min-h-screen">
          <GeoNavigation region="uk" />
          <HireDeveloperTemplate data={customData} region="uk" />
          <Footer />
        </div>
      );
    }

    notFound();
  }

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Service',
                name: service.title,
                description: service.metaDescription,
                provider: {
                  '@type': 'Organization',
                  name: 'BitWorks',
                  url: 'https://www.bitworkske.com',
                },
                areaServed: { '@type': 'Country', name: 'United Kingdom' },
                url: `https://www.bitworkske.com/uk/${service.slug}`,
                offers: {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'GBP',
                  lowPrice: typeof service.pricing.starter.price === 'number' ? service.pricing.starter.price : 199,
                  highPrice: typeof service.pricing.business.price === 'number' ? service.pricing.business.price : 599,
                  priceSpecification: {
                    '@type': 'UnitPriceSpecification',
                    billingDuration: 'P1M',
                  },
                },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.bitworkske.com/uk',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Services',
                    item: 'https://www.bitworkske.com/uk/services',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: service.title,
                    item: `https://www.bitworkske.com/uk/${service.slug}`,
                  },
                ],
              },
              {
                '@type': 'FAQPage',
                mainEntity: service.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                  },
                })),
              },
            ],
          }),
        }}
      />
      <GeoNavigation region="uk" />
      <GeoServicePageClient region="uk" service={service} />
      <Footer />
    </div>
  );
}
