import { notFound } from 'next/navigation';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ServicePageClient from './ServicePageClient';
import { services, getServiceById, getServiceSlugs } from '../../../lib/services-data';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    notFound();
  }

  // JSON-LD structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    provider: {
      '@type': 'Organization',
      name: 'BitWorks',
      description: service.longDescription,
      url: 'https://www.bitworkske.com',
      logo: 'https://www.bitworkske.com/images/branding/logo-full-transparent.png',
      sameAs: [
        'https://www.linkedin.com/company/bitworkske/',
        'https://www.instagram.com/bitworkske/',
        'https://x.com/bitworkske',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+254707615535',
        email: 'hello@bitworkske.com',
        contactType: 'sales',
        areaServed: ['KE', 'UG'],
        availableLanguage: ['English', 'Swahili'],
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nairobi',
        addressRegion: 'Nairobi County',
        postalCode: '00100',
        addressCountry: 'KE',
      },
    },
    description: service.seo.description,
    areaServed: [
      { '@type': 'Country', name: 'Kenya' },
      { '@type': 'Country', name: 'Uganda' },
    ],
  };

  // FAQ structured data
  const faqJsonLd = {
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

  // Breadcrumb structured data
  const breadcrumbJsonLd = {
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
        name: 'Services',
        item: 'https://www.bitworkske.com/services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: `https://www.bitworkske.com/services/${service.id}`,
      },
    ],
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navigation />
      <ServicePageClient service={service} />
      <Footer />
    </div>
  );
}

// Generate static params for all services
export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.id,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ServicePageProps) {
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
    keywords: service.seo.keywords,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      type: 'website',
      url: `https://www.bitworkske.com/services/${service.id}`,
      locale: 'en_KE',
      siteName: 'BitWorks',
      images: [
        {
          url: 'https://www.bitworkske.com/images/og/og-default.jpg',
          width: 1200,
          height: 630,
          alt: `${service.title} - BitWorks`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: service.seo.title,
      description: service.seo.description,
      images: ['https://www.bitworkske.com/images/og/og-default.jpg'],
    },
    alternates: {
      canonical: `https://www.bitworkske.com/services/${service.id}`,
    },
  };
}
