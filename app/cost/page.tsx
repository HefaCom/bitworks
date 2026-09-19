import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedCostPages } from '@/lib/programmatic/loader';
import CostExplorer from '../components/programmatic/CostExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Software & Digital Development Cost Benchmarks | BitWorks',
  description: 'Original survey data and pricing benchmarks for e-commerce websites, M-Pesa API integration, and mobile app development in Kenya (2026).',
  openGraph: {
    title: 'Kenyan Software & Digital Development Cost Benchmarks | BitWorks',
    description: 'Data-grounded pricing benchmarks for software development and API integration in Kenya.',
    type: 'website',
    url: 'https://www.bitworkske.com/cost',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/cost',
  },
};

export default function CostHubPage() {
  const costPages = getValidatedCostPages();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 mb-4">
            Tier 6 · Original Pricing Survey Data
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenyan Software & Digital Development Cost Guides
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Real pricing ranges, itemized cost breakdowns, and agency market benchmarks collected from verified Kenyan technology providers.
          </p>
        </div>

        <CostExplorer initialCostPages={costPages} />
      </main>
      <Footer />
    </div>
  );
}
