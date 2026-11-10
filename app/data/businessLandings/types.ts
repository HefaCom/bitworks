// ─────────────────────────────────────────────────────────────
// Business Landing Page Types
// Used for dedicated "Website Design for [Business Type]" pages
// ─────────────────────────────────────────────────────────────

export interface BusinessHeroStat {
  value: string;
  label: string;
}

export interface BusinessFeature {
  title: string;
  description: string;
  iconName: string; // Maps to lucide-react icon
}

export interface BusinessBenefit {
  title: string;
  description: string;
}

export interface BusinessProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface BusinessTestimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
}

export interface BusinessFAQ {
  question: string;
  answer: string; // Supports internal link anchors
}

export interface BusinessRelatedLink {
  title: string;
  href: string;
  description?: string;
}

export interface RegionalContent {
  heroHeadline: string;
  heroSubheadline: string;
  primaryCity: string;
  cities: string[];
  currency: string;
  ctaType: 'whatsapp' | 'phone' | 'email';
  ctaValue: string; // Phone number or email
  ctaLabel: string;
}

export interface BusinessLanding {
  // ── Identification ──
  slug: string;
  businessType: string;
  category: string;
  categorySlug: string;

  // ── SEO Meta ──
  titleTemplate: string; // e.g. "Website Design for Plumbing Companies in {city}"
  metaDescriptionTemplate: string;
  h1Template: string;
  keywords: string[];

  // ── Hero ──
  heroBadge: string;
  heroStats: BusinessHeroStat[];
  ogImageAlt: string;

  // ── Regional Content ──
  regional: {
    ke: RegionalContent;
    us: RegionalContent;
    uk: RegionalContent;
  };

  // ── Pain Points ──
  painPointsTitle: string;
  painPointsIntro: string;
  painPoints: BusinessFeature[];

  // ── Solution ──
  solutionTitle: string;
  solutionBody: string; // Long-form, 150+ words unique prose
  solutionBullets: string[];

  // ── Website Features ──
  featuresTitle: string;
  featuresIntro: string;
  features: BusinessFeature[];

  // ── Benefits ──
  benefitsTitle: string;
  benefits: BusinessBenefit[];

  // ── Process ──
  processTitle: string;
  processIntro: string;
  processSteps: BusinessProcessStep[];

  // ── Long-form Content (SEO word count filler — unique prose) ──
  whyDigitalPresenceTitle: string;
  whyDigitalPresenceBody: string; // 200+ words unique prose

  // ── Social Proof ──
  testimonials: BusinessTestimonial[];

  // ── FAQs (with internal link references) ──
  faqs: BusinessFAQ[];

  // ── Internal Links ──
  relatedBusinessSlugs: string[];
  relatedServices: BusinessRelatedLink[];

  // ── CTA ──
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
}

// ── Helpers ──

export type BusinessRegion = 'ke' | 'us' | 'uk';

export function resolveTemplate(template: string, city: string, region: string): string {
  const regionLabel = region === 'ke' ? 'Kenya' : region === 'us' ? 'United States' : 'United Kingdom';
  return template
    .replace(/\{city\}/g, city)
    .replace(/\{region\}/g, regionLabel);
}

/**
 * All business category groupings for the hub page
 */
export const businessCategories = [
  {
    name: 'Home Services & Trades',
    slug: 'home-services',
    businesses: ['plumbers', 'electricians', 'cleaning-companies', 'pest-control', 'solar-companies'],
  },
  {
    name: 'Technical & Specialist Trades',
    slug: 'specialist-trades',
    businesses: ['hvac-companies', 'roofing-contractors', 'borehole-drilling', 'cctv-security', 'moving-companies'],
  },
  {
    name: 'Professional & High-Value Services',
    slug: 'professional-services',
    businesses: ['real-estate', 'dental-clinics', 'private-schools', 'hotels', 'restaurants'],
  },
] as const;

