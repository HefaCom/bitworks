import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, GitBranch, Terminal } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion from '@/app/components/studio/FaqAccordion';
import InteractiveSequenceStepper from '@/app/components/studio/InteractiveSequenceStepper';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: '/about/how-we-work',
  title: 'How We Build Software: Process & Timelines | BitWorks',
  description:
    'See BitWorks’ step-by-step engineering workflow from scoping and prototypes to weekly demos, automated QA testing, IP handover, and retainers.',
});

const STAGES = [
  {
    step: '01',
    title: 'Architecture & Milestone Scoping',
    window: 'Day 1–3',
    detail: 'Map user roles, API dependencies (Daraja, eTIMS, Kobo), data schema, and fixed milestone deliverables before billing starts.',
  },
  {
    step: '02',
    title: 'Repository Setup & Wireframe Sign-Off',
    window: 'Week 1',
    detail: 'Create client-owned GitHub/GitLab repo, CI pipeline, staging URL, and interactive UI flows for rapid stakeholder confirmation.',
  },
  {
    step: '03',
    title: 'Weekly Live Staging Sprints',
    window: 'Every Friday',
    detail: 'Ship tested features directly to live staging with async Loom walkthroughs or live 20-minute demos—no 90-day black-box silence.',
  },
  {
    step: '04',
    title: 'UAT, Security Audit & Clean Handover',
    window: 'Final Week',
    detail: 'Execute User Acceptance Testing, OWASP/RBAC verification, documentation transfer, and 40/40/20 production launch sign-off.',
  },
];

const TRACKS = [
  {
    name: '14-Day Fixed Integration Sprint',
    fit: 'Daraja STK Push, Paybill reconciliation, or eTIMS readiness sprints.',
    billing: 'Fixed package · 50% start / 50% live UAT',
    href: '/offers/mpesa-stk-push-14-days',
  },
  {
    name: 'Custom Web / Mobile Milestone Build',
    fit: 'SaaS MVPs, SACCO platforms, property apps, or Hybrid Web+Mobile.',
    billing: '40% kickoff / 40% beta staging / 20% launch',
    href: '/pricing',
  },
  {
    name: '30-Day NGO & M&E Inception',
    fit: 'KoboToolbox / ODK pipelines, beneficiary registries & donor dashboards.',
    billing: 'Grant-aligned phases & institutional LPOs',
    href: '/ngo',
  },
  {
    name: 'US / UK Dedicated Staff Augmentation',
    fit: 'Senior React, Node, Python & Flutter engineers inside your Slack/Jira.',
    billing: 'Monthly USD / GBP retainer · 2-week notice',
    href: '/pricing/hire-developers-usd',
  },
];

const HOW_FAQS = [
  {
    q: 'Do we see working software every week or only at the end of the contract?',
    a: 'Every project deploys to an isolated live staging URL from week one with weekly Friday walkthroughs so you verify progress continuously.',
  },
  {
    q: 'Does BitWorks push code straight into our company GitHub or GitLab repository?',
    a: 'Yes. We prefer working directly inside your organization’s repositories, cloud accounts, and issue trackers so IP custody is clean from day one.',
  },
  {
    q: 'How are unexpected feature requests handled during a fixed-price sprint?',
    a: 'Minor adjustments trade evenly within sprint backlog; net-new modules are priced clearly as optional Phase 2 milestones without blocking your core launch.',
  },
  {
    q: 'What happens during User Acceptance Testing (UAT) before final invoice payment?',
    a: 'Your team runs scripted test scenarios against real edge cases (payment failures, permission boundaries, mobile views) before signing off the final 20% milestone.',
  },
  {
    q: 'Do you provide onboarding documentation and admin training for our internal team?',
    a: 'Yes. Every delivery includes architecture diagrams, environment setup runbooks, Loom walkthroughs, and live team handover training.',
  },
];

export default function HowWeWorkPage() {
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.bitworkske.com' },
      { '@type': 'ListItem', position: 2, name: 'About', item: 'https://www.bitworkske.com/about' },
      { '@type': 'ListItem', position: 3, name: 'How We Work', item: 'https://www.bitworkske.com/about/how-we-work' },
    ],
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How BitWorks Scopes and Ships Custom Software',
    step: STAGES.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.title,
      text: s.detail,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOW_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const stepperStages = STAGES.map((s) => ({
    phase: `${s.step} // ${s.window}`,
    title: s.title,
    detail: s.detail,
    deliverable: `Weekly live staging deployment + client-owned Git repository milestone (${s.window})`,
  }));

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navigation />

      <StudioPageHero
        variant="obsidian"
        specCode="WORKFLOW // STAGES 01–04"
        breadcrumbs={[{ label: 'About', href: '/about' }, { label: 'How We Work' }]}
        eyebrow="Predictable Software Governance"
        eyebrowIcon={<GitBranch className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="How we build software:"
        accentWord="sprints, staging & clean handover"
        subtitle="Weekly staging builds, transparent PR reviews, and zero lock-in custody across fixed Kenyan sprints, NGO programs, and embedded US/UK squads."
        primaryCta={{ label: 'Book Process Walkthrough', href: '/book-a-call' }}
        secondaryCta={{ label: 'Calculate Project Quote', href: '/get-a-quote' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">
        {/* Interactive Stage Explorer */}
        <InteractiveSequenceStepper
          eyebrow="Execution Cadence"
          heading="From Written Blueprint to Audited Launch"
          steps={stepperStages}
        />

        {/* Engagement Tracks inside DeviceStageFrame */}
        <DeviceStageFrame pathLabel="engagement.tracks / governance" badge="4 Contracting Models">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Match contract governance to your roadmap
                </h2>
              </div>
              <Link href="/about/security-and-compliance" className="text-xs font-mono font-bold text-[#00C896] hover:underline">
                Review Security Controls →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border border-white/[0.08] rounded-xl overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.08] bg-white/[0.02]">
              {TRACKS.map((t, idx) => (
                <Link
                  key={t.name}
                  href={t.href}
                  className="p-6 hover:bg-white/[0.05] transition-colors flex flex-col justify-between gap-4 group border-b border-white/[0.08]"
                >
                  <div>
                    <span className="text-[11px] font-mono text-[#00C896]">TRACK {String(idx + 1).padStart(2, '0')}</span>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#00C896] transition-colors mt-1">
                      {t.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5">{t.fit}</p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.08] text-xs font-mono text-slate-300">
                    <span>{t.billing}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </DeviceStageFrame>

        {/* Sprint Definition of Done Ledger */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 rounded-2xl overflow-hidden bg-white divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#0047AB] mb-2">
              <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Definition of Done</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#071124] tracking-tight">
              Every production release clears 4 gates
            </h2>
          </div>
          <div className="lg:col-span-7 divide-y divide-slate-200">
            {[
              'TypeScript strict checks & automated lint/CI workflows pass clean',
              'Role-based authorization & parameterized DB queries audited',
              'Live staging UAT sign-off + rollback path documented before deploy',
              'Architecture README, env guide & admin training walkthrough delivered',
            ].map((item, idx) => (
              <div key={item} className="p-4 sm:px-7 flex items-center gap-3.5">
                <span className="text-[11px] font-mono font-bold text-slate-400">{String(idx + 1).padStart(2, '0')}</span>
                <Check className="w-4 h-4 text-[#00C896] shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FaqAccordion faqs={HOW_FAQS} />
      <Footer />
    </div>
  );
}
