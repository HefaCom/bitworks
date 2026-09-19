import { MetadataRoute } from 'next';
import { canonicalServices } from '../lib/services-data';
import { cities } from './data/cities';
import { blogPosts } from './blog/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.bitworkske.com';

  // 1. Core static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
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
    {
      url: `${baseUrl}/us`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/uk`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];

  // 5. SEO keyword landing pages (specific long-tail landing pages)
  const seoLandingPages: MetadataRoute.Sitemap = [
    'professional-web-developers-in-kenya',
    'professional-web-developers-in-nairobi',
    'professional-mobile-app-developers-in-kenya',
    'professional-mobile-app-developers-in-nairobi',
    'professional-data-analytics-ai-experts-in-kenya',
    'professional-data-analytics-ai-experts-in-nairobi',
    'professional-influencer-marketing-agencies-in-kenya',
    'professional-influencer-marketing-agencies-in-nairobi',
    'professional-business-automation-experts-in-kenya',
    'professional-business-automation-experts-in-nairobi',
    'professional-seo-digital-marketing-experts-in-kenya',
    'professional-seo-digital-marketing-experts-in-nairobi',
  ].map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  // 6. Blog article pages
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...cityPages,
    ...geoPages,
    ...seoLandingPages,
    ...blogPages,
  ];
}
