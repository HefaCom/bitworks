import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';
import { getValidatedErrors, getErrorByProviderAndCode } from '@/lib/programmatic/loader';
import { buildMetadata, generateErrorSchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import { AlertCircle, Terminal, HelpCircle, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface Props {
  params: Promise<{ provider: string; code: string }>;
}

export async function generateStaticParams() {
  const errors = getValidatedErrors();
  return errors.map((e) => ({
    provider: e.providerId.toLowerCase(),
    code: e.errorCode,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { provider, code } = await params;
  const error = getErrorByProviderAndCode(provider, code);
  if (!error) return { title: 'Error Code Not Found | BitWorks' };

  return buildMetadata(
    error.title,
    error.metaDescription,
    `/errors/${provider}/${code}`,
    error.lastVerified
  );
}

export default async function ErrorCodeLeafPage({ params }: Props) {
  const { provider, code } = await params;
  const error = getErrorByProviderAndCode(provider, code);

  if (!error) {
    notFound();
  }

  const links = getInternalLinksForPage(error.slug, 'error');
  const schema = generateErrorSchema(error);

  const hireContext = {
    title: `${error.providerId.toUpperCase()} Error ${error.errorCode}`,
    category: 'Emergency API & Production Debugging',
    entityName: `${error.providerId.toUpperCase()} Error ${error.errorCode}`,
    defaultService: 'Automation & Integration',
    suggestedScope: `Immediate engineering diagnosis and permanent codebase remediation for ${error.providerId.toUpperCase()} Error ${error.errorCode} ("${error.literalString}").`,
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
          <Link href="/errors" className="hover:text-[#0047AB]">Error Reference</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold line-clamp-1">{error.h1}</span>
        </div>

        {/* Hero Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex flex-wrap gap-2 mb-4 items-center">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-red-100 text-red-800">
              Provider: {error.providerId.toUpperCase()}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-gray-100 text-gray-700">
              Code: {error.errorCode}
            </span>
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-bold ${
                error.retryable
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {error.retryable ? 'Auto-Retryable' : 'Do Not Loop (Terminal Exception)'}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
              Verified: {error.lastVerified}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4">
            {error.h1}
          </h1>

          <div className="p-4 bg-gray-900 text-gray-100 rounded-2xl font-mono text-xs sm:text-sm mb-6 border border-gray-800">
            <span className="text-gray-400 block text-xs mb-1">Literal Error String:</span>
            <code>&ldquo;{error.literalString}&rdquo;</code>
          </div>

          <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
            {error.meaning}
          </p>

          <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200 text-xs text-blue-900">
            <strong className="block font-bold mb-1">Backoff & Retry Strategy:</strong>
            <p>{error.backoffStrategy}</p>
          </div>
        </div>

        {/* Common Triggers & Resolution Steps */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <span>What Triggers This Exception?</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700 list-disc list-inside">
              {error.triggers.map((t, idx) => (
                <li key={idx} className="leading-relaxed">{t}</li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-gray-200 shadow-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Resolution Checklist</span>
            </h3>
            <ol className="space-y-2.5 text-xs sm:text-sm text-gray-700 list-decimal list-inside">
              {error.resolutionSteps.map((s, idx) => (
                <li key={idx} className="leading-relaxed">{s}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* Code Fix Snippet */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-4">
            <Terminal className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Recommended Code Fix</h2>
          </div>
          <div className="bg-gray-900 text-gray-100 p-6 rounded-2xl overflow-x-auto font-mono text-xs leading-relaxed border border-gray-800 shadow-inner">
            <pre>
              <code>{error.codeFixSnippet}</code>
            </pre>
          </div>
        </section>

        {/* Commonly Confused With */}
        {error.confusedWith && error.confusedWith.length > 0 && (
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Commonly Confused With</h3>
            <div className="flex flex-wrap gap-2">
              {error.confusedWith.map((c, i) => (
                <span key={i} className="px-3.5 py-1.5 bg-gray-100 text-gray-700 rounded-full text-xs font-mono font-semibold">
                  {c}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Technical Deep Dive rendered via MarkdownRenderer */}
        <section className="bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <MarkdownRenderer content={error.body} />
        </section>

        {/* Dynamic Contextual Hire Us Banner */}
        <HireCtaBanner
          context={hireContext}
          badge="Emergency On-Demand Support"
          tagline={`Are your production transactions dropping because of ${error.providerId.toUpperCase()} ${error.errorCode}? Our engineers jump in on-call to triage the root cause, patch failure modes, and secure payment flows.`}
        />

        {/* FAQ Section */}
        <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm mb-10">
          <div className="flex items-center space-x-2 mb-6">
            <HelpCircle className="w-6 h-6 text-[#0047AB]" />
            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {error.faq.map((f, idx) => (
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
