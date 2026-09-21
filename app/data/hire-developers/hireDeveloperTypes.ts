export interface TechStackItem {
  name: string;
  role: string;
  icon?: string;
}

export interface TechStackCategory {
  category: string;
  items: TechStackItem[];
}

export interface ServiceDetail {
  title: string;
  description: string;
  bullets: string[];
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  metric?: string;
  icon: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  highlight?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface CaseStudyItem {
  title: string;
  clientIndustry: string;
  summary: string;
  metrics: string[];
  techUsed: string[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  rating?: number;
  location?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface RelatedPageLink {
  slug: string;
  title: string;
  tech: string;
}

export interface HireDeveloperPageData {
  slug: string;
  techName: string;
  techCategory: string; // e.g., "Frontend Framework", "Backend & Microservices", "Cloud & DevOps", "Mobile Apps"
  headline: string;
  heroSubtitle: string;

  // SEO & Meta
  metaTitle: string;
  metaDescription: string;
  keywords: string[];

  // Hero Section
  heroStats: { value: string; label: string }[];
  primaryCtaText: string;
  secondaryCtaText: string;

  // Key Capabilities / Services (Tabbed)
  services: ServiceDetail[];

  // Value Proposition / Proof Cards
  whyChooseUs: WhyChooseUsItem[];

  // Business Benefits
  benefits: BenefitItem[];

  // Technical Ecosystem / Stack
  techStack: TechStackCategory[];

  // Delivery Process / Timeline
  process: ProcessStep[];

  // Case Studies / Proven Results
  caseStudies: CaseStudyItem[];

  // Testimonials
  testimonials: TestimonialItem[];

  // FAQs
  faqs: FAQItem[];

  // Internal Links
  relatedPages: RelatedPageLink[];

  // Ratings for JSON-LD Schema
  schemaRating: string;
  schemaReviewCount: string;
}
