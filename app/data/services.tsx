import React from 'react';
import {
    Globe,
    Smartphone,
    BarChart3,
    Users,
    Zap,
    Search,
    Code,
    Database,
    Cloud,
    Shield,
    Target,
    TrendingUp,
    CheckCircle,
} from 'lucide-react';

/* ────────────────────────────────────────────
   Types
   ──────────────────────────────────────────── */

export interface ServicePricing {
    basic: { name: string; price: string; features: string[] };
    professional: { name: string; price: string; features: string[]; popular: boolean };
    enterprise: { name: string; price: string; features: string[] };
}

export interface ServiceProcess {
    step: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface ServiceFAQ {
    question: string;
    answer: string;
}

export interface ServiceSEO {
    title: string;
    description: string;
    keywords: string[];
}

export interface SubService {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    icon: React.ReactNode;
    features: string[];
    technologies: string[];
    color: string;
    bgColor: string;
    pricing: ServicePricing;
    process: ServiceProcess[];
    faqs: ServiceFAQ[];
    seo: ServiceSEO;
    subServices?: SubService[];
    /* ── SEO extensions ── */
    painPoints: { problem: string; solution: string }[];
    nearMeKeywords: string[];
    relatedServiceIds: string[];
    cityContent: Record<string, { headline: string; intro: string; localExample: string }>;
}

/* ────────────────────────────────────────────
   Service Definitions
   ──────────────────────────────────────────── */

export const services: Service[] = [
    /* ═══════════════════════════════════════════
       1. Web & Mobile Development
       ═══════════════════════════════════════════ */
    {
        id: 'web-mobile-development',
        title: 'Web & Mobile Development',
        description: 'Build modern, high-performance websites and mobile apps with seamless M-Pesa, PayPal, and card integrations. We design for conversion and scalability.',
        longDescription: 'Transform your business with cutting-edge web and mobile applications designed specifically for the Kenyan market. Our development team specializes in creating responsive, fast-loading websites and mobile apps that integrate seamlessly with local payment systems like M-Pesa, while ensuring optimal performance across all devices.',
        icon: <Globe className="w-12 h-12" />,
        features: [
            'Responsive design for all devices',
            'M-Pesa and payment integrations',
            'SEO optimized for local search',
            'Fast loading and performance',
            'Scalable architecture',
            'Progressive Web Apps (PWA)',
            'iOS and Android development',
            'Custom web applications',
            'E-commerce solutions',
            'Content management systems',
            'API development and integration',
            'Third-party service integrations',
        ],
        technologies: ['React', 'Next.js', 'React Native', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'AWS', 'Vercel'],
        color: 'from-blue-500 to-blue-600',
        bgColor: 'bg-blue-50',
        subServices: [
            {
                id: 'web-development',
                title: 'Web Development',
                description: 'Custom, high-performance websites and web applications built with Next.js and React.',
                icon: <Globe className="w-8 h-8" />,
            },
            {
                id: 'mobile-app-development',
                title: 'Mobile App Development',
                description: 'Native and cross-platform mobile apps for iOS and Android using React Native.',
                icon: <Smartphone className="w-8 h-8" />,
            },
        ],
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
        process: [
            { step: '01', title: 'Discovery & Planning', description: 'We analyze your business requirements, target audience, and technical needs to create a comprehensive project plan.', icon: <Code className="w-8 h-8" /> },
            { step: '02', title: 'Design & Prototyping', description: 'Our designers create wireframes, mockups, and interactive prototypes to visualize your solution.', icon: <Database className="w-8 h-8" /> },
            { step: '03', title: 'Development & Testing', description: 'We build your application using modern technologies with rigorous testing at every step.', icon: <Cloud className="w-8 h-8" /> },
            { step: '04', title: 'Deployment & Support', description: 'We launch your solution and provide ongoing support to ensure optimal performance.', icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How long does it take to develop a website?', answer: 'A typical website takes 4-8 weeks depending on complexity. Mobile apps usually take 8-12 weeks. We provide detailed timelines during the planning phase.' },
            { question: 'Do you provide ongoing maintenance?', answer: 'Yes, we offer maintenance packages starting from KSh 25,000/month including updates, security patches, and technical support.' },
            { question: 'Can you integrate M-Pesa payments?', answer: 'Absolutely! We have extensive experience with M-Pesa integration and can set up both STK Push and C2B payment methods.' },
            { question: 'Do you work with existing systems?', answer: 'Yes, we can integrate with your existing CRM, ERP, or other business systems through APIs and custom integrations.' },
        ],
        seo: {
            title: 'Web & Mobile Development Services Kenya | BitWorks',
            description: 'Professional web and mobile app development services in Kenya. Custom websites, mobile apps, M-Pesa integration, and e-commerce solutions. Get a free quote today!',
            keywords: ['web development Kenya', 'mobile app development Kenya', 'M-Pesa integration', 'e-commerce Kenya', 'website design Nairobi', 'React development Kenya'],
        },
        /* SEO extensions */
        painPoints: [
            { problem: 'Your website loads slowly and visitors leave before it finishes', solution: 'We build performance-first sites that load in under 2 seconds on 3G networks.' },
            { problem: 'You\'re losing sales because your site isn\'t mobile-friendly', solution: 'Every project starts mobile-first — 80%+ of Kenyan traffic is mobile.' },
            { problem: 'Customers can\'t pay with M-Pesa on your website', solution: 'We integrate M-Pesa STK Push, C2B, and card payments seamlessly.' },
            { problem: 'Your competitors rank higher on Google than you do', solution: 'Our builds include on-page SEO, schema markup, and Core Web Vitals optimization.' },
        ],
        nearMeKeywords: [
            'web development near me',
            'web design near me',
            'website developer near me Kenya',
            'mobile app developer near me',
            'affordable web design near me',
        ],
        relatedServiceIds: ['web-development', 'mobile-app-development', 'seo-optimization', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'Web & Mobile Development in Nairobi', intro: 'Nairobi is the tech capital of East Africa. We build digital solutions that help Nairobi businesses compete locally and globally.', localExample: 'From Westlands startups to CBD enterprises, we\'ve delivered M-Pesa-integrated platforms that handle thousands of daily transactions.' },
            mombasa: { headline: 'Web & Mobile Development in Mombasa', intro: 'Mombasa\'s tourism and port economy needs digital solutions that work offline and load fast on coastal 3G networks.', localExample: 'We\'ve built booking platforms for coastal hotels and logistics tracking apps for port businesses.' },
            nakuru: { headline: 'Web & Mobile Development in Nakuru', intro: 'Nakuru\'s growing retail and agri-business sector needs modern websites and apps to reach customers beyond the Rift Valley.', localExample: 'We\'ve helped Nakuru-based agri-dealers launch e-commerce stores with M-Pesa checkout.' },
            kisumu: { headline: 'Web & Mobile Development in Kisumu', intro: 'Kisumu businesses around Lake Victoria need digital tools that bridge the gap between traditional commerce and modern tech.', localExample: 'Our fish-market ordering platform connects Kisumu suppliers with buyers across Western Kenya.' },
            eldoret: { headline: 'Web & Mobile Development in Eldoret', intro: 'Eldoret\'s athletics and agri-business economy is going digital. We build the platforms that power this growth.', localExample: 'We\'ve developed sports management apps and farm-to-market platforms for the North Rift region.' },
            thika: { headline: 'Web & Mobile Development in Thika', intro: 'Thika\'s industrial and manufacturing sector needs digital infrastructure to compete in the modern marketplace.', localExample: 'We\'ve built inventory management systems and B2B platforms for Thika-based manufacturers.' },
            ruiru: { headline: 'Web & Mobile Development in Ruiru', intro: 'Ruiru is one of Kenya\'s fastest-growing towns. Local businesses need websites and apps that match this rapid growth.', localExample: 'We\'ve helped Ruiru real estate firms launch property listing platforms with virtual tour integration.' },
            // Uganda
            kampala: { headline: 'Web & Mobile Development in Kampala', intro: 'Kampala is East Africa\'s fastest-growing tech hub. We build digital products that help Ugandan businesses scale across the region.', localExample: 'We\'ve delivered mobile money-integrated e-commerce platforms for Kampala retailers serving thousands of daily customers.' },
            entebbe: { headline: 'Web & Mobile Development in Entebbe', intro: 'Entebbe\'s tourism and hospitality sector needs digital solutions that impress international visitors.', localExample: 'We\'ve built online booking platforms for Entebbe-based tour operators and lakeside resorts.' },
            // Somalia
            mogadishu: { headline: 'Web & Mobile Development in Mogadishu', intro: 'Mogadishu\'s booming private sector needs modern digital infrastructure to compete in the regional market.', localExample: 'We\'ve built telecom service portals and trade platforms for Mogadishu businesses handling cross-border commerce.' },
            hargeisa: { headline: 'Web & Mobile Development in Hargeisa', intro: 'Hargeisa\'s thriving trade and fintech ecosystem demands world-class web and mobile solutions.', localExample: 'We\'ve developed mobile money dashboards and remittance tracking apps for Hargeisa-based financial services.' },
            // South Africa
            johannesburg: { headline: 'Web & Mobile Development in Johannesburg', intro: 'Johannesburg is Africa\'s financial capital. We build enterprise-grade digital solutions for Joburg businesses.', localExample: 'We\'ve delivered fintech platforms and enterprise dashboards for Sandton-based financial services firms.' },
            'cape-town': { headline: 'Web & Mobile Development in Cape Town', intro: 'Cape Town\'s world-class startup ecosystem deserves equally world-class digital products.', localExample: 'We\'ve built SaaS platforms and creative agency websites for Cape Town\'s vibrant tech scene.' },
            durban: { headline: 'Web & Mobile Development in Durban', intro: 'Durban\'s port and manufacturing economy needs digital tools that drive operational efficiency.', localExample: 'We\'ve developed logistics tracking platforms and supplier portals for Durban-based businesses.' },
            // Egypt
            cairo: { headline: 'Web & Mobile Development in Cairo', intro: 'Cairo is Africa\'s largest market. We build scalable digital solutions for Egypt\'s rapidly growing tech ecosystem.', localExample: 'We\'ve delivered multi-language e-commerce platforms and fintech apps serving millions across Greater Cairo.' },
            alexandria: { headline: 'Web & Mobile Development in Alexandria', intro: 'Alexandria\'s trade and tourism economy needs modern web and mobile presence to reach global audiences.', localExample: 'We\'ve built maritime logistics platforms and tourism booking apps for Alexandria-based businesses.' },
            // Morocco
            casablanca: { headline: 'Web & Mobile Development in Casablanca', intro: 'Casablanca is Morocco\'s business capital and Africa\'s gateway. We build digital solutions for this strategic market.', localExample: 'We\'ve developed financial services platforms and trade management systems for Casablanca Finance City firms.' },
            marrakesh: { headline: 'Web & Mobile Development in Marrakesh', intro: 'Marrakesh\'s tourism and creative economy needs stunning digital experiences that match the city\'s beauty.', localExample: 'We\'ve built boutique hotel booking platforms and artisan marketplace apps for Marrakesh businesses.' },
            // Saudi Arabia
            riyadh: { headline: 'Web & Mobile Development in Riyadh', intro: 'Riyadh is the epicenter of Vision 2030 digital transformation. We build the platforms that power this future.', localExample: 'We\'ve delivered government-grade enterprise platforms and startup MVPs for Riyadh\'s booming tech scene.' },
            jeddah: { headline: 'Web & Mobile Development in Jeddah', intro: 'Jeddah\'s commercial hub needs digital solutions that serve both local businesses and international visitors.', localExample: 'We\'ve built e-commerce platforms and tourism apps for Jeddah\'s vibrant commercial sector.' },
            dammam: { headline: 'Web & Mobile Development in Dammam', intro: 'Dammam\'s diversifying economy, from oil & gas to tech, needs modern digital infrastructure.', localExample: 'We\'ve developed industrial management platforms and B2B marketplaces for Eastern Province businesses.' },
        },
    },

    /* ═══════════════════════════════════════════
       2. Web Development (sub-service)
       ═══════════════════════════════════════════ */
    {
        id: 'web-development',
        title: 'Web Development',
        description: 'Create impactful, responsive websites and web applications tailored to your business needs.',
        longDescription: 'Our web development service focuses on building fast, secure, and SEO-friendly websites using the latest technologies like Next.js and React. Whether you need a corporate website, an e-commerce platform, or a custom web application, we deliver solutions that drive growth and user engagement.',
        icon: <Globe className="w-12 h-12" />,
        features: [
            'Custom React/Next.js Development',
            'Responsive & Mobile-First Design',
            'SEO Optimization & Performance Tuning',
            'E-commerce & M-Pesa Integration',
            'CMS Development (Sanity, Strapi)',
            'API Integration & Development',
            'Progressive Web Apps (PWA)',
            'Website Maintenance & Support',
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
        color: 'from-cyan-500 to-blue-500',
        bgColor: 'bg-cyan-50',
        pricing: {
            basic: {
                name: 'Business Website',
                price: 'KSh 80,000',
                features: ['5-page custom design', 'Mobile responsive', 'Contact form', 'Basic SEO', '1 month support'],
            },
            professional: {
                name: 'E-commerce / App',
                price: 'KSh 180,000',
                features: ['Online store / Web App', 'Payment integration (M-Pesa)', 'Admin dashboard', 'Advanced SEO', '3 months support'],
                popular: true,
            },
            enterprise: {
                name: 'Custom Platform',
                price: 'Custom',
                features: ['Complex web platform', 'Custom APIs', 'Scalable architecture', 'Advanced security', 'Priority support'],
            },
        },
        process: [
            { step: '01', title: 'Planning & Design', description: 'We map out the user journey and design high-fidelity mockups.', icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Development', description: 'We code your website using modern frameworks for speed and security.', icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Testing & Launch', description: 'Thorough testing across devices before going live.', icon: <CheckCircle className="w-8 h-8" /> },
            { step: '04', title: 'Growth', description: 'Ongoing support and optimization for better results.', icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Do you use templates?', answer: 'No, we build custom websites tailored to your specific brand and requirements using code for better performance and flexibility.' },
            { question: 'Is hosting included?', answer: 'We can help you set up hosting on platforms like Vercel or local providers, but hosting fees are typically separate.' },
        ],
        seo: {
            title: 'Web Development Services Kenya | Custom Websites | BitWorks',
            description: 'Expert web development in Kenya. Custom websites, e-commerce stores, and web applications built with React and Next.js.',
            keywords: ['web design Kenya', 'website development Nairobi', 'custom websites Kenya', 'React developers Kenya'],
        },
        painPoints: [
            { problem: 'Your current website looks outdated and unprofessional', solution: 'We design modern, brand-aligned websites that build trust and convert visitors.' },
            { problem: 'You need an e-commerce store but don\'t know where to start', solution: 'We build complete online stores with M-Pesa, inventory management, and admin dashboards.' },
            { problem: 'Your website isn\'t showing up on Google', solution: 'Every site we build includes technical SEO, structured data, and performance optimization.' },
        ],
        nearMeKeywords: [
            'web development near me',
            'web design near me Kenya',
            'affordable web design near me',
            'website designer near me',
            'e-commerce website near me',
        ],
        relatedServiceIds: ['web-mobile-development', 'mobile-app-development', 'seo-optimization'],
        cityContent: {
            nairobi: { headline: 'Custom Web Development in Nairobi', intro: 'From startup MVPs to enterprise platforms, we help Nairobi businesses build websites that convert.', localExample: 'We\'ve built high-traffic e-commerce platforms for Nairobi retailers handling thousands of M-Pesa transactions daily.' },
            mombasa: { headline: 'Web Development Services in Mombasa', intro: 'Coastal businesses need websites that showcase their services and accept payments online.', localExample: 'We\'ve created booking and reservation systems for Mombasa\'s hospitality industry.' },
            nakuru: { headline: 'Web Development in Nakuru', intro: 'Nakuru businesses are going digital. We build the websites that make it happen.', localExample: 'We\'ve launched online catalogs for Nakuru agro-dealers with delivery tracking.' },
            kisumu: { headline: 'Web Development in Kisumu', intro: 'Western Kenya deserves world-class digital presence. We make it happen from Kisumu.', localExample: 'We\'ve built community marketplace platforms connecting Lake Victoria region businesses.' },
            eldoret: { headline: 'Web Development in Eldoret', intro: 'Eldoret\'s entrepreneurial spirit deserves a strong digital foundation.', localExample: 'We\'ve created sports event platforms and farm produce marketplaces for the Eldoret region.' },
            thika: { headline: 'Web Development in Thika', intro: 'Thika\'s industrial businesses need professional online presence.', localExample: 'We\'ve built B2B catalog websites for Thika\'s manufacturing sector.' },
            ruiru: { headline: 'Web Development in Ruiru', intro: 'Fast-growing Ruiru businesses need fast-loading, modern websites.', localExample: 'We\'ve developed property listing platforms for Ruiru\'s booming real estate market.' },
            kampala: { headline: 'Web Development in Kampala', intro: 'Kampala businesses need professional websites that build trust and convert visitors into customers.', localExample: 'We\'ve built high-converting corporate websites and online stores for Kampala enterprises.' },
            entebbe: { headline: 'Web Development in Entebbe', intro: 'Entebbe\'s tourism businesses need beautiful, fast-loading websites that rank in international search.', localExample: 'We\'ve created stunning portfolio websites for Entebbe safari and tour companies.' },
            mogadishu: { headline: 'Web Development in Mogadishu', intro: 'Mogadishu\'s rapidly growing businesses need a strong online presence to capture market share.', localExample: 'We\'ve built corporate websites and online catalogs for Mogadishu\'s thriving trade sector.' },
            hargeisa: { headline: 'Web Development in Hargeisa', intro: 'Hargeisa businesses can reach diaspora and international markets through professional websites.', localExample: 'We\'ve developed bilingual websites for Hargeisa-based remittance and trade companies.' },
            johannesburg: { headline: 'Web Development in Johannesburg', intro: 'Joburg\'s competitive market demands websites that stand out and perform. We deliver exactly that.', localExample: 'We\'ve built enterprise web portals and fintech dashboards for Johannesburg financial firms.' },
            'cape-town': { headline: 'Web Development in Cape Town', intro: 'Cape Town\'s design-conscious market expects beautiful, performant websites.', localExample: 'We\'ve created award-worthy websites for Cape Town creative agencies and tech startups.' },
            durban: { headline: 'Web Development in Durban', intro: 'Durban businesses need websites that showcase their products and services to a growing market.', localExample: 'We\'ve built e-commerce and B2B websites for Durban\'s manufacturing and logistics sectors.' },
            cairo: { headline: 'Web Development in Cairo', intro: 'Cairo\'s massive market needs websites that handle high traffic and support Arabic and English.', localExample: 'We\'ve delivered multi-language e-commerce websites for Cairo retailers with millions of monthly visitors.' },
            alexandria: { headline: 'Web Development in Alexandria', intro: 'Alexandria businesses need modern websites that connect them to Egyptian and international markets.', localExample: 'We\'ve built trade portals and tourism websites for Alexandria-based companies.' },
            casablanca: { headline: 'Web Development in Casablanca', intro: 'Casablanca\'s international business hub demands websites that reflect global standards.', localExample: 'We\'ve created corporate websites for Casablanca Finance City firms serving African and European clients.' },
            marrakesh: { headline: 'Web Development in Marrakesh', intro: 'Marrakesh\'s tourism economy needs websites that captivate visitors before they even arrive.', localExample: 'We\'ve built immersive hotel and riad booking websites for Marrakesh\'s hospitality sector.' },
            riyadh: { headline: 'Web Development in Riyadh', intro: 'Riyadh\'s Vision 2030-driven economy needs world-class websites for a new generation of businesses.', localExample: 'We\'ve built government-compliant corporate websites and startup landing pages across Riyadh.' },
            jeddah: { headline: 'Web Development in Jeddah', intro: 'Jeddah\'s diverse economy needs websites that serve local customers and global visitors alike.', localExample: 'We\'ve developed retail e-commerce platforms and service directory websites for Jeddah businesses.' },
            dammam: { headline: 'Web Development in Dammam', intro: 'Dammam\'s industrial and tech sectors need professional web presence to attract partners and clients.', localExample: 'We\'ve built corporate websites and procurement portals for Eastern Province energy companies.' },
        },
    },

    /* ═══════════════════════════════════════════
       3. Mobile App Development (sub-service)
       ═══════════════════════════════════════════ */
    {
        id: 'mobile-app-development',
        title: 'Mobile App Development',
        description: 'Launch high-quality iOS and Android apps that users love.',
        longDescription: 'We specialize in building cross-platform mobile applications using React Native. This allows us to deliver native-like performance for both iOS and Android from a single codebase, reducing development time and cost while maintaining high quality.',
        icon: <Smartphone className="w-12 h-12" />,
        features: [
            'iOS & Android Apps (React Native)',
            'App Store & Play Store Deployment',
            'Push Notifications',
            'Offline Functionality',
            'Maps & Location Services',
            'Camera & Hardware Integration',
            'In-App Purchases',
            'User Authentication',
        ],
        technologies: ['React Native', 'Expo', 'Firebase', 'Redux', 'TypeScript', 'Node.js'],
        color: 'from-indigo-500 to-purple-600',
        bgColor: 'bg-indigo-50',
        pricing: {
            basic: {
                name: 'MVP App',
                price: 'KSh 250,000',
                features: ['Core features only', 'iOS & Android', 'Basic UI/UX', 'Firebase backend', '2 months support'],
            },
            professional: {
                name: 'Pro App',
                price: 'KSh 500,000',
                features: ['Full feature set', 'Custom UI/UX design', 'Advanced backend', 'Push notifications', '6 months support'],
                popular: true,
            },
            enterprise: {
                name: 'Enterprise Solution',
                price: 'Custom',
                features: ['Complex ecosystem', 'Custom integrations', 'High security', 'Dedicated team', 'SLA support'],
            },
        },
        process: [
            { step: '01', title: 'App Strategy', description: 'Defining core features, user flow, and technical architecture.', icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'UI/UX Design', description: 'Creating intuitive and engaging mobile interfaces.', icon: <Zap className="w-8 h-8" /> },
            { step: '03', title: 'App Development', description: 'Building the app with React Native for peak performance.', icon: <Code className="w-8 h-8" /> },
            { step: '04', title: 'Store Launch', description: 'Handling submission and approval on Apple App Store and Google Play.', icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Does the price include both iOS and Android?', answer: 'Yes! Since we use React Native, we build for both platforms simultaneously, saving you time and money.' },
            { question: 'Who owns the code?', answer: 'You have full ownership of the source code and intellectual property once the project is paid for.' },
        ],
        seo: {
            title: 'Mobile App Development Kenya | iOS Android Apps | BitWorks',
            description: 'Top-rated mobile app development in Kenya. Native iOS and Android apps built with React Native. Get your app idea built today.',
            keywords: ['mobile apps Kenya', 'android app development Nairobi', 'iOS developers Kenya', 'React Native Kenya'],
        },
        painPoints: [
            { problem: 'You have an app idea but don\'t know how to build it', solution: 'We take you from concept to published app on both stores in weeks, not months.' },
            { problem: 'Your existing app crashes, is slow, or has poor reviews', solution: 'We rebuild or optimize your app for 5-star performance and user satisfaction.' },
            { problem: 'Building separate iOS and Android apps is too expensive', solution: 'React Native lets us build both from one codebase — cutting cost and time by 40%.' },
        ],
        nearMeKeywords: [
            'mobile app development near me',
            'app developers near me',
            'app developer near me Kenya',
            'iOS developer near me',
            'Android developer near me',
        ],
        relatedServiceIds: ['web-mobile-development', 'web-development', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'Mobile App Development in Nairobi', intro: 'Nairobi is the app capital of Africa. We build the apps that Nairobi businesses use to grow.', localExample: 'We\'ve published fintech and logistics apps used by thousands of Nairobi residents daily.' },
            mombasa: { headline: 'Mobile App Development in Mombasa', intro: 'Mombasa businesses need apps that work reliably on the coast, even with variable connectivity.', localExample: 'We\'ve built tourism booking apps with offline functionality for Mombasa tour operators.' },
            nakuru: { headline: 'Mobile App Development in Nakuru', intro: 'Nakuru entrepreneurs are embracing mobile-first business. We build the apps to power it.', localExample: 'We\'ve developed inventory and order-tracking apps for Nakuru-based retail chains.' },
            kisumu: { headline: 'Mobile App Development in Kisumu', intro: 'Western Kenya\'s mobile-first market needs apps that solve real local problems.', localExample: 'We\'ve built fish-market and supply-chain apps for the Lake Victoria trade network.' },
            eldoret: { headline: 'Mobile App Development in Eldoret', intro: 'From athletics management to farm logistics, Eldoret needs mobile solutions that move fast.', localExample: 'We\'ve developed athlete training and performance tracking apps for Eldoret\'s sports community.' },
            thika: { headline: 'Mobile App Development in Thika', intro: 'Thika\'s manufacturing and industrial sectors need mobile tools to run operations efficiently.', localExample: 'We\'ve built production-tracking and worker-management apps for Thika factories.' },
            ruiru: { headline: 'Mobile App Development in Ruiru', intro: 'Ruiru\'s rapid growth demands mobile apps that keep up with its pace.', localExample: 'We\'ve created tenant management and property-viewing apps for Ruiru real estate firms.' },
            kampala: { headline: 'Mobile App Development in Kampala', intro: 'Kampala\'s mobile-first market is primed for apps that solve real problems. We build them.', localExample: 'We\'ve published mobile money and ride-sharing apps used by thousands of Kampala residents.' },
            entebbe: { headline: 'Mobile App Development in Entebbe', intro: 'Entebbe\'s tourism and travel sector needs mobile apps that delight international visitors.', localExample: 'We\'ve developed airport transfer and tour booking apps for Entebbe-based travel companies.' },
            mogadishu: { headline: 'Mobile App Development in Mogadishu', intro: 'Mogadishu\'s young, mobile-first population needs apps that power commerce and communication.', localExample: 'We\'ve built mobile payment and marketplace apps for Mogadishu\'s growing digital economy.' },
            hargeisa: { headline: 'Mobile App Development in Hargeisa', intro: 'Hargeisa\'s mobile money revolution needs reliable, well-designed apps.', localExample: 'We\'ve developed remittance tracking and livestock trading apps for the Hargeisa market.' },
            johannesburg: { headline: 'Mobile App Development in Johannesburg', intro: 'Joburg\'s tech-savvy market demands polished, high-performance mobile experiences.', localExample: 'We\'ve built fintech and on-demand delivery apps for Johannesburg\'s competitive market.' },
            'cape-town': { headline: 'Mobile App Development in Cape Town', intro: 'Cape Town\'s startup ecosystem needs beautifully designed apps that users love.', localExample: 'We\'ve developed SaaS mobile apps and wellness platforms for Cape Town startups.' },
            durban: { headline: 'Mobile App Development in Durban', intro: 'Durban businesses need mobile apps that improve operations and customer engagement.', localExample: 'We\'ve built logistics tracking and tourism guide apps for the Durban metro area.' },
            cairo: { headline: 'Mobile App Development in Cairo', intro: 'Cairo\'s 22M+ population is increasingly mobile-first. We build apps that reach this massive audience.', localExample: 'We\'ve delivered ride-hailing and food delivery apps serving millions across Greater Cairo.' },
            alexandria: { headline: 'Mobile App Development in Alexandria', intro: 'Alexandria businesses need mobile apps that connect them to Egypt\'s digital consumers.', localExample: 'We\'ve built tourism and e-commerce apps tailored for the Alexandria market.' },
            casablanca: { headline: 'Mobile App Development in Casablanca', intro: 'Casablanca\'s growing mobile market needs apps that serve French and Arabic-speaking users.', localExample: 'We\'ve developed multi-language fintech and retail apps for Casablanca businesses.' },
            marrakesh: { headline: 'Mobile App Development in Marrakesh', intro: 'Marrakesh\'s tourism and hospitality industry needs mobile apps that enhance the visitor experience.', localExample: 'We\'ve built city-guide and booking apps for Marrakesh\'s tourism businesses.' },
            riyadh: { headline: 'Mobile App Development in Riyadh', intro: 'Riyadh\'s Vision 2030 is driving massive demand for mobile apps across every sector.', localExample: 'We\'ve built government services and fintech apps for Riyadh\'s digital transformation initiatives.' },
            jeddah: { headline: 'Mobile App Development in Jeddah', intro: 'Jeddah\'s commercial sector needs mobile apps that serve both business and consumer markets.', localExample: 'We\'ve developed retail and Hajj/Umrah services apps for Jeddah businesses.' },
            dammam: { headline: 'Mobile App Development in Dammam', intro: 'Dammam\'s industrial sector is going mobile. We build the apps that drive productivity.', localExample: 'We\'ve built field operations and asset management apps for Eastern Province energy companies.' },
        },
    },

    /* ═══════════════════════════════════════════
       4. Data Analytics & AI
       ═══════════════════════════════════════════ */
    {
        id: 'data-analytics-ai',
        title: 'Data Analytics & AI',
        description: 'Turn raw business data into actionable insights. We offer dashboards, predictive analytics, and churn models that help you grow smarter.',
        longDescription: 'Unlock the power of your data with our comprehensive analytics and AI solutions. We help Kenyan businesses make data-driven decisions through custom dashboards, predictive models, and machine learning algorithms tailored to your industry and market needs.',
        icon: <BarChart3 className="w-12 h-12" />,
        features: [
            'Real-time business dashboards',
            'Predictive analytics models',
            'Customer behavior insights',
            'Automated reporting',
            'AI-powered recommendations',
            'Machine learning solutions',
            'Data visualization',
            'Business intelligence',
            'Churn prediction models',
            'Sales forecasting',
            'Market trend analysis',
            'Custom data pipelines',
        ],
        technologies: ['Python', 'TensorFlow', 'Pandas', 'Tableau', 'Power BI', 'SQL', 'R', 'Scikit-learn', 'AWS', 'Google Cloud'],
        color: 'from-emerald-500 to-emerald-600',
        bgColor: 'bg-emerald-50',
        pricing: {
            basic: {
                name: 'Analytics Starter',
                price: 'KSh 200,000',
                features: ['Basic dashboard setup', 'Data visualization', 'Monthly reports', '3 data sources', '2 months support'],
            },
            professional: {
                name: 'AI Professional',
                price: 'KSh 500,000',
                features: ['Advanced analytics dashboard', 'Predictive models', 'Real-time reporting', '5 data sources', 'Custom visualizations', '6 months support', 'API integrations'],
                popular: true,
            },
            enterprise: {
                name: 'Enterprise AI',
                price: 'Custom',
                features: ['Custom AI solutions', 'Machine learning models', 'Unlimited data sources', 'Real-time analytics', 'Custom algorithms', '12 months support', 'Dedicated data scientist'],
            },
        },
        process: [
            { step: '01', title: 'Data Assessment', description: 'We analyze your current data infrastructure and identify opportunities for improvement.', icon: <Database className="w-8 h-8" /> },
            { step: '02', title: 'Model Development', description: 'Our data scientists develop custom models and algorithms for your specific use case.', icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Dashboard Creation', description: 'We build intuitive dashboards and visualizations to present your data insights.', icon: <Cloud className="w-8 h-8" /> },
            { step: '04', title: 'Deployment & Training', description: 'We deploy your solution and train your team on how to use the new tools.', icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'What types of data can you analyze?', answer: 'We can work with any structured or unstructured data including sales data, customer information, website analytics, social media data, and more.' },
            { question: 'Do I need technical knowledge to use your analytics tools?', answer: 'No, our dashboards are designed to be user-friendly. We also provide training and documentation for your team.' },
            { question: 'How accurate are your predictive models?', answer: 'Our models typically achieve 85-95% accuracy depending on data quality and complexity. We continuously monitor and improve model performance.' },
            { question: 'Can you integrate with our existing systems?', answer: 'Yes, we can integrate with most business systems including CRMs, ERPs, databases, and cloud platforms through APIs and custom connectors.' },
        ],
        seo: {
            title: 'Data Analytics & AI Services Kenya | Business Intelligence | BitWorks',
            description: 'Transform your business with data analytics and AI solutions in Kenya. Custom dashboards, predictive analytics, machine learning, and business intelligence services.',
            keywords: ['data analytics Kenya', 'business intelligence Kenya', 'AI services Kenya', 'machine learning Kenya', 'predictive analytics', 'data visualization Kenya'],
        },
        painPoints: [
            { problem: 'You\'re overwhelmed by spreadsheets and can\'t see the big picture', solution: 'We replace spreadsheet chaos with real-time dashboards that tell you exactly what\'s happening.' },
            { problem: 'You\'re making business decisions based on gut feeling, not data', solution: 'Our predictive models give you data-backed insights for confident decision-making.' },
            { problem: 'You don\'t know which customers are about to leave', solution: 'Our churn prediction models alert you before customers drop off, so you can act early.' },
            { problem: 'Your reports take days to compile and are already outdated', solution: 'Automated real-time reporting means insights are always current and accessible.' },
        ],
        nearMeKeywords: [
            'data analytics near me',
            'AI services near me',
            'business intelligence near me',
            'data scientist near me Kenya',
            'predictive analytics near me',
        ],
        relatedServiceIds: ['automation-integration', 'web-mobile-development', 'seo-optimization'],
        cityContent: {
            nairobi: { headline: 'Data Analytics & AI in Nairobi', intro: 'Nairobi\'s data-rich economy needs AI-powered insights to stay ahead. We turn your data into revenue.', localExample: 'We\'ve built real-time sales dashboards for Nairobi retailers that reduced stockouts by 40%.' },
            mombasa: { headline: 'Data Analytics & AI in Mombasa', intro: 'Optimize your coastal logistics and tourism operations with data-driven intelligence.', localExample: 'We\'ve developed port logistics analytics that improved container processing efficiency by 25%.' },
            nakuru: { headline: 'Data Analytics & AI in Nakuru', intro: 'Nakuru\'s agricultural sector generates massive data. We help you make sense of it.', localExample: 'We\'ve built crop-yield prediction models for Rift Valley farmers that improved harvest planning.' },
            kisumu: { headline: 'Data Analytics & AI in Kisumu', intro: 'Western Kenya businesses can leverage data analytics for smarter growth decisions.', localExample: 'We\'ve created market intelligence dashboards for Kisumu-based distributors.' },
            eldoret: { headline: 'Data Analytics & AI in Eldoret', intro: 'From sports performance analytics to agricultural forecasting, Eldoret is ready for AI.', localExample: 'We\'ve built athlete performance tracking and prediction systems for Eldoret training camps.' },
            thika: { headline: 'Data Analytics & AI in Thika', intro: 'Thika\'s manufacturing output benefits from AI-driven quality control and demand forecasting.', localExample: 'We\'ve implemented production quality analytics for Thika manufacturing plants.' },
            ruiru: { headline: 'Data Analytics & AI in Ruiru', intro: 'Growing businesses in Ruiru need data insights to scale efficiently.', localExample: 'We\'ve built customer analytics platforms for Ruiru-based retail chains.' },
            kampala: { headline: 'Data Analytics & AI in Kampala', intro: 'Kampala\'s growing businesses generate vast data. We turn it into competitive advantage.', localExample: 'We\'ve built real-time market analytics dashboards for Kampala-based FMCG distributors.' },
            entebbe: { headline: 'Data Analytics & AI in Entebbe', intro: 'Entebbe\'s hospitality and aviation sector can optimize operations with AI-driven insights.', localExample: 'We\'ve developed tourist flow prediction models for Entebbe-area hotels and resorts.' },
            mogadishu: { headline: 'Data Analytics & AI in Mogadishu', intro: 'Mogadishu\'s private sector can leapfrog with modern data analytics and AI solutions.', localExample: 'We\'ve built telecom subscriber analytics and trade pattern dashboards for Mogadishu businesses.' },
            hargeisa: { headline: 'Data Analytics & AI in Hargeisa', intro: 'Hargeisa\'s trade-driven economy can benefit massively from data-driven decision making.', localExample: 'We\'ve created livestock market price prediction tools for Hargeisa traders.' },
            johannesburg: { headline: 'Data Analytics & AI in Johannesburg', intro: 'Joburg\'s financial sector demands enterprise-grade analytics and AI capabilities.', localExample: 'We\'ve built fraud detection and risk scoring models for Johannesburg financial institutions.' },
            'cape-town': { headline: 'Data Analytics & AI in Cape Town', intro: 'Cape Town\'s data-driven startup ecosystem needs cutting-edge AI solutions.', localExample: 'We\'ve developed customer churn prediction models for Cape Town SaaS companies.' },
            durban: { headline: 'Data Analytics & AI in Durban', intro: 'Durban\'s logistics and manufacturing sectors gain massive value from predictive analytics.', localExample: 'We\'ve built supply chain optimization dashboards for Durban port-area logistics companies.' },
            cairo: { headline: 'Data Analytics & AI in Cairo', intro: 'Cairo\'s enormous market generates big data that AI can transform into big insights.', localExample: 'We\'ve developed demand forecasting and customer segmentation models for Cairo e-commerce leaders.' },
            alexandria: { headline: 'Data Analytics & AI in Alexandria', intro: 'Alexandria\'s industrial and trade sectors benefit from smart analytics.', localExample: 'We\'ve built maritime analytics and trade intelligence dashboards for Alexandria shipping companies.' },
            casablanca: { headline: 'Data Analytics & AI in Casablanca', intro: 'Casablanca\'s financial hub needs sophisticated AI to stay competitive in African markets.', localExample: 'We\'ve developed credit scoring models and market intelligence tools for Casablanca financial firms.' },
            marrakesh: { headline: 'Data Analytics & AI in Marrakesh', intro: 'Marrakesh\'s tourism economy can optimize revenue with data-driven insights.', localExample: 'We\'ve built tourism demand forecasting and dynamic pricing models for Marrakesh hotels.' },
            riyadh: { headline: 'Data Analytics & AI in Riyadh', intro: 'Riyadh\'s Vision 2030 is powered by data. We build the AI tools that drive smart decisions.', localExample: 'We\'ve delivered government analytics dashboards and smart city data platforms for Riyadh initiatives.' },
            jeddah: { headline: 'Data Analytics & AI in Jeddah', intro: 'Jeddah\'s commercial sector needs AI-powered insights to outperform competitors.', localExample: 'We\'ve built retail analytics and customer behavior prediction models for Jeddah shopping centers.' },
            dammam: { headline: 'Data Analytics & AI in Dammam', intro: 'Dammam\'s energy sector can optimize operations with AI-driven predictive maintenance and analytics.', localExample: 'We\'ve developed predictive maintenance systems and production analytics for Eastern Province oil facilities.' },
        },
    },

    /* ═══════════════════════════════════════════
       5. Influencer Campaign Systems
       ═══════════════════════════════════════════ */
    {
        id: 'influencer-campaign-systems',
        title: 'Influencer Campaign Systems',
        description: 'Simplify influencer campaign management. From proposal to payment, track everything in one platform.',
        longDescription: 'Streamline your influencer marketing with our comprehensive campaign management platform. From influencer discovery and matching to automated payments and performance tracking, we provide everything you need to run successful influencer campaigns at scale.',
        icon: <Users className="w-12 h-12" />,
        features: [
            'Campaign management platform',
            'Influencer discovery and matching',
            'Automated payment processing',
            'Performance tracking',
            'Content approval workflows',
            'Social media integration',
            'Analytics and reporting',
            'Contract management',
            'ROI tracking',
            'Brand safety monitoring',
            'Multi-platform support',
            'Custom reporting',
        ],
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Social APIs', 'AWS', 'Redis', 'Elasticsearch'],
        color: 'from-purple-500 to-purple-600',
        bgColor: 'bg-purple-50',
        pricing: {
            basic: {
                name: 'Starter Platform',
                price: 'KSh 300,000',
                features: ['Basic campaign management', 'Up to 50 influencers', 'Payment processing', 'Basic analytics', '3 months support'],
            },
            professional: {
                name: 'Professional Platform',
                price: 'KSh 750,000',
                features: ['Advanced campaign tools', 'Up to 200 influencers', 'Automated payments', 'Advanced analytics', 'Content approval', '6 months support', 'API access'],
                popular: true,
            },
            enterprise: {
                name: 'Enterprise Platform',
                price: 'Custom',
                features: ['Unlimited influencers', 'Custom features', 'White-label solution', 'Advanced reporting', 'Dedicated support', '12 months support', 'Custom integrations'],
            },
        },
        process: [
            { step: '01', title: 'Requirements Analysis', description: 'We understand your influencer marketing needs and platform requirements.', icon: <Code className="w-8 h-8" /> },
            { step: '02', title: 'Platform Design', description: 'We design the user interface and user experience for your campaign management platform.', icon: <Database className="w-8 h-8" /> },
            { step: '03', title: 'Development & Integration', description: 'We build the platform and integrate with social media APIs and payment systems.', icon: <Cloud className="w-8 h-8" /> },
            { step: '04', title: 'Launch & Training', description: 'We launch your platform and train your team on how to use all features effectively.', icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Can you integrate with all social media platforms?', answer: 'Yes, we can integrate with Instagram, TikTok, YouTube, Twitter, Facebook, and LinkedIn through their official APIs.' },
            { question: 'How do you handle influencer payments?', answer: 'We support multiple payment methods including bank transfers, mobile money, and international payment gateways like PayPal and Stripe.' },
            { question: 'Can I track campaign performance in real-time?', answer: 'Yes, our platform provides real-time analytics including reach, engagement, conversions, and ROI metrics.' },
            { question: 'Is the platform customizable for my brand?', answer: 'Absolutely! We offer white-label solutions and can customize the platform to match your brand identity and specific requirements.' },
        ],
        seo: {
            title: 'Influencer Campaign Management Platform Kenya | BitWorks',
            description: 'Professional influencer marketing platform in Kenya. Manage campaigns, track performance, process payments, and scale your influencer marketing efforts.',
            keywords: ['influencer marketing Kenya', 'campaign management platform', 'influencer platform Kenya', 'social media marketing', 'influencer payments Kenya'],
        },
        painPoints: [
            { problem: 'You\'re wasting budget on influencers with fake followers', solution: 'Our platform verifies influencer audiences and tracks real engagement metrics.' },
            { problem: 'Managing dozens of influencer contracts manually is a nightmare', solution: 'Automated workflows handle proposals, approvals, deliverables, and payments in one place.' },
            { problem: 'You can\'t tell which influencer campaigns actually drive ROI', solution: 'End-to-end attribution tracking connects influencer posts directly to conversions and revenue.' },
            { problem: 'Influencer payments take weeks and create accounting headaches', solution: 'Automated payment processing with M-Pesa and bank transfers, plus audit-ready reports.' },
        ],
        nearMeKeywords: [
            'influencer marketing near me',
            'influencer campaign management near me',
            'social media marketing near me',
            'influencer agency near me Kenya',
        ],
        relatedServiceIds: ['seo-optimization', 'data-analytics-ai', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'Influencer Campaign Systems in Nairobi', intro: 'Nairobi is the influencer capital of East Africa. We build the systems that make campaigns profitable.', localExample: 'We\'ve managed fashion and tech influencer campaigns reaching millions across Nairobi.' },
            mombasa: { headline: 'Influencer Campaign Systems in Mombasa', intro: 'Mombasa\'s lifestyle and tourism brands need scalable influencer management.', localExample: 'We\'ve built travel influencer platforms for coastal tourism brands with real-time performance tracking.' },
            nakuru: { headline: 'Influencer Campaign Systems in Nakuru', intro: 'Even regional brands need professional influencer management tools.', localExample: 'We\'ve helped Nakuru brands connect with micro-influencers across the Rift Valley.' },
            kisumu: { headline: 'Influencer Campaign Systems in Kisumu', intro: 'Western Kenya\'s growing influencer scene needs proper campaign infrastructure.', localExample: 'We\'ve built bilingual Swahili-English campaign platforms for Kisumu-based brands.' },
            eldoret: { headline: 'Influencer Campaign Systems in Eldoret', intro: 'Eldoret\'s sports and lifestyle brands need influencer platforms that match their ambition.', localExample: 'We\'ve managed athlete endorsement campaigns for Eldoret-based sports brands.' },
            thika: { headline: 'Influencer Campaign Systems in Thika', intro: 'Thika businesses can leverage influencer marketing to reach wider audiences.', localExample: 'We\'ve helped Thika-based FMCG brands scale from local to national with influencer campaigns.' },
            ruiru: { headline: 'Influencer Campaign Systems in Ruiru', intro: 'Growing Ruiru businesses can punch above their weight with smart influencer marketing.', localExample: 'We\'ve built targeted micro-influencer campaigns for Ruiru-based service businesses.' },
            kampala: { headline: 'Influencer Campaign Systems in Kampala', intro: 'Kampala\'s vibrant social media scene is perfect for influencer marketing at scale.', localExample: 'We\'ve built influencer discovery and campaign platforms for Kampala\'s growing brand ecosystem.' },
            entebbe: { headline: 'Influencer Campaign Systems in Entebbe', intro: 'Entebbe\'s tourism brands can reach global audiences through strategic influencer partnerships.', localExample: 'We\'ve managed travel influencer campaigns for Entebbe safari and wildlife tourism operators.' },
            mogadishu: { headline: 'Influencer Campaign Systems in Mogadishu', intro: 'Mogadishu\'s young population is highly active on social media — perfect for influencer campaigns.', localExample: 'We\'ve built diaspora-focused influencer campaign platforms for Mogadishu-based brands.' },
            hargeisa: { headline: 'Influencer Campaign Systems in Hargeisa', intro: 'Hargeisa brands can leverage influencers to reach both local and diaspora audiences.', localExample: 'We\'ve created cross-border influencer campaign systems for Hargeisa trade companies.' },
            johannesburg: { headline: 'Influencer Campaign Systems in Johannesburg', intro: 'Joburg is Africa\'s influencer capital. We build the systems that manage campaigns at enterprise scale.', localExample: 'We\'ve developed multi-brand influencer management platforms for Johannesburg advertising agencies.' },
            'cape-town': { headline: 'Influencer Campaign Systems in Cape Town', intro: 'Cape Town\'s lifestyle and creative industry is a goldmine for influencer marketing.', localExample: 'We\'ve built fashion and lifestyle influencer platforms for Cape Town\'s creative economy.' },
            durban: { headline: 'Influencer Campaign Systems in Durban', intro: 'Durban\'s tourism and lifestyle brands need professional influencer campaign management.', localExample: 'We\'ve managed beachside tourism and lifestyle influencer campaigns across the Durban metro.' },
            cairo: { headline: 'Influencer Campaign Systems in Cairo', intro: 'Cairo\'s massive social media user base makes it ideal for large-scale influencer campaigns.', localExample: 'We\'ve built Arabic-language influencer platforms serving brands across Greater Cairo.' },
            alexandria: { headline: 'Influencer Campaign Systems in Alexandria', intro: 'Alexandria brands can amplify their reach through strategic influencer partnerships.', localExample: 'We\'ve developed tourism and lifestyle influencer campaigns for Alexandria businesses.' },
            casablanca: { headline: 'Influencer Campaign Systems in Casablanca', intro: 'Casablanca\'s brands need bilingual influencer campaigns that resonate across North Africa.', localExample: 'We\'ve built French-Arabic influencer campaign platforms for Casablanca fashion and retail brands.' },
            marrakesh: { headline: 'Influencer Campaign Systems in Marrakesh', intro: 'Marrakesh\'s global tourism brand is amplified by travel and lifestyle influencers worldwide.', localExample: 'We\'ve managed international travel influencer campaigns for Marrakesh luxury hospitality brands.' },
            riyadh: { headline: 'Influencer Campaign Systems in Riyadh', intro: 'Riyadh\'s entertainment and lifestyle revolution is driving massive influencer marketing growth.', localExample: 'We\'ve built Sharia-compliant influencer campaign platforms for Riyadh\'s entertainment sector.' },
            jeddah: { headline: 'Influencer Campaign Systems in Jeddah', intro: 'Jeddah\'s diverse commercial sector benefits from targeted influencer marketing strategies.', localExample: 'We\'ve developed retail and lifestyle influencer campaigns for Jeddah shopping destinations.' },
            dammam: { headline: 'Influencer Campaign Systems in Dammam', intro: 'Dammam businesses can reach Saudi Arabia\'s Eastern Province through local influencer campaigns.', localExample: 'We\'ve built regional influencer networks for Dammam-based industrial and consumer brands.' },
        },
    },

    /* ═══════════════════════════════════════════
       6. Automation & Integration
       ═══════════════════════════════════════════ */
    {
        id: 'automation-integration',
        title: 'Automation & Integration',
        description: 'Connect your tools, automate your workflows, and focus on what matters most — growth.',
        longDescription: 'Eliminate manual work and boost productivity with our automation and integration services. We connect your business tools, automate repetitive tasks, and create seamless workflows that save time and reduce errors while improving efficiency.',
        icon: <Zap className="w-12 h-12" />,
        features: [
            'Workflow automation',
            'Third-party integrations',
            'API development',
            'Process optimization',
            'Custom automation solutions',
            'CRM integrations',
            'Email marketing automation',
            'Inventory management',
            'Data synchronization',
            'Custom webhooks',
            'Zapier alternatives',
            'Business process automation',
            'Custom automation solutions',
            'AI-powered automation & n8n',
        ],
        technologies: ['Python', 'Zapier', 'Webhooks', 'REST APIs', 'GraphQL', 'Docker', 'AWS Lambda', 'Node.js', 'PostgreSQL', 'n8n', 'AI', 'LLMs', 'LangChain', 'LangGraph'],
        color: 'from-orange-500 to-orange-600',
        bgColor: 'bg-orange-50',
        pricing: {
            basic: {
                name: 'Basic Automation',
                price: 'KSh 100,000',
                features: ['3 tool integrations', 'Basic workflow automation', 'Email automation setup', '2 months support', 'Documentation'],
            },
            professional: {
                name: 'Professional Automation',
                price: 'KSh 250,000',
                features: ['10 tool integrations', 'Advanced workflows', 'Custom API development', 'Data synchronization', '6 months support', 'Training sessions'],
                popular: true,
            },
            enterprise: {
                name: 'Enterprise Automation',
                price: 'Custom',
                features: ['Unlimited integrations', 'Custom automation solutions', 'Complex workflows', 'Dedicated support', '12 months support', 'Priority development'],
            },
        },
        process: [
            { step: '01', title: 'Process Analysis', description: 'We analyze your current workflows and identify automation opportunities.', icon: <Code className="w-8 h-8" /> },
            { step: '02', title: 'Solution Design', description: 'We design custom automation solutions and integration architectures.', icon: <Database className="w-8 h-8" /> },
            { step: '03', title: 'Development & Testing', description: 'We build and thoroughly test your automation solutions.', icon: <Cloud className="w-8 h-8" /> },
            { step: '04', title: 'Deployment & Monitoring', description: 'We deploy your solutions and set up monitoring for optimal performance.', icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'What tools can you integrate?', answer: 'We can integrate with over 1000+ tools including CRMs, email platforms, payment systems, social media, and custom business applications.' },
            { question: 'How much time can automation save?', answer: 'Most businesses save 10-20 hours per week through automation. Some complex workflows can save up to 40+ hours weekly.' },
            { question: 'Is my data secure during integration?', answer: 'Yes, we use enterprise-grade security measures including encryption, secure APIs, and follow data protection best practices.' },
            { question: 'Can you modify existing automations?', answer: 'Absolutely! We provide ongoing support and can modify or enhance your existing automations as your business grows.' },
        ],
        seo: {
            title: 'Business Automation & Integration Services Kenya | BitWorks',
            description: 'Automate your business processes and integrate tools in Kenya. Workflow automation, API development, CRM integration, and custom automation solutions.',
            keywords: ['business automation Kenya', 'workflow automation', 'API integration Kenya', 'CRM integration', 'business process automation', 'Zapier alternative Kenya'],
        },
        painPoints: [
            { problem: 'Your team wastes hours on repetitive manual data entry', solution: 'We automate data flows between your tools so nothing needs to be entered twice.' },
            { problem: 'Your CRM, accounting, and email tools don\'t talk to each other', solution: 'We build custom integrations that sync your entire tech stack in real time.' },
            { problem: 'Important tasks fall through the cracks because there\'s no system', solution: 'Automated workflows ensure every lead, order, and follow-up is handled on time.' },
            { problem: 'You\'re paying for Zapier but need something more powerful', solution: 'We build custom n8n and Python automations that go far beyond what Zapier can do.' },
        ],
        nearMeKeywords: [
            'automation services near me',
            'system integration near me',
            'business automation near me Kenya',
            'workflow automation near me',
            'API integration near me',
        ],
        relatedServiceIds: ['data-analytics-ai', 'web-mobile-development', 'seo-optimization'],
        cityContent: {
            nairobi: { headline: 'Business Automation in Nairobi', intro: 'Nairobi businesses run on dozens of tools. We connect them all into one smooth workflow.', localExample: 'We\'ve automated lead-to-payment workflows for Nairobi service businesses, saving 30+ hours per week.' },
            mombasa: { headline: 'Business Automation in Mombasa', intro: 'Streamline your coastal business operations with smart automation.', localExample: 'We\'ve built automated inventory and shipping integrations for Mombasa port-area distributors.' },
            nakuru: { headline: 'Business Automation in Nakuru', intro: 'Nakuru businesses can compete with Nairobi-level efficiency through smart automation.', localExample: 'We\'ve automated supply-chain processes for Nakuru-based agricultural businesses.' },
            kisumu: { headline: 'Business Automation in Kisumu', intro: 'Western Kenya businesses deserve the same automation tools as the big cities.', localExample: 'We\'ve built automated ordering and dispatch systems for Kisumu distributors.' },
            eldoret: { headline: 'Business Automation in Eldoret', intro: 'Save time and reduce errors with automated business processes in Eldoret.', localExample: 'We\'ve automated farm-to-market logistics for North Rift agricultural cooperatives.' },
            thika: { headline: 'Business Automation in Thika', intro: 'Thika\'s manufacturing sector benefits hugely from process automation.', localExample: 'We\'ve built production-line monitoring and alert systems for Thika factories.' },
            ruiru: { headline: 'Business Automation in Ruiru', intro: 'Growing Ruiru businesses need automation to scale without hiring endlessly.', localExample: 'We\'ve automated tenant communication and rent collection for Ruiru property managers.' },
            kampala: { headline: 'Business Automation in Kampala', intro: 'Kampala businesses juggle multiple tools. We connect everything into seamless automated workflows.', localExample: 'We\'ve automated mobile money reconciliation and inventory management for Kampala distributors.' },
            entebbe: { headline: 'Business Automation in Entebbe', intro: 'Entebbe\'s hospitality and transport sectors benefit hugely from automated operations.', localExample: 'We\'ve automated guest booking and airport transfer coordination for Entebbe hotels.' },
            mogadishu: { headline: 'Business Automation in Mogadishu', intro: 'Mogadishu\'s fast-moving private sector needs automation to match its growth pace.', localExample: 'We\'ve automated trade documentation and cross-border payment workflows for Mogadishu businesses.' },
            hargeisa: { headline: 'Business Automation in Hargeisa', intro: 'Hargeisa\'s trade-driven economy benefits from automated supply chain and payment processes.', localExample: 'We\'ve built automated remittance processing and livestock trade tracking for Hargeisa firms.' },
            johannesburg: { headline: 'Business Automation in Johannesburg', intro: 'Joburg\'s enterprise market demands sophisticated automation and system integration.', localExample: 'We\'ve automated compliance reporting and multi-system integration for Johannesburg financial firms.' },
            'cape-town': { headline: 'Business Automation in Cape Town', intro: 'Cape Town\'s tech-forward businesses need modern automation to stay competitive.', localExample: 'We\'ve built automated CI/CD pipelines and customer onboarding workflows for Cape Town SaaS companies.' },
            durban: { headline: 'Business Automation in Durban', intro: 'Durban\'s logistics and manufacturing sectors save millions through smart automation.', localExample: 'We\'ve automated shipping documentation and warehouse management for Durban port businesses.' },
            cairo: { headline: 'Business Automation in Cairo', intro: 'Cairo\'s large-scale businesses need enterprise automation to reduce manual overhead.', localExample: 'We\'ve automated order fulfillment and customer support workflows for Cairo e-commerce platforms.' },
            alexandria: { headline: 'Business Automation in Alexandria', intro: 'Alexandria\'s industrial and trade businesses can dramatically improve efficiency through automation.', localExample: 'We\'ve automated shipping schedules and customs documentation for Alexandria port businesses.' },
            casablanca: { headline: 'Business Automation in Casablanca', intro: 'Casablanca\'s financial hub needs banking-grade automation and system integration.', localExample: 'We\'ve automated regulatory compliance and cross-border payment processing for Casablanca banks.' },
            marrakesh: { headline: 'Business Automation in Marrakesh', intro: 'Marrakesh\'s hospitality sector can dramatically improve guest experience through automation.', localExample: 'We\'ve automated booking management and guest communication for Marrakesh luxury riads.' },
            riyadh: { headline: 'Business Automation in Riyadh', intro: 'Riyadh\'s Vision 2030 digital transformation demands world-class automation infrastructure.', localExample: 'We\'ve built government workflow automation and smart city process systems for Riyadh initiatives.' },
            jeddah: { headline: 'Business Automation in Jeddah', intro: 'Jeddah\'s commercial sector needs automation to keep pace with Saudi Arabia\'s rapid modernization.', localExample: 'We\'ve automated retail operations and supply chain management for Jeddah\'s commercial district.' },
            dammam: { headline: 'Business Automation in Dammam', intro: 'Dammam\'s energy and industrial sectors drive massive ROI from process automation.', localExample: 'We\'ve automated safety monitoring and production reporting for Eastern Province industrial facilities.' },
        },
    },

    /* ═══════════════════════════════════════════
       7. SEO & Digital Marketing
       ═══════════════════════════════════════════ */
    {
        id: 'seo-optimization',
        title: 'SEO & Digital Marketing',
        description: 'Boost your online visibility and drive qualified traffic with our comprehensive SEO and digital marketing strategies designed for the Kenyan market.',
        longDescription: 'Dominate search results in Kenya with our comprehensive SEO and digital marketing services. We help local businesses increase their online visibility, attract more qualified leads, and grow their revenue through strategic search engine optimization, content marketing, and digital advertising campaigns tailored specifically for the Kenyan market.',
        icon: <Search className="w-12 h-12" />,
        features: [
            'Keyword research and analysis',
            'On-page SEO optimization',
            'Technical SEO audits',
            'Local SEO for Kenyan market',
            'Content marketing strategy',
            'Link building campaigns',
            'Google Analytics setup',
            'Social media optimization',
            'Local business listings',
            'Schema markup implementation',
            'Mobile SEO optimization',
            'Performance monitoring',
        ],
        technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Moz', 'Schema Markup', 'Google My Business', 'Facebook Ads', 'Google Ads'],
        color: 'from-red-500 to-red-600',
        bgColor: 'bg-red-50',
        pricing: {
            basic: {
                name: 'SEO Starter',
                price: 'KSh 25,000',
                features: ['5 keyword research', 'Basic on-page optimization', 'Google Analytics setup', 'Monthly performance report', 'Email support'],
            },
            professional: {
                name: 'SEO Professional',
                price: 'KSh 45,000',
                features: ['15 keyword research', 'Complete on-page optimization', 'Technical SEO audit', 'Content marketing strategy', 'Link building (5 links/month)', 'Bi-weekly performance reports', 'Priority support'],
                popular: true,
            },
            enterprise: {
                name: 'SEO Enterprise',
                price: 'KSh 75,000',
                features: ['Unlimited keyword research', 'Full technical optimization', 'Advanced content strategy', 'Comprehensive link building', 'Local SEO optimization', 'Weekly performance reports', 'Dedicated account manager', 'Phone support'],
            },
        },
        process: [
            { step: '01', title: 'SEO Audit & Analysis', description: 'Comprehensive analysis of your current SEO performance, technical issues, and keyword opportunities.', icon: <Search className="w-8 h-8" /> },
            { step: '02', title: 'Keyword Research', description: 'Identify high-value keywords and search terms that your target audience in Kenya is searching for.', icon: <Target className="w-8 h-8" /> },
            { step: '03', title: 'On-Page Optimization', description: 'Optimize your website content, meta tags, headings, and structure for better search engine visibility.', icon: <Globe className="w-8 h-8" /> },
            { step: '04', title: 'Content Strategy', description: 'Develop and execute a content marketing strategy that attracts and engages your target audience.', icon: <Users className="w-8 h-8" /> },
            { step: '05', title: 'Link Building', description: 'Build high-quality backlinks from reputable websites to improve your domain authority.', icon: <TrendingUp className="w-8 h-8" /> },
            { step: '06', title: 'Monitoring & Reporting', description: 'Track your SEO performance with detailed reports and continuous optimization.', icon: <BarChart3 className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How long does it take to see SEO results?', answer: 'Typically, you\'ll see initial improvements in 2-3 months, with significant results in 6-12 months. SEO is a long-term strategy that builds sustainable organic traffic.' },
            { question: 'Do you work with local Kenyan businesses?', answer: 'Yes, we specialize in local SEO for Kenyan businesses and understand the unique search behavior and preferences of Kenyan customers.' },
            { question: 'What\'s included in your SEO reports?', answer: 'Our reports include keyword rankings, organic traffic growth, backlink analysis, technical SEO issues, and actionable recommendations for improvement.' },
            { question: 'Can you help with Google My Business optimization?', answer: 'Absolutely! We optimize your Google My Business profile, manage reviews, and ensure your business appears prominently in local search results.' },
        ],
        seo: {
            title: 'SEO & Digital Marketing Services Kenya | Search Engine Optimization | BitWorks',
            description: 'Professional SEO and digital marketing services in Kenya. Boost your online visibility, drive qualified traffic, and grow your business with our proven SEO strategies.',
            keywords: ['SEO services Kenya', 'digital marketing Kenya', 'search engine optimization', 'local SEO Kenya', 'content marketing Kenya', 'Google Analytics Kenya'],
        },
        painPoints: [
            { problem: 'Your business is invisible on Google — customers can\'t find you', solution: 'We get you ranking on page 1 for the keywords your customers actually search.' },
            { problem: 'You\'re spending money on ads but getting zero organic traffic', solution: 'SEO builds free, sustainable traffic that compounds over time — unlike paid ads.' },
            { problem: 'Your competitors outrank you for every important search term', solution: 'We analyze their strategy and build a plan to overtake them in 3-6 months.' },
            { problem: 'You don\'t know if your marketing spend is generating real ROI', solution: 'We set up proper analytics and reporting so every shilling is tracked to outcomes.' },
        ],
        nearMeKeywords: [
            'SEO near me',
            'digital marketing near me',
            'SEO agency near me Kenya',
            'digital marketing agency near me',
            'SEO services near me',
        ],
        relatedServiceIds: ['web-development', 'web-mobile-development', 'data-analytics-ai'],
        cityContent: {
            nairobi: { headline: 'SEO & Digital Marketing in Nairobi', intro: 'Nairobi is the most competitive digital market in East Africa. We help you stand out and rank first.', localExample: 'We\'ve helped Nairobi businesses achieve page 1 rankings for competitive terms like "best restaurant Nairobi" and "law firm Kenya".' },
            mombasa: { headline: 'SEO & Digital Marketing in Mombasa', intro: 'Mombasa tourism and hospitality businesses need local SEO to capture coastal searches.', localExample: 'We\'ve boosted organic bookings for Mombasa hotels by 300% through local SEO optimization.' },
            nakuru: { headline: 'SEO & Digital Marketing in Nakuru', intro: 'Nakuru businesses can dominate local search results with the right SEO strategy.', localExample: 'We\'ve helped Nakuru-based clinics and schools rank #1 for local "near me" searches.' },
            kisumu: { headline: 'SEO & Digital Marketing in Kisumu', intro: 'Western Kenya\'s online market is less competitive — a perfect time to claim your spot.', localExample: 'We\'ve doubled organic traffic for Kisumu-based e-commerce stores through targeted content.' },
            eldoret: { headline: 'SEO & Digital Marketing in Eldoret', intro: 'Eldoret businesses have a huge opportunity to capture untapped local search traffic.', localExample: 'We\'ve helped Eldoret businesses rank for athletics and agri-business related searches.' },
            thika: { headline: 'SEO & Digital Marketing in Thika', intro: 'Thika businesses competing with Nairobi need strong local SEO to capture nearby searches.', localExample: 'We\'ve optimized local listings for Thika manufacturers to capture B2B search queries.' },
            ruiru: { headline: 'SEO & Digital Marketing in Ruiru', intro: 'Ruiru\'s growing population means growing search volume — get ahead of the curve.', localExample: 'We\'ve helped Ruiru service businesses dominate "near me" searches in the metro area.' },
            kampala: { headline: 'SEO & Digital Marketing in Kampala', intro: 'Kampala\'s digital market is growing rapidly. Get found first by Ugandan customers searching online.', localExample: 'We\'ve helped Kampala businesses achieve page 1 rankings for competitive Ugandan search terms.' },
            entebbe: { headline: 'SEO & Digital Marketing in Entebbe', intro: 'Entebbe tourism businesses need international SEO to capture travel searches from worldwide visitors.', localExample: 'We\'ve boosted organic bookings for Entebbe-area safari lodges through international SEO campaigns.' },
            mogadishu: { headline: 'SEO & Digital Marketing in Mogadishu', intro: 'Mogadishu businesses can capture untapped online search demand with the right SEO strategy.', localExample: 'We\'ve helped Mogadishu telecom and trade businesses rank for Somali-language search queries.' },
            hargeisa: { headline: 'SEO & Digital Marketing in Hargeisa', intro: 'Hargeisa businesses can reach both local and diaspora audiences through targeted digital marketing.', localExample: 'We\'ve built diaspora-targeted SEO campaigns for Hargeisa remittance and trade companies.' },
            johannesburg: { headline: 'SEO & Digital Marketing in Johannesburg', intro: 'Joburg\'s competitive market demands sophisticated SEO strategies. We deliver results that rank.', localExample: 'We\'ve helped Johannesburg financial services firms dominate competitive search terms across South Africa.' },
            'cape-town': { headline: 'SEO & Digital Marketing in Cape Town', intro: 'Cape Town\'s international appeal means your SEO needs to compete globally, not just locally.', localExample: 'We\'ve boosted organic traffic by 400% for Cape Town tourism and tech businesses.' },
            durban: { headline: 'SEO & Digital Marketing in Durban', intro: 'Durban businesses can capture local search traffic and compete with Johannesburg-based competitors.', localExample: 'We\'ve helped Durban hospitality businesses rank #1 for KwaZulu-Natal tourism searches.' },
            cairo: { headline: 'SEO & Digital Marketing in Cairo', intro: 'Cairo\'s enormous online market needs Arabic and English SEO to capture millions of daily searches.', localExample: 'We\'ve helped Cairo e-commerce businesses achieve top rankings for high-volume Arabic search terms.' },
            alexandria: { headline: 'SEO & Digital Marketing in Alexandria', intro: 'Alexandria businesses can outrank Cairo competitors in local search with targeted SEO.', localExample: 'We\'ve boosted organic visibility for Alexandria trade and shipping companies by 300%.' },
            casablanca: { headline: 'SEO & Digital Marketing in Casablanca', intro: 'Casablanca is Morocco\'s business hub. Dominate French and Arabic search results with our SEO.', localExample: 'We\'ve helped Casablanca financial firms rank #1 for key Moroccan business search terms.' },
            marrakesh: { headline: 'SEO & Digital Marketing in Marrakesh', intro: 'Marrakesh tourism businesses need multilingual SEO that captures traffic from worldwide travelers.', localExample: 'We\'ve tripled organic bookings for Marrakesh hotels through multilingual SEO campaigns.' },
            riyadh: { headline: 'SEO & Digital Marketing in Riyadh', intro: 'Riyadh\'s fast-growing digital market offers massive SEO opportunity for forward-thinking businesses.', localExample: 'We\'ve helped Riyadh businesses rank for Vision 2030-related and commercial Arabic search terms.' },
            jeddah: { headline: 'SEO & Digital Marketing in Jeddah', intro: 'Jeddah business need SEO strategies that capture both local commercial and Hajj/Umrah-related traffic.', localExample: 'We\'ve boosted organic traffic for Jeddah tourism and hospitality businesses by 350%.' },
            dammam: { headline: 'SEO & Digital Marketing in Dammam', intro: 'Dammam businesses can dominate Eastern Province search results with targeted local SEO.', localExample: 'We\'ve helped Dammam industrial and service businesses capture B2B search traffic across the region.' },
        },
    },
];

/* ────────────────────────────────────────────
   Helper functions
   ──────────────────────────────────────────── */

export function getServiceById(id: string): Service | undefined {
    return services.find(s => s.id === id);
}

export function getServiceSlugs(): string[] {
    return services.map(s => s.id);
}

export function getRelatedServices(serviceId: string): Service[] {
    const service = getServiceById(serviceId);
    if (!service) return [];
    return service.relatedServiceIds
        .map(id => getServiceById(id))
        .filter((s): s is Service => s !== undefined);
}
