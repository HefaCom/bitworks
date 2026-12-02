'use client';

import { useState } from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { Calculator, ArrowRight, Code, Copy, Check, Info } from 'lucide-react';
import { trackEvent } from '../../../lib/analytics';

// Official Safaricom M-Pesa Tariffs (2025/2026 Bands)
function calculateMpesaFees(amount: number) {
  if (amount < 1) return { sendRegistered: 0, sendUnregistered: 0, withdrawAgent: 0, withdrawAtm: 0 };

  let sendRegistered = 0;
  let sendUnregistered = 0;
  let withdrawAgent = 0;
  let withdrawAtm = 0;

  // Send to Registered M-Pesa User
  if (amount <= 100) sendRegistered = 0;
  else if (amount <= 500) sendRegistered = 7;
  else if (amount <= 1000) sendRegistered = 13;
  else if (amount <= 1500) sendRegistered = 23;
  else if (amount <= 2500) sendRegistered = 33;
  else if (amount <= 3500) sendRegistered = 53;
  else if (amount <= 5000) sendRegistered = 57;
  else if (amount <= 7500) sendRegistered = 78;
  else if (amount <= 10000) sendRegistered = 90;
  else if (amount <= 15000) sendRegistered = 100;
  else if (amount <= 20000) sendRegistered = 105;
  else if (amount <= 25000) sendRegistered = 110;
  else if (amount <= 30000) sendRegistered = 110;
  else if (amount <= 35000) sendRegistered = 110;
  else if (amount <= 40000) sendRegistered = 110;
  else if (amount <= 45000) sendRegistered = 110;
  else if (amount <= 50000) sendRegistered = 110;
  else if (amount <= 70000) sendRegistered = 110;
  else if (amount <= 150000) sendRegistered = 110;
  else if (amount <= 250000) sendRegistered = 110;

  // Withdraw at M-Pesa Agent
  if (amount <= 100) withdrawAgent = 0;
  else if (amount <= 500) withdrawAgent = 29;
  else if (amount <= 1000) withdrawAgent = 29;
  else if (amount <= 1500) withdrawAgent = 29;
  else if (amount <= 2500) withdrawAgent = 29;
  else if (amount <= 3500) withdrawAgent = 52;
  else if (amount <= 5000) withdrawAgent = 69;
  else if (amount <= 7500) withdrawAgent = 87;
  else if (amount <= 10000) withdrawAgent = 115;
  else if (amount <= 15000) withdrawAgent = 167;
  else if (amount <= 20000) withdrawAgent = 185;
  else if (amount <= 25000) withdrawAgent = 197;
  else if (amount <= 30000) withdrawAgent = 205;
  else if (amount <= 35000) withdrawAgent = 205;
  else if (amount <= 40000) withdrawAgent = 290;
  else if (amount <= 45000) withdrawAgent = 290;
  else if (amount <= 50000) withdrawAgent = 290;
  else if (amount <= 70000) withdrawAgent = 300;
  else if (amount <= 150000) withdrawAgent = 310;
  else if (amount <= 250000) withdrawAgent = 310;

  // Withdraw at ATM
  if (amount < 200) withdrawAtm = 0;
  else if (amount <= 2500) withdrawAtm = 35;
  else if (amount <= 5000) withdrawAtm = 70;
  else if (amount <= 10000) withdrawAtm = 115;
  else if (amount <= 20000) withdrawAtm = 203;
  else if (amount <= 35000) withdrawAtm = 203;

  return {
    sendRegistered,
    sendUnregistered: sendRegistered * 1.5,
    withdrawAgent,
    withdrawAtm,
  };
}

