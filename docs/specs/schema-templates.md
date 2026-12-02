# JSON-LD Structured Data Templates (`docs/specs/schema-templates.md`)

**Goal:** Eliminate placeholder bugs (`{{TODO: HEZRON}}`), legal-entity naming drift, invalid `AggregateRating` spam on service pages, and duplicate `Organization` nodes. All routes should compose JSON-LD via a shared builder module (`lib/seo/schema-builders.ts`) using verified constants from `lib/business-info.ts`.

---

## 1. Global Rules & Verification Checklist

1. **Single Verified Entity Source (`lib/business-info.ts`):**
   - `legalName`, `streetAddress`, `telephone`, `registrationNumber`, and `sameAs` URLs must come from **one verified configuration object** confirmed by the business owner (`BW-004`).
   - **Never** emit literal placeholder strings (`{{TODO...}}`, `+14155552671`, `+44 20 7946 0912`) in HTML or JSON-LD.
2. **No Unverified Reviews or `AggregateRating`:**
   - Remove `AggregateRating` from programmatic `Product` schemas (`app/us/[service]/page.tsx`, `app/[slug]/page.tsx`) immediately (`BW-002`, `BW-004`).
   - Only re-enable `AggregateRating` / `Review` schema if dynamically backed by verified, publicly crawlable reviews rendered visibly on `/reviews`.
3. **Graph Deduplication (`@graph`):**
   - Emit `@id` references (`https://www.bitworkske.com/#organization`, `https://www.bitworkske.com/#localbusiness`) once per document instead of duplicating full `Organization` blocks across header/body partials.
4. **Visible Text Parity:**
   - Every `FAQPage` question/answer and `HowTo` / `Offer` price rendered in JSON-LD must match visible DOM content on that URL.

---

## 2. Canonical JSON-LD Templates

