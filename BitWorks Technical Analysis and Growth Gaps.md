# BitWorks Technical Analysis and Growth Gaps

*Based on the public sitemap and a fetch of the homepage. No Search Console or analytics data was available, so findings are inferred from what is public.*

## Bottom line

The site has a lot of pages and not much of a funnel. It looks built for rankings, not for closing deals. Several of the biggest problems are fixable within a week.

## Technical problems, in order of severity

1. **The homepage canonicalizes to /us.** The root (priority 1.0 in the sitemap) serves US enterprise copy with `canonical: /us`. Kenyan and US audiences are competing inside one site, and Google is told the Kenyan homepage is not the real one. Pick a primary market for the root and use hreflang properly for the rest.
2. **Scaled-page risk.** The sitemap has well over 2,000 URLs, most of them templated:
   - about 480 error-code pages (8 providers × 60 codes)
   - about 180 build pages (15 integrations × 12 frameworks)
   - hundreds of "compare" pages, many against competitors that look invented (`pesapal-kenya-vs-savannah-cloud-cloud`, `vs-biashara-pro-pay`, `vs-nairobi-tech-pay`)
   - 140 compliance pages named `kra-compliance-guide-1`, `-2`, and so on
   - about 200 glossary variants ("production failure modes edge cases", "interoperability telco switch")

   Google's spam policies target this pattern, and a new domain with thousands of near-duplicate pages is exactly what gets suppressed. Audit each template for unique, useful content. Noindex or delete the weak ones, starting with the fake-competitor comparisons. Keep the pages with real code and real error fixes, because those can rank.
3. **Kenya pages duplicated under /us and /uk.** Examples are `/us/school-bus-tracking-app-parents-kenya` and `/uk/church-tithe…-kenya`. A US buyer searching for a Kenyan school bus app does not exist. These pages cannibalize the originals and dilute crawl budget. Remove the /us and /uk copies of anything Kenya-specific.
4. **Sitemap hygiene.**
   - About 95% of URLs share one `lastmod` (2026-11-10T06:13:52), so Google will treat it as meaningless.
   - Two blog URLs appear twice with different dates.
   - `priority` and `changefreq` are ignored by Google.
   - Split the sitemap into an index by section (build, errors, compare, hire, and so on) so Search Console shows which sections get indexed.
5. **Broken link graph.** The nav links to pages that are not in the sitemap: `/us/custom-software-development`, `/us/mobile-apps`, `/us/ai-automation`, `/us/seo-marketing`, `/services/mobile-app-development`, `/portfolio/pentao-sacco` and the other case studies, `/privacy`, `/terms`. The money pages and case studies are missing while thousands of long-tail pages are listed. The homepage also advertises "32 industries" and the sitemap has about 25. Make sure the pages that sell are indexed and internally linked.

## Credibility risks

The homepage makes claims that enterprise buyers will check, and some are risky if they cannot be backed up:

- ISO 27001 and SOC 2 Type II. Procurement teams ask for the certificate or report. If you do not hold them, remove the claims now. This is legal exposure as well as a trust problem.
- "Top 3.5% talent", "Upwork Top Rated Plus", "Clutch 4.9". The Clutch link goes to clutch.co, not your profile.
- Logos for HubSpot, BlaBlaCar and Roomster, plus Stripe, Google Cloud and Microsoft "partner" badges. Show these only where real.
- Two case studies use Unsplash stock photos and round metrics ("+200% bookings", "50% waste reduction").

The strongest proof is the real work: Penta-O SACCO, HaoSwipe, M-Pesa and Daraja depth, and your own tools. Lead with that and name real client outcomes.

## Gaps worth bridging

1. **Pick one beachhead.** The best asset is Kenyan payments and compliance engineering: M-Pesa Daraja, eTIMS, Pesapal, SACCO systems. Hundreds of pages cover it, but the homepage does not sell it. There is no productized offer with a price, such as "M-Pesa integration, fixed price, live in 14 days".
2. **No conversion path beyond one contact form.** Add a pricing or "how we price" page, a booking link, a quote calculator (the `/cost` pages could feed it), and a free diagnostic such as an M-Pesa integration health check or eTIMS readiness audit.
3. **Thin proof.** The portfolio needs full case studies: problem, stack, metrics, and a named client quote. A few video testimonials would help a lot.
4. **No recurring revenue.** The calculators and the Daraja error decoder are good lead magnets. Turn them into products (reconciliation, payroll, SACCO SaaS) and add monthly support and retainer plans.
5. **Missing East Africa reach.** City pages cover only 4 cities. Add Nakuru, Eldoret and Thika, plus Dar es Salaam and Kigali for payments.
6. **Founder and team visibility.** There is no E-E-A-T signal. Add real bios, GitHub, talks, and technical write-ups. The blog has only about 17 posts and is the weakest area given how much else exists.

## On the $2M target

That is about $167k a month. SEO from a new site will not get there in 12 months, so it cannot be the main plan. Rough math:

