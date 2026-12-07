import type { Metadata } from 'next';
import Link from 'next/link';
import { Terminal, ArrowRight, ShieldCheck, Activity, Sparkles } from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import ErrorsExplorer from '@/app/components/programmatic/ErrorsExplorer';
import { getValidatedErrors } from '@/lib/programmatic/loader';
import { getProviderMeta, toErrorDirectoryEntry } from '@/lib/programmatic/error-format';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  path: '/errors',
  title: 'Kenya Payment & Tax API Error Reference (420+ Codes) | BitWorks',
  description:
    'Search 420+ verified error codes across Safaricom M-Pesa Daraja, KRA eTIMS, Pesapal v3, Paystack, Flutterwave, Equity Jenga, and Africa’s Talking with TypeScript/Node recovery handlers.',
});

export default function ErrorsDirectoryPage() {
  const errors = getValidatedErrors().map(toErrorDirectoryEntry);
  const providers = Array.from(new Set(errors.map((e) => e.providerId)));

  const heroRightCard = (
    <DeviceStageFrame
      pathLabel="decoder.bitworks / instant-diagnostic"
      badge={`${errors.length} Verified Specs`}
    >
      <div className="space-y-5">
        <div className="pb-4 border-b border-white/[0.08] flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#00C896] block">
              Diagnostic Workbench
            </span>
            <h2 className="text-lg font-extrabold text-white mt-1 tracking-tight">
              Decode Safaricom Daraja, eTIMS &amp; Pesapal Payloads
            </h2>
          </div>
          <Activity className="w-5 h-5 text-[#E5A83B] shrink-0" aria-hidden="true" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Paste raw callback JSON (`ResultCode 1032`, `400.002.02`, `ERR_PESAPAL_1054`) into our
          interactive decoder to inspect HTTP classifications, backoff rules, and Node/Python handlers.
        </p>

        <div className="grid grid-cols-2 gap-2.5 text-xs font-mono">
          {providers.slice(0, 6).map((p) => {
            const count = errors.filter((e) => e.providerId === p).length;
            const meta = getProviderMeta(p);
            return (
              <div
                key={p}
                className="px-3 py-2 rounded-xl bg-[#040914] border border-white/[0.08] flex items-center justify-between gap-2"
              >
                <span className="text-slate-200 truncate">{meta.short}</span>
                <span className="text-[#E5A83B] font-bold">{count}</span>
              </div>
            );
          })}
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/tools/daraja-error-decoder"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#050B18] text-xs font-bold shadow-lg hover:brightness-105 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Launch Interactive Error Decoder</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <span className="text-[11px] font-mono text-slate-400 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
            <span>Zero Rate Limits</span>
          </span>
        </div>
      </div>
    </DeviceStageFrame>
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <Navigation />

      <StudioPageHero
        variant="obsidian"
        specCode="REFERENCE // 420+ CODES"
        breadcrumbs={[{ label: 'Error Reference' }]}
        eyebrow="East Africa Payment & Statutory Fault Catalog"
        eyebrowIcon={<Terminal className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title="Production API Error"
        accentWord="Reference Index"
        subtitle="Verified root-cause diagnostics, idempotent retry policies, and copy-ready TypeScript handlers for Safaricom Daraja, KRA eTIMS, Pesapal v3, Paystack, Flutterwave, and Equity Jenga."
        primaryCta={{ label: 'Fix Go-Live Errors (3–5 Days)', href: '/offers/daraja-go-live-support' }}
        secondaryCta={{ label: 'Open Interactive Decoder', href: '/tools/daraja-error-decoder' }}
        rightCard={heroRightCard}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <ErrorsExplorer initialErrors={errors} />
      </main>

      <Footer />
    </div>
  );
}
