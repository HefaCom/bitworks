import { ReactNode } from 'react';

export type GeoRegion = 'us' | 'uk';

export interface GeoPricingPlan {
  name: string;
  subtitle: string;
  price: number | 'Custom';
  suffix: string;
  popular: boolean;
  cta: string;
  features: string[];
  tooltips?: Record<string, string>;
}

export interface GeoServicePricing {
  tagline: string;
  starter: GeoPricingPlan;
  professional: GeoPricingPlan;
  business: GeoPricingPlan;
}

/** @deprecated — use GeoPricingPlan */
export interface ServicePlan {
  name: string;
  subtitle: string;
  price: number;
  suffix: string;
  popular: boolean;
  cta: string;
  features: string[];
  tooltips?: Record<string, string>;
}

export interface GeoServiceData {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  pricing: GeoServicePricing;
  hero: {
    headline: string;
    subheadline: string;
    stat1: { value: string; label: string };
    stat2: { value: string; label: string };
    stat3: { value: string; label: string };
    badge: string;
  };
  painPoints: { title: string; body: string }[];
  whatYouGet: { title: string; description: string; icon: string }[];
  process: { step: string; title: string; body: string; duration: string }[];
  proof: {
    headline: string;
    stats: { value: string; label: string }[];
    testimonial: { quote: string; author: string; role: string; company: string };
  };
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaBody: string;
}


/* ─────────────────────────────────────────────────────────────────
   US SERVICE DATA
───────────────────────────────────────────────────────────────── */