- **Staff augmentation and dedicated squads for US/UK clients:** 15 to 20 clients at $8k to $12k a month is $1.5M to $2.4M a year. This is the realistic route, and it is what the /us pages are aiming at.
- **Productized Kenyan integrations:** about $3k to $15k each. Good for cash flow and proof, but at that price you would need over 130 deals a year for $2M on their own.
- **Channels that move revenue in year one:** outbound to CTOs, Clutch and Upwork profiles, partnerships with Kenyan fintechs, and referrals. Use SEO to support these.

## Next 30 days

1. Remove unverifiable certifications and logos.
2. Fix the root canonical and hreflang.
3. Noindex or delete the weak templated pages, starting with the fake comparisons.
4. Get the money pages and case studies into the sitemap and the nav.
5. Publish three real case studies.
6. Launch one productized offer with a price.
7. Start outbound to 50 targeted prospects a week.

## Open question

Is the $2M meant to come mostly from USD or UK clients, or from Kenyan and East African ones? That decides which half of the site gets the investment.

## 200+ Pages That Sell: SEO-Rich Page Plan

This plan replaces volume with buying intent. Each row gives the URL, the primary keyword to target, and a title tag (add `  | BitWorks `, keep the full title under about 60 characters). Where a page already exists in your sitemap, upgrade it instead of creating a duplicate. Rows 1 to 68 are below, with the remaining clusters following in order.

### The blueprint every page must meet

A page earns its place in the index only if it clears this bar. Anything that cannot should stay unpublished or noindexed.

1. A unique H1 containing the primary keyword, and a unique opening paragraph that states who it is for and the outcome.
2. 600 to 1,200 words of copy specific to that page, or a working tool or calculator. Swapping a city or framework name into a template does not count.
3. A real price range in KES and USD, a timeline, and what is included.
4. One real proof element: a named case study, screenshot, code sample, or measured result.
5. Five to eight genuine FAQs marked up with FAQPage schema, plus Service (or Product), Organization and BreadcrumbList schema.
6. A call to action above the fold, WhatsApp button, and booking link.
7. At least three internal links: up to the hub, across to a related page, and down to a case study.
8. A self-referencing canonical, and hreflang if a regional variant exists.

**Meta description formula (150 to 155 characters):** outcome, then proof or price, then a call to action. Example: "Go live with M-Pesa STK Push in 14 days. Fixed price from KES 45,000, Daraja approval support included. Get a quote today."

### Cluster A: Core service pages (1 to 20)

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 1 | /services/mpesa-integration-kenya | m-pesa integration kenya | M-Pesa Integration Kenya: STK Push, C2B, B2C in 14 Days |
| 2 | /services/custom-software-development-kenya | custom software development kenya | Custom Software Development Company in Kenya |
| 3 | /services/mobile-app-development-kenya | mobile app development kenya | Mobile App Development Kenya: iOS, Android, Flutter |
| 4 | /services/website-development-kenya | website development kenya | Website Development Kenya: Fast, SEO-Ready, M-Pesa Ready |
| 5 | /services/ecommerce-website-kenya | ecommerce website developer kenya | E-commerce Website Kenya with M-Pesa and Card Checkout |
| 6 | /services/erp-software-kenya | custom erp software kenya | Custom ERP Software Kenya for SMEs and Enterprises |
| 7 | /services/saas-development-kenya | saas development company kenya | SaaS Development Company in Kenya: MVP to Scale |
| 8 | /services/api-integration-kenya | api integration services kenya | API Integration Services Kenya: Payments, KRA, SMS |
| 9 | /services/ai-chatbot-whatsapp-kenya | whatsapp chatbot kenya | WhatsApp AI Chatbot for Kenyan Businesses |
| 10 | /services/ai-automation-kenya | business process automation kenya | Business Process Automation in Kenya with AI and n8n |
| 11 | /services/data-analytics-kenya | data analytics services kenya | Data Analytics and BI Dashboards in Kenya |
| 12 | /services/seo-services-kenya | seo company nairobi | SEO Company Nairobi: Technical SEO That Brings Leads |
| 13 | /services/devops-cloud-kenya | devops services kenya | DevOps and Cloud Hosting Services in Kenya |
| 14 | /services/cybersecurity-kenya | vulnerability assessment kenya | Cybersecurity and Penetration Testing in Kenya |
| 15 | /services/ui-ux-design-kenya | ui ux design agency nairobi | UI/UX Design Agency Nairobi for Apps and SaaS |
| 16 | /services/software-maintenance-support-kenya | software maintenance and support kenya | Software Maintenance and Support Retainers in Kenya |
| 17 | /services/mvp-development-kenya | mvp development kenya startups | MVP Development for Kenyan Startups in 8 Weeks |
| 18 | /services/legacy-system-modernization-kenya | legacy system modernization kenya | Legacy System Modernization in Kenya |
| 19 | /services/fintech-software-development-kenya | fintech software development kenya | Fintech Software Development Company in Kenya |
| 20 | /services/staff-augmentation-kenya | software developers for hire kenya | Hire Software Developers in Kenya: Dedicated Teams |

### Cluster B: Productized offers with a fixed price (21 to 45)

