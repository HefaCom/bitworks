import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import CityLandingClient from './CityLandingClient';
import ServiceSchema from '../../components/landing/ServiceSchema';
import { services, getServiceById } from '../../data/services';
import { cities, getCityBySlug, getCityServiceContext } from '../../data/cities';
import { getOgImageUrl } from '../../../lib/og-images';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface CityPageProps {
    params: Promise<{ slug: string; city: string }>;
}

const SERVICE_OG_CATEGORY: Record<string, string> = {
    'ecommerce-platforms': 'ecommerce',
    'mpesa-integration-kenya': 'mpesa',
    'data-analytics-ai': 'professional',
    'seo-optimization': 'professional',
    'influencer-campaign-systems': 'professional',
};

export default async function CityLandingPage({ params }: CityPageProps) {
    const { slug, city } = await params;
    const service = getServiceById(slug);
    const cityData = getCityBySlug(city);

    if (!service || !cityData) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
            <Navigation />
            <ServiceSchema service={service} city={cityData} />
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
            robots: { index: false, follow: true },
        };
    }

    const cleanTitle = service.title
        .replace(/\s+in\s+Kenya$/i, '')
        .replace(/\s+Kenya$/i, '')
        .trim();

    const cityContext = getCityServiceContext(
        service.title,
        service.description,
        cityData,
        service.cityContent[cityData.slug]
    );

    const country = cityData.country;
    const title = `${cleanTitle} in ${cityData.name}, ${country} | BitWorks`;
    const suffix = ` Transparent ${cityData.currency} pricing, 100% IP ownership & 24h scoping.`;
    const rawDescription = `${cityContext.intro}${suffix}`;
    const description =
        rawDescription.length <= 160
            ? rawDescription
            : cityContext.intro.length <= 160
                ? cityContext.intro
                : `${cityContext.intro.slice(0, 157).replace(/\s+\S*$/, '')}...`;
    const canonicalUrl = `https://www.bitworkske.com/${service.id}/${cityData.slug}`;
    const ogImage = getOgImageUrl(SERVICE_OG_CATEGORY[service.id]);

    const localeMap: Record<string, string> = {
        Kenya: 'en_KE',
        Uganda: 'en_UG',
    };

    const keywords = [
        `${cleanTitle.toLowerCase()} ${cityData.name.toLowerCase()}`,
        `${cleanTitle.toLowerCase()} in ${cityData.name.toLowerCase()}`,
        `${cleanTitle.toLowerCase()} ${country.toLowerCase()}`,
        `best ${cleanTitle.toLowerCase()} company ${cityData.name.toLowerCase()}`,
        `${cleanTitle.toLowerCase()} cost ${cityData.name.toLowerCase()}`,
        ...service.seo.keywords.slice(0, 6),
    ];

    const hreflangCode = cityData.countryCode === 'UG' ? 'en-UG' : 'en-KE';
    const geoPosition = `${cityData.geo.latitude};${cityData.geo.longitude}`;
    const icbm = `${cityData.geo.latitude}, ${cityData.geo.longitude}`;

    return {
        title,
        description,
        keywords,
        authors: [{ name: 'BitWorks Digital Agency', url: 'https://www.bitworkske.com' }],
        creator: 'BitWorks',
        publisher: 'BitWorks Digital Agency',
        category: service.title,
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        openGraph: {
            title,
            description,
            type: 'website',
            locale: localeMap[country] || 'en_KE',
            siteName: 'BitWorks',
            url: canonicalUrl,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: `${cleanTitle} in ${cityData.name}, ${country} — BitWorks`,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            site: '@bitworkske',
            creator: '@bitworkske',
            title,
            description,
            images: [ogImage],
        },
        alternates: {
            canonical: canonicalUrl,
            languages: {
                [hreflangCode]: canonicalUrl,
                'x-default': canonicalUrl,
            },
        },
        other: {
            'geo.region': cityData.isoRegion,
            'geo.placename': `${cityData.name}, ${country}`,
            'geo.position': geoPosition,
            ICBM: icbm,
            'DC.title': title,
            'DC.subject': `${cleanTitle}, ${cityData.name}, ${country}`,
            'content-language': hreflangCode,
        },
    };
}
