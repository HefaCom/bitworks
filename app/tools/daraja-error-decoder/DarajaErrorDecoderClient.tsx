'use client';

import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { Terminal, ArrowRight, Code, Copy, Check, Search, AlertCircle, CheckCircle2, RefreshCw } from 'lucide-react';
import { trackEvent } from '../../../lib/analytics';

interface ErrorDiagnostic {
  code: string;
  name: string;
  category: string;
  meaning: string;
  causes: string[];
  fix: string;
  retryable: boolean;
  deepLink?: string;
}

const errorKnowledgeBase: Record<string, ErrorDiagnostic> = {
  '2001': {
    code: '2001',
    name: 'Invalid Initiator Information',
    category: 'Authentication & Security Credential',
    meaning: 'The initiator username, password, or security credential is invalid or has expired on the Safaricom M-Pesa portal.',
    causes: [
      'Initiator password expired on M-Pesa Business Portal (expires every 90 days).',
      'Encrypted Security Credential was generated using the wrong certificate (Sandbox vs Production).',
      'Operator user lacks "API Operator" role permissions.',
    ],
    fix: 'Log into the M-Pesa portal, reset the operator password, download the official production certificate, and re-encrypt the credential using RSA/PKCS1Padding.',
    retryable: false,
    deepLink: '/errors/mpesa/2001',
  },
  '1032': {
    code: '1032',
    name: 'Request Cancelled by User',
    category: 'STK Push (Lipa Na M-Pesa Online)',
    meaning: 'The customer pressed Cancel on their phone screen or let the 30-second USSD PIN prompt time out.',
    causes: [
      'Customer cancelled prompt on phone.',
      'Customer did not enter PIN before 30s timeout.',
      'Handset was locked or receiving an incoming phone call.',
    ],
    fix: 'Display a friendly prompt in the UI with a "Retry M-Pesa Prompt" button alongside manual Paybill instructions.',
    retryable: true,
    deepLink: '/errors/mpesa/1032',
  },
  '2006': {
    code: '2006',
    name: 'Insufficient Balance in Utility / Organization Account',
    category: 'B2C Disbursements',
    meaning: 'Your M-Pesa Utility Account (Account Type 2) lacks sufficient funds to disburse the requested amount plus transaction fees.',
    causes: [
      'Working float in the Utility Account is depleted.',
      'Funds are in the Charges or MM Account rather than Utility Account.',
    ],
    fix: 'Transfer funds from your Bank Settlement account into the M-Pesa Utility account or top up via Paybill float allocation.',
    retryable: true,
  },
  '400.002.02': {
    code: '400.002.02',
    name: 'Invalid Request Payload / Timestamp',
    category: 'HTTP Request Validation',
    meaning: 'The Timestamp or Password format does not conform to Daraja specification (YYYYMMDDHHmmss).',
    causes: [
      'Server timezone drift exceeding 5 minutes from East Africa Time (UTC+3).',
      'Timestamp format missing leading zeroes on month or seconds.',
    ],
    fix: 'Use Carbon::now("Africa/Nairobi")->format("YmdHis") to format timestamp strictly in UTC+3.',
    retryable: false,
  },
  '500.001.1001': {
    code: '500.001.1001',
    name: 'Internal Daraja Gateway Timeout',
    category: 'Safaricom Gateway Error',
    meaning: 'The Safaricom core payment switch experienced a temporary database timeout while handling the request.',
    causes: [
      'Safaricom network latency or peak-hour maintenance.',
      'Downstream telecom core node timeout.',
    ],
    fix: 'Implement exponential backoff retry (wait 3s, then 6s, then 12s) or query the STK query status endpoint.',
    retryable: true,
  },
};

