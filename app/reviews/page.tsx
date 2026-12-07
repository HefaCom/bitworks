import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ExternalLink, ShieldCheck, Check, PhoneCall } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import SectionHeader from '@/app/components/studio/SectionHeader';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import { buildPageMetadata } from '@/lib/seo';
import { BUSINESS_INFO } from '@/lib/business-info';
import { projects } from '@/app/data/projects';

export const metadata: Metadata = buildPageMetadata({
  path: '/reviews',
  title: 'BitWorks Client Reviews & Verified Outcomes | Nairobi',
  description:
    'Verified client outcomes, real shipped software case studies, and reference verification channels for BitWorks engineering in Nairobi, Kenya.',
});

const REVIEWS_FAQS = [
  {
    q: 'Can BitWorks provide direct contact details for past client reference checks?',
    a: 'Yes. For active RFP evaluations, enterprise US/UK retainers, and donor procurement reviews, we arrange private reference calls or email introductions with clients who have opted into confidential due-diligence verification.',
  },
  {
    q: 'Do you publish NGO or donor client names publicly without written consent?',
    a: 'No. We operate a strict consent-first policy. Humanitarian, health, and financial partners appear publicly only after formal written sign-off, while anonymized architectures are shared privately under NDA.',
  },
  {
    q: 'How can existing BitWorks clients submit an independent public review?',
    a: 'Clients can leave feedback directly on our verified Google Business Profile or request our project sign-off review link following production launch handover.',
  },
  {
    q: 'What happens if a sprint milestone misses agreed acceptance criteria?',
    a: 'Milestone payments (40 / 40 / 20) tie directly to live staging acceptance tests. Any defect against the signed scope spec is remediated before milestone invoicing proceeds.',
  },
  {
    q: 'Where can we inspect real shipped software rather than marketing quotes?',
    a: 'Explore our interactive architecture case studies directly inside the BitWorks portfolio—covering SACCO core banking (Penta-O), PropTech (HaoSwipe), and clinic booking (MediConsult).',
  },
];

export default function ReviewsPage() {
  const flagshipCases = projects.slice(0, 4);
  const gbpUrl = BUSINESS_INFO.socialProfiles.googleBusinessProfile;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'Reviews & Outcomes', item: 'https://www.bitworkske.com/reviews' },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'BitWorks Client Reviews & Verified Outcomes',
    url: 'https://www.bitworkske.com/reviews',
    description: 'Verified shipped project outcomes and due-diligence reference options for BitWorks in Nairobi.',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: REVIEWS_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />

      <StudioPageHero
        variant="porcelain"
        specCode="DUE DILIGENCE // OUTCOMES"
        breadcrumbs={[{ label: 'Reviews & Outcomes' }]}
        eyebrow="Transparent Delivery Due Diligence"
        eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />}
        title="Verified engineering outcomes,"
        accentWord="zero synthetic claims"
        subtitle="Rather than publishing unverified star widgets or anonymous avatars, we share inspectable production systems and offer live private reference calls upon request."
        primaryCta={{ label: 'Book Discovery Call', href: '/book-a-call' }}
        secondaryCta={{ label: 'Request Private References', href: '/contact' }}
        rightCard={
          <DeviceStageFrame pathLabel="verification.policy / nda-calls" badge="Consent First">
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-white tracking-tight">Direct Client Reference Access</h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Evaluating BitWorks for an NGO RFP, SACCO rebuild, or US/UK remote squad? Ask our lead engineer to connect
                you directly with a past technical sponsor.
              </p>
              <div className="pt-3 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono">
                {gbpUrl ? (
                  <a
                    href={gbpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#00C896] font-bold hover:underline"
                  >
                    Google Business Profile <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link href="/about/team" className="text-[#00C896] font-bold hover:underline">
                    Verify Nairobi Studio &amp; Team →
                  </Link>
                )}
                <Link href="/ngo/capability-statement" className="text-slate-300 hover:text-white">
                  NGO Capability Statement →
                </Link>
              </div>
            </div>
          </DeviceStageFrame>
        }
      />

      {/* Delivered Systems Evidence Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            eyebrow="Inspectable Production Work"
            title="Recent shipped systems &amp; recorded outcomes"
            subtitle="Explore technical architecture, M-Pesa/API integrations, and delivery milestones across production deployments."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-2xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {flagshipCases.map((proj, idx) => (
              <div
                key={proj.id}
                className="p-6 sm:p-8 flex flex-col justify-between space-y-6 border-b border-slate-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px]">
                    <span className="font-bold text-[#0047AB] uppercase tracking-wider">
                      {String(idx + 1).padStart(2, '0')} // {proj.category}
                    </span>
                    <span className="text-slate-500">{proj.duration}</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-[#071124] mb-2 tracking-tight">{proj.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">{proj.description}</p>
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                    {proj.results.slice(0, 2).map((res) => (
                      <div key={res.description}>
                        <div className="text-lg sm:text-xl font-mono font-extrabold text-[#071124] tabular-nums">
                          {res.value}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{res.description}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500">{proj.client}</span>
                  <Link
                    href={`/portfolio/${proj.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0047AB] hover:underline"
                  >
                    <span>Inspect System</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Governance Ledger Band */}
          <DeviceStageFrame pathLabel="delivery.guarantees / 40-40-20" badge="Audit Ready">
            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/[0.08] rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
              <div className="p-5 space-y-2">
                <Check className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-white">Staging Sign-Off Before Final Billing</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  40/40/20 milestones require your sign-off on live staging UAT before production release.
                </p>
              </div>
              <div className="p-5 space-y-2">
                <ShieldCheck className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-white">100% Client Git &amp; Cloud Custody</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You own repositories, server accounts, and domain credentials directly from sprint one.
                </p>
              </div>
              <div className="p-5 space-y-2">
                <PhoneCall className="w-4 h-4 text-[#00C896]" aria-hidden="true" />
                <h3 className="text-sm font-bold text-white">Confidential RFP References</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Formal procurement teams speak directly with technical stakeholders upon NDA/RFP submission.
                </p>
              </div>
            </div>
          </DeviceStageFrame>
        </div>
      </section>

      <FaqAccordion faqs={REVIEWS_FAQS} />
      <Footer />
    </div>
  );
}
