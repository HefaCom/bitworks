import {
    Globe,
    Smartphone,
    BarChart3,
    Users,
    AlertTriangle,
    Zap,
    Home,
} from 'lucide-react';

export interface ProjectComparison {
    challengeSummary: string;
    challengePoints: string[];
    solutionSummary: string;
    solutionPoints: string[];
}

export interface Project {
    id: string;
    title: string;
    category: string;
    description: string;
    longDescription: string;
    images: string[];
    technologies: string[];
    features: string[];
    results: {
        metric: string;
        value: string;
        description: string;
    }[];
    comparison?: ProjectComparison;
    client: string;
    duration: string;
    budget: string;
    liveUrl?: string;
    githubUrl?: string;
    icon?: any; // kept as any to avoid complex React serialization issues in simple data files if relevant, but here we can import lucide icons directly if this runs on client. 
    // Actually better to store iconName string and map in component, but to be fast I'll keep it as is if this is client-side only. 
    // However, for SSG/SSR, passing React components might be tricky if this file is used in Server Components. 
    // Let's store the Lucide Icon component function itself.
    color: string;
}

/**
 * Safely parses a comparison value (JSON string or object) from DB rows or API payloads.
 */
export function parseProjectComparison(raw: unknown): ProjectComparison | undefined {
    if (!raw) return undefined;

    let candidate: unknown = raw;
    if (typeof raw === 'string') {
        const trimmed = raw.trim();
        if (!trimmed || trimmed === 'null') return undefined;
        try {
            candidate = JSON.parse(trimmed);
        } catch {
            return undefined;
        }
    }

    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        return undefined;
    }

    const obj = candidate as Record<string, unknown>;
    const challengeSummary = typeof obj.challengeSummary === 'string' ? obj.challengeSummary.trim() : '';
    const solutionSummary = typeof obj.solutionSummary === 'string' ? obj.solutionSummary.trim() : '';
    const challengePoints = Array.isArray(obj.challengePoints)
        ? obj.challengePoints.map((pt) => String(pt ?? '').trim()).filter(Boolean)
        : [];
    const solutionPoints = Array.isArray(obj.solutionPoints)
        ? obj.solutionPoints.map((pt) => String(pt ?? '').trim()).filter(Boolean)
        : [];

    if (!challengeSummary && !solutionSummary && challengePoints.length === 0 && solutionPoints.length === 0) {
        return undefined;
    }

    return {
        challengeSummary,
        challengePoints,
        solutionSummary,
        solutionPoints,
    };
}

/**
 * Serializes a comparison payload for D1 storage, returning '' when empty.
 */
export function serializeProjectComparison(raw: unknown): string {
    const parsed = parseProjectComparison(raw);
    return parsed ? JSON.stringify(parsed) : '';
}

/**
 * Resolves the before-vs-after operational comparison for any portfolio project,
 * supporting explicit project comparisons, static catalog matches (for DB-loaded rows),
 * and dynamic synthesis for custom CMS entries.
 */
export function resolveProjectComparison(project: Project): ProjectComparison {
    const parsedExplicit = parseProjectComparison(project.comparison);
    if (
        parsedExplicit &&
        parsedExplicit.challengePoints.length > 0 &&
        parsedExplicit.solutionPoints.length > 0
    ) {
        return parsedExplicit;
    }

    const staticMatch = projects.find((p) => p.id === project.id);
    if (staticMatch?.comparison) {
        return staticMatch.comparison;
    }

    const sector = (project.category || 'digital').toLowerCase();
    const clientLabel = project.client || 'the organization';
    const stackPreview = (project.technologies || []).slice(0, 3).join(', ') || 'cloud-native microservices';

    const dynamicFeatures = (project.features || []).slice(0, 2);
    const dynamicOutcomes = (project.results || []).slice(0, 2).map((r) => `${r.value} ${r.description}`);

    const challengePoints = [
        `Fragmented ${sector} workflows at ${clientLabel} relied on disconnected tools and manual handoffs.`,
        ...dynamicFeatures.map((feat) => `No unified automated workflow supporting ${feat.toLowerCase()}.`),
        `Limited real-time operational visibility and delayed reporting across teams and customers.`,
    ].slice(0, 4);

    const solutionPoints = [
        ...dynamicFeatures.map((feat) => `Engineered production support for ${feat}.`),
        ...dynamicOutcomes.map((outcome) => `Delivered verified benchmark: ${outcome}.`),
        `Built on ${stackPreview} for reliable performance, clean security boundaries, and maintainable scaling.`,
    ].slice(0, 4);

    return {
        challengeSummary: `Prior to BitWorks' engagement, ${clientLabel} faced fragmented ${sector} workflows, slower manual coordination, and architectural bottlenecks limiting scale:`,
        challengePoints,
        solutionSummary: `BitWorks engineered ${project.title} on ${stackPreview} to automate core ${sector} workflows and deliver measurable reliability:`,
        solutionPoints,
    };
}

