import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedGlossaryTerms } from '@/lib/programmatic/loader';
import GlossaryExplorer from '../components/programmatic/GlossaryExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Fintech & Developer API Glossary | BitWorks',
  description: 'Plain-English technical definitions and architectural deep dives for Kenyan payment terms, M-Pesa protocols, KRA eTIMS terminology, and API security.',
  openGraph: {
    title: 'Kenyan Fintech & Developer API Glossary | BitWorks',
    description: 'Comprehensive developer encyclopedia for East African payment protocols and software architecture.',
    type: 'website',
    url: 'https://www.bitworkske.com/glossary',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/glossary',
  },
};

export default function GlossaryHubPage() {
  const glossaryTerms = getValidatedGlossaryTerms();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#0047AB] mb-4">
            Tier 8 · Fintech & Developer Glossary
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenyan Fintech & Developer Glossary
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Architectural deep-dives and production context for STK Push, eTIMS OSCU/VSCU, Daraja B2C, Escrow rails, and API security.
          </p>
        </div>

        <GlossaryExplorer initialGlossaryTerms={glossaryTerms} />
      </main>
      <Footer />
    </div>
  );
}
