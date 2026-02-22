import {
    Globe,
    Smartphone,
    BarChart3,
    Users,
    AlertTriangle,
    Zap,
    Home,
} from 'lucide-react';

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
        client: 'Internal Product / Startup, Nairobi',
        duration: 'Continuous Development',
        budget: 'Undisclosed',
        liveUrl: '#', // Update with your App Store / Play Store or GitHub link
        icon: Home, // Assuming you import 'Home' or 'Building' from lucide-react
        color: 'from-slate-900 to-yellow-600' // Matches the HaoSwipe Navy & Gold aesthetic
    },


    {
        id: 'pentao-sacco',
        title: 'Penta-O Sacco Management System',
        category: 'FinTech',
        description: 'Comprehensive mobile banking and management solution for SACCOs',
        longDescription: 'A modern, full-featured mobile application designed to digitize operations for Startup SACCOs. The platform streamlines member onboarding, loan management, savings tracking, and administrative workflows, replacing manual paper-based processes with a secure, automated digital system.',
        images: ['/images/penta-o sacco mobile app.svg'],
        technologies: ['React Native', 'Expo SDK 54', 'Firebase', 'NativeWind (Tailwind CSS)', 'TypeScript', 'Zustand'],
        features: [
            'Role-Based Access Control (Super Admin, Admin, Member, Staff)',
            'Digital KYC Verification & Document Upload',
            'Automated Loan Application & Approval Workflows',
            'Real-time Financial Tracking (Savings, Shares, Loans)',
            'Interactive Admin Dashboards with Analytics',
            'Secure Transaction History & Reporting',
            'Animated Onboarding Experience',
            'Multi-level User Management System'
        ],
        results: [
            { metric: '100%', value: '100%', description: 'Digitization of paper records' },
            { metric: '90%', value: '90%', description: 'Reduction in loan processing time' },
            { metric: '24/7', value: '24/7', description: 'Member access to financial data' },
            { metric: '4', value: '4', description: 'Distinct user roles supported' }
        ],
        client: 'Penta-O SACCO, Nairobi',
        duration: '3 months',
        budget: 'Ksh 250,000',
        liveUrl: 'https://www.pentaosacco.com/', // Based on firebase config
        icon: Smartphone, // Changed to Smartphone as it's a mobile app
        color: 'from-teal-500 to-teal-700' // Matches the primary brand colors #14b8a6 to #115e59
    },

    {
        id: 'mediconsult',
        title: 'MediConsult',
        category: 'Healthcare',
        description: 'Online medical booking system with M-Pesa integration and SMS alerts',
        longDescription: 'A comprehensive healthcare platform that digitized appointment scheduling for a growing medical practice in Nairobi. The system includes patient management, automated reminders, and seamless payment processing.',
        images: ['https://www.mediconsulteg.com/img/carousel-2.jpg'],
        technologies: ['React', 'Node.js', 'MongoDB', 'M-Pesa API', 'Twilio SMS', 'Firebase'],
        features: [
            'Online appointment booking',
            'M-Pesa payment integration',
            'SMS appointment reminders',
            'Patient management system',
            'Doctor availability calendar',
            'Prescription management',
            'Medical records storage',
            'Real-time notifications'
        ],
        results: [
            { metric: '60%', value: '60%', description: 'Reduction in missed appointments' },
            { metric: '40%', value: '40%', description: 'Faster patient processing' },
            { metric: '85%', value: '85%', description: 'Patient satisfaction rate' },
            { metric: '200%', value: '200%', description: 'Increase in online bookings' }
        ],
        client: 'HealthTech Startup, Nairobi',
        duration: '3 months',
        budget: '$15,000',
        liveUrl: 'https://www.mediconsulteg.com/',
        icon: Globe,
        color: 'from-blue-500 to-blue-600'
    },
    {
        id: 'agritech-analytics',
        title: 'AgriTech Analytics Dashboard',
        category: 'Agriculture',
        description: 'Real-time supply chain analytics and demand prediction system',
        longDescription: 'An advanced analytics platform that helps agricultural businesses optimize their supply chain operations through data-driven insights and predictive modeling.',
        images: ['https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=800'],
        technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Docker', 'AWS'],
        features: [
            'Real-time supply chain monitoring',
            'Demand prediction algorithms',
            'Inventory optimization',
            'Weather data integration',
            'Market trend analysis',
            'Automated reporting',
            'Mobile-responsive dashboard',
            'API integrations'
        ],
        results: [
            { metric: '35%', value: '35%', description: 'Revenue increase' },
            { metric: '50%', value: '50%', description: 'Reduction in waste' },
            { metric: '90%', value: '90%', description: 'Prediction accuracy' },
            { metric: '25%', value: '25%', description: 'Cost savings' }
        ],
        client: 'AgriTech Analytics',
        duration: '4 months',
        budget: '$5,000',
        liveUrl: 'https://agritech.co.ke/',
        icon: BarChart3,
        color: 'from-emerald-500 to-emerald-600'
    },
    {
        id: 'influencer-campaign-manager',
        title: 'Influencer Campaign Manager',
        category: 'Marketing',
        description: 'End-to-end influencer campaign management and payment platform',
        longDescription: 'A comprehensive platform that streamlines influencer marketing campaigns from discovery to payment, helping brands manage relationships and track performance effectively.',
        images: ['https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://d1tzxux72fvryy.cloudfront.net/M87920126cb176d6696b42d7c0cba37a91714978424766/preview/M87920126cb176d6696b42d7c0cba37a91714978424766.png'],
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
        images: ['https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1501504905953-f87540b3bb5d?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1586528116311-ad86d7c7af83?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1532629345422-7515f3d16bb8?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800'],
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
        images: ['https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800'],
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
        client: 'GridSense Ltd.',
        duration: '5 months',
        budget: '$21,000',
        icon: BarChart3,
        color: 'from-amber-500 to-amber-600'
    }
];
