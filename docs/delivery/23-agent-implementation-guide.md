# 23 — Agent Implementation Guide

**Summary:** Step-by-step engineering protocol for implementing the audit fixes, cleanup, and Wave 1–4 pages defined in `docs/delivery/21-backlog.csv` and `docs/specs/page-specs/*.md`.

---

## 1. Execution Rules for Coding Agents

1. **One ticket (or tightly coupled Week 1 pair) per git branch & PR.** Branch naming: `fix/bw-003-disable-geo-redirects` or `feat/bw-014-mpesa-offer-pages`.
2. **Never fabricate copy, metrics, testimonials, certifications, or code outputs.** Use only verified facts from `lib/business-info.ts`, `lib/company-stats.ts` (post-verification), `docs/audit/06-credibility-claims-register.md`, and real project assets. If an owner input (`{{TODO}}`) is still missing, surface it explicitly and block publishing that claim rather than inventing data.
3. **Preserve existing working routes unless explicitly mapped in `12-redirect-and-consolidation-map.csv`.** Every removed/retired URL must return either a `301` to its mapped target or `410 Gone`.
4. **Follow `docs/specs/components.md`, `docs/specs/schema-templates.md`, and `docs/specs/seo-metadata-templates.md`** for every new or upgraded page.

---

## 2. Exact Implementation Sequence

### Stage 1: Week 1 Cleanup & Infrastructure (`BW-001` to `BW-008`)
1. **Claim & Placeholder Purge (`BW-001`, `BW-002`, `BW-004`):**
   - Clean `lib/business-info.ts` and `lib/company-stats.ts` first (single source of truth).
   - Remove fake badges/logos from `PartnerLogos.tsx`, `CompanyMarquee.tsx`, `DigisLandingPage.tsx`, `GeoNavigation.tsx`, `AboutClient.tsx`, `ContactClient.tsx`, `HeroArchitectureShowcase.tsx`, and `public/llms*.txt`.
   - Remove synthetic testimonials from `Testimonials.tsx`, `landing-data.ts`, `custom-landings/pages-data.json`, `hire-developers/pages-data.json`, and `businessLandings/*.ts`.
   - Remove `alternates` from `app/layout.tsx` and create a shared `buildPageMetadata()` helper in `lib/seo.ts`.
   - Wrap `/tools/*` client components inside Server `page.tsx` files that export `generateMetadata` / `metadata`.
2. **Routing & Geo-Redirect Fix (`BW-003`, `BW-005`):**
   - Strip section 3 (IP 307 redirects) from `middleware.ts`, leaving only `410` gone rules and business slug redirects.
   - Remove `<ClientGeoRouter />` from `app/layout.tsx` and replace with a dismissible `<GeoBanner />` component.
   - Fix all 8 `404` internal links (`payroll-calculator`, `HireDeveloperTemplate`, `seo-landings`, `ContactClient`, `llms-full.txt`) and slugify blog category canonicals.
3. **Conversion & Tracking (`BW-006`, `BW-007`, `BW-008`):**
   - Add GA4 + consent banner + event helper (`trackEvent()`), wire `/api/subscribe` to D1, add `/book-a-call` and `/get-a-quote`, fix `/contact` currency options, and realign `/` hero & navigation to Kenya/EA SMEs + NGOs with visible links to `/us` and `/uk`.

### Stage 2: Performance, Programmatic Pruning & Sitemap Index (`BW-009` to `BW-013`)
1. Refactor `DigisLandingPage.tsx` to Server Components + light client islands (`ServiceTabs`, `VideoModal`, `LeadForm`), remove `opacity: 0` above the fold, enable `optimizePackageImports`, switch `/blog/[slug]` and `/portfolio/[id]` to `revalidate = 3600` + `React.cache()`, and fix all Lighthouse Accessibility failures.
2. Implement `12-redirect-and-consolidation-map.csv` rules (`301` and `410` in `next.config.ts` / `middleware.ts`), filter synthetic vendors out of `data/vendors.ts` & `data/comparisons.ts`, filter Kenya slugs out of `US_UK_ELIGIBLE_SLUGS`, and add `robots: { index: false, follow: true }` where `noindex` is specified.
3. Replace `app/sitemap.ts` with `generateSitemaps()` producing the 7 section sitemaps in `09-sitemap-and-canonical-plan.md`.
4. Harden `lib/programmatic/seo-gates.ts` to enforce `< 0.35` body similarity, `>= 600` words, and zero `...` truncated titles.

### Stage 3: Wave 1 & Wave 2 Buildout (`BW-014` to `BW-020` + NGO Core)
1. Implement each Wave 1 and Wave 2 page strictly from its spec file in `docs/specs/page-specs/*.md`.
2. Run verification suite after every ticket before merging:
   - `npm run build`
   - `npm run content:check`
   - `npm run test:gates`
   - Local curl check for HTTP status, `<title>`, `<meta name="description">`, `<link rel="canonical">`, `hreflang`, and JSON-LD parse validity.
   - Mobile Lighthouse check on modified templates (`LCP < 2.5s`, `A11y >= 95`, `SEO 100`).
