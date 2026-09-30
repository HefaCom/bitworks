import type { HireDeveloperPageData } from '../hire-developers/hireDeveloperTypes';
import pagesData from './pages-data.json';

const pagesList = pagesData as HireDeveloperPageData[];

const pagesBySlug = new Map<string, HireDeveloperPageData>();
for (const page of pagesList) {
  pagesBySlug.set(page.slug, page);
}

/**
 * Retrieve page data for a specific custom landing slug
 */
export function getCustomLandingData(slug: string): HireDeveloperPageData | null {
  return pagesBySlug.get(slug) ?? null;
}

/**
 * Get all available custom landing slugs
 */
export function getCustomLandingSlugs(): string[] {
  return Array.from(pagesBySlug.keys());
}

/**
 * Get all custom landing page objects
 */
export function getAllCustomLandingPages(): HireDeveloperPageData[] {
  return pagesList;
}

/**
 * US/UK eligible slugs — pages that make sense outside the Kenyan market.
 * These are general software solutions not tied to Kenya-specific systems.
 */
const US_UK_ELIGIBLE_SLUGS = new Set<string>();

for (const page of pagesList) {
  const kenyaOnlyKeywords = ['mpesa', 'daraja', 'etims', 'safaricom', 'sacco', 'chama', 'matatu', 'boda-boda', 'sha-claims', 'mchango', 'kra-', 'cbc-', 'ppb-', 'ntsa', 'nssf', 'shaf', 'comesa', 'kephis', 'mitumba'];
  const isKenyaOnly = kenyaOnlyKeywords.some(kw => page.slug.includes(kw));
  if (!isKenyaOnly) {
    US_UK_ELIGIBLE_SLUGS.add(page.slug);
  }
}

export function isUsUkEligible(slug: string): boolean {
  return US_UK_ELIGIBLE_SLUGS.has(slug);
}

export function getUsUkEligibleSlugs(): string[] {
  return Array.from(US_UK_ELIGIBLE_SLUGS);
}
