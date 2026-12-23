export interface CityFAQ {
    question: string;
    answer: string;
}

export interface City {
    slug: string;
    name: string;
    country: string;
    countryCode: 'KE' | 'UG';
    /** ISO 3166-2 region code for GEO meta tags (e.g. KE-28 for Mombasa) */
    isoRegion: string;
    /** City coordinates for GEO meta tags & Schema.org GeoCoordinates */
    geo: { latitude: number; longitude: number };
    currency: 'KES' | 'USD';
    region: string;
    timezone: string;
    description: string;
    economicFocus: string[];
    population: string;
    /** Honest delivery & presence model from BitWorks Westlands HQ */
    presenceNote: string;
    /** Local payment & regulatory ecosystem facts for AEO/GEO authority */
    paymentRails: string[];
    complianceContext: string;
    /** 150+ words unique to this city's market — required for every city page */
    intro: string;
    /** Verifiable regional engineering capability & delivery highlight */
    localProof: string;
    /** At least 2 FAQs unique to this city */
    faqs: CityFAQ[];
}

export const cities: City[] = [
    {
        slug: 'nairobi',
        name: 'Nairobi',
        country: 'Kenya',
        countryCode: 'KE',
        isoRegion: 'KE-30',
        geo: { latitude: -1.2921, longitude: 36.8219 },
        currency: 'KES',
        region: 'Nairobi County',
        timezone: 'EAT (UTC+3)',
        description:
            'Kenya’s capital and East Africa’s primary technology, finance, NGO, and enterprise hub — anchored in Westlands, Upper Hill, Kilimani, and Industrial Area.',
        economicFocus: ['FinTech & SACCOs', 'Startups & SaaS', 'Real Estate & PropTech', 'NGOs & E-Commerce'],
        population: '6M+',
        presenceNote:
            'Headquartered in Westlands, Nairobi — supporting in-person technical discovery workshops, architecture reviews, and stakeholder UAT sessions across Nairobi.',
        paymentRails: ['Safaricom M-Pesa Daraja (STK Push, C2B, B2C)', 'KRA eTIMS', 'Pesapal & Paystack', 'RTGS / EFT Bank Settlement'],
        complianceContext: 'Kenya Data Protection Act (ODPC 2019), KRA eTIMS fiscalization, and SASRA audit-ready ledgers.',
        intro:
            'Nairobi sits at the center of East Africa’s digital economy, uniting fast-scaling startups in Westlands and Kilimani with regulated financial institutions in Upper Hill, industrial distributors along Mombasa Road, and regional NGO headquarters. Operating in an M-Pesa-first market where customers expect instant mobile checkout, real-time notifications, and zero downtime means generic templates and disconnected spreadsheets quickly cap growth. From our Westlands engineering studio, BitWorks partners with Nairobi founders, operations leaders, and program directors to design and ship production software built around real commercial workflows. Every engagement starts with a fixed-scope technical architecture, integrates natively with Safaricom M-Pesa Daraja and KRA eTIMS where required, and ships through weekly staging demos with 100% client source code ownership. Whether you are automating revenue operations, launching a customer-facing platform, or modernizing legacy systems, our Nairobi team combines local market fluency with senior full-stack engineering.',
        localProof:
            'Directly from our Westlands, Nairobi studio, we have engineered production platforms including the Penta-O SACCO core banking & M-Pesa reconciliation system, the HaoSwipe property discovery app, and the MediConsult clinic booking platform.',
        faqs: [
            {
                question: 'Do you offer in-person consultations and workshops in Nairobi?',
                answer:
                    'Yes. BitWorks is based in Westlands, Nairobi. Clients across Westlands, CBD, Kilimani, Upper Hill, Karen, and Industrial Area can book in-person discovery workshops, architecture planning sessions, and hands-on user acceptance testing with our engineers, or collaborate remotely via Google Meet and Slack.',
            },
            {
                question: 'Which areas of Nairobi and the metropolitan region do you serve?',
                answer:
                    'We serve businesses, SACCOs, clinics, agencies, and NGOs across the entire Nairobi Metropolitan Area—including Westlands, Kilimani, Upper Hill, CBD, Lavington, Industrial Area, Parklands, Kiambu, Ruiru, Thika, Syokimau, and Kitengela—with full on-site rollout support when needed.',
            },
            {
                question: 'How fast can BitWorks start and scope a project in Nairobi?',
                answer:
                    'We respond to every project inquiry within 24 hours with a direct technical review, realistic KES budget range, and sprint timeline. Most fixed-price sprints kick off within 3 to 5 business days of scope sign-off, with your first staging build live in Week 1.',
            },
        ],
    },
    {
        slug: 'mombasa',
        name: 'Mombasa',
        country: 'Kenya',
        countryCode: 'KE',
        isoRegion: 'KE-28',
        geo: { latitude: -4.0435, longitude: 39.6682 },
        currency: 'KES',
        region: 'Coast',
        timezone: 'EAT (UTC+3)',
        description:
            'Kenya’s maritime gateway and premier coastal commercial center — driven by port logistics, clearing & forwarding, tourism, hospitality, and regional trade.',
        economicFocus: ['Tourism & Hospitality', 'Port & Logistics', 'Clearing & Forwarding', 'Coastal Retail & Real Estate'],
        population: '1.5M+',
        presenceNote:
            'Delivered by our Nairobi engineering studio with dedicated virtual sprints, live weekly demos, and scheduled on-site rollouts across Mombasa, Nyali, Diani, and Kilifi.',
        paymentRails: ['Safaricom M-Pesa Daraja (Till, Paybill & STK Push)', 'KRA eTIMS', 'Card & Multi-Currency Tourism Gateways', 'Bank EFT'],
        complianceContext: 'Kenya Data Protection Act (ODPC 2019), KRA eTIMS tax invoicing, and low-bandwidth mobile resilience.',
        intro:
            'Mombasa powers East Africa’s coastal economy—connecting the Port of Mombasa’s clearing, forwarding, and freight corridors with Nyali, Bamburi, Diani, and Kilifi’s hospitality, real estate, and retail sectors. Businesses operating along the Coast face distinct digital realities: customers and field teams frequently browse on fluctuating coastal 3G/4G mobile networks, seasonal tourism spikes demand instant online booking and multi-currency payments, and high-volume merchants need airtight M-Pesa Till and Paybill reconciliation alongside KRA eTIMS compliance. BitWorks engineers lightweight, performance-tuned platforms specifically built for Mombasa’s commercial pace. We eliminate slow, bloated software by shipping fast mobile-first interfaces, automated Safaricom M-Pesa settlement workflows, and real-time operational dashboards. Operating on the same EAT business hours with weekly staging releases and optional Coastal onboarding visits, we give Mombasa enterprises senior engineering capability with transparent KES pricing and 100% source code ownership.',
        localProof:
            'Our engineering architecture powers low-bandwidth mobile experiences, automated Safaricom Daraja STK/C2B reconciliation, and multi-branch operational portals built to perform reliably on Kenyan 3G/4G coastal networks.',
        faqs: [
            {
                question: 'Can you build systems that load fast and work reliably on Mombasa’s mobile networks?',
                answer:
                    'Yes. We engineer every web and mobile platform for real-world coastal connectivity—using server-side rendering, compressed WebP/AVIF media pipelines, lightweight payloads, and offline-first caching so staff and customers across Mombasa, Nyali, Likoni, Diani, and Kilifi experience sub-2-second interactions even on congested 3G/4G.',
            },
            {
                question: 'Do you work with Mombasa hospitality, tourism, logistics, and retail businesses?',
                answer:
                    'Yes. We build direct-booking hospitality portals, multi-currency and M-Pesa checkout flows, clearing and forwarding tracking dashboards, KRA eTIMS-ready POS systems, and custom marketing/campaign platforms tailored to Mombasa’s tourism, port trade, and commercial brands.',
            },
            {
                question: 'How does BitWorks collaborate with clients in Mombasa if your studio is in Nairobi?',
                answer:
                    'We operate on identical Kenyan business hours (EAT) with a dedicated project channel on WhatsApp/Slack, weekly live staging demos, transparent milestone billing in KES, and scheduled Coastal on-site training or rollout visits for enterprise deployments.',
            },
        ],
    },
    {
        slug: 'kisumu',
        name: 'Kisumu',
        country: 'Kenya',
        countryCode: 'KE',
        isoRegion: 'KE-17',
        geo: { latitude: -0.0917, longitude: 34.768 },
        currency: 'KES',
        region: 'Nyanza & Western',
        timezone: 'EAT (UTC+3)',
        description:
            'Western Kenya’s commercial and institutional capital on the shores of Lake Victoria — anchoring healthcare, NGO programs, agribusiness, education, and cross-border trade.',
        economicFocus: ['Agribusiness & Trade', 'Healthcare & Clinics', 'NGOs & M&E Programs', 'Education & SACCOs'],
        population: '440K+',
        presenceNote:
            'Engineered from our Nairobi studio with weekly remote UAT demos, WhatsApp/Slack technical support, and on-site program training across Kisumu and Western Kenya when scheduled.',
        paymentRails: ['Safaricom M-Pesa Daraja (Paybill, STK Push & B2C)', 'KRA eTIMS', 'KoboToolbox / ODK Offline Pipelines', 'Cooperative Bank & Equity EFT'],
        complianceContext: 'Kenya Data Protection Act (ODPC 2019), donor M&E audit trails, and offline-first field synchronization.',
        intro:
            'Kisumu is the commercial, healthcare, and institutional anchor of Western Kenya and the Lake Victoria basin—connecting agricultural processors, cooperative societies, private hospitals, schools, and major public-health NGOs with cross-border trade corridors into Uganda and Tanzania. Organizations in Kisumu and neighboring counties like Kakamega, Homabay, Siaya, and Kisii cannot afford brittle cloud-only tools that fail when field connectivity drops or manual Excel sheets that delay reconciliation and donor reporting. BitWorks builds resilient, offline-capable software and automated M-Pesa workflows tailored to Western Kenya’s operating realities. From automated Paybill fee and cooperative ledgers to spatial agricultural analytics, clinical scheduling portals, and commercial growth platforms, our engineers deliver clean, maintainable systems with transparent KES milestones. You get weekly live staging previews, full IP ownership, and direct engineering support on Kenyan business hours without Nairobi agency overhead.',
        localProof:
            'Our proven production patterns include offline-ready spatial data pipelines (AgriTech Yield Platform), ODPC-aligned clinic scheduling (MediConsult), and atomic M-Pesa Paybill reconciliation (Penta-O SACCO) directly applicable to Western Kenya organizations.',
        faqs: [
            {
                question: 'Can you build offline-capable platforms for agricultural, health, and NGO teams in Kisumu and Western Kenya?',
                answer:
                    'Yes. We engineer offline-first web and mobile applications using local SQLite/IndexedDB storage, UUID deduplication, and KoboToolbox/ODK sync pipelines so field teams across Kisumu, Siaya, Homabay, Kakamega, and Busia capture data reliably offline and synchronize automatically once connectivity returns.',
            },
            {
                question: 'Do you integrate Safaricom M-Pesa Paybill and B2C disbursements for Kisumu businesses and institutions?',
                answer:
                    'Yes. We build direct Safaricom Daraja API integrations for automated school fee reconciliation, SACCO deposits, supplier payouts, and e-commerce checkouts—eliminating manual SMS verification and spreadsheet errors.',
            },
            {
                question: 'How do Kisumu clients manage onboarding, training, and post-launch support?',
                answer:
                    'Every Kisumu engagement includes weekly interactive staging demos, documented user training guides, dedicated WhatsApp and email engineering support, and optional on-site staff onboarding for institutional rollouts.',
            },
        ],
    },
    {
        slug: 'kampala',
        name: 'Kampala',
        country: 'Uganda',
        countryCode: 'UG',
        isoRegion: 'UG-C',
        geo: { latitude: 0.3476, longitude: 32.5825 },
        currency: 'USD',
        region: 'Central Uganda',
        timezone: 'EAT (UTC+3)',
        description:
            'Uganda’s capital and East Africa’s fastest-growing startup, fintech, and regional trade hub — sharing the exact EAT (UTC+3) business timezone with Nairobi.',
        economicFocus: ['Tech Startups & SaaS', 'Mobile Money & FinTech', 'Regional Trade & Logistics', 'NGOs & Hospitality'],
        population: '3.5M+',
        presenceNote:
            'Seamless shared EAT (UTC+3) real-time engineering delivery out of our Nairobi studio with clean USD contracting and cross-border East African payment expertise.',
        paymentRails: ['MTN MoMo API', 'Airtel Money Uganda', 'Flutterwave & Pesapal', 'USD / UGX Bank Settlement'],
        complianceContext: 'Uganda Data Protection and Privacy Act (PDPA), multi-currency USD/UGX accounting, and regional cross-border interoperability.',
        intro:
            'Kampala is one of East Africa’s most dynamic commercial and technology centers—home to ambitious fintech startups, consumer brands, cross-border logistics operators, and regional NGO consortiums serving Uganda and neighboring markets. Scaling digital products in Kampala requires infrastructure built for Uganda’s mobile-first reality: seamless MTN Mobile Money (MoMo) and Airtel Money payment flows, multi-currency UGX/USD reporting for regional businesses, and fast mobile performance across urban and upcountry networks. Operating on the exact same East Africa Time (UTC+3) as Kampala, BitWorks acts as a dedicated senior engineering partner for Ugandan founders, marketing leaders, and enterprise teams. We bring battle-tested software architecture, transparent fixed-scope USD pricing, weekly live staging builds, and 100% source code ownership—giving Kampala companies immediate access to full-stack product engineers, data specialists, and payment integration experts without the delays of local hiring.',
        localProof:
            'Our East Africa engineering team delivers cross-border payment architectures, real-time analytics dashboards, and mobile-first platforms engineered for shared Nairobi–Kampala commercial operations on identical UTC+3 business hours.',
        faqs: [
            {
                question: 'Do you integrate MTN Mobile Money (MoMo) and Airtel Money for Kampala and Ugandan clients?',
                answer:
                    'Yes. We integrate Ugandan payment rails including MTN MoMo API, Airtel Money, Flutterwave, and Pesapal—supporting instant collections, automated creator or vendor disbursements, webhook verification, and clean UGX/USD ledger reconciliation.',
            },
            {
                question: 'How does contracting, pricing, and timezone collaboration work for Kampala businesses?',
                answer:
                    'Nairobi and Kampala share the exact same East Africa Time (EAT / UTC+3) with zero timezone lag. We provide transparent fixed-milestone USD proposals, sign mutual NDAs, invoice via standard regional bank transfer or card, and hand over 100% of your Git source code upon delivery.',
            },
            {
                question: 'Can BitWorks support regional brands operating in both Kampala and Nairobi?',
                answer:
                    'Yes. Cross-border Kenya–Uganda systems are one of our core strengths—we build unified multi-currency platforms that settle M-Pesa in Kenya alongside MTN MoMo and Airtel Money in Uganda inside one executive dashboard.',
            },
        ],
    },
];

