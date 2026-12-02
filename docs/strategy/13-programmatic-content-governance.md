# 13 — Programmatic Content Governance & Quality Gates

**Summary:** The existing quality gate script (`lib/programmatic/seo-gates.ts` / `scripts/content-check.ts`) passed all `1,355` programmatic records despite **86.6% boilerplate duplication** in `hire-developers`, **240 synthetic-vendor comparisons**, and **153-word glossary stubs** because it measured 5-gram similarity across entire serialized JSON objects and ignored `hire-developers`, `custom-landings`, and `businessLandings`. This document replaces those permissive checks with strict, enforceable governance before any new or programmatic page may be indexed.

---

## 1. Why Existing Gates Failed (`lib/programmatic/seo-gates.ts`)

| Existing Check | Why It Let Spam Through | Replacement Rule |
| --- | --- | --- |
| `extractEntityFullText(entity)` | Serialized JSON metadata, slugs, arrays, and keys together, inflating word counts past `200` even when body copy was `139` words (`tier8_glossary`). | Measure **rendered prose body only** (excluding metadata, titles, JSON keys, and shared component chrome). |
| `checkContentSimilarity(..., 0.70)` | `70%` 5-gram Jaccard threshold is far too high (allows ~85% shared prose once entity names are swapped), and omitted `hire-developers` (86.6% sim) & `custom-landings` (72.8% sim). | Enforce **pairwise 5-gram Jaccard `< 0.35`** on body prose across all pages in the same template; fail build if any pair exceeds `0.35`. |
| Metadata Length Gate (`<= 65` chars) | Data generators truncated titles mid-word with `...` (`594` pages) to pass `<= 65`. | Reject any title or meta description ending in `...` or exceeding `60` chars (title) / `155` chars (meta description). |
| No Fact / Entity Verification | Allowed 40 invented vendors (`savannah-cloud-cloud`), fake testimonials (`PayStack Nairobi`), 404 GitHub URLs, and fabricated survey counts (`sampleSize: 45`). | Every named vendor, metric, certification, testimonial, and URL must reference a verified record in a reviewed registry. |

---

## 2. Hard Rules for All Templated & Generated Pages

1. **Minimum Unique Substantive Content:**
   - Commercial / Offer / Solution / Hire pages: **`>= 600` words** of page-specific prose (or an interactive calculator/tool + `>= 350` words of usage/methodology guide).
   - Developer reference pages (`/errors/*`, `/build/*`): **`>= 350` words** + **verified, runnable code snippet (>= 25 lines)** or exact raw API payload tested in sandbox.
   - Swapping a city, stack, framework, or agency name into a template is **banned**.
2. **Required Authoritative Data Sources:**
   - **Pricing & tariffs:** Must cite official provider tariff schedules (Safaricom Daraja/M-Pesa, KRA eTIMS, Pesapal, Paystack) with `verifiedDate` and public source URL, or clearly state `"BitWorks project range"` (never `"survey of N agencies"` without raw data).
   - **Regulatory / Compliance:** Must cite the specific Act, Regulation, or Gazette notice (e.g., *Kenya Data Protection Act 2019*, *Tax Procedures (eTIMS) Regulations 2023*) and official portal (`kra.go.ke`, `odpc.go.ke`, `centralbank.go.ke`).
   - **Competitor comparisons:** Only real, active vendors with public websites and verifiable pricing/docs. **Zero synthetic/invented competitors.**
   - **Proof & Testimonials:** Only real BitWorks clients/projects with written permission (or explicitly labeled `"Synthetic Demo"` for interactive M&E/software showcases).
3. **Human Review & Technical QA:**
   - Every generated page requires: (a) technical accuracy review by a senior engineer (for code/error/API pages) and (b) editorial + compliance review by the content owner (for claims, pricing, and ODPC/legal accuracy).
   - `verified: true` and `lastVerified` in data files may only be set after human review, never bulk-stamped across hundreds of rows.
4. **Staged Rollout & Search Console Monitoring:**
   - Publish in batches of **<= 20 pages per wave**.
   - Check Google Search Console **Page Indexing** report 14 and 28 days after submission via the section-specific sitemap.
   - **Circuit breaker:** If `> 30%` of a batch sits in *"Crawled – currently not indexed"* or *"Discovered – currently not indexed"* after 28 days, **halt all further expansion** in that template, `noindex` non-performing stubs, and upgrade content depth before publishing more.

---

## 3. Mandatory Pre-Index Checklist (Every New Page Must Pass)

| # | Gate Check | Pass Criterion | Automated / Manual |
| --- | --- | --- | --- |
| 1 | **Intent & Non-Cannibalization** | Primary keyword maps to 1 canonical URL; no competing page targets the same keyword/region. | Manual |
| 2 | **Unique H1 & Opening** | Unique `<h1>` containing primary keyword + opening paragraph naming buyer & concrete outcome. | Automated + Manual |
| 3 | **Unique Body Threshold** | `>= 600` words unique prose (commercial) or `>= 350` words + runnable code/tool; pairwise 5-gram similarity `< 0.35`. | Automated (`content:check`) |
| 4 | **No Truncated Meta** | Title `<= 60` chars, meta description `140–155` chars, zero `...` truncations, unique across site. | Automated |
| 5 | **Pricing & Timeline** | Commercial/offer pages display transparent KES and/or USD ranges, timeline, and inclusions. | Manual |
| 6 | **Verified Proof Only** | Zero unverified certifications (`ISO 27001`, `SOC 2`), zero stock-avatar testimonials, zero invented metrics. | Automated blocklist + Manual |
| 7 | **Valid JSON-LD & Links** | Valid `Service`/`Article`/`FAQPage`/`BreadcrumbList` schema; `0` 404 outbound internal/GitHub links; `>= 3` internal links (up/across/down). | Automated |
| 8 | **Canonical & Hreflang** | Self-referencing canonical; `hreflang` only if genuine multi-region twin exists; zero geo-307 redirects. | Automated |
| 9 | **Conversion Path & Tracking** | Working CTA above fold, WhatsApp/booking/quote link, and GA4 conversion events firing. | Manual QA |
| 10 | **Accessibility & CWV** | Mobile LCP `< 2.5s`, CLS `< 0.1`, contrast `>= 4.5:1`, accessible link names (`aria-label`). | Automated (Lighthouse) |