const usServices: Record<string, GeoServiceData> = {
  'web-design': {
    id: 'web-design',
    slug: 'web-design',
    title: 'Web Design & Development',
    tagline: 'A website that works as hard as you do.',
    metaTitle: 'Professional Web Design Services USA | BitWorks',
    metaDescription:
      'Custom web design and development for US businesses. ADA compliant, conversion-optimized, and built to rank on Google. Plans from $249/mo. No contracts.',
    keywords: [
      'web design USA', 'custom website design United States', 'professional web developer USA',
      'small business website design', 'ADA compliant website', 'responsive web design USA',
      'website redesign USA', 'web design agency',
    ],
    pricing: {
      tagline: 'Plans start at less than $8 a day — less than your morning coffee. No contracts, ever.',
      starter: {
        name: 'Starter',
        subtitle: 'Get online fast and start getting found',
        price: 249, suffix: '/mo', popular: false, cta: 'Get Started →',
        features: [
          'Custom responsive website',
          'Domain, hosting, SSL & security',
          '1 Google Workspace Email',
          'ADA/accessibility compliant',
          '10 content updates per month',
          'Speed & Core Web Vitals optimized',
          'Basic SEO setup',
          'Basic Google Analytics',
          'Monthly uptime monitoring',
          'Basic e-commerce (up to 20 products)',
        ],
        tooltips: { '1 Google Workspace Email': 'Professional @yourdomain.com email address included' },
      },
      professional: {
        name: 'Professional',
        subtitle: 'The complete online presence — built to rank and convert',
        price: 449, suffix: '/mo', popular: true, cta: 'Get Started →',
        features: [
          'Everything in Starter',
          'Premium custom design (full brand alignment)',
          '3 Google Workspace Emails',
          'Google Business Profile setup & management',
          'On-page SEO optimization',
          '1–2 SEO blog posts per month',
          'Unlimited content updates',
          'Booking system & CRM integration',
          'Google Analytics 4 & monthly performance report',
          'Full e-commerce (unlimited products)',
          'Priority email & chat support',
        ],
        tooltips: {
          '3 Google Workspace Emails': 'Three professional @yourdomain.com email addresses',
          'Google Business Profile setup & management': 'We fully manage your GBP — posts, photos, reviews, Q&A',
        },
      },
      business: {
        name: 'Business',
        subtitle: 'Your full digital team — dedicated, on demand',
        price: 749, suffix: '+/mo', popular: false, cta: 'Get Started →',
        features: [
          'Everything in Professional',
          'Custom web application development',
          '5 Google Workspace Emails',
          'Dedicated account manager',
          'Advanced SEO strategy & execution',
          'AI chatbot or lead capture automation',
          'Advanced Analytics dashboard (custom KPIs)',
          'Same-day support SLA',
          'Monthly strategy call',
          'AI-powered content editor',
        ],
        tooltips: {
          'Custom web application development': 'Portals, booking systems, client dashboards, and bespoke web apps',
          'AI-powered content editor': 'Use our AI tools to create and update your site content',
        },
      },
    },
    hero: {
      headline: 'Your Website Should Be Your Best Salesperson',
      subheadline:
        'Most business websites leak revenue every single day — slow load times, confusing navigation, no clear call to action. We fix all of that and build you a site that converts visitors into paying customers, month after month.',
      stat1: { value: '2.1s', label: 'Avg. load time we deliver' },
      stat2: { value: '67%', label: 'Avg. conversion lift after redesign' },
      stat3: { value: '14 days', label: 'From kickoff to live' },
      badge: '🇺🇸 Serving US businesses nationwide',
    },
    painPoints: [
      {
        title: "You're invisible on Google",
        body: "A beautiful site that nobody can find is a very expensive brochure. We build with SEO baked in from line one of code — not bolted on afterward.",
      },
      {
        title: 'Your current site looks dated — and customers notice',
        body: "Visitors judge your credibility in 0.05 seconds. An outdated design sends them straight to your competitor. We make first impressions count.",
      },
      {
        title: "It doesn't work on mobile",
        body: "Over 60% of US web traffic is mobile. If your site isn't fast and frictionless on a phone, you're handing revenue to competitors who are.",
      },
      {
        title: "You can't update it without calling a developer",
        body: "You shouldn't need a tech degree to change your hours or add a new product. We build sites with simple, intuitive content management built in.",
      },
    ],
    whatYouGet: [
      { title: 'Custom Design — No Templates', description: 'Built from scratch around your brand. Every page designed to guide visitors toward a specific action.', icon: '✦' },
      { title: 'ADA / WCAG Compliance', description: 'Fully accessible to users with disabilities. Keeps you legally protected and expands your potential audience.', icon: '⚖️' },
      { title: 'Core Web Vitals Optimized', description: 'Google ranks fast sites higher. We obsess over performance — your site loads in under 2 seconds on mobile.', icon: '⚡' },
      { title: 'Booking & CRM Integration', description: 'Connect your calendar, CRM, or booking system so leads go directly into your workflow without manual entry.', icon: '📅' },
      { title: 'Stripe & Payment Ready', description: 'Accept cards, ACH, or Apple Pay out of the box. E-commerce, subscriptions, or one-time payments — all covered.', icon: '💳' },
      { title: 'Unlimited Content Updates', description: "Your business changes. Your site should too. On Professional and Business plans, we handle all updates — just email us.", icon: '♻️' },
    ],
    process: [
      { step: '01', title: 'Discovery Call', body: 'We spend 45 minutes understanding your business, customers, and goals — not just what you want the site to look like.', duration: 'Week 1' },
      { step: '02', title: 'Design & Approval', body: 'You review a full design mockup before we write a single line of code. You approve it. We build it.', duration: 'Week 1–2' },
      { step: '03', title: 'Development & Testing', body: 'We build on modern infrastructure — Next.js, Tailwind, edge delivery. Tested across every major device and browser.', duration: 'Week 2–3' },
      { step: '04', title: 'Launch & Handover', body: "We handle DNS, SSL, and go-live. You get a walkthrough video and full access to your site. We're on call for 30 days post-launch.", duration: 'Week 3–4' },
    ],
    proof: {
      headline: 'Real results from real businesses',
      stats: [
        { value: '320%', label: 'Avg. organic traffic increase' },
        { value: '67%', label: 'More contact form submissions' },
        { value: '4.9★', label: 'Average client rating' },
        { value: '14 days', label: 'Average time to launch' },
      ],
      testimonial: {
        quote: "We went from zero online presence to ranking on page one in our city within 90 days. The site looks better than anything our competitors have, and it actually brings in leads every week.",
        author: 'Marcus T.',
        role: 'Owner',
        company: 'Precision HVAC Solutions, Texas',
      },
    },
    faqs: [
      { question: 'Do I own the website after it\'s built?', answer: 'Yes, fully. The site, the code, and the domain are yours. Your monthly plan covers hosting, maintenance, and updates — not ownership.' },
      { question: 'What happens if I want to cancel?', answer: 'Cancel anytime, no penalty. We\'ll hand over all your files and assets within 7 business days. You won\'t lose the site you\'ve paid to build.' },
      { question: 'Is there a setup fee?', answer: 'There\'s a one-time onboarding fee that covers the initial design and build. We\'re transparent about this before you sign anything — no surprises on your first invoice.' },
      { question: 'How long until I rank on Google?', answer: 'The site goes live in ~14 days. SEO results typically take 60–90 days to show meaningful movement. We build with technical SEO from day one to start that clock immediately.' },
      { question: 'What if I don\'t like the design?', answer: 'You review and approve the design before we build it. We include two rounds of revisions. We\'ve never had a client reject a final design.' },
      { question: 'Do you work with businesses outside major cities?', answer: 'We work with businesses across all 50 states. Local SEO is actually more powerful in smaller markets — less competition, more impact.' },
    ],
    ctaHeadline: 'Ready to stop losing customers to a bad website?',
    ctaBody: 'Book a free 30-minute call. We\'ll audit your current site, tell you exactly what\'s costing you leads, and show you what we\'d build instead.',
  },

  'seo-marketing': {
    id: 'seo-marketing',
    slug: 'seo-marketing',
    title: 'SEO & Digital Marketing',
    tagline: 'Rank higher. Get found. Grow faster.',
    metaTitle: 'SEO Services for US Businesses | Local SEO Agency | BitWorks',
    metaDescription:
      'Proven SEO and digital marketing for US businesses. Local SEO, Google Business management, content strategy, and monthly reporting. From $249/mo.',
    keywords: [
      'SEO services USA', 'local SEO United States', 'Google Business Profile management USA',
      'small business SEO', 'digital marketing agency USA', 'organic search ranking USA',
      'SEO agency', 'content marketing USA',
    ],
    pricing: {
      tagline: 'Monthly SEO retainers — no lock-in, real rankings, transparent reporting.',
      starter: {
        name: 'Starter SEO',
        subtitle: 'Get on Google\'s radar and start building authority',
        price: 299, suffix: '/mo', popular: false, cta: 'Get Started →',
        features: [
          'Technical SEO audit & fixes',
          'Google Business Profile setup & optimisation',
          'On-page optimisation (up to 10 pages)',
          'Local citation building (20+ directories)',
          '1 SEO blog post per month',
          'Keyword rank tracking (up to 15 keywords)',
          'Monthly ranking & traffic report',
          'Google Analytics 4 setup',
        ],
        tooltips: {
          'Local citation building (20+ directories)': 'Consistent business listings across Yelp, BBB, Apple Maps, and top US directories',
        },
      },
      professional: {
        name: 'Pro SEO',
        subtitle: 'Page one rankings and leads that compound every month',
        price: 549, suffix: '/mo', popular: true, cta: 'Get Started →',
        features: [
          'Everything in Starter SEO',
          'Google Business Profile active management (weekly posts, reviews)',
          'Full on-page optimisation (entire site)',
          '2 SEO blog posts per month',
          'Keyword rank tracking (up to 40 keywords)',
          'Backlink outreach & acquisition',
          'Competitor gap analysis (quarterly)',
          'Google Ads consultation (included)',
          'Monthly strategy call',
          'Priority support',
        ],
        tooltips: {
          'Google Business Profile active management (weekly posts, reviews)': 'We post, respond to reviews, and optimise your GBP every week',
          'Google Ads consultation (included)': 'Not an ad spend fee — we advise on strategy for free',
        },
      },
      business: {
        name: 'Enterprise SEO',
        subtitle: 'Full-scale SEO domination — content, links, and authority',
        price: 999, suffix: '+/mo', popular: false, cta: 'Get Started →',
        features: [
          'Everything in Pro SEO',
          '4+ SEO articles or landing pages per month',
          'Advanced technical SEO (JavaScript rendering, Core Web Vitals)',
          'Unlimited keyword tracking',
          'Digital PR & authority link building',
          'Multi-location or franchise SEO',
          'Custom SEO analytics dashboard',
          'Dedicated SEO strategist',
          'Weekly reporting & calls',
        ],
        tooltips: {
          'Digital PR & authority link building': 'We place your brand in news publications and industry sites to build real authority',
        },
      },
    },
    hero: {
      headline: "If You're Not on Page One, You Don't Exist",
      subheadline:
        "97% of people searching for a local business online never click past the first page of Google. Right now your competitors are capturing customers that should be yours. Our SEO service puts you where buyers are actually looking.",
      stat1: { value: '97%', label: 'Users never scroll past page 1' },
      stat2: { value: '320%', label: 'Avg. traffic lift within 6 months' },
      stat3: { value: '46%', label: 'Of all Google searches are local' },
      badge: '🇺🇸 Local SEO specialists for the US market',
    },
    painPoints: [
      {
        title: "Your competitors rank above you — for your own services",
        body: 'Customers searching exactly what you offer are landing on your competitor\'s site. Every day that continues is revenue walking out the door.',
      },
      {
        title: 'You\'re paying for ads but the moment you stop, leads stop',
        body: 'Paid ads work, but they\'re renting attention. SEO builds an asset — organic traffic that compounds over time and doesn\'t disappear when the budget runs dry.',
      },
      {
        title: 'Your Google Business Profile is incomplete or unmanaged',
        body: 'GBP is the #1 local ranking factor. An unclaimed, incomplete, or stale profile is costing you visibility in the Map Pack — prime real estate for local searches.',
      },
      {
        title: 'You\'re publishing content but getting zero traction',
        body: 'Random blog posts don\'t rank. SEO-driven content built around real search demand does. We research what your customers actually search, then create content that captures it.',
      },
    ],
    whatYouGet: [
      { title: 'Full Technical SEO Audit', description: 'We identify and fix every issue that\'s holding your site back — crawl errors, slow pages, broken links, duplicate content, schema gaps.', icon: '🔍' },
      { title: 'Google Business Profile Management', description: 'We fully optimize and actively manage your GBP — posts, photos, review responses, Q&A, and category optimization. Every week.', icon: '📍' },
      { title: '1–2 SEO Blog Posts Per Month', description: 'Researched, written, and published. Built around real search demand. Not generic filler — content designed to rank and convert.', icon: '✍️' },
      { title: 'On-Page Optimization', description: 'Every page of your site optimized for target keywords — titles, meta descriptions, headers, internal linking, and structured data.', icon: '📄' },
      { title: 'Monthly Performance Report', description: 'Clear, plain-English reporting on rankings, traffic, and leads. You always know exactly what\'s happening and what we\'re doing next.', icon: '📊' },
      { title: 'Local Citation Building', description: 'We build and clean up your business listings across 40+ directories — consistent NAP data that strengthens your local authority.', icon: '📋' },
    ],
    process: [
      { step: '01', title: 'SEO Baseline Audit', body: 'We audit your current rankings, technical health, backlink profile, and Google Business Profile. You get a report with clear priorities.', duration: 'Week 1' },
      { step: '02', title: 'Strategy & Keyword Map', body: 'We build a 90-day content and optimization roadmap based on what your customers actually search — not what sounds good.', duration: 'Week 2' },
      { step: '03', title: 'On-Site & GBP Optimization', body: 'All on-page fixes implemented. GBP fully built out. Technical issues resolved. Local citations cleaned up.', duration: 'Week 2–4' },
      { step: '04', title: 'Content & Link Building', body: 'Monthly content published. Local links acquired. Rankings tracked weekly. You get a report every month with clear results.', duration: 'Ongoing' },
    ],
    proof: {
      headline: 'What clients see in 90 days',
      stats: [
        { value: '320%', label: 'Avg. organic traffic increase' },
        { value: '4.2×', label: 'More Google Business Profile views' },
        { value: 'Page 1', label: 'Ranking for primary keywords' },
        { value: '60 days', label: 'First measurable ranking movement' },
      ],
      testimonial: {
        quote: "Within four months we went from nowhere on Google to ranking in the top 3 for our main service keywords. Our phone hasn't stopped ringing. The monthly report makes it easy to see exactly what's driving results.",
        author: 'Jennifer L.',
        role: 'Owner',
        company: 'Lakeside Family Dental, Ohio',
      },
    },
    faqs: [
      { question: 'How long does SEO take?', answer: 'Honest answer: meaningful ranking movement typically takes 60–90 days. Significant results — page one rankings, measurable lead increases — usually show at the 4–6 month mark. SEO is a long game, but the asset you build is permanent.' },
      { question: 'Do you guarantee first-page rankings?', answer: 'No. Anyone who guarantees specific rankings is misleading you — Google\'s algorithm is their system, not ours. What we guarantee is transparent work, proven methodology, and monthly reporting that shows exactly what\'s happening.' },
      { question: 'What makes local SEO different from regular SEO?', answer: 'Local SEO targets searches with geographic intent — "dentist near me," "HVAC repair Austin." It involves Google Business Profile optimization, local citations, and location-specific content. It\'s one of the highest-ROI activities for brick-and-mortar businesses.' },
      { question: 'Will I need to write the blog posts myself?', answer: 'No. We research, write, and publish them for you on the Professional plan. You can review before publishing if you\'d like — most clients trust us to handle it.' },
      { question: 'Can I see what keywords you\'re targeting?', answer: 'Yes — always. You get full access to the keyword strategy from day one. Monthly reports include every keyword we\'re tracking, its current position, and the movement trend.' },
    ],
    ctaHeadline: "Let's find out why your competitors rank above you",
    ctaBody: "Book a free SEO audit call. We'll pull your actual rankings, show you the gaps, and give you an honest assessment of what it'll take to move up — no fluff.",
  },

  'mobile-apps': {
    id: 'mobile-apps',
    slug: 'mobile-apps',
    title: 'Mobile App Development',
    tagline: 'From idea to App Store in weeks, not months.',
    metaTitle: 'Mobile App Development USA | iOS & Android Apps | BitWorks',
    metaDescription:
      'Professional iOS and Android app development for US businesses. React Native, MVP to enterprise. Fast delivery, full ownership. Get a quote today.',
    keywords: [
      'mobile app development USA', 'iOS app developer United States', 'Android app development USA',
      'React Native developer USA', 'app development agency', 'MVP app development USA',
      'cross platform app development', 'custom mobile app USA',
    ],
    pricing: {
      tagline: 'Fixed-scope project pricing \u2014 you know the cost before we start. No hourly surprises.',
      starter: {
        name: 'MVP Build',
        subtitle: 'Validate your idea fast with a focused, launchable app',
        price: 4999, suffix: ' one-time', popular: false, cta: 'Get a Quote \u2192',
        features: [
          'iOS & Android (React Native)',
          'Up to 5 core screens / features',
          'User authentication (email + Google sign-in)',
          'Basic push notifications',
          'App Store & Play Store submission',
          'Source code ownership (full transfer)',
          '30 days post-launch bug support',
          'Optional: $149/mo maintenance plan',
        ],
        tooltips: {
          'Optional: $149/mo maintenance plan': 'Covers OS updates, dependency patches, and minor content changes after launch',
        },
      },
      professional: {
        name: 'Full App',
        subtitle: 'A complete, polished app ready to scale',
        price: 9999, suffix: ' one-time', popular: true, cta: 'Get a Quote \u2192',
        features: [
          'Everything in MVP Build',
          'Up to 12 screens / features',
          'Multi-role user system (admin, user, vendor etc.)',
          'Stripe / Apple Pay / Google Pay integration',
          'In-app messaging or notifications',
          'Custom admin dashboard (web)',
          'Analytics & crash reporting (Mixpanel / Sentry)',
          '60 days post-launch support',
          'Figma source files included',
          'Optional: $299/mo maintenance plan',
        ],
        tooltips: {
          'Custom admin dashboard (web)': 'A web-based portal for you to manage users, content, and data',
          'Figma source files included': 'You own the full design system, not just the code',
        },
      },
      business: {
        name: 'Enterprise',
        subtitle: 'Complex systems, custom architecture, and long-term partnerships',
        price: 'Custom', suffix: '', popular: false, cta: 'Talk to Us \u2192',
        features: [
          'Everything in Full App',
          'Unlimited screens & feature complexity',
          'Custom API / microservices architecture',
          'Third-party enterprise integrations (Salesforce, SAP etc.)',
          'Dedicated project manager & QA team',
          'White-label or multi-tenant architecture',
          'Ongoing sprint-based development',
          'SLA-backed maintenance & monitoring',
        ],
        tooltips: {},
      },
    },
    hero: {
      headline: 'Build the App Your Customers Actually Want to Use',
      subheadline:
        "Most apps fail not because of bad code — but because they try to do too much, launch too late, and cost twice what was budgeted. We build lean, focused apps fast. One codebase. Both platforms. Real delivery timelines.",
      stat1: { value: '8 wks', label: 'Avg. MVP delivery time' },
      stat2: { value: '2-in-1', label: 'iOS & Android from one build' },
      stat3: { value: '100%', label: 'Code ownership from day one' },
      badge: '🇺🇸 Shipping apps for US businesses',
    },
    painPoints: [
      {
        title: 'Your idea has been "almost ready" for months',
        body: 'Scope creep, unclear requirements, and slow development cycles kill apps before they launch. We enforce scope, move fast, and get something real in users\' hands quickly.',
      },
      {
        title: 'You got a quote and it was $150k+',
        body: 'Enterprise agencies build for enterprise timelines and budgets. We build focused MVPs that do the core thing exceptionally well — at a fraction of the cost.',
      },
      {
        title: 'Your current app looks dated and users are abandoning it',
        body: 'App store ratings are brutal. A clunky UX, slow performance, or outdated design drives 1-star reviews and uninstalls. We rebuild with modern standards.',
      },
      {
        title: "You don't know what happens to your code when the project ends",
        body: 'Some agencies hold your code hostage. You own everything we build — source code, assets, accounts — from the first commit.',
      },
    ],
    whatYouGet: [
      { title: 'iOS & Android from One Codebase', description: 'React Native gives you native performance on both platforms without paying for two separate development teams.', icon: '📱' },
      { title: 'App Store & Play Store Submission', description: 'We handle the full submission process — screenshots, descriptions, review responses, and compliance requirements.', icon: '🚀' },
      { title: 'User Authentication & Profiles', description: 'Secure login with email, phone, Google, or Apple sign-in. User profiles, preferences, and account management built in.', icon: '🔐' },
      { title: 'Push Notifications', description: 'Re-engage users at the right moment. Promotional pushes, transactional alerts, or personalized nudges — fully configured.', icon: '🔔' },
      { title: 'Payments & In-App Purchases', description: 'Stripe, Apple Pay, Google Pay, and in-app subscription billing. All payment flows handled with production-grade security.', icon: '💳' },
      { title: 'Analytics & Crash Reporting', description: 'Know how users behave inside your app from day one. Crash alerts, funnel tracking, and retention data built in.', icon: '📊' },
    ],
    process: [
      { step: '01', title: 'Scope & Architecture', body: 'We define exactly what the app does — and what it doesn\'t. A tight scope is the single biggest predictor of on-time delivery.', duration: 'Week 1' },
      { step: '02', title: 'UI/UX Design', body: 'Interactive prototypes built in Figma. You experience the app before a line of code is written. Approved design = no surprises at delivery.', duration: 'Week 1–3' },
      { step: '03', title: 'Development & QA', body: 'We build in two-week sprints. You see working features throughout — not just at the end. Real devices tested throughout.', duration: 'Week 3–7' },
      { step: '04', title: 'Launch & Support', body: 'We submit to both stores, handle review cycles, and monitor for crashes post-launch. 30 days of support included on every plan.', duration: 'Week 7–8' },
    ],
    proof: {
      headline: 'Apps that ship and scale',
      stats: [
        { value: '8 wks', label: 'Avg. MVP to App Store' },
        { value: '4.7★', label: 'Avg. first-month App Store rating' },
        { value: '100%', label: 'On-time delivery rate' },
        { value: '0', label: 'Apps held for ransom post-launch' },
      ],
      testimonial: {
        quote: "We'd been quoted $200k+ by other agencies. BitWorks built exactly what we needed in 9 weeks for a fraction of that. It's been live for eight months, 4.8 stars, zero major bugs. We're now on v2.",
        author: 'David K.',
        role: 'Co-founder',
        company: 'RouteRight Logistics, Chicago',
      },
    },
    faqs: [
      { question: 'React Native vs. native development — what\'s the trade-off?', answer: 'React Native covers 95%+ of app use cases with near-native performance and half the development time. For apps requiring intense GPU work (games, AR) or deep hardware access, we\'ll tell you upfront and discuss native options.' },
      { question: 'What\'s included in an MVP?', answer: 'An MVP includes the core user journey — the thing that makes your app worth downloading — done well. No nice-to-have features that delay launch. We scope this carefully with you in week one.' },
      { question: 'Do I own the source code?', answer: 'Fully, from the first commit. We transfer everything — repositories, App Store accounts, API keys — when the project completes. Nothing is withheld.' },
      { question: 'How are revisions handled?', answer: 'Design revisions happen before development begins — changes after build start affect timelines and budget. We\'re thorough in the design phase to prevent this.' },
      { question: 'What happens after launch?', answer: 'Every plan includes 30 days of post-launch support for bugs and issues. After that, you can continue on a maintenance retainer or bring ongoing development in-house.' },
    ],
    ctaHeadline: "Let's scope your app — free, no obligation",
    ctaBody: "30-minute call. We'll look at your idea, tell you what the MVP scope should be, and give you a realistic timeline and budget. You'll leave with clarity either way.",
  },

  'ai-automation': {
    id: 'ai-automation',
    slug: 'ai-automation',
    title: 'AI & Automation',
    tagline: 'Stop doing manually what a machine can do better.',
    metaTitle: 'AI & Business Automation Services USA | BitWorks',
    metaDescription:
      'Custom AI tools, chatbots, and workflow automation for US businesses. Reduce manual work, cut response times, and scale without adding headcount. Get a quote.',
    keywords: [
      'AI automation USA', 'business automation services United States', 'AI chatbot USA',
      'workflow automation agency', 'CRM automation USA', 'AI tools for small business',
      'process automation USA', 'n8n automation agency',
    ],
    pricing: {
      tagline: 'Monthly automation retainers \u2014 we build, monitor, and optimise your workflows continuously.',
      starter: {
        name: 'Automation Starter',
        subtitle: 'Eliminate your most time-consuming manual tasks',
        price: 399, suffix: '/mo', popular: false, cta: 'Get Started \u2192',
        features: [
          'Process audit (identify top 3 automations)',
          'Up to 3 custom automation workflows',
          'CRM or email tool integration (1 connection)',
          'Basic AI chatbot (FAQ-trained, your website)',
          'Lead notification & routing automation',
          'Monthly workflow health check',
          'Email support (48hr response)',
        ],
        tooltips: {
          'Basic AI chatbot (FAQ-trained, your website)': 'Answers up to 50 preset questions automatically \u2014 great for FAQ, pricing, and booking queries',
        },
      },
      professional: {
        name: 'Automation Pro',
        subtitle: 'Full workflow automation \u2014 your business runs itself',
        price: 699, suffix: '/mo', popular: true, cta: 'Get Started \u2192',
        features: [
          'Everything in Automation Starter',
          'Up to 10 custom workflows',
          'Multi-tool integrations (CRM + billing + calendar + email)',
          'Advanced AI chatbot (contextual, lead-qualifying)',
          'Lead capture \u2192 CRM \u2192 follow-up sequence (fully automated)',
          'Appointment booking automation',
          'Custom analytics dashboard (time saved, leads captured)',
          'Priority support (24hr response)',
          'Monthly strategy & optimisation call',
        ],
        tooltips: {
          'Advanced AI chatbot (contextual, lead-qualifying)': 'Asks qualifying questions, scores leads, and routes high-value prospects to your calendar automatically',
          'Custom analytics dashboard (time saved, leads captured)': 'Real-time view of every automation\u2019s impact on your business',
        },
      },
      business: {
        name: 'AI Systems',
        subtitle: 'Custom AI infrastructure \u2014 built to your exact operations',
        price: 1299, suffix: '+/mo', popular: false, cta: 'Get Started \u2192',
        features: [
          'Everything in Automation Pro',
          'Unlimited automation workflows',
          'Custom AI model fine-tuning (your data)',
          'Enterprise tool integrations (Salesforce, SAP, ERP systems)',
          'Multi-channel AI (chat, email, SMS, voice)',
          'Dedicated automation engineer',
          'SLA-backed monitoring (99.9% uptime)',
          'Custom reporting & executive dashboards',
          'Weekly reviews & iterative builds',
        ],
        tooltips: {
          'Custom AI model fine-tuning (your data)': 'We train AI on your proprietary data for industry-specific intelligence, not just generic responses',
        },
      },
    },
    hero: {
      headline: 'Every Hour Your Team Spends on Repetitive Work Is an Hour Wasted',
      subheadline:
        "Data entry, lead follow-up, appointment reminders, invoice chasing, customer support triage — these are things a well-configured system can handle 24/7 without complaining. We build those systems.",
      stat1: { value: '20 hrs', label: 'Avg. hours saved per week' },
      stat2: { value: '24/7', label: 'Your AI works while you sleep' },
      stat3: { value: '< 4 wks', label: 'Avg. automation deployment time' },
      badge: '🇺🇸 Automating US businesses at scale',
    },
    painPoints: [
      {
        title: 'Your team is drowning in tasks a computer should handle',
        body: 'Copy-pasting between tools, manually entering leads into a CRM, sending the same follow-up emails every day — this is expensive labor doing cheap work.',
      },
      {
        title: 'Leads go cold because no one follows up fast enough',
        body: 'Studies show responding to a lead within 5 minutes vs. 30 minutes increases conversion by 21x. Automation handles the first touch instantly, every time.',
      },
      {
        title: "Your customer support team can't scale with demand",
        body: 'An AI chatbot handles 70–80% of incoming questions without human involvement — FAQs, pricing, booking, status updates. Your team handles the rest.',
      },
      {
        title: 'Your tools don\'t talk to each other, so everything is manual',
        body: 'Your CRM doesn\'t connect to your booking system. Your invoicing doesn\'t link to your accounting. We build the connections so data flows automatically.',
      },
    ],
    whatYouGet: [
      { title: 'AI Chatbot Deployment', description: 'Trained on your business — products, pricing, FAQs, policies. Answers customer questions 24/7, qualifies leads, and books appointments automatically.', icon: '🤖' },
      { title: 'Lead Capture & Follow-Up Automation', description: 'New lead comes in → CRM updated → welcome email sent → follow-up sequence triggered → calendar invite booked. Zero manual steps.', icon: '⚡' },
      { title: 'CRM & Tool Integration', description: 'We connect your existing stack — HubSpot, Salesforce, Stripe, QuickBooks, Calendly, Slack — so information flows without manual data entry.', icon: '🔗' },
      { title: 'Workflow Automation (n8n / Zapier-level)', description: 'Custom automation workflows for any repeatable process in your business. More powerful than off-the-shelf tools, built to your exact requirements.', icon: '⚙️' },
      { title: 'Advanced Analytics Dashboard', description: 'See what\'s working across every automated workflow. Response rates, conversion rates, time saved, and revenue attributed to automation.', icon: '📊' },
      { title: 'Ongoing Monitoring & Optimization', description: 'Automations break when tools update. We monitor, fix, and improve your workflows so they keep running accurately month after month.', icon: '🛡️' },
    ],
    process: [
      { step: '01', title: 'Process Audit', body: 'We map your current workflows and identify what\'s eating the most time. Most businesses have 5–10 high-impact automation opportunities hiding in plain sight.', duration: 'Week 1' },
      { step: '02', title: 'Automation Design', body: 'We build the workflow map — every trigger, action, and condition — and show you exactly how the automation will work before we build it.', duration: 'Week 1–2' },
      { step: '03', title: 'Build & Test', body: 'We build in a staging environment, test every edge case, and walk you through the system before it touches live data.', duration: 'Week 2–4' },
      { step: '04', title: 'Deploy & Train', body: 'We flip the switch, monitor the first week closely, and train your team on how to manage and tweak workflows as your business evolves.', duration: 'Week 4' },
    ],
    proof: {
      headline: 'Time reclaimed. Revenue protected.',
      stats: [
        { value: '20+ hrs', label: 'Saved per week on average' },
        { value: '< 1 min', label: 'Average lead response time' },
        { value: '78%', label: 'Of support queries handled by AI' },
        { value: '4 wks', label: 'Average automation go-live time' },
      ],
      testimonial: {
        quote: "We were manually entering leads from five different sources into our CRM every morning — it was taking 2 hours a day. BitWorks automated the whole thing in three weeks. That's 40+ hours a month back, and our response time went from hours to seconds.",
        author: 'Sarah M.',
        role: 'Operations Manager',
        company: 'Premier Property Group, Florida',
      },
    },
    faqs: [
      { question: 'What tools can you automate and integrate?', answer: 'Virtually any tool with an API — HubSpot, Salesforce, Stripe, QuickBooks, Shopify, Calendly, Gmail, Slack, Airtable, and hundreds more. We also build custom API connections for tools without native integrations.' },
      { question: 'Is this just Zapier?', answer: 'Zapier is a starting point. We build on more powerful platforms (n8n, custom webhooks, direct API integrations) that handle complex logic, error handling, and high-volume workflows that Zapier can\'t.' },
      { question: 'How do I know if my business is ready for automation?', answer: 'If your team does any task more than 3 times a week and it involves moving information between systems — you\'re ready. We do a free process audit call to identify your highest-impact opportunities.' },
      { question: 'What if an automation breaks?', answer: 'We monitor all client automations for failures and alert you immediately if something stops working. Business plan clients get same-day resolution; all others within 24 hours.' },
      { question: 'Do I need technical knowledge to manage it afterward?', answer: 'No. We build with manageability in mind and provide documentation and a walkthrough video. Most clients run their automations with zero technical involvement.' },
    ],
    ctaHeadline: 'Map your highest-value automation opportunities — free',
    ctaBody: "30 minutes. We'll look at your current workflows and tell you exactly what's automatable, what the impact would be, and what it would cost. Zero obligation.",
  },
};

