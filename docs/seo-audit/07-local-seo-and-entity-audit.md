# 07 — Local SEO & Entity Audit (Nairobi & Kenya)

**Target Primary Local URL:** `https://www.bitworkske.com/locations/nairobi` (**Score: 49 / 100**)  
**Primary Market:** Westlands, Nairobi, Kenya  
**Secondary Markets:** Mombasa, Kisumu, Nakuru, Eldoret, Uganda (Kampala) & East Africa  
**Source Files:** [app/locations/[slug]/page.tsx](file:///Users/koko/Desktop/bitworks/app/locations/[slug]/page.tsx), [lib/locations-data.ts](file:///Users/koko/Desktop/bitworks/lib/locations-data.ts), [lib/business-info.ts](file:///Users/koko/Desktop/bitworks/lib/business-info.ts), [app/layout.tsx](file:///Users/koko/Desktop/bitworks/app/layout.tsx), [app/components/Footer.tsx](file:///Users/koko/Desktop/bitworks/app/components/Footer.tsx)

---

## 1. Local Business Identity & NAP Consistency Audit (Section 8.1)

Local search engines and AI entity graphs cross-check **Name, Address, Phone (NAP)**, legal entity identity, website domain, and profiles across every page, schema block, and external citation. Live inspection revealed **six concrete entity inconsistencies**:

| Entity Attribute | Canonical Source (`lib/business-info.ts`) | Observed Contradictions Across Site / Files | Severity & Required Action |
| --- | --- | --- | --- |
| **Brand Name** | `BitWorks` | Consistent across pages (`Bitworks` lowercase `w` appears on `/professional-web-developers-in-nairobi` & `-kenya` titles). | Standardize capitalization to `BitWorks`. |
| **Legal Entity Name** | `BitWorks Digital Agency` (`app/layout.tsx`, `public/llms-full.txt`, `about/team`) | **`BitWorks Software Limited`** hardcoded in [app/locations/[slug]/page.tsx:52](file:///Users/koko/Desktop/bitworks/app/locations/[slug]/page.tsx#L52), [app/solutions/[slug]/page.tsx:53](file:///Users/koko/Desktop/bitworks/app/solutions/[slug]/page.tsx#L53), and [lib/sitemap-html.ts:473](file:///Users/koko/Desktop/bitworks/lib/sitemap-html.ts#L473). | **Owner Confirmation Required:** Verify exact registered name on Kenya BRS / CR12 certificate and standardize everywhere. |
| **Website** | `https://www.bitworkske.com` | Plaintext `http://www.bitworkske.com/` still resolves `HTTP 200`. | Force 301 HTTP→HTTPS on `www`. |
| **Telephone** | `+254 707 615 535` (`+254707615535`) | Clean across primary pages; however `app/data/businessLandings/*` still contains **`+1-800-BITWORKS`** in US regional blocks (15 occurrences). | Clean up placeholder US toll-free string during later regional cleanup; maintain `+254 707 615 535` across all Kenya pages. |
| **Email** | `hello@bitworkske.com` | Consistent across visible pages and JSON-LD. (`app/api/contact/route.ts` uses `bitworkske@gmail.com` only as internal admin fallback.) | Pass. Add GA4 `email_click` event tracking. |
| **Physical Address / Operating Base** | `streetAddress: process.env.NEXT_PUBLIC_OFFICE_STREET \|\| 'Westlands, Nairobi'`, `postalCode: '00100'`, `geo: (-1.2683, 36.8044)` | 1) `Footer.tsx` prints only **`Nairobi, Kenya`** (drops `Westlands`).<br>2) `/locations/nairobi` prints **`Headquarters Office: Westlands, Nairobi`** without a verified street/building address.<br>3) `NEXT_PUBLIC_OFFICE_STREET` is unset in `.env.local`.<br>4) Historical `docs/audit/06-credibility-claims-register.md` noted an older `llms-full.txt` once listed `"The Mirage, Tower 2, 5th Floor, Chiromo Road"`, which was later removed. | **CRITICAL CONFIRMATION GATE:** Confirm whether BitWorks leases a **staffed, client-facing physical office** in Westlands (with verifiable street/building address and signage for GBP) OR operates as a **Westlands/Nairobi service-area studio / appointment-only office**. **Do NOT invent or publish a misleading street address.** |
| **Business Hours** | `Mo-Fr 08:30-17:30`, `Sa 09:00-13:00` (`lib/business-info.ts` + `layout.tsx` schema) | `ContactClient.tsx` shows `Mon – Fri: 8:30 AM – 5:30 PM (EAT)` (omits Saturday hours); `/locations/nairobi` shows **no business hours at all**; `BookCallClient.tsx` lists `08:30–18:00 EAT`. | Confirm actual operating hours (incl. Saturday availability) and align visible text with `openingHoursSpecification` JSON-LD. |
| **Social / Entity Profiles (`sameAs`)** | `linkedin.com/company/bitworkske/?viewAsMember=true`, `instagram.com/bitworkske/`, `x.com/bitworkske` (`googleBusinessProfile` is empty!) | 1) `?viewAsMember=true` admin parameter leaks into `layout.tsx` JSON-LD & `Footer.tsx`.<br>2) `app/page.tsx` uses wrong slug `linkedin.com/company/bitworks` and `twitter.com/bitworkske`.<br>3) `NEXT_PUBLIC_GBP_URL` is unset. | Strip `?viewAsMember=true`; delete duplicate schema in `app/page.tsx`; add verified GBP URL once active. |