These are your fastest route to revenue. A buyer who searches "M-Pesa integration cost" wants a number and a timeline, not a services menu.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 21 | /offers/mpesa-stk-push-14-days | mpesa stk push integration | M-Pesa STK Push Integration: Fixed Price, Live in 14 Days |
| 22 | /offers/daraja-go-live-support | safaricom daraja go live | Daraja Go-Live Support: Pass Safaricom Approval Fast |
| 23 | /offers/mpesa-paybill-reconciliation | paybill reconciliation software | Automated Paybill and Till Reconciliation Software |
| 24 | /offers/etims-integration-sprint | etims integration kenya | KRA eTIMS Integration Sprint for POS and ERP |
| 25 | /offers/etims-readiness-audit | etims compliance audit | eTIMS Readiness Audit: Fix Invoice Rejections |
| 26 | /offers/sacco-system-launch | sacco software kenya | SACCO Core System Launch Package |
| 27 | /offers/chama-app-package | chama management app | Chama Management App with M-Pesa Contributions |
| 28 | /offers/school-fees-mpesa-package | school fees payment system kenya | School Fees M-Pesa Collection System |
| 29 | /offers/pos-etims-package | pos system kenya etims | eTIMS-Compliant POS System for Kenyan Retailers |
| 30 | /offers/online-store-in-14-days | build online store kenya | Online Store in 14 Days with M-Pesa Checkout |
| 31 | /offers/whatsapp-order-bot | whatsapp order bot kenya | WhatsApp Ordering Bot with M-Pesa Payments |
| 32 | /offers/b2c-bulk-payout-system | bulk mpesa payments b2c | Bulk M-Pesa B2C Payout System |
| 33 | /offers/subscription-billing-mpesa | recurring payments mpesa | Recurring Billing and Subscriptions on M-Pesa |
| 34 | /offers/payment-gateway-integration-pack | pesapal paystack flutterwave integration | Payment Gateway Integration: Pesapal, Paystack, Flutterwave |
| 35 | /offers/sms-notifications-setup | bulk sms api integration kenya | SMS Notification Setup with Africa's Talking |
| 36 | /offers/ussd-app-development | ussd app development kenya | USSD App Development in Kenya |
| 37 | /offers/payroll-system-kenya | payroll software kenya | Payroll Software with PAYE, NSSF, SHIF, Housing Levy |
| 38 | /offers/property-management-system | property management software kenya | Property Management System with M-Pesa Rent Collection |
| 39 | /offers/hospital-clinic-system | clinic management software kenya | Clinic Management System with SHA Claims |
| 40 | /offers/logistics-tracking-system | fleet management software kenya | Fleet and Delivery Tracking Software for Kenya |
| 41 | /offers/ai-customer-support-agent | ai customer support kenya | AI Customer Support Agent for Kenyan Businesses |
| 42 | /offers/website-seo-rescue | website seo audit kenya | Website SEO Rescue: Technical Audit and Fix Plan |
| 43 | /offers/website-speed-optimization | website speed optimization kenya | Website Speed Optimization for Core Web Vitals |
| 44 | /offers/security-audit-package | website security audit kenya | Website and App Security Audit Package |
| 45 | /offers/dpa-compliance-package | data protection act compliance kenya | Data Protection Act Compliance Package for ODPC |

### Cluster C: Pricing and cost pages (46 to 68)

Price pages convert because they match late-stage searches. Publish honest ranges, show what moves the price, and end each page with a quote request.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 46 | /pricing | software development pricing kenya | Software Development Pricing in Kenya |
| 47 | /pricing/website | website cost kenya | How Much a Website Costs in Kenya (2026 Price List) |
| 48 | /pricing/ecommerce-website | ecommerce website cost kenya | E-commerce Website Cost in Kenya: Real Price Ranges |
| 49 | /pricing/mobile-app | mobile app development cost kenya | Mobile App Development Cost in Kenya |
| 50 | /pricing/mpesa-integration | mpesa integration cost | M-Pesa API Integration Cost in Kenya |
| 51 | /pricing/etims-integration | etims integration cost | KRA eTIMS Integration Cost for Businesses |
| 52 | /pricing/erp-software | erp software cost kenya | ERP Software Cost in Kenya by Business Size |
| 53 | /pricing/sacco-software | sacco software cost kenya | SACCO Software Cost in Kenya |
| 54 | /pricing/school-management-system | school management system cost kenya | School Management System Cost in Kenya |
| 55 | /pricing/hospital-management-system | hospital management software cost kenya | Hospital Management System Cost in Kenya |
| 56 | /pricing/pos-system | pos system cost kenya | POS System Cost in Kenya: Hardware and Software |
| 57 | /pricing/custom-software | custom software development cost | Custom Software Development Cost: What Drives the Price |
| 58 | /pricing/saas-mvp | saas mvp cost | SaaS MVP Development Cost for Startups |
| 59 | /pricing/ai-chatbot | ai chatbot cost kenya | AI Chatbot Development Cost in Kenya |
| 60 | /pricing/seo-retainer | seo pricing nairobi | SEO Pricing in Nairobi: Packages and Retainers |
| 61 | /pricing/hosting-vps | vps hosting cost kenya | VPS and Cloud Hosting Cost in Kenya |
| 62 | /pricing/maintenance-retainer | software maintenance cost | Software Maintenance Retainer Cost |
| 63 | /pricing/dedicated-developer-monthly | cost to hire developer kenya | Cost to Hire a Developer in Kenya per Month |
| 64 | /pricing/hire-developers-usd | offshore developer rates africa | Offshore Developer Rates from Africa in USD |
| 65 | /pricing/fixed-price-vs-retainer | fixed price vs time and materials | Fixed Price vs Retainer for Software Projects |
| 66 | /pricing/website-maintenance | website maintenance cost kenya | Website Maintenance Cost in Kenya |
| 67 | /pricing/ussd-app | ussd application cost kenya | USSD Application Development Cost in Kenya |
| 68 | /pricing/data-dashboard | power bi dashboard cost | Business Intelligence Dashboard Cost |

