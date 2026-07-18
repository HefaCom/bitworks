import { MetadataRoute } from 'next'
import { services } from './data/services'
import { cities } from './data/cities'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.bitworkske.com'

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  // ── Geo-specific landing pages ─────────────────────────────────────────────
  const geoServiceSlugs = ['web-design', 'seo-marketing', 'mobile-apps', 'ai-automation'];
  const geoPages = [
    // US landing + services listing
    { url: `${baseUrl}/us`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${baseUrl}/us/services`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    // US individual service pages
    ...geoServiceSlugs.map((slug) => ({
      url: `${baseUrl}/us/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    // UK landing + services listing
    { url: `${baseUrl}/uk`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.95 },
    { url: `${baseUrl}/uk/services`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
    // UK individual service pages
    ...geoServiceSlugs.map((slug) => ({
      url: `${baseUrl}/uk/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ]

  // Existing service pages (under /services/)
  const servicePages = [
    'web-mobile-development',
    'data-analytics-ai',
    'influencer-campaign-systems',
    'automation-integration'
  ].map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // Root-level SEO landing pages (e.g. /web-development, /automation-integration)
  const landingPages = services.map((service) => ({
    url: `${baseUrl}/${service.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  // City-specific landing pages (e.g. /web-development/nairobi)
  const cityPages: MetadataRoute.Sitemap = []
  for (const service of services) {
    for (const city of cities) {
      cityPages.push({
        url: `${baseUrl}/${service.id}/${city.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })
    }
  }

  // SEO service-region landing pages
  const seoLandingPages = [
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
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }))

  // Blog post pages
  const blogPages = [
    'future-ecommerce-kenya-trends-opportunities',
    'mpesa-integration-complete-developer-guide',
    'data-analytics-small-businesses-getting-started'
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...geoPages, ...servicePages, ...landingPages, ...cityPages, ...seoLandingPages, ...blogPages]
}
