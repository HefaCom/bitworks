import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Features from './components/Features';
import SEODeepDive from './components/SEODeepDive';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Services />
        <Stats />
        <FAQ />
        <Testimonials />
        <CTA />
        {/* <SEODeepDive /> */}
      </main>
      <Footer />
    </div>
  );
}
