import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Terminal,
  ArrowRight,
  ShieldAlert,
  RefreshCw,
  GitCompare,
} from 'lucide-react';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import StudioPageHero from '@/app/components/studio/StudioPageHero';
import DeviceStageFrame from '@/app/components/studio/DeviceStageFrame';
import SectionHeader from '@/app/components/studio/SectionHeader';
import FaqAccordion, { type FaqEntry } from '@/app/components/studio/FaqAccordion';
import { getValidatedErrors, getErrorByProviderAndCode } from '@/lib/programmatic/loader';
import { buildMetadata, generateErrorSchema } from '@/lib/programmatic/seo-metadata';
import { getInternalLinksForPage } from '@/lib/programmatic/internal-links';
import {
  cleanSyntheticVariantText,
  cleanErrorNarrative,
  getProviderMeta,
  extractErrorHeadlineParts,
  formatRetryPolicy,
  cleanMetaDescription,
} from '@/lib/programmatic/error-format';
import ErrorDetailInteractiveClient from '@/app/components/programmatic/ErrorDetailInteractiveClient';
import MarkdownRenderer from '@/app/components/programmatic/MarkdownRenderer';
import HireCtaBanner from '@/app/components/programmatic/HireCtaBanner';
import InternalLinkSlots from '@/app/components/programmatic/InternalLinkSlots';
import StickyHireCta from '@/app/components/programmatic/StickyHireCta';

interface Props {
  params: Promise<{ provider: string; code: string }>;
}

