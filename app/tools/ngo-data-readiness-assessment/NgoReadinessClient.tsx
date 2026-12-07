'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';
import { trackEvent } from '@/lib/analytics';

interface QuizQuestion {
  id: string;
  pillar: string;
  prompt: string;
  options: { label: string; score: number }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    pillar: 'Offline Field Capture',
    prompt: 'How do your field officers capture survey data in rural or ASAL wards?',
    options: [
      { label: 'Paper forms keyed later into Excel', score: 2 },
      { label: 'KoboCollect / ODK Collect offline Android forms', score: 8 },
      { label: 'Encrypted offline sync w/ handset UUID deduplication', score: 10 },
    ],
  },
  {
    id: 'q2',
    pillar: 'Indicator & Donor Automation',
    prompt: 'How long does consolidating quarterly USAID/FCDO Indicator Tracking Tables take?',
    options: [
      { label: 'Over 1 week merging partner spreadsheets manually', score: 2 },
      { label: '2–4 days fixing OData / Power BI CSV formulas', score: 6 },
      { label: 'Real-time SQL/ITT dashboard ready on demand', score: 10 },
    ],
  },
  {
    id: 'q3',
    pillar: 'Beneficiary Deduplication',
    prompt: 'How do you catch repeat household enrollments across sub-partners?',
    options: [
      { label: 'Spot-checking Excel names visually', score: 1 },
      { label: 'Basic National ID / phone duplicate Excel filter', score: 5 },
      { label: 'Automated salted ID/phone & phonetic fuzzy queue', score: 10 },
    ],
  },
  {
    id: 'q4',
    pillar: 'M-Pesa CVA Reconciliation',
    prompt: 'If running cash transfers, how are M-Pesa B2C payouts reconciled to beneficiaries?',
    options: [
      { label: 'Manual M-Pesa portal CSV matching / Not applicable', score: 4 },
      { label: 'Single approver bulk portal upload + Excel log', score: 6 },
      { label: 'Dual Maker-Checker API w/ auto ConversationID acquittal', score: 10 },
    ],
  },
  {
    id: 'q5',
    pillar: 'DQA Lineage & Audit Trail',
    prompt: 'Can auditors drill down from a quarterly KPI figure directly to raw field records?',
    options: [
      { label: 'No—manual Excel edits overwrite historical numbers', score: 1 },
      { label: 'Partial folder archives of weekly CSV snapshots', score: 6 },
      { label: 'Full immutable audit log of approvals & timestamps', score: 10 },
    ],
  },
  {
    id: 'q6',
    pillar: 'Kenya ODPC Data Protection & Sustainability',
    prompt: 'Where is beneficiary PII stored & who controls permissions after grant closeout?',
    options: [
      { label: 'Personal Google Drives / emailed spreadsheets', score: 1 },
      { label: 'Paid USD SaaS portal expiring when grant ends', score: 5 },
      { label: 'NGO-owned cloud VPC w/ role isolation & ODPC consent flags', score: 10 },
    ],
  },
];

