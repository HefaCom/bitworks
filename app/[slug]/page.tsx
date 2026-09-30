import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import LandingPageClient from './LandingPageClient';
import ServicePageClient from '../services/[slug]/ServicePageClient';
import SEOLandingPageClient from '../components/landing/SEOLandingPageClient';
import ServiceSchema from '../components/landing/ServiceSchema';
import { getServiceById, getServiceSlugs } from '../data/services';
import { getSeoLandingData, getSeoLandingSlugs } from '../data/seo-landings/_data/registry';
import { getHireDeveloperData, getHireDeveloperSlugs } from '../data/hire-developers/registry';
import { getCustomLandingData, getCustomLandingSlugs } from '../data/custom-landings/registry';
import HireDeveloperTemplate from '../components/landing/HireDeveloperTemplate';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { buildOgMetadata, getOgImageUrl, resolveCategoryFromLabel } from '../../lib/og-images';

interface LandingPageProps {
    params: Promise<{ slug: string }>;
}

export default async function LandingPage({ params }: LandingPageProps) {
    const { slug } = await params;

    // 1. Check service pages first
    const service = getServiceById(slug);
    if (service) {
        return (
            <div className="min-h-screen">
                <Navigation />
                <ServiceSchema service={service} />
                <ServicePageClient service={service} />
                <Footer />
            </div>
        );
    }

    // 2. Check SEO landing pages
    const seoData = getSeoLandingData(slug);
    if (seoData) {
        const faqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: seoData.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                },
            })),
        };

        const serviceSchema = {
            '@context': 'https://schema.org',
            '@type': seoData.schemaType,
            name: seoData.schemaServiceName,
            provider: {
                '@type': 'Organization',
                name: 'BitWorks',
                url: 'https://www.bitworkske.com',
                logo: 'https://www.bitworkske.com/logo.png',
                contactPoint: {
                    '@type': 'ContactPoint',
                    telephone: '+254707615535',
                    contactType: 'sales',
                    areaServed: seoData.schemaAreaServed,
                    availableLanguage: ['English', 'Swahili'],
                },
            },
            areaServed: {
                '@type': 'Country',
                name: seoData.schemaAreaServed,
            },
            url: seoData.canonicalUrl,
            description: seoData.metaDescription,
        };

        return (
            <div className="min-h-screen">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
                />
                <Navigation />
                <SEOLandingPageClient data={seoData} />
                <Footer />
            </div>
        );
    }

    // 3. Check hire-developer pages
    const hireData = getHireDeveloperData(slug);
    if (hireData) {
        const productSchema = {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: hireData.headline,
            description: hireData.metaDescription,
            brand: {
                '@type': 'Brand',
                name: 'BitWorks',
            },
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
        };

        const faqSchema = {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: hireData.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                },
            })),
        };

        const orgSchema = {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'BitWorks',
            url: 'https://www.bitworkske.com',
            logo: 'https://www.bitworkske.com/logo.png',
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+254707615535',
                contactType: 'sales',
                areaServed: 'KE',
            },
        };

        const breadcrumbSchema = {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: 'https://www.bitworkske.com',
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Hire Developers',
                    item: 'https://www.bitworkske.com/services',
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: hireData.headline,
                    item: `https://www.bitworkske.com/${hireData.slug}`,
                },
            ],
        };

        return (
            <div className="min-h-screen">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
                />
                <Navigation />
                <HireDeveloperTemplate data={hireData} />
                <Footer />
            </div>
        );
    }

    // 4. Check custom landing pages (200 industry-specific pages)
    const customData = getCustomLandingData(slug);
    if (customData) {
        return (
            <div className="min-h-screen">
                <Navigation />
                <HireDeveloperTemplate data={customData} />
                <Footer />
            </div>
        );
    }

    // 5. Nothing matched
    notFound();
}

export async function generateStaticParams() {
    const serviceSlugs = getServiceSlugs().map((slug) => ({ slug }));
    const seoSlugs = getSeoLandingSlugs().map((slug) => ({ slug }));
    const hireSlugs = getHireDeveloperSlugs().map((slug) => ({ slug }));
    const customSlugs = getCustomLandingSlugs().map((slug) => ({ slug }));
    return [...serviceSlugs, ...seoSlugs, ...hireSlugs, ...customSlugs];
}

export async function generateMetadata({ params }: LandingPageProps): Promise<Metadata> {
    const { slug } = await params;

    // Service metadata
    const service = getServiceById(slug);
    if (service) {
        const ogUrl = `https://www.bitworkske.com/services/${service.id}`;
        return {
            title: service.seo.title,
            description: service.seo.description,
            ...buildOgMetadata({
                title: service.seo.title,
                description: service.seo.description,
                url: ogUrl,
            }),
            alternates: {
                canonical: ogUrl,
            },
        };
    }

    // SEO landing metadata
    const seoData = getSeoLandingData(slug);
    if (seoData) {
        return {
            title: seoData.metaTitle,
            description: seoData.metaDescription,
            ...buildOgMetadata({
                title: seoData.metaTitle,
                description: seoData.metaDescription,
                url: seoData.canonicalUrl,
            }),
            alternates: {
                canonical: seoData.canonicalUrl,
            },
        };
    }

    // Hire Developer metadata
    const hireData = getHireDeveloperData(slug);
    if (hireData) {
        const hireCategory = resolveCategoryFromLabel(hireData.techCategory);
        const hireUrl = `https://www.bitworkske.com/${hireData.slug}`;
        return {
            title: hireData.metaTitle,
            description: hireData.metaDescription,
            keywords: hireData.keywords,
            ...buildOgMetadata({
                title: hireData.metaTitle,
                description: hireData.metaDescription,
                url: hireUrl,
                category: hireCategory,
            }),
            alternates: {
                canonical: hireUrl,
            },
        };
    }

    // Custom landing metadata — category-specific OG banners
    const customLanding = getCustomLandingData(slug);
    if (customLanding) {
        const customCategory = resolveCategoryFromLabel(customLanding.techCategory);
        const customUrl = `https://www.bitworkske.com/${customLanding.slug}`;
        return {
            title: customLanding.metaTitle,
            description: customLanding.metaDescription,
            keywords: customLanding.keywords,
            ...buildOgMetadata({
                title: customLanding.metaTitle,
                description: customLanding.metaDescription,
                url: customUrl,
                category: customCategory,
            }),
            alternates: {
                canonical: customUrl,
            },
        };
    }

    return {
        title: 'Service Not Found | BitWorks',
        description: 'The requested service could not be found.',
    };
}
