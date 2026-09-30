/**
 * Open Graph Image Mapping
 *
 * Maps page categories to their social media banner images.
 * Used across all page types to generate proper OG/Twitter card
 * images when links are shared on social media.
 *
 * Psychology-driven design:
 * - Each banner uses category-specific color gradients
 * - Dashboard UI illustrations build instant credibility
 * - Social proof stats create urgency and trust
 * - BitWorks branding ensures attribution
 */

const BASE_URL = 'https://www.bitworkske.com';

/** Category → OG image filename mapping */
const CATEGORY_OG_MAP: Record<string, string> = {
  mpesa: 'og-mpesa.jpg',
  realestate: 'og-realestate.jpg',
  education: 'og-education.jpg',
  retail: 'og-retail.jpg',
  ecommerce: 'og-ecommerce.jpg',
  healthcare: 'og-healthcare.jpg',
  saccos: 'og-saccos.jpg',
  hospitality: 'og-hospitality.jpg',
  logistics: 'og-logistics.jpg',
  agriculture: 'og-agriculture.jpg',
  professional: 'og-professional.jpg',
  beauty: 'og-beauty.jpg',
  nonprofit: 'og-nonprofit.jpg',
  construction: 'og-construction.jpg',
};

/** Reverse mapping: techCategory label → OG category key */
const LABEL_TO_CATEGORY_MAP: Record<string, string> = {
  'M-Pesa & Payment Solutions': 'mpesa',
  'Property & Real Estate Tech': 'realestate',
  'Education & School Tech': 'education',
  'Retail & POS Solutions': 'retail',
  'E-Commerce & Online Stores': 'ecommerce',
  'Healthcare & Medical': 'healthcare',
  'SACCOs, Chamas & Microfinance': 'saccos',
  'Hospitality & Events': 'hospitality',
  'Logistics & Transport': 'logistics',
  'Agriculture & Farming': 'agriculture',
  'Professional & HR Services': 'professional',
  'Beauty & Wellness': 'beauty',
  'Churches & Non-Profits': 'nonprofit',
  'Construction & Contracting': 'construction',
};

/** Default fallback OG image */
const DEFAULT_OG = 'og-default.jpg';

/**
 * Resolve a techCategory label to an OG category key.
 * E.g., "M-Pesa & Payment Solutions" → "mpesa"
 */
export function resolveCategoryFromLabel(label?: string): string | undefined {
  if (!label) return undefined;
  return LABEL_TO_CATEGORY_MAP[label];
}

/**
 * Get the full OG image URL for a given category.
 * Falls back to the default BitWorks banner if category is unknown.
 */
export function getOgImageUrl(category?: string): string {
  const filename = category ? CATEGORY_OG_MAP[category] ?? DEFAULT_OG : DEFAULT_OG;
  return `${BASE_URL}/images/og/${filename}`;
}

/**
 * Get the relative OG image path (for Next.js static metadata)
 */
export function getOgImagePath(category?: string): string {
  const filename = category ? CATEGORY_OG_MAP[category] ?? DEFAULT_OG : DEFAULT_OG;
  return `/images/og/${filename}`;
}

/**
 * Build a full OG metadata object for Next.js Metadata API.
 * Uses sales psychology principles:
 * - Descriptive titles that match search intent
 * - Benefit-focused descriptions (not feature lists)
 * - Large image cards for maximum visual impact
 * - Locale-aware for Kenyan, US, and UK audiences
 */
export function buildOgMetadata({
  title,
  description,
  url,
  category,
  locale = 'en_KE',
}: {
  title: string;
  description: string;
  url: string;
  category?: string;
  locale?: string;
}) {
  const imageUrl = getOgImageUrl(category);

  return {
    openGraph: {
      title,
      description,
      type: 'website' as const,
      locale,
      siteName: 'BitWorks',
      url,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${title} | BitWorks Kenya | BitWorks Tech`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
      images: [imageUrl],
    },
  };
}

/** Known categories for OG images */
export const OG_CATEGORIES = Object.keys(CATEGORY_OG_MAP);