/* ─────────────────────────────────────────────────────────────────
   UK SERVICE DATA — mirrors US structure with localised copy
───────────────────────────────────────────────────────────────── */

const ukServices: Record<string, GeoServiceData> = {
  'web-design': {
    id: 'web-design',
    slug: 'web-design',
    title: 'Web Design & Development',
    tagline: 'A website that earns its keep.',
    metaTitle: 'Professional Web Design Services UK | BitWorks',
    metaDescription:
      'Custom web design and development for UK businesses. WCAG compliant, conversion-optimised, and built to rank on Google UK. Plans from £199/mo. No contracts.',
    keywords: [
      'web design UK', 'custom website design United Kingdom', 'professional web developer UK',
      'small business website UK', 'WCAG compliant website', 'responsive web design UK',
      'website redesign UK', 'web design agency UK',
    ],
    pricing: {
      tagline: 'Plans start at less than £6 a day — less than your morning coffee. No contracts, ever.',
      starter: {
        name: 'Starter',
        subtitle: 'Get online fast and start getting found on Google',
        price: 199, suffix: '/mo', popular: false, cta: 'Get Started →',
        features: [
          'Custom responsive website',
          'Domain, hosting, SSL & security',
          '1 Google Workspace Email',
          'WCAG 2.1 accessibility compliant',
          '10 content updates per month',
          'Speed & Core Web Vitals optimised',
          'Basic SEO setup',
          'Basic Google Analytics',
          'Monthly uptime monitoring',
          'Basic e-commerce (up to 20 products)',
        ],
        tooltips: { '1 Google Workspace Email': 'Professional @yourdomain.com email address included' },
      },
      professional: {
        name: 'Professional',
        subtitle: 'The complete online presence — built to rank and convert',
        price: 349, suffix: '/mo', popular: true, cta: 'Get Started →',
        features: [
          'Everything in Starter',
          'Premium custom design (full brand alignment)',
          '3 Google Workspace Emails',
          'Google Business Profile setup & management',
          'On-page SEO optimisation',
          '1–2 SEO blog posts per month',
          'Unlimited content updates',
          'Booking system & CRM integration',
          'Google Analytics 4 & monthly performance report',
          'Full e-commerce (unlimited products)',
          'GDPR-compliant cookie consent & privacy setup',
          'Priority email & chat support',
        ],
        tooltips: {
          '3 Google Workspace Emails': 'Three professional @yourdomain.com email addresses',
          'Google Business Profile setup & management': 'We fully manage your GBP — posts, photos, reviews, Q&A',
          'GDPR-compliant cookie consent & privacy setup': 'Cookie banner, privacy policy, and data processing documentation included',
        },
      },
      business: {
        name: 'Business',
        subtitle: 'Your full digital team — dedicated, on demand',
        price: 599, suffix: '+/mo', popular: false, cta: 'Get Started →',
        features: [
          'Everything in Professional',
          'Custom web application development',
          '5 Google Workspace Emails',
          'Dedicated account manager',
          'Advanced SEO strategy & execution',
          'AI chatbot or lead capture automation',
          'Advanced Analytics dashboard (custom KPIs)',
          'Same-day support SLA',
          'Monthly strategy call',
          'AI-powered content editor',
        ],
        tooltips: {
          'Custom web application development': 'Portals, booking systems, client dashboards, and bespoke web apps',
        },
      },
    },
    hero: {
      headline: 'Your Website Should Be Your Best Salesperson',
      subheadline:
        'Most business websites lose customers every day — slow load times, confusing layouts, no clear next step. We strip that back and build you a site that turns visitors into enquiries and enquiries into paying customers.',
      stat1: { value: '2.1s', label: 'Avg. load time we deliver' },
      stat2: { value: '67%', label: 'Avg. conversion lift after redesign' },
      stat3: { value: '14 days', label: 'From kickoff to live' },
      badge: '🇬🇧 Serving UK businesses nationwide',
    },
    painPoints: [
      {
        title: "You're invisible on Google",
        body: "A beautiful site nobody can find is an expensive brochure. We build with SEO baked in from line one of code — not bolted on as an afterthought.",
      },
      {
        title: "Your current site looks dated — and potential clients notice",
        body: "Visitors form a judgement about your business in 0.05 seconds. An outdated design sends them straight to a competitor. We make that first impression count.",
      },
      {
        title: "It doesn't work properly on mobile",
        body: "Over 60% of UK web traffic is mobile. If your site isn't fast and friction-free on a phone, you're handing business to competitors who are.",
      },
      {
        title: "You can't make simple updates without calling a developer",
        body: "Changing your opening hours or adding a new service shouldn't require a developer. We build sites with intuitive content management included.",
      },
    ],
    whatYouGet: [
      { title: 'Custom Design — No Templates', description: 'Built from scratch around your brand. Every page designed to move visitors toward a specific action — enquiry, booking, or purchase.', icon: '✦' },
      { title: 'WCAG 2.1 Compliance', description: 'Fully accessible to users with disabilities. Meets UK equality legislation requirements and broadens your potential audience.', icon: '⚖️' },
      { title: 'Core Web Vitals Optimised', description: 'Google ranks fast sites higher in search. We obsess over performance — your site loads in under 2 seconds on mobile.', icon: '⚡' },
      { title: 'Booking & CRM Integration', description: 'Connect your calendar, CRM, or booking system so leads flow directly into your workflow without manual entry.', icon: '📅' },
      { title: 'Stripe & Klarna Ready', description: 'Accept cards, bank transfers, or Klarna BNPL. E-commerce, subscriptions, or one-off payments — all fully configured.', icon: '💳' },
      { title: 'Unlimited Content Updates', description: 'Your business changes. Your site should too. On Professional and Business plans, email us any update and we handle it.', icon: '♻️' },
    ],
    process: [
      { step: '01', title: 'Discovery Call', body: 'We spend 45 minutes understanding your business, customers, and commercial goals — not just what you want the site to look like.', duration: 'Week 1' },
      { step: '02', title: 'Design & Approval', body: 'You review a full design mockup before we write a single line of code. You approve it, then we build it.', duration: 'Week 1–2' },
      { step: '03', title: 'Development & Testing', body: 'Built on modern, fast infrastructure. Tested across every major device and browser — including mobile-first.', duration: 'Week 2–3' },
      { step: '04', title: 'Launch & Handover', body: "We handle DNS, SSL, and go-live. You get a walkthrough recording and full site access. We're available for 30 days post-launch.", duration: 'Week 3–4' },
    ],
    proof: {
      headline: 'Real results from real businesses',
      stats: [
        { value: '320%', label: 'Avg. organic traffic increase' },
        { value: '67%', label: 'More enquiry form submissions' },
        { value: '4.9★', label: 'Average client rating' },
        { value: '14 days', label: 'Average time to launch' },
      ],
      testimonial: {
        quote: "We went from almost no online presence to ranking on page one for our area within 3 months. The site looks better than anything our competitors have — and it actually generates enquiries every week.",
        author: 'Sarah T.',
        role: 'Director',
        company: 'Precision Mechanical Services, Manchester',
      },
    },
    faqs: [
      { question: 'Do I own the website after it\'s built?', answer: 'Yes, fully. The site, code, and domain are yours. Your monthly plan covers hosting, maintenance, and updates — not ownership.' },
      { question: 'What happens if I want to cancel?', answer: 'Cancel anytime, no penalty. We hand over all your files and assets within 7 business days. You won\'t lose the site you\'ve built.' },
      { question: 'Is there a setup fee?', answer: 'There\'s a one-time onboarding fee covering the initial design and build. We\'re transparent about this before you sign anything — no surprises on your first invoice.' },
      { question: 'Are you GDPR compliant?', answer: 'Yes. Every site we build includes privacy policy setup, cookie consent banners, and data processing documentation as standard.' },
      { question: 'How long until I rank on Google UK?', answer: 'The site goes live in ~14 days. SEO results typically take 60–90 days to show meaningful movement. We build with technical SEO from day one to start that clock immediately.' },
    ],
    ctaHeadline: 'Ready to stop losing business to a weak website?',
    ctaBody: 'Book a free 30-minute call. We\'ll audit your current site, identify exactly what\'s costing you enquiries, and show you what we\'d build instead.',
  },

  'seo-marketing': {
    id: 'seo-marketing',
    slug: 'seo-marketing',
    title: 'SEO & Digital Marketing',
    tagline: 'Rank higher on Google UK. Get found. Grow.',
    metaTitle: 'SEO Services for UK Businesses | Local SEO Agency | BitWorks',
    metaDescription:
      'Proven SEO and digital marketing for UK businesses. Local SEO, Google Business management, content strategy, and GDPR-compliant reporting. From £199/mo.',
    keywords: [
      'SEO services UK', 'local SEO United Kingdom', 'Google Business Profile management UK',
      'small business SEO UK', 'digital marketing agency UK', 'organic search UK',
      'SEO agency UK', 'content marketing UK',
    ],
    pricing: {
      tagline: 'Monthly SEO retainers — no lock-in, real rankings, transparent GDPR-compliant reporting.',
      starter: {
        name: 'Starter SEO',
        subtitle: 'Get on Google UK\'s radar and start building authority',
        price: 249, suffix: '/mo', popular: false, cta: 'Get Started →',
        features: [
          'Technical SEO audit & fixes',
          'Google Business Profile setup & optimisation',
          'On-page optimisation (up to 10 pages)',
          'Local citation building (20+ UK directories)',
          '1 SEO blog post per month',
          'Keyword rank tracking (up to 15 keywords)',
          'Monthly ranking & traffic report',
          'Google Analytics 4 (GDPR consent mode)',
        ],
        tooltips: {
          'Local citation building (20+ UK directories)': 'Consistent listings across Yell, Thomson Local, Apple Maps, Bing Places, and top UK directories',
          'Google Analytics 4 (GDPR consent mode)': 'Configured with UK GDPR-compliant consent mode so you collect meaningful data legally',
        },
      },
      professional: {
        name: 'Pro SEO',
        subtitle: 'Page one Google UK rankings and leads that compound',
        price: 449, suffix: '/mo', popular: true, cta: 'Get Started →',
        features: [
          'Everything in Starter SEO',
          'Google Business Profile active management (weekly posts, reviews)',
          'Full on-page optimisation (entire site)',
          '2 SEO blog posts per month',
          'Keyword rank tracking (up to 40 keywords)',
          'Backlink outreach & acquisition',
          'Competitor gap analysis (quarterly)',
          'Google Ads consultation (included)',
          'Monthly strategy call',
          'Priority support',
        ],
        tooltips: {
          'Google Business Profile active management (weekly posts, reviews)': 'We post, respond to reviews, and optimise your GBP listing every week',
          'Google Ads consultation (included)': 'Not an ad spend fee — strategy consultation is included free',
        },
      },
      business: {
        name: 'Enterprise SEO',
        subtitle: 'Full-scale UK SEO domination — content, authority, and links',
        price: 799, suffix: '+/mo', popular: false, cta: 'Get Started →',
        features: [
          'Everything in Pro SEO',
          '4+ SEO articles or landing pages per month',
          'Advanced technical SEO (JavaScript, Core Web Vitals)',
          'Unlimited keyword tracking',
          'Digital PR & authority link building (UK publications)',
          'Multi-location or franchise SEO',
          'Custom SEO analytics dashboard',
          'Dedicated SEO strategist',
          'Weekly reporting & calls',
        ],
        tooltips: {
          'Digital PR & authority link building (UK publications)': 'We place your brand in UK news outlets and industry publications to build real domain authority',
        },
      },
    },
    hero: {
      headline: "If You're Not on Page One, You Don't Exist",
      subheadline:
        "97% of people searching for a local business never go past the first page of Google UK results. Right now your competitors are capturing customers that should be yours. Our SEO service puts you where buyers are actually looking.",
      stat1: { value: '97%', label: 'Users never scroll past page 1' },
      stat2: { value: '320%', label: 'Avg. traffic lift within 6 months' },
      stat3: { value: '46%', label: 'Of all Google searches are local' },
      badge: '🇬🇧 Local SEO specialists for the UK market',
    },
    painPoints: [
      { title: 'Your competitors rank above you for your own services', body: 'Customers searching exactly what you offer are landing on a competitor\'s site. Every day that continues is revenue going elsewhere.' },
      { title: 'You\'re paying for Google Ads but the moment you stop, leads stop', body: 'Paid ads work, but they\'re renting attention. SEO builds an asset — organic traffic that compounds over time and doesn\'t dry up when the budget runs out.' },
      { title: 'Your Google Business Profile is incomplete or stale', body: 'GBP is the #1 local ranking factor. An unclaimed or incomplete profile is costing you Map Pack visibility — prime real estate for local UK searches.' },
      { title: 'You\'re publishing content but it\'s getting no traction', body: 'Random blog posts don\'t rank. SEO-driven content built around real search demand does. We research what your customers actually type into Google, then build content that captures it.' },
    ],
    whatYouGet: [
      { title: 'Full Technical SEO Audit', description: 'Every issue holding your site back identified and fixed — crawl errors, slow pages, broken links, duplicate content, and structured data gaps.', icon: '🔍' },
      { title: 'Google Business Profile Management', description: 'Fully optimised and actively managed every week — posts, photos, review responses, Q&A, and category optimisation.', icon: '📍' },
      { title: '1–2 SEO Blog Posts Per Month', description: 'Researched, written, and published by us. Built around real UK search demand. Content designed to rank and convert — not just fill space.', icon: '✍️' },
      { title: 'On-Page Optimisation', description: 'Every page of your site optimised for target keywords — titles, meta descriptions, headers, internal linking, and structured data.', icon: '📄' },
      { title: 'Monthly Performance Report', description: 'Clear, plain-English reporting on rankings, traffic, and leads. You always know what\'s happening and what\'s coming next.', icon: '📊' },
      { title: 'Local Citation Building', description: 'We build and clean up your business listings across 40+ UK directories — consistent NAP data that strengthens your local authority.', icon: '📋' },
    ],
    process: [
      { step: '01', title: 'SEO Baseline Audit', body: 'We audit your current rankings, technical health, backlink profile, and Google Business Profile. You get a clear report with prioritised actions.', duration: 'Week 1' },
      { step: '02', title: 'Strategy & Keyword Map', body: 'We build a 90-day content and optimisation roadmap around what your UK customers actually search — not what sounds impressive.', duration: 'Week 2' },
      { step: '03', title: 'On-Site & GBP Optimisation', body: 'All on-page fixes applied. GBP fully built out. Technical issues resolved. UK citations cleaned and built.', duration: 'Week 2–4' },
      { step: '04', title: 'Content & Link Building', body: 'Monthly content published. Relevant links acquired. Rankings tracked weekly. Monthly report delivered with clear results.', duration: 'Ongoing' },
    ],
    proof: {
      headline: 'What clients see in 90 days',
      stats: [
        { value: '320%', label: 'Avg. organic traffic increase' },
        { value: '4.2×', label: 'More Google Business Profile views' },
        { value: 'Page 1', label: 'Ranking for primary keywords' },
        { value: '60 days', label: 'First measurable ranking movement' },
      ],
      testimonial: {
        quote: "Within four months we went from nowhere on Google to top 3 for our main service keywords. Our phone is busier than it's ever been. The monthly report makes it completely clear what's working.",
        author: 'James H.',
        role: 'Owner',
        company: 'Bright Smile Dental Practice, Bristol',
      },
    },
    faqs: [
      { question: 'How long does SEO take?', answer: 'Honest answer: meaningful ranking movement typically takes 60–90 days. Significant results — page one rankings, measurable lead increases — usually show at 4–6 months. SEO is a long game, but the asset you build is permanent.' },
      { question: 'Do you guarantee first-page rankings?', answer: 'No. Anyone who guarantees specific rankings is misleading you — Google\'s algorithm is their system, not ours. We guarantee transparent work, proven methodology, and monthly reporting that shows exactly what\'s happening.' },
      { question: 'Will I have to write the blog posts myself?', answer: 'No. We research, write, and publish them. You can review before publishing if you prefer — most clients trust us to handle it.' },
      { question: 'Is your reporting GDPR compliant?', answer: 'Yes. All analytics and reporting we set up uses GDPR-compliant configurations. We include Google Analytics 4 setup with proper consent mode as standard.' },
      { question: 'Can I see what keywords you\'re targeting?', answer: 'Yes — always. You get full access to the keyword strategy from day one. Monthly reports include every keyword we\'re tracking, its current position, and the direction it\'s moving.' },
    ],
    ctaHeadline: "Let's find out why your competitors outrank you",
    ctaBody: "Book a free SEO audit call. We'll pull your actual Google rankings, show you the gaps, and give you an honest assessment of what it\'ll take to move up.",
  },

  'mobile-apps': {
    id: 'mobile-apps',
    slug: 'mobile-apps',
    title: 'Mobile App Development',
    tagline: 'From idea to App Store — without the enterprise price tag.',
    metaTitle: 'Mobile App Development UK | iOS & Android Apps | BitWorks',
    metaDescription:
      'Professional iOS and Android app development for UK businesses. React Native, MVP to enterprise. Fast delivery, full code ownership. Get a quote today.',
    keywords: [
      'mobile app development UK', 'iOS app developer United Kingdom', 'Android app development UK',
      'React Native developer UK', 'app development agency UK', 'MVP app development UK',
      'cross platform app UK', 'custom mobile app UK',
    ],
    pricing: {
      tagline: 'Fixed-scope project pricing — you know the full cost before we start. No hourly rates.',
      starter: {
        name: 'MVP Build',
        subtitle: 'Validate your idea with a focused, launchable app',
        price: 3999, suffix: ' one-time', popular: false, cta: 'Get a Quote →',
        features: [
          'iOS & Android (React Native)',
          'Up to 5 core screens / features',
          'User authentication (email + Google sign-in)',
          'Basic push notifications',
          'App Store & Play Store submission',
          'Source code ownership (full transfer)',
          '30 days post-launch bug support',
          'Optional: £119/mo maintenance plan',
        ],
        tooltips: {
          'Optional: £119/mo maintenance plan': 'Covers OS compatibility updates, dependency patches, and minor content changes',
        },
      },
      professional: {
        name: 'Full App',
        subtitle: 'A complete, polished app ready to acquire and retain users',
        price: 7999, suffix: ' one-time', popular: true, cta: 'Get a Quote →',
        features: [
          'Everything in MVP Build',
          'Up to 12 screens / features',
          'Multi-role user system (admin, user, vendor etc.)',
          'Stripe / Apple Pay / Google Pay / Open Banking',
          'In-app messaging or notifications',
          'Custom admin dashboard (web)',
          'Analytics & crash reporting (Mixpanel / Sentry)',
          '60 days post-launch support',
          'Figma source files included',
          'Optional: £249/mo maintenance plan',
        ],
        tooltips: {
          'Stripe / Apple Pay / Google Pay / Open Banking': 'Full UK payment stack including Open Banking for bank-to-bank transfers',
          'Figma source files included': 'You own the full design system, not just the code',
        },
      },
      business: {
        name: 'Enterprise',
        subtitle: 'Complex platforms, custom architecture, long-term partnerships',
        price: 'Custom', suffix: '', popular: false, cta: 'Talk to Us →',
        features: [
          'Everything in Full App',
          'Unlimited screens & feature complexity',
          'Custom API / microservices architecture',
          'Enterprise integrations (Salesforce, SAP, legacy systems)',
          'Dedicated project manager & QA engineer',
          'White-label or multi-tenant architecture',
          'Ongoing sprint-based development',
          'SLA-backed maintenance & monitoring',
        ],
        tooltips: {},
      },
    },
    hero: {
      headline: 'Build the App Your Customers Actually Want to Use',
      subheadline:
        "Most apps fail not because of bad code — but because they launch too late, cost twice the budget, and try to do everything at once. We build lean, focused apps fast. One codebase. Both platforms. Real delivery timelines.",
      stat1: { value: '8 wks', label: 'Avg. MVP delivery time' },
      stat2: { value: '2-in-1', label: 'iOS & Android from one build' },
      stat3: { value: '100%', label: 'Code ownership from day one' },
      badge: '🇬🇧 Shipping apps for UK businesses',
    },
    painPoints: [
      { title: 'Your idea has been "almost ready" for months', body: 'Scope creep, unclear requirements, and slow cycles kill apps before they launch. We enforce scope, move fast, and get something real into users\' hands quickly.' },
      { title: 'You got a quote and it was six figures', body: 'Enterprise agencies build for enterprise timelines. We build focused MVPs that do the core thing exceptionally well — at a price that makes commercial sense.' },
      { title: 'Your current app looks dated and users are abandoning it', body: 'App Store ratings are unforgiving. A clunky UX, slow performance, or outdated design drives 1-star reviews. We rebuild with modern standards.' },
      { title: "You don't know what happens to your code when the project ends", body: 'Some agencies retain your code as leverage. You own everything we build — source code, assets, accounts — from the first commit.' },
    ],
    whatYouGet: [
      { title: 'iOS & Android from One Codebase', description: 'React Native delivers native performance on both platforms without two development teams and two budgets.', icon: '📱' },
      { title: 'App Store & Play Store Submission', description: 'We handle the full submission process — screenshots, descriptions, review cycles, and compliance requirements.', icon: '🚀' },
      { title: 'User Authentication & Profiles', description: 'Secure login with email, phone, Google, or Apple sign-in. User profiles, preferences, and account management built in.', icon: '🔐' },
      { title: 'Push Notifications', description: 'Re-engage users at the right moment. Promotional, transactional, or personalised push notifications fully configured.', icon: '🔔' },
      { title: 'Payments & In-App Purchases', description: 'Stripe, Apple Pay, Google Pay, Open Banking, and in-app subscription billing — all handled with production-grade security.', icon: '💳' },
      { title: 'Analytics & Crash Reporting', description: 'Know exactly how users behave inside your app from day one. Funnel tracking, retention data, and crash alerts built in.', icon: '📊' },
    ],
    process: [
      { step: '01', title: 'Scope & Architecture', body: 'We define exactly what the app does — and what it doesn\'t. A tight, agreed scope is the single biggest predictor of on-time delivery.', duration: 'Week 1' },
      { step: '02', title: 'UI/UX Design', body: 'Interactive prototypes in Figma. You experience the app before we write a line of code. Agreed design means no surprises at delivery.', duration: 'Week 1–3' },
      { step: '03', title: 'Development & QA', body: 'Two-week development sprints. You see working features throughout — not just at the end. Tested on real devices throughout.', duration: 'Week 3–7' },
      { step: '04', title: 'Launch & Support', body: 'We submit to both stores, handle review cycles, and monitor for crashes post-launch. 30 days support included on every plan.', duration: 'Week 7–8' },
    ],
    proof: {
      headline: 'Apps that ship on time and scale',
      stats: [
        { value: '8 wks', label: 'Avg. MVP to App Store' },
        { value: '4.7★', label: 'Avg. first-month App Store rating' },
        { value: '100%', label: 'On-time delivery rate' },
        { value: '0', label: 'Clients left without their source code' },
      ],
      testimonial: {
        quote: "We'd been quoted over £180k by London agencies. BitWorks built exactly what we needed in 9 weeks, it's been live for 8 months, 4.8 stars, and we're already planning v2 with them.",
        author: 'Daniel F.',
        role: 'Co-founder',
        company: 'ShiftReady Staffing, London',
      },
    },
    faqs: [
      { question: 'React Native vs native — what\'s the trade-off?', answer: 'React Native covers 95%+ of app use cases with near-native performance and roughly half the development time. For apps needing intense GPU processing or deep hardware access, we\'ll tell you upfront and discuss native options.' },
      { question: 'Do I own the source code?', answer: 'Fully, from the first commit. We transfer everything — repositories, App Store accounts, API keys — when the project completes.' },
      { question: 'What\'s included in an MVP?', answer: 'The core user journey — the thing that makes your app worth downloading — done well. No nice-to-have features that delay launch. We scope this carefully in week one.' },
      { question: 'How are revisions handled?', answer: 'Design revisions happen before development begins. Changes after build starts affect timelines and budget. We\'re thorough in the design phase precisely to prevent this.' },
      { question: 'What happens after launch?', answer: 'Every plan includes 30 days post-launch support for bugs and issues. After that, you can continue on a maintenance retainer or take development in-house.' },
    ],
    ctaHeadline: "Let's scope your app — free, no obligation",
    ctaBody: "30-minute call. We'll look at your idea, tell you what the MVP scope should be, and give you a realistic timeline and budget. You'll leave with clarity either way.",
  },

  'ai-automation': {
    id: 'ai-automation',
    slug: 'ai-automation',
    title: 'AI & Automation',
    tagline: 'Stop doing manually what a machine can do better.',
    metaTitle: 'AI & Business Automation Services UK | BitWorks',
    metaDescription:
      'Custom AI tools, chatbots, and workflow automation for UK businesses. GDPR compliant. Reduce manual work, cut response times, and scale without adding headcount.',
    keywords: [
      'AI automation UK', 'business automation services UK', 'AI chatbot UK',
      'workflow automation agency UK', 'CRM automation UK', 'AI tools for small business UK',
      'process automation UK', 'GDPR compliant automation',
    ],
    pricing: {
      tagline: 'Monthly automation retainers — GDPR compliant, continuously monitored, always improving.',
      starter: {
        name: 'Automation Starter',
        subtitle: 'Eliminate your most time-consuming manual tasks',
        price: 329, suffix: '/mo', popular: false, cta: 'Get Started →',
        features: [
          'Process audit (identify top 3 automations)',
          'Up to 3 custom automation workflows',
          'CRM or email tool integration (1 connection)',
          'Basic AI chatbot (FAQ-trained, your website)',
          'Lead notification & routing automation',
          'GDPR-compliant data handling throughout',
          'Monthly workflow health check',
          'Email support (48hr response)',
        ],
        tooltips: {
          'GDPR-compliant data handling throughout': 'All workflows handle personal data lawfully — minimisation, lawful basis, and consent documented',
          'Basic AI chatbot (FAQ-trained, your website)': 'Answers up to 50 preset questions automatically — great for FAQ, pricing, and booking queries',
        },
      },
      professional: {
        name: 'Automation Pro',
        subtitle: 'Full workflow automation — your business operates itself',
        price: 569, suffix: '/mo', popular: true, cta: 'Get Started →',
        features: [
          'Everything in Automation Starter',
          'Up to 10 custom workflows',
          'Multi-tool integrations (CRM + billing + calendar + email)',
          'Advanced AI chatbot (contextual, lead-qualifying)',
          'Lead capture → CRM → follow-up sequence (fully automated)',
          'Appointment booking automation',
          'Custom analytics dashboard',
          'GDPR data subject request handling',
          'Priority support (24hr response)',
          'Monthly strategy & optimisation call',
        ],
        tooltips: {
          'GDPR data subject request handling': 'Automated workflows for access requests, erasure requests, and consent withdrawal',
          'Advanced AI chatbot (contextual, lead-qualifying)': 'Asks qualifying questions, scores leads, and routes high-value prospects to your calendar',
        },
      },
      business: {
        name: 'AI Systems',
        subtitle: 'Custom AI infrastructure — built to your exact UK operations',
        price: 1049, suffix: '+/mo', popular: false, cta: 'Get Started →',
        features: [
          'Everything in Automation Pro',
          'Unlimited automation workflows',
          'Custom AI model fine-tuning (your data)',
          'Enterprise integrations (Salesforce, Xero, ERP systems)',
          'Multi-channel AI (chat, email, SMS)',
          'Dedicated automation engineer',
          'SLA-backed monitoring (99.9% uptime)',
          'Full GDPR compliance documentation & DPA',
          'Custom reporting & executive dashboards',
          'Weekly reviews & iterative builds',
        ],
        tooltips: {
          'Full GDPR compliance documentation & DPA': 'We provide a Data Processing Agreement and all required documentation for ICO compliance',
        },
      },
    },
    hero: {
      headline: 'Every Hour Your Team Spends on Repetitive Work Is an Hour Wasted',
      subheadline:
        "Data entry, lead follow-up, appointment reminders, invoice chasing, customer support triage — these are things a well-built system handles 24/7 without error. We build those systems. GDPR compliant from the ground up.",
      stat1: { value: '20 hrs', label: 'Avg. hours saved per week' },
      stat2: { value: '24/7', label: 'Your AI works while you sleep' },
      stat3: { value: '< 4 wks', label: 'Avg. automation deployment' },
      badge: '🇬🇧 Automating UK businesses — GDPR compliant',
    },
    painPoints: [
      { title: 'Your team is handling tasks a system should do automatically', body: 'Copy-pasting between tools, manually entering leads into a CRM, sending the same follow-up every day — this is expensive labour doing cheap work.' },
      { title: 'Leads go cold because no one follows up fast enough', body: 'Responding to a lead within 5 minutes vs. 30 minutes increases conversion dramatically. Automation handles the first touch instantly, every time, 24/7.' },
      { title: "Your customer support team can't scale with demand", body: 'A well-trained AI chatbot handles 70–80% of incoming questions without human involvement — pricing, FAQs, booking, status. Your team handles the complex cases.' },
      { title: "Your tools don't connect, so everything is manual", body: 'Your CRM doesn\'t talk to your booking system. Your invoicing doesn\'t link to your accounts. We build the integrations so data flows without anyone touching it.' },
    ],
    whatYouGet: [
      { title: 'AI Chatbot Deployment', description: 'Trained on your business — products, pricing, FAQs, policies. Answers questions 24/7, qualifies leads, and books appointments. GDPR compliant by design.', icon: '🤖' },
      { title: 'Lead Capture & Follow-Up Automation', description: 'New lead → CRM updated → welcome email sent → follow-up sequence triggered → meeting booked. Zero manual steps.', icon: '⚡' },
      { title: 'CRM & Tool Integration', description: 'We connect your existing stack — HubSpot, Salesforce, Stripe, Xero, Calendly, Slack — so information flows without manual data entry.', icon: '🔗' },
      { title: 'Workflow Automation', description: 'Custom automation for any repeatable process. More powerful than off-the-shelf tools, built to your exact requirements.', icon: '⚙️' },
      { title: 'Advanced Analytics Dashboard', description: 'Visibility across every automated workflow — response rates, conversion rates, time saved, and revenue attributed to automation.', icon: '📊' },
      { title: 'GDPR-Compliant Data Handling', description: 'Every automation we build handles personal data in accordance with UK GDPR. Data minimisation, processing records, and consent management built in.', icon: '🛡️' },
    ],
    process: [
      { step: '01', title: 'Process Audit', body: 'We map your current workflows and find what\'s consuming the most time. Most businesses have 5–10 high-impact automation opportunities hiding in plain sight.', duration: 'Week 1' },
      { step: '02', title: 'Automation Design', body: 'We build the workflow map — every trigger, action, and condition — and walk you through exactly how it works before we build it.', duration: 'Week 1–2' },
      { step: '03', title: 'Build & Test', body: 'Built in a staging environment, tested against every edge case, and demonstrated to you before it touches live data.', duration: 'Week 2–4' },
      { step: '04', title: 'Deploy & Train', body: 'We go live, monitor the first week closely, and train your team on managing and adjusting workflows as the business evolves.', duration: 'Week 4' },
    ],
    proof: {
      headline: 'Time reclaimed. Revenue protected.',
      stats: [
        { value: '20+ hrs', label: 'Saved per week on average' },
        { value: '< 1 min', label: 'Average lead response time' },
        { value: '78%', label: 'Of support queries handled by AI' },
        { value: '4 wks', label: 'Average automation go-live time' },
      ],
      testimonial: {
        quote: "We were manually entering leads from four different sources every morning — two hours a day. BitWorks automated the whole thing in under three weeks. That's 40+ hours a month back, and our response time went from hours to seconds.",
        author: 'Emma R.',
        role: 'Operations Director',
        company: 'Clearview Property Management, Birmingham',
      },
    },
    faqs: [
      { question: 'Is your automation GDPR compliant?', answer: 'Yes, by design. Every automation we build handles personal data in line with UK GDPR — data minimisation, lawful basis documentation, consent management, and right-to-erasure workflows included where relevant.' },
      { question: 'What tools can you integrate?', answer: 'Any tool with an API — HubSpot, Salesforce, Stripe, Xero, QuickBooks, Calendly, Gmail, Slack, Airtable, and hundreds more. We also build custom API connections for tools without native integrations.' },
      { question: 'Is this just Zapier?', answer: 'Zapier is a starting point. We build on more powerful platforms (n8n, custom webhooks, direct API integrations) that handle complex logic, error handling, and high-volume workflows that Zapier can\'t.' },
      { question: 'What if an automation breaks?', answer: 'We monitor all client automations for failures. Business plan clients get same-day resolution; all others within 24 hours. You\'re never left with a broken workflow and no support.' },
      { question: 'Do I need to be technical to manage it?', answer: 'No. We build with manageability in mind and provide documentation and a walkthrough recording. Most clients run their automations with zero technical involvement.' },
    ],
    ctaHeadline: 'Map your highest-value automation opportunities — free',
    ctaBody: "30 minutes. We'll look at your current workflows, tell you exactly what\'s automatable, what the impact would be, and what it would cost. Zero obligation.",
  },
};

export function getGeoService(region: GeoRegion, serviceSlug: string): GeoServiceData | null {
  const map = region === 'us' ? usServices : ukServices;
  return map[serviceSlug] ?? null;
}

export function getAllGeoServiceSlugs(): string[] {
  return ['web-design', 'seo-marketing', 'mobile-apps', 'ai-automation'];
}
