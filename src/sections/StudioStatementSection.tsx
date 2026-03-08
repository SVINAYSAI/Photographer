import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: '180+', label: 'Weddings' },
  { value: '12', label: 'Countries' },
  { value: '7', label: 'Years' },
];

export default function StudioStatementSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Image animation
      gsap.fromTo(
        imageRef.current,
        { x: '-10vw', opacity: 0, rotateZ: -1 },
        {
          x: 0,
          opacity: 1,
          rotateZ: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 35%',
            scrub: true,
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );

      // Stats animation
      gsap.fromTo(
        statsRef.current?.children || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            end: 'top 60%',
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
      className="relative min-h-screen bg-charcoal py-20 lg:py-0 lg:min-h-screen flex items-center"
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
              src="/images/studio-bouquet.jpg"
              alt="Bride with bouquet"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />
          </div>

          {/* Right Content */}
          <div className="lg:pl-8">
            <div ref={contentRef} style={{ opacity: 0 }}>
              <h2 className="font-display text-display-lg text-[#F6F6F6] mb-6">
                We don't just
                <br />
                document—<span className="text-gold">we compose.</span>
              </h2>

              <p className="font-body text-base lg:text-lg text-[#B8B4AA] leading-relaxed mb-8 max-w-lg">
                From the first look to the last dance, we treat every frame like a
                scene: light, emotion, and timing. The result is a gallery that
                feels like a film you can live inside.
              </p>

              <a
                href="#about"
                className="inline-flex items-center gap-2 btn-outline group"
              >
                Meet the studio
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gold/20"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="font-display text-3xl lg:text-4xl text-gold mb-1">
                    {stat.value}
                  </div>
                  <div className="text-label text-[#B8B4AA]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
