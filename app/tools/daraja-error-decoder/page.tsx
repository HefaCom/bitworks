import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import DarajaErrorDecoderClient from './DarajaErrorDecoderClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/daraja-error-decoder',
  title: 'Daraja Error Decoder: Fix M-Pesa API Errors | BitWorks',
  description:
    'Decode Safaricom Daraja HTTP status codes, STK Push ResultCodes, and gateway JSON errors to identify root causes and remediation steps.',
});

const webAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'BitWorks Safaricom Daraja Error Decoder',
  url: 'https://www.bitworkske.com/tools/daraja-error-decoder',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'All',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'KES',
  },
};

export default function DarajaErrorDecoderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <DarajaErrorDecoderClient />
    </>
  );
}