### Cluster D: Industry solution pages (69 to 93)

Each page should cover one industry's real workflow: the problem, the features it needs, the integrations (M-Pesa, eTIMS, SMS), a price range, and a case example. These replace the generic industry pages.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 69 | /solutions/sacco-software-kenya | sacco management system kenya | SACCO Management System in Kenya with Mobile Banking |
| 70 | /solutions/chama-software-kenya | chama management software | Chama Software: Contributions, Loans, Reports |
| 71 | /solutions/loan-management-software-kenya | loan management software kenya | Loan Management Software for Kenyan Lenders |
| 72 | /solutions/school-management-software-kenya | school management software kenya | School Management Software with CBC Reports and Fees |
| 73 | /solutions/clinic-hospital-software-kenya | hospital management system kenya | Hospital and Clinic Management Software in Kenya |
| 74 | /solutions/pharmacy-pos-kenya | pharmacy software kenya | Pharmacy POS and Inventory Software for Kenya |
| 75 | /solutions/property-management-kenya | property management software nairobi | Property Management Software Nairobi with Rent Collection |
| 76 | /solutions/hotel-booking-system-kenya | hotel booking system kenya | Hotel Booking Engine for Kenyan Hotels and Lodges |
| 77 | /solutions/restaurant-pos-kenya | restaurant pos kenya | Restaurant POS and Digital Menu Software in Kenya |
| 78 | /solutions/retail-pos-inventory-kenya | retail inventory software kenya | Retail POS and Inventory Software for Kenya |
| 79 | /solutions/hardware-store-software-kenya | hardware store software kenya | Hardware Store Software: Stock, Credit, eTIMS |
| 80 | /solutions/matatu-fleet-management | matatu management system | Matatu and Sacco Fleet Management System |
| 81 | /solutions/logistics-courier-software-kenya | courier software kenya | Courier and Logistics Software with Waybill Tracking |
| 82 | /solutions/car-hire-software-kenya | car hire software kenya | Car Hire Booking and Fleet Software for Kenya |
| 83 | /solutions/law-firm-software-kenya | law firm software kenya | Law Firm Practice Management Software in Kenya |
| 84 | /solutions/church-management-software-kenya | church management software kenya | Church Management Software with M-Pesa Giving |
| 85 | /solutions/ngo-donor-management-kenya | ngo management software kenya | NGO Donor and Grant Management Software in Kenya |
| 86 | /solutions/agribusiness-software-kenya | agritech software kenya | Agribusiness and Farm Management Software in Kenya |
| 87 | /solutions/dairy-cooperative-software-kenya | dairy cooperative software | Dairy Cooperative Milk Collection and Payment Software |
| 88 | /solutions/insurance-agency-software-kenya | insurance agency software kenya | Insurance Agency Software with Renewal Reminders |
| 89 | /solutions/gym-membership-software-kenya | gym management software kenya | Gym Membership and Access Control Software in Kenya |
| 90 | /solutions/event-ticketing-kenya | event ticketing platform kenya | Event Ticketing Platform with M-Pesa and QR Check-In |
| 91 | /solutions/security-company-software-kenya | guard patrol software kenya | Security Guard Patrol and Shift Management Software |
| 92 | /solutions/construction-management-software-kenya | construction management software kenya | Construction Management Software for Kenyan Contractors |
| 93 | /solutions/salon-spa-booking-kenya | salon booking software kenya | Salon and Spa Booking Software with Deposits |

### Cluster E: Real decision and comparison pages (94 to 113)

