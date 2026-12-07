export interface IndustryEnhancement {
  slug: string;
  category: 'fintech' | 'logistics' | 'healthcare' | 'proptech' | 'retail' | 'hospitality' | 'services' | 'greentech';
  iconName: string;
  titles: {
    ke: string;
    us: string;
    uk: string;
  };
  summaries: {
    ke: string;
    us: string;
    uk: string;
  };
  techStack: string[];
  compliance: {
    ke: string;
    us: string;
    uk: string;
  };
  outcome: {
    ke: string;
    us: string;
    uk: string;
  };
}

export const industryEnhancements: Record<string, IndustryEnhancement> = {
  'sacco-fintech-systems': {
    slug: 'sacco-fintech-systems',
    category: 'fintech',
    iconName: 'Landmark',
    titles: {
      ke: 'SACCO FinTech & Core Banking Systems',
      us: 'Credit Union & Digital Banking Engines',
      uk: 'Building Society & Neo-Banking Platforms',
    },
    summaries: {
      ke: 'Event-driven core banking with atomic double-entry ledgers, member biometric authentication, automated M-Pesa C2B reconciliation, and SASRA regulatory filing.',
      us: 'Core banking platform with real-time double-entry ledgers, Plaid integration, automated ACH/FedNow clearing, and NCUA/SOC-2 regulatory compliance hooks.',
      uk: 'FCA-compliant banking microservices featuring Open Banking (CMA9) APIs, BACS/Faster Payments clearing, and automated statutory reporting.',
    },
    techStack: ['Go / Fiber', 'PostgreSQL 16', 'Redis BullMQ', 'Flutter'],
    compliance: {
      ke: 'SASRA & KRA Regulated',
      us: 'NCUA & SOC-2 Type II',
      uk: 'FCA & Open Banking CMA9',
    },
    outcome: {
      ke: '45s Loan Disbursement',
      us: 'Sub-100ms API Response',
      uk: 'Instant Faster Payments',
    },
  },
  'matatu-transport-ticketing': {
    slug: 'matatu-transport-ticketing',
    category: 'logistics',
    iconName: 'Bus',
    titles: {
      ke: 'Transit Ticketing & Fleet Telematics',
      us: 'Commercial Fleet Dispatch & Telematics',
      uk: 'Public Transit Ticketing & Fleet Telematics',
    },
    summaries: {
      ke: 'Ruggedized Android POS with thermal receipts, passenger NFC cards, M-Pesa STK push, real-time GPS telemetry, and NTSA cashless compliance.',
      us: 'FMCSA ELD-compliant fleet dispatch platform with sub-second GPS tracking, automated driver route optimization, and corporate fuel card management.',
      uk: 'ITSO-compliant smartcard ticketing and DVSA-ready vehicle telematics with real-time GTFS feeds and contactless cEMV fare collection.',
    },
    techStack: ['Android POS', 'Node Fastify', 'TimescaleDB', 'MQTT Broker'],
    compliance: {
      ke: 'NTSA Cashless Mandate',
      us: 'FMCSA ELD Compliant',
      uk: 'ITSO & DVSA Standard',
    },
    outcome: {
      ke: '98% Cash Leakage Eliminated',
      us: '24% Fuel Cost Reduction',
      uk: '99.99% Fare Collection Uptime',
    },
  },
  'agritech-digital-marketplaces': {
    slug: 'agritech-digital-marketplaces',
    category: 'greentech',
    iconName: 'Sprout',
    titles: {
      ke: 'Agritech Produce Aggregation & Escrow',
      us: 'AgTech Commodity & Produce Marketplace',
      uk: 'Agri-Food Supply Chain & B2B Exchange',
    },
    summaries: {
      ke: 'Smallholder farmer registration via USSD, weighbridge IoT integration, automated quality grading, and bulk harvest payouts via M-Pesa B2C.',
      us: 'Bulk agricultural trading portal with automated escrow, USDA quality verification, satellite field monitoring, and automated ACH batch settlements.',
      uk: 'Farm-to-fork supply chain platform with DEFRA batch traceability, Red Tractor assurance checks, and automated supermarket supplier reconciliation.',
    },
    techStack: ['Python FastAPI', 'PostGIS Geodata', 'USSD Gateway', 'Offline PWA'],
    compliance: {
      ke: 'KEPHIS & HCDA Standards',
      us: 'USDA PACA Licensed',
      uk: 'DEFRA Batch Traceability',
    },
    outcome: {
      ke: '40% Faster Settlement',
      us: '3.4x Faster Settlement Cycles',
      uk: '100% Farm-to-Shelf Audit',
    },
  },
  'healthcare-clinic-management': {
    slug: 'healthcare-clinic-management',
    category: 'healthcare',
    iconName: 'Stethoscope',
    titles: {
      ke: 'Clinical Practice & Telehealth EHR',
      us: 'HIPAA-Compliant EHR & Telehealth Platform',
      uk: 'NHS-Interoperable Clinic & Practice EHR',
    },
    summaries: {
      ke: 'Multi-branch clinic ERP with digital patient intake, SHA/NHIF claim automation, WebRTC video consultations, and automated M-Pesa billing.',
      us: 'HIPAA Omnibus-compliant telehealth platform with FHIR R4 clinical APIs, encrypted WebRTC video visits, and automated insurance clearinghouse billing.',
      uk: 'CQC-compliant clinic management portal with NHS GP Connect/Spine integrations, electronic prescriptions, and encrypted video consultations.',
    },
    techStack: ['Next.js 15', 'NestJS Node', 'Encrypted PostgreSQL', 'WebRTC'],
    compliance: {
      ke: 'SHA / NHIF & ODPC Privacy',
      us: 'HIPAA & FHIR R4 Compliant',
      uk: 'CQC & NHS Spine Integrated',
    },
    outcome: {
      ke: '65% Faster Patient Intake',
      us: '100% HIPAA Audit Pass Rate',
      uk: '4x Admin Time Saved',
    },
  },
  'real-estate-property-management': {
    slug: 'real-estate-property-management',
    category: 'proptech',
    iconName: 'Building',
    titles: {
      ke: 'Rental Property & Tenancy ERP',
      us: 'PropTech Property Management & MLS Platform',
      uk: 'Estate Agency & Lettings Management ERP',
    },
    summaries: {
      ke: 'Automated tenant rent collection via dynamic M-Pesa Paybills, automated utility metering, landlord disbursement ledgers, and digital lease signing.',
      us: 'Cloud property management platform with MLS/IDX property syndication, online tenant screening, automated ACH rent collection, and maintenance tracking.',
      uk: 'Automated lettings management platform with Rightmove/Zoopla API syndication, tenant deposit scheme (TDS) verification, and Open Banking rent reconciliation.',
    },
    techStack: ['React', 'Node Microservices', 'PostgreSQL', 'AWS S3 Vault'],
    compliance: {
      ke: 'Rent Restriction Act Compliant',
      us: 'Fair Housing & FCRA Screening',
      uk: 'TDS & Tenant Fees Act 2019',
    },
    outcome: {
      ke: '99.4% On-Time Collection',
      us: '98.5% Automated ACH Clearing',
      uk: 'Zero Deposit Ledger Drift',
    },
  },
  'ecommerce-retail-marketplaces': {
    slug: 'ecommerce-retail-marketplaces',
    category: 'retail',
    iconName: 'ShoppingBag',
    titles: {
      ke: 'Multi-Vendor Marketplace & Retail Engine',
      us: 'Headless B2B & Multi-Vendor Marketplace',
      uk: 'Omnichannel Retail & Marketplace Platform',
    },
    summaries: {
      ke: 'Sub-second storefronts with split vendor payouts, delivery rider dispatch API, automated SMS order status, and instant M-Pesa Express checkout.',
      us: 'High-volume headless commerce with Algolia/Elasticsearch, Stripe Connect multi-party payouts, automated sales tax calculation, and 3PL fulfillment.',
      uk: 'Headless omnichannel commerce with automated VAT calculation, Royal Mail/DPD shipping APIs, and multi-currency checkout via Stripe UK.',
    },
    techStack: ['Next.js Commerce', 'Go Backend', 'Redis Cache', 'PostgreSQL'],
    compliance: {
      ke: 'KRA eTIMS Integrated',
      us: 'Stripe Tokenization & RBAC',
      uk: 'UK GDPR & PCI-DSS Compliant',
    },
    outcome: {
      ke: '3.2x Mobile Checkout Speed',
      us: 'Sub-80ms Catalog Search',
      uk: '99.99% Black Friday Uptime',
    },
  },
  'microfinance-lending-apps': {
    slug: 'microfinance-lending-apps',
    category: 'fintech',
    iconName: 'CreditCard',
    titles: {
      ke: 'Digital Microfinance & Mobile Lending Platform',
      us: 'FinTech Micro-Lending & Credit Underwriting',
      uk: 'Alternative Lending & SME Finance Platform',
    },
    summaries: {
      ke: 'Alternative credit scoring algorithms using SMS telemetry, automated CRB clearance checks, instant M-Pesa loan disbursement, and automated recovery queues.',
      us: 'Automated credit underwriting engine using Plaid bank data, Fair Lending compliance checks, and automated ACH loan disbursements and repayments.',
      uk: 'FCA-compliant peer-to-peer and alternative lending engine with automated Open Banking affordability checks and instant Faster Payments disbursement.',
    },
    techStack: ['Python Fastify', 'TimescaleDB', 'Redis Queues', 'React Native'],
    compliance: {
      ke: 'CBK Digital Credit Providers',
      us: 'CFPB & ECOA Fair Lending',
      uk: 'FCA Consumer Duty Standard',
    },
    outcome: {
      ke: 'Sub-30s Automated Approval',
      us: '99.8% Underwriting Accuracy',
      uk: 'Instant Faster Payments Settlement',
    },
  },
  'hotel-hospitality-booking': {
    slug: 'hotel-hospitality-booking',
    category: 'hospitality',
    iconName: 'Hotel',
    titles: {
      ke: 'Safari Lodge & Hotel Booking Engine',
      us: 'Hospitality Direct Booking & PMS Engine',
      uk: 'Boutique Hotel & Resort Direct Booking Engine',
    },
    summaries: {
      ke: 'Zero-commission direct booking engine with seasonal safari package logic, multi-currency card processing, dynamic M-Pesa deposits, and channel manager sync.',
      us: 'Direct booking engine with live PMS sync, dynamic seasonal rate calendars, Google Hotels integration, and automated guest digital keyless check-in.',
      uk: 'Boutique hotel booking engine with direct OTA channel syncing, automated deposit collection via Stripe UK, and multi-property management.',
    },
    techStack: ['Next.js App Router', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    compliance: {
      ke: 'Tourism Regulatory Authority',
      us: 'ADA Compliant Booking Flow',
      uk: 'UK Package Travel Regs 2018',
    },
    outcome: {
      ke: '+34% Direct Bookings',
      us: 'Zero Commission Leakage',
      uk: '+41% Average Booking Value',
    },
  },
  'school-education-management': {
    slug: 'school-education-management',
    category: 'services',
    iconName: 'GraduationCap',
    titles: {
      ke: 'School ERP & CBC Academic Portal',
      us: 'K-12 & Higher Ed SIS Portal',
      uk: 'Independent School & Academy SIS Portal',
    },
    summaries: {
      ke: 'CBC-aligned student assessment tracking, parent portal with instant M-Pesa fee receipts, automated SMS attendance alerts, and digital report cards.',
      us: 'Cloud Student Information System (SIS) with FERPA-compliant grading, parent-teacher portals, online tuition billing, and LMS integrations.',
      uk: 'Independent school management portal with DfE census integration, parent billing portals, safeguarding logs, and automated grade reporting.',
    },
    techStack: ['Laravel 11', 'MySQL 8', 'Redis', 'Vue.js / Inertia'],
    compliance: {
      ke: 'MoE CBC Standards Compliant',
      us: 'FERPA & COPPA Certified',
      uk: 'DfE & KCSIE Safeguarding',
    },
    outcome: {
      ke: '80% Reduction in Fee Arrears',
      us: '100% FERPA Compliance Record',
      uk: 'Zero Paper Report Cards',
    },
  },
  'freight-logistics-dispatch': {
    slug: 'freight-logistics-dispatch',
    category: 'logistics',
    iconName: 'Truck',
    titles: {
      ke: 'Cross-Border Freight & Dispatch Platform',
      us: 'Freight Brokerage & TMS Dispatch System',
      uk: 'Haulage & Freight Logistics TMS',
    },
    summaries: {
      ke: 'Northern Corridor cross-border cargo tracking, electronic cargo tracking system (RECTS) integration, automated driver manifest, and fuel accounting.',
      us: 'Carrier TMS platform with automated load board posting, ELD telematics tracking, automated rate confirmations, and factoring company integrations.',
      uk: 'UK and European freight forwarding system with DVSA compliance, automated customs declaration (CDS) feeds, and route optimization.',
    },
    techStack: ['Go Microservices', 'PostGIS', 'Kafka Streams', 'React'],
    compliance: {
      ke: 'KRA RECTS & EAC Transit',
      us: 'FMCSA & DOT Certified',
      uk: 'DVSA & HMRC CDS Integrated',
    },
    outcome: {
      ke: '18% Fuel Savings',
      us: '22% Margin Expansion',
      uk: '100% Customs Pre-Clearance',
    },
  },
  'legal-practice-management': {
    slug: 'legal-practice-management',
    category: 'services',
    iconName: 'Scale',
    titles: {
      ke: 'Law Firm & Case Management ERP',
      us: 'Legal Practice Management & Billing Platform',
      uk: 'Solicitors Practice Management & Case Portal',
    },
    summaries: {
      ke: 'Judiciary e-Filing integration, automated client trust account ledgering, billable hours tracking, encrypted court document vaults, and cause-list sync.',
      us: 'IOLTA trust accounting-compliant legal ERP with automated conflict checks, billable timers, and secure client communication portals.',
      uk: 'SRA-compliant solicitors practice system with automated client account auditing, court deadlines calendaring, and secure document exchange.',
    },
    techStack: ['Next.js', 'Python Django', 'PostgreSQL', 'Encrypted Vault'],
    compliance: {
      ke: 'LSK & Judiciary e-Filing',
      us: 'IOLTA Trust Accounting',
      uk: 'SRA Standards & Regs 2019',
    },
    outcome: {
      ke: '100% Trust Audit Compliance',
      us: '35% Higher Billable Realization',
      uk: 'Zero SRA Reconciliation Drift',
    },
  },
  'solar-cleantech-iot': {
    slug: 'solar-cleantech-iot',
    category: 'greentech',
    iconName: 'Sun',
    titles: {
      ke: 'Pay-As-You-Go Solar & CleanTech IoT',
      us: 'CleanTech Commercial Solar & Smart Grid IoT',
      uk: 'Renewable Energy & Smart Metering IoT',
    },
    summaries: {
      ke: 'GSM/NB-IoT micro-inverter telemetry, automated M-Pesa token generation, remote relay cut-off, and carbon offset verification pipelines.',
      us: 'Commercial solar IoT dashboard with inverter telemetry, battery storage optimization, net-metering accounting, and SREC credit tracking.',
      uk: 'Renewable energy management platform with MCS compliance, smart meter data ingestion (DCC), and automated export tariff reconciliation.',
    },
    techStack: ['Rust / Go IoT', 'EMQX MQTT', 'TimescaleDB', 'React'],
    compliance: {
      ke: 'EPRA Licensing Standards',
      us: 'FERC & UL 1741 Certified',
      uk: 'Ofgem & MCS Verified',
    },
    outcome: {
      ke: '99.99% Token Delivery Rate',
      us: 'Sub-Second Inverter Telemetry',
      uk: '100% Automated Export Tariffs',
    },
  },
  'manufacturing-inventory-erp': {
    slug: 'manufacturing-inventory-erp',
    category: 'services',
    iconName: 'Factory',
    titles: {
      ke: 'Industrial Manufacturing & Inventory ERP',
      us: 'Discrete & Process Manufacturing ERP',
      uk: 'UK Manufacturing & MRP II Operations System',
    },
    summaries: {
      ke: 'Bill of Materials (BOM) tracking, automated KRA eTIMS invoice generation, raw material batch tracking, and factory shop-floor barcode scanning.',
      us: 'Real-time MRP platform with automated supplier purchase orders, shop floor scheduling, lot traceability, and ERP integrations.',
      uk: 'UK manufacturing operations system with ISO 9001 compliance, real-time machine OEE dashboards, and automated batch traceability.',
    },
    techStack: ['FastAPI Python', 'PostgreSQL', 'Docker Swarm', 'Next.js'],
    compliance: {
      ke: 'KEBS & KRA eTIMS Mandate',
      us: 'ISO 9001 & OSHA Standards',
      uk: 'UKCA & ISO 9001 Audited',
    },
    outcome: {
      ke: '26% Holding Cost Reduction',
      us: '15% OEE Productivity Lift',
      uk: '100% Raw Material Traceability',
    },
  },
  'security-guarding-patrol': {
    slug: 'security-guarding-patrol',
    category: 'services',
    iconName: 'Shield',
    titles: {
      ke: 'Private Security & Guard Patrol Telematics',
      us: 'Security Guard Workforce & Dispatch System',
      uk: 'Manned Guarding & SIA Patrol Management',
    },
    summaries: {
      ke: 'NFC checkpoint patrol verification, real-time guard panic button dispatch, automated incident logging, and PSRA compliance reporting.',
      us: 'Real-time guard tour verification with GPS breadcrumbs, lone-worker incident triggers, automated shift scheduling, and client live dashboards.',
      uk: 'SIA ACS-compliant guard management system with BS 7858 vetting records, NFC patrol logging, and automated incident escalation.',
    },
    techStack: ['React Native', 'Node.js', 'Redis', 'PostgreSQL'],
    compliance: {
      ke: 'PSRA Industry Regulations',
      us: 'State Security Licensing',
      uk: 'SIA Approved Contractor Scheme',
    },
    outcome: {
      ke: '100% Patrol Verification',
      us: 'Sub-60s Incident Dispatch',
      uk: 'Zero Missed Patrol Rounds',
    },
  },
  'insurance-broker-telematics': {
    slug: 'insurance-broker-telematics',
    category: 'fintech',
    iconName: 'Activity',
    titles: {
      ke: 'InsurTech Policy & Claims Automation',
      us: 'InsurTech Digital Broker & Claims Platform',
      uk: 'InsurTech Policy Administration & Claims',
    },
    summaries: {
      ke: 'Instant motor insurance digital sticker generation, integrated premium financing (IPF), mobile photo claims submission, and IRA compliance.',
      us: 'Automated policy quoting engine with carrier API integrations, automated claims triage, and state insurance commissioner compliance.',
      uk: 'FCA-compliant insurance broker system with automated policy comparison, direct insurer API binding, and seamless claims management.',
    },
    techStack: ['Go Microservices', 'PostgreSQL', 'RabbitMQ', 'Next.js'],
    compliance: {
      ke: 'Insurance Regulatory Authority (IRA)',
      us: 'NAIC Carrier Standards',
      uk: 'FCA & PRA Regulated Entity',
    },
    outcome: {
      ke: '3x Faster Policy Issuance',
      us: 'Sub-2min Instant Quotes',
      uk: '85% Straight-Through Claims',
    },
  },
  'media-digital-publishing': {
    slug: 'media-digital-publishing',
    category: 'services',
    iconName: 'Tv',
    titles: {
      ke: 'Digital News & Media Paywall Platform',
      us: 'Digital Publishing & Subscription CMS',
      uk: 'Digital Publishing & Metered Paywall CMS',
    },
    summaries: {
      ke: 'Sub-second edge caching for millions of pageviews, dynamic M-Pesa micropayments per article, and high-CTR programmatic ad placements.',
      us: 'Headless publishing platform with dynamic metered paywalls, Stripe billing, sub-50ms global CDN caching, and automated newsletter feeds.',
      uk: 'High-volume digital publishing platform with ABC audited metrics, GDPR-compliant consent management, and automated subscription renewal.',
    },
    techStack: ['Next.js SSR', 'Cloudflare Edge', 'PostgreSQL', 'Algolia'],
    compliance: {
      ke: 'Media Council of Kenya',
      us: 'DMCA & CCPA Compliant',
      uk: 'IPSO & UK GDPR Validated',
    },
    outcome: {
      ke: 'Sub-50ms Edge Latency',
      us: '4.8x Subscription Conversion',
      uk: '99.999% Read Availability',
    },
  },
  'waste-management-recycling': {
    slug: 'waste-management-recycling',
    category: 'greentech',
    iconName: 'Recycle',
    titles: {
      ke: 'Waste Collection & EPR Recycling Platform',
      us: 'Waste Hauling & Materials Recovery ERP',
      uk: 'Commercial Waste & Circular Economy ERP',
    },
    summaries: {
      ke: 'Smart bin level sensors, automated household collection billing via M-Pesa, driver route optimization, and NEMA EPR compliance.',
      us: 'Commercial waste dispatch platform with automated container tracking, digital weight tickets, and municipal franchise compliance.',
      uk: 'Duty of Care waste transfer notes platform with DEFRA digital waste tracking, driver route optimization, and PRN credit management.',
    },
    techStack: ['Node.js', 'PostgreSQL + PostGIS', 'PWA Field App', 'Tailwind'],
    compliance: {
      ke: 'NEMA EPR Mandate Kenya',
      us: 'EPA RCRA Compliance',
      uk: 'DEFRA Duty of Care Standard',
    },
    outcome: {
      ke: '32% Route Mileage Cut',
      us: '28% Fuel Savings Across Fleet',
      uk: '100% Digital Waste Notes',
    },
  },
  'gym-fitness-membership': {
    slug: 'gym-fitness-membership',
    category: 'hospitality',
    iconName: 'Dumbbell',
    titles: {
      ke: 'Fitness Club & Member Turnstile Access',
      us: 'Gym & Boutique Studio Management Platform',
      uk: 'Health Club & Leisure Center Management',
    },
    summaries: {
      ke: 'Automated recurring M-Pesa subscription renewals, biometric/QR turnstile access control, trainer scheduling, and member mobile app.',
      us: 'Gym management system with Stripe recurring billing, class booking calendars, IoT access control, and branded iOS/Android apps.',
      uk: 'Leisure management platform with BACS direct debit billing, RFID turnstile integrations, class reservations, and member retention analytics.',
    },
    techStack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Flutter Mobile'],
    compliance: {
      ke: 'Data Protection Act ODPC',
      us: 'PCI-DSS & Auto-Renew Laws',
      uk: 'UK GDPR & BACS Regulations',
    },
    outcome: {
      ke: '94% Automated Renewals',
      us: '99.2% Recurring Billing Success',
      uk: 'Sub-Second Turnstile Scan',
    },
  },
  'faith-church-tithe-systems': {
    slug: 'faith-church-tithe-systems',
    category: 'services',
    iconName: 'Church',
    titles: {
      ke: 'Church Management & Tithe Giving System',
      us: 'Church Management & Digital Giving Platform',
      uk: 'Charity & Faith Management Platform',
    },
    summaries: {
      ke: 'Multi-branch member directory, automated M-Pesa tithe attribution to member envelopes, event registration, and automated statutory reporting.',
      us: 'Church management platform with recurring credit card & ACH giving, donor tax statements, volunteer scheduling, and event check-ins.',
      uk: 'Charity management system with automated Gift Aid claim generation (HMRC), online donations via Stripe UK, and member pastoral care tracking.',
    },
    techStack: ['Laravel 11', 'MySQL 8', 'Vue.js', 'Twilio SMS'],
    compliance: {
      ke: 'Societies Act Kenya',
      us: 'IRS 501(c)(3) Nonprofit Standard',
      uk: 'HMRC Gift Aid & Charity Commission',
    },
    outcome: {
      ke: '100% Clean Financial Audits',
      us: '42% Growth in Online Giving',
      uk: 'Automated Gift Aid Claims',
    },
  },
  'pharmacy-inventory-pos': {
    slug: 'pharmacy-inventory-pos',
    category: 'healthcare',
    iconName: 'Pill',
    titles: {
      ke: 'Pharmacy Dispensing & Batch Inventory POS',
      us: 'Pharmacy Management & Dispensing POS',
      uk: 'Community Pharmacy Dispensing & Stock POS',
    },
    summaries: {
      ke: 'Barcode batch scanning with expiry alerts, automated controlled substance register, M-Pesa POS integration, and PPB statutory compliance.',
      us: 'DEA Schedule II-V compliant pharmacy dispensing system with electronic prescription (e-Rx) ingestion, insurance adjudication, and lot tracking.',
      uk: 'GPhC-compliant dispensing system with NHS Electronic Prescription Service (EPS) integration, FMD barcode verification, and CD registers.',
    },
    techStack: ['Electron / React Desktop', 'Node.js', 'PostgreSQL', 'SQLite Offline'],
    compliance: {
      ke: 'Pharmacy & Poisons Board (PPB)',
      us: 'DEA & DSCSA Track & Trace',
      uk: 'GPhC & NHS EPS Verified',
    },
    outcome: {
      ke: 'Zero Expired Stock Waste',
      us: '100% DSCSA Lot Verification',
      uk: 'Zero Dispensing Audit Errors',
    },
  },
  'event-ticketing-access': {
    slug: 'event-ticketing-access',
    category: 'retail',
    iconName: 'Ticket',
    titles: {
      ke: 'Event Ticketing & Offline Gate Access',
      us: 'Event Ticketing & RFID Access Platform',
      uk: 'Event Ticketing & Box Office Management',
    },
    summaries: {
      ke: 'Anti-counterfeit dynamic QR code ticketing, offline-capable gate scanner mobile app, instant M-Pesa checkout, and organizer payout escrow.',
      us: 'High-concurrency box office ticketing engine with anti-scalping dynamic barcodes, Apple Wallet passes, and automated multi-tier pricing.',
      uk: 'STAR-compliant ticketing platform with dynamic seating charts, contactless gate scanning, and automated artist royalty escrow.',
    },
    techStack: ['Next.js', 'Go Microservices', 'Redis Cache', 'Wasm Scanner'],
    compliance: {
      ke: 'MCSK & County Entertainment Permits',
      us: 'PCI-DSS & ADA Compliance',
      uk: 'STAR Code of Practice Standard',
    },
    outcome: {
      ke: 'Sub-1s Gate Scan Latency',
      us: '15,000 Scans / Hour Capacity',
      uk: 'Zero Fraudulent QR Re-Entries',
    },
  },
  'car-hire-rental-fleet': {
    slug: 'car-hire-rental-fleet',
    category: 'logistics',
    iconName: 'Car',
    titles: {
      ke: 'Car Hire & Rental Fleet Telematics',
      us: 'Car Rental & Fleet Mobility Platform',
      uk: 'Vehicle Hire & Fleet Operations Platform',
    },
    summaries: {
      ke: 'Digital driving license verification, automated security deposit hold via card/M-Pesa, GPS engine immobilizer, and digital inspection logs.',
      us: 'Car rental platform with instant DMV license verification, automated credit card pre-authorizations, telematics fuel/mileage tracking, and e-signatures.',
      uk: 'BVRLA-compliant vehicle hire platform with DVLA license check API, digital walk-around inspection app, and automated toll/congestion billing.',
    },
    techStack: ['Next.js', 'Node.js', 'TimescaleDB', 'React Native'],
    compliance: {
      ke: 'NTSA Fleet Regulations',
      us: 'FTC & State Rental Laws',
      uk: 'BVRLA Code of Conduct Standard',
    },
    outcome: {
      ke: 'Zero Stolen Vehicles',
      us: '100% Security Hold Automated',
      uk: 'Automated DVLA Verification',
    },
  },
  'hardware-pos-construction': {
    slug: 'hardware-pos-construction',
    category: 'proptech',
    iconName: 'Wrench',
    titles: {
      ke: 'Hardware Store & Building Materials POS',
      us: 'Building Supply & Contractor POS Platform',
      uk: 'Builders Merchants & Hardware Store ERP',
    },
    summaries: {
      ke: 'Bulk unit conversions (bags, tons, meters), automated KRA eTIMS fiscalization, contractor credit accounts, and multi-warehouse dispatch.',
      us: 'Contractor supply POS with custom price tiers, lumber board-foot formulas, automated job-site deliveries, and ERP accounts receivable.',
      uk: 'Builders merchant ERP with BMF trade pricing matrices, automated VAT domestic reverse charge for construction, and fleet delivery drops.',
    },
    techStack: ['React', 'FastAPI Python', 'PostgreSQL', 'PWA POS'],
    compliance: {
      ke: 'KRA eTIMS Mandatory Sync',
      us: 'Sales Tax Nexus & UCC Security',
      uk: 'HMRC CIS Reverse Charge Standard',
    },
    outcome: {
      ke: '100% eTIMS Tax Compliance',
      us: '22% Faster Contractor Counter Flow',
      uk: 'Zero Domestic VAT Drift',
    },
  },
  'restaurant-cloud-kitchen': {
    slug: 'restaurant-cloud-kitchen',
    category: 'retail',
    iconName: 'Utensils',
    titles: {
      ke: 'Cloud Kitchen & Restaurant POS System',
      us: 'Ghost Kitchen & Restaurant Omnichannel POS',
      uk: 'Cloud Kitchen & Hospitality POS Platform',
    },
    summaries: {
      ke: 'Kitchen Display System (KDS), digital QR menu ordering, multi-aggregator order injection (Glovo/Bolt), and automated M-Pesa bill splitting.',
      us: 'Omnichannel restaurant POS with KDS multi-brand routing, DoorDash/UberEats integration, tableside payments, and inventory portion control.',
      uk: 'Multi-brand cloud kitchen management with Deliveroo/Just Eat API feeds, kitchen display routing, and automated Allergen (Natasha\'s Law) compliance.',
    },
    techStack: ['React KDS', 'Node.js', 'PostgreSQL', 'WebSockets'],
    compliance: {
      ke: 'Public Health & KRA eTIMS',
      us: 'PCI-DSS & FDA Food Code',
      uk: 'Natasha\'s Law Allergen Compliant',
    },
    outcome: {
      ke: '4x Order Velocity',
      us: '3.8min Kitchen Prep Time',
      uk: 'Zero Aggregator Tablet Chaos',
    },
  },
  'cleaning-home-services': {
    slug: 'cleaning-home-services',
    category: 'services',
    iconName: 'Sparkles',
    titles: {
      ke: 'On-Demand Cleaning & Service Dispatch',
      us: 'Field Service & Home Cleaning Platform',
      uk: 'Domestic & Commercial Cleaning Operations ERP',
    },
    summaries: {
      ke: 'Automated cleaner dispatch, GPS job proof photos, automated customer quotes by square footage, and automated M-Pesa escrow payments.',
      us: 'Field service software with automated quote calculators, route optimization, customer SMS dispatch alerts, and recurring credit card billing.',
      uk: 'Cleaning contractor operations system with staff right-to-work checks, key-holding security logs, automated invoicing, and recurring direct debits.',
    },
    techStack: ['React Native', 'FastAPI', 'PostGIS Geodata', 'M-Pesa / Stripe'],
    compliance: {
      ke: 'Labor Laws & ODPC Privacy',
      us: 'FLSA & State Contractor Laws',
      uk: 'HMRC Living Wage & UK GDPR',
    },
    outcome: {
      ke: '92% Repeat Customer Retention',
      us: '28% More Jobs per Tech Daily',
      uk: '100% Right-to-Work Verified',
    },
  },
};

