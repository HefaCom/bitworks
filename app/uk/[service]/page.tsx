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
  const squadSlugs = getAllInternationalSquadSlugs('uk').map((service) => ({ service }));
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

  const squadPage = getInternationalSquadPage('uk', slug);
  if (squadPage) {
    const reciprocalUs = getInternationalSquadPage('us', slug);
    return {
      title: squadPage.title,
      description: squadPage.metaDescription,
      ...buildOgMetadata({
        title: squadPage.title,
        description: squadPage.metaDescription,
        url: `https://www.bitworkske.com/uk/${squadPage.slug}`,
        locale: 'en_GB',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${squadPage.slug}`,
        ...(reciprocalUs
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

  const service = getGeoService('uk', slug);
  if (service) {
    return {
      title: service.metaTitle,
      description: service.metaDescription,
      ...buildOgMetadata({
        title: service.metaTitle,
        description: service.metaDescription,
        url: `https://www.bitworkske.com/uk/${service.slug}`,
        locale: 'en_GB',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${service.slug}`,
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
    const hireTitle = `${hireData.headline} (UK & London Timezone) | BitWorks`;
    const hireDesc = `${hireData.metaDescription} Full London business hours overlap, GDPR-compliant engineering, and verified senior developers.`;
    return {
      title: hireTitle,
      description: hireDesc,
      keywords: [...hireData.keywords, 'hire developers uk', 'london timezone developers', 'uk software engineers'],
      ...buildOgMetadata({
        title: hireTitle,
        description: hireData.metaDescription,
        url: `https://www.bitworkske.com/uk/${hireData.slug}`,
        category: hireCategory,
        locale: 'en_GB',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${hireData.slug}`,
      },
    };
  }

  // Custom landing page metadata (UK variant)
  const customData = getCustomLandingData(slug);
  if (customData) {
    const customCategory = resolveCategoryFromLabel(customData.techCategory);
    const customTitle = `${customData.metaTitle.replace(' | BitWorks', '')} (UK & London Timezone) | BitWorks`;
    const customDesc = `${customData.metaDescription} Available for UK businesses with verified senior engineers, full London business hours overlap, and competitive rates.`;
    return {
      title: customTitle,
      description: customDesc,
      keywords: [...(customData.keywords || []), 'uk software development', 'nearshore developers london'],
      ...buildOgMetadata({
        title: customTitle,
        description: customData.metaDescription,
        url: `https://www.bitworkske.com/uk/${slug}`,
        category: customCategory,
        locale: 'en_GB',
      }),
      alternates: {
        canonical: `https://www.bitworkske.com/uk/${slug}`,
      },
    };
  }

  return { title: 'Service Not Found | BitWorks' };
}

export default async function UKServicePage({ params }: Props) {
  const { service: slug } = await params;

  const squadPage = getInternationalSquadPage('uk', slug);
  if (squadPage) {
    return <InternationalSquadPageView page={squadPage} />;
  }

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
                    '@type': 'Service',
                    name: `${hireData.headline} | BitWorks UK`,
                    description: hireData.metaDescription,
                    provider: { '@type': 'Organization', name: 'BitWorks', url: 'https://www.bitworkske.com' },
                    offers: {
                      '@type': 'AggregateOffer',
                      priceCurrency: 'GBP',
                      lowPrice: '2500',
                      highPrice: '6800',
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
                      telephone: '+254707615535',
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
