import type { Metadata } from 'next';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { getValidatedErrors } from '@/lib/programmatic/loader';
import ErrorsExplorer from '../components/programmatic/ErrorsExplorer';

export const metadata: Metadata = {
  title: 'Kenyan Developer Error Code Reference Library | BitWorks',
  description: 'Searchable developer diagnostic library for Safaricom Daraja M-Pesa errors, KRA eTIMS codes, and African payment gateway exceptions with tested code fixes.',
  openGraph: {
    title: 'Kenyan Developer Error Code Reference Library | BitWorks',
    description: 'Diagnose and fix M-Pesa Daraja and KRA eTIMS errors with verified step-by-step resolution guides.',
    type: 'website',
    url: 'https://www.bitworkske.com/errors',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/errors',
  },
};

export default function ErrorsHubPage() {
  const errors = getValidatedErrors();

  return (
    <div className="min-h-screen bg-gray-50 mt-16">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-red-100 text-red-700 mb-4">
            Tier 4 · Developer Emergency Diagnostics
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            Developer API & Error Code Reference
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Instant technical diagnostics, root causes, and step-by-step code resolutions for Safaricom Daraja M-Pesa, KRA eTIMS, and payment gateway exceptions.
          </p>
        </div>

        <ErrorsExplorer initialErrors={errors} />
      </main>
      <Footer />
    </div>
  );
}
