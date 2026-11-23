// lib/blog-seo.ts
import { getOgImageUrl } from './og-images';

export interface ContextualCTA {
  badge: string;
  subBadge: string;
  title: string;
  description: string;
  pitchHighlights: string[];
  primaryButtonText: string;
  primaryButtonHref: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  whatsappMessage: string;
  marketType: 'kenya' | 'global' | 'both';
  sidebarBadge: string;
  sidebarHeadline: string;
  sidebarBody: string;
  sidebarButtonText: string;
  sidebarButtonHref: string;
}

export interface ResolvedBlogCTA {
  inArticle: ContextualCTA;
  finalCta: {
    badge: string;
    headline: string;
    description: string;
    buttonText: string;
    buttonHref: string;
    whatsappText: string;
    whatsappUrl: string;
  };
}

/**
 * Maps a blog article's slug and category to a commercially-calibrated
 * high-converting in-article pitch, sidebar card, and bottom conversion CTA.
 */
export function resolveBlogCTA(category: string, slug?: string, market?: string[]): ResolvedBlogCTA {
  const isKenyan = market
    ? market.some((m) => m.toLowerCase().includes('kenya') || m.toLowerCase().includes('east africa')) &&
      !market.some((m) => m.toLowerCase() === 'global')
    : false;

  const normalizedCategory = (category || '').toLowerCase();
  const normalizedSlug = (slug || '').toLowerCase();

  let cta: ContextualCTA;

  // 1. SACCO Management Software
  if (
    normalizedSlug.includes('sacco') ||
    normalizedCategory.includes('financial systems')
  ) {
    cta = {
      badge: 'SACCO Digital Core Platform',
      subBadge: 'SASRA Compliant • Proven on Penta-O SACCO',
      title: 'Modernize Your SACCO with Real-Time Member Self-Service',
      description:
        'Empower your members with instant savings balance inquiries, mobile loan applications, and automated M-Pesa dividend deposits. BitWorks delivers bank-grade SACCO management systems with 4-tier role-based security and immutable audit trails.',
      pitchHighlights: [
        'Instant M-Pesa C2B savings & automated B2C loan payouts',
        '24/7 self-service member portal & downloadable statements',
        'Full compliance with SASRA regulatory and financial reporting standards',
      ],
      primaryButtonText: 'Request SACCO System Demo →',
      primaryButtonHref: '/services/custom-software-development',
      secondaryButtonText: 'View Case Study',
      secondaryButtonHref: '/portfolio',
      whatsappMessage: 'Hello BitWorks, we would like a demonstration of your SACCO management software solutions.',
      marketType: 'kenya',
      sidebarBadge: 'SACCO Platform',
      sidebarHeadline: 'Modernize Your SACCO',
      sidebarBody: 'Give members 24/7 mobile access to statements, loans, and M-Pesa savings with SASRA-compliant cloud security.',
      sidebarButtonText: 'Book Live SACCO Demo →',
      sidebarButtonHref: '/services/custom-software-development',
    };
  }
  // 2. Google Business Profile & Local SEO
  else if (
    normalizedSlug.includes('google-business') ||
    normalizedSlug.includes('local-seo') ||
    normalizedCategory.includes('local seo') ||
    normalizedCategory.includes('marketing')
  ) {
    cta = {
      badge: 'Free Local SEO & Maps Audit',
      subBadge: 'Nairobi & Kenya Local Visibility',
      title: 'Losing Local Customers to Competitors on Google Maps?',
      description:
        'When customers search for your services in Kenya, who do they find first—you or your competitors? BitWorks audits your Google Business Profile, fixes category & verification issues, and builds high-ranking local landing pages that turn searchers into phone calls and paying clients.',
      pitchHighlights: [
        'Free 30-minute competitor ranking & keyword gap report',
        'Google Business Profile verification & address health audit',
        'Fast-loading local service pages built to convert mobile traffic',
      ],
      primaryButtonText: 'Claim Free Local SEO Audit →',
      primaryButtonHref: '/services/seo-optimization',
      secondaryButtonText: 'Explore SEO Services',
      secondaryButtonHref: '/services/seo-optimization',
      whatsappMessage: 'Hello BitWorks, I want to claim a free Local SEO & Google Business Profile audit for my business.',
      marketType: 'kenya',
      sidebarBadge: 'Local SEO Audit',
      sidebarHeadline: 'Rank #1 in Local Searches',
      sidebarBody: 'Stop losing high-intent calls to nearby competitors. Get an actionable local SEO audit and Google Maps ranking blueprint.',
      sidebarButtonText: 'Claim Free Local Audit →',
      sidebarButtonHref: '/services/seo-optimization',
    };
  }
  // 3. Hotel Website Design & Direct Bookings
  else if (
    normalizedSlug.includes('hotel') ||
    normalizedCategory.includes('hospitality')
  ) {
    cta = {
      badge: 'Hospitality Direct Booking Engine',
      subBadge: 'Cut 15–25% OTA Commissions',
      title: 'Stop Paying 20% Commissions to Booking.com & OTAs',
      description:
        'Turn your property website into your #1 revenue generator. BitWorks designs immersive hotel, resort, and safari lodge websites with instant direct booking engines, live room availability calendars, and direct M-Pesa/card deposit processing.',
      pitchHighlights: [
        'Commission-free direct room booking & reservation engine',
        'Instant M-Pesa STK push & international credit card processing',
        'Two-way PMS & OTA channel synchronisation (zero double-bookings)',
      ],
      primaryButtonText: 'Request Hotel Website Proposal →',
      primaryButtonHref: '/website-design/hotels',
      secondaryButtonText: 'Explore Hospitality Work',
      secondaryButtonHref: '/website-design/hotels',
      whatsappMessage: 'Hello BitWorks, I need a direct booking hotel website with M-Pesa integration for our property.',
      marketType: 'kenya',
      sidebarBadge: 'Hotel Booking Engine',
      sidebarHeadline: 'Cut OTA Commissions',
      sidebarBody: 'Own your guest relationships. Build a direct booking hotel website with instant M-Pesa deposits and zero third-party commissions.',
      sidebarButtonText: 'Get Hotel Proposal →',
      sidebarButtonHref: '/website-design/hotels',
    };
  }
  // 4. E-commerce Website Kenya & M-Pesa
  else if (
    normalizedSlug.includes('ecommerce') ||
    normalizedSlug.includes('e-commerce') ||
    normalizedCategory.includes('e-commerce') ||
    normalizedCategory.includes('retail')
  ) {
    cta = {
      badge: 'E-Commerce Growth Platform',
      subBadge: 'Automated M-Pesa Checkout & Stock Sync',
      title: 'Turn Social Media Browsers into Automated Online Sales',
      description:
        'Tired of chasing customers in WhatsApp DMs and matching M-Pesa screenshots manually? BitWorks builds lightning-fast online stores with instant STK Push checkout, courier delivery calculations, and automated order notifications.',
      pitchHighlights: [
        'Instant M-Pesa STK push & card checkout (< 10 seconds)',
        'Automated SMS/WhatsApp receipt & delivery tracking updates',
        'Real-time inventory sync & courier delivery calculation',
      ],
      primaryButtonText: 'Get E-Commerce Proposal →',
      primaryButtonHref: '/website-design',
      secondaryButtonText: 'Contact Sales',
      secondaryButtonHref: '/contact',
      whatsappMessage: 'Hello BitWorks, I want to build an e-commerce website with automated M-Pesa checkout for my retail business.',
      marketType: 'kenya',
      sidebarBadge: 'E-Commerce Store',
      sidebarHeadline: 'Automate Online Sales',
      sidebarBody: 'Stop manually verifying M-Pesa payments. Build an online store that processes orders, payments, and delivery 24/7.',
      sidebarButtonText: 'Get Online Store Quote →',
      sidebarButtonHref: '/website-design',
    };
  }
  // 5. M-Pesa Daraja API Integration
  else if (
    normalizedSlug.includes('m-pesa') ||
    normalizedSlug.includes('daraja') ||
    normalizedCategory.includes('fintech') ||
    normalizedCategory.includes('integrations')
  ) {
    cta = {
      badge: 'M-Pesa Daraja Integration',
      subBadge: 'Zero-Downtime Payment Infrastructure',
      title: 'Stop Losing Revenue to Failed M-Pesa Callbacks & Dropped Webhooks',
      description:
        'A broken payment gateway destroys customer trust. BitWorks engineers production-grade Daraja integrations with automated retry queues, instant ledger reconciliation, Paybill/Till automation, and real-time failure alerts.',
      pitchHighlights: [
        'Fault-tolerant asynchronous webhook architecture with automatic retries',
        '100% automated ledger reconciliation (zero orphan transactions)',
        'STK Push, C2B, B2C, and B2B production certification with Safaricom',
      ],
      primaryButtonText: 'Discuss M-Pesa Integration →',
      primaryButtonHref: '/services/automation-integration',
      secondaryButtonText: 'Daraja Error Decoder',
      secondaryButtonHref: '/tools/daraja-error-decoder',
      whatsappMessage: 'Hello BitWorks, we need an engineer to review and build our M-Pesa Daraja payment integration.',
      marketType: 'kenya',
      sidebarBadge: 'Daraja M-Pesa Rails',
      sidebarHeadline: 'Fix M-Pesa Payment Failures',
      sidebarBody: 'Eliminate callback timeouts and dropped webhooks with a certified production Daraja integration architecture.',
      sidebarButtonText: 'Book Payment Review →',
      sidebarButtonHref: '/services/automation-integration',
    };
  }
  // 6. Website Design Cost & Development
  else if (
    normalizedSlug.includes('website-design-cost') ||
    normalizedSlug.includes('website-cost') ||
    normalizedCategory.includes('web development')
  ) {
    cta = {
      badge: 'Fixed-Price Website Quotation',
      subBadge: 'KES 25,000 – KES 250,000+ Transparent Scope',
      title: 'Need a Website That Actually Brings in Paying Customers?',
      description:
        'Stop losing clients to competitors with faster, cleaner websites. BitWorks builds custom, sub-second business websites and web portals designed around your business goals—complete with integrated M-Pesa, WhatsApp lead capture, and top-tier Google SEO.',
      pitchHighlights: [
        'Itemised quotation and feature breakdown delivered in 24 hours',
        'Sub-second loading speed with Next.js, Cloudflare, and mobile-first UX',
        'Automated M-Pesa checkout, contact forms, and WhatsApp lead capture',
      ],
      primaryButtonText: 'Get an Itemised Website Quote →',
      primaryButtonHref: '/website-design',
      secondaryButtonText: 'View Client Work',
      secondaryButtonHref: '/portfolio',
      whatsappMessage: 'Hello BitWorks, I need an itemised quotation for a new business website.',
      marketType: 'kenya',
      sidebarBadge: 'Website Quotation',
      sidebarHeadline: 'Need a High-Converting Website?',
      sidebarBody: 'From corporate websites to custom web portals, we build mobile-first platforms designed to turn Google searchers into paying clients.',
      sidebarButtonText: 'Request Website Quote →',
      sidebarButtonHref: '/website-design',
    };
  }
  // 7. Business Intelligence & Dashboards
  else if (
    normalizedSlug.includes('dashboard') ||
    normalizedSlug.includes('intelligence') ||
    normalizedCategory.includes('analytics')
  ) {
    cta = {
      badge: 'Executive BI & Data Analytics',
      subBadge: 'Power BI • Custom Web Dashboards',
      title: 'Drowning in Disconnected Excel Files and Outdated Reports?',
      description:
        'Stop waiting until month-end to know your business numbers. BitWorks consolidates your sales, financial, inventory, and operational data into automated, real-time Power BI or custom React dashboards with automated KPI threshold alerts.',
      pitchHighlights: [
        'Automated data ingestion from SQL, ERP, CRM, and Google Sheets',
        'Interactive executive dashboards with sub-second query performance',
        'Automated daily Slack/Email performance digests for your executive team',
      ],
      primaryButtonText: 'Request BI Dashboard Estimate →',
      primaryButtonHref: '/services/data-analytics-ai',
      secondaryButtonText: 'Explore Data & AI',
      secondaryButtonHref: '/services/data-analytics-ai',
      whatsappMessage: 'Hello BitWorks, we want to consolidate our business data into an automated executive BI dashboard.',
      marketType: 'both',
      sidebarBadge: 'Business Intelligence',
      sidebarHeadline: 'Consolidate Business Data',
      sidebarBody: 'Turn messy spreadsheets into real-time interactive executive dashboards with automated KPI alerts and data pipelines.',
      sidebarButtonText: 'Request Dashboard Demo →',
      sidebarButtonHref: '/services/data-analytics-ai',
    };
  }
  // 8. AI Chatbot vs AI Agent
  else if (
    normalizedSlug.includes('chatbot') ||
    normalizedSlug.includes('agent') ||
    normalizedCategory === 'ai & automation'
  ) {
    cta = {
      badge: 'Enterprise AI Implementation',
      subBadge: 'Autonomous Agents & Knowledge Chatbots',
      title: 'Deploy AI That Actually Executes Work, Not Just Chat',
      description:
        'Move beyond generic OpenAI wrappers. BitWorks builds secure autonomous AI agents connected to your internal databases, ticketing systems, and APIs to resolve customer inquiries, qualify leads, and trigger actions 24/7 with human-in-the-loop oversight.',
      pitchHighlights: [
        'Private RAG pipeline connected securely to your internal company documents',
        'Action-taking agents that update CRMs and trigger business APIs',
        'Enterprise data privacy safeguards with zero training on your proprietary data',
      ],
      primaryButtonText: 'Schedule AI Feasibility Consultation →',
      primaryButtonHref: '/services/automation-integration',
      secondaryButtonText: 'Explore AI Services',
      secondaryButtonHref: '/services/data-analytics-ai',
      whatsappMessage: 'Hello BitWorks, I want to discuss deploying a custom AI agent or knowledge chatbot for our enterprise.',
      marketType: 'both',
      sidebarBadge: 'Enterprise AI Agents',
      sidebarHeadline: 'Deploy Autonomous AI',
      sidebarBody: 'Upgrade from basic chatbots to intelligent agents that resolve tickets, qualify leads, and trigger real database workflows.',
      sidebarButtonText: 'Schedule AI Scoping Call →',
      sidebarButtonHref: '/services/automation-integration',
    };
  }
  // 8. Business Process Automation for SMEs
  else if (
    normalizedSlug.includes('automation') ||
    normalizedSlug.includes('process') ||
    normalizedCategory.includes('automation') ||
    normalizedCategory.includes('workflow')
  ) {
    cta = {
      badge: 'Business Process Automation',
      subBadge: 'Save 15–20 Staff Hours Every Week',
      title: 'Cut Repetitive Manual Work and Slash Operating Costs',
      description:
        'If your team spends hours copying data between spreadsheets, issuing invoices manually, or chasing approvals, you are bleeding profit. BitWorks connects your CRM, ERP, accounting, and communication tools into autonomous, error-free workflows.',
      pitchHighlights: [
        'Free 30-minute operational workflow audit for your team',
        'Custom n8n, Zapier & direct API orchestrations tailored to your tools',
        'Direct integration with QuickBooks, Zoho, Google Workspace & M-Pesa',
      ],
      primaryButtonText: 'Book Workflow Automation Audit →',
      primaryButtonHref: '/services/automation-integration',
      secondaryButtonText: 'Consult an Architect',
      secondaryButtonHref: '/contact',
      whatsappMessage: 'Hello BitWorks, we want to audit our company workflows and automate repetitive administrative tasks.',
      marketType: 'both',
      sidebarBadge: 'Workflow Automation',
      sidebarHeadline: 'Automate Repetitive Work',
      sidebarBody: 'Connect your CRM, accounting, and customer communication tools to save 20+ hours of manual administrative labor each week.',
      sidebarButtonText: 'Book Workflow Audit →',
      sidebarButtonHref: '/services/automation-integration',
    };
  }
  // 9. Startup MVP Development
  else if (
    normalizedSlug.includes('mvp') ||
    normalizedSlug.includes('startup') ||
    normalizedCategory.includes('product engineering')
  ) {
    cta = {
      badge: 'Startup MVP Accelerator',
      subBadge: 'From Idea to Production in 4–8 Weeks',
      title: 'Ready to Launch Your Startup MVP in Weeks, Not Months?',
      description:
        'Don’t waste 6 months building features users don’t want. BitWorks helps founders validate, prototype, and ship lean, high-performance MVPs built on modern cloud architecture that investors and early customers love.',
      pitchHighlights: [
        'Rapid 4–8 week development sprint from specification to live release',
        'Clean Next.js, PostgreSQL, and scalable cloud stack with zero tech debt',
        'Built-in billing (M-Pesa, Stripe, Paystack), auth, and user analytics',
      ],
      primaryButtonText: 'Submit Your MVP Brief →',
      primaryButtonHref: '/services/custom-software-development',
      secondaryButtonText: 'Book Architecture Call',
      secondaryButtonHref: '/contact',
      whatsappMessage: 'Hello BitWorks, I have a startup MVP concept and would like to discuss scoping, timeline, and budget.',
      marketType: 'global',
      sidebarBadge: 'MVP Development',
      sidebarHeadline: 'Launch Your MVP Fast',
      sidebarBody: 'Turn your startup concept into a functional, investor-ready web or mobile MVP in 4–8 weeks with guaranteed delivery.',
      sidebarButtonText: 'Submit MVP Brief →',
      sidebarButtonHref: '/services/custom-software-development',
    };
  }
  // 10. Mobile App vs PWA
  else if (
    normalizedSlug.includes('mobile-app') ||
    normalizedSlug.includes('pwa') ||
    normalizedCategory.includes('mobile')
  ) {
    cta = {
      badge: 'Mobile App Architecture',
      subBadge: 'iOS, Android & High-Speed PWA',
      title: 'Unsure Whether to Build a Native Mobile App or an Offline PWA?',
      description:
        'Choosing the wrong mobile strategy can cost you $20,000+ in wasted engineering. BitWorks assesses your hardware needs, offline requirements, monetization model, and budget to deliver cross-platform React Native apps or offline-first PWAs.',
      pitchHighlights: [
        'Objective cost-benefit matrix tailored to your exact business model',
        'Single cross-platform React Native codebase (iOS & Android simultaneously)',
        'Offline-first architecture with M-Pesa checkout & instant push notifications',
      ],
      primaryButtonText: 'Request Mobile Architecture Review →',
      primaryButtonHref: '/services/mobile-app-development',
      secondaryButtonText: 'Explore Mobile Solutions',
      secondaryButtonHref: '/services/mobile-app-development',
      whatsappMessage: 'Hello BitWorks, we need an engineering consultation comparing native mobile app vs PWA for our product.',
      marketType: 'both',
      sidebarBadge: 'Mobile Engineering',
      sidebarHeadline: 'Native App or PWA?',
      sidebarBody: 'Avoid costly wrong turns. Get an expert architectural consultation comparing development costs, offline UX, and app store compliance.',
      sidebarButtonText: 'Request Mobile Scoping →',
      sidebarButtonHref: '/services/mobile-app-development',
    };
  }
  // 12. Custom Software Development (Catch-all / default)
  else {
    cta = {
      badge: 'Custom Software & SaaS Engineering',
      subBadge: 'Milestone-Based Development • Dedicated Team',
      title: 'Planning Custom Software? Get an Itemised Technical Estimate',
      description:
        'Avoid budget blowouts, missed deadlines, and unmaintainable code. BitWorks scopes, architects, and builds scalable enterprise software, customer portals, and multi-tenant SaaS products with guaranteed milestone delivery and full IP ownership.',
      pitchHighlights: [
        'Complete architectural breakdown, database design, and sprint roadmap',
        'Fixed-price or milestone-based contracts with zero hidden scope costs',
        'Production-ready code with complete documentation and automated test suites',
      ],
      primaryButtonText: 'Request Technical Estimate →',
      primaryButtonHref: '/services/custom-software-development',
      secondaryButtonText: 'Book Architecture Call',
      secondaryButtonHref: '/contact',
      whatsappMessage: 'Hello BitWorks, we are planning a custom software build and would like to request technical scoping.',
      marketType: 'global',
      sidebarBadge: 'Custom Software',
      sidebarHeadline: 'Planning Custom Software?',
      sidebarBody: 'Don’t risk your budget on vague estimates. Get a detailed technical architecture review and milestone-based project scope.',
      sidebarButtonText: 'Get Technical Estimate →',
      sidebarButtonHref: '/services/custom-software-development',
    };
  }

  // Construct final CTA
  const finalCta = isKenyan || cta.marketType === 'kenya'
    ? {
        badge: 'Kenya & East Africa Growth',
        headline: 'Need a Website or Software System That Drives Real Revenue?',
        description:
          'Stop losing high-value customers to competitors with better digital experiences. BitWorks engineers custom, high-speed websites, mobile apps, and automated M-Pesa business systems designed specifically to win and retain clients in Kenya and East Africa.',
        buttonText: 'Request an Itemised Quotation →',
        buttonHref: cta.primaryButtonHref || '/website-design',
        whatsappText: 'Chat Directly on WhatsApp',
        whatsappUrl: `https://wa.me/254707615535?text=${encodeURIComponent(cta.whatsappMessage)}`,
      }
    : {
        badge: 'Global Digital Engineering',
        headline: 'Looking for a Proven Engineering Partner to Build Your Next Product?',
        description:
          'From MVP scoping and custom software to production AI agents and workflow automation, BitWorks helps startups, SaaS founders, and global businesses turn complex requirements into production-ready software delivered on schedule.',
        buttonText: 'Get a Technical Scoping Estimate →',
        buttonHref: cta.primaryButtonHref || '/services/custom-software-development',
        whatsappText: 'Chat with Lead Architect',
        whatsappUrl: `https://wa.me/254707615535?text=${encodeURIComponent(cta.whatsappMessage)}`,
      };

  return { inArticle: cta, finalCta };
}

