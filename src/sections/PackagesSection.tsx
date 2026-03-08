import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const packages = [
  {
    name: 'Essential',
    price: '₹75,000',
    description: 'Perfect for intimate celebrations',
    features: [
      '6 hours coverage',
      '1 photographer',
      '200+ edited photos',
      'Online gallery',
      'Delivery in 3 weeks',
    ],
    cta: 'Enquire',
    popular: false,
  },
  {
    name: 'Signature',
    price: '₹1,50,000',
    description: 'Our most popular choice',
    features: [
      '10 hours coverage',
      '2 photographers',
      '400+ edited photos',
      'Premium photo album',
      'Online gallery',
      'Delivery in 2 weeks',
    ],
    cta: 'Enquire',
    popular: true,
  },
  {
    name: 'Cinema',
    price: '₹2,50,000',
    description: 'The complete experience',
    features: [
      'Full day coverage',
      '2 photographers + videographer',
      '600+ edited photos',
      'Cinematic wedding film',
      'Premium photo album',
      'Online gallery',
      'Priority delivery',
    ],
    cta: 'Enquire',
    popular: false,
  },
];

export default function PackagesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          },
        }
      );

      // Cards animation
      gsap.fromTo(
        cardsRef.current?.querySelectorAll('.package-card') || [],
        { y: '10vh', opacity: 0, rotateZ: 1 },
        {
          y: 0,
          opacity: 1,
          rotateZ: 0,
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 75%',
            end: 'top 35%',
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
      id="packages"
      className="relative min-h-screen bg-cream py-20 lg:py-24"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        {/* Header */}
        <div ref={headerRef} className="mb-12 lg:mb-16" style={{ opacity: 0 }}>
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-16 items-end">
            <div>
              <span className="text-label text-gold mb-4 block">Investment</span>
              <h2 className="font-display text-display-lg text-charcoal">
                Packages
              </h2>
            </div>
            <div>
              <p className="font-body text-base text-charcoal/70 max-w-md">
                Choose a foundation. We'll tailor the details to your day. All
                packages can be customized to fit your unique needs.
              </p>
            </div>
          </div>
        </div>

        {/* Package Cards */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`package-card relative p-6 lg:p-8 rounded-2xl transition-all duration-500 ${
                pkg.popular
                  ? 'bg-charcoal text-cream shadow-card'
                  : 'bg-white text-charcoal border border-charcoal/10 hover:border-gold/50'
              }`}
              style={{ opacity: 0 }}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold text-charcoal text-xs font-medium">
                    <Star className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Package Name */}
              <h3
                className={`font-display text-2xl mb-2 ${
                  pkg.popular ? 'text-cream' : 'text-charcoal'
                }`}
              >
                {pkg.name}
              </h3>

              {/* Price */}
              <div className="mb-4">
                <span
                  className={`font-display text-4xl ${
                    pkg.popular ? 'text-gold' : 'text-charcoal'
                  }`}
                >
                  {pkg.price}
                </span>
              </div>

              {/* Description */}
              <p
                className={`text-sm mb-6 ${
                  pkg.popular ? 'text-cream/70' : 'text-charcoal/60'
                }`}
              >
                {pkg.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        pkg.popular ? 'text-gold' : 'text-gold'
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        pkg.popular ? 'text-cream/80' : 'text-charcoal/70'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-3.5 rounded-full font-medium text-sm transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-gold text-charcoal hover:shadow-gold'
                    : 'bg-charcoal text-cream hover:bg-charcoal/90'
                }`}
              >
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Custom Package Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-charcoal/60">
            Need something different?{' '}
            <a href="#contact" className="text-gold hover:underline">
              Let's create a custom package
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
