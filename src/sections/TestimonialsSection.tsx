import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote, ArrowRight, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "They captured moments we didn't even know happened—then turned them into scenes we'll never forget.",
    name: 'Pooja & Karan',
    event: 'Wedding · Jaipur',
    image: '/images/testimonials-couple.jpg',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const attributionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.7,
        },
      });

      // Phase 1 - ENTRANCE (0% - 30%)
      // Image from left
      scrollTl.fromTo(
        imageRef.current,
        { x: '-70vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Quote text
      scrollTl.fromTo(
        quoteRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      // Attribution
      scrollTl.fromTo(
        attributionRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // Phase 2 - SETTLE (30% - 70%): Subtle parallax on image
      scrollTl.fromTo(
        imageRef.current,
        { y: 0 },
        { y: '-2vh', ease: 'none' },
        0.3
      );

      // Phase 3 - EXIT (70% - 100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-30vw', opacity: 0.3, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        quoteRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0.25, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        attributionRef.current,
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
      id="testimonials"
      className="section-pinned bg-charcoal flex items-center"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Image */}
          <div
            ref={imageRef}
            className="relative rounded-xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[72vh]"
            style={{ opacity: 0 }}
          >
            <img
              src={testimonials[0].image}
              alt={testimonials[0].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
          </div>

          {/* Right Content */}
          <div className="lg:pl-8">
            {/* Quote Icon */}
            <div className="mb-6">
              <Quote className="w-12 h-12 text-gold/40" />
            </div>

            {/* Quote Text */}
            <div ref={quoteRef} style={{ opacity: 0 }}>
              <blockquote className="font-display text-2xl lg:text-4xl text-[#F6F6F6] leading-snug mb-8">
                "{testimonials[0].quote}"
              </blockquote>
            </div>

            {/* Attribution */}
            <div ref={attributionRef} style={{ opacity: 0 }}>
              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonials[0].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Name & Event */}
              <div className="mb-6">
                <h4 className="font-display text-xl text-[#F6F6F6]">
                  {testimonials[0].name}
                </h4>
                <p className="text-sm text-[#B8B4AA]">{testimonials[0].event}</p>
              </div>

              {/* CTA */}
              <a
                href="#reviews"
                className="inline-flex items-center gap-2 text-gold hover:underline group"
              >
                Read more reviews
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
