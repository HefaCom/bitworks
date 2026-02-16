import { cities } from '../../data/cities';
import type { Service } from '../../data/services';

interface ServiceSchemaProps {
    service: Service;
    cityName?: string;
}

export default function ServiceSchema({ service, cityName }: ServiceSchemaProps) {
    const baseUrl = 'https://www.bitworkske.com';
    const serviceUrl = cityName
        ? `${baseUrl}/${service.id}/${cityName.toLowerCase()}`
        : `${baseUrl}/${service.id}`;

    // Service schema
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: cityName
            ? `${service.title} in ${cityName}, Kenya`
            : `${service.title} in Kenya`,
        description: service.seo.description,
        url: serviceUrl,
        provider: {
            '@type': 'Organization',
            name: 'BitWorks',
            url: baseUrl,
            logo: `${baseUrl}/logo.png`,
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Nairobi',
                addressCountry: 'KE',
            },
            contactPoint: {
                '@type': 'ContactPoint',
                contactType: 'customer service',
                availableLanguage: ['English', 'Swahili'],
            },
        },
        areaServed: cities.map(city => ({
            '@type': 'City',
            name: `${city.name}, Kenya`,
        })),
        serviceType: service.title,
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${service.title} Packages`,
            itemListElement: [
                {
                    '@type': 'Offer',
                    name: service.pricing.basic.name,
                    price: service.pricing.basic.price,
                    priceCurrency: 'KES',
                },
                {
                    '@type': 'Offer',
                    name: service.pricing.professional.name,
                    price: service.pricing.professional.price,
                    priceCurrency: 'KES',
                },
                {
                    '@type': 'Offer',
                    name: service.pricing.enterprise.name,
                    price: service.pricing.enterprise.price,
                    priceCurrency: 'KES',
                },
            ],
        },
    };

    // FAQ schema
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    // Organization schema
    const orgSchema = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: 'BitWorks',
        url: baseUrl,
        description: 'Web, mobile app, and data science agency helping Kenyan businesses, startups, and influencers digitize, scale, and grow.',
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Nairobi',
            addressCountry: 'KE',
        },
        areaServed: cities.map(city => ({
            '@type': 'City',
            name: `${city.name}, Kenya`,
        })),
        knowsAbout: service.seo.keywords,
        makesOffer: {
            '@type': 'Offer',
            itemOffered: {
                '@type': 'Service',
                name: service.title,
                url: serviceUrl,
            },
        },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
            />
        </>
    );
}