Replace the invented-competitor comparisons with comparisons buyers actually search. Each page needs a clear recommendation, a decision table, and a call to action.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 94 | /compare/pesapal-vs-paystack-vs-flutterwave-kenya | pesapal vs paystack vs flutterwave | Pesapal vs Paystack vs Flutterwave in Kenya (2026) |
| 95 | /compare/daraja-direct-vs-payment-gateway | daraja vs payment gateway | Daraja Direct vs Payment Gateway: Which to Use |
| 96 | /compare/daraja-vs-kopo-kopo-vs-tingg | kopo kopo vs daraja | Daraja vs Kopo Kopo vs Tingg for Kenyan Merchants |
| 97 | /compare/buy-goods-till-vs-paybill | till vs paybill | Buy Goods Till vs Paybill: Fees and Which to Choose |
| 98 | /compare/stk-push-vs-c2b | stk push vs c2b | STK Push vs C2B: Which M-Pesa API Fits Your Business |
| 99 | /compare/etims-vscu-vs-oscu | etims vscu vs oscu | eTIMS VSCU vs OSCU: Which One Your Business Needs |
| 100 | /compare/custom-software-vs-off-the-shelf-kenya | custom vs off the shelf software | Custom Software vs Off-the-Shelf for Kenyan SMEs |
| 101 | /compare/in-house-vs-outsourced-developers-kenya | outsource software development kenya | In-House vs Outsourced Developers in Kenya |
| 102 | /compare/freelancer-vs-software-company-kenya | freelancer vs software company | Freelancer vs Software Company: Risks and Costs |
| 103 | /compare/wordpress-vs-custom-website-kenya | wordpress vs custom website | WordPress vs Custom Website for Kenyan Businesses |
| 104 | /compare/shopify-vs-woocommerce-vs-custom-kenya | shopify vs woocommerce kenya | Shopify vs WooCommerce vs Custom Store in Kenya |
| 105 | /compare/flutter-vs-react-native-kenya | flutter vs react native | Flutter vs React Native for African Markets |
| 106 | /compare/native-app-vs-pwa-kenya | pwa vs native app | PWA vs Native App: What Kenyan Users Need |
| 107 | /compare/laravel-vs-nodejs-fintech | laravel vs node.js fintech | Laravel vs Node.js for Fintech and Payments |
| 108 | /compare/fixed-price-vs-dedicated-team | fixed price vs dedicated team | Fixed Price vs Dedicated Team: How to Choose |
| 109 | /compare/offshore-africa-vs-india-vs-eastern-europe | offshore development africa vs india | Offshore Development: Africa vs India vs Eastern Europe |
| 110 | /compare/kenya-vs-nigeria-vs-south-africa-developers | hire developers in africa | Hiring Developers in Kenya vs Nigeria vs South Africa |
| 111 | /compare/sacco-software-vendors-kenya | best sacco software kenya | Best SACCO Software in Kenya: How to Choose |
| 112 | /compare/best-pos-systems-kenya | best pos system kenya | Best POS Systems in Kenya for eTIMS Compliance |
| 113 | /compare/best-software-companies-nairobi | software companies in nairobi | Best Software Development Companies in Nairobi |

### Cluster F: Case studies (114 to 125)

Rows 114 to 117 exist on your site and need real clients, screenshots and measured results in place of stock images. Rows 118 to 125 are written as each real project is documented, with client permission.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 114 | /case-studies/penta-o-sacco-core-banking | sacco mobile banking app | SACCO Mobile Banking App Case Study: Penta-O |
| 115 | /case-studies/haoswipe-real-estate-app | real estate app kenya | Real Estate App Case Study: HaoSwipe |
| 116 | /case-studies/mediconsult-clinic-booking | clinic booking app kenya | Clinic Booking App Case Study: MediConsult |
| 117 | /case-studies/agritech-yield-forecasting | agritech analytics kenya | AgriTech Forecasting Case Study |
| 118 | /case-studies/mpesa-stk-push-ecommerce | mpesa ecommerce case study | M-Pesa Checkout for an Online Store: Case Study |
| 119 | /case-studies/etims-pos-rollout | etims pos rollout | eTIMS POS Rollout for a Retail Chain: Case Study |
| 120 | /case-studies/school-fees-collection | school fees collection system | School Fees Collection System: Case Study |
| 121 | /case-studies/rent-collection-automation | rent collection software | Rent Collection Automation for Landlords: Case Study |
| 122 | /case-studies/fleet-tracking-logistics | fleet tracking case study | Fleet Tracking for a Logistics Firm: Case Study |
| 123 | /case-studies/whatsapp-order-bot | whatsapp bot case study | WhatsApp Ordering Bot: Case Study |
| 124 | /case-studies/payroll-automation | payroll automation case study | Payroll Automation for an SME: Case Study |
| 125 | /case-studies/us-client-dedicated-squad | dedicated development team case study | Dedicated Squad for a US Client: Case Study |

### Cluster G: Free tools that capture leads (126 to 150)

