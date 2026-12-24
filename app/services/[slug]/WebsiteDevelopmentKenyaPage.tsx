'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageCircle,
  Phone,
  ShieldCheck,
  Smartphone,
  Search,
  Layers,
  Zap,
  AlertTriangle,
  Store,
  Calendar,
  RefreshCw,
  Building2,
  FileCheck2,
  MapPin,
} from 'lucide-react';
import type { Service } from '../../data/services';
import FaqAccordion from '../../components/studio/FaqAccordion';
import { BUSINESS_INFO } from '../../../lib/business-info';
import { trackEvent } from '../../../lib/analytics';

interface WebsiteDevelopmentKenyaPageProps {
  service: Service;
}

const TRUST_PILLS = [
  {
    title: 'Mobile-First Architecture',
    detail: 'Engineered for fast Kenyan 4G & entry Android browsing',
  },
  {
    title: '100% Domain & Code Ownership',
    detail: 'Your .co.ke / .com registrar & hosting stay in your name',
  },
  {
    title: 'M-Pesa & WhatsApp Ready',
    detail: 'STK Push checkout, click-to-WhatsApp & tracked quote forms',
  },
  {
    title: 'SEO-Ready Foundation',
    detail: 'Clean URLs, JSON-LD schema, XML sitemap & Search Console setup',
  },
];

const PAIN_POINTS = [
  {
    title: 'Slow WordPress Templates on 4G Mobile Networks',
    detail:
      'Bloated multi-purpose themes loaded with 25+ plugins take 6 to 10 seconds to paint on mobile data. Kenyan buyers hit the back button before your phone number or services even appear.',
  },
  {
    title: 'Invisible on Google Kenya Commercial Searches',
    detail:
      'Missing meta titles, duplicate URLs, unindexed mobile pages, and zero local schema prevent qualified buyers in Nairobi and across Kenya from discovering your business organically.',
  },
  {
    title: 'Zero Tracking on WhatsApp & Enquiry Funnels',
    detail:
      'Most business websites drop a broken form at the bottom of the page with no WhatsApp quick action, no validation, and zero Google Analytics event tracking to measure real leads.',
  },
  {
    title: 'Domain & Hosting Lock-In With Previous Agencies',
    detail:
      'Many SMEs lose access to their own .co.ke domain or admin dashboard when an agency disappears. We register and configure every domain, cloud account, and codebase under your business name.',
  },
];

const WEBSITE_TYPES = [
  {
    icon: Globe,
    title: 'Starter Business & Trade Websites',
    desc: 'Crisp, fast brochure and service websites for clinics, law firms, contractors, consultants, and growing SMEs that need immediate credibility and WhatsApp enquiries.',
    link: { label: 'Explore trade website packages', href: '/website-design' },
  },
  {
    icon: Building2,
    title: 'Corporate & Lead-Generation Websites',
    desc: 'Multi-page company websites engineered for search visibility, service clarity, downloadable profiles, case-study showcases, and tracked quote requests.',
    link: { label: 'Review 2026 website pricing', href: '/pricing/website' },
  },
  {
    icon: Calendar,
    title: 'Service & Appointment Booking Sites',
    desc: 'Online scheduling, consultation calendars, room/clinic reservation flows, and optional M-Pesa deposit prompts built directly into the website.',
    link: { label: 'See clinic booking architecture', href: '/case-studies/mediconsult-clinic-booking' },
  },
  {
    icon: Store,
    title: 'E-Commerce & Online Stores',
    desc: 'Fast product catalogs with M-Pesa STK Push, Till/Paybill reconciliation, Pesapal/Paystack card checkout, and delivery zones tailored for Kenyan shoppers.',
    link: { label: 'Explore e-commerce platforms', href: '/services/ecommerce-platforms' },
  },
  {
    icon: RefreshCw,
    title: 'Website Redesigns & SEO-Safe Migrations',
    desc: 'Modernizing outdated or slow websites while auditing every indexed URL and shipping strict 301 redirects so you preserve existing Google rankings.',
    link: { label: 'Request a free 48-hr site audit', href: '/free-technical-audit' },
  },
];

