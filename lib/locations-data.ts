import type { FaqEntry } from '@/app/components/studio/FaqAccordion';

export interface RegionalLocationHub {
  slug: string;
  city: string;
  country: string;
  title: string;
  metaDescription: string;
  h1: string;
  accentWord: string;
  subtitle: string;
  presenceNote: string;
  keyIndustries: string[];
  popularOffers: { label: string; href: string }[];
  faqs: FaqEntry[];
}

export const EAST_AFRICA_LOCATIONS: RegionalLocationHub[] = [
  {
    slug: 'nairobi',
    city: 'Nairobi',
    country: 'Kenya',
    title: 'Software Development Company in Nairobi | BitWorks Kenya',
    metaDescription:
      'Custom software engineering, M-Pesa Daraja integrations, KRA eTIMS POS/ERPs, and NGO M&E systems engineered directly from Westlands, Nairobi.',
    h1: 'Software & M-Pesa Engineering in',
    accentWord: 'Nairobi, Kenya',
    subtitle:
      'Our primary Westlands engineering hub serves SMEs, SACCOs, startups, and international NGO headquarters across Nairobi—combining on-site discovery workshops with rapid fixed-price delivery sprints.',
    presenceNote: 'Headquarters Office: Westlands, Nairobi · In-person technical workshops & stakeholder demos available.',
    keyIndustries: ['FinTech & SACCO Ledgers', 'International NGOs & M&E Hubs', 'Real Estate & PropTech', 'Clinics & Multi-Branch Retail'],
    popularOffers: [
      { label: 'M-Pesa STK Push in 14 Days', href: '/offers/mpesa-stk-push-14-days' },
      { label: 'An M&E System in 30 Days (NGOs)', href: '/offers/me-system-in-30-days' },
      { label: 'KRA eTIMS Integration Sprint', href: '/offers/etims-integration-sprint' },
    ],
    faqs: [
      {
        q: 'Can Nairobi businesses book face-to-face technical discovery meetings?',
        a: 'Yes. Teams across Westlands, CBD, Kilimani, Upper Hill, and Industrial Area meet directly with our engineers for architecture planning and hands-on UAT.',
      },
    ],
  },
  {
    slug: 'mombasa',
    city: 'Mombasa',
    country: 'Kenya',
    title: 'Software & Hospitality Systems in Mombasa | BitWorks',
    metaDescription:
      'M-Pesa Till reconciliation, clearing & forwarding logistics software, hospitality booking portals, and eTIMS POS delivered for Mombasa businesses.',
    h1: 'Software, Logistics & Hospitality Systems in',
    accentWord: 'Mombasa',
    subtitle:
      'Purpose-built software connecting Coast clearing & forwarding warehouses, hotels, resorts, clinics, and distributors with live M-Pesa settlement and KRA eTIMS fiscalization.',
    presenceNote: 'Delivered from our Westlands Nairobi studio with direct virtual sprints and scheduled Coastal site rollouts.',
    keyIndustries: ['Clearing, Forwarding & Freight ERPs', 'Hotels, Diani Resorts & Booking Portals', 'Wholesale & Retail POS + eTIMS'],
    popularOffers: [
      { label: 'POS + KRA eTIMS Package', href: '/offers/pos-etims-package' },
      { label: 'Logistics & Fleet Software', href: '/solutions/logistics-fleet-software-kenya' },
      { label: 'Automated Paybill Reconciliation', href: '/offers/mpesa-paybill-reconciliation' },
    ],
    faqs: [
      {
        q: 'Do you support Coastal hospitality and logistics companies remotely?',
        a: 'Yes—bi-weekly staging releases, remote POS staff training, and Coast field onboarding keep deployments smooth across Mombasa, Nyali, Kwale, and Kilifi.',
      },
    ],
  },
  {
    slug: 'kisumu',
    city: 'Kisumu',
    country: 'Kenya',
    title: 'Software, NGO M&E & AgriTech Systems Kisumu | BitWorks',
    metaDescription:
      'Offline-ready NGO M&E portals, KoboToolbox dashboards, school fee Paybill systems, and clinic software for Nyanza & Western Kenya.',
    h1: 'NGO M&E, Agribusiness & SME Systems in',
    accentWord: 'Kisumu',
    subtitle:
      'Empowering Lake Region health NGOs, cooperatives, schools, and agricultural processors with resilient offline data sync and automated Safaricom M-Pesa workflows.',
    presenceNote: 'Remote East Africa Delivery from Westlands Nairobi + On-Site Training Support Upon Program Scheduling.',
    keyIndustries: ['Health & Community NGO M&E', 'Agribusiness & Dairy/Fishery Traceability', 'Schools & SACCOs'],
    popularOffers: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'School Fees M-Pesa Package', href: '/offers/school-fees-mpesa-package' },
      { label: 'Offline Data Collection App', href: '/solutions/offline-data-collection-app-kenya' },
    ],
    faqs: [
      {
        q: 'Do your M&E tools work reliably across Nyanza and Western field counties?',
        a: 'Yes—offline SQLite and Kobo/ODK pipelines store field interviews seamlessly offline and sync cleanly when signals reconnect.',
      },
    ],
  },
  {
    slug: 'nakuru',
    city: 'Nakuru',
    country: 'Kenya',
    title: 'Software & Agritech Systems in Nakuru | BitWorks',
    metaDescription:
      'Custom agribusiness ERPs, school fees M-Pesa reconciliation, hospitality websites, and retail POS + eTIMS engineered for Nakuru enterprises.',
    h1: 'Custom Business & Agritech Software in',
    accentWord: 'Nakuru',
    subtitle:
      'Serving Rift Valley commercial farms, dairy cooperatives, private academies, and retail chains with automated M-Pesa ledger reconciliation and fast next-gen websites.',
    presenceNote: 'Engineered from Westlands Nairobi with rapid Rift Valley onboarding & training visits when required.',
    keyIndustries: ['AgriTech & Cooperative Ledgers', 'Hospitality & Eco-Lodges', 'Schools & Outpatient Clinics'],
    popularOffers: [
      { label: 'School Fees M-Pesa Portal', href: '/offers/school-fees-mpesa-package' },
      { label: 'POS + KRA eTIMS Package', href: '/offers/pos-etims-package' },
      { label: 'Website Development Kenya', href: '/services/website-development-kenya' },
    ],
    faqs: [
      {
        q: 'Can Rift Valley SACCOs and dairy societies migrate legacy Excel balances safely?',
        a: 'Yes—we audit and reconcile historical share/delivery balances cleanly prior to going live.',
      },
    ],
  },
  {
    slug: 'eldoret',
    city: 'Eldoret',
    country: 'Kenya',
    title: 'Software, Clinic & School Systems Eldoret | BitWorks',
    metaDescription:
      'Outpatient clinic EMRs, school Paybill reconciliation, grain/dairy supply portals, and fast business websites for Eldoret & North Rift organizations.',
    h1: 'Digital Portals & Automation Systems in',
    accentWord: 'Eldoret',
    subtitle:
      'Supporting Uasin Gishu and North Rift healthcare providers, schools, SACCOs, and agricultural traders with reliable M-Pesa integrated software.',
    presenceNote: 'Delivered across North Rift directly from our Nairobi engineering studio via dedicated Slack & weekly UAT demos.',
    keyIndustries: ['Outpatient Clinics & Health Centers', 'Agribusiness Warehousing', 'Educational Institutions'],
    popularOffers: [
      { label: 'Clinic Booking & M-Pesa System', href: '/offers/clinic-booking-mpesa' },
      { label: 'School Fees Portal', href: '/offers/school-fees-mpesa-package' },
      { label: 'Property & Rent M-Pesa', href: '/offers/property-management-mpesa' },
    ],
    faqs: [
      {
        q: 'Can outpatient clinics integrate M-Pesa deposits cleanly with pharmacy queues?',
        a: 'Yes—receptionist checkouts unlock lab and pharmacy fulfillment instantaneously upon verified Safaricom webhooks.',
      },
    ],
  },
  {
    slug: 'kampala',
    city: 'Kampala',
    country: 'Uganda',
    title: 'Software Development & M&E Systems Kampala | BitWorks',
    metaDescription:
      'Regional software engineering, MTN MoMo / Airtel Money API integration, and NGO M&E dashboards engineered for Ugandan enterprises and donor programs.',
    h1: 'Custom Software & NGO Systems in',
    accentWord: 'Kampala, Uganda',
    subtitle:
      'Supporting Ugandan SaaS startups, SACCOs, and regional M&E consortiums on shared EAT hours (UTC+3)—connecting MTN MoMo, Airtel Money, and multi-country donor warehouses.',
    presenceNote: 'Seamless shared EAT (UTC+3) collaboration out of Nairobi—USD & regional mobile-money integrations supported.',
    keyIndustries: ['Cross-Border NGO & Refugee M&E', 'MTN MoMo & Airtel Money Integrations', 'SaaS & Logistics Platforms'],
    popularOffers: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'An M&E System in 30 Days', href: '/offers/me-system-in-30-days' },
      { label: 'KoboToolbox & ODK Pipeline', href: '/offers/kobotoolbox-odk-custom-integration' },
    ],
    faqs: [
      {
        q: 'Do BitWorks engineers work in the exact same Kampala business timezone?',
        a: 'Yes—Nairobi and Kampala operate identically on East Africa Time (`EAT / UTC+3`) for seamless zero-lag collaboration.',
      },
    ],
  },
  {
    slug: 'kigali',
    city: 'Kigali',
    country: 'Rwanda',
    title: 'Software & M&E Platforms for Kigali, Rwanda | BitWorks',
    metaDescription:
      'Custom web platforms, offline field data systems, DHIS2 sync, and B2B engineering squads serving Rwandan enterprises and NGOs.',
    h1: 'Custom Software & Data Pipelines for',
    accentWord: 'Kigali, Rwanda',
    subtitle:
      'Partnering with Kigali innovation hubs, donor-funded health/education programs, and growth-stage startups on resilient cloud architecture and DHIS2/Kobo interoperability.',
    presenceNote: 'Direct East Africa collaboration (UTC+3 EAT / +1h ahead of Kigali CAT) with transparent USD/EUR invoicing.',
    keyIndustries: ['NGO M&E & Health Interoperability', 'FinTech & SaaS MVPs', 'Regional AgriTech Analytics'],
    popularOffers: [
      { label: 'DHIS2 & Power BI Integration', href: '/solutions/dhis2-powerbi-integration-kenya' },
      { label: 'Custom MVP Development', href: '/us/mvp-development-for-startups' },
    ],
    faqs: [
      {
        q: 'Can Rwandan projects invoice directly in USD?',
        a: 'Yes—cross-border East African engagements contract cleanly in USD with standard institutional bank transfers.',
      },
    ],
  },
  {
    slug: 'dar-es-salaam',
    city: 'Dar es Salaam',
    country: 'Tanzania',
    title: 'Software & NGO M&E Engineering Dar es Salaam | BitWorks',
    metaDescription:
      'East Africa enterprise software, multi-country donor M&E portals, KoboToolbox pipelines, and mobile apps for Dar es Salaam organizations.',
    h1: 'Enterprise & M&E Engineering for',
    accentWord: 'Dar es Salaam',
    subtitle:
      'Operating on matching East Africa Time (`UTC+3`) to deliver offline field collection systems, consortium grant portals, and logistics dashboards across Tanzania.',
    presenceNote: 'Same EAT timezone (UTC+3) remote engineering delivery out of Nairobi with USD regional contracting.',
    keyIndustries: ['Donor Consortium M&E', 'Maritime Logistics & Warehousing', 'Consumer & B2B Mobile Apps'],
    popularOffers: [
      { label: 'NGO & M&E Program Hub', href: '/ngo' },
      { label: 'Mobile App Engineering', href: '/services/mobile-app-development-kenya' },
    ],
    faqs: [
      {
        q: 'Can one M&E platform collect offline Swahili & English surveys across Tanzania and Kenya?',
        a: 'Yes—both XLSForm Kobo/ODK forms and custom Flutter apps support seamless multi-language English/Kiswahili toggling offline.',
      },
    ],
  },
];

export function getLocationBySlug(slug: string): RegionalLocationHub | undefined {
  return EAST_AFRICA_LOCATIONS.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return EAST_AFRICA_LOCATIONS.map((l) => l.slug);
}
