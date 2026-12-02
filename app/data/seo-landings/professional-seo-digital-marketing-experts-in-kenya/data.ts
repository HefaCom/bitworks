import type { SEOLandingPageData } from '../../../components/landing/seoLandingTypes';

export const data: SEOLandingPageData = {
    metaTitle: 'Professional SEO & Digital Marketing Experts in Kenya | Rank #1 – Bitworks',
    metaDescription: 'Professional SEO and digital marketing experts in Kenya. Rank #1 on Google, drive organic traffic, and grow your business with local SEO, content marketing, and PPC. Free audit.',
    canonicalUrl: 'https://www.bitworkske.com/professional-seo-digital-marketing-experts-in-kenya',
    keywords: [
        'SEO experts Kenya',
        'digital marketing Kenya',
        'SEO agency Kenya',
        'Google ranking Kenya',
        'local SEO Kenya',
        'content marketing Kenya',
        'PPC management Kenya',
        'search engine optimization Kenya',
    ],

    eyebrow: 'Kenya\'s SEO & Digital Marketing Leaders',
    h1: 'Professional SEO & Digital Marketing Experts in Kenya Who Get You to Page One',
    heroSubheadline: 'Your competitors are ranking above you on Google right now. Our SEO and digital marketing experts use proven strategies to get Kenyan businesses from invisible to #1 — with real, measurable results.',
    heroGradient: 'from-[#0EA5E9] via-[#0284C7] to-[#0369A1]',
    serviceTitle: 'SEO & Digital Marketing',
    region: 'Kenya',

    primaryCTA: 'Get a FREE SEO Audit',
    secondaryCTA: 'Speak to an SEO Expert Now',
    whatsappMessage: 'Hi Bitworks! I\'m interested in SEO and digital marketing services for my Kenya business. Can we discuss?',

    breadcrumbs: [
        { label: 'Services', href: '/services' },
        { label: 'SEO & Digital Marketing', href: '/services/seo-optimization' },
        { label: 'Kenya' },
    ],

    painPointsHeading: 'Why Your Kenyan Business Is Invisible on Google',
    painPoints: [
        { problem: 'Your website doesn\'t appear in Google search results', consequence: 'When Kenyans search for your services, they find your competitors instead — every single time.' },
        { problem: 'You\'re spending on ads but traffic doesn\'t convert', consequence: 'Throwing money at Google Ads without proper landing pages and conversion optimization is burning your budget.' },
        { problem: 'Your content doesn\'t rank for any keywords', consequence: 'You publish blog posts that nobody reads because they\'re not optimized for the terms Kenyans actually search.' },
        { problem: 'No local SEO presence', consequence: 'When someone searches "best [service] near me" in Kenya, your business doesn\'t show up in the map pack or local results.' },
        { problem: 'Your "SEO expert" uses outdated tactics', consequence: 'Keyword stuffing, link farms, and black-hat SEO will get you penalized by Google — doing more harm than good.' },
    ],

    whyBitworksHeading: 'Why Kenyan Businesses Choose Bitworks for SEO & Digital Marketing',
    whyBitworks: [
        { title: 'Kenyan Search Behavior Expertise', description: 'We know what Kenyans actually search for — local language patterns, M-Pesa queries, "near me" searches, and industry-specific terms.' },
        { title: 'Technical SEO + Content Strategy', description: 'We fix your website\'s technical foundation AND create keyword-rich content that Google loves. Most agencies only do one or the other.' },
        { title: 'Local SEO Dominance', description: 'Google Business Profile optimization, local citations, and geo-targeted content to dominate "near me" searches across Kenya.' },
        { title: 'Transparent Reporting', description: 'Monthly reports showing exact keyword rankings, traffic growth, conversion rates, and ROI. No vanity metrics — only numbers that matter.' },
        { title: 'White-Hat Only', description: 'We use only Google-approved SEO strategies. No black-hat tricks that could get your site penalized. Sustainable growth that lasts.' },
        { title: 'Full-Funnel Digital Marketing', description: 'SEO + content marketing + PPC + social media + email marketing — integrated strategies that work together for maximum impact.' },
    ],
    proofStat: '"We went from page 5 to position #1 on Google in 90 days" — Kenyan Service Business',

    /* ── Pricing ── */
    pricing: {
        basic: {
            name: 'SEO Starter',
            price: 'KSh 120,000',
            features: ['SEO audit & strategy', 'On-page optimization', 'Google My Business setup', 'Monthly ranking reports', '3 months management'],
        },
        professional: {
            name: 'Professional',
            price: 'KSh 300,000',
            features: ['Full SEO + PPC management', 'Content marketing strategy', 'Social media management', 'Link building campaign', 'Conversion optimization', 'Weekly analytics', '6 months management'],
            popular: true,
        },
        enterprise: {
            name: 'Enterprise',
            price: 'Custom',
            features: ['Omnichannel digital strategy', 'Dedicated marketing team', 'Video & content production', 'Advanced A/B testing', 'Marketing automation', '12 months management', 'Quarterly strategy reviews'],
        },
    },

    longTailSections: [
        {
            heading: 'Local SEO Services for Kenyan Businesses',
            paragraphs: [
                'Local SEO is the single most impactful digital marketing investment for Kenyan businesses that serve a geographic area. When someone in Nairobi searches "best web developer near me" or "affordable lawyer in Mombasa," Google shows local results first — and if your business isn\'t optimized for local search, you\'re invisible to these high-intent customers.',
                'Our local SEO service covers everything needed to dominate Kenya\'s local search results: Google Business Profile optimization, NAP consistency across directories, local citation building, geo-targeted content creation, and review management. We optimize for both map pack results and organic local rankings.',
                'For multi-location Kenyan businesses, we create location-specific landing pages, manage multiple Google Business Profiles, and build local authority in each target market — whether you\'re covering 3 cities or 30 counties.',
            ],
            bullets: [
                'Google Business Profile setup and optimization',
                'Local citation building across Kenyan directories',
                'Geo-targeted content for each service area',
                'Review generation and reputation management',
                'Map pack optimization for "near me" searches',
                'Multi-location SEO for businesses across Kenya',
            ],
        },
        {
            heading: 'Technical SEO & Website Optimization for Kenyan Sites',
            paragraphs: [
                'The best content in the world won\'t rank if your website has technical SEO issues. Most Kenyan websites suffer from slow loading speeds (especially on mobile), broken internal links, missing meta tags, duplicate content, and poor site architecture — all issues that prevent Google from properly crawling and ranking your pages.',
                'Our technical SEO audit examines over 200 ranking factors and provides a prioritized fix list. We then implement the fixes: improving Core Web Vitals scores, implementing proper schema markup, fixing crawl errors, optimizing site architecture, and ensuring your website loads fast on Kenyan mobile networks.',
            ],
        },
        {
            heading: 'Content Marketing & Keyword Strategy for Kenyan Markets',
            paragraphs: [
                'Content is king — but only if it\'s the right content. A blog post about "10 ways to improve your website" won\'t rank in Kenya because thousands of international sites already cover that topic. You need content that targets the specific terms Kenyans search for, answers their questions, and establishes your business as the local authority.',
                'Our content marketing strategy starts with deep keyword research into Kenyan search behavior. We identify the exact terms your target audience uses, the questions they ask, and the content gaps your competitors haven\'t filled. Then we create SEO-optimized content that ranks, drives traffic, and converts visitors into customers.',
            ],
            bullets: [
                'Kenyan keyword research and search intent analysis',
                'SEO-optimized blog posts and articles',
                'Industry-specific content pillars and topic clusters',
                'Long-tail keyword targeting for niche Kenyan markets',
                'Content calendar with consistent publishing schedule',
                'Performance tracking and content optimization',
            ],
        },
    ],

    stats: [
        { value: '#1', label: 'Average Google Position' },
        { value: '300%', label: 'Organic Traffic Growth' },
        { value: '50+', label: 'Kenyan SEO Clients' },
        { value: '90 Days', label: 'Avg Time to Page 1' },
    ],

    testimonials: [
        { quote: 'We were invisible on Google. Bitworks got us to position #1 for our main keyword in 3 months. Our organic leads quadrupled and we reduced our ad spend by 40%.', name: 'Joseph Odhiambo', role: 'Managing Director, LegalPro Kenya' },
        { quote: 'Their local SEO work was incredible. We now dominate the Google map pack for all our keywords in Nairobi, Mombasa, and Kisumu. Every month brings more calls.', name: 'Agnes Chebet', role: 'Owner, CleanPro Services Kenya' },
        { quote: 'The content strategy they built for us brings in 5,000 new visitors per month — all organic, all free. Best marketing investment we\'ve ever made.', name: 'Mark Njuguna', role: 'CEO, TechTraining Kenya' },
    ],

    faqs: [
        { question: 'How long does SEO take to show results in Kenya?', answer: 'Most clients see measurable improvements within 60-90 days and significant ranking improvements within 3-6 months. SEO is a long-term investment — unlike paid ads, SEO traffic compounds over time and continues even if you pause spending.' },
        { question: 'How much does SEO cost in Kenya in 2026?', answer: 'Our SEO packages start from KSh 50,000/month for local businesses and scale up for enterprise-level campaigns. We provide transparent pricing based on competition level, keyword targets, and scope. Get a custom quote during our free SEO audit.' },
        { question: 'Can you guarantee #1 rankings on Google?', answer: 'No ethical SEO agency can guarantee specific rankings — Google\'s algorithm has 200+ factors beyond any agency\'s control. What we guarantee is proven methodology, transparent reporting, and a track record of getting Kenyan businesses to page 1. Our average client reaches page 1 within 90 days.' },
        { question: 'Do you do both SEO and paid advertising (PPC)?', answer: 'Yes! We offer integrated digital marketing. SEO builds long-term organic traffic while PPC delivers immediate results. We manage Google Ads, Facebook/Instagram Ads, and LinkedIn Ads alongside SEO for maximum impact.' },
        { question: 'Can you optimize for "near me" searches in Kenya?', answer: 'Absolutely — local SEO is one of our core specialties. We optimize your Google Business Profile, build local citations, create geo-targeted content, and implement location schema markup to dominate "near me" searches across Kenya.' },
        { question: 'How do you report on SEO progress?', answer: 'Monthly reports include keyword rankings, organic traffic growth, conversion rates, backlink profile, and ROI analysis. We use Google Analytics, Search Console, and professional SEO tools. Every metric ties back to business outcomes — not vanity numbers.' },
        { question: 'What\'s the difference between your SEO and cheap alternatives?', answer: 'Cheap SEO uses shortcuts: automated link building, spammy content, and black-hat tactics that risk Google penalties. We use white-hat strategies that build lasting authority: quality content, genuine link building, technical optimization, and local SEO. Our results last years, not weeks.' },
        { question: 'Can you help with Google Business Profile optimization?', answer: 'Yes! Full Google Business Profile optimization is included in all our SEO packages. We optimize your profile, categories, services, photos, posts, and Q&A. We also implement a review generation strategy to improve your local ranking.' },
    ],

    internalLinks: [
        { href: '/services', label: 'All BitWorks Services' },
        { href: '/professional-seo-digital-marketing-experts-in-nairobi', label: 'SEO & Marketing in Nairobi' },
        { href: '/professional-web-developers-in-kenya', label: 'Web Developers in Kenya' },
        { href: '/professional-data-analytics-ai-experts-in-kenya', label: 'Data Analytics & AI in Kenya' },
        { href: '/professional-influencer-marketing-agencies-in-kenya', label: 'Influencer Marketing in Kenya' },
        { href: '/services/seo-optimization', label: 'SEO & Digital Marketing Services' },
        { href: '/portfolio', label: 'View Our Portfolio' },
        { href: '/contact', label: 'Contact Us' },
        { href: '/blog', label: 'Read Our Blog' },
    ],

    ctaHeading: 'Stop Being Invisible\non Google',
    ctaSubheading: 'Your competitors are on page 1. Your potential customers are searching right now. It\'s time to claim your spot.',

    schemaType: 'ProfessionalService',
    schemaServiceName: 'SEO & Digital Marketing Services in Kenya',
    schemaAreaServed: 'Kenya',
};
