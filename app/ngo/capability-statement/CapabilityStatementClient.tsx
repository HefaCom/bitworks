'use client';

import { Printer, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';
import LeadMagnetEmailGate from '@/app/components/studio/LeadMagnetEmailGate';

export default function CapabilityStatementClient({
  legalName,
  address,
  email,
  phone,
}: {
  legalName: string;
  address: string;
  email: string;
  phone: string;
}) {
  const triggerPrintPdf = () => {
    trackEvent('capability_pack_download', { format: 'print_pdf', source_page: '/ngo/capability-statement' });
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const downloadSummarySheet = () => {
    trackEvent('capability_pack_download', { format: 'markdown_pack', source_page: '/ngo/capability-statement' });
    const content = [
      'BITWORKS — SOFTWARE ENGINEERING & M&E SYSTEMS CAPABILITY STATEMENT',
      `Operating Brand / Entity: ${legalName}`,
      `Physical Office: ${address}`,
      `RFP Desk Email: ${email} | Telephone: ${phone}`,
      'Statutory Dossier (CR12, KRA TCC, County Permit, ODPC Alignment, PSEAH Declaration): Furnished directly via RFP shortlist request.',
      '',
      'CORE NGO & M&E CAPABILITIES:',
      '1. Open M&E Pipelines (KoboToolbox v2, ODK Central Self-Hosted, PostgreSQL Warehouse, Power BI/Web Dashboards)',
      '2. Offline-First Field Systems (Android / Flutter SQLite local queuing across ASAL zero-signal zones)',
      '3. Beneficiary Management & Deduplication (Salted National ID/Phone hashes, fuzzy matching, RBAC under Kenya ODPC)',
      '4. Cash & Voucher Assistance (CVA) & M-Pesa Reconciliation (Safaricom Daraja B2C w/ maker-checker approvals)',
      '5. Health & National Reporting Integration (DHIS2 / CIMES indicators & USAID/FCDO/EU automated ITT exports)',
      '',
      'VERIFIABLE COMMERCIAL PRECEDENTS (FinTech / HealthTech / PropTech):',
      '- Penta-O SACCO Core Banking: Atomic double-entry savings/loan ledger + M-Pesa STK/B2C reconciliation.',
      '- MediConsult: Patient EMR booking, clinical-vs-billing privacy segregation & outpatient tracking.',
      '- HaoSwipe & AgriTech Analytics: Geospatial / low-bandwidth field interfaces & analytics dashboards.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BitWorks_NGO_Capability_Statement_2026.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0047AB]">
            Immediate Procurement Committee Export
          </span>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Print or save directly to PDF (`Cmd/Ctrl + P`) for your RFP vendor prequalification file.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={triggerPrintPdf}
            className="px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Save Capability Statement (PDF)</span>
          </button>
          <Link
            href="/get-a-quote?segment=ngo_me&topic=rfp"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#E5A83B] to-[#F3C969] text-[#040914] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5"
          >
            <span>Request RFP Tender Dossier</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <LeadMagnetEmailGate
        title="Download Capability Pack & Grant Budget Brief"
        subtitle="Receive a clean offline summary file (`BitWorks_NGO_Capability_Statement_2026.txt`) formatted for proposal annexes and TOR evaluation panels."
        buttonLabel="Download Capability Pack"
        sourcePage="/ngo/capability-statement"
        segment="ngo_me"
        resourceLabel="ngo_capability_statement"
        onUnlock={downloadSummarySheet}
        variant="obsidian"
      />
    </div>
  );
}
