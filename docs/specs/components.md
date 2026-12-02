# Reusable UI & Funnel Components Specification (`docs/specs/components.md`)

**Goal:** Standardize every conversion, trust, pricing, and technical-UI component shared across Waves 1–4 pages (`11-page-plan-reconciled.csv` & `19-ngo-me-page-plan.csv`) so agents build cohesive, accessible (`>= 98` Lighthouse A11y), fast (`LCP < 2.5s`), and properly instrumented Next.js App Router views without duplicated JSX or unverified claims.

---

## 1. Global Navigation & Chrome

### 1.1 `PrimaryNavigation` (`app/components/Navigation.tsx` & `GeoNavigation.tsx`)
- **Top-Level Items (`<= 6` dropdown triggers + 2 direct actions):**
  1. `Services` → Kenya SME services (`/services/mpesa-integration-kenya`, `custom-software-development-kenya`, `mobile-app-development-kenya`, `website-development-kenya`), Fixed-Price Sprints (`/offers`), Technical Tools (`/tools`).
  2. `Solutions` → Industries (`/solutions/sacco-banking-software`, `clinic-management-system`, `school-management-system`, `real-estate-property-management`) + dedicated **NGOs & M&E** highlight linking to `/ngo`, `/solutions/ngo-me-software-kenya`, `/ngo/capability-statement`.
  3. `US & UK Teams` → Dedicated Squads (`/us`, `/uk`), Stack Hiring (`/us/hire-react-developers`, `/uk/hire-developers-gmt-overlap`), USD/GBP Rates (`/pricing/hire-developers-usd`).
  4. `Pricing` → `/pricing`, `/pricing/website`, `/pricing/mpesa-integration`, `/pricing/etims-integration`, `/pricing/me-system`.
  5. `Work & Proof` → `/portfolio`, `/reviews`, `/about/team`, `/about/how-we-work`, `/about/security-and-compliance`.
  6. Direct CTA Buttons: **Secondary** `Book a Call` (`/book-a-call`, tracks `book_call_click`) and **Primary** `Get a Quote` (`/get-a-quote`).
- **Accessibility & Performance Rules:** Zero `opacity: 0` initial state on above-the-fold wrapper; keyboard-navigable dropdown menus with `Escape` close and `aria-expanded`; visible text contrast `>= 4.5:1`.

### 1.2 `GeoSwitcherBanner` (Replaces `ClientGeoRouter.tsx` & `middleware.ts` 307 Redirects)
- **Behavior:** Reads optional `x-vercel-ip-country` / `Accept-Language` or `bw_geo_dismissed` cookie **without redirecting**. Renders a slim, dismissible banner only when detected region differs from current path (e.g., US visitor on `/`: *"Looking for dedicated US-timezone engineering squads in USD? Switch to BitWorks US → `/us`"*).
- **Zero Crawler Interference:** Crawlers always receive HTTP `200` on `/`, `/us`, and `/uk`.

### 1.3 `SiteFooter` (`app/components/Footer.tsx`)
- **Fixes Required (`BW-005`, `BW-007`, `BW-009`):**
  - Remove dead links returning 404 (`/us/contact`, `/us/portfolio`, `/uk/contact`, `/uk/portfolio`).
  - Give every interactive link `min-h-[44px]` or `py-2` vertical hit area so Lighthouse touch-target checks pass.
  - Wire newsletter form to `POST /api/subscribe` (email validation, honeypot field, loading spinner, inline success/error toast, `lead_magnet_submit` GA4 event) — replacing `e.preventDefault()`.

### 1.4 `FloatingWhatsAppButton`
- **Requirement:** Must include explicit `aria-label="Chat with BitWorks on WhatsApp"`, pre-filled contextual `?text=` containing current page title/URL, and `onClick` tracking `whatsapp_click` (`button_location: 'floating'`, `segment`, `page_template`).

---

## 2. Core Conversion & Lead-Capture Components

### 2.1 `OfferCard` & `OfferSprintHero` (Used on `/offers/*`, `/solutions/*`, `/ngo/*`)
```ts
export interface OfferSprintProps {
  badgeText: string;            // e.g., "Fixed-Price 14-Day Sprint"
  h1: string;                   // Exact target H1
  subheadline: string;          // Concrete outcome & deliverable summary
  priceRangeKes?: string;       // e.g., "KES 180,000 – 320,000"
  priceRangeUsd: string;        // e.g., "$1,400 – $2,500"
  timelineLabel: string;        // e.g., "10–14 Business Days"
  primaryCta: { label: string; href: string; segment: 'ke_sme' | 'us_uk' | 'ngo_me' };
  secondaryCta: { label: string; href: string; type: 'whatsapp' | 'book_call' | 'pdf' };
  scopeBullets: string[];       // Exactly 4–6 concrete deliverables
  excludedBullets?: string[];   // Explicit out-of-scope clarity (prevents disputes)
}
```
- **Visual Rules:** Immediate paint on Server Component HTML (no Framer Motion `initial={{ opacity: 0 }}`). Displays KES + USD side-by-side on Kenya/NGO routes, USD/GBP on `/us` and `/uk` routes.

