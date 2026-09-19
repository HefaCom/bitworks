import type { SEOLandingPageData } from '../../../components/landing/seoLandingTypes';

import { data as webDevKenya } from '../professional-web-developers-in-kenya/data';
import { data as webDevNairobi } from '../professional-web-developers-in-nairobi/data';
import { data as mobileAppsKenya } from '../professional-mobile-app-developers-in-kenya/data';
import { data as mobileAppsNairobi } from '../professional-mobile-app-developers-in-nairobi/data';
import { data as dataAnalyticsKenya } from '../professional-data-analytics-ai-experts-in-kenya/data';
import { data as dataAnalyticsNairobi } from '../professional-data-analytics-ai-experts-in-nairobi/data';
import { data as influencerKenya } from '../professional-influencer-marketing-agencies-in-kenya/data';
import { data as influencerNairobi } from '../professional-influencer-marketing-agencies-in-nairobi/data';
import { data as automationKenya } from '../professional-business-automation-experts-in-kenya/data';
import { data as automationNairobi } from '../professional-business-automation-experts-in-nairobi/data';
import { data as seoKenya } from '../professional-seo-digital-marketing-experts-in-kenya/data';
import { data as seoNairobi } from '../professional-seo-digital-marketing-experts-in-nairobi/data';

/**
 * Central registry mapping URL slugs to their page data.
 * To add a new SEO landing page:
 *   1. Create a new folder with a `data.ts` file
 *   2. Import and register it here
 *   3. It will automatically get a route, sitemap entry, and static params
 */
const registry: Record<string, SEOLandingPageData> = {
    'professional-web-developers-in-kenya': webDevKenya,
    'professional-web-developers-in-nairobi': webDevNairobi,
    'professional-mobile-app-developers-in-kenya': mobileAppsKenya,
    'professional-mobile-app-developers-in-nairobi': mobileAppsNairobi,
    'professional-data-analytics-ai-experts-in-kenya': dataAnalyticsKenya,
    'professional-data-analytics-ai-experts-in-nairobi': dataAnalyticsNairobi,
    'professional-influencer-marketing-agencies-in-kenya': influencerKenya,
    'professional-influencer-marketing-agencies-in-nairobi': influencerNairobi,
    'professional-business-automation-experts-in-kenya': automationKenya,
    'professional-business-automation-experts-in-nairobi': automationNairobi,
    'professional-seo-digital-marketing-experts-in-kenya': seoKenya,
    'professional-seo-digital-marketing-experts-in-nairobi': seoNairobi,
};

export function getSeoLandingData(slug: string): SEOLandingPageData | null {
    return registry[slug] ?? null;
}

export function getSeoLandingSlugs(): string[] {
    return Object.keys(registry);
}
