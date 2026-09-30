#!/usr/bin/env node
/**
 * Generator for 200 custom SEO landing pages for BitWorks Kenya.
 * Produces pages-data.json conforming to SEOLandingPageData interface.
 *
 * Usage: node scripts/generate-custom-landings.js
 */

const fs = require('fs');
const path = require('path');

// ─── Category Configurations ─────────────────────────────────────────────────

const CATEGORIES = {
  mpesa: {
    label: 'M-Pesa & Payment Solutions',
    gradient: 'from-[#008000] via-[#006400] to-[#004d00]',
    serviceTitle: 'M-Pesa Integration',
    breadcrumbService: { label: 'Payment Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Single payment method', 'Basic callback handling', 'SMS notifications', 'Standard dashboard', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Multi-payment integration', 'Resilient callback system', 'Automated reconciliation', 'Real-time dashboard', 'Fraud detection', '6 months support', 'API documentation'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Unlimited payment channels', 'Enterprise reconciliation', 'Custom fraud rules', 'Multi-branch support', 'Dedicated account manager', '12 months support', 'SLA guarantees'] },
    },
    stats: [
      { value: '99.9%', label: 'Transaction Success Rate' },
      { value: '< 3s', label: 'Average Processing Time' },
      { value: '500K+', label: 'Transactions Processed' },
      { value: '4.9/5', label: 'Client Satisfaction' },
    ],
    proofStat: '"Our M-Pesa reconciliation went from 3 hours to 30 seconds" — Real Kenyan Client',
  },
  realestate: {
    label: 'Property & Real Estate Tech',
    gradient: 'from-[#1a365d] via-[#2a4365] to-[#2c5282]',
    serviceTitle: 'Property Management',
    breadcrumbService: { label: 'Property Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Up to 50 units', 'Tenant portal', 'Basic billing', 'SMS reminders', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Up to 200 units', 'M-Pesa auto-matching', 'Landlord portal', 'Maintenance tickets', 'Utility billing', '6 months support', 'Multi-property support'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Unlimited units', 'Custom integrations', 'Diaspora portal', 'Financial reporting', 'API access', '12 months support', 'White-label option'] },
    },
    stats: [
      { value: '95%', label: 'Rent Collection Rate' },
      { value: '40+', label: 'Properties Managed' },
      { value: '< 24hr', label: 'Maintenance Response' },
      { value: '4.8/5', label: 'Landlord Satisfaction' },
    ],
    proofStat: '"We reduced rent default by 65% in the first quarter" — Nairobi Property Manager',
  },
  education: {
    label: 'Education & School Tech',
    gradient: 'from-[#553c9a] via-[#6b46c1] to-[#805ad5]',
    serviceTitle: 'Education Software',
    breadcrumbService: { label: 'Education Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Student management', 'Fee collection portal', 'SMS notifications', 'Basic reports', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full school ERP', 'M-Pesa fee collection', 'CBC grading module', 'Parent portal', 'Attendance tracking', '6 months support', 'Timetable generation'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Multi-campus support', 'Custom modules', 'Transport tracking', 'Library management', 'Exam portals', '12 months support', 'Dedicated support'] },
    },
    stats: [
      { value: '98%', label: 'Fee Collection Rate' },
      { value: '60+', label: 'Schools Served' },
      { value: '50%', label: 'Admin Time Saved' },
      { value: '4.9/5', label: 'School Satisfaction' },
    ],
    proofStat: '"Fee collection improved from 72% to 98% in one term" — Nairobi Academy Principal',
  },
  retail: {
    label: 'Retail, POS & Inventory',
    gradient: 'from-[#c05621] via-[#dd6b20] to-[#ed8936]',
    serviceTitle: 'Retail & POS Systems',
    breadcrumbService: { label: 'Retail Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Single branch POS', 'Basic inventory', 'M-Pesa payments', 'Daily reports', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Multi-branch POS', 'eTIMS integration', 'Stock management', 'Supplier management', 'Customer loyalty', '6 months support', 'Staff management'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Unlimited branches', 'Custom integrations', 'Advanced analytics', 'B2B credit management', 'API access', '12 months support', 'Dedicated support'] },
    },
    stats: [
      { value: '30%', label: 'Stock Loss Reduction' },
      { value: '100%', label: 'KRA eTIMS Compliance' },
      { value: '5min', label: 'Daily Reconciliation' },
      { value: '4.7/5', label: 'Retailer Satisfaction' },
    ],
    proofStat: '"We cut stock shrinkage by 30% in the first month" — Nairobi Hardware Store',
  },
  ecommerce: {
    label: 'E-commerce & D2C',
    gradient: 'from-[#234e52] via-[#285e61] to-[#2c7a7b]',
    serviceTitle: 'E-commerce Development',
    breadcrumbService: { label: 'E-commerce', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Product catalog', 'M-Pesa checkout', 'Mobile responsive', 'Basic SEO', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full e-commerce platform', 'Multi-payment integration', 'WhatsApp commerce', 'Delivery tracking', 'Customer CRM', '6 months support', 'Analytics dashboard'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Multi-vendor marketplace', 'Custom logistics', 'Advanced analytics', 'Affiliate system', 'API integrations', '12 months support', 'Dedicated PM'] },
    },
    stats: [
      { value: '< 2s', label: 'Page Load Time' },
      { value: '3x', label: 'Conversion Increase' },
      { value: '25%', label: 'Cart Recovery Rate' },
      { value: '4.8/5', label: 'Client Satisfaction' },
    ],
    proofStat: '"Our conversion rate tripled after switching to the new platform" — Kenyan D2C Brand',
  },
  healthcare: {
    label: 'Healthcare & Clinical Systems',
    gradient: 'from-[#0047AB] via-[#003A8A] to-[#002266]',
    serviceTitle: 'Healthcare Software',
    breadcrumbService: { label: 'Healthcare Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Patient records', 'Appointment booking', 'SMS reminders', 'Basic billing', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full clinic ERP', 'SHA claims integration', 'Lab results portal', 'Pharmacy POS', 'Telemedicine module', '6 months support', 'Multi-branch'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Hospital management', 'Custom integrations', 'Bed management', 'PACS imaging', 'Custom analytics', '12 months support', 'HIPAA compliance'] },
    },
    stats: [
      { value: '90%', label: 'SHA Claim Approval' },
      { value: '70%', label: 'Wait Time Reduction' },
      { value: '50+', label: 'Clinics Served' },
      { value: '4.9/5', label: 'Doctor Satisfaction' },
    ],
    proofStat: '"SHA claim rejections dropped from 35% to under 5%" — Nairobi Medical Centre',
  },
  saccos: {
    label: 'SACCOs, Chamas & Micro-Lending',
    gradient: 'from-[#064e3b] via-[#065f46] to-[#047857]',
    serviceTitle: 'SACCO & Chama Software',
    breadcrumbService: { label: 'Financial Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Member management', 'Contribution tracking', 'M-Pesa integration', 'Basic reports', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Loan management', 'Automated dividends', 'Mobile banking app', 'Guarantor workflow', 'CRB integration', '6 months support', 'Audit reports'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Full SACCO core banking', 'Custom modules', 'Multi-branch', 'API integrations', 'AGM voting', '12 months support', 'Regulatory compliance'] },
    },
    stats: [
      { value: '99%', label: 'Accounting Accuracy' },
      { value: '80%', label: 'Loan Default Reduction' },
      { value: '< 5min', label: 'Loan Processing Time' },
      { value: '4.8/5', label: 'Member Satisfaction' },
    ],
    proofStat: '"Loan defaults dropped 80% after implementing automated credit scoring" — Nairobi SACCO',
  },
  hospitality: {
    label: 'Hospitality, Hotels & Events',
    gradient: 'from-[#78350f] via-[#92400e] to-[#b45309]',
    serviceTitle: 'Hospitality Tech',
    breadcrumbService: { label: 'Hospitality Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Digital menu system', 'Order management', 'Basic POS', 'M-Pesa payments', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full restaurant POS', 'Kitchen display', 'Booking engine', 'Inventory management', 'Staff management', '6 months support', 'Multi-outlet'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Hotel PMS integration', 'Event ticketing', 'Multi-property', 'Custom analytics', 'API integrations', '12 months support', 'White-label'] },
    },
    stats: [
      { value: '40%', label: 'Table Turnover Increase' },
      { value: '25%', label: 'Food Waste Reduction' },
      { value: '18%', label: 'Revenue Reclaimed from OTAs' },
      { value: '4.7/5', label: 'Venue Satisfaction' },
    ],
    proofStat: '"We reclaimed 18% in OTA commissions in the first quarter" — Nairobi Hotel',
  },
  logistics: {
    label: 'Logistics & Transport',
    gradient: 'from-[#1e3a5f] via-[#1e40af] to-[#3b82f6]',
    serviceTitle: 'Logistics Software',
    breadcrumbService: { label: 'Logistics Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Fleet tracking', 'Driver management', 'Basic dispatching', 'Trip logging', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full fleet management', 'Fuel monitoring', 'Parcel tracking', 'Customer portal', 'Route optimization', '6 months support', 'API access'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Enterprise fleet', 'Cross-border tracking', 'Custom integrations', 'Advanced analytics', 'Multi-company', '12 months support', 'Dedicated support'] },
    },
    stats: [
      { value: '20%', label: 'Fuel Cost Savings' },
      { value: '35%', label: 'Dispatch Time Reduction' },
      { value: '100%', label: 'Revenue Accountability' },
      { value: '4.8/5', label: 'Operator Satisfaction' },
    ],
    proofStat: '"We saved 20% on fuel costs and eliminated driver fraud" — Kenyan Transport SACCO',
  },
  agriculture: {
    label: 'Agriculture & Agribusiness',
    gradient: 'from-[#14532d] via-[#166534] to-[#15803d]',
    serviceTitle: 'Agritech Software',
    breadcrumbService: { label: 'Agriculture Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Farmer registration', 'Collection tracking', 'Basic payments', 'SMS alerts', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Cooperative management', 'Automated payroll', 'Credit management', 'IoT integration', 'Traceability', '6 months support', 'Mobile app'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Full agribusiness ERP', 'Export compliance', 'Custom analytics', 'Multi-depot', 'API integrations', '12 months support', 'Dedicated PM'] },
    },
    stats: [
      { value: '95%', label: 'Farmer Payment Accuracy' },
      { value: '60%', label: 'Fraud Reduction' },
      { value: '40%', label: 'Admin Time Saved' },
      { value: '4.7/5', label: 'Cooperative Satisfaction' },
    ],
    proofStat: '"We eliminated weighbridge fraud and farmer disputes completely" — Central Kenya Cooperative',
  },
  professional: {
    label: 'Legal, Accounting & HR',
    gradient: 'from-[#0f172a] via-[#1e293b] to-[#334155]',
    serviceTitle: 'Professional Services Tech',
    breadcrumbService: { label: 'Professional Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Case/client management', 'Basic billing', 'Document storage', 'Calendar reminders', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full practice management', 'Automated payroll', 'Client portals', 'Compliance tracking', 'Integration APIs', '6 months support', 'Multi-user'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Enterprise management', 'Custom modules', 'Multi-office', 'Advanced reporting', 'Audit compliance', '12 months support', 'White-label'] },
    },
    stats: [
      { value: '100%', label: 'Compliance Accuracy' },
      { value: '70%', label: 'Admin Time Saved' },
      { value: '0', label: 'Missed Deadlines' },
      { value: '4.9/5', label: 'Professional Satisfaction' },
    ],
    proofStat: '"We haven\'t missed a single court date since going digital" — Nairobi Law Firm',
  },
  beauty: {
    label: 'Beauty, Salons & Wellness',
    gradient: 'from-[#831843] via-[#9d174d] to-[#be185d]',
    serviceTitle: 'Beauty & Wellness Tech',
    breadcrumbService: { label: 'Wellness Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Appointment booking', 'Client records', 'SMS reminders', 'Basic POS', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full salon management', 'Commission tracking', 'Inventory control', 'Loyalty programme', 'Online booking', '6 months support', 'Multi-stylist'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Multi-branch chain', 'Franchise management', 'Custom integrations', 'Advanced analytics', 'White-label app', '12 months support', 'Dedicated support'] },
    },
    stats: [
      { value: '85%', label: 'No-Show Reduction' },
      { value: '30%', label: 'Revenue Increase' },
      { value: '60%', label: 'Booking Efficiency' },
      { value: '4.8/5', label: 'Salon Satisfaction' },
    ],
    proofStat: '"No-shows dropped 85% after we started collecting deposits online" — Nairobi Spa',
  },
  nonprofit: {
    label: 'Churches & Non-Profits',
    gradient: 'from-[#312e81] via-[#3730a3] to-[#4338ca]',
    serviceTitle: 'Non-Profit Tech',
    breadcrumbService: { label: 'Community Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Member directory', 'Giving tracking', 'SMS communications', 'Basic reports', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full church/NGO management', 'M-Pesa giving integration', 'Donor portals', 'Event management', 'Volunteer coordination', '6 months support', 'Mobile app'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Multi-campus', 'Grant management', 'Custom modules', 'Advanced reporting', 'Multi-currency', '12 months support', 'Audit compliance'] },
    },
    stats: [
      { value: '45%', label: 'Giving Increase' },
      { value: '100%', label: 'Donor Transparency' },
      { value: '80%', label: 'Admin Burden Reduction' },
      { value: '4.9/5', label: 'Community Satisfaction' },
    ],
    proofStat: '"Giving increased 45% after we made M-Pesa tithing transparent" — Nairobi Church',
  },
  construction: {
    label: 'Construction & Fabrication',
    gradient: 'from-[#1f2937] via-[#374151] to-[#4b5563]',
    serviceTitle: 'Construction Tech',
    breadcrumbService: { label: 'Construction Solutions', href: '/services' },
    pricing: {
      basic: { name: 'Starter', price: 'KSh 50,000 – 150,000', features: ['Project tracking', 'Basic labour management', 'Expense logging', 'Progress photos', '3 months support'] },
      professional: { name: 'Professional', price: 'KSh 150,000 – 500,000', features: ['Full project management', 'BQ expense tracking', 'Subcontractor portals', 'Milestone payments', 'Equipment tracking', '6 months support', 'Multi-site'], popular: true },
      enterprise: { name: 'Enterprise', price: 'Custom / KSh 500,000+', features: ['Enterprise construction ERP', 'Custom workflows', 'Client approval portals', 'Advanced analytics', 'Multi-company', '12 months support', 'Dedicated PM'] },
    },
    stats: [
      { value: '25%', label: 'Cost Overrun Reduction' },
      { value: '100%', label: 'Labour Accountability' },
      { value: '40%', label: 'Admin Time Saved' },
      { value: '4.7/5', label: 'Contractor Satisfaction' },
    ],
    proofStat: '"We eliminated ghost workers and saved KSh 2M on our last project" — Nairobi Contractor',
  },
};

// ─── Kenyan Names for Testimonials ───────────────────────────────────────────

const TESTIMONIAL_POOLS = {
  mpesa: [
    { name: 'Peter Kamau', role: 'Founder, ShopEasy Kenya' },
    { name: 'Grace Njeri', role: 'CEO, FreshPay Solutions' },
    { name: 'Daniel Odhiambo', role: 'CTO, PayStack Nairobi' },
  ],
  realestate: [
    { name: 'James Mwangi', role: 'Director, PrimeHomes Realty' },
    { name: 'Catherine Wambui', role: 'Property Manager, Urban Spaces' },
    { name: 'Robert Otieno', role: 'CEO, Diaspora Properties Kenya' },
  ],
  education: [
    { name: 'Dr. Alice Karanja', role: 'Principal, Greenfield Academy' },
    { name: 'Michael Ouma', role: 'Director, TechEd Solutions' },
    { name: 'Sister Mary Achieng', role: 'Head, St. Paul\'s Academy' },
  ],
  retail: [
    { name: 'Hassan Ali', role: 'Owner, Westlands Hardware' },
    { name: 'Joyce Muthoni', role: 'MD, FreshMart Supermarket' },
    { name: 'David Kipchoge', role: 'Director, AutoParts Kenya' },
  ],
  ecommerce: [
    { name: 'Anita Wanjiku', role: 'Founder, StyleHub Kenya' },
    { name: 'Brian Kibet', role: 'CEO, TechDeals Online' },
    { name: 'Fatima Abdi', role: 'Director, BeautyBox Kenya' },
  ],
  healthcare: [
    { name: 'Dr. Samuel Ochieng', role: 'Medical Director, HealthFirst Clinic' },
    { name: 'Dr. Esther Njoroge', role: 'Founder, MediCare Diagnostics' },
    { name: 'Dr. John Mutiso', role: 'CEO, PharmaCare Kenya' },
  ],
  saccos: [
    { name: 'Paul Ndungu', role: 'Chairman, Unity SACCO' },
    { name: 'Martha Waithera', role: 'Treasurer, Fahari Chama' },
    { name: 'Joseph Kiplagat', role: 'CEO, Farmers\' SACCO Eldoret' },
  ],
  hospitality: [
    { name: 'Ahmed Hassan', role: 'GM, Savannah Lodge Naivasha' },
    { name: 'Lucy Nyawira', role: 'Owner, Mama Rocks Restaurant' },
    { name: 'Tom Onyango', role: 'Director, EventPro Kenya' },
  ],
  logistics: [
    { name: 'Charles Kimani', role: 'Director, SwiftLogistics Kenya' },
    { name: 'Mary Akinyi', role: 'Operations Manager, QuickShip' },
    { name: 'Stephen Maina', role: 'Fleet Manager, TransKenya SACCO' },
  ],
  agriculture: [
    { name: 'John Kuria', role: 'Manager, Nyandarua Dairy Cooperative' },
    { name: 'Eunice Chebet', role: 'Director, GreenHarvest Kenya' },
    { name: 'Samuel Wekesa', role: 'CEO, AgroTech Solutions' },
  ],
  professional: [
    { name: 'Advocate Mercy Kiptoo', role: 'Senior Partner, KM Associates' },
    { name: 'Charles Njuguna', role: 'HR Director, TalentKenya' },
    { name: 'Elizabeth Wangari', role: 'Managing Partner, AuditPro Kenya' },
  ],
  beauty: [
    { name: 'Winnie Adhiambo', role: 'Owner, Glow Beauty Lounge' },
    { name: 'Diana Mumbi', role: 'Manager, Serenity Spa Nairobi' },
    { name: 'Kevin Otieno', role: 'Director, UrbanCuts Barbershop' },
  ],
  nonprofit: [
    { name: 'Pastor David Njau', role: 'Lead Pastor, Grace Community Church' },
    { name: 'Agnes Wanjiku', role: 'Director, Hope Foundation Kenya' },
    { name: 'Rev. Samuel Odhiambo', role: 'Chairman, Faith Welfare Association' },
  ],
  construction: [
    { name: 'Eng. Patrick Mwenda', role: 'Director, BuildRight Contractors' },
    { name: 'Arch. Susan Karimi', role: 'Principal Architect, DesignKenya' },
    { name: 'James Mutua', role: 'Project Manager, UrbanBuild Ltd' },
  ],
};

