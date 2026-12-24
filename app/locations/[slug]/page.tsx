import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  ArrowRight,
  Check,
  Info,
  Globe,
  Cpu,
  Smartphone,
  Zap,
  ShieldCheck,
  Clock,
  Building2,
} from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { BUSINESS_INFO } from '@/lib/business-info';
import { getAllLocationSlugs, getLocationBySlug } from '@/lib/locations-data';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import LocationContactActions from './LocationContactActions';

interface LocationProps {
  params: Promise<{ slug: string }>;
}

const NAIROBI_CORE_SERVICES = [
  {
    icon: Globe,
    title: 'Website Development in Kenya',
    desc: 'Fast, mobile-first corporate websites, booking sites, and online stores built for Kenyan 4G speeds, Google search, WhatsApp leads, and M-Pesa checkout.',
    href: '/services/website-development-kenya',
  },
  {
    icon: Cpu,
    title: 'Custom Software & Business Systems',
    desc: 'Bespoke ERPs, SACCO core ledgers, POS/inventory systems, and client portals built around your exact rules with 100% source-code ownership.',
    href: '/services/custom-software-development',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development (iOS & Android)',
    desc: 'Cross-platform Flutter and React Native apps profiled for Kenyan Android handsets, offline SQLite field sync, and Play/App Store release.',
    href: '/services/mobile-app-development-kenya',
  },
  {
    icon: Zap,
    title: 'M-Pesa Daraja & KRA eTIMS Integrations',
    desc: 'Production Express STK Push, automated C2B Paybill reconciliation, maker-checker B2C payouts, and KRA eTIMS OSCU/VSCU fiscal invoicing.',
    href: '/services/mpesa-integration-kenya',
  },
  {
    icon: ShieldCheck,
    title: 'NGO Monitoring & Evaluation (M&E)',
    desc: 'Offline field data capture, KoboToolbox/ODK pipelines, beneficiary deduplication, and donor analytics for Nairobi-headquartered regional programs.',
    href: '/ngo',
  },
];

const NAIROBI_CASE_STUDIES = [
  {
    title: 'Penta-O SACCO Core Ledger & Member App',
    sector: 'FinTech · Nairobi',
    image: '/images/dashboard.png',
    alt: 'Penta-O SACCO Nairobi member dashboard and automated M-Pesa Paybill ledger interface',
    summary: 'Atomic double-entry savings and loan management paired with real-time Safaricom Daraja STK Push & C2B Paybill settlement.',
    href: '/case-studies/penta-o-sacco-core-banking',
  },
  {
    title: 'HaoSwipe Property Discovery App',
    sector: 'PropTech · Nairobi',
    image: '/images/haoswipe1.png',
    alt: 'HaoSwipe Nairobi mobile property discovery and neighborhood search interface',
    summary: 'Cross-platform Nairobi house-hunting app engineered with progressive WebP media loading over 4G and verified agent routing.',
    href: '/case-studies/haoswipe-real-estate-app',
  },
  {
    title: 'MediConsult Clinic Scheduling Platform',
    sector: 'Healthcare · Kenya (Demo View)',
    image: '/images/cases/mediconsult-ui.jpg',
    alt: 'MediConsult clinic appointment scheduling interface demonstration view',
    summary: 'Multi-doctor slot locking, ODPC-aware reception-vs-clinician privacy isolation, and M-Pesa pre-consultation payment checkout.',
    href: '/case-studies/mediconsult-clinic-booking',
  },
];

export async function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LocationProps): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) {
    return buildPageMetadata({
      path: `/locations/${slug}`,
      title: 'Location Not Found | BitWorks',
      description: 'Requested city engineering hub not found.',
      robots: { index: false, follow: true },
    });
  }
  return buildPageMetadata({
    path: `/locations/${loc.slug}`,
    title: loc.title,
    description: loc.metaDescription,
  });
}

