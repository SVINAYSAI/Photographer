import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.7,
        },
      });

      // Phase 1 - ENTRANCE (0% - 30%)
      // Background
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      // Headline from left
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.08
      );

      // Subheadline
      scrollTl.fromTo(
        subheadRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      // CTAs
      scrollTl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.2
      );

      // Trust text
      scrollTl.fromTo(
        trustRef.current,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.25
      );

      // Phase 2 - SETTLE (30% - 70%): Subtle parallax
      scrollTl.fromTo(
        bgRef.current,
        { y: 0 },
        { y: '-2vh', ease: 'none' },
        0.3
      );

      // Phase 3 - EXIT (70% - 100%)
      scrollTl.fromTo(
        [headlineRef.current, subheadRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        trustRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.8
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, y: '-2vh' },
        { scale: 1.05, ease: 'none' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-charcoal"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/cta-portrait.jpg"
          alt="Couple portrait"
          className="w-full h-full object-cover"
        />
        {/* Stronger vignette for CTA */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-charcoal/30" />
        <div className="absolute inset-0 vignette-overlay" style={{ opacity: 0.6 }} />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 lg:px-[7vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-display text-display-xl text-[#F6F6F6] max-w-[62vw] mb-6"
          style={{ opacity: 0 }}
        >
          Your story deserves
          <br />
          <span className="text-gold">the same light.</span>
        </h2>

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="font-body text-base lg:text-lg text-[#B8B4AA] max-w-[38vw] mb-10"
          style={{ opacity: 0 }}
        >
          Tell us your date and location. We'll reply with availability and a
          tailored plan.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4 mb-8" style={{ opacity: 0 }}>
          <button onClick={handleScrollToContact} className="btn-primary group">
            Check availability
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button className="btn-outline group">
            <Download className="mr-2 w-4 h-4" />
            Download pricing
          </button>
        </div>

        {/* Trust indicator */}
        <div
          ref={trustRef}
          className="flex items-center gap-2 text-[#B8B4AA]"
          style={{ opacity: 0 }}
        >
          <Clock className="w-4 h-4 text-gold" />
          <span className="text-sm">Average response time: under 4 hours</span>
        </div>
      </div>
    </section>
  );
}
