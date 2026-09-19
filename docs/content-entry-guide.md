# BitWorks Programmatic SEO Content Entry Guide

This document is the standard operating manual for contributing new programmatic SEO datasets to the BitWorks platform.

Every programmatic page on `bitworkske.com` is backed by **strictly validated, human-researched, and engineer-verified seed records**. We enforce automated build-time quality gates to maintain 100% indexation rates, eliminate thin/duplicate content penalties, and guarantee authoritative value for searchers and engineers in East Africa.

---

## Architecture Principles

1. **`verified: true` is Mandatory**: Any record with `verified: false` will be rejected by the loader and will never render or index.
2. **Deterministic Quality Gates**: Every record must pass:
   - **Content Similarity**: Max Jaccard 5-gram shingle similarity $< 0.70$ against all other pages in the cluster.
   - **Unique Meta Tags**: Zero duplicate titles or descriptions.
   - **Title Length**: $30 \le \text{title} \le 65$ characters.
   - **Description Length**: $80 \le \text{metaDescription} \le 165$ characters.
   - **Substantial Content**: Minimum 150 words of verified markdown body per page.
   - **Recency**: Warnings emitted if `lastVerified` $> 180$ days; noindex flag evaluated if $> 365$ days.
3. **6-Slot Internal Linking Graph**: Every entity automatically participates in the deterministic 6-slot link mesh, guaranteeing a minimum of 3 inbound programmatic links per page.

---

## Tier Dataset Schemas & File Locations

### Tier 3: Developer Integration Playbooks (`data/playbooks.ts`)
- **Target Route**: `/build/[rail]/[stack]`
- **Required Fields**:
  - `slug`: e.g. `mpesa-stk-push-laravel-11`
  - `railSlug`: Matches a slug in `data/rails.ts` (`mpesa-stk-push`, `mpesa-c2b`, `kra-etims`)
  - `stackSlug`: Matches a slug in `data/stacks.ts` (`laravel-11`, `nodejs-express`, `nextjs-15`)
  - `prerequisites`: Array of required SDKs, packages, or API sandbox keys
  - `environmentVariables`: Array of `{ key: string, description: string, example: string }`
  - `codeSnippet`: Working, tested server-side code snippet
  - `webhookHandler`: Working webhook callback controller
  - `gotchas`: Array of real, undocumented or tricky production edge cases
  - `relatedErrorSlugs`: Related error codes in `data/errors.ts` (e.g. `['mpesa-2001', 'mpesa-1032']`)
  - `relatedGlossarySlugs`: Related terms in `data/glossary.ts` (e.g. `['stk-push', 'paybill-vs-till']`)

### Tier 4: Error Code Troubleshooting (`data/errors.ts`)
- **Target Route**: `/errors/[provider]/[code]`
- **Required Fields**:
  - `provider`: Provider identifier (`mpesa`, `kra`, `pesapal`, etc.)
  - `code`: The exact raw error code (e.g. `2001`, `1032`, `904`)
  - `httpStatus`: HTTP response code (e.g. `400`, `500`)
  - `officialMeaning`: The official API documentation definition
  - `realWorldCause`: What actually causes this in Kenyan production networks
  - `exactFixSteps`: Ordered array of concrete debugging/resolution steps
  - `codeFixSnippet`: Optional code block demonstrating the programmatic resolution

### Tier 5: Head-to-Head Provider Comparisons (`data/comparisons.ts` & `data/vendors.ts`)
- **Target Route**: `/compare/[category]/[slug]`
- **Required Fields**:
  - `vendorA` & `vendorB`: Slugs of vendors defined in `data/vendors.ts`
  - `category`: e.g. `payment-gateways`
  - `dimensionScores`: Array of comparative scores across pricing, dev experience, payout speed, etc.
  - `verdicts`: Use-case recommendations (e.g., "Best for SACCOs", "Best for High Volume")
  - `differenceScore`: Calculated divergence (must be $\ge 4$ to ensure rich comparative analysis)

