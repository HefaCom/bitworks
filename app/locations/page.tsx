import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { EAST_AFRICA_LOCATIONS } from '@/lib/locations-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';

export const metadata: Metadata = buildPageMetadata({
  path: '/locations',
  title: 'Kenya & East Africa Engineering Locations | BitWorks',
  description:
    'BitWorks serves Nairobi (Westlands HQ), Mombasa, Kisumu, Nakuru, Eldoret, Kampala, Kigali, and Dar es Salaam with bespoke software and M&E systems.',
});

export default function LocationsHubPage() {
  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />
      <StudioPageHero
        variant="porcelain"
        specCode="HUBS // EAST AFRICA EAT"
        breadcrumbs={[{ label: 'Locations' }]}
        eyebrow="Headquartered in Westlands, Nairobi · Serving East Africa"
        eyebrowIcon={<MapPin className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Software Engineering Hubs Across"
        accentWord="East Africa"
        subtitle="Built from our physical Westlands studio in Nairobi and delivered cleanly across Kenyan regional hubs, Uganda, Rwanda, and Tanzania on unified EAT working hours."
        primaryCta={{ label: 'Get a Scoped Quote', href: '/get-a-quote' }}
        secondaryCta={{ label: 'Book Discovery Call', href: '/book-a-call' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {EAST_AFRICA_LOCATIONS.map((loc, idx) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group p-6 sm:p-7 hover:bg-[#F5F8FC] transition-colors flex flex-col justify-between border-b border-slate-200"
            >
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                  {String(idx + 1).padStart(2, '0')} // {loc.country}
                </span>
                <h2 className="text-xl font-extrabold text-[#071124] mt-2 group-hover:text-[#0047AB] transition-colors tracking-tight">
                  {loc.city}
                </h2>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-3">{loc.subtitle}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-xs font-mono font-bold text-[#0047AB]">
                Explore {loc.city} Focus <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
