import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWorkSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardARef = useRef<HTMLDivElement>(null);
  const cardBRef = useRef<HTMLDivElement>(null);
  const cardCRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        },
      });

      // Phase 1 - ENTRANCE (0% - 30%)
      // Card A from left
      scrollTl.fromTo(
        cardARef.current,
        { x: '-60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Card B from top-right
      scrollTl.fromTo(
        cardBRef.current,
        { x: '60vw', y: '-30vh', opacity: 0, scale: 0.98 },
        { x: 0, y: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      // Card C from bottom-right
      scrollTl.fromTo(
        cardCRef.current,
        { x: '60vw', y: '30vh', opacity: 0, scale: 0.98 },
        { x: 0, y: 0, opacity: 1, scale: 1, ease: 'none' },
        0.1
      );

      // Label and caption
      scrollTl.fromTo(
        [labelRef.current, captionRef.current],
        { y: '-10vh', opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.12
      );

      // Phase 3 - EXIT (70% - 100%)
      scrollTl.fromTo(
        cardARef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardBRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '55vw', y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        cardCRef.current,
        { x: 0, y: 0, opacity: 1 },
        { x: '55vw', y: '18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [labelRef.current, captionRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.85
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section-pinned bg-charcoal flex items-center justify-center"
    >
      {/* Section Label */}
      <div
        ref={labelRef}
        className="absolute left-6 lg:left-[6vw] top-[7.5vh] z-20"
      >
        <span className="text-label text-gold">Selected Work</span>
      </div>

      {/* Card A - Large Left */}
      <div
        ref={cardARef}
        className="absolute left-6 lg:left-[6vw] top-[14vh] w-[calc(100%-12px)] lg:w-[46vw] h-[35vh] lg:h-[72vh] rounded-xl overflow-hidden card-hover"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/mosaic-a.jpg"
          alt="Wedding of Riya and Arjun"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
      </div>

      {/* Card B - Top Right */}
      <div
        ref={cardBRef}
        className="absolute right-6 lg:right-[6vw] top-[52vh] lg:top-[14vh] w-[calc(100%-12px)] lg:w-[36vw] h-[30vh] lg:h-[34vh] rounded-xl overflow-hidden card-hover hidden lg:block"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/mosaic-b.jpg"
          alt="Wedding details"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
      </div>

      {/* Card C - Bottom Right */}
      <div
        ref={cardCRef}
        className="absolute right-6 lg:right-[6vw] bottom-[14vh] w-[calc(100%-12px)] lg:w-[36vw] h-[30vh] lg:h-[34vh] rounded-xl overflow-hidden card-hover hidden lg:block"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/mosaic-c.jpg"
          alt="Couple portrait"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
      </div>

      {/* Caption under Card A */}
      <div
        ref={captionRef}
        className="absolute left-6 lg:left-[6vw] bottom-[7vh] lg:top-[88vh] z-20 max-w-[46vw]"
      >
        <h3 className="font-display text-2xl lg:text-3xl text-[#F6F6F6] mb-1">
          The Wedding of Riya & Arjun
        </h3>
        <p className="text-sm text-[#B8B4AA] mb-3">Mumbai · 42 frames</p>
        <a
          href="#portfolio"
          className="inline-flex items-center gap-2 text-sm text-gold hover:underline group"
        >
          Explore the full story
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </section>
  );
}
