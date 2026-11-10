import type { BusinessLanding } from './types';

// Import all business data
import { homeServicesData } from './homeServicesData';
import { tradesData } from './tradesData';
import { professionalData } from './professionalData';

// ── Combined Data ──────────────────────────────────────────────────────────────

export const allBusinessLandings: BusinessLanding[] = [
  ...homeServicesData,
  ...tradesData,
  ...professionalData,
];

// ── Lookup Helpers ─────────────────────────────────────────────────────────────

const slugMap = new Map<string, BusinessLanding>();

function ensureMap() {
  if (slugMap.size === 0) {
    for (const b of allBusinessLandings) {
      slugMap.set(b.slug, b);
    }
  }
}

/**
 * Get a single business landing by slug
 */
export function getBusinessBySlug(slug: string): BusinessLanding | null {
  ensureMap();
  return slugMap.get(slug.toLowerCase().trim()) ?? null;
}

/**
 * Get all business slugs for static generation
 */
export function getAllBusinessSlugs(): string[] {
  return allBusinessLandings.map((b) => b.slug);
}

/**
 * Get businesses grouped by category
 */
export function getBusinessesByCategory(): { category: string; categorySlug: string; businesses: BusinessLanding[] }[] {
  const groups = new Map<string, BusinessLanding[]>();
  const categorySlugMap = new Map<string, string>();

  for (const b of allBusinessLandings) {
    if (!groups.has(b.category)) {
      groups.set(b.category, []);
      categorySlugMap.set(b.category, b.categorySlug);
    }
    groups.get(b.category)!.push(b);
  }

  return Array.from(groups.entries()).map(([category, businesses]) => ({
    category,
    categorySlug: categorySlugMap.get(category) || '',
    businesses,
  }));
}

/**
 * Get related businesses for a given slug
 */
export function getRelatedBusinesses(slug: string): BusinessLanding[] {
  const business = getBusinessBySlug(slug);
  if (!business) return [];
  return business.relatedBusinessSlugs
    .map((s) => getBusinessBySlug(s))
    .filter((b): b is BusinessLanding => b !== null);
}

// Re-export types
export type { BusinessLanding } from './types';
export { resolveTemplate, businessCategories } from './types';
export type { BusinessRegion } from './types';

