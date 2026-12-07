import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Zap, HeartHandshake, Layers } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { PRODUCTIZED_OFFERS } from '@/lib/offers-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import SectionHeader from '@/app/components/studio/SectionHeader';

export const metadata: Metadata = buildPageMetadata({
  path: '/offers',
  title: 'Fixed-Price Software & Integration Sprints Kenya | BitWorks',
  description:
    'Book transparent fixed-price sprints in Kenya: 14-day M-Pesa STK Push, 5-day Daraja Go-Live rescue, KRA eTIMS integration, and 30-day NGO M&E setups.',
});

const GROUPS: { title: string; subtitle: string; segment: 'Kenya SME' | 'NGO & M&E' | 'Vertical Turnkey' }[] = [
  {
    title: 'M-Pesa, Daraja & KRA eTIMS Sprints (Kenya SME)',
    subtitle: 'Rapid fixed-price engineering sprints for high-reliability payments and fiscal compliance.',
    segment: 'Kenya SME',
  },
  {
    title: 'NGO & Donor M&E Acceleration Sprints',
    subtitle: 'Inception-ready data systems, Kobo/ODK warehouses, and Data Quality Assessments.',
    segment: 'NGO & M&E',
  },
  {
    title: 'Turnkey Vertical Launch Packages',
    subtitle: 'End-to-end sector platforms ready in 2–8 weeks with full IP and zero per-seat SaaS rent.',
    segment: 'Vertical Turnkey',
  },
];

export default function OffersIndexPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />
      <StudioPageHero
        variant="blueprint"
        specCode="CATALOG // 15 SPRINTS"
        breadcrumbs={[{ label: 'Fixed-Price Sprints & Offers' }]}
        eyebrow="Productized Engineering · Fixed Scope & Timeline"
        eyebrowIcon={<Zap className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Fixed-Price Software & Integration"
        accentWord="Sprints"
        subtitle="Skip open-ended retainers when a critical launch blocker holds up revenue or donor compliance. Every sprint ships under fixed acceptance criteria, transparent KES/USD ranges, and direct engineering ownership."
        primaryCta={{ label: 'Get a Custom Quote', href: '/get-a-quote' }}
        secondaryCta={{ label: 'View Pricing Tiers', href: '/pricing' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {GROUPS.map((grp, grpIdx) => {
          const items = PRODUCTIZED_OFFERS.filter((o) => o.segment === grp.segment);
          const Icon = grp.segment === 'NGO & M&E' ? HeartHandshake : grp.segment === 'Vertical Turnkey' ? Layers : Zap;
          return (
            <section key={grp.segment} className="space-y-8">
              <SectionHeader
                eyebrow={`Track ${String(grpIdx + 1).padStart(2, '0')} · ${grp.segment}`}
                title={grp.title}
                subtitle={grp.subtitle}
                rightSlot={
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500">
                    <Icon className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
                    <span>{items.length} Fixed Offers</span>
                  </span>
                }
              />

              {/* Swiss Hairline Architectural Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
                {items.map((offer, idx) => (
                  <Link
                    key={offer.slug}
                    href={`/offers/${offer.slug}`}
                    className="group p-6 sm:p-7 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200 last:border-b-0"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-4">
                        <span className="text-[#0047AB] font-bold uppercase tracking-wider">
                          {String(idx + 1).padStart(2, '0')} // {offer.categoryTag}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {offer.timeline}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors leading-snug tracking-tight">
                        {offer.h1} {offer.accentWord}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed line-clamp-3">
                        {offer.subtitle}
                      </p>
                    </div>

                    <div className="mt-7 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-mono font-extrabold text-[#071124] tabular-nums">
                          {offer.kesPrice}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500">{offer.usdPrice}</div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0047AB]">
                        <span>Spec</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
