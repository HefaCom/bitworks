'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Layers,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Workflow,
  Building2,
  Landmark,
  Stethoscope,
  Truck,
  Globe2,
  MapPin,
} from 'lucide-react';
import type { Service } from '../../data/services';
import FaqAccordion from '../../components/studio/FaqAccordion';
import { BUSINESS_INFO } from '../../../lib/business-info';
import { trackEvent } from '../../../lib/analytics';

interface CustomSoftwareKenyaPageProps {
  service: Service;
}

const ENGINEERING_PILLARS = [
  {
    title: '100% Source-Code & Cloud Ownership',
    detail: 'Committed directly into your organization’s Git repositories & cloud accounts',
  },
  {
    title: 'Kenya Payment & Tax Native',
    detail: 'Safaricom Daraja (STK/C2B/B2C) & KRA eTIMS (OSCU/VSCU) first-class support',
  },
  {
    title: 'Milestone-Based Delivery',
    detail: 'Written architecture blueprint & weekly working staging builds',
  },
  {
    title: 'Security & Privacy Controls',
    detail: 'TLS 1.3, least-privilege RBAC, audit trails, mutual NDA & Kenya ODPC awareness',
  },
];

const SCOPE_COMPARISON = [
  {
    type: 'Business Website',
    purpose: 'Online presence, brand credibility, SEO visibility, WhatsApp enquiries & standard online catalogs.',
    examples: 'Corporate websites, clinic/hotel info sites, SME brochure sites, standard storefronts.',
    timeline: '1 – 4 Weeks',
    link: { label: 'Explore Website Development Kenya', href: '/services/website-development-kenya' },
  },
  {
    type: 'Custom Web or Mobile Application',
    purpose: 'Interactive customer/member logins, booking engines, mobile self-service, and real-time API workflows.',
    examples: 'Member portals, property apps, clinic booking platforms, customer dashboards, SaaS MVPs.',
    timeline: '6 – 12 Weeks',
    link: { label: 'Explore Mobile App Development Kenya', href: '/services/mobile-app-development-kenya' },
  },
  {
    type: 'Full Custom Business Management System',
    purpose: 'End-to-end core operational software uniting finance ledgers, multi-branch inventory, approvals & integrations.',
    examples: 'SACCO core banking systems, POS + eTIMS ERPs, weighbridge ticketing, NGO M&E platforms.',
    timeline: '8 – 18 Weeks (Phased)',
    link: { label: 'Request Architecture Blueprint', href: '/book-a-call' },
  },
];

const BOTTLENECKS = [
  {
    title: 'Manual M-Pesa Paybill & Excel Reconciliation',
    detail:
      'Finance clerks spending hours every morning matching Safaricom SMS messages against customer invoices or member accounts—causing delayed postings and human errors.',
    link: { label: 'Paybill reconciliation sprint →', href: '/offers/mpesa-paybill-reconciliation' },
  },
  {
    title: 'Double-Entry KRA eTIMS Invoicing',
    detail:
      'Issuing receipts in your POS or billing sheet, then re-typing every line item manually into KRA portals to stay tax compliant.',
    link: { label: 'KRA eTIMS integration sprint →', href: '/offers/etims-integration-sprint' },
  },
  {
    title: 'Rising Per-Seat USD SaaS Subscription Fees',
    detail:
      'Paying escalating monthly USD per-user fees to foreign platforms that still cannot accommodate Kenyan statutory deductions, M-Pesa disbursements, or local approval rules.',
    link: null,
  },
  {
    title: 'Disconnected Branch POS, Inventory & Accounting',
    detail:
      'Head office unable to see live stock levels, cash-vs-M-Pesa variance, or supplier purchase orders across Nairobi, Mombasa, Nakuru, or regional depots.',
    link: null,
  },
  {
    title: 'Slow Legacy Systems Blocking New Features',
    detail:
      'Outdated desktop software or unmaintained codebases that break during updates, lack mobile access, and cannot connect cleanly to modern bank or payment APIs.',
    link: null,
  },
  {
    title: 'Unreliable Upcountry Field & Rural Data Sync',
    detail:
      'Sales reps, field officers, and M&E enumerators losing unsaved data whenever mobile network coverage drops outside urban centers.',
    link: null,
  },
];

