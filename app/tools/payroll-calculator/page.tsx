import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import PayrollCalculatorClient from './PayrollCalculatorClient';
import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/payroll-calculator',
  title: 'Kenya Payroll Calculator 2026: PAYE, NSSF, SHIF | BitWorks',
  description:
    'Free 2026 Kenya net salary & statutory deductions calculator covering KRA PAYE bands, NSSF Tier I/II, SHIF, and Affordable Housing Levy with CSV export.',
});

const PAYROLL_FAQS: FaqEntry[] = [
  {
    q: 'How is SHIF calculated compared to the old NHIF bands in Kenya?',
    a: 'Under the Social Health Insurance Act, NHIF tiered slabs were replaced by SHIF calculated at a flat 2.75% of gross monthly salary (minimum KES 300). Every employee earning above KES 10,909 contributes proportionally rather than being capped at KES 1,700.',
  },
  {
    q: 'Are SHIF and the Affordable Housing Levy deductible when computing PAYE taxable pay?',
    a: 'Under Kenya’s Tax Laws Amendment framework effective late 2024 / 2026, employee SHIF contributions and the 1.5% Affordable Housing Levy are allowable deductions from gross pay before applying the graduated KRA PAYE tax brackets (replacing the older 15% tax relief treatment). Always verify active monthly iTax P10 templates with your certified payroll accountant.',
  },
  {
    q: 'How do NSSF Tier I and Tier II limits work for employees in 2026?',
    a: 'Employee and employer each contribute 6% of pensionable earnings split across Tier I (Lower Earnings Limit up to KES 8,000, i.e., KES 480) and Tier II (between KES 8,001 and the KES 72,000 Upper Earnings Limit — up to KES 3,840), capping combined statutory employee NSSF at KES 4,320 per month under the Phased Year 3 schedule. Check official NSSF Gazette notices yearly for Year 4 boundary updates.',
  },
  {
    q: 'Can BitWorks automate bulk M-Pesa B2C salary payouts from a Kenyan payroll portal?',
    a: 'Yes. We engineer integrated HR/payroll portals that compute NSSF, SHIF, Housing Levy, and KRA iTax CSV files automatically, then execute dual-approved M-Pesa B2C salary payouts or bank EFT batches with automated payslip generation.',
  },
  {
    q: 'Is this payroll calculator accurate for NGO contract stipends and consultants?',
    a: 'Formal salaried NGO staff under local contracts use standard PAYE, NSSF, SHIF, and Housing Levy deductions shown here. Independent consultants on retainer agreements typically fall under 5% Withholding Tax rather than PAYE payroll deductions.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'BitWorks Kenya Payroll Calculator',
      url: 'https://www.bitworkske.com/tools/payroll-calculator',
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
          name: 'Kenya Payroll Calculator',
          item: 'https://www.bitworkske.com/tools/payroll-calculator',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: PAYROLL_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function PayrollCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PayrollCalculatorClient faqs={PAYROLL_FAQS} />
    </>
  );
}
