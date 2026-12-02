# Survey Sample Size Calculator for Programs

URL: `/tools/sample-size-calculator`            Wave: 2        Owner role: M&E Methodologist + Frontend Engineer  
Buyer segment: NGO & M&E Practitioners / Researchers  
Search intent: informational / lead magnet  
Primary keyword: `sample size calculator`     Secondary keywords: `cochran sample size calculator ngo`, `household survey sample size design effect`, `baseline survey calculator`  
Title tag (<=60 chars): `Survey Sample Size Calculator for Programs | BitWorks` *(53 chars)*  
Meta description (150-155 chars): `Free M&E survey sample size calculator using Cochran and finite-population formulas with cluster Design Effect (DEFF) and non-response buffers.` *(146 chars)*  
H1: `Survey Sample Size Calculator for NGO & Research Programs`  
Purpose and conversion goal: Attract MEAL Officers, baseline consultants, and M&E coordinators researching survey sampling (`Row 284`), capture leads via PDF/methodology brief export (`lead_magnet_submit`), and funnel teams needing data collection pipelines to `/ngo`.

Sections in order:
1. Interactive Calculator Client Component (`Server Wrapper` handles metadata & schema):
   - Inputs: Confidence Level (`90% | 95% | 99%`), Margin of Error (`1%–10%`), Estimated Prevalence `p` (`50%` conservative default), Total Target Population `N` (`Infinite` or exact finite count), Cluster **Design Effect (`DEFF`)** (`1.0–2.5`), Expected Non-Response / Attrition Buffer (`0%–25%`).
   - Instant Output: Base Cochran `n0`, Finite-Pop Adjusted `n`, DEFF-Adjusted Sample, Final Target Households/Respondents with non-response buffer.
2. Lead Magnet Export (`LeadMagnetEmailGate`) — `"Email Copy-Paste Survey Methodology & Sampling Formula Block for Your Grant Proposal / Baseline TOR"`.
3. Formula & Field Rules Guide (exact math equations shown cleanly for Cochran `Z^2*p*(1-p)/e^2`, Finite Population Correction `n0 / (1 + (n0-1)/N)`, when `DEFF = 1.5–2.0` is used in multi-stage county cluster sampling).
4. Upsell Strip → `/offers/kobotoolbox-odk-custom-integration` & `/solutions/offline-data-collection-app-kenya`.
5. FAQs & Internal Links.

Unique content requirements:
- Include **Design Effect (`DEFF`)** and **Non-Response Contingency** (95% of generic calculators omit DEFF + non-response, which every real USAID/FCDO baseline/endline requires!).

Proof elements:
- Transparent mathematical formula breakdown + worked Kenyan county household example.

Pricing and timeline block:
- Calculator: **Free (`KES 0`)**. Related M&E/Survey Setup Sprint: **KES 450,000+** (`/offers/kobotoolbox-odk-custom-integration`).

FAQs (5-8):
1. When should an NGO apply a Finite Population Correction vs Cochran's infinite population formula?
2. What Design Effect (`DEFF`) value is typical for multi-stage cluster household surveys?
3. Why should I add a 10–15% non-response buffer before deploying enumerators?
4. Does this calculator cover two-proportion comparison (baseline vs endline power calculations)? *(Note honestly: single-proportion prevalence planning here; consult statistician for multi-arm RCT power).*
5. Can BitWorks configure stratified/cluster sampling constraints directly inside KoboToolbox/ODK?

Schema types: `WebApplication` (`price: "0"`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/tools`, across `/tools/ngo-data-readiness-assessment`, `/ngo`, down `/offers/kobotoolbox-odk-custom-integration`  
CTA: Primary `Download Proposal Methodology PDF (Email)`, Secondary `Build Survey Pipeline` (`/offers/kobotoolbox-odk-custom-integration`)  
Canonical and hreflang: Self-canonical `https://www.bitworkske.com/tools/sample-size-calculator`.  
Acceptance criteria:
- Server Component metadata exported; verified math unit tests pass against manual Cochran + FPC + DEFF calculation; GA4 `tool_calculation` fires.
