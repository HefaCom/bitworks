export interface BlogPost {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    targetKeyword?: string;
    author: {
        name: string;
        bio: string;
        avatar: string;
        social: {
            twitter: string;
            linkedin: string;
            github: string;
        };
    };
    date: string;
    readTime: string;
    views: number;
    category: string;
    categoryImage: string;
    tags: string[];
    image: string;
    accentColors: { top: string; bottom: string };
    featured: boolean;
    seo: {
        title: string;
        description: string;
        keywords: string[];
    };
    relatedPosts: number[];
}

export const categoryImages: Record<string, string> = {
    'Web Development': '/images/blog_hero/development.png',
    'Fintech & Integrations': '/images/blog_hero/insights.png',
    'Local SEO & Marketing': '/images/blog_hero/tips.png',
    'Insights': '/images/blog_hero/insights.png',
    'Development': '/images/blog_hero/development.png',
    'AI & ML': '/images/blog_hero/ai_ml.png',
};

export const blogPosts: BlogPost[] = [
    {
        id: 1,
        slug: 'how-much-does-a-website-cost-in-kenya-2026',
        title: 'How Much Does a Website Cost in Kenya in 2026?',
        excerpt: 'A realistic, transparent breakdown of website design and development costs in Kenya — from basic business sites to custom e-commerce and web apps.',
        targetKeyword: 'website cost in Kenya',
        content: `
      <h2>Introduction: The Real Cost of Building a Website in Kenya</h2>
      <p><em>{{TODO: HEZRON — write from real project experience: introduce why pricing varies so widely in the Kenyan market, from freelance KSh 10k templates to KSh 500k+ custom platforms, and what clients should realistically budget in 2026.}}</em></p>

      <h2>1. What Determines the Cost of a Website in Kenya?</h2>
      <p><em>{{TODO: HEZRON — outline key cost drivers: design complexity, CMS vs custom code (Next.js), responsive design, payment gateways, and content creation.}}</em></p>
      
      <h2>2. Annual Fixed Costs: Domains, Hosting, and SSL</h2>
      <p><em>{{TODO: HEZRON — break down domain registrations (.co.ke vs .com), cloud hosting infrastructure (Vercel, AWS, local cPanel hosts), SSL certificates, and professional Google Workspace emails.}}</em></p>
      
      <h2>3. Pricing Tiers Breakdown (2026 Market Rates)</h2>
      <h3>A. Starter / Informational Business Website (KSh 25,000 – KSh 50,000)</h3>
      <p><em>{{TODO: HEZRON — explain what fits in this tier and for whom it is suited.}}</em></p>

      <h3>B. Professional Corporate & Lead-Gen Website (KSh 50,000 – KSh 150,000)</h3>
      <p><em>{{TODO: HEZRON — explain custom design, on-page SEO, speed optimization, and lead capture forms.}}</em></p>

      <h3>C. E-Commerce & Custom Web Platforms (KSh 150,000 – KSh 500,000+)</h3>
      <p><em>{{TODO: HEZRON — explain M-Pesa automated checkouts, user authentication, inventory systems, and custom APIs.}}</em></p>

      <h2>4. Hidden Costs to Watch Out For</h2>
      <p><em>{{TODO: HEZRON — highlight maintenance, ongoing SEO, security patches, and payment gateway transaction fees.}}</em></p>

      <h2>5. How to Choose the Right Agency or Developer</h2>
      <p><em>{{TODO: HEZRON — provide actionable checklist for evaluating past work, contract transparency, and technical ownership of source code.}}</em></p>
    `,
        author: {
            name: 'Hezron Okoko',
            bio: 'Founder & Lead Engineer at BitWorks. Building scalable web and mobile applications in Nairobi.',
            avatar: 'HO',
            social: {
                twitter: 'https://x.com/_hezron__',
                linkedin: 'https://www.linkedin.com/in/hezron-okoko',
                github: 'https://github.com/HefaCom'
            }
        },
        date: 'January 15, 2026',
        readTime: '6 min read',
        views: 850,
        category: 'Web Development',
        categoryImage: categoryImages['Web Development'],
        tags: ['Web Development', 'Website Cost Kenya', 'Small Business Kenya', 'Pricing'],
        image: 'https://www.bitworkske.com/images/og-image.png',
        accentColors: { top: '#0047AB', bottom: '#00C896' },
        featured: true,
        seo: {
            title: 'How Much Does a Website Cost in Kenya in 2026? | BitWorks',
            description: 'Realistic breakdown of website development costs in Kenya for 2026. Compare starter sites, corporate portals, and M-Pesa e-commerce pricing.',
            keywords: ['website cost Kenya', 'how much to build website Kenya', 'web design pricing Nairobi', 'ecommerce website cost Kenya']
        },
        relatedPosts: [2, 3]
    },
    {
        id: 2,
        slug: 'm-pesa-daraja-api-integration-what-actually-breaks',
        title: 'M-Pesa Daraja API Integration: What Actually Breaks in Production',
        excerpt: 'Real-world lessons from engineering automated M-Pesa checkouts: handling STK push timeouts, webhook reconciliation, and network retries.',
        targetKeyword: 'M-Pesa Daraja API integration Kenya',
        content: `
      <h2>Introduction: Why Daraja Integrations Fail in Production</h2>
      <p><em>{{TODO: HEZRON — write from real project experience: describe the gap between sandbox testing and live production traffic when processing Kenyan mobile money payments.}}</em></p>

      <h2>1. The State of Daraja API in 2026: STK Push, C2B, and B2C</h2>
      <p><em>{{TODO: HEZRON — break down when to use Express STK push vs C2B paybill/till validation vs B2C automated payouts.}}</em></p>
      
      <h2>2. Common Failure Point 1: Callback URL Timeouts and Serverless Cold Starts</h2>
      <p><em>{{TODO: HEZRON — explain how Safaricom handles callback retries, why edge/serverless timeouts cause missing payment confirmations, and how to buffer with queues.}}</em></p>
      
      <h2>3. Common Failure Point 2: Transaction Reconciliation and Duplicate Webhooks</h2>
      <p><em>{{TODO: HEZRON — explain idempotency keys, duplicate notification handling, and database lock strategies during high-concurrency checkout.}}</em></p>

      <h2>4. Common Failure Point 3: SSL Certificates, IP Whitelisting, and Production Credentials</h2>
      <p><em>{{TODO: HEZRON — share specific gotchas around Daraja portal approval, passkeys, SSL verification, and certificate chains on modern hosting platforms.}}</em></p>

      <h2>5. Best Practices Checklist for a Bulletproof Checkout Flow</h2>
      <p><em>{{TODO: HEZRON — share developer best practices for client-side polling, WebSocket updates, and fallback manual reference verification.}}</em></p>
    `,
        author: {
            name: 'Hezron Okoko',
            bio: 'Founder & Lead Engineer at BitWorks. Building scalable web and mobile applications in Nairobi.',
            avatar: 'HO',
            social: {
                twitter: 'https://x.com/_hezron__',
                linkedin: 'https://www.linkedin.com/in/hezron-okoko',
                github: 'https://github.com/HefaCom'
            }
        },
        date: 'February 3, 2026',
        readTime: '8 min read',
        views: 1120,
        category: 'Fintech & Integrations',
        categoryImage: categoryImages['Fintech & Integrations'],
        tags: ['M-Pesa API', 'Daraja API', 'Fintech Kenya', 'Node.js', 'Web Development'],
        image: 'https://www.bitworkske.com/images/og-image.png',
        accentColors: { top: '#00C896', bottom: '#0047AB' },
        featured: true,
        seo: {
            title: 'M-Pesa Daraja API Integration: What Actually Breaks | BitWorks',
            description: 'Engineering guide to M-Pesa Daraja API integration. Fix STK push timeouts, webhook callback issues, and transaction reconciliation in production.',
            keywords: ['M-Pesa Daraja API integration', 'STK push timeout Kenya', 'Daraja callback handling', 'M-Pesa checkout developer guide']
        },
        relatedPosts: [1, 3]
    },
    {
        id: 3,
        slug: 'setting-up-google-business-profile-kenyan-business',
        title: 'Setting Up a Google Business Profile for a Kenyan Business',
        excerpt: 'A step-by-step local SEO guide for Kenyan businesses to claim, verify, and rank in the Google Maps pack in Nairobi and across East Africa.',
        targetKeyword: 'Google Business Profile Kenya',
        content: `
      <h2>Introduction: Why Google Business Profile Dominates Local Search in Kenya</h2>
      <p><em>{{TODO: HEZRON — write from real project experience: explain why the Google Map pack appears above all organic rankings for high-intent searches like "law firm Nairobi" or "best clinic near me".}}</em></p>

      <h2>1. Step-by-Step: Claiming Your Profile in Kenya</h2>
      <p><em>{{TODO: HEZRON — step-by-step guide to naming conventions (avoiding keyword stuffing penalties), choosing the exact primary category, and setting service areas.}}</em></p>
      
      <h2>2. Navigating Kenyan Verification: Video Verification vs Postcard vs Email</h2>
      <p><em>{{TODO: HEZRON — explain how verification works in Kenya today: showing street signage, premises, business registration documents, and handling verification delays.}}</em></p>
      
      <h2>3. Exact NAP Consistency (Name, Address, Phone)</h2>
      <p><em>{{TODO: HEZRON — explain why formatting your phone as +254 and matching your website footer address exactly is vital for Google algorithms.}}</em></p>

      <h2>4. Optimizing for the Local 3-Pack</h2>
      <p><em>{{TODO: HEZRON — describe adding product catalogs, high-resolution photos, weekly updates, and secondary categories.}}</em></p>

      <h2>5. How to Collect Legitimate Client Reviews Ethically</h2>
      <p><em>{{TODO: HEZRON — provide a simple WhatsApp review request template for past customers and explain review response strategies.}}</em></p>
    `,
        author: {
            name: 'Hezron Okoko',
            bio: 'Founder & Lead Engineer at BitWorks. Building scalable web and mobile applications in Nairobi.',
            avatar: 'HO',
            social: {
                twitter: 'https://x.com/_hezron__',
                linkedin: 'https://www.linkedin.com/in/hezron-okoko',
                github: 'https://github.com/HefaCom'
            }
        },
        date: 'March 1, 2026',
        readTime: '5 min read',
        views: 640,
        category: 'Local SEO & Marketing',
        categoryImage: categoryImages['Local SEO & Marketing'],
        tags: ['Google Business Profile', 'Local SEO Kenya', 'Google Maps Nairobi', 'Digital Marketing'],
        image: 'https://www.bitworkske.com/images/og-image.png',
        accentColors: { top: '#FFD700', bottom: '#0047AB' },
        featured: true,
        seo: {
            title: 'Setting Up a Google Business Profile for a Kenyan Business | BitWorks',
            description: 'Step-by-step guide to claiming and optimizing a Google Business Profile in Kenya. Rank in the Nairobi Map Pack and generate phone and WhatsApp leads.',
            keywords: ['Google Business Profile Kenya', 'Google My Business Nairobi', 'local SEO Kenya', 'Google Maps ranking Nairobi']
        },
        relatedPosts: [1, 2]
    }
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find(p => p.slug === slug);
}

export function getAllBlogPostSlugs(): string[] {
    return blogPosts.map(p => p.slug);
}
