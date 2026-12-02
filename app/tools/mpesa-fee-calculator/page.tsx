import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import MpesaFeeCalculatorClient from './MpesaFeeCalculatorClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/mpesa-fee-calculator',
  title: 'M-Pesa Charges Calculator (2026 Tariff Guide) | BitWorks',
  description:
    'Calculate Safaricom M-Pesa send money, agent withdrawal, ATM withdrawal, and total transfer costs in Kenya accurately.',
});

const webAppSchema = {
  '@context': 'https://schema.org',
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
};

export default function MpesaFeeCalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <MpesaFeeCalculatorClient />
    </>
  );
}
