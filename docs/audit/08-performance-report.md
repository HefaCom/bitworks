# 08 — Performance & Core Web Vitals Report

**Summary:** Chrome DevTools lab traces and mobile Lighthouse audits across **6 representative templates** reveal that **the homepage (`/`) fails Core Web Vitals with an LCP of 4,842 ms** (4,582 ms render delay), while **the service page (`/services/custom-software-development`, LCP 2,607 ms)** and **case study page (`/portfolio/pentao-sacco`, LCP 2,570 ms)** sit in the "Needs Improvement" band (`> 2,500 ms`). Programmatic static pages (`/build/...`, `/tools/...`) load fast (`LCP 871–990 ms`). CLS is `0.00–0.02` across all tested templates. Accessibility scores (`86–93`) fail on button color contrast (`2.1–2.56:1`), missing `aria-label` on the floating WhatsApp button, prohibited `aria-label` on `<div>` marquees, and undersized footer touch targets.

---

## 1. Lab Measurements by Template (2026-12-02)

*Note: CrUX field data returned `n/a – no data for this page in CrUX`. All timings below are Chrome DevTools lab measurements (`1x` CPU, local Nairobi network); real Kenyan 3G/4G mobile devices will experience higher latency.*

| Template | Tested URL | LCP (ms) | TTFB (ms) | Render Delay (ms) | CLS | LH Mobile A11y | LH Best Practices | LH SEO | LH Agentic |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage | `/` | **4,842** (Poor) | 260 | **4,582** | 0.00 | 87 | 100 | 100 | 67 |
| Core Service | `/services/custom-software-development` | **2,607** (NI) | 416 | **2,191** | 0.00 | — | — | — | — |
| Portfolio Case Study | `/portfolio/pentao-sacco` | **2,570** (NI) | **637** | **1,933** | 0.00 | 86 | 100 | 92 | 67 |
| Blog Post (`force-dynamic`) | `/blog/how-much-does-a-website-cost-in-kenya-2026` | **1,603** (Good) | **712** | 891 | 0.02 | 90 | **77** | 92 | 67 |
| Programmatic Playbook | `/build/mpesa-stk-push/laravel` | **990** (Good) | 234 | 756 | 0.00 | 93 | 100 | 100 | 67 |
| Free Tool (Client-only) | `/tools/mpesa-fee-calculator` | **871** (Good) | 409 | 462 | 0.00 | 91 | 100 | 92 | 67 |
| Hire Developer | `/hire-react-developers` | — | — | — | 0.00 | 91 | 100 | 100 | 67 |

*(NI = Needs Improvement `2,500–4,000 ms`; Poor = `> 4,000 ms`.)*

---

## 2. Root Causes of Slowness & Failed Audits

### 2.1 Homepage LCP Render Delay (4,582 ms) — **High**
1. **Entire landing page is `'use client'` (`app/components/landing/DigisLandingPage.tsx:1`):** Zero static SSR interactivity split; the browser must download, parse, and hydrate all 1,254 lines plus Framer Motion, `lucide-react`, `CaseShowcaseSection`, `HeroArchitectureShowcase`, and `CompanyMarquee` before painting the hero LCP element (`opacity: 0` initial state on `motion.div` at `line 173`).
2. **Client-side Geo IP call (`app/components/ClientGeoRouter.tsx:108`):** Executes `fetch('https://api.country.is')` (and fallback `/api/geo`) on mount inside `RootLayout`, adding third-party network activity and forced-reflow/navigation work on initial load.
3. **Eager below-the-fold `<video>` preloading (`DigisLandingPage.tsx:884-891`):** Renders two `<video autoPlay muted loop preload="metadata">` tags (`/videos/testimonials/*.mp4`) on hydration, competing for bandwidth.
4. **Commented-out Next.js optimization (`next.config.ts:4-6`):** `experimental.optimizePackageImports: ['framer-motion', 'lucide-react']` is commented out, increasing client bundle size.

### 2.2 Elevated TTFB on Blog & Portfolio (637–712 ms) — **Medium**
1. **`force-dynamic` + blocking D1 queries:** `app/blog/[slug]/page.tsx:12-13` sets `export const dynamic = 'force-dynamic'; export const revalidate = 0;`, forcing a round-trip to remote Cloudflare D1 on every request instead of edge-cached ISR.
2. **`app/portfolio/[id]/page.tsx:14`:** Queries D1 sequentially in `generateMetadata` and `Page` (`DocumentLatency` insight flagged `532 ms` savings on `/portfolio/pentao-sacco`).
3. **Middleware on all non-static routes (`middleware.ts:241-251`):** Runs Edge middleware on every HTML request.

