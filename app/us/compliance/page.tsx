import type { Metadata } from 'next';
import RegionalCompliancePage from '../../components/programmatic/RegionalCompliancePage';

export const metadata: Metadata = {
  title: 'US Security, SOC 2, HIPAA & Compliance Engineering | BitWorks',
  description:
    'Enterprise security and compliance engineering for US teams: HIPAA, SOC 2 Type II readiness, PCI-DSS payment isolation, and ADA / WCAG 2.1 AA.',
  alternates: {
    canonical: 'https://www.bitworkske.com/us/compliance',
  },
  openGraph: {
    title: 'US Security & Compliance Engineering | BitWorks',
    description:
      'HIPAA, SOC 2 Type II, PCI-DSS, and ADA accessibility engineering for US software products.',
    type: 'website',
    url: 'https://www.bitworkske.com/us/compliance',
    locale: 'en_US',
  },
};

export default function USCompliancePage() {
  return <RegionalCompliancePage region="us" />;
}

