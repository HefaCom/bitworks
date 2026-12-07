import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Layers } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SOLUTIONS_DATA } from '@/lib/solutions-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import SectionHeader from '@/app/components/studio/SectionHeader';

export const metadata: Metadata = buildPageMetadata({
  path: '/solutions',
  title: 'NGO M&E & Kenya Industry Software Solutions | BitWorks',
  description:
    'Explore custom industry platforms and NGO M&E engineering architectures built in Kenya: Kobo/ODK pipelines, M-Pesa CVA, SACCO ledgers, POS + eTIMS, and EMRs.',
});

export default function SolutionsDirectoryPage() {
  const ngoSolutions = SOLUTIONS_DATA.filter((s) => s.segment === 'NGO & M&E');
  const verticalSolutions = SOLUTIONS_DATA.filter((s) => s.segment === 'Kenya Vertical');

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />
      <StudioPageHero
        variant="obsidian"
        specCode="ARCHITECTURES // 14 VERTICALS"
        breadcrumbs={[{ label: 'Solutions Directory' }]}
        eyebrow="Domain-Specific Software Architectures · Kenya & East Africa"
        eyebrowIcon={<Layers className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Tailored Systems Built for"
        accentWord="NGOs & Kenyan Sectors"
        subtitle="Inspect how BitWorks engineers resilient M&E data pipelines, M-Pesa CVA disbursements, SACCO ledgers, clinics, schools, and multi-branch POS platforms."
        primaryCta={{ label: 'Explore NGO & M&E Hub', href: '/ngo' }}
        secondaryCta={{ label: 'View Fixed-Price Sprints', href: '/offers' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        <section className="space-y-8">
          <SectionHeader
            eyebrow="Humanitarian & Donor Engineering"
            title="NGO, Donor Reporting &amp; Open M&amp;E Solutions"
            rightSlot={
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                <HeartHandshake className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
                <span>{ngoSolutions.length} Architectures</span>
              </span>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {ngoSolutions.map((sol, idx) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group p-6 sm:p-7 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700">
                    {String(idx + 1).padStart(2, '0')} // {sol.categoryTag}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071124] mt-3 group-hover:text-[#0047AB] transition-colors tracking-tight">
                    {sol.h1} {sol.accentWord}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">{sol.subtitle}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0047AB]">
                  <span>Inspect Solution</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeader
            eyebrow="Kenyan Commercial & FinTech Sectors"
            title="Sector Vertical Systems (M-Pesa + eTIMS Native)"
            rightSlot={
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                <Layers className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
                <span>{verticalSolutions.length} Verticals</span>
              </span>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {verticalSolutions.map((sol, idx) => (
              <Link
                key={sol.slug}
                href={`/solutions/${sol.slug}`}
                className="group p-6 sm:p-7 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
              >
                <div>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                    {String(idx + 1).padStart(2, '0')} // {sol.categoryTag}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#071124] mt-3 group-hover:text-[#0047AB] transition-colors tracking-tight">
                    {sol.h1} {sol.accentWord}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed line-clamp-3">{sol.subtitle}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0047AB]">
                  <span>Inspect Solution</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
