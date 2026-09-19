import type { SEOLandingPageData } from '../../../components/landing/seoLandingTypes';

export const data: SEOLandingPageData = {
    metaTitle: 'Data Analytics & AI Experts in Nairobi | Business Intelligence – Bitworks',
    metaDescription: 'Hire data analytics and AI experts in Nairobi. Custom dashboards, machine learning, and predictive analytics for Nairobi businesses. Same-day consultation available.',
    canonicalUrl: 'https://www.bitworkske.com/professional-data-analytics-ai-experts-in-nairobi',
    keywords: [
        'data analytics experts Nairobi',
        'AI developers Nairobi',
        'machine learning Nairobi',
        'business intelligence Nairobi',
        'data science consulting Nairobi',
        'predictive analytics Nairobi Kenya',
        'custom AI solutions Nairobi',
        'data dashboards Nairobi',
    ],

    eyebrow: 'Nairobi\'s Data & AI Specialists',
    h1: 'Data Analytics & AI Experts in Nairobi — Transform Your Data Into Decisions',
    heroSubheadline: 'Nairobi\'s businesses generate massive amounts of data daily. We turn that data into revenue-driving insights with custom dashboards, predictive models, and AI solutions — with in-person collaboration.',
    heroGradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    serviceTitle: 'Data Analytics & AI',
    region: 'Nairobi',

    primaryCTA: 'Get a FREE Data Strategy Session',
    secondaryCTA: 'Meet an AI Expert in Nairobi',
    whatsappMessage: 'Hi Bitworks! I need data analytics and AI solutions for my Nairobi business. Can we meet to discuss?',

    breadcrumbs: [
        { label: 'Services', href: '/services' },
        { label: 'Data Analytics & AI', href: '/data-analytics-ai' },
        { label: 'Nairobi' },
    ],

    painPointsHeading: 'Why Nairobi Businesses Struggle to Extract Value From Their Data',
    painPoints: [
        { problem: 'Data stuck in silos — M-Pesa here, CRM there, spreadsheets everywhere', consequence: 'You can\'t see the full picture because your data lives in 10 different places and never connects.' },
        { problem: 'Monthly reports take days to compile manually', consequence: 'By the time you analyze last month\'s data, it\'s already too late to act on the trends.' },
        { problem: 'No visibility into what\'s actually driving revenue', consequence: 'You\'re investing in marketing and operations but can\'t prove — or improve — ROI.' },
        { problem: 'Foreign analytics tools don\'t fit Kenyan business models', consequence: 'Off-the-shelf dashboards ignore M-Pesa flows, local payment cycles, and Nairobi-specific patterns.' },
        { problem: 'Your competitor just hired a data team — you haven\'t', consequence: 'They\'re making decisions 10x faster and winning the customers you should be serving.' },
    ],

    whyBitworksHeading: 'Why Nairobi\'s Top Companies Choose Bitworks for Data & AI',
    whyBitworks: [
        { title: 'In-Person Data Workshops', description: 'We host collaborative data strategy workshops at our Nairobi office — because understanding your data starts with understanding your business.' },
        { title: 'Nairobi Market Models', description: 'Our ML models are trained on Kenyan market data — M-Pesa patterns, local consumer behavior, and Nairobi-specific trends.' },
        { title: 'Live Dashboard Delivery', description: 'Real-time dashboards that update as your business operates — track sales, payments, and operations from your phone.' },
        { title: 'End-to-End Data Pipeline', description: 'From data collection to visualization, we build the entire pipeline — no need to hire separate data engineers, analysts, and designers.' },
        { title: 'Executive-Ready Reporting', description: 'Beautiful, clear reports designed for boardrooms and investor meetings — not just data scientists.' },
        { title: 'Ongoing Optimization', description: 'We don\'t just deliver and leave. We continuously improve your models and dashboards as your Nairobi business grows.' },
    ],
    proofStat: '"Data-driven insights cut our marketing waste by 40%"  — Nairobi Retail Client',

    /* ── Pricing ── */
    pricing: {
        basic: {
            name: 'Insights Starter',
            price: 'KSh 200,000',
            features: ['Data audit & assessment', 'Basic dashboard setup', 'Up to 3 data sources', 'Monthly reporting', '3 months support'],
        },
        professional: {
            name: 'Professional',
            price: 'KSh 450,000',
            features: ['Custom AI/ML models', 'Advanced dashboards', 'Up to 10 data sources', 'Predictive analytics', 'Real-time insights', 'Team training', '6 months support'],
            popular: true,
        },
        enterprise: {
            name: 'Enterprise',
            price: 'Custom',
            features: ['Full data infrastructure', 'Custom AI solutions', 'Unlimited data sources', 'Dedicated data engineer', 'SLA guarantees', '12 months support', '24/7 monitoring'],
        },
    },

    longTailSections: [
        {
            heading: 'Custom Business Intelligence for Nairobi\'s Corporate Sector',
            paragraphs: [
                'Nairobi is East Africa\'s business capital, with major corporations, banks, insurance companies, and fast-growing tech startups all competing for market share. In this environment, the companies that make the best decisions — fastest — win. Custom business intelligence gives you that edge.',
                'Our Nairobi BI solutions consolidate data from every corner of your business: CRM, ERP, M-Pesa transactions, social media, website analytics, and sales platforms. We build custom dashboards that answer the specific questions your leadership team asks every day: Which products are driving growth? Which regions are underperforming? Where should we invest next quarter?',
                'Every dashboard is designed for Nairobi executives — clean, intuitive, and accessible on mobile. We build automated alerts that notify your team when key metrics shift, and we provide training so your team can explore data independently.',
            ],
            bullets: [
                'Unified data from CRM, M-Pesa, ERP, and marketing platforms',
                'Mobile-optimized dashboards for executives on the move',
                'Automated daily/weekly reports delivered to your inbox',
                'Custom KPIs aligned with your Nairobi business goals',
                'Executive training workshops at our Nairobi office',
            ],
        },
        {
            heading: 'AI-Powered Customer Analytics for Nairobi Markets',
            paragraphs: [
                'Understanding your Nairobi customers at a deep level is the key to growth. Our AI-powered customer analytics platform segments your audience, predicts purchasing behavior, identifies churn risk, and recommends personalized actions — all using the unique data patterns of Nairobi consumers.',
                'Nairobi consumers behave differently from customers in other markets. Mobile payments dominate, SMS marketing has high engagement, social media purchasing is growing rapidly, and brand loyalty patterns differ by neighborhood and demographic. Our models account for all of these Nairobi-specific factors.',
            ],
        },
        {
            heading: 'Data Strategy Consulting for Nairobi Startups',
            paragraphs: [
                'Nairobi startups often collect data from day one but don\'t have the expertise to use it. Our data strategy consulting helps Silicon Savannah startups set up proper data infrastructure, choose the right analytics tools, and build a data-driven culture — without the overhead of a full data team.',
                'We work with iHub alumni, MEST graduates, and independent Nairobi entrepreneurs to create analytics strategies that impress investors and drive growth. From setting up basic Google Analytics to building custom ML models for product recommendations, we meet you where you are and scale with you.',
            ],
            bullets: [
                'Data infrastructure setup and best practices',
                'Tool selection (BigQuery, Tableau, Power BI, custom)',
                'Analytics strategy aligned with fundraising goals',
                'Investor-ready data presentations and reports',
                'Fractional data scientist support as you scale',
            ],
        },
    ],

    stats: [
        { value: '40%', label: 'Cost Savings Average' },
        { value: '20+', label: 'Nairobi Analytics Projects' },
        { value: '5M+', label: 'M-Pesa Records Analyzed' },
        { value: '2x', label: 'Faster Decision Making' },
    ],

    testimonials: [
        { quote: 'Bitworks consolidated our 5 different data sources into one beautiful dashboard. Our Monday meetings went from 2 hours of reporting to 15 minutes of decision-making.', name: 'Samuel Kariuki', role: 'COO, Nairobi Logistics Co.' },
        { quote: 'Their churn prediction model saved us KSh 4M last quarter by identifying at-risk enterprise clients before they left.', name: 'Esther Wambui', role: 'Head of Sales, KenyaCloud' },
        { quote: 'As a Nairobi startup, we needed analytics but couldn\'t afford a data team. Bitworks gave us the insights of a Fortune 500 company at a fraction of the cost.', name: 'Hassan Mohamed', role: 'Founder, AfriTech Solutions' },
    ],

    faqs: [
        { question: 'Can I meet your data analytics team in person in Nairobi?', answer: 'Yes! We offer in-person data strategy workshops and consultations in Nairobi. We believe face-to-face collaboration is essential for understanding your business deeply enough to build effective analytics solutions.' },
        { question: 'How much does data analytics consulting cost in Nairobi?', answer: 'Projects range from KSh 200,000 for a focused dashboard to KSh 2,000,000+ for enterprise BI implementations. We provide transparent pricing during our free strategy session.' },
        { question: 'Can you integrate our M-Pesa and mobile payment data?', answer: 'Yes — M-Pesa data integration is our specialty. We build pipelines that process and analyze M-Pesa transaction data alongside your other business data for a complete financial picture.' },
        { question: 'How fast can you deliver a custom dashboard?', answer: 'A focused dashboard takes 2-4 weeks. Full BI platforms take 8-16 weeks. We deliver in phases so you start getting value from week one.' },
        { question: 'Do we need technical staff to use your analytics solutions?', answer: 'No. We build intuitive, self-service dashboards with drag-and-drop interfaces. We provide comprehensive training for your team. You don\'t need data scientists to use our solutions.' },
        { question: 'Can you help with AI/ML even if we\'re a small Nairobi business?', answer: 'Absolutely. We have solutions at every scale — from simple automated reporting for SMEs to advanced ML models for enterprises. Every Nairobi business has data worth analyzing.' },
        { question: 'What data sources can you connect to?', answer: 'We integrate with M-Pesa, spreadsheets, Google Analytics, CRM systems, ERP platforms, social media APIs, databases, and virtually any digital data source your Nairobi business uses.' },
        { question: 'How do I get started?', answer: 'Click "Get a FREE Data Strategy Session" or WhatsApp us. We\'ll schedule a free consultation (in person or virtual) to understand your data challenges and propose a solution.' },
    ],

    internalLinks: [
        { href: '/services', label: 'All BitWorks Services' },
        { href: '/professional-data-analytics-ai-experts-in-kenya', label: 'Data Analytics Across Kenya' },
        { href: '/professional-web-developers-in-nairobi', label: 'Web Developers in Nairobi' },
        { href: '/professional-business-automation-experts-in-nairobi', label: 'Business Automation in Nairobi' },
        { href: '/professional-seo-digital-marketing-experts-in-nairobi', label: 'SEO & Marketing in Nairobi' },
        { href: '/data-analytics-ai', label: 'Data Analytics & AI Services' },
        { href: '/portfolio', label: 'View Our Portfolio' },
        { href: '/contact', label: 'Contact Us' },
        { href: '/blog', label: 'Read Our Blog' },
    ],

    ctaHeading: 'Your Nairobi Business Data\nHolds the Answers',
    ctaSubheading: 'Stop making decisions based on gut feeling. Let data show you the way forward.',

    schemaType: 'ProfessionalService',
    schemaServiceName: 'Data Analytics & AI Services in Nairobi',
    schemaAreaServed: 'Nairobi',
};
