import type { SEOLandingPageData } from '../../../components/landing/seoLandingTypes';

export const data: SEOLandingPageData = {
    /* ── SEO Meta ── */
    metaTitle: 'Professional Web Developers in Kenya | Custom Websites That Convert – Bitworks',
    metaDescription: 'Looking for trusted professional web developers in Kenya? Bitworks builds fast, mobile-first, M-Pesa-integrated websites that rank and generate leads. Free audit + quote in 24 hrs.',
    canonicalUrl: 'https://www.bitworkske.com/professional-web-developers-in-kenya',
    keywords: [
        'professional web developers in Kenya',
        'professional web development services Kenya',
        'affordable professional web developers in Kenya for small businesses',
        'best custom web development company in Kenya with M-Pesa integration',
        'reliable web developers Kenya for startups with ongoing support',
        'professional web design Nairobi Kenya that actually generates sales',
        'fast loading SEO optimized websites by expert developers in Kenya',
        'hire professional web developers in Kenya for e-commerce platforms',
    ],

    /* ── Page Content ── */
    eyebrow: 'Trusted Web Development Across Kenya',
    h1: 'Professional Web Developers in Kenya You Can Finally Trust',
    heroSubheadline: 'Stop losing customers every day to slow, outdated, or invisible websites. Get a high-converting, mobile-first site built by Kenya\'s most reliable team — delivered in as little as 14 days.',
    heroGradient: 'from-[#0047AB] via-[#003A8A] to-[#002266]',
    serviceTitle: 'Web Development',
    region: 'Kenya',

    /* ── CTAs ── */
    primaryCTA: 'Get Your FREE Website Audit',
    secondaryCTA: 'Speak to a Real Developer Now',
    whatsappMessage: 'Hi Bitworks! I found you on your website and I\'m interested in professional web development services in Kenya. Can we discuss my project?',

    /* ── Breadcrumbs ── */
    breadcrumbs: [
        { label: 'Services', href: '/services' },
        { label: 'Web Development', href: '/web-development' },
        { label: 'Kenya' },
    ],

    /* ── Pain Points ── */
    painPointsHeading: 'The Expensive Mistakes Most Kenyan Businesses Make With Their Website',
    painPoints: [
        { problem: 'Your website loads slowly on mobile', consequence: 'Customers bounce in under 3 seconds — you lose potential sales every single day.' },
        { problem: 'Your site isn\'t mobile-friendly', consequence: '70%+ of Kenyan traffic is on phones. If it doesn\'t work on mobile, you\'re invisible to most customers.' },
        { problem: 'No M-Pesa or secure payment integration', consequence: 'Abandoned carts everywhere — customers want to pay with M-Pesa and can\'t.' },
        { problem: 'Zero SEO — Google can\'t find you', consequence: 'Your competitors rank #1 while your website sits on page 10, gathering dust.' },
        { problem: 'Built by a cheap freelancer or template site', consequence: 'Looks unprofessional, breaks every 6 months, and drives customers to competitors.' },
    ],

    /* ── Why Bitworks ── */
    whyBitworksHeading: 'Why Smart Kenyan Businesses Choose Bitworks as Their Professional Web Developers',
    whyBitworks: [
        { title: 'Local Kenyan Team', description: 'We understand M-Pesa, Safaricom APIs, and local buyer behavior. No overseas outsourcing — just a team that gets Kenya.' },
        { title: 'Market-Dominator MVPs', description: 'Our packages are built for speed and ROI. Get a professional website that starts generating leads in as little as 14 days.' },
        { title: 'Full SEO From Day One', description: 'SEO isn\'t an expensive add-on — it\'s baked into every build. Your site will rank from the moment it launches.' },
        { title: '100% Ownership + Lifetime Support', description: 'No lock-in contracts. You own your code, your domain, and your data. We provide ongoing support because we want to, not because you\'re trapped.' },
        { title: 'M-Pesa & Payment Integration', description: 'STK Push, C2B, Lipa Na M-Pesa, card payments — we integrate every payment method Kenyan customers actually use.' },
        { title: 'Proven Results', description: 'We\'ve delivered 87+ websites for Kenyan businesses in 2025–2026. Our clients see 3x more online sales within 60 days.' },
    ],
    proofStat: '"We 3x\'d our online sales in 60 days" — Real Kenyan Client',

    /* ── Pricing ── */
    pricing: {
        basic: {
            name: 'Starter',
            price: 'KSh 150,000',
            features: ['5-page responsive website', 'Mobile optimization', 'Basic SEO setup', 'Contact form integration', '3 months support'],
        },
        professional: {
            name: 'Professional',
            price: 'KSh 350,000',
            features: ['10-page responsive website', 'Mobile app (iOS/Android)', 'M-Pesa integration', 'Advanced SEO optimization', 'Admin dashboard', '6 months support', 'Performance optimization'],
            popular: true,
        },
        enterprise: {
            name: 'Enterprise',
            price: 'Custom',
            features: ['Unlimited pages', 'Custom mobile app', 'Multiple payment integrations', 'Advanced analytics', 'Custom features', '12 months support', 'Dedicated project manager'],
        },
    },

    /* ── Long-Tail Sections ── */
    longTailSections: [
        {
            heading: 'Affordable Professional Web Developers in Kenya for Small Businesses & Startups',
            paragraphs: [
                'Starting a business in Kenya is hard enough without worrying about your website. That\'s why we created affordable web development packages specifically designed for Kenyan small businesses and startups. Whether you\'re launching an online store, a service business website, or a corporate platform, our team builds custom solutions that fit your budget and grow with your company.',
                'Unlike template-based solutions that break down after 6 months, our websites are built with clean, modern code using React and Next.js — the same technologies used by top companies worldwide. This means faster loading speeds, better Google rankings, and a professional appearance that builds trust with your customers from the first click.',
                'Every startup package includes mobile optimization, basic SEO setup, contact form integration, and a responsive design that looks stunning on every device. For small businesses ready to scale, our professional packages add M-Pesa integration, admin dashboards, and advanced analytics so you can track exactly how your website is performing.',
            ],
            bullets: [
                'Custom websites starting from KSh 80,000 — no hidden fees',
                'Mobile-first design that works perfectly on every smartphone',
                'M-Pesa STK Push integration for seamless customer payments',
                'Free 3-month support and maintenance included',
                'SEO optimization so Google can find your business',
            ],
        },
        {
            heading: 'Custom E-commerce Websites With M-Pesa Integration Across Kenya',
            paragraphs: [
                'The Kenyan e-commerce market is booming, with online shopping growing by over 30% year-on-year. But most Kenyan e-commerce websites fail because they can\'t process M-Pesa payments, load too slowly on 3G/4G networks, or lack the trust signals that convince customers to buy.',
                'At Bitworks, we build e-commerce platforms that are specifically optimized for the Kenyan market. Our online stores feature seamless M-Pesa STK Push integration, Lipa Na M-Pesa support, card payment processing, and even bank transfer options. We handle the entire payment stack so you can focus on selling products, not debugging payment errors.',
                'Our e-commerce solutions include product management dashboards, inventory tracking, order management, delivery integration, and customer CRM — everything you need to run a profitable online store in Kenya. Plus, every store comes with built-in SEO so your products show up when customers search on Google.',
            ],
        },
        {
            heading: 'Fast, Secure, SEO-Optimized Websites That Rank in Nairobi & Nationwide',
            paragraphs: [
                'Having a website is no longer enough. In 2026, your website needs to load in under 2 seconds, be fully responsive on mobile devices, and be optimized for search engines like Google. If your current website doesn\'t meet all three of these criteria, you\'re losing customers to competitors who do.',
                'Our development process is built around Core Web Vitals — the metrics Google uses to rank websites. Every site we build is tested for Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS) to ensure it meets Google\'s performance standards. This isn\'t optional for us — it\'s foundational.',
                'Security is equally non-negotiable. Every Bitworks website includes SSL certificate setup, secure API endpoints, input validation, and protection against common vulnerabilities like XSS and SQL injection. Your customers\' data is safe, and Google rewards secure websites with higher rankings.',
            ],
            bullets: [
                'Page load times under 2 seconds on 3G networks',
                'Google Core Web Vitals optimization built-in',
                'SSL certificates and enterprise-grade security',
                'Schema markup for rich search results',
                'Mobile-first responsive design for all devices',
                'Continuous performance monitoring and alerts',
            ],
        },
    ],

    /* ── Stats ── */
    stats: [
        { value: '87+', label: 'Websites Delivered' },
        { value: '3x', label: 'Average Sales Increase' },
        { value: '<2s', label: 'Page Load Times' },
        { value: '98%', label: 'Client Satisfaction' },
    ],

    /* ── Testimonials ── */
    testimonials: [
        { quote: 'Bitworks transformed our online presence completely. Our new website loads instantly and we\'ve seen a 300% increase in online inquiries within the first month.', name: 'Sarah Wanjiku', role: 'CEO, FreshMart Kenya' },
        { quote: 'The M-Pesa integration alone has been a game-changer. Our customers can now pay directly on the website and our cart abandonment dropped by 60%.', name: 'James Ochieng', role: 'Founder, TechGadgets Nairobi' },
        { quote: 'As a startup, we needed a professional website that wouldn\'t break the bank. Bitworks delivered beyond expectations — on time and within budget.', name: 'Amina Hassan', role: 'Director, Coastal Tours Mombasa' },
    ],

    /* ── FAQs ── */
    faqs: [
        { question: 'How much do professional web developers in Kenya cost in 2026?', answer: 'Professional web development in Kenya ranges from KSh 80,000 for a business website to KSh 500,000+ for complex e-commerce platforms or custom web applications. At Bitworks, we offer transparent pricing with no hidden fees. Our Starter package begins at KSh 80,000 and includes a 5-page responsive website, mobile optimization, basic SEO, and 1 month of support.' },
        { question: 'How long does it take to build a professional website in Kenya?', answer: 'A typical business website takes 2-4 weeks, while complex e-commerce stores or web applications take 6-12 weeks. We provide detailed timelines during our free consultation and keep you updated throughout the development process with weekly progress reports.' },
        { question: 'Do you serve clients outside Nairobi (Mombasa, Kisumu, Eldoret, Nakuru)?', answer: 'Absolutely! While we\'re based in Kenya, we serve clients nationwide — Mombasa, Kisumu, Eldoret, Nakuru, Thika, and beyond. We conduct meetings via Zoom/Google Meet and deliver the same quality regardless of location. Many of our happiest clients are outside Nairobi.' },
        { question: 'Can you integrate M-Pesa, Lipa Na M-Pesa, and bank payments?', answer: 'Yes! M-Pesa integration is one of our core specialties. We support M-Pesa STK Push, C2B payments, Lipa Na M-Pesa, Airtel Money, card payments via Stripe and Flutterwave, and direct bank transfers. We handle the entire payment infrastructure so your customers can pay however they prefer.' },
        { question: 'Will my new website be mobile-friendly and SEO optimized?', answer: 'Every website we build is mobile-first by design — meaning we design for phones first, then scale up for tablets and desktops. SEO is included in every project: we optimize meta tags, headings, images, page speed, schema markup, and site structure so Google can find and rank your site from day one.' },
        { question: 'Do you offer ongoing maintenance and support after launch?', answer: 'Yes, every project includes a support period (1-12 months depending on your package). After that, we offer affordable maintenance plans starting from KSh 10,000/month that include security updates, content changes, performance monitoring, and priority support.' },
        { question: 'What makes Bitworks different from cheap freelancers or big agencies?', answer: 'Unlike cheap freelancers who disappear after delivery, we provide ongoing support and stand behind our work. Unlike big agencies that charge inflated prices, we keep our costs reasonable because we\'re a lean, efficient team. We combine the reliability of an agency with the affordability and personal attention of a boutique studio.' },
        { question: 'Can you redesign my existing slow or broken website?', answer: 'Absolutely. Website redesigns are one of our most popular services. We\'ll audit your current site, identify performance bottlenecks and UX issues, and rebuild it using modern technology. Most clients see a 2-5x improvement in page speed and a significant increase in conversions after a redesign.' },
        { question: 'Do you provide free consultation and audit?', answer: 'Yes! We offer a completely free website audit and consultation. We\'ll analyze your current website (or your requirements if you don\'t have one yet), provide actionable recommendations, and give you a transparent quote — all with zero obligation.' },
        { question: 'How soon can we start?', answer: 'We can typically start within 3-5 business days of project confirmation. During our free consultation, we\'ll discuss your timeline and ensure we can meet your launch date. Urgent projects can sometimes be accommodated with expedited development.' },
    ],

    /* ── Internal Links ── */
    internalLinks: [
        { href: '/services', label: 'All BitWorks Services' },
        { href: '/professional-web-developers-in-nairobi', label: 'Web Developers in Nairobi' },
        { href: '/professional-mobile-app-developers-in-kenya', label: 'Mobile App Developers in Kenya' },
        { href: '/professional-seo-digital-marketing-experts-in-kenya', label: 'SEO & Digital Marketing in Kenya' },
        { href: '/professional-business-automation-experts-in-kenya', label: 'Business Automation in Kenya' },
        { href: '/web-development', label: 'Web Development Services' },
        { href: '/portfolio', label: 'View Our Portfolio' },
        { href: '/contact', label: 'Contact Us' },
        { href: '/blog', label: 'Read Our Blog' },
    ],

    /* ── Final CTA ── */
    ctaHeading: 'Ready to Stop Losing Money\nWith a Weak Website?',
    ctaSubheading: 'Your competitors are already investing in professional web development. Don\'t let them capture the leads that should be yours.',

    /* ── Schema ── */
    schemaType: 'ProfessionalService',
    schemaServiceName: 'Professional Web Development Services in Kenya',
    schemaAreaServed: 'Kenya',
};
