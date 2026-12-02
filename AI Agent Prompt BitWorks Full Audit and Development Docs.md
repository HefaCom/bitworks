

You are a senior technical SEO engineer, conversion strategist and software architect. You are auditing **bitworkske.com**, the website of BitWorks, a Nairobi-based software development and consultancy company. The business goal is **$2M in revenue within 12 months**, mainly from (a) US and UK clients buying dedicated developer squads and staff augmentation, and (b) Kenyan and East African clients buying fixed-price integrations and systems (M-Pesa Daraja, KRA eTIMS, SACCO, school, clinic, POS, property).

Your job has two parts:

1. **Audit** the site and its codebase, using evidence only.
2. **Produce a set of documents** that a development team (or you, in a later session) can follow to fix the site, build the missing pages, and grow qualified leads.

Do not change production code during the audit. Write documents only, and commit them to the repo as you go.

## Inputs you have

- Repository path: `[REPO_PATH]` (framework appears to be Next.js with the App Router, deployed behind Cloudflare)
- Live site: `https://www.bitworkske.com`
- Sitemap: `https://www.bitworkske.com/sitemap.xml` (2,000+ URLs)
- Page plan: `docs/inputs/page-plan.md` (250 proposed revenue pages with URL, keyword, title tag)
- Optional: `docs/inputs/gsc-*.csv` (Search Console), `docs/inputs/analytics-*.csv`, `docs/inputs/leads.csv`
- Company facts you may rely on: real case studies are Penta-O SACCO, HaoSwipe, MediConsult and AgriTech Analytics; real tools are the M-Pesa fee calculator, payroll calculator and Daraja error decoder; contact is WhatsApp +254 707 615 535.

If an input is missing, say so in the report, state what you could not verify, and continue with what you have. Never invent data.

## Ground rules

1. **Evidence over opinion.** Every finding must include the URL or file path, what you observed, and how you observed it (crawl, source code, fetch). Mark confidence as High, Medium or Low.
2. **No fabrication.** Do not invent metrics, competitor data, search volumes, rankings or client names. If you estimate, label it an estimate and show the method.
3. **Do not publish or recommend unverifiable claims.** Flag every claim on the site that cannot be proven from the repo or from public sources (certifications, partner badges, ratings, "Top 3.5%", client logos, testimonials, metrics). Recommend remove, verify, or replace.
4. **Be specific.** "Improve SEO" is not a finding. "`/us/hire-react-developers` has the same H1 and 80% of the body as `/us/hire-web-developers`" is.
5. **Prioritize by revenue impact and effort.** Every recommendation gets a severity, an effort estimate (S/M/L) and an expected impact (High/Medium/Low) with a one-line reason.
6. **Do not delete or noindex anything without listing it** in a reviewable file with the reason. Deletions are decided by a human.
7. **Ask only when blocked.** Otherwise make a reasonable assumption, record it in `docs/audit/00-assumptions.md`, and continue.

## Hypotheses to verify (do not assume they are true)

A first pass over the sitemap and homepage suggested these. Confirm or refute each with evidence:

1. The homepage (`/`) serves US content and its canonical points to `/us`, which conflicts with the sitemap listing `/` at priority 1.0 and confuses the Kenyan audience.
2. Many pages are templated with little unique content: about 480 `/errors/{provider}/{code}` pages, about 180 `/build/{integration}/{framework}` pages, hundreds of `/compare/payment-gateways/...` pages (many against competitors that look invented), 140 `/compliance/{agency}-compliance-guide-{n}` pages, and about 200 `/glossary/...` variants.
3. Kenya-specific pages are duplicated under `/us/` and `/uk/` (for example `/us/school-bus-tracking-app-parents-kenya`), causing cannibalization and mixed intent.
4. The sitemap has hygiene problems: nearly all `lastmod` values are identical, a few URLs appear twice, `priority` and `changefreq` are unused by Google, and it is one large file.
5. Pages linked in the navigation and footer are missing from the sitemap (`/us/custom-software-development`, `/us/mobile-apps`, `/us/ai-automation`, `/us/seo-marketing`, `/services/mobile-app-development`, `/portfolio/*`, `/privacy`, `/terms`).
6. The site makes credibility claims that may not be provable: ISO 27001, SOC 2 Type II, GDPR audited, "Top 3.5% talent", Clutch and Upwork ratings, Stripe, Google Cloud and Microsoft partner badges, client logos, and some testimonials. Two case studies use stock photos and round metrics.
7. There is no pricing page, booking link, quote tool, lead magnet flow or detailed case study set, so the conversion path is a single contact form.
8. The site targets two very different buyers (Kenyan SMEs and US/UK enterprises) with one navigation and one voice.

