# Buy Goods Till vs Paybill: Fees & API Differences

URL: `/compare/buy-goods-till-vs-paybill`            Wave: 2        Owner role: FinTech Engineer  
Buyer segment: Kenya SME  
Search intent: commercial / informational  
Primary keyword: `till vs paybill`     Secondary keywords: `mpesa till vs paybill api`, `buy goods vs paybill charges kenya`  
Title tag (<=60 chars): `Buy Goods Till vs Paybill: Fees & API Guide | BitWorks` *(54 chars)*  
Meta description (150-155 chars): `Compare Safaricom M-Pesa Buy Goods Till vs Paybill in Kenya: transaction fees, account number matching, Daraja C2B webhooks, and bank settlement.` *(148 chars)*  
H1: `Buy Goods Till vs Paybill: Fees, APIs & Which to Choose`  
Purpose and conversion goal: Answer Kenya's highest-intent merchant setup question while capturing businesses ready to automate Paybill/Till C2B reconciliation (`Row 97`).

Sections in order:
1. Quick Choice Summary (Walk-in Retail / No Invoice Numbers -> **Buy Goods Till**; Online Invoices, School Fees, Rent, SACCOs, NGOs -> **Paybill**).
2. Side-by-Side Comparison (`Account Number Prompt / BillRefNumber`, `Who Pays M-Pesa Fee?`, `Daraja STK TransactionType` (`CustomerBuyGoodsOnline` vs `CustomerPayBillOnline`), `Head-Office / Store Hierarchy`, `B2B Bank Sweep / Float Management`).
3. Daraja Technical Differences (explaining why `BillRefNumber` on Paybill enables automated invoice/member matching while Till relies on phone number + exact amount matching).
4. Fee & Settlement Comparison Table (link `/tools/mpesa-fee-calculator` + cite official Safaricom tariff schedule).
5. Automation Path → `/offers/mpesa-paybill-reconciliation`.
6. FAQs & CTA.

Unique content requirements:
- Highlight the common Daraja trap where developers pass `CustomerPayBillOnline` with a Till number or pass Store Number vs Head Office Shortcode incorrectly!

Proof elements:
- Exact Daraja payload snippet showing `BusinessShortCode`, `PartyB`, and `TransactionType` differences between Till and Paybill.

Pricing and timeline block:
- Till/Paybill Auto-Reconciliation Portal: **KES 160,000 – 280,000 (`$1,230 – $2,150`)** | **2–3 Weeks** (`/offers/mpesa-paybill-reconciliation`).

FAQs (5-8):
1. Can Safaricom C2B webhooks and STK Push work on a Buy Goods Till number?
2. Why is Paybill strongly preferred for schools, landlords, SaaS, and SACCOs?
3. How do we match Till payments to software orders without an Account Number field?
4. What is the difference between a Till Head Office Shortcode and Store Number in Daraja?
5. Can we connect multiple branch Till numbers into one central POS/ERP dashboard?

Schema types: `Article`, `FAQPage`, `BreadcrumbList`  
Internal links: up to `/services/mpesa-integration-kenya`, across `/compare/stk-push-vs-c2b`, `/offers/mpesa-paybill-reconciliation`, down `/tools/mpesa-fee-calculator`  
CTA: Primary `Automate Paybill / Till Recon` (`/offers/mpesa-paybill-reconciliation`), Secondary `Calculate M-Pesa Fees` (`/tools/mpesa-fee-calculator`)  
Canonical and hreflang: Self-canonical; no hreflang.  
Acceptance criteria:
- Explains Store Number vs Head Office Shortcode gotcha accurately; links to live fee calculator.
