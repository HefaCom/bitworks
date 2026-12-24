# 10 — Conversion Rate Optimization (CRO) & User Experience Audit

**Audit Date:** 2026-12-25  
**Scope:** End-to-end visitor-to-enquiry journey across the 4 primary pages, `/contact`, `/get-a-quote`, `/book-a-call`, `/free-technical-audit`, WhatsApp/telephone touchpoints, form usability, and GA4 conversion tracking instrumentation.  
*(Compliance note: No live enquiries were submitted and no production forms were modified during this audit.)*

---

## 1. Visitor-to-Enquiry Conversion Journey Audit (Section 13)

BitWorks has invested heavily in dedicated conversion utilities—a 4-step **Quote Estimator** (`/get-a-quote`), a **Discovery Call Scheduler** (`/book-a-call`), a **Free 48-Hr Audit** (`/free-technical-audit`), a full **Contact Desk** (`/contact`), an **inline homepage brief form**, and a site-wide **floating WhatsApp button**. However, **six high-friction UX, messaging, and technical defects currently suppress enquiry volume and lead quality:**

### 1.1 Friction & Conversion Barrier Register

| # | Conversion Area | Observed Implementation (Verified in Code) | Conversion Impact | Recommended Improvement |
| --- | --- | --- | --- | --- |
| **CRO-01** | **Zero Live GA4 Telemetry** | `AnalyticsAndConsent.tsx` checks `NEXT_PUBLIC_GA4_ID`, which is **empty in production** (`GA4 IDs: []` on all live pages). Also has a returning-consent race condition: `useEffect` fires `window.gtag('consent', 'update', ...)` on mount before `afterInteractive` script guarantees `window.gtag` exists. | **Critical:** Zero visibility into which organic pages generate leads, WhatsApp clicks, calls, or quote completions. | Deploy production `NEXT_PUBLIC_GA4_ID`, fix returning-user consent bootstrap directly inside the inline `gtag('consent', 'default', ...)` snippet by reading `localStorage`, and validate in GA4 DebugView. |
| **CRO-02** | **Contradictory Response-Time & Pricing Promises** | Response SLAs clash across pages: **`< 2 Hrs`** on `/contact` & `HireDeveloperTemplate.tsx` vs **`Within 24h`** on `/`, `/get-a-quote`, and `/api/contact` confirmation vs **`48h`** on `/contact` hero cards (`48 Hrs Architecture Roadmap`). Meanwhile `/services/custom-software-development` promises a *"10-page website + iOS/Android mobile app + M-Pesa"* for **KSh 350,000**, contradicting `/pricing/mobile-app` (`KES 550k–2.2M`). | **High:** Attracts mismatched price-shoppers on custom software and erodes trust when buyers compare two pages during due diligence. | Standardize one realistic, enforceable SLA everywhere (e.g., **"Initial engineer reply within 1 business day (24h)"**; faster on WhatsApp during EAT business hours) and unify pricing tiers after owner sign-off. |
| **CRO-03** | **Missing Inline Conversion Options & Contrast Failures on `/services/*`** | `/services/website-development-kenya` and `/services/custom-software-development` have **no inline WhatsApp button in the hero**, **no inline quote/audit capture**, route every button generically to `/contact` (even `Book a Call` on line 819 links to `/contact` instead of `/book-a-call`!!), and use **white text on `#E5A83B` amber (`2.10:1` WCAG fail)**! | **High:** Forces an unnecessary extra click off high-intent landing pages; misroutes `Book a Call` users to a generic form; hurts readability on mobile screens in sunlight. | Use dark `#040914` text on `#E5A83B` gold buttons (`> 8:1` contrast); link `Book a Call` to `/book-a-call`; link quote buttons to pre-selected `/get-a-quote?service=...`; add direct WhatsApp CTA with prefilled service message. |
| **CRO-04** | **No Direct Contact / WhatsApp Block on `/locations/nairobi`** | `/locations/nairobi` displays only 2 hero links (`/get-a-quote?city=nairobi` and `/pricing`) with **no visible phone number, WhatsApp button, email, office hours, or discovery-call CTA** inside the page body. | **High:** Local Nairobi buyers searching on mobile expect instant 1-tap Call, WhatsApp, or Meeting Booking options. | Add a prominent **Nairobi Consultation & Direct Contact Card** (Phone, WhatsApp, Email, EAT Hours, In-Person/Virtual Consultation booking link). |
| **CRO-05** | **Missing Privacy Policy Notice on Forms & Missing Email Format Validation** | Homepage form (`DigisLandingPage.tsx`) and `BookCallClient.tsx` omit a privacy policy notice directly beside the submit button (though `BookCallClient` has a sidebar link). `app/api/contact/route.ts` validates only non-empty strings (no strict email regex/Zod check), and `HireDeveloperTemplate.tsx` inline form **drops `website_url` honeypot, `attribution`, and `trackEvent('generate_lead')`**! | **Medium:** Reduces enterprise/NGO form trust (ODPC expectations), allows malformed email submissions, and loses attribution on all `/hire-*` and custom landing pages. | Add concise ODPC privacy line (`"Protected under our Privacy Policy — NDA available."`) with `/privacy` link beside every submit button; add server-side Zod email validation in `/api/contact`; wire `submitContactInquiry` + `trackEvent` into `HireDeveloperTemplate.tsx`. |
| **CRO-06** | **Calendar Embed Fallback & Mobile Sticky Overlap Risk** | `BookCallClient.tsx` checks `NEXT_PUBLIC_CAL_LINK` (unset in `.env.local`), falling back to a custom date/slot request form (which works cleanly, though it is a slot *request* rather than instant calendar confirmation). Meanwhile, `Footer.tsx` pins a floating WhatsApp button (`bottom-6 right-6 z-50`), `AnalyticsAndConsent.tsx` pins a cookie dialog (`bottom-4 left-4 right-4 z-60`), and `HireDeveloperTemplate.tsx` pins a full-width sticky bottom CTA bar (`bottom-0 z-40`)—**overlapping on narrow mobile viewports (`360–390 px`)**. | **Medium:** Cluttered mobile bottom viewport can obscure CTAs or trigger mis-taps on Kenyan Android phones. | Confirm whether to connect a real Cal.com/Google Calendar booking URL; adjust mobile bottom spacing (`bottom-20` on WhatsApp when sticky bar is active) and ensure cookie banner does not stack over form submit buttons. |