Tools earn links and capture leads from people already searching. Three already exist (126 to 128). Each tool page needs a short guide below the calculator, an email capture to save or send the result, and a link to the matching service.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 126 | /tools/mpesa-fee-calculator | mpesa charges calculator | M-Pesa Charges Calculator: Send, Withdraw, Paybill, Till |
| 127 | /tools/payroll-calculator | kenya payroll calculator | Kenya Payroll Calculator: PAYE, NSSF, SHIF, Housing Levy |
| 128 | /tools/daraja-error-decoder | daraja error codes | Daraja Error Decoder: Fix M-Pesa API Errors Fast |
| 129 | /tools/paye-calculator-kenya | paye calculator kenya | PAYE Calculator Kenya 2026 |
| 130 | /tools/nssf-calculator | nssf calculator | NSSF Contribution Calculator Kenya |
| 131 | /tools/shif-calculator | shif calculator | SHIF Contribution Calculator Kenya |
| 132 | /tools/housing-levy-calculator | housing levy calculator kenya | Affordable Housing Levy Calculator Kenya |
| 133 | /tools/vat-calculator-kenya | vat calculator kenya | VAT Calculator Kenya: Add and Remove 16% |
| 134 | /tools/withholding-tax-calculator | withholding tax calculator kenya | Withholding Tax Calculator Kenya |
| 135 | /tools/turnover-tax-calculator | turnover tax calculator kenya | Turnover Tax Calculator Kenya for Small Businesses |
| 136 | /tools/software-cost-estimator | software development cost estimator | Software Development Cost Estimator |
| 137 | /tools/website-cost-calculator | website cost calculator kenya | Website Cost Calculator for Kenyan Businesses |
| 138 | /tools/mobile-app-cost-calculator | app development cost calculator | Mobile App Cost Calculator |
| 139 | /tools/mpesa-integration-cost-estimator | mpesa integration cost estimator | M-Pesa Integration Cost Estimator |
| 140 | /tools/etims-readiness-checker | etims compliance checker | eTIMS Readiness Checker: Is Your Business Compliant |
| 141 | /tools/loan-repayment-calculator-kenya | loan calculator kenya | Loan Repayment Calculator Kenya |
| 142 | /tools/sacco-dividend-calculator | sacco dividend calculator | SACCO Dividend and Interest Calculator |
| 143 | /tools/mpesa-statement-to-excel | convert mpesa statement to excel | Convert M-Pesa Statement to Excel |
| 144 | /tools/etims-invoice-generator | etims invoice generator | Free eTIMS Invoice Generator |
| 145 | /tools/seo-audit-checker | free seo audit tool kenya | Free SEO Audit Checker for Kenyan Websites |
| 146 | /tools/core-web-vitals-checker | core web vitals checker | Core Web Vitals Checker |
| 147 | /tools/stk-push-callback-tester | stk push callback tester | STK Push Callback Tester for Developers |
| 148 | /tools/daraja-sandbox-simulator | daraja sandbox simulator | Daraja Sandbox Simulator |
| 149 | /tools/phone-number-formatter-254 | format phone number 254 | Kenyan Phone Number Formatter (07 to 2547) |
| 150 | /tools/automation-roi-calculator | automation roi calculator | Business Automation ROI Calculator |

### Cluster H: USD and GBP hiring pages for US and UK buyers (151 to 178)

This cluster targets the buyers most likely to carry the $2M target. Keep these under `/us/` and `/uk/` only, with copy written for those buyers (time-zone overlap, contracts, security, rates in USD or GBP). Do not duplicate Kenya-specific pages here.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 151 | /us/hire-dedicated-development-team | hire dedicated development team | Hire a Dedicated Development Team from Africa |
| 152 | /us/hire-offshore-developers-africa | hire offshore developers africa | Hire Offshore Developers in Africa: Rates and Process |
| 153 | /us/hire-laravel-developers | hire laravel developers | Hire Laravel Developers: Vetted, US-Overlap Teams |
| 154 | /us/hire-react-developers | hire react developers | Hire React Developers on Flexible Monthly Terms |
| 155 | /us/hire-nextjs-developers | hire next.js developers | Hire Next.js Developers for Production Apps |
| 156 | /us/hire-nodejs-developers | hire node.js developers | Hire Node.js Developers for APIs and Backends |
| 157 | /us/hire-python-django-developers | hire python django developers | Hire Python and Django Developers |
| 158 | /us/hire-flutter-developers | hire flutter developers | Hire Flutter Developers for iOS and Android |
| 159 | /us/hire-react-native-developers | hire react native developers | Hire React Native Developers |
| 160 | /us/hire-golang-developers | hire golang developers | Hire Golang Developers for High-Performance Systems |
| 161 | /us/hire-ai-engineers | hire ai engineers | Hire AI Engineers: LLM, RAG and Agent Development |
| 162 | /us/hire-llm-rag-developers | hire rag developers | Hire LLM and RAG Developers |
| 163 | /us/hire-devops-engineers | hire devops engineers | Hire DevOps Engineers for CI/CD and Cloud |
| 164 | /us/hire-aws-engineers | hire aws engineers | Hire AWS Engineers and Cloud Architects |
| 165 | /us/hire-fintech-developers | hire fintech developers | Hire Fintech Developers with Payments Experience |
| 166 | /us/hire-payment-integration-developers | hire payment integration developers | Hire Payment Integration Developers for Africa |
| 167 | /us/hire-mobile-app-developers | hire mobile app developers | Hire Mobile App Developers |
| 168 | /us/hire-full-stack-developers | hire full stack developers | Hire Full-Stack Developers on Monthly Retainers |
| 169 | /us/hire-qa-automation-engineers | hire qa automation engineers | Hire QA Automation Engineers |
| 170 | /us/hire-data-engineers | hire data engineers | Hire Data Engineers for Pipelines and Analytics |
| 171 | /us/hire-shopify-developers | hire shopify developers | Hire Shopify Developers |
| 172 | /us/software-development-outsourcing-africa | software outsourcing africa | Software Development Outsourcing in Africa: A Buyer's Guide |
| 173 | /us/software-team-extension | software team extension services | Software Team Extension Services |
| 174 | /us/mvp-development-for-startups | mvp development services for startups | MVP Development Services for US Startups |
| 175 | /us/staff-augmentation-services-africa | staff augmentation services africa | Staff Augmentation Services in Africa |
| 176 | /uk/hire-developers-gmt-overlap | hire developers uk timezone | Hire Developers with Full UK Time-Zone Overlap |
| 177 | /uk/outsource-software-development-uk | outsource software development uk | Outsource Software Development for UK Companies |
| 178 | /uk/software-development-for-uk-startups | software development for startups uk | Software Development for UK Startups |