const PLATFORM_COMPARISON = [
  {
    criterion: 'Mobile Speed & Core Web Vitals',
    nextjs: 'Highest — static & server-rendered HTML with sub-second navigation',
    wordpress: 'Good when lightly engineered; slows down quickly with heavy page builders',
    shopify: 'Fast hosted checkout; script bloat possible with many paid apps',
  },
  {
    criterion: 'Direct M-Pesa Daraja Integration',
    nextjs: 'Native — direct STK Push, C2B callbacks & custom checkout logic with zero middleman fees',
    wordpress: 'Supported via audited WooCommerce Daraja plugins or custom API bridge',
    shopify: 'Requires third-party gateway (Pesapal, Paystack, IntaSend) with transaction % fees',
  },
  {
    criterion: 'Content Editing & Team Updates',
    nextjs: 'Clean headless CMS or structured editor tailored to your exact sections',
    wordpress: 'Familiar self-managed blog & page dashboard for non-technical teams',
    shopify: 'Built-in product catalog, stock, discount & order management',
  },
  {
    criterion: 'Security & Ongoing Maintenance',
    nextjs: 'Minimal attack surface — no vulnerable third-party PHP plugin stack',
    wordpress: 'Requires disciplined core, theme & plugin security patching',
    shopify: 'Fully managed cloud hosting & PCI security included in USD subscription',
  },
  {
    criterion: 'Best Fit for Kenyan Businesses',
    nextjs: 'Corporate lead-gen sites, booking portals, custom e-commerce & growth brands',
    wordpress: 'Content-heavy editorial teams or budget starter catalogs needing self-edits',
    shopify: 'Retailers prioritizing fast catalog launch and accepting monthly USD plans',
  },
];

const DELIVERY_STEPS = [
  {
    num: '01',
    title: 'Discovery, Sitemap & Redirect Check',
    desc: 'We align on target buyers, service positioning, required pages, WhatsApp/M-Pesa flows, and (for redesigns) export every existing Google-indexed URL before touching design.',
  },
  {
    num: '02',
    title: 'UX Structure & Conversion Copy',
    desc: 'We build mobile-first wireframes and clear page messaging designed to answer buyer questions fast—prioritizing scannable headings, proof, and thumb-friendly CTAs.',
  },
  {
    num: '03',
    title: 'Development, M-Pesa & Analytics Setup',
    desc: 'Clean responsive build in Next.js, WordPress, or Shopify with Safaricom Daraja/payment checkout, validated quote forms, WhatsApp links, JSON-LD schema, and GA4 event tracking.',
  },
  {
    num: '04',
    title: 'Speed QA, Indexing & Full Handover',
    desc: 'Pre-launch mobile testing, SSL & DNS configuration, Search Console sitemap submission, 301 redirect checks, and admin walkthrough so your team owns everything.',
  },
];

const FEATURED_PROJECTS = [
  {
    title: 'HaoSwipe Property Discovery Platform',
    sector: 'PropTech · Nairobi',
    image: '/images/haoswipe1.png',
    alt: 'HaoSwipe Nairobi mobile property discovery and listing interface',
    summary:
      'Mobile-first Kenyan property discovery experience engineered with progressive WebP media loading for 4G networks and verified agency enquiry routing.',
    href: '/case-studies/haoswipe-real-estate-app',
  },
  {
    title: 'MediConsult Clinic Booking Portal',
    sector: 'Healthcare · Kenya (Demo View)',
    image: '/images/cases/mediconsult-ui.jpg',
    alt: 'MediConsult clinic appointment scheduling and booking interface demonstration view',
    summary:
      'Outpatient appointment scheduling, doctor availability calendars, privacy-scoped roles, and optional M-Pesa pre-consultation payment checkout.',
    href: '/case-studies/mediconsult-clinic-booking',
  },
  {
    title: 'Penta-O SACCO Web & Member Portal',
    sector: 'FinTech · Kenya',
    image: '/images/dashboard.png',
    alt: 'Penta-O SACCO digital member dashboard and automated M-Pesa reconciliation portal',
    summary:
      'Member self-service portal and automated Safaricom Daraja STK Push & C2B Paybill reconciliation replacing manual spreadsheet tracking.',
    href: '/case-studies/penta-o-sacco-core-banking',
  },
];