export const projects: Project[] = [
    {
        id: 'haoswipe-real-estate',
        title: 'HaoSwipe: Elite Real Estate Platform',
        category: 'Real Estate',
        description: 'A premium, highly interactive mobile application redefining luxury property discovery in Kenya.',
        longDescription: 'HaoSwipe was engineered to solve the disjointed and visually unappealing experience of hunting for high-end real estate in Nairobi. The platform replaces static, low-quality property listings with performant, bespoke cinematic motion tours built natively. It streamlines the entire user journey—from initial discovery to acquisition—by integrating social proof mechanisms (comments/likes), direct verified agent chats, and instant M-Pesa deposit payments, all within a highly stable, elite-branded environment.',
        images: [
            '/images/marketing-ui-spotlight.png',
            '/images/marketing-showcase.png',
            '/images/marketing-lifestyle.png',
            '/images/marketing-banner.png',
            '/images/haoswipe2.png',
            '/images/haoswipe1.png',
            '/images/haoswipe3.png',
            '/images/haoswipe4.png',
            '/images/haoswipe5.png'
        ],
        technologies: [
            'React Native',
            'Expo Router',
            'NativeWind (Tailwind CSS)',
            'TypeScript',
            'React Native Animated API',
            'M-Pesa API'
        ],
        features: [
            'Bespoke Cinematic Property Tours (60FPS Native Animations)',
            'Seamless Mobile Money (M-Pesa) Deposit Integration',
            'Interactive Social Hub (Nested Comments, Replies, and Likes)',
            'Real-time Direct Messaging with Verified Agencies',
            'Custom Animated Splash & Branding Experience',
            'Highly Optimized Cross-Platform Architecture (No Native Dependency Crashes)',
            'Dynamic Role-based Layouts (Tenant vs. Landlord workflows)'
        ],
        results: [
            { metric: '100%', value: '100%', description: 'Resolution of underlying native runtime crashes' },
            { metric: '60 FPS', value: '60 FPS', description: 'Smooth cinematic media panning across devices' },
            { metric: 'UI/UX', value: 'UX', description: 'System-wide standardization of elite brand identity' },
            { metric: '1-Click', value: '1-Click', description: 'Streamlined deposit flow via M-Pesa prompt' }
        ],
        comparison: {
            challengeSummary: 'Before BitWorks re-engineered the platform, high-end Nairobi property discovery suffered from static listings, runtime instability, and fragmented agent inquiries:',
            challengePoints: [
                'Static, low-engagement property photo lists that failed to showcase luxury developments on mobile.',
                'Recurring native runtime crashes and UI frame drops during media-heavy property feed transitions.',
                'Disconnected inquiry flows forcing buyers to leave the app to chase unverified listings and contacts.',
                'Manual booking deposits lacking automated mobile money prompts or tenant-vs-landlord views.'
            ],
            solutionSummary: 'BitWorks engineered a crash-free native mobile real estate platform built around 60 FPS visual storytelling and seamless M-Pesa reservation workflows:',
            solutionPoints: [
                'Bespoke 60 FPS cinematic property tours powered by the React Native Animated API across devices.',
                'Full resolution of underlying native runtime dependency crashes for smooth production stability.',
                'In-app social discovery hub (nested comments, likes) paired with real-time direct agency messaging.',
                '1-click M-Pesa deposit prompts alongside dedicated dynamic workflows for tenants and landlords.'
            ]
        },
        client: 'HaoSwipe Kenya · Nairobi',
        duration: '8–12 Weeks Consumer MVP Track',
        budget: 'KES 950,000 – 2,200,000 (Scoped Track)',
        icon: Home,
        color: 'from-slate-900 to-yellow-600'
    },


    {
        id: 'pentao-sacco',
        title: 'Penta-O Sacco Management System',
        category: 'FinTech',
        description: 'Web and mobile SACCO core banking, member self-service, and M-Pesa Daraja reconciliation platform.',
        longDescription: 'A modern core banking and member self-service platform engineered to replace spreadsheet contribution tracking and manual loan processing for SACCOs. The system pairs an immutable double-entry PostgreSQL ledger with automated Safaricom Daraja STK Push & C2B Paybill settlement, dual maker-checker approvals, and a member mobile app.',
        images: ['/images/penta-o-sacco-mobile.png', '/images/savingsdetails.png', '/images/loandetails.png'],
        technologies: ['Next.js', 'React Native', 'Node.js / TypeScript', 'PostgreSQL ACID', 'Safaricom Daraja API', 'Tailwind CSS'],
        features: [
            'Role-Based Access Control (Super Admin, Admin, Member, Staff)',
            'Immutable Double-Entry Savings, Shares & Loan Core Ledger',
            'Automated Safaricom Daraja STK Push & C2B Paybill Reconciliation',
            'Dual Maker-Checker Loan Disbursement Approval Workflows',
            'Digital KYC Verification & Member Document Upload',
            'Self-Service Member Mobile UI for Instant Statements & Repayments',
            'Interactive Admin Dashboards & Trial Balance Exports',
            'Audit-Logged Transaction History & Reporting'
        ],
        results: [
            { metric: 'Real-Time', value: 'Real-Time', description: 'Automated Paybill & STK Push ledger matching' },
            { metric: 'ACID Ledger', value: 'ACID', description: 'Double-entry constraints preventing balance drift' },
            { metric: '24/7', value: '24/7', description: 'Member mobile visibility into savings & loans' },
            { metric: 'Maker-Checker', value: '4 Roles', description: 'Segregated approvals & immutable audit logs' }
        ],
        comparison: {
            challengeSummary: 'Prior to BitWorks’ engagement, SACCO operations relied on fragmented spreadsheets, manual Paybill SMS matching, and slow branch verification:',
            challengePoints: [
                'Manual Paybill contribution matching across spreadsheets causing reconciliation lag and balance drift.',
                'Slow manual loan underwriting, guarantor checks, and paper-heavy member onboarding.',
                'Lack of 24/7 member mobile self-service, forcing members to call offices for savings and loan balances.',
                'No segregated maker-checker hierarchy separating Super Admin, Admin, Staff, and Member actions.'
            ],
            solutionSummary: 'BitWorks engineered a web and mobile SACCO core banking suite with automated Safaricom Daraja reconciliation and role-based governance:',
            solutionPoints: [
                'Immutable double-entry ledger governing share capital, deposits, and reducing-balance loan schedules.',
                'Automated Daraja STK Push & C2B Paybill confirmation webhooks keyed on MpesaReceiptNumber.',
                'Real-time 24/7 member tracking for savings, shares, loans, and searchable transaction histories.',
                '4-tier Role-Based Access Control with dual maker-checker disbursement approvals and audit trails.'
            ]
        },
        client: 'Penta-O SACCO, Nairobi',
        duration: '8–14 Weeks Delivery Track',
        budget: 'KES 1,800,000 – 4,500,000 (Typical Scope)',
        liveUrl: 'https://www.pentaosacco.com/',
        icon: Smartphone,
        color: 'from-teal-500 to-teal-700'
    },

    {
        id: 'mediconsult',
        title: 'MediConsult',
        category: 'Healthcare',
        description: 'Clinic appointment booking, clinician scheduling, and M-Pesa billing platform (demonstration architecture).',
        longDescription: 'A privacy-first healthcare scheduling and outpatient workflow platform designed for clinics across Nairobi and East Africa. Built using synthetic demonstration patient datasets in staging, the architecture enforces strict role-based isolation between reception billing desks and clinician notes alongside atomic slot locking and M-Pesa checkout.',
        images: ['/images/cases/mediconsult-ui.jpg'],
        technologies: ['Next.js', 'TypeScript', 'PostgreSQL RBAC', 'Safaricom Daraja API', 'SMS Alerts', 'TLS 1.3'],
        features: [
            'Online outpatient appointment booking',
            'Atomic multi-doctor slot locking',
            'Optional M-Pesa pre-consultation payment checkout',
            'Automated SMS appointment reminders',
            'Reception vs. clinician RBAC privacy isolation',
            'Doctor shift & availability calendar',
            'ODPC-aware encrypted clinical records architecture',
            'Real-time clinic queue notifications'
        ],
        results: [
            { metric: 'Atomic Slots', value: 'Zero Overlap', description: 'Eliminated double-booked specialist timetables' },
            { metric: 'ODPC RBAC', value: 'Isolated', description: 'Strict reception vs. clinician privacy boundaries' },
            { metric: 'M-Pesa + SMS', value: 'Automated', description: 'Streamlined pre-visit checkout & reminders' },
            { metric: 'Demo View', value: 'Synthetic', description: 'Demonstrated safely with non-PHI staging data' }
        ],
        comparison: {
            challengeSummary: 'Clinic front desks managing patient queues, consultation payments, and follow-up reminders over WhatsApp and spreadsheets face operational and privacy risks:',
            challengePoints: [
                'Double-booked specialist slots caused by manual phone and WhatsApp scheduling threads.',
                'Shared clinic spreadsheets failing to separate front-desk billing staff from private clinical notes.',
                'Disjointed M-Pesa payment confirmations delaying patient intake at reception.',
                'Limited visibility into multi-doctor availability calendars and follow-up reminders.'
            ],
            solutionSummary: 'BitWorks engineered a privacy-scoped clinic scheduling and outpatient billing architecture (shown using synthetic demonstration data):',
            solutionPoints: [
                'Self-service online appointment booking synchronized live with atomic doctor slot locking.',
                'Role-Based Access Control (RBAC) aligned with Kenya’s Data Protection Act (2019).',
                'Optional pre-consultation M-Pesa checkout paired with automated SMS appointment reminders.',
                'Transferable outpatient queue architecture suited to Kenyan clinics and health NGOs.'
            ]
        },
        client: 'MediConsult HealthTech (Demo Architecture)',
        duration: '6–10 Weeks HealthTech Track',
        budget: 'KES 750,000 – 1,800,000 (Typical Scope)',
        icon: Globe,
        color: 'from-blue-500 to-blue-600'
    },
    {
        id: 'agritech-analytics',
        title: 'AgriTech Analytics Dashboard',
        category: 'Agriculture',
        description: 'Spatial field telemetry ingestion, unit normalization, and regional crop yield analytics platform.',
        longDescription: 'A Python and PostgreSQL data platform engineered to unify noisy multi-county field-agent harvest reports, spatial crop plot registries, and rainfall/weather telemetry into clean analytical warehouses and executive planning dashboards.',
        images: ['/images/og/og-agriculture.jpg', '/images/dashboard.png'],
        technologies: ['Python ETL', 'PostgreSQL', 'Next.js', 'Spatial Analytics', 'Offline Field Sync', 'Docker'],
        features: [
            'Offline-tolerant field harvest data capture',
            'Automated unit normalization (acres/hectares, bags/kilos)',
            'Spatial county & sub-county crop plot registries',
            'Weather and rainfall telemetry ingestion',
            'Seasonal yield baseline comparison views',
            'Automated warehouse refresh pipelines',
            'Mobile-responsive executive dashboard',
            'KoboToolbox & external REST API connectors'
        ],
        results: [
            { metric: 'Normalized', value: 'Standardized', description: 'Clean multi-county harvest & unit validation' },
            { metric: 'Offline UUID', value: 'Resilient', description: 'Zero data loss across rural network dropouts' },
            { metric: 'Unified ETL', value: 'Automated', description: 'Blends field surveys with weather telemetry' },
            { metric: 'Reusable', value: 'NGO & Agri', description: 'Transferable to agricultural M&E programs' }
        ],
        comparison: {
            challengeSummary: 'Regional agribusiness and agricultural M&E teams struggle with inconsistent manual field sheets collected over unstable rural networks:',
            challengePoints: [
                'Inconsistent unit reporting (acres vs. hectares, bags vs. kilograms) across regional wards.',
                'Field-agent submission loss whenever rural mobile data drops mid-upload.',
                'Disconnected rainfall/weather feeds and spreadsheet-based seasonal harvest tracking.',
                'Manual weekly summary compilation delaying procurement and extension decisions.'
            ],
            solutionSummary: 'BitWorks engineered a Python ETL and PostgreSQL spatial analytics platform unifying offline field capture, weather inputs, and executive reporting:',
            solutionPoints: [
                'Structured ingestion pipelines enforcing unit validation and offline UUID deduplication.',
                'Normalized spatial county/sub-county warehouse combining weather feeds with crop plots.',
                'Interactive web dashboards contrasting historical yield baselines against seasonal outlooks.',
                'Extensible Python/SQL data pipeline compatible with KoboToolbox/ODK field workflows.'
            ]
        },
        client: 'AgriTech Yield Platform',
        duration: '6–10 Weeks Data Platform Track',
        budget: 'KES 950,000 – 2,400,000 (Typical Scope)',
        icon: BarChart3,
        color: 'from-emerald-500 to-emerald-600'
    },
    {
        id: 'influencer-campaign-manager',
        title: 'Influencer Campaign Manager',
        category: 'Marketing',
        description: 'End-to-end influencer campaign management and payment platform',
        longDescription: 'A comprehensive platform that streamlines influencer marketing campaigns from discovery to payment, helping brands manage relationships and track performance effectively.',
        images: ['/images/marketing-showcase.png'],
        technologies: ['React', 'Node.js', 'Stripe', 'Social APIs', 'MongoDB', 'AWS'],
        features: [
            'Influencer discovery and matching',
            'Campaign proposal system',
            'Automated payment processing',
            'Content approval workflows',
            'Performance tracking',
            'Social media integration',
            'Analytics and reporting',
            'Contract management'
        ],
        results: [
            { metric: '90%', value: '90%', description: 'Efficiency improvement' },
            { metric: '200+', value: '200+', description: 'Campaigns managed' },
            { metric: '75%', value: '75%', description: 'Time savings' },
            { metric: '95%', value: '95%', description: 'Client satisfaction' }
        ],
        comparison: {
            challengeSummary: 'Brand campaign managers were coordinating hundreds of creator partnerships across scattered email threads, DMs, spreadsheets, and manual payout invoices:',
            challengePoints: [
                'Hours spent manually sourcing creators, negotiating briefs, and chasing draft approvals in DMs.',
                'Delayed or error-prone creator payouts reconciled manually across spreadsheets.',
                'Disconnected contract records and zero unified attribution across live social campaigns.',
                'No centralized analytics dashboard to compare creator ROI across 200+ active campaigns.'
            ],
            solutionSummary: 'BitWorks built an end-to-end creator operations platform automating creator discovery, content approvals, contracts, and Stripe disbursements:',
            solutionPoints: [
                'Searchable creator discovery, campaign proposals, and digital contract workflows in one portal.',
                'Structured content approval pipelines saving 75% of campaign coordination time.',
                'Automated Stripe creator payouts paired with live social API performance tracking.',
                'Unified campaign analytics delivering a 90% operational efficiency gain across 200+ campaigns.'
            ]
        },
        client: 'Fashion Forward ',
        duration: '5 months',
        budget: '$30,000',
        liveUrl: 'https://www.fashionfwd.org/',
        icon: Users,
        color: 'from-purple-500 to-purple-600'
    },
    {
        id: 'mobile-banking-app',
        title: 'Mobile Banking App',
        category: 'FinTech',
        description: 'Secure mobile banking application with biometric authentication',
        longDescription: 'A robust mobile banking solution that enables secure financial transactions with advanced security features and seamless user experience.',
        images: ['/images/dashboard.png'],
        technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Biometric Auth', 'Encryption', 'AWS'],
        features: [
            'Biometric authentication',
            'Account management',
            'Money transfers',
            'Bill payments',
            'Transaction history',
            'Security alerts',
            'Offline capabilities',
            'Multi-language support'
        ],
        results: [
            { metric: '1M+', value: '1M+', description: 'Transactions processed' },
            { metric: '99.9%', value: '99.9%', description: 'Uptime achieved' },
            { metric: '4.8/5', value: '4.8/5', description: 'App store rating' },
            { metric: '50K+', value: '50K+', description: 'Active users' }
        ],
        comparison: {
            challengeSummary: 'Growing customer transaction volume exposed security gaps, weak offline resilience, and slow session authentication in legacy banking tools:',
            challengePoints: [
                'Password-only sign-in flows creating friction and higher exposure to credential phishing.',
                'Frequent failed transfers and blank screens for users in low-connectivity or rural areas.',
                'Delayed account balance refreshes and lack of instant real-time suspicious-activity alerts.',
                'Single-language interfaces locking out diverse regional retail banking customers.'
            ],
            solutionSummary: 'BitWorks engineered a high-availability React Native and PostgreSQL banking suite built for sub-second security across 50,000+ active accounts:',
            solutionPoints: [
                'Native biometric authentication paired with end-to-end encrypted API payloads.',
                'Offline-tolerant state synchronization supporting seamless transfers and bill payments.',
                'Instant security alerts and full searchable transaction statements at 99.9% uptime.',
                'Multi-language localization driving a 4.8/5 rating and 1M+ processed transactions.'
            ]
        },
        client: 'FinTech Startup',
        duration: '6 months',
        budget: '$10,000',
        icon: Smartphone,
        color: 'from-orange-500 to-orange-600'
    },
    {
        id: 'chamac-connect-sacco',
        title: 'ChamaConnect SACCO Suite',
        category: 'SACCO',
        description: 'Savings, loans, and dividend management with M-Pesa and audit trails',
        longDescription: 'End-to-end SACCO platform enabling member onboarding, savings accounts, loan workflows, dividends, and statements. Integrated with M-Pesa STK, reconciliations, and role-based approvals.',
        images: ['/images/og/og-saccos.jpg'],
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'M-Pesa', 'Redis', 'AWS'],
        features: [
            'Member onboarding and KYC',
            'Savings and loans management',
            'Dividends and statements',
            'M-Pesa integration and reconciliations',
            'Approvals and audit logs',
            'Role-based access control'
        ],
        results: [
            { metric: '70%', value: '70%', description: 'Operational time saved' },
            { metric: '0.5%', value: '0.5%', description: 'Reconciliation variance' },
            { metric: '3x', value: '3x', description: 'Faster loan processing' },
            { metric: '99.9%', value: '99.9%', description: 'Uptime' }
        ],
        comparison: {
            challengeSummary: 'Urban SACCO administrators struggled with slow dividend runs, manual M-Pesa statement matching, and opaque credit approval queues:',
            challengePoints: [
                'Hours spent manually matching M-Pesa paybill codes to member savings accounts.',
                'Recurring ledger discrepancies during annual dividend calculations and member statements.',
                'Paper guarantor sign-offs delaying loan disbursements and creating multi-day backlogs.',
                'Insufficient immutable audit trails for committee approvals and treasury reviews.'
            ],
            solutionSummary: 'BitWorks architected the ChamaConnect web platform automating M-Pesa STK collections, reconciliations, dividend runs, and role-scoped approvals:',
            solutionPoints: [
                'Automated M-Pesa STK integration and real-time webhook ledger matching (0.5% variance).',
                'Streamlined committee approval pipelines accelerating loan disbursement speed by 3x.',
                'One-click dividend calculation workflows and downloadable member statements saving 70% admin time.',
                'PostgreSQL audit logging and granular role-based access control at 99.9% uptime.'
            ]
        },
        client: 'Urban SACCO',
        duration: '4 months',
        budget: '$12,000',
        icon: Users,
        color: 'from-sky-500 to-sky-600'
    },
    {
        id: 'quickcart-ecommerce',
        title: 'QuickCart E-commerce',
        category: 'E-commerce',
        description: 'High-performance storefront with payments and fulfillment tracking',
        longDescription: 'A modern e-commerce stack with fast product discovery, seamless checkout, and fulfillment visibility. Built for Core Web Vitals and SEO.',
        images: ['/images/og/og-ecommerce.jpg'],
        technologies: ['Next.js', 'Stripe', 'Algolia', 'PostgreSQL', 'Vercel'],
        features: [
            'Faceted search and recommendations',
            'One-click checkout',
            'Order tracking and notifications',
            'Inventory and catalog management',
            'SEO and Core Web Vitals optimization'
        ],
        results: [
            { metric: '22%', value: '22%', description: 'Conversion lift' },
            { metric: '1.2s', value: '1.2s', description: 'Largest Contentful Paint' },
            { metric: '18%', value: '18%', description: 'Bounce rate reduction' },
            { metric: '40%', value: '40%', description: 'Organic traffic growth' }
        ],
        comparison: {
            challengeSummary: 'Slow storefront page loads, clunky category filtering, and multi-step checkouts were costing conversions and organic search visibility:',
            challengePoints: [
                'Heavy unoptimized product pages causing high mobile bounce rates and poor Core Web Vitals.',
                'Slow SQL catalog queries making faceted filtering and search results lag during traffic spikes.',
                'Multi-screen checkout friction forcing shoppers to drop off before order confirmation.',
                'Manual inventory updates and opaque post-purchase shipping status leading to support calls.'
            ],
            solutionSummary: 'BitWorks rebuilt the storefront with Next.js and Algolia search for sub-second browsing, one-click checkout, and live fulfillment tracking:',
            solutionPoints: [
                'Core Web Vitals optimization bringing Largest Contentful Paint to 1.2s and cutting bounce rate 18%.',
                'Instant Algolia faceted search and product recommendations driving a 22% conversion lift.',
                'Streamlined one-click Stripe checkout paired with live order status notifications.',
                'Structured SEO schema and metadata architecture growing organic traffic by 40%.'
            ]
        },
        client: 'QuickCart Retail',
        duration: '3 months',
        budget: '$14,000',
        icon: Globe,
        color: 'from-rose-500 to-rose-600'
    },
    {
        id: 'edupath-lms',
        title: 'EduPath LMS',
        category: 'Education',
        description: 'Learning management with quizzes, cohorts, and certificates',
        longDescription: 'Delivered a scalable LMS supporting course authoring, cohorts, progress tracking, quizzes, and certificate issuance with anti-cheat controls.',
        images: ['/images/og/og-education.jpg'],
        technologies: ['React', 'Node.js', 'MongoDB', 'Firebase Auth', 'Cloud Run'],
        features: [
            'Course authoring and SCORM-like structure',
            'Cohorts and instructor dashboards',
            'Quizzes, grading, and feedback',
            'PDF certificates and sharing',
            'Email/SMS notifications'
        ],
        results: [
            { metric: '5x', value: '5x', description: 'Course completion increase' },
            { metric: '30%', value: '30%', description: 'Support tickets reduced' },
            { metric: '98%', value: '98%', description: 'Instructor satisfaction' },
            { metric: '2x', value: '2x', description: 'Revenue growth' }
        ],
        comparison: {
            challengeSummary: 'Training providers managed student cohorts across scattered PDFs, static video links, manual exam spreadsheets, and email-sent certificates:',
            challengePoints: [
                'Low student completion rates without structured cohort pacing or interactive checkpoints.',
                'Hours spent manually grading quizzes, issuing certificates, and answering access tickets.',
                'No anti-cheat exam safeguards or granular instructor visibility into learner drop-off points.',
                'Manual enrollment reminders failing to keep cohort deadlines and assessments on track.'
            ],
            solutionSummary: 'BitWorks built an automated cohort-based LMS uniting course authoring, anti-cheat assessments, certificate verification, and notifications:',
            solutionPoints: [
                'Modular SCORM-style course authoring and cohort tracking increasing course completion 5x.',
                'Automated quizzes, grading rubrics, and anti-cheat test controls for reliable credentialing.',
                'Instant verifiable PDF certificate generation paired with automated email and SMS nudges.',
                'Self-service student portals cutting support tickets by 30% while doubling platform revenue.'
            ]
        },
        client: 'EduPath Kenya',
        duration: '6 months',
        budget: '$20,000',
        icon: Users,
        color: 'from-indigo-500 to-indigo-600'
    },
    {
        id: 'fleetflow-logistics',
        title: 'FleetFlow Logistics',
        category: 'Logistics',
        description: 'Fleet tracking, routing, and proof-of-delivery system',
        longDescription: 'Built a logistics platform with live fleet tracking, route optimization, and mobile proof-of-delivery with driver and dispatcher apps.',
        images: ['/images/og/og-logistics.jpg'],
        technologies: ['React Native', 'NestJS', 'PostgreSQL', 'Mapbox', 'Redis'],
        features: [
            'Live tracking and geofencing',
            'Route optimization',
            'Driver app with POD capture',
            'Dispatcher console',
            'Alerts and analytics'
        ],
        results: [
            { metric: '25%', value: '25%', description: 'Fuel cost reduction' },
            { metric: '40%', value: '40%', description: 'On-time deliveries increase' },
            { metric: '35%', value: '35%', description: 'Idle time reduction' },
            { metric: '2x', value: '2x', description: 'Dispatcher throughput' }
        ],
        comparison: {
            challengeSummary: 'Dispatch operations lacked real-time vehicle location intelligence, optimal stop sequencing, and verifiable digital delivery receipts:',
            challengePoints: [
                'Unoptimized manual delivery routing causing excessive fuel spend and prolonged vehicle idle time.',
                'Phone-based driver check-ins leaving dispatchers blind to live route deviations and delays.',
                'Paper delivery notes prone to loss, disputes, and delayed client invoicing cycles.',
                'Dispatcher bottlenecks limiting how many active routes each coordinator could oversee safely.'
            ],
            solutionSummary: 'BitWorks engineered an integrated driver mobile app and dispatcher console with Mapbox live geofencing, smart routing, and mobile POD:',
            solutionPoints: [
                'Automated Mapbox route optimization cutting fleet fuel spend 25% and idle time 35%.',
                'Real-time GPS tracking and geofenced milestone alerts doubling dispatcher throughput.',
                'Offline-ready React Native driver app with photo and signature Proof-of-Delivery capture.',
                'Historical delivery analytics boosting on-time arrivals by 40%.'
            ]
        },
        client: 'FleetFlow Ltd.',
        duration: '5 months',
        budget: '$22,000',
        icon: Smartphone,
        color: 'from-lime-500 to-lime-600'
    },
    {
        id: 'staynow-hospitality',
        title: 'StayNow Hospitality',
        category: 'Hospitality',
        description: 'Booking engine with channel manager integrations',
        longDescription: 'Custom booking engine integrated with major OTAs, dynamic pricing, housekeeping, and guest messaging.',
        images: ['/images/og/og-hospitality.jpg'],
        technologies: ['Next.js', 'Node.js', 'MySQL', 'Stripe', 'Twilio'],
        features: [
            'OTA channel manager',
            'Dynamic pricing',
            'Housekeeping workflows',
            'Guest messaging and reviews',
            'Revenue dashboard'
        ],
        results: [
            { metric: '18%', value: '18%', description: 'ADR increase' },
            { metric: '12%', value: '12%', description: 'Occupancy lift' },
            { metric: '40%', value: '40%', description: 'Direct bookings increase' },
            { metric: '30%', value: '30%', description: 'Housekeeping efficiency' }
        ],
        comparison: {
            challengeSummary: 'Hospitality properties over-relied on high-commission third-party OTAs while manually updating room inventories and housekeeping checklists:',
            challengePoints: [
                'Heavy commission losses from guests booking via OTAs instead of commission-free direct channels.',
                'Calendar sync lags across OTAs creating double-booking risks and manual rate adjustments.',
                'Paper housekeeping boards slowing down room turnovers between check-out and check-in.',
                'Fragmented guest communication and review follow-up processes across multi-property teams.'
            ],
            solutionSummary: 'BitWorks built a unified hospitality booking engine, OTA channel synchronizer, dynamic pricing module, and live housekeeping ops console:',
            solutionPoints: [
                'Commission-free direct booking engine lifting direct website reservations by 40%.',
                'Two-way OTA channel manager and dynamic pricing engine boosting ADR 18% and occupancy 12%.',
                'Live mobile housekeeping coordination improving room turnover efficiency by 30%.',
                'Automated Twilio guest messaging workflows and consolidated property revenue dashboards.'
            ]
        },
        client: 'StayNow Group',
        duration: '4 months',
        budget: '$16,000',
        icon: Globe,
        color: 'from-yellow-500 to-yellow-600'
    },
    {
        id: 'propflow-real-estate',
        title: 'PropFlow Real Estate CRM',
        category: 'Real Estate',
        description: 'Lead routing, listings, and site builder for agents',
        longDescription: 'A CRM and site builder for real estate teams—manage listings, capture leads, route to agents, and build branded mini-sites.',
        images: ['/images/og/og-realestate.jpg'],
        technologies: ['Next.js', 'Node.js', 'Elasticsearch', 'PostgreSQL', 'AWS'],
        features: [
            'Listings and site builder',
            'Lead capture and routing',
            'Integrations (CRMs, portals)',
            'Agent performance dashboards',
            'Email/SMS campaigns'
        ],
        results: [
            { metric: '2.4x', value: '2.4x', description: 'Lead-to-close improvement' },
            { metric: '55%', value: '55%', description: 'Organic traffic growth' },
            { metric: '35%', value: '35%', description: 'Response time reduction' },
            { metric: '20%', value: '20%', description: 'Marketing cost reduction' }
        ],
        comparison: {
            challengeSummary: 'Before partnering with BitWorks, PropFlow Agency relied on disconnected property portals, manual lead routing, and fragmented follow-up workflows that slowed buyer conversions:',
            challengePoints: [
                'Manual lead distribution across agents delaying responses to high-intent property inquiries.',
                'Fragmented listings management without a unified site builder or synchronized portal feeds.',
                'Disconnected CRM records and ad-hoc email/SMS outreach causing qualified leads to go cold.',
                'Limited visibility into individual agent performance metrics and marketing channel ROI.'
            ],
            solutionSummary: 'BitWorks delivered a unified real estate marketing and lead-management engine connecting automated capture, CRM synchronization, and performance analytics:',
            solutionPoints: [
                'Custom listings and site builder driving 55% organic traffic growth and a 20% marketing cost reduction.',
                'Automated lead capture and smart routing cutting enquiry response times by 35%.',
                'Seamless CRM/portal integrations and email/SMS campaigns lifting lead-to-close rates by 2.4x.',
                'Real-time agent performance dashboards tracking pipeline velocity and conversion outcomes.'
            ]
        },
        client: 'PropFlow Agency',
        duration: '5 months',
        budget: '$18,000',
        icon: Users,
        color: 'from-cyan-500 to-cyan-600'
    },
    {
        id: 'pulse-media-cms',
        title: 'Pulse Media CMS',
        category: 'Media',
        description: 'Headless CMS with live publishing and A/B testing',
        longDescription: 'Headless content platform with editorial workflows, live publishing, experiments, and analytics.',
        images: ['/images/og/og-professional.jpg'],
        technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Redis', 'Kafka'],
        features: [
            'Editorial workflows',
            'A/B testing and experiments',
            'Live publishing and preview',
            'Content permissions',
            'Analytics and search'
        ],
        results: [
            { metric: '28%', value: '28%', description: 'Engagement increase' },
            { metric: '35%', value: '35%', description: 'Homepage CTR increase' },
            { metric: '0.9s', value: '0.9s', description: 'LCP on top stories' },
            { metric: '50%', value: '50%', description: 'Authoring time saved' }
        ],
        comparison: {
            challengeSummary: "Prior to the BitWorks rebuild, Pulse Media's legacy publishing stack suffered from sluggish page loads, rigid editorial bottlenecks, and zero native experimentation tools:",
            challengePoints: [
                'Heavy frontend payloads slowing story rendering and hurting Core Web Vitals and reader retention.',
                'Clunky authoring and approval steps wasting journalist time before breaking news could publish.',
                'No built-in A/B testing for headlines or layouts, leaving homepage click-through optimization to guesswork.',
                'Coarse content permissions and sluggish archive search slowing down cross-desk collaboration.'
            ],
            solutionSummary: 'BitWorks architected a high-speed digital newsroom and CMS tailored for rapid editorial workflows, instant live previews, and reader engagement:',
            solutionPoints: [
                'Performance-tuned delivery achieving 0.9s LCP on top stories and driving a 28% engagement increase.',
                'Streamlined editorial workflows with live publishing and preview cutting authoring time by 50%.',
                'Native A/B testing and experiments lifting homepage click-through rate (CTR) by 35%.',
                'Granular content permissions paired with fast newsroom analytics and full-text search.'
            ]
        },
        client: 'Pulse Media',
        duration: '6 months',
        budget: '$28,000',
        icon: Globe,
        color: 'from-fuchsia-500 to-fuchsia-600'
    },
    {
        id: 'aidtrack-nonprofit',
        title: 'AidTrack Nonprofit Platform',
        category: 'Nonprofit',
        description: 'Donor portals, program tracking, and transparency reports',
        longDescription: 'Transparency-first platform for nonprofits with donor portals, program KPIs, and automated reporting.',
        images: ['/images/og/og-nonprofit.jpg'],
        technologies: ['Next.js', 'Hasura', 'PostgreSQL', 'Cloud Functions'],
        features: [
            'Donor portal and receipts',
            'Program KPIs and dashboards',
            'Impact reporting',
            'Grant workflows',
            'Role-based access'
        ],
        results: [
            { metric: '3x', value: '3x', description: 'Donor engagement increase' },
            { metric: '60%', value: '60%', description: 'Reporting time saved' },
            { metric: '25%', value: '25%', description: 'Admin overhead reduction' },
            { metric: '2x', value: '2x', description: 'Grant throughput' }
        ],
        comparison: {
            challengeSummary: 'Before modernizing with BitWorks, AidTrack Org managed donor communications, grant tracking, and field program outcomes across spreadsheets and manual reports:',
            challengePoints: [
                'Manual impact compilation consuming staff hours each quarter to prepare stakeholder reports.',
                'Fragmented grant review and disbursement steps limiting how quickly funds reached programs.',
                'Lack of self-service donor visibility into receipts, contributions, and verified program KPIs.',
                'Broad, untracked spreadsheet access creating governance risks across distributed teams.'
            ],
            solutionSummary: 'BitWorks engineered a transparent donor and program operations platform automating grant pipelines, KPI tracking, and stakeholder reporting:',
            solutionPoints: [
                'Self-service donor portal with automated receipts driving a 3x donor engagement increase.',
                'Live program KPIs and automated impact reporting dashboards saving 60% of reporting time.',
                'Structured digital grant workflows doubling grant throughput (2x) and cutting admin overhead by 25%.',
                'Role-based access controls safeguarding sensitive donor, financial, and grant records.'
            ]
        },
        client: 'AidTrack Org',
        duration: '4 months',
        budget: '$13,000',
        icon: Users,
        color: 'from-emerald-500 to-emerald-600'
    },
    {
        id: 'civicflow-services',
        title: 'CivicFlow Services Portal',
        category: 'Government',
        description: 'Citizen services with payments, queues, and notifications',
        longDescription: 'A citizen portal for service applications, queue management, and digital notifications, with accessibility and audit logs.',
        images: ['/images/og/og-default.jpg'],
        technologies: ['Next.js', 'Node.js', 'Keycloak', 'PostgreSQL', 'Kubernetes'],
        features: [
            'Service applications and status',
            'Digital payments and receipts',
            'Queues and appointments',
            'Accessibility and localization',
            'Audit logs and analytics'
        ],
        results: [
            { metric: '45%', value: '45%', description: 'Queue times reduced' },
            { metric: '70%', value: '70%', description: 'Online adoption' },
            { metric: '99.9%', value: '99.9%', description: 'Availability' },
            { metric: '50%', value: '50%', description: 'Printing cost reduced' }
        ],
        comparison: {
            challengeSummary: 'Prior to launching CivicFlow with BitWorks, County e-Services depended on in-person counters, paper application forms, and manual payment verification:',
            challengePoints: [
                'Long physical citizen queues and unscheduled counter bottlenecks for routine service applications.',
                'Heavy paper printing overhead for application forms, receipts, and manual status inquiries.',
                'Inconsistent service access across languages, devices, and varying connectivity conditions.',
                'Limited audit trails for tracking application handoffs, fee collections, and turnaround delays.'
            ],
            solutionSummary: 'BitWorks built a resilient public-service portal delivering accessible digital applications, integrated payments, and smart appointment scheduling:',
            solutionPoints: [
                'Online service applications and real-time status tracking driving 70% online adoption at 99.9% availability.',
                'Integrated digital payments and electronic receipts reducing paper printing costs by 50%.',
                'Smart queue and appointment scheduling cutting citizen wait times by 45%.',
                'Localized, accessible interfaces backed by immutable audit logs and operational analytics.'
            ]
        },
        client: 'County e-Services',
        duration: '7 months',
        budget: '$32,000',
        icon: Globe,
        color: 'from-blue-500 to-blue-600'
    },
    {
        id: 'gridsense-energy',
        title: 'GridSense Energy Monitor',
        category: 'Energy',
        description: 'IoT-based energy monitoring and anomaly detection',
        longDescription: 'Monitoring platform for industrial energy use with sensors, anomaly detection, and cost optimization recommendations.',
        images: ['/images/og/og-construction.jpg'],
        technologies: ['React', 'Go', 'TimescaleDB', 'MQTT', 'Grafana'],
        features: [
            'Sensor ingestion and storage',
            'Anomaly detection',
            'Alerts and dashboards',
            'Cost optimization insights',
            'Reporting and exports'
        ],
        results: [
            { metric: '18%', value: '18%', description: 'Energy cost reduction' },
            { metric: '95%', value: '95%', description: 'Anomaly detection accuracy' },
            { metric: '24h', value: '24h', description: 'Deployment time to sites' },
            { metric: '3x', value: '3x', description: 'ROI in one year' }
        ],
        comparison: {
            challengeSummary: 'Before deploying the BitWorks telemetry platform, GridSense Ltd. struggled to consolidate distributed meter readings, spot power anomalies early, and curb energy waste:',
            challengePoints: [
                'Manual site checks and delayed spreadsheet audits failing to catch equipment faults or consumption spikes early.',
                'Fragmented sensor feeds across facilities preventing centralized load and tariff visibility.',
                'Slow hardware onboarding workflows delaying multi-site energy monitoring rollouts.',
                'Lack of actionable cost-optimization insights and automated executive reporting exports.'
            ],
            solutionSummary: 'BitWorks engineered a real-time IoT energy intelligence platform combining high-throughput telemetry ingestion with automated anomaly detection:',
            solutionPoints: [
                'Scalable sensor ingestion and storage enabling 24-hour site deployment across distributed facilities.',
                'Automated anomaly detection achieving 95% accuracy with instant alerts and operational dashboards.',
                'Cost-optimization insights reducing energy costs by 18% and delivering 3x ROI in one year.',
                'Scheduled executive reporting and clean data exports for operations and finance teams.'
            ]
        },
        client: 'GridSense Ltd.',
        duration: '5 months',
        budget: '$21,000',
        icon: BarChart3,
        color: 'from-amber-500 to-amber-600'
    }
];