---

## 2. Recommended Page-by-Page Primary & Secondary CTA Matrix

Each primary page serves a distinct stage of buyer intent and should use purposeful, non-generic CTAs:

| Page | Visitor Mindset | Recommended Primary CTA | Primary Destination | Recommended Secondary CTA | Secondary Destination |
| --- | --- | --- | --- | --- | --- |
| **Homepage (`/`)** | Evaluating BitWorks as a Kenyan software partner | **Request a Project Quote** | `/get-a-quote` | **Book a Technical Discovery Call** *(+ WhatsApp desk in contact band)* | `/book-a-call` |
| **Website Development Kenya** (`/services/website-development-kenya`) | Wants a fast, lead-generating business website or redesign | **Request a Website Quote** | `/get-a-quote?service=small-business` *(or `website`)* | **Chat on WhatsApp** *(+ tertiary link to **Free 48-Hr Website Audit** `/free-technical-audit`)* | `https://wa.me/254707615535?text=...` |
| **Custom Software Development** (`/services/custom-software-development`) | Scoping a bespoke operational system, ERP, SACCO, or web/mobile app | **Discuss a Custom Software Project** *(or **Book a Technical Discovery Call**)* | `/book-a-call` *(pre-selected `ke_sme`)* | **Estimate Your Project Scope** | `/get-a-quote?service=custom-web` |
| **Nairobi Location Page** (`/locations/nairobi`) | Local Nairobi organization checking accessibility & local expertise | **Book a Nairobi Consultation** | `/book-a-call?city=nairobi` | **WhatsApp Nairobi Desk** *(+ visible Click-to-Call `+254 707 615 535`)* | `https://wa.me/254707615535?text=...` |
| **M-Pesa Integration Pages** *(Reference)* | Needs Daraja STK/C2B/B2C implementation or rescue | **Request an M-Pesa Integration Consultation** | `/get-a-quote?service=mpesa-etims` | **Test Daraja Error Decoder** | `/tools/daraja-error-decoder` |

---

## 3. GA4 Conversion Tracking Audit & Recommended Event Taxonomy

### 3.1 Current Instrumentation Gaps in [lib/analytics.ts](file:///Users/koko/Desktop/bitworks/lib/analytics.ts)