export default function DarajaErrorDecoderPage() {
  const [input, setInput] = useState('2001');
  const [diagnostic, setDiagnostic] = useState<ErrorDiagnostic | null>(errorKnowledgeBase['2001']);
  const [copied, setCopied] = useState(false);

  const handleDecode = (text: string) => {
    setInput(text);
    const cleaned = text.trim();

    // Match numeric code or dot code
    let match = errorKnowledgeBase[cleaned];
    if (!match) {
      // Try regex search for codes inside JSON
      for (const key of Object.keys(errorKnowledgeBase)) {
        if (text.includes(key)) {
          match = errorKnowledgeBase[key];
          break;
        }
      }
    }
    setDiagnostic(match || null);
    if (cleaned.length >= 3) {
      trackEvent('tool_calculation', {
        tool_name: 'daraja_error_decoder',
        error_code: match ? match.code : 'unknown',
      });
    }
  };

  const embedCode = `<iframe src="https://www.bitworkske.com/tools/daraja-error-decoder?embed=true" width="100%" height="520" frameborder="0" style="border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="text-xs text-gray-500 mb-6 flex items-center space-x-2">
          <Link href="/" className="hover:text-[#0047AB]">Home</Link>
          <span>/</span>
          <Link href="/tools" className="hover:text-[#0047AB]">Tools</Link>
          <span>/</span>
          <span className="text-gray-900 font-semibold">Daraja API Error Decoder</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Decoder */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-[#0047AB]">
                <Terminal className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Safaricom Daraja API Error Decoder</h1>
                <p className="text-xs text-gray-500">Paste error code or raw JSON response to get immediate cause and fix</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Paste Error Code, ResultCode, or Raw JSON
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => handleDecode(e.target.value)}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-300 rounded-2xl text-sm font-mono text-gray-900 focus:bg-white focus:border-[#0047AB] focus:ring-2 focus:ring-[#0047AB]/20 outline-none transition-all"
                    placeholder='e.g. 2001 or {"ResultCode": 1032, "ResultDesc": "Request cancelled by user"}'
                  />
                </div>
              </div>

              {/* Sample Preset Pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-gray-500">Try common codes:</span>
                {['2001', '1032', '2006', '400.002.02', '500.001.1001'].map((c) => (
                  <button
                    key={c}
                    onClick={() => handleDecode(c)}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border transition-colors ${
                      input === c
                        ? 'bg-[#0047AB] text-white border-[#0047AB]'
                        : 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>

              {/* Diagnostic Card */}
              {diagnostic ? (
                <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50/40 rounded-2xl border border-blue-100 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-bold text-blue-700 uppercase tracking-wider bg-blue-100 px-2.5 py-0.5 rounded-full">
                        {diagnostic.category}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">
                        Code {diagnostic.code}: {diagnostic.name}
                      </h3>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                        diagnostic.retryable
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {diagnostic.retryable ? '✓ Retryable' : '✗ Do Not Retry Loop'}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Plain English Meaning</h4>
                    <p className="text-sm text-gray-800 leading-relaxed mt-0.5 font-medium">
                      {diagnostic.meaning}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Common Causes</h4>
                    <ul className="mt-1 space-y-1 text-xs text-gray-700 list-disc list-inside">
                      {diagnostic.causes.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-blue-100 shadow-xs">
                    <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-700 mb-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Recommended Technical Resolution</span>
                    </div>
                    <p className="text-xs text-gray-700 leading-relaxed font-mono">
                      {diagnostic.fix}
                    </p>
                  </div>

                  {diagnostic.deepLink && (
                    <div className="pt-2">
                      <Link
                        href={diagnostic.deepLink}
                        className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0047AB] hover:underline"
                      >
                        <span>Read Full In-Depth Error Reference ({diagnostic.code})</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 text-center bg-gray-50 rounded-2xl border border-gray-200">
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                  <h4 className="text-base font-bold text-gray-800">Unrecognized Error Code</h4>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto mt-1">
                    Could not match "{input}". Search our full error directory or explore integration playbooks.
                  </p>
                  <Link
                    href="/errors"
                    className="inline-block mt-4 text-xs font-bold text-[#0047AB] hover:underline"
                  >
                    Browse All 400+ Error Codes →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-2 text-sm font-bold text-gray-900 mb-3">
                <Code className="w-4 h-4 text-[#0047AB]" />
                <span>Embed Error Decoder</span>
              </div>
              <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                Add this interactive M-Pesa error decoder directly on your developer documentation or portal:
              </p>
              <div className="bg-gray-900 p-3 rounded-xl text-gray-300 font-mono text-[11px] overflow-x-auto mb-3">
                <code>{embedCode}</code>
              </div>
              <button
                onClick={copyEmbed}
                className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Embed HTML'}</span>
              </button>
            </div>

            <div className="bg-gradient-to-br from-[#0047AB] to-[#003A8A] p-6 rounded-3xl text-white shadow-md">
              <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider">
                Production Support
              </span>
              <h2 className="text-lg font-bold mt-1 mb-2">
                Need Help Fixing a Broken M-Pesa Checkout?
              </h2>
              <p className="text-xs text-white/80 leading-relaxed mb-4">
                BitWorks diagnoses and repairs broken M-Pesa STK callbacks, B2C disbursements, and payment reconciliation with fast sprint turnarounds.
              </p>
              <Link
                href="/get-a-quote?service=mpesa"
                className="inline-flex items-center space-x-1 text-xs font-bold text-[#FFD700] hover:underline"
              >
                <span>Contact Engineering Support</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
