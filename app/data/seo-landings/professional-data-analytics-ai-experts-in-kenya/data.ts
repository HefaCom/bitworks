import type { SEOLandingPageData } from '../../../components/landing/seoLandingTypes';

export const data: SEOLandingPageData = {
    metaTitle: 'Data Analytics & AI Experts in Kenya | Business Intelligence – Bitworks',
    metaDescription: 'Professional data analytics and AI experts in Kenya. Transform raw data into revenue with machine learning, dashboards, and predictive analytics. Free strategy session.',
    canonicalUrl: 'https://www.bitworkske.com/professional-data-analytics-ai-experts-in-kenya',
    keywords: [
        'data analytics experts Kenya',
        'AI developers Kenya',
        'machine learning Kenya',
        'business intelligence Kenya',
        'data science consulting Kenya',
        'predictive analytics Kenya',
        'custom AI solutions Kenya',
        'data visualization dashboards Kenya',
    ],

    eyebrow: 'Kenya\'s Data & AI Specialists',
    h1: 'Data Analytics & AI Experts in Kenya Who Turn Data Into Revenue',
    heroSubheadline: 'You\'re sitting on a goldmine of data but can\'t extract value from it. Our AI and analytics experts build custom dashboards, predictive models, and automation that transform raw data into actionable insights.',
    heroGradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    serviceTitle: 'Data Analytics & AI',
    region: 'Kenya',

    primaryCTA: 'Get a FREE Data Strategy Session',
    secondaryCTA: 'Speak to an AI Expert Now',
    whatsappMessage: 'Hi Bitworks! I\'m interested in data analytics and AI solutions for my Kenya-based business. Can we discuss?',

    breadcrumbs: [
        { label: 'Services', href: '/services' },
        { label: 'Data Analytics & AI', href: '/data-analytics-ai' },
        { label: 'Kenya' },
    ],

    painPointsHeading: 'The Hidden Cost of Ignoring Your Business Data in Kenya',
    painPoints: [
        { problem: 'Drowning in spreadsheets with no insights', consequence: 'Hours wasted on manual reporting while your competitors make data-driven decisions in minutes.' },
        { problem: 'No idea which customers will churn', consequence: 'You lose valuable clients without warning because you can\'t predict behavior or identify at-risk accounts.' },
        { problem: 'Marketing spend with no tracking', consequence: 'You\'re spending millions on ads but can\'t tell which campaigns actually drive revenue.' },
        { problem: 'Manual inventory and demand forecasting', consequence: 'Overstocking wastes capital. Understocking loses sales. Without predictive analytics, you\'re always guessing wrong.' },
        { problem: 'Competitors are using AI — you\'re not', consequence: 'While you analyze last month\'s data, competitors are using AI to predict next month\'s trends and capture your market share.' },
    ],

    whyBitworksHeading: 'Why Kenyan Businesses Choose Bitworks for Data & AI',
    whyBitworks: [
        { title: 'Local Market Intelligence', description: 'We understand Kenyan data challenges — M-Pesa transaction patterns, mobile usage behavior, and regional market dynamics.' },
        { title: 'Custom AI Models', description: 'No off-the-shelf solutions. We build bespoke machine learning models trained on your specific business data and Kenyan market conditions.' },
        { title: 'Real-Time Dashboards', description: 'Beautiful, interactive dashboards that give you actionable insights at a glance — accessible from any device, anywhere in Kenya.' },
        { title: 'Predictive Analytics', description: 'Forecast customer churn, demand patterns, revenue trends, and market shifts before they happen — so you can act proactively.' },
        { title: 'M-Pesa Data Integration', description: 'We integrate and analyze M-Pesa transaction data to give you deep insights into payment patterns and customer behavior.' },
        { title: 'ROI-Focused Approach', description: 'Every analytics project is tied to measurable business outcomes. We don\'t just deliver reports — we deliver results.' },
    ],
    proofStat: '"Our data-driven insights increased sales conversion by 45% in the first quarter" — Enterprise Client',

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
            heading: 'Business Intelligence Dashboards for Kenyan Enterprises',
            paragraphs: [
                'Making decisions based on gut feeling is risky. Making decisions based on last month\'s spreadsheet is slow. Modern Kenyan businesses need real-time business intelligence dashboards that consolidate data from multiple sources — sales systems, M-Pesa transactions, marketing platforms, and customer databases — into a single, beautiful, actionable view.',
                'At Bitworks, we build custom BI dashboards that connect to your existing data sources, process information in real-time, and present insights through interactive visualizations. Whether you\'re tracking sales performance across Kenyan counties, monitoring marketing campaign ROI, or analyzing customer behavior patterns, our dashboards give you the answers you need — instantly.',
                'Every dashboard is mobile-optimized so you can check business performance from your phone, whether you\'re in a Nairobi boardroom or visiting clients in Mombasa. We also build automated alerts that notify you when key metrics fall outside normal ranges, so you never miss a critical trend.',
            ],
            bullets: [
                'Real-time data from M-Pesa, sales, marketing, and operations',
                'Mobile-friendly dashboards accessible from any device',
                'Automated alerts for critical business metrics',
                'Custom KPI tracking aligned with your business goals',
                'Integration with Excel, Google Sheets, and existing systems',
            ],
        },
        {
            heading: 'Machine Learning & Predictive Analytics for Kenyan Markets',
            paragraphs: [
                'Predictive analytics isn\'t just for Silicon Valley — it\'s for Kenyan businesses that want to stay ahead. From predicting customer churn in your SaaS platform to forecasting demand for your retail products, machine learning models can transform how you do business in Kenya.',
                'Our data scientists build custom ML models trained on Kenyan market data. This matters because consumer behavior in Kenya differs significantly from other markets — M-Pesa payment patterns, seasonal buying cycles tied to local events, and mobile-first browsing habits all require models that understand the local context.',
            ],
        },
        {
            heading: 'Data-Driven Marketing Analytics for Kenyan Businesses',
            paragraphs: [
                'Kenyan businesses spend millions on marketing every year — display ads, social media campaigns, influencer partnerships, SMS marketing — but most can\'t tell which channels actually drive revenue. Without proper marketing analytics, you\'re essentially throwing money at a wall and hoping something sticks.',
                'Our marketing analytics service connects all your advertising channels, tracks the entire customer journey from first click to final purchase (including M-Pesa payment confirmation), and tells you exactly which campaigns generate the highest ROI. We build custom attribution models that account for Kenya\'s unique multi-channel purchase journey.',
            ],
            bullets: [
                'Multi-channel marketing attribution',
                'M-Pesa transaction tracking and conversion analysis',
                'Customer lifetime value (CLV) calculations',
                'Campaign performance dashboards with real-time data',
                'A/B testing frameworks for continuous optimization',
            ],
        },
    ],

    stats: [
        { value: '45%', label: 'Average Revenue Lift' },
        { value: '30+', label: 'Analytics Projects' },
        { value: '10M+', label: 'Data Points Processed' },
        { value: '3x', label: 'Faster Decision Making' },
    ],

    testimonials: [
        { quote: 'Bitworks built us a dashboard that consolidated our M-Pesa data, sales data, and marketing data into one view. We now make decisions in minutes instead of days.', name: 'Charles Mutua', role: 'CFO, Savanna Logistics Kenya' },
        { quote: 'Their predictive model helped us reduce customer churn by 35%. We now know which clients are at risk before they even think about leaving.', name: 'Diana Njoki', role: 'VP Sales, CloudKe Solutions' },
        { quote: 'We were spending KSh 2M monthly on marketing but couldn\'t track ROI. Bitworks built an attribution system that shows us exactly which channels drive revenue.', name: 'Paul Kimani', role: 'Marketing Director, RetailMax Kenya' },
    ],

    faqs: [
        { question: 'What kind of data analytics services do you offer in Kenya?', answer: 'We offer business intelligence dashboards, predictive analytics, machine learning model development, marketing analytics, customer segmentation, churn prediction, demand forecasting, and custom data visualization — all tailored for Kenyan businesses and data sources.' },
        { question: 'How much does data analytics consulting cost in Kenya?', answer: 'Projects range from KSh 200,000 for a focused analytics dashboard to KSh 2,000,000+ for enterprise-wide BI implementations with custom ML models. We provide transparent pricing during our free strategy session.' },
        { question: 'Can you work with M-Pesa transaction data?', answer: 'Absolutely! M-Pesa data integration is one of our specialties. We can analyze payment patterns, track conversions, build revenue dashboards, and create predictive models based on your M-Pesa transaction history.' },
        { question: 'Do we need a lot of data to get started with AI?', answer: 'Not necessarily. While more data generally produces better models, we can start with as little as 3-6 months of business data. We also help you set up proper data collection systems so your analytics capabilities grow over time.' },
        { question: 'How long does it take to build a custom analytics solution?', answer: 'A focused dashboard takes 2-4 weeks. A comprehensive BI platform with ML models takes 8-16 weeks. We provide phased delivery so you start seeing value from week one.' },
        { question: 'Can you integrate with our existing systems (Excel, SAP, Quickbooks)?', answer: 'Yes, we integrate with virtually any data source — Excel, Google Sheets, SAP, Quickbooks, M-Pesa APIs, social media platforms, and custom databases. Our solutions consolidate all your data into a single unified view.' },
        { question: 'Will I need a data science team to maintain the solution?', answer: 'No. Our solutions are designed to be user-friendly with drag-and-drop interfaces and automated reports. We provide training and ongoing support. You don\'t need to hire data scientists — that\'s what we\'re here for.' },
        { question: 'How do you measure ROI on analytics projects?', answer: 'Every project starts with defined KPIs — whether that\'s revenue increase, cost reduction, churn reduction, or efficiency gains. We track these metrics throughout the engagement and provide transparent ROI reports.' },
    ],

    internalLinks: [
        { href: '/services', label: 'All BitWorks Services' },
        { href: '/professional-data-analytics-ai-experts-in-nairobi', label: 'Data Analytics & AI in Nairobi' },
        { href: '/professional-web-developers-in-kenya', label: 'Web Developers in Kenya' },
        { href: '/professional-business-automation-experts-in-kenya', label: 'Business Automation in Kenya' },
        { href: '/professional-seo-digital-marketing-experts-in-kenya', label: 'SEO & Digital Marketing in Kenya' },
        { href: '/data-analytics-ai', label: 'Data Analytics & AI Services' },
        { href: '/portfolio', label: 'View Our Portfolio' },
        { href: '/contact', label: 'Contact Us' },
        { href: '/blog', label: 'Read Our Blog' },
    ],

    ctaHeading: 'Stop Guessing.\nStart Knowing.',
    ctaSubheading: 'Your data has the answers to your biggest business questions. Let us help you find them.',

    schemaType: 'ProfessionalService',
    schemaServiceName: 'Data Analytics & AI Services in Kenya',
    schemaAreaServed: 'Kenya',
};
