import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import SelectedWorkSection from './sections/SelectedWorkSection';
import StudioStatementSection from './sections/StudioStatementSection';
import ServicesSection from './sections/ServicesSection';
import ProcessSection from './sections/ProcessSection';
import PackagesSection from './sections/PackagesSection';
import TestimonialsSection from './sections/TestimonialsSection';
import FinalCTASection from './sections/FinalCTASection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-charcoal min-h-screen">
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main content */}
      <main className="relative">
        {/* Section 1: Hero - z-10 */}
        <div className="relative z-10">
          <HeroSection />
        </div>
        
        {/* Section 2: Selected Work - z-20 */}
        <div className="relative z-20">
          <SelectedWorkSection />
        </div>
        
        {/* Section 3: Studio Statement - z-30 */}
        <div className="relative z-30">
          <StudioStatementSection />
        </div>
        
        {/* Section 4: Services - z-40 */}
        <div className="relative z-40">
          <ServicesSection />
        </div>
        
        {/* Section 5: Process - z-50 */}
        <div className="relative z-50">
          <ProcessSection />
        </div>
        
        {/* Section 6: Packages - z-[60] */}
        <div className="relative z-[60]">
          <PackagesSection />
        </div>
        
        {/* Section 7: Testimonials - z-[70] */}
        <div className="relative z-[70]">
          <TestimonialsSection />
        </div>
        
        {/* Section 8: Final CTA - z-[80] */}
        <div className="relative z-[80]">
          <FinalCTASection />
        </div>
        
        {/* Section 9: Contact - z-[90] */}
        <div className="relative z-[90]">
          <ContactSection />
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
