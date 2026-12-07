import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { FLAGSHIP_CASE_STUDIES } from '@/lib/case-studies-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';

export const metadata: Metadata = buildPageMetadata({
  path: '/case-studies',
  title: 'Flagship Software Engineering Case Studies | BitWorks',
  description:
    'Inspect verified software architectures engineered by BitWorks across FinTech (Penta-O SACCO), PropTech (HaoSwipe), HealthTech (MediConsult), and AgriTech Analytics.',
});

export default function CaseStudiesHubPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />
      <StudioPageHero
        variant="porcelain"
        specCode="PORTFOLIO // FLAGSHIP BUILDS"
        breadcrumbs={[{ label: 'Case Studies' }]}
        eyebrow="Production Portfolio · FinTech, PropTech, HealthTech & Data Pipelines"
        eyebrowIcon={<FolderGit2 className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Production Engineering"
        accentWord="Case Studies"
        subtitle="Inspect architectural problems, real product screens, database ledgers, M-Pesa workflows, and security trade-offs across our verified flagship software builds."
        primaryCta={{ label: 'Get a Scoped Quote', href: '/get-a-quote' }}
        secondaryCta={{ label: 'Full Project Directory', href: '/portfolio' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {FLAGSHIP_CASE_STUDIES.map((cs, idx) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="group hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
            >
              <div>
                <div className="relative h-64 w-full bg-[#050C1B] overflow-hidden border-b border-slate-200">
                  <Image
                    src={cs.screenshots[0].src}
                    alt={cs.screenshots[0].alt}
                    fill
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                    CASE {String(idx + 1).padStart(2, '0')} // {cs.sector}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors tracking-tight">
                    {cs.h1} {cs.accentWord}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cs.subtitle}</p>
                </div>
              </div>
              <div className="px-6 sm:px-8 pb-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-mono font-bold text-[#0047AB]">
                <span className="text-slate-500 font-normal">{cs.client}</span>
                <span className="inline-flex items-center gap-1">
                  Inspect Architecture <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
