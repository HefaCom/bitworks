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
    Layers,
    ShoppingCart,
    Server,
    Cpu,
    LineChart,
    Workflow,
    Bot,
    Link2,
    Settings,
    FileSearch,
    MapPin,
    PenTool,
    Megaphone,
    Heart,
    GraduationCap,
    Building2,
    Factory,
    Briefcase,
    Truck,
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
    details: string[];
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

export interface HeroStat {
    value: string;
    label: string;
}

export interface ExpertiseTab {
    title: string;
    description: string;
    bullets: string[];
}

export interface IndustryServed {
    title: string;
    description: string;
    icon: React.ReactNode;
}

export interface Testimonial {
    name: string;
    role: string;
    company: string;
    quote: string;
    rating: number;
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
    /* ── Extended fields ── */
    heroStats: HeroStat[];
    expertise: ExpertiseTab[];
    industries: IndustryServed[];
    testimonials: Testimonial[];
    breadcrumbParent?: string;
    /* ── SEO extensions ── */
    painPoints: { problem: string; solution: string }[];
    nearMeKeywords: string[];
    relatedServiceIds: string[];
    cityContent: Record<string, { headline: string; intro: string; localExample: string }>;
}

/* ────────────────────────────────────────────
   Mega Menu Structure
   ──────────────────────────────────────────── */

export interface MegaMenuCategory {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    subItems: { id: string; title: string }[];
}

export const megaMenuCategories: MegaMenuCategory[] = [
    {
        id: 'custom-software-development',
        title: 'Custom Software Development',
        description: 'Tailored digital products built for your business',
        icon: <Code className="w-5 h-5" />,
        color: 'from-blue-500 to-blue-600',
        subItems: [
            { id: 'web-applications', title: 'Web Applications' },
            { id: 'mobile-app-development', title: 'Mobile Apps' },
            { id: 'api-backend-systems', title: 'API & Backend Systems' },
            { id: 'ecommerce-platforms', title: 'E-Commerce Platforms' },
        ],
    },
    {
        id: 'data-analytics-ai',
        title: 'Data Analytics & AI',
        description: 'Turn raw data into growth decisions',
        icon: <BarChart3 className="w-5 h-5" />,
        color: 'from-emerald-500 to-emerald-600',
        subItems: [
            { id: 'business-intelligence-dashboards', title: 'BI Dashboards' },
            { id: 'predictive-analytics', title: 'Predictive Analytics' },
            { id: 'machine-learning-solutions', title: 'Machine Learning' },
            { id: 'data-pipeline-engineering', title: 'Data Pipelines' },
        ],
    },
    {
        id: 'influencer-campaign-systems',
        title: 'Influencer Campaign Systems',
        description: 'End-to-end influencer marketing platforms',
        icon: <Users className="w-5 h-5" />,
        color: 'from-purple-500 to-purple-600',
        subItems: [
            { id: 'campaign-management-platform', title: 'Campaign Management' },
            { id: 'influencer-discovery', title: 'Influencer Discovery' },
            { id: 'performance-analytics', title: 'Performance Analytics' },
            { id: 'payment-automation', title: 'Payment Automation' },
        ],
    },
    {
        id: 'automation-integration',
        title: 'Automation & Integration',
        description: 'Connect your tools, automate your workflows',
        icon: <Zap className="w-5 h-5" />,
        color: 'from-orange-500 to-orange-600',
        subItems: [
            { id: 'workflow-automation', title: 'Workflow Automation' },
            { id: 'crm-erp-integration', title: 'CRM & ERP Integration' },
            { id: 'custom-api-development', title: 'Custom API Development' },
            { id: 'ai-powered-automation', title: 'AI-Powered Automation' },
        ],
    },
    {
        id: 'seo-optimization',
        title: 'SEO & Digital Marketing',
        description: 'Dominate search results and drive traffic',
        icon: <Search className="w-5 h-5" />,
        color: 'from-red-500 to-red-600',
        subItems: [
            { id: 'technical-seo', title: 'Technical SEO Audits' },
            { id: 'local-seo', title: 'Local SEO (Kenya/Uganda)' },
            { id: 'content-marketing', title: 'Content Marketing' },
            { id: 'paid-advertising', title: 'Google & Social Ads' },
        ],
    },
];

/* ────────────────────────────────────────────
   Shared Data
   ──────────────────────────────────────────── */

const sharedIndustries: IndustryServed[] = [
    { title: 'Healthcare', description: 'Digital health platforms, patient management systems, and telemedicine solutions that improve care delivery across East Africa.', icon: <Heart className="w-6 h-6" /> },
    { title: 'E-Commerce', description: 'Online stores and marketplace platforms with M-Pesa integration, inventory management, and multi-vendor capabilities.', icon: <ShoppingCart className="w-6 h-6" /> },
    { title: 'Education', description: 'Learning management systems, school portals, and edtech platforms that make education accessible and engaging.', icon: <GraduationCap className="w-6 h-6" /> },
    { title: 'Financial Services', description: 'Fintech applications, mobile money platforms, and financial dashboards built for regulatory compliance.', icon: <Building2 className="w-6 h-6" /> },
    { title: 'Logistics & Transport', description: 'Fleet management, route optimization, and delivery tracking systems for the transport sector.', icon: <Truck className="w-6 h-6" /> },
    { title: 'Real Estate', description: 'Property listing platforms, virtual tour applications, and tenant management systems for the real estate market.', icon: <Building2 className="w-6 h-6" /> },
];

const sharedTestimonials: Testimonial[] = [];

/* ────────────────────────────────────────────
   Service Definitions
   ──────────────────────────────────────────── */