/**
 * Resolves a blog category string to the best matching social OG image
 */
export function resolveBlogOgImage(category?: string, featuredImage?: string): string {
  if (featuredImage && (featuredImage.startsWith('http://') || featuredImage.startsWith('https://') || featuredImage.startsWith('/'))) {
    if (featuredImage.startsWith('http')) return featuredImage;
    return `https://www.bitworkske.com${featuredImage}`;
  }

  const cat = (category || '').toLowerCase();
  if (cat.includes('local seo') || cat.includes('marketing') || cat.includes('google')) {
    return 'https://www.bitworkske.com/images/blog_hero/tips.png';
  }
  if (cat.includes('e-commerce') || cat.includes('retail') || cat.includes('shop')) {
    return 'https://www.bitworkske.com/images/blog_hero/ecommerce.png';
  }
  if (cat.includes('hospitality') || cat.includes('hotel') || cat.includes('resort')) {
    return 'https://www.bitworkske.com/images/blog_hero/hospitality.png';
  }
  if (cat.includes('fintech') || cat.includes('daraja') || cat.includes('m-pesa') || cat.includes('payment')) {
    return 'https://www.bitworkske.com/images/blog_hero/mpesa.png';
  }
  if (cat.includes('sacco') || cat.includes('financial')) {
    return 'https://www.bitworkske.com/images/blog_hero/sacco.png';
  }
  if (cat.includes('analytics') || cat.includes('intelligence') || cat.includes('bi')) {
    return 'https://www.bitworkske.com/images/blog_hero/analytics.png';
  }
  if (cat.includes('ai') || cat.includes('artificial') || cat.includes('automation') || cat.includes('workflow')) {
    return 'https://www.bitworkske.com/images/blog_hero/automation.png';
  }
  if (cat.includes('mobile') || cat.includes('pwa') || cat.includes('app')) {
    return 'https://www.bitworkske.com/images/blog_hero/mobile.png';
  }
  if (cat.includes('mvp') || cat.includes('product') || cat.includes('startup')) {
    return 'https://www.bitworkske.com/images/blog_hero/mvp.png';
  }
  if (cat.includes('software') || cat.includes('custom')) {
    return 'https://www.bitworkske.com/images/blog_hero/custom-software.png';
  }

  return getOgImageUrl('Web Development');
}

