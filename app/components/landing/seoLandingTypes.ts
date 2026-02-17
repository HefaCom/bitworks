export interface SEOLandingPageData {
    /* ── SEO Meta ── */
    metaTitle: string;
    metaDescription: string;
    canonicalUrl: string;
    keywords: string[];

    /* ── Page Content ── */
    eyebrow: string;
    h1: string;
    heroSubheadline: string;
    heroGradient: string;
    serviceTitle: string;
    region: string;

    /* ── CTAs ── */
    primaryCTA: string;
    secondaryCTA: string;
    whatsappMessage: string;

    /* ── Breadcrumbs ── */
    breadcrumbs: { label: string; href?: string }[];

    /* ── Pain Points (loss aversion) ── */
    painPointsHeading: string;
    painPoints: {
        problem: string;
        consequence: string;
    }[];

    /* ── Why Bitworks (authority) ── */
    whyBitworksHeading: string;
    whyBitworks: {
        title: string;
        description: string;
    }[];
    proofStat?: string;

    /* ── Pricing ── */
    pricing: {
        basic: { name: string; price: string; features: string[] };
        professional: { name: string; price: string; features: string[]; popular: boolean };
        enterprise: { name: string; price: string; features: string[] };
    };

    /* ── Long-Tail Keyword Sections ── */
    longTailSections: {
        heading: string;
        paragraphs: string[];
        bullets?: string[];
    }[];

    /* ── Stats ── */
    stats: {
        value: string;
        label: string;
    }[];

    /* ── Testimonials ── */
    testimonials: {
        quote: string;
        name: string;
        role: string;
    }[];

    /* ── FAQs ── */
    faqs: {
        question: string;
        answer: string;
    }[];

    /* ── Internal Links ── */
    internalLinks: {
        href: string;
        label: string;
    }[];

    /* ── Final CTA ── */
    ctaHeading: string;
    ctaSubheading: string;

    /* ── Schema ── */
    schemaType: 'Service' | 'ProfessionalService';
    schemaServiceName: string;
    schemaAreaServed: string;
}
