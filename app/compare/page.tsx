import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedComparisons, getValidatedVendors } from '@/lib/programmatic/loader';
import ComparisonsExplorer from '../components/programmatic/ComparisonsExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Payment Gateway & Hosting Comparisons | BitWorks',
  description: 'Unbiased, data-grounded comparisons of payment gateways (Pesapal vs Paystack vs Flutterwave) and cloud hosting for Kenyan software applications.',
  openGraph: {
    title: 'Kenyan Payment Gateway & Hosting Comparisons | BitWorks',
    description: 'Compare Kenyan payment gateways, transaction fees, eTIMS compliance, and settlement reliability.',
    type: 'website',
    url: 'https://www.bitworkske.com/compare',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/compare',
  },
};

export default function CompareHubPage() {
  const comparisons = getValidatedComparisons();
  const vendors = getValidatedVendors();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#0047AB] mb-4">
            Tier 5 · Verified Vendor Comparisons
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenyan Payment Gateway & Software Comparisons
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Side-by-side technical and fee comparisons with verified data tables, eTIMS tax compliance ratings, and developer experience benchmarks.
          </p>
        </div>

        <ComparisonsExplorer
          initialComparisons={comparisons}
          vendors={vendors}
        />
      </main>
      <Footer />
    </div>
  );
}