| Required Business Action | Currently Coded in `lib/analytics.ts`? | Fired on Live Production Today? | Gaps Identified in Codebase |
| --- | :---: | :---: | --- |
| **Contact / Brief Form Submission** | Yes (`generate_lead`) | **No** *(GA4 unset)* | Fired on `/`, `/contact`, `/get-a-quote`, `/free-technical-audit`, `CityLandingClient`; **MISSING** on `HireDeveloperTemplate.tsx` (350+ pages including `/hire-fintech-developers`!) and `HireModal.tsx` (verify modal). |
| **WhatsApp Clicks** | Yes (`whatsapp_click`) | **No** *(GA4 unset)* | Fired on Footer, `/`, `/contact`, `/get-a-quote`, `/book-a-call`; **MISSING** on `HireDeveloperTemplate.tsx`, `/services/*`, and `/locations/nairobi`. |
| **Telephone Clicks (`tel:`)** | Yes (`tel_click`) | **No** *(GA4 unset)* | Fired on Navbar mobile icon, Footer, `/`, `/contact`; **MISSING** on `HireDeveloperTemplate.tsx` sticky bar and `/locations/nairobi`. |
| **Email Clicks (`mailto:`)** | **NO — Not in `BitWorksEventName`!** | **No** | Zero `email_click` tracking anywhere (`Footer.tsx`, `ContactClient.tsx`, etc.). |
| **Quote Estimator Step & Completion** | Partial (`generate_lead` on final submit only) | **No** *(GA4 unset)* | No step-progression event (`quote_step_view`) or dedicated `quote_estimator_complete` distinction to measure funnel drop-off between Steps 1→4. |
| **Booking Interactions** | Yes (`book_call_click`, `schedule_confirmed`) | **No** *(GA4 unset)* | `ServicePageClient.tsx` "Book a Call" button links to `/contact` without `book_call_click`. |
| **Portfolio / Case Study Engagement** | **NO — Not in `BitWorksEventName`!** | **No** | Zero tracking when organic visitors inspect case studies or click from a case study into scoping (`case_study_view` / `case_study_cta_click`). |

### 3.2 Recommended Standardized GA4 Event Schema (Consent Mode v2 Compliant)

Configure these events in `lib/analytics.ts` and mark the primary lead actions as **Key Events (Conversions)** in GA4 Admin once `NEXT_PUBLIC_GA4_ID` is live:

| Event Name | GA4 Key Event? | Trigger | Recommended Parameters |
| --- | :---: | --- | --- |
| `generate_lead` | **Yes (Primary)** | Successful `201` response from `/api/contact` on any form (`/`, `/contact`, `/get-a-quote`, `/free-technical-audit`, `HireDeveloperTemplate`, `HireModal`) | `lead_source` (`homepage_brief`, `contact_form`, `quote_estimator`, `free_audit`, `hire_page_inline`), `segment` (`ke_sme`, `ngo_me`, `us_uk`), `service`, `currency` (`KES`, `USD`, `GBP`), `budget_band`, `nda_requested` (`true`/`false`), `source_page`, `utm_source`, `utm_medium`, `utm_campaign` |
| `quote_estimator_step` | No (Funnel) | User advances Step 1 → 2 → 3 → 4 on `/get-a-quote` | `step_number` (`1`–`4`), `segment`, `scope_id`, `currency` |
| `quote_estimator_complete` | **Yes (Primary)** | Successful submission of 4-step estimator on `/get-a-quote` *(alongside or parameterized in `generate_lead`)* | `segment`, `scope_id`, `estimated_band`, `integrations_count`, `currency`, `source_page` |
| `schedule_confirmed` | **Yes (Primary)** | Discovery call slot confirmed on `/book-a-call` (or Cal.com webhook/callback) | `segment`, `call_length` (`15min`/`30min`), `timezone` (`EAT`/`GMT`/`EST`), `nda_requested`, `source_page` |
| `whatsapp_click` | **Yes (Primary — Kenya!)** | Click on any `wa.me/254707615535` link or floating WhatsApp button | `cta_location` (`floating_button`, `hero`, `contact_band`, `footer`, `nairobi_card`), `service_context`, `source_page` |
| `tel_click` | **Yes (Primary — Local)** | Click on any `tel:+254707615535` link | `cta_location`, `source_page` |
| `email_click` | **Yes (Secondary)** | Click on any `mailto:hello@bitworkske.com` link | `cta_location`, `source_page` |
| `book_call_click` | No (Micro-conversion) | Click on any `"Book a Call"` / `"Book Discovery"` CTA | `cta_location`, `source_page` |
| `portfolio_engagement` | No (Engagement) | Click into a case study card or click `"Scope Similar Build"` / `"Request Technical Quote"` on `/case-studies/*` or `/portfolio/*` | `case_study_slug`, `interaction_type` (`card_click`, `cta_click`), `source_page` |
| `tool_calculation` | No (Engagement) | Calculator run on `/tools/*` (already wired across all 7 tools!) | `tool_id`, `source_page` |
| `lead_magnet_submit` | **Yes (Secondary)** | Newsletter or M&E Buyer's Guide submission | `magnet_type`, `source_page` |