### 2.1 Root `Organization` & `LocalBusiness` (`/` & Core Trust Pages)
*Use on `/`, `/about/*`, `/contact`, `/ngo/procurement-and-registration`. Omit `aggregateRating` until verified.*

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.bitworkske.com/#organization",
      "name": "BitWorks",
      "legalName": "{{OWNER_VERIFIED_LEGAL_NAME}}",
      "url": "https://www.bitworkske.com",
      "logo": "https://www.bitworkske.com/icon.png",
      "email": "hello@bitworkske.com",
      "telephone": "{{OWNER_VERIFIED_KE_PHONE}}",
      "sameAs": [
        "{{VERIFIED_LINKEDIN_URL}}",
        "{{VERIFIED_GITHUB_ORG_URL}}"
      ]
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.bitworkske.com/#localbusiness",
      "name": "BitWorks — Software & Systems Engineering",
      "parentOrganization": { "@id": "https://www.bitworkske.com/#organization" },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "{{OWNER_VERIFIED_WESTLANDS_ADDRESS}}",
        "addressLocality": "Nairobi",
        "addressRegion": "Nairobi County",
        "addressCountry": "KE"
      },
      "areaServed": ["KE", "UG", "TZ", "RW", "US", "GB"],
      "priceRange": "$$"
    }
  ]
}
```

### 2.2 `Service` + `Offer` Template (`/services/*`, `/offers/*`, `/solutions/*`, `/us/*`, `/uk/*`)
*Replaces misuse of `Product` + fake `AggregateOffer`/`AggregateRating`.*

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "{{CANONICAL_URL}}#service",
  "name": "{{SERVICE_OR_OFFER_NAME}}",
  "description": "{{META_DESCRIPTION}}",
  "serviceType": "{{CATEGORY_LABEL}}",
  "provider": { "@id": "https://www.bitworkske.com/#organization" },
  "areaServed": ["{{AREA_CODES}}"],
  "offers": {
    "@type": "Offer",
    "url": "{{CANONICAL_URL}}",
    "priceCurrency": "{{KES_OR_USD_OR_GBP}}",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "minPrice": "{{MIN_PRICE}}",
      "maxPrice": "{{MAX_PRICE}}",
      "priceCurrency": "{{KES_OR_USD_OR_GBP}}"
    },
    "availability": "https://schema.org/InStock"
  }
}
```

### 2.3 `BreadcrumbList` Template (All Non-Root Pages)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.bitworkske.com/" },
    { "@type": "ListItem", "position": 2, "name": "{{HUB_NAME}}", "item": "{{HUB_URL}}" },
    { "@type": "ListItem", "position": 3, "name": "{{PAGE_NAME}}", "item": "{{CANONICAL_URL}}" }
  ]
}
```

### 2.4 `FAQPage` Template (All Wave 1–4 Pages with 5–8 FAQs)
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "{{VISIBLE_FAQ_QUESTION_1}}",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "{{VISIBLE_FAQ_ANSWER_1}}"
      }
    }
  ]
}
```

### 2.5 `WebApplication` / `SoftwareApplication` Template (`/tools/*` & Verified Case Studies)
*Do NOT attach unverified `aggregateRating`. Note `applicationCategory` cleanly.*
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "{{TOOL_NAME}}",
  "url": "{{CANONICAL_URL}}",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "All",
  "browserRequirements": "Requires JavaScript",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "KES"
  },
  "publisher": { "@id": "https://www.bitworkske.com/#organization" }
}
```

### 2.6 `Article` / `TechArticle` Template (`/blog/*`, `/compare/*`, `/build/*`)
```json
{
  "@context": "https://schema.org",
  "@type": "{{ARTICLE_OR_TECHARTICLE}}",
  "headline": "{{H1_OR_TITLE}}",
  "description": "{{META_DESCRIPTION}}",
  "datePublished": "{{ISO_PUBLISHED_DATE}}",
  "dateModified": "{{ISO_MODIFIED_DATE}}",
  "mainEntityOfPage": "{{CANONICAL_URL}}",
  "author": {
    "@type": "Person",
    "name": "{{VERIFIED_AUTHOR_NAME}}",
    "url": "https://www.bitworkske.com/about/team"
  },
  "publisher": { "@id": "https://www.bitworkske.com/#organization" }
}
```
*(Ensure `/blog/[slug]` wraps editorial articles cleanly in **one** primary H1 and does not render duplicate H1s from markdown content.)*

### 2.7 `ContactPage` (` /contact`, `/book-a-call`, `/get-a-quote`)
```json
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "{{PAGE_TITLE}}",
  "url": "{{CANONICAL_URL}}",
  "mainEntity": { "@id": "https://www.bitworkske.com/#organization" }
}
```

---

## 3. Page-Type Schema Matrix (Quick Reference)

| Route Pattern | Required JSON-LD Types | Prohibited Schema Patterns |
| --- | --- | --- |
| `/` | `Organization`, `ProfessionalService`, `WebSite` | Fake `AggregateRating` |
| `/services/*`, `/offers/*`, `/solutions/*`, `/pricing/*` | `Service` (+ `Offer`/`PriceSpecification`), `FAQPage`, `BreadcrumbList` | `Product` + `AggregateRating: 4.9` |
| `/us`, `/uk`, `/us/*`, `/uk/*` | `Service` (with `USD`/`GBP` `priceCurrency` & `US`/`GB` `areaServed`), `FAQPage`, `BreadcrumbList` | `KES` pricing or Kenya/M-Pesa offers inside US/UK schemas |
| `/ngo`, `/ngo/*`, `/solutions/ngo-*` | `Service` (+ `Offer`), `FAQPage`, `BreadcrumbList` (`GovernmentService` NOT used; private vendor) | Unverified ISO/SOC2 certs or donor agency `affiliation` |
| `/tools/*` | `WebApplication` (`price: "0"`), `FAQPage`, `BreadcrumbList` | Missing `url` / inheriting root canonical |
| `/compare/*`, `/blog/*` | `Article` or `TechArticle`, `FAQPage`, `BreadcrumbList` | Multiple `H1` tags or invented `dateModified` (`new Date()`) |
| `/portfolio/*` (verified only) | `CreativeWork` / `SoftwareApplication`, `BreadcrumbList` | Fabricated client `Review` or stock-photo URLs |