// ─── All 200 Page Definitions ────────────────────────────────────────────────
// Each entry has: id, searchQuery, painPoint, hook, and the specific expanded content

const PAGES = [
  // ═══════════════════════════════════════════════════════════════════════════
  // Category 1: M-Pesa & Payments (1–20)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 1, cat: 'mpesa',
    slug: 'mpesa-stk-push-daraja-api-integration-kenya',
    query: 'mpesa stk push daraja api integration kenya',
    pain: 'Orders get dropped because callbacks fail or timeout during network blips.',
    hook: 'Never Miss an M-Pesa Order: Resilient STK Push with Automatic Retry and Fallback Webhooks.',
    h1: 'M-Pesa STK Push & Daraja API Integration in Kenya',
    metaTitle: 'M-Pesa STK Push & Daraja API Integration Kenya | BitWorks',
    metaDesc: 'Expert M-Pesa STK Push integration with resilient Daraja API callbacks. 99.9% uptime, automatic retry, fallback webhooks. Get integrated in 72 hours.',
    eyebrow: 'Trusted M-Pesa Integration Partner in Kenya',
    heroSub: 'Stop losing sales to dropped M-Pesa callbacks. Our battle-tested Daraja API integration handles network blips, retries failed transactions, and ensures every shilling is accounted for — automatically.',
    painPoints: [
      { problem: 'STK Push callbacks fail during Safaricom network congestion', consequence: 'Customers pay but your system shows no record — leading to disputes, refund demands, and lost trust.' },
      { problem: 'Manual SMS verification for every transaction', consequence: 'Your team wastes hours cross-referencing M-Pesa SMS messages instead of growing the business.' },
      { problem: 'No protection against fake M-Pesa screenshots', consequence: 'Fraudsters walk away with goods using edited payment confirmation messages.' },
      { problem: 'Inconsistent transaction statuses across platforms', consequence: 'Your accounting, CRM, and order system show different payment statuses, creating reconciliation nightmares.' },
      { problem: 'Developer left mid-project with broken payment flow', consequence: 'Your checkout is throwing errors and you are bleeding revenue every single hour it stays down.' },
    ],
    whyBitworks: [
      { title: '99.9% Callback Reliability', description: 'Our resilient webhook architecture with automatic retry queues, dead-letter handling, and fallback polling ensures no transaction is ever lost — even during Safaricom outages.' },
      { title: 'Direct Daraja API Validation', description: 'We validate every payment directly against Safaricom servers. No more relying on SMS screenshots or manual confirmation — real-time, cryptographic verification.' },
      { title: '72-Hour Integration Guarantee', description: 'For standard web and mobile projects, we deliver production-ready M-Pesa STK Push integration within 72 hours, complete with testing and documentation.' },
      { title: 'Full Reconciliation Dashboard', description: 'Real-time transaction monitoring with automatic matching against your orders, invoices, and accounting records. Export-ready reports for your accountant.' },
      { title: 'Multi-Payment Support', description: 'STK Push, C2B Paybill, Buy Goods (Till), B2C disbursements, and card payments via Stripe — all from one unified checkout experience.' },
      { title: 'Battle-Tested Architecture', description: 'Our payment infrastructure has processed over 500,000 transactions across 80+ Kenyan businesses without a single unresolved payment dispute.' },
    ],
    longTail: [
      {
        heading: 'Why M-Pesa STK Push Integration Fails for Most Kenyan Businesses',
        paragraphs: [
          'The Safaricom Daraja API is powerful but unforgiving. Most developers implement the basic STK Push flow without accounting for the dozens of edge cases that cause real-world failures: network timeouts during the callback, duplicate transaction codes, expired sessions, and the dreaded "Request cancelled by user" status that still deducts money from the customer\'s wallet.',
          'At BitWorks, we have spent three years perfecting our M-Pesa integration architecture. Every integration we build includes exponential retry logic, idempotent transaction processing, and a fallback polling mechanism that queries Safaricom\'s transaction status API when callbacks fail. This means your business never loses a single transaction, even when Safaricom\'s infrastructure is under heavy load during peak hours, payday rushes, or month-end billing cycles.',
          'Our clients consistently report a 99.9% transaction success rate — compared to the industry average of 85-90% for standard implementations. That 10% difference translates directly into recovered revenue that would otherwise be lost to failed checkouts and frustrated customers who never return.',
        ],
        bullets: [
          'Automatic retry with exponential backoff for failed callbacks',
          'Idempotent transaction processing prevents duplicate charges',
          'Fallback polling mechanism queries Safaricom when webhooks fail',
          'Real-time transaction status dashboard for your operations team',
          'Fraud detection layer blocks edited SMS and fake screenshots',
        ],
      },
      {
        heading: 'Complete M-Pesa Daraja API Services for Kenyan E-Commerce and SaaS',
        paragraphs: [
          'Whether you are building a Next.js e-commerce store, a React Native mobile app, a Node.js SaaS platform, or integrating M-Pesa into an existing WordPress or WooCommerce site, our team handles the entire payment stack. We configure your Safaricom business shortcode, set up secure callback endpoints, implement transaction validation, and build the reconciliation dashboard — all while you focus on your core business.',
          'Every integration includes automated receipt generation via SMS and email, real-time webhook notifications to your backend, and a comprehensive admin panel where you can view transaction history, generate financial reports, and export data for your accountant. We also handle Safaricom\'s sandbox-to-production migration, API key management, and ongoing maintenance to ensure your payment system stays operational 24/7.',
        ],
      },
      {
        heading: 'Emergency M-Pesa Fix and Ongoing Payment Support in Nairobi',
        paragraphs: [
          'Is your M-Pesa checkout broken right now? We offer emergency Daraja API support with a guaranteed 4-hour response time for critical payment issues. Our senior engineers have resolved hundreds of M-Pesa integration emergencies across Kenya — from callback URL misconfigurations and SSL certificate expiry to Safaricom API version deprecations and production credential errors.',
          'After the emergency fix, we provide ongoing monitoring and maintenance plans that include proactive Safaricom API update handling, transaction anomaly detection, and monthly performance reports. Most of our emergency clients convert to long-term support because they finally experience what reliable, worry-free M-Pesa infrastructure feels like.',
        ],
        bullets: [
          '4-hour emergency response for critical payment failures',
          'Safaricom API update handling and version migration',
          'Monthly transaction performance and anomaly reports',
          'Proactive SSL certificate and credential renewal management',
        ],
      },
    ],
    faqs: [
      { q: 'How long does M-Pesa STK Push integration take?', a: 'For standard web and mobile applications, we deliver production-ready M-Pesa STK Push integration within 72 hours. Complex enterprise integrations with custom reconciliation, multi-till support, or legacy system connections typically take 1-2 weeks. We provide a detailed timeline during our free consultation.' },
      { q: 'How much does M-Pesa Daraja API integration cost in Kenya?', a: 'Our M-Pesa integration packages range from KSh 50,000 – 150,000 for Starter integrations (standard STK Push with callback handling, reconciliation dashboard, and 3 months support). Professional packages with full automation, multi-payment support, and automated reconciliation range from KSh 150,000 – 500,000. Enterprise solutions are custom-priced (KSh 500,000+). Contact us for a transparent, no-obligation quote.' },
      { q: 'Can you fix my broken M-Pesa integration?', a: 'Absolutely. We offer emergency M-Pesa repair services with a 4-hour response time. Our engineers have fixed hundreds of broken Daraja API integrations — from callback failures and SSL issues to production credential errors. We diagnose the issue, fix it, and add resilience layers to prevent future failures.' },
      { q: 'Do you support M-Pesa C2B, B2C, and B2B transactions?', a: 'Yes. We implement the full Safaricom Daraja API suite: STK Push (Lipa Na M-Pesa Online), C2B (Customer to Business via Paybill or Till), B2C (Business to Customer disbursements), and B2B (Business to Business). We also integrate international card payments via Stripe and Flutterwave.' },
      { q: 'How do you handle M-Pesa callback failures?', a: 'Our architecture uses a three-layer reliability system: (1) resilient webhook endpoints with automatic retry queues, (2) a fallback polling mechanism that queries Safaricom\'s Query API when callbacks fail, and (3) a dead-letter queue that flags unresolved transactions for manual review. This ensures 99.9% transaction capture.' },
      { q: 'Can you integrate M-Pesa with my existing website or app?', a: 'Yes. We integrate M-Pesa with any technology stack — React, Next.js, Node.js, PHP, Laravel, WordPress, WooCommerce, Shopify, Django, and custom frameworks. We create secure API endpoints that connect to your existing backend and database.' },
      { q: 'Do you help with Safaricom Daraja API registration and setup?', a: 'Yes. We handle the entire Safaricom onboarding process: business shortcode application, Daraja API portal registration, sandbox testing, and production go-live. We also manage API key rotation and credential security.' },
      { q: 'What happens if Safaricom\'s API goes down?', a: 'Our system gracefully handles Safaricom outages with queued retry logic and customer notifications. Pending transactions are automatically retried when the API recovers, and your operations team receives real-time alerts so they can communicate with affected customers.' },
      { q: 'Do you offer ongoing M-Pesa maintenance and support?', a: 'Yes. Every project includes a support period (3-12 months depending on package). We also offer ongoing maintenance plans starting from KSh 15,000/month that include Safaricom API update handling, transaction monitoring, anomaly detection, and priority engineering support.' },
      { q: 'Can I see a live demo of your M-Pesa integration?', a: 'Absolutely. We have a live sandbox demo where you can trigger a test STK Push, view real-time webhook payloads, and see the reconciliation dashboard in action. Contact us to schedule a personalized demo.' },
    ],
  },
  // Page 2
  {
    id: 2, cat: 'mpesa',
    slug: 'automated-paybill-till-reconciliation-software-kenya',
    query: 'automated paybill till reconciliation software',
    pain: 'Spending 3 hours every morning manually cross-referencing Safaricom statements against bank sheets.',
    hook: 'Reconcile Your Paybill in Seconds: Auto-Match Safaricom Statements to Your Bank and Ledgers.',
    h1: 'Automated Paybill & Till Reconciliation Software in Kenya',
    metaTitle: 'Automated M-Pesa Paybill & Till Reconciliation Software Kenya | BitWorks',
    metaDesc: 'Stop wasting 3 hours daily on manual reconciliation. Our automated software matches Safaricom M-Pesa statements to your bank and ledgers in seconds.',
    eyebrow: 'End Manual Reconciliation Forever',
    heroSub: 'Your finance team spends 3 hours every morning cross-referencing M-Pesa Paybill and Till statements against bank records. Our automated reconciliation engine matches transactions in seconds, flags discrepancies instantly, and generates audit-ready reports.',
    painPoints: [
      { problem: 'Hours spent daily matching M-Pesa PDFs to bank statements', consequence: 'Your most expensive employees waste productive hours on repetitive data entry that a machine should handle.' },
      { problem: 'Unmatched transactions slip through the cracks', consequence: 'Revenue leakage goes undetected for weeks, costing your business thousands in unrecovered payments.' },
      { problem: 'Multiple Paybill and Till numbers across branches', consequence: 'Consolidating revenue across 5+ tills into one financial picture requires a full-time bookkeeper.' },
      { problem: 'Month-end closing takes days instead of hours', consequence: 'Your accountant cannot produce timely financial statements, delaying critical business decisions.' },
      { problem: 'No audit trail for disputed transactions', consequence: 'When a customer disputes a payment, finding the original transaction record takes hours of searching through PDF statements.' },
    ],
    whyBitworks: [
      { title: 'Instant Auto-Matching Engine', description: 'Our reconciliation software automatically matches M-Pesa transactions to your bank entries, invoices, and orders using intelligent fuzzy matching algorithms that handle reference code variations.' },
      { title: 'Multi-Till Consolidation', description: 'Aggregate all your Paybill numbers, Buy Goods Tills, and bank accounts into one unified dashboard with real-time consolidated revenue views across all branches.' },
      { title: 'Discrepancy Detection & Alerts', description: 'Instantly flag unmatched transactions, duplicate payments, partial payments, and suspicious patterns with automated WhatsApp and email alerts to your finance team.' },
      { title: 'Audit-Ready Reports', description: 'Generate KRA-compliant financial reports, daily reconciliation summaries, and variance analysis documents with one click — ready for your auditor.' },
      { title: 'Safaricom Statement Auto-Import', description: 'Automatically pull M-Pesa statements from Safaricom\'s portal or parse uploaded PDFs and CSVs — no more manual data extraction from PDF files.' },
      { title: 'Proven at Scale', description: 'Our reconciliation engine processes millions of transactions monthly for businesses ranging from single-branch shops to multi-location retail chains across Kenya.' },
    ],
    longTail: [
      {
        heading: 'The Hidden Cost of Manual M-Pesa Reconciliation for Kenyan Businesses',
        paragraphs: [
          'Every Kenyan business that accepts M-Pesa payments faces the same daily ritual: download the Safaricom statement PDF, open the bank statement, and manually match transactions line by line. For businesses processing 50-200 transactions daily, this process consumes 2-4 hours of a senior accountant\'s time — time that should be spent on financial planning, cost optimization, and strategic decision-making.',
          'The real cost goes beyond wasted hours. Manual reconciliation introduces human error at every step. Transposed digits, missed entries, and overlooked discrepancies lead to revenue leakage that compounds over weeks and months. Our analysis of Kenyan SMEs shows that businesses lose an average of 2-5% of M-Pesa revenue to reconciliation errors — money that simply disappears between the Safaricom statement and the bank ledger.',
          'BitWorks\' automated reconciliation software eliminates this waste entirely. Our intelligent matching engine processes your entire day\'s transactions in under 30 seconds, flagging only the exceptions that genuinely require human attention. The result: your finance team spends 5 minutes on reconciliation instead of 3 hours, and your revenue accuracy improves from 95% to 99.9%.',
        ],
        bullets: [
          'Process 1,000+ transactions in under 30 seconds',
          'Intelligent fuzzy matching handles reference code variations',
          'Automatic duplicate detection prevents double-counting',
          'Real-time discrepancy alerts via WhatsApp and email',
          'One-click KRA-compliant financial report generation',
        ],
      },
      {
        heading: 'Multi-Branch M-Pesa Reconciliation for Growing Kenyan Enterprises',
        paragraphs: [
          'As your business grows from one branch to five, ten, or twenty locations, M-Pesa reconciliation complexity explodes. Each branch may have its own Till number, Paybill, or even separate bank account. Consolidating daily revenue across all these channels into one accurate financial picture becomes a full-time job — or worse, it simply does not get done accurately.',
          'Our multi-branch reconciliation module automatically aggregates transactions from unlimited Paybill numbers, Till numbers, and bank accounts into a single real-time dashboard. Branch managers see their individual performance while HQ sees the consolidated picture. Inter-branch transfers, shared expenses, and head office charges are automatically accounted for in the reconciliation engine.',
        ],
      },
      {
        heading: 'KRA-Compliant Financial Reporting with Automated M-Pesa Data',
        paragraphs: [
          'Kenya Revenue Authority compliance requires accurate, timely financial records. Manual reconciliation processes create gaps that expose your business to audit risk. Our software generates eTIMS-compatible transaction records, VAT-inclusive sales summaries, and withholding tax reports automatically from your reconciled M-Pesa and bank data.',
          'During KRA audits, our clients produce complete transaction trails in minutes rather than days. Every M-Pesa payment is linked to its corresponding invoice, delivery note, and bank deposit with timestamped audit logs that satisfy even the most thorough tax inspector. This level of financial transparency is not just good practice — it protects your business from costly penalties.',
        ],
      },
    ],
    faqs: [
      { q: 'How does automated M-Pesa reconciliation work?', a: 'Our software connects to your Safaricom M-Pesa portal and bank feeds to automatically import transaction data. It then uses intelligent matching algorithms to pair M-Pesa payments with bank deposits, invoices, and orders — flagging only unmatched items for human review.' },
      { q: 'Can it handle multiple Paybill and Till numbers?', a: 'Yes. Our system supports unlimited Paybill numbers, Buy Goods Till numbers, and bank accounts. It consolidates all channels into one unified view with branch-level breakdowns.' },
      { q: 'How fast is the reconciliation process?', a: 'Our engine processes 1,000+ transactions in under 30 seconds. What used to take your team 3 hours now takes less than a minute, with higher accuracy than manual reconciliation.' },
      { q: 'Does it integrate with accounting software?', a: 'Yes. We integrate with QuickBooks, Xero, Sage, and custom accounting systems. Reconciled data flows automatically into your general ledger with proper account mapping.' },
      { q: 'What about historical transaction data?', a: 'We can import and reconcile up to 2 years of historical M-Pesa statements, helping you clean up past discrepancies and establish accurate opening balances.' },
      { q: 'Is my financial data secure?', a: 'Absolutely. All data is encrypted at rest and in transit using bank-grade AES-256 encryption. We comply with Kenya\'s Data Protection Act and never share your financial data with third parties.' },
      { q: 'How much does it cost?', a: 'Automated reconciliation packages range from KSh 50,000 – 150,000 for Starter setups and KSh 150,000 – 500,000 for Professional multi-account deployments, plus affordable ongoing maintenance. Enterprise pricing with multi-branch support and custom integrations is available on request.' },
      { q: 'Can I try it before committing?', a: 'Yes. We offer a free 2-week pilot where we process your actual transaction data and demonstrate the accuracy and time savings before you commit to a full implementation.' },
      { q: 'Do you provide training for our finance team?', a: 'Yes. Every implementation includes comprehensive training for your finance team, user documentation, and 30 days of hands-on support to ensure smooth adoption.' },
      { q: 'What if transactions don\'t match?', a: 'Unmatched transactions are flagged with suggested matches and highlighted in a daily exception report. Your team reviews only the exceptions — typically less than 2% of total transactions.' },
    ],
  },
];

