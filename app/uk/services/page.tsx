import type { Metadata } from 'next';
import GeoNavigation from '../../components/geo/GeoNavigation';
import GeoServices from '../../components/geo/GeoServices';
import GeoPricing from '../../components/geo/GeoPricing';
import GeoCTA from '../../components/geo/GeoCTA';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Web Design & Digital Marketing Services for UK Businesses | BitWorks',
  description:
    'Explore all BitWorks services for UK businesses — web design, SEO, mobile apps, and AI automation. Monthly plans from £199. No contracts. GDPR compliant.',
  keywords: [
    'web design services UK',
    'SEO agency United Kingdom',
    'digital marketing UK',
    'mobile app development UK',
    'AI automation services UK',
    'small business web agency UK',
    'GDPR compliant digital agency',
  ],
  openGraph: {
    title: 'Web Design & Digital Marketing Services for UK Businesses | BitWorks',
    description: 'All BitWorks services for UK businesses. Monthly plans from £199. No contracts. GDPR compliant.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'BitWorks',
    url: 'https://www.bitworkske.com/uk/services',
  },
  alternates: {
    canonical: 'https://www.bitworkske.com/uk/services',
  },
};

export default function UKServicesPage() {
  return (
    <div className="min-h-screen">
      <GeoNavigation region="uk" />
      <main className="pt-16">
        {/* Page Hero */}
        <section className="py-20 bg-[#0A0F1C] relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0047AB]/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#CF122D]/10 rounded-full blur-[100px]" />
          </div>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8">
              <span>🇬🇧</span>
              <span className="text-sm font-semibold text-white/80">Services for UK Businesses</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
              Every Digital Service
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0047AB] to-[#CF122D]">
                Your Business Needs
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              From a stunning custom website to full-stack SEO and AI automation — one team handles everything, month by month, no lock-in. Fully GDPR compliant.
            </p>
          </div>
        </section>

        <GeoServices region="uk" />
        <GeoPricing region="uk" />
        <GeoCTA region="uk" />
      </main>
      <Footer />
    </div>
  );
}
