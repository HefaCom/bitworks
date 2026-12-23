import { cities, type City, getCityBySlug, getCityServiceContext } from '../../data/cities';
import type { Service } from '../../data/services';
import { BUSINESS_INFO } from '../../../lib/business-info';
import { isKenyanCountry, parseNumericPriceBounds } from '../../utils/currency';

interface ServiceSchemaProps {
    service: Service;
    city?: City;
    cityName?: string;
}

export default function ServiceSchema({ service, city, cityName }: ServiceSchemaProps) {
    const baseUrl = BUSINESS_INFO.website;
    const resolvedCity: City | undefined =
        city || (cityName ? getCityBySlug(cityName.toLowerCase()) : undefined);

    const isCityPage = Boolean(resolvedCity || cityName);
    const displayCity = resolvedCity?.name || cityName;
    const displayCountry = resolvedCity?.country || 'Kenya';
    const currency: 'KES' | 'USD' = resolvedCity
        ? isKenyanCountry(resolvedCity.country)
            ? 'KES'
            : 'USD'
        : 'KES';

    const serviceUrl = resolvedCity
        ? `${baseUrl}/${service.id}/${resolvedCity.slug}`
        : cityName
            ? `${baseUrl}/${service.id}/${cityName.toLowerCase()}`
            : `${baseUrl}/services/${service.id}`;

    const cityContext = resolvedCity
        ? getCityServiceContext(
              service.title,
              service.description,
              resolvedCity,
              service.cityContent[resolvedCity.slug]
          )
        : undefined;

    const cleanTitle = service.title
        .replace(/\s+in\s+Kenya$/i, '')
        .replace(/\s+Kenya$/i, '')
        .trim();

    const pageName = isCityPage
        ? `${cleanTitle} in ${displayCity}, ${displayCountry}`
        : `${service.title} in Kenya`;

    const pageDescription = cityContext ? cityContext.intro : service.seo.description;

    const buildOffer = (plan: { name: string; price: string; features: string[] }) => {
        const bounds = parseNumericPriceBounds(plan.price, currency);
        const baseOffer: Record<string, unknown> = {
            '@type': 'Offer',
            name: plan.name,
            description: plan.features.slice(0, 4).join('; '),
            url: `${serviceUrl}#pricing`,
            availability: 'https://schema.org/InStock',
            priceCurrency: currency,
        };

        if (bounds) {
            if (bounds.highPrice) {
                baseOffer.priceSpecification = {
                    '@type': 'PriceSpecification',
                    minPrice: String(bounds.lowPrice),
                    maxPrice: String(bounds.highPrice),
                    priceCurrency: currency,
                    ...(bounds.isMonthly ? { unitText: 'MONTH' } : {}),
                };
            } else {
                baseOffer.price = String(bounds.lowPrice);
                if (bounds.isMonthly) {
                    baseOffer.priceSpecification = {
                        '@type': 'UnitPriceSpecification',
                        price: String(bounds.lowPrice),
                        priceCurrency: currency,
                        billingDuration: 'P1M',
                    };
                }
            }
        }

        return baseOffer;
    };

    // Combine city-specific FAQs + service FAQs so FAQPage JSON-LD matches visible content
    const combinedFaqs = [
        ...(resolvedCity ? resolvedCity.faqs : []),
        ...service.faqs,
    ];

    const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
        {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: `${baseUrl}/services/${service.id}`,
        },
        ...(isCityPage && displayCity
            ? [
                  {
                      '@type': 'ListItem',
                      position: 4,
                      name: `${displayCity}, ${displayCountry}`,
                      item: serviceUrl,
                  },
              ]
            : []),
    ];

    const areaServedNode = resolvedCity
        ? {
              '@type': 'City',
              name: resolvedCity.name,
              geo: {
                  '@type': 'GeoCoordinates',
                  latitude: resolvedCity.geo.latitude,
                  longitude: resolvedCity.geo.longitude,
              },
              containedInPlace: {
                  '@type': 'Country',
                  name: resolvedCity.country,
              },
          }
        : cities.map((c) => ({
              '@type': 'City',
              name: c.name,
              geo: {
                  '@type': 'GeoCoordinates',
                  latitude: c.geo.latitude,
                  longitude: c.geo.longitude,
              },
              containedInPlace: {
                  '@type': 'Country',
                  name: c.country,
              },
          }));

    const graphNodes: Record<string, unknown>[] = [
        {
            '@type': 'ProfessionalService',
            '@id': `${baseUrl}/#organization`,
            name: BUSINESS_INFO.name,
            legalName: BUSINESS_INFO.legalName,
            url: baseUrl,
            logo: `${baseUrl}/images/branding/logo-full-transparent.png`,
            image: `${baseUrl}/images/og/og-default.jpg`,
            telephone: BUSINESS_INFO.telephoneRaw,
            email: BUSINESS_INFO.email,
            priceRange: BUSINESS_INFO.priceRange,
            currenciesAccepted: BUSINESS_INFO.currenciesAccepted,
            paymentAccepted: BUSINESS_INFO.paymentAccepted,
            address: {
                '@type': 'PostalAddress',
                streetAddress: BUSINESS_INFO.address.streetAddress,
                addressLocality: BUSINESS_INFO.address.addressLocality,
                addressRegion: BUSINESS_INFO.address.addressRegion,
                postalCode: BUSINESS_INFO.address.postalCode,
                addressCountry: BUSINESS_INFO.address.addressCountry,
            },
            geo: {
                '@type': 'GeoCoordinates',
                latitude: BUSINESS_INFO.geo.latitude,
                longitude: BUSINESS_INFO.geo.longitude,
            },
            openingHoursSpecification: BUSINESS_INFO.openingHoursSpecification,
            sameAs: [
                BUSINESS_INFO.socialProfiles.linkedin,
                BUSINESS_INFO.socialProfiles.instagram,
                BUSINESS_INFO.socialProfiles.twitter,
            ],
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: BUSINESS_INFO.telephoneRaw,
                email: BUSINESS_INFO.email,
                contactType: 'sales',
                areaServed: ['KE', 'UG', 'GB', 'US'],
                availableLanguage: ['English', 'Swahili'],
            },
            knowsAbout: [
                ...service.seo.keywords,
                ...service.technologies,
                ...(resolvedCity ? resolvedCity.paymentRails : []),
            ],
        },
        {
            '@type': 'Service',
            '@id': `${serviceUrl}#service`,
            name: pageName,
            serviceType: service.title,
            description: pageDescription,
            url: serviceUrl,
            provider: { '@id': `${baseUrl}/#organization` },
            areaServed: areaServedNode,
            availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: `${baseUrl}/get-a-quote${resolvedCity ? `?city=${resolvedCity.slug}&service=${service.id}` : ''}`,
                servicePhone: BUSINESS_INFO.telephoneRaw,
                availableLanguage: ['English', 'Swahili'],
            },
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: `${pageName} Packages`,
                itemListElement: [
                    buildOffer(service.pricing.basic),
                    buildOffer(service.pricing.professional),
                    buildOffer(service.pricing.enterprise),
                ],
            },
        },
        {
            '@type': 'WebPage',
            '@id': `${serviceUrl}#webpage`,
            url: serviceUrl,
            name: `${pageName} | BitWorks`,
            description: pageDescription,
            inLanguage: resolvedCity?.countryCode === 'UG' ? 'en-UG' : 'en-KE',
            isPartOf: { '@id': `${baseUrl}/#organization` },
            about: { '@id': `${serviceUrl}#service` },
            speakable: {
                '@type': 'SpeakableSpecification',
                cssSelector: ['h1', '.aeo-direct-answer', '.aeo-summary-facts'],
            },
        },
        {
            '@type': 'BreadcrumbList',
            '@id': `${serviceUrl}#breadcrumb`,
            itemListElement: breadcrumbItems,
        },
        {
            '@type': 'FAQPage',
            '@id': `${serviceUrl}#faq`,
            mainEntity: combinedFaqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                },
            })),
        },
    ];

    if (service.process && service.process.length > 0) {
        graphNodes.push({
            '@type': 'HowTo',
            '@id': `${serviceUrl}#process`,
            name: `How BitWorks Delivers ${pageName}`,
            description: `Step-by-step engineering workflow used by BitWorks to scope, build, and launch ${service.title.toLowerCase()} for ${displayCity || 'East Africa'} organizations.`,
            step: service.process.map((step, index) => ({
                '@type': 'HowToStep',
                position: index + 1,
                name: step.title,
                text: step.description,
            })),
        });
    }

    const graphSchema = {
        '@context': 'https://schema.org',
        '@graph': graphNodes,
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
        />
    );
}
