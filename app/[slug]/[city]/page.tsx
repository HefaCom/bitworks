import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import CityLandingClient from './CityLandingClient'
import ServiceSchema from '../../components/landing/ServiceSchema';
import { services, getServiceById, getServiceSlugs } from '../../data/services';
import { cities, getCityBySlug } from '../../data/cities';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface CityPageProps {
    params: Promise<{ slug: string; city: string }>;
}

export default async function CityLandingPage({ params }: CityPageProps) {
    const { slug, city } = await params;
    const service = getServiceById(slug);
    const cityData = getCityBySlug(city);

    if (!service || !cityData) {
        notFound();
    }

    return (
        <div className="min-h-screen">
            <Navigation />
            <ServiceSchema service={service} cityName={cityData.name} />
            <CityLandingClient service={service} city={cityData} />
            <Footer />
        </div>
    );
}

export async function generateStaticParams() {
    const params: { slug: string; city: string }[] = [];
    for (const service of services) {
        for (const city of cities) {
            params.push({ slug: service.id, city: city.slug });
        }
    }
    return params;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
    const { slug, city } = await params;
    const service = getServiceById(slug);
    const cityData = getCityBySlug(city);

    if (!service || !cityData) {
        return {
            title: 'Page Not Found | BitWorks',
            description: 'The requested page could not be found.',
        };
    }

    const cityContent = service.cityContent[city];
    const country = cityData.country;
    const title = `${service.title} in ${cityData.name}, ${country} | BitWorks`;
    const description = cityContent
        ? `${cityContent.intro} Professional ${service.title.toLowerCase()} services in ${cityData.name}. Get a free quote today.`
        : `Professional ${service.title.toLowerCase()} services in ${cityData.name}, ${country}. Local expertise, world-class results. Contact BitWorks today.`;

    const localeMap: Record<string, string> = {
        'Kenya': 'en_KE',
        'Uganda': 'en_UG',
        'Somalia': 'so_SO',
        'South Africa': 'en_ZA',
        'Egypt': 'ar_EG',
        'Morocco': 'fr_MA',
        'Saudi Arabia': 'ar_SA',
    };

    return {
        title,
        description,
        keywords: [
            ...service.seo.keywords,
            `${service.title.toLowerCase()} ${cityData.name}`,
            `${service.title.toLowerCase()} near me ${cityData.name}`,
            `${service.title.toLowerCase()} ${cityData.name} ${country}`,
        ].join(', '),
        openGraph: {
            title,
            description,
            type: 'website',
            locale: localeMap[country] || 'en_KE',
            siteName: 'BitWorks',
            url: `https://www.bitworkske.com/${service.id}/${cityData.slug}`,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
        },
        alternates: {
            canonical: `https://www.bitworkske.com/${service.id}/${cityData.slug}`,
        },
    };
}