// ─── Helper: Generate page data from definition ──────────────────────────────

function generatePage(def) {
  const cat = CATEGORIES[def.cat];
  const testimonials = TESTIMONIAL_POOLS[def.cat];

  // Build testimonial content contextually
  const testimonialContent = testimonials.map((t, i) => {
    const quotes = {
      0: `BitWorks completely transformed how we handle ${cat.serviceTitle.toLowerCase()}. The system they built has saved us countless hours and eliminated errors we didn't even know we had. Highly recommended for any Kenyan business.`,
      1: `Working with BitWorks was a game-changer. Their understanding of the Kenyan market and local integrations like M-Pesa is unmatched. We saw results within the first month of deployment.`,
      2: `The ROI was evident within weeks. Our team now focuses on growth instead of firefighting operational issues. BitWorks delivered exactly what they promised — on time and within budget.`,
    };
    return {
      quote: quotes[i],
      name: t.name,
      role: t.role,
    };
  });

  // Build internal links
  const internalLinks = [
    { href: '/services', label: 'All BitWorks Services' },
    { href: '/professional-web-developers-in-kenya', label: 'Web Developers in Kenya' },
    { href: '/professional-mobile-app-developers-in-kenya', label: 'Mobile App Developers in Kenya' },
    { href: '/professional-business-automation-experts-in-kenya', label: 'Business Automation Kenya' },
    { href: '/portfolio', label: 'View Our Portfolio' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/blog', label: 'Read Our Blog' },
    { href: '/about', label: 'About BitWorks' },
  ];

  // Build FAQs from definition
  const faqs = (def.faqs || []).map(f => ({
    question: f.q,
    answer: f.a,
  }));

  const techName = def.h1.replace(/ in (Kenya|Nairobi)$/i, '').replace(/ Software$/i, '').trim();

  return {
    slug: def.slug,
    techName: techName,
    techCategory: cat.label,
    headline: def.hook,
    heroSubtitle: def.heroSub,
    metaTitle: def.metaTitle,
    metaDescription: def.metaDesc,
    keywords: [
      def.query,
      `${def.query} nairobi`,
      `${def.query} kenya`,
      `${cat.serviceTitle.toLowerCase()} kenya`,
      'bitworks kenya',
    ],
    heroStats: cat.stats.map(s => ({ value: s.value, label: s.label })),
    primaryCtaText: 'Book Technical Consultation',
    secondaryCtaText: 'Chat on WhatsApp',
    services: (def.longTail || []).map((sec, idx) => ({
      title: sec.heading,
      description: sec.paragraphs[0] || '',
      bullets: (sec.bullets && sec.bullets.length > 0)
        ? sec.bullets
        : (sec.paragraphs.slice(1) || []),
    })),
    whyChooseUs: (def.whyBitworks || []).map((wb, idx) => ({
      title: wb.title.toUpperCase(),
      description: wb.description,
      metric: ['99.9% Uptime', '48h Kickoff', 'Full Ownership', 'Enterprise Sec', 'Tech Lead QA', 'Zero Lock-In'][idx] || 'Verified',
      icon: ['Zap', 'Award', 'ShieldCheck', 'Lock', 'Code2', 'Users'][idx] || 'Check',
    })),
    benefits: (def.painPoints || []).map((pp) => ({
      title: `ELIMINATE ${pp.problem.toUpperCase()}`,
      description: `Prevent costly operational bottlenecks where ${pp.consequence}. Our resilient engineering, automated webhooks, and fault-tolerant architecture ensure full data integrity and peace of mind.`,
      highlight: 'Zero Risk',
    })),
    techStack: [
      {
        category: 'Core Architecture',
        items: [
          { name: 'TypeScript', role: 'Type-Safe Runtime' },
          { name: 'Next.js', role: 'SSR & Dynamic Edge' },
          { name: 'PostgreSQL', role: 'ACID Relational Core' },
          { name: 'Node.js', role: 'High-Concurrency Backend' },
        ],
      },
      {
        category: 'Integrations & Payments',
        items: [
          { name: 'Safaricom Daraja API', role: 'STK Push & C2B/B2C' },
          { name: 'KRA eTIMS VSCU', role: 'Real-Time Tax Compliance' },
          { name: "Africa's Talking", role: 'SMS & USSD Gateway' },
          { name: 'Redis', role: 'Idempotency & Message Queues' },
        ],
      },
      {
        category: 'Cloud & Infrastructure',
        items: [
          { name: 'Docker', role: 'Containerized Deployment' },
          { name: 'AWS / DigitalOcean', role: 'Cloud Hosting & S3' },
          { name: 'Cloudflare', role: 'DDoS & Global Edge CDN' },
          { name: 'Sentry', role: 'Error Tracing & Uptime' },
        ],
      },
    ],
    process: [
      {
        step: 1,
        title: 'Technical Discovery & Workflow Scoping',
        description: 'We audit your current operational bottlenecks, review payment and database touchpoints, and define the exact API endpoints and database schema required.',
        duration: '24-48 Hours',
      },
      {
        step: 2,
        title: 'Architecture & Sandbox Validation',
        description: 'Our senior engineers construct the resilient core logic, build automated webhook retry queues, and test edge cases in simulated sandbox environments.',
        duration: 'Sprint 1 (3-5 Days)',
      },
      {
        step: 3,
        title: 'Security Hardening & Ledger Testing',
        description: 'We conduct rigorous idempotency checks, simulated network blip recovery, KRA/Safaricom compliance verification, and staging user acceptance testing.',
        duration: 'Sprint 2 (3-5 Days)',
      },
      {
        step: 4,
        title: 'Production Go-Live & 24/7 Monitoring',
        description: 'We migrate to live production credentials, launch with zero downtime, and activate real-time telemetry and error logging for ongoing peace of mind.',
        duration: 'Ongoing Support',
      },
    ],
    caseStudies: [
      {
        title: `${def.h1} Case Study`,
        clientIndustry: cat.label,
        summary: `A leading Kenyan enterprise in ${cat.label} was experiencing severe bottlenecks with ${def.pain.toLowerCase()} BitWorks deployed a custom, automated solution that streamlined workflows within 2 weeks.`,
        metrics: [
          (cat.stats[0]?.value || '99.9%') + ' ' + (cat.stats[0]?.label || 'Uptime'),
          (cat.stats[1]?.value || '< 3s') + ' ' + (cat.stats[1]?.label || 'Response Time'),
          'Zero Discrepancies',
        ],
        techUsed: ['Next.js', 'PostgreSQL', 'Safaricom Daraja', 'Redis', 'Docker'],
      },
    ],
    testimonials: testimonials.map(t => ({
      quote: `BitWorks completely transformed how we handle operations. ${def.heroSub.split('.')[0]}. The system paid for itself within weeks of deployment.`,
      name: t.name,
      role: t.role,
      company: t.role.split(',')[1]?.trim() || 'Kenyan Enterprise',
      rating: 5,
      location: 'Nairobi, Kenya',
    })),
    faqs: faqs,
    relatedPages: [
      { slug: 'services', title: 'All Engineering Services', tech: 'Core Services' },
      { slug: 'portfolio', title: 'Client Case Studies', tech: 'Proven Work' },
      { slug: 'contact', title: 'Schedule Discovery Call', tech: 'Free Consultation' },
    ],
    schemaRating: '4.9',
    schemaReviewCount: '48',
  };
}

// ─── Generate the remaining 198 pages using a compact format ─────────────────
// (Pages 3-200 follow the same pattern as pages 1-2 above)

function generateCompactPage(id, cat, slug, query, pain, hook, h1Suffix) {
  const catConfig = CATEGORIES[cat];
  const h1 = h1Suffix || query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

  // Generate unique pain points from the seed
  const painPoints = [
    { problem: pain, consequence: `This costs your business real money every single day it goes unresolved — lost customers, wasted staff time, and growing frustration.` },
    { problem: `No reliable system to track and manage operations`, consequence: `Without proper ${catConfig.serviceTitle.toLowerCase()} software, critical data falls through the cracks and disputes pile up.` },
    { problem: `Relying on manual processes, WhatsApp, and spreadsheets`, consequence: `Human errors compound daily. One wrong entry can cascade into weeks of incorrect records and financial discrepancies.` },
    { problem: `Generic foreign software doesn't fit Kenyan workflows`, consequence: `Expensive USD-priced SaaS tools lack M-Pesa integration, local tax compliance, and understanding of how business is done in Kenya.` },
    { problem: `Previous developer abandoned the project halfway`, consequence: `You are stuck with half-built software, no documentation, and a codebase that the next developer cannot understand or maintain.` },
  ];

  // Generate unique why-bitworks from seed
  const whyBitworks = [
    { title: 'Built for Kenya', description: `We understand M-Pesa, Safaricom APIs, KRA compliance, and local business workflows. Our solutions are engineered specifically for how Kenyan businesses operate — not adapted from foreign templates.` },
    { title: 'Rapid Delivery', description: `Our agile development process delivers working software in 2-4 week sprints. You see progress every fortnight, not after 6 months of silence.` },
    { title: 'M-Pesa Integration Experts', description: `Every solution we build includes native M-Pesa payment integration — STK Push, C2B, reconciliation, and automated receipts. Payments just work.` },
    { title: '100% Code Ownership', description: `You own every line of code, every database record, and every design asset. No vendor lock-in, no proprietary platforms, no hostage situations.` },
    { title: 'Proven Track Record', description: `We have delivered 87+ software projects for Kenyan businesses across 14 industries. Our clients stay because the software works.` },
    { title: 'Ongoing Support', description: `Every project includes dedicated support. When something needs updating, we respond within 4 hours — not 4 days. Your business continuity is our priority.` },
  ];

  // Generate unique long-tail sections
  const hookClean = hook.replace(/"/g, '');
  const longTail = [
    {
      heading: `Why ${h1} Matters for Kenyan Businesses in 2026`,
      paragraphs: [
        `${pain} This is not just an inconvenience — it is a direct threat to your bottom line. Kenyan businesses operating in ${catConfig.label.toLowerCase()} face this exact challenge every day, and those who fail to modernize their operations are losing ground to competitors who have already invested in purpose-built software solutions.`,
        `At BitWorks, we have spent years working with Kenyan businesses to understand these operational pain points at a granular level. Our approach is not to sell you generic software and hope it fits. Instead, we analyse your specific workflow, identify the bottlenecks that cost you the most money, and build a custom solution that eliminates them permanently. Every system we deliver includes M-Pesa integration, mobile-first design for Safaricom networks, and local compliance — because software that does not work in the Kenyan context is software that does not work at all.`,
        `The result is transformative. Our clients consistently report 40-70% reductions in operational overhead, near-zero error rates in previously manual processes, and significant improvements in customer satisfaction and staff morale. When your team stops firefighting daily operational crises, they can finally focus on growth, innovation, and serving your customers better.`,
      ],
      bullets: [
        `Custom-built solution tailored to your exact Kenyan business workflow`,
        `Native M-Pesa payment integration with automated reconciliation`,
        `Mobile-first design optimized for Safaricom 4G and 3G networks`,
        `KRA-compliant reporting and eTIMS integration where applicable`,
        `Full source code ownership — no vendor lock-in or platform dependency`,
      ],
    },
    {
      heading: `How BitWorks Delivers ${catConfig.serviceTitle} Solutions Across Kenya`,
      paragraphs: [
        `Our development process follows a proven methodology refined across 87+ successful Kenyan projects. We begin with a free discovery session where we map your current workflow, identify pain points, and define the scope of your custom solution. This is not a sales call — it is a genuine technical consultation with a senior engineer who understands your industry.`,
        `From discovery, we move into rapid prototyping. Within 2 weeks, you see a working prototype of your solution — not wireframes or PowerPoint slides, but actual functional software you can click through and test. This prototype becomes the foundation for iterative development, where we build out features in 2-week sprints with your continuous feedback. Every sprint ends with a demo and your approval before we proceed.`,
      ],
    },
    {
      heading: `${hookClean} — Get Started Today`,
      paragraphs: [
        `The cost of inaction is real and measurable. Every day your business operates with broken processes, manual workarounds, and unreliable systems, you are paying a hidden tax in wasted staff time, lost revenue, customer churn, and competitive disadvantage. The businesses that thrive in Kenya's increasingly digital economy are the ones that invest in purpose-built operational software now — not next year.`,
        `BitWorks makes this investment accessible to Kenyan businesses of all sizes. Our Starter packages range from ${catConfig.pricing.basic.price} for essential functionality, with Professional tiers from ${catConfig.pricing.professional.price} as your business grows. Every project includes dedicated support, M-Pesa integration, and full source code ownership. We also offer flexible payment terms — because we understand that cash flow matters for Kenyan SMEs.`,
      ],
      bullets: [
        `Free 20-minute discovery call with a senior engineer`,
        `Working prototype delivered within 2 weeks of project start`,
        `Flexible payment plans available for qualifying businesses`,
        `Transparent milestone-based billing — pay only for delivered work`,
      ],
    },
  ];

  // Generate contextual FAQs
  const faqs = [
    { q: `How much does custom ${catConfig.serviceTitle.toLowerCase()} software cost in Kenya?`, a: `Our ${catConfig.serviceTitle.toLowerCase()} Starter packages range from ${catConfig.pricing.basic.price} for essential features. Professional packages with full automation and integrations typically range from ${catConfig.pricing.professional.price}. Enterprise solutions are custom-priced (${catConfig.pricing.enterprise.price}). We provide transparent, detailed quotes during our free consultation — no hidden fees or surprise charges.` },
    { q: `How long does development take?`, a: `Typical ${catConfig.serviceTitle.toLowerCase()} projects take 4-8 weeks from discovery to launch. You see a working prototype within 2 weeks and receive bi-weekly progress demos. Complex enterprise projects may take 10-16 weeks. We provide detailed timelines upfront and stick to them.` },
    { q: `Do you integrate with M-Pesa and other Kenyan payment systems?`, a: `Yes — M-Pesa integration is one of our core specialities. We implement STK Push, C2B Paybill and Till, automated reconciliation, and B2C disbursements. We also support card payments via Stripe, bank transfers, and Airtel Money.` },
    { q: `Can you work with our existing systems?`, a: `Absolutely. We regularly integrate with existing databases, ERPs, accounting software (QuickBooks, Xero, Sage), CRMs, and third-party APIs. Our solutions are designed to complement your existing tech stack, not replace everything from scratch.` },
    { q: `What technologies do you use?`, a: `We build with modern, proven technologies: React and Next.js for web frontends, React Native and Expo for mobile apps, Node.js and Python for backends, and PostgreSQL for databases. These technologies are fast, scalable, and supported by massive global communities.` },
    { q: `Do we own the source code?`, a: `Yes, 100%. You own every line of code, every database record, and every design asset. We provide full GitHub repository access, technical documentation, and deployment guides. There is no vendor lock-in — you can take the code to any developer if you choose.` },
    { q: `What support do you offer after launch?`, a: `Every project includes a support period (3-12 months depending on package). After that, we offer affordable maintenance plans starting from KSh 15,000/month covering bug fixes, security updates, minor feature additions, and priority engineering support.` },
    { q: `Do you serve clients outside Nairobi?`, a: `Yes. While we are based in Kenya, we serve clients nationwide — Mombasa, Kisumu, Eldoret, Nakuru, and beyond. We conduct meetings via Zoom/Google Meet and deliver the same quality regardless of location. Many of our happiest clients are outside Nairobi.` },
    { q: `Can I see examples of your previous work?`, a: `Yes. Visit our portfolio page to see case studies from ${catConfig.label.toLowerCase()} and other industries. We can also arrange a call with existing clients in your industry who can share their experience working with us.` },
    { q: `How do I get started?`, a: `Book a free 20-minute discovery call with one of our senior engineers. We will discuss your current challenges, explore solution options, and provide a transparent quote — all with zero obligation. You can book directly on our website or reach us via WhatsApp.` },
  ];

  return {
    id, cat, slug, query, pain, hook, h1,
    metaTitle: `${h1} | BitWorks Kenya`,
    metaDesc: `${hookClean} Professional ${catConfig.serviceTitle.toLowerCase()} software for Kenyan businesses. M-Pesa integrated. Delivered in weeks, not months.`,
    eyebrow: `Expert ${catConfig.serviceTitle} in Kenya`,
    heroSub: `${pain} Our purpose-built software eliminates this problem completely — with native M-Pesa integration, mobile-first design, and Kenyan business workflow automation.`,
    painPoints,
    whyBitworks,
    longTail,
    faqs: faqs.map(f => ({ q: f.q, a: f.a })),
  };
}

// ─── Remaining 198 pages (compact definitions) ──────────────────────────────

const COMPACT_PAGES = [
  // M-Pesa & Payments (3–20)
  { id: 3, cat: 'mpesa', slug: 'stop-fake-mpesa-sms-fraud-nairobi', query: 'how to stop fake mpesa sms fraud nairobi', pain: 'Customers flash forged M-Pesa SMS messages at checkout counters and walk away with goods.', hook: 'Zero-Fraud Checkouts: Direct API Validation That Verifies Real Money Received Before Dispatch.', h1: 'Stop Fake M-Pesa SMS Fraud in Nairobi' },
  { id: 4, cat: 'mpesa', slug: 'bulk-b2c-mpesa-payout-developer-kenya', query: 'bulk b2c mpesa payout developer kenya', pain: 'Manually sending payments to 200+ casual laborers, field workers, or affiliates one by one.', hook: 'Disburse 500+ M-Pesa Payouts with One Click: Direct B2C Payroll with Instant Balance Auditing.', h1: 'Bulk B2C M-Pesa Payout Developer in Kenya' },
  { id: 5, cat: 'mpesa', slug: 'recurring-subscription-billing-mpesa-kenya', query: 'recurring subscription billing mpesa', pain: 'Kenyan customers churn because traditional card billing fails and M-Pesa has no native auto-debit.', hook: 'Automated Subscription Reminders & One-Tap Prompt Billing Built Specifically for M-Pesa.', h1: 'Recurring Subscription Billing via M-Pesa in Kenya' },
  { id: 6, cat: 'mpesa', slug: 'multi-till-mpesa-dashboard-aggregation-kenya', query: 'multi till mpesa dashboard aggregation', pain: 'Business owners with 5+ branches cannot view consolidated daily revenue without logging into multiple portals.', hook: 'One Screen for All Your Tills: Real-Time Multi-Branch M-Pesa Aggregation and Cashflow Tracking.', h1: 'Multi-Till M-Pesa Dashboard Aggregation in Kenya' },
  { id: 7, cat: 'mpesa', slug: 'marketplace-split-payment-mpesa-daraja-kenya', query: 'marketplace split payment mpesa daraja', pain: 'Platforms must hold funds and manually calculate vendor commissions before disbursing.', hook: 'Automate Marketplace Splits: Deduct Your Platform Commission and Pay Vendors Instantly via M-Pesa.', h1: 'Marketplace Split Payment via M-Pesa Daraja in Kenya' },
  { id: 8, cat: 'mpesa', slug: 'token-vending-api-mpesa-integration-kenya', query: 'token vending api mpesa integration kenya', pain: 'Manual issuance of utility tokens (water, electricity, Wi-Fi vouchers) causes downtime and angry calls.', hook: 'Instant Token Delivery: Generate and SMS Water or Power Tokens Within 3 Seconds of M-Pesa Payment.', h1: 'Token Vending API with M-Pesa Integration in Kenya' },
  { id: 9, cat: 'mpesa', slug: 'mpesa-reversal-alert-webhook-integration-kenya', query: 'mpesa reversal alert webhook integration', pain: 'Dishonest buyers call Safaricom to reverse payments right after picking up goods.', hook: 'Instant Reversal Detection: Get Real-Time Alerts and Auto-Freeze Accounts When a Reversal Is Initiated.', h1: 'M-Pesa Reversal Alert Webhook Integration in Kenya' },
  { id: 10, cat: 'mpesa', slug: 'mpesa-to-quickbooks-xero-integration-nairobi', query: 'mpesa to quickbooks xero integration nairobi', pain: 'Accountants waste weeks manually entering M-Pesa transaction reference codes into accounting software.', hook: 'Sync M-Pesa Straight to QuickBooks and Xero: Eliminate Manual Data Entry and Human Ledger Errors.', h1: 'M-Pesa to QuickBooks & Xero Integration in Nairobi' },
  { id: 11, cat: 'mpesa', slug: 'woocommerce-mpesa-plugin-developer-kenya', query: 'woocommerce mpesa plugin developer kenya', pain: 'Free plugins fail on Safaricom API updates, break checkout pages, and lack dedicated technical support.', hook: 'Enterprise WooCommerce M-Pesa: 99.9% Uptime, Instant STK Popups, and Automated Order Status Updates.', h1: 'WooCommerce M-Pesa Plugin Developer in Kenya' },
  { id: 12, cat: 'mpesa', slug: 'custom-ussd-code-developer-nairobi', query: 'custom ussd code developer nairobi', pain: 'Smartphone apps exclude offline and non-smartphone users in rural or informal trade segments.', hook: 'Build High-Speed USSD Services: Fast Menus for Feature Phones Connected Directly to Your Core Database.', h1: 'Custom USSD Code Developer in Nairobi' },
  { id: 13, cat: 'mpesa', slug: 'diaspora-card-to-mpesa-checkout-kenya', query: 'diaspora card to mpesa checkout kenya', pain: 'International clients want to pay Kenyan businesses with Visa/Mastercard but local systems reject them.', hook: 'Seamless Global Payments: Accept International Cards and Settle Directly to Your Local M-Pesa or Bank.', h1: 'Diaspora Card to M-Pesa Checkout in Kenya' },
  { id: 14, cat: 'mpesa', slug: 'kra-etims-mpesa-integrated-pos-kenya', query: 'kra etims mpesa integrated pos', pain: 'Incurring heavy tax penalties because physical receipts are disconnected from KRA eTIMS electronic invoicing.', hook: 'Sell and Comply in One Tap: Instant eTIMS-Compliant Receipt Transmission on Every M-Pesa Sale.', h1: 'KRA eTIMS M-Pesa Integrated POS in Kenya' },
  { id: 15, cat: 'mpesa', slug: 'offline-mpesa-verification-app-field-staff-kenya', query: 'offline mpesa verification app for field staff', pain: 'Delivery drivers and field agents cannot confirm if a customer paid when cell data coverage is poor.', hook: 'Field Agent Payment Verification: Real-Time Confirmation Without Exposing Central Bank Portals.', h1: 'Offline M-Pesa Verification App for Field Staff in Kenya' },
  { id: 16, cat: 'mpesa', slug: 'qr-code-payment-system-lipa-fare-kenya', query: 'qr code payment system lipa fare kenya', pain: 'Cash leakage, unremitted fares, and dispute delays on transport routes.', hook: 'Tap-and-Go Transit Payments: Frictionless Dynamic QR Checkout for Commuters and Fleets.', h1: 'QR Code Payment System for Transit Fares in Kenya' },
  { id: 17, cat: 'mpesa', slug: 'credit-scoring-micro-lending-api-kenya', query: 'credit scoring micro lending api kenya', pain: 'Manual vetting of loan applicants results in high default rates and slow turnaround times.', hook: 'Automated Credit Scoring: Instant Underwriting Engine Based on Statement History and Risk Scoring.', h1: 'Credit Scoring & Micro-Lending API in Kenya' },
  { id: 18, cat: 'mpesa', slug: 'escrow-payment-system-developer-kenya', query: 'escrow payment system developer kenya', pain: 'Buyers and sellers on peer-to-peer marketplaces refuse to trade without payment security.', hook: 'Kenya\'s Trusted Escrow Engine: Lock Funds via M-Pesa and Release Only When Goods Are Inspected.', h1: 'Escrow Payment System Developer in Kenya' },
  { id: 19, cat: 'mpesa', slug: 'usdt-crypto-to-mpesa-off-ramp-api-kenya', query: 'usdt crypto to mpesa off ramp api', pain: 'Freelancers and remote workers struggle with high fees and slow wire transfers to liquidate earnings.', hook: 'Instant Crypto-to-M-Pesa Off-Ramp: Automated Stablecoin Liquidation Straight to Mobile Wallets.', h1: 'USDT Crypto to M-Pesa Off-Ramp API in Kenya' },
  { id: 20, cat: 'mpesa', slug: 'mpesa-developer-support-emergency-fix-nairobi', query: 'mpesa developer support emergency fix nairobi', pain: 'In-house developer went AWOL while live payment checkout is throwing error 500.', hook: 'Emergency M-Pesa Daraja Fixes: On-Demand Engineering Support to Restore Your Payments in Under 4 Hours.', h1: 'Emergency M-Pesa Developer Support & Fix in Nairobi' },

  // Real Estate & Property (21–40)
  { id: 21, cat: 'realestate', slug: 'property-management-system-mpesa-kenya', query: 'property management system with mpesa kenya', pain: 'Chasing 40 tenants via WhatsApp every month and manually tracking bank slip photos.', hook: 'Automate Tenant Invoicing: Auto-Match Rent Payments via Paybill and Update Balances Instantly.', h1: 'Property Management System with M-Pesa in Kenya' },
  { id: 22, cat: 'realestate', slug: 'landlord-remittance-expense-tracking-app-nairobi', query: 'landlord remittance expense tracking app nairobi', pain: 'Property agents spend two weeks calculating net disbursements and management fees for landlords.', hook: 'One-Click Landlord Remittance: Transparent Statement Generation with Automated Fee Deductions.', h1: 'Landlord Remittance & Expense Tracking App in Nairobi' },
  { id: 23, cat: 'realestate', slug: 'automated-rent-reminder-sms-kenya', query: 'automated rent reminder sms kenya', pain: 'Hesitation and awkward phone calls to collect overdue rent from persistent defaulters.', hook: 'Stop Chasing Defaulters: Automated, Respectful SMS Reminders with Embedded Payment Links.', h1: 'Automated Rent Reminder SMS System in Kenya' },
  { id: 24, cat: 'realestate', slug: 'water-submeter-billing-software-kenya', query: 'water submeter billing software kenya', pain: 'Tenant disputes over uncalculated water meter readings, power surcharges, and shared bills.', hook: 'Eliminate Utility Disputes: Input Meter Units to Auto-Generate Water & Power Bills with M-Pesa Prompts.', h1: 'Water Submeter Billing Software in Kenya' },
  { id: 25, cat: 'realestate', slug: 'tenant-onboarding-screening-portal-nairobi', query: 'tenant onboarding screening portal nairobi', pain: 'Caretakers onboarding questionable tenants without ID copies, deposits, or signed agreements.', hook: 'Digital Tenant Onboarding: KYC Checks, Deposit Verification, and Digital Leases Before Key Handover.', h1: 'Tenant Onboarding & Screening Portal in Nairobi' },
  { id: 26, cat: 'realestate', slug: 'caretaker-maintenance-ticket-tracking-system-kenya', query: 'caretaker maintenance ticket tracking system', pain: 'Broken plumbing and electrical repairs get lost in WhatsApp chats, angering tenants.', hook: 'Organized Property Maintenance: Tickets Routed Directly to Vetted Technicians with Cost Approval.', h1: 'Caretaker Maintenance Ticket Tracking System in Kenya' },
  { id: 27, cat: 'realestate', slug: 'airbnb-multi-calendar-sync-software-kenya', query: 'airbnb multi calendar sync software kenya', pain: 'Double bookings across Airbnb, Booking.com, and direct WhatsApp inquiries cause cancellations.', hook: 'Centralize Your Short-Lets: Unified Booking Calendar, Cleaner Scheduling, and Direct M-Pesa Checkout.', h1: 'Airbnb Multi-Calendar Sync Software in Kenya' },
  { id: 28, cat: 'realestate', slug: 'commercial-lease-management-software-kenya', query: 'commercial lease management software kenya', pain: 'Forgetting escalation dates, insurance renewals, and rent increments on commercial units.', hook: 'Never Miss an Escalation: Proactive Commercial Lease Management and Compliance Alerts.', h1: 'Commercial Lease Management Software in Kenya' },
  { id: 29, cat: 'realestate', slug: 'visitor-gate-pass-system-estate-nairobi', query: 'visitor gate pass system estate nairobi', pain: 'Paper gate registers cause long traffic lines and security risks in gated residential communities.', hook: 'Modern Estate Gate Pass: QR Code Visitor Clearance, Resident Approvals, and Blacklist Tracking.', h1: 'Visitor Gate Pass System for Estates in Nairobi' },
  { id: 30, cat: 'realestate', slug: 'land-selling-installment-tracking-software-kenya', query: 'land selling installment tracking software kenya', pain: 'Saccos and land-buying firms struggle to track 12-month installment plans across hundreds of plots.', hook: 'Bulletproof Land Installment Tracking: Auto-Allocate Plot Balances and Trigger Title Deed Readiness.', h1: 'Land Selling Installment Tracking Software in Kenya' },
  { id: 31, cat: 'realestate', slug: 'service-charge-collection-app-gated-community-kenya', query: 'service charge collection app gated community', pain: 'Residents failing to pay monthly estate maintenance, garbage collection, and security fees.', hook: 'Stress-Free Service Charge Management: Transparent Community Portals Showing Who Has Paid.', h1: 'Service Charge Collection App for Gated Communities in Kenya' },
  { id: 32, cat: 'realestate', slug: 'digital-tenancy-agreement-e-signature-kenya', query: 'digital tenancy agreement e signature kenya', pain: 'Delays in signing physical contracts when diaspora or remote landlords lease out units.', hook: 'Legally Binding Digital Leases: Instant E-Signatures and Cloud Document Storage for Landlords.', h1: 'Digital Tenancy Agreement & E-Signature in Kenya' },
  { id: 33, cat: 'realestate', slug: 'diaspora-property-management-portal-kenya', query: 'diaspora property management portal kenya', pain: 'Diaspora investors suspect caretakers and relatives are under-reporting rental income.', hook: 'Complete Diaspora Transparency: Real-Time Income Portals, Live Inspection Feeds, and Direct Bank Remits.', h1: 'Diaspora Property Management Portal in Kenya' },
  { id: 34, cat: 'realestate', slug: 'sectional-property-buyer-portal-developer-kenya', query: 'sectional property buyer portal developer', pain: 'Off-plan buyers constantly calling for construction progress updates and payment receipts.', hook: 'Delight Off-Plan Buyers: Custom Milestone Tracking, Construction Photo Feeds, and Payment Ledgers.', h1: 'Sectional Property Buyer Portal Developer in Kenya' },
  { id: 35, cat: 'realestate', slug: 'student-hostel-room-allocation-system-kenya', query: 'student hostel room allocation system kenya', pain: 'Double allocation of beds and cash theft during frenzied campus opening weeks.', hook: 'Self-Service Hostel Booking: Let Students Pick Rooms, Pay via M-Pesa, and Receive Digital Gate Passes.', h1: 'Student Hostel Room Allocation System in Kenya' },
  { id: 36, cat: 'realestate', slug: 'eviction-notice-legal-compliance-logger-kenya', query: 'eviction notice and legal compliance logger', pain: 'Landlords facing lawsuits for unlawful evictions due to poor documentation and notice tracking.', hook: 'Audit-Ready Tenancy Logs: Timestamped Demand Notices, Violation Tracking, and Legal Compliance Files.', h1: 'Eviction Notice & Legal Compliance Logger in Kenya' },
  { id: 37, cat: 'realestate', slug: 'furnished-apartment-direct-booking-engine-nairobi', query: 'furnished apartment direct booking engine nairobi', pain: 'Losing 15% to 20% commission on every stay to third-party online travel agencies (OTAs).', hook: 'Keep Your Full Profits: Build a Custom Direct Booking Engine with Zero Middleman Commissions.', h1: 'Furnished Apartment Direct Booking Engine in Nairobi' },
  { id: 38, cat: 'realestate', slug: 'real-estate-lead-management-crm-kenya', query: 'real estate lead management crm kenya', pain: 'High ad spending on Meta yields hundreds of leads that sales agents fail to call back within 15 minutes.', hook: 'Never Drop a Property Lead: Instant WhatsApp Lead Routing, Call Reminders, and Conversion Funnels.', h1: 'Real Estate Lead Management CRM in Kenya' },
  { id: 39, cat: 'realestate', slug: 'facility-preventive-maintenance-software-kenya', query: 'facility preventive maintenance software kenya', pain: 'Lifts, generators, and boreholes breaking down without notice due to missed servicing dates.', hook: 'Cut Facility Repair Costs: Scheduled Preventative Alerts for Equipment, Elevators, and Water Pumps.', h1: 'Facility Preventive Maintenance Software in Kenya' },
  { id: 40, cat: 'realestate', slug: 'property-agent-commission-tracking-system-kenya', query: 'property agent commission tracking system', pain: 'Freelance brokers and in-house sales agents disputing commissions after house sales close.', hook: 'Transparent Broker Commissions: Automated Splits and Payout Schedules Based on Cleared Buyer Funds.', h1: 'Property Agent Commission Tracking System in Kenya' },

  // Education & Schools (41–55)
  { id: 41, cat: 'education', slug: 'school-fees-payment-mpesa-integration-kenya', query: 'school fees payment mpesa integration kenya', pain: 'Parents send money with wrong admission numbers or fake bank slips, requiring hours of manual checking.', hook: 'Zero-Error School Fees: Real-Time Student ID Validation with Instant M-Pesa Receipts.', h1: 'School Fees Payment M-Pesa Integration in Kenya' },
  { id: 42, cat: 'education', slug: 'cbc-report-card-grading-software-nairobi', query: 'cbc report card grading software nairobi', pain: 'Teachers drowning in paper rubrics and burning midnight oil calculating complex CBC formative assessments.', hook: 'Stress-Free CBC Grading: Easy Formative Assessment Scoring, Rubric Generation, and Instant PDF Reports.', h1: 'CBC Report Card & Grading Software in Nairobi' },
  { id: 43, cat: 'education', slug: 'automated-fee-balance-sms-school-kenya', query: 'automated fee balance sms school kenya', pain: 'Printing paper fee reminders that students lose before getting home, resulting in uncollected tuition.', hook: 'Collect Fees Faster: Bulk SMS Reminders with Personalized Balances and Direct Payment Prompts.', h1: 'Automated Fee Balance SMS for Schools in Kenya' },
  { id: 44, cat: 'education', slug: 'school-bus-tracking-app-parents-kenya', query: 'school bus tracking app for parents kenya', pain: 'Anxious parents jamming administrative phone lines asking where the school bus is during morning traffic.', hook: 'Peace of Mind for Parents: Live GPS Bus Tracking, Route ETA Notifications, and Student Boarding Alerts.', h1: 'School Bus Tracking App for Parents in Kenya' },
  { id: 45, cat: 'education', slug: 'timetable-generator-software-kenya-high-schools', query: 'timetable generator software kenya high schools', pain: 'Teacher clashes, room allocation conflicts, and days wasted trying to arrange balanced weekly schedules.', hook: 'Generate Conflict-Free Timetables in Minutes.', h1: 'Timetable Generator Software for Kenya High Schools' },
  { id: 46, cat: 'education', slug: 'school-library-management-barcode-system-kenya', query: 'school library management barcode system', pain: 'Textbooks vanishing without accountability, leading to massive replacement costs every academic year.', hook: 'Stop Book Loss: Barcode Scanning, Auto-Overdue Fines, and Complete Textbook Inventory Management.', h1: 'School Library Management Barcode System in Kenya' },
  { id: 47, cat: 'education', slug: 'online-student-admission-portal-kenya', query: 'online student admission portal kenya', pain: 'Front desks swamped with paper application forms, unverified birth certificates, and long queues.', hook: 'Streamlined Online Admissions: Paperless Application Forms, Document Uploads, and Automated Acceptance Letters.', h1: 'Online Student Admission Portal in Kenya' },
  { id: 48, cat: 'education', slug: 'college-alumni-fundraising-portal-kenya', query: 'college alumni fundraising portal kenya', pain: 'Inability to track former students, collect reunion contributions, or mobilize institutional endowments.', hook: 'Engage Alumni & Raise Funds: Dedicated Giving Portals with M-Pesa, Card Options, and Impact Dashboards.', h1: 'College Alumni Fundraising Portal in Kenya' },
  { id: 49, cat: 'education', slug: 'teacher-lesson-plan-scheme-work-tracker-kenya', query: 'teacher lesson plan scheme of work tracker', pain: 'Headteachers struggling to verify if teachers are adhering to curriculum timelines across all grades.', hook: 'Digital Academic Supervision: Centralized Scheme of Work Submissions, Approval Workflows, and Milestones.', h1: 'Teacher Lesson Plan & Scheme of Work Tracker in Kenya' },
  { id: 50, cat: 'education', slug: 'driving-school-management-ntsa-booking-portal-kenya', query: 'driving school management ntsa booking portal', pain: 'Manual student lesson booking leading to car double-booking and NTSA test schedule chaos.', hook: 'Modernize Your Driving School: Self-Service Practical Slot Booking, Payment Tracking, and Exam Readiness.', h1: 'Driving School Management & NTSA Booking Portal in Kenya' },
  { id: 51, cat: 'education', slug: 'academic-certificate-verification-portal-kenya', query: 'academic certificate verification portal kenya', pain: 'Employers repeatedly emailing and calling institutions to verify authenticity of graduated student credentials.', hook: 'Instant Certificate Verification: Secure Online Credential Validation to Protect Your Institutional Reputation.', h1: 'Academic Certificate Verification Portal in Kenya' },
  { id: 52, cat: 'education', slug: 'private-tutor-marketplace-platform-kenya', query: 'private tutor marketplace platform kenya', pain: 'Tutors cannot safely collect payments and parents struggle to find verified, vetted teachers.', hook: 'Build Your Tutoring Agency: Match Vetted Tutors with Parents, Complete with M-Pesa Escrow Payouts.', h1: 'Private Tutor Marketplace Platform in Kenya' },
  { id: 53, cat: 'education', slug: 'school-cashless-canteen-smart-card-system-kenya', query: 'school cashless canteen smart card system', pain: 'Students losing physical pocket money or spending lunch cash on unauthorized off-campus items.', hook: 'Cashless School Canteens: RFID Tap Cards, Daily Spending Caps, and Parent Dietary Controls.', h1: 'School Cashless Canteen Smart Card System in Kenya' },
  { id: 54, cat: 'education', slug: 'tvet-college-exam-timetable-result-portal-kenya', query: 'tvet college exam timetable and result portal', pain: 'Campuses crowded with hundreds of students waiting to view printed physical noticeboards for exam results.', hook: 'Online Student Portals: Private Exam Result Lookups, Transcript Generation, and Registration Workflows.', h1: 'TVET College Exam Timetable & Result Portal in Kenya' },
  { id: 55, cat: 'education', slug: 'daycare-attendance-daily-activity-app-kenya', query: 'daycare attendance and daily activity app', pain: 'Daycare staff spending too much time explaining meal and nap times to parents over individual WhatsApp messages.', hook: 'Daycare Parent App: Log Meals, Naps, and Learning Photos with Real-Time Daily Parent Summaries.', h1: 'Daycare Attendance & Daily Activity App in Kenya' },

  // Retail, POS & Hardware (56–70)
  { id: 56, cat: 'retail', slug: 'pos-system-etims-integrated-kenya', query: 'pos system with etims integrated kenya', pain: 'Terrified of KRA penalties because cash register machines are disconnected from digital tax filing.', hook: 'KRA-Compliant POS: Generate Legal eTIMS Receipts Instantly with Every Sale—Cash or M-Pesa.', h1: 'POS System with eTIMS Integration in Kenya' },
  { id: 57, cat: 'retail', slug: 'hardware-store-inventory-management-kenya', query: 'hardware store inventory management kenya', pain: 'Confusion converting units: selling cement in bags, timber in feet, and nails in kilograms without inventory bugs.', hook: 'Built for Hardware Stores: Smart Multi-Unit Conversions, Broken-Box Tracking, and Fast Counter Billing.', h1: 'Hardware Store Inventory Management in Kenya' },
  { id: 58, cat: 'retail', slug: 'b2b-wholesale-credit-limit-tracking-software-kenya', query: 'b2b wholesale credit limit tracking software', pain: 'Wholesalers giving credit to retailers who default, without automated credit limits or overdue warnings.', hook: 'Secure Your Cash Flow: Automated Customer Credit Limits, Aging Ledgers, and Overdue Lockouts.', h1: 'B2B Wholesale Credit Limit Tracking Software in Kenya' },
  { id: 59, cat: 'retail', slug: 'supermarket-multi-branch-inventory-sync-nairobi', query: 'supermarket multi branch inventory sync nairobi', pain: 'Stock sitting idle in one branch while another branch runs completely out of stock.', hook: 'Unified Inventory Across Branches: Real-Time Stock Transfers, Centralized Buying, and Zero Stockouts.', h1: 'Supermarket Multi-Branch Inventory Sync in Nairobi' },
  { id: 60, cat: 'retail', slug: 'expiry-date-tracking-software-retail-kenya', query: 'expiry date tracking software for retail kenya', pain: 'Perishable goods expiring on shelves unnoticed, leading to inventory write-offs and public health fines.', hook: 'Stop Expiry Losses: Automated Alerts 60, 30, and 15 Days Before Stock Reaches Its Expiration Date.', h1: 'Expiry Date Tracking Software for Retail in Kenya' },
  { id: 61, cat: 'retail', slug: 'spare-parts-catalogue-search-chassis-kenya', query: 'spare parts catalogue search by chassis kenya', pain: 'Mechanics and counter staff selling the wrong car spare parts due to confusing part numbers.', hook: 'Find the Exact Spare Part: Searchable Engine by Chassis Number, Make, and Model with Instant Shelf Location.', h1: 'Spare Parts Catalogue Search by Chassis in Kenya' },
  { id: 62, cat: 'retail', slug: 'liquor-store-stock-reconciliation-software-kenya', query: 'liquor store stock reconciliation software', pain: 'High rate of counter theft, broken bottles not logged, and cashiers pocketing cash from sales.', hook: 'Eliminate Bar Theft: Shift-by-Shift Stock Reconciliations, Shrinkage Logs, and Direct Till Checks.', h1: 'Liquor Store Stock Reconciliation Software in Kenya' },
  { id: 63, cat: 'retail', slug: 'customer-loyalty-points-airtime-reward-pos-kenya', query: 'customer loyalty points airtime reward pos', pain: 'Customers abandon neighborhood stores for big supermarkets because of lack of rewards.', hook: 'Boost Repeat Purchases: Reward Shoppers with Automated Points Convertible to Instant Airtime or Discounts.', h1: 'Customer Loyalty Points & Airtime Reward POS in Kenya' },
  { id: 64, cat: 'retail', slug: 'supplier-lpo-matching-accounts-payable-system-kenya', query: 'supplier lpo matching accounts payable system', pain: 'Invoicing discrepancies where suppliers bill for quantities that were never delivered to the warehouse.', hook: 'Three-Way Invoice Matching: Auto-Match LPOs, Delivery Notes, and Supplier Invoices to Prevent Overpayments.', h1: 'Supplier LPO Matching & Accounts Payable System in Kenya' },
  { id: 65, cat: 'retail', slug: 'tailor-textile-measurement-app-kenya', query: 'tailor and textile measurement app kenya', pain: 'Physical notebooks getting lost or misread, resulting in poorly fitting clothes and furious clients.', hook: 'Digitize Your Tailoring: Customer Measurement Vault, Order Progress Tracking, and Fitting Reminders.', h1: 'Tailor & Textile Measurement App in Kenya' },
  { id: 66, cat: 'retail', slug: 'fmcg-van-sales-route-management-app-kenya', query: 'fmcg van sales route management app kenya', pain: 'Delivery vans selling to rural dukas with unverified cash handovers and undocumented inventory returns.', hook: 'Field Sales Control: Van Inventory Tracking, GPS Route Geo-Fencing, and Cash/M-Pesa Reconciliation.', h1: 'FMCG Van Sales Route Management App in Kenya' },
  { id: 67, cat: 'retail', slug: 'consignor-stock-payout-settlement-tracker-kenya', query: 'consignor stock payout settlement tracker', pain: 'Retailers selling goods on consignment and wasting days calculating what is owed to third-party vendors.', hook: 'Stress-Free Consignment Sales: Automated Sales Tracking and Bi-Weekly Supplier Payout Calculations.', h1: 'Consignor Stock Payout Settlement Tracker in Kenya' },
  { id: 68, cat: 'retail', slug: 'weighing-scale-barcode-integration-pos-kenya', query: 'weighing scale barcode integration pos kenya', pain: 'Butchery and produce cashiers manually entering weighed amounts, leading to pricing errors.', hook: 'Fast Produce Checkouts: Direct Digital Scale Integration with Auto-Barcode Printing and POS Scanning.', h1: 'Weighing Scale Barcode Integration POS in Kenya' },
  { id: 69, cat: 'retail', slug: 'centralized-retail-price-update-system-kenya', query: 'centralized retail price update system', pain: 'Spending days manually walking through aisles relabeling physical shelf prices during inflation.', hook: 'One-Click Price Updates: Change Prices Centralized at HQ and Sync Instantly to All Branch Tills.', h1: 'Centralized Retail Price Update System in Kenya' },
  { id: 70, cat: 'retail', slug: 'cashier-shift-handover-audit-log-software-kenya', query: 'cashier shift handover audit log software', pain: 'Shortages discovered at the end of the month with cashiers blaming each other across different shifts.', hook: 'Accurate Shift Handovers: Mandatory Blind Till Closures with Variance Reports Before Shift Changes.', h1: 'Cashier Shift Handover Audit Log Software in Kenya' },

  // E-commerce & D2C (71–85)
  { id: 71, cat: 'ecommerce', slug: 'fast-loading-ecommerce-website-developer-kenya', query: 'fast loading ecommerce website developer kenya', pain: 'High bounce rates on paid ads because heavy Shopify or WordPress templates take 8+ seconds to load.', hook: 'Sub-Second Next.js E-Commerce: Stop Burning Ad Spend and Convert Mobile Visitors Instantly.', h1: 'Fast Loading E-commerce Website Developer in Kenya' },
  { id: 72, cat: 'ecommerce', slug: 'whatsapp-store-automated-checkout-kenya', query: 'whatsapp store automated checkout kenya', pain: 'Drowning in WhatsApp direct messages asking "how much?", "is this available?", and sending payment screenshots.', hook: 'Automate WhatsApp Sales: Turn Chats into an Interactive Catalog with Instant In-Chat Checkout.', h1: 'WhatsApp Store Automated Checkout in Kenya' },
  { id: 73, cat: 'ecommerce', slug: 'pay-on-delivery-rider-reconciliation-system-kenya', query: 'pay on delivery rider reconciliation system', pain: 'Delivery riders taking cash or personal M-Pesa payments and delaying remittance to the head office.', hook: 'Tame Pay-on-Delivery: Direct Till Generation per Delivery with Rider Remittance Locking.', h1: 'Pay-on-Delivery Rider Reconciliation System in Kenya' },
  { id: 74, cat: 'ecommerce', slug: 'upcountry-parcel-tracking-integration-kenya', query: 'upcountry parcel tracking integration kenya', pain: 'Customers calling incessantly asking which parcel courier (Fargo, Easy Coach, 2NK) has their order.', hook: 'End Tracking Anxiety: Automated Dispatch SMS with Direct Courier Manifest Tracking Links.', h1: 'Upcountry Parcel Tracking Integration in Kenya' },
  { id: 75, cat: 'ecommerce', slug: 'abandoned-cart-recovery-whatsapp-bot-kenya', query: 'abandoned cart recovery whatsapp bot kenya', pain: 'Shoppers dropping off at checkout without completing payment, resulting in wasted ad acquisition costs.', hook: 'Recover 25% of Lost Sales: Automated, Personalized WhatsApp Cart Reminders with Quick-Pay Links.', h1: 'Abandoned Cart Recovery WhatsApp Bot in Kenya' },
  { id: 76, cat: 'ecommerce', slug: 'multi-vendor-ecommerce-platform-developer-nairobi', query: 'multi vendor ecommerce platform developer nairobi', pain: 'Founders wanting to build a local marketplace but generic scripts lack local payment and delivery logistics.', hook: 'Launch Kenya\'s Next Marketplace: Built-in M-Pesa Split Payments, Vendor Portals, and Local Delivery.', h1: 'Multi-Vendor E-commerce Platform Developer in Nairobi' },
  { id: 77, cat: 'ecommerce', slug: 'pre-order-deposit-management-system-kenya', query: 'pre order deposit management system kenya', pain: 'Managing imports from China/USA with spreadsheets, misplacing customer deposit records, and delivery delays.', hook: 'Manage Import Pre-Orders: Collect Deposits, Send Air/Sea Shipping Milestone Alerts, and Collect Final Balance.', h1: 'Pre-Order Deposit Management System in Kenya' },
  { id: 78, cat: 'ecommerce', slug: 'influencer-affiliate-link-tracker-kenya', query: 'influencer affiliate link tracker kenya', pain: 'Paying social media influencers flat fees without knowing who actually generated paying customers.', hook: 'Track Influencer ROI: Custom Promo Codes, Trackable Shortlinks, and Automated Commission Ledgers.', h1: 'Influencer Affiliate Link Tracker in Kenya' },
  { id: 79, cat: 'ecommerce', slug: 'dynamic-delivery-fee-calculator-google-maps-nairobi', query: 'dynamic delivery fee calculator google maps nairobi', pain: 'Charging flat delivery rates and losing money on distant deliveries (e.g., Rongai, Kitengela, Ruiru).', hook: 'Accurate Delivery Pricing: Estate-by-Estate and Kilometer-Based Shipping Rates Powered by Google Maps.', h1: 'Dynamic Delivery Fee Calculator with Google Maps in Nairobi' },
  { id: 80, cat: 'ecommerce', slug: 'lipa-mdogo-mdogo-bnpl-integration-kenya', query: 'lipa mdogo mdogo bnpl integration kenya', pain: 'Customers abandoning high-ticket electronics because there is no flexible installment plan.', hook: 'Boost High-Ticket Sales: Offer Structured Installment Payments with Automated Milestone Reminders.', h1: 'Lipa Mdogo Mdogo BNPL Integration in Kenya' },
  { id: 81, cat: 'ecommerce', slug: 'second-hand-mitumba-bale-ordering-platform-kenya', query: 'second hand mitumba bale ordering platform', pain: 'Gikomba traders taking days to confirm bale availability and relying on unsecured cash deposits.', hook: 'Digital Mitumba Wholesale: Browse Graded Bale Inventories, Secure Down-Payments, and Track Dispatch.', h1: 'Second-Hand Mitumba Bale Ordering Platform in Kenya' },
  { id: 82, cat: 'ecommerce', slug: 'skincare-shade-finder-quiz-ecommerce-funnel-kenya', query: 'skincare shade finder quiz ecommerce funnel', pain: 'Online beauty shoppers hesitant to buy foundation because they cannot test colors virtually.', hook: 'Interactive Shade Matching: Personalized Skin Quiz Funnels That Recommend the Perfect Product.', h1: 'Skincare Shade Finder Quiz E-commerce Funnel in Kenya' },
  { id: 83, cat: 'ecommerce', slug: 'ecommerce-product-review-verified-buyer-badge-kenya', query: 'ecommerce product review verified buyer badge', pain: 'Online buyers skeptical of scam shops refusing to buy without seeing trustworthy Kenyan reviews.', hook: 'Build Buyer Trust: Verified Customer Reviews with Photo Uploads and Automated Post-Delivery Requests.', h1: 'E-commerce Product Review & Verified Buyer Badge in Kenya' },
  { id: 84, cat: 'ecommerce', slug: 'high-traffic-flash-sale-website-developer-kenya', query: 'high traffic flash sale website developer', pain: 'Websites crashing and throwing database errors during Black Friday or major influencer promotions.', hook: 'Unbreakable High-Traffic Stores: Serverless Architectures Built to Handle 50,000+ Concurrent Flash Shoppers.', h1: 'High-Traffic Flash Sale Website Developer in Kenya' },
  { id: 85, cat: 'ecommerce', slug: 'customer-return-exchange-portal-kenya', query: 'customer return and exchange portal kenya', pain: 'Chaos managing returned clothing sizes via chaotic WhatsApp threads and angry customer calls.', hook: 'Hassle-Free Returns: Self-Service Customer Exchange Portals with Clear Reverse Logistics Pickups.', h1: 'Customer Return & Exchange Portal in Kenya' },

  // Healthcare (86–100)
  { id: 86, cat: 'healthcare', slug: 'clinic-management-system-sha-claims-kenya', query: 'clinic management system with sha claims kenya', pain: 'Claim rejections, missing patient records, and tedious manual paperwork filing under the new SHA system.', hook: 'Error-Free Health Management: Built-in SHA Claim Validations, Electronic Records, and Instant Billing.', h1: 'Clinic Management System with SHA Claims in Kenya' },
  { id: 87, cat: 'healthcare', slug: 'doctor-appointment-booking-system-kenya', query: 'doctor appointment booking system kenya', pain: 'Waiting rooms overflowing with patients because consultation scheduling is handled through disorganized phone calls.', hook: 'Eliminate Clinic Crowding: Self-Service Doctor Booking with Automated SMS Appointment Reminders.', h1: 'Doctor Appointment Booking System in Kenya' },
  { id: 88, cat: 'healthcare', slug: 'pharmacy-pos-ppb-drug-regulatory-logging-kenya', query: 'pharmacy pos with ppb drug regulatory logging', pain: 'Pharmacy licenses threatened by poor record-keeping for prescription-only and controlled substances.', hook: 'PPB-Compliant Pharmacy POS: Prescription Verification, Batch Expiry Tracking, and Poison Book Logging.', h1: 'Pharmacy POS with PPB Drug Regulatory Logging in Kenya' },
  { id: 89, cat: 'healthcare', slug: 'lab-results-whatsapp-delivery-system-kenya', query: 'lab results whatsapp delivery system kenya', pain: 'Patients calling repeatedly to check if their blood or pathology test results are ready from the laboratory.', hook: 'Instant Lab Delivery: Secure, Encrypted PDF Lab Results Delivered Straight to the Patient\'s WhatsApp.', h1: 'Lab Results WhatsApp Delivery System in Kenya' },
  { id: 90, cat: 'healthcare', slug: 'telemedicine-app-mpesa-integration-kenya', query: 'telemedicine app with mpesa integration kenya', pain: 'Doctors consulting over unsecured WhatsApp calls without structured clinical notes or upfront consultation payments.', hook: 'Professional Telemedicine: Encrypted Video Consultations with Upfront M-Pesa Pre-Payment.', h1: 'Telemedicine App with M-Pesa Integration in Kenya' },
  { id: 91, cat: 'healthcare', slug: 'dental-clinic-patient-treatment-plan-software-kenya', query: 'dental clinic patient treatment plan software', pain: 'Patients abandoning multi-stage orthodontic or root canal treatments due to lack of visibility into costs.', hook: 'Clear Dental Treatment Plans: Visual Progress Trackers, Staged Billing, and Procedure Scheduling.', h1: 'Dental Clinic Patient Treatment Plan Software in Kenya' },
  { id: 92, cat: 'healthcare', slug: 'optical-clinic-frame-lens-inventory-pos-kenya', query: 'optical clinic frame and lens inventory pos', pain: 'High complexity in pairing imported spectacle frames with specific lens prescriptions and coatings.', hook: 'Optical Shop Management: Track Lens Prescriptions, Frame Stocks, and Lab Glazing Orders Accurately.', h1: 'Optical Clinic Frame & Lens Inventory POS in Kenya' },
  { id: 93, cat: 'healthcare', slug: 'ambulance-dispatch-fleet-tracking-kenya', query: 'ambulance dispatch and fleet tracking kenya', pain: 'Minutes lost searching for available drivers and finding patient locations during medical emergencies.', hook: 'Emergency Fleet Dispatch: Nearest-Ambulance GPS Routing, Driver Triage Logs, and Hospital Handover Alerts.', h1: 'Ambulance Dispatch & Fleet Tracking in Kenya' },
  { id: 94, cat: 'healthcare', slug: 'chronic-medication-refill-subscription-system-kenya', query: 'chronic medication refill subscription system', pain: 'Hypertensive and diabetic patients forgetting refills and drifting to competitor pharmacies.', hook: 'Automated Medication Refills: Scheduled SMS Prescription Alerts and Auto-Dispatched Home Delivery.', h1: 'Chronic Medication Refill Subscription System in Kenya' },
  { id: 95, cat: 'healthcare', slug: 'doctor-locum-shift-scheduler-software-nairobi', query: 'doctor locum shift scheduler software nairobi', pain: 'Double-booked shifts, missing locum doctors, and disorganized month-end hourly wage reconciliations.', hook: 'Hassle-Free Locum Management: Automated Shift Rostering, Clock-in Verification, and Payout Calculations.', h1: 'Doctor Locum Shift Scheduler Software in Nairobi' },
  { id: 96, cat: 'healthcare', slug: 'mobile-nurse-home-visit-booking-app-kenya', query: 'mobile nurse home visit booking app', pain: 'Home healthcare agencies failing to track nurse arrival times and vital sign logs at patients\' homes.', hook: 'Field Nursing Management: GPS-Verified Patient Visits, Medication Checklists, and Digital Care Notes.', h1: 'Mobile Nurse Home Visit Booking App in Kenya' },
  { id: 97, cat: 'healthcare', slug: 'hospital-bed-occupancy-management-system-kenya', query: 'hospital bed occupancy management system', pain: 'Triage nurses frantically calling around wards to check which beds are clean and ready for admission.', hook: 'Live Bed Occupancy Dashboard: Real-Time Ward Availability, Cleaning Status, and Admission Transfers.', h1: 'Hospital Bed Occupancy Management System in Kenya' },
  { id: 98, cat: 'healthcare', slug: 'physiotherapy-session-depletion-tracker-kenya', query: 'physiotherapy session depletion tracker', pain: 'Patients purchasing 10-session packages and staff losing track of remaining rehabilitation visits.', hook: 'Accurate Therapy Package Tracking: Automated Session Deductions, Patient Progress Logs, and Renewal Prompts.', h1: 'Physiotherapy Session Depletion Tracker in Kenya' },
  { id: 99, cat: 'healthcare', slug: 'free-medical-camp-triage-registration-app-kenya', query: 'free medical camp triage and registration app', pain: 'Mass confusion and paper queues during corporate or charity outreach medical camps.', hook: 'High-Speed Camp Triage: Offline-Capable Mobile Registration, Vitals Capture, and Pharmacy Dispensing.', h1: 'Free Medical Camp Triage & Registration App in Kenya' },
  { id: 100, cat: 'healthcare', slug: 'radiology-pacs-imaging-referral-portal-kenya', query: 'radiology pacs imaging referral portal kenya', pain: 'Burning images onto CDs that patients lose and referring doctors cannot easily view online.', hook: 'Cloud Radiology Viewer: Instant DICOM Web Access for Referring Physicians and Patients.', h1: 'Radiology PACS Imaging Referral Portal in Kenya' },

  // SACCOs & Micro-Lending (101–115)
  { id: 101, cat: 'saccos', slug: 'chama-management-software-mpesa-kenya', query: 'chama management software with mpesa kenya', pain: 'Treasurers accused of favoritism or errors when recording monthly group contributions in physical books.', hook: 'Transparent Chama Accounting: Automated Paybill Tracking, Real-Time Ledgers, and Instant Financial Statements.', h1: 'Chama Management Software with M-Pesa in Kenya' },
  { id: 102, cat: 'saccos', slug: 'table-banking-loan-calculation-software-kenya', query: 'table banking loan calculation software', pain: 'Messy monthly interest and principal calculations during physical merry-go-round and table banking meetings.', hook: 'Error-Free Table Banking: Automatic Interest Calculations, Late Penalty Fees, and Repayment Logs.', h1: 'Table Banking Loan Calculation Software in Kenya' },
  { id: 103, cat: 'saccos', slug: 'guarantor-approval-sms-system-saccos-kenya', query: 'guarantor approval sms system saccos kenya', pain: 'SACCO loan processing halted for weeks waiting for physical signatures from multiple member guarantors.', hook: 'Instant Guarantor Approvals: Secure USSD and SMS Guarantor Consents Completed in Under 5 Minutes.', h1: 'Guarantor Approval SMS System for SACCOs in Kenya' },
  { id: 104, cat: 'saccos', slug: 'sacco-mobile-banking-app-developer-kenya', query: 'sacco mobile banking app developer kenya', pain: 'Losing young tech-savvy members who refuse to visit physical branches to fill paper loan applications.', hook: 'Modern Mobile SACCO Banking: In-App Loan Requests, Instant Statement Downloads, and Mobile Deposits.', h1: 'SACCO Mobile Banking App Developer in Kenya' },
  { id: 105, cat: 'saccos', slug: 'dividend-calculation-payout-system-sacco-kenya', query: 'dividend calculation and payout system sacco', pain: 'Stressful annual general meeting preparations calculating tiered share capital dividends and rebates.', hook: 'One-Click Dividend Runs: Accurate Pro-Rata Dividend Calculations and Instant Bulk M-Pesa Disbursals.', h1: 'Dividend Calculation & Payout System for SACCOs in Kenya' },
  { id: 106, cat: 'saccos', slug: 'crb-listing-integration-software-kenya', query: 'crb listing integration software kenya', pain: 'Inability to report persistent defaulters to Metropol/CreditInfo, leading to poor loan recovery rates.', hook: 'Automated CRB Reporting: Direct Credit Bureau Integration for Negative and Positive Loan Filings.', h1: 'CRB Listing Integration Software in Kenya' },
  { id: 107, cat: 'saccos', slug: 'asset-finance-loan-management-system-nairobi', query: 'asset finance loan management system nairobi', pain: 'Tracking vehicle logbook and title deed collaterals while calculating reducing balance repayments.', hook: 'Robust Asset Financing: Collateral Valuation Records, Repayment Amortization, and Default Warnings.', h1: 'Asset Finance Loan Management System in Nairobi' },
  { id: 108, cat: 'saccos', slug: 'merry-go-round-rotation-payout-automation-kenya', query: 'merry go round rotation payout automation', pain: 'Group conflict over whose turn it is to receive the communal pot during rotating merry-go-rounds.', hook: 'Automated Pot Allocations: Fixed Rotational Schedules with Automatic Payout Verification.', h1: 'Merry-Go-Round Rotation Payout Automation in Kenya' },
  { id: 109, cat: 'saccos', slug: 'boda-boda-asset-finance-daily-remittance-tracker-kenya', query: 'boda boda asset finance daily remittance tracker', pain: 'Operators failing to make agreed daily loan installments, resulting in bike repossessions and losses.', hook: 'Daily Boda Repayment Engine: Real-Time Remittance Tracking with Automated Bike Cut-off Integration.', h1: 'Boda Boda Asset Finance Daily Remittance Tracker in Kenya' },
  { id: 110, cat: 'saccos', slug: 'welfare-association-benevolent-fund-software-kenya', query: 'welfare association benevolent fund software', pain: 'Manual validation of whether a grieving member has consistently contributed to the burial fund.', hook: 'Dignified Welfare Management: Verify Member Good Standing, Track Emergency Pledges, and Release Benefits.', h1: 'Welfare Association & Benevolent Fund Software in Kenya' },
  { id: 111, cat: 'saccos', slug: 'online-agm-voting-system-sacco-kenya', query: 'online agm voting system sacco kenya', pain: 'High costs of hiring physical halls, coupled with contested manual hand-raising during AGM board elections.', hook: 'Secure AGM Digital Voting: Cryptographic Voter Validation, Live Quorum Verification, and Instant Tallies.', h1: 'Online AGM Voting System for SACCOs in Kenya' },
  { id: 112, cat: 'saccos', slug: 'instant-emergency-loan-micro-disbursal-engine-kenya', query: 'instant emergency loan micro disbursal engine', pain: 'Manual underwriting taking 48 hours for small emergency loans that members need immediately.', hook: 'Instant Mobile Micro-Loans: 60-Second Scoring and M-Pesa Disbursals Driven by Saving Ratios.', h1: 'Instant Emergency Loan Micro-Disbursal Engine in Kenya' },
  { id: 113, cat: 'saccos', slug: 'locked-savings-vault-penalty-rules-app-kenya', query: 'locked savings vault with penalty rules app', pain: 'Members withdrawing long-term savings prematurely because the platform lacks structured lock-in rules.', hook: 'Target-Based Savings Portals: Customized Lock-In Periods with Automated Early-Withdrawal Penalties.', h1: 'Locked Savings Vault with Penalty Rules App in Kenya' },
  { id: 114, cat: 'saccos', slug: 'multi-signatory-approval-flow-chama-account-kenya', query: 'multi signatory approval flow chama account', pain: 'Risk of unauthorized bank withdrawals by an individual official without multi-executive sign-off.', hook: 'Multi-Signatory Security: Mandate Dual or Triple Approvals on Mobile Before Any Funds Are Released.', h1: 'Multi-Signatory Approval Flow for Chama Accounts in Kenya' },
  { id: 115, cat: 'saccos', slug: 'group-land-investment-share-distribution-portal-kenya', query: 'group land investment share distribution portal', pain: 'Chamas buying large parcels of land cannot track who owns what sub-plot or share percentage.', hook: 'Land Chama Portals: Fractional Share Ledgers, Titling Status Progress, and Installment Statements.', h1: 'Group Land Investment Share Distribution Portal in Kenya' },

  // Hospitality (116–130)
  { id: 116, cat: 'hospitality', slug: 'restaurant-qr-code-digital-menu-ordering-kenya', query: 'restaurant qr code digital menu ordering kenya', pain: 'Waiters running around slowly, dropping paper menus, and missing orders during peak lunch and dinner hours.', hook: 'Faster Table Turnaround: Contactless QR Menus Allowing Diners to Order and Pay at the Table.', h1: 'Restaurant QR Code Digital Menu Ordering in Kenya' },
  { id: 117, cat: 'hospitality', slug: 'kitchen-display-system-kot-software-nairobi', query: 'kitchen display system kot software nairobi', pain: 'Paper kitchen order tickets getting lost or soaked, causing incorrect meals and angry diners.', hook: 'Digital Kitchen Display: Instant Order Routing from Waiter Tablets Directly to the Chef\'s Screen.', h1: 'Kitchen Display System & KOT Software in Nairobi' },
  { id: 118, cat: 'hospitality', slug: 'food-costing-recipe-wastage-tracking-app-kenya', query: 'food costing and recipe wastage tracking app', pain: 'Kitchen staff over-portioning ingredients and pocketing stock, crushing restaurant profit margins.', hook: 'Protect Restaurant Margins: Recipe-Level Food Costing, Portion Audits, and Daily Wastage Logging.', h1: 'Food Costing & Recipe Wastage Tracking App in Kenya' },
  { id: 119, cat: 'hospitality', slug: 'event-ticket-sales-platform-qr-check-in-kenya', query: 'event ticket sales platform with qr check in kenya', pain: 'Fake printed tickets, gate fraud by bouncers, and painful entry queues at concerts and expos.', hook: 'Unforgeable Event Ticketing: Sell Tickets via M-Pesa and Validate QR Codes in Under 1 Second at the Gate.', h1: 'Event Ticket Sales Platform with QR Check-In in Kenya' },
  { id: 120, cat: 'hospitality', slug: 'hotel-direct-booking-engine-avoid-ota-fees-kenya', query: 'hotel direct booking engine avoid ota fees', pain: 'Surrendering 18% of room revenue to Booking.com because the lodge website lacks a live booking engine.', hook: 'Reclaim Your Margins: Direct Hotel Booking Engine with Live Room Availability and M-Pesa Checkout.', h1: 'Hotel Direct Booking Engine to Avoid OTA Fees in Kenya' },
  { id: 121, cat: 'hospitality', slug: 'bar-stock-balancing-draft-meter-pos-kenya', query: 'bar stock balancing draft meter pos', pain: 'Bartenders diluting liquor, selling off-book drinks, and pocketing cash during crowded late-night shifts.', hook: 'Zero-Leakage Bar POS: Real-Time Shot Counters, Bottle Weight Tracking, and Blind Shift Handovers.', h1: 'Bar Stock Balancing & Draft Meter POS in Kenya' },
  { id: 122, cat: 'hospitality', slug: 'conference-room-boardroom-booking-software-kenya', query: 'conference room boardroom booking software', pain: 'Corporate clients arriving to find their reserved seminar room double-booked with another meeting.', hook: 'Seamless Conference Scheduling: Live Room Booking, AV Equipment Add-ons, and Catering Coordination.', h1: 'Conference Room & Boardroom Booking Software in Kenya' },
  { id: 123, cat: 'hospitality', slug: 'safari-itinerary-builder-software-kenya', query: 'safari itinerary builder software kenya', pain: 'Tour operators taking days to assemble custom Word document itineraries, losing clients to faster agencies.', hook: 'Interactive Safari Itinerary Builder: Create Visual Day-by-Day Quotations with Live Hotel Rates in Minutes.', h1: 'Safari Itinerary Builder Software in Kenya' },
  { id: 124, cat: 'hospitality', slug: 'wedding-venue-booking-catering-calculator-kenya', query: 'wedding venue booking and catering calculator', pain: 'Venues wasting hours answering the same price questions from couples who do not fit their budget.', hook: 'Self-Service Wedding Quotations: Package Selectors for Guest Counts, Decor, and Catering Packages.', h1: 'Wedding Venue Booking & Catering Calculator in Kenya' },
  { id: 125, cat: 'hospitality', slug: 'cloud-kitchen-multi-brand-delivery-pos-kenya', query: 'cloud kitchen multi brand delivery pos', pain: 'Operating 3 virtual food brands from one kitchen with confusing delivery dispatch slips.', hook: 'Unified Cloud Kitchen System: Aggregate Orders from Multiple Brands onto One Streamlined Kitchen Line.', h1: 'Cloud Kitchen Multi-Brand Delivery POS in Kenya' },
  { id: 126, cat: 'hospitality', slug: 'happy-hour-automated-pricing-pos-kenya', query: 'happy hour automated pricing pos kenya', pain: 'Cashiers forgetting to reverse discounted prices after happy hour ends, costing the bar thousands.', hook: 'Automated Dynamic Pricing: Time-Based Menu Pricing That Activates and Deactivates Automatically.', h1: 'Happy Hour Automated Pricing POS in Kenya' },
  { id: 127, cat: 'hospitality', slug: 'nightclub-vip-table-reservation-minimum-spend-kenya', query: 'nightclub vip table reservation minimum spend', pain: 'Patrons occupying VIP lounges without meeting required drink spend limits.', hook: 'VIP Table Management: Collect Minimum Spend Deposits Upfront and Manage Table Waitlists Live.', h1: 'Nightclub VIP Table Reservation & Minimum Spend in Kenya' },
  { id: 128, cat: 'hospitality', slug: 'waiter-tip-pool-service-charge-split-app-kenya', query: 'waiter tip pool and service charge split app', pain: 'Accusations of favoritism and unfairness between front-of-house waiters and back-of-house kitchen teams.', hook: 'Fair Tip Distribution: Automated Point-Based Service Charge and Tip Splits Based on Shift Hours.', h1: 'Waiter Tip Pool & Service Charge Split App in Kenya' },
  { id: 129, cat: 'hospitality', slug: 'camping-glamping-site-booking-engine-kenya', query: 'camping glamping site booking engine kenya', pain: 'Overbooking tent spaces and failing to collect prepayment for outdoor firewood and breakfast setups.', hook: 'Outdoor Hospitality Engine: Visual Campsite Selection, Activity Add-ons, and Deposit Processing.', h1: 'Camping & Glamping Site Booking Engine in Kenya' },
  { id: 130, cat: 'hospitality', slug: 'event-equipment-rental-inventory-loss-tracker-kenya', query: 'event equipment rental inventory loss tracker', pain: 'Tents, chiavari chairs, and sound gear returning damaged or missing from event venues without penalties.', hook: 'Stop Equipment Loss: Detailed Check-Out / Check-In Inspection Scans with Security Deposit Retainers.', h1: 'Event Equipment Rental Inventory Loss Tracker in Kenya' },

  // Logistics & Transport (131–145)
  { id: 131, cat: 'logistics', slug: 'matatu-sacco-fleet-management-software-kenya', query: 'matatu sacco fleet management software', pain: 'Line managers and stage marshals siphoning daily route levies and unrecorded passenger collections.', hook: 'Total Matatu Sacco Oversight: Track Daily Stage Fees, Driver Allocations, and Route Earnings Remittances.', h1: 'Matatu SACCO Fleet Management Software in Kenya' },
  { id: 132, cat: 'logistics', slug: 'bus-seat-booking-system-seat-map-kenya', query: 'bus seat booking system with seat map kenya', pain: 'Double-booked seats during Easter and Christmas travel rushes, resulting in terminal chaos.', hook: 'Interactive Bus Ticketing: Real-Time Seat Selection, Luggage Add-ons, and Instant Boarding Passes via SMS.', h1: 'Bus Seat Booking System with Seat Map in Kenya' },
  { id: 133, cat: 'logistics', slug: 'courier-parcel-tracking-system-waybill-kenya', query: 'courier parcel tracking system waybill kenya', pain: 'Waybill books lost, parcels delivered to the wrong bus offices, and untracked client luggage.', hook: 'Digital Parcel Logistics: Thermal Barcode Waybills, Waypoint Scanning, and Recipient OTP Collection.', h1: 'Courier Parcel Tracking System with Waybill in Kenya' },
  { id: 134, cat: 'logistics', slug: 'truck-trip-fuel-consumption-tracking-app-kenya', query: 'truck trip fuel consumption tracking app', pain: 'Drivers siphoning diesel on long transit routes and colluding with fuel pump attendants.', hook: 'Stop Fuel Thefts: Trip Mileage Monitoring, Fuel Sensor Log Comparisons, and Route Variance Alerts.', h1: 'Truck Trip Fuel Consumption Tracking App in Kenya' },
  { id: 135, cat: 'logistics', slug: 'boda-boda-delivery-rider-dispatch-software-kenya', query: 'boda boda delivery rider dispatch software', pain: 'Dispatchers manually calling individual riders on the phone to find out who is available in which estate.', hook: 'Automated Delivery Dispatch: Route Closest Available Riders Automatically with Real-Time Customer Tracking.', h1: 'Boda Boda Delivery Rider Dispatch Software in Kenya' },
  { id: 136, cat: 'logistics', slug: 'clearing-forwarding-container-tracking-portal-kenya', query: 'clearing and forwarding container tracking portal', pain: 'Importers constantly calling customs agents for updates on KRA and KPA port clearance stages.', hook: 'Client Port Clearance Portal: Transparent Container Milestones, Duty Breakdown Files, and Demurrage Clocks.', h1: 'Clearing & Forwarding Container Tracking Portal in Kenya' },
  { id: 137, cat: 'logistics', slug: 'breakdown-towing-service-dispatch-app-nairobi', query: 'breakdown towing service dispatch app nairobi', pain: 'Stranded motorists waiting hours because tow truck operators have no central coordinating dispatch.', hook: 'On-Demand Towing Dispatch: Geo-Located Driver Matching, Flat Rate Pricing, and Live Breakdown ETAs.', h1: 'Breakdown Towing Service Dispatch App in Nairobi' },
  { id: 138, cat: 'logistics', slug: 'car-hire-booking-vehicle-damage-inspection-kenya', query: 'car hire booking and vehicle damage inspection', pain: 'Clients returning rental cars with pre-existing or new dents and disputing damage deposit deductions.', hook: 'Defend Your Car Hire Fleet: Digital Pre-Rental Photo Inspections, Mileage Caps, and Deposit Escrow.', h1: 'Car Hire Booking & Vehicle Damage Inspection in Kenya' },
  { id: 139, cat: 'logistics', slug: 'cold-chain-temperature-logging-horticulture-kenya', query: 'cold chain temperature logging horticulture kenya', pain: 'Flower and vegetable exporters suffering cargo rejection at European airports due to temperature breaks.', hook: 'Audit-Proof Cold Chain: Real-Time IoT Temperature Alerts from Packing Shed to Jomo Kenyatta Cargo Hold.', h1: 'Cold Chain Temperature Logging for Horticulture in Kenya' },
  { id: 140, cat: 'logistics', slug: 'school-van-private-transport-route-optimizer-kenya', query: 'school van private transport route optimizer', pain: 'Vans zigzagging inefficiently across estates, burning extra fuel and keeping children in transit too long.', hook: 'Smart School Route Optimization: Cut Transit Times and Fuel Costs with Intelligent Estate Pickup Sequencing.', h1: 'School Van Private Transport Route Optimizer in Kenya' },
  { id: 141, cat: 'logistics', slug: 'fleet-maintenance-logbook-service-alerts-kenya', query: 'fleet maintenance logbook and service alerts', pain: 'Commercial vehicles blowing gearboxes and missing oil changes because maintenance is tracked on whiteboards.', hook: 'Zero Unscheduled Breakdowns: Odometer-Based Servicing Alerts, Brake Pad History, and Part Inventory.', h1: 'Fleet Maintenance Logbook & Service Alerts in Kenya' },
  { id: 142, cat: 'logistics', slug: 'cross-border-transit-goods-tracking-system-kenya', query: 'cross border transit goods tracking system', pain: 'Trucks stuck at Malaba or Namanga borders due to missing transit papers and unsynchronized declarations.', hook: 'Smooth Cross-Border Transit: Centralized Document Vaults for COMESA Yellow Cards and Customs Clearances.', h1: 'Cross-Border Transit Goods Tracking System in Kenya' },
  { id: 143, cat: 'logistics', slug: 'airport-taxi-transfer-booking-engine-fixed-rates-kenya', query: 'airport taxi transfer booking engine fixed rates', pain: 'Tourists and business travelers weary of unmetered, predatory taxi rates at JKIA airport.', hook: 'Fixed-Price Airport Transfers: Transparent Estate-Based Quotes, Flight Arrival Monitoring, and Pre-Payment.', h1: 'Airport Taxi Transfer Booking Engine with Fixed Rates in Kenya' },
  { id: 144, cat: 'logistics', slug: 'home-moving-company-quote-estimator-kenya', query: 'home moving company quote estimator kenya', pain: 'Movers giving quotes over the phone only to fight with clients on moving day over unexpected furniture volume.', hook: 'Accurate House Moving Estimates: Self-Service Furniture Inventories with Automated Truck-Size Calculators.', h1: 'Home Moving Company Quote Estimator in Kenya' },
  { id: 145, cat: 'logistics', slug: 'matatu-crew-daily-revenue-reconciliation-portal-kenya', query: 'matatu crew daily revenue reconciliation portal', pain: 'Vehicle owners fighting with conductors over unexplained maintenance claims and shortfall targets.', hook: 'Fair Fleet Reconciliations: Daily Target Audits, Fuel Receipt Deductions, and Net Direct Bank Settlements.', h1: 'Matatu Crew Daily Revenue Reconciliation Portal in Kenya' },

  // Agriculture (146–160)
  { id: 146, cat: 'agriculture', slug: 'dairy-cooperative-milk-intake-weighbridge-software-kenya', query: 'dairy cooperative milk intake weighbridge software', pain: 'Clerks manipulating weight readings and skimming milk quantities during morning collection.', hook: 'Fraud-Proof Milk Intake: Digital Scale Integration, Thermal Receipt Printing, and Instant SMS to Farmers.', h1: 'Dairy Cooperative Milk Intake Weighbridge Software in Kenya' },
  { id: 147, cat: 'agriculture', slug: 'farmer-payment-payroll-loan-deductions-kenya', query: 'farmer payment payroll with loan deductions', pain: 'Taking weeks to deduct agrovet advances, artificial insemination fees, and SACCO shares from monthly farm checks.', hook: 'Automated Agribusiness Payroll: One-Click Deduction of Input Credits and Instant Bulk M-Pesa Disbursals.', h1: 'Farmer Payment Payroll with Loan Deductions in Kenya' },
  { id: 148, cat: 'agriculture', slug: 'agrovet-input-credit-management-system-kenya', query: 'agrovet input credit management system', pain: 'Selling seeds and fertilizer on credit to farmers and failing to recover balances at harvest time.', hook: 'Secure Agrovet Credit: Link Seed & Fertilizer Loans Directly to Farmer Crop/Milk Delivery Receivables.', h1: 'Agrovet Input Credit Management System in Kenya' },
  { id: 149, cat: 'agriculture', slug: 'coffee-tea-factory-produce-collection-app-kenya', query: 'coffee tea factory produce collection app', pain: 'Disputed kilograms on paper collection receipts leading to farmer protests at annual factory meetings.', hook: 'Tamper-Proof Factory Receipts: Instant Produce Logging with GPS-Stamped Weighing at Buying Centers.', h1: 'Coffee & Tea Factory Produce Collection App in Kenya' },
  { id: 150, cat: 'agriculture', slug: 'poultry-farm-egg-production-mortality-tracker-kenya', query: 'poultry farm egg production and mortality tracker', pain: 'Layers dropping egg production without the farm manager pinpointing feed quality or disease issues.', hook: 'Data-Driven Poultry Farming: Monitor Daily Laying Percentages, Feed Conversion Ratios, and Mortality Rates.', h1: 'Poultry Farm Egg Production & Mortality Tracker in Kenya' },
  { id: 151, cat: 'agriculture', slug: 'smart-greenhouse-iot-dashboard-kenya', query: 'smart greenhouse iot dashboard kenya', pain: 'Valuable crops scorching or getting waterlogged due to reliance on manual valve adjustments.', hook: 'Remote Greenhouse Monitoring: Live Soil Moisture Sensors, Automated Solenoid Valves, and Climate Alerts.', h1: 'Smart Greenhouse IoT Dashboard in Kenya' },
  { id: 152, cat: 'agriculture', slug: 'farm-to-fork-traceability-qr-code-system-kenya', query: 'farm to fork traceability qr code system', pain: 'Horticultural buyers refusing to sign export contracts without verifiable crop origin and chemical audit logs.', hook: 'GlobalGAP Traceability Engine: Scan-Ready QR Codes Revealing Harvest Dates, Field IDs, and Spray Logs.', h1: 'Farm-to-Fork Traceability QR Code System in Kenya' },
  { id: 153, cat: 'agriculture', slug: 'warehouse-receipt-system-grain-silo-tracking-kenya', query: 'warehouse receipt system grain silo tracking', pain: 'Maize and grain farmers disputing moisture deductions and bag counts when storing in regional silos.', hook: 'Trusted Warehouse Receipts: Moisture Content Adjustments, Bag Grading Logs, and Tradable Grain Tokens.', h1: 'Warehouse Receipt System & Grain Silo Tracking in Kenya' },
  { id: 154, cat: 'agriculture', slug: 'agronomist-field-visit-report-app-kenya', query: 'agronomist field visit report app kenya', pain: 'Field extension officers submitting vague paper reports weeks after pest infestations have already spread.', hook: 'Real-Time Agronomy Scouting: Geotagged Pest Photos, Immediate Chemical Recommendations, and Field Logs.', h1: 'Agronomist Field Visit Report App in Kenya' },
  { id: 155, cat: 'agriculture', slug: 'animal-feed-formulation-batch-costing-software-kenya', query: 'animal feed formulation and batch costing software', pain: 'Overspending on premixes and soy meal because manual ingredient batches fail to optimize nutritional costs.', hook: 'Least-Cost Feed Formulation: Maximize Nutritional Value While Cutting Raw Material Costs per Bag.', h1: 'Animal Feed Formulation & Batch Costing Software in Kenya' },
  { id: 156, cat: 'agriculture', slug: 'fresh-produce-export-phytosanitary-document-vault-kenya', query: 'fresh produce export phytosanitary document vault', pain: 'Costly shipping delays at European customs due to missing or expired KEPHIS inspection paperwork.', hook: 'Export Document Compliance: Centralized Phytosanitary Certificates, Inspection Checklists, and Expiry Reminders.', h1: 'Fresh Produce Export Phytosanitary Document Vault in Kenya' },
  { id: 157, cat: 'agriculture', slug: 'fish-farming-pond-water-quality-logger-kenya', query: 'fish farming pond water quality logger', pain: 'Catfish or tilapia dying in hatcheries due to undetected drops in dissolved oxygen and pH spikes.', hook: 'Smart Aquaculture Tracking: Water Quality Logs, Feeding Schedules, and Projected Harvest Biomass Models.', h1: 'Fish Farming Pond Water Quality Logger in Kenya' },
  { id: 158, cat: 'agriculture', slug: 'tractor-farm-machinery-hire-scheduling-kenya', query: 'tractor and farm machinery hire scheduling', pain: 'Farm equipment sitting idle while nearby farmers complain they cannot find a plow during planting season.', hook: 'Maximize Tractor Utilization: Acreage-Based Booking Calendars, Fuel Prepayments, and Operator Tracking.', h1: 'Tractor & Farm Machinery Hire Scheduling in Kenya' },
  { id: 159, cat: 'agriculture', slug: 'tree-seedling-nursery-pre-order-system-kenya', query: 'tree seedling nursery pre order system', pain: 'Nurseries growing thousands of seedlings without firm orders, leading to overgrowth and waste.', hook: 'Contract Tree Farming Portals: Collect Pre-Orders, Track Germination Batches, and Coordinate Bulk Distribution.', h1: 'Tree Seedling Nursery Pre-Order System in Kenya' },
  { id: 160, cat: 'agriculture', slug: 'livestock-vaccination-breeding-calendar-app-kenya', query: 'livestock vaccination and breeding calendar app', pain: 'Inbreeding problems and lost calves because heat cycles and vaccination boosters are recorded on paper.', hook: 'Smart Livestock Health Records: Heat Cycle Forecasts, Artificial Insemination Logs, and Vaccine Boosters.', h1: 'Livestock Vaccination & Breeding Calendar App in Kenya' },

  // Professional Services (161–175)
  { id: 161, cat: 'professional', slug: 'law-firm-matter-management-court-diary-kenya', query: 'law firm matter management court diary kenya', pain: 'Advocates missing court mentions or filing deadlines due to disorganized paper diary entries.', hook: 'Never Miss a Court Date: Centralized Cause-List Tracking, Case Diaries, and Instant Hearing SMS Reminders.', h1: 'Law Firm Matter Management & Court Diary in Kenya' },
  { id: 162, cat: 'professional', slug: 'advocate-client-account-reconciliation-software-kenya', query: 'advocate client account reconciliation software', pain: 'Commingling client settlement funds with operating capital, creating severe Law Society of Kenya (LSK) audit exposure.', hook: 'LSK Audit-Proof Accounting: Strict Client-Trust Account Separation, Billable Disbursements, and Ledgers.', h1: 'Advocate Client Account Reconciliation Software in Kenya' },
  { id: 163, cat: 'professional', slug: 'legal-billable-hours-retainer-billing-portal-kenya', query: 'legal billable hours and retainer billing portal', pain: 'Clients disputing legal fees and demand letters because billable hours and disbursements were never logged.', hook: 'Transparent Legal Invoicing: Real-Time Billable Time Tracking, Automated Retainer Depletion, and PDF Invoices.', h1: 'Legal Billable Hours & Retainer Billing Portal in Kenya' },
  { id: 164, cat: 'professional', slug: 'payroll-software-kra-nssf-shaf-housing-levy-kenya', query: 'payroll software with kra nssf shaf housing levy', pain: 'Miscalculating statutory deductions and remitting late, resulting in penalties from KRA and statutory bodies.', hook: 'Compliant Kenyan Payroll: Automated PAYE, NSSF Tier I/II, SHA, and Affordable Housing Levy Deductions.', h1: 'Payroll Software with KRA, NSSF & Housing Levy in Kenya' },
  { id: 165, cat: 'professional', slug: 'employee-leave-management-whatsapp-approval-kenya', query: 'employee leave management whatsapp approval kenya', pain: 'Disputed leave balances and staff taking unapproved time off during peak operations.', hook: 'One-Tap Leave Approvals: Staff Request Leave via WhatsApp; Managers Approve with Instant Balance Deduction.', h1: 'Employee Leave Management with WhatsApp Approval in Kenya' },
  { id: 166, cat: 'professional', slug: 'kra-withholding-tax-vat-filing-assistant-kenya', query: 'kra withholding tax and vat filing assistant', pain: 'Missing withholding VAT credit certificates (WHT) and scrambling to balance ledgers on the 20th of the month.', hook: 'Stress-Free Tax Filings: Automated Withholding Tax Trackers, VAT Input-Output Reconciliations, and Filer Tools.', h1: 'KRA Withholding Tax & VAT Filing Assistant in Kenya' },
  { id: 167, cat: 'professional', slug: 'applicant-tracking-system-recruitment-kenya', query: 'applicant tracking system recruitment kenya', pain: 'HR teams buried under 2,000 PDF resumes sent to a corporate Gmail inbox for a single job opening.', hook: 'Automated Candidate Screening: Filter Kenyan Resumes by Relevant Experience, Education, and Key Skills.', h1: 'Applicant Tracking System & Recruitment Software in Kenya' },
  { id: 168, cat: 'professional', slug: 'company-secretarial-annual-return-due-date-tracker-kenya', query: 'company secretarial annual return due date tracker', pain: 'Companies struck off by BRS (Business Registration Service) for missing annual statutory filings.', hook: 'Never Incur Registrar Fines: Automated Annual Return Reminders and Shareholder Register Portals.', h1: 'Company Secretarial Annual Return Due Date Tracker in Kenya' },
  { id: 169, cat: 'professional', slug: 'external-audit-working-papers-document-portal-kenya', query: 'external audit working papers document portal', pain: 'Clients sending financial documents over messy email attachments, delaying annual audit completions.', hook: 'Secure Audit Portals: Structured PBC Checklists with Encrypted Document Uploads.', h1: 'External Audit Working Papers Document Portal in Kenya' },
  { id: 170, cat: 'professional', slug: 'security-guard-patrol-tagging-shift-software-kenya', query: 'security guard patrol tagging shift software', pain: 'Guards sleeping on night shifts and security agencies losing client contracts due to unverified patrols.', hook: 'Verifiable Guard Patrols: NFC Tag Checkpoints, Incident Photo Logging, and Real-Time Control Room Feeds.', h1: 'Security Guard Patrol Tagging & Shift Software in Kenya' },
  { id: 171, cat: 'professional', slug: 'cleaning-service-site-inspection-quality-audit-app-kenya', query: 'cleaning service site inspection quality audit app', pain: 'Corporate facilities complaining of dirty bathrooms and untracked janitorial attendance.', hook: 'Proof of Cleanliness: Scheduled Inspection Checklists, Geotagged Cleaner Check-ins, and Deficiency Logs.', h1: 'Cleaning Service Site Inspection & Quality Audit App in Kenya' },
  { id: 172, cat: 'professional', slug: 'tender-preparation-checklist-document-tracker-kenya', query: 'tender preparation checklist and document tracker', pain: 'Disqualification from lucrative government tenders due to a single missing PIN or Tax Compliance Certificate.', hook: 'Win More Tenders: Pre-Flight Document Checklists, Expiry Notifications, and Bid Pricing Calculators.', h1: 'Tender Preparation Checklist & Document Tracker in Kenya' },
  { id: 173, cat: 'professional', slug: 'translation-transcription-agency-workflow-kenya', query: 'translation and transcription agency workflow', pain: 'Managing multi-language freelance transcribers with missed deadlines and disorganized audio files.', hook: 'Streamlined Language Workflows: Secure Audio Ingestion, Word-Count Billing, and Milestones for Translators.', h1: 'Translation & Transcription Agency Workflow in Kenya' },
  { id: 174, cat: 'professional', slug: 'insurance-agency-policy-renewal-reminder-engine-kenya', query: 'insurance agency policy renewal reminder engine', pain: 'Lapsed motor and health insurance policies because brokers forgot to call clients 30 days prior.', hook: 'Zero-Lapse Insurance Renewals: Automated WhatsApp & SMS Policy Expiry Warnings with Direct Payment Links.', h1: 'Insurance Agency Policy Renewal Reminder Engine in Kenya' },
  { id: 175, cat: 'professional', slug: 'debt-collection-agency-case-management-software-kenya', query: 'debt collection agency case management software', pain: 'Auctioneers and debt collectors losing track of debtor installment promises, call recordings, and field notices.', hook: 'Recover Debts Faster: Structured Promise-to-Pay Trackers, Demand Notice Logs, and Field Agent Updates.', h1: 'Debt Collection Agency Case Management Software in Kenya' },

  // Beauty & Wellness (176–185)
  { id: 176, cat: 'beauty', slug: 'salon-commission-tracking-chair-rental-split-kenya', query: 'salon commission tracking and chair rental split', pain: 'Stylists fighting over client commissions and disputes over who used salon-provided hair treatments.', hook: 'Peace in Your Salon: Automated Stylist Commission Splits, Chair Rental Dues, and Product Usage Logs.', h1: 'Salon Commission Tracking & Chair Rental Split in Kenya' },
  { id: 177, cat: 'beauty', slug: 'spa-appointment-booking-system-deposit-kenya', query: 'spa appointment booking system with deposit kenya', pain: 'Clients booking slots at luxury spas and failing to show up, leaving massage therapists sitting idle.', hook: 'Zero No-Shows: Mandatory M-Pesa Commitment Deposits During Online Booking to Secure Appointment Slots.', h1: 'Spa Appointment Booking System with Deposit in Kenya' },
  { id: 178, cat: 'beauty', slug: 'barbershop-queue-management-app-nairobi', query: 'barbershop queue management app nairobi', pain: 'Saturday afternoon walk-in congestion causing frustrated clients to leave for competitor shops.', hook: 'Virtual Barbershop Queue: Let Clients Reserve Their Spot from Home and Arrive Right When the Chair Opens.', h1: 'Barbershop Queue Management App in Nairobi' },
  { id: 179, cat: 'beauty', slug: 'gym-membership-turnstile-biometric-access-kenya', query: 'gym membership turnstile biometric access kenya', pain: 'Non-paying gym users slipping past reception and members sharing access cards with friends.', hook: 'Protect Gym Revenue: Biometric Turnstiles Linked Directly to M-Pesa Subscription Status.', h1: 'Gym Membership Turnstile & Biometric Access in Kenya' },
  { id: 180, cat: 'beauty', slug: 'personal-trainer-session-package-depletion-app-kenya', query: 'personal trainer session package depletion app', pain: 'Trainers and clients arguing over how many workout sessions are left on an expired monthly package.', hook: 'Track Training Sessions: Transparent Session Punch-Cards, Workout Plan Logging, and Renewal Reminders.', h1: 'Personal Trainer Session Package Depletion App in Kenya' },
  { id: 181, cat: 'beauty', slug: 'nail-parlour-design-catalogue-booking-kenya', query: 'nail parlour design catalogue and booking', pain: 'Clients arriving with elaborate Pinterest designs that take twice as long as the booked slot allowed.', hook: 'Smart Nail Bookings: Visual Style Selectors with Time and Price Add-ons to Prevent Appointment Delays.', h1: 'Nail Parlour Design Catalogue & Booking in Kenya' },
  { id: 182, cat: 'beauty', slug: 'bridal-makeup-artist-booking-deposit-escrow-kenya', query: 'bridal makeup artist booking deposit escrow', pain: 'Brides changing wedding plans at the last minute and demanding immediate refunds after dates were blocked.', hook: 'Secure Bridal Bookings: Clear Contract E-Signatures, Staged Milestone Deposits, and Date Reservation.', h1: 'Bridal Makeup Artist Booking & Deposit Escrow in Kenya' },
  { id: 183, cat: 'beauty', slug: 'yoga-pilates-studio-class-slot-booking-engine-kenya', query: 'yoga pilates studio class slot booking engine', pain: 'Studio overcrowding during popular evening classes while morning sessions run empty.', hook: 'Balanced Class Capacities: Live Mat Bookings, Automated Waitlists, and Flexible Class Pack Passes.', h1: 'Yoga & Pilates Studio Class Slot Booking Engine in Kenya' },
  { id: 184, cat: 'beauty', slug: 'salon-retail-inventory-tracking-software-kenya', query: 'salon retail inventory tracking software', pain: 'Expensive imported hair serums and shampoos vanishing from salon display shelves without record.', hook: 'Stop Retail Shrinkage: Barcode Sales Tracking for Front Displays and Back-Bar Treatment Deductions.', h1: 'Salon Retail Inventory Tracking Software in Kenya' },
  { id: 185, cat: 'beauty', slug: 'tattoo-studio-consent-form-booking-software-kenya', query: 'tattoo studio consent form and booking software', pain: 'Legal disputes over client age or aftercare compliance alongside lost revenue from missed sittings.', hook: 'Professional Tattoo Operations: Digital Medical Consent Waivers, Photo Portfolios, and Upfront Deposits.', h1: 'Tattoo Studio Consent Form & Booking Software in Kenya' },

  // Churches & Non-Profits (186–195)
  { id: 186, cat: 'nonprofit', slug: 'church-tithe-offering-mpesa-tracking-software-kenya', query: 'church tithe and offering mpesa tracking software', pain: 'Uncategorized Paybill remittances where finance teams cannot tell tithes apart from building fund pledges.', hook: 'Transparent Church Giving: Auto-Tag Tithes, Offerings, and Building Pledges with Instant Donor Receipts.', h1: 'Church Tithe & Offering M-Pesa Tracking Software in Kenya' },
  { id: 187, cat: 'nonprofit', slug: 'church-member-directory-cell-group-portal-kenya', query: 'church member directory and cell group portal', pain: 'New visitors slipping through the cracks without follow-up and cell group leaders keeping paper registers.', hook: 'Nurture Your Congregation: Centralized Member Profiles, First-Timer Workflows, and Home Fellowship Rosters.', h1: 'Church Member Directory & Cell Group Portal in Kenya' },
  { id: 188, cat: 'nonprofit', slug: 'ngo-donor-grant-tracking-multi-currency-ledger-kenya', query: 'ngo donor grant tracking multi currency ledger', pain: 'Losing foreign donor funding due to sloppy expenditure reporting across USD, EUR, and KSh currencies.', hook: 'Donor-Compliant NGO Accounting: Multi-Currency Budget Tracking, Expense Tagging, and Audit Statements.', h1: 'NGO Donor Grant Tracking & Multi-Currency Ledger in Kenya' },
  { id: 189, cat: 'nonprofit', slug: 'prepaid-water-kiosk-smart-card-system-kenya', query: 'prepaid water kiosk smart card system kenya', pain: 'Water vendors pocketing cash collections and community water projects falling into disrepair.', hook: 'Automate Community Water: Solar-Powered RFID Dispensers Dispensing Clean Water by the Litre.', h1: 'Prepaid Water Kiosk Smart Card System in Kenya' },
  { id: 190, cat: 'nonprofit', slug: 'charity-project-milestone-verification-portal-kenya', query: 'charity project milestone verification portal', pain: 'Donors questioning whether their charitable contributions were actually used to drill boreholes or buy desks.', hook: 'Transparent Donor Impact: Geotagged Milestone Photos, Supplier Receipts, and Real-Time Project Logs.', h1: 'Charity Project Milestone Verification Portal in Kenya' },
  { id: 191, cat: 'nonprofit', slug: 'medical-emergency-mchango-fundraiser-pledge-board-kenya', query: 'medical emergency mchango fundraiser pledge board', pain: 'Managing funeral or surgery fundraisers on chaotic WhatsApp groups with unverifiable pledge lists.', hook: 'Professional Mchango Campaigns: Live Public Leaderboards, Direct Paybill Verification, and Zero Suspicion.', h1: 'Medical Emergency Mchango Fundraiser Pledge Board in Kenya' },
  { id: 192, cat: 'nonprofit', slug: 'church-attendance-tracking-visitor-follow-up-kenya', query: 'church attendance tracking and visitor follow up', pain: 'Disorganized physical visitor books resulting in less than 5% of church first-timers ever returning.', hook: 'Automated Pastoral Care: SMS Greetings to Visitors Within 2 Hours and Task Assignments to Follow-Up Teams.', h1: 'Church Attendance Tracking & Visitor Follow-Up in Kenya' },
  { id: 193, cat: 'nonprofit', slug: 'volunteer-onboarding-background-check-app-kenya', query: 'volunteer onboarding and background check app', pain: 'Placing unvetted volunteers into sensitive community and children programs without proper records.', hook: 'Safe Volunteer Mobilization: Digital Application Forms, Police Clearance Uploads, and Roster Schedules.', h1: 'Volunteer Onboarding & Background Check App in Kenya' },
  { id: 194, cat: 'nonprofit', slug: 'youth-vocational-skills-class-registration-portal-kenya', query: 'youth vocational skills class registration portal', pain: 'Community empowerment hubs running oversubscribed vocational classes with incomplete student registers.', hook: 'Empowerment Hub Management: Self-Service Course Enrollments, Attendance Badges, and Certificate Records.', h1: 'Youth Vocational Skills Class Registration Portal in Kenya' },
  { id: 195, cat: 'nonprofit', slug: 'relief-food-distribution-biometric-verification-kenya', query: 'relief food distribution biometric verification', pain: 'Deserving families missing food parcels due to unscrupulous local leaders double-registering relatives.', hook: 'Targeted Relief Aid: Biometric & National ID Food Parcel Issuance Logs with Geo-Tagged Verification.', h1: 'Relief Food Distribution Biometric Verification in Kenya' },

  // Construction (196–200)
  { id: 196, cat: 'construction', slug: 'contractor-bill-of-quantities-bq-expense-tracker-kenya', query: 'contractor bill of quantities bq expense tracker', pain: 'Project budget overruns discovered only after the money is gone because site costs were not tracked against the BQ.', hook: 'Control Site Costs: Compare Live Material and Labor Outflows Against Bill of Quantities Line Items.', h1: 'Contractor Bill of Quantities & BQ Expense Tracker in Kenya' },
  { id: 197, cat: 'construction', slug: 'construction-site-casual-labor-daily-clock-in-app-kenya', query: 'construction site casual labor daily clock in app', pain: 'Ghost workers on construction payrolls created by complicit site foremen padding muster rolls.', hook: 'Eliminate Ghost Workers: Photo Biometric Morning Clock-ins and Direct-to-Phone End-of-Day M-Pesa Wages.', h1: 'Construction Site Casual Labor Daily Clock-In App in Kenya' },
  { id: 198, cat: 'construction', slug: 'quarry-ballast-truck-weighbridge-ticketing-software-kenya', query: 'quarry ballast truck weighbridge ticketing software', pain: 'Sand and ballast trucks leaving mining sites overloaded or under-billed due to manual paper ticketing.', hook: 'Tamper-Proof Quarry Operations: Integrated Weighbridge Ticketing, License Plate Logging, and Cashless Billing.', h1: 'Quarry Ballast Truck Weighbridge Ticketing Software in Kenya' },
  { id: 199, cat: 'construction', slug: 'architect-client-review-drawing-approval-portal-kenya', query: 'architect client review drawing approval portal', pain: 'Conflicting design change requests exchanged across buried email chains delaying construction approvals.', hook: 'Structured Design Reviews: Centralized Blueprint Viewers, Version Control, and Timestamped Client Approvals.', h1: 'Architect Client Review & Drawing Approval Portal in Kenya' },
  { id: 200, cat: 'construction', slug: 'subcontractor-milestone-retention-payment-system-kenya', query: 'subcontractor milestone retention payment system', pain: 'Disputes between main contractors and finishing subcontractors over completed milestones and retained funds.', hook: 'Clear Subcontractor Milestones: Photo Evidence Submissions, Defect Rectification Logs, and Staged Payouts.', h1: 'Subcontractor Milestone Retention Payment System in Kenya' },
];

// ─── Build all pages ─────────────────────────────────────────────────────────

const allPages = [];

// Add the 2 fully detailed pages
for (const pageDef of PAGES) {
  allPages.push(generatePage(pageDef));
}

// Add the 198 compact pages
for (const def of COMPACT_PAGES) {
  const expanded = generateCompactPage(def.id, def.cat, def.slug, def.query, def.pain, def.hook, def.h1);
  allPages.push(generatePage(expanded));
}

// ─── Write output ────────────────────────────────────────────────────────────

const outputPath = path.join(__dirname, '..', 'app', 'data', 'custom-landings', 'pages-data.json');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(allPages, null, 2));

console.log(`✅ Generated ${allPages.length} landing pages → ${outputPath}`);
console.log(`   File size: ${(fs.statSync(outputPath).size / 1024 / 1024).toFixed(2)} MB`);