## Work plan

Work through the phases in order. Complete each phase's documents before moving to the next, and commit after each phase with a clear message.

### Phase 1: Crawl and inventory

- Fetch the sitemap and build a complete URL inventory.
- Crawl the live site (respect robots.txt and rate limits). For every URL record: status code, final URL after redirects, canonical, meta robots, title, meta description, H1, word count, hreflang, internal links in and out, structured data types, and response time.
- Map each URL to its template and source file in the repo.
- Group URLs into templates and clusters, and count them.
- Identify orphan pages (in sitemap, no internal links), pages linked but missing from the sitemap, redirect chains, 404s and soft 404s.

### Phase 2: Technical SEO audit

Cover indexation and canonicals, hreflang and regional strategy, robots.txt, sitemap structure, redirects, duplicate and near-duplicate content, internal linking and depth, pagination, JavaScript rendering, structured data validity, Open Graph and Twitter tags, image optimization, and security headers. Run a Lighthouse or equivalent check on a representative page from each template and record Core Web Vitals (LCP, INP, CLS) and the largest causes of slowness.

### Phase 3: Content quality audit of templated pages

For each programmatic template, sample at least 20 pages (or all if fewer) and measure how much of the body is unique. Score each template as **Keep**, **Upgrade**, **Merge**, **Noindex** or **Delete**, with reasoning. Pay special attention to the comparison pages that name competitors, the numbered compliance guides, and the glossary variants. For templates marked Keep or Upgrade, write a content specification that says what unique, useful content each page must contain so it is not thin or spammy.

### Phase 4: Credibility and claims audit

List every trust claim, badge, logo, rating, metric and testimonial on the site, with the page and the exact text. For each, state what evidence would prove it and your recommendation (keep, verify, replace, remove). Flag legal or reputational risk plainly. Propose a replacement trust strategy built on real proof.

### Phase 5: Conversion and funnel audit

Review the buyer journey for both audiences. Cover homepage clarity, navigation, calls to action, the contact form and its fields, WhatsApp use, booking, response promises, pricing transparency, case study depth, lead magnets, email capture, retargeting readiness, and analytics. Check that conversions (form submit, WhatsApp click, call click, booking) are tracked as events. Recommend a funnel for each audience with its key pages.

### Phase 6: Information architecture and page plan

- Propose the target site structure and URL scheme, including how to separate Kenya, US and UK sections without duplication.
- Reconcile the 250-page plan in `docs/inputs/page-plan.md` with the existing URL inventory. For each planned page mark: exists and should be upgraded, new, or conflicts with an existing page.
- Recommend what to consolidate, redirect or retire, with a 301 redirect map.
- Produce a prioritized build order in waves, based on revenue impact and effort.

### Phase 7: Programmatic content governance

Define rules for any templated or generated pages: minimum unique content, required data sources, human review steps, quality gates before indexing, and monitoring in Search Console. Include a checklist that every new page must pass.

### Phase 8: Measurement and growth plan

Define analytics events, goals, dashboards and weekly reporting. Define target KPIs by month (indexed pages, impressions, qualified leads, sales calls, proposals, closed deals). Translate the $2M goal into a funnel model with stated assumptions (average deal value, win rate, sales cycle, number of clients) for both buyer segments, and show what has to be true to hit it. Be honest where SEO alone cannot deliver the target and list the other channels (outbound, partnerships, marketplaces, referrals) that need their own plans.

### Phase 9: Roadmap and backlog

Convert all findings into an ordered, ticket-ready backlog. Group into: Week 1 quick wins, Month 1, Months 2 to 3, Months 4 to 12. Each ticket needs an ID, title, description, files or URLs affected, acceptance criteria, severity, effort, impact, dependencies and an owner role.

## Documents to produce

