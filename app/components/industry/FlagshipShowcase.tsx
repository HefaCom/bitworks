'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Tv,
  CreditCard,
  HeartPulse,
  Building2,
  Truck,
  ShoppingBag,
  Briefcase,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface FlagshipShowcaseProps {
  region?: 'ke' | 'us' | 'uk';
}

interface FlagshipItem {
  slug: string;
  category: string;
  icon: React.ReactNode;
  accentColor: string;
  titles: {
    ke: string;
    us: string;
    uk: string;
  };
  subtitles: {
    ke: string;
    us: string;
    uk: string;
  };
  metrics: {
    ke: { value: string; label: string };
    us: { value: string; label: string };
    uk: { value: string; label: string };
  };
  techStack: string[];
  compliance: {
    ke: string;
    us: string;
    uk: string;
  };
}

const FLAGSHIPS: FlagshipItem[] = [
  {
    slug: 'fintech-payments',
    category: 'FINTECH & BANKING',
    icon: <CreditCard className="w-5 h-5" />,
    accentColor: 'from-emerald-600 to-teal-700',
    titles: {
      ke: 'FinTech, Payments & Core Banking Systems',
      us: 'FinTech, FedNow & High-Velocity Payment Rails',
      uk: 'FinTech, Open Banking & Faster Payments Rails',
    },
    subtitles: {
      ke: 'Zero balance drift double-entry ledgers, M-Pesa Daraja 3.0 STK push, SASRA regulatory reporting, and Pesalink bank settlement microservices.',
      us: 'Sub-100ms payment orchestration, Plaid bank linking, ACH and FedNow instant rail clearing with Stripe/tokenization vaulting.',
      uk: 'FCA-regulated payment orchestration, Open Banking (CMA9) AISP/PISP integrations, BACS and Faster Payments clearing microservices.',
    },
    metrics: {
      ke: { value: '10M+', label: 'Daily Transactions Processed' },
      us: { value: '99.999%', label: 'Transaction Ledger Uptime' },
      uk: { value: 'Sub-Sec', label: 'Faster Payments Settlement' },
    },
    techStack: ['Go / Fiber', 'PostgreSQL 16', 'Redis BullMQ', 'Docker / K8s'],
    compliance: {
      ke: 'SASRA & CBK Mandates',
      us: 'Hosted Tokenization & RBAC',
      uk: 'FCA & PRA Compliant',
    },
  },
  {
    slug: 'healthtech-telehealth',
    category: 'HEALTHTECH & CLINICAL',
    icon: <HeartPulse className="w-5 h-5" />,
    accentColor: 'from-rose-600 to-pink-700',
    titles: {
      ke: 'HealthTech, Clinical EHR & Telemedicine Systems',
      us: 'HIPAA-Compliant HealthTech & Clinical EHR Portals',
      uk: 'NHS-Interoperable HealthTech & Clinical EHR Portals',
    },
    subtitles: {
      ke: 'Multi-clinic electronic medical records (EMR), automated SHA/NHIF insurance claim verification, WebRTC consultations, and digital e-prescriptions.',
      us: 'HIPAA Omnibus-compliant telehealth platform, FHIR R4 interoperable clinical APIs, encrypted video consultations, and clearinghouse billing.',
      uk: 'CQC-compliant practice management with NHS GP Connect & Spine API integration, encrypted video consultations, and electronic prescriptions.',
    },
    metrics: {
      ke: { value: '65%', label: 'Faster Patient Intake' },
      us: { value: '100%', label: 'HIPAA Audit Compliance' },
      uk: { value: 'NHS Ready', label: 'GP Connect & Spine APIs' },
    },
    techStack: ['Next.js 15', 'NestJS Node', 'Encrypted PostgreSQL', 'WebRTC'],
    compliance: {
      ke: 'SHA / NHIF & ODPC Validated',
      us: 'HIPAA & FHIR R4 Standards',
      uk: 'CQC & NHS Data Security',
    },
  },
  {
    slug: 'logistics-supply-chain',
    category: 'LOGISTICS & SUPPLY CHAIN',
    icon: <Truck className="w-5 h-5" />,
    accentColor: 'from-blue-600 to-indigo-700',
    titles: {
      ke: 'Fleet Telematics, Freight & Supply Chain Platforms',
      us: 'Commercial Fleet Telematics & TMS Freight Platforms',
      uk: 'Haulage Telematics & UK/EU Freight TMS Platforms',
    },
    subtitles: {
      ke: 'Real-time GPS vehicle tracking, fuel sensor telemetry, automated driver dispatch, and East Africa Northern Corridor cross-border manifest clearance.',
      us: 'FMCSA ELD-compliant fleet dispatch platform with AI route optimization, load board automation, fuel card management, and 3PL tracking.',
      uk: 'DVSA-compliant fleet telematics, automated HMRC customs declarations (CDS), digital tachograph integration, and route optimization.',
    },
    metrics: {
      ke: { value: '98%', label: 'Fuel & Leakage Reduction' },
      us: { value: '24%', label: 'Route Mileage Saved' },
      uk: { value: '100%', label: 'Customs Pre-Clearance' },
    },
    techStack: ['Go Microservices', 'PostGIS', 'Kafka Streams', 'MQTT Broker'],
    compliance: {
      ke: 'KRA RECTS & EAC Transit',
      us: 'FMCSA & DOT Certified',
      uk: 'DVSA & HMRC CDS Integrated',
    },
  },
  {
    slug: 'real-estate-proptech',
    category: 'PROPTECH & REAL ESTATE',
    icon: <Building2 className="w-5 h-5" />,
    accentColor: 'from-purple-600 to-violet-700',
    titles: {
      ke: 'PropTech, Tenancy ERP & Estate Management',
      us: 'PropTech, MLS Syndication & Property Portals',
      uk: 'Estate Agency ERP & Lettings Automation Portals',
    },
    subtitles: {
      ke: 'Automated tenant rent collections via M-Pesa Paybill callbacks, automated utility sub-metering, landlord disbursement ledgers, and digital leases.',
      us: 'Direct MLS/IDX feed integration, tenant screening automation, ACH rent collection, digital lease execution, and automated maintenance dispatch.',
      uk: 'Direct Rightmove/Zoopla property syndication, automated Tenancy Deposit Scheme (TDS) verification, and Open Banking rent reconciliation.',
    },
    metrics: {
      ke: { value: '99.4%', label: 'On-Time Rent Collection' },
      us: { value: '100k+', label: 'Listings Synced in Real Time' },
      uk: { value: 'Zero', label: 'TDS Ledger Discrepancies' },
    },
    techStack: ['React', 'Node.js', 'PostgreSQL', 'AWS S3 CloudFront'],
    compliance: {
      ke: 'Rent Restriction Act Compliant',
      us: 'Fair Housing & FCRA Screened',
      uk: 'TDS & Tenant Fees Act 2019',
    },
  },
  {
    slug: 'media-entertainment',
    category: 'MEDIA & STREAMING',
    icon: <Tv className="w-5 h-5" />,
    accentColor: 'from-amber-600 to-red-600',
    titles: {
      ke: 'OTT Streaming, Live Media & Digital Rights',
      us: 'Sub-Second Live Video Streaming & OTT Platforms',
      uk: 'Broadcast OTT Streaming & DRM Media Platforms',
    },
    subtitles: {
      ke: 'Sub-second live streaming, mobile micropayments for pay-per-view match broadcasts, automated DRM, and low-bandwidth HLS video player engines.',
      us: 'Broadcast-grade live interactive streaming with WebRTC, automated SSAI dynamic ad insertion, multi-tier SVOD paywalls, and edge video distribution.',
      uk: 'High-availability OTT video streaming with multi-DRM security (Widevine/FairPlay), automated subtitle pipelines, and Ofcom broadcast compliance.',
    },
    metrics: {
      ke: { value: '< 1s', label: 'Glass-to-Glass Latency' },
      us: { value: 'Sub-50ms', label: 'Global Edge Ingest' },
      uk: { value: '4K HDR', label: 'Multi-DRM Content Delivery' },
    },
    techStack: ['WebRTC', 'FFmpeg / AWS MediaConvert', 'HLS/DASH', 'Next.js'],
    compliance: {
      ke: 'Media Council of Kenya',
      us: 'DMCA & MPAA Content Security',
      uk: 'Ofcom & UK GDPR Standard',
    },
  },
  {
    slug: 'e-commerce-retail',
    category: 'RETAIL & E-COMMERCE',
    icon: <ShoppingBag className="w-5 h-5" />,
    accentColor: 'from-teal-600 to-emerald-700',
    titles: {
      ke: 'Omnichannel Retail, POS & Marketplace Systems',
      us: 'Headless B2B & High-Volume Commerce Engines',
      uk: 'Omnichannel Commerce & Multi-Vendor Marketplaces',
    },
    subtitles: {
      ke: 'Unified inventory across retail branches, automated KRA eTIMS fiscalization, courier rider dispatch APIs, and instant M-Pesa Express checkout.',
      us: 'Headless commerce architectures with sub-80ms catalog search, multi-party marketplace payouts via Stripe Connect, and automated 3PL fulfillment.',
      uk: 'Omnichannel retail systems with automated VAT calculation, Royal Mail and DPD shipping integrations, and multi-currency checkout via Stripe UK.',
    },
    metrics: {
      ke: { value: '3.2x', label: 'Faster Mobile Checkout' },
      us: { value: 'Sub-80ms', label: 'Catalog Search Response' },
      uk: { value: '99.99%', label: 'Peak Traffic Availability' },
    },
    techStack: ['Next.js Commerce', 'Go Backend', 'PostgreSQL', 'Redis Cache'],
    compliance: {
      ke: 'KRA eTIMS Integrated',
      us: 'Hosted Stripe Checkout Hardened',
      uk: 'UK GDPR & PCI-DSS Compliant',
    },
  },
  {
    slug: 'professional-services',
    category: 'ENTERPRISE & LEGAL',
    icon: <Briefcase className="w-5 h-5" />,
    accentColor: 'from-slate-700 to-blue-900',
    titles: {
      ke: 'Professional Services & Practice ERP Systems',
      us: 'Enterprise Practice Management & Billing Portals',
      uk: 'Solicitors & Professional Practice ERP Portals',
    },
    subtitles: {
      ke: 'Judiciary e-Filing integration, automated client trust account ledgering, billable hours tracking, and encrypted document collaboration vaults.',
      us: 'IOLTA-compliant legal accounting, automated conflict-of-interest checking, billable hour timers, and secure enterprise client extranets.',
      uk: 'SRA-compliant solicitors practice software with automated client accounting audits, court calendaring, and secure client communication vaults.',
    },
    metrics: {
      ke: { value: '100%', label: 'Audit Trail Accuracy' },
      us: { value: '35%', label: 'Higher Billable Realization' },
      uk: { value: 'Zero', label: 'SRA Compliance Drift' },
    },
    techStack: ['Next.js', 'Python Django', 'PostgreSQL', 'Encrypted Vault'],
    compliance: {
      ke: 'LSK & Judiciary e-Filing',
      us: 'IOLTA Trust Accounting',
      uk: 'SRA Standards & Regulations',
    },
  },
];

