import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
} from 'lucide-react';
import GeoNavigation from '../../components/geo/GeoNavigation';
import Footer from '../../components/Footer';
import { getValidatedIndustrySolutions } from '@/lib/programmatic/loader';
import IndustriesExplorer from '../../components/programmatic/IndustriesExplorer';
import FlagshipShowcase from '../../components/industry/FlagshipShowcase';
import BusinessWebsitesBridge from '../../components/industry/BusinessWebsitesBridge';

export const metadata: Metadata = {
  title: 'Enterprise Software & Industry Digital Engineering (UK) | BitWorks',
  description:
    'Custom enterprise software, distributed microservices, and compliance architectures for UK FinTech (FCA), HealthTech (NHS/CQC), Haulage Logistics, and PropTech. Senior squads aligned with London GMT/BST.',
  openGraph: {
    title: 'Enterprise Software & Industry Digital Engineering (UK) | BitWorks',
    description:
      'High-velocity enterprise software engineered for UK regulatory standards: FCA compliance, Open Banking (CMA9), NHS Spine APIs, and UK GDPR.',
    type: 'website',
    url: 'https://www.bitworkske.com/uk/industries',
    images: [
      {
        url: 'https://www.bitworkske.com/images/business-landings/og-website-design.webp',
        width: 1200,
        height: 630,
        alt: 'BitWorks UK Enterprise Software & Digital Engineering Architecture',
      },
    ],
    siteName: 'BitWorks UK',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/uk/industries',
    languages: {
      'en-GB': 'https://www.bitworkske.com/uk/industries',
      'en-US': 'https://www.bitworkske.com/us/industries',
      'en-KE': 'https://www.bitworkske.com/industries',
    },
  },
};