export async function generateStaticParams() {
  const errors = getValidatedErrors();
  return errors.map((err) => ({
    provider: err.providerId,
    code: err.errorCode,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { provider, code } = await params;
  const error = getErrorByProviderAndCode(provider, code);
  if (!error) return { title: 'Error Reference Not Found | BitWorks' };

  const { titlePrefix, titleAccent } = extractErrorHeadlineParts(error);

  return buildMetadata(
    `${titlePrefix} ${titleAccent} | BitWorks`,
    cleanMetaDescription(error),
    `/errors/${error.providerId}/${error.errorCode}`,
    error.lastVerified
  );
}

export default async function ErrorDetailPage({ params }: Props) {
  const { provider, code } = await params;
  const error = getErrorByProviderAndCode(provider, code);

  if (!error) {
    notFound();
  }

  const providerMeta = getProviderMeta(error.providerId);
  const { titlePrefix, titleAccent } = extractErrorHeadlineParts(error);
  const cleanedMeaning = cleanSyntheticVariantText(error.meaning);
  const cleanedTriggers = error.triggers.map(cleanSyntheticVariantText);
  const cleanedResolutionSteps = error.resolutionSteps.map(cleanSyntheticVariantText);
  const cleanedCodeFix = cleanSyntheticVariantText(error.codeFixSnippet);
  const cleanedBody = cleanErrorNarrative(error.body, error.retryable);
  const retryPolicy = formatRetryPolicy(error);

  const sanitizedForSchema = {
    ...error,
    h1: `${titlePrefix} ${titleAccent}`,
    meaning: cleanedMeaning,
    faq: error.faq.map((f) => ({
      question: cleanSyntheticVariantText(f.question),
      answer: cleanErrorNarrative(f.answer, error.retryable),
    })),
  };

  const jsonLd = generateErrorSchema(sanitizedForSchema);

  const cleanedInternalLinks = getInternalLinksForPage(error.slug, 'error').map((lnk) => ({
    ...lnk,
    anchorText: cleanSyntheticVariantText(lnk.anchorText),
    relationshipContext: cleanSyntheticVariantText(lnk.relationshipContext),
  }));

  const confusedItems = (error.confusedWith || []).map((raw) => {
    const dashIdx = raw.indexOf('-');
    const cProv = dashIdx > 0 ? raw.slice(0, dashIdx) : '';
    const cCode = dashIdx > 0 ? raw.slice(dashIdx + 1) : raw;
    const matched = cProv && cCode ? getErrorByProviderAndCode(cProv, cCode) : undefined;
    if (matched) {
      const mMeta = getProviderMeta(matched.providerId);
      const mHead = extractErrorHeadlineParts(matched);
      return {
        raw,
        href: `/errors/${matched.providerId}/${matched.errorCode}`,
        codeLabel: `${mMeta.short} ${matched.errorCode}`,
        title: mHead.titleAccent,
        literal: matched.literalString,
      };
    }
    return {
      raw,
      href: `/errors?q=${encodeURIComponent(cCode || raw)}`,
      codeLabel: raw.toUpperCase(),
      title: 'Search related fault signatures in directory',
      literal: raw.toUpperCase(),
    };
  });

  const faqs: FaqEntry[] = [
    {
      q: `How do I fix ${providerMeta.short} Error ${error.errorCode} (${titleAccent})?`,
      a: `${cleanedMeaning} Follow the staging verification steps and install the handler pattern above before re-dispatching production requests.`,
    },
    ...error.faq.map((f) => ({
      q: cleanSyntheticVariantText(f.question),
      a: cleanErrorNarrative(f.answer, error.retryable),
    })),
  ];

  const hireContext = {
    title: `${titlePrefix} ${titleAccent}`,
    category: `${providerMeta.full} Integration`,
    entityName: `${providerMeta.short} ${error.errorCode}`,
    defaultService: 'daraja-go-live-support',
  };

  const heroRightCard = (
    <DeviceStageFrame
      pathLabel={`exception.trace / ${error.providerId}/${error.errorCode}`}
      badge={retryPolicy.badge}
    >
      <div className="space-y-5">
        <div className="pb-4 border-b border-white/[0.08]">
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 block">
            Literal Exception Signature
          </span>
          <div className="mt-2.5 flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#040914] border border-white/[0.1]">
            <code className="text-sm sm:text-base font-mono font-bold text-[#00C896] break-all">
              {error.literalString}
            </code>
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                retryPolicy.isRetryable ? 'bg-[#00C896]' : 'bg-[#E5A83B]'
              }`}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
              Gateway / Rail
            </span>
            <span className="text-white font-semibold mt-1 block">{providerMeta.full}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08]">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
              Failure Class
            </span>
            <span className="text-[#E5A83B] font-semibold mt-1 block">{retryPolicy.httpHint}</span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#040914] border border-white/[0.08] space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
            {retryPolicy.isRetryable ? (
              <RefreshCw className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
            ) : (
              <ShieldAlert className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
            )}
            <span>Retry &amp; Circuit Policy</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{retryPolicy.guidance}</p>
        </div>

        <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <Link
            href={`/errors?provider=${encodeURIComponent(error.providerId)}`}
            className="text-slate-300 hover:text-white inline-flex items-center gap-1 transition-colors"
          >
            <span>All {providerMeta.short} Codes</span>
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </Link>
          <span className="text-slate-500">Verified {error.lastVerified}</span>
        </div>
      </div>
    </DeviceStageFrame>
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />

      <StudioPageHero
        variant="obsidian"
        specCode={`FAULT // ${error.providerId.toUpperCase()} ${error.errorCode}`}
        breadcrumbs={[
          { label: 'Error Reference', href: '/errors' },
          { label: providerMeta.short, href: `/errors?provider=${encodeURIComponent(error.providerId)}` },
          { label: `Code ${error.errorCode}` },
        ]}
        eyebrow={`${providerMeta.full} · ${retryPolicy.badge}`}
        eyebrowIcon={<Terminal className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />}
        title={titlePrefix}
        accentWord={titleAccent}
        subtitle={cleanedMeaning}
        primaryCta={{ label: 'Fix Go-Live Errors (3–5 Days)', href: '/offers/daraja-go-live-support' }}
        secondaryCta={{ label: 'Open Interactive Decoder', href: '/tools/daraja-error-decoder' }}
        rightCard={heroRightCard}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        <ErrorDetailInteractiveClient
          providerShort={providerMeta.short}
          providerId={error.providerId}
          errorCode={error.errorCode}
          literalString={error.literalString}
          isRetryable={retryPolicy.isRetryable}
          httpHint={retryPolicy.httpHint}
          codeFixSnippet={cleanedCodeFix}
          triggers={cleanedTriggers}
          resolutionSteps={cleanedResolutionSteps}
          retrySteps={retryPolicy.steps}
        />

        {cleanedBody && (
          <section className="space-y-6">
            <SectionHeader
              eyebrow="Deep Technical Context"
              title="Gateway Protocol & Production Architecture"
              subtitle={`Verified engineering diagnostics and webhook idempotency safeguards for ${providerMeta.full}.`}
            />
            <article className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-sm">
              <MarkdownRenderer content={cleanedBody} />
            </article>
          </section>
        )}

        {confusedItems.length > 0 && (
          <section className="space-y-6">
            <SectionHeader
              eyebrow="Diagnostic Disambiguation"
              title="Commonly Confused Sibling Errors"
              subtitle="Verify callback payload signatures carefully so related error codes are routed to the right handler."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {confusedItems.map((item) => (
                <Link
                  key={item.raw}
                  href={item.href}
                  className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#0047AB]/50 hover:bg-[#F5F8FC] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#0047AB] uppercase tracking-wider">
                        <GitCompare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.codeLabel}</span>
                      </span>
                      <code className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#050C1B] text-[#00C896]">
                        {item.literal}
                      </code>
                    </div>
                    <h3 className="text-sm font-bold text-[#071124] group-hover:text-[#0047AB] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="text-xs font-semibold text-[#0047AB] inline-flex items-center gap-1">
                    <span>Inspect Exception Spec</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        <HireCtaBanner
          context={hireContext}
          badge="Need Immediate Debugging?"
          tagline={`Eliminate ${providerMeta.short} ${error.errorCode} drops and Go-Live callback failures. Our Nairobi engineers audit, patch, and stress-test your production payment gateway in 3–5 business days.`}
        />

        <InternalLinkSlots links={cleanedInternalLinks} />
      </main>

      <FaqAccordion faqs={faqs} />
      <StickyHireCta context={hireContext} />
      <Footer />
    </div>
  );
}