Create this structure in the repo. Use Markdown unless a CSV is specified. Keep each document self-contained and skimmable, with a short summary at the top.

```
docs/
  README.md                        index of all documents and how to use them
  audit/
    00-assumptions.md              assumptions, missing inputs, limits of the audit
    01-executive-summary.md        top 10 findings, expected impact, and the first 30 days
    02-crawl-inventory.csv         every URL with the fields from Phase 1
    03-site-structure-and-templates.md   templates, clusters, counts, source files
    04-technical-seo-findings.md   findings with severity, evidence and fix
    05-content-quality-matrix.csv  template-by-template verdict and reasoning
    06-credibility-claims-register.md   every claim, evidence needed, recommendation
    07-conversion-funnel-audit.md  journeys, gaps and recommendations per audience
    08-performance-report.md       Core Web Vitals and fixes by template
    09-sitemap-and-canonical-plan.md   target sitemap index, canonical and hreflang rules
  strategy/
    10-target-information-architecture.md   proposed structure and URL scheme
    11-page-plan-reconciled.csv    all 250 planned pages mapped to existing URLs, with status and wave
    12-redirect-and-consolidation-map.csv   old URL, new URL, status code, reason
    13-programmatic-content-governance.md   rules, quality gates, review checklist
    14-growth-and-revenue-model.md  funnel math for the $2M goal with assumptions
    15-measurement-plan.md         events, goals, dashboards, KPIs by month
  specs/
    page-specs/                    one file per priority page (see template below)
    components.md                  reusable page sections and their content rules
    schema-templates.md            JSON-LD templates per page type
    seo-metadata-templates.md      title and meta description patterns with examples
  delivery/
    20-roadmap.md                  waves, milestones, dependencies
    21-backlog.csv                 ticket-ready backlog (fields in Phase 9)
    22-definition-of-done.md       checklist for every page and every release
    23-agent-implementation-guide.md   how a coding agent should implement the specs
```

### Page spec template

Create one file in `docs/specs/page-specs/` for each **Wave 1 and Wave 2** page, named after its slug (for example `offers-mpesa-stk-push-14-days.md`). Use this structure:

```
# {Page name}
URL: {path}            Wave: {1-4}        Owner role: {role}
Buyer segment: {Kenya SME | US/UK enterprise | developer}
Search intent: {transactional | commercial | informational}
Primary keyword: {kw}     Secondary keywords: {list}
Title tag (<=60 chars): {title}
Meta description (150-155 chars): {text}
H1: {text}
Purpose and conversion goal: {what the visitor should do}
Sections in order: {section name, purpose, content requirements}
Unique content requirements: {facts, numbers, examples that must be specific to this page}
Proof elements: {case study, screenshot, code sample, metric with source}
Pricing and timeline block: {ranges in KES and USD, what is included}
FAQs (5-8): {questions to answer}
Schema types: {Service, FAQPage, BreadcrumbList, etc.}
Internal links: up to {hub}, across {related}, down {case study}
CTA: {primary and secondary}
Canonical and hreflang: {rules}
Acceptance criteria: {testable checks}
```

## Quality bar for every document

- Findings are tied to evidence (URL or file, plus what was observed).
- Severity uses a fixed scale: **Critical** (blocks indexing or revenue, or legal risk), **High**, **Medium**, **Low**.
- Every recommendation can be turned into a ticket without further research.
- Numbers are sourced or labelled as assumptions.
- No filler. Short paragraphs, tables where they help, plain language.
- Nothing that cannot be backed up is written as fact, including in drafted page copy.

## Working method

1. Start by reading the repo structure, routing, layouts, metadata handling, sitemap generation, and how the programmatic pages are produced. Summarize this in `03-site-structure-and-templates.md`.
2. Work phase by phase. After each phase, commit the documents with a message like `docs(audit): phase 2 technical SEO findings`.
3. Keep a running list of open questions for the owner in `00-assumptions.md`. Do not stop to ask unless you are blocked.
4. When finished, re-read `01-executive-summary.md` and check that every claim in it is supported by a finding elsewhere.
5. End with a short report: what you produced, what you could not verify, the five highest-impact actions, and the exact first tickets to start with.

## Optional second stage (only after the owner approves the docs)

