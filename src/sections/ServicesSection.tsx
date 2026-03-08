import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Camera, Heart, Film, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Camera,
    title: 'Wedding Day Coverage',
    description: 'From preparations to grand exit.',
  },
  {
    icon: Heart,
    title: 'Pre-Wedding Sessions',
    description: 'Locations that feel like you.',
  },
  {
    icon: BookOpen,
    title: 'Candid Storytelling',
    description: 'Unscripted moments, composed beautifully.',
  },
  {
    icon: Film,
    title: 'Films & Albums',
    description: 'Heirloom edits, delivered with care.',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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
        { x: '-70vw', opacity: 0, scale: 0.97 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0
      );

      // Headline from left
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Service items from right
      const serviceItems = servicesRef.current?.querySelectorAll('.service-item') || [];
      scrollTl.fromTo(
        serviceItems,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.02, ease: 'none' },
        0.1
      );

      // Gold rules
      const rules = servicesRef.current?.querySelectorAll('.gold-rule') || [];
      scrollTl.fromTo(
        rules,
        { scaleX: 0 },
        { scaleX: 1, stagger: 0.02, ease: 'none' },
        0.14
      );

      // CTA
      scrollTl.fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.25
      );

      // Phase 3 - EXIT (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        serviceItems,
        { x: 0, opacity: 1 },
        { x: '20vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { y: 0, opacity: 1 },
        { y: '18vh', opacity: 0.3, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        ctaRef.current,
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
      id="services"
      className="section-pinned bg-charcoal flex items-center"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Headline + Image */}
          <div className="relative">
            {/* Headline */}
            <div ref={headlineRef} className="mb-8" style={{ opacity: 0 }}>
              <h2 className="font-display text-display-lg text-[#F6F6F6]">
                Signature
                <br />
                <span className="text-gold">Services</span>
              </h2>
            </div>

            {/* Image */}
            <div
              ref={imageRef}
              className="relative rounded-xl overflow-hidden aspect-video lg:aspect-[21/9]"
              style={{ opacity: 0 }}
            >
              <img
                src="/images/services-candid.jpg"
                alt="Candid wedding moment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right Side - Services List */}
          <div>
            <div ref={servicesRef} className="space-y-0">
              {services.map((service, index) => (
                <div key={index} className="service-item" style={{ opacity: 0 }}>
                  <div className="gold-rule w-full origin-left" style={{ transform: 'scaleX(0)' }} />
                  <div className="py-6 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl lg:text-2xl text-[#F6F6F6] mb-1">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#B8B4AA]">{service.description}</p>
                    </div>
                  </div>
                </div>
              ))}
              <div className="gold-rule w-full" />
            </div>

            {/* CTA */}
            <div ref={ctaRef} className="mt-8" style={{ opacity: 0 }}>
              <a
                href="#packages"
                className="inline-flex items-center gap-2 btn-primary group"
              >
                See packages
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
