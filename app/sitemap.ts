import { MetadataRoute } from 'next';
import { canonicalServices } from '../lib/services-data';
import { cities } from './data/cities';
import { blogPosts } from './blog/data';
import {
  getValidatedPlaybooks,
  getValidatedErrors,
  getValidatedComparisons,
  getValidatedCostPages,
  getValidatedComplianceGuides,
  getValidatedGlossaryTerms,
  getValidatedIndustrySolutions,
} from '../lib/programmatic/loader';
import { getHireDeveloperSlugs } from './data/hire-developers/registry';
import { getCustomLandingSlugs, getUsUkEligibleSlugs } from './data/custom-landings/registry';
import { getAllBusinessSlugs } from './data/businessLandings';
import sitemapDatesData from '../lib/sitemap-dates.json';

const sitemapDates = sitemapDatesData as Record<string, string>;

function getPathLastMod(pathName: string, fallback = '2026-09-21T12:00:00Z'): Date {
  const d = sitemapDates[pathName] || fallback;
  return new Date(d);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.bitworkske.com';

  // 1. Core static pages & Programmatic Hubs
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: getPathLastMod('/'), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: getPathLastMod('/about'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: getPathLastMod('/services'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: getPathLastMod('/portfolio'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: getPathLastMod('/blog'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: getPathLastMod('/contact'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tools`, lastModified: getPathLastMod('/tools'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/tools/mpesa-fee-calculator`, lastModified: getPathLastMod('/tools/mpesa-fee-calculator'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tools/payroll-calculator`, lastModified: getPathLastMod('/tools/payroll-calculator'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tools/daraja-error-decoder`, lastModified: getPathLastMod('/tools/daraja-error-decoder'), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/build`, lastModified: getPathLastMod('/build'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/errors`, lastModified: getPathLastMod('/errors'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/compare`, lastModified: getPathLastMod('/compare'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/cost`, lastModified: getPathLastMod('/cost'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/compliance`, lastModified: getPathLastMod('/compliance'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/glossary`, lastModified: getPathLastMod('/glossary'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/industries`, lastModified: getPathLastMod('/industries'), changeFrequency: 'weekly', priority: 0.85 },
  ];

  // 2. Canonical service pages (under /services/<slug>)
  const servicePages: MetadataRoute.Sitemap = canonicalServices.map((service) => ({
    url: `${baseUrl}/services/${service.id}`,
    lastModified: getPathLastMod(`/services/${service.id}`),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // 3. Surviving 4 City x Service pages (4 cities x canonical services)
  const cityPages: MetadataRoute.Sitemap = [];
  for (const service of canonicalServices) {
    for (const city of cities) {
      cityPages.push({
        url: `${baseUrl}/${service.id}/${city.slug}`,
        lastModified: getPathLastMod(`/${service.id}/${city.slug}`),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  // 4. Regional landing pages (/us, /uk)
  const geoPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/us`, lastModified: getPathLastMod('/us'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/uk`, lastModified: getPathLastMod('/uk'), changeFrequency: 'monthly', priority: 0.8 },
  ];

  // 5. Tier 3: Integration Playbooks
  const playbookPages: MetadataRoute.Sitemap = getValidatedPlaybooks().map((p) => ({
    url: `${baseUrl}/build/${p.railId}/${p.stackId}`,
    lastModified: new Date(p.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 6. Tier 4: Error Codes
  const errorPages: MetadataRoute.Sitemap = getValidatedErrors().map((e) => ({
    url: `${baseUrl}/errors/${e.providerId}/${e.errorCode}`,
    lastModified: new Date(e.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 7. Tier 5: Comparisons
  const comparisonPages: MetadataRoute.Sitemap = getValidatedComparisons().map((c) => ({
    url: `${baseUrl}/compare/${c.category}/${c.slug}`,
    lastModified: new Date(c.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 8. Tier 6: Cost Data
  const costDatasetPages: MetadataRoute.Sitemap = getValidatedCostPages().map((c) => ({
    url: `${baseUrl}/cost/${c.slug}`,
    lastModified: new Date(c.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 9. Tier 7: Compliance Guides
  const complianceGuidePages: MetadataRoute.Sitemap = getValidatedComplianceGuides().map((g) => ({
    url: `${baseUrl}/compliance/${g.slug}`,
    lastModified: new Date(g.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 10. Tier 8: Glossary Terms
  const glossaryTermPages: MetadataRoute.Sitemap = getValidatedGlossaryTerms().map((t) => ({
    url: `${baseUrl}/glossary/${t.slug}`,
    lastModified: new Date(t.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // 11. Tier 9: Industries
  const industryPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/us/industries`, lastModified: getPathLastMod('/industries'), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/uk/industries`, lastModified: getPathLastMod('/industries'), changeFrequency: 'weekly', priority: 0.85 },
  ];
  const validatedIndustries = getValidatedIndustrySolutions();
  for (const i of validatedIndustries) {
    industryPages.push({
      url: `${baseUrl}/industries/${i.slug}`,
      lastModified: new Date(i.lastVerified),
      changeFrequency: 'monthly',
      priority: 0.85,
    });
    industryPages.push({
      url: `${baseUrl}/us/industries/${i.slug}`,
      lastModified: new Date(i.lastVerified),
      changeFrequency: 'monthly',
      priority: 0.85,
    });
    industryPages.push({
      url: `${baseUrl}/uk/industries/${i.slug}`,
      lastModified: new Date(i.lastVerified),
      changeFrequency: 'monthly',
      priority: 0.85,
    });
  }

  // 12. Blog article pages
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified || post.publishDate || post.date),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // 13. Hire Developer & Programmatic Service Pages (Global, US, UK)
  const hireSlugs = getHireDeveloperSlugs();
  const hireDeveloperPages: MetadataRoute.Sitemap = [];
  for (const slug of hireSlugs) {
    // Global
    hireDeveloperPages.push({
      url: `${baseUrl}/${slug}`,
      lastModified: getPathLastMod(`/${slug}`),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
    // US
    hireDeveloperPages.push({
      url: `${baseUrl}/us/${slug}`,
      lastModified: getPathLastMod(`/us/${slug}`),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
    // UK
    hireDeveloperPages.push({
      url: `${baseUrl}/uk/${slug}`,
      lastModified: getPathLastMod(`/uk/${slug}`),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  }

  // 14. Custom Industry Landing Pages (Kenya/Global, US, UK)
  const customSlugs = getCustomLandingSlugs();
  const usUkEligible = new Set(getUsUkEligibleSlugs());
  const customLandingPages: MetadataRoute.Sitemap = [];
  for (const slug of customSlugs) {
    // Global / Kenya canonical
    customLandingPages.push({
      url: `${baseUrl}/${slug}`,
      lastModified: getPathLastMod(`/${slug}`),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
    // US & UK regional if eligible
    if (usUkEligible.has(slug)) {
      customLandingPages.push({
        url: `${baseUrl}/us/${slug}`,
        lastModified: getPathLastMod(`/us/${slug}`),
        changeFrequency: 'weekly',
        priority: 0.85,
      });
      customLandingPages.push({
        url: `${baseUrl}/uk/${slug}`,
        lastModified: getPathLastMod(`/uk/${slug}`),
        changeFrequency: 'weekly',
        priority: 0.85,
      });
    }
  }

  // 14. Dedicated Business Landing Pages (Kenya, US, UK)
  const businessSlugs = getAllBusinessSlugs();
  const businessLandingPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/website-design`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/us/website-design`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/uk/website-design`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
  ];

  for (const slug of businessSlugs) {
    businessLandingPages.push({
      url: `${baseUrl}/website-design/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
    businessLandingPages.push({
      url: `${baseUrl}/us/website-design/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
    businessLandingPages.push({
      url: `${baseUrl}/uk/website-design/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.85,
    });
  }

  return [
    ...staticPages,
    ...servicePages,
    ...cityPages,
    ...geoPages,
    ...playbookPages,
    ...errorPages,
    ...comparisonPages,
    ...costDatasetPages,
    ...complianceGuidePages,
    ...glossaryTermPages,
    ...industryPages,
    ...blogPages,
    ...hireDeveloperPages,
    ...customLandingPages,
    ...businessLandingPages,
  ];
}

