import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2, MapPin, Users } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import { buildPageMetadata } from '@/lib/seo';
import { BUSINESS_INFO } from '@/lib/business-info';

export const metadata: Metadata = buildPageMetadata({
  path: '/about/team',
  title: 'Meet the BitWorks Engineering Team | Nairobi',
  description:
    'Meet the engineers, architects, and delivery pods behind BitWorks in Westlands, Nairobi. Verified office governance, tech focus, and engagement structure.',
});

const TEAM_PODS = [
  {
    code: 'POD 01',
    title: 'Kenyan SME, Daraja & eTIMS Sprint Team',
    lead: 'Principal Full-Stack & Payment Systems Lead',
    stack: ['Next.js 15', 'Laravel / Node.js', 'Safaricom Daraja', 'KRA eTIMS'],
    description:
      'Delivers 14-day STK Push integrations, automated Paybill/Till ledgers, eTIMS VSCU invoicing pipelines, and local conversion websites from Nairobi.',
  },
  {
    code: 'POD 02',
    title: 'NGO & M&E Data Engineering Team',
    lead: 'Data Pipelines & Field Systems Architect',
    stack: ['KoboToolbox / ODK', 'PostgreSQL', 'Offline Mobile', 'Power BI / DHIS2'],
    description:
      'Builds offline-first beneficiary registries, field verification workflows, and donor grant reporting dashboards aligned with Kenya Data Protection Act obligations.',
  },
  {
    code: 'POD 03',
    title: 'US / UK Remote Squad Augmentation',
    lead: 'Delivery Lead & Senior Domain Engineers',
    stack: ['React / TypeScript', 'Python / Django', 'Flutter', 'AWS / CI/CD'],
    description:
      'Embeds directly inside partner Slack, GitHub, and Linear workflows with 6+ hours of daily London GMT overlap and 4+ hours of US East Coast overlap.',
  },
];

const TEAM_FAQS = [
  {
    q: 'Where is the BitWorks engineering office physically located?',
    a: `Our studio operates from ${BUSINESS_INFO.address.displayAddress}, with core hours 08:30–17:30 EAT Monday–Friday and Saturday morning availability.`,
  },
  {
    q: 'Do we work directly with the engineers building our product or only account managers?',
    a: 'You collaborate directly with the Principal Architect and full-stack engineers assigned to your repository in shared Slack channels, weekly demos, and GitHub pull requests.',
  },
  {
    q: 'Are BitWorks developers dedicated full-time team members or anonymous gig contractors?',
    a: 'Projects are staffed by core studio engineers led by senior architects from Nairobi—never auctioned off anonymously to unvetted marketplaces.',
  },
  {
    q: 'What time zones do your engineers overlap with for UK and US clients?',
    a: 'Nairobi (UTC+3) overlaps seamlessly with the full London workday (06:30–15:30 GMT / 07:30–16:30 BST) and US East Coast mornings (08:00–12:30 EST).',
  },
  {
    q: 'How can an NGO procurement team verify company leadership and registration?',
    a: 'Visit our NGO Capability & Procurement Portal (/ngo/procurement-and-registration) or request our compliance bundle during scoping.',
  },
];

export default function TeamPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.bitworkske.com/about' },
      { '@type': 'ListItem', position: 3, name: 'Engineering Team', item: 'https://www.bitworkske.com/about/team' },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TEAM_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode="STUDIO // WESTLANDS HQ"
        breadcrumbs={[{ label: 'About', href: '/about' }, { label: 'Team & Pods' }]}
        eyebrow="Nairobi Studio Structure"
        eyebrowIcon={<Users className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Meet the engineering team"
        accentWord="shipping your software"
        subtitle="Specialized Nairobi engineering pods built around payment rails, offline M&E pipelines, and remote product development—zero hidden outsourcing chains."
        primaryCta={{ label: 'Book Intro Call With Our Lead', href: '/book-a-call' }}
        secondaryCta={{ label: 'View Shipped Portfolio', href: '/portfolio' }}
        rightCard={
          <DeviceStageFrame pathLabel="entity.verify / nairobi-hq" badge="Direct Studio">
            <div className="space-y-3 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#00C896] pb-2 border-b border-white/[0.08]">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Entity &amp; Office Verification</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Operating Name</span>
                <strong className="text-white">{BUSINESS_INFO.legalName}</strong>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Studio Location</span>
                <span className="inline-flex items-center gap-1.5 text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-[#00C896] shrink-0" aria-hidden="true" />
                  {BUSINESS_INFO.address.streetAddress}, {BUSINESS_INFO.address.addressLocality}, Kenya
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] font-mono">Direct Engineering Desk</span>
                <span className="font-mono text-xs text-slate-300">
                  {BUSINESS_INFO.telephoneFormatted} · {BUSINESS_INFO.email}
                </span>
              </div>
            </div>
          </DeviceStageFrame>
        }
      />

      {/* Delivery Pod Architecture */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="How Delivery Pods Are Staffed"
            title="Three domain-aligned engineering groups"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {TEAM_PODS.map((pod) => (
              <div key={pod.code} className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-[11px] font-mono font-bold text-[#0047AB]">{pod.code}</span>
                  <h3 className="text-xl font-extrabold text-[#071124] mt-1.5 mb-1 tracking-tight">{pod.title}</h3>
                  <div className="text-xs font-mono font-semibold text-emerald-700 mb-3">{pod.lead}</div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pod.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200">
                  {pod.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded border border-slate-200 bg-[#F8FAFC] text-[11px] font-mono text-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <DeviceStageFrame pathLabel="governance.links / evaluate" badge="Due Diligence">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  Evaluate governance, security controls &amp; pod rates
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Inspect how weekly staging, source custody, and USD/GBP retainer billing operate cleanly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/about/how-we-work"
                  className="px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-xs font-semibold text-white transition-colors"
                >
                  Process &amp; Sprints →
                </Link>
                <Link
                  href="/about/security-and-compliance"
                  className="px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-xs font-semibold text-white transition-colors"
                >
                  Security Controls →
                </Link>
                <Link
                  href="/pricing/hire-developers-usd"
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] hover:brightness-105 text-[#040914] text-xs font-bold inline-flex items-center gap-1 shadow-[0_10px_28px_-8px_rgba(229,168,59,0.4)] transition-all"
                >
                  USD/GBP Pod Rates <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </DeviceStageFrame>
        </div>
      </section>

      <FaqAccordion faqs={TEAM_FAQS} />
      <Footer />
    </div>
  );
}
