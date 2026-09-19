import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import {
  getValidatedPlaybooks,
  getPlaybookByRailAndStack,
  getValidatedRails,
  getValidatedStacks,
} from '@/lib/programmatic/loader';
import { buildMetadata, generatePlaybookSchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { Code2, Terminal, AlertTriangle, CheckCircle2, FileCode, HelpCircle } from 'lucide-react';

interface Props {
  params: Promise<{ rail: string; stack: string }>;
}

export async function generateStaticParams() {
  const playbooks = getValidatedPlaybooks();
  return playbooks.map((p) => ({
    rail: p.railId,
    stack: p.stackId,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { rail, stack } = await params;
  const playbook = getPlaybookByRailAndStack(rail, stack);
  if (!playbook) return { title: 'Playbook Not Found | BitWorks' };

  return buildMetadata(
    playbook.title,
    playbook.metaDescription,
    `/build/${rail}/${stack}`,
    playbook.lastVerified
  );
}

export default async function PlaybookLeafPage({ params }: Props) {
  const { rail, stack } = await params;
  const playbook = getPlaybookByRailAndStack(rail, stack);

  if (!playbook) {
    notFound();
  }

  const rails = getValidatedRails();
  const stacks = getValidatedStacks();
  const railData = rails.find((r) => r.id === playbook.railId);
  const stackData = stacks.find((s) => s.id === playbook.stackId);

  const links = getInternalLinksForPage(playbook.slug, 'playbook');
  const schema = generatePlaybookSchema(playbook);

  const hireContext = {
    title: `${railData?.name || playbook.railId} in ${stackData?.name || playbook.stackId}`,
    category: 'Payment API & Stack Integration',
    entityName: `${railData?.name || playbook.railId} (${stackData?.name || playbook.stackId})`,
    defaultService: 'Web & Mobile Development',
    suggestedScope: `Integrate ${railData?.name || playbook.railId} into a ${stackData?.name || playbook.stackId} production architecture with asynchronous webhook processing and reconciliation.`,
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navigation />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <div className="text-xs text-gray-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-[#0047AB]">Home</Link>
          <span>/</span>
          <Link href="/build" className="hover:text-[#0047AB]">Integration Playbooks</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{playbook.h1}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-[#0047AB]">
              Rail: {railData?.name.split('(')[0].trim() || playbook.railId}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              Stack: {stackData?.name.split('(')[0].trim() || playbook.stackId}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {playbook.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
            {playbook.h1}
          </h1>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
            {playbook.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono bg-gray-50 p-4 rounded-2xl border border-gray-200">
            <div>
              <strong className="text-gray-900 block font-sans font-bold mb-1">Sandbox URL:</strong>
              <span className="text-gray-600 truncate block">{railData?.sandboxUrl}</span>
            </div>
            <div>
              <strong className="text-gray-900 block font-sans font-bold mb-1">Production URL:</strong>
              <span className="text-gray-600 truncate block">{railData?.productionUrl}</span>
            </div>
          </div>
        </div>

        {/* Sandbox Step-by-Step */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <Terminal className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Step-by-Step Sandbox Setup</h2>
          </div>
          <ol className="space-y-4">
            {playbook.sandboxSteps.map((step, idx) => (
              <li key={idx} className="flex items-start space-x-3 text-sm text-gray-700">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-[#0047AB] font-bold text-xs flex items-center justify-center mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Working Tested Code Sample */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <FileCode className="w-6 h-6 text-emerald-600" />
              <h2 className="text-2xl font-bold text-gray-900">Tested Implementation Code</h2>
            </div>
            <span className="text-xs font-mono bg-gray-100 px-3 py-1 rounded-full text-gray-600">
              {stackData?.language}
            </span>
          </div>

          <div className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto font-mono text-xs leading-relaxed border border-gray-800 shadow-inner">
            <pre>
              <code>{playbook.codeSnippet}</code>
            </pre>
          </div>
        </section>

        {/* Webhook & Callback Handler */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-4">
            <Code2 className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-bold text-gray-900">Asynchronous Webhook Callback Handler</h2>
          </div>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            Safaricom and payment gateways require rapid sub-2-second acknowledgments on webhook callbacks. Use this verified handler:
          </p>
          <div className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto font-mono text-xs leading-relaxed border border-gray-800 shadow-inner">
            <pre>
              <code>{playbook.webhookHandlerCode}</code>
            </pre>
          </div>
        </section>

        {/* Top Failure Modes & Fixes */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <AlertTriangle className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold text-gray-900">Top Failure Modes & How to Fix Them</h2>
          </div>

          <div className="space-y-4">
            {playbook.failureModes.map((fm, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-amber-50/40 border border-amber-200/60">
                <div className="font-bold text-amber-900 text-base mb-1">
                  {idx + 1}. {fm.issue}
                </div>
                <div className="text-xs text-gray-700 mb-2">
                  <strong className="text-gray-900">Root Cause:</strong> {fm.cause}
                </div>
                <div className="text-xs text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200 font-mono">
                  <strong>Fix:</strong> {fm.fix}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Substantive Technical Explanation rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={playbook.body} />
        </section>

        {/* Dynamic Contextual Hire Us Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Production Integration Engineering"
          tagline={`Need this payment pipeline deployed into your production codebase with zero downtime? Our Nairobi engineers deliver complete, tested ${stackData?.name || 'framework'} integration with guaranteed SLAs.`}
        />

        {/* Frequently Asked Questions */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <HelpCircle className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {playbook.faq.map((f, idx) => (
              <div key={idx} className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-gray-900 text-sm mb-2">{f.question}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mandatory 6-Slot Internal Link Module */}
        <InternalLinkSlots links={links} />
      </main>

      <StickyHireCta context={hireContext} />
      <Footer />
    </div>
  );
}
