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
  const service = getGeoService('us', slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      openGraph: {
        title: service.metaTitle,
        description: service.metaDescription,
        type: 'website',
        locale: 'en_US',
        siteName: 'BitWorks',
        url: `https://www.bitworkske.com/us/${service.slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: service.metaTitle,
        description: service.metaDescription,
      },
      alternates: {
        canonical: `https://www.bitworkske.com/us/${service.slug}`,
      },
    };
  }

  const hireData = getHireDeveloperData(slug);
  if (hireData) {
    return {
      title: `${hireData.headline} (US Dedicated) | BitWorks`,
      description: `${hireData.metaDescription} Full US business hours overlap, Silicon Savannah senior talent, and US-standard MSAs.`,
      keywords: [...hireData.keywords, 'hire developers usa', 'us timezone developers'],
      openGraph: {
        title: `${hireData.headline} (US Dedicated) | BitWorks`,
        description: hireData.metaDescription,
        type: 'website',
        locale: 'en_US',
        siteName: 'BitWorks',
        url: `https://www.bitworkske.com/us/${hireData.slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${hireData.headline} (US Dedicated) | BitWorks`,
        description: hireData.metaDescription,
      },
      alternates: {
        canonical: `https://www.bitworkske.com/us/${hireData.slug}`,
      },
    };
  }

  // Custom landing page metadata (US variant)
  const customData = getCustomLandingData(slug);
  if (customData) {
    return {
      title: `${customData.metaTitle.replace(' | BitWorks', '')} (US) | BitWorks`,
      description: `${customData.metaDescription} Available for US businesses with Silicon Savannah talent at competitive rates.`,
      keywords: [...(customData.keywords || []), 'us software development', 'nearshore developers'],
      openGraph: {
        title: `${customData.metaTitle.replace(' | BitWorks', '')} (US) | BitWorks`,
        description: customData.metaDescription,
        type: 'website',
        locale: 'en_US',
        siteName: 'BitWorks',
        url: `https://www.bitworkske.com/us/${slug}`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${customData.metaTitle.replace(' | BitWorks', '')} (US) | BitWorks`,
        description: customData.metaDescription,
      },
      alternates: {
        canonical: `https://www.bitworkske.com/us/${slug}`,
      },
    };
  }

  return { title: 'Service Not Found | BitWorks' };
}

export default async function USServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getGeoService('us', slug);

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
                    name: `${hireData.headline} | BitWorks US`,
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
                      priceCurrency: 'USD',
                      lowPrice: '2000',
                      highPrice: '15000',
                      priceSpecification: {
                        '@type': 'UnitPriceSpecification',
                        billingDuration: 'P1M',
                      },
                    },
                    areaServed: { '@type': 'Country', name: 'United States' },
                    url: `https://www.bitworkske.com/us/${hireData.slug}`,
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
                        item: 'https://www.bitworkske.com/us',
                      },
                      {
                        '@type': 'ListItem',
                        position: 2,
                        name: 'Hire Developers',
                        item: 'https://www.bitworkske.com/us/services',
                      },
                      {
                        '@type': 'ListItem',
                        position: 3,
                        name: hireData.headline,
                        item: `https://www.bitworkske.com/us/${hireData.slug}`,
                      },
                    ],
                  },
                  {
                    '@type': 'Organization',
                    name: 'BitWorks',
                    url: 'https://www.bitworkske.com',
                    contactPoint: {
                      '@type': 'ContactPoint',
                      telephone: '+14155552671',
                      contactType: 'sales',
                      areaServed: 'US',
                    },
                  },
                ],
              }),
            }}
          />
          <GeoNavigation region="us" />
          <HireDeveloperTemplate data={hireData} region="us" />
          <Footer />
        </div>
      );
    }

    // Check custom landing pages (US-eligible only)
    const customData = getCustomLandingData(slug);
    if (customData) {
      return (
        <div className="min-h-screen">
          <GeoNavigation region="us" />
          <HireDeveloperTemplate data={customData} region="us" />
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
                areaServed: { '@type': 'Country', name: 'United States' },
                url: `https://www.bitworkske.com/us/${service.slug}`,
                offers: {
                  '@type': 'AggregateOffer',
                  priceCurrency: 'USD',
                  lowPrice: typeof service.pricing.starter.price === 'number' ? service.pricing.starter.price : 249,
                  highPrice: typeof service.pricing.business.price === 'number' ? service.pricing.business.price : 749,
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
                    item: 'https://www.bitworkske.com/us',
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Services',
                    item: 'https://www.bitworkske.com/us/services',
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: service.title,
                    item: `https://www.bitworkske.com/us/${service.slug}`,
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
      <GeoNavigation region="us" />
      <GeoServicePageClient region="us" service={service} />
      <Footer />
    </div>
  );
}