export default function UKIndustriesHubPage() {
  const industrySolutions = getValidatedIndustrySolutions();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Enterprise Software & Industry Digital Engineering (UK)',
    description:
      'Enterprise software architectures, microservices, and technical blueprints for UK FinTech, HealthTech, Logistics, and PropTech.',
    url: 'https://www.bitworkske.com/uk/industries',
    publisher: {
      '@type': 'Organization',
      name: 'BitWorks UK',
      url: 'https://www.bitworkske.com/uk',
      logo: 'https://www.bitworkske.com/images/logo.png',
    },
    hasPart: industrySolutions.map((ind) => ({
      '@type': 'SoftwareApplication',
      name: `${ind.industryName} (UK)`,
      description: ind.summary,
      url: `https://www.bitworkske.com/uk/industries/${ind.slug}`,
    })),
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#E5A83B]/20 selection:text-[#081836] mt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GeoNavigation region="uk" />

      {/* ── Breadcrumbs ── */}
      <div className="bg-[#081836] border-b border-white/10 pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs text-slate-400 font-medium overflow-x-auto whitespace-nowrap">
            <Link href="/uk" className="hover:text-[#E5A83B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Industries</span>
          </nav>
        </div>
      </div>

      {/* ── Hero Section (Conforming with BitWorks standard: Background Image + Directional Blur + High Contrast) ── */}
      <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center bg-[#081836] text-white overflow-hidden border-b border-slate-800">
        {/* Full-bleed Background Image with Progressive Blur & Contrast Gradients */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/business-landings/og-website-design.webp"
            alt="BitWorks UK Enterprise Software & Digital Engineering Architecture"
            fill
            className="object-cover object-center lg:object-right"
            priority
          />

          {/* Directional Progressive Blur Layer: Heavy blur on the left for text readability, fading to clear on the right */}
          <div
            className="absolute inset-0 backdrop-blur-md lg:backdrop-blur-xl"
            style={{
              maskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 35%, rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
            }}
          />

          {/* Contrast Gradient: Deep Rich Navy on left (100% opacity for sharp contrast), revealing graphic to the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#081836] via-[#081836]/95 via-45% to-[#081836]/40 lg:to-transparent" />

          {/* Vignette Gradients */}
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#081836]/90 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#081836] to-transparent pointer-events-none" />
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Eyebrow, H1, Subheadline & Action CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#E5A83B]/15 text-[#E5A83B] uppercase tracking-wider mb-6 border border-[#E5A83B]/30 backdrop-blur-sm shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#E5A83B]" />
                <span>32+ UK Regulated & Enterprise Sector Blueprints</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight uppercase leading-[1.12] mb-6 drop-shadow-sm">
                UK Regulated Software & Digital Architectures
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl font-normal drop-shadow">
                Mission-critical software platforms compliant with British regulatory standards: FCA-aligned Open Banking microservices, NHS GP Connect clinical portals, and DVSA-ready fleet telematics. Senior squads co-working on London (GMT/BST) hours.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-lg bg-[#E5A83B] hover:bg-[#d6982f] text-[#081836] font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A83B]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Consult London Architect</span>
                </Link>

                <a
                  href="#specialized-blueprints"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm uppercase tracking-wider transition-colors border border-white/15 backdrop-blur-sm"
                >
                  <span>Explore Blueprints</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Targeted Frameworks & Rails Pill Bar */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="font-semibold text-white">UK Regulatory Frameworks & Stacks:</span>
                {[
                  'FCA Consumer Duty',
                  'Open Banking CMA9',
                  'NHS GP Connect / Spine',
                  'CQC Compliant',
                  'DVSA Fleet',
                  'UK GDPR / DPA 2018',
                  'Faster Payments',
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-white/10 text-slate-200 px-2.5 py-1 rounded-md border border-white/10 backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Floating Glassmorphic Stats Overlay (Complements sharp background image on the right) */}
            <div className="lg:col-span-5">
              <div className="bg-[#081836]/70 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-2xl border border-white/15">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <span className="text-xs font-black uppercase tracking-wider text-[#E5A83B]">
                    UK Architecture Blueprint
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    <CheckCircle2 className="w-3 h-3" /> Live Production SLA
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { value: '99.99%', label: 'Enterprise Core SLA' },
                    { value: 'FCA & NHS', label: 'Regulated Architecture Blueprints' },
                    { value: 'Sub-Sec', label: 'Faster Payments Clearing' },
                    { value: 'GMT / BST', label: 'London Hours Alignment' },
                  ].map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#E5A83B]/40 transition-colors flex flex-col justify-center"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-[#E5A83B] mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-300 font-medium leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 p-3.5 mt-4 bg-white/[0.03] border border-white/10 rounded-xl">
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-white">Full-Stack Digital Engineering</div>
                    <div className="text-[11px] text-slate-400">Direct senior communication · English law governance</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Value Props Bar (Conforming to site structure) ── */}
      <section className="py-12 bg-[#081836] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '32+', label: 'UK Sector Blueprint Stacks' },
              { value: 'Sub-100ms', label: 'P95 API Response Target' },
              { value: '100%', label: 'UK IP Ownership Assignment' },
              { value: '4.9/5', label: 'Enterprise Client Rating' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center py-2">
                <div className="text-3xl sm:text-4xl font-black text-[#E5A83B] mb-1">{stat.value}</div>
                <div className="text-xs sm:text-sm text-slate-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Content Area ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Section 1: Flagship Enterprise Blueprints */}
        <section id="flagship-blueprints">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0047AB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200 mb-2">
                <Cpu className="w-3.5 h-3.5" />
                <span>Tier-1 Enterprise Solutions</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] tracking-tight">
                UK Flagship Industry Blueprints
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md">
              Enterprise engineering architectures tailored for the UK market: Open Banking CMA9 APIs, NHS GP Connect/Spine, DVSA haulage, and Rightmove/Zoopla syndication.
            </p>
          </div>

          <FlagshipShowcase region="uk" />
        </section>

        {/* Section 2: SME & Local Business Websites Bridge */}
        <section>
          <BusinessWebsitesBridge region="uk" />
        </section>

        {/* Section 3: Specialized Sector Blueprints Explorer */}
        <section id="specialized-blueprints" className="pt-4">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0047AB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200 mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Full Sector Catalog</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#081836] tracking-tight mb-2">
              All UK Specialized Sector Blueprints
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
              Filter through our verified software blueprints tailored to UK statutory standards (FCA Consumer Duty, CQC Healthcare, UK GDPR / DPA 2018), Faster Payments, and BACS direct debit rails.
            </p>
          </div>

          <IndustriesExplorer initialIndustries={industrySolutions} region="uk" />
        </section>

        {/* Section 4: UK Enterprise Engineering Standards */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#081836] tracking-tight mb-3">
              UK Enterprise Compliance & Delivery Rigor
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              We engineer within the strict parameters of British regulatory authorities and institutional security frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-[#0047AB] font-bold">
                01
              </div>
              <h3 className="text-base font-bold text-[#081836]">FCA & Open Banking (CMA9)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Production AISP and PISP microservices with OAuth2 Strong Customer Authentication (SCA), mutual TLS (mTLS), and Open Banking directory certificates.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                02
              </div>
              <h3 className="text-base font-bold text-[#081836]">NHS Interoperability & CQC</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                NHS Data Security and Protection Toolkit (DSPT) alignment, GP Connect APIs, NHS Spine integration, and electronic prescription services (EPS).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 font-bold">
                03
              </div>
              <h3 className="text-base font-bold text-[#081836]">UK GDPR & DPA 2018</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                UK-hosted cloud databases (AWS eu-west-2 London), granular user consent tracking, Right-to-Erasure automated pipelines, and comprehensive data residency.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 font-bold">
                04
              </div>
              <h3 className="text-base font-bold text-[#081836]">London Hours & UK IP Governance</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Complete working day overlap with London (GMT/BST), English governing law contracts, transparent sprint demos, and full intellectual property transfer.
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Cross-Border & Regional Reach */}
        <section className="bg-gradient-to-r from-slate-900 to-[#081836] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold text-[#E5A83B] uppercase tracking-wider">
              International Delivery Network
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Looking for US or African Market Architectures?
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              We also maintain dedicated sector engineering hubs for the US market (HIPAA, SOC-2, FedNow) and East Africa (M-Pesa, SASRA, KRA eTIMS).
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/us/industries"
              className="px-6 py-3.5 bg-white text-[#081836] hover:bg-slate-100 rounded-xl font-bold text-xs sm:text-sm transition-all text-center"
            >
              Explore US Blueprints (USD)
            </Link>
            <Link
              href="/industries"
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs sm:text-sm transition-all text-center"
            >
              Explore Kenya Blueprints (KES)
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
