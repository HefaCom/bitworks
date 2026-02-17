import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import LandingPageClient from './LandingPageClient';
import SEOLandingPageClient from '../components/landing/SEOLandingPageClient';
import ServiceSchema from '../components/landing/ServiceSchema';
import { getServiceById, getServiceSlugs } from '../data/services';
import { getSeoLandingData, getSeoLandingSlugs } from '../(seo-landings)/_data/registry';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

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
                <LandingPageClient service={service} />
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

    // 3. Nothing matched
    notFound();
}

export async function generateStaticParams() {
    const serviceSlugs = getServiceSlugs().map((slug) => ({ slug }));
    const seoSlugs = getSeoLandingSlugs().map((slug) => ({ slug }));
    return [...serviceSlugs, ...seoSlugs];
}

export async function generateMetadata({ params }: LandingPageProps): Promise<Metadata> {
    const { slug } = await params;

    // Service metadata
    const service = getServiceById(slug);
    if (service) {
        return {
            title: service.seo.title,
            description: service.seo.description,
            keywords: service.seo.keywords.join(', '),
            openGraph: {
                title: service.seo.title,
                description: service.seo.description,
                type: 'website',
                locale: 'en_KE',
                siteName: 'BitWorks',
                url: `https://www.bitworkske.com/${service.id}`,
            },
            twitter: {
                card: 'summary_large_image',
                title: service.seo.title,
                description: service.seo.description,
            },
            alternates: {
                canonical: `https://www.bitworkske.com/${service.id}`,
            },
        };
    }

    // SEO landing metadata
    const seoData = getSeoLandingData(slug);
    if (seoData) {
        return {
            title: seoData.metaTitle,
            description: seoData.metaDescription,
            keywords: seoData.keywords.join(', '),
            openGraph: {
                title: seoData.metaTitle,
                description: seoData.metaDescription,
                type: 'website',
                locale: 'en_KE',
                siteName: 'BitWorks',
                url: seoData.canonicalUrl,
            },
            twitter: {
                card: 'summary_large_image',
                title: seoData.metaTitle,
                description: seoData.metaDescription,
            },
            alternates: {
                canonical: seoData.canonicalUrl,
            },
        };
    }

    return {
        title: 'Service Not Found | BitWorks',
        description: 'The requested service could not be found.',
    };
}

