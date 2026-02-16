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

  return [...staticPages, ...servicePages, ...landingPages, ...cityPages, ...blogPages]
}
