import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import PayrollCalculatorClient from './PayrollCalculatorClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/payroll-calculator',
  title: 'Kenya Payroll Calculator 2026: PAYE, NSSF, SHIF | BitWorks',
  description:
    'Free 2026 Kenya net salary and statutory deduction calculator covering KRA PAYE tax bands, NSSF Tier I/II, SHIF, and Affordable Housing Levy.',
});

const webAppSchema = {
  '@context': 'https://schema.org',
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
};

export default function PayrollCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <PayrollCalculatorClient />
    </>
  );
}