/**
 * Builds Schema.org FAQPage structured data from an array of FAQs
 */
export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  if (!faqs || faqs.length === 0) return null;

  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Builds rich Schema.org multi-entity structured data graph
 */
export function buildArticleSchema({
  post,
  canonicalUrl,
  imageUrl,
  faqs = [],
}: {
  post: any;
  canonicalUrl: string;
  imageUrl: string;
  faqs?: Array<{ question: string; answer: string }>;
}) {
  const isTechArticle =
    post.category === 'Engineering' ||
    post.category === 'Cloud Architecture' ||
    post.category === 'Product Engineering' ||
    (Array.isArray(post.tags) && post.tags.some((t: string) => t.toLowerCase().includes('engineering') || t.toLowerCase().includes('api')));

  const isoPublishDate = (() => {
    try {
      const d = new Date(post.publishDate || post.publish_date || post.date || post.created_at || '2026-12-01');
      return isNaN(d.getTime()) ? '2026-12-01' : d.toISOString().split('T')[0];
    } catch {
      return '2026-12-01';
    }
  })();

  const isoModifiedDate = (() => {
    try {
      const d = new Date(post.dateModified || post.date_modified || post.updated_at || post.date || post.created_at || isoPublishDate);
      return isNaN(d.getTime()) ? isoPublishDate : d.toISOString().split('T')[0];
    } catch {
      return isoPublishDate;
    }
  })();

  const allKeywords = [
    post.primaryKeyword || post.primary_keyword || post.targetKeyword,
    ...(Array.isArray(post.secondaryKeywords) ? post.secondaryKeywords : (post.secondary_keywords || [])),
    ...(Array.isArray(post.tags) ? post.tags : (typeof post.tags === 'string' ? post.tags.split(',') : [])),
  ].filter(Boolean).map((k: string) => k.trim());

  const schemaGraph: any[] = [
    {
      '@type': isTechArticle ? 'TechArticle' : 'BlogPosting',
      '@id': `${canonicalUrl}#article`,
      isPartOf: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      headline: post.title,
      description: post.metaDescription || post.meta_description || post.excerpt,
      image: [imageUrl],
      datePublished: isoPublishDate,
      dateModified: isoModifiedDate,
      inLanguage: 'en',
      author: {
        '@type': 'Person',
        name: post.author?.name || post.author_name || 'Hezron Okoko',
        jobTitle: post.author?.role || 'Lead Systems Architect & Principal Consultant',
        url: 'https://www.bitworkske.com/about',
      },
      publisher: {
        '@type': 'Organization',
        name: 'BitWorks Software Limited',
        url: 'https://www.bitworkske.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.bitworkske.com/images/branding/logo-full-transparent.png',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      keywords: Array.from(new Set(allKeywords)).join(', '),
      articleSection: post.category || 'Technology',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.bitworkske.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: 'https://www.bitworkske.com/blog',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.category || 'Articles',
          item: `https://www.bitworkske.com/blog/category/${encodeURIComponent((post.category || 'Articles').toLowerCase())}`,
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: post.title,
          item: canonicalUrl,
        },
      ],
    },
  ];

  if (faqs.length > 0) {
    const faqSchema = buildFaqSchema(faqs);
    if (faqSchema) {
      schemaGraph.push(faqSchema);
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': schemaGraph,
  };
}
