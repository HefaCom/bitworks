import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import NgoReadinessClient from './NgoReadinessClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/ngo-data-readiness-assessment',
  title: 'NGO Data Readiness Assessment (5-Min Score) | BitWorks',
  description:
    'Score your NGO M&E data readiness in 5 minutes across field collection, deduplication, DQA audit lineage, M-Pesa CVA, and Kenya ODPC privacy.',
});

const READINESS_FAQS: FaqEntry[] = [
  {
    q: 'Who inside an NGO should complete this readiness assessment?',
    a: 'MEAL Managers, Program Directors, Data Managers, or IT Officers preparing for new institutional grants or upcoming donor Data Quality Assessments (DQAs).',
  },
  {
    q: 'Are our quiz responses saved or shared publicly?',
    a: 'No. Your assessment answers calculate purely locally inside your browser—nothing is stored unless you explicitly request the downloadable executive PDF brief.',
  },
  {
    q: 'What score indicates high risk before a USAID or FCDO Data Quality Assessment?',
    a: 'Scores below 45/100 ("Spreadsheet Fragile") typically expose unlogged manual Excel edits, duplicate households, or missing ODPC access isolation that stall DQA reviews.',
  },
  {
    q: 'Will a low score trigger a pushy sales pitch?',
    a: 'No. Our tool honestly recommends zero-cost workflow fixes—such as staying on free KoboToolbox Community for single small grants—alongside targeted engineering sprints only when scale justifies it.',
  },
  {
    q: 'How can we share the detailed scorecard with our grant committee or board?',
    a: 'Use the email download bar below your live score to download a clean structured summary document ready for internal committee meetings.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'BitWorks NGO Data Readiness Assessment',
      url: 'https://www.bitworkske.com/tools/ngo-data-readiness-assessment',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'NGOs & M&E', item: 'https://www.bitworkske.com/ngo' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'NGO Data Readiness Assessment',
          item: 'https://www.bitworkske.com/tools/ngo-data-readiness-assessment',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: READINESS_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function NgoDataReadinessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NgoReadinessClient faqs={READINESS_FAQS} />
    </>
  );
}
