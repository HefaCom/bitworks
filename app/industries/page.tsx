import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedIndustrySolutions } from '@/lib/programmatic/loader';
import IndustriesExplorer from '../components/programmatic/IndustriesExplorer';

export const metadata: Metadata = {
  title: 'Industry Digital Engineering Solutions Kenya | BitWorks',
  description: 'Custom software, mobile apps, and payment integration architectures engineered for Kenyan SACCOs, public transport, agritech, and healthcare.',
  openGraph: {
    title: 'Industry Digital Engineering Solutions Kenya | BitWorks',
    description: 'Custom software architectures tailored to specific Kenyan industry workflows.',
    type: 'website',
    url: 'https://www.bitworkske.com/industries',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/industries',
  },
};

export default function IndustriesHubPage() {
  const industrySolutions = getValidatedIndustrySolutions();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#0047AB] mb-4">
            Tier 9 · Industry Solutions Architecture
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenyan Industry Software & Digital Solutions
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Real industry workflows, compliance constraints, and custom tech stacks engineered for Kenyan co-operatives, transit fleets, agritech, and retail.
          </p>
        </div>

        <IndustriesExplorer initialIndustries={industrySolutions} />
      </main>
      <Footer />
    </div>
  );
}