---

## 2. Google Business Profile (GBP) Audit & Local Ranking Framework (Section 8.2)

**Current Access Status:** Authenticated Google Business Profile access was **not available** during this audit, and `NEXT_PUBLIC_GBP_URL` is empty in code/environment. Furthermore, external search checks (`"BitWorks" Nairobi Kenya "Google Business"`) did not surface a verified GBP URL link from the site.

### 2.1 GBP Audit Checklist (Owner Action Required)

| GBP Field | Current Status | Audit Standard & Recommended Configuration |
| --- | --- | --- |
| **Verification Status** | *Unverified — owner check required* | Confirm ownership under a company Google Workspace account (not a personal freelancer Gmail). |
| **Business Name** | *Unverified* | Must match real-world brand exactly: **`BitWorks`** (never stuff keywords like *"BitWorks - Best Website Developers Nairobi"* — risks GBP suspension). |
| **Primary Category** | *Unverified* | **`Software company`** *(closest authoritative match to BitWorks' core commercial positioning)*. |
| **Secondary Categories** | *Unverified* | Add only genuinely delivered categories: `Website designer`, `Computer consultant` (or `Internet marketing service` only if actively pitched locally). Avoid bloated irrelevant categories. |
| **Address vs. Service-Area Business (SAB)** | *Unverified* | **If BitWorks has a staffed Westlands office where clients visit during stated hours (with signage):** Display the exact verified street/building address + Westlands, Nairobi.<br>**If BitWorks operates remotely / appointment-only without permanent public signage:** Configure as a **Service-Area Business** (hide street address, set service areas: Nairobi, Kiambu, Machakos, Mombasa, Kisumu, Nakuru, Kenya) to comply with Google Business Profile guidelines and avoid suspension. |
| **Website Link & Tracking** | *Unverified* | Link to `https://www.bitworkske.com/` (or `/locations/nairobi` only if managing multiple physical branches—for a single Nairobi HQ, link to `https://www.bitworkske.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`). |
| **Phone Number** | *Unverified* | `+254 707 615 535` (exact match to website). |
| **Business Description & Services** | *Unverified* | Plain-English 750-char summary covering custom software, business websites, mobile apps, M-Pesa Daraja, KRA eTIMS, SACCO systems, AI/data, and NGO M&E; populate GBP Services catalog with exact core offerings. |
| **Business Hours** | *Unverified* | Must match website footer, `/locations/nairobi`, and JSON-LD (`Mo-Fr 08:30–17:30`, confirm Saturday `09:00–13:00`). |
| **Photos & Media** | *Unverified* | Upload real, non-stock imagery: authentic team/workspace photos (if office-based), real UI screenshots of authorized builds (Penta-O, HaoSwipe), logo, and cover graphic. |
| **Reviews & Owner Replies** | *Unverified* | Implement a genuine post-launch review workflow asking **real completed clients** for honest Google reviews; respond professionally to every review. Never solicit fake or incentivized reviews. |
| **GBP Performance Insights** | *Unverified* | Export monthly baseline: Profile views, Search queries triggering GBP, Website clicks, Call clicks, Direction requests. |

### 2.2 Local Ranking Reality Check (Relevance, Distance & Prominence)
Google's local pack rankings are governed by **Relevance** (how accurately the GBP categories, services, and linked landing page match the searcher's query), **Distance** (proximity of the searcher or specified location to Westlands/Nairobi), and **Prominence** (genuine Google reviews, local Kenyan citations, press/tech-ecosystem mentions, and organic website authority). **Adding repetitive `"Nairobi"` or `"Westlands"` keywords or creating thin neighbourhood doorway pages will NOT override distance or prominence deficits.**