export const citySlugs = cities.map((c) => c.slug);

export function getCityBySlug(slug: string): City | undefined {
    return cities.find((c) => c.slug === slug);
}

/**
 * Generates clean, tailored city-service contextual copy when a service
 * does not define an explicit cityContent entry for a given city.
 */
export function getCityServiceContext(
    serviceTitle: string,
    serviceDescription: string,
    city: City,
    explicitContent?: { headline: string; intro: string; localExample: string }
): { headline: string; intro: string; localExample: string } {
    if (explicitContent) {
        return explicitContent;
    }

    const cleanTitle = serviceTitle.replace(/\s+in\s+Kenya$/i, '').replace(/\s+Kenya$/i, '').trim();
    const paymentRailSummary = city.paymentRails.slice(0, 2).join(' and ');

    return {
        headline: `${cleanTitle} in ${city.name}`,
        intro: `Senior ${cleanTitle.toLowerCase()} engineered for ${city.name}, ${city.country} businesses — combining ${paymentRailSummary} readiness, transparent ${city.currency} milestones, and 100% source code ownership.`,
        localExample: `Built for ${city.name}’s ${city.economicFocus.slice(0, 3).join(', ').toLowerCase()} sectors with sub-2-second performance, weekly staging demos, and direct ${city.timezone} engineering support.`,
    };
}