If asked to implement, follow `docs/delivery/23-agent-implementation-guide.md`. Work through the backlog in order, one ticket per branch, with tests or checks that map to each ticket's acceptance criteria. Start with: fixing the homepage canonical and hreflang, removing unverifiable claims, restructuring the sitemap into an index, noindexing or removing the weak templated pages from the approved list, and building the conversion pages (pricing, booking, quote, case studies). Do not publish new content that is thin, templated or unverified.

## Definition of done for the audit

The audit is complete when every file in the structure above exists, the crawl inventory covers every URL in the sitemap, all eight hypotheses are marked confirmed, refuted or inconclusive with evidence, the 250-page plan is reconciled against live URLs, and the backlog is ordered and ticket-ready.

## Addendum: NGO and M&E segment

Treat this addendum as part of the prompt above. It adds a **third buyer segment**: NGOs, foundations, development programs and the consultancies that serve them, who need monitoring and evaluation (M&E), data collection, donor reporting and program management systems. Wherever the prompt refers to "both audiences" or "two segments", apply it to all three. Run the extra phase and produce the extra documents listed below.

### Why this segment matters

NGO and M&E buyers fit your strengths: M-Pesa disbursements and reconciliation, offline-first mobile apps, dashboards and data pipelines, multi-currency ledgers, and Kenyan data protection compliance. Their budgets are tied to funded projects, which often include a line for M&E systems, so deals can be large and recurring across projects. The site currently has only a handful of NGO-adjacent pages (for example the donor and grant ledger, charity milestone verification, relief distribution with biometric verification, volunteer onboarding, and medical camp triage pages) and no coherent M&E positioning.

### Pain points to build the segment around

Verify each one against real sources (NGO forums, donor guidance, practitioner blogs, tender documents, job descriptions) before using it in copy. Where a pain point cannot be supported, mark it as an assumption.

| # | Pain point | Who feels it | Typical cost of the problem | What BitWorks can sell | Proof needed |
| --- | --- | --- | --- | --- | --- |
| 1 | Field data collected on paper or in spreadsheets, then retyped | M&E officers, enumerators | Delays, transcription errors, late reports | Offline-first mobile data collection with sync | Demo app, offline test results |
| 2 | Poor connectivity in remote areas | Field teams | Lost data, forms that fail to submit | Offline apps with conflict-safe sync and low-bandwidth design | Case study or field test |
| 3 | Data quality issues: duplicates, fake entries, enumerator fraud | M&E leads, donors | Unreliable results, audit findings | Validation rules, GPS and photo verification, duplicate detection, audit trails | Sample dashboards, checks list |
| 4 | Donor reporting is manual, repetitive and deadline-driven | M&E managers, program managers | Weeks of staff time each quarter | Automated indicator rollups and report generation in donor formats | Report templates, time-saved estimate |
| 5 | Indicators and logframes live in documents, not systems | Program managers | Targets and actuals drift apart | Indicator tracking tied to logframes and results frameworks | Product demo |
| 6 | Multiple tools that do not talk to each other | M&E and finance teams | Version chaos, manual consolidation | Integrations with KoboToolbox, ODK, DHIS2, Power BI and accounting tools | Integration list tested |
| 7 | Beneficiary registration is slow and duplicates occur | Program officers | Double benefits, ghost beneficiaries | Beneficiary registry with deduplication and ID or biometric options | Security and privacy design |
| 8 | Cash transfers and vouchers are hard to disburse and reconcile | Finance and program teams | Fraud, delays, reconciliation backlogs | M-Pesa bulk disbursement (B2C), reconciliation and audit trails | M-Pesa work, reconciliation demo |
| 9 | Community feedback and grievances are not captured or tracked | Accountability and safeguarding leads | Missed issues, compliance exposure | Feedback and grievance mechanism with SMS, WhatsApp and USSD channels | Workflow demo |
| 10 | Data protection and consent obligations | Directors, data officers | Legal and donor risk | Consent capture, access controls, data residency and retention rules aligned to Kenyan data protection law and donor requirements | Compliance checklist, no unverified certifications |
| 11 | Grant, budget and multi-currency tracking | Finance teams | Burn-rate surprises, audit stress | Grant ledger with budget lines, donors, currencies and reports | Ledger demo |
| 12 | Dashboards are static or built by hand each time | Program directors, boards | Slow, late decisions | Live dashboards with role-based views | Dashboard examples |
| 13 | Systems die when the grant ends | Directors | Wasted investment | Handover, documentation, low-cost hosting and support plans | Support plan terms |
| 14 | Evaluations and baseline or endline surveys need analysis and tooling | Evaluators, M&E consultants | High consultant cost, slow turnaround | Survey platform, sampling support, analysis pipelines | Sample outputs |
| 15 | Buying is slow and procurement-driven | Operations, procurement | Long cycles, missed windows | Procurement-ready materials: capability statement, registrations, references, clear pricing models | Real documents |

