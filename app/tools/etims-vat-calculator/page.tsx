import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import EtimsVatCalculatorClient from './EtimsVatCalculatorClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/etims-vat-calculator',
  title: 'KRA eTIMS VAT & Invoice Calculator (Kenya) | BitWorks',
  description:
    'Calculate KRA eTIMS Tax Categories A, B, C, D, and E invoice net amounts, 16% VAT tax splits, discount rounding, and payload taxblAmt totals.',
});

const ETIMS_FAQS: FaqEntry[] = [
  {
    q: 'What are the five main KRA eTIMS tax categories (A through E)?',
    a: 'KRA eTIMS groups items cleanly under Tax Type B (Standard Rated 16% VAT), Tax Type A (VAT Exempt), Tax Type C (Zero-Rated Export / Statutory 0%), Tax Type D (Non-VAT Supply), and Tax Type E (Special 8% fuel/specified petroleum rate).',
  },
  {
    q: 'Why does eTIMS reject invoices when percentages or line discounts do not match header totals?',
    a: 'KRA OSCU and VSCU endpoints verify that itemized `taxblAmt` plus `taxAmt` across every invoice item sums smoothly within strict 2-decimal precision bounds to the invoice header `totAmt`.',
  },
  {
    q: 'Does this calculator issue official KRA signed fiscal QR codes?',
    a: 'No—this calculator models invoice rounding math and JSON line payloads for developers and finance teams. Official QR signatures come strictly from integrating your approved KRA OSCU/VSCU credentials.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'BitWorks KRA eTIMS VAT & Line Item Calculator',
      url: 'https://www.bitworkske.com/tools/etims-vat-calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'KES' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.bitworkske.com/tools' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'eTIMS VAT Calculator',
          item: 'https://www.bitworkske.com/tools/etims-vat-calculator',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: ETIMS_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function EtimsVatCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EtimsVatCalculatorClient faqs={ETIMS_FAQS} />
    </>
  );
}
