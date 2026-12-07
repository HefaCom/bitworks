import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import MpesaFeeCalculatorClient from './MpesaFeeCalculatorClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/mpesa-fee-calculator',
  title: 'M-Pesa Charges Calculator (2026 Tariff Guide) | BitWorks',
  description:
    'Calculate Safaricom M-Pesa send, ATM/agent withdrawal, Paybill, Buy Goods Till, and B2C disbursement tariffs instantly. Export breakdowns for free.',
});

const MPESA_FAQS: FaqEntry[] = [
  {
    q: 'What is the difference in cost between Buy Goods Till and Paybill in Kenya?',
    a: 'Under Safaricom Lipa Na M-Pesa tariffs, Buy Goods (Till) charges the merchant 0.5% on customer payments above KES 200 (capped at KES 200 per transaction, 0% at KES 200 and below), whereas standard Business Paybill deducts a tiered tariff (configurable as customer-pays or business-pays). Paybill is preferred for invoicing, loan repayments, and automated ERP reconciliation because it enforces an Account Reference number.',
  },
  {
    q: 'Are M-Pesa transfers of KES 100 and below free for Send Money?',
    a: 'Yes. On standard Safaricom P2P Send Money tariffs, transfers from KES 1 to KES 100 to registered M-Pesa users carry zero transaction fee. Check Safaricom’s published tariff schedule periodically before hardcoding customer receipts.',
  },
  {
    q: 'How do B2C bulk disbursement fees differ when sending NGO relief stipends or payroll?',
    a: 'Safaricom Business-to-Customer (B2C) utility disbursements charge the sending organization directly based on whether funds go to a registered mobile number via Salary/Business Payment tariffs, eliminating hidden agent withdrawal friction when budgeted per tranche. BitWorks models both disbursement fee and net recipient cash-out during NGO CVA system builds.',
  },
  {
    q: 'Can I calculate merchant absorption costs across 1,000+ monthly transactions?',
    a: 'Yes. Use the Monthly Batch / Volume Cost Estimator inside the calculator above to enter your average ticket size and monthly transaction count, then compare customer-absorbed vs business-absorbed settlement margins.',
  },
  {
    q: 'When was this M-Pesa tariff table last verified against Safaricom schedules?',
    a: 'Tariff bands on this page reflect Safaricom Kenya’s published M-Pesa Send Money, Agent/ATM Withdrawal, Lipa Na M-Pesa Till, and Paybill tiers as verified for 2026 planning. Final settlement statements always depend on your commercial Safaricom shortcode contract.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'BitWorks M-Pesa Transaction Fee Calculator',
      url: 'https://www.bitworkske.com/tools/mpesa-fee-calculator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'KES',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://www.bitworkske.com/tools' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'M-Pesa Fee Calculator',
          item: 'https://www.bitworkske.com/tools/mpesa-fee-calculator',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: MPESA_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function MpesaFeeCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MpesaFeeCalculatorClient faqs={MPESA_FAQS} />
    </>
  );
}
