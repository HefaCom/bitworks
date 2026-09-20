import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedIndustrySolutions } from '@/lib/programmatic/loader';
import IndustriesExplorer from '../components/programmatic/IndustriesExplorer';
import { flagshipIndustries } from '@/app/data/industryDetails';

export const metadata: Metadata = {
  title: 'Industry Digital Engineering Solutions | BitWorks',
  description: 'Custom enterprise software, mobile apps, and high-throughput transaction architectures engineered for FinTech, HealthTech, Real Estate, Logistics, Retail, and Media.',
  openGraph: {
    title: 'Industry Digital Engineering Solutions | BitWorks',
    description: 'Custom software architectures tailored to specific industry operational workflows.',
    type: 'website',
    url: 'https://www.bitworkske.com/industries',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/industries',
  },
};

export default function IndustriesHubPage() {
  const industrySolutions = getValidatedIndustrySolutions();
  const flagshipList = Object.values(flagshipIndustries);

  return (
    <div className="min-h-screen bg-slate-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#0047AB] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
            <span>Specialized Domain Architectures</span>
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#081836] tracking-tight mb-4">
            Industry Software & Digital Engineering
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Real industry workflows, compliance constraints, and custom tech stacks engineered for financial services, telemedicine, logistics fleets, e-commerce, and media streaming.
          </p>
        </div>

        {/* Flagship Industry Blueprints */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl sm:text-2xl font-black text-[#081836] uppercase tracking-tight">
              Flagship Industry Blueprints
            </h2>
            <span className="text-xs font-bold text-[#0047AB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Enterprise Grade
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flagshipList.map((flagship) => (
              <Link
                key={flagship.slug}
                href={`/industries/${flagship.slug}`}
                className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#0047AB] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider">
                      {flagship.heroStats[0].value} {flagship.heroStats[0].label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#0047AB] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-lg font-bold text-[#081836] mb-2 group-hover:text-[#0047AB] transition-colors">
                    {flagship.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-6">
                    {flagship.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0047AB]">
                  <span>Explore Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Specialized Sector Blueprints */}
        <div className="border-t border-slate-200 pt-16">
          <h2 className="text-xl sm:text-2xl font-black text-[#081836] uppercase tracking-tight mb-6">
            All Specialized Sector Blueprints
          </h2>
          <IndustriesExplorer initialIndustries={industrySolutions} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