---

## 3. Local Structured Data Evaluation & Corrected JSON-LD (Section 8.3)

### 3.1 Schema Type Selection & Rules
| Schema Type | Should BitWorks Use It? | Scope & Guardrails |
| --- | --- | --- |
| **`Organization`** | **Yes (Site-wide `@id: #organization`)** | Single canonical entity in `app/layout.tsx` referencing verified logo (`/images/branding/logo-full-transparent.png`), verified BRS `legalName`, cleaned `sameAs` profiles, and `+254707615535`. |
| **`WebSite`** | **Yes (Homepage `/`)** | Ties `https://www.bitworkske.com` cleanly to `#organization`. |
| **`LocalBusiness` (or subtype `ProfessionalService`)** | **Yes — ONLY with verified location facts** | Currently emitted on *every* page in `app/layout.tsx` with `streetAddress: "Westlands, Nairobi"`. **Better practice:** Emit `ProfessionalService` / `LocalBusiness` on Kenyan local pages (`/`, `/locations/nairobi`, `/contact`) tied via `@id` to `#organization`; include `streetAddress` and `geo` **only if a physical client-facing Westlands office is verified** (otherwise use `addressLocality: "Nairobi"`, `addressRegion: "Nairobi County"`, `addressCountry: "KE"`, and `areaServed` without a fake street address). **Never** attach self-serving `AggregateRating` or `Review` stars! |
| **`Service`** | **Yes (Service & Location pages)** | Reference `"provider": { "@id": "https://www.bitworkske.com/#organization" }` instead of re-declaring an inline `Organization` with conflicting legal names or 404 logos! |
| **`BreadcrumbList`** | **Yes (All inner pages)** | Already implemented cleanly on `/locations/nairobi` and `/services/*`. |

### 3.2 Corrected JSON-LD Example for `/locations/nairobi`

