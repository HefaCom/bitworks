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

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.bitworkske.com';

  // 1. Core static pages & Programmatic Hubs
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tools`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/tools/mpesa-fee-calculator`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tools/payroll-calculator`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tools/daraja-error-decoder`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/build`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/errors`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/compare`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/cost`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/compliance`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/glossary`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/industries`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
  ];

  // 2. Canonical service pages (under /services/<slug>)
  const servicePages: MetadataRoute.Sitemap = canonicalServices.map((service) => ({
    url: `${baseUrl}/services/${service.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // 3. Surviving 4 City x Service pages (4 cities x canonical services)
  const cityPages: MetadataRoute.Sitemap = [];
  for (const service of canonicalServices) {
    for (const city of cities) {
      cityPages.push({
        url: `${baseUrl}/${service.id}/${city.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  // 4. Regional landing pages (/us, /uk)
  const geoPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/us`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/uk`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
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
  const industryPages: MetadataRoute.Sitemap = getValidatedIndustrySolutions().map((i) => ({
    url: `${baseUrl}/industries/${i.slug}`,
    lastModified: new Date(i.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  // 12. Blog article pages
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  // 13. Hire Developer & Programmatic Service Pages (Global, US, UK)
  const hireSlugs = getHireDeveloperSlugs();
  const hireDeveloperPages: MetadataRoute.Sitemap = [];
  for (const slug of hireSlugs) {
    // Global
    hireDeveloperPages.push({
      url: `${baseUrl}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
    // US
    hireDeveloperPages.push({
      url: `${baseUrl}/us/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    });
    // UK
    hireDeveloperPages.push({
      url: `${baseUrl}/uk/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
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
  ];
}

