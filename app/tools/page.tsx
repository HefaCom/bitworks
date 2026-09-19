import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { Calculator, DollarSign, Terminal, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Kenyan Developer & Business Calculators | BitWorks',
  description: 'Free interactive developer and business tools: M-Pesa transaction fee calculator, KRA PAYE/SHIF payroll calculator, and Safaricom Daraja API error decoder.',
  openGraph: {
    title: 'Free Kenyan Developer & Business Calculators | BitWorks',
    description: 'Free interactive developer and business tools: M-Pesa fee calculator, payroll tax estimator, and Daraja error decoder.',
    type: 'website',
    url: 'https://www.bitworkske.com/tools',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/tools',
  },
};

const tools = [
  {
    slug: 'mpesa-fee-calculator',
    name: 'M-Pesa Transaction Fee Calculator',
    description: 'Calculate official Safaricom M-Pesa charges for Send Money, Agent Withdrawal, ATM, and Paybill/Till merchant tariffs with embeddable widget code.',
    icon: <Calculator className="w-8 h-8 text-[#00C896]" />,
    tag: 'Fintech Tool',
    href: '/tools/mpesa-fee-calculator',
  },
  {
    slug: 'payroll-calculator',
    name: 'Kenyan Payroll & Tax Calculator (PAYE, NSSF, SHIF)',
    description: 'Calculate 2026 KRA PAYE tax bands, NSSF Tier 1 & 2, SHIF (2.75%), Affordable Housing Levy (1.5%), and itemized net salary breakdowns.',
    icon: <DollarSign className="w-8 h-8 text-[#FFD700]" />,
    tag: 'Tax & HR Tool',
    href: '/tools/payroll-calculator',
  },
  {
    slug: 'daraja-error-decoder',
    name: 'Safaricom Daraja API Error Decoder',
    description: 'Paste raw error codes or JSON responses from M-Pesa Daraja APIs to instantly diagnose the root cause and get step-by-step code fixes.',
    icon: <Terminal className="w-8 h-8 text-blue-500" />,
    tag: 'Developer Tool',
    href: '/tools/daraja-error-decoder',
  },
];

export default function ToolsHubPage() {
  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#0047AB] mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Free Interactive Utilities
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Free Developer & Business Calculators for Kenya
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Engineered by BitWorks to solve daily payment, payroll tax, and API integration bottlenecks. Free to use and embed on your website.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((t) => (
            <div
              key={t.slug}
              className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {t.icon}
                </div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                  {t.tag}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mt-1 mb-3 group-hover:text-[#0047AB] transition-colors">
                  {t.name}
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {t.description}
                </p>
              </div>

              <Link
                href={t.href}
                className="w-full py-3 px-6 bg-[#0047AB] text-white rounded-full font-bold text-sm hover:bg-[#003A8A] transition-colors flex items-center justify-center space-x-2"
              >
                <span>Launch Calculator</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* Embed / Backlink Magnet Callout */}
        <section className="mt-20 p-8 sm:p-12 bg-gradient-to-br from-[#0047AB] to-[#002D6B] rounded-3xl text-white shadow-xl">
          <div className="max-w-3xl">
            <span className="text-[#FFD700] text-xs font-bold uppercase tracking-wider">
              Webmaster & Developer Embeds
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold mt-2 mb-4">
              Embed These Free Calculators on Your Blog or Web App
            </h3>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6">
              All BitWorks tools come with clean, responsive iframe widget codes. Add financial utility to your website visitors at zero maintenance cost.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-[#FFD700] text-[#1C1C1C] px-6 py-3 rounded-full font-bold text-sm hover:bg-[#E6C200] transition-colors"
              >
                Request Custom Widget API
              </Link>
              <Link
                href="/build"
                className="border border-white/30 text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-white/10 transition-colors"
              >
                Explore API Playbooks
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
