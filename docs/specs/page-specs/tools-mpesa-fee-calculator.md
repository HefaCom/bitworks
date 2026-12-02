# M-Pesa Charges Calculator (2026)

URL: `/tools/mpesa-fee-calculator`            Wave: 1        Owner role: Full-Stack Engineer  
Buyer segment: Developer / Kenya SME / Multi-segment  
Search intent: informational / transactional  
Primary keyword: `mpesa charges calculator`     Secondary keywords: `mpesa withdrawal fee 2026`, `paybill vs till charges kenya`, `mpesa b2c tariff calculator`  
Title tag (<=60 chars): `M-Pesa Charges Calculator (2026 Tariff Guide) | BitWorks` *(56 chars)*  
Meta description (150-155 chars): `Calculate Safaricom M-Pesa send, ATM/agent withdrawal, Paybill, Buy Goods Till, and B2C disbursement tariffs instantly. Export breakdowns for free.` *(150 chars)*  
H1: `M-Pesa Charges Calculator: Send, Withdraw, Paybill & Till`  
Purpose and conversion goal: Capture high-intent SME finance/developer traffic (`exists_upgrade`), fix broken `/` canonical bug (`BW-004`), add lead-captured CSV export + guide content, and funnel merchant/B2C buyers to `/offers/mpesa-stk-push-14-days` & `/pricing/mpesa-integration`.

Sections in order:
1. Interactive Calculator App (Send Money, Agent Withdrawal, ATM Withdrawal, Paybill C2B, Buy Goods Till, Business B2C) with instant breakdown + batch-run support.
2. Lead Magnet Bar (`LeadMagnetEmailGate`) — `"Email Me Tariff Breakdown PDF / CSV"`.
3. Official Tariff Reference Table (`Source: Safaricom M-Pesa Tariff`, stamped with exact `Last Verified` date).
4. Merchant & NGO CVA Cost-Optimization Tips (when Paybill customer-pays vs business-pays saves margin, CVA bulk disbursement modeling).
5. Contextual Integration Upsell Card → `/offers/mpesa-stk-push-14-days` & `/solutions/cash-transfer-mpesa-disbursement-ngo`.
6. FAQs & Internal Links.

Unique content requirements:
- Refactor `app/tools/mpesa-fee-calculator/page.tsx` from `'use client'` root to a **Server Component wrapper** exporting metadata & JSON-LD (`WebApplication` + `FAQPage`), mounting interactive calculator in a client child.
- Keep Tariff Table versioned cleanly with Safaricom verification date (`2026`).

Proof elements:
- Instant browser math with transparent band citations + `tool_calculation` GA4 event verification.

Pricing and timeline block:
- Tool usage: **Free (`KES 0`)**.
- Related Implementation Sprint: **KES 65,000 – 95,000 (`$500 – $730`)** for 14-day STK Push (`link: /offers/mpesa-stk-push-14-days`).

FAQs (5-8):
1. What is the difference in cost between Buy Goods Till and Paybill in Kenya?
2. Are transactions of KES 100 and below still zero-rated on Send Money? (Verify current live Safaricom tariff before publishing exact figure.)
3. How do B2C bulk disbursement fees differ when sending NGO relief stipends?
4. Can I calculate merchant absorption costs across 1,000 monthly transactions?
5. When was this tariff table last verified against Safaricom's official schedule?

Schema types: `WebApplication` (`price: "0"`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/tools`, across `/tools/daraja-error-decoder`, `/compare/buy-goods-till-vs-paybill`, down `/offers/mpesa-stk-push-14-days`, `/pricing/mpesa-integration`  
CTA: Primary `Export Fee Breakdown (Email)`, Secondary `Automate M-Pesa in 14 Days` (`/offers/mpesa-stk-push-14-days`)  
Canonical and hreflang: Self-canonical `https://www.bitworkske.com/tools/mpesa-fee-calculator` (fixes current root `/` canonical bug).  
Acceptance criteria:
- Server `<link rel="canonical">` matches `/tools/mpesa-fee-calculator`; GA4 `tool_calculation` & `lead_magnet_submit` fire cleanly; `>= 600` words editorial tariff guidance below calculator.
