'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';

interface VerifiedCaseSummary {
  title: string;
  sector: string;
  summary: string;
  href: string;
  deliverables: string[];
}

const VERIFIED_SYSTEMS: VerifiedCaseSummary[] = [
  {
    title: 'Penta-O SACCO Core Portal',
    sector: 'FinTech & Cooperative Lending',
    summary:
      'Replaced manual contribution and loan paperwork with a role-based digital SACCO portal and member self-service mobile workflow.',
    href: '/portfolio/pentao-sacco',
    deliverables: ['React Native', '4-Tier RBAC', 'Member Ledger Sync'],
  },
  {
    title: 'HaoSwipe PropTech Mobile App',
    sector: 'Real Estate & PropTech',
    summary:
      'Built a mobile property discovery feed connecting agents and renters with fast listing search and integrated reservation workflows.',
    href: '/portfolio/haoswipe-real-estate',
    deliverables: ['React Native', 'Expo Router', 'M-Pesa Deposits'],
  },
  {
    title: 'MediConsult Booking & Triage',
    sector: 'Healthcare & Telehealth',
    summary:
      'Streamlined outpatient clinic scheduling, doctor availability calendars, SMS notifications, and payment check-ins.',
    href: '/portfolio/mediconsult',
    deliverables: ['Patient Scheduling', 'M-Pesa Billing', 'Role Isolation'],
  },
  {
    title: 'AgriTech Analytics Platform',
    sector: 'Agriculture & Data Systems',
    summary:
      'Consolidated agricultural field observations into structured analytics dashboards to track supply and harvest trends cleanly.',
    href: '/portfolio/agritech-analytics',
    deliverables: ['Data Pipelines', 'Analytics UI', 'Reporting'],
  },
];

/**
 * Replaces unverified stock-photo testimonials with verifiable shipped project summaries
 * and direct reference check paths.
 */
export default function Testimonials() {
  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0047AB]/10 text-[#0047AB] text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Verifiable Delivery Proof</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1C1C1C] mb-4">
            Selected Systems Shipped by BitWorks
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            Explore real client platforms across FinTech, PropTech, Healthcare, and AgriTech—or request direct client references during your discovery call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {VERIFIED_SYSTEMS.map((item) => (
            <div
              key={item.href}
              className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-[#0047AB]/40 transition-colors"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#0047AB] mb-2">
                  {item.sector}
                </div>
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">{item.summary}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0047AB] hover:text-[#003A8A]"
              >
                <span>Inspect Case Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/get-a-quote"
            className="bg-[#0047AB] text-white px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-[#003A8A] transition-colors shadow-sm inline-flex items-center gap-2"
          >
            <span>Request a Project Estimate</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="https://wa.me/254707615535?text=Hello%20BitWorks%2C%20please%20share%20verified%20client%20references"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white border border-slate-300 text-slate-800 px-6 py-3.5 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors inline-flex items-center gap-2"
          >
            <span>Request Client Reference Check</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