const SYSTEM_CATEGORIES = [
  {
    icon: Landmark,
    title: 'SACCO & Financial Management Systems',
    desc: 'Double-entry core ledgers, member savings & share capital tracking, guarantor underwriting, maker-checker B2C disbursements, and automated Paybill reconciliation.',
    links: [
      { label: 'SACCO Software Kenya', href: '/solutions/sacco-software-kenya' },
      { label: 'FinTech Engineering', href: '/hire-fintech-developers' },
    ],
  },
  {
    icon: Building2,
    title: 'POS, Inventory & Multi-Branch Retail ERPs',
    desc: 'Unified point-of-sale, warehouse stock transfers, supplier purchase orders, KRA eTIMS OSCU/VSCU fiscalization, and branch variance reporting.',
    links: [{ label: 'KRA eTIMS Sprint', href: '/offers/etims-integration-sprint' }],
  },
  {
    icon: Code2,
    title: 'Custom CRMs, Client Portals & SaaS Platforms',
    desc: 'Role-based web applications for customer onboarding, ticketing, subscriptions, landlord/tenant management, and B2B order portals.',
    links: [{ label: 'Web Application Engineering', href: '/services/web-applications' }],
  },
  {
    icon: Workflow,
    title: 'Operational Workflow & API Automation',
    desc: 'Middleware connecting QuickBooks, Odoo, HubSpot, banks, SMS gateways, and internal databases—plus access-controlled AI document & reporting workflows.',
    links: [
      { label: 'Automation & Integration', href: '/services/automation-integration' },
      { label: 'Data Analytics & AI', href: '/services/data-analytics-ai' },
    ],
  },
  {
    icon: Database,
    title: 'API Development & Legacy Modernization',
    desc: 'Phased strangler-fig migrations moving legacy systems into clean TypeScript, Node.js, Python, or Go APIs backed by PostgreSQL with zero data loss.',
    links: [{ label: 'M-Pesa Daraja Integration', href: '/services/mpesa-integration-kenya' }],
  },
  {
    icon: Truck,
    title: 'Industry-Specific & NGO M&E Systems',
    desc: 'Specialized platforms built around unique sector rules—including quarry weighbridge ticketing, outpatient clinic EMRs, and offline Kobo/ODK donor M&E warehouses.',
    links: [
      { label: 'NGO & M&E Hub', href: '/ngo' },
      { label: 'Quarry Weighbridge Software', href: '/quarry-ballast-truck-weighbridge-ticketing-software-kenya' },
    ],
  },
];

const TARGET_SEGMENTS = [
  { icon: Building2, title: 'Mid-Market Kenyan SMEs', desc: 'Growing multi-branch distributors, retailers, and service firms outgrowing spreadsheets.' },
  { icon: Landmark, title: 'SACCOs & Financial Institutions', desc: 'Cooperatives and lenders requiring atomic double-entry ledgers and Daraja automation.' },
  { icon: Stethoscope, title: 'Clinics & Healthcare Providers', desc: 'Outpatient practices needing appointment booking, billing, and ODPC-aware role isolation.' },
  { icon: Truck, title: 'Logistics, Quarry & Agri-Operations', desc: 'Field-heavy operators requiring weighbridge ticketing, dispatch logs, and offline sync.' },
  { icon: Globe2, title: 'Startups & Regional NGOs', desc: 'Founders shipping proprietary MVPs and donor programs managing multi-county M&E data.' },
];