export default function FlagshipShowcase({ region = 'ke' }: FlagshipShowcaseProps) {
  const getHref = (slug: string) => {
    if (region === 'us') return `/us/industries/${slug}`;
    if (region === 'uk') return `/uk/industries/${slug}`;
    return `/industries/${slug}`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
      {FLAGSHIPS.map((item) => {
        const title = item.titles[region];
        const subtitle = item.subtitles[region];
        const metric = item.metrics[region];
        const compliance = item.compliance[region];

        return (
          <Link
            key={item.slug}
            href={getHref(item.slug)}
            className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 hover:border-[#0047AB] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            {/* Top accent line */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accentColor} opacity-80 group-hover:opacity-100 transition-opacity`} />

            <div>
              {/* Category & Icon */}
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="text-[11px] font-extrabold tracking-wider text-[#0047AB] uppercase bg-blue-50/80 px-2.5 py-1 rounded-md border border-blue-100">
                  {item.category}
                </span>
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-700 group-hover:bg-[#0047AB] group-hover:text-white transition-colors">
                  {item.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-[#081836] mb-2.5 group-hover:text-[#0047AB] transition-colors leading-snug">
                {title}
              </h3>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 line-clamp-3">
                {subtitle}
              </p>

              {/* Tech Stack Chips */}
              <div className="mb-6">
                <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <Cpu className="w-3 h-3 text-[#0047AB]" />
                  <span>Architecture Core</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Meta & CTA */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between mb-3 text-xs">
                <div className="font-extrabold text-[#081836]">
                  <span className="text-[#0047AB]">{metric.value}</span>{' '}
                  <span className="text-[11px] font-semibold text-slate-500">{metric.label}</span>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-200">
                  {compliance}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-bold text-[#0047AB] pt-2">
                <span>View Production Blueprint</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