### 2.3 Media & Image Optimization Issues — **Medium**
1. **Logo navbar `sizes` & preload bloat:** In live `/` HTML, `<link rel="preload" as="image" imageSrcSet="/_next/image?url=%2Fimages%2Fbranding%2Flogo-navbar.png&w=16... 16w, ... 1920w" imageSizes="(min-width: 640px) 208px, 176px">` generates 14 width variants in the preload header.
2. **External unoptimized/stock images & broken `placehold.co`:** `app/data/projects.ts` and `CaseShowcaseSection.tsx` load 12 external Unsplash images (`images.unsplash.com`), a Cloudfront preview image, and fallback to `placehold.co` (`app/portfolio/[id]/page.tsx:72`). `AboutClient.tsx:378` uses `unoptimized` on SVGs, while `Testimonials.tsx:162` uses raw `<img>` instead of `next/image`.
3. **Blog Best Practices `77`:** `/blog/how-much-does-a-website-cost-in-kenya-2026` triggered `third-party-cookies` (**18 third-party cookies**) and `inspector-issues` (likely from embedded external media or Cloudflare/Firebase assets).

### 2.4 Accessibility & Agentic Browsing Failures (Site-Wide) — **High**
1. **Floating WhatsApp link missing accessible name (`app/components/Footer.tsx:258-270`):** Fails both `link-name` (Accessibility) and `agent-accessibility-tree` (Agentic Browsing `67`) on **every single page**. Fix: add `aria-label="Chat with BitWorks on WhatsApp"`.
2. **Footer touch targets too small (`Footer.tsx:199-227`):** `"Plumbers"`, `"HVAC"`, `"Roofing"`, `"Real Estate"`, etc. are `16px` tall (`target-size` failure across all pages; must be `>= 24×24px` or spaced with `py-1.5`).
3. **Color contrast failures (`color-contrast`):**
   - `text-slate-400` (`#94a3b8`) on white/slate-50 backgrounds (`2.45–2.56:1`, fails `4.5:1`) in `DigisLandingPage.tsx`, `HireDeveloperTemplate.tsx`, `BlogPostClient.tsx`.
   - White text (`#ffffff`) on `#FF9900` (`2.14:1`) and `#E5A83B` (`2.10:1`) CTA buttons in `HireDeveloperTemplate.tsx` and `ProjectDetailClient.tsx` (use `#081836` dark navy text on `#E5A83B`, as done on `DigisLandingPage.tsx`).
4. **Prohibited `aria-label` on `<div>` (`CompanyMarquee.tsx:54, 149`):** `<div aria-label="...">` without a `role` triggers `aria-prohibited-attr` and breaks `agent-accessibility-tree`. Use `role="region"` or remove `aria-label` in favor of a visually hidden heading.
5. **Heading order skip (`app/tools/mpesa-fee-calculator/page.tsx:230`):** Jumps from `<h1>` directly to `<h3>` (`heading-order` failure).

---

## 3. Concrete Performance Action Plan

| Priority | Change | Target File(s) | Expected Impact |
| --- | --- | --- | --- |
| 1 | Remove `opacity: 0` initial state on hero `motion.div`, split `DigisLandingPage` so hero & above-the-fold sections render as Server Components, and lazy-load `CaseShowcaseSection` / video modal. | `DigisLandingPage.tsx`, `HeroArchitectureShowcase.tsx` | Cuts homepage LCP from `4,842 ms` to `< 1,800 ms` (**High**) |
| 2 | Delete `ClientGeoRouter.tsx` (eliminating `api.country.is` call) and remove IP-based 307 redirects from `middleware.ts`. | `app/layout.tsx`, `ClientGeoRouter.tsx`, `middleware.ts` | Eliminates third-party blocking call & crawler redirects (**High**) |
| 3 | Enable `experimental.optimizePackageImports: ['framer-motion', 'lucide-react']` in `next.config.ts`. | `next.config.ts` | Reduces client JS payload & legacy JS polyfill overhead (**Medium**) |
| 4 | Switch `/blog/[slug]` and `/portfolio/[id]` from `force-dynamic` / uncached D1 to `revalidate = 3600` + `React.cache()` around DB queries so `generateMetadata` and `Page` share one query, and use `revalidatePath` on admin edits. | `app/blog/[slug]/page.tsx`, `app/portfolio/[id]/page.tsx` | Cuts TTFB from `637–712 ms` to `< 150 ms` cached & fixes streaming metadata (**High**) |
| 5 | Fix `Footer.tsx` WhatsApp `aria-label`, footer link padding (`py-1.5`), `CompanyMarquee.tsx` `role="region"`, `#081836` text on gold/amber buttons, and `text-slate-600` instead of `text-slate-400`. | `Footer.tsx`, `CompanyMarquee.tsx`, `HireDeveloperTemplate.tsx`, `ProjectDetailClient.tsx` | Lifts Lighthouse Accessibility `87 → 98+` and Agentic Browsing `67 → 100` (**Medium**) |