### 2.2 `PricingTierGrid` (`app/pricing/*`)
- **Columns:** 3 scoped packages (e.g., *Starter / Sprint*, *Growth / Full System*, *Enterprise / Retainer*) with transparent price bounds, clear `"What's Included"` vs `"Not Included (Optional Add-Ons)"`, expected timeline, and currency toggle (`KES` / `USD` on KE & NGO pages; `USD` / `GBP` on US & UK routes).
- **Mandatory Disclaimer:** Shows *"Final quote confirmed within 24 hours after a 15-minute scope review; third-party gateway/SMS/server fees billed directly at provider cost."*

### 2.3 `QuoteEstimatorWizard` (`/get-a-quote`)
- **Multi-step client wizard (4 steps):**
  1. **Buyer Segment** (`Kenya/EA Business System` | `US/UK Dedicated Developers` | `NGO / M&E Program`)
  2. **Scope Selector** (tailored options per segment: e.g., STK Push / C2B / Paybill Recon / eTIMS / Kobo-ODK / Custom M&E / Full-Stack Squad)
  3. **Currency & Timeline** (automatically locks KES/USD for KE & NGO, USD/GBP for US/UK — fixing existing KES leakage on US routes)
  4. **Contact & NDA Option** (Name, Work Email, Phone/WhatsApp, Organization, optional `"Send NDA prior to call"`, hidden UTM/landing-page capture).
- **Submission:** Calls `POST /api/contact`, persists to D1 `leads` table with `segment` & `utm_*`, shows estimated budget range + confirmation screen linking directly to `/book-a-call` (`schedule_confirmed` flow).

### 2.4 `CalEmbedBooking` (`/book-a-call`)
- **Tabs by Timezone:** `East Africa (EAT)` | `UK & Europe (GMT/BST)` | `North America (EST/PST)` embedding Cal.com inline widget with `onBookingSuccessful` firing GA4 `schedule_confirmed`. Includes fallback WhatsApp / Email button if script fails or user prefers async review.

### 2.5 `LeadMagnetEmailGate` (`/tools/*` Exports & `/ngo/capability-statement` PDF)
- **Pattern:** Interactive tools (`/tools/mpesa-fee-calculator`, `payroll-calculator`, `daraja-error-decoder`, `sample-size-calculator`, `ngo-data-readiness-assessment`) render **100% free and un-gated in the browser**. Only **CSV/PDF export** or **Capability Statement PDF download** presents a 2-field form (`Email` + `Organization/Role`), firing `lead_magnet_submit` or `capability_pack_download` via `/api/subscribe`.

---

## 3. Credibility, Proof & Comparison Components

### 3.1 `VerifiedProofBar` (Replaces Fake `CompanyMarquee` & Unverified Cert SVGs)
- **Strict Governance Rule (`BW-001`, `BW-002`):** Must **only** render verifiable items:
  - Registered entity status & physical Westlands office location (`lib/business-info.ts`).
  - Real verified client projects (linking directly to `/portfolio/pentao-sacco`, `haoswipe-real-estate`, `mediconsult`, `agritech-analytics`).
  - Live verified Clutch / Google Review badge **linked directly to the profile URL** (never `clutch.co` root).
  - Engineering control summary linking to `/about/security-and-compliance` (TLS 1.3, RBAC, audit logs, ODPC alignment — **zero** ISO 27001 / SOC 2 / HubSpot / Sendy fakes).

### 3.2 `SyntheticDemoNotice` (Mandatory on NGO & Unlaunched Solution Previews)
- **Design:** Subtle high-contrast amber/slate info strip placed directly above dashboard mockups or interactive M&E screenshots:
  > *"Preview Notice: Figures shown below use synthetic demonstration data generated for architectural illustration. Real beneficiary or donor records are never displayed publicly."*

### 3.3 `DecisionComparisonTable` (`/compare/*`)
```ts
export interface ComparisonTableProps {
  columns: { name: string; badge?: string; priceLabel: string; sourceUrl: string; verifiedDate: string }[];
  rows: { criterion: string; values: string[]; winnerIndex?: number }[];
  honestRecommendationBox: { bestForCompetitor: string; bestForBitWorks: string };
}
```
- **Trust Requirement:** Every external pricing/limit figure includes source link + `Last Verified: YYYY-MM` timestamp, and every comparison includes a candid *"When you should NOT hire BitWorks"* callout (e.g., under 5,000 submissions/mo → use free KoboToolbox).

### 3.4 `ContextualFaqAccordion`
- Renders `<details>`/`<summary>` or accessible button-controlled accordion items (`5–8` FAQs per spec), paired 1:1 with `FAQPage` JSON-LD so visible text matches structured data verbatim.

### 3.5 `HubSpokeRelatedGrid` (`InternalLinksBand`)
- Enforces the 3-way internal link contract on every spec:
  - **Up link** (Parent hub breadcrumb/pill: e.g., `/services`, `/ngo`, `/us`)
  - **Across links** (`2–3` sibling offers/comparisons at same buyer level)
  - **Down links** (`1–2` supporting calculators, pricing pages, or verified case studies).
