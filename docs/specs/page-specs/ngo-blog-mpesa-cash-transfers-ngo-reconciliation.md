# M-Pesa Cash Transfers: Reconciliation for NGOs

URL: `/blog/mpesa-cash-transfers-ngo-reconciliation`            Wave: 2        Owner role: FinTech & NGO Engineer  
Buyer segment: NGO Finance / CVA Program Leads  
Search intent: informational / high-intent technical  
Primary keyword: `mpesa cash transfers ngo`     Secondary keywords: `cva mpesa reconciliation kenya`, `daraja b2c ngo cash disbursement`  
Title tag (<=60 chars): `M-Pesa Cash Transfers: NGO Reconciliation Guide | BitWorks` *(58 chars)*  
Meta description (150-155 chars): `Practical engineering guide to automating M-Pesa B2C Cash & Voucher Assistance (CVA) payouts, matching Daraja receipts to beneficiary IDs, and audits.` *(152 chars)*  
H1: `M-Pesa Cash Transfers: End-to-End Reconciliation for NGOs`  
Purpose and conversion goal: Rank for Kenya NGO CVA finance/MEAL engineering queries (`Row 298`) and convert readers straight into `/solutions/cash-transfer-mpesa-disbursement-ngo`.

Sections in order:
1. Article Header (`1 H1 only`), Author byline, Updated Date.
2. Why Manual CSV Uploads & M-Pesa Portal Downloads Fail Donor Acquittal Audits (mismatch between `Beneficiary_ID`, `Recipient_Phone`, and `M-Pesa_ConversationID`, split tranches, delayed reversed funds).
3. Step-by-Step Daraja B2C Architecture for NGOs (`1. Verified Beneficiary Roster -> 2. Dual Maker-Checker Tranche Lock -> 3. Safaricom B2C Queue -> 4. Async Callback Matching via OriginatorConversationID -> 5. Transaction Status Polling Fallback`).
4. Handling Kenyan Realities (SIM-card sharing in households, B2C `ResultCode` timeouts/invalid numbers, recipient `Registered Name` verification checks, M-Pesa transaction fee gross-up vs net deduction policy).
5. Donor Acquittal Export Format (columns auditors demand: `Grant Code`, `Beneficiary Hash/ID`, `Approved KES`, `Disbursed KES`, `MpesaReceiptNo`, `Timestamp`, `Callback Status`, `Approver User`).
6. Solution Link Box → `/solutions/cash-transfer-mpesa-disbursement-ngo` & `/tools/mpesa-fee-calculator`.

Unique content requirements:
- Highlight **gross-up vs net withdrawal fee** nuance in humanitarian CVA (NGOs often calculate M-Pesa withdrawal tariff on top of stipend using `/tools/mpesa-fee-calculator` so beneficiary receives full net cash).

Proof elements:
- Exact sanitized Daraja B2C callback field-mapping table + Acquittal Export CSV schema + link to `/tools/mpesa-fee-calculator`.

Pricing and timeline block:
- CVA Reconciliation Module linkout (`KES 950k–1.9M`, 4–6 wks) → `/solutions/cash-transfer-mpesa-disbursement-ngo`.

FAQs (5-8):
1. Should humanitarian CVA stipends include an M-Pesa withdrawal fee top-up?
2. How does Safaricom's `OriginatorConversationID` link a disbursement back to an individual beneficiary?
3. What happens if Safaricom B2C fails for 3% of households due to inactive SIMs?
4. Can finance teams require two-person approval inside the software before cash moves?
5. How can small NGOs reconcile M-Pesa portal CSVs even before integrating Daraja B2C?

Schema types: `Article`, `TechArticle`, `FAQPage`, `BreadcrumbList`  
Internal links: up to `/blog`, across `/blog/why-ngo-me-systems-fail`, `/tools/mpesa-fee-calculator`, down `/solutions/cash-transfer-mpesa-disbursement-ngo`, `/offers/mpesa-paybill-reconciliation`  
CTA: Primary `Automate NGO M-Pesa CVA` (`/solutions/cash-transfer-mpesa-disbursement-ngo`), Secondary `Calculate CVA Withdrawal Fees` (`/tools/mpesa-fee-calculator`)  
Canonical and hreflang: Self-canonical; 1 H1 strictly.  
Acceptance criteria:
- Accurately reflects Daraja B2C callback fields (`ConversationID`, `OriginatorConversationID`, `TransactionReceipt`, `ResultCode`); 0 fake NGO client names.