export default function NgoReadinessClient({ faqs }: { faqs: FaqEntry[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({
    q1: 8,
    q2: 2,
    q3: 5,
    q4: 4,
    q5: 6,
    q6: 5,
  });

  const result = useMemo(() => {
    const raw = Object.values(answers).reduce((sum, v) => sum + v, 0);
    const max = QUESTIONS.length * 10;
    const score = Math.round((raw / max) * 100);

    let band = 'Transitional — High Manual Overhead';
    let bandColor = 'text-[#E5A83B]';
    let recommendation = {
      title: 'Start with a 5-Day NGO Data Quality Audit or Kobo-to-SQL Pipeline',
      href: '/offers/ngo-data-quality-audit',
      cta: 'Explore 5-Day DQA Readiness Audit',
    };

    if (score < 48) {
      band = 'Spreadsheet Fragile — Immediate DQA & ODPC Exposure';
      bandColor = 'text-rose-400';
      recommendation = {
        title: 'Priority: Lock ODPC Isolation & Launch a Clean 30-Day Core M&E System',
        href: '/offers/me-system-in-30-days',
        cta: 'See 30-Day M&E System Sprint',
      };
    } else if (score >= 78) {
      band = 'Audit-Ready — Strong Operational Governance';
      bandColor = 'text-[#00C896]';
      recommendation = {
        title: 'Strong baseline! Stay lean on Kobo/SQL or connect M-Pesa CVA / DHIS2 sync cleanly.',
        href: '/offers/kobotoolbox-odk-custom-integration',
        cta: 'Explore Pipeline Enhancements',
      };
    }

    return { score, band, bandColor, recommendation };
  }, [answers]);

  const handleSelect = (qId: string, val: number) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    trackEvent('tool_calculation', {
      tool_name: 'ngo_data_readiness_assessment',
      question: qId,
      score: Object.values(next).reduce((a, b) => a + b, 0),
    });
  };

  const handleDownloadScorecard = () => {
    const summary = [
      'BITWORKS NGO M&E DATA READINESS SCORECARD',
      `Overall Score: ${result.score}/100 (${result.band})`,
      '',
      ...QUESTIONS.map((q) => `- ${q.pillar}: ${(answers[q.id] || 0) * 10}%`),
      '',
      `Recommended Action: ${result.recommendation.title}`,
      'Run full review with BitWorks: https://www.bitworkske.com/ngo/capability-statement',
    ].join('\n');

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ngo-data-readiness-scorecard-${result.score}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        breadcrumbs={[{ label: 'NGOs & M&E', href: '/ngo' }, { label: 'NGO Data Readiness Assessment' }]}
        eyebrow="5-Minute Interactive Diagnostic · No Email Required to View Score"
        eyebrowIcon={<ShieldCheck className="w-3.5 h-3.5 text-[#00C896]" />}
        title="NGO M&E Data & Compliance"
        accentWord="Readiness Assessment"
        subtitle="Audit your organization’s current M&E pipeline across offline ASAL capture, donor DQA lineage, duplicate prevention, M-Pesa CVA reconciliation, and Kenya ODPC security."
        primaryCta={{ label: 'Book 15-Min Score Review', href: '/book-a-call?segment=ngo_me' }}
        secondaryCta={{ label: 'NGO Capability Statement', href: '/ngo/capability-statement' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Questions */}
          <div className="lg:col-span-7 space-y-5">
            {QUESTIONS.map((q, idx) => (
              <div key={q.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#0047AB]">
                    Pillar 0{idx + 1} · {q.pillar}
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#071124]">{q.prompt}</h2>
                <div className="grid grid-cols-1 gap-2 pt-1">
                  {q.options.map((opt) => {
                    const active = answers[q.id] === opt.score;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelect(q.id, opt.score)}
                        className={`text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                          active
                            ? 'bg-[#071124] text-white border-[#071124] font-bold'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <CheckCircle2 className="w-4 h-4 text-[#00C896] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Instant Score Output (Ungated!) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#040914] text-white p-6 sm:p-8 border border-white/[0.12] shadow-xl space-y-6 sticky top-24">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Live Diagnostic Score
                </span>
                <div className="flex items-baseline gap-2 mt-2">
                  <span className="text-5xl font-extrabold text-white">{result.score}</span>
                  <span className="text-lg font-bold text-slate-400">/ 100</span>
                </div>
                <div className={`text-sm font-extrabold mt-2 ${result.bandColor}`}>{result.band}</div>
              </div>

              <div className="space-y-2.5 border-t border-white/[0.1] pt-4 text-xs">
                {QUESTIONS.map((q) => {
                  const pct = (answers[q.id] || 0) * 10;
                  return (
                    <div key={q.id}>
                      <div className="flex justify-between text-slate-300 mb-1">
                        <span>{q.pillar}</span>
                        <span className="font-mono font-bold">{pct}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/[0.1] rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            pct < 50 ? 'bg-rose-400' : pct < 80 ? 'bg-[#E5A83B]' : 'bg-[#00C896]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-white/[0.06] border border-white/[0.1] p-4 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#E5A83B]">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Recommended Next Step</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{result.recommendation.title}</p>
                <Link
                  href={result.recommendation.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#00C896] hover:underline pt-1"
                >
                  <span>{result.recommendation.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <LeadMagnetEmailGate
          title="Download Shareable Executive Readiness Scorecard"
          subtitle="Export your pillar-by-pillar maturity score and tailored DQA/ODPC risk breakdown to circulate with your Program Director or Grant Committee."
          buttonLabel="Export Scorecard"
          sourcePage="/tools/ngo-data-readiness-assessment"
          segment="ngo_me"
          resourceLabel="ngo_readiness_scorecard"
          onUnlock={handleDownloadScorecard}
        />
      </main>

      <FaqAccordion faqs={faqs} />
      <Footer />
    </div>
  );
}