const DELIVERY_PHASES = [
  {
    step: '01',
    title: 'Architecture Blueprint (1–2 Weeks)',
    desc: 'We audit current workflows, legacy Excel/ERP tables, and M-Pesa/eTIMS rules, producing database schemas, wireframes, and a fixed Phase-1 milestone schedule.',
  },
  {
    step: '02',
    title: 'Weekly Working Staging Sprints',
    desc: 'Senior engineers ship testable features onto a live staging link every week so your operations leads verify workflows early rather than waiting months for a reveal.',
  },
  {
    step: '03',
    title: 'Automated QA & Legacy Data Migration',
    desc: 'Deterministic ETL migration scripts reconcile historical member, inventory, or customer balances down to the shilling alongside automated integration testing.',
  },
  {
    step: '04',
    title: 'Production Cutover & Team Training',
    desc: 'Deployment directly into cloud accounts owned by your organization, paired with role-based staff training and written operational runbooks.',
  },
  {
    step: '05',
    title: 'Post-Launch Warranty & SLA Support',
    desc: 'Every launch includes a 30-day hypercare warranty, followed by optional monthly maintenance retainers covering monitoring, security patches, and incremental features.',
  },
];

const CASE_STUDIES = [
  {
    title: 'Penta-O SACCO Core Banking & Member App',
    sector: 'FinTech · Double-Entry Ledger',
    image: '/images/dashboard.png',
    alt: 'Penta-O SACCO core banking dashboard and automated M-Pesa reconciliation portal',
    summary:
      'Immutable double-entry savings and loan ledger, maker-checker disbursement controls, and real-time Safaricom Daraja STK Push & C2B Paybill matching.',
    href: '/case-studies/penta-o-sacco-core-banking',
  },
  {
    title: 'MediConsult Clinic Scheduling & Billing',
    sector: 'Healthcare · Demo Architecture',
    image: '/images/cases/mediconsult-ui.jpg',
    alt: 'MediConsult clinic appointment queue and clinician scheduling interface (synthetic demo view)',
    summary:
      'Multi-doctor slot locking, reception-vs-clinician RBAC privacy isolation aligned with Kenya’s Data Protection Act, and optional M-Pesa pre-consultation billing.',
    href: '/case-studies/mediconsult-clinic-booking',
  },
  {
    title: 'HaoSwipe Real Estate Mobile & Backend',
    sector: 'PropTech · Cross-Platform Mobile',
    image: '/images/haoswipe1.png',
    alt: 'HaoSwipe mobile property discovery interface and landlord backend',
    summary:
      'Unified iOS and Android property discovery platform with geospatial neighborhood filtering, verified landlord workflows, and progressive WebP media pipelines.',
    href: '/case-studies/haoswipe-real-estate-app',
  },
  {
    title: 'AgriTech Yield & Telemetry Warehouse',
    sector: 'Agribusiness · Python ETL & BI',
    image: '/images/og/og-agriculture.jpg',
    alt: 'AgriTech spatial field monitoring and regional crop yield analytics platform',
    summary:
      'Offline-tolerant multi-county harvest data ingestion, automated unit normalization, weather telemetry integration, and executive forecasting dashboards.',
    href: '/case-studies/agritech-yield-forecasting',
  },
];