*(Use `streetAddress` and `geo` only after confirming a real Westlands office address; omit `streetAddress` if operating as a service-area studio.)*

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://www.bitworkske.com/locations/nairobi#localbusiness",
      "name": "BitWorks",
      "url": "https://www.bitworkske.com/locations/nairobi",
      "image": "https://www.bitworkske.com/images/branding/logo-full-transparent.png",
      "telephone": "+254 707 615 535",
      "email": "hello@bitworkske.com",
      "priceRange": "KES 15,000 - KES 6,500,000+",
      "parentOrganization": {
        "@id": "https://www.bitworkske.com/#organization"
      },
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Nairobi",
        "addressRegion": "Nairobi County",
        "postalCode": "00100",
        "addressCountry": "KE"
      },
      "areaServed": [
        { "@type": "City", "name": "Nairobi" },
        { "@type": "Country", "name": "Kenya" }
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": "08:30",
          "closes": "17:30"
        }
      ]
    },
    {
      "@type": "Service",
      "name": "Software Development & System Integration in Nairobi",
      "description": "Custom software development, business websites, mobile apps, M-Pesa Daraja integrations, KRA eTIMS systems, and NGO M&E platforms delivered from Westlands, Nairobi.",
      "url": "https://www.bitworkske.com/locations/nairobi",
      "areaServed": { "@type": "City", "name": "Nairobi" },
      "provider": { "@id": "https://www.bitworkske.com/#organization" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bitworkske.com" },
        { "@type": "ListItem", "position": 2, "name": "Locations", "item": "https://www.bitworkske.com/locations" },
        { "@type": "ListItem", "position": 3, "name": "Nairobi", "item": "https://www.bitworkske.com/locations/nairobi" }
      ]
    }
  ]
}
```

---

## 4. `/locations/nairobi` Page Quality Audit (Section 8.4)

### 4.1 Relationship Between `/locations/nairobi` and the Homepage (`/`)
- **Homepage (`/`):** National Kenya & East Africa brand hub targeting **`Software development company Kenya`** and routing visitors across all services, proof, and tools.
- **Nairobi Hub (`/locations/nairobi`):** Dedicated local city hub targeting **`Software development company in Nairobi` / `Software developers Nairobi`**—focused specifically on Nairobi client accessibility, consultation options (Westlands/Nairobi commercial districts), Nairobi-relevant systems (Daraja, eTIMS, SACCOs, NGO headquarters in Westlands/Kilimani/Upper Hill/Gigiri), local case studies, and direct contact channels.
- **Anti-Doorway Rule:** Retain the 8 clean regional hubs in `/locations/*` (or audit non-Nairobi hubs in Phase 2), and **do NOT create thin neighbourhood pages** for Westlands, Kilimani, Upper Hill, Karen, CBD, Industrial Area, or every Kenyan town. Cover Nairobi commercial districts naturally within `/locations/nairobi`.

### 4.2 Specific Weaknesses Observed Live on `/locations/nairobi`
1. **Critically Thin Content (~170 Unique Body Words; 329 Total Including Header/Footer):**
   - Contains only a 1-sentence hero subtitle, a 1-line `presenceNote` banner, 4 unexpanded bullet points (`FinTech & SACCO Ledgers`, `International NGOs & M&E Hubs`, `Real Estate & PropTech`, `Clinics & Multi-Branch Retail`), 3 sprint links, and **only 1 FAQ item**!
2. **Orphan Status (`0` Hardcoded Inbound Links):**
   - Neither Homepage (`/`), Header Navigation, Footer, `/services/website-development-kenya`, nor `/services/custom-software-development` links directly to `/locations/nairobi`!
3. **Missing Core Commercial Service Links:**
   - The `"Relevant Sprints & Solutions"` panel links ONLY to 3 offers (`/offers/mpesa-stk-push-14-days`, `/offers/me-system-in-30-days`, `/offers/etims-integration-sprint`)—**omitting** `/services/website-development-kenya`, `/services/custom-software-development`, `/services/mobile-app-development-kenya`, and `/solutions/sacco-software-kenya`!
4. **Zero Local Case Studies & Zero Direct Contact Block:**
   - Does not showcase Nairobi builds (**Penta-O SACCO, Nairobi**; **HaoSwipe, Nairobi**; **MediConsult, Nairobi**).
   - Provides **no visible telephone, WhatsApp button, email, operating hours, or consultation booking card** inside the Nairobi page body!
5. **Unverified Office Claim & Entity Drift:**
   - Displays `"Headquarters Office: Westlands, Nairobi"` without verifying whether it is a public office vs. operating base, and emits `BitWorks Software Limited` in JSON-LD while `layout.tsx` emits `BitWorks Digital Agency`.
6. **Nested `<main>` Landmark (`<main> cnt: 2`)** and **Competing Programmatic City Pages:**
   - Competes directly against `/custom-software-development/nairobi`, `/web-applications/nairobi`, `/website-development-kenya/nairobi`, and `/professional-web-developers-in-nairobi` (addressed in Doc `09`).

### 4.3 Deliverable B Summary & Scorecard — `/locations/nairobi`

- **Current Title:** `Software Development Company in Nairobi | BitWorks Kenya` (56 chars — strong!)
- **Current H1:** `Software & M-Pesa Engineering in Nairobi, Kenya`
- **Current Positioning:** Minimalist Nairobi regional landing page with almost no body depth.
- **Target Intent:** Primary = `Software development company in Nairobi` | Secondary = `software developers Nairobi`, `custom software & M-Pesa integration Nairobi`, `Westlands software studio`.
- **GSC Evidence:** Absent from top 5 Generative AI pages; conventional GSC unverified.

| Category | Weight | Score | Rationale |
| --- | ---: | ---: | --- |
| Search intent & keyword targeting | 15 | **10 / 15** | Strong, natural `<title>` (56 chars) and `<meta description>` (146 chars); penalized for cannibalization with `/custom-software-development/nairobi` & `/professional-web-developers-in-nairobi`. |
| Technical SEO | 15 | **10 / 15** | Fast 126 ms TTFB, clean server-rendered page, explicit `index, follow` and self-canonical, valid `BreadcrumbList`; penalized for nested `<main>`, legal-name schema mismatch (`BitWorks Software Limited` vs `Digital Agency`), and global `LocalBusiness` duplication. |
| On-page SEO | 15 | **8 / 15** | Clean H1 and heading hierarchy (no keyword stuffing or fake awards!), but lacks structured H2 depth (only 3 H2s) and only 1 FAQ. |
| Content quality & expertise | 15 | **4 / 15** | **Major weakness:** ~170 unique body words; 4 bullet labels with zero descriptions; no Nairobi case studies; no Kenya regulatory/payment depth (Daraja, eTIMS, ODPC, SASRA). |
| Internal linking | 10 | **2 / 10** | **0 hardcoded inbound links** site-wide; fails to link out to `/services/website-development-kenya`, `/services/custom-software-development`, or `/case-studies/*`. |
| Local relevance | 10 | **6 / 10** | Names Westlands, CBD, Kilimani, Upper Hill, Industrial Area, and local payment rails; penalized for unverified `"Headquarters Office"` wording, no business hours, and no visible Nairobi contact card. |
| Trust & authority | 10 | **5 / 10** | Clean and honest (zero fake Clutch/ISO seals!), but offers zero local project proof, team link, or client references on the page. |
| UX & conversions | 10 | **4 / 10** | Hero CTA goes to `/get-a-quote?city=nairobi`, but lacks on-page WhatsApp, click-to-call, discovery-call booking CTA, and GA4 telemetry. |
| **TOTAL SCORE** | **100** | **49 / 100** | Clean technical canvas that can jump dramatically once expanded to ~800–1,000 substantive local words with Nairobi case studies, service links, and direct contact channels. |

### 4.4 Recommended Content Expansion Blueprint for `/locations/nairobi`
1. **Local Hero:** Keep strong local title/H1 (`Software Development Company in Nairobi, Kenya` or `Custom Software, Web & M-Pesa Engineering in Nairobi`) + direct `Book a Nairobi Consultation` (`/book-a-call`) & `WhatsApp Nairobi Desk` CTAs.
2. **Confirmed Operating Presence Banner:** Accurately describe Westlands, Nairobi base and **in-person vs. virtual technical consultation availability** (exact wording gated on owner office confirmation).
3. **Services Delivered for Nairobi Organizations (5 Concise Cards):** Website Development Kenya (`/services/website-development-kenya`), Custom Business Software (`/services/custom-software-development`), Mobile App Development (`/services/mobile-app-development-kenya`), M-Pesa Daraja & KRA eTIMS Integrations (`/services/mpesa-integration-kenya`), and NGO M&E Systems (`/ngo`).
4. **Built for Nairobi's Business & Regulatory Environment:** Short practical breakdown covering Safaricom Daraja STK/C2B/B2C, KRA eTIMS OSCU/VSCU, Kenya Data Protection Act (ODPC), mobile performance on Kenyan 4G networks, and multi-branch/SACCO operations across Westlands, CBD, Upper Hill, Kilimani, Industrial Area, and surrounding Nairobi Metro businesses.
5. **Nairobi & Kenya Case Studies:** Link directly to verified **Penta-O SACCO**, **HaoSwipe**, and **MediConsult** case studies (using canonical `/case-studies/*` URLs with consistent facts).
6. **Direct Nairobi Contact & Consultation Card:** Telephone `+254 707 615 535`, WhatsApp link, Email `hello@bitworkske.com`, confirmed operating hours (EAT), mutual NDA availability, and direct links to `/book-a-call` and `/get-a-quote?city=nairobi`.
7. **Expanded Local FAQs (5 Questions, SSR-Visible):** In-person discovery meetings in Nairobi, pricing/billing in KES/USD (and LPO/milestone schedules), M-Pesa/eTIMS support, code/domain ownership, and serving clients outside Nairobi across Kenya & Uganda.
