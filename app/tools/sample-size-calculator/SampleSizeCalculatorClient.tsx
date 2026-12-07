'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calculator, ArrowRight, Info } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';
import { trackEvent } from '@/lib/analytics';

const Z_SCORES = {
  '90': 1.645,
  '95': 1.96,
  '99': 2.576,
} as const;

export default function SampleSizeCalculatorClient({ faqs }: { faqs: FaqEntry[] }) {
  const [confidence, setConfidence] = useState<'90' | '95' | '99'>('95');
  const [marginPct, setMarginPct] = useState<number>(5);
  const [prevalencePct, setPrevalencePct] = useState<number>(50);
  const [populationMode, setPopulationMode] = useState<'infinite' | 'finite'>('finite');
  const [populationN, setPopulationN] = useState<number>(8000);
  const [deff, setDeff] = useState<number>(1.5);
  const [nonResponsePct, setNonResponsePct] = useState<number>(10);

  const calc = useMemo(() => {
    const z = Z_SCORES[confidence];
    const e = Math.max(0.005, Math.min(0.25, marginPct / 100));
    const p = Math.max(0.01, Math.min(0.99, prevalencePct / 100));

    // Cochran infinite sample size n0 = (Z^2 * p * (1 - p)) / e^2
    const n0Raw = (z * z * p * (1 - p)) / (e * e);
    const n0 = Math.ceil(n0Raw);

    // Finite population adjustment n = n0 / (1 + (n0 - 1) / N)
    const nFiniteRaw =
      populationMode === 'finite' && populationN > 0
        ? n0Raw / (1 + (n0Raw - 1) / populationN)
        : n0Raw;
    const nFinite = Math.ceil(nFiniteRaw);

    // Design effect DEFF
    const afterDeff = Math.ceil(nFiniteRaw * deff);

    // Non-response attrition buffer: target = afterDeff / (1 - nonResponseRate)
    const bufferRate = Math.max(0, Math.min(0.5, nonResponsePct / 100));
    const finalSample = Math.ceil(afterDeff / (1 - bufferRate));

    return { z, e, p, n0, nFinite, afterDeff, finalSample };
  }, [confidence, marginPct, prevalencePct, populationMode, populationN, deff, nonResponsePct]);

  const handleDownloadMethodology = () => {
    const lines = [
      'SURVEY SAMPLING METHODOLOGY BRIEF (GRANT PROPOSAL & TOR ANNEX)',
      `Confidence Level: ${confidence}% (Z = ${calc.z})`,
      `Margin of Error (e): +/- ${marginPct}%`,
      `Expected Indicator Prevalence (p): ${prevalencePct}%`,
      `Target Universe (N): ${populationMode === 'finite' ? populationN.toLocaleString() : 'Infinite (>50,000)'}`,
      `Base Cochran Sample (n0): ${calc.n0}`,
      `Finite-Population Adjusted Sample: ${calc.nFinite}`,
      `Cluster Design Effect (DEFF = ${deff}): ${calc.afterDeff}`,
      `Non-Response Attrition Contingency (+${nonResponsePct}%): ${calc.finalSample} Target Interviews`,
      '',
      'Formula Summary:',
      'n0 = (Z^2 * p * (1 - p)) / e^2',
      'n_fpc = n0 / (1 + (n0 - 1) / N)',
      'n_final = ceil((n_fpc * DEFF) / (1 - non_response_rate))',
      '',
      'Prepared with BitWorks NGO & M&E Engineering Tools (https://www.bitworkske.com/ngo)',
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `survey-sample-methodology-${calc.finalSample}-respondents.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        breadcrumbs={[{ label: 'Tools', href: '/tools' }, { label: 'NGO Sample Size Calculator' }]}
        eyebrow="MEAL & Baseline Planning · Cochran + FPC + DEFF + Attrition"
        eyebrowIcon={<Calculator className="w-3.5 h-3.5 text-[#00C896]" />}
        title="Survey Sample Size Calculator for"
        accentWord="NGO & Research Programs"
        subtitle="Compute statistically defensible household and beneficiary survey counts incorporating Finite Population Correction, multi-stage cluster Design Effect (DEFF), and field non-response margins."
        primaryCta={{ label: 'Build Survey Collection Pipeline', href: '/offers/kobotoolbox-odk-custom-integration' }}
        secondaryCta={{ label: 'NGO & M&E Program Hub', href: '/ngo' }}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive Controls */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-xl font-extrabold text-[#071124]">Sampling Parameters</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Confidence Level</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['90', '95', '99'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setConfidence(lvl);
                        trackEvent('tool_calculation', { tool_name: 'sample_size_calculator', confidence: lvl });
                      }}
                      className={`py-2.5 rounded-xl text-xs font-extrabold border cursor-pointer transition-colors ${
                        confidence === lvl
                          ? 'bg-[#071124] text-white border-[#071124]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lvl}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="margin-err" className="block text-xs font-bold text-slate-700 mb-2">
                  Margin of Error (±%): {marginPct}%
                </label>
                <input
                  id="margin-err"
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={marginPct}
                  onChange={(e) => setMarginPct(Number(e.target.value))}
                  className="w-full accent-[#0047AB]"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>±1% strict</span>
                  <span>±5% standard</span>
                  <span>±10% rapid</span>
                </div>
              </div>

              <div>
                <label htmlFor="prev-pct" className="block text-xs font-bold text-slate-700 mb-2">
                  Expected Prevalence / Proportion (p): {prevalencePct}%
                </label>
                <input
                  id="prev-pct"
                  type="range"
                  min="5"
                  max="95"
                  step="5"
                  value={prevalencePct}
                  onChange={(e) => setPrevalencePct(Number(e.target.value))}
                  className="w-full accent-[#0047AB]"
                />
                <span className="text-[11px] text-slate-500">50% yields the maximum conservative sample size</span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Target Population Universe (N)</label>
                <div className="flex gap-2 mb-2">
                  <button
                    type="button"
                    onClick={() => setPopulationMode('finite')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      populationMode === 'finite' ? 'bg-[#071124] text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Known N
                  </button>
                  <button
                    type="button"
                    onClick={() => setPopulationMode('infinite')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      populationMode === 'infinite' ? 'bg-[#071124] text-white' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    Infinite (&gt;50k)
                  </button>
                </div>
                {populationMode === 'finite' && (
                  <input
                    type="number"
                    min="50"
                    max="10000000"
                    value={populationN || ''}
                    onChange={(e) => setPopulationN(Math.max(10, Number(e.target.value)))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold"
                  />
                )}
              </div>

              <div>
                <label htmlFor="deff-input" className="block text-xs font-bold text-slate-700 mb-2">
                  Cluster Design Effect (DEFF): {deff.toFixed(1)}×
                </label>
                <input
                  id="deff-input"
                  type="range"
                  min="1.0"
                  max="2.5"
                  step="0.1"
                  value={deff}
                  onChange={(e) => setDeff(Number(e.target.value))}
                  className="w-full accent-[#0047AB]"
                />
                <span className="text-[11px] text-slate-500">1.0× SRS · 1.5–2.0× county cluster surveys</span>
              </div>

              <div>
                <label htmlFor="nonresp-input" className="block text-xs font-bold text-slate-700 mb-2">
                  Non-Response Buffer: +{nonResponsePct}%
                </label>
                <input
                  id="nonresp-input"
                  type="range"
                  min="0"
                  max="25"
                  step="5"
                  value={nonResponsePct}
                  onChange={(e) => setNonResponsePct(Number(e.target.value))}
                  className="w-full accent-[#0047AB]"
                />
                <span className="text-[11px] text-slate-500">Accounts for absent households or spoiled interviews</span>
              </div>
            </div>
          </div>

          {/* Output Breakdown */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#040914] text-white p-6 sm:p-8 border border-white/[0.12] shadow-xl space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00C896]">
                Recommended Field Sample
              </span>
              <div>
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  {calc.finalSample.toLocaleString()}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Target Households / Respondents to Approach
                </p>
              </div>

              <div className="divide-y divide-white/[0.08] border-t border-white/[0.08] text-xs sm:text-sm">
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">1. Base Cochran Sample (n₀)</span>
                  <span className="font-mono font-bold text-white">{calc.n0.toLocaleString()}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">2. Finite Population Corrected (n)</span>
                  <span className="font-mono font-bold text-white">{calc.nFinite.toLocaleString()}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">3. Adjusted for Cluster DEFF ({deff.toFixed(1)}×)</span>
                  <span className="font-mono font-bold text-[#00C896]">{calc.afterDeff.toLocaleString()}</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-slate-400">4. Plus {nonResponsePct}% Attrition Contingency</span>
                  <span className="font-mono font-extrabold text-[#E5A83B]">{calc.finalSample.toLocaleString()}</span>
                </div>
              </div>

              <Link
                href="/offers/kobotoolbox-odk-custom-integration"
                className="w-full py-3 px-5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
              >
                <span>Deploy Kobo / ODK Collection Pipeline</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        <LeadMagnetEmailGate
          title="Export Copy-Paste Survey Methodology & Formulas for Your Grant Proposal"
          subtitle="Generate a clean methodology justification block summarizing your Z-score, FPC adjustment, DEFF multiplier, and non-response contingency."
          buttonLabel="Download Methodology"
          sourcePage="/tools/sample-size-calculator"
          segment="ngo_me"
          resourceLabel="ngo_sample_size_methodology"
          onUnlock={handleDownloadMethodology}
        />

        {/* Mathematical Reference Guide */}
        <article className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-2xl font-extrabold text-[#071124]">
            Cochran Sampling Formulas, DEFF & Worked County Household Example
          </h2>
          <p>
            Single-proportion indicator surveys use Cochran’s formula{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">n₀ = Z² · p(1 − p) / e²</code>.
            When sampling from a capped beneficiary roster of size <code className="font-mono text-xs">N</code> (for
            example, 8,000 registered relief recipients across Turkana Central), the Finite Population Correction adjusts
            precision down cleanly via{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-xs">n = n₀ / (1 + (n₀ − 1) / N)</code>.
          </p>
          <p>
            Generic web calculators stop there—which routinely causes under-powered NGO baselines because rural household
            assessments sample clusters (villages or wards) rather than isolated individuals randomly scattered across a
            nation. Multiplying by a realistic cluster Design Effect (<code className="font-mono text-xs">DEFF 1.5–2.0</code>)
            and dividing by <code className="font-mono text-xs">(1 − non_response_rate)</code> brings your enumerator quota
            straight in line with institutional USAID/FCDO evaluation standards.
          </p>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" />
            <span>
              Evaluating two-wave RCT difference-in-differences? Consult a biostatistician for two-proportion power
              calculations alongside{' '}
              <Link href="/tools/ngo-data-readiness-assessment" className="text-[#0047AB] font-bold underline">
                our NGO Data Readiness Assessment
              </Link>
              .
            </span>
          </div>
        </article>
      </main>

      <FaqAccordion faqs={faqs} />
      <Footer />
    </div>
  );
}
