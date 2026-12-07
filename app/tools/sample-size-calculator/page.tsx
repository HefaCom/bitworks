import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import SampleSizeCalculatorClient from './SampleSizeCalculatorClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/sample-size-calculator',
  title: 'Survey Sample Size Calculator for Programs | BitWorks',
  description:
    'Free M&E survey sample size calculator using Cochran and finite-population formulas with cluster Design Effect (DEFF) and non-response buffers.',
});

const SAMPLE_FAQS: FaqEntry[] = [
  {
    q: 'When should an NGO apply a Finite Population Correction vs Cochran’s infinite population formula?',
    a: 'Apply Finite Population Correction whenever your target household or beneficiary population N is well-defined and below roughly 20,000 units (for example, 3,200 registered voucher households in one sub-county). Above 50,000, Cochran’s infinite formula converges cleanly.',
  },
  {
    q: 'What Design Effect (DEFF) value is typical for multi-stage cluster household surveys?',
    a: 'Multi-stage rural cluster surveys (picking Enumeration Areas or villages first, then households) commonly budget DEFF = 1.5 to 2.0 because households within the same village correlate more closely than pure simple random sampling.',
  },
  {
    q: 'Why should I add a 10–15% non-response buffer before deploying enumerators?',
    a: 'In field implementation, absences, seasonal migration, refusals, or spoiled records typically cut valid interviews by 10–15%. Inflating target outreach upfront protects final statistical precision without mid-survey extensions.',
  },
  {
    q: 'Does this calculator cover two-proportion comparison (baseline vs endline power calculations)?',
    a: 'No—this calculator models single-proportion prevalence estimation cleanly for baseline/assessment planning. Multi-arm randomized or two-wave difference-in-differences evaluations require dedicated two-sample statistical power formulas.',
  },
  {
    q: 'Can BitWorks configure stratified/cluster sampling constraints directly inside KoboToolbox/ODK?',
    a: 'Yes. We embed preloaded village quotas, GPS polygon boundaries, and automated cluster completion counters straight into XLSForm / ODK Central workflows.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'BitWorks NGO Survey Sample Size Calculator',
      url: 'https://www.bitworkske.com/tools/sample-size-calculator',
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.bitworkske.com/tools' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Sample Size Calculator',
          item: 'https://www.bitworkske.com/tools/sample-size-calculator',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: SAMPLE_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function SampleSizeCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SampleSizeCalculatorClient faqs={SAMPLE_FAQS} />
    </>
  );
}
