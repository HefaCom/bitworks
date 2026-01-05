import Navigation from './components/Navigation';
import ScrollytellingSection from './components/ScrollytellingSection';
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
        <ScrollytellingSection
          slides={[
            {
              title: <>BitWorks <span className="text-[#00C896]">Kenya</span></>,
              subtitle: "We disassemble the complex to build the extraordinary. Scroll to explore our digital ecosystem."
            },
            {
              title: <>Empowering <span className="text-[#FFD700]">Growth</span></>,
              subtitle: "",
              details: [
                { title: "Innovation", desc: "Pushing boundaries with AI and modern tech stacks.", color: "#00C896" },
                { title: "Strategy", desc: "Data-driven decisions that align with your business goals.", color: "#FFD700" },
                { title: "Execution", desc: "Agile development delivering value at every sprint.", color: "#FF6B6B" }
              ]
            },
            {
              title: <>Your Vision, <span className="text-white">Realized</span></>,
              subtitle: "From concept to launch, we are your partners in digital transformation.",
              cta: { text: "Start Your Journey", href: "/contact" }
            }
          ]}
        />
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