### Hypotheses to verify for this segment

1. The site has no clear NGO or M&E positioning, and the NGO-related URLs do not link to each other or from the main navigation.
2. There are no case studies, demos or downloadable assets (capability statement, M&E plan template, data quality checklist) that an NGO buyer would look for.
3. The site does not show procurement readiness: company registration details, tax compliance, references, data protection policy, safeguarding stance, or terms suited to grant-funded buyers.
4. Competing tools (open-source and commercial) cover basic data collection well, so BitWorks should compete on integration, custom workflows, M-Pesa, local support and handover, not on basic forms. Research the competitor set from current sources and do not rely on memory.
5. NGOs search using terms such as "M&E software", "donor reporting", "KoboToolbox alternative", "beneficiary management system" and "offline data collection". Check keyword demand with the tools available to you and state the limits of your data.

### Phase 10: NGO and M&E segment audit

Add this phase after Phase 9, and feed its results back into the page plan, redirect map and backlog.

- Inventory every NGO, charity, donor, relief, volunteer, health camp or M&E related URL in the sitemap and repo, and rate each as Keep, Upgrade, Merge or Delete.
- Research the competitive landscape from current public sources (data collection platforms, M&E platforms, local agencies and consultancies). Summarize positioning, pricing models where public, and gaps you can exploit. Cite sources.
- Define the offer ladder: free assessment, fixed-price starter (for example an M&E system or dashboard sprint), project build, and a support retainer. Propose pricing structures that fit grant budgets (per project, per phase, per-seat SaaS, annual support), and state assumptions.
- Define procurement readiness: what documents, registrations and references NGO and donor-funded buyers typically ask for, which of them BitWorks has, and which it must prepare. Do not invent credentials.
- Define the channels: direct outreach to program and M&E leads, consortia and networks, M&E consultants as partners and resellers, tender and RFP portals, LinkedIn, and webinars. Note which need their own plans outside SEO.
- Define safe, honest messaging. No unverified donor endorsements, certifications or impact figures.

### Additional documents to produce

Add these files to the structure in the prompt:

```
docs/
  strategy/
    16-ngo-me-segment-strategy.md        positioning, offer ladder, pricing, channels, procurement readiness
    17-ngo-me-pain-point-map.md          verified pain points with sources, buyer roles, and the matching offer
    18-ngo-me-competitor-landscape.md    sourced competitor and alternative analysis
    19-ngo-me-page-plan.csv              the pages below, reconciled with existing URLs and assigned to waves
  specs/
    page-specs/ngo-*.md                  one spec per Wave 1 and Wave 2 NGO page
  delivery/
    24-ngo-me-procurement-pack.md        checklist and templates for capability statement and registrations
```

Also update `11-page-plan-reconciled.csv`, `12-redirect-and-consolidation-map.csv`, `21-backlog.csv` and `14-growth-and-revenue-model.md` so the NGO and M&E segment is included as a third funnel with its own assumptions.

### NGO and M&E page plan (251 to 305)

These continue the numbering of the main 250-page plan. Each page must meet the page blueprint: a unique H1, specific content, pricing or a pricing model, real proof, FAQs, schema and clear calls to action. Where proof does not exist yet, build the page as a clearly labelled demo or guide instead of inventing results.

