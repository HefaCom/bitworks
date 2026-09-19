import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedPlaybooks, getValidatedRails, getValidatedStacks } from '@/lib/programmatic/loader';
import PlaybooksExplorer from '../components/programmatic/PlaybooksExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Developer Integration Playbooks | BitWorks',
  description: 'Production-ready, tested code playbooks for M-Pesa STK Push, C2B, B2C, KRA eTIMS, and card gateways across Laravel, Node.js, Next.js, and Python.',
  openGraph: {
    title: 'Kenyan Developer Integration Playbooks | BitWorks',
    description: 'Production-ready, tested code playbooks for M-Pesa STK Push, C2B, B2C, and KRA eTIMS across modern frameworks.',
    type: 'website',
    url: 'https://www.bitworkske.com/build',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/build',
  },
};

export default function PlaybooksHubPage() {
  const playbooks = getValidatedPlaybooks();
  const rails = getValidatedRails();
  const stacks = getValidatedStacks();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-[#0047AB] mb-4">
            Tier 3 · Developer Reference Library
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Kenyan Payment & API Integration Playbooks
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Working, tested code samples and webhook architectures for Safaricom Daraja M-Pesa, KRA eTIMS, and African payment rails across modern technology stacks.
          </p>
        </div>

        <PlaybooksExplorer
          initialPlaybooks={playbooks}
          rails={rails}
          stacks={stacks}
        />
      </main>
      <Footer />
    </div>
  );
}
