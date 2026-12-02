# Daraja Error Decoder (M-Pesa API Troubleshooting)

URL: `/tools/daraja-error-decoder`            Wave: 1        Owner role: Senior Backend Engineer  
Buyer segment: Developer / Kenya SME CTO  
Search intent: informational / transactional  
Primary keyword: `daraja error codes`     Secondary keywords: `mpesa api error 400.002.02`, `stk push resultcode 1032`, `safaricom daraja troubleshooting`  
Title tag (<=60 chars): `Daraja Error Decoder: Fix M-Pesa API Errors | BitWorks` *(54 chars)*  
Meta description (150-155 chars): `Search any Safaricom Daraja HTTP error, ResultCode, or SOAP code to see exact root causes and code fixes. Rescue stuck M-Pesa go-live in 3–5 days.` *(150 chars)*  
H1: `Daraja Error Decoder: Fix M-Pesa API Errors Fast`  
Purpose and conversion goal: Turn the existing tool (`exists_upgrade`) into the single canonical hub for Daraja error troubleshooting (replacing thin duplicate `/errors/mpesa-*/*` stubs consolidated in `BW-011`) and convert stalled developers/businesses into `/offers/daraja-go-live-support`.

Sections in order:
1. Interactive Instant Search & Filter Decoder (`HTTP Auth/Gateway 4xx/5xx`, `STK ResultCodes`, `B2C/C2B Callback Codes`, `Portal/Certificate Errors`) — wired directly to verified dataset (curated real Daraja codes from `data/errors.ts`, stripping invented/duplicate clutter).
2. Expanded Diagnostic Card on Selection (Exact Error Code, Plain-English Meaning, Common Payload Mistake, Working JSON/Header Fix, Prevention Tip).
3. Top 10 Production Killer Codes Section (always server-rendered in DOM for crawlability: `400.002.02`, `404.001.03`, `500.001.1001`, `1032`, `1037`, `2001`, `1`, `1025`, etc.).
4. Rescue Offer Callout → `/offers/daraja-go-live-support` (`KES 35k–65k`, 3–5 days).
5. FAQs & Internal Links.

Unique content requirements:
- Refactor page root to Server Component exporting metadata + self-canonical; render top common error tables server-side so Google indexes full text without clicking search inputs.
- Strictly verify every code & explanation against real Safaricom Daraja 2.0 / 3.0 documentation (strip any fabricated entries).

Proof elements:
- Real HTTP request/response diff examples + direct link to `/offers/daraja-go-live-support`.

Pricing and timeline block:
- Tool usage: **Free (`KES 0`)**.
- Daraja Rescue / Go-Live Sprint: **KES 35,000 – 65,000 (`$270 – $500`)** | **3–5 Business Days**.

FAQs (5-8):
1. Why does Daraja return `404.001.03 Invalid Access Token` right after generating OAuth tokens?
2. How do I fix `Bad Request - Invalid SecurityCredential` in B2C or Transaction Status calls?
3. What causes `ResultCode 1037 DS timeout user cannot be reached` during STK Push?
4. Should my code retry on `ResultCode 1032` or treat it as final cancellation?
5. When should a team book BitWorks' 3–5 day Daraja Go-Live Support sprint?

Schema types: `WebApplication` (`price: "0"`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/tools`, across `/offers/daraja-go-live-support`, `/offers/mpesa-stk-push-14-days`, down `/services/mpesa-integration-kenya`  
CTA: Primary `Fix My Daraja Error (3–5 Days)` (`/offers/daraja-go-live-support`), Secondary `WhatsApp Tech Support`  
Canonical and hreflang: Self-canonical `https://www.bitworkske.com/tools/daraja-error-decoder`.  
Acceptance criteria:
- Zero root `/` canonical leak; top 10 error codes visible in initial SSR HTML; 301/canonical targets verified from retired `/errors/*` pages.
