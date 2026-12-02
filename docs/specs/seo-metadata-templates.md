# SEO Metadata, Title, Canonical & Hreflang Templates (`docs/specs/seo-metadata-templates.md`)

**Goal:** Eliminate the `1,073` oversized titles (`> 60` chars), `594` `...` truncations, `165` wrong canonicals (caused by `app/layout.tsx` defaulting canonical to `/` and sub-service/category bugs), and broken regional hreflang signals identified in [04-technical-seo-findings.md](file:///Users/koko/Desktop/bitworks/docs/audit/04-technical-seo-findings.md) and [09-sitemap-and-canonical-plan.md](file:///Users/koko/Desktop/bitworks/docs/audit/09-sitemap-and-canonical-plan.md).

---

## 1. Shared Metadata Helper Contract (`lib/seo/build-page-metadata.ts`)

1. **Delete `alternates` from `app/layout.tsx` immediately (`BW-004`).** Never inherit a global canonical URL.
2. **Brand Suffix Rule:** Omit `" | BitWorks Kenya"` / `" | BitWorks"` dynamically whenever appending it would exceed **60 characters** (preventing mid-word truncation and literal `"..."` clipping inside `lib/programmatic/seo-metadata.ts`).
3. **Hard Character Budgets (Enforced by `npm run content:check`):**
   - `title`: **40–60 chars** (warn `> 60`, **fail build `> 65`** or if ending in `...`).
   - `description`: **135–158 chars** (concrete scope + buyer benefit + region/price cue; zero generic *"Delivered in weeks, not months"* spam).
4. **H1 Rule:** Exactly **1** `<h1>` per rendered page; never append `HIRE ... DEVELOPERS` to Kenyan SaaS/NGO solution pages (`custom_landings` bug).

```ts
export interface PageMetaInput {
  path: string;                 // Must start with "/" ("" normalized to "/")
  title: string;                // Must be <= 60 chars final
  description: string;          // 135-158 chars target
  robots?: 'index,follow' | 'noindex,follow' | 'noindex,noindex';
  hreflangPairs?: {
    'en-KE'?: string;
    'en-US'?: string;
    'en-GB'?: string;
    'x-default'?: string;
  };
  ogType?: 'website' | 'article';
  ogImage?: string;
}
```

---

## 2. Title & Meta Description Templates by Route Type

### 2.1 Kenya SME Services & Fixed-Price Offers (`/services/*`, `/offers/*`)
- **Title Formula (`<= 60` chars):** `{Outcome/Service} in Kenya ({Timeline/Cue})`
  - Example (`49 chars`): `M-Pesa STK Push Integration in 14 Days | BitWorks`
  - Example (`51 chars`): `KRA eTIMS Integration Sprint for Kenya ERP & POS`
- **Description Formula (`145–155` chars):** `{Deliverable} built for Kenyan businesses. Clear {KES/USD} scope, production Daraja/eTIMS testing, and {timeline} launch. {CTA}.`

### 2.2 Pricing Pages (`/pricing/*`)
- **Title Formula (`<= 60` chars):** `{System} Cost in Kenya ({Year}) | BitWorks`
  - Example (`51 chars`): `M-Pesa Integration Cost in Kenya (2026) | BitWorks`
  - Example (`48 chars`): `M&E System Development Cost for NGOs | BitWorks`
- **Description Formula (`145–155` chars):** `Transparent {KES and USD} cost ranges for {System}. Compare starter sprints vs custom builds, hidden API costs, timelines, and get a quote.`

### 2.3 US & UK Squad / Hiring Pages (`/us/*`, `/uk/*`)
- **Strict Cleanup Rule:** Strip `"Kenya"`, `"M-Pesa"`, `"KES"`, and `"in Kenya Kenya (US)"` artifacts completely.
- **Title Formula US (`<= 60` chars):** `Hire Senior {Stack} Developers (US Hours) | BitWorks`
- **Title Formula UK (`<= 60` chars):** `Hire Senior {Stack} Developers (UK/GMT) | BitWorks`
- **Description Formula (`145–155` chars):** `Dedicated {Stack} engineers working in {EST/CST or GMT/BST} overlap. Monthly USD/GBP rates, weekly sprints, full IP ownership, and NDA kickoff.`

### 2.4 NGO & M&E Hub, Solutions & Offers (`/ngo/*`, `/solutions/ngo-*`, `/offers/me-*`)
- **Title Formula (`<= 60` chars):** `{M&E Outcome} for NGOs in Kenya | BitWorks`
  - Example (`54 chars`): `M&E Software for NGOs in Kenya: Collect, Track, Report`
  - Example (`48 chars`): `An M&E System for Your Project in 30 Days`
- **Description Formula (`145–155` chars):** `{Workflow solved: offline ASAL data, Kobo/ODK sync, M-Pesa CVA, DQA lineage}. Kenya ODPC aware, zero per-seat fees. Built for grant timelines.`

### 2.5 Decision Comparisons (`/compare/*`)
- **Title Formula (`<= 60` chars):** `{Option A} vs {Option B}: {Decision Angle}`
  - Example (`52 chars`): `KoboToolbox vs ODK vs CommCare: Which Fits You?`
- **Description Formula (`145–155` chars):** `Side-by-side limits, {Year} verified pricing, offline reliability, and integration costs for {Option A} vs {Option B}. Candid fit guide.`

### 2.6 Interactive Calculators & Tools (`/tools/*`)
- **Architectural Rule (`BW-016`):** `/tools/*` page files MUST be **Server Components** exporting static/dynamic `metadata` (putting `'use client'` only on child interactive UI components) so Googlebot receives self-canonical `<link rel="canonical">` and FAQ schema on first HTML chunk.
- **Title Formula (`<= 60` chars):** `Free {Tool Name} ({Year}) | BitWorks`

---

## 3. Canonical & `robots` Policy Matrix

| Route Cluster | Canonical Tag Target | `robots` Meta | Included in Sitemap? |
| --- | --- | --- | --- |
| Core pages (`/`, `/about/*`, `/pricing`, `/book-a-call`, `/get-a-quote`, `/ngo/*`) | Self-URL | `index, follow` | Yes (`sitemap-core.xml` / `sitemap-ngo-me.xml`) |
| `/us`, `/uk`, upgraded `/us/*`, `/uk/*` (Cluster H) | Self-URL (never root `/`) | `index, follow` | Yes (`sitemap-us-uk.xml`) |
| Kenya-specific legacy `/us/*` & `/uk/*` clones | N/A — **301** to Kenya root or **410** | N/A | **No** |
| `/tools/*` (Calculators & Decoder) | Self-URL (`/tools/{slug}`) | `index, follow` | Yes (`sitemap-tools.xml`) |
| `/privacy`, `/terms`, `/cookies` | Self-URL | `index, follow` | Optional / `sitemap-core.xml` |
| `/shop/success`, `/admin/*`, `?utm_*` / `?geo=*` params | Clean path or **noindex** | `noindex, nofollow` (checkout/admin) | **No** |
| Thin glossary suffixes (`-kenya`, `-explained`, etc.), tag archives, 1-post categories | Consolidated target or Self-URL | `noindex, follow` (if kept) or **301/410** | **No** |
| Synthetic vendor comparisons (`240`) & numbered compliance stubs (`140`) | N/A — **410 Gone** (`12-redirect-and-consolidation-map.csv`) | N/A | **No** |
| Stock-photo `projects.ts` placeholders (`/portfolio/aidtrack-nonprofit`, etc.) | N/A — **410 Gone** until replaced | N/A | **No** |

---

## 4. Hreflang Implementation Pattern (`Next.js Metadata alternates.languages`)

Apply **only** on confirmed multi-region pairs:
```ts
// Regional Homepages (/, /us, /uk)
alternates: {
  canonical: currentUrl,
  languages: {
    'en-KE': 'https://www.bitworkske.com',
    'en-US': 'https://www.bitworkske.com/us',
    'en-GB': 'https://www.bitworkske.com/uk',
    'x-default': 'https://www.bitworkske.com',
  },
}

// Matched US/UK Stack Hiring Pair (e.g., /us/hire-react-developers <-> /uk/hire-react-developers)
alternates: {
  canonical: currentUrl,
  languages: {
    'en-US': 'https://www.bitworkske.com/us/hire-react-developers',
    'en-GB': 'https://www.bitworkske.com/uk/hire-react-developers',
    'x-default': 'https://www.bitworkske.com/us/hire-react-developers',
  },
}
```
*Do NOT emit `hreflang` on Kenya-only services (`/offers/*`, `/solutions/*`, `/ngo/*`, `/tools/*`), blog posts, or portfolio case studies.*
