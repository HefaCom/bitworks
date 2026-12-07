import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileCode2, FolderTree } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITEMAP_SEGMENTS, getSitemapSegmentUrls } from '@/lib/sitemap-segments';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';

export const metadata: Metadata = buildPageMetadata({
  path: '/sitemap',
  title: 'HTML & XML Sitemap Directory | BitWorks',
  description:
    'Browse BitWorks segmented sitemaps covering core engineering services, fixed-price sprints, NGO & M&E solutions, US/UK squads, calculators, and technical guides.',
});

const LABELS: Record<string, { title: string; detail: string }> = {
  core: {
    title: 'Core Studio & Locations',
    detail: 'About, Team, Process, Security, Reviews, Pricing Hub, Audit, Locations & Contact.',
  },
  'services-offers': {
    title: 'Kenya Services, Fixed Sprints & Pricing',
    detail: 'M-Pesa integration, KRA eTIMS sprints, sub-pricing tiers & local trade website bundles.',
  },
  'ngo-me': {
    title: 'NGOs, M&E & Donor Programs',
    detail: 'NGO Hub, Capability Statement PDF, Procurement Pack, M&E solutions & Buyer Guide.',
  },
  'us-uk': {
    title: 'US & UK Remote Squads',
    detail: 'GMT & EST overlap development pods, AI/RAG teams & USD/GBP retainer pages.',
  },
  portfolio: {
    title: 'Flagship Case Studies & Portfolio',
    detail: 'Penta-O SACCO, HaoSwipe, MediConsult, AgriTech Analytics & shipped systems.',
  },
  tools: {
    title: 'Live Engineering & Finance Calculators',
    detail: 'M-Pesa fee, PAYE payroll, Daraja error decoder, eTIMS VAT, sample size & DQA readiness.',
  },
  'guides-blog': {
    title: 'Comparisons & Engineering Blog',
    detail: 'Payment gateway fees, VSCU vs OSCU, Kobo vs ODK & field architecture posts.',
  },
  programmatic: {
    title: 'Playbooks, Benchmarks & Glossary Archive',
    detail: 'Technical implementation playbooks, error codes, vendor specs & glossary references.',
  },
};

export default function HtmlSitemapDirectoryPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        variant="obsidian"
        specCode="INDEX // 8 SEGMENTS"
        breadcrumbs={[{ label: 'Sitemap Directory' }]}
        eyebrow="Human & Search Crawler Sitemap Architecture"
        eyebrowIcon={<FolderTree className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="BitWorks Website &amp; XML"
        accentWord="Sitemap Directory"
        subtitle="Explore all 8 segmented sub-sitemaps interactively below, or open the XML index formatted directly for browser viewing and Search Console discovery."
        primaryCta={{ label: 'Explore Fixed Sprints', href: '/offers' }}
        secondaryCta={{ label: 'Free 48-Hr Site Audit', href: '/free-technical-audit' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-xl font-extrabold text-[#071124]">Segmented Sitemaps (8 Feeds)</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Click any feed card to inspect its URLs or open the main XML index.
            </p>
          </div>
          <a
            href="/sitemap-index.xml"
            className="px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Open Main Sitemap Index</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {SITEMAP_SEGMENTS.map((seg, idx) => {
            const count = getSitemapSegmentUrls(seg).length;
            const info = LABELS[seg] || { title: seg, detail: '' };
            return (
              <a
                key={seg}
                href={`/sitemap/${seg}.xml`}
                className="group p-6 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono mb-3">
                    <span className="font-bold text-[#0047AB]">
                      {String(idx + 1).padStart(2, '0')} // {seg}.xml
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                      {count}
                    </span>
                  </div>
                  <h2 className="text-base font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors">
                    {info.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{info.detail}</p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0047AB]">
                  <FileCode2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Segment</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>

        <div className="bg-[#050C1B] text-white rounded-3xl p-6 sm:p-8 border border-white/[0.1] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs sm:text-sm text-slate-300">
            Looking for raw machine XML feeds for Search Console? Append{' '}
            <code className="font-mono text-[#00C896] bg-white/[0.06] px-2 py-0.5 rounded">?format=xml</code> or submit{' '}
            <code className="font-mono text-[#E5A83B] bg-white/[0.06] px-2 py-0.5 rounded">/sitemap-index.xml</code> directly.
          </div>
          <Link
            href="/get-a-quote"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs inline-flex items-center gap-1.5"
          >
            <span>Get a Scoped Quote</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
