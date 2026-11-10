import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Globe, Phone, CheckCircle2 } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getBusinessesByCategory, allBusinessLandings } from '@/app/data/businessLandings';

export const metadata: Metadata = {
  title: 'Website Design for Every Business | Plumbers, Dentists, Hotels & More | BitWorks',
  description:
    'Professional website design tailored to your industry. We build high-converting websites for plumbing companies, dental clinics, hotels, restaurants, real estate agencies, schools, and more across Kenya.',
  openGraph: {
    title: 'Website Design for Every Business | BitWorks',
    description:
      'Industry-specific website design that generates enquiries. Plumbers, electricians, dentists, hotels, schools, and 10+ more business types.',
    type: 'website',
    url: 'https://www.bitworkske.com/website-design',
    images: [
      {
        url: 'https://www.bitworkske.com/images/business-landings/og-website-design.webp',
        width: 1200,
        height: 630,
        alt: 'BitWorks Website Design for Every Business',
      },
    ],
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/website-design',
  },
};

export default function WebsiteDesignHubPage() {
  const categories = getBusinessesByCategory();
  const totalBusinesses = allBusinessLandings.length;

  return (
    <div className="min-h-screen bg-white mt-16">
      <Navigation />

      {/* Breadcrumbs */}
      <div className="bg-[#081836] border-b border-white/10 pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium">
            <Link href="/" className="hover:text-[#E5A83B] transition-colors">
              Home
            </Link>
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
            alt="BitWorks Industry Website Design Architecture"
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
              Professional Website Design Built for Your Industry
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl font-normal drop-shadow">
              Generic websites don&apos;t generate leads. We build industry-specific websites with the exact features your customers expect — emergency call buttons for plumbers, appointment booking for dentists, property listings for estate agents, and online ordering for restaurants. Every page, every feature, every call-to-action is designed around how your business actually works.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4" />
                <span>Get a Free Quote</span>
              </Link>
              <a
                href="#industries"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-colors border border-white/15 backdrop-blur-sm"
              >
                <span>Browse Industries</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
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

      {/* Industry Categories */}
      <main id="industries" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map((cat, catIdx) => (
            <section key={cat.categorySlug} className={catIdx > 0 ? 'mt-16 pt-16 border-t border-slate-200' : ''}>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#081836] uppercase tracking-tight">
                    {cat.category}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {cat.businesses.length} specialised website solutions
                  </p>
                </div>
                <span className="text-xs font-bold text-[#0047AB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200 hidden sm:inline-block">
                  Industry Specific
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.businesses.map((biz) => (
                  <Link
                    key={biz.slug}
                    href={`/website-design/${biz.slug}`}
                    className="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-lg hover:border-[#0047AB] transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider">
                          {biz.category}
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#0047AB] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </div>
                      <h3 className="text-lg font-bold text-[#081836] mb-2 group-hover:text-[#0047AB] transition-colors">
                        Website Design for {biz.businessType}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed mb-4">
                        {biz.regional.ke.heroSubheadline}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {biz.keywords.slice(0, 3).map((kw, kwIdx) => (
                          <span
                            key={kwIdx}
                            className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-[#0047AB]"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{biz.features.length} industry features</span>
                      </div>
                      <span className="text-xs font-bold text-[#0047AB]">
                        View Details
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-r from-[#081836] via-[#0D2554] to-[#081836] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black mb-3 leading-tight">
                Don&apos;t See Your Industry?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                We build websites for businesses of every type. Tell us about your industry and we&apos;ll show you exactly what we can deliver.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-xl transition-transform hover:scale-105"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/web-mobile-development"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-colors border border-white/20"
              >
                <Globe className="w-4 h-4" />
                <span>All Web Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Long-form Content */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-[#081836] uppercase tracking-tight mb-6">
            Why Industry-Specific Website Design Matters
          </h2>
          <div className="prose prose-slate prose-sm max-w-none text-slate-700 leading-relaxed space-y-4">
            <p>
              Most web design agencies offer the same template to every client — swap the logo, change the colours, and call it done. That approach fails because a plumbing company and a dental clinic have fundamentally different customer journeys, conversion triggers, and trust requirements.
            </p>
            <p>
              A plumber&apos;s website needs an emergency call button above the fold, service area maps, and instant WhatsApp contact. A dental clinic needs appointment scheduling, treatment information pages, and doctor profiles. A hotel needs a booking engine, room galleries, and seasonal rate calendars. When your website is built around how your business actually operates, it converts visitors into paying customers.
            </p>
            <p>
              At BitWorks, we study each industry before writing a single line of code. We research what your customers search for, what questions they ask, and what information they need before making a decision. Then we build a website that answers those exact questions and makes the next step — calling you, booking an appointment, or requesting a quote — as effortless as possible.
            </p>
            <p>
              Our industry-specific approach delivers measurable results. Clients who switch from a generic template to our tailored designs typically see a 2-4x increase in enquiry volume within the first 90 days. That&apos;s not a marketing claim — it&apos;s what happens when your website speaks directly to your target customer instead of trying to appeal to everyone.
            </p>
            <p>
              Whether you run a cleaning company in Nairobi, a roofing business in Mombasa, or a restaurant in Kisumu, BitWorks has the expertise to build a website that works as hard as you do. Browse our industry specialisations above, or{' '}
              <Link href="/contact" className="text-[#0047AB] font-bold hover:underline">
                contact us for a free consultation
              </Link>{' '}
              to discuss your specific requirements.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

