import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Features from './components/Features';
import SEODeepDive from './components/SEODeepDive';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Services />
        <Stats />
        <Testimonials />
        {/* <SEODeepDive /> */}
      </main>
      <Footer />
    </div>
  );
}