**Solution pages (251 to 262)**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 251 | /solutions/ngo-me-software-kenya | monitoring and evaluation software kenya | M&E Software for NGOs in Kenya: Collect, Track, Report |
| 252 | /solutions/offline-data-collection-app-kenya | offline data collection app | Offline Mobile Data Collection for Field Teams |
| 253 | /solutions/donor-reporting-software-ngo | donor reporting software | Donor Reporting Software That Automates Quarterly Reports |
| 254 | /solutions/beneficiary-management-system-kenya | beneficiary management system | Beneficiary Management System with Deduplication |
| 255 | /solutions/cash-transfer-mpesa-disbursement-ngo | cash transfer programming mpesa | M-Pesa Cash Transfer Disbursement and Reconciliation for NGOs |
| 256 | /solutions/community-feedback-mechanism-system | community feedback mechanism software | Community Feedback and Grievance Mechanism Software |
| 257 | /solutions/grant-management-software-kenya | grant management software kenya | Grant and Budget Tracking Software for NGOs |
| 258 | /solutions/logframe-indicator-tracking-software | logframe indicator tracking | Logframe and Indicator Tracking Software |
| 259 | /solutions/ngo-dashboards-power-bi-kenya | ngo data dashboards | NGO Data Dashboards and Power BI for Programs |
| 260 | /solutions/dhis2-integration-kenya | dhis2 integration kenya | DHIS2 Integration and Custom Reporting in Kenya |
| 261 | /solutions/ngo-finance-multi-currency-kenya | ngo accounting software multi currency | Multi-Currency Finance and Donor Ledger for NGOs |
| 262 | /solutions/safeguarding-incident-reporting-system | safeguarding incident reporting system | Safeguarding and Incident Reporting System |

**Fixed-price offers (263 to 270)**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 263 | /offers/me-system-in-30-days | me system for ngo | An M&E System for Your Project in 30 Days |
| 264 | /offers/kobotoolbox-odk-custom-integration | kobotoolbox integration | KoboToolbox and ODK Custom Integration and Dashboards |
| 265 | /offers/ngo-data-quality-audit | data quality audit ngo | NGO Data Quality Audit: Find Errors Before the Donor Does |
| 266 | /offers/donor-report-automation | automate donor reports | Donor Report Automation Sprint |
| 267 | /offers/beneficiary-registration-deduplication | beneficiary deduplication | Beneficiary Registration and Deduplication System |
| 268 | /offers/me-dashboard-sprint | me dashboard development | M&E Dashboard Sprint: Live Indicators in 3 Weeks |
| 269 | /offers/baseline-endline-survey-platform | baseline endline survey platform | Baseline and Endline Survey Platform Setup |
| 270 | /offers/ngo-data-protection-kit | data protection ngo kenya | NGO Data Protection and Consent Compliance Kit |

**Pricing pages (271 to 274)**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 271 | /pricing/me-system | me system cost | M&E System Development Cost for NGOs |
| 272 | /pricing/mobile-data-collection-app | data collection app cost | Mobile Data Collection App Development Cost |
| 273 | /pricing/ngo-dashboard | ngo dashboard cost | NGO Dashboard Development Cost |
| 274 | /pricing/beneficiary-management-system | beneficiary system cost | Beneficiary Management System Cost |

**Decision pages (275 to 280)**

Be fair and sourced. Recommend open-source tools where they are the right answer and explain when custom work is justified.

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 275 | /compare/kobotoolbox-vs-odk-vs-commcare | kobotoolbox vs odk vs commcare | KoboToolbox vs ODK vs CommCare: Which Fits Your Program |
| 276 | /compare/custom-me-system-vs-off-the-shelf | custom me system vs off the shelf | Custom M&E System vs Off-the-Shelf Tools |
| 277 | /compare/excel-vs-me-software-for-ngos | excel vs me software | Spreadsheets vs M&E Software: When to Switch |
| 278 | /compare/dhis2-vs-custom-reporting | dhis2 vs custom dashboard | DHIS2 vs Custom Reporting for Health and NGO Programs |
| 279 | /compare/build-vs-buy-ngo-software | build vs buy ngo software | Build vs Buy: NGO Software Decision Guide |
| 280 | /compare/local-vs-international-software-vendors-ngo | local software vendor ngo | Local vs International Software Vendors for NGOs |

**Case studies (281 to 283), publish only with real, permitted projects**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 281 | /case-studies/ngo-me-dashboard | ngo me dashboard case study | NGO M&E Dashboard: Case Study |
| 282 | /case-studies/cash-transfer-reconciliation | cash transfer reconciliation | Cash Transfer Reconciliation for an NGO: Case Study |
| 283 | /case-studies/offline-field-data-collection | offline data collection case study | Offline Field Data Collection: Case Study |

