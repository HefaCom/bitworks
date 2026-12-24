import { notFound } from 'next/navigation';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import ServicePageClient from './ServicePageClient';
import WebsiteDevelopmentKenyaPage from './WebsiteDevelopmentKenyaPage';
import CustomSoftwareKenyaPage from './CustomSoftwareKenyaPage';
import { services, getServiceById } from '../../../lib/services-data';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

const SERVICE_TYPE_LABELS: Record<string, string> = {
  'website-development-kenya': 'Website Development',
  'custom-software-development': 'Custom Software Development',
  'mpesa-integration-kenya': 'M-Pesa Daraja API Integration',
  'mobile-app-development-kenya': 'Mobile Application Development',
};

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    notFound();
  }

  const canonicalUrl = `https://www.bitworkske.com/services/${service.id}`;
  const cleanServiceType = SERVICE_TYPE_LABELS[service.id] || service.title;

  // Unified entity graph referencing site-wide #organization from app/layout.tsx
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: cleanServiceType,
    url: canonicalUrl,
    provider: {
      '@id': 'https://www.bitworkske.com/#organization',
    },
    description: service.seo.description,
    areaServed: [
      { '@type': 'Country', name: 'Kenya' },
      { '@type': 'Country', name: 'Uganda' },
    ],
  };

  // FAQ structured data (matches SSR-rendered FAQ copy)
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
        item: canonicalUrl,
      },
    ],
  };

  const renderContent = () => {
    if (service.id === 'website-development-kenya') {
      return <WebsiteDevelopmentKenyaPage service={service} />;
    }
    if (service.id === 'custom-software-development') {
      return <CustomSoftwareKenyaPage service={service} />;
    }
    return <ServicePageClient service={service} />;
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
      {renderContent()}
      <Footer />
    </div>
  );
}

// Generate static params for canonical services (exclude redirected duplicate custom-software-development-kenya)
export async function generateStaticParams() {
  return services
    .filter((service) => service.id !== 'custom-software-development-kenya')
    .map((service) => ({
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
