import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import PricingClient from './PricingClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/pricing',
  title: 'Software & Website Pricing in Kenya (2026) | BitWorks',
  description:
    'Transparent 2026 pricing from KSh 15,000 ($150) small business & portfolio websites to custom web apps, mobile apps, hybrid platforms, M-Pesa & NGO systems.',
});

const PRICING_FAQS = [
  {
    q: 'Why do quotes for the "same app" in Nairobi range from KES 50,000 to KES 2,000,000?',
    a: 'Template brochure sites reuse existing themes with minimal backend logic, whereas custom production platforms include role-based access, M-Pesa Daraja/eTIMS webhooks, automated reconciliation, security hardening, and automated testing.',
  },
  {
    q: 'Are M-Pesa, hosting, and Play Store fees included in project quotes?',
    a: 'We separate engineering delivery from third-party pass-through costs so you never pay hidden markups. Safaricom transaction tariffs, Apple ($99/yr) & Google ($25) store accounts, and VPS/cloud hosting are billed directly in your organization name.',
  },
  {
    q: 'What payment schedule does BitWorks use for Kenyan SMEs and NGOs?',
    a: 'Standard custom projects follow a transparent 40% kickoff / 40% staging milestone / 20% production handover schedule. Approved NGOs and corporate buyers can settle via signed LPOs and milestone invoicing.',
  },
  {
    q: 'Do I own the source code and cloud accounts when the project finishes?',
    a: 'Yes—100%. All repositories, database schemas, domain/SSL keys, and cloud infrastructure reside under your organization ownership upon milestone completion.',
  },
  {
    q: 'Can we split a large build into a Phase 1 MVP sprint first?',
    a: 'Yes. We frequently recommend shipping a focused 3-to-6 week Phase 1 MVP with core revenue or field-reporting workflows first, then layering secondary dashboards from real user telemetry.',
  },
];

export default function PricingPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://www.bitworkske.com/pricing' },
    ],
  };

  const serviceCatalogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'BitWorks Software & Digital Engineering Services',
    url: 'https://www.bitworkske.com/pricing',
    provider: {
      '@type': 'Organization',
      name: 'BitWorks Digital Agency',
      url: 'https://www.bitworkske.com',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: '2026 Engineering & Integration Pricing Guide',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Small Business & Portfolio Websites (Plumbing, HVAC, Electricians, Groceries, Portfolios)' },
          priceCurrency: 'KES',
          price: '15000',
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'M-Pesa Daraja Rescue & Webhook Integration' },
          priceCurrency: 'KES',
          price: '35000',
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Custom Web Application & SaaS Platform' },
          priceCurrency: 'KES',
          price: '180000',
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Native / Cross-Platform Mobile App (iOS & Android)' },
          priceCurrency: 'KES',
          price: '350000',
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Hybrid Platform (Web App + Mobile App Combined)' },
          priceCurrency: 'KES',
          price: '500000',
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'NGO M&E System & Kobo/ODK Pipeline' },
          priceCurrency: 'USD',
          price: '3800',
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Dedicated Senior Engineer / US & UK Squad' },
          priceCurrency: 'USD',
          price: '3500',
        },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRICING_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PricingClient faqs={PRICING_FAQS} />
    </>
  );
}
