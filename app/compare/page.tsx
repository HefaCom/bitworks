import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import StudioPageHero from '../components/studio/StudioPageHero';
import SectionHeader from '../components/studio/SectionHeader';
import { getValidatedComparisons, getValidatedVendors } from '@/lib/programmatic/loader';
import { COMPARISON_GUIDES } from '@/lib/compare-guides-data';
import ComparisonsExplorer from '../components/programmatic/ComparisonsExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Payment Gateway & Hosting Comparisons | BitWorks',
  description:
    'Unbiased, data-grounded comparisons of payment gateways (Pesapal vs Paystack vs Flutterwave) and cloud hosting for Kenyan software applications.',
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
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode="BENCHMARKS // KENYA FINTECH + NGO"
        breadcrumbs={[{ label: 'Comparisons Hub' }]}
        eyebrow="Verified Technical & Tariff Comparisons"
        eyebrowIcon={<Scale className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Kenyan Payment Gateway &amp; Software"
        accentWord="Comparisons"
        subtitle="Side-by-side unit economics, KRA eTIMS tax compliance posture, and engineering reliability benchmarks verified across East African production deployments."
        primaryCta={{ label: 'Get Architecture Advice', href: '/get-a-quote' }}
        secondaryCta={{ label: 'View M-Pesa Fee Calculator', href: '/tools/mpesa-fee-calculator' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Deep Architecture Guides"
            title="Flagship Kenya Payment, Tax &amp; NGO Architecture Guides"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {COMPARISON_GUIDES.map((g, idx) => (
              <Link
                key={g.slug}
                href={`/compare/${g.slug}`}
                className="group p-6 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                    {String(idx + 1).padStart(2, '0')} // {g.segment}
                  </span>
                  <h3 className="text-sm font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors mt-2 leading-snug">
                    {g.h1} {g.accentWord}
                  </h3>
                </div>
                <span className="text-xs font-mono font-bold text-[#0047AB] mt-5 inline-flex items-center gap-1">
                  <span>Decision Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <ComparisonsExplorer initialComparisons={comparisons} vendors={vendors} />
      </main>
      <Footer />
    </div>
  );
}
