# 22 — Definition of Done (Per Page & Per Release)

**Summary:** No page or release ships to production indexation unless it passes every factual, technical SEO, conversion, performance, and governance check below.

---

## 1. Per-Page Definition of Done

### A. Truthfulness & Compliance
- [ ] Zero unverified certifications (`ISO 27001`, `SOC 2 Type II`, `GDPR Audited`), unverified partner badges (`AWS`, `Google Cloud`, `Stripe`, `Microsoft`), or third-party client logos without written proof.
- [ ] Zero stock-photo avatars or fictional testimonials (`ShopEasy Kenya`, `PayStack Nairobi`, `Apex Omni UK`, etc.).
- [ ] Zero fictional phone numbers (`+44 20 7946 0912`, `+14155552671`) or `{{TODO}}` template placeholders.
- [ ] All case study metrics, vendor tariffs, and regulatory citations are backed by verifiable sources or labeled clearly as synthetic demos / BitWorks estimates.
- [ ] *(NGO & M&E pages)* Zero donor/UN endorsements or logos; demos use synthetic beneficiary data; candid about when open-source tools (KoboToolbox, ODK, DHIS2) fit better.

### B. Content Quality & Blueprint
- [ ] Unique `<h1>` containing the primary keyword + unique opening paragraph stating target buyer and concrete outcome.
- [ ] `>= 600` words of unique page-specific prose (or interactive tool + `>= 350`-word guide; `>= 1,200` words for bottom-funnel articles).
- [ ] Pairwise 5-gram body similarity `< 0.35` against all other pages in the same template (`npm run content:check` passes).
- [ ] Transparent KES and/or USD (or GBP for `/uk/*`) pricing range, timeline, and deliverables block (or clear phased grant pricing for NGO pages).
- [ ] Real proof element (named case study, real UI screenshot, tested code snippet, or methodology-backed tool).
- [ ] `5–8` genuine FAQs matching visible copy.

### C. Technical SEO & Linking
- [ ] `<title>` `<= 60` chars, unique, zero `...` truncation; `<meta name="description">` `140–155` chars, unique.
- [ ] Explicit self-referencing `<link rel="canonical">` (never inherited from root layout).
- [ ] Valid `hreflang` (`en-KE`, `en-US`, `en-GB`, `x-default`) ONLY if genuine multi-region equivalents exist.
- [ ] Valid JSON-LD (`Service`/`Product`/`TechArticle`/`SoftwareApplication` + `FAQPage` + `BreadcrumbList` + `Organization`) validated with zero warnings/errors.
- [ ] At least `3` contextual internal links: **up** to hub, **across** to sibling/comparison/pricing, **down** to case study/tool. Zero `404` outbound links.
- [ ] Included in the appropriate section sitemap (only if HTTP `200` and `index, follow`).

### D. Conversion, Tracking & UX
- [ ] Primary CTA above the fold + working `/book-a-call` or `/get-a-quote` link + WhatsApp (`+254 707 615 535`) button where appropriate.
- [ ] GA4 conversion events (`generate_lead`, `whatsapp_click`, `tel_click`, `book_call_click`) verified in browser DevTools/DebugView.
- [ ] Mobile Lighthouse: `LCP < 2,500 ms`, `CLS < 0.1`, `Accessibility >= 95` (`>= 4.5:1` contrast, accessible button/link labels, `>= 24×24px` touch targets).

---

## 2. Per-Release Definition of Done

- [ ] `npm run typecheck` / `next build` succeeds with zero TypeScript or static generation errors.
- [ ] `npm run content:check` and `npm run test:gates` pass with zero similarity, length, or truncation violations.
- [ ] Automated HTTP smoke check confirms: `/` returns `200` for both KE and `?geo=US` (no 307), all redirect map targets resolve cleanly in 1 hop, and 0 internal links return `404`.
- [ ] Sitemap index (`/sitemap-index.xml`) and child sitemaps return `200` XML with valid `lastmod` dates and zero duplicate/redirecting/`noindex` URLs.
- [ ] Search Console spot-inspection confirms canonical selection and rendered HTML for newly deployed Wave URLs.
