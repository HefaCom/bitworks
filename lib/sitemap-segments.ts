import type { MetadataRoute } from 'next';
import { canonicalServices } from '@/lib/services-data';
import { PRODUCTIZED_OFFERS } from '@/lib/offers-data';
import { PRICING_SUBPAGES } from '@/lib/pricing-subpages-data';
import { SOLUTIONS_DATA } from '@/lib/solutions-data';
import { COMPARISON_GUIDES } from '@/lib/compare-guides-data';
import { FLAGSHIP_CASE_STUDIES } from '@/lib/case-studies-data';
import { EAST_AFRICA_LOCATIONS } from '@/lib/locations-data';
import { getAllInternationalSquadSlugs } from '@/lib/international-squads-data';
import { cities } from '@/app/data/cities';
import { blogPosts } from '@/app/blog/data';
import { projects } from '@/app/data/projects';
import {
  getValidatedPlaybooks,
  getValidatedErrors,
  getValidatedComparisons,
  getValidatedCostPages,
  getValidatedComplianceGuides,
  getValidatedGlossaryTerms,
  getValidatedIndustrySolutions,
} from '@/lib/programmatic/loader';
import { getHireDeveloperSlugs } from '@/app/data/hire-developers/registry';
import { getCustomLandingSlugs, getUsUkEligibleSlugs } from '@/app/data/custom-landings/registry';
import { getAllBusinessSlugs } from '@/app/data/businessLandings';
import sitemapDatesData from '@/lib/sitemap-dates.json';

export const SITEMAP_SEGMENTS = [
  'core',
  'services-offers',
  'us-uk',
  'portfolio',
  'tools',
  'guides-blog',
  'ngo-me',
  'programmatic',
] as const;

export type SitemapSegmentId = (typeof SITEMAP_SEGMENTS)[number];

const BASE_URL = 'https://www.bitworkske.com';
const FALLBACK_DATE = '2026-12-07T00:00:00Z';
const sitemapDates = sitemapDatesData as Record<string, string>;

function resolveLastMod(pathName: string, overrideDate?: string): string {
  const raw = overrideDate || sitemapDates[pathName] || FALLBACK_DATE;
  const parsed = new Date(raw);
  return isNaN(parsed.getTime()) ? FALLBACK_DATE : parsed.toISOString();
}

function dedupeEntries(entries: { url: string; lastModified: string }[]): MetadataRoute.Sitemap {
  const seen = new Set<string>();
  const clean: MetadataRoute.Sitemap = [];
  for (const item of entries) {
    if (!seen.has(item.url)) {
      seen.add(item.url);
      clean.push({
        url: item.url,
        lastModified: item.lastModified,
      });
    }
  }
  return clean;
}

