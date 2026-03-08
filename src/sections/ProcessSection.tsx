import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar, MapPin, Camera, Package } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { icon: Calendar, label: 'Book', description: 'Reserve your date' },
  { icon: MapPin, label: 'Plan', description: 'Scout locations' },
  { icon: Camera, label: 'Shoot', description: 'Capture moments' },
  { icon: Package, label: 'Deliver', description: 'Receive gallery' },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const guaranteeRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        imageRef.current,
        { y: '10vh', opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      // Steps animation
      gsap.fromTo(
        stepsRef.current?.querySelectorAll('.step-item') || [],
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 75%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );

      // Guarantee banner animation
      gsap.fromTo(
        guaranteeRef.current,
        { y: '4vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: guaranteeRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative min-h-screen bg-charcoal py-20 lg:py-0 lg:min-h-screen flex items-center"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        {/* Top Wide Image */}
        <div
          ref={imageRef}
          className="relative rounded-xl overflow-hidden aspect-[21/9] mb-12 lg:mb-16"
          style={{ opacity: 0 }}
        >
          <img
            src="/images/process-ceremony.jpg"
            alt="Wedding ceremony"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left - Headline */}
          <div ref={contentRef} style={{ opacity: 0 }}>
            <h2 className="font-display text-display-lg text-[#F6F6F6] mb-6">
              A calm process.
              <br />
              <span className="text-gold">A clear promise.</span>
            </h2>

            <p className="font-body text-base text-[#B8B4AA] leading-relaxed mb-8 max-w-md">
              We believe in transparency at every step. From our first conversation
              to the final delivery, you'll always know what to expect.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 btn-primary group"
            >
              Start a conversation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          {/* Right - Steps */}
          <div ref={stepsRef} className="grid grid-cols-2 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="step-item p-6 rounded-xl bg-charcoal-light border border-gold/10 hover:border-gold/30 transition-colors"
                style={{ opacity: 0 }}
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-display text-xl text-[#F6F6F6] mb-1">
                  {step.label}
                </h3>
                <p className="text-sm text-[#B8B4AA]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee Banner */}
        <div
          ref={guaranteeRef}
          className="mt-12 lg:mt-16 p-6 lg:p-8 rounded-xl border border-gold/20 relative overflow-hidden"
          style={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-gold/5" />
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <h4 className="font-display text-xl text-gold mb-1">
                Our Promise to You
              </h4>
              <p className="text-sm text-[#B8B4AA]">
                If we miss a promised milestone, we'll edit 20 extra images on us.
              </p>
            </div>
            <div className="flex items-center gap-2 text-gold">
              <span className="text-label">100% Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
