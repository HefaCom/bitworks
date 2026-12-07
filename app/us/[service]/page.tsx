import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import GeoNavigation from '../../components/geo/GeoNavigation';
import GeoServicePageClient from '../../components/geo/GeoServicePageClient';
import HireDeveloperTemplate from '../../components/landing/HireDeveloperTemplate';
import Footer from '../../components/Footer';
import { getGeoService, getAllGeoServiceSlugs } from '../../data/geoServices';
import { getHireDeveloperData, getHireDeveloperSlugs } from '../../data/hire-developers/registry';
import { getCustomLandingData, getUsUkEligibleSlugs } from '../../data/custom-landings/registry';
import { getInternationalSquadPage, getAllInternationalSquadSlugs } from '../../../lib/international-squads-data';
import InternationalSquadPageView from '../../components/studio/InternationalSquadPageView';
import { buildOgMetadata, resolveCategoryFromLabel } from '../../../lib/og-images';

interface Props {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  const squadSlugs = getAllInternationalSquadSlugs('us').map((service) => ({ service }));
  const geoSlugs = getAllGeoServiceSlugs().map((service) => ({ service }));
  const hireSlugs = getHireDeveloperSlugs().map((service) => ({ service }));
  const customSlugs = getUsUkEligibleSlugs().map((service) => ({ service }));
  const merged = new Map<string, { service: string }>();
  for (const item of [...squadSlugs, ...geoSlugs, ...hireSlugs, ...customSlugs]) {
    merged.set(item.service, item);
  }
  return Array.from(merged.values());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;

  const squadPage = getInternationalSquadPage('us', slug);
  if (squadPage) {
    const reciprocalUk = getInternationalSquadPage('uk', slug);
    return {
      title: squadPage.title,
      description: squadPage.metaDescription,
      ...buildOgMetadata({
        title: squadPage.title,
        description: squadPage.metaDescription,
        url: `https://www.bitworkske.com/us/${squadPage.slug}`,
        locale: 'en_US',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/us/${squadPage.slug}`,
        ...(reciprocalUk
          ? {
              languages: {
                'en-US': `https://www.bitworkske.com/us/${squadPage.slug}`,
                'en-GB': `https://www.bitworkske.com/uk/${squadPage.slug}`,
                'x-default': `https://www.bitworkske.com/us/${squadPage.slug}`,
              },
            }
          : {}),
      },
    };
  }

  const service = getGeoService('us', slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      ...buildOgMetadata({
        title: service.metaTitle,
        description: service.metaDescription,
        url: `https://www.bitworkske.com/us/${service.slug}`,
        locale: 'en_US',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/us/${service.slug}`,
        languages: {
          'en-US': `https://www.bitworkske.com/us/${service.slug}`,
          'en-GB': `https://www.bitworkske.com/uk/${service.slug}`,
          'x-default': `https://www.bitworkske.com/us/${service.slug}`,
        },
      },
    };
  }

  const hireData = getHireDeveloperData(slug);
  if (hireData) {
    const hireCategory = resolveCategoryFromLabel(hireData.techCategory);
    const hireTitle = `${hireData.headline} (US Dedicated) | BitWorks`;
    const hireDesc = `${hireData.metaDescription} Full US business hours overlap, Silicon Savannah senior talent, and US-standard MSAs.`;
    return {
      title: hireTitle,
      description: hireDesc,
      keywords: [...hireData.keywords, 'hire developers usa', 'us timezone developers'],
      ...buildOgMetadata({
        title: hireTitle,
        description: hireData.metaDescription,
        url: `https://www.bitworkske.com/us/${hireData.slug}`,
        category: hireCategory,
        locale: 'en_US',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/us/${hireData.slug}`,
      },
    };
  }

  // Custom landing page metadata (US variant)
  const customData = getCustomLandingData(slug);
  if (customData) {
    const customCategory = resolveCategoryFromLabel(customData.techCategory);
    const customTitle = `${customData.metaTitle.replace(' | BitWorks', '')} (US) | BitWorks`;
    const customDesc = `${customData.metaDescription} Available for US businesses with Silicon Savannah talent at competitive rates.`;
    return {
      title: customTitle,
      description: customDesc,
      keywords: [...(customData.keywords || []), 'us software development', 'nearshore developers'],
      ...buildOgMetadata({
        title: customTitle,
        description: customData.metaDescription,
        url: `https://www.bitworkske.com/us/${slug}`,
        category: customCategory,
        locale: 'en_US',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/us/${slug}`,
      },
    };
  }

  return { title: 'Service Not Found | BitWorks' };
}

export default async function USServicePage({ params }: Props) {
  const { service: slug } = await params;

  const squadPage = getInternationalSquadPage('us', slug);
  if (squadPage) {
    return <InternationalSquadPageView page={squadPage} />;
  }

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
                    '@type': 'Service',
                    name: `${hireData.headline} | BitWorks US`,
                    description: hireData.metaDescription,
                    provider: { '@type': 'Organization', name: 'BitWorks', url: 'https://www.bitworkske.com' },
                    offers: {
                      '@type': 'AggregateOffer',
                      priceCurrency: 'USD',
                      lowPrice: '3200',
                      highPrice: '8500',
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
                      telephone: '+254707615535',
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
