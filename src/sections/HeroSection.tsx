import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background fade and scale
      tl.fromTo(
        bgRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.2 },
        0
      );

      // Headline word animation
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.06 },
          0.3
        );
      }

      // Subheadline
      tl.fromTo(
        subheadRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.7
      );

      // CTAs
      tl.fromTo(
        ctaRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        0.85
      );

      // Bottom elements
      tl.fromTo(
        [bottomLeftRef.current, bottomRightRef.current],
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
        1
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headlineRef.current, subheadRef.current, ctaRef.current], {
              opacity: 1,
              x: 0,
            });
            gsap.set([bottomLeftRef.current, bottomRightRef.current], {
              opacity: 1,
              y: 0,
            });
            gsap.set(bgRef.current, { scale: 1, y: 0 });
          },
        },
      });

      // Phase 1 (0-30%): Ambient parallax only
      scrollTl.fromTo(
        bgRef.current,
        { y: 0 },
        { y: '-2vh', ease: 'none' },
        0
      );

      // Phase 3 (70-100%): Exit animations
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        subheadRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(
        bottomLeftRef.current,
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        bottomRightRef.current,
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0, ease: 'power2.in' },
        0.76
      );

      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, y: '-2vh' },
        { scale: 1.06, y: '-6vh', ease: 'none' },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToWork = () => {
    const element = document.querySelector('#work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned bg-charcoal"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero-couple.jpg"
          alt="Wedding couple dancing"
          className="w-full h-full object-cover"
        />
        {/* Vignette overlay */}
        <div className="absolute inset-0 vignette-overlay" />
        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col justify-center px-6 lg:px-[7vw]">
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="font-display text-display-xl text-[#F6F6F6] max-w-[62vw] mb-6"
        >
          <span className="word inline-block">Moments</span>{' '}
          <span className="word inline-block">that</span>{' '}
          <span className="word inline-block">feel</span>
          <br />
          <span className="word inline-block">like</span>{' '}
          <span className="word inline-block text-gold">cinema.</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="font-body text-base lg:text-lg text-[#B8B4AA] max-w-[34vw] mb-10"
          style={{ opacity: 0 }}
        >
          Timeless wedding and couple stories, captured with quiet intention and
          editorial craft.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-wrap gap-4" style={{ opacity: 0 }}>
          <button onClick={handleScrollToWork} className="btn-primary group">
            View portfolio
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button onClick={handleScrollToContact} className="btn-outline">
            Book a call
          </button>
        </div>
      </div>

      {/* Bottom left label */}
      <div
        ref={bottomLeftRef}
        className="absolute left-6 lg:left-[7vw] bottom-[7vh] z-10"
        style={{ opacity: 0 }}
      >
        <span className="text-label text-[#B8B4AA]">
          Wedding & couple photography
        </span>
      </div>

      {/* Bottom right scroll cue */}
      <div
        ref={bottomRightRef}
        className="absolute right-6 lg:right-[7vw] bottom-[7vh] z-10 flex flex-col items-end gap-2"
        style={{ opacity: 0 }}
      >
        <span className="text-label text-[#B8B4AA]">Scroll to explore</span>
        <div className="w-11 h-0.5 bg-gold animate-scroll-line" />
      </div>
    </section>
  );
}
