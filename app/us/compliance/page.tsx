import type { Metadata } from 'next';
import RegionalCompliancePage from '../../components/programmatic/RegionalCompliancePage';

export const metadata: Metadata = {
  title: 'US Security, Privacy & Engineering Controls | BitWorks',
  description:
    'Security engineering practices for US product teams: encryption in transit and at rest, RBAC, tokenized Stripe/Plaid billing, and WCAG accessibility.',
  alternates: {
    canonical: 'https://www.bitworkske.com/us/compliance',
  },
  openGraph: {
    title: 'US Security & Engineering Controls | BitWorks',
    description:
      'Practical application security, RBAC access control, tokenized payments, and ADA accessibility engineering for US software.',
    type: 'website',
    url: 'https://www.bitworkske.com/us/compliance',
    locale: 'en_US',
  },
};

export default function USCompliancePage() {
  return <RegionalCompliancePage region="us" />;
}

