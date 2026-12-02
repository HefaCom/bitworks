# Kenya Payroll Calculator (PAYE, NSSF, SHIF, Housing Levy)

URL: `/tools/payroll-calculator`            Wave: 1        Owner role: Full-Stack Engineer  
Buyer segment: Kenya SME / NGO HR & Finance  
Search intent: informational / commercial  
Primary keyword: `kenya payroll calculator`     Secondary keywords: `paye shif nssf housing levy calculator 2026`, `net salary calculator kenya`  
Title tag (<=60 chars): `Kenya Payroll Calculator 2026: PAYE, NSSF, SHIF | BitWorks` *(58 chars)*  
Meta description (150-155 chars): `Free 2026 Kenya net salary & statutory deductions calculator covering KRA PAYE bands, NSSF Tier I/II, SHIF, and Affordable Housing Levy with CSV export.` *(153 chars)*  
H1: `Kenya Payroll Calculator: PAYE, NSSF, SHIF & Housing Levy`  
Purpose and conversion goal: Fix current `noindex`/root canonical bug + 404 link (`/compliance/kra-etims-onboarding-kenya`), upgrade statutory guide depth (`exists_upgrade`), capture HR/CFO emails via payslip CSV/PDF export, and cross-sell payroll/B2C M-Pesa systems.

Sections in order:
1. Interactive Gross-to-Net & Net-to-Gross Payroll Calculator (Gross Pay, Non-Cash Benefits, Pension/Mortgage relief, NSSF Tier I/II toggle, SHIF `2.75%`, Affordable Housing Levy `1.5%` employee + `1.5%` employer, Personal Relief KES 2,400, NSSF Employer Match).
2. Payslip Breakdown + `LeadMagnetEmailGate` (`"Download Formatted Payslip PDF / P9 CSV"`).
3. Statutory Formula & Effective Date Table (`Finance Act / KRA PAYE Bands`, `NSSF Act 2013 Phased Limits`, `SHIF`, `Housing Levy` with `Last Verified` date).
4. Removing Broken Link Fix (`BW-005`: replace 404 `/compliance/kra-etims-onboarding-kenya` with live `/offers/etims-integration-sprint`).
5. Contextual Upsell Card → Automated M-Pesa Payroll Disbursement & HR Portals (`/offers/mpesa-paybill-reconciliation`, `/get-a-quote`).
6. FAQs & Internal Links.

Unique content requirements:
- Verify exact live 2026 NSSF Tier I/II upper earnings limits and KRA PAYE statutory bands from official Kenya Gazette / KRA notice before updating calculator constants.
- Clearly display disclaimer: *"For planning & estimation; confirm final filings with a certified Kenyan payroll accountant / KRA iTax."*

Proof elements:
- Step-by-step worked numerical example (`Gross KES 100,000 -> Net Pay`) matching calculator output to the exact shilling.

Pricing and timeline block:
- Tool usage: **Free (`KES 0`)**.
- Custom M-Pesa Payroll & HR Portal Build: **KES 350,000 – 900,000 (`$2,700 – $6,920`)** | **4–6 Weeks** (`/get-a-quote`).

FAQs (5-8):
1. How is SHIF calculated compared to the old NHIF bands in Kenya?
2. Is the Affordable Housing Levy deductible for PAYE tax relief? (Verify current KRA rules post-Tax Laws Amendment Act before answering.)
3. How do NSSF Tier I and Tier II limits work for high earners in 2026?
4. Can BitWorks automate bulk M-Pesa B2C salary payouts from a Kenyan payroll portal?
5. Is this payroll calculator accurate for NGO contract stipends and consultants (Withholding Tax vs PAYE)?

Schema types: `WebApplication` (`price: "0"`), `FAQPage`, `BreadcrumbList`  
Internal links: up to `/tools`, across `/tools/mpesa-fee-calculator`, `/offers/etims-integration-sprint`, down `/get-a-quote`  
CTA: Primary `Export Payslip CSV (Email)`, Secondary `Automate Salary Payouts` (`/get-a-quote?service=payroll`)  
Canonical and hreflang: Self-canonical `https://www.bitworkske.com/tools/payroll-calculator` (fixes current root `/` canonical bleed).  
Acceptance criteria:
- Zero 404 internal links (`BW-005`); Server metadata with self-canonical; worked example matches UI output 100%.
