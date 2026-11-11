import type { Metadata } from 'next';
import RegionalCompliancePage from '../../components/programmatic/RegionalCompliancePage';

export const metadata: Metadata = {
  title: 'UK Security, UK GDPR, FCA & Compliance Engineering | BitWorks',
  description:
    'Enterprise security and compliance engineering for UK organisations: UK GDPR privacy, FCA & Open Banking readiness, Cyber Essentials, and WCAG 2.1 AA.',
  alternates: {
    canonical: 'https://www.bitworkske.com/uk/compliance',
  },
  openGraph: {
    title: 'UK Security & Compliance Engineering | BitWorks',
    description:
      'UK GDPR, FCA, Open Banking, and ISO 27001 readiness for UK software products.',
    type: 'website',
    url: 'https://www.bitworkske.com/uk/compliance',
    locale: 'en_GB',
  },
};

export default function UKCompliancePage() {
  return <RegionalCompliancePage region="uk" />;
}