### Cluster I: Location and regional pages (179 to 203)

Build a location page only when it carries real local content: local examples, local payment and compliance details, and a local proof point. Start with Nairobi and Mombasa, then expand as you win clients there.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 179 | /locations/software-company-nairobi | software company nairobi | Software Development Company in Nairobi |
| 180 | /locations/web-design-company-nairobi | web design company nairobi | Web Design Company in Nairobi |
| 181 | /locations/mobile-app-developers-nairobi | mobile app developers nairobi | Mobile App Developers in Nairobi |
| 182 | /locations/software-company-mombasa | software company mombasa | Software Development Company in Mombasa |
| 183 | /locations/web-design-mombasa | web design mombasa | Web Design in Mombasa |
| 184 | /locations/mobile-app-developers-mombasa | app developers mombasa | Mobile App Developers in Mombasa |
| 185 | /locations/software-company-kisumu | software company kisumu | Software Development Company in Kisumu |
| 186 | /locations/web-design-kisumu | web design kisumu | Web Design in Kisumu |
| 187 | /locations/software-company-nakuru | software company nakuru | Software Development Company in Nakuru |
| 188 | /locations/web-design-nakuru | web design nakuru | Web Design in Nakuru |
| 189 | /locations/software-company-eldoret | software company eldoret | Software Development Company in Eldoret |
| 190 | /locations/web-design-eldoret | web design eldoret | Web Design in Eldoret |
| 191 | /locations/software-company-thika | software company thika | Software Development Company in Thika |
| 192 | /locations/web-design-kiambu | web design kiambu | Web Design in Kiambu |
| 193 | /locations/web-design-nyeri | web design nyeri | Web Design in Nyeri |
| 194 | /locations/software-company-meru | software company meru | Software Development Company in Meru |
| 195 | /locations/software-company-kampala | software company kampala | Software Development Company in Kampala |
| 196 | /locations/mobile-money-integration-uganda | mobile money integration uganda | Mobile Money Integration in Uganda: MTN and Airtel |
| 197 | /locations/software-company-dar-es-salaam | software company dar es salaam | Software Development Company in Dar es Salaam |
| 198 | /locations/mobile-money-integration-tanzania | mobile money integration tanzania | Mobile Money Integration in Tanzania |
| 199 | /locations/software-company-kigali | software company kigali | Software Development Company in Kigali |
| 200 | /locations/mobile-money-integration-rwanda | mobile money integration rwanda | Mobile Money Integration in Rwanda |
| 201 | /locations/software-development-east-africa | software development company east africa | Software Development Company in East Africa |
| 202 | /locations/fintech-development-east-africa | fintech development east africa | Fintech Development in East Africa |
| 203 | /locations/software-for-kenyan-diaspora | software for kenyan diaspora | Software and Payments for Kenyan Diaspora Businesses |

### Cluster J: Trust and conversion pages (204 to 215)

These convert visitors who are already interested. Only publish claims you can prove, and show real names and faces.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 204 | /about/team | software development team nairobi | Meet the BitWorks Engineering Team |
| 205 | /about/how-we-work | software development process | How We Build Software: Process and Timelines |
| 206 | /about/security-and-compliance | software security practices | Security and Compliance Practices at BitWorks |
| 207 | /reviews | bitworks reviews | BitWorks Client Reviews |
| 208 | /clients | software clients kenya | Clients We Build For |
| 209 | /book-a-call | book software consultation | Book a Free Software Consultation |
| 210 | /get-a-quote | software development quote kenya | Get a Software Development Quote in 24 Hours |
| 211 | /free-technical-audit | free website audit kenya | Free Website and Technical Audit |
| 212 | /partners | software agency partnership | Partner with BitWorks: Agencies and Resellers |
| 213 | /careers | software developer jobs nairobi | Careers at BitWorks |
| 214 | /resources | developer resources kenya | Developer Resources: Guides, Templates, Code |
| 215 | /faq | software development faq kenya | Software Development FAQ for Kenyan Businesses |

### Cluster K: Bottom-funnel articles (216 to 250)