export default function MpesaFeeCalculatorPage() {
  const [amount, setAmount] = useState<number>(3000);
  const [copied, setCopied] = useState(false);

  const fees = calculateMpesaFees(amount);
  const totalCost = amount + fees.sendRegistered + fees.withdrawAgent;

  const embedCode = `<iframe src="https://www.bitworkske.com/tools/mpesa-fee-calculator?embed=true" width="100%" height="520" frameborder="0" style="border-radius:16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);"></iframe>`;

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
          <span className="text-gray-900 font-semibold">M-Pesa Fee Calculator</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Calculator */}
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-[#00C896]">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">M-Pesa Transaction Fee Calculator</h1>
                <p className="text-xs text-gray-500">Official Safaricom M-Pesa Tariffs (2025/2026 Bands)</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  Enter Transaction Amount (KES)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">KES</span>
                  <input
                    type="number"
                    min="1"
                    max="250000"
                    value={amount || ''}
                    onChange={(e) => setAmount(Math.min(250000, Math.max(0, Number(e.target.value))))}
                    onBlur={() => trackEvent('tool_calculation', { tool_name: 'mpesa_fee_calculator', amount })}
                    className="w-full pl-16 pr-4 py-3.5 bg-gray-50 border border-gray-300 rounded-2xl text-xl font-bold text-gray-900 focus:bg-white focus:border-[#0047AB] focus:ring-2 focus:ring-[#0047AB]/20 outline-none transition-all"
                    placeholder="e.g. 5000"
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>Min: KES 1</span>
                  <span>Max per transaction: KES 250,000</span>
                </div>
              </div>

              {/* Quick preset buttons */}
              <div className="flex flex-wrap gap-2">
                {[500, 1000, 2500, 5000, 10000, 20000, 50000].map((val) => (
                  <button
                    key={val}
                    onClick={() => {
                      setAmount(val);
                      trackEvent('tool_calculation', { tool_name: 'mpesa_fee_calculator', amount: val });
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      amount === val
                        ? 'bg-[#0047AB] text-white border-[#0047AB]'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    KES {val.toLocaleString()}
                  </button>
                ))}
              </div>

              {/* Fee Results Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <span className="text-xs font-semibold text-blue-700">Send to Registered M-Pesa</span>
                  <div className="text-2xl font-extrabold text-[#0047AB] mt-1">
                    KES {fees.sendRegistered.toLocaleString()}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Recipient receives exact amount: KES {amount.toLocaleString()}
                  </p>
                </div>

                <div className="p-5 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                  <span className="text-xs font-semibold text-emerald-700">Withdraw at M-Pesa Agent</span>
                  <div className="text-2xl font-extrabold text-emerald-700 mt-1">
                    KES {fees.withdrawAgent.toLocaleString()}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Agent withdrawal commission fee
                  </p>
                </div>

                <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100">
                  <span className="text-xs font-semibold text-purple-700">Withdraw at ATM</span>
                  <div className="text-2xl font-extrabold text-purple-700 mt-1">
                    {fees.withdrawAtm > 0 ? `KES ${fees.withdrawAtm.toLocaleString()}` : 'N/A (< KES 200)'}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    ATM cash withdrawal tariff
                  </p>
                </div>

                <div className="p-5 bg-gray-50 rounded-2xl border border-gray-200">
                  <span className="text-xs font-semibold text-gray-700">Total Money Needed</span>
                  <div className="text-2xl font-extrabold text-gray-900 mt-1">
                    KES {totalCost.toLocaleString()}
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Amount + Send Fee + Recipient Agent Fee
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar & Embed Code */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-2 text-sm font-bold text-gray-900 mb-3">
                <Code className="w-4 h-4 text-[#0047AB]" />
                <span>Embed This Tool on Your Website</span>
              </div>
              <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                Add this free responsive M-Pesa calculator widget to your blog or web application:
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
                Automate Your Checkout
              </span>
              <h2 className="text-lg font-bold mt-1 mb-2">
                Need M-Pesa STK Push Integrated into Your App?
              </h2>
              <p className="text-xs text-white/80 leading-relaxed mb-4">
                BitWorks engineers custom Safaricom Daraja STK push, Paybill validation, and automated bank reconciliation systems.
              </p>
              <Link
                href="/build/mpesa-stk-push/nextjs-app-router"
                className="inline-flex items-center space-x-1 text-xs font-bold text-[#FFD700] hover:underline"
              >
                <span>Read Integration Playbook</span>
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