export default function WebsiteDevelopmentKenyaPage({ service }: WebsiteDevelopmentKenyaPageProps) {
  const whatsappUrl = `${BUSINESS_INFO.socialProfiles.whatsapp}?text=${encodeURIComponent(
    'Hello BitWorks, I would like a quote for a business website in Kenya.'
  )}`;

  const faqEntries = service.faqs.map((f) => ({ q: f.question, a: f.answer }));

  return (
    <div className="bg-[#FAFBFD] text-[#071124]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200/70 pt-24 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center flex-wrap gap-2 text-xs text-slate-500 font-medium" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0047AB] transition-colors">
              BitWorks
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-[#0047AB] transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#071124] font-semibold">Website Development in Kenya</span>
          </nav>
        </div>
      </div>

      {/* 1. Clear Commercial Hero */}
      <section className="bg-white border-b border-slate-200/80 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 text-xs font-semibold text-[#0047AB] mb-5">
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Website Design &amp; Development · Kenya</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.1] mb-5">
              Website Development in Kenya Built for Speed, Search &amp; Business Enquiries
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7 max-w-3xl">
              A business website should bring you qualified calls, WhatsApp messages, and paid orders—not sit online as
              a slow digital brochure. BitWorks designs and builds fast, mobile-first corporate websites, service
              booking sites, and M-Pesa-ready online stores for Kenyan businesses. We advise honestly on Next.js,
              WordPress, or Shopify, configure clean technical SEO from day one, and ensure you retain full ownership of
              your domain, hosting, and admin access.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-5">
              <Link
                href="/get-a-quote?service=small-business"
                className="inline-flex items-center gap-2 bg-[#0047AB] hover:bg-[#003685] text-white font-bold px-6 py-3.5 rounded-xl text-sm shadow-sm transition-all"
              >
                <span>Request a Website Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'website_dev_kenya_hero', market: 'kenya' })
                }
                className="inline-flex items-center gap-2 bg-[#071124] hover:bg-slate-800 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                href="/free-technical-audit"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0047AB] hover:underline px-2 py-2"
              >
                <span>Already have a slow site? Free 48-Hr Website Audit</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 4 Verified Trust Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {TRUST_PILLS.map((pill) => (
              <div
                key={pill.title}
                className="rounded-xl bg-[#FAFBFD] border border-slate-200/90 p-4 flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 text-[#0047AB] font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                  <span>{pill.title}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{pill.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Why Many Kenyan Business Websites Fail */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Commercial Reality
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Why Many Kenyan Business Websites Fail to Generate Enquiries
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Having a domain online is not enough. Most websites we audit for Kenyan SMEs and corporates lose ready
              buyers because of avoidable speed, search, and checkout friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-700 shrink-0">
                  <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#071124] mb-1.5">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-blue-50/80 border border-blue-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#071124] font-medium">
              Unsure whether your current website is leaking mobile leads or failing Google indexing?
            </p>
            <Link
              href="/free-technical-audit"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0047AB] hover:underline shrink-0"
            >
              <span>Request a Free 48-Hour Website Audit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Types of Websites We Design and Build */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Website Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Types of Websites We Design and Build
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We serve Kenyan SMEs, clinics, law and accounting firms, real estate agencies, schools, hotels, retail
              stores, logistics companies, and NGOs—matching every build to its commercial goal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEBSITE_TYPES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#FAFBFD] border border-slate-200/90 p-6 flex flex-col justify-between hover:border-[#0047AB]/40 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0047AB] mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#071124] mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{item.desc}</p>
                  </div>
                  <Link
                    href={item.link.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0047AB] hover:underline"
                  >
                    <span>{item.link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}

            {/* Clear Boundary Card -> Custom Software */}
            <div className="rounded-2xl bg-[#071124] text-white p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#00C896] mb-4">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">Need a Full Custom Web System or Marketplace?</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  If you need multi-branch inventory, SACCO ledgers, complex role permissions, or a multi-vendor
                  marketplace, explore our dedicated software engineering tracks.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <Link
                  href="/services/custom-software-development"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00C896] hover:underline"
                >
                  <span>Custom Software Development Kenya</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/multi-vendor-ecommerce-platform-developer-nairobi"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <span>Multi-Vendor Marketplaces in Nairobi</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Next.js vs WordPress vs Shopify */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Honest Platform Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Next.js vs. WordPress vs. Shopify: Choosing the Right Platform
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We do not force every business onto one tool. Here is how we advise Kenyan teams to pick a platform based
              on budget, speed, M-Pesa fees, and internal editing workflows.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-2xl border border-slate-200/90 shadow-xs">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-500">Criteria</th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#0047AB]">
                    Custom Next.js (Recommended for Speed)
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-700">
                    WordPress / WooCommerce
                  </th>
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-slate-700">Shopify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm">
                {PLATFORM_COMPARISON.map((row) => (
                  <tr key={row.criterion} className="align-top">
                    <td className="py-4 px-5 font-bold text-[#071124]">{row.criterion}</td>
                    <td className="py-4 px-5 text-slate-700 bg-blue-50/30">{row.nextjs}</td>
                    <td className="py-4 px-5 text-slate-600">{row.wordpress}</td>
                    <td className="py-4 px-5 text-slate-600">{row.shopify}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-slate-600">
            Comparing Kenyan checkout fees? Read our{' '}
            <Link
              href="/compare/pesapal-vs-paystack-vs-flutterwave-kenya"
              className="font-semibold text-[#0047AB] hover:underline"
            >
              Pesapal vs. Paystack vs. Flutterwave Kenya guide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 5. M-Pesa, WhatsApp & Mobile/SEO Foundations */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Payments & Funnels */}
          <div className="rounded-2xl bg-[#FAFBFD] border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0047AB] mb-3">
                <Zap className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <span>Kenyan Payment &amp; Lead Funnels</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight mb-3">
                M-Pesa Checkout, WhatsApp Funnels &amp; Kenyan Integrations
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Kenyan customers prefer paying via M-Pesa and asking quick pre-sales questions on WhatsApp. We build
                both directly into your website with proper validation and conversion tracking.
              </p>
              <ul className="space-y-3 text-sm text-slate-700 mb-6">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Direct Safaricom Daraja STK Push, Paybill C2B, and Buy Goods Till checkout</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Pesapal, Paystack &amp; Visa/Mastercard options for diaspora &amp; corporate buyers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Pre-filled WhatsApp enquiry buttons, clickable phone links &amp; online calendar booking</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-4 pt-3 border-t border-slate-200/80 text-xs font-bold">
              <Link href="/services/mpesa-integration-kenya" className="text-[#0047AB] hover:underline">
                M-Pesa Daraja Integration →
              </Link>
              <Link href="/tools/mpesa-fee-calculator" className="text-[#0047AB] hover:underline">
                Free M-Pesa Fee Calculator →
              </Link>
            </div>
          </div>

          {/* Mobile Performance, Security & SEO */}
          <div className="rounded-2xl bg-[#FAFBFD] border border-slate-200/90 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#0047AB] mb-3">
                <ShieldCheck className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <span>Technical Quality</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071124] tracking-tight mb-3">
                Mobile Performance, Security, Hosting &amp; SEO Foundations
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                Every BitWorks website ships with clean code hygiene, responsive mobile ergonomics, and essential
                on-page SEO fundamentals so Google can crawl and understand your services accurately.
              </p>
              <ul className="space-y-3 text-sm text-slate-700 mb-6">
                <li className="flex items-start gap-2.5">
                  <Smartphone className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Mobile-first responsive layouts with compressed WebP/AVIF media for 4G speeds</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileCheck2 className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>HTTPS/SSL certificates, clean `.co.ke` / `.com` DNS &amp; full client registrar ownership</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Search className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Unique titles, meta descriptions, canonicals, JSON-LD schema, XML sitemap &amp; GA4 setup</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-4 pt-3 border-t border-slate-200/80 text-xs font-bold">
              <Link href="/services/seo-optimization" className="text-[#0047AB] hover:underline">
                Ongoing SEO Services Kenya →
              </Link>
              <Link href="/about/security-and-compliance" className="text-[#0047AB] hover:underline">
                Security &amp; Privacy Practices →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 4-Step Website Delivery Process */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                Delivery Governance
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2">
                Our 4-Step Website Delivery Process
              </h2>
            </div>
            <Link href="/about/how-we-work" className="text-xs font-bold text-[#0047AB] hover:underline">
              Read full engineering methodology →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl border border-slate-200/90 p-6">
                <span className="inline-block font-mono text-xs font-bold text-[#0047AB] bg-blue-50 px-2.5 py-1 rounded-md mb-4">
                  STEP {step.num}
                </span>
                <h3 className="text-base font-bold text-[#071124] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Relevant Kenyan Digital Projects */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                Published Engineering Work
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2">
                Relevant Kenyan Digital Projects
              </h2>
            </div>
            <Link href="/case-studies" className="text-xs font-bold text-[#0047AB] hover:underline">
              View all case studies →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_PROJECTS.map((project) => (
              <Link
                key={project.href}
                href={project.href}
                onClick={() =>
                  trackEvent('portfolio_engagement', {
                    project: project.title,
                    location: 'website_dev_kenya',
                  })
                }
                className="group rounded-2xl overflow-hidden bg-[#FAFBFD] border border-slate-200/90 hover:border-[#0047AB]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                      {project.sector}
                    </span>
                    <h3 className="text-base font-bold text-[#071124] mt-1.5 mb-2 group-hover:text-[#0047AB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 text-xs font-bold text-[#0047AB] inline-flex items-center gap-1">
                  <span>Inspect architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Transparent Pricing & Scope (Preserving Owner-Approved KES Ranges) */}
      <section id="pricing" className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Transparent Investment
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Website Development Pricing &amp; Scope in Kenya
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every project is quoted in writing before kickoff. Pricing depends on page count, custom UI requirements,
              CMS setup, and whether direct M-Pesa or booking workflows are included.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(service.pricing).map(([key, plan]) => {
              const isPopular = 'popular' in plan && plan.popular;
              return (
                <div
                  key={key}
                  className={`rounded-2xl p-7 flex flex-col justify-between ${
                    isPopular
                      ? 'bg-[#071124] text-white border-2 border-[#0047AB] shadow-lg'
                      : 'bg-white text-[#071124] border border-slate-200/90'
                  }`}
                >
                  <div>
                    {isPopular && (
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-[#00C896] text-[#04101D] px-3 py-1 rounded-full mb-4">
                        Most Popular for SMEs
                      </span>
                    )}
                    <h3 className={`text-lg font-extrabold mb-2 ${isPopular ? 'text-white' : 'text-[#071124]'}`}>
                      {plan.name}
                    </h3>
                    <div className={`text-2xl sm:text-3xl font-black mb-5 ${isPopular ? 'text-[#00C896]' : 'text-[#0047AB]'}`}>
                      {plan.price}
                    </div>
                    <ul className="space-y-3 mb-7">
                      {plan.features.map((feat: string) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-[#00C896]' : 'text-[#0047AB]'}`}
                            aria-hidden="true"
                          />
                          <span className={isPopular ? 'text-slate-200' : 'text-slate-600'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/get-a-quote?service=small-business"
                    className={`w-full text-center py-3 px-5 rounded-xl font-bold text-sm transition-colors ${
                      isPopular
                        ? 'bg-[#00C896] text-[#04101D] hover:bg-[#00B486]'
                        : 'bg-[#071124] text-white hover:bg-[#0047AB]'
                    }`}
                  >
                    Request Scoped Quote
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Transparent Scope & Renewals Note */}
          <div className="mt-8 rounded-2xl bg-white border border-slate-200/90 p-6 text-xs sm:text-sm text-slate-600 space-y-2">
            <p className="font-bold text-[#071124]">Clear Ownership &amp; Third-Party Cost Breakdown:</p>
            <p>
              Build fees cover design, development, QA, and deployment. Annual `.co.ke` / `.com` domain registration
              renewals, third-party hosting/VPS billing, paid stock/font licenses, and optional ongoing maintenance
              retainers are documented transparently and billed directly under your own accounts—never hidden inside
              opaque agency bundles.
            </p>
            <div className="flex flex-wrap gap-5 pt-2 text-xs font-bold">
              <Link href="/pricing/website" className="text-[#0047AB] hover:underline">
                Detailed Website Cost Breakdown →
              </Link>
              <Link href="/pricing/ecommerce-website" className="text-[#0047AB] hover:underline">
                E-Commerce Website Pricing →
              </Link>
              <Link href="/services/custom-software-development" className="text-[#0047AB] hover:underline">
                Need Custom Business Software Instead? →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SSR-Visible FAQs */}
      <FaqAccordion
        heading="Frequently Asked Questions About Website Development in Kenya"
        faqs={faqEntries}
      />

      {/* 10. Final Quotation & Consultation CTA Band */}
      <section className="py-16 sm:py-20 bg-[#071124] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00C896] mb-3">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BUSINESS_INFO.address.displayAddress}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to Launch or Redesign Your Business Website?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Share your business goals, pages needed, and preferred timeline. Our Nairobi engineering team responds
            within 1 business day with honest platform guidance and a clear written estimate.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
            <Link
              href="/get-a-quote?service=small-business"
              className="inline-flex items-center gap-2 bg-[#00C896] hover:bg-[#00B486] text-[#04101D] font-bold px-7 py-3.5 rounded-xl text-sm transition-colors"
            >
              <span>Request a Website Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
            >
              <span>Book a 15-Min Discovery Call</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', { location: 'website_dev_kenya_footer_cta', market: 'kenya' })
              }
              className="inline-flex items-center gap-2 border border-[#00C896]/40 text-[#00C896] hover:bg-[#00C896]/10 font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Nairobi Team</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('tel_click', { location: 'website_dev_kenya_footer_cta' })}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              <span>{BUSINESS_INFO.telephone}</span>
            </a>
            <Link href="/locations/nairobi" className="hover:text-white underline underline-offset-4">
              Visit our Nairobi Engineering Hub →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
