import type { Metadata } from 'next';
import RegionalCompliancePage from '../../components/programmatic/RegionalCompliancePage';

export const metadata: Metadata = {
  title: 'UK Security, Privacy & Engineering Controls | BitWorks',
  description:
    'Security and data-protection engineering for UK organisations: London/EU cloud residency, RBAC access controls, mutual NDAs, and WCAG accessibility.',
  alternates: {
    canonical: 'https://www.bitworkske.com/uk/compliance',
  },
  openGraph: {
    title: 'UK Security & Engineering Controls | BitWorks',
    description:
      'UK data residency, financial ledger controls, mutual NDAs, and accessibility engineering for UK software.',
    type: 'website',
    url: 'https://www.bitworkske.com/uk/compliance',
    locale: 'en_GB',
  },
};

export default function UKCompliancePage() {
  return <RegionalCompliancePage region="uk" />;
}