These answer the questions a buyer asks days before hiring. Each should be an original, experience-led article of 1,200 words or more, ideally with code, screenshots, or a real number you have measured.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 216 | /blog/mpesa-stk-push-laravel-tutorial | mpesa stk push laravel | M-Pesa STK Push in Laravel: Complete Tutorial |
| 217 | /blog/daraja-api-go-live-checklist | daraja go live checklist | Daraja Go-Live Checklist for Production |
| 218 | /blog/mpesa-callback-not-working | mpesa callback not working | M-Pesa Callback Not Working: Causes and Fixes |
| 219 | /blog/etims-invoice-rejection-reasons | etims invoice rejected | Why eTIMS Invoices Get Rejected and How to Fix Them |
| 220 | /blog/how-to-become-etims-compliant | how to get etims compliant | How to Become eTIMS Compliant: Step by Step |
| 221 | /blog/how-to-build-a-sacco-system | build sacco software | How to Build a SACCO System: Features and Cost |
| 222 | /blog/how-to-choose-a-software-company-kenya | choose software company kenya | How to Choose a Software Company in Kenya |
| 223 | /blog/software-development-contract-checklist-kenya | software development contract kenya | Software Development Contract Checklist for Kenya |
| 224 | /blog/how-to-write-software-requirements | software requirements document | How to Write a Software Requirements Document |
| 225 | /blog/mvp-cost-and-timeline-kenya | mvp cost kenya | MVP Cost and Timeline in Kenya |
| 226 | /blog/why-software-projects-fail-kenya | why software projects fail | Why Software Projects Fail in Kenya and How to Avoid It |
| 227 | /blog/hire-developers-in-africa-guide | hire developers in africa | How to Hire Developers in Africa: A Guide for US Startups |
| 228 | /blog/time-zone-overlap-africa-us | africa us time zone development | Time-Zone Overlap Between Africa and the US |
| 229 | /blog/outsourcing-to-kenya-risks-and-rewards | outsource software to kenya | Outsourcing Software to Kenya: Risks and Rewards |
| 230 | /blog/ai-agents-for-business-kenya | ai agents for business | AI Agents for Business: Practical Use Cases in Kenya |
| 231 | /blog/whatsapp-business-api-kenya | whatsapp business api kenya | WhatsApp Business API in Kenya: Setup and Costs |
| 232 | /blog/automate-mpesa-reconciliation | automate mpesa reconciliation | How to Automate M-Pesa Reconciliation |
| 233 | /blog/data-protection-act-kenya-developers | kenya data protection act developers | Kenya Data Protection Act: A Developer's Guide |
| 234 | /blog/how-to-register-with-odpc | odpc registration | How to Register with the ODPC |
| 235 | /blog/cbk-psp-licence-requirements | cbk psp licence | CBK Payment Service Provider Licence: Requirements |
| 236 | /blog/payment-aggregator-licence-kenya | payment aggregator licence kenya | Do You Need a Licence to Build a Payment App in Kenya |
| 237 | /blog/seo-for-kenyan-businesses | seo for kenyan businesses | SEO for Kenyan Businesses: A Practical Guide |
| 238 | /blog/website-speed-on-kenyan-mobile-networks | website speed kenya | Website Speed on Kenyan Mobile Networks |
| 239 | /blog/pwa-for-low-bandwidth-markets | pwa low bandwidth | PWAs for Low-Bandwidth Markets |
| 240 | /blog/ussd-vs-app-rural-kenya | ussd vs mobile app | USSD vs Mobile App for Rural Kenya |
| 241 | /blog/build-a-lending-app-kenya | build a lending app kenya | How to Build a Lending App in Kenya: CBK Rules |
| 242 | /blog/crb-integration-guide-kenya | crb integration kenya | CRB Integration Guide for Lenders in Kenya |
| 243 | /blog/mpesa-b2c-bulk-payments-guide | mpesa b2c bulk payments | M-Pesa B2C Bulk Payments: Developer Guide |
| 244 | /blog/mpesa-security-best-practices | mpesa api security | M-Pesa API Security Best Practices |
| 245 | /blog/idempotency-in-payment-apis | idempotency payment api | Idempotency in Payment APIs: Prevent Double Charges |
| 246 | /blog/saas-pricing-for-african-markets | saas pricing africa | SaaS Pricing for African Markets |
| 247 | /blog/software-estimation-guide | software project estimation | How Software Projects Are Estimated: A Buyer's Guide |
| 248 | /blog/hire-your-first-developer | hire first developer startup | How to Hire Your First Developer for a Startup |
| 249 | /blog/dedicated-team-vs-project-based | dedicated team vs project | Dedicated Team vs Project-Based Development |
| 250 | /blog/mpesa-integration-mistakes | mpesa integration mistakes | 12 M-Pesa Integration Mistakes That Cost Businesses Money |

### Suggested build order

1. **Wave 1 (weeks 1 to 4):** rows 1, 21 to 25, 46 to 51, 204, 207, 209 to 211, and the three existing tools. These sell fastest and fix your missing conversion path.
2. **Wave 2 (weeks 5 to 10):** rows 151 to 178 for USD buyers, rows 114 to 125 as real case studies are documented, and the comparisons in rows 94 to 99.
3. **Wave 3 (weeks 11 to 20):** the remaining solution pages (69 to 93), tools (129 to 150), and bottom-funnel articles (216 to 250), publishing a few each week.
4. **Wave 4 (ongoing):** location pages (179 to 203) as you gain local clients and proof.

Publish in waves and check Search Console after each one. If a cluster is indexed and gets impressions, expand it. If pages sit as "Crawled, currently not indexed", improve them before adding more.
