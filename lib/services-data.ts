import { services, Service, getServiceById, getServiceSlugs, getRelatedServices } from '../app/data/services';

/**
 * The 5 canonical services for bitworkske.com.
 * All navigation, footers, index cards, and related service blocks
 * must render from this list to prevent URL and data drift.
 */
export const CANONICAL_SERVICE_SLUGS = [
  'web-mobile-development',
  'data-analytics-ai',
  'influencer-campaign-systems',
  'automation-integration',
  'seo-optimization',
] as const;

export type CanonicalServiceSlug = typeof CANONICAL_SERVICE_SLUGS[number];

export const canonicalServices: Service[] = services.filter(service =>
  (CANONICAL_SERVICE_SLUGS as readonly string[]).includes(service.id)
);

export function getCanonicalService(slug: string): Service | undefined {
  return canonicalServices.find(s => s.id === slug);
}

export { services, getServiceById, getServiceSlugs, getRelatedServices };
export type { Service };