export default function CustomSoftwareKenyaPage({ service }: CustomSoftwareKenyaPageProps) {
  const whatsappUrl = `${BUSINESS_INFO.socialProfiles.whatsapp}?text=${encodeURIComponent(
    'Hello BitWorks, I would like to discuss a custom software development project in Kenya.'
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
            <span className="text-[#071124] font-semibold">Custom Software Development</span>
          </nav>
        </div>
      </div>

      {/* 1. Plain-English Commercial Hero */}
      <section className="bg-white border-b border-slate-200/80 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200/80 px-3.5 py-1.5 text-xs font-semibold text-[#0047AB] mb-5">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Bespoke Software Engineering · Kenya &amp; East Africa</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#071124] tracking-[-0.03em] leading-[1.1] mb-5">
              Custom Software Development in Kenya for Growing Businesses &amp; Institutions
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-7 max-w-3xl">
              When spreadsheets start causing reconciliation errors, or foreign subscription software charges rising USD
              per-seat fees while still failing to match your Kenyan workflows, custom software becomes a practical
              investment. From SACCO member portals and multi-branch POS/inventory systems to clinic management
              platforms, operational CRMs, and legacy modernization, BitWorks engineers bespoke web and mobile software
              tailored around how your team actually operates—with native M-Pesa Daraja and KRA eTIMS integration and
              100% client source-code ownership.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/book-a-call"
                className="inline-flex items-center gap-2 bg-[#0047AB] hover:bg-[#003685] text-white font-bold px-6 py-3.5 rounded-xl text-sm shadow-sm transition-all"
              >
                <span>Discuss a Custom Software Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/get-a-quote?service=custom-web"
                className="inline-flex items-center gap-2 bg-[#071124] hover:bg-slate-800 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-all"
              >
                <span>Estimate Your Project Scope</span>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'custom_software_hero', market: 'kenya' })
                }
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0047AB] hover:underline px-2 py-2"
              >
                <MessageCircle className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <span>WhatsApp Engineers</span>
              </a>
            </div>
          </div>

          {/* 4 Verified Engineering Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {ENGINEERING_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl bg-[#FAFBFD] border border-slate-200/90 p-4 flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 text-[#0047AB] font-bold text-sm mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                  <span>{pillar.title}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Website vs Web App vs Custom Business System Clarity Matrix */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Plain-English Scope Clarity
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Website vs. Web Application vs. Custom Business System
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Not every digital project requires full bespoke software engineering. Use this breakdown to confirm which
              tier matches your actual operational requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SCOPE_COMPARISON.map((col, idx) => (
              <div
                key={col.type}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
                  idx === 2
                    ? 'bg-[#071124] text-white border-[#0047AB]'
                    : 'bg-white text-[#071124] border-slate-200/90'
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md mb-4 ${
                      idx === 2 ? 'bg-[#00C896]/20 text-[#00C896]' : 'bg-blue-50 text-[#0047AB]'
                    }`}
                  >
                    Typical Timeline: {col.timeline}
                  </span>
                  <h3 className={`text-lg font-extrabold mb-2 ${idx === 2 ? 'text-white' : 'text-[#071124]'}`}>
                    {col.type}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-4 ${idx === 2 ? 'text-slate-300' : 'text-slate-600'}`}>
                    {col.purpose}
                  </p>
                  <p className={`text-xs leading-relaxed mb-6 ${idx === 2 ? 'text-slate-400' : 'text-slate-500'}`}>
                    <strong className={idx === 2 ? 'text-white' : 'text-[#071124]'}>Common examples:</strong>{' '}
                    {col.examples}
                  </p>
                </div>
                <Link
                  href={col.link.href}
                  className={`inline-flex items-center gap-1.5 text-xs font-bold hover:underline ${
                    idx === 2 ? 'text-[#00C896]' : 'text-[#0047AB]'
                  }`}
                >
                  <span>{col.link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          {/* Honest Off-the-Shelf Advice */}
          <div className="mt-6 rounded-xl bg-blue-50/80 border border-blue-200/80 p-5 text-xs sm:text-sm text-blue-950">
            <strong className="font-bold">Candid Engineering Advice:</strong> If standard accounting or basic CRM
            workflows in <strong>QuickBooks, Zoho, or Odoo</strong> cover 90% of your workflow cleanly, we will tell you
            upfront and help integrate them with M-Pesa or KRA eTIMS rather than pitching an unnecessary custom build.
          </div>
        </div>
      </section>

      {/* 3. Operational Bottlenecks Solved */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Business Problems Addressed
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Operational Bottlenecks Custom Software Solves
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOTTLENECKS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#FAFBFD] border border-slate-200/90 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-[#071124] mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.detail}</p>
                </div>
                {item.link && (
                  <Link href={item.link.href} className="text-xs font-bold text-[#0047AB] hover:underline">
                    {item.link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Custom Business Systems We Engineer */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              System Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Custom Business Systems We Engineer in Kenya
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every category below is engineered from first principles around your business rules, approval hierarchies,
              and reporting requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SYSTEM_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-[#0047AB]/40 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#0047AB] mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#071124] mb-2">{cat.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">{cat.desc}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-3 border-t border-slate-100">
                    {cat.links.map((lnk) => (
                      <Link
                        key={lnk.href}
                        href={lnk.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0047AB] hover:underline"
                      >
                        <span>{lnk.label}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Target Customer Segments + Integrations & Tech Stack */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                  Who We Build For
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2">
                  Industries &amp; Organizations We Serve
                </h2>
              </div>
              <Link href="/industries" className="text-xs font-bold text-[#0047AB] hover:underline">
                Browse sector blueprints →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {TARGET_SEGMENTS.map((seg) => {
                const Icon = seg.icon;
                return (
                  <div key={seg.title} className="rounded-xl bg-[#FAFBFD] border border-slate-200/90 p-5">
                    <Icon className="w-5 h-5 text-[#0047AB] mb-3" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#071124] mb-1.5">{seg.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{seg.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#071124] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#00C896]">
                Architecture &amp; Rails
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Integrations &amp; Modern Technology Stack
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                We choose maintainable, widely supported technologies so your internal or future engineering team is
                never locked into exotic frameworks—connecting seamlessly with Kenyan payment, tax, and telecom rails.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold">
                <Link href="/tools/daraja-error-decoder" className="text-[#00C896] hover:underline">
                  Free Daraja Error Decoder →
                </Link>
                <Link href="/services/data-analytics-ai" className="text-slate-200 hover:text-white underline">
                  AI &amp; BI Dashboards →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                <h3 className="font-bold text-white uppercase tracking-wider mb-2.5">Local &amp; Enterprise Rails</h3>
                <ul className="space-y-2 text-slate-300">
                  <li>• Safaricom Daraja (STK Push, C2B, B2C)</li>
                  <li>• KRA eTIMS (OSCU &amp; VSCU APIs)</li>
                  <li>• Pesapal, Paystack &amp; Bank Host APIs</li>
                  <li>• Africa’s Talking SMS &amp; WhatsApp API</li>
                  <li>• QuickBooks, Odoo, Kobo &amp; DHIS2 sync</li>
                </ul>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-5">
                <h3 className="font-bold text-white uppercase tracking-wider mb-2.5">Core Engineering Stack</h3>
                <ul className="space-y-2 text-slate-300">
                  <li>• Web: Next.js, React, TypeScript</li>
                  <li>• Backend: Node.js, Python, Go, Laravel</li>
                  <li>• Mobile: Flutter &amp; React Native</li>
                  <li>• Data: PostgreSQL (ACID), Redis, SQLite</li>
                  <li>• Cloud: AWS, Cloudflare, Docker, CI/CD</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Engineering Process, Security & Ownership */}
      <section className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                Governance &amp; IP Protection
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2">
                Our Engineering Process, Security &amp; Code Ownership
              </h2>
            </div>
            <div className="flex gap-4 text-xs font-bold">
              <Link href="/about/how-we-work" className="text-[#0047AB] hover:underline">
                How We Work →
              </Link>
              <Link href="/about/security-and-compliance" className="text-[#0047AB] hover:underline">
                Security Posture →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {DELIVERY_PHASES.map((phase) => (
              <div key={phase.step} className="bg-white rounded-2xl border border-slate-200/90 p-5">
                <span className="inline-block font-mono text-xs font-bold text-[#0047AB] bg-blue-50 px-2 py-0.5 rounded mb-3">
                  PHASE {phase.step}
                </span>
                <h3 className="text-sm font-bold text-[#071124] mb-2">{phase.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl bg-white border border-slate-200/90 p-5 flex items-start gap-3.5">
              <Lock className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#071124] mb-1">100% Source-Code &amp; Cloud Ownership</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  All Git commits, database schemas, and AWS/cloud accounts reside under your company’s control from
                  milestone one.
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200/90 p-5 flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#071124] mb-1">Security &amp; Kenya ODPC Controls</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  TLS 1.3 encryption, parameterized SQL queries, least-privilege RBAC, immutable audit trails, and
                  mutual NDA executed before technical discovery.
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200/90 p-5 flex items-start gap-3.5">
              <Layers className="w-5 h-5 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-bold text-[#071124] mb-1">Zero Vendor Lock-In</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Clean documentation, API specs, and standard TypeScript/Python/PostgreSQL architecture ensure your
                  in-house developers can extend the system anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Delivered Software Case Studies */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
                Architectural Evidence
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2">
                Delivered Software Case Studies
              </h2>
            </div>
            <Link href="/case-studies" className="text-xs font-bold text-[#0047AB] hover:underline">
              Explore full case library →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.href}
                href={cs.href}
                onClick={() =>
                  trackEvent('portfolio_engagement', {
                    project: cs.title,
                    location: 'custom_software_kenya',
                  })
                }
                className="group rounded-2xl overflow-hidden bg-[#FAFBFD] border border-slate-200/90 hover:border-[#0047AB]/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={cs.image}
                      alt={cs.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                      {cs.sector}
                    </span>
                    <h3 className="text-base font-bold text-[#071124] mt-1.5 mb-2 group-hover:text-[#0047AB] transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{cs.summary}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 text-xs font-bold text-[#0047AB] inline-flex items-center gap-1">
                  <span>View case study</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Realistic Project Costing, Timelines & Support */}
      <section id="pricing" className="py-16 sm:py-20 bg-[#FAFBFD] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB]">
              Investment &amp; Engagement Models
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071124] tracking-[-0.025em] mt-2 mb-3">
              Project Costing, Timelines &amp; Ongoing Support
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Projects are contracted on clear milestone phases (typically 40% kickoff, 40% staging UAT sign-off, 20%
              production handover) so risk stays shared and predictable.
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
                        Most Common Phase-1 Track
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
                    href="/get-a-quote?service=custom-web"
                    className={`w-full text-center py-3 px-5 rounded-xl font-bold text-sm transition-colors ${
                      isPopular
                        ? 'bg-[#00C896] text-[#04101D] hover:bg-[#00B486]'
                        : 'bg-[#071124] text-white hover:bg-[#0047AB]'
                    }`}
                  >
                    Scope This Track
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl bg-white border border-slate-200/90 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
            <p>
              <strong className="text-[#071124]">Maintenance &amp; Post-Launch Support:</strong> Includes a 30-day
              production warranty after launch, with optional monthly SLA retainers for server monitoring, OS/security
              patching, and continuous feature sprints.
            </p>
            <div className="flex flex-wrap gap-4 shrink-0 text-xs font-bold">
              <Link href="/pricing" className="text-[#0047AB] hover:underline">
                All 2026 Pricing Guides →
              </Link>
              <Link href="/cost/sacco-core-banking-software-cost-sme" className="text-[#0047AB] hover:underline">
                SACCO Software Cost Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SSR-Visible FAQs */}
      <FaqAccordion
        heading="Frequently Asked Questions About Custom Software Development"
        faqs={faqEntries}
      />

      {/* 10. Technical Discovery CTA Band */}
      <section className="py-16 sm:py-20 bg-[#071124] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00C896] mb-3">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{BUSINESS_INFO.address.displayAddress}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Scope Your Custom Software Project With Our Engineers
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Book a 30-minute architecture call or send your requirements brief. We review workflows directly with senior
            engineers and reply within 1 business day—mutual NDA available before sharing internal data.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
            <Link
              href="/book-a-call"
              className="inline-flex items-center gap-2 bg-[#00C896] hover:bg-[#00B486] text-[#04101D] font-bold px-7 py-3.5 rounded-xl text-sm transition-colors"
            >
              <span>Book a 30-Min Architecture Call</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/get-a-quote?service=custom-web"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
            >
              <span>Request a Scoped Estimate</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', { location: 'custom_software_footer_cta', market: 'kenya' })
              }
              className="inline-flex items-center gap-2 border border-[#00C896]/40 text-[#00C896] hover:bg-[#00C896]/10 font-bold px-6 py-3.5 rounded-xl text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Nairobi Desk</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <a
              href={`tel:${BUSINESS_INFO.telephoneRaw}`}
              onClick={() => trackEvent('tel_click', { location: 'custom_software_footer_cta' })}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
              <span>{BUSINESS_INFO.telephone}</span>
            </a>
            <Link href="/locations/nairobi" className="hover:text-white underline underline-offset-4">
              Meet our Westlands, Nairobi Engineering Hub →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