export default async function LocationDetailPage({ params }: LocationProps) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) {
    notFound();
  }

  const isNairobi = loc.slug === 'nairobi';
  const pageUrl = `${BUSINESS_INFO.website}/locations/${loc.slug}`;

  const nairobiLocalBusinessNode = isNairobi
    ? [
        {
          '@type': 'ProfessionalService',
          '@id': `${pageUrl}#localbusiness`,
          name: BUSINESS_INFO.name,
          legalName: BUSINESS_INFO.legalName,
          url: pageUrl,
          image: BUSINESS_INFO.logoUrl,
          telephone: BUSINESS_INFO.telephoneRaw,
          email: BUSINESS_INFO.email,
          priceRange: BUSINESS_INFO.priceRange,
          parentOrganization: { '@id': `${BUSINESS_INFO.website}/#organization` },
          address: {
            '@type': 'PostalAddress',
            ...(BUSINESS_INFO.address.streetAddress
              ? { streetAddress: BUSINESS_INFO.address.streetAddress }
              : {}),
            addressLocality: BUSINESS_INFO.address.addressLocality,
            addressRegion: BUSINESS_INFO.address.addressRegion,
            postalCode: BUSINESS_INFO.address.postalCode,
            addressCountry: BUSINESS_INFO.address.addressCountry,
          },
          openingHoursSpecification: BUSINESS_INFO.openingHoursSpecification,
          areaServed: [
            { '@type': 'City', name: 'Nairobi' },
            { '@type': 'Country', name: 'Kenya' },
            { '@type': 'Country', name: 'Uganda' },
          ],
        },
      ]
    : [];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ...nairobiLocalBusinessNode,
      {
        '@type': 'Service',
        name: `Software & System Engineering in ${loc.city}`,
        serviceType: 'Software Development',
        description: loc.metaDescription,
        url: pageUrl,
        areaServed: { '@type': 'City', name: loc.city },
        provider: { '@id': `${BUSINESS_INFO.website}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS_INFO.website },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: `${BUSINESS_INFO.website}/locations` },
          {
            '@type': 'ListItem',
            position: 3,
            name: loc.city,
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode={`REGION // ${loc.city.toUpperCase()}`}
        breadcrumbs={[{ label: 'Locations', href: '/locations' }, { label: loc.city }]}
        eyebrow={
          isNairobi
            ? 'Westlands, Nairobi · Local Engineering & Consultation Hub'
            : `${loc.city}, ${loc.country} · East Africa Engineering Hub`
        }
        eyebrowIcon={<MapPin className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title={loc.h1}
        accentWord={loc.accentWord}
        subtitle={loc.subtitle}
        primaryCta={
          isNairobi
            ? { label: 'Book a Nairobi Consultation', href: '/book-a-call' }
            : { label: 'Get a Scoped Quote', href: `/get-a-quote?city=${loc.slug}` }
        }
        secondaryCta={
          isNairobi
            ? { label: 'Request a Scoped Quote', href: '/get-a-quote?city=nairobi' }
            : { label: 'View All Regional Pricing', href: '/pricing' }
        }
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
        {/* Presence Notice */}
        <div className="rounded-xl bg-blue-50/80 border border-blue-200/80 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-blue-950">
          <Info className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{loc.presenceNote}</span>
        </div>

        {/* Rich Nairobi-Specific Local Hub Content */}
        {isNairobi && (
          <>
            {/* Opening Local Context */}
            <section className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-9 space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                Local Engineering Advantage
              </span>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Organizations in Nairobi operate in one of Africa’s most demanding digital markets. Customers expect
                fast mobile browsing and instant M-Pesa checkout; finance teams need automated Paybill reconciliation
                and KRA eTIMS compliance; and program teams in Westlands, Gigiri, Upper Hill, and Kilimani require
                secure systems that stay reliable even when field teams lose mobile coverage upcountry. Working directly
                with our Nairobi engineers removes communication barriers, accelerates requirements discovery, and gives
                your team accountable local support from initial scoping through production handover.
              </p>
            </section>

            {/* 1. Core Services Delivered for Nairobi Organizations */}
            <section className="space-y-6">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                  Core Local Capabilities
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight mt-1.5">
                  Software &amp; Web Services Delivered for Nairobi Organizations
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {NAIROBI_CORE_SERVICES.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <Link
                      key={svc.href}
                      href={svc.href}
                      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0047AB]/50 hover:shadow-sm p-6 flex flex-col justify-between transition-all"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0047AB] mb-4">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <h3 className="text-base font-bold text-[#071124] group-hover:text-[#0047AB] transition-colors mb-2">
                          {svc.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">{svc.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0047AB]">
                        <span>Explore service</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* 2. Built for Nairobi's Payments, Compliance & Operational Realities */}
            <section className="bg-[#071124] text-white rounded-2xl p-7 sm:p-10 space-y-6">
              <div className="max-w-3xl">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00C896]">
                  Kenya-Specific Engineering
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1.5 mb-2">
                  Built for Nairobi’s Payments, Compliance &amp; Operational Realities
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Offshore agencies often treat local Kenyan infrastructure as an afterthought. We design around
                  Nairobi’s actual business, regulatory, and connectivity environment from day one.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <h3 className="font-bold text-white mb-1.5">Safaricom Daraja &amp; Local Settlement</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Idempotent Express STK Push, C2B Paybill validation/confirmation webhooks with Suspense Queues for
                    mistyped account numbers, maker-checker B2C payouts, plus Pesapal, Paystack, and bank rails.
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <h3 className="font-bold text-white mb-1.5">KRA eTIMS &amp; Kenya Data Protection (ODPC)</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Automated OSCU/VSCU fiscal invoice signing and QR receipt generation, combined with TLS 1.3,
                    least-privilege RBAC, and audit logging aligned with Kenya’s Data Protection Act (2019).
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <h3 className="font-bold text-white mb-1.5">Entry Android &amp; Upcountry Field Resilience</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Lightweight bundles tuned for 2–4 GB RAM Android devices and offline SQLite sync so Nairobi HQ teams
                    get reliable data from field officers operating across all 47 counties.
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                  <h3 className="font-bold text-white mb-1.5">Commercial Hub Coverage Across Nairobi</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Direct collaboration with finance, corporate, startup, and NGO stakeholders across Westlands,
                    Nairobi CBD, Upper Hill, Kilimani, Gigiri, Lavington, and Industrial Area.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. Selected Nairobi & Kenyan Case Studies */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                    Local Proof of Engineering
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-tight mt-1.5">
                    Selected Software Built for Nairobi &amp; Kenyan Teams
                  </h2>
                </div>
                <Link href="/case-studies" className="text-xs font-bold text-[#0047AB] hover:underline">
                  View all case studies →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {NAIROBI_CASE_STUDIES.map((cs) => (
                  <Link
                    key={cs.href}
                    href={cs.href}
                    className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0047AB]/40 hover:shadow-sm overflow-hidden flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                        <Image
                          src={cs.image}
                          alt={cs.alt}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5">
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                          {cs.sector}
                        </span>
                        <h3 className="text-base font-bold text-[#071124] mt-1 mb-2 group-hover:text-[#0047AB] transition-colors">
                          {cs.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cs.summary}</p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 text-xs font-bold text-[#0047AB] inline-flex items-center gap-1">
                      <span>Read case study</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}

        {/* Sector Demand & Relevant Sprints (Shared across all hubs) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <section className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB]">
              Sector Demand
            </span>
            <h2 className="text-xl font-extrabold text-[#071124] tracking-tight">
              Key Systems Delivered for {loc.city} Teams
            </h2>
            <ul className="space-y-3 text-sm text-slate-700 pt-2">
              {loc.keyIndustries.map((ind) => (
                <li key={ind} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="lg:col-span-6">
            <DeviceStageFrame pathLabel={`sprints.regional / ${loc.slug}`} badge={loc.country}>
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-white tracking-tight">
                  Relevant Sprints &amp; Solutions
                </h2>
                <div className="border border-white/[0.08] rounded-xl overflow-hidden divide-y divide-white/[0.08] bg-white/[0.02]">
                  {loc.popularOffers.map((o) => (
                    <Link
                      key={o.href}
                      href={o.href}
                      className="p-4 hover:bg-white/[0.05] text-xs sm:text-sm font-bold text-white flex items-center justify-between transition-colors"
                    >
                      <span>{o.label}</span>
                      <ArrowRight className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </DeviceStageFrame>
          </div>
        </div>

        {/* Direct Consultation & Local NAP Card */}
        <section className="bg-white rounded-2xl border border-slate-200/90 p-7 sm:p-9 space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0047AB]">
                Direct Engineering Contact
              </span>
              <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">
                {isNairobi
                  ? 'Consultations & Direct Contact in Westlands, Nairobi'
                  : `Consultations & Direct Contact for ${loc.city} Teams`}
              </h2>
              <p className="text-sm text-slate-600">
                Registered Entity: <strong className="text-[#071124]">{BUSINESS_INFO.legalName}</strong> ·{' '}
                {BUSINESS_INFO.address.displayAddress}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3 text-xs text-slate-700 space-y-1 shrink-0">
              <div className="flex items-center gap-1.5 font-bold text-[#071124]">
                <Clock className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
                <span>Business Hours</span>
              </div>
              <div>{BUSINESS_INFO.openingHoursDisplay}</div>
              <div className="flex items-center gap-1.5 text-slate-500 pt-0.5">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>In-person workshops by appointment</span>
              </div>
            </div>
          </div>

          <LocationContactActions city={loc.city} slug={loc.slug} />
        </section>
      </div>

      <FaqAccordion
        heading={isNairobi ? 'Frequently Asked Questions for Nairobi Clients' : `Frequently Asked Questions (${loc.city})`}
        faqs={loc.faqs}
      />
      <Footer />
    </div>
  );
}
