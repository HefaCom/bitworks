import type { BusinessLanding } from './types';

export const tradesData: BusinessLanding[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. HVAC & AIR CONDITIONING
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'hvac-companies',
    businessType: 'HVAC & Air Conditioning Companies',
    category: 'Technical & Specialist Trades',
    categorySlug: 'specialist-trades',

    titleTemplate: 'Website Design for HVAC & Air Conditioning Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'High-converting website design for HVAC and air conditioning contractors in {city}. Emergency cooling repairs, seasonal maintenance contracts, and commercial ventilation quote systems.',
    h1Template: 'Professional Website Design for HVAC & Air Conditioning Companies in {city}',
    keywords: [
      'HVAC website design',
      'air conditioning website developer',
      'HVAC contractor web design',
      'commercial refrigeration web developer',
      'AC repair website near me',
      'HVAC maintenance contract software',
    ],

    heroBadge: 'Climate Control Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Mobile Emergency Booking' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '48hrs', label: 'Turnkey Prototype Turnaround' },
    ],
    ogImageAlt: 'Modern HVAC contractor website mockup engineered by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win Commercial & Residential Air Conditioning Contracts Across Kenya',
        heroSubheadline:
          'From server room precision cooling in Nairobi to luxury hotel VRF installations in Mombasa. Capture high-value commercial AC maintenance retainers and emergency breakdown calls with an authoritative web presence.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Malindi'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Get HVAC Website Proposal',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Heating & Cooling Contractors',
        heroSubheadline:
          'Dominate seasonal heating and cooling peaks in your market. Convert emergency AC replacement calls, promote high-margin heat pump retrofits, and lock in annual maintenance agreements (AMAs).',
        primaryCity: 'Dallas',
        cities: ['Dallas', 'Phoenix', 'Houston', 'Atlanta', 'Denver', 'Las Vegas'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Schedule HVAC Strategy Call',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for F-Gas Certified HVAC & Refrigeration in the UK',
        heroSubheadline:
          'Win profitable commercial air conditioning, heat pump installations, and commercial cold room contracts with a compliance-led digital platform.',
        primaryCity: 'London',
        cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Glasgow', 'Sheffield'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free HVAC Site Proposal',
      },
    },

    painPointsTitle: 'Why Seasonal Revenue Swings Hurt Unprepared HVAC Contractors',
    painPointsIntro:
      'HVAC businesses experience severe peaks during heatwaves and winter freezes, followed by prolonged shoulder season slumps. Without a strategic digital asset, your business struggles with feast-or-famine cash flow.',
    painPoints: [
      {
        title: 'Severe Shoulder Season Revenue Drops',
        description:
          'Relying purely on emergency breakdown calls means when the weather is mild, your technicians sit idle. Without an automated system promoting recurring annual maintenance contracts, profit vanishes.',
        iconName: 'Calendar',
      },
      {
        title: 'Locked Out of Profitable Commercial RFPs',
        description:
          'Data centers, hospitals, and corporate office parks require documented F-Gas or engineering certifications, refrigerant safety logs, and verified project case studies before awarding maintenance tenders.',
        iconName: 'Building2',
      },
      {
        title: 'Missed Calls During Extreme Peak Heatwaves',
        description:
          'When temperatures spike, your phone lines get overwhelmed. Panicked property owners who get a busy tone immediately call the next contractor on Google Maps.',
        iconName: 'PhoneCall',
      },
      {
        title: 'Price Haggling on High-Efficiency Inverters',
        description:
          'Without interactive calculators demonstrating SEER energy efficiency ratings and electricity bill savings, customers default to choosing cheap, low-margin split units.',
        iconName: 'DollarSign',
      },
    ],

    solutionTitle: 'HVAC Websites Engineered for Predictable Revenue and Rapid Dispatch',
    solutionBody:
      'BitWorks builds high-performance web platforms engineered specifically for residential HVAC installers, commercial mechanical contractors, and industrial refrigeration specialists. We know that building a resilient HVAC business requires turning one-off emergency repair callers into contracted annual maintenance clients. Our websites feature smart maintenance contract sign-up modules, multi-stage commercial quote intake forms, equipment brand specification hubs (Daikin, Mitsubishi, Carrier, LG, Trane), and sticky emergency dispatch buttons for server room cooling failures. Every layout is calibrated for sub-second mobile loading so that when a building cooling system fails, your company is the first one they call.',
    solutionBullets: [
      'Automated Annual Maintenance Agreement (AMA) subscription sign-up funnels',
      'Interactive SEER energy savings calculator showing electrical bill reductions',
      'Split residential and commercial navigation for server rooms, VRF, and chillers',
      'Emergency cooling failure dispatch buttons pinned for rapid mobile access',
      'Equipment catalog showcasing authorized dealership status and factory warranties',
      'Local schema markup targeting "commercial AC maintenance" and "emergency HVAC near me"',
    ],

    featuresTitle: 'Technical Features Engineered Into Every BitWorks HVAC Website',
    featuresIntro:
      'We combine mechanical engineering credibility with conversion architecture that keeps your service vans on the road year-round.',
    features: [
      {
        title: 'Interactive SEER Savings Calculator',
        description:
          'Allows commercial and residential clients to compare old AC units against modern inverter heat pumps to see annual kilowatt-hour cost savings.',
        iconName: 'DollarSign',
      },
      {
        title: 'Maintenance Contract Portal',
        description:
          'Self-service subscription landing pages where facility managers and homeowners enroll in bi-annual coil cleaning, filter replacement, and gas top-up plans.',
        iconName: 'Calendar',
      },
      {
        title: 'Emergency Server Room Cooling Hub',
        description:
          'High-priority dispatch trigger for IT facilities, clinics, and supermarkets experiencing critical refrigeration or precision cooling outages.',
        iconName: 'Clock',
      },
      {
        title: 'Brand Partnership Badges',
        description:
          'Authorized dealer badges and warranty documentation for leading manufacturers including Daikin, Mitsubishi Electric, Carrier, and Gree.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Commercial Project Case Studies',
        description:
          'Detailed mechanical engineering portfolios detailing building tonnage, ductwork routing, sound dampening, and energy efficiency metrics.',
        iconName: 'Building2',
      },
      {
        title: 'Diagnostic Photo & Model Upload',
        description:
          'Allows customers to snap a photo of their outdoor compressor nameplate and submit it for rapid parts sourcing and repair estimates.',
        iconName: 'Search',
      },
    ],

    benefitsTitle: 'How a Custom HVAC Website Transforms Your Bottom Line',
    benefits: [
      {
        title: 'Flatten the Shoulder Season Slump',
        description:
          'Lock in hundreds of recurring residential and commercial preventative maintenance retainers to maintain steady monthly cash flow year-round.',
      },
      {
        title: 'Win Five-Figure Commercial VRF Projects',
        description:
          'Position your firm as an elite mechanical engineering contractor, securing high-ticket corporate office and hotel chillers.',
      },
      {
        title: 'Higher Ticket System Replacements',
        description:
          'Educate clients on the long-term economics of high-efficiency inverter systems rather than low-margin temporary patch repairs.',
      },
      {
        title: 'Capture 24/7 Emergency Breakdowns',
        description:
          'Mobile-first responsive design ensures customers whose AC fails during blistering heat can book an emergency service truck instantly.',
      },
      {
        title: 'Dominate Regional HVAC Search Intent',
        description:
          'Rank #1 for commercial cooling, ventilation design, and emergency air conditioning across your primary operating cities.',
      },
      {
        title: 'Full Intellectual Property Ownership',
        description:
          'You retain 100% legal ownership of your domain, web code, customer leads, and database with zero third-party software lock-in.',
      },
    ],

    whyDigitalPresenceTitle: 'The Business Case for High-Performance HVAC Web Architecture',
    whyDigitalPresenceBody:
      'Heating, ventilation, and air conditioning represent one of the most operationally critical systems in modern real estate. When an air conditioning unit fails in a corporate server room, millions of dollars in IT hardware are jeopardized. When cooling fails in a busy hospital ward or hotel lobby, customer dissatisfaction is immediate and devastating. In these critical moments, facility directors do not browse social media; they search Google for verified, certified mechanical contractors.\n\nFurthermore, the HVAC sector is undergoing a massive transformation driven by decarbonization, heat pump adoption, and smart building BMS integrations. Capturing these profitable retrofits requires a digital platform that can clearly communicate engineering capacity, airflow calculations, and energy payback.\n\nA custom BitWorks HVAC website bridges the gap between raw emergency search traffic and long-term commercial service retainers. We position your firm as the regional authority in climate engineering.',

    processTitle: 'Our 4-Step HVAC Website Deployment Blueprint',
    processIntro:
      'We handle all technical development and local SEO configurations so your technicians can remain focused in the field.',
    processSteps: [
      {
        step: '01',
        title: 'Mechanical Capabilities Audit',
        description:
          'We review your equipment brand partnerships, commercial licensing, maintenance agreement structures, and local service territory.',
      },
      {
        step: '02',
        title: 'UI/UX Architecture & Calculator Design',
        description:
          'We craft a clean, high-contrast digital interface featuring maintenance contract funnels and interactive SEER calculators.',
      },
      {
        step: '03',
        title: 'Next.js Development & Schema Integration',
        description:
          'We build your responsive website using cutting-edge Next.js architecture, applying local contractor SEO and structured schema markup.',
      },
      {
        step: '04',
        title: 'Dispatch Routing & Production Launch',
        description:
          'We test emergency call triggers, connect WhatsApp lead routing, submit XML sitemaps to Google, and launch.',
      },
    ],

    testimonials: [
      {
        name: 'Eng. Patrick Mwangi',
        role: 'Operations Director',
        company: 'CoolMaster Engineering Nairobi',
        quote:
          'BitWorks built our commercial HVAC website with VRF project showcases and automated maintenance contract sign-ups. We signed 42 new corporate maintenance contracts in our first quarter after launch.',
        rating: 5,
      },
      {
        name: 'Liam Gallagher',
        role: 'Managing Director',
        company: 'Gallagher Climate Control UK',
        quote:
          'The F-Gas compliance presentation and commercial refrigeration breakdown pages BitWorks designed generated an immediate flood of high-margin inquiries. Our inbound quote conversion rate doubled.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can customers sign up for recurring HVAC maintenance contracts on the website?',
        answer:
          'Yes! We build automated subscription funnels where residential and commercial clients can select bi-annual or quarterly maintenance plans with recurring billing. Learn more about our [business automation systems](/services/automation-integration).',
      },
      {
        question: 'Will our HVAC website rank on Google for commercial air conditioning installation?',
        answer:
          'Yes. We build dedicated commercial landing pages targeting keywords like "VRF installation", "chiller maintenance", and "precision cooling". Discover our [SEO optimization services](/services/seo-optimization) for deep technical search strategies.',
      },
      {
        question: 'Can you display our authorized dealer status for brands like Daikin and Mitsubishi?',
        answer:
          'Absolutely. We design branded equipment hubs highlighting your factory-certified technician credentials and extended warranties. You can also view our related [website design for electricians](/website-design/electricians) to see how technical trades present certifications.',
      },
      {
        question: 'How do you handle emergency breakdown calls during heatwaves?',
        answer:
          'We install mobile-sticky emergency call banners that connect panicking property managers directly to your on-call dispatch desk with a single tap. See our related work for [website design for plumbers](/website-design/plumbers).',
      },
      {
        question: 'Can we integrate an interactive SEER energy savings calculator?',
        answer:
          'Yes, we can engineer custom calculators that show customers how much money they will save on electricity by replacing their old cooling systems with modern inverters. Check out our [data analytics and AI services](/services/data-analytics-ai).',
      },
    ],

    relatedBusinessSlugs: ['electricians', 'solar-companies', 'plumbers', 'roofing-contractors'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Search Strategy', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Eliminate the Seasonal Slump in Your HVAC Business?',
    ctaDescription:
      'Schedule a free 20-minute digital strategy consultation with our trade marketing specialists today. We will deliver a customized HVAC website blueprint within 48 hours.',
    ctaButtonText: 'Claim Your Custom HVAC Website Blueprint',
  },

  // ─────────────────────────────────────────────────────────────
  // 2. ROOFING CONTRACTORS
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'roofing-contractors',
    businessType: 'Roofing Contractors',
    category: 'Technical & Specialist Trades',
    categorySlug: 'specialist-trades',

    titleTemplate: 'Website Design for Roofing Contractors in {city} | BitWorks',
    metaDescriptionTemplate:
      'High-converting website design for roofing companies and waterproofing contractors in {city}. Free roof inspection funnels, storm damage repair, and visual project galleries.',
    h1Template: 'Professional Website Design for Roofing Contractors in {city}',
    keywords: [
      'roofing website design',
      'roofing contractor web developer',
      'roof repair website developer',
      'commercial roofing web design',
      'roof inspection quote funnel',
      'waterproofing contractor website',
    ],

    heroBadge: 'Structural Roofing Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Interactive Project Galleries' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '$12k+', label: 'Average Inbound Job Size' },
    ],
    ogImageAlt: 'Modern roofing contractor website mockup designed by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win High-Ticket Residential & Commercial Roofing Projects in Kenya',
        heroSubheadline:
          'Showcase stone-coated tiles, box profile sheets, concrete waterproofing, and commercial warehouse trusses. Turn storm season leaks into profitable full roof replacements across Nairobi, Kiambu, and Mombasa.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Kiambu', 'Mombasa', 'Nakuru', 'Eldoret', 'Machakos'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Roofing Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Roofing & Storm Restoration Pros',
        heroSubheadline:
          'Capture high-margin hail and wind damage insurance claims, shingle replacements, and commercial TPO flat roofs with an authoritative, local-first web platform.',
        primaryCity: 'Denver',
        cities: ['Denver', 'Dallas', 'Houston', 'Minneapolis', 'Atlanta', 'Kansas City'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Schedule Roofing Strategy Call',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for NFRC Registered Roofing Contractors in the UK',
        heroSubheadline:
          'Win profitable slate re-roofing, flat roof EPDM installations, chimney repairs, and commercial cladding projects with an authoritative, compliance-led digital presence.',
        primaryCity: 'London',
        cities: ['London', 'Birmingham', 'Leeds', 'Manchester', 'Bristol', 'Edinburgh'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Roofing Proposal',
      },
    },

    painPointsTitle: 'Why Roofing Contractors Struggle Without an Authoritative Website',
    painPointsIntro:
      'Roofing is a high-ticket, high-consequence service. When property owners invest thousands in a new roof or storm repair, they demand absolute proof of craftsmanship, insurance, and warranties.',
    painPoints: [
      {
        title: 'Compete on Price Against Low-Quality Handymen',
        description:
          'Without a stunning digital portfolio showcasing structural timber trusses, membrane waterproofing, and certified tiles, clients treat your quote like an everyday handyman repair.',
        iconName: 'DollarSign',
      },
      {
        title: 'Inability to Showcase High-Altitude Craftsmanship',
        description:
          'Homeowners cannot easily climb onto their roof to inspect your workmanship. Without high-definition drone footage and before-and-after galleries on your site, your quality remains invisible.',
        iconName: 'Camera',
      },
      {
        title: 'Missing Out on Profitable Storm Season Surges',
        description:
          'Following severe hail, high winds, or heavy rains, thousands of property owners search Google for emergency leak repair. Without a top-ranking mobile website, competitors get those calls.',
        iconName: 'Clock',
      },
      {
        title: 'Wasted Fuel on Unqualified Roof Inspections',
        description:
          'Driving two hours across town to inspect a minor gutter leak that generates negligible profit drains your estimators’ valuable time.',
        iconName: 'Truck',
      },
    ],

    solutionTitle: 'Roofing Websites Engineered for Maximum Visual Proof and High-Ticket Leads',
    solutionBody:
      'BitWorks designs high-performance web platforms tailored specifically for residential roofing companies, commercial flat roofers, and storm damage restoration contractors. We recognize that trust and visual evidence are the twin pillars of closing roofing contracts. Our platforms feature interactive before-and-after project sliders, aerial drone video showcases, material selection guides (shingles, metal standing seam, slate, concrete tiles, TPO membrane), and free digital roof inspection request funnels. We incorporate address autocomplete with Google Maps satellite imagery integration, allowing homeowners to drop a pin on their property and upload leak photos for a preliminary assessment.',
    solutionBullets: [
      'Interactive Before-and-After photo comparison sliders showcasing completed roof overhauls',
      'Satellite roof locator tool allowing clients to pin their home and upload damage photos',
      'Comprehensive material selection guides explaining warranties, lifespan, and wind ratings',
      'Dedicated storm damage emergency landing pages with insurance claim filing guidance',
      'Prominent placement of manufacturer certifications (GAF, Owens Corning, NFRC, NCA)',
      'Local SEO architecture engineered to dominate suburb-level "roof replacement near me" searches',
    ],

    featuresTitle: 'Essential Features Engineered Into Every BitWorks Roofing Website',
    featuresIntro:
      'We pack your website with practical conversion tools that transform casual searchers into scheduled on-site inspection appointments.',
    features: [
      {
        title: 'Interactive Project Transformation Sliders',
        description:
          'Interactive split-screen sliders showing storm-damaged, mossy roofs transformed into pristine architectural masterpieces.',
        iconName: 'Camera',
      },
      {
        title: 'Roof Material Visualizer & Guide',
        description:
          'Educational guides detailing durability, aesthetics, and price points of clay tiles, asphalt shingles, stone-coated metal, and EPDM.',
        iconName: 'Home',
      },
      {
        title: 'Free Digital Roof Inspection Funnel',
        description:
          'A multi-step intake form that collects roof pitch, approximate age, leak symptoms, and contact details, pre-qualifying the lead.',
        iconName: 'FileText',
      },
      {
        title: 'Warranty & Manufacturer Certifications',
        description:
          'Accreditation badges showcasing master installer status, 25-to-50-year material warranties, and public liability insurance.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Storm Damage Insurance Guide',
        description:
          'Step-by-step guidance educating homeowners on how your team assists with insurance adjusters, minimizing out-of-pocket stress.',
        iconName: 'DollarSign',
      },
      {
        title: 'Commercial Flat Roofing Portal',
        description:
          'Dedicated section for industrial warehouses, shopping complexes, and schools requiring TPO, PVC, and bitumen waterproofing.',
        iconName: 'Building2',
      },
    ],

    benefitsTitle: 'How a Tailored Roofing Website Drives Unprecedented Revenue',
    benefits: [
      {
        title: 'Close High-Ticket \$10,000+ Re-Roofing Contracts',
        description:
          'Present a sophisticated, highly legitimate brand that convinces homeowners to invest in premium roof replacements rather than cheap patch jobs.',
      },
      {
        title: 'Win Commercial Waterproofing Tenders',
        description:
          'Industrial developers and property managers require detailed waterproofing technical data before awarding warehouse roofing contracts.',
      },
      {
        title: 'Pre-Qualify Leads Before Sending Estimators',
        description:
          'Collect roof photos, address satellite pins, and leak descriptions upfront, eliminating wasted drives for minor repairs.',
      },
      {
        title: 'Dominate Post-Storm Local Search Traffic',
        description:
          'Capture the immediate surge in search traffic when severe weather hits your service territory and property owners search for leak repairs.',
      },
      {
        title: 'Direct Inbound WhatsApp & Phone Routing',
        description:
          'Connect motivated homeowners directly to your senior estimators or project managers with zero communication friction.',
      },
      {
        title: '100% Code & Digital Asset Ownership',
        description:
          'You retain full legal ownership of your website, project photos, domain, and client database with zero ongoing platform licensing fees.',
      },
    ],

    whyDigitalPresenceTitle: 'The Economic Case for a Professional Roofing Digital Presence',
    whyDigitalPresenceBody:
      'A roof is the single most critical structural protective barrier of any building. When a roof develops a persistent leak or sustains severe storm damage, the threat to interior ceilings, expensive flooring, and structural timber frames creates immediate urgency for property owners. However, because roof replacements represent a major financial commitment, homeowners are terrified of rogue, uninsured "storm chasers" who provide shoddy work and disappear.\n\nTo protect their investment, property owners conduct extensive online due diligence. They search for local roofing contractors, scrutinize customer reviews, review past project galleries, and verify licensing and manufacturer certifications. If your company lacks an authoritative, modern website, potential clients will assume you operate an informal, high-risk business and will award the contract to a competitor.\n\nA bespoke BitWorks roofing website provides immediate reassurance. We showcase your certified master installer credentials, transparent warranties, and high-resolution drone galleries, turning hesitant searchers into confirmed roof replacement contracts.',

    processTitle: 'Our 4-Step Roofing Website Deployment Framework',
    processIntro:
      'We build your digital lead engine rapidly so your crews can stay focused on the roof.',
    processSteps: [
      {
        step: '01',
        title: 'Services & Territory Discovery',
        description:
          'We review your core material specialties (metal, shingles, tiles, TPO), target geographic territory, and competitor landscape.',
      },
      {
        step: '02',
        title: 'Visual Portfolio & Funnel Architecture',
        description:
          'We design an intuitive, high-contrast mobile user experience featuring interactive before/after sliders and free inspection forms.',
      },
      {
        step: '03',
        title: 'Next.js Development & Local SEO Schema',
        description:
          'We code your high-speed web application using modern Next.js architecture and implement local roofing contractor structured metadata.',
      },
      {
        step: '04',
        title: 'Inspection Testing & Go-Live',
        description:
          'We test quote forms, verify photo uploads, submit sitemaps to Google Search Console, and launch your lead generation engine.',
      },
    ],

    testimonials: [
      {
        name: 'James Kariuki',
        role: 'Managing Director',
        company: 'Apex Roofing & Waterproofing Nairobi',
        quote:
          'BitWorks built our roofing website with drone video galleries and an instant inspection booking form. We closed three commercial warehouse re-roofing projects worth over 8.5M KES within 60 days of launching.',
        rating: 5,
      },
      {
        name: 'Darren Hughes',
        role: 'Founder',
        company: 'Hughes Slate & Flat Roofing UK',
        quote:
          'The NFRC certification showcase and interactive before/after sliders BitWorks created doubled our conversion rate on domestic re-roofing estimates. Best marketing investment we’ve made.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can prospective clients upload photos of their roof leaks for an estimate?',
        answer:
          'Yes! We build interactive inspection forms where homeowners snap photos from the ground or attic and upload them directly to your estimators. Explore our [custom web & mobile development](/services/web-mobile-development).',
      },
      {
        question: 'Will our roofing website rank on Google when storms hit our service territory?',
        answer:
          'Yes. We build dedicated storm damage and emergency leak repair landing pages optimized for rapid local discovery. Learn more about our deep search strategy on our [SEO optimization services](/services/seo-optimization) page.',
      },
      {
        question: 'Can you showcase our manufacturer warranties and certifications?',
        answer:
          'Absolutely. We prominently display factory certifications (such as GAF, Owens Corning, NFRC, or NCA contractor badges) and warranty seals. You can also view our related [website design for solar companies](/website-design/solar-companies) to see how clean energy roof installations are showcased.',
      },
      {
        question: 'Can we offer separate sections for residential re-roofing and commercial flat roofing?',
        answer:
          'Yes, we create dedicated split funnels so homeowners find shingle and tile guides while warehouse managers are directed to TPO, EPDM, and commercial waterproofing specifications. Read about our [business automation systems](/services/automation-integration).',
      },
      {
        question: 'How do you handle emergency leak calls during heavy rain?',
        answer:
          'We install mobile-sticky emergency call banners that allow panicked homeowners to connect with your emergency tarping and repair crew with a single touch. See our related work for [website design for plumbers](/website-design/plumbers).',
      },
    ],

    relatedBusinessSlugs: ['solar-companies', 'plumbers', 'hvac-companies', 'cctv-security'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'SEO & Search Engine Marketing', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Win More High-Ticket Roofing Contracts?',
    ctaDescription:
      'Schedule a free 20-minute strategy session with our trade marketing architects today. We will deliver a customized roofing website proposal within 48 hours.',
    ctaButtonText: 'Claim Your Custom Roofing Website Blueprint',
  },

  // ─────────────────────────────────────────────────────────────
  // 3. BOREHOLE DRILLING
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'borehole-drilling',
    businessType: 'Borehole Drilling Companies',
    category: 'Technical & Specialist Trades',
    categorySlug: 'specialist-trades',

    titleTemplate: 'Website Design for Borehole Drilling Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'Professional website design for borehole drilling and hydrogeological survey companies in {city}. Geological survey booking, solar pump calculators, and commercial water projects.',
    h1Template: 'Professional Website Design for Borehole Drilling Companies in {city}',
    keywords: [
      'borehole drilling website design',
      'borehole contractor web developer',
      'water well drilling web design',
      'hydrogeological survey website',
      'commercial borehole drilling marketing',
      'solar water pump website design',
    ],

    heroBadge: 'Water Infrastructure Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Geological Portfolio Showcase' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '$10k+', label: 'Average Inbound Project Value' },
    ],
    ogImageAlt: 'Modern borehole drilling contractor website mockup designed by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win High-Value Borehole Drilling & Solar Pumping Projects in Kenya',
        heroSubheadline:
          'Target commercial agricultural farms, residential gated communities, real estate developments, and institutions across Nairobi, Kajiado, Machakos, and the Rift Valley with an authoritative, engineering-led digital presence.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Kajiado', 'Machakos', 'Nakuru', 'Naivasha', 'Eldoret'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Borehole Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Water Well Drilling Contractors',
        heroSubheadline:
          'Capture high-margin residential water well drilling, agricultural irrigation wells, commercial pump installations, and groundwater filtration projects across your service territory.',
        primaryCity: 'Austin',
        cities: ['Austin', 'San Antonio', 'Phoenix', 'Fresno', 'Boise', 'Dallas'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Book Well Drilling Consultation',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for UK Commercial Water Borehole & Geothermal Drilling',
        heroSubheadline:
          'Win commercial private water supplies, agricultural irrigation boreholes, and geothermal ground source heat pump drilling contracts with an authoritative web presence.',
        primaryCity: 'London',
        cities: ['London', 'Birmingham', 'Bristol', 'Norwich', 'Leeds', 'Edinburgh'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Drilling Proposal',
      },
    },

    painPointsTitle: 'Why Borehole Contractors Lose Out on Million-Shilling Projects',
    painPointsIntro:
      'Borehole drilling is a high-capital civil engineering project. Potential clients will not commit millions to drilling rigs without verifying geological expertise, past yields, and statutory environmental permits.',
    painPoints: [
      {
        title: 'Zero Online Proof of Rig Capacity and Machinery',
        description:
          'Clients want to see rotary drilling rigs, mud pumps, and air compressors in action. Without an active project gallery, clients assume you are an unlicensed broker.',
        iconName: 'Truck',
      },
      {
        title: 'Losing High-Budget Agricultural & Commercial Tenders',
        description:
          'Flower farms, schools, and commercial bottling plants require formal hydrogeological survey reports, WRMA/NEMA permits, and yield test logs before contracting.',
        iconName: 'Building2',
      },
      {
        title: 'Inability to Explain Technical Drilling Phases',
        description:
          'Clients do not understand why costs vary between hydrogeological surveys, drilling per meter, casing, pump testing, and solar power integration.',
        iconName: 'Droplets',
      },
      {
        title: 'Wasted Time on Dry-Hole Skepticism',
        description:
          'Without educational content explaining geological surveying techniques and yield probability, prospects hesitate out of fear of drilling dry holes.',
        iconName: 'ShieldCheck',
      },
    ],

    solutionTitle: 'Borehole Websites Engineered for Technical Authority and Project Conversion',
    solutionBody:
      'BitWorks builds high-performance web platforms engineered specifically for commercial borehole drilling contractors, hydrogeological surveyors, and solar water pump engineers. We know that prospective clients need clear, transparent guidance through the complete borehole lifecycle: hydrogeological survey, statutory NEMA and water resource licensing, rotary or percussion drilling, steel or PVC casing installation, 24-hour yield test analysis, water chemical testing, and solar submersible pump installation. Our websites feature interactive Borehole Cost Estimation calculators, map-based geological yield portfolios, and streamlined intake forms for residential estates and commercial irrigation developers.',
    solutionBullets: [
      'Interactive Borehole Project Lifecycle guide educating clients from survey to clean tap water',
      'Map-based Past Project Portfolio displaying completed borehole depths and yield outputs',
      'Dedicated section for solar submersible pump installations and water purification systems',
      'Statutory compliance hub detailing environmental (NEMA, WRMA) permitting assistance',
      'Multi-step quotation intake form collecting property location, acreage, and water usage needs',
      'Local SEO architecture engineered to rank for regional groundwater and well drilling searches',
    ],

    featuresTitle: 'Essential Features Engineered Into Every Borehole Drilling Website',
    featuresIntro:
      'We pack your website with practical technical modules that prove engineering capability and attract high-budget infrastructure contracts.',
    features: [
      {
        title: 'Interactive Project Depth & Yield Map',
        description:
          'An interactive territory map showing verified depths (e.g. 150m–300m) and cubic meters per hour yield achievements in specific regions.',
        iconName: 'Droplets',
      },
      {
        title: 'Drilling Rig & Machinery Showcase',
        description:
          'High-resolution photo and video galleries showcasing your heavy-duty hydraulic drilling rigs, support trucks, and air compressors.',
        iconName: 'Truck',
      },
      {
        title: 'Complete Borehole Lifecycle Guide',
        description:
          'Step-by-step educational breakdown: hydrogeological survey, EIA permits, drilling, test pumping, and water quality analysis.',
        iconName: 'FileText',
      },
      {
        title: 'Solar Water Pumping Integration Hub',
        description:
          'Dedicated pages explaining hybrid and solar submersible pumps (Grundfos, Dayliff) that eliminate recurring grid electrical bills.',
        iconName: 'Sun',
      },
      {
        title: 'Hydrogeological Survey Booking Form',
        description:
          'Intake questionnaire allowing clients to submit plot numbers, geographic coordinates, and property dimensions to schedule site visits.',
        iconName: 'Calendar',
      },
      {
        title: 'Water Treatment & Filtration Module',
        description:
          'Showcase reverse osmosis, iron removal, and chlorination solutions for boreholes with saline or mineralized groundwater.',
        iconName: 'Sparkles',
      },
    ],

    benefitsTitle: 'How a Tailored Borehole Website Transforms Your Contracting Business',
    benefits: [
      {
        title: 'Win Six-Figure and Multi-Million Projects',
        description:
          'Position your company as an elite civil water engineering contractor, winning large-scale agricultural irrigation, school, and factory tenders.',
      },
      {
        title: 'Attract Turnkey Drilling & Equipping Contracts',
        description:
          'Promote full end-to-end packages: survey, drilling, casing, solar pump equipping, and elevated tank piping, maximizing profit per site.',
      },
      {
        title: 'Eliminate Dry-Hole Hesitation',
        description:
          'Educate prospects on scientific geophysical resistivity surveying, instilling confidence that your team maximizes water strike probability.',
      },
      {
        title: 'Dominate Regional Groundwater Search Queries',
        description:
          'Capture high-intent searches for borehole drilling in specific counties, agricultural corridors, and residential suburbs.',
      },
      {
        title: 'Direct WhatsApp Inquiries to Senior Geologists',
        description:
          'Connect motivated land owners directly to your hydrogeologists or operations desk with one tap from their mobile phone.',
      },
      {
        title: 'Complete Intellectual Property Ownership',
        description:
          'You retain 100% legal ownership of your website, project data, domain, and client inquiries with zero recurring platform royalties.',
      },
    ],

    whyDigitalPresenceTitle: 'The Strategic Imperative for Modern Borehole Contractors',
    whyDigitalPresenceBody:
      'Water security is the foundational prerequisite for commercial agriculture, industrial production, and residential community development. With municipal water grids facing frequent rationing and supply disruptions, private borehole drilling has transitioned from an elite luxury into an essential infrastructure necessity.\n\nHowever, drilling a borehole is a major capital investment fraught with perceived risk. Landowners worry about spending substantial sums only to strike a dry formation, hit highly saline unpotable water, or run afoul of environmental regulators. In this environment, clients demand proof of engineering competence before awarding tenders. They inspect websites for evidence of modern hydraulic rotary rigs, hydrogeological credentials, water testing laboratory data, and verified yield records.\n\nA bespoke BitWorks borehole website provides that authoritative scientific reassurance. We transform complex hydrogeology into a clear, transparent contracting process that wins the trust of high-net-worth estate owners, agricultural enterprises, and corporate developers.',

    processTitle: 'Our 4-Step Borehole Website Delivery Blueprint',
    processIntro:
      'We build your digital platform with engineering rigor so your drilling crews can stay operating on site.',
    processSteps: [
      {
        step: '01',
        title: 'Machinery & Survey Audit',
        description:
          'We evaluate your drilling rig capacities, hydrogeological surveying technology, solar pump brands, and target regional territories.',
      },
      {
        step: '02',
        title: 'Geological UX & Lifecycle Architecture',
        description:
          'We design an intuitive, high-contrast mobile user experience featuring step-by-step drilling guides and interactive project maps.',
      },
      {
        step: '03',
        title: 'Next.js Development & Schema Coding',
        description:
          'We code your high-speed web application using modern Next.js architecture and implement local civil engineering structured metadata.',
      },
      {
        step: '04',
        title: 'Survey Intake Testing & Launch',
        description:
          'We test quote forms, verify geographic coordinates submission, submit sitemaps to Google Search Console, and launch.',
      },
    ],

    testimonials: [
      {
        name: 'Geol. Evans Kipkorir',
        role: 'Managing Director',
        company: 'Rift Drilling & Water Solutions',
        quote:
          'BitWorks built our borehole contracting website with an interactive project yield map and solar pump calculator. We secured two large commercial agricultural borehole contracts in Naivasha worth over 12M KES within 90 days.',
        rating: 5,
      },
      {
        name: 'Alastair Campbell',
        role: 'Director',
        company: 'Caledonian Water Wells UK',
        quote:
          'The commercial groundwater presentation and geological survey booking funnel BitWorks developed generated an immediate surge in farm irrigation inquiries. Outstanding technical execution.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can clients submit their property coordinates to check borehole feasibility?',
        answer:
          'Yes! We build interactive intake forms where clients can drop a pin on Google Maps or input their plot coordinates to request a preliminary hydrogeological desktop assessment. Explore our [custom software and mapping integrations](/services/custom-software-development).',
      },
      {
        question: 'Will our borehole website rank on Google in specific agricultural counties?',
        answer:
          'Yes. We build targeted regional landing pages optimized for county-level and town-level groundwater searches. Discover our [SEO optimization services](/services/seo-optimization) for deep technical search strategies.',
      },
      {
        question: 'Can you showcase solar water pumping solutions alongside drilling?',
        answer:
          'Absolutely. We design dedicated sections showcasing solar submersible pumps (Grundfos, Dayliff) and inverter solar arrays that eliminate power bills. You can also view our related [website design for solar companies](/website-design/solar-companies).',
      },
      {
        question: 'Can we explain the statutory permit process (NEMA, WRMA) on our website?',
        answer:
          'Yes, we build dedicated compliance pages explaining Environmental Impact Assessments (EIA), Water Resources Authority authorizations, and hydrogeological survey reports, positioning your company as an end-to-end turnkey partner.',
      },
      {
        question: 'How do you handle commercial versus residential borehole inquiries?',
        answer:
          'We build split funnels on the website so residential homeowners can book a simple domestic survey while commercial flower farms and institutions can submit detailed multi-borehole RFPs. Learn about our [business automation systems](/services/automation-integration).',
      },
    ],

    relatedBusinessSlugs: ['solar-companies', 'plumbers', 'roofing-contractors', 'hvac-companies'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Google Search Strategy', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Win More High-Ticket Water Drilling Contracts?',
    ctaDescription:
      'Schedule a free 20-minute digital strategy consultation with our trade marketing architects today. Get a concrete borehole website blueprint and proposal within 48 hours.',
    ctaButtonText: 'Claim Your Custom Borehole Website Blueprint',
  },

  // ─────────────────────────────────────────────────────────────
  // 4. CCTV & SECURITY INSTALLATION
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'cctv-security',
    businessType: 'CCTV & Security Installation Companies',
    category: 'Technical & Specialist Trades',
    categorySlug: 'specialist-trades',

    titleTemplate: 'Website Design for CCTV & Security Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'High-converting website design for CCTV, access control, and electronic security contractors in {city}. Surveillance product catalogues, security package builders, and commercial quotation funnels.',
    h1Template: 'Professional Website Design for CCTV & Security Companies in {city}',
    keywords: [
      'CCTV website design',
      'security company web developer',
      'access control website developer',
      'surveillance installer web design',
      'smart alarm website developer',
      'commercial security system marketing',
    ],

    heroBadge: 'Electronic Security Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Interactive Package Builder' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '48hrs', label: 'Turnkey Prototype Turnaround' },
    ],
    ogImageAlt: 'Modern CCTV and security installation website mockup engineered by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win Commercial & Residential Electronic Security Projects in Kenya',
        heroSubheadline:
          'From commercial access control and biometric time attendance in Nairobi to high-end residential IP camera systems and electric fencing across Kiambu and Mombasa. Turn local Google searches into high-margin security installations.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Kiambu', 'Mombasa', 'Nakuru', 'Kisumu', 'Eldoret'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Security Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Commercial Security & CCTV Integrators',
        heroSubheadline:
          'Capture high-margin commercial surveillance, NDAA-compliant IP cameras, cloud access control, and smart commercial alarm monitoring contracts across your territory.',
        primaryCity: 'Atlanta',
        cities: ['Atlanta', 'Dallas', 'Houston', 'Miami', 'Phoenix', 'Chicago'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Book Security Strategy Call',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for SSAIB & NSI Certified Security Installers in the UK',
        heroSubheadline:
          'Win commercial CCTV contracts, access control systems, intruder alarms, and integrated smart security projects with an authoritative, compliance-led web presence.',
        primaryCity: 'London',
        cities: ['London', 'Manchester', 'Birmingham', 'Leeds', 'Bristol', 'Glasgow'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Security Proposal',
      },
    },

    painPointsTitle: 'Why Traditional Security Installers Struggle to Grow',
    painPointsIntro:
      'Security is built entirely on trust and technical sophistication. If your digital presence looks like an informal electronics seller, commercial enterprises and affluent homeowners will never entrust you with their property safety.',
    painPoints: [
      {
        title: 'Treated Like Street-Corner Hardware Resellers',
        description:
          'Without an authoritative digital platform explaining network architecture, AI motion detection, and encrypted storage, clients treat your cameras like generic off-the-shelf electronics.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Locked Out of Commercial Access Control Tenders',
        description:
          'Corporate office parks, banks, and schools require turnstiles, biometric door controllers, and multi-branch centralized monitoring. They will never invite unverified contractors to bid.',
        iconName: 'Building2',
      },
      {
        title: 'Inability to Explain Technical Feature Differences',
        description:
          'Clients do not understand why a 4K IP PoE camera with color night vision and AI vehicle detection costs more than a cheap analog CCTV kit.',
        iconName: 'Camera',
      },
      {
        title: 'Missed Opportunities for Recurring Monitoring Revenue',
        description:
          'Relying purely on one-off hardware installation fees limits growth. Without automated systems promoting recurring remote video monitoring and maintenance, cash flow stalls.',
        iconName: 'DollarSign',
      },
    ],

    solutionTitle: 'Security Websites Engineered for Technical Authority and High-Value Packages',
    solutionBody:
      'BitWorks designs high-performance web platforms engineered specifically for electronic security integrators, CCTV installers, and commercial access control contractors. We understand that security buyers are looking for deterrence, reliability, and remote smartphone control. Our websites feature interactive Security System Package Builders that allow customers to select camera counts (4-channel, 8-channel, 16-channel), night vision capabilities, storage durations, and biometric door access points to receive an instant transparent quotation. We showcase authorized manufacturer partnerships (Hikvision, Dahua, Uniview, Axis, ZKTeco), provide live demo video comparisons, and build dedicated B2B commercial tender intake portals.',
    solutionBullets: [
      'Interactive Security System Package Builder allowing clients to configure camera and NVR packages',
      'Split navigation funnels for residential smart homes vs. commercial access control and turnstiles',
      'Manufacturer specification hubs for Hikvision, Dahua, Axis, and ZKTeco enterprise gear',
      'Interactive visual resolution comparison tool illustrating 1080p vs. 4K facial and license plate clarity',
      'Dedicated section for recurring remote monitoring contracts and annual maintenance SLA plans',
      'Local SEO architecture engineered to dominate searches like "commercial CCTV installation near me"',
    ],

    featuresTitle: 'Essential Features Engineered Into Every BitWorks Security Website',
    featuresIntro:
      'We combine electronic engineering credibility with intuitive conversion architecture that pre-qualifies security buyers.',
    features: [
      {
        title: 'Interactive Security Package Builder',
        description:
          'Enables residential and commercial buyers to choose channel counts, resolution tiers, and storage capacities for an upfront estimate.',
        iconName: 'DollarSign',
      },
      {
        title: 'Resolution & Night Vision Clarity Sliders',
        description:
          'Interactive visual comparisons proving the dramatic difference between standard grainy night vision and full-color 4K AI sensor feeds.',
        iconName: 'Camera',
      },
      {
        title: 'Commercial Access Control & Biometrics Hub',
        description:
          'Dedicated pages detailing facial recognition turnstiles, RFID card entry, and multi-door cloud controller setups for office buildings.',
        iconName: 'Building2',
      },
      {
        title: 'Smartphone App Remote Control Showcase',
        description:
          'Visual guides showing clients how they can view live camera feeds, speak through two-way audio, and receive intrusion alerts on their phones.',
        iconName: 'Clock',
      },
      {
        title: 'Free On-Site Security Audit Funnel',
        description:
          'Multi-step intake questionnaire allowing clients to select building type, specify vulnerable entry points, and book site surveys.',
        iconName: 'FileText',
      },
      {
        title: 'Manufacturer Accreditation Seals',
        description:
          'Certified partner badges proving genuine factory-warrantied equipment, preventing customer fears of counterfeit gray-market gear.',
        iconName: 'ShieldCheck',
      },
    ],

    benefitsTitle: 'How a Tailored Security Website Drives Unprecedented Revenue',
    benefits: [
      {
        title: 'Win Five-Figure Commercial Integration Contracts',
        description:
          'Position your firm as an elite electronic systems integrator, winning multi-door access control and 32+ camera industrial installations.',
      },
      {
        title: 'Sell Premium High-Margin 4K & AI Gear',
        description:
          'Educate clients on AI perimeter intrusion detection and vehicle license plate recognition (ANPR), driving higher ticket averages.',
      },
      {
        title: 'Build Recurring Annual Maintenance Revenue',
        description:
          'Promote annual maintenance agreements (AMAs) covering lens cleaning, firmware security patching, and backup battery replacements.',
      },
      {
        title: 'Eliminate Wasted Diagnostic Site Surveys',
        description:
          'Collect floor plans, building photos, and camera count preferences through the website before sending your field technicians.',
      },
      {
        title: 'Dominate Regional Security Search Traffic',
        description:
          'Rank #1 when local business owners and affluent estate residents search for CCTV installers or biometric access systems.',
      },
      {
        title: 'Full Source Code & Data Ownership',
        description:
          'You retain 100% legal ownership of your website, customer database, domain, and leads with zero recurring platform software royalties.',
      },
    ],

    whyDigitalPresenceTitle: 'The Critical Need for Digital Credibility in Electronic Security',
    whyDigitalPresenceBody:
      'Installing an electronic security system requires granting technicians intimate access to a client’s private home, executive offices, financial record rooms, and digital networks. Property owners are acutely aware of cybersecurity vulnerabilities, camera hacking risks, and the danger of rogue technicians retaining administrative backdoors.\n\nConsequently, security clients conduct extensive background research before inviting a contractor to their premises. They expect to see certified manufacturer partnerships, documented data privacy protocols, clean corporate case studies, and verified reviews. A contractor relying on classified listings or informal social media posts will inevitably be passed over by high-budget corporate clients and affluent homeowners.\n\nA bespoke BitWorks security website provides immediate professional stature. We present your firm as a licensed, cybersecurity-conscious electronic systems integrator capable of protecting people, property, and confidential digital assets.',

    processTitle: 'Our 4-Step Security Website Deployment Blueprint',
    processIntro:
      'We handle all technical development and local search optimization so your installation squads can remain in the field.',
    processSteps: [
      {
        step: '01',
        title: 'Systems & Manufacturer Audit',
        description:
          'We review your equipment brands (Hikvision, Dahua, ZKTeco), commercial licensing, package pricing, and target geographic territory.',
      },
      {
        step: '02',
        title: 'UI/UX & Package Builder Architecture',
        description:
          'We craft a sleek, high-contrast digital interface featuring interactive package configurators and resolution comparison sliders.',
      },
      {
        step: '03',
        title: 'Next.js Development & Schema Coding',
        description:
          'We code your high-speed web application using modern Next.js architecture and implement local security contractor structured metadata.',
      },
      {
        step: '04',
        title: 'Audit Funnel Testing & Go-Live',
        description:
          'We test quote forms, verify WhatsApp lead routing, submit XML sitemaps to Google Search Console, and launch.',
      },
    ],

    testimonials: [
      {
        name: 'Boniface Mutisya',
        role: 'Chief Technical Officer',
        company: 'SecureVision Integrators Nairobi',
        quote:
          'BitWorks built our security installation website with an interactive 4K camera package builder and commercial access control portal. We closed a 6.8M KES gated community security overhaul within two months of launch.',
        rating: 5,
      },
      {
        name: 'Stuart Bennett',
        role: 'Managing Director',
        company: 'Bennett Electronic Security UK',
        quote:
          'The SSAIB compliance showcase and commercial biometric intake forms BitWorks designed revolutionized our inbound lead quality. We now get regular commercial tenders from industrial parks.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can customers customize and price CCTV packages directly on our website?',
        answer:
          'Yes! We build interactive package builders where clients choose 4, 8, or 16 cameras, select resolution tiers, and add video doorbells to receive instant estimates. Learn about our [custom web & mobile development](/services/web-mobile-development).',
      },
      {
        question: 'Will our security website rank on Google for commercial access control?',
        answer:
          'Yes. We build dedicated commercial landing pages targeting keywords like "biometric access control", "turnstile installation", and "office CCTV maintenance". Discover our [SEO optimization services](/services/seo-optimization).',
      },
      {
        question: 'Can you showcase our equipment brands like Hikvision, Dahua, and ZKTeco?',
        answer:
          'Absolutely. We design dedicated brand specification pages that prove your authorized installer status and genuine manufacturer warranties. You can also view our related [website design for electricians](/website-design/electricians).',
      },
      {
        question: 'Can clients request on-site security audits through the website?',
        answer:
          'Yes, we integrate comprehensive survey request funnels where clients describe property layout, upload blueprints or photos, and choose preferred inspection dates. Read about our [business automation systems](/services/automation-integration).',
      },
      {
        question: 'Can we offer recurring monthly maintenance and monitoring contracts?',
        answer:
          'Yes, we build subscription landing pages that promote annual maintenance agreements (AMAs) and remote monitoring retainers, creating recurring cash flow. Check out our [e-commerce & retail software integrations](/industries/e-commerce-retail).',
      },
    ],

    relatedBusinessSlugs: ['electricians', 'solar-companies', 'hvac-companies', 'roofing-contractors'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Search Strategy', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Dominate the Local Electronic Security Market?',
    ctaDescription:
      'Schedule a free 20-minute strategy consultation with our security marketing architects today. Get a concrete technical website blueprint and proposal within 48 hours.',
    ctaButtonText: 'Claim Your Custom Security Website Blueprint',
  },

  // ─────────────────────────────────────────────────────────────
  // 5. MOVING & RELOCATION COMPANIES
  // ─────────────────────────────────────────────────────────────
  {
    slug: 'moving-companies',
    businessType: 'Moving & Relocation Companies',
    category: 'Technical & Specialist Trades',
    categorySlug: 'specialist-trades',

    titleTemplate: 'Website Design for Moving & Relocation Companies in {city} | BitWorks',
    metaDescriptionTemplate:
      'High-converting website design for moving and relocation companies in {city}. Instant moving cost calculators, inventory checklists, and commercial office relocation funnels.',
    h1Template: 'Professional Website Design for Moving & Relocation Companies in {city}',
    keywords: [
      'moving company website design',
      'relocation company web developer',
      'movers website design',
      'moving cost calculator website',
      'office relocation web design',
      'international movers web developer',
    ],

    heroBadge: 'Logistics & Moving Digital Specialist',
    heroStats: [
      { value: 'Mobile-1st', label: 'Fast 4G WhatsApp Lead Funnels' },
      { value: '100%', label: 'Interactive Volume Estimator' },
      { value: 'Local SEO', label: 'Google Maps & Kenya Search Setup' },
      { value: '70%', label: 'Reduction in Phone Estimate Time' },
    ],
    ogImageAlt: 'Modern moving and relocation company website mockup engineered by BitWorks',

    regional: {
      ke: {
        heroHeadline: 'Win High-Paying Residential & Office Relocations in Kenya',
        heroSubheadline:
          'From luxury apartment moves in Kilimani and Karen to large corporate office relocations in Westlands and Upper Hill. Eliminate price hagglers and win premium clients with an interactive move estimator and packing guarantee.',
        primaryCity: 'Nairobi',
        cities: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Naivasha'],
        currency: 'KES',
        ctaType: 'whatsapp',
        ctaValue: '+254707615535',
        ctaLabel: 'Claim Moving Blueprint',
      },
      us: {
        heroHeadline: 'High-Converting Web Design for US Moving & Storage Companies',
        heroSubheadline:
          'Capture high-margin interstate moves, local residential relocations, white-glove packing, and commercial office moves with an automated online inventory and quote calculator.',
        primaryCity: 'Austin',
        cities: ['Austin', 'Dallas', 'Charlotte', 'Phoenix', 'Tampa', 'Denver'],
        currency: 'USD',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Schedule Moving Agency Call',
      },
      uk: {
        heroHeadline: 'Bespoke Websites for BAR Certified Removals Companies in the UK',
        heroSubheadline:
          'Win profitable domestic home removals, commercial office relocations, and secure storage contracts with an authoritative, compliance-led removals platform.',
        primaryCity: 'London',
        cities: ['London', 'Manchester', 'Birmingham', 'Bristol', 'Edinburgh', 'Leeds'],
        currency: 'GBP',
        ctaType: 'phone',
        ctaValue: '+254 707 615 535',
        ctaLabel: 'Request Free Removals Proposal',
      },
    },

    painPointsTitle: 'Why Traditional Moving Companies Struggle to Win Profitable Jobs',
    painPointsIntro:
      'Moving home or office is widely recognized as one of life’s most stressful events. Clients are entrusting your crew with their life’s possessions. If your digital presence lacks polish, they fear broken furniture, hidden fees, and rogue movers.',
    painPoints: [
      {
        title: 'Trapped in Low-Margin Price Wars',
        description:
          'Without a sophisticated website showcasing trained uniform crews, protective padding, and insurance coverage, clients treat your service like a generic rental truck and negotiate on price.',
        iconName: 'DollarSign',
      },
      {
        title: 'Hours Wasted on Manual Phone Inventory Lists',
        description:
          'Spending 45 minutes on the phone writing down couch dimensions and box counts for clients who are just comparison shopping drains your operations desk.',
        iconName: 'Clock',
      },
      {
        title: 'Barred from Lucrative Corporate Office Relocations',
        description:
          'Banks, law firms, and corporations require IT server disconnect protocols, weekend staging plans, and public liability insurance before inviting movers to quote.',
        iconName: 'Building2',
      },
      {
        title: 'Distrust Driven by Rogue Movers and Damage Fears',
        description:
          'Customers fear damaged flat-screen TVs, scratched hardwood floors, and hidden fees. Without verified reviews and clear insurance policies on your site, conversions stall.',
        iconName: 'ShieldCheck',
      },
    ],

    solutionTitle: 'Moving Websites Built as Turnkey Customer Acquisition Machines',
    solutionBody:
      'BitWorks builds high-performance digital engines engineered specifically for residential moving companies, commercial office relocation specialists, and international freight movers. We know that convenience and trust are the primary decision drivers for people moving home or office. Our websites feature custom interactive Moving Cost Calculators that allow users to select their bedroom count, check off specific large furniture items, indicate stairs or elevator access, and enter pickup and drop-off postal codes to receive an accurate, transparent estimate. We highlight your goods-in-transit insurance, showcase professional packing techniques (bubble wrapping, custom wooden crating, wardrobe boxes), and incorporate verified Google review carousels to eliminate customer anxiety.',
    solutionBullets: [
      'Interactive Room-by-Room Inventory Calculator generating instant move estimates',
      'Split user funnels for residential apartment moves, executive villas, and corporate offices',
      'Visual packing materials showcase illustrating heavy-duty padding, crates, and TV protection',
      'Goods-in-Transit insurance and damage-free guarantee trust seals displayed prominently',
      'Google Maps distance calculation integration for accurate kilometer/mileage billing',
      'Local SEO architecture engineered to dominate searches like "best movers in {city}"',
    ],

    featuresTitle: 'Essential Features Engineered Into Every BitWorks Moving Website',
    featuresIntro:
      'We combine frictionless inventory calculation with reassuring visual proof that turns stressful moving prospects into confirmed bookings.',
    features: [
      {
        title: 'Interactive Moving Inventory Calculator',
        description:
          'Allows customers to click room by room (living room, master bedroom, kitchen) and check off furniture to calculate truck volume (cubic feet) and pricing.',
        iconName: 'DollarSign',
      },
      {
        title: 'Distance & Route Estimation Engine',
        description:
          'Integrates Google Maps API to calculate exact road mileage between pickup and destination addresses, applying accurate transit surcharges.',
        iconName: 'Truck',
      },
      {
        title: 'White-Glove Packing & Storage Hub',
        description:
          'Dedicated pages promoting full packing services, fragile art crating, furniture disassembly/assembly, and secure short-term storage.',
        iconName: 'Home',
      },
      {
        title: 'Commercial Office Relocation Portal',
        description:
          'B2B questionnaires for corporate facility managers seeking weekend office moving, server rack relocation, and minimal business downtime.',
        iconName: 'Building2',
      },
      {
        title: 'Damage-Free Guarantee & Insurance Seal',
        description:
          'Prominent badges highlighting comprehensive goods-in-transit insurance, trained background-checked crews, and transparent claim procedures.',
        iconName: 'ShieldCheck',
      },
      {
        title: 'Pre-Move Checklist & Moving Tips Guide',
        description:
          'Helpful downloadable moving checklists that capture client email addresses and build brand loyalty weeks before their moving date.',
        iconName: 'FileText',
      },
    ],

    benefitsTitle: 'How an Automated Moving Website Grows Your Bottom Line',
    benefits: [
      {
        title: 'Win Higher-Margin Executive Moves',
        description:
          'Position your company as an elite white-glove relocation service, commanding premium rates for affluent residential villas and executive transfers.',
      },
      {
        title: 'Close Five-Figure Corporate Office Contracts',
        description:
          'Corporate managers need professional movers who understand IT disconnects and confidentiality. A credible web platform wins corporate trust.',
      },
      {
        title: 'Eliminate 70% of Estimation Admin Time',
        description:
          'The online inventory calculator captures furniture lists, access hurdles (stairs/lifts), and addresses automatically before you pick up the phone.',
      },
      {
        title: 'Upsell Packing Materials & Storage',
        description:
          'Offer box bundles, bubble wrap rolls, and monthly storage lockers during the booking flow to boost revenue per customer.',
      },
      {
        title: 'Dominate Regional Moving Search Queries',
        description:
          'Rank #1 when local residents search for "house movers near me" or search for moving companies in their specific neighbourhood.',
      },
      {
        title: 'Complete Platform & Lead Ownership',
        description:
          'You retain full legal ownership of your website, customer database, domain, and leads with zero third-party lead aggregator commissions.',
      },
    ],

    whyDigitalPresenceTitle: 'The Psychological Importance of a Professional Moving Website',
    whyDigitalPresenceBody:
      'Moving into a new home or relocating an entire company is an emotionally charged and physically exhausting milestone. Property owners are forced to open their doors to complete strangers who will pack, lift, transport, and unpack their most cherished heirlooms, expensive electronics, and sensitive documents. The fear of theft, hidden surprise charges at the destination, or damaged antique furniture is palpable.\n\nIn this high-anxiety environment, an unverified social media post or an amateur website builder template creates immediate hesitation. Discerning clients look for tangible proof of legitimacy: clean liveried moving trucks, uniformed background-checked crew photos, documented goods-in-transit insurance policies, and genuine customer video testimonials.\n\nA bespoke BitWorks moving website establishes that trust instantly. By providing transparent inventory calculations, clear pricing terms, and reassuring visual evidence of careful handling, we turn stressed prospects into enthusiastic, high-margin clients.',

    processTitle: 'Our 4-Step Moving Website Deployment Blueprint',
    processIntro:
      'We handle all technical development and inventory calculator integrations so your crews can keep moving customers.',
    processSteps: [
      {
        step: '01',
        title: 'Fleet & Pricing Matrix Audit',
        description:
          'We review your truck sizes, hourly and volume pricing rates, packing materials menu, and target geographic territory.',
      },
      {
        step: '02',
        title: 'UI/UX & Inventory Calculator Architecture',
        description:
          'We craft a clean, high-contrast mobile user experience featuring interactive furniture calculators and transparent quote funnels.',
      },
      {
        step: '03',
        title: 'Next.js Development & Distance API Setup',
        description:
          'We code your high-speed web application using modern Next.js architecture, integrating Google Maps distance calculations and local moving schema.',
      },
      {
        step: '04',
        title: 'Testing, Notification Setup & Launch',
        description:
          'We test quote calculations, connect WhatsApp and email lead notifications, submit sitemaps to Google Search Console, and launch.',
      },
    ],

    testimonials: [
      {
        name: 'Peter Njoroge',
        role: 'Managing Director',
        company: 'SwiftMove Relocations Nairobi',
        quote:
          'BitWorks built our moving website with an online inventory calculator and corporate office relocation portal. Our inbound bookings increased by 280%, and we now close 4 out of 5 quotes because clients trust our brand.',
        rating: 5,
      },
      {
        name: 'Simon Fletcher',
        role: 'Operations Director',
        company: 'Fletcher & Sons Removals UK',
        quote:
          'The removals volume calculator and BAR compliance presentation BitWorks engineered for our site cut our phone quotation time in half while driving record high-margin residential moves.',
        rating: 5,
      },
    ],

    faqs: [
      {
        question: 'Can clients calculate their moving costs based on furniture inventory on the website?',
        answer:
          'Yes! We build interactive room-by-room inventory calculators where users click their furniture items to estimate cubic volume and receive upfront price ranges. Learn about our [custom web & mobile development](/services/web-mobile-development).',
      },
      {
        question: 'Will our moving website rank on Google when residents search for "movers near me"?',
        answer:
          'Yes. We build targeted local suburb landing pages and apply LocalBusiness moving schema to maximize Google Maps and 3-pack visibility. Discover our [SEO optimization services](/services/seo-optimization).',
      },
      {
        question: 'Can you integrate deposit payments via M-Pesa or credit card to secure bookings?',
        answer:
          'Yes, we integrate secure payment gateways including M-Pesa STK Push, Stripe, and credit cards so clients can pay deposits to lock in their moving date. Explore our [fintech & payment integrations](/industries/fintech-payments).',
      },
      {
        question: 'Can we offer separate sections for residential moves and corporate office relocations?',
        answer:
          'Absolutely. We build dedicated split funnels so domestic movers get fast quote calculators while corporate office managers can request formal RFP walkthroughs. You can also view our complementary [website design for cleaning companies](/website-design/cleaning-companies) for end-of-tenancy clean partnerships.',
      },
      {
        question: 'Can the website automatically calculate road distance between pickup and drop-off?',
        answer:
          'Yes, we integrate Google Maps Distance Matrix APIs to automatically calculate driving mileage and calculate transit surcharges. Read about our [business automation systems](/services/automation-integration).',
      },
    ],

    relatedBusinessSlugs: ['cleaning-companies', 'cctv-security', 'plumbers', 'electricians'],
    relatedServices: [
      { title: 'Custom Web & Mobile Development', href: '/services/web-mobile-development' },
      { title: 'Local SEO & Search Strategy', href: '/services/seo-optimization' },
      { title: 'Business Workflow Automation', href: '/services/automation-integration' },
    ],

    ctaTitle: 'Ready to Put Your Moving Bookings on Autopilot?',
    ctaDescription:
      'Schedule a free 20-minute digital strategy session with our logistics marketing architects today. Get a concrete moving website blueprint and proposal within 48 hours.',
    ctaButtonText: 'Claim Your Custom Moving Website Blueprint',
  },
];

