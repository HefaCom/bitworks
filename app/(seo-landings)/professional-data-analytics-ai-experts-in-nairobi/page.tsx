import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import SEOLandingPageClient from '../../components/landing/SEOLandingPageClient';
import { data } from './data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: data.metaTitle,
    description: data.metaDescription,
    keywords: data.keywords.join(', '),
    openGraph: {
        title: data.metaTitle,
        description: data.metaDescription,
        type: 'website',
        locale: 'en_KE',
        siteName: 'BitWorks',
        url: data.canonicalUrl,
    },
    twitter: {
        card: 'summary_large_image',
        title: data.metaTitle,
        description: data.metaDescription,
    },
    alternates: {
        canonical: data.canonicalUrl,
    },
};

export default function Page() {
    // FAQPage JSON-LD schema
    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: data.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };

    // ProfessionalService / Service JSON-LD schema
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': data.schemaType,
        name: data.schemaServiceName,
        provider: {
            '@type': 'Organization',
            name: 'BitWorks',
            url: 'https://www.bitworkske.com',
            logo: 'https://www.bitworkske.com/logo.png',
            contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+254707615535',
                contactType: 'sales',
                areaServed: data.schemaAreaServed,
                availableLanguage: ['English', 'Swahili'],
            },
        },
        areaServed: {
            '@type': 'Country',
            name: data.schemaAreaServed,
        },
        url: data.canonicalUrl,
        description: data.metaDescription,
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
            <SEOLandingPageClient data={data} />
            <Footer />
        </div>
    );
}
