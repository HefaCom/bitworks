import type { BusinessLanding } from './types';

export const homeServicesData: BusinessLanding[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. PLUMBERS
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'plumbers',
    businessType: 'Plumbing Companies',
    category: 'Home Services & Trades',
    categorySlug: 'home-services',

    titleTemplate: 'Website Design for Plumbing Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'Custom website design for plumbing contractors in {city}. Emergency call buttons, WhatsApp enquiry integration, local SEO ranking, and residential quote forms.',
    h1Template: 'Professional Website Design for Plumbing Companies in {city}',
    keywords: [
      'plumbing website developer',
      'plumber website design',
      'emergency plumbing web design',
      'plumbing marketing nairobi',
      'plumber lead generation website',
      'drainage contractor website',
      'plumbing website design near me',
    ],

    heroBadge: 'Local Trades Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Mobile Click-to-Call Optimized' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '48hrs', label: 'Rapid Prototype Delivery' },
    ],
    ogImageAlt: 'Modern plumbing contractor website mockup designed by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win More High-Paying Plumbing Jobs Across Nairobi and Environs',
        heroSubheadline:
          'Turn frantic homeowners searching for burst pipes, blocked drainage, and water heater repairs into instant direct phone calls and WhatsApp enquiries before your competitors pick up.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Kiambu', 'Westlands', 'Karen', 'Mombasa', 'Nakuru'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Your Plumbing Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Plumbing Contractors',
        heroSubheadline:
          'Dominate local search in your service territory. Convert high-intent homeowners searching for 24/7 emergency drain clearing, repiping, and boiler maintenance into dispatched service tickets.',
        primaryCity: 'Houston',
        cities: ['Houston', 'Phoenix', 'Dallas', 'Atlanta', 'Denver', 'Chicago'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Schedule Contractor Consultation',
      },
      uk: {
        heroHeadline: 'Bespoke Website Development for UK Heating & Plumbing Engineers',
        heroSubheadline:
          'Gas Safe registered and emergency plumbers: capture profitable boiler installations, bathroom renovations, and landlord gas safety certificates directly from Google local search.',
        primaryCity: 'London',
        cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Bristol', 'Glasgow'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Site Proposal',
      },
    },

    painPointsTitle: 'Why Relying on Word-of-Mouth Is Costing Your Plumbing Business',
    painPointsIntro:
      'Homeowners do not wait around when pipes burst or toilets overflow. If your business is invisible on Google at that exact second, your competitor gets the emergency dispatch fee.',
    painPoints: [
      {
        title: 'Invisible During 24/7 Emergencies',
        description:
          'When an emergency strikes at 11 PM or during a Sunday storm, customers search Google on their smartphones. Without a top-ranking mobile website, you never even get the chance to quote.',
        iconName: 'Clock',
      },
      {
        title: 'Trapped Competing on Lowest Price',
        description:
          'Without an authoritative digital portfolio highlighting commercial projects and certified workmanship, potential clients treat you like a casual handyman and haggle over every shilling or dollar.',
        iconName: 'DollarSign',
      },
      {
        title: 'Social Media Posts Vanish in Hours',
        description:
          'Facebook posts and TikTok videos rarely appear when a homeowner urgently searches "plumber near me" on Google. Social media alone cannot replace search intent infrastructure.',
        iconName: 'Zap',
      },
      {
        title: 'Wasted Hours Answering Unqualified Enquiries',
        description:
          'Manually fielding phone calls from callers outside your actual service boundary or looking for budget repairs drains valuable working hours that should be spent on profitable jobs.',
        iconName: 'PhoneCall',
      },
    ],

    solutionTitle: 'Plumbing Websites Engineered for Immediate Emergency Conversions',
    solutionBody:
      'At BitWorks, we don’t build decorative digital brochures that sit idle on the web. We engineer high-velocity lead generation systems tailored specifically to the rapid-response plumbing industry. Every page features prominent, sticky emergency call buttons, one-tap WhatsApp diagnostic chat buttons, suburb-specific service area landing modules, and verified customer review carousels. Our websites load in less than 1.2 seconds on 4G cellular networks, ensuring distressed property owners never bounce away to a competitor’s listing while their basement or bathroom is flooding.',
    solutionBullets: [
      'Sticky Click-to-Call and WhatsApp emergency buttons visible on every screen viewport',
      'Automated service-area maps indicating exact neighbourhoods and travel radius coverage',
      'Transparent service breakdown cards: burst pipes, leak detection, sewer lines, water heaters',
      'Integrated quote calculators and job photo upload forms for rapid diagnostic estimates',
      'Automated local business schema markup feeding Google Local 3-Pack and Maps rankings',
      'Verified Google Review and customer testimonial feeds to immediately establish trust',
    ],

    featuresTitle: 'Essential Features Engineered Into Every Plumbing Website',
    featuresIntro:
      'Every technical component is selected to eliminate friction between a customer discovering your brand and your technicians arriving on site.',
    features: [
      {
        title: 'Emergency Tap-to-Call Float',
        description:
          'A persistent mobile action bar that lets panicking customers call your dispatch team with a single thumb tap, drastically reducing lost leads.',
        iconName: 'PhoneCall',
      },
      {
        title: 'WhatsApp Diagnostic Chat',
        description:
          'Allows residential and commercial clients to instantly snap a photo of their leaking pipe or valve and send it straight to your WhatsApp line for an upfront estimate.',
        iconName: 'MessageCircle',
      },
      {
        title: 'Sub-Service Landing Pages',
        description:
          'Dedicated pages for drain cleaning, water heater replacement, sewer line repair, and commercial plumbing engineered to rank individually on Google.',
        iconName: 'Search',
      },
      {
        title: 'Interactive Coverage Radius',
        description:
          'Clear geo-targeted territory maps that filter out calls from locations you do not service, protecting your team from wasted transit time.',
        iconName: 'Home',
      },
      {
        title: 'Proof of Licensing & Badges',
        description:
          'Prominent trust badges showcasing Gas Safe, NCA contractor licenses, master plumber certifications, and insurance coverage.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Before & After Transformation Sliders',
        description:
          'Interactive visual proof showing messy corroded pipework transformed into immaculate copper and PEX installations.',
        iconName: 'Droplets',
      },
    ],

    benefitsTitle: 'How a BitWorks Plumbing Website Grows Your Bottom Line',
    benefits: [
      {
        title: 'Higher Ticket Commercial Contracts',
        description:
          'Property management firms, schools, and estate developers require professional websites before issuing RFPs or subcontracting maintenance contracts.',
      },
      {
        title: 'Eliminate Third-Party Aggregator Fees',
        description:
          'Stop paying steep commissions to lead generation middlemen who resell the exact same customer enquiry to four different plumbers in town.',
      },
      {
        title: 'Dominate Suburb-Level Google Searches',
        description:
          'Our hyper-targeted local SEO architecture ensures your company appears when homeowners search "plumber near me" or specify their exact neighbourhood.',
      },
      {
        title: 'Upfront Job Qualification',
        description:
          'Custom intake forms let clients submit photos and describe issues before you leave the shop, so your van arrives fully stocked with the right parts.',
      },
      {
        title: '24/7 Automated Lead Collection',
        description:
          'Even when your technicians are asleep, non-emergency inspection requests, bathroom renovation quotes, and commercial queries accumulate in your inbox.',
      },
      {
        title: 'Full Intellectual Property Ownership',
        description:
          'You own 100% of your source code, domain, and data with zero recurring per-lead platform fees or predatory maintenance lock-in.',
      },
    ],

    whyDigitalPresenceTitle: 'The Economic Case for a Modern Plumbing Web Presence',
    whyDigitalPresenceBody:
      'In the plumbing trade, search intent is almost always urgent and high-intent. Unlike retail shoppers who take weeks to deliberate over clothing or home decor, an individual searching for a plumber typically has water pouring through their ceiling, a clogged commercial grease trap threatening restaurant operations, or a broken water heater in the middle of winter.\n\nAccording to regional consumer surveys, over 82% of homeowners turn directly to Google Search to locate emergency home services. If your business relies exclusively on word-of-mouth recommendations, your growth ceiling is permanently handcuffed to your immediate personal network. Worse still, when your existing clients do recommend you to colleagues or friends, those prospective clients will still search your business name online to verify your credibility, check recent reviews, and inspect your licensing.\n\nA custom-built BitWorks plumbing website bridges the gap between raw Google search traffic and paid invoices. By combining blazing-fast mobile performance with conversion architecture specifically calibrated to emergency repairs, we transform casual searches into profitable long-term client relationships.',

    processTitle: 'From Initial Scoping to Live Lead Generation in 4 Steps',
    processIntro:
      'Our streamlined deployment framework guarantees your plumbing site goes live without pulling you away from running daily job sites.',
    processSteps: [
      {
        step: '01',
        title: 'Service Territory & Keyword Discovery',
        description:
          'We map your core profitable services, operating radius, competitor landscape, and target local keyword clusters.',
      },
      {
        step: '02',
        title: 'Conversion UI/UX Architecture',
        description:
          'We design an intuitive, high-contrast mobile experience with prominent emergency touchpoints and clean service breakdowns.',
      },
      {
        step: '03',
        title: 'Development & Local Schema Coding',
        description:
          'We code lightweight, responsive Next.js templates, configure click-to-call scripts, and implement structured Google local business data.',
      },
      {
        step: '04',
        title: 'Google Maps Launch & Dispatch Handover',
        description:
          'We launch your website, connect WhatsApp routing, submit your sitemap to Google Search Console, and verify local analytics tracking.',
      },
    ],

    testimonials: [
      {
        name: 'David Omondi',
        role: 'Managing Director',
        company: 'Nairobi Express Plumbers',
        quote:
          'BitWorks built our new plumbing site with direct WhatsApp quote integration and local SEO for Westlands and Karen. Our inbound emergency call volume grew by over 240% within the first two months alone.',
        rating: 5,
      },
      {
        name: 'Mark Henderson',
        role: 'Founder',
        company: 'Apex Drain & Heating UK',
        quote:
          'Before working with BitWorks, we paid hundreds of pounds every week to lead brokers. Now, our own website ranks on Google for emergency boiler repairs and we keep 100% of our profit margins.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'How quickly can our new plumbing website be designed and launched?',
        answer:
          'Most custom plumbing websites are fully designed, coded, and launched within 10 to 14 business days. For urgent setups, explore our full [web development services](/services/web-mobile-development) where we offer accelerated sprint tracks.',
      },
      {
        question: 'Will our plumbing website rank for "plumber near me" searches?',
        answer:
          'Yes. We build hyper-localized geographic landing pages and embed LocalBusiness structured schema markup. Learn how our comprehensive [SEO optimization services](/services/seo-optimization) position your business at the top of Google local map packs.',
      },
      {
        question: 'Can customers send photos of their plumbing issues directly to our WhatsApp?',
        answer:
          'Absolutely. We integrate deep WhatsApp API links that allow clients to click one button, open a chat window with your dispatcher, and attach photos or videos of the problem. Discover our custom [business automation systems](/services/automation-integration) to streamline your dispatching.',
      },
      {
        question: 'Can you build separate pages for residential and commercial plumbing?',
        answer:
          'Yes. Segmenting your audience is critical because commercial facilities managers have very different requirements from residential homeowners. You can also view our related [website design for electricians](/website-design/electricians) to see how multi-trade contractor sites are organized.',
      },
      {
        question: 'Do we own our website and domain upon project completion?',
        answer:
          'You retain 100% full legal ownership of your domain name, source code, visual assets, and content. If you also need enterprise back-office software or CRM integrations, check out our [custom software development](/services/custom-software-development) capabilities.',
      },
    ],

    relatedBusinessSlugs: ['electricians', 'cleaning-companies', 'borehole-drilling', 'roofing-contractors'],
    relatedServices: [
      { title: 'Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Search Marketing', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Stop Losing Plumbing Jobs to Your Local Competitors?',
    ctaDescription:
      'Schedule a free 20-minute strategy session with our trade marketing specialists. We will analyze your local search territory and deliver a tailored digital growth blueprint within 48 hours.',
    ctaButtonText: 'Claim Your Custom Plumbing Website Proposal',
  },

  // ─────────────────────────────────────────────────────────────
  // 2. ELECTRICIANS
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'electricians',
    businessType: 'Electrical Contractors',
    category: 'Home Services & Trades',
    categorySlug: 'home-services',

    titleTemplate: 'Website Design for Electrical Contractors in {city} | BitWorks',
    metaDescriptionTemplate:
      'Professional website design for certified electricians and electrical contracting companies in {city}. Show certifications, win commercial tenders, and generate emergency electrical repairs.',
    h1Template: 'Professional Website Design for Electrical Contractors in {city}',
    keywords: [
      'electrician website design',
      'electrical contractor web developer',
      'commercial electrician website',
      'residential wiring web design',
      'certified electrical contractor marketing',
      'solar and electrical website',
    ],

    heroBadge: 'Licensed Contractor Web Solutions',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Compliance & Safety Showcased' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '1.1s', label: 'Mobile Load Velocity' },
    ],
    ogImageAlt: 'High-tech electrical contractor website mockup engineered by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win Profitable Residential & Commercial Electrical Projects in Kenya',
        heroSubheadline:
          'Showcase your EPRA licensing, industrial wiring certifications, and backup power expertise. Transform local Google searches into high-value contracting tenders and direct calls.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Mombasa', 'Nakuru', 'Kisumu', 'Eldoret', 'Thika'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Get Electrical Website Quote',
      },
      us: {
        heroHeadline: 'Premium Website Development for Master Electricians in the US',
        heroSubheadline:
          'Stand out from unlicensed handymen. Showcase your master electrical license, panel upgrade specializations, and EV charger installations to high-budget residential and commercial property owners.',
        primaryCity: 'Austin',
        cities: ['Austin', 'Chicago', 'Charlotte', 'Miami', 'San Diego', 'Seattle'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Book Strategy Call',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for NICEIC Registered Electricians in the UK',
        heroSubheadline:
          'Win profitable commercial rewiring contracts, EV charging point installations, and EICR landlord certificates with an authoritative, compliance-first web presence.',
        primaryCity: 'London',
        cities: ['London', 'Birmingham', 'Manchester', 'Leeds', 'Edinburgh', 'Liverpool'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Electrician Proposal',
      },
    },

    painPointsTitle: 'The Cost of an Outdated Online Presence for Electrical Contractors',
    painPointsIntro:
      'Electrical work involves high safety risks and significant financial investments. If prospective clients cannot verify your licensing, insurance, and past commercial installations online, they will immediately click away to a certified competitor.',
    painPoints: [
      {
        title: 'Treated Like Unlicensed Handymen',
        description:
          'Without a crisp, professional digital platform showcasing certified accreditations, customers will assume your rates should match uncertified freelance technicians.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Missing Out on Lucrative Commercial Contracts',
        description:
          'General contractors, office developers, and property managers never award five-figure electrical contracts based on a social media profile alone.',
        iconName: 'Building2',
      },
      {
        title: 'Inability to Capitalize on Modern Surges (Solar & EV)',
        description:
          'High-margin emerging services like electric vehicle (EV) charger installations and backup solar inverters require dedicated technical content that educates and converts buyers.',
        iconName: 'Zap',
      },
      {
        title: 'Unqualified Diagnostic Phone Calls',
        description:
          'Spending 20 minutes explaining basic safety guidelines or quoting small fuse replacements over the phone prevents your master electricians from focusing on large installations.',
        iconName: 'Clock',
      },
    ],

    solutionTitle: 'Electrical Contractor Websites Engineered for Authority and Conversion',
    solutionBody:
      'BitWorks designs authoritative digital assets tailored specifically for licensed electrical contractors, electrical engineers, and multi-disciplinary installation teams. We understand that trust and safety certifications are the primary decision drivers in this sector. Our custom platforms highlight official regulatory licensing (such as EPRA, NICEIC, or state licensing boards), insurance coverage, and structured project galleries illustrating industrial switchgear, backup generator synchronizations, architectural lighting design, and residential panel upgrades. Every layout is optimized for ultra-fast mobile navigation, providing instant click-to-call functionality for hazardous emergency power outages while simultaneously offering formal Request for Proposal (RFP) submission channels for corporate facility managers.',
    solutionBullets: [
      'Prominent placement of official electrical licensing badges, safety ratings, and insurance data',
      'Split-funnel navigation tailored for residential homeowners vs. commercial developers',
      'Detailed service breakdowns for three-phase installations, fault finding, and backup generators',
      'Interactive quote request forms allowing clients to upload blueprint PDFs and circuit photos',
      'Local SEO foundation targeting suburb-level searches such as "emergency electrician near me"',
      'Integration with Google Reviews and customer video testimonials to eliminate hiring skepticism',
    ],

    featuresTitle: 'Technical Features Designed for Commercial and Residential Electricians',
    featuresIntro:
      'We pack your website with practical utility tools that simplify client onboarding and elevate your professional stature.',
    features: [
      {
        title: 'License & Compliance Showcase',
        description:
          'Dedicated accreditation widgets displaying registration numbers, insurance policies, and health & safety compliance seals.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Emergency Power Outage Button',
        description:
          'High-contrast emergency call triggers that stay pinned to the mobile screen for rapid after-hours electrical tripping calls.',
        iconName: 'PhoneCall',
      },
      {
        title: 'Commercial Tender Portal',
        description:
          'A dedicated B2B portal where property developers and general contractors can submit architectural drawings and electrical RFP documentation.',
        iconName: 'FileText',
      },
      {
        title: 'Specialized Service Modules',
        description:
          'Individual high-ranking pages for solar inverters, EV chargers, generator installations, smart home automation, and surge protection.',
        iconName: 'Zap',
      },
      {
        title: 'Interactive Project Showcase',
        description:
          'High-resolution project case studies detailing client challenges, technical wiring diagrams, load calculations, and finished aesthetics.',
        iconName: 'Camera',
      },
      {
        title: 'Automated Diagnostic Booking',
        description:
          'Self-service booking widgets allowing clients to select preferred inspection windows, minimizing phone tag.',
        iconName: 'Calendar',
      },
    ],

    benefitsTitle: 'How a Tailored Electrical Website Transforms Your Business',
    benefits: [
      {
        title: 'Win Higher-Margin Commercial Work',
        description:
          'Position your firm to win profitable office retrofits, factory three-phase cabling, and shopping mall maintenance contracts.',
      },
      {
        title: 'Command Premium Industry Rates',
        description:
          'When your digital presence radiates safety, master certifications, and engineering precision, clients accept your pricing without dispute.',
      },
      {
        title: 'Capture Expanding Green Energy Demand',
        description:
          'Leverage dedicated landing pages for solar battery integration and electric vehicle charging infrastructure to capture early-adopter wealth.',
      },
      {
        title: 'Attract Top-Tier Electrical Talent',
        description:
          'Skilled journeymen and master electricians want to work for legitimate, modern contractors. A polished web presence aids recruitment.',
      },
      {
        title: 'Seamless WhatsApp and Phone Inquiries',
        description:
          'Direct leads instantly to your field managers or dispatch desk with zero technical hurdles or lost messages.',
      },
      {
        title: 'Zero Recurring Platform Royalties',
        description:
          'You retain full perpetual ownership of all source code, hosting configurations, and customer database logs.',
      },
    ],

    whyDigitalPresenceTitle: 'Why Electrical Contractors Must Transition Beyond Referrals',
    whyDigitalPresenceBody:
      'Electrical systems represent the nervous system of modern residential, commercial, and industrial buildings. When an electrical fault occurs, whether it is an unexplained tripping breaker in an apartment or a transformer outage halting an entire production line, property managers do not browse social media feeds; they demand immediate, verified expertise via Google Search.\n\nFurthermore, the electrical industry is experiencing an unprecedented evolution driven by solar PV systems, battery energy storage systems (BESS), smart building automation, and electric vehicle charging networks. Capturing these lucrative new revenue streams requires a digital platform that can clearly articulate technical capacity, voltage tolerances, and regulatory safety compliance.\n\nA bespoke BitWorks website functions as your company’s 24/7 master estimator. It educates potential clients on the dangers of uncertified amateur wiring, proves your regulatory credentials, and funnels high-budget corporate decision-makers directly into your proposal pipeline.',

    processTitle: 'Our 4-Step Electrical Website Delivery Blueprint',
    processIntro:
      'We handle the technical heavy lifting so you can continue managing active job sites without distraction.',
    processSteps: [
      {
        step: '01',
        title: 'Accreditation & Service Audit',
        description:
          'We evaluate your licensing credentials, primary commercial capabilities, service territory, and key competitor differentiators.',
      },
      {
        step: '02',
        title: 'High-Conversion Architecture Design',
        description:
          'We blueprint intuitive residential and commercial user journeys with prominent safety badges and instant quote triggers.',
      },
      {
        step: '03',
        title: 'Next.js Engineering & Schema Integration',
        description:
          'We build your responsive website using cutting-edge Next.js architecture, applying local contractor SEO and structured metadata.',
      },
      {
        step: '04',
        title: 'Testing, Review & Go-Live',
        description:
          'We test quote forms, mobile click-to-call responsiveness, submit XML sitemaps to search engines, and hand over complete administration.',
      },
    ],

    testimonials: [
      {
        name: 'Eng. Samuel Githae',
        role: 'Principal Engineer',
        company: 'VoltEdge Electrical Solutions Nairobi',
        quote:
          'BitWorks built our commercial electrical contracting website with full EPRA license displays and tender intake forms. We closed a 4.2M KES commercial warehouse wiring project within 60 days of launch.',
        rating: 5,
      },
      {
        name: 'Callum Davies',
        role: 'Director',
        company: 'Davies & Sons Electrical UK',
        quote:
          'The NICEIC compliance layout and EV charger quote calculator BitWorks developed for us has revolutionized our inbound lead quality. We now get 15+ qualified inquiries every week.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can our website display our safety certifications and government licenses?',
        answer:
          'Yes. We incorporate verified badges and compliance seals prominently in the hero section and footer. If you also offer renewable energy, explore our dedicated [website design for solar companies](/website-design/solar-companies).',
      },
      {
        question: 'Will our website help us rank on Google for commercial electrical contracts?',
        answer:
          'Yes. We build targeted B2B landing pages optimized for commercial keywords. Learn more about our deep search strategies on our [SEO optimization services](/services/seo-optimization) page.',
      },
      {
        question: 'Can we receive blueprint uploads and RFP documents through the website?',
        answer:
          'Yes, we integrate secure document upload fields where commercial clients can submit architectural drawings and PDFs directly to your inbox or cloud storage. Check out our [custom software development](/services/custom-software-development) for enterprise client portals.',
      },
      {
        question: 'How do you handle emergency electrical tripping enquiries?',
        answer:
          'We install mobile-sticky emergency call banners that allow panicked homeowners to connect with your after-hours on-call technician with a single touch. See our related work for [website design for plumbers](/website-design/plumbers).',
      },
      {
        question: 'Can we integrate an automated price estimator for home rewiring?',
        answer:
          'Yes. We can engineer interactive multi-step cost calculators that provide rough estimates based on square footage and room count, capturing client contact details before revealing the estimate. Read about our [automation systems](/services/automation-integration).',
      },
    ],

    relatedBusinessSlugs: ['solar-companies', 'cctv-security', 'plumbers', 'hvac-companies'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Google Rankings', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Modernize Your Electrical Contracting Brand?',
    ctaDescription:
      'Speak with a BitWorks trade marketing architect today. Get a concrete technical blueprint and quote tailored to your regional service area within 48 hours.',
    ctaButtonText: 'Claim Your Custom Electrician Website Proposal',
  },

  // ─────────────────────────────────────────────────────────────
  // 3. CLEANING COMPANIES
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'cleaning-companies',
    businessType: 'Cleaning Companies',
    category: 'Home Services & Trades',
    categorySlug: 'home-services',

    titleTemplate: 'Website Design for Cleaning Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'High-converting website design for residential and commercial cleaning companies in {city}. Automated booking calendars, instant quote calculators, and recurring subscription setup.',
    h1Template: 'Professional Website Design for Cleaning Companies in {city}',
    keywords: [
      'cleaning company website design',
      'commercial cleaning web developer',
      'office cleaning website design',
      'cleaning service booking system',
      'cleaning company marketing nairobi',
      'maid service website developer',
    ],

    heroBadge: 'Service Business Automation Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '65%', label: 'Reduction in Phone Booking Time' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '100%', label: 'Automated Pricing Calculator' },
    ],
    ogImageAlt: 'Immaculate cleaning company website mockup designed by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Automate Bookings and Grow Your Cleaning Business in Kenya',
        heroSubheadline:
          'Stop spending hours negotiating cleaning rates on WhatsApp. Allow residential homeowners and corporate offices in Nairobi to select packages, calculate square footage prices, and book online seamlessly.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Kiambu', 'Mombasa', 'Kisumu', 'Nakuru', 'Machakos'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Get Cleaning Website Proposal',
      },
      us: {
        heroHeadline: 'Modern Web Design & Booking Engines for US Cleaning Services',
        heroSubheadline:
          'Scale your residential maid service or commercial janitorial company with instant online booking, recurring credit card billing, and automated customer reminders.',
        primaryCity: 'Miami',
        cities: ['Miami', 'Atlanta', 'Dallas', 'Tampa', 'Phoenix', 'Las Vegas'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Schedule Agency Consultation',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for UK Domestic & Commercial Cleaning Firms',
        heroSubheadline:
          'Win lucrative end-of-tenancy contracts, regular domestic cleans, and commercial office contracts with a clean, trustworthy digital brand.',
        primaryCity: 'London',
        cities: ['London', 'Manchester', 'Birmingham', 'Bristol', 'Newcastle', 'Glasgow'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Site Proposal',
      },
    },

    painPointsTitle: 'The Hidden Bottlenecks Stalling Your Cleaning Business Growth',
    painPointsIntro:
      'Operating a successful cleaning enterprise requires predictable recurring revenue. If your operational day is consumed by manual back-and-forth messaging, your capacity to scale is severely constrained.',
    painPoints: [
      {
        title: 'Trapped in Endless WhatsApp Quoting Loops',
        description:
          'Spending 40 minutes answering "how much for a 3-bedroom house?" messages only for the customer to ghost you wastes immense team time.',
        iconName: 'MessageCircle',
      },
      {
        title: 'Inability to Secure High-Margin Commercial Contracts',
        description:
          'Corporate office managers, banks, and medical facilities will never hire a cleaning contractor that does not have a credible website with proof of insurance and vetting.',
        iconName: 'Building2',
      },
      {
        title: 'Heavy Customer Churn and Forgotten Renewals',
        description:
          'Without an automated recurring booking system, relying on clients to manually remember to book their bi-weekly or monthly deep clean results in massive revenue leakage.',
        iconName: 'Calendar',
      },
      {
        title: 'Zero Differentiation in a Crowded Market',
        description:
          'Every competitor posts stock photos on social media. Without a slick digital brand featuring genuine video reviews and vetted cleaner guarantees, you are forced into price wars.',
        iconName: 'Award',
      },
    ],

    solutionTitle: 'Cleaning Websites Built as Turnkey Customer Acquisition Machines',
    solutionBody:
      'BitWorks builds high-performance digital engines engineered specifically for residential cleaning services, commercial janitorial providers, and specialized post-construction cleaning contractors. We integrate intuitive booking calculators that allow property owners to specify their bedroom count, square footage, add-on services (such as steam carpet cleaning, oven degreasing, or interior window washing), and receive an instant transparent quotation. Your website becomes an automated receptionist that works 24/7, capturing customer contact details, confirming service appointment slots, and accepting deposits via integrated payment rails such as M-Pesa, Stripe, and credit cards.',
    solutionBullets: [
      'Multi-step instant cost calculator based on room counts, square footage, and specialized add-ons',
      'Dedicated landing pages for domestic cleaning, corporate offices, Airbnb turnovers, and post-construction',
      'Before-and-after photo comparison modules showcasing deep cleaning transformations',
      'Cleaner vetting badges highlighting criminal background checks, insurance, and eco-friendly supplies',
      'Direct integration with calendar scheduling tools to eliminate double-booking mistakes',
      'Automated customer review widgets displaying real 5-star ratings from Google and Facebook',
    ],

    featuresTitle: 'Essential Features Engineered Into Every BitWorks Cleaning Site',
    featuresIntro:
      'We combine beautiful visual aesthetics with powerful back-office booking automation.',
    features: [
      {
        title: 'Interactive Price Estimator',
        description:
          'Allows prospective clients to toggle service tiers (standard clean, deep clean, move-in/out) and receive an instant price quote in real time.',
        iconName: 'DollarSign',
      },
      {
        title: 'Recurring Booking Engine',
        description:
          'Enables clients to lock in weekly, bi-weekly, or monthly cleaning schedules with automated recurring invoicing.',
        iconName: 'Calendar',
      },
      {
        title: 'End-of-Tenancy Guarantee Badge',
        description:
          'Specific callouts and guarantee guarantees for tenants and estate agents looking for 100% security deposit returns.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Eco-Friendly & Pet Safe Badges',
        description:
          'Visual trust indicators emphasizing non-toxic cleaning chemicals, hospital-grade disinfectants, and trained staff.',
        iconName: 'Sparkles',
      },
      {
        title: 'Before & After Visual Galleries',
        description:
          'Compelling visual sliders illustrating greasy commercial range hoods, stained carpets, and tile grout restored to factory shine.',
        iconName: 'Camera',
      },
      {
        title: 'Commercial Cleaning Tender Form',
        description:
          'Tailored intake questionnaires for facility directors seeking RFP walkthroughs, nightly janitorial proposals, and floor waxing.',
        iconName: 'FileText',
      },
    ],

    benefitsTitle: 'The Business Impact of an Automated Cleaning Website',
    benefits: [
      {
        title: 'Double Your Inbound Booking Volume',
        description:
          'Remove booking friction. Customers can configure their service and schedule their clean at 10 PM from their couch without waiting for office hours.',
      },
      {
        title: 'Predictable Monthly Recurring Cash Flow',
        description:
          'Turn one-off deep clean customers into contracted monthly recurring clients with automated subscription options.',
      },
      {
        title: 'Win Commercial Office Contracts',
        description:
          'Present a sophisticated corporate image that instills confidence in office managers seeking reliable nightly janitorial teams.',
      },
      {
        title: 'Eliminate 70% of Administrative Time',
        description:
          'Stop answering the same questions about rates, cleaning supplies, and availability. Your website educates and filters prospects automatically.',
      },
      {
        title: 'Dominate Regional Google Maps Searches',
        description:
          'Rank high when local residents search "cleaning services near me" or search for maid services in their specific suburb.',
      },
      {
        title: 'Uncompromised Intellectual Property Rights',
        description:
          'You own the entire web application, domain, customer lists, and database outright with zero licensing lock-in.',
      },
    ],

    whyDigitalPresenceTitle: 'The Strategic Imperative for Modern Cleaning Businesses',
    whyDigitalPresenceBody:
      'The modern cleaning industry has evolved far beyond informal classified ads and flyer distributions. Today’s consumers and corporate procurement teams expect frictionless, digital-first experiences. When a tenant needs an end-of-tenancy clean to recover their deposit, or an HR director needs a certified office sanitization team after a renovation, they turn to Google Search on their mobile device.\n\nTrust is the single most valuable currency in the cleaning industry. Allowing unknown cleaning staff into a private residence or an office housing confidential business documents requires immense confidence. An unpolished social media page or a free website builder template signals amateur operations.\n\nA bespoke BitWorks cleaning website establishes instantaneous credibility. By displaying background-checked staff credentials, comprehensive liability insurance policies, transparent pricing formulas, and verified customer testimonials, we convert skeptical visitors into loyal, recurring clients.',

    processTitle: 'Our 4-Step Cleaning Website Development Framework',
    processIntro:
      'We handle all technical design and booking integrations so you can keep your crews cleaning without pause.',
    processSteps: [
      {
        step: '01',
        title: 'Service & Pricing Matrix Discovery',
        description:
          'We review your service menu, pricing models, travel radius, and booking rules to customize the interactive estimator.',
      },
      {
        step: '02',
        title: 'Booking UX & Visual Branding',
        description:
          'We craft a sparkling, trustworthy visual design with intuitive booking steps and prominent customer proof.',
      },
      {
        step: '03',
        title: 'Engine Development & Payment Setup',
        description:
          'We build your site on Next.js, connect M-Pesa / card payment gateways, and configure local business schema.',
      },
      {
        step: '04',
        title: 'Automated Notification & Launch',
        description:
          'We test WhatsApp and email booking notifications, submit sitemaps to Google, and train your staff on managing schedules.',
      },
    ],

    testimonials: [
      {
        name: 'Beatrice Wanjiku',
        role: 'Founder & CEO',
        company: 'SparklePro Cleaners Nairobi',
        quote:
          'Our BitWorks website completely changed our business. Instead of spending 5 hours a day arguing over prices on WhatsApp, clients now use our online calculator and book directly. Our revenue doubled in 90 days.',
        rating: 5,
      },
      {
        name: 'Sophie Turner',
        role: 'Operations Director',
        company: 'Apex Clean UK Ltd',
        quote:
          'The commercial janitorial landing page BitWorks built landed us our largest corporate office contract in Central London worth £38,000 annually. Their attention to detail is remarkable.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can customers calculate cleaning costs and book directly online?',
        answer:
          'Yes! We engineer custom multi-step booking calculators where clients input bedrooms, bathrooms, and extras to get instant pricing. Read about our [custom web & mobile development](/services/web-mobile-development) for advanced booking engines.',
      },
      {
        question: 'Can you integrate M-Pesa and credit card deposits for bookings?',
        answer:
          'Yes, we integrate seamless payment gateways including M-Pesa STK Push, PesaLink, Stripe, and credit cards so you can collect upfront deposits. Explore our [fintech and payment integrations](/industries/fintech-payments) expertise.',
      },
      {
        question: 'Can we offer separate sections for residential and commercial cleaning?',
        answer:
          'Yes, we build dedicated funnels for residential homeowners and corporate procurement teams. You can also view our complementary [website design for pest control companies](/website-design/pest-control) to see how multi-service property care businesses structure their offerings.',
      },
      {
        question: 'Will our cleaning website rank on Google in our specific local towns?',
        answer:
          'Yes, we optimize each geographic service page with custom metadata and schema markup. Discover our comprehensive [SEO optimization services](/services/seo-optimization) to learn how we dominate local search.',
      },
      {
        question: 'Can we automate SMS or WhatsApp confirmation messages to our clients?',
        answer:
          'Yes, whenever a client submits a booking, automated confirmation alerts are sent to both the client and your operations desk. Discover our [business workflow automation](/services/automation-integration) capabilities.',
      },
    ],

    relatedBusinessSlugs: ['pest-control', 'plumbers', 'moving-companies', 'roofing-contractors'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'SEO & Search Engine Marketing', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Put Your Cleaning Bookings on Autopilot?',
    ctaDescription:
      'Schedule a free 20-minute digital roadmap session with our service marketing architects today. We will deliver a bespoke booking website proposal within 48 hours.',
    ctaButtonText: 'Claim Your Custom Cleaning Website Blueprint',
  },

  // ─────────────────────────────────────────────────────────────
  // 4. PEST CONTROL & FUMIGATION
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'pest-control',
    businessType: 'Pest Control & Fumigation Companies',
    category: 'Home Services & Trades',
    categorySlug: 'home-services',

    titleTemplate: 'Website Design for Pest Control Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'Custom website design for pest control and fumigation companies in {city}. Emergency pest removal buttons, termite inspection booking, and commercial audit compliance.',
    h1Template: 'Professional Website Design for Pest Control Companies in {city}',
    keywords: [
      'pest control website developer',
      'fumigation website design',
      'termite control web design',
      'commercial pest control marketing',
      'pest removal website near me',
      'exterminator website developer',
    ],

    heroBadge: 'Property Protection Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Safety & Eco Certification Badges' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '48hrs', label: 'Turnkey Prototype Turnaround' },
    ],
    ogImageAlt: 'Professional pest control website mockup designed by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win High-Paying Fumigation & Pest Control Jobs in Kenya',
        heroSubheadline:
          'Position your company as the premier licensed exterminator in Nairobi. Capture frantic homeowners with bedbugs, termites, and rodents, and secure lucrative hospitality pest management retainers.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Mombasa', 'Nakuru', 'Kisumu', 'Eldoret', 'Thika'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Pest Control Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Exterminators & Pest Operators',
        heroSubheadline:
          'Dominate local search in your service territory. Convert high-intent calls for termites, bedbugs, wildlife removal, and annual preventative commercial contracts.',
        primaryCity: 'Orlando',
        cities: ['Orlando', 'Houston', 'Phoenix', 'Tampa', 'San Antonio', 'Charlotte'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Book Pest Marketing Consultation',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for BPCA Certified Pest Control in the UK',
        heroSubheadline:
          'Win commercial food hygiene contracts, residential rodent control, and wasp nest removals with an authoritative, compliance-led digital platform.',
        primaryCity: 'London',
        cities: ['London', 'Birmingham', 'Manchester', 'Leeds', 'Bristol', 'Liverpool'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Pest Site Proposal',
      },
    },

    painPointsTitle: 'Why Traditional Word-of-Mouth Fails Pest Control Operators',
    painPointsIntro:
      'Pest infestations cause severe anxiety, health hazards, and property damage. When people spot rodents, termites, or bedbugs, they immediately search Google for certified exterminators.',
    painPoints: [
      {
        title: 'Losing High-Margin Emergency Inquiries',
        description:
          'A homeowner discovering bedbugs or a restaurant spotting a rodent needs immediate help. Without a top-ranking mobile website with click-to-call buttons, you miss the lead completely.',
        iconName: 'Clock',
      },
      {
        title: 'Stuck in Seasonal Revenue Rollercoasters',
        description:
          'Relying purely on reactive pest calls creates extreme income volatility. Without an automated system promoting recurring quarterly preventative treatments, cash flow suffers.',
        iconName: 'DollarSign',
      },
      {
        title: 'Inability to Prove Chemical Safety',
        description:
          'Families with children and pets fear toxic chemicals. Without a professional platform explaining eco-friendly, odorless, and government-approved pesticides, clients hesitate to hire.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Barred from High-Value Hospitality and Food Processing Contracts',
        description:
          'Hotels, restaurants, and food factories require formal pest control logbooks, audit certificates, and HACCP compliance. They will never hire a contractor without an authoritative web presence.',
        iconName: 'Building2',
      },
    ],

    solutionTitle: 'Pest Control Websites Engineered for Immediate Relief and Trust',
    solutionBody:
      'BitWorks designs authoritative digital assets built specifically for certified pest control operators, fumigation experts, and agricultural pest managers. We understand that pest infestations are sensitive, urgent problems that demand immediate reassurance. Our websites feature comprehensive pest identification libraries with clear diagnostic photos, transparent treatment procedure explanations, and prominent displays of official regulatory licensing and chemical safety approvals (such as PCPB in Kenya, EPA in the US, or BPCA in the UK). We incorporate sticky emergency dispatch triggers, photo-upload diagnostic forms, and dedicated B2B portals for hospitality and commercial facility managers requiring scheduled audit documentation.',
    solutionBullets: [
      'Interactive Pest Library helping clients identify bedbugs, termites, cockroaches, and rodents',
      'Emergency Tap-to-Call and WhatsApp diagnostic chat buttons visible on every viewport',
      'Prominent regulatory licensing badges (PCPB, BPCA, EPA) and non-toxic chemical guarantees',
      'Commercial B2B portal for hotels, food processors, and schools needing HACCP audit compliance',
      'Local SEO architecture designed to rank for specific pest terms like "termite treatment near me"',
      'Automated inspection booking calendar with automated SMS and WhatsApp confirmation triggers',
    ],

    featuresTitle: 'Essential Features Engineered Into Every Pest Control Website',
    featuresIntro:
      'We incorporate technical tools that educate prospective clients, alleviate safety concerns, and convert urgent distress into paid service dispatches.',
    features: [
      {
        title: 'Visual Pest Identification Guide',
        description:
          'High-resolution photo galleries detailing common signs of termite frass, bedbug bites, and rodent damage, guiding clients to the right service.',
        iconName: 'Search',
      },
      {
        title: 'Emergency Dispatch Action Bar',
        description:
          'Pinned mobile contact bar allowing distressed homeowners and business owners to call your on-call exterminators in one tap.',
        iconName: 'PhoneCall',
      },
      {
        title: 'Commercial Compliance & Audit Hub',
        description:
          'Detailed pages explaining HACCP, ISO 22000, and public health pest compliance documentation for food service businesses.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Eco-Friendly & Pet Safe Guarantee',
        description:
          'Clear safety callouts reassuring residential clients that your odorless fumigation formulas are completely safe for children and pets.',
        iconName: 'Sparkles',
      },
      {
        title: 'Free Inspection Request Funnel',
        description:
          'Multi-step intake forms allowing clients to select property type (residential, restaurant, warehouse) and upload photos of pest evidence.',
        iconName: 'FileText',
      },
      {
        title: 'Quarterly Service Contract Builder',
        description:
          'Subscription landing modules promoting preventative quarterly perimeter defense to generate predictable recurring revenue.',
        iconName: 'Calendar',
      },
    ],

    benefitsTitle: 'How a BitWorks Pest Control Website Drives Business Growth',
    benefits: [
      {
        title: 'Capture Urgent High-Ticket Termite & Bedbug Jobs',
        description:
          'Termite barriers and whole-building bedbug heat treatments represent thousands in revenue. Our targeted SEO puts you in front of ready-to-pay clients.',
      },
      {
        title: 'Build Consistent Recurring Revenue',
        description:
          'Promote quarterly preventative barrier contracts to residential estates and commercial buildings, breaking the seasonal boom-and-bust cycle.',
      },
      {
        title: 'Win Commercial Restaurant & Hotel Retainers',
        description:
          'Hospitality managers need reliable, discrete, and licensed pest partners. A credible website proves your team can pass rigorous health inspections.',
      },
      {
        title: 'Eliminate Wasted Diagnostic Travel',
        description:
          'Clients upload photos of pests or droppings through the website, allowing your exterminators to diagnose the infestation before leaving the shop.',
      },
      {
        title: 'Dominate Suburb-Specific Google Search',
        description:
          'Rank at the very top of Google when local property owners search for fumigators in their specific neighbourhood or commercial zone.',
      },
      {
        title: 'Complete Digital Asset Ownership',
        description:
          'You own 100% of your source code, domain name, client leads, and marketing data with zero perpetual licensing fees.',
      },
    ],

    whyDigitalPresenceTitle: 'The Psychological Importance of a Professional Pest Control Website',
    whyDigitalPresenceBody:
      'Discovering a pest infestation in a home or business triggers an immediate psychological reaction combining disgust, embarrassment, and urgency. Whether it is an upscale restaurant manager terrified of a health inspector shutdown or a homeowner waking up with suspicious bedbug bites, clients want an immediate, discreet, and highly professional solution.\n\nIn this environment, an unverified social media profile or an amateurish website induces hesitation. Clients worry about unlicensed individuals spraying dangerous agricultural chemicals indoors, leaving toxic residues, or damaging their furniture. They look for signals of professionalism: certified accreditations, documented safety protocols, discreet unmarked vehicle options, and verified reviews.\n\nA custom BitWorks website provides that reassurance instantly. By presenting a clean, clinical aesthetic, authoritative safety documentation, and effortless contact channels, your website converts anxious searchers into confirmed, high-margin inspection bookings.',

    processTitle: 'Our 4-Step Pest Control Website Deployment Roadmap',
    processIntro:
      'We build your digital lead engine rapidly so your technicians can focus on eradicating pests.',
    processSteps: [
      {
        step: '01',
        title: 'Pest Services & Chemical Audit',
        description:
          'We review your target pest categories (termites, rodents, bedbugs), licensing credentials, and target commercial sectors.',
      },
      {
        step: '02',
        title: 'UX/UI Architecture & Pest Guide Design',
        description:
          'We craft an intuitive, high-conversion mobile design featuring diagnostic pest identification modules and emergency call triggers.',
      },
      {
        step: '03',
        title: 'Next.js Development & Local SEO Schema',
        description:
          'We code lightweight, responsive web pages and implement structured data to maximize visibility on Google Local Maps.',
      },
      {
        step: '04',
        title: 'Lead Testing & Production Launch',
        description:
          'We test form submissions, verify WhatsApp click routing, submit XML sitemaps to Google, and hand over complete administration.',
      },
    ],

    testimonials: [
      {
        name: 'Kennedy Mutua',
        role: 'Managing Director',
        company: 'SafeGuard Pest Management Nairobi',
        quote:
          'BitWorks built our fumigation website with a pest identification guide and WhatsApp instant photo intake. Our commercial restaurant retainers grew by 300%, and we now rank #1 on Google for termite control in Nairobi.',
        rating: 5,
      },
      {
        name: 'Richard Vance',
        role: 'Director',
        company: 'Vance Environmental Pest UK',
        quote:
          'The BPCA compliance presentation and emergency wasp removal landing pages generated an immediate flood of high-margin inquiries. BitWorks understands the trades better than any agency we’ve worked with.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can customers upload photos of insects or rodents for quick identification?',
        answer:
          'Yes! We build interactive diagnostic forms where clients snap a photo on their phone and upload it directly to your team via WhatsApp or email. Discover our [custom software and workflow integrations](/services/custom-software-development).',
      },
      {
        question: 'Will our website rank for specific pests like "termite treatment" or "bedbug fumigation"?',
        answer:
          'Yes, we create dedicated high-ranking landing pages for every major pest category you treat. Learn more about our deep search strategy on our [SEO optimization services](/services/seo-optimization) page.',
      },
      {
        question: 'Can you showcase our government pest control licenses and chemical safety certificates?',
        answer:
          'Absolutely. Displaying official regulatory approvals (like PCPB in Kenya, EPA in the US, or BPCA in the UK) is vital to building trust. You can also view our related [website design for cleaning companies](/website-design/cleaning-companies) for inspiration on hygiene and safety presentations.',
      },
      {
        question: 'Can we offer online booking for preventative quarterly pest inspections?',
        answer:
          'Yes, we integrate recurring booking tools that encourage homeowners and commercial property managers to subscribe to routine treatments. Read about our [business automation systems](/services/automation-integration).',
      },
      {
        question: 'How do you handle commercial contracts for restaurants and food processing plants?',
        answer:
          'We build dedicated B2B commercial pages detailing HACCP compliance, electronic service logbooks, and audit readiness. Check out our [e-commerce & retail industry solutions](/industries/e-commerce-retail) to see how we support commercial operations.',
      },
    ],

    relatedBusinessSlugs: ['cleaning-companies', 'plumbers', 'roofing-contractors', 'borehole-drilling'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Google Search Strategy', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Dominate the Local Pest Control Market?',
    ctaDescription:
      'Schedule a free 20-minute digital strategy consultation with our trade marketing specialists today. Get a concrete website blueprint and quote within 48 hours.',
    ctaButtonText: 'Claim Your Custom Pest Control Website Proposal',
  },

  // ─────────────────────────────────────────────────────────────
  // 5. SOLAR INSTALLATION COMPANIES
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'solar-companies',
    businessType: 'Solar Installation Companies',
    category: 'Home Services & Trades',
    categorySlug: 'home-services',

    titleTemplate: 'Website Design for Solar Installation Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'High-converting website design for solar energy installers in {city}. Interactive solar ROI calculators, battery storage showcases, and commercial solar quote funnels.',
    h1Template: 'Professional Website Design for Solar Installation Companies in {city}',
    keywords: [
      'solar installer website design',
      'solar company web developer',
      'solar energy website developer',
      'solar panel quote calculator',
      'commercial solar website design',
      'renewable energy web design',
    ],

    heroBadge: 'Clean Energy Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Interactive Solar ROI Estimator' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '$15k+', label: 'Average Inbound Project Value' },
    ],
    ogImageAlt: 'Modern solar energy contractor website mockup engineered by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Capture Booming Residential & Commercial Solar Demand in Kenya',
        heroSubheadline:
          'With soaring electricity tariffs and frequent blackouts, property owners are turning to solar. Capture high-budget residential villa owners and commercial factories with an interactive solar ROI calculator and EPRA-certified credibility.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Mombasa', 'Nakuru', 'Kisumu', 'Nanyuki', 'Eldoret'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Solar Website Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Solar & Battery Contractors',
        heroSubheadline:
          'Stand out in the competitive clean energy sector. Capture homeowners seeking federal tax credits, Tesla Powerwall integration, and commercial net-metering systems with interactive solar savings modeling.',
        primaryCity: 'Phoenix',
        cities: ['Phoenix', 'San Diego', 'Austin', 'Las Vegas', 'Denver', 'Tampa'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Book Solar Agency Consultation',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for MCS Certified Solar Installers in the UK',
        heroSubheadline:
          'Win profitable residential rooftop solar, battery storage retrofits, and commercial PPA installations with an authoritative, MCS-accredited web platform.',
        primaryCity: 'London',
        cities: ['London', 'Bristol', 'Birmingham', 'Manchester', 'Leeds', 'Southampton'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Solar Site Proposal',
      },
    },

    painPointsTitle: 'Why Selling High-Ticket Solar on Social Media Alone Fails',
    painPointsIntro:
      'Solar installations represent major capital investments ranging from several thousand to hundreds of thousands of dollars. Buyers do not make these decisions impulsively on social media without deep research.',
    painPoints: [
      {
        title: 'Complex Technical Value Hard to Convey on Social Posts',
        description:
          'Explaining inverter types, lithium battery lifecycles, and payback periods on Instagram or TikTok posts fails to convince analytical high-budget homeowners.',
        iconName: 'Zap',
      },
      {
        title: 'Losing Commercial Solar Tenders to Established Rivals',
        description:
          'Factory owners, flower farms, and commercial buildings require comprehensive engineering credentials, past generation data, and ROI calculations before inviting bids.',
        iconName: 'Building2',
      },
      {
        title: 'Unqualified Tire-Kickers Wasting Engineering Hours',
        description:
          'Fielding endless phone calls from clients who lack the roof space or budget for a proper solar system drains your engineers’ time from drafting profitable proposals.',
        iconName: 'Clock',
      },
      {
        title: 'Zero Local Search Visibility for High-Intent Queries',
        description:
          'When an affluent homeowner searches "best solar installer near me" or "commercial solar payback calculator", your company is invisible if you lack targeted SEO landing pages.',
        iconName: 'Search',
      },
    ],

    solutionTitle: 'Solar Websites Engineered for Education, Trust, and High-Ticket Conversion',
    solutionBody:
      'BitWorks builds high-performance web platforms engineered specifically for residential solar installers, commercial EPC contractors, and off-grid renewable energy specialists. We know that educated prospects turn into high-margin closed contracts. Our websites feature custom interactive Solar Savings Calculators that allow users to input their monthly electricity bill, select their building type, and instantly visualize estimated system sizes, battery capacities, and long-term financial savings. We present your engineering credentials, Tier-1 manufacturer partnerships (such as Victron, Growatt, Huawei, Tesla, and Canadian Solar), and showcase comprehensive project case studies detailing verified kilowatt-hour generation metrics.',
    solutionBullets: [
      'Custom interactive Solar ROI Calculator modeling monthly bill savings and payback horizons',
      'Split navigation funnels for residential homeowners, commercial enterprises, and agricultural farms',
      'Equipment catalog showcasing Tier-1 solar panels, hybrid inverters, and lithium battery banks',
      'Comprehensive project portfolio showcasing verified generation metrics and aerial drone photos',
      'Accreditation hub displaying government engineering certifications (EPRA, MCS, NABCEP)',
      'Direct integration with CRM systems to route qualified solar leads instantly to your sales engineers',
    ],

    featuresTitle: 'Essential Features Engineered Into Every BitWorks Solar Website',
    featuresIntro:
      'We combine mathematical credibility with intuitive clean-energy user experiences.',
    features: [
      {
        title: 'Interactive Solar Savings Calculator',
        description:
          'Allows prospective clients to drag a slider for their current monthly electric bill and instantly calculate their recommended solar capacity and estimated ROI.',
        iconName: 'DollarSign',
      },
      {
        title: 'Equipment & Tier-1 Brand Hub',
        description:
          'Detailed product specification pages explaining the warranties and efficiency ratings of your premium solar panels, inverters, and battery storage units.',
        iconName: 'Sun',
      },
      {
        title: 'Commercial EPC Project Showcase',
        description:
          'Case study layouts detailing peak megawatt-hour generation, CO2 emissions averted, and industrial cost amortization for corporate clients.',
        iconName: 'Building2',
      },
      {
        title: 'Financing & Tax Credit Guides',
        description:
          'Clear explanations of available government tax incentives, net-metering policies, and bank financing options to lower buying resistance.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Drone Video & Project Galleries',
        description:
          'Stunning aerial footage and high-resolution photo galleries illustrating neat rooftop arrays and clean industrial battery inverter rooms.',
        iconName: 'Camera',
      },
      {
        title: 'Roof Assessment Intake Funnel',
        description:
          'Multi-step quotation form allowing clients to drop a Google Maps pin on their roof and upload recent utility bills for an accurate estimate.',
        iconName: 'FileText',
      },
    ],

    benefitsTitle: 'How a Tailored Solar Website Drives Unprecedented Revenue',
    benefits: [
      {
        title: 'Win Five-Figure and Six-Figure Contracts',
        description:
          'Position your firm as an elite clean energy engineering consultancy, winning high-ticket residential estates and commercial manufacturing contracts.',
      },
      {
        title: 'Pre-Qualify Prospects Automatically',
        description:
          'Our interactive calculator captures electricity spend, roof type, and contact details before you send an engineer for an on-site solar audit.',
      },
      {
        title: 'Shorten Lengthy Sales Cycles',
        description:
          'Transparent educational content addresses battery lifespan, grid-tie regulations, and return on investment upfront, overcoming objections before the first meeting.',
      },
      {
        title: 'Dominate Regional Clean Energy Search',
        description:
          'Capture high-intent searches like "commercial solar installer" or "home solar battery installation near me" in your specific service towns.',
      },
      {
        title: 'Attract Authorized Manufacturer Partnerships',
        description:
          'Leading solar manufacturers choose certified installation partners who project technical authority and modern brand presentation.',
      },
      {
        title: 'Complete Source Code & Platform Ownership',
        description:
          'You retain full perpetual ownership of all web assets, calculators, and database records with zero monthly platform royalties.',
      },
    ],

    whyDigitalPresenceTitle: 'The Clean Energy Transition: Why Solar Installers Need Digital Leadership',
    whyDigitalPresenceBody:
      'The global shift toward renewable energy is accelerating at an unprecedented rate. Driven by volatile grid electricity tariffs, frequent power outages, and corporate sustainability mandates, property owners are actively seeking energy independence. However, purchasing a solar power system represents a complex technical and financial commitment. Clients must evaluate roof structural integrity, panel degradation rates, inverter warranties, and battery cycle depth.\n\nSolar companies that rely solely on door-to-door canvassing, informal referrals, or social media blurbs will inevitably lose the most profitable contracts to firms with transparent, authoritative web platforms. A property owner ready to spend \$20,000 on a residential solar and battery system will thoroughly inspect your website, study past project case studies, verify manufacturer certifications, and test your solar savings claims.\n\nA bespoke BitWorks solar website transforms complex renewable engineering into clear, compelling financial returns. We provide the technical credibility and conversion mechanics required to turn curious energy consumers into contracted solar installations.',

    processTitle: 'Our 4-Step Solar Website Delivery Roadmap',
    processIntro:
      'We build your digital platform with engineering precision so your installation squads can stay focused in the field.',
    processSteps: [
      {
        step: '01',
        title: 'Energy Specialization & Market Discovery',
        description:
          'We evaluate your equipment partnerships, target sectors (residential, C&I, off-grid), and local utility tariff structures.',
      },
      {
        step: '02',
        title: 'Calculator Design & UX Prototyping',
        description:
          'We design an intuitive, responsive user experience featuring custom solar ROI calculation logic and clear project galleries.',
      },
      {
        step: '03',
        title: 'Next.js Development & Energy Schema Coding',
        description:
          'We code your high-speed web application using modern Next.js architecture and implement local energy contractor structured metadata.',
      },
      {
        step: '04',
        title: 'Lead CRM Integration & Go-Live',
        description:
          'We test quote calculators, connect lead notifications to your sales CRM or WhatsApp, submit sitemaps to Google, and launch.',
      },
    ],

    testimonials: [
      {
        name: 'Brian Kiprop',
        role: 'Chief Technology Officer',
        company: 'SunPower Africa Systems',
        quote:
          'BitWorks built our solar web platform with an interactive KPLC bill savings calculator and commercial EPC portfolio. We closed two major industrial solar projects worth over 18M KES within 90 days of launching the new site.',
        rating: 5,
      },
      {
        name: 'Marcus Brody',
        role: 'Managing Partner',
        company: 'Brody Clean Energy UK',
        quote:
          'The solar ROI calculator BitWorks engineered for our site has generated over 400 qualified residential battery leads in just 4 months. Their technical depth and web design capability are unmatched.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can you build an interactive solar savings and ROI calculator for our website?',
        answer:
          'Yes! We build custom interactive calculators that estimate system size, battery requirements, and financial payback based on monthly electricity bills. Explore our [data analytics and AI capabilities](/services/data-analytics-ai) for advanced modeling tools.',
      },
      {
        question: 'Will our website help us rank on Google for commercial solar installations?',
        answer:
          'Yes. We create targeted B2B landing pages optimized for commercial and industrial solar keywords. Learn more about our deep search strategy on our [SEO optimization services](/services/seo-optimization) page.',
      },
      {
        question: 'Can clients drop a map pin on their roof or upload utility bills?',
        answer:
          'Yes, we integrate Google Maps API address autocompletes and document upload fields where prospects can attach electric bills. See our related work for [website design for electricians](/website-design/electricians).',
      },
      {
        question: 'Can you showcase our equipment brands like Victron, Growatt, and Huawei?',
        answer:
          'Absolutely. We design dedicated brand and product specification pages that highlight your authorized installer status. Discover our [custom software and portal development](/services/custom-software-development).',
      },
      {
        question: 'How do you handle residential versus commercial solar leads?',
        answer:
          'We design split user funnels on the homepage so residential homeowners find quick quote calculators while corporate facility directors are routed to formal engineering RFP forms. Check out our [business automation systems](/services/automation-integration).',
      },
    ],

    relatedBusinessSlugs: ['electricians', 'hvac-companies', 'roofing-contractors', 'borehole-drilling'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'SEO & Search Engine Marketing', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Lead the Clean Energy Revolution in Your Market?',
    ctaDescription:
      'Schedule a free 20-minute strategy session with our solar marketing architects today. Get a concrete technical website blueprint and proposal within 48 hours.',
    ctaButtonText: 'Claim Your Custom Solar Website Blueprint',
  },
];

