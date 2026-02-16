import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import LandingPageClient from './LandingPageClient';
import ServiceSchema from '../components/landing/ServiceSchema';
import { services, getServiceById, getServiceSlugs } from '../data/services';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface LandingPageProps {
    params: Promise<{ slug: string }>;
}

export default async function LandingPage({ params }: LandingPageProps) {
    const { slug } = await params;
    const service = getServiceById(slug);

    if (!service) {
        notFound();
    }

    return (
        <div className="min-h-screen">
            <Navigation />
            <ServiceSchema service={service} />
            <LandingPageClient service={service} />
            <Footer />
        </div>
    );
}

export async function generateStaticParams() {
    return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LandingPageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceById(slug);

    if (!service) {
        return {
            title: 'Service Not Found | BitWorks',
            description: 'The requested service could not be found.',
        };
    }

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