export function getSitemapSegmentUrls(segmentId: SitemapSegmentId): MetadataRoute.Sitemap {
  switch (segmentId) {
    case 'core': {
      const staticPaths = [
        '/',
        '/about',
        '/about/team',
        '/about/how-we-work',
        '/about/security-and-compliance',
        '/reviews',
        '/free-technical-audit',
        '/pricing',
        '/get-a-quote',
        '/book-a-call',
        '/contact',
        '/locations',
        '/industries',
      ];
      const items = [
        ...staticPaths.map((p) => ({
          url: p === '/' ? BASE_URL : `${BASE_URL}${p}`,
          lastModified: resolveLastMod(p),
        })),
        ...EAST_AFRICA_LOCATIONS.map((loc) => ({
          url: `${BASE_URL}/locations/${loc.slug}`,
          lastModified: resolveLastMod(`/locations/${loc.slug}`),
        })),
      ];
      return dedupeEntries(items);
    }

    case 'services-offers': {
      const kenyaFlagshipSlugs = [
        'mpesa-integration-kenya',
        'custom-software-development-kenya',
        'mobile-app-development-kenya',
        'website-development-kenya',
      ];
      const serviceIds = [
        ...canonicalServices.map((s) => s.id),
        ...kenyaFlagshipSlugs,
      ];
      const nonNgoOffers = PRODUCTIZED_OFFERS.filter((o) => o.segment !== 'NGO & M&E');
      const nonNgoSolutions = SOLUTIONS_DATA.filter((s) => s.segment !== 'NGO & M&E');
      const commercialPricing = PRICING_SUBPAGES.filter((p) => p.slug !== 'me-system' && p.slug !== 'hire-developers-usd');
      const businessSlugs = getAllBusinessSlugs();

      const items = [
        { url: `${BASE_URL}/services`, lastModified: resolveLastMod('/services') },
        { url: `${BASE_URL}/offers`, lastModified: resolveLastMod('/offers') },
        { url: `${BASE_URL}/solutions`, lastModified: resolveLastMod('/solutions') },
        { url: `${BASE_URL}/website-design`, lastModified: resolveLastMod('/website-design') },
        ...serviceIds.map((id) => ({
          url: `${BASE_URL}/services/${id}`,
          lastModified: resolveLastMod(`/services/${id}`),
        })),
        ...nonNgoOffers.map((o) => ({
          url: `${BASE_URL}/offers/${o.slug}`,
          lastModified: resolveLastMod(`/offers/${o.slug}`),
        })),
        ...nonNgoSolutions.map((s) => ({
          url: `${BASE_URL}/solutions/${s.slug}`,
          lastModified: resolveLastMod(`/solutions/${s.slug}`),
        })),
        ...commercialPricing.map((p) => ({
          url: `${BASE_URL}/pricing/${p.slug}`,
          lastModified: resolveLastMod(`/pricing/${p.slug}`),
        })),
        ...businessSlugs.map((slug) => ({
          url: `${BASE_URL}/website-design/${slug}`,
          lastModified: resolveLastMod(`/website-design/${slug}`),
        })),
      ];
      return dedupeEntries(items);
    }

    case 'us-uk': {
      const items: { url: string; lastModified: string }[] = [
        { url: `${BASE_URL}/us`, lastModified: resolveLastMod('/us') },
        { url: `${BASE_URL}/uk`, lastModified: resolveLastMod('/uk') },
        { url: `${BASE_URL}/us/services`, lastModified: resolveLastMod('/us/services') },
        { url: `${BASE_URL}/uk/services`, lastModified: resolveLastMod('/uk/services') },
        { url: `${BASE_URL}/us/industries`, lastModified: resolveLastMod('/industries') },
        { url: `${BASE_URL}/uk/industries`, lastModified: resolveLastMod('/industries') },
        { url: `${BASE_URL}/us/website-design`, lastModified: resolveLastMod('/us/website-design') },
        { url: `${BASE_URL}/uk/website-design`, lastModified: resolveLastMod('/uk/website-design') },
        { url: `${BASE_URL}/pricing/hire-developers-usd`, lastModified: resolveLastMod('/pricing/hire-developers-usd') },
      ];

      for (const slug of getAllInternationalSquadSlugs('us')) {
        items.push({ url: `${BASE_URL}/us/${slug}`, lastModified: resolveLastMod(`/us/${slug}`) });
      }
      for (const slug of getAllInternationalSquadSlugs('uk')) {
        items.push({ url: `${BASE_URL}/uk/${slug}`, lastModified: resolveLastMod(`/uk/${slug}`) });
      }

      for (const ind of getValidatedIndustrySolutions()) {
        items.push({ url: `${BASE_URL}/us/industries/${ind.slug}`, lastModified: resolveLastMod(`/us/industries/${ind.slug}`, ind.lastVerified) });
        items.push({ url: `${BASE_URL}/uk/industries/${ind.slug}`, lastModified: resolveLastMod(`/uk/industries/${ind.slug}`, ind.lastVerified) });
      }

      for (const slug of getAllBusinessSlugs()) {
        items.push({ url: `${BASE_URL}/us/website-design/${slug}`, lastModified: resolveLastMod(`/us/website-design/${slug}`) });
        items.push({ url: `${BASE_URL}/uk/website-design/${slug}`, lastModified: resolveLastMod(`/uk/website-design/${slug}`) });
      }

      const hireSlugs = getHireDeveloperSlugs();
      for (const slug of hireSlugs) {
        items.push({ url: `${BASE_URL}/us/${slug}`, lastModified: resolveLastMod(`/us/${slug}`) });
        items.push({ url: `${BASE_URL}/uk/${slug}`, lastModified: resolveLastMod(`/uk/${slug}`) });
      }

      for (const slug of getUsUkEligibleSlugs()) {
        items.push({ url: `${BASE_URL}/us/${slug}`, lastModified: resolveLastMod(`/us/${slug}`) });
        items.push({ url: `${BASE_URL}/uk/${slug}`, lastModified: resolveLastMod(`/uk/${slug}`) });
      }

      return dedupeEntries(items);
    }

    case 'portfolio': {
      const items = [
        { url: `${BASE_URL}/portfolio`, lastModified: resolveLastMod('/portfolio') },
        { url: `${BASE_URL}/case-studies`, lastModified: resolveLastMod('/case-studies') },
        ...FLAGSHIP_CASE_STUDIES.map((cs) => ({
          url: `${BASE_URL}/case-studies/${cs.slug}`,
          lastModified: resolveLastMod(`/case-studies/${cs.slug}`),
        })),
        ...projects.map((p) => ({
          url: `${BASE_URL}/portfolio/${p.id}`,
          lastModified: resolveLastMod(`/portfolio/${p.id}`),
        })),
      ];
      return dedupeEntries(items);
    }

    case 'tools': {
      const toolPaths = [
        '/tools',
        '/tools/mpesa-fee-calculator',
        '/tools/payroll-calculator',
        '/tools/daraja-error-decoder',
        '/tools/sample-size-calculator',
        '/tools/ngo-data-readiness-assessment',
        '/tools/etims-vat-calculator',
        '/tools/app-cost-estimator',
      ];
      return dedupeEntries(
        toolPaths.map((p) => ({
          url: `${BASE_URL}${p}`,
          lastModified: resolveLastMod(p),
        }))
      );
    }

    case 'guides-blog': {
      const items = [
        { url: `${BASE_URL}/blog`, lastModified: resolveLastMod('/blog') },
        { url: `${BASE_URL}/compare`, lastModified: resolveLastMod('/compare') },
        { url: `${BASE_URL}/resources/me-systems-buyers-guide`, lastModified: resolveLastMod('/resources/me-systems-buyers-guide') },
        ...COMPARISON_GUIDES.map((c) => ({
          url: `${BASE_URL}/compare/${c.slug}`,
          lastModified: resolveLastMod(`/compare/${c.slug}`, c.lastVerified),
        })),
        ...blogPosts.map((post) => ({
          url: `${BASE_URL}/blog/${post.slug}`,
          lastModified: resolveLastMod(`/blog/${post.slug}`, post.dateModified || post.publishDate || post.date),
        })),
      ];
      return dedupeEntries(items);
    }

    case 'ngo-me': {
      const ngoOffers = PRODUCTIZED_OFFERS.filter((o) => o.segment === 'NGO & M&E');
      const ngoSolutions = SOLUTIONS_DATA.filter((s) => s.segment === 'NGO & M&E');
      const items = [
        { url: `${BASE_URL}/ngo`, lastModified: resolveLastMod('/ngo') },
        { url: `${BASE_URL}/ngo/capability-statement`, lastModified: resolveLastMod('/ngo/capability-statement') },
        { url: `${BASE_URL}/ngo/procurement-and-registration`, lastModified: resolveLastMod('/ngo/procurement-and-registration') },
        { url: `${BASE_URL}/pricing/me-system`, lastModified: resolveLastMod('/pricing/me-system') },
        { url: `${BASE_URL}/tools/sample-size-calculator`, lastModified: resolveLastMod('/tools/sample-size-calculator') },
        { url: `${BASE_URL}/tools/ngo-data-readiness-assessment`, lastModified: resolveLastMod('/tools/ngo-data-readiness-assessment') },
        { url: `${BASE_URL}/resources/me-systems-buyers-guide`, lastModified: resolveLastMod('/resources/me-systems-buyers-guide') },
        ...ngoOffers.map((o) => ({
          url: `${BASE_URL}/offers/${o.slug}`,
          lastModified: resolveLastMod(`/offers/${o.slug}`),
        })),
        ...ngoSolutions.map((s) => ({
          url: `${BASE_URL}/solutions/${s.slug}`,
          lastModified: resolveLastMod(`/solutions/${s.slug}`),
        })),
      ];
      return dedupeEntries(items);
    }

    case 'programmatic': {
      const items: { url: string; lastModified: string }[] = [
        { url: `${BASE_URL}/build`, lastModified: resolveLastMod('/build') },
        { url: `${BASE_URL}/errors`, lastModified: resolveLastMod('/errors') },
        { url: `${BASE_URL}/cost`, lastModified: resolveLastMod('/cost') },
        { url: `${BASE_URL}/compliance`, lastModified: resolveLastMod('/compliance') },
        { url: `${BASE_URL}/glossary`, lastModified: resolveLastMod('/glossary') },
      ];

      for (const service of canonicalServices) {
        for (const city of cities) {
          items.push({
            url: `${BASE_URL}/${service.id}/${city.slug}`,
            lastModified: resolveLastMod(`/${service.id}/${city.slug}`),
          });
        }
      }

      for (const ind of getValidatedIndustrySolutions()) {
        items.push({ url: `${BASE_URL}/industries/${ind.slug}`, lastModified: resolveLastMod(`/industries/${ind.slug}`, ind.lastVerified) });
      }
      for (const p of getValidatedPlaybooks()) {
        items.push({ url: `${BASE_URL}/build/${p.railId}/${p.stackId}`, lastModified: resolveLastMod(`/build/${p.railId}/${p.stackId}`, p.lastVerified) });
      }
      for (const e of getValidatedErrors()) {
        items.push({ url: `${BASE_URL}/errors/${e.providerId}/${e.errorCode}`, lastModified: resolveLastMod(`/errors/${e.providerId}/${e.errorCode}`, e.lastVerified) });
      }
      for (const c of getValidatedComparisons()) {
        items.push({ url: `${BASE_URL}/compare/${c.category}/${c.slug}`, lastModified: resolveLastMod(`/compare/${c.category}/${c.slug}`, c.lastVerified) });
      }
      for (const c of getValidatedCostPages()) {
        items.push({ url: `${BASE_URL}/cost/${c.slug}`, lastModified: resolveLastMod(`/cost/${c.slug}`, c.lastVerified) });
      }
      for (const g of getValidatedComplianceGuides()) {
        items.push({ url: `${BASE_URL}/compliance/${g.slug}`, lastModified: resolveLastMod(`/compliance/${g.slug}`, g.lastVerified) });
      }
      for (const t of getValidatedGlossaryTerms()) {
        items.push({ url: `${BASE_URL}/glossary/${t.slug}`, lastModified: resolveLastMod(`/glossary/${t.slug}`, t.lastVerified) });
      }

      for (const slug of getHireDeveloperSlugs()) {
        items.push({ url: `${BASE_URL}/${slug}`, lastModified: resolveLastMod(`/${slug}`) });
      }
      for (const slug of getCustomLandingSlugs()) {
        items.push({ url: `${BASE_URL}/${slug}`, lastModified: resolveLastMod(`/${slug}`) });
      }

      return dedupeEntries(items);
    }
  }
}
