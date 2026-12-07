import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import FreeAuditClient from './FreeAuditClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/free-technical-audit',
  title: 'Free Website & Technical Audit (48-Hr Report) | BitWorks',
  description:
    'Get a manual engineering review of your website speed, Core Web Vitals, mobile UX, M-Pesa checkout flow, and technical SEO within 48 business hours.',
});

const AUDIT_FAQS: FaqEntry[] = [
  {
    q: 'Is this an automated bot PDF or a real engineer checking my site?',
    a: 'Every audit is performed manually by a BitWorks performance and backend engineer. We run Lighthouse/CrUX inspection, test your mobile funnel and forms directly, and record a concise Loom walkthrough with a prioritized 1-page scorecard.',
  },
  {
    q: 'Do I need to share cPanel, GitHub, or server passwords for the free audit?',
    a: 'No. We never ask for production passwords, database credentials, or repository access for the free audit. Everything is assessed from your public URL and live frontend/network behavior.',
  },
  {
    q: 'Can you audit an NGO portal or e-commerce store M-Pesa checkout flow?',
    a: 'Yes. We inspect STK Push checkout steps, form validation ergonomics, mobile responsiveness on Kenyan 3G/4G connections, and common Daraja error drop-offs.',
  },
  {
    q: 'Am I obligated to hire BitWorks after receiving the scorecard?',
    a: 'No obligation whatsoever. You keep the prioritized 1-page fix backlog and video teardown regardless of whether you implement the fixes in-house or work with BitWorks.',
  },
  {
    q: 'What if we want BitWorks to fix the issues you uncover?',
    a: 'Your scorecard separates quick wins you can patch in a day from deeper architectural tasks, along with clear fixed-price sprint options such as Daraja Go-Live Support or a custom speed rebuild.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Free 48-Hour Website & Technical Architecture Audit',
      url: 'https://www.bitworkske.com/free-technical-audit',
      provider: {
        '@type': 'Organization',
        name: 'BitWorks Software Limited',
        url: 'https://www.bitworkske.com',
      },
      areaServed: ['Kenya', 'East Africa', 'Global'],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'KES',
        availability: 'https://schema.org/LimitedAvailability',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Free Technical Audit',
          item: 'https://www.bitworkske.com/free-technical-audit',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: AUDIT_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function FreeTechnicalAuditPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FreeAuditClient faqs={AUDIT_FAQS} />
    </>
  );
}