export const services: Service[] = [
    /* ═══════════════════════════════════════════
       1. Custom Software Development (parent)
       ═══════════════════════════════════════════ */
    {
        id: 'custom-software-development',
        title: 'Custom Software Development',
        description: 'We build bespoke software solutions that transform your unique business challenges into scalable, high-performance applications — from web platforms to mobile apps and everything in between.',
        longDescription: 'Every business operates differently, and off-the-shelf software rarely fits. Our custom software development services deliver tailored applications built around your specific workflows, goals, and growth plans. Whether you need a customer-facing web platform, internal operations tool, or a full product suite, we engineer solutions that scale with your business across East Africa and beyond.',
        icon: <Code className="w-12 h-12" />,
        features: [
            'Full-stack web application development',
            'Cross-platform mobile apps (iOS & Android)',
            'RESTful and GraphQL API development',
            'M-Pesa, card, and mobile money integrations',
            'Cloud-native architectures (AWS, Vercel, GCP)',
            'Progressive Web Apps (PWA)',
            'Custom CMS and admin dashboards',
            'E-commerce platforms with multi-vendor support',
            'Real-time collaboration features',
            'Scalable microservices architecture',
            'Database design and optimization',
            'Third-party service integrations',
        ],
        technologies: ['React', 'Next.js', 'React Native', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL', 'AWS', 'Vercel', 'Docker', 'Redis'],
        color: 'from-[#0047AB] to-[#003A8A]',
        bgColor: 'bg-blue-50',
        heroStats: [
            { value: '100% IP', label: 'full source code & cloud ownership in your repo' },
            { value: 'KES 850k', label: 'starting Phase-1 core system ($6,540 USD)' },
            { value: '6–10 Wks', label: 'typical sprint timeline to production launch' },
        ],
        subServices: [
            { id: 'web-applications', title: 'Web Applications', description: 'Dynamic custom web applications built with Next.js and React for speed, SEO, and scalability.', icon: <Globe className="w-8 h-8" /> },
            { id: 'mobile-app-development', title: 'Mobile App Development', description: 'Native-quality iOS and Android apps from a single React Native codebase.', icon: <Smartphone className="w-8 h-8" /> },
            { id: 'api-backend-systems', title: 'API & Backend Systems', description: 'Robust REST and GraphQL APIs with scalable backend architectures.', icon: <Server className="w-8 h-8" /> },
            { id: 'ecommerce-platforms', title: 'E-Commerce Platforms', description: 'Online stores with M-Pesa, multi-vendor support, and inventory management.', icon: <ShoppingCart className="w-8 h-8" /> },
        ],
        expertise: [
            {
                title: 'Web Apps & Platforms',
                description: 'We build high-performance web applications and platforms that handle real business workloads — from SaaS products to internal tools and customer portals.',
                bullets: [
                    'Build responsive, SEO-optimized web applications',
                    'Create user-friendly content management systems',
                    'Develop e-commerce platforms and digital marketplaces',
                    'Design interactive web portals for various industries',
                ],
            },
            {
                title: 'Mobile Development',
                description: 'Cross-platform mobile applications that run natively on both iOS and Android, built with React Native for cost efficiency without compromising performance.',
                bullets: [
                    'Single codebase for iOS and Android',
                    'Offline-first architecture for unreliable networks',
                    'Push notifications and real-time features',
                    'App Store and Play Store submission support',
                ],
            },
            {
                title: 'Backend & API Services',
                description: 'Scalable backend systems and APIs that power your applications, handle payment processing, and integrate with third-party services.',
                bullets: [
                    'RESTful and GraphQL API design',
                    'Microservices and serverless architectures',
                    'Database design and query optimization',
                    'Payment gateway integration (M-Pesa, Stripe, PayPal)',
                ],
            },
            {
                title: 'Data Management & Analytics',
                description: 'Built-in analytics and reporting capabilities that give you visibility into how your software is performing and how users interact with it.',
                bullets: [
                    'Real-time analytics dashboards',
                    'Custom reporting and data export',
                    'User behavior tracking and heatmaps',
                    'Performance monitoring and alerting',
                ],
            },
            {
                title: 'Legacy System Modernization',
                description: 'Migrate outdated systems to modern, maintainable architectures without disrupting your day-to-day operations.',
                bullets: [
                    'Phased migration strategies',
                    'Data migration and validation',
                    'Modern UI/UX redesigns',
                    'Cloud-native re-architecture',
                ],
            },
            {
                title: 'System Integration Services',
                description: 'Connect your new software with existing tools, CRMs, ERPs, and payment systems for a unified business workflow.',
                bullets: [
                    'CRM and ERP integration',
                    'Payment system connectivity',
                    'Third-party API integrations',
                    'Single sign-on (SSO) implementation',
                ],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: {
                name: 'Architecture Blueprint',
                price: 'KES 150,000 – 300,000',
                features: ['1–2 weeks scoping sprint', 'Database schema & API contract design', 'Interactive UI/UX wireframes', 'Fixed Phase-1 implementation quote'],
            },
            professional: {
                name: 'Phase-1 Core System',
                price: 'KES 850,000 – 2,200,000',
                features: ['6–10 weeks delivery', 'Full web portal & transactional database', 'Safaricom Daraja M-Pesa & KRA eTIMS integration', 'Weekly staging demos & UAT', '30-day launch warranty', '100% source-code & cloud IP ownership'],
                popular: true,
            },
            enterprise: {
                name: 'Multi-Module Enterprise',
                price: 'KES 2,500,000 – 6,500,000+',
                features: ['10–18 weeks phased delivery', 'Multi-branch ERP / SACCO core / Mobile apps', 'Legacy Excel & database ETL migration', 'Automated QA & RBAC security hardening', 'Optional ongoing SLA support retainer'],
            },
        },
        process: [
            { step: '01', title: 'Discovery Phase', description: 'We start by thoroughly understanding your business needs, goals, and requirements to create a strategic plan for your custom software solution.', details: ['Conducting market and user research', 'Defining project scope and objectives', 'Identifying technical requirements and constraints for effective custom software development'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Requirements & Planning', description: 'We break down features and establish a detailed roadmap for the development process, making sure our custom software engineering services align with your expectations.', details: ['Prioritizing features and functionalities', 'Planning the development sprints', 'Establishing timelines and project milestones'], icon: <Layers className="w-8 h-8" /> },
            { step: '03', title: 'Design', description: 'Our design team crafts intuitive and engaging user interfaces and experiences, focusing on usability and visual appeal for your custom application development.', details: ['Creating wireframes and interactive prototypes', 'Designing user interfaces and interactions', 'Finalizing the design system and style guides for a polished result'], icon: <PenTool className="w-8 h-8" /> },
            { step: '04', title: 'Implementation', description: 'Our developers bring the design to life, writing the application with a focus on scalability, performance, and security using best-in-class software development practices.', details: ['Developing both front-end and back-end systems', 'Integrating third-party services and APIs', 'Ensuring code quality and maintainability for your custom software solution'], icon: <Code className="w-8 h-8" /> },
            { step: '05', title: 'Testing & Integration', description: 'We conduct comprehensive testing to verify the software\'s reliability and seamless integration for optimal performance.', details: ['Execution of unit, integration, and system tests', 'User acceptance testing (UAT) to validate functionality', 'Integration testing to ensure cohesive system performance'], icon: <Shield className="w-8 h-8" /> },
            { step: '06', title: 'Release & Support', description: 'We deploy the software to production, followed by ongoing monitoring and maintenance to ensure continuous operation and support for your custom software.', details: ['Application deployment to live environments', 'Performance monitoring and user feedback analysis', 'Continuous support, updates, and maintenance for your custom software'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'When should a Kenyan company choose custom software over Odoo, Zoho, or QuickBooks?', answer: 'Choose custom software when unique lending/commission rules, multi-branch approval controls, native M-Pesa Daraja and KRA eTIMS workflows, or escalating per-user USD SaaS fees outgrow off-the-shelf software. When QuickBooks, Zoho, or Odoo fits cleanly, we tell you upfront and help integrate it instead.' },
            { question: 'How long does it take to develop custom software in Kenya?', answer: 'An Architecture Blueprint takes 1–2 weeks. A Phase-1 custom web application or core business system typically launches in 6–10 weeks, while multi-module enterprise platforms or mobile ecosystems run 10–18 weeks with weekly staging demos.' },
            { question: 'Who owns the source code, database, and cloud infrastructure?', answer: 'Your organization owns 100% of the source code, database schemas, designs, and cloud accounts upon milestone completion. BitWorks commits directly into Git repositories under your organization’s control.' },
            { question: 'How do you migrate historical data from Excel spreadsheets or legacy systems?', answer: 'We write deterministic ETL migration scripts with automated balance and discrepancy checks—verifying member, customer, or inventory totals to the shilling before retiring spreadsheets.' },
            { question: 'Can you integrate Safaricom M-Pesa Daraja, bank APIs, and KRA eTIMS?', answer: 'Yes. Safaricom Daraja (Express STK Push, C2B Paybill validation/confirmation, maker-checker B2C disbursements), Pesapal/Paystack, and KRA eTIMS (OSCU/VSCU) fiscal invoicing are first-class modules in our Kenyan engineering builds.' },
            { question: 'What post-launch maintenance and SLA support options do you provide?', answer: 'Every production launch includes a 30-day warranty for bug fixes and stabilization. Afterward, optional monthly SLA retainers cover server monitoring, security patching, database health checks, and ongoing feature sprints.' },
            { question: 'Can Nairobi organizations meet your engineers in person before starting?', answer: 'Yes. Operating from Westlands, Nairobi, our engineers conduct scheduled in-person discovery and UAT sessions across Westlands, CBD, Upper Hill, Kilimani, and Industrial Area alongside fast virtual workshops across Kenya and Uganda.' },
        ],
        seo: {
            title: 'Custom Software Development Kenya | Bespoke Systems | BitWorks',
            description: 'Bespoke custom software development in Kenya for SMEs, SACCOs, and enterprises. Web portals, ERPs, M-Pesa Daraja & KRA eTIMS systems with 100% code ownership.',
            keywords: ['custom software development Kenya', 'bespoke software development company', 'business software development Kenya', 'enterprise application development Kenya', 'custom web application development Nairobi'],
        },
        painPoints: [
            { problem: 'Off-the-shelf software doesn\'t fit your business processes', solution: 'We build bespoke solutions designed around exactly how your team works — no compromises, no workarounds.' },
            { problem: 'Your current systems are slow, outdated, and holding you back', solution: 'We modernize legacy systems with cloud-native architectures that scale and perform.' },
            { problem: 'Integration challenges between your existing business tools', solution: 'We design unified platforms that connect your CRM, payments, inventory, and communications in one place.' },
            { problem: 'Difficulty finding reliable developers who understand your market', solution: 'Our team lives and works in East Africa. We understand local payment systems, connectivity challenges, and user behavior.' },
            { problem: 'Data management bottlenecks causing costly errors', solution: 'We build robust data layers with validation, automated backups, and real-time sync across your systems.' },
            { problem: 'Lack of technical expertise to scope and build the right solution', solution: 'Our discovery process ensures we build the right thing, not just any thing. We consult before we code.' },
        ],
        nearMeKeywords: ['custom software development near me', 'software developers near me Kenya', 'bespoke software near me', 'custom app developers near me', 'software engineering near me'],
        relatedServiceIds: ['web-applications', 'mobile-app-development', 'api-backend-systems', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'Custom Software Development in Nairobi', intro: 'Nairobi is the tech capital of East Africa. We build custom software that helps Nairobi businesses compete locally and globally.', localExample: 'From Westlands startups to CBD enterprises, we\'ve delivered M-Pesa-integrated platforms handling thousands of daily transactions.' },
            mombasa: { headline: 'Custom Software Development in Mombasa', intro: 'Mombasa\'s tourism and port economy needs digital solutions that work offline and load fast on coastal networks.', localExample: 'We\'ve built booking platforms for coastal hotels and logistics tracking apps for port businesses.' },
            kisumu: { headline: 'Custom Software Development in Kisumu', intro: 'Kisumu businesses around Lake Victoria need digital tools that bridge the gap between traditional commerce and modern tech.', localExample: 'Our marketplace platforms connect Kisumu suppliers with buyers across Western Kenya.' },
            kampala: { headline: 'Custom Software Development in Kampala', intro: 'Kampala is East Africa\'s fastest-growing tech hub. We build digital products that help Ugandan businesses scale across the region.', localExample: 'We\'ve delivered mobile money-integrated e-commerce platforms for Kampala retailers serving thousands of daily customers.' },
        },
    },

    /* ═══════════════════════════════════════════
       1a. Web Applications (sub-service)
       ═══════════════════════════════════════════ */
    {
        id: 'web-applications',
        title: 'Web Application Development',
        description: 'We design and build high-performance web applications that deliver seamless user experiences, handle complex business logic, and scale with your growth.',
        longDescription: 'Modern businesses need more than static websites — they need interactive web applications that automate processes, serve customers, and generate revenue. We build everything from SaaS platforms and customer portals to internal dashboards and marketplace applications, using React, Next.js, and cloud-native technologies that ensure speed, security, and scalability.',
        icon: <Globe className="w-12 h-12" />,
        features: [
            'Custom React/Next.js single-page and multi-page applications',
            'Server-side rendering (SSR) for SEO and performance',
            'Progressive Web App (PWA) capabilities',
            'Real-time collaborative features (WebSocket, Firebase)',
            'Role-based access control and authentication',
            'File upload, storage, and media management',
            'Search, filtering, and pagination systems',
            'Multi-language and localization support',
            'Accessibility compliance (WCAG 2.1)',
            'Performance optimization and Core Web Vitals',
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redis', 'Vercel', 'AWS'],
        color: 'from-cyan-500 to-blue-600',
        bgColor: 'bg-cyan-50',
        breadcrumbParent: 'custom-software-development',
        heroStats: [
            { value: 'Next.js + TS', label: 'type-safe server-rendered web architecture' },
            { value: '< 2.5s', label: 'target mobile LCP & Core Web Vitals speed' },
            { value: '100% IP', label: 'full Git repository & cloud account ownership' },
        ],
        expertise: [
            {
                title: 'SaaS Platforms',
                description: 'Multi-tenant software-as-a-service applications with subscription billing, user management, and scalable infrastructure.',
                bullets: ['Multi-tenant architecture', 'Subscription billing integration', 'Usage analytics and reporting', 'White-label capabilities'],
            },
            {
                title: 'Customer Portals',
                description: 'Self-service portals that give your customers access to their accounts, orders, invoices, and support tickets.',
                bullets: ['Secure authentication and SSO', 'Order tracking and history', 'Document management', 'Support ticket integration'],
            },
            {
                title: 'Admin Dashboards',
                description: 'Internal management tools with data visualization, user management, and workflow automation capabilities.',
                bullets: ['Real-time data visualization', 'Role-based access control', 'Bulk operations and data export', 'Activity logging and audit trails'],
            },
            {
                title: 'Marketplace Platforms',
                description: 'Multi-vendor marketplaces with product listings, search, payment processing, and vendor management.',
                bullets: ['Multi-vendor product management', 'M-Pesa and card payment processing', 'Review and rating systems', 'Vendor analytics and payouts'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Business Web App', price: 'KSh 120,000', features: ['5-page custom design', 'Mobile responsive', 'Contact form', 'Basic SEO', '2 months support'] },
            professional: { name: 'Advanced Platform', price: 'KSh 280,000', features: ['Full web application', 'User authentication', 'Admin dashboard', 'Payment integration', 'Advanced SEO', '4 months support'], popular: true },
            enterprise: { name: 'Enterprise Platform', price: 'Custom', features: ['Complex web platform', 'Custom APIs', 'Scalable architecture', 'Advanced security', 'Dedicated team', 'Priority support'] },
        },
        process: [
            { step: '01', title: 'Discovery & Scoping', description: 'We map out your application requirements, user workflows, and technical constraints.', details: ['User research and persona definition', 'Feature prioritization workshop', 'Technical feasibility assessment'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Architecture & Planning', description: 'We design the system architecture, database schema, and API contracts.', details: ['System architecture design', 'Database schema modeling', 'API endpoint specification'], icon: <Layers className="w-8 h-8" /> },
            { step: '03', title: 'UI/UX Design', description: 'Interactive prototypes and high-fidelity designs that validate the user experience before a single line of code is written.', details: ['Wireframing and user flows', 'Interactive Figma prototypes', 'Design system creation'], icon: <PenTool className="w-8 h-8" /> },
            { step: '04', title: 'Development', description: 'Agile development with bi-weekly demos so you see progress and can provide feedback throughout the build.', details: ['Front-end component development', 'Backend API implementation', 'Third-party integrations'], icon: <Code className="w-8 h-8" /> },
            { step: '05', title: 'Testing & QA', description: 'Rigorous testing across browsers, devices, and user scenarios to ensure a polished launch.', details: ['Automated unit and integration tests', 'Cross-browser compatibility testing', 'Performance and load testing'], icon: <Shield className="w-8 h-8" /> },
            { step: '06', title: 'Launch & Growth', description: 'Deployment to production with monitoring, analytics, and ongoing optimization.', details: ['CI/CD pipeline setup', 'Analytics and monitoring integration', 'Post-launch optimization sprints'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Do you use templates or build from scratch?', answer: 'We build custom from scratch. Every web application is designed and coded specifically for your business needs, giving you full control and flexibility.' },
            { question: 'Is hosting included in the price?', answer: 'We help you set up hosting on platforms like Vercel, AWS, or local providers. Hosting fees are typically separate but very affordable — often KSh 2,000-5,000/month for most applications.' },
            { question: 'Can you build a web app that works offline?', answer: 'Yes. We build Progressive Web Apps (PWAs) with service workers that cache critical data and allow your app to function even without internet connectivity.' },
            { question: 'How do you handle user data security?', answer: 'We implement encryption at rest and in transit, role-based access control, secure authentication (including 2FA), and follow data protection best practices compliant with Kenya\'s Data Protection Act.' },
        ],
        seo: {
            title: 'Web Application Development Services Kenya | Custom Web Apps | BitWorks',
            description: 'Expert web application development in Kenya. Custom SaaS platforms, portals, dashboards, and marketplace applications built with React and Next.js. Fast, scalable, and secure.',
            keywords: ['web application development Kenya', 'custom web apps Nairobi', 'React development Kenya', 'Next.js developer Kenya', 'SaaS development Kenya', 'web portal development'],
        },
        painPoints: [
            { problem: 'Your current website is static and can\'t handle dynamic business processes', solution: 'We build interactive web applications with real-time data, user accounts, and automated workflows.' },
            { problem: 'Users abandon your web app because it loads slowly', solution: 'Our builds consistently score 90+ on Lighthouse performance, with sub-2-second load times.' },
            { problem: 'You need a web platform that works as well on phones as on desktops', solution: 'Every application we build is mobile-first, responsive, and touch-optimized.' },
        ],
        nearMeKeywords: ['web application development near me', 'web app developers near me', 'custom web development near me Kenya', 'React developer near me'],
        relatedServiceIds: ['custom-software-development', 'mobile-app-development', 'api-backend-systems', 'ecommerce-platforms'],
        cityContent: {
            nairobi: { headline: 'Web Application Development in Nairobi', intro: 'We build web applications that power Nairobi\'s fastest-growing businesses.', localExample: 'We\'ve built SaaS platforms for Nairobi fintechs handling millions in M-Pesa transactions monthly.' },
            mombasa: { headline: 'Web Application Development in Mombasa', intro: 'Mombasa businesses need web applications that perform reliably on coastal networks.', localExample: 'We\'ve built booking and logistics platforms for Mombasa\'s tourism and port industries.' },
            kisumu: { headline: 'Web Application Development in Kisumu', intro: 'Western Kenya deserves web applications built to world-class standards.', localExample: 'We\'ve built supply chain and marketplace platforms for the Lake Victoria region.' },
            kampala: { headline: 'Web Application Development in Kampala', intro: 'Kampala\'s tech ecosystem needs robust web applications that scale.', localExample: 'We\'ve built multi-vendor e-commerce platforms for Kampala retailers.' },
        },
    },

    /* ═══════════════════════════════════════════
       1b. Mobile App Development (sub-service)
       ═══════════════════════════════════════════ */
    {
        id: 'mobile-app-development',
        title: 'Mobile App Development',
        description: 'We build native-quality iOS and Android apps from a single codebase using React Native, delivering polished mobile experiences that users love and businesses rely on.',
        longDescription: 'Mobile-first markets like Kenya demand apps that work flawlessly on affordable devices, handle intermittent connectivity, and integrate with local payment systems. Our mobile development team specializes in React Native cross-platform apps that deliver native performance for both iOS and Android — cutting your development cost and timeline by up to 40% compared to building two separate native apps.',
        icon: <Smartphone className="w-12 h-12" />,
        features: [
            'Cross-platform iOS & Android apps (React Native)',
            'M-Pesa and mobile money integrations',
            'Push notifications and in-app messaging',
            'Offline-first architecture with data sync',
            'Camera, GPS, and device hardware access',
            'Biometric authentication (fingerprint, face ID)',
            'App Store and Play Store submission',
            'In-app purchases and subscriptions',
            'Real-time chat and collaboration',
            'Deep linking and app indexing',
        ],
        technologies: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Redux', 'Node.js', 'GraphQL', 'SQLite'],
        color: 'from-indigo-500 to-purple-600',
        bgColor: 'bg-indigo-50',
        breadcrumbParent: 'custom-software-development',
        heroStats: [
            { value: 'iOS + Android', label: 'single React Native or Flutter codebase' },
            { value: 'Offline-1st', label: 'SQLite local caching across 3G/4G drops' },
            { value: '100% Store', label: 'published under your own developer accounts' },
        ],
        expertise: [
            {
                title: 'Consumer Apps',
                description: 'User-facing mobile applications for e-commerce, social networking, media, and lifestyle markets.',
                bullets: ['Intuitive onboarding flows', 'Social sharing and referral systems', 'In-app purchases and subscriptions', 'Push notification campaigns'],
            },
            {
                title: 'Business & Enterprise Apps',
                description: 'Internal tools, field service apps, and employee productivity applications with enterprise-grade security.',
                bullets: ['Role-based access and SSO', 'Offline data capture and sync', 'Document scanning and management', 'GPS tracking and geofencing'],
            },
            {
                title: 'Marketplace & On-Demand Apps',
                description: 'Two-sided marketplace apps connecting service providers with customers — think Uber, Glovo, or Jumia-style platforms.',
                bullets: ['Real-time order tracking', 'Driver/provider matching algorithms', 'Multi-party payment splitting', 'Rating and review systems'],
            },
            {
                title: 'Fintech & Payment Apps',
                description: 'Financial applications with secure transaction processing, M-Pesa integration, and regulatory compliance.',
                bullets: ['PCI-compliant payment processing', 'M-Pesa STK Push integration', 'Transaction history and receipts', 'Biometric authentication'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'MVP App', price: 'KSh 250,000', features: ['Core features only', 'iOS & Android', 'Basic UI/UX', 'Firebase backend', '2 months support'] },
            professional: { name: 'Pro App', price: 'KSh 500,000', features: ['Full feature set', 'Custom UI/UX design', 'Advanced backend', 'Push notifications', 'M-Pesa integration', '6 months support'], popular: true },
            enterprise: { name: 'Enterprise Solution', price: 'Custom', features: ['Complex ecosystem', 'Custom integrations', 'High security', 'Dedicated team', 'SLA support'] },
        },
        process: [
            { step: '01', title: 'App Strategy', description: 'Defining the core value proposition, target users, and technical architecture for your mobile app.', details: ['User persona research', 'Feature prioritization (MoSCoW method)', 'Platform and architecture decisions'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'UI/UX Design', description: 'Creating intuitive mobile interfaces following iOS and Android design guidelines.', details: ['Mobile-specific wireframes', 'Interactive prototypes for user testing', 'Design system and component library'], icon: <PenTool className="w-8 h-8" /> },
            { step: '03', title: 'Development', description: 'Building the app using React Native with a focus on performance and offline capabilities.', details: ['Component-based development', 'Native module integration', 'API and backend development'], icon: <Code className="w-8 h-8" /> },
            { step: '04', title: 'Testing', description: 'Testing on real devices across different screen sizes, OS versions, and network conditions.', details: ['Device lab testing (20+ devices)', 'Performance profiling', 'Crash and error monitoring'], icon: <Shield className="w-8 h-8" /> },
            { step: '05', title: 'Store Submission', description: 'Handling the entire App Store and Play Store submission process including screenshots, descriptions, and compliance.', details: ['Store listing optimization (ASO)', 'Review guideline compliance', 'Beta testing and staged rollout'], icon: <CheckCircle className="w-8 h-8" /> },
            { step: '06', title: 'Post-Launch Growth', description: 'Monitoring app performance, gathering user feedback, and shipping iterative updates.', details: ['Analytics and crash reporting', 'User feedback collection', 'Feature updates and performance tuning'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Does the price include both iOS and Android?', answer: 'Yes. React Native lets us build for both platforms simultaneously from a single codebase, which is why our pricing covers both iOS and Android.' },
            { question: 'Who owns the source code?', answer: 'You retain full ownership of all source code and intellectual property once the project is complete and paid for.' },
            { question: 'How long does it take to build a mobile app?', answer: 'An MVP typically takes 8-12 weeks. Full-featured apps take 3-5 months depending on complexity. We provide a detailed timeline during the strategy phase.' },
            { question: 'Can you integrate M-Pesa into the app?', answer: 'Yes. M-Pesa integration is one of our core specialties. We handle STK Push, C2B, B2C, and account balance queries.' },
        ],
        seo: {
            title: 'Mobile App Development Kenya | iOS & Android Apps | BitWorks',
            description: 'Top-rated mobile app development in Kenya. Cross-platform iOS and Android apps built with React Native. M-Pesa integration, offline support, and app store submission included.',
            keywords: ['mobile app development Kenya', 'iOS app developers Nairobi', 'Android app development Kenya', 'React Native Kenya', 'app development company Kenya'],
        },
        painPoints: [
            { problem: 'You have an app idea but don\'t know where to start', solution: 'Our strategy phase takes you from concept to validated prototype in 2 weeks, with clear scope, timeline, and budget.' },
            { problem: 'Building separate iOS and Android apps is too expensive', solution: 'React Native lets us build both from one codebase — cutting cost and timeline by up to 40%.' },
            { problem: 'Your existing app crashes, is slow, or has poor reviews', solution: 'We audit, optimize, or rebuild your app for 5-star performance and user satisfaction.' },
        ],
        nearMeKeywords: ['mobile app development near me', 'app developers near me Kenya', 'iOS developer near me', 'Android developer near me'],
        relatedServiceIds: ['custom-software-development', 'web-applications', 'api-backend-systems'],
        cityContent: {
            nairobi: { headline: 'Mobile App Development in Nairobi', intro: 'Nairobi is the app capital of East Africa. We build the apps that power Nairobi businesses.', localExample: 'We\'ve published fintech and logistics apps used by thousands of Nairobi residents daily.' },
            mombasa: { headline: 'Mobile App Development in Mombasa', intro: 'Mombasa businesses need apps that work reliably even with variable coastal connectivity.', localExample: 'We\'ve built tourism booking apps with offline functionality for Mombasa tour operators.' },
            kisumu: { headline: 'Mobile App Development in Kisumu', intro: 'Western Kenya\'s mobile-first market needs apps that solve real local problems.', localExample: 'We\'ve built supply-chain and marketplace apps for the Lake Victoria trade network.' },
            kampala: { headline: 'Mobile App Development in Kampala', intro: 'Kampala\'s mobile-first market is primed for apps that solve real problems. We build them.', localExample: 'We\'ve published mobile money and delivery apps used by thousands of Kampala residents.' },
        },
    },

    /* ═══════════════════════════════════════════
       1c. API & Backend Systems (sub-service)
       ═══════════════════════════════════════════ */
    {
        id: 'api-backend-systems',
        title: 'API & Backend Development',
        description: 'We design and build the server-side systems, APIs, and data architectures that power your web and mobile applications — reliable, secure, and built to scale.',
        longDescription: 'Behind every great application is a robust backend. We specialize in designing RESTful and GraphQL APIs, building microservices architectures, and engineering database systems that handle real-world workloads. Whether you need to power a mobile app, connect disparate business systems, or process payments at scale, our backend team builds the infrastructure your business depends on.',
        icon: <Server className="w-12 h-12" />,
        features: [
            'RESTful API design and development',
            'GraphQL API implementation',
            'Microservices architecture',
            'Serverless functions (AWS Lambda, Vercel)',
            'Database design and optimization (PostgreSQL, MongoDB)',
            'Authentication and authorization (JWT, OAuth2)',
            'Payment processing APIs (M-Pesa, Stripe)',
            'Real-time WebSocket services',
            'File storage and CDN integration',
            'API documentation (OpenAPI/Swagger)',
        ],
        technologies: ['Node.js', 'Python', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'AWS', 'GraphQL', 'Prisma'],
        color: 'from-slate-600 to-slate-800',
        bgColor: 'bg-slate-50',
        breadcrumbParent: 'custom-software-development',
        heroStats: [
            { value: 'REST + GQL', label: 'documented OpenAPI & typed API contracts' },
            { value: 'ACID SQL', label: 'PostgreSQL transactional data integrity' },
            { value: 'TLS 1.3', label: 'encrypted transport & RBAC security posture' },
        ],
        expertise: [
            { title: 'API Design & Development', description: 'Well-documented REST and GraphQL APIs that are easy to consume, maintain, and scale.', bullets: ['OpenAPI/Swagger documentation', 'Versioned API endpoints', 'Rate limiting and throttling', 'Error handling and logging'] },
            { title: 'Database Engineering', description: 'Database schema design, query optimization, and data migration services.', bullets: ['Relational (PostgreSQL) and NoSQL (MongoDB) design', 'Query performance optimization', 'Data migration and seeding', 'Backup and disaster recovery'] },
            { title: 'Payment Infrastructure', description: 'Secure payment processing backends for M-Pesa, Stripe, PayPal, and local Kenyan gateways.', bullets: ['M-Pesa STK Push and C2B callbacks', 'Multi-gateway payment routing', 'Transaction reconciliation', 'PCI compliance guidance'] },
            { title: 'Cloud Infrastructure', description: 'Cloud-native deployment with auto-scaling, monitoring, and CI/CD pipelines.', bullets: ['Docker containerization', 'CI/CD pipeline setup', 'Auto-scaling configuration', 'Monitoring and alerting'] },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'API Starter', price: 'KSh 100,000', features: ['5 API endpoints', 'Basic authentication', 'Database setup', 'Documentation', '2 months support'] },
            professional: { name: 'Backend Pro', price: 'KSh 250,000', features: ['Full API suite', 'Advanced authentication', 'Payment integration', 'Real-time features', 'CI/CD setup', '4 months support'], popular: true },
            enterprise: { name: 'Enterprise Backend', price: 'Custom', features: ['Microservices architecture', 'High-availability setup', 'Custom integrations', 'Dedicated DevOps', 'SLA support'] },
        },
        process: [
            { step: '01', title: 'Requirements Analysis', description: 'Documenting API consumers, data models, and integration requirements.', details: ['API consumer identification', 'Data model design', 'Integration point mapping'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Architecture Design', description: 'Designing the system architecture, selecting technologies, and defining API contracts.', details: ['Technology stack selection', 'Architecture diagrams', 'API contract specification'], icon: <Layers className="w-8 h-8" /> },
            { step: '03', title: 'Database Modeling', description: 'Designing efficient database schemas with proper indexing and relationships.', details: ['Schema design and normalization', 'Index strategy', 'Migration scripts'], icon: <Database className="w-8 h-8" /> },
            { step: '04', title: 'API Development', description: 'Building the API endpoints with proper validation, error handling, and documentation.', details: ['Endpoint implementation', 'Input validation and sanitization', 'Swagger/OpenAPI documentation'], icon: <Code className="w-8 h-8" /> },
            { step: '05', title: 'Testing & Security', description: 'Comprehensive testing including unit tests, integration tests, and security audits.', details: ['Automated test suites', 'Security vulnerability scanning', 'Load and performance testing'], icon: <Shield className="w-8 h-8" /> },
            { step: '06', title: 'Deployment & Monitoring', description: 'Deploying to production with CI/CD pipelines, monitoring, and alerting.', details: ['CI/CD pipeline configuration', 'Logging and monitoring setup', 'On-call procedures and documentation'], icon: <Cloud className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'What is the difference between REST and GraphQL?', answer: 'REST uses fixed endpoints that return structured data, while GraphQL lets clients request exactly the data they need. We help you choose the right approach based on your use case — or use both.' },
            { question: 'Can you integrate with our existing systems?', answer: 'Yes. We specialize in connecting disparate systems through APIs, webhooks, and middleware. Whether it\'s a legacy ERP, CRM, or third-party service, we can build the bridge.' },
            { question: 'How do you ensure API security?', answer: 'We implement JWT/OAuth2 authentication, rate limiting, input validation, CORS policies, and follow OWASP API security best practices.' },
        ],
        seo: {
            title: 'API & Backend Development Services Kenya | REST & GraphQL APIs | BitWorks',
            description: 'Professional API and backend development in Kenya. REST, GraphQL, microservices, and database engineering. M-Pesa integration, scalable architectures, and cloud deployment.',
            keywords: ['API development Kenya', 'backend development Nairobi', 'REST API Kenya', 'GraphQL development', 'Node.js developers Kenya', 'database engineering Kenya'],
        },
        painPoints: [
            { problem: 'Your frontend team is blocked waiting for backend APIs', solution: 'We can build and deliver documented APIs in parallel with your frontend development.' },
            { problem: 'Your current backend can\'t handle growing traffic', solution: 'We design scalable architectures with auto-scaling, caching, and database optimization.' },
            { problem: 'Payment processing is unreliable and causing lost revenue', solution: 'We build fault-tolerant payment backends with retry logic, reconciliation, and real-time monitoring.' },
        ],
        nearMeKeywords: ['API development near me', 'backend developer near me Kenya', 'Node.js developer near me'],
        relatedServiceIds: ['custom-software-development', 'web-applications', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'API & Backend Development in Nairobi', intro: 'Nairobi\'s tech ecosystem runs on APIs. We build the backends that power it.', localExample: 'We\'ve built payment processing APIs handling millions in M-Pesa transactions for Nairobi fintechs.' },
            mombasa: { headline: 'API & Backend Development in Mombasa', intro: 'Reliable backend systems for Mombasa\'s growing digital economy.', localExample: 'We\'ve built logistics tracking APIs for Mombasa port operations.' },
            kisumu: { headline: 'API & Backend Development in Kisumu', intro: 'Backend infrastructure for Western Kenya businesses.', localExample: 'We\'ve built marketplace APIs for Kisumu-based agricultural platforms.' },
            kampala: { headline: 'API & Backend Development in Kampala', intro: 'Robust backend systems for Kampala\'s tech startups.', localExample: 'We\'ve built mobile money APIs for Kampala fintech companies.' },
        },
    },

    /* ═══════════════════════════════════════════
       1d. E-Commerce Platforms (sub-service)
       ═══════════════════════════════════════════ */
    {
        id: 'ecommerce-platforms',
        title: 'E-Commerce Platform Development',
        description: 'We build online stores and marketplace platforms with M-Pesa integration, inventory management, and multi-vendor capabilities — designed to sell in the East African market.',
        longDescription: 'E-commerce in East Africa requires more than a Shopify template. You need platforms that handle M-Pesa payments natively, work on low-bandwidth connections, and support the specific checkout behaviors of Kenyan and Ugandan shoppers. We build custom e-commerce solutions — from single-vendor stores to multi-vendor marketplaces — that are optimized for conversion, speed, and local payment methods.',
        icon: <ShoppingCart className="w-12 h-12" />,
        features: [
            'Custom online store development',
            'Multi-vendor marketplace platforms',
            'M-Pesa STK Push and C2B integration',
            'Inventory and stock management',
            'Order tracking and fulfillment',
            'Product search, filtering, and categories',
            'Customer reviews and ratings',
            'Discount codes and promotions engine',
            'Multi-currency support (KES, USD, UGX)',
            'Admin dashboard with sales analytics',
        ],
        technologies: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Stripe', 'M-Pesa API', 'Redis', 'Elasticsearch', 'AWS S3', 'Vercel'],
        color: 'from-amber-500 to-orange-600',
        bgColor: 'bg-amber-50',
        breadcrumbParent: 'custom-software-development',
        heroStats: [
            { value: 'M-Pesa Native', label: 'direct Safaricom Daraja STK & C2B checkout' },
            { value: 'KES · USD', label: 'multi-currency & local gateway support' },
            { value: '100% Owned', label: 'zero recurring vendor lock-in on custom builds' },
        ],
        expertise: [
            { title: 'Single-Vendor Stores', description: 'Custom online stores for brands and businesses that want full control over their shopping experience.', bullets: ['Custom product pages and categories', 'M-Pesa and card checkout', 'Inventory alerts and restocking', 'Customer account management'] },
            { title: 'Multi-Vendor Marketplaces', description: 'Platforms where multiple sellers can list, manage, and sell products with automated commission handling.', bullets: ['Vendor onboarding and management', 'Commission and payout automation', 'Vendor analytics dashboard', 'Dispute resolution workflows'] },
            { title: 'B2B E-Commerce', description: 'Wholesale and bulk ordering platforms with tiered pricing, quote requests, and account-based purchasing.', bullets: ['Tiered and bulk pricing', 'Quote request workflows', 'Purchase order management', 'Credit terms and invoicing'] },
            { title: 'Subscription Commerce', description: 'Recurring product and service subscriptions with automated billing and delivery scheduling.', bullets: ['Recurring billing automation', 'Subscription box management', 'Delivery scheduling', 'Churn reduction tools'] },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Online Store', price: 'KSh 150,000', features: ['Product catalog (up to 100)', 'M-Pesa checkout', 'Order management', 'Basic analytics', '3 months support'] },
            professional: { name: 'Advanced Store', price: 'KSh 350,000', features: ['Unlimited products', 'Multi-payment gateway', 'Inventory management', 'Customer accounts', 'Promotions engine', '6 months support'], popular: true },
            enterprise: { name: 'Marketplace', price: 'Custom', features: ['Multi-vendor platform', 'Commission management', 'Advanced analytics', 'Custom integrations', 'Dedicated support'] },
        },
        process: [
            { step: '01', title: 'Market Research', description: 'Understanding your target market, competitors, and customer buying behavior.', details: ['Competitor analysis', 'Customer journey mapping', 'Payment preference research'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Store Architecture', description: 'Designing the product catalog structure, checkout flow, and backend systems.', details: ['Catalog and category design', 'Checkout flow optimization', 'Payment gateway selection'], icon: <Layers className="w-8 h-8" /> },
            { step: '03', title: 'UI/UX Design', description: 'Creating a shopping experience optimized for mobile users and fast checkout.', details: ['Mobile-first storefront design', 'Product page optimization', 'Cart and checkout UX'], icon: <PenTool className="w-8 h-8" /> },
            { step: '04', title: 'Development', description: 'Building the store with custom functionality, payment integration, and admin tools.', details: ['Storefront development', 'Payment gateway integration', 'Admin dashboard build'], icon: <Code className="w-8 h-8" /> },
            { step: '05', title: 'Testing & Payment QA', description: 'Testing the entire purchase flow including real M-Pesa transactions in sandbox.', details: ['End-to-end checkout testing', 'Payment gateway testing', 'Cross-device testing'], icon: <Shield className="w-8 h-8" /> },
            { step: '06', title: 'Launch & Optimization', description: 'Going live with monitoring, SEO optimization, and conversion rate tracking.', details: ['Production deployment', 'Google Analytics and conversion tracking', 'SEO optimization for product pages'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Can customers pay with M-Pesa on the store?', answer: 'Yes. M-Pesa STK Push is our standard checkout method. Customers receive a payment prompt on their phone and confirm with their PIN — it takes less than 10 seconds.' },
            { question: 'Can you migrate my existing store to a custom platform?', answer: 'Yes. We handle full migration including products, customers, orders, and SEO redirects so you don\'t lose search rankings or customer data.' },
            { question: 'Do you build mobile apps for e-commerce stores?', answer: 'Yes. We can build a companion mobile app or a Progressive Web App (PWA) that gives your customers a native app experience without needing to download from the app store.' },
        ],
        seo: {
            title: 'E-Commerce Development Kenya | Online Store & Marketplace | BitWorks',
            description: 'Custom e-commerce development in Kenya. Online stores with M-Pesa integration, multi-vendor marketplaces, and inventory management. Built for the East African market.',
            keywords: ['e-commerce development Kenya', 'online store Kenya', 'M-Pesa e-commerce', 'marketplace development Nairobi', 'Shopify alternative Kenya'],
        },
        painPoints: [
            { problem: 'Template stores don\'t support M-Pesa natively', solution: 'Every store we build has M-Pesa STK Push as a first-class payment method — not a clunky plugin.' },
            { problem: 'Your current online store loads slowly on mobile', solution: 'We build performance-first stores that load in under 2 seconds, even on 3G networks.' },
            { problem: 'You need a multi-vendor marketplace but can\'t find a platform that fits', solution: 'We build custom marketplaces from scratch with vendor management, automated payouts, and commission tracking.' },
        ],
        nearMeKeywords: ['e-commerce development near me', 'online store developer near me', 'Shopify alternative near me Kenya'],
        relatedServiceIds: ['custom-software-development', 'web-applications', 'seo-optimization'],
        cityContent: {
            nairobi: { headline: 'E-Commerce Development in Nairobi', intro: 'Nairobi is the e-commerce capital of East Africa. We build the stores that sell.', localExample: 'We\'ve launched online stores for Nairobi retailers processing thousands of M-Pesa transactions daily.' },
            mombasa: { headline: 'E-Commerce Development in Mombasa', intro: 'Coastal businesses need online stores optimized for the Mombasa market.', localExample: 'We\'ve built online stores for Mombasa artisans and seafood distributors.' },
            kisumu: { headline: 'E-Commerce Development in Kisumu', intro: 'Western Kenya businesses deserve online stores that compete nationally.', localExample: 'We\'ve built agricultural marketplace platforms for the Lake Victoria region.' },
            kampala: { headline: 'E-Commerce Development in Kampala', intro: 'Kampala\'s e-commerce market is booming. We build the platforms that capture it.', localExample: 'We\'ve built multi-vendor marketplaces for Kampala wholesale and retail businesses.' },
        },
    },

    /* ═══════════════════════════════════════════
       2. Data Analytics & AI (parent)
       ═══════════════════════════════════════════ */
    {
        id: 'data-analytics-ai',
        title: 'Data Analytics & AI',
        description: 'We turn raw business data into clear, actionable insights. From real-time dashboards to predictive models, we help East African businesses make smarter decisions backed by data.',
        longDescription: 'Data is only valuable when it drives action. Our analytics and AI services help businesses collect, clean, visualize, and act on their data — whether that means building executive dashboards, training machine learning models to predict customer churn, or automating data pipelines that keep your reports current. We work across industries from fintech to logistics, delivering solutions tailored to the data challenges of the East African market.',
        icon: <BarChart3 className="w-12 h-12" />,
        features: [
            'Real-time business dashboards',
            'Predictive analytics and forecasting',
            'Customer behavior analysis',
            'Churn prediction models',
            'Sales forecasting and trend analysis',
            'Automated reporting pipelines',
            'AI-powered recommendation engines',
            'Natural language processing (NLP)',
            'Data visualization and storytelling',
            'Custom data pipeline engineering',
            'Market trend analysis',
            'A/B testing frameworks',
        ],
        technologies: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'Scikit-learn', 'Tableau', 'Power BI', 'SQL', 'R', 'Apache Spark', 'Google BigQuery', 'AWS'],
        color: 'from-emerald-500 to-emerald-600',
        bgColor: 'bg-emerald-50',
        heroStats: [
            { value: 'Power BI + SQL', label: 'executive warehouses & live KPI dashboards' },
            { value: 'RBAC RAG', label: 'access-controlled enterprise AI workflows' },
            { value: 'Python ETL', label: 'automated multi-source data ingestion' },
        ],
        subServices: [
            { id: 'business-intelligence-dashboards', title: 'BI Dashboards', description: 'Real-time business intelligence dashboards that give you instant visibility into your KPIs.', icon: <LineChart className="w-8 h-8" /> },
            { id: 'predictive-analytics', title: 'Predictive Analytics', description: 'Machine learning models that forecast trends, predict churn, and optimize operations.', icon: <TrendingUp className="w-8 h-8" /> },
            { id: 'machine-learning-solutions', title: 'Machine Learning', description: 'Custom ML models for classification, regression, NLP, and recommendation systems.', icon: <Cpu className="w-8 h-8" /> },
            { id: 'data-pipeline-engineering', title: 'Data Pipeline Engineering', description: 'Automated ETL pipelines that keep your data clean, current, and analysis-ready.', icon: <Workflow className="w-8 h-8" /> },
        ],
        expertise: [
            { title: 'Business Intelligence', description: 'Interactive dashboards and reports that give leadership real-time visibility into business performance.', bullets: ['Executive KPI dashboards', 'Sales and revenue analytics', 'Operational efficiency metrics', 'Custom data visualization'] },
            { title: 'Predictive Modeling', description: 'Machine learning models that forecast outcomes and identify patterns in your data.', bullets: ['Customer churn prediction', 'Sales and demand forecasting', 'Risk scoring models', 'Anomaly detection systems'] },
            { title: 'Data Engineering', description: 'Building the data infrastructure that powers your analytics — pipelines, warehouses, and integrations.', bullets: ['ETL pipeline development', 'Data warehouse design', 'API data ingestion', 'Data quality monitoring'] },
            { title: 'AI Applications', description: 'Practical AI solutions including chatbots, recommendation engines, and document processing.', bullets: ['Conversational AI assistants', 'Product recommendation engines', 'Document classification and extraction', 'Sentiment analysis'] },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Analytics Starter', price: 'KSh 200,000', features: ['Basic dashboard setup', 'Data visualization', 'Monthly reports', '3 data sources', '2 months support'] },
            professional: { name: 'AI Professional', price: 'KSh 500,000', features: ['Advanced analytics dashboard', 'Predictive models', 'Real-time reporting', '5 data sources', 'Custom visualizations', '6 months support', 'API integrations'], popular: true },
            enterprise: { name: 'Enterprise AI', price: 'Custom', features: ['Custom AI solutions', 'Machine learning models', 'Unlimited data sources', 'Real-time analytics', 'Custom algorithms', '12 months support', 'Dedicated data scientist'] },
        },
        process: [
            { step: '01', title: 'Data Assessment', description: 'We audit your current data infrastructure, identify data sources, and assess data quality.', details: ['Data source inventory', 'Quality assessment and gap analysis', 'Infrastructure evaluation'], icon: <Database className="w-8 h-8" /> },
            { step: '02', title: 'Requirements & Strategy', description: 'Defining the analytics goals, KPIs, and the questions your data needs to answer.', details: ['KPI definition workshop', 'Analytics roadmap creation', 'Tool and platform selection'], icon: <Target className="w-8 h-8" /> },
            { step: '03', title: 'Data Engineering', description: 'Building pipelines to collect, clean, and transform your data into analysis-ready formats.', details: ['ETL pipeline development', 'Data cleaning and normalization', 'Data warehouse setup'], icon: <Workflow className="w-8 h-8" /> },
            { step: '04', title: 'Model Development', description: 'Training and validating machine learning models or building dashboard visualizations.', details: ['Feature engineering', 'Model training and evaluation', 'Dashboard prototyping'], icon: <Code className="w-8 h-8" /> },
            { step: '05', title: 'Deployment', description: 'Deploying models and dashboards to production with automated refresh and monitoring.', details: ['Model serving infrastructure', 'Dashboard deployment', 'Automated data refresh'], icon: <Cloud className="w-8 h-8" /> },
            { step: '06', title: 'Training & Iteration', description: 'Training your team on the tools and continuously improving models based on new data.', details: ['Team training sessions', 'Model performance monitoring', 'Quarterly model retraining'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'What types of data can you analyze?', answer: 'We work with any structured or unstructured data — sales records, customer information, website analytics, social media data, IoT sensor data, and more. If you can collect it, we can analyze it.' },
            { question: 'Do I need technical knowledge to use your analytics tools?', answer: 'No. Our dashboards are designed for business users, not data scientists. We also provide thorough training and documentation for your team.' },
            { question: 'How accurate are your predictive models?', answer: 'Our models typically achieve 85-95% accuracy depending on data quality and problem complexity. We continuously monitor and improve model performance over time.' },
            { question: 'Can you integrate with our existing systems?', answer: 'Yes. We connect to most business systems including CRMs, ERPs, databases, spreadsheets, and cloud platforms through APIs and custom connectors.' },
        ],
        seo: {
            title: 'Data Analytics & AI Services Kenya | Business Intelligence | BitWorks',
            description: 'Transform your business with data analytics and AI solutions in Kenya. Real-time dashboards, predictive analytics, machine learning, and data pipeline engineering.',
            keywords: ['data analytics Kenya', 'business intelligence Kenya', 'AI services Kenya', 'machine learning Kenya', 'predictive analytics', 'data visualization Kenya'],
        },
        painPoints: [
            { problem: 'You\'re overwhelmed by spreadsheets and can\'t see the big picture', solution: 'We replace spreadsheet chaos with real-time dashboards that tell you exactly what\'s happening.' },
            { problem: 'You\'re making business decisions based on gut feeling, not data', solution: 'Our predictive models give you data-backed insights for confident decision-making.' },
            { problem: 'You don\'t know which customers are about to leave', solution: 'Our churn prediction models alert you before customers drop off, so you can act early.' },
            { problem: 'Your reports take days to compile and are already outdated', solution: 'Automated real-time reporting means insights are always current and accessible.' },
            { problem: 'You have data in multiple systems that don\'t connect', solution: 'We build data pipelines that unify your data into a single source of truth.' },
            { problem: 'You want AI but don\'t know where to start', solution: 'We identify the highest-impact AI use cases for your business and start with quick wins.' },
        ],
        nearMeKeywords: ['data analytics near me', 'AI services near me', 'business intelligence near me', 'data scientist near me Kenya'],
        relatedServiceIds: ['business-intelligence-dashboards', 'predictive-analytics', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'Data Analytics & AI in Nairobi', intro: 'Nairobi\'s data-rich economy needs AI-powered insights to stay competitive. We turn your data into revenue.', localExample: 'We\'ve built real-time sales dashboards for Nairobi retailers that reduced stockouts by 40%.' },
            mombasa: { headline: 'Data Analytics & AI in Mombasa', intro: 'Optimize your coastal logistics and tourism operations with data-driven intelligence.', localExample: 'We\'ve developed port logistics analytics that improved container processing efficiency by 25%.' },
            kisumu: { headline: 'Data Analytics & AI in Kisumu', intro: 'Western Kenya businesses can leverage data analytics for smarter growth decisions.', localExample: 'We\'ve created market intelligence dashboards for Kisumu-based distributors.' },
            kampala: { headline: 'Data Analytics & AI in Kampala', intro: 'Kampala\'s growing businesses generate vast data. We turn it into competitive advantage.', localExample: 'We\'ve built real-time market analytics dashboards for Kampala-based FMCG distributors.' },
        },
    },

    /* ═══════════════════════════════════════════
       3. Influencer Campaign Systems (parent)
       ═══════════════════════════════════════════ */
    {
        id: 'influencer-campaign-systems',
        title: 'Influencer Campaign Systems',
        description: 'We build end-to-end influencer marketing platforms — from influencer discovery and proposal management to campaign tracking and automated payments — all in one system.',
        longDescription: 'Running influencer campaigns at scale requires more than spreadsheets and DMs. Our influencer campaign management platforms streamline the entire workflow — finding the right creators, managing proposals and contracts, tracking deliverables and performance, and automating payments. Whether you\'re a brand managing campaigns internally or an agency serving multiple clients, we build the infrastructure that makes influencer marketing measurable and profitable.',
        icon: <Users className="w-12 h-12" />,
        features: [
            'Campaign management dashboard',
            'Influencer discovery and matching',
            'Automated payment processing (M-Pesa, bank transfer)',
            'Performance tracking and analytics',
            'Content approval workflows',
            'Social media API integrations',
            'Contract and proposal management',
            'ROI tracking and attribution',
            'Brand safety monitoring',
            'Multi-platform support (Instagram, TikTok, YouTube)',
            'White-label solutions',
            'Custom reporting',
        ],
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Social APIs', 'AWS', 'Redis', 'Elasticsearch', 'Python', 'PostgreSQL'],
        color: 'from-purple-500 to-purple-600',
        bgColor: 'bg-purple-50',
        heroStats: [
            { value: 'End-to-End', label: 'brief, deliverable & approval workflow hub' },
            { value: 'M-Pesa B2C', label: 'automated creator payout reconciliation' },
            { value: 'White-Label', label: 'custom branding & full code ownership' },
        ],
        subServices: [
            { id: 'campaign-management-platform', title: 'Campaign Management', description: 'End-to-end campaign lifecycle management from brief to reporting.', icon: <Briefcase className="w-8 h-8" /> },
            { id: 'influencer-discovery', title: 'Influencer Discovery', description: 'AI-powered influencer search, vetting, and audience verification.', icon: <Search className="w-8 h-8" /> },
            { id: 'performance-analytics', title: 'Performance Analytics', description: 'Real-time campaign performance tracking with ROI attribution.', icon: <LineChart className="w-8 h-8" /> },
            { id: 'payment-automation', title: 'Payment Automation', description: 'Automated influencer payouts via M-Pesa, bank transfer, and PayPal.', icon: <Zap className="w-8 h-8" /> },
        ],
        expertise: [
            { title: 'Campaign Lifecycle Management', description: 'Tools for managing the entire campaign lifecycle — from brief creation and influencer selection to content approval and final reporting.', bullets: ['Campaign brief templates', 'Influencer shortlisting and outreach', 'Content calendar and scheduling', 'Deliverable tracking and approval'] },
            { title: 'Influencer Vetting & Discovery', description: 'AI-powered tools that help brands find authentic influencers with real engagement — filtering out fake followers and inflated metrics.', bullets: ['Audience authenticity scoring', 'Engagement rate analysis', 'Demographic and interest matching', 'Past campaign performance history'] },
            { title: 'Financial Operations', description: 'Automated payment processing, invoicing, and financial reporting for influencer campaigns.', bullets: ['M-Pesa and bank transfer automation', 'Invoice generation and tracking', 'Commission calculations', 'Tax-ready financial reports'] },
            { title: 'Analytics & Reporting', description: 'Real-time performance dashboards that connect influencer content directly to business outcomes.', bullets: ['Reach and impression tracking', 'Engagement and sentiment analysis', 'Conversion and ROI attribution', 'Comparative campaign benchmarks'] },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Starter Platform', price: 'KSh 300,000', features: ['Basic campaign management', 'Up to 50 influencers', 'Payment processing', 'Basic analytics', '3 months support'] },
            professional: { name: 'Professional Platform', price: 'KSh 750,000', features: ['Advanced campaign tools', 'Up to 200 influencers', 'Automated payments', 'Advanced analytics', 'Content approval', '6 months support', 'API access'], popular: true },
            enterprise: { name: 'Enterprise Platform', price: 'Custom', features: ['Unlimited influencers', 'Custom features', 'White-label solution', 'Advanced reporting', 'Dedicated support', '12 months support', 'Custom integrations'] },
        },
        process: [
            { step: '01', title: 'Requirements Analysis', description: 'Understanding your influencer marketing needs, team structure, and platform requirements.', details: ['Workflow mapping', 'Integration requirements', 'User role definition'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Platform Architecture', description: 'Designing the system architecture, data models, and API integrations with social platforms.', details: ['Database and data model design', 'Social API integration planning', 'Payment flow architecture'], icon: <Layers className="w-8 h-8" /> },
            { step: '03', title: 'UX Design', description: 'Designing intuitive interfaces for brand managers, campaign coordinators, and influencers.', details: ['Brand manager dashboard design', 'Influencer-facing portal design', 'Mobile-responsive layouts'], icon: <PenTool className="w-8 h-8" /> },
            { step: '04', title: 'Development & Integration', description: 'Building the platform with social media API integrations, payment systems, and analytics.', details: ['Social API integration (Instagram, TikTok, YouTube)', 'Payment gateway integration', 'Analytics engine development'], icon: <Code className="w-8 h-8" /> },
            { step: '05', title: 'Testing & QA', description: 'Thorough testing of campaign workflows, payment processing, and social media data accuracy.', details: ['End-to-end workflow testing', 'Payment processing validation', 'Social data accuracy verification'], icon: <Shield className="w-8 h-8" /> },
            { step: '06', title: 'Launch & Training', description: 'Deploying the platform and training your team on campaign management best practices.', details: ['Production deployment', 'Team training workshops', 'Documentation and SOPs'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Can you integrate with all social media platforms?', answer: 'Yes. We integrate with Instagram, TikTok, YouTube, Twitter/X, Facebook, and LinkedIn through their official APIs. We also support manual data entry for platforms with limited API access.' },
            { question: 'How do you handle influencer payments?', answer: 'We support M-Pesa, bank transfers, PayPal, and Stripe. Payments can be automated based on deliverable approval, or triggered manually by campaign managers.' },
            { question: 'Can I track campaign performance in real-time?', answer: 'Yes. Our platforms provide real-time analytics including reach, engagement, conversions, and ROI metrics — updated automatically through social API integrations.' },
            { question: 'Is the platform customizable for my brand?', answer: 'Absolutely. We offer white-label solutions with custom branding, and can customize workflows, reports, and features to match your specific requirements.' },
        ],
        seo: {
            title: 'Influencer Campaign Management Platform Kenya | BitWorks',
            description: 'Custom influencer marketing platforms in Kenya. Campaign management, influencer discovery, performance analytics, and automated payment systems. Built for brands and agencies.',
            keywords: ['influencer marketing Kenya', 'campaign management platform', 'influencer platform Kenya', 'social media marketing', 'influencer payments Kenya'],
        },
        painPoints: [
            { problem: 'You\'re wasting budget on influencers with fake followers', solution: 'Our platform verifies influencer audiences and tracks real engagement metrics before you commit budget.' },
            { problem: 'Managing dozens of influencer contracts manually is a nightmare', solution: 'Automated workflows handle proposals, approvals, deliverables, and payments in one place.' },
            { problem: 'You can\'t tell which influencer campaigns actually drive ROI', solution: 'End-to-end attribution tracking connects influencer posts directly to conversions and revenue.' },
            { problem: 'Influencer payments take weeks and create accounting headaches', solution: 'Automated payment processing with M-Pesa and bank transfers, plus audit-ready financial reports.' },
        ],
        nearMeKeywords: ['influencer marketing near me', 'campaign management near me', 'influencer agency near me Kenya'],
        relatedServiceIds: ['campaign-management-platform', 'seo-optimization', 'data-analytics-ai'],
        cityContent: {
            nairobi: { headline: 'Influencer Campaign Systems in Nairobi', intro: 'Nairobi is the influencer capital of East Africa. We build the systems that make campaigns profitable.', localExample: 'We\'ve managed fashion and tech influencer campaigns reaching millions across Nairobi.' },
            mombasa: { headline: 'Influencer Campaign Systems in Mombasa', intro: 'Mombasa\'s lifestyle and tourism brands need scalable influencer management.', localExample: 'We\'ve built travel influencer platforms for coastal tourism brands with real-time performance tracking.' },
            kisumu: { headline: 'Influencer Campaign Systems in Kisumu', intro: 'Western Kenya\'s growing influencer scene needs proper campaign infrastructure.', localExample: 'We\'ve built bilingual Swahili-English campaign platforms for Kisumu-based brands.' },
            kampala: { headline: 'Influencer Campaign Systems in Kampala', intro: 'Kampala\'s vibrant social media scene is ideal for influencer marketing at scale.', localExample: 'We\'ve built influencer discovery and campaign platforms for Kampala\'s growing brand ecosystem.' },
        },
    },

    /* ═══════════════════════════════════════════
       4. Automation & Integration (parent)
       ═══════════════════════════════════════════ */
    {
        id: 'automation-integration',
        title: 'Automation & Integration',
        description: 'We connect your business tools, automate repetitive workflows, and build custom integrations that save your team hours every week — so you can focus on growth.',
        longDescription: 'Most businesses run on a patchwork of tools that don\'t talk to each other — CRMs, email platforms, accounting software, payment systems, and spreadsheets. We bridge these gaps with custom automation workflows and integrations that eliminate manual data entry, reduce errors, and free your team to focus on high-value work. From simple Zapier-style automations to complex AI-powered workflows using n8n and LangChain, we build the connective tissue your business needs.',
        icon: <Zap className="w-12 h-12" />,
        features: [
            'Workflow automation (n8n, custom)',
            'CRM and ERP integrations',
            'Custom API development and middleware',
            'Email marketing automation',
            'Payment reconciliation automation',
            'Data synchronization across systems',
            'AI-powered process automation',
            'Custom webhooks and event triggers',
            'Inventory and order management automation',
            'Report generation automation',
            'Slack, Teams, and communication integrations',
            'Legacy system connectivity',
        ],
        technologies: ['Python', 'n8n', 'Webhooks', 'REST APIs', 'GraphQL', 'Docker', 'AWS Lambda', 'Node.js', 'PostgreSQL', 'LangChain', 'LangGraph', 'Redis'],
        color: 'from-orange-500 to-orange-600',
        bgColor: 'bg-orange-50',
        heroStats: [
            { value: 'n8n + Python', label: 'deterministic webhooks & workflow orchestration' },
            { value: 'Daraja & ERP', label: 'automated M-Pesa, CRM & accounting sync' },
            { value: 'Fixed Scope', label: 'milestone delivery with full documentation' },
        ],
        subServices: [
            { id: 'workflow-automation', title: 'Workflow Automation', description: 'Custom automated workflows that eliminate repetitive tasks and reduce errors.', icon: <Workflow className="w-8 h-8" /> },
            { id: 'crm-erp-integration', title: 'CRM & ERP Integration', description: 'Connect your CRM, ERP, and business tools into a unified system.', icon: <Link2 className="w-8 h-8" /> },
            { id: 'custom-api-development', title: 'Custom API Development', description: 'Build custom APIs and middleware to connect systems that don\'t have native integrations.', icon: <Server className="w-8 h-8" /> },
            { id: 'ai-powered-automation', title: 'AI-Powered Automation', description: 'Intelligent automation using LLMs, LangChain, and n8n for complex decision-making workflows.', icon: <Bot className="w-8 h-8" /> },
        ],
        expertise: [
            { title: 'Business Process Automation', description: 'Identifying and automating repetitive business processes — from lead follow-ups to invoice processing.', bullets: ['Lead routing and follow-up automation', 'Invoice processing and approval workflows', 'Employee onboarding automation', 'Reporting and notification automation'] },
            { title: 'System Integration', description: 'Connecting your tech stack into a unified ecosystem where data flows automatically between tools.', bullets: ['CRM to accounting sync', 'E-commerce to inventory sync', 'Marketing to sales handoff automation', 'Custom middleware development'] },
            { title: 'AI-Powered Workflows', description: 'Using large language models and AI agents to automate complex tasks that previously required human judgment.', bullets: ['AI email classification and routing', 'Automated document processing', 'Intelligent customer support routing', 'Content generation and summarization'] },
            { title: 'Data Pipeline Automation', description: 'Automated data collection, transformation, and loading (ETL) from multiple sources into your analytics systems.', bullets: ['Multi-source data aggregation', 'Data cleaning and normalization', 'Scheduled report generation', 'Real-time data synchronization'] },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Basic Automation', price: 'KSh 100,000', features: ['3 tool integrations', 'Basic workflow automation', 'Email automation setup', '2 months support', 'Documentation'] },
            professional: { name: 'Professional Automation', price: 'KSh 250,000', features: ['10 tool integrations', 'Advanced workflows', 'Custom API development', 'Data synchronization', '6 months support', 'Training sessions'], popular: true },
            enterprise: { name: 'Enterprise Automation', price: 'Custom', features: ['Unlimited integrations', 'AI-powered automation', 'Complex workflows', 'Dedicated support', '12 months support', 'Priority development'] },
        },
        process: [
            { step: '01', title: 'Process Audit', description: 'We map your current workflows, identify bottlenecks, and calculate automation ROI.', details: ['Workflow documentation', 'Bottleneck identification', 'Time and cost savings estimation'], icon: <Target className="w-8 h-8" /> },
            { step: '02', title: 'Solution Architecture', description: 'Designing the integration architecture and selecting the right automation tools.', details: ['Tool and platform selection', 'Integration flow diagrams', 'Error handling strategy'], icon: <Layers className="w-8 h-8" /> },
            { step: '03', title: 'API & Connector Build', description: 'Building the custom APIs, webhooks, and connectors that link your systems.', details: ['API endpoint development', 'Webhook configuration', 'Authentication and security setup'], icon: <Code className="w-8 h-8" /> },
            { step: '04', title: 'Workflow Implementation', description: 'Building and configuring the automation workflows with proper triggers and conditions.', details: ['Trigger and condition configuration', 'Data transformation rules', 'Notification and escalation setup'], icon: <Workflow className="w-8 h-8" /> },
            { step: '05', title: 'Testing & Validation', description: 'End-to-end testing with real data to ensure automations work reliably.', details: ['Test case execution', 'Edge case handling', 'Data accuracy validation'], icon: <Shield className="w-8 h-8" /> },
            { step: '06', title: 'Deployment & Monitoring', description: 'Going live with monitoring, alerting, and documentation for your team.', details: ['Production deployment', 'Monitoring dashboard setup', 'Team training and documentation'], icon: <TrendingUp className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'What tools can you integrate?', answer: 'We integrate with 1000+ tools including Salesforce, HubSpot, QuickBooks, Xero, Mailchimp, Slack, Google Workspace, M-Pesa, and virtually any tool with an API.' },
            { question: 'How much time can automation save?', answer: 'Most businesses save 10-20 hours per week through automation. Complex workflows can save 40+ hours weekly. We calculate the specific ROI for your workflows during the audit phase.' },
            { question: 'Is my data secure during integration?', answer: 'Yes. We use encrypted connections, OAuth2 authentication, and follow data protection best practices. Your data never passes through insecure channels.' },
            { question: 'Can you replace our Zapier setup with something more powerful?', answer: 'Yes. We build custom n8n and Python automations that handle complex logic, conditional branching, and AI-powered decisions that Zapier can\'t support.' },
        ],
        seo: {
            title: 'Business Automation & Integration Services Kenya | BitWorks',
            description: 'Automate your business processes and integrate your tools in Kenya. Workflow automation, CRM integration, custom APIs, and AI-powered automation with n8n and LangChain.',
            keywords: ['business automation Kenya', 'workflow automation', 'API integration Kenya', 'CRM integration', 'n8n automation Kenya', 'AI automation Kenya'],
        },
        painPoints: [
            { problem: 'Your team wastes hours on repetitive manual data entry', solution: 'We automate data flows between your tools so nothing needs to be entered twice.' },
            { problem: 'Your CRM, accounting, and email tools don\'t talk to each other', solution: 'We build custom integrations that sync your entire tech stack in real time.' },
            { problem: 'Important tasks fall through the cracks because there\'s no system', solution: 'Automated workflows ensure every lead, order, and follow-up is handled on time.' },
            { problem: 'You\'re paying for Zapier but need something more powerful', solution: 'We build custom n8n and Python automations that go far beyond what Zapier can do.' },
            { problem: 'Manual report generation takes your team half a day every week', solution: 'We automate report generation with real-time data from all your systems.' },
            { problem: 'Payment reconciliation between M-Pesa and your accounting is a nightmare', solution: 'Automated M-Pesa reconciliation that matches transactions in real time.' },
        ],
        nearMeKeywords: ['automation services near me', 'system integration near me', 'business automation near me Kenya', 'workflow automation near me'],
        relatedServiceIds: ['workflow-automation', 'data-analytics-ai', 'custom-software-development'],
        cityContent: {
            nairobi: { headline: 'Business Automation in Nairobi', intro: 'Nairobi businesses run on dozens of tools. We connect them all into one smooth workflow.', localExample: 'We\'ve automated lead-to-payment workflows for Nairobi service businesses, saving 30+ hours per week.' },
            mombasa: { headline: 'Business Automation in Mombasa', intro: 'Streamline your coastal business operations with smart automation.', localExample: 'We\'ve built automated inventory and shipping integrations for Mombasa port-area distributors.' },
            kisumu: { headline: 'Business Automation in Kisumu', intro: 'Western Kenya businesses deserve the same automation tools as the big cities.', localExample: 'We\'ve built automated ordering and dispatch systems for Kisumu distributors.' },
            kampala: { headline: 'Business Automation in Kampala', intro: 'Kampala businesses juggle multiple tools. We connect everything into seamless automated workflows.', localExample: 'We\'ve automated mobile money reconciliation and inventory management for Kampala distributors.' },
        },
    },

    /* ═══════════════════════════════════════════
       5. SEO & Digital Marketing (parent)
       ═══════════════════════════════════════════ */
    {
        id: 'seo-optimization',
        title: 'SEO & Digital Marketing',
        description: 'We help East African businesses dominate search results, attract qualified traffic, and convert visitors into customers through proven SEO strategies and targeted digital advertising.',
        longDescription: 'Getting found online in Kenya and Uganda isn\'t optional — it\'s where your customers start their buying journey. Our SEO and digital marketing services combine technical optimization, local search expertise, content strategy, and paid advertising to build sustainable organic traffic and measurable ROI. We don\'t just chase rankings — we focus on the keywords and channels that actually drive revenue for your specific business.',
        icon: <Search className="w-12 h-12" />,
        features: [
            'Comprehensive keyword research and analysis',
            'On-page SEO optimization',
            'Technical SEO audits and fixes',
            'Local SEO for Kenya and Uganda markets',
            'Content marketing strategy and execution',
            'Link building campaigns',
            'Google Analytics and Search Console setup',
            'Google My Business optimization',
            'Schema markup implementation',
            'Core Web Vitals optimization',
            'Google Ads and social media advertising',
            'Monthly performance reporting',
        ],
        technologies: ['Google Analytics 4', 'Search Console', 'SEMrush', 'Ahrefs', 'Moz', 'Schema Markup', 'Google Business Profile', 'Google Ads', 'Meta Ads', 'Screaming Frog'],
        color: 'from-red-500 to-red-600',
        bgColor: 'bg-red-50',
        heroStats: [
            { value: 'Technical SEO', label: 'crawlability, canonicals, schema & sitemaps' },
            { value: 'Local Kenya', label: 'Nairobi & East Africa search intent focus' },
            { value: 'GA4 + GSC', label: 'transparent lead & organic performance tracking' },
        ],
        subServices: [
            { id: 'technical-seo', title: 'Technical SEO Audits', description: 'Comprehensive technical audits that identify and fix the issues holding your site back from ranking.', icon: <FileSearch className="w-8 h-8" /> },
            { id: 'local-seo', title: 'Local SEO', description: 'Dominate local search in Kenya and Uganda with Google Business Profile optimization and local citations.', icon: <MapPin className="w-8 h-8" /> },
            { id: 'content-marketing', title: 'Content Marketing', description: 'SEO-driven content strategy that attracts, engages, and converts your target audience.', icon: <PenTool className="w-8 h-8" /> },
            { id: 'paid-advertising', title: 'Google & Social Ads', description: 'Targeted advertising campaigns on Google, Facebook, Instagram, and LinkedIn that deliver measurable ROI.', icon: <Megaphone className="w-8 h-8" /> },
        ],
        expertise: [
            { title: 'Technical SEO', description: 'Fixing the technical foundation of your website so search engines can crawl, index, and rank your pages effectively.', bullets: ['Site speed and Core Web Vitals optimization', 'Crawlability and indexation fixes', 'Schema markup and structured data', 'Mobile-friendliness and responsive design'] },
            { title: 'Local SEO', description: 'Getting your business found by customers searching in your city — Nairobi, Mombasa, Kisumu, Kampala, and beyond.', bullets: ['Google Business Profile optimization', 'Local citation building', 'Review management and response strategy', 'Location-specific landing pages'] },
            { title: 'Content Strategy', description: 'Creating content that ranks, builds authority, and moves prospects through your sales funnel.', bullets: ['Topic cluster and pillar content planning', 'SEO-optimized blog content', 'Case studies and thought leadership', 'Content calendar management'] },
            { title: 'Paid Search & Social', description: 'Data-driven advertising campaigns that complement your organic strategy and accelerate results.', bullets: ['Google Search and Display campaigns', 'Facebook and Instagram advertising', 'LinkedIn B2B lead generation', 'Retargeting and lookalike audiences'] },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'SEO Starter', price: 'KSh 25,000/mo', features: ['5 target keywords', 'Basic on-page optimization', 'Google Analytics setup', 'Monthly performance report', 'Email support'] },
            professional: { name: 'SEO Professional', price: 'KSh 45,000/mo', features: ['15 target keywords', 'Complete on-page optimization', 'Technical SEO audit', 'Content marketing strategy', 'Link building (5 links/month)', 'Bi-weekly reports', 'Priority support'], popular: true },
            enterprise: { name: 'SEO Enterprise', price: 'KSh 75,000/mo', features: ['Unlimited keywords', 'Full technical optimization', 'Advanced content strategy', 'Comprehensive link building', 'Local SEO optimization', 'Weekly reports', 'Dedicated account manager'] },
        },
        process: [
            { step: '01', title: 'SEO Audit', description: 'Comprehensive analysis of your current SEO performance, technical issues, and competitive landscape.', details: ['Technical site audit (300+ checkpoints)', 'Backlink profile analysis', 'Competitor keyword gap analysis'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'Keyword Research', description: 'Identifying the high-value keywords your target audience in Kenya is actively searching for.', details: ['Search volume and difficulty analysis', 'Buyer intent classification', 'Long-tail keyword opportunities'], icon: <Search className="w-8 h-8" /> },
            { step: '03', title: 'On-Page Optimization', description: 'Optimizing your website content, meta tags, headings, and internal structure for better rankings.', details: ['Title and meta description optimization', 'Heading structure and keyword placement', 'Internal linking strategy'], icon: <Globe className="w-8 h-8" /> },
            { step: '04', title: 'Content Creation', description: 'Developing and publishing SEO-optimized content that attracts and engages your target audience.', details: ['Blog posts and articles', 'Landing page copy', 'Case studies and guides'], icon: <PenTool className="w-8 h-8" /> },
            { step: '05', title: 'Link Building', description: 'Building high-quality backlinks from reputable websites to increase your domain authority.', details: ['Guest post outreach', 'Digital PR and brand mentions', 'Local directory submissions'], icon: <Link2 className="w-8 h-8" /> },
            { step: '06', title: 'Monitoring & Reporting', description: 'Tracking rankings, traffic, and conversions with detailed monthly reporting and continuous optimization.', details: ['Keyword ranking tracking', 'Traffic and conversion analytics', 'Monthly strategy adjustments'], icon: <BarChart3 className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How long does it take to see SEO results?', answer: 'You\'ll typically see initial improvements within 2-3 months, with significant results in 4-6 months. SEO is a long-term investment that builds sustainable, compounding organic traffic.' },
            { question: 'Do you specialize in local Kenyan SEO?', answer: 'Yes. Local SEO for Kenya and Uganda is our specialty. We understand the local search behavior, keyword patterns, and Google Business Profile optimization specific to East African markets.' },
            { question: 'What\'s included in your SEO reports?', answer: 'Our reports include keyword rankings, organic traffic growth, backlink analysis, technical health scores, top-performing content, and actionable recommendations for the next month.' },
            { question: 'Can you help with Google My Business?', answer: 'Absolutely. We optimize your Google Business Profile, manage review responses, set up service areas, and ensure your business appears prominently in local map results.' },
            { question: 'Do you guarantee page 1 rankings?', answer: 'No ethical SEO professional can guarantee specific rankings. What we guarantee is a data-driven strategy, consistent execution, and transparent reporting. Our track record shows consistent page 1 results for competitive terms.' },
        ],
        seo: {
            title: 'SEO & Digital Marketing Services Kenya | Search Engine Optimization | BitWorks',
            description: 'Professional SEO and digital marketing services in Kenya. Technical SEO, local search optimization, content marketing, and Google Ads management. Proven results for East African businesses.',
            keywords: ['SEO services Kenya', 'digital marketing Kenya', 'local SEO Nairobi', 'Google Ads Kenya', 'content marketing Kenya', 'SEO agency Kenya'],
        },
        painPoints: [
            { problem: 'Your business is invisible on Google — customers can\'t find you', solution: 'We get you ranking on page 1 for the keywords your customers actually search.' },
            { problem: 'You\'re spending money on ads but getting zero organic traffic', solution: 'SEO builds free, sustainable traffic that compounds over time — unlike paid ads that stop the moment you stop paying.' },
            { problem: 'Your competitors outrank you for every important search term', solution: 'We analyze their strategy, find the gaps, and build a plan to overtake them in 3-6 months.' },
            { problem: 'You don\'t know if your marketing spend is generating real ROI', solution: 'We set up proper analytics and conversion tracking so every shilling is tracked to business outcomes.' },
            { problem: 'Your website content isn\'t attracting the right visitors', solution: 'We create content strategies aligned with buyer intent — attracting people who are ready to purchase.' },
            { problem: 'Your Google Business Profile is unclaimed or poorly optimized', solution: 'We optimize your profile to appear in local map results and attract nearby customers.' },
        ],
        nearMeKeywords: ['SEO near me', 'digital marketing near me', 'SEO agency near me Kenya', 'SEO services near me'],
        relatedServiceIds: ['technical-seo', 'local-seo', 'content-marketing', 'custom-software-development'],
        cityContent: {
            nairobi: { headline: 'SEO & Digital Marketing in Nairobi', intro: 'Nairobi is the most competitive digital market in East Africa. We help you stand out and rank first.', localExample: 'We\'ve helped Nairobi businesses achieve page 1 rankings for competitive terms like "best restaurant Nairobi" and "law firm Kenya".' },
            mombasa: { headline: 'SEO & Digital Marketing in Mombasa', intro: 'Mombasa tourism and hospitality businesses need local SEO to capture coastal searches.', localExample: 'We\'ve boosted organic bookings for Mombasa hotels by 300% through local SEO optimization.' },
            kisumu: { headline: 'SEO & Digital Marketing in Kisumu', intro: 'Western Kenya\'s online market is less competitive — the perfect time to claim your spot.', localExample: 'We\'ve doubled organic traffic for Kisumu-based e-commerce stores through targeted content.' },
            kampala: { headline: 'SEO & Digital Marketing in Kampala', intro: 'Kampala\'s digital market is growing fast. Get found first by Ugandan customers searching online.', localExample: 'We\'ve helped Kampala businesses rank on page 1 for competitive Ugandan search terms.' },
        },
    },

    /* ═══════════════════════════════════════════
       6. Cloud Infrastructure & DevOps
       ═══════════════════════════════════════════ */
    {
        id: 'cloud-infrastructure-devops',
        title: 'Cloud Infrastructure & DevOps',
        description: 'Zero-trust AWS, Google Cloud, and Kubernetes infrastructure automated with Terraform, continuous CI/CD pipelines, and 99.999% uptime SLAs.',
        longDescription: 'Eliminate system outages, scale compute capacity on demand, and reduce monthly cloud spend. Our certified cloud architects design resilient multi-region architectures, automate deployments with GitHub Actions and Terraform, and implement proactive 24/7 observability across enterprise cloud stacks.',
        icon: <Cloud className="w-12 h-12" />,
        features: [
            'Multi-cloud architecture design (AWS, Google Cloud, Azure)',
            'Kubernetes (EKS / GKE) container orchestration',
            'Infrastructure as Code (IaC) with Terraform & Pulumi',
            'Automated zero-downtime CI/CD deployment pipelines',
            'Cloud cost optimization (up to 35% monthly savings)',
            'Zero-trust VPC networking & DDoS shielding with Cloudflare',
            '24/7 APM observability with Datadog & Prometheus',
            'Disaster recovery planning with sub-15min RTO/RPO',
        ],
        technologies: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Datadog', 'Prometheus', 'Cloudflare', 'Redis'],
        color: 'from-blue-600 to-cyan-600',
        bgColor: 'bg-cyan-50',
        heroStats: [
            { value: 'IaC + CI/CD', label: 'reproducible Terraform & GitHub Actions pipelines' },
            { value: 'AWS · CF · GCP', label: 'multi-cloud security & cost governance' },
            { value: 'Zero Lock-In', label: 'deployed inside your own cloud accounts' },
        ],
        subServices: [
            { id: 'aws-cloud-architecture', title: 'AWS Cloud Architecture', description: 'Enterprise AWS solutions engineered for high load and PCI-DSS compliance.', icon: <Cloud className="w-8 h-8" /> },
            { id: 'kubernetes-devops', title: 'Kubernetes & Container Mesh', description: 'Scalable auto-scaling microservices orchestration on EKS and GKE.', icon: <Server className="w-8 h-8" /> },
            { id: 'cloud-cost-optimization', title: 'Cloud Cost FinOps', description: 'Resource right-sizing and spot fleet orchestration to slash AWS bills.', icon: <TrendingUp className="w-8 h-8" /> },
            { id: 'ci-cd-automation', title: 'CI/CD Pipeline Automation', description: 'Zero-downtime automated release pipelines with automated regression testing.', icon: <Workflow className="w-8 h-8" /> },
        ],
        expertise: [
            {
                title: 'Cloud Architecture & Migration',
                description: 'We modernize legacy on-premise infrastructure into elastic, cloud-native architectures that eliminate downtime and accelerate software delivery.',
                bullets: ['Zero-downtime database and asset migrations', 'VPC network segmentation and private subnet routing', 'Multi-region failover and load balancing', 'IAM role hardening and least-privilege security'],
            },
            {
                title: 'DevOps & GitOps Automation',
                description: 'Automate build, test, and release cycles so your product team can ship feature updates multiple times a day with complete confidence.',
                bullets: ['Declarative infrastructure with Terraform', 'Ephemeral preview environments for pull requests', 'Automated canary and blue-green deployments', 'Integrated container security vulnerability scanning'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Cloud Starter', price: 'KSh 75,000/mo', features: ['Single cloud VPC setup', 'Docker containerization', 'Basic CI/CD pipeline', 'Weekly backups', 'Email support'] },
            professional: { name: 'Cloud Scale', price: 'KSh 150,000/mo', features: ['Kubernetes cluster management', 'Multi-environment IaC (Terraform)', 'Zero-downtime CI/CD', '24/7 Datadog monitoring', 'Cost optimization review', 'Priority SLA support'], popular: true },
            enterprise: { name: 'Enterprise SRE', price: 'KSh 280,000/mo', features: ['Multi-region active-active failover', 'Full FinOps cost governance', 'Sub-15min emergency response SLA', 'Zero-trust & OWASP IAM hardening', 'Dedicated SRE lead'] },
        },
        process: [
            { step: '01', title: 'Infrastructure Audit', description: 'We evaluate your current hosting topology, security gaps, and billing inefficiencies.', details: ['Architecture map creation', 'Security and IAM review', 'Cost leak identification'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'IaC Blueprinting', description: 'We codify your target cloud topology using Terraform and modular configurations.', details: ['VPC and subnet isolation', 'Cluster provisioning scripts', 'Environment secrets encryption'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Migration & Testing', description: 'We execute zero-downtime data migration and simulate disaster failover.', details: ['Database replication sync', 'DNS cutover planning', 'Load stress testing'], icon: <Zap className="w-8 h-8" /> },
            { step: '04', title: '24/7 SRE Observability', description: 'Continuous APM monitoring, log aggregation, and automated alerting.', details: ['Custom alert thresholds', 'Log indexing & dashboards', 'Automated health healing'], icon: <BarChart3 className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Which cloud providers do you support?', answer: 'We are certified partners for Amazon Web Services (AWS) and Google Cloud Platform (GCP), and also support Microsoft Azure, Cloudflare, and Vercel.' },
            { question: 'Can you help us reduce our monthly cloud bill?', answer: 'Yes. Our FinOps optimization audits typically identify 25% to 40% in savings through reserved instances, spot orchestration, and right-sizing over-provisioned compute resources.' },
        ],
        seo: {
            title: 'Cloud Infrastructure & DevOps Services | AWS & GCP Engineering | BitWorks',
            description: 'Enterprise cloud infrastructure, Kubernetes orchestration, and automated CI/CD pipelines. Certified AWS & Google Cloud engineers delivering 99.999% uptime.',
            keywords: ['cloud infrastructure Kenya', 'DevOps services Nairobi', 'AWS partner East Africa', 'Kubernetes consulting', 'cloud cost optimization'],
        },
        painPoints: [
            { problem: 'Frequent server downtime during traffic spikes or sales promotions', solution: 'We configure auto-scaling Kubernetes clusters and CDNs that absorb massive concurrency seamlessly.' },
            { problem: 'Skyrocketing AWS or cloud bills with no clear cost attribution', solution: 'We implement FinOps tagging and container right-sizing to eliminate idle compute waste.' },
        ],
        nearMeKeywords: ['DevOps services near me', 'cloud consulting Nairobi', 'AWS specialists Kenya'],
        relatedServiceIds: ['custom-software-development', 'data-analytics-ai', 'managed-it-services'],
        cityContent: {
            nairobi: { headline: 'Cloud Infrastructure in Nairobi', intro: 'Nairobi tech companies rely on BitWorks for zero-downtime cloud engineering.', localExample: 'Migrated a prominent FinTech payment gateway to AWS EKS with zero downtime.' },
        },
    },

    /* ═══════════════════════════════════════════
       7. Staff Augmentation
       ═══════════════════════════════════════════ */
    {
        id: 'staff-augmentation',
        title: 'Staff Augmentation & Dedicated Squads',
        description: 'Scale your engineering output with top 3.5% pre-vetted senior developers, architects, and QA engineers who integrate into your sprint cycles in under 48 hours.',
        longDescription: 'Hiring senior in-house developers takes months and carries huge overhead. BitWorks supplies battle-tested software engineers who match your tech stack, time zone, and cultural pace. From React and Node.js to Python AI and Go, our developers plug directly into your Jira, GitHub, and Slack workflows.',
        icon: <Users className="w-12 h-12" />,
        features: [
            'Top 3.5% talent pass rate through rigorous 4-stage technical vetting',
            'Rapid deployment: senior developers ready to start within 48 hours',
            'Full time zone alignment (GMT London, EST New York, EAT Nairobi)',
            'Zero recruitment fees or long-term staffing lock-ins',
            'Direct access: engineers report to your CTO and team leads',
            'Seamless tool integration (Jira, Linear, GitHub, Slack, Zoom)',
            'Complete code and intellectual property ownership from day one',
            'Flexible scaling: add or swap specialists as project milestones evolve',
        ],
        technologies: ['React', 'Next.js', 'Node.js', 'Python', 'Go', 'TypeScript', 'React Native', 'Flutter', 'PostgreSQL', 'Docker'],
        color: 'from-indigo-600 to-purple-600',
        bgColor: 'bg-indigo-50',
        heroStats: [
            { value: 'Senior Bench', label: 'vetted TypeScript, Python, Go & mobile engineers' },
            { value: 'EAT · GMT · EST', label: 'direct daily standup & Slack overlap' },
            { value: '100% IP', label: 'code & IP ownership transferred to your business' },
        ],
        subServices: [
            { id: 'senior-full-stack-devs', title: 'Senior Full-Stack Developers', description: 'React, Next.js, Node.js, and TypeScript specialists who ship clean code.', icon: <Code className="w-8 h-8" /> },
            { id: 'mobile-app-engineers', title: 'Mobile App Engineers', description: 'React Native and Flutter engineers for high-performance iOS & Android apps.', icon: <Smartphone className="w-8 h-8" /> },
            { id: 'cloud-devops-engineers', title: 'DevOps & SRE Specialists', description: 'Kubernetes, AWS, and CI/CD engineers ensuring high reliability.', icon: <Server className="w-8 h-8" /> },
            { id: 'qa-automation-engineers', title: 'QA Automation Engineers', description: 'Cypress and Playwright engineers building automated regression test suites.', icon: <CheckCircle className="w-8 h-8" /> },
        ],
        expertise: [
            {
                title: 'Dedicated Product Squads',
                description: 'We assemble cross-functional teams (Product Architect, Tech Lead, Senior Developers, QA) focused entirely on delivering your product roadmap.',
                bullets: ['Autonomous sprint velocity and delivery accountability', 'Transparent daily standups and sprint demo reviews', 'No operational friction or HR overhead'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Dedicated Engineer', price: 'Contact for Rates', features: ['1 Senior Developer (Full-Time)', 'Daily standup attendance', 'Full time zone overlap', '48h onboarding', 'Flexible monthly terms'] },
            professional: { name: 'Squad Augmentation', price: 'Contact for Rates', features: ['2-4 Senior Developers + QA', 'Dedicated Tech Lead oversight', 'Sprint management in Jira/Linear', 'Weekly velocity reporting'], popular: true },
            enterprise: { name: 'Complete Product Squad', price: 'Custom Quote', features: ['Full cross-functional squad (5+)', 'Architect + Devs + QA + DevOps', 'SLA-backed milestone delivery', 'Quarterly roadmap planning'] },
        },
        process: [
            { step: '01', title: 'Skill Matching', description: 'We map your tech stack, seniority requirements, and project scope.', details: ['Tech stack specification', 'Timezone requirements', 'Team culture alignment'], icon: <Users className="w-8 h-8" /> },
            { step: '02', title: 'Candidate Review', description: 'You interview shortlisted senior developers vetted specifically for your domain.', details: ['Live technical interviews', 'Code portfolio review', 'Candidate sign-off'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Onboarding in 48h', description: 'Developers receive repository access and begin contributing to your sprint.', details: ['NDA & MSA signing', 'Tool & repo provisioning', 'First PR within 48h'], icon: <Zap className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How quickly can an engineer start?', answer: 'Most engineers from our core bench can be interviewed, approved, and integrated into your daily standups within 48 hours.' },
            { question: 'Who manages the augmented developers?', answer: 'Your team lead or CTO manages their daily sprint tasks directly, exactly like full-time in-house employees, while BitWorks manages HR, payroll, and retention.' },
        ],
        seo: {
            title: 'Staff Augmentation & Dedicated Developer Squads | BitWorks',
            description: 'Hire pre-vetted senior software engineers in 48 hours. Top 3.5% developers with full timezone overlap, clean code, and zero recruitment overhead.',
            keywords: ['staff augmentation Kenya', 'hire remote developers', 'dedicated software development team', 'senior React developer', 'offshore development team'],
        },
        painPoints: [
            { problem: 'Recruitment agencies taking 3-6 months to find qualified senior engineers', solution: 'We supply pre-screened, senior engineers ready to start within 48 hours.' },
            { problem: 'High developer turnover disrupting sprint momentum', solution: 'Our high retention culture ensures squad stability and domain knowledge continuity.' },
        ],
        nearMeKeywords: ['hire developers near me', 'software staff augmentation Nairobi', 'dedicated tech squads'],
        relatedServiceIds: ['custom-software-development', 'cloud-infrastructure-devops', 'web-applications'],
        cityContent: {
            nairobi: { headline: 'Software Staff Augmentation in Nairobi', intro: 'Scale your engineering capacity with Nairobi\'s top senior software engineers.', localExample: 'Augmented a high-growth fintech squad with 4 full-stack developers in 48 hours.' },
        },
    },

    /* ═══════════════════════════════════════════
       8. Transformation & Strategy
       ═══════════════════════════════════════════ */
    {
        id: 'transformation-strategy',
        title: 'Digital Transformation & Technology Strategy',
        description: 'Modernize monolithic legacy codebases, eliminate architectural technical debt, and engineer cloud-native systems with zero operational disruption.',
        longDescription: 'Legacy systems slow down business velocity, create dangerous security vulnerabilities, and frustrate customers. BitWorks helps established enterprises untangle legacy codebases, architect modern microservices, and transition to cloud-first platforms with zero operational downtime.',
        icon: <TrendingUp className="w-12 h-12" />,
        features: [
            'Comprehensive legacy architecture audits & risk assessments',
            'Monolith to microservices phased modernization blueprints',
            'Cloud-native transformation & database re-architecting',
            'API enablement & enterprise system integrations (ERP/CRM)',
            'Technical debt reduction & automated test suite backfilling',
            'OWASP ASVS, RBAC & Kenya ODPC/GDPR privacy architecture',
            'CTO-as-a-Service & executive technology advisory',
            'Change management & engineering team upskilling',
        ],
        technologies: ['Next.js', 'Node.js', 'Go', 'Docker', 'Kubernetes', 'PostgreSQL', 'Kafka', 'AWS', 'Google Cloud'],
        color: 'from-amber-600 to-rose-600',
        bgColor: 'bg-amber-50',
        heroStats: [
            { value: 'Phased Cutover', label: 'Strangler-Fig modernization protecting uptime' },
            { value: 'Data Parity', label: 'reconciled ETL migrations before retirement' },
            { value: 'OWASP + ODPC', label: 'hardened security & privacy architecture' },
        ],
        subServices: [
            { id: 'legacy-monolith-migration', title: 'Legacy Monolith Modernization', description: 'Phased decomposition into maintainable, scalable microservices.', icon: <Server className="w-8 h-8" /> },
            { id: 'enterprise-architecture', title: 'Enterprise Architecture Roadmapping', description: 'Future-proof technology blueprints and stack selection advisory.', icon: <Layers className="w-8 h-8" /> },
            { id: 'security-compliance-modernization', title: 'Security & Privacy Architecture', description: 'OWASP top-10, RBAC, TLS 1.3 & regional privacy hardening.', icon: <Shield className="w-8 h-8" /> },
            { id: 'cto-advisory', title: 'Fractional CTO & Tech Strategy', description: 'Senior executive guidance on product scalability and tech hiring.', icon: <Briefcase className="w-8 h-8" /> },
        ],
        expertise: [
            {
                title: 'Strangler Fig Modernization Pattern',
                description: 'We replace legacy features incrementally behind an API gateway, ensuring business continuity and avoiding high-risk big-bang rewrites.',
                bullets: ['Zero interruption to daily customer transactions', 'Immediate ROI from high-priority modernized modules', 'Continuous validation and roll-back safety'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Architectural Audit', price: 'Custom Quote', features: ['Comprehensive codebase inspection', 'Security vulnerability scan', 'Modernization roadmap document', 'Executive presentation'] },
            professional: { name: 'Phased Migration', price: 'Custom Quote', features: ['API gateway abstraction layer', 'Core module microservices rewrite', 'Database schema separation', 'CI/CD pipeline implementation'], popular: true },
            enterprise: { name: 'Full Modernization', price: 'Custom Quote', features: ['Complete enterprise system transformation', 'Cloud-native multi-region deployment', 'Team training & documentation', 'Ongoing SLA support'] },
        },
        process: [
            { step: '01', title: 'System Discovery', description: 'Deep-dive architectural review of legacy databases, dependencies, and business logic.', details: ['Dependency tree mapping', 'Bottleneck profiling', 'Risk matrix development'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'Modernization Blueprint', description: 'We design the target cloud topology and prioritize high-value modules.', details: ['Microservices boundaries', 'API contract design', 'Data migration protocols'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Incremental Delivery', description: 'Building and replacing features step-by-step with automated verification.', details: ['Canary testing in production', 'Data parity validation', 'Zero-downtime cutover'], icon: <Zap className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How do you prevent downtime during migration?', answer: 'We use the Strangler Fig pattern and dual-write replication, running new microservices in parallel with legacy code until 100% data parity is confirmed.' },
        ],
        seo: {
            title: 'Digital Transformation & Legacy Modernization | BitWorks',
            description: 'Modernize legacy codebases, untangle monolithic systems, and migrate to cloud-native microservices with zero operational downtime.',
            keywords: ['legacy system modernization', 'digital transformation Kenya', 'monolith to microservices', 'enterprise technology strategy'],
        },
        painPoints: [
            { problem: 'Slow release cycles because changes to legacy code cause unexpected regressions', solution: 'We decouple monolithic systems into tested microservices that teams can modify independently.' },
        ],
        nearMeKeywords: ['digital transformation Nairobi', 'legacy modernization consultants Kenya'],
        relatedServiceIds: ['custom-software-development', 'cloud-infrastructure-devops'],
        cityContent: {
            nairobi: { headline: 'Enterprise Modernization in Nairobi', intro: 'Transforming legacy corporate systems across East Africa.', localExample: 'Modernized a 12-year-old banking core into resilient event-driven microservices.' },
        },
    },

    /* ═══════════════════════════════════════════
       9. Managed IT Services
       ═══════════════════════════════════════════ */
    {
        id: 'managed-it-services',
        title: 'Managed IT Services & 24/7 SRE Support',
        description: 'Proactive 24/7 infrastructure monitoring, automated security patching, database health checks, and SLA-backed incident response for mission-critical software.',
        longDescription: 'Software that crashes costs revenue and customer trust. BitWorks provides 24/7/365 managed IT and Site Reliability Engineering (SRE) support. We monitor your production servers, preempt performance bottlenecks, apply security patches, and guarantee rapid response times under strict enterprise SLAs.',
        icon: <Server className="w-12 h-12" />,
        features: [
            '24/7/365 active monitoring & real-time incident alerting',
            'Guaranteed 15-minute response SLA for critical production outages',
            'Automated security patch management & vulnerability mitigation',
            'Database performance tuning, index optimization & automated backups',
            'SSL certificate lifecycle management & DNS health monitoring',
            'DDoS mitigation & web application firewall (WAF) tuning',
            'Monthly uptime, latency, and incident post-mortem reporting',
            'Dedicated tier-3 SRE engineers familiar with your exact codebase',
        ],
        technologies: ['Datadog', 'Prometheus', 'Grafana', 'PagerDuty', 'Cloudflare', 'AWS CloudWatch', 'Docker', 'PostgreSQL', 'Redis'],
        color: 'from-emerald-600 to-teal-700',
        bgColor: 'bg-teal-50',
        heroStats: [
            { value: 'Proactive APM', label: 'health checks, log monitoring & alerting' },
            { value: 'Patch Cadence', label: 'scheduled OS, database & security updates' },
            { value: 'Direct SRE', label: 'engineers who understand your actual codebase' },
        ],
        subServices: [
            { id: '24-7-sre-monitoring', title: '24/7 SRE Incident Response', description: 'Round-the-clock engineer on-call coverage for production systems.', icon: <Zap className="w-8 h-8" /> },
            { id: 'database-maintenance', title: 'Database Health & Backups', description: 'Automated point-in-time recovery and query performance tuning.', icon: <Database className="w-8 h-8" /> },
            { id: 'security-patching', title: 'Automated Security Patching', description: 'Zero-downtime OS and package updates to block CVE exploits.', icon: <Shield className="w-8 h-8" /> },
            { id: 'disaster-recovery', title: 'Disaster Recovery Readiness', description: 'Simulated failover drills ensuring reliable business continuity.', icon: <Server className="w-8 h-8" /> },
        ],
        expertise: [
            {
                title: 'Proactive Fault Prevention',
                description: 'We don\'t just react to server alerts; we analyze memory leaks, query locks, and traffic spikes before they impact end-users.',
                bullets: ['Automated synthetic browser uptime checks', 'Anomaly detection on error rate spikes', 'Comprehensive runbooks for instant triage'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Essential Support', price: 'KSh 45,000/mo', features: ['Business hours monitoring (8am-6pm)', 'Automated daily backups', 'Monthly security updates', '1-hour response time'] },
            professional: { name: '24/7 SRE Pro', price: 'KSh 95,000/mo', features: ['24/7/365 on-call emergency response', '< 15-min critical incident SLA', 'Database query tuning', 'Continuous security scanning', 'Monthly post-mortem reports'], popular: true },
            enterprise: { name: 'Mission-Critical SLA', price: 'KSh 180,000/mo', features: ['Dedicated SRE engineer assigned', 'Active-active multi-region failover', 'Direct Slack war room access', 'Zero-downtime guaranteed SLA'] },
        },
        process: [
            { step: '01', title: 'Telemetry Instrumentation', description: 'We install Datadog / Prometheus agents and configure real-time metrics dashboards.', details: ['CPU, RAM & I/O tracking', 'Application latency profiling', 'Synthetic ping testing'], icon: <BarChart3 className="w-8 h-8" /> },
            { step: '02', title: 'Runbook Creation', description: 'We document exact resolution procedures for all potential failure modes.', details: ['Database failover steps', 'Service restart scripts', 'Escalation protocols'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: '24/7 Active Oversight', description: 'Our on-call rotation handles alerts immediately, resolving issues before users notice.', details: ['Triage within 15 mins', 'Direct status notifications', 'Root-cause analysis'], icon: <Zap className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'What is your response time for high-severity alerts?', answer: 'Under our professional and enterprise SLAs, our on-call engineers respond and begin triaging within 15 minutes of any critical alert.' },
        ],
        seo: {
            title: 'Managed IT Services & 24/7 SRE Operations | BitWorks',
            description: '24/7 managed infrastructure, Site Reliability Engineering, and automated security patching with 15-minute response SLAs.',
            keywords: ['managed IT services Kenya', '24/7 server monitoring Nairobi', 'SRE support services', 'database administration Kenya'],
        },
        painPoints: [
            { problem: 'Servers crashing in the middle of the night with nobody available to fix them', solution: 'Our 24/7 on-call rotation triages and restores service within minutes.' },
        ],
        nearMeKeywords: ['managed IT services near me', 'server support Nairobi', 'IT maintenance Kenya'],
        relatedServiceIds: ['cloud-infrastructure-devops', 'custom-software-development'],
        cityContent: {
            nairobi: { headline: 'Managed IT Services in Nairobi', intro: 'Reliable 24/7 system support for Kenyan digital businesses.', localExample: 'Maintaining 99.999% uptime for 40+ production instances across Nairobi.' },
        },
    },

    /* ═══════════════════════════════════════════
       10. Core & Enterprise Systems
       ═══════════════════════════════════════════ */
    {
        id: 'core-enterprise-systems',
        title: 'Core & Enterprise Systems Engineering',
        description: 'Mission-critical atomic transaction ledgers, high-concurrency banking engines, supply chain ERPs, and automated statutory clearing networks.',
        longDescription: 'Regulated enterprises require software engineered with bank-grade rigor. BitWorks architects atomic double-entry transaction ledgers, distributed telematics ERPs, and automated clearing integrations that guarantee zero balance drift, full audit compliance, and sub-50ms latency at scale.',
        icon: <Layers className="w-12 h-12" />,
        features: [
            'Atomic double-entry financial ledger architecture (zero balance drift)',
            'High-concurrency payment gateway & national switch integrations',
            'Enterprise Resource Planning (ERP) tailored for distributed supply chains',
            'Automated regulatory compliance reporting (CBK, KRA, ODPC, FCA)',
            'Strict ACID compliance with immutable audit logging',
            'Sub-50ms transaction authorization latency under massive load',
            'Role-based granular access control (RBAC) & multi-signature approvals',
            'Enterprise single sign-on (SSO) with Okta, Azure AD, and SAML 2.0',
        ],
        technologies: ['Go', 'Java Spring', 'PostgreSQL', 'Kafka', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'HashiCorp Vault'],
        color: 'from-blue-900 to-indigo-950',
        bgColor: 'bg-slate-50',
        heroStats: [
            { value: 'Double-Entry', label: 'ACID transactional ledger integrity constraints' },
            { value: 'Maker-Checker', label: 'multi-level financial approval controls' },
            { value: 'Immutable Logs', label: 'complete audit trails for statutory reviews' },
        ],
        subServices: [
            { id: 'core-banking-ledger', title: 'Core Banking & Atomic Ledgers', description: 'Double-entry ledgers with zero balance discrepancy guarantees.', icon: <Database className="w-8 h-8" /> },
            { id: 'payment-switch-integration', title: 'Payment Switches & Rails', description: 'Direct M-Pesa, card, and interbank clearing switch connectivity.', icon: <Zap className="w-8 h-8" /> },
            { id: 'supply-chain-erp', title: 'Enterprise Supply Chain ERPs', description: 'Multi-warehouse stock tracking, telematics, and automated invoicing.', icon: <Truck className="w-8 h-8" /> },
            { id: 'regulatory-clearing', title: 'Automated Regulatory Reporting', description: 'Automated data pipelines for statutory tax and financial compliance.', icon: <Shield className="w-8 h-8" /> },
        ],
        expertise: [
            {
                title: 'Financial Grade Ledger Design',
                description: 'We design transaction engines that record every financial movement immutably, ensuring complete mathematical integrity and instant reconciliation.',
                bullets: ['Pessimistic locking and idempotency keys to prevent double-spending', 'Real-time reconciliation against third-party bank statements', 'Complete event-sourcing with Apache Kafka'],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: { name: 'Core Module', price: 'Custom Quote', features: ['Atomic ledger schema design', 'Idempotent transaction APIs', 'Audit log immutability', 'Integration documentation'] },
            professional: { name: 'Enterprise Platform', price: 'Custom Quote', features: ['Full core system development', 'Payment switch integrations', 'Automated reconciliation engine', 'Role-based access & SSO', '24/7 enterprise SLA'], popular: true },
            enterprise: { name: 'Tier-1 Banking Suite', price: 'Custom Quote', features: ['Multi-currency core banking ledger', 'Real-time statutory reporting', 'Active-active multi-datacenter deployment', 'Dedicated architecture team'] },
        },
        process: [
            { step: '01', title: 'Domain Modeling', description: 'We map your transactional domain, accounting rules, and regulatory requirements.', details: ['Entity-relationship modeling', 'State machine definition', 'Security perimeter mapping'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'Core Engine Build', description: 'We develop the high-performance transaction ledger in Go or Java with strict ACID tests.', details: ['Concurrent stress simulation', 'Zero-drift balance testing', 'Vault secrets integration'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Audit & Launch', description: 'Independent security and compliance verification before production deployment.', details: ['Penetration testing sign-off', 'Statutory compliance validation', 'SLA operational handover'], icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How do you guarantee zero balance drift?', answer: 'We enforce strict atomic double-entry bookkeeping at the database constraint level, combined with idempotent transaction tokens and event-sourced reconciliation logs.' },
        ],
        seo: {
            title: 'Core & Enterprise Systems Engineering | Banking Ledgers & ERPs | BitWorks',
            description: 'Engineering atomic core banking ledgers, supply chain ERPs, and high-concurrency payment switches with bank-grade reliability and zero balance drift.',
            keywords: ['core banking software Kenya', 'atomic ledger development', 'enterprise ERP Nairobi', 'fintech core systems', 'payment switch integration'],
        },
        painPoints: [
            { problem: 'Reconciliation errors and balance discrepancies causing compliance panic', solution: 'We build mathematically constrained double-entry ledgers that eliminate drift permanently.' },
        ],
        nearMeKeywords: ['enterprise software developers Nairobi', 'banking software company Kenya'],
        relatedServiceIds: ['custom-software-development', 'data-analytics-ai', 'cloud-infrastructure-devops'],
        cityContent: {
            nairobi: { headline: 'Enterprise Systems in Nairobi', intro: 'Engineering core systems for East Africa\'s leading enterprises.', localExample: 'Built core SACCO ledger processing $40M+ in transactions annually.' },
        },
    },

    /* ═══════════════════════════════════════════
       Wave 1 & Wave 2 Kenya Service Pillars
       ═══════════════════════════════════════════ */
    {
        id: 'mpesa-integration-kenya',
        title: 'M-Pesa Integration Kenya',
        description: 'Production Safaricom Daraja STK Push, C2B Paybill validation, B2C bulk disbursements, and automated ledger reconciliation built for reliability.',
        longDescription: 'BitWorks engineers mission-critical Safaricom Daraja 2.0/3.0 integrations across Next.js, Laravel, Django, WooCommerce, Shopify, and mobile apps in Kenya. From 14-day Express STK Push checkouts to SACCO-grade B2C payouts and idempotent callback recovery queues, every transaction reconciles to the shilling without orphaned receipts.',
        icon: <Zap className="w-12 h-12" />,
        features: [
            'Lipa na M-Pesa Online (Express STK Push) with ResultCode handling',
            'C2B Paybill Validation & Confirmation webhooks with TransID deduplication',
            'Automated B2C Salary, Refund & NGO CVA bulk disbursements',
            'Daraja OAuth 2.0 caching & RSA PKCS#1 SecurityCredential generation',
            'Automated STK Push Query cron fallback on telco timeouts',
            'Buy Goods Till & Paybill reconciliation dashboards',
            'QuickBooks, Xero, Odoo & custom ERP sync connectors',
            'Full Safaricom Portal Go-Live test-case completion & smoke verification',
        ],
        technologies: ['Safaricom Daraja API', 'Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Laravel', 'Python', 'React Native'],
        color: 'from-emerald-600 to-teal-700',
        bgColor: 'bg-emerald-50',
        heroStats: [
            { value: '14 Days', label: 'fixed-price Express STK Push launch sprint' },
            { value: 'Query Fallback', label: 'automated STK Query recovery on dropped callbacks' },
            { value: 'KES 65k', label: 'starting fixed sprint price ($500 USD equivalent)' },
        ],
        expertise: [
            {
                title: 'STK Push & Express Checkout',
                description: 'Seamless 1-tap USSD PIN prompts triggered directly inside mobile apps, WooCommerce stores, and SaaS portals with full ResultCode 1032/1037/1 handling.',
                bullets: [
                    'Idempotent payment locking preventing double-tap duplicate prompts',
                    'Async callback persistence + automatic STK Query status recovery',
                    'Customer-friendly retry prompts & manual Paybill fallback UI',
                ],
            },
            {
                title: 'C2B Paybill & B2C Disbursements',
                description: 'Automate high-volume Paybill collections and dual-approved Business-to-Customer payouts for SACCOs, schools, lenders, and NGO CVA relief.',
                bullets: [
                    'Fuzzy BillRefNumber matching into member, tenant, or student ledgers',
                    'Suspense queue workflow for mistyped account references',
                    'RSA certificate SecurityCredential automation for B2C disbursements',
                ],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: {
                name: 'STK Push Sprint',
                price: 'KES 65,000 – 120,000',
                features: ['7–14 calendar days turnaround', 'Express STK Push + OAuth caching', 'Callback verification + Query cron', 'Daraja Production go-live sign-off'],
            },
            professional: {
                name: 'Paybill + Auto-Reconcile',
                price: 'KES 150,000 – 280,000',
                popular: true,
                features: ['2–3 weeks delivery', 'C2B Paybill Validation & Confirmation', 'Fuzzy invoice/account ref matcher', 'Suspense Queue portal + CSV export'],
            },
            enterprise: {
                name: 'Multi-Rail Fintech / ERP',
                price: 'KES 350,000 – 750,000',
                features: ['4–6 weeks delivery', 'B2C bulk payouts + Maker-Checker', 'Multi-branch Till/Paybill middleware', 'ERP/SACCO atomic double-entry ledger'],
            },
        },
        process: [
            { step: '01', title: 'Shortcode & Portal Audit', description: 'Verify Business Till/Paybill, M-Pesa Portal Admin role, and HTTPS webhook TLS requirements.', details: ['Portal OTP alignment', 'API product permissions', 'Callback URL TLS validation'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'Sandbox & Fault Hardening', description: 'Implement STK/C2B/B2C endpoints, queue retries, and idempotency keys.', details: ['OAuth token rotation cache', 'ResultCode state machine', 'Duplicate TransID protection'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Safaricom Go-Live & Smoke QA', description: 'Complete Daraja test cases, switch live certificates, and run real KES 1–10 verification.', details: ['Production cert cutover', 'KES 1 live order validation', '30-day warranty'], icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'How long does Safaricom Daraja production approval take once code is ready?', answer: 'Typically 24 to 72 business hours after completing Safaricom developer portal test cases and approving the short-code owner OTP prompt.' },
            { question: 'What is the difference between STK Push and C2B Paybill integration?', answer: 'STK Push actively prompts a customer on your website or app to enter their M-Pesa PIN, whereas C2B Paybill passively notifies your server whenever someone manually sends money to your Paybill via Sim Toolkit or the M-Pesa App.' },
            { question: 'How do you prevent lost orders when Safaricom callbacks time out?', answer: 'Every checkout writes a unique CheckoutRequestID lock and triggers an automated STK Push Query check 45 seconds later if no callback arrived.' },
            { question: 'Can you integrate M-Pesa into WooCommerce, Shopify, Laravel, or custom ERPs?', answer: 'Yes. We integrate cleanly into custom Node/Next.js, Laravel, Django, WordPress/WooCommerce, and standalone REST middleware services.' },
            { question: 'Who owns the source code and Safaricom portal credentials after launch?', answer: 'Your organization owns 100% of the repository, callback infrastructure, and Safaricom Business Portal administration permanently.' },
        ],
        seo: {
            title: 'M-Pesa Integration Kenya: STK, C2B & B2C | BitWorks',
            description: 'Production Safaricom Daraja M-Pesa integration in Kenya: STK Push, C2B Paybill, B2C payouts, callback security, and 14-day go-live sprints.',
            keywords: ['m-pesa integration kenya', 'safaricom daraja api integration', 'stk push integration', 'mpesa c2b b2c kenya'],
        },
        painPoints: [
            { problem: 'Customers paying via M-Pesa while orders stay marked unpaid due to dropped callbacks', solution: 'Idempotent callback receivers backed by automated Daraja STK Query fallback jobs guarantee 100% receipt capture.' },
            { problem: 'Finance teams spending hours manually matching Paybill SMS logs in Excel', solution: 'Real-time C2B matching links TransID receipts straight to invoices and catches typos in a Suspense Queue.' },
        ],
        nearMeKeywords: ['m-pesa api developer nairobi', 'daraja integration company kenya', 'stk push developers kenya'],
        relatedServiceIds: ['custom-software-development', 'mobile-app-development-kenya', 'automation-integration'],
        cityContent: {
            nairobi: { headline: 'Safaricom Daraja Engineering in Nairobi', intro: 'Fixed-price 14-day STK Push & enterprise Paybill integrations engineered in Westlands.', localExample: 'Powering instant automated M-Pesa deposits and loan reconciliation for Kenyan SACCOs and marketplaces.' },
        },
    },
    {
        id: 'custom-software-development-kenya',
        title: 'Custom Software Development in Kenya',
        description: 'Bespoke web platforms, SACCO core ledgers, logistics ERPs, and M-Pesa + KRA eTIMS systems engineered in Nairobi with full IP ownership.',
        longDescription: 'Off-the-shelf foreign SaaS tools charge steep per-seat USD bills while still forcing manual Excel workarounds for Safaricom M-Pesa reconciliation, KRA eTIMS fiscalization, and low-bandwidth field collection. BitWorks builds resilient custom software tailored cleanly around East African operations with fixed milestone contracts and clean source ownership.',
        icon: <Cpu className="w-12 h-12" />,
        features: [
            'Bespoke enterprise ERPs, CRMs & SACCO member banking portals',
            'Native Safaricom Daraja M-Pesa & bank host-to-host rail integration',
            'KRA eTIMS OSCU & VSCU automated fiscal invoicing & QR generation',
            'Offline-tolerant field dashboards & SMS/WhatsApp operational alerts',
            '100% source code, database & cloud account IP ownership',
            'ODPC Kenya data privacy & role-based audit trail compliance',
        ],
        technologies: ['Next.js', 'TypeScript', 'Node.js', 'Go', 'Python', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
        color: 'from-[#0047AB] to-[#003A8A]',
        bgColor: 'bg-blue-50',
        heroStats: [
            { value: '100% IP', label: 'full source code & cloud ownership in your repo' },
            { value: 'KES 850k', label: 'starting Phase-1 MVP system ($6,540 USD)' },
            { value: '6–10 Wks', label: 'typical sprint timeline to production launch' },
        ],
        expertise: [
            {
                title: 'Kenya Operational Workflows',
                description: 'Systems architected specifically around M-Pesa C2B/B2C rails, KRA eTIMS fiscal signatures, county distribution branches, and reliable SMS alerts.',
                bullets: [
                    'Eliminate per-user monthly USD SaaS seat multipliers',
                    'Reconcile M-Pesa and bank collections automatically',
                    'Protect critical operations with offline retry queues',
                ],
            },
            {
                title: 'Core Ledgers, HealthTech & AgriTech',
                description: 'Production architectures modeled on live deployments including Penta-O SACCO, MediConsult outpatient workflows, and AgriTech forecasting.',
                bullets: [
                    'ACID double-entry database constraints for zero balance drift',
                    'Strict RBAC permission segregation under Kenya ODPC standards',
                    'Clean REST/GraphQL APIs connecting existing ERPs',
                ],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: {
                name: 'Architecture Blueprint',
                price: 'KES 150,000 – 300,000',
                features: ['1–2 weeks sprint', 'System schema & API contract design', 'UI/UX interactive wireframes', 'Fixed Phase-1 implementation quote'],
            },
            professional: {
                name: 'Phase-1 Core System',
                price: 'KES 850,000 – 2,200,000',
                popular: true,
                features: ['6–10 weeks delivery', 'Full web portal + database ledger', 'M-Pesa Daraja & eTIMS integration', 'Full source code IP handover'],
            },
            enterprise: {
                name: 'Multi-Module Enterprise',
                price: 'KES 2,500,000 – 6,500,000+',
                features: ['10–18 weeks delivery', 'Multi-branch ERP / Core Banking / Mobile', 'Legacy data migration & QA suite', 'Dedicated post-launch SLA team'],
            },
        },
        process: [
            { step: '01', title: 'Discovery & Data Mapping', description: 'Map business rules, legacy Excel/ERP schemas, and compliance boundaries.', details: ['Entity & ledger architecture', 'M-Pesa/eTIMS integration spec', 'Fixed milestone roadmap'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'Iterative Weekly Sprints', description: 'Weekly staging builds deployed so stakeholders inspect live working software early.', details: ['Automated test suites', 'Weekly demo check-ins', 'Staging feedback integration'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'Migration & Production SLA', description: 'Clean historical data import, staff training, and structured cloud handover.', details: ['Zero-drift balance audits', 'ODPC access hardening', 'Post-launch maintenance SLA'], icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'When should a Kenyan company choose custom software over Odoo, Zoho, or QuickBooks?', answer: 'When unique commission/lending formulas, complex multi-branch approvals, native M-Pesa/eTIMS workflows, or scaling per-user USD SaaS seats exceed what generic software tolerates cleanly.' },
            { question: 'Who retains the source code, database, and AWS/cloud accounts?', answer: 'You do. BitWorks commits code directly to your GitHub/GitLab repository and deploys inside AWS, DigitalOcean, or local cloud servers under your organization billing.' },
            { question: 'How do you migrate data cleanly from legacy Excel sheets or older ERPs?', answer: 'We build deterministic ETL migration scripts with automated discrepancy checks, reconciling totals down to the shilling before retiring spreadsheets.' },
            { question: 'Do you support M-Pesa, bank APIs, and KRA eTIMS inside bespoke builds?', answer: 'Yes—Safaricom Daraja, Pesapal, KCB/Equity host APIs, and KRA eTIMS OSCU/VSCU are first-class modules in our Kenyan engineering builds.' },
            { question: 'What SLA maintenance packages are available after go-live?', answer: 'After your included 30-day hypercare warranty, optional monthly retainers cover proactive monitoring, security patching, and continuous feature sprints.' },
        ],
        seo: {
            title: 'Custom Software Development in Kenya | BitWorks',
            description: 'Bespoke web, ERP, SACCO, logistics, and M-Pesa/eTIMS software engineered in Nairobi. Clean IP ownership, fixed milestone sprints, and production SLAs.',
            keywords: ['custom software development kenya', 'bespoke software company nairobi', 'erp crm development kenya'],
        },
        painPoints: [
            { problem: 'Paying thousands of dollars annually in per-seat SaaS rent for software that still requires Excel workarounds', solution: 'Own bespoke software tailored cleanly around Kenyan tax, Paybill, and multi-branch rules with zero per-seat fees.' },
        ],
        nearMeKeywords: ['custom software company nairobi', 'enterprise software developers kenya'],
        relatedServiceIds: ['mpesa-integration-kenya', 'mobile-app-development-kenya', 'website-development-kenya'],
        cityContent: {
            nairobi: { headline: 'Custom Software Engineering in Nairobi', intro: 'Senior engineers in Westlands building core operational platforms for mid-market East African companies.', localExample: 'Engineered Penta-O SACCO Core Ledger, MediConsult HealthTech, and HaoSwipe real estate platforms.' },
        },
    },
    {
        id: 'mobile-app-development-kenya',
        title: 'Mobile App Development Kenya (iOS & Android)',
        description: 'iOS, Android, and Flutter/React Native apps engineered in Kenya with M-Pesa STK checkout, offline SQLite sync, GPS tracking, and full Play/App Store release.',
        longDescription: 'Kenyan mobile products fail when built exclusively on fast office Wi-Fi using flagship iPhones. BitWorks optimizes Flutter and React Native apps specifically for entry-level Android devices (2–4 GB RAM), compact APK downloads over mobile data, resilient SQLite offline synchronization, Africa’s Talking / Firebase OTP onboarding, and seamless M-Pesa Express payments.',
        icon: <Smartphone className="w-12 h-12" />,
        features: [
            'Single cross-platform Flutter or React Native codebase for iOS & Android',
            'Offline-first SQLite / WatermelonDB local caching for rural 3G/4G reliability',
            'Compact APK/AAB bundle optimization tuned for entry Android phones',
            'Native M-Pesa STK Push checkout + Africa’s Talking SMS OTP verification',
            'Real-time rider/agent GPS telemetry & background geolocation sync',
            'End-to-end Google Play Closed Testing & Apple App Store release management',
        ],
        technologies: ['Flutter', 'React Native', 'Kotlin', 'Swift', 'SQLite', 'TypeScript', 'Firebase', 'Daraja API'],
        color: 'from-indigo-600 to-blue-700',
        bgColor: 'bg-indigo-50',
        heroStats: [
            { value: 'KES 550k', label: 'starting focused Android + iOS MVP ($4,230)' },
            { value: 'Offline 1st', label: 'SQLite local persistence across 3G dropouts' },
            { value: '100% Store', label: 'published directly under your org developer accounts' },
        ],
        expertise: [
            {
                title: 'Flutter vs React Native Selection',
                description: 'Candid architectural selection between Flutter (ultra-consistent animations and offline agent apps) and React Native (shared TypeScript teams with web portals).',
                bullets: [
                    'Cut development timeline and QA cost versus maintaining two separate repos',
                    'Strict profiling on budget 2–4 GB RAM Android handsets',
                    'Clean native Swift/Kotlin bridges for biometrics and Bluetooth thermal printers',
                ],
            },
            {
                title: 'Kenya Payment & Store Compliance',
                description: 'Navigate Google Play 14-day closed testing rules for new organizational developer accounts and Apple digital-vs-physical goods billing cleanly.',
                bullets: [
                    'Seamless in-app M-Pesa STK Push for physical goods, bookings & SACCO deposits',
                    'Full Google Play & App Store Connect submission management',
                ],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: {
                name: 'Focused MVP App',
                price: 'KES 550,000 – 950,000',
                features: ['5–8 weeks delivery', 'iOS + Android unified codebase', 'Clean core workflow + M-Pesa STK', 'Play Store & App Store release'],
            },
            professional: {
                name: 'Commercial App + Admin Portal',
                price: 'KES 1,100,000 – 2,200,000',
                popular: true,
                features: ['8–14 weeks delivery', 'Customer mobile app + Web Admin Console', 'Offline SQLite sync + Push notifications', 'GPS tracking & automated analytics'],
            },
            enterprise: {
                name: 'Multi-Role Ecosystem Suite',
                price: 'KES 2,500,000+',
                features: ['14–20 weeks delivery', 'Buyer + Rider/Driver + Merchant apps', 'High-throughput WebSockets & SLA', 'Dedicated mobile & backend squad'],
            },
        },
        process: [
            { step: '01', title: 'UX Flows & Tech Stack Lock', description: 'Define offline state machines, device targets, and clickable Figma mobile screens.', details: ['iOS/Android UX review', 'Offline SQLite schema', 'Store billing review'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'Mobile & API Sprints', description: 'Weekly TestFlight & Android APK builds tested on real Kenyan handsets.', details: ['STK Push integration', 'OTP auth flows', 'Low-RAM performance checks'], icon: <Smartphone className="w-8 h-8" /> },
            { step: '03', title: 'Play Store & App Store Release', description: 'Navigate closed tester checklists and push clean production bundles under your developer account.', details: ['Store metadata optimization', 'Crashlytics observability', '30-day warranty'], icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Do we get both Android and iOS apps from a single Flutter or React Native build?', answer: 'Yes—both frameworks compile natively onto Android and iOS from one unified codebase, saving up to 40% over building separate Kotlin and Swift apps.' },
            { question: 'How do you ensure apps work smoothly on entry-level Android phones and weak mobile data?', answer: 'We aggressively trim APK bundle sizes, store critical read tables locally inside encrypted SQLite, and profile scrolling frames on mid-range Android devices.' },
            { question: 'Will BitWorks publish the app under our own Google Play and Apple Developer accounts?', answer: 'Always. You retain 100% ownership of store listings, certificates, keystores, and user reviews from day one.' },
            { question: 'Can mobile apps include live rider/agent GPS tracking and M-Pesa STK Push?', answer: 'Yes—both real-time driver/field-agent location streams and seamless in-app Daraja STK Push prompts are standard capabilities.' },
            { question: 'How are mobile OS updates and maintenance handled post-launch?', answer: 'Optional quarterly/monthly maintenance plans cover React Native/Flutter SDK bumps, Play Store target-SDK policy updates, and crash monitoring.' },
        ],
        seo: {
            title: 'Mobile App Development Kenya: iOS & Android | BitWorks',
            description: 'iOS, Android, and Flutter mobile apps engineered in Kenya with M-Pesa STK checkout, offline SQLite sync, GPS tracking, and full Play/App Store release.',
            keywords: ['mobile app development kenya', 'android developer nairobi', 'flutter app development kenya', 'react native kenya'],
        },
        painPoints: [
            { problem: 'Apps crashing or stalling on budget Kenyan Android devices over unreliable rural data', solution: 'Offline-first local persistence and slim native binaries keep UX responsive everywhere.' },
        ],
        nearMeKeywords: ['mobile app company nairobi', 'flutter app developers kenya'],
        relatedServiceIds: ['custom-software-development', 'mpesa-integration-kenya', 'website-development-kenya'],
        cityContent: {
            nairobi: { headline: 'Mobile App Studio in Nairobi', intro: 'Building production iOS & Android products like HaoSwipe and MediConsult across Kenya.', localExample: 'Engineered HaoSwipe real estate mobile app and Penta-O SACCO self-service mobile portals.' },
        },
    },
    {
        id: 'website-development-kenya',
        title: 'Website Development in Kenya',
        description: 'Fast, mobile-first corporate websites, service booking sites, and M-Pesa-ready online stores built in Kenya for search visibility and direct business enquiries.',
        longDescription: 'Most Kenyan business websites quietly lose qualified buyers to slow WordPress themes, missing mobile WhatsApp tracking, poor technical SEO, and clunky checkout steps. BitWorks engineers fast Next.js websites (and honest WordPress or Shopify builds where appropriate) tuned for Kenyan mobile speeds, search visibility, WhatsApp funnels, and M-Pesa checkout.',
        icon: <Globe className="w-12 h-12" />,
        features: [
            'Mobile-first layouts optimized for Kenyan 4G & Android browsing',
            'Technical SEO foundation: clean URLs, canonicals, JSON-LD schema & Search Console setup',
            'Direct WhatsApp, click-to-call & GA4 lead funnel instrumentation',
            'Optional Safaricom M-Pesa STK Push checkout or online booking calendar flows',
            'SEO-safe website redesigns with 1-to-1 HTTP 301 redirect mapping',
            'Full .co.ke / .com domain registrar, DNS, SSL & hosting ownership in your name',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WordPress', 'Shopify', 'GA4', 'Daraja API'],
        color: 'from-[#0047AB] to-[#00C896]',
        bgColor: 'bg-slate-50',
        heroStats: [
            { value: 'Mobile-1st', label: 'designed for Kenyan 4G & Android browsing' },
            { value: 'KES 15k+', label: 'starter SME websites up to bespoke Next.js portals' },
            { value: '100% Owned', label: 'domain, hosting & codebase stay in your name' },
        ],
        expertise: [
            {
                title: 'Next.js vs WordPress vs Shopify (Honest Guidance)',
                description: 'We recommend Next.js for maximum speed, direct M-Pesa booking flows, and strong security—and WordPress or Shopify when non-technical teams prefer self-managed plugin blogs or catalogs.',
                bullets: [
                    'No slow bloated page-builder plugins hurting mobile conversion',
                    'Built-in schema markup (Service, Organization, BreadcrumbList, FAQPage)',
                    'Automated XML sitemap generation & Google Search Console verification',
                ],
            },
            {
                title: 'Conversion-First SME & Corporate Funnels',
                description: 'Tailored website architectures from starter SME sites to corporate lead-generation sites and online stores.',
                bullets: [
                    'Transparent pricing breakdown at /pricing/website',
                    'Free 48-hour manual website audit via /free-technical-audit',
                ],
            },
        ],
        industries: sharedIndustries,
        testimonials: sharedTestimonials,
        pricing: {
            basic: {
                name: 'Starter SME / Portfolio',
                price: 'KES 15,000 – 45,000',
                features: ['Fast mobile-first business & core service pages', 'Click-to-WhatsApp, phone & Google Maps setup', 'SSL + .co.ke / .com DNS configuration', '1–2 weeks turnaround'],
            },
            professional: {
                name: 'Corporate Lead-Gen Site',
                price: 'KES 85,000 – 150,000',
                popular: true,
                features: ['2–3 weeks delivery', 'High-speed Next.js or lean WordPress build', 'On-page SEO, JSON-LD schema & GA4 event setup', 'CMS editing & validated quote/booking forms'],
            },
            enterprise: {
                name: 'Growth Portal / E-Commerce',
                price: 'KES 180,000 – 350,000+',
                features: ['3–4 weeks delivery', 'M-Pesa STK Push & Card checkout integration', 'Product filters, booking or client portal flows', 'SEO-safe 301 migration for redesigns'],
            },
        },
        process: [
            { step: '01', title: 'Discovery, Sitemap & Redirect Check', description: 'Map buyer questions, local search intent, conversion paths, and existing indexed URLs.', details: ['Conversion copy structure', 'Existing SEO redirect mapping', 'Platform selection'], icon: <FileSearch className="w-8 h-8" /> },
            { step: '02', title: 'UX Design & High-Speed Build', description: 'Build mobile-first pages with compressed assets, clean HTML, and structured data.', details: ['Mobile thumb-zone testing', 'GA4 lead tracking', 'M-Pesa & form validation'], icon: <Code className="w-8 h-8" /> },
            { step: '03', title: 'SEO QA, Launch & Handover', description: 'Verify mobile performance, canonicals, Search Console indexing, and client admin access.', details: ['301 redirect verification', 'XML sitemap submission', 'Admin handover & 30-day warranty'], icon: <Shield className="w-8 h-8" /> },
        ],
        faqs: [
            { question: 'Should my Kenyan business build its website on Next.js, WordPress, or Shopify?', answer: 'Choose Next.js for maximum mobile speed, strong security, and custom M-Pesa or booking workflows without plugin bloat. Choose WordPress if your team wants a familiar self-managed blog/CMS, or Shopify if you want a hosted retail catalog and are comfortable with monthly USD fees plus a gateway like Pesapal or Paystack.' },
            { question: 'How long does it take to design and launch a business website in Kenya?', answer: 'Starter SME websites typically launch in 1–2 weeks, corporate lead-generation sites take 2–3 weeks, and e-commerce or custom booking portals take 3–4 weeks—provided company copy and imagery are reviewed promptly.' },
            { question: 'Do we keep full ownership of our .co.ke domain, hosting, and admin logins?', answer: 'Yes. We register or configure domains, cloud hosting, SSL certificates, and CMS/Git accounts directly in your organization’s name so you never face agency lock-in.' },
            { question: 'Can you integrate M-Pesa STK Push, WhatsApp enquiries, and online booking into the website?', answer: 'Yes. Direct Safaricom Daraja STK Push, Till/Paybill instructions, Pesapal/Paystack card checkout, click-to-WhatsApp buttons, and Cal.com appointment booking can all be built directly into your site with GA4 conversion tracking.' },
            { question: 'Can you redesign our slow existing website without losing our current Google rankings?', answer: 'Yes. Before redesigning, we crawl and export every indexed URL on your current site and configure 1-to-1 HTTP 301 redirects, clean canonicals, and refreshed sitemaps so existing search equity transfers cleanly.' },
            { question: 'Are annual domain renewals, hosting, and ongoing maintenance included in the build price?', answer: 'Build pricing covers design, development, SEO foundation setup, launch, and a 30-day post-launch warranty. Annual .co.ke/.com domain renewals, hosting/VPS fees, and optional monthly maintenance retainers are quoted transparently and kept under your accounts.' },
        ],
        seo: {
            title: 'Website Development in Kenya | Fast Business & M-Pesa Sites',
            description: 'Professional website development in Kenya for SMEs, corporates, and online stores. Fast mobile performance, SEO setup, WhatsApp & M-Pesa checkout. Get a quote.',
            keywords: ['website development Kenya', 'website design Kenya', 'business website design Kenya', 'corporate website development Kenya', 'web development company Nairobi'],
        },
        painPoints: [
            { problem: 'Slow template websites losing mobile buyers before the hero section loads', solution: 'Clean server-rendered Next.js or lean WordPress builds focused on fast mobile loading and clear WhatsApp/M-Pesa funnels.' },
        ],
        nearMeKeywords: ['web design nairobi', 'website developers kenya'],
        relatedServiceIds: ['mpesa-integration-kenya', 'custom-software-development', 'seo-optimization'],
        cityContent: {
            nairobi: { headline: 'Website Development in Nairobi', intro: 'Conversion-focused corporate and e-commerce websites built for Kenyan businesses.', localExample: 'Engineered mobile-first web platforms paired with M-Pesa, WhatsApp, and online booking funnels across Kenya.' },
        },
    },
];

/* ────────────────────────────────────────────
   Helper functions
   ──────────────────────────────────────────── */

export function getServiceById(id: string): Service | undefined {
    // 1. Direct match
    const direct = services.find(s => s.id === id);
    if (direct) return direct;

    // 2. Alias resolution
    const aliases: Record<string, string> = {
        'ai-ml': 'data-analytics-ai',
        'data-cloud': 'cloud-infrastructure-devops',
        'staff-aug': 'staff-augmentation',
        'managed-it': 'managed-it-services',
        'mobile-app': 'mobile-app-development',
        'mobile-apps': 'mobile-app-development',
        'mobile-development': 'mobile-app-development-kenya',
        'mpesa-integration': 'mpesa-integration-kenya',
        'core-enterprise': 'core-enterprise-systems',
        'custom-software': 'custom-software-development',
        'web-design': 'web-applications',
        'web-development': 'web-applications',
        'web-mobile-development': 'web-applications',
        'ai-automation': 'data-analytics-ai',
        'seo-marketing': 'seo-optimization',
        // Mega menu sub-item links:
        'business-intelligence-dashboards': 'data-analytics-ai',
        'predictive-analytics': 'data-analytics-ai',
        'machine-learning-solutions': 'data-analytics-ai',
        'data-pipeline-engineering': 'data-analytics-ai',
        'campaign-management-platform': 'influencer-campaign-systems',
        'influencer-discovery': 'influencer-campaign-systems',
        'performance-analytics': 'influencer-campaign-systems',
        'payment-automation': 'influencer-campaign-systems',
        'workflow-automation': 'automation-integration',
        'crm-erp-integration': 'automation-integration',
        'custom-api-development': 'automation-integration',
        'ai-powered-automation': 'automation-integration',
        'technical-seo': 'seo-optimization',
        'local-seo': 'seo-optimization',
        'content-marketing': 'seo-optimization',
        'paid-advertising': 'seo-optimization',
    };
    const mappedId = aliases[id];
    if (mappedId) {
        return services.find(s => s.id === mappedId);
    }
    return undefined;
}

export function getServiceSlugs(): string[] {
    return [
        ...services.map(s => s.id),
        'ai-ml',
        'data-cloud',
        'staff-aug',
        'managed-it',
        'mobile-app',
        'mobile-apps',
        'core-enterprise',
        'custom-software',
        'web-design',
        'web-development',
        'web-mobile-development',
        'ai-automation',
        'seo-marketing',
        'business-intelligence-dashboards',
        'predictive-analytics',
        'machine-learning-solutions',
        'data-pipeline-engineering',
        'campaign-management-platform',
        'influencer-discovery',
        'performance-analytics',
        'payment-automation',
        'workflow-automation',
        'crm-erp-integration',
        'custom-api-development',
        'ai-powered-automation',
        'technical-seo',
        'local-seo',
        'content-marketing',
        'paid-advertising',
    ];
}

export function getRelatedServices(serviceId: string): Service[] {
    const service = getServiceById(serviceId);
    if (!service) return [];

    const seen = new Set<string>([service.id]);
    const results: Service[] = [];

    for (const relId of service.relatedServiceIds) {
        const resolved = getServiceById(relId);
        if (resolved && !seen.has(resolved.id)) {
            seen.add(resolved.id);
            results.push(resolved);
        }
    }

    // Backfill with canonical services so every page always shows at least 3 distinct related services
    const fallbackIds = [
        'custom-software-development',
        'data-analytics-ai',
        'automation-integration',
        'seo-optimization',
        'influencer-campaign-systems',
    ];
    for (const fallbackId of fallbackIds) {
        if (results.length >= 3) break;
        const resolved = getServiceById(fallbackId);
        if (resolved && !seen.has(resolved.id)) {
            seen.add(resolved.id);
            results.push(resolved);
        }
    }

    return results;
}

export function getServicesByParent(parentId: string): Service[] {
    return services.filter(s => s.breadcrumbParent === parentId);
}
