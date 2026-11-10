import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Globe, Phone, CheckCircle2 } from 'lucide-react';
import GeoNavigation from '@/app/components/geo/GeoNavigation';
import Footer from '@/app/components/Footer';
import { getBusinessesByCategory, allBusinessLandings } from '@/app/data/businessLandings';

export const metadata: Metadata = {
  title: 'Website Design for UK Businesses | Plumbers, Dentists, Hotels & More | BitWorks UK',
  description:
    'Professional website design for British businesses. Industry-specific sites for plumbing companies, dental practices, hotels, restaurants, estate agents, and more across the United Kingdom.',
  openGraph: {
    title: 'Website Design for UK Businesses | BitWorks',
    description: 'Industry-specific website design that generates enquiries for British businesses.',
    type: 'website',
    url: 'https://www.bitworkske.com/uk/website-design',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/uk/website-design',
  },
};

export default function UKWebsiteDesignHubPage() {
  const categories = getBusinessesByCategory();
  const totalBusinesses = allBusinessLandings.length;

  return (
    <div className="min-h-screen bg-white mt-16">
      <GeoNavigation region="uk" />

      <div className="bg-[#081836] border-b border-white/10 pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium">
            <Link href="/uk" className="hover:text-[#E5A83B] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">Website Design</span>
          </nav>
        </div>
      </div>

      {/* Hero Section with Background Image, Directional Blur & High Contrast */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center bg-[#081836] text-white overflow-hidden border-b border-slate-800">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/business-landings/og-website-design.webp"
            alt="BitWorks UK Industry Website Design Architecture"
            fill
            className="object-cover object-center lg:object-right"
            priority
          />

          {/* Directional Progressive Blur Layer */}
          <div
            className="absolute inset-0 backdrop-blur-md lg:backdrop-blur-xl"
            style={{
              maskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
            }}
          />

          {/* Contrast Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081836] via-[#081836]/95 via-45% to-[#081836]/40 lg:to-transparent" />

          {/* Vignette Gradients */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#081836]/90 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081836] to-transparent pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#E5A83B]/15 text-[#E5A83B] uppercase tracking-wider mb-6 border border-[#E5A83B]/30 backdrop-blur-sm shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
              <span>{totalBusinesses}+ Industry Specialisations</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12] mb-6 drop-shadow-sm">
              Professional Website Design for British Businesses
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl font-normal drop-shadow">
              Your customers research online before picking up the phone. We build industry-specific websites with the features your market expects — online booking for tradespeople, lead capture for contractors, property search for estate agents, and online ordering for restaurants.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/contact" className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/25 transition-all hover:scale-[1.02]">
                <Phone className="w-4 h-4" />
                <span>Get a Free Quote</span>
              </Link>
              <a href="#industries" className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-colors border border-white/15 backdrop-blur-sm">
                <span>Browse Industries</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '100+', label: 'Business Websites Delivered' },
              { value: '3x', label: 'Average Enquiry Increase' },
              { value: '48hrs', label: 'Free Quote Turnaround' },
              { value: '4.9/5', label: 'Client Satisfaction Score' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center py-4">
                <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main id="industries" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map((cat, catIdx) => (
            <section key={cat.categorySlug} className={catIdx > 0 ? 'mt-16 pt-16 border-t border-slate-200' : ''}>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl sm:text-2xl font-black text-[#081836] uppercase tracking-tight">{cat.category}</h2>
                <span className="text-xs font-bold text-[#0047AB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200 hidden sm:inline-block">Industry Specific</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.businesses.map((biz) => (
                  <Link key={biz.slug} href={`/uk/website-design/${biz.slug}`} className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#0047AB] transition-all group flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider">{biz.category}</span>
                        <ArrowRight className="w-4 h-4 text-[#0047AB] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-lg font-bold text-[#081836] mb-2 group-hover:text-[#0047AB] transition-colors">Website Design for {biz.businessType}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">{biz.regional.uk.heroSubheadline}</p>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{biz.features.length} industry features</span>
                      </div>
                      <span className="text-xs font-bold text-[#0047AB]">View Details</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <section className="py-16 bg-gradient-to-r from-[#081836] via-[#0D2554] to-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">Don&apos;t See Your Industry?</h2>
          <p className="text-sm sm:text-base text-slate-300 mb-8 max-w-2xl mx-auto">We build websites for businesses of every type across the United Kingdom.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-xl transition-transform hover:scale-105">
            <span>Request a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

