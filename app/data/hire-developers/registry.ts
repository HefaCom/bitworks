import { HireDeveloperPageData } from './hireDeveloperTypes';
import pagesData from './pages-data.json';

const pagesList = pagesData as HireDeveloperPageData[];

const pagesBySlug = new Map<string, HireDeveloperPageData>();
for (const page of pagesList) {
  pagesBySlug.set(page.slug, page);
}

/**
 * Retrieve page data for a specific hire/service slug
 */
export function getHireDeveloperData(slug: string): HireDeveloperPageData | undefined {
  return pagesBySlug.get(slug);
}

/**
 * Get all available slugs (150 in total)
 */
export function getHireDeveloperSlugs(): string[] {
  return pagesList.map((p) => p.slug);
}

/**
 * Get all 150 page objects
 */
export function getAllHireDeveloperPages(): HireDeveloperPageData[] {
  return pagesList;
}