### Tier 6: Kenyan Pricing & Cost Data (`data/costs.ts`)
- **Target Route**: `/cost/[item]`
- **Required Fields**:
  - `category`: Cost category (`software-development`, `api-fees`, `infrastructure`)
  - `currency`: Default `'KES'`
  - `costRange`: `{ lowKes: number, averageKes: number, highKes: number, billingCycle: string }`
  - `breakdownItems`: Array of line items (`{ component: string, lowKes: number, highKes: number, note: string }`)
  - `hiddenCosts`: Unbudgeted expenses (e.g., Safaricom paybill tariffs, SSL certs, KRA compliance)

### Tier 7: Regulatory & Compliance Guides (`data/compliance.ts`)
- **Target Route**: `/compliance/[topic]`
- **Required Fields**:
  - `authority`: Regulatory body (`KRA`, `ODPC`, `CBK`, `CAK`)
  - `legalAct`: Full title of the governing act / statutory instrument
  - `deadlineOrEffective`: Statutory effective date
  - `penaltiesSummary`: Concrete financial or criminal penalties for non-compliance
  - `checklist`: Ordered compliance audit items (`{ item: string, mandatory: boolean, description: string }`)

### Tier 8: Developer Glossary (`data/glossary.ts`)
- **Target Route**: `/glossary/[term]`
- **Required Fields**:
  - `shortDefinition`: 1-2 sentence precise technical summary
  - `context`: Kenyan market / regional banking context
  - `seeAlso`: Slugs of related glossary terms or playbooks

### Tier 9: Industry Sector Blueprints (`data/industries.ts`)
- **Target Route**: `/industries/[industry]`
- **Required Fields**:
  - `typicalPainPoints`: Specific architectural hurdles in the sector
  - `regulatoryBodies`: Governing agencies in Kenya
  - `techStackBlueprint`: Array of recommended services and frameworks
  - `recommendedPlaybookSlugs`: Related playbooks in Tier 3

---

## Worked Example: Adding a Playbook

1. **Verify Sandbox Code**: Build and test the integration code in the target framework against official sandbox endpoints.
2. **Add Entry to `data/playbooks.ts`**:
```typescript
{
  slug: 'mpesa-c2b-validation-python-fastapi',
  railSlug: 'mpesa-c2b',
  stackSlug: 'python-fastapi',
  title: 'M-Pesa C2B Confirmation & Validation in Python FastAPI',
  metaDescription: 'Step-by-step guide to handling Safaricom M-Pesa C2B validation and confirmation URLs in Python FastAPI.',
  lastVerified: '2026-03-15',
  verified: true,
  author: 'BitWorks Engineering',
  tier: 'tier3_playbook',
  bodyMarkdown: `... comprehensive step-by-step documentation (>150 words) ...`,
  prerequisites: ['Python 3.11+', 'FastAPI & Uvicorn', 'Daraja C2B Shortcode'],
  environmentVariables: [
    { key: 'MPESA_CONSUMER_KEY', description: 'Daraja App Key', example: 'd3f9...' },
    { key: 'MPESA_CONSUMER_SECRET', description: 'Daraja App Secret', example: '9a4b...' }
  ],
  codeSnippet: `... tested code ...`,
  webhookHandler: `... tested webhook ...`,
  gotchas: [
    'FastAPI must return JSON {"ResultCode": 0, "ResultDesc": "Accepted"} within 3 seconds to avoid C2B timeout.'
  ],
  relatedErrorSlugs: ['mpesa-2001'],
  relatedGlossarySlugs: ['paybill-vs-till']
}
```
3. **Validate Quality Gates**:
```bash
npm run content:check
```
4. **Run Gate Tests & Build**:
```bash
npm run test:gates
npm run build
```

---

## Quality Gate CLI Commands

- **Content Audit**: `npm run content:check`
  - Validates Zod schemas, Jaccard similarity $< 0.70$, duplicate titles/descriptions, thin content, and orphan link count.
- **Unit Test Suite**: `npm run test:gates`
  - Runs unit tests proving the quality gate engine correctly blocks bad data.
- **Full Static Build**: `npm run build`
  - Validates Next.js static page generation and sitemap compilation.
