import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedComplianceGuides } from '@/lib/programmatic/loader';
import ComplianceExplorer from '../components/programmatic/ComplianceExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Digital Business Compliance & Regulatory Guides | BitWorks',
  description: 'Practical engineering and compliance guides for KRA eTIMS, Data Protection Act 2019 (ODPC), and Central Bank of Kenya (CBK) fintech regulations.',
  openGraph: {
    title: 'Kenyan Digital Business Compliance & Regulatory Guides | BitWorks',
    description: 'Practical compliance guides for KRA eTIMS, ODPC Data Protection, and CBK fintech licenses.',
    type: 'website',
    url: 'https://www.bitworkske.com/compliance',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/compliance',
  },
};

export default function ComplianceHubPage() {
  const complianceGuides = getValidatedComplianceGuides();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-100 text-purple-800 mb-4">
            Tier 7 · Regulatory & Statutory Compliance
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenyan Digital Business Compliance Guides
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Plain-English legal and technical guides to KRA eTIMS tax invoicing, ODPC Data Protection obligations, and Central Bank of Kenya payment licensing.
          </p>
        </div>

        <ComplianceExplorer initialComplianceGuides={complianceGuides} />
      </main>
      <Footer />
    </div>
  );
}