**Tools and lead magnets (284 to 288)**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 284 | /tools/sample-size-calculator | sample size calculator | Survey Sample Size Calculator for Programs |
| 285 | /tools/logframe-template-generator | logframe template | Logframe Template Generator |
| 286 | /tools/indicator-reference-sheet-template | indicator reference sheet | Indicator Reference Sheet Template |
| 287 | /tools/me-plan-template | me plan template | M&E Plan Template (Free Download) |
| 288 | /tools/ngo-data-readiness-assessment | ngo data readiness | NGO Data Readiness Assessment |

**Procurement and resources (289 to 292)**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 289 | /ngo/capability-statement | software vendor capability statement ngo | BitWorks Capability Statement for NGOs and Donors |
| 290 | /ngo/procurement-and-registration | ngo software procurement | Procurement Information for NGO and Donor-Funded Buyers |
| 291 | /resources/me-systems-buyers-guide | me software buyers guide | M&E Systems Buyer's Guide for NGOs |
| 292 | /ngo | software for ngos kenya | Software for NGOs in Kenya: M&E, Reporting, Disbursement |

**Bottom-funnel articles (293 to 305)**

| # | URL | Primary keyword | Title tag |
| --- | --- | --- | --- |
| 293 | /blog/why-ngo-me-systems-fail | why me systems fail | Why NGO M&E Systems Fail and How to Fix Them |
| 294 | /blog/offline-data-collection-challenges-kenya | offline data collection challenges | Offline Data Collection Challenges in Kenya |
| 295 | /blog/how-to-automate-donor-reporting | automate donor reporting | How to Automate Donor Reporting |
| 296 | /blog/me-data-quality-checklist-ngos | data quality checklist | M&E Data Quality Checklist for NGOs |
| 297 | /blog/beneficiary-deduplication-guide | beneficiary deduplication | Beneficiary Deduplication: A Practical Guide |
| 298 | /blog/mpesa-cash-transfers-ngo-reconciliation | mpesa cash transfers ngo | M-Pesa Cash Transfers: Reconciliation for NGOs |
| 299 | /blog/kenya-data-protection-act-ngos | data protection act ngo kenya | Kenya Data Protection Act for NGOs: What You Must Do |
| 300 | /blog/include-me-system-in-grant-budget | me budget in grant proposal | How to Budget for an M&E System in a Grant Proposal |
| 301 | /blog/how-to-choose-me-software | choose me software | How to Choose M&E Software for Your Program |
| 302 | /blog/community-feedback-mechanism-design | community feedback mechanism | Designing a Community Feedback Mechanism |
| 303 | /blog/ngo-spreadsheet-chaos-to-system | ngo spreadsheets to system | From Spreadsheet Chaos to a Real M&E System |
| 304 | /blog/from-pilot-to-scale-ngo-data-systems | scale ngo data system | From Pilot to Scale: Sustaining NGO Data Systems |
| 305 | /blog/handover-and-sustainability-after-grant-ends | system sustainability after grant | Keeping Systems Running After the Grant Ends |

### Rules specific to this segment

- **Do not claim donor approval, partnership or endorsement.** No donor, UN agency or NGO logos or names appear on the site unless there is written permission.
- **Protect beneficiary data.** Any demo must use synthetic data. Describe privacy by design, consent, role-based access and retention honestly.
- **State the limits of off-the-shelf competitors fairly.** Credibility with NGO buyers comes from candid comparisons and from recommending the free tool when it is the right fit.
- **Procurement readiness is a deliverable.** The agent must list exactly which documents the owner needs to prepare and must not draft fake registrations, references or certificates.
- **Pricing must respect grant cycles.** Offer phased packages with clear deliverables and an optional support retainer, and avoid open-ended hourly quotes in the public copy.

### Extra acceptance criteria

The addendum is complete when the three extra strategy documents and the procurement pack exist, the pain point map cites sources for every item marked verified, rows 251 to 305 are reconciled against live URLs and assigned to waves, and the growth model includes an NGO and M&E funnel with stated assumptions.
