import { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Instagram } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventDate: '',
    location: '',
    message: '',
  });
  const [showDialog, setShowDialog] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Left column animation
      gsap.fromTo(
        leftRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      // Form animation
      gsap.fromTo(
        formRef.current,
        { x: '6vw', opacity: 0, rotateZ: 1 },
        {
          x: 0,
          opacity: 1,
          rotateZ: 0,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDialog(true);
    setFormData({
      name: '',
      email: '',
      eventDate: '',
      location: '',
      message: '',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen bg-charcoal py-20 lg:py-24"
    >
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div ref={leftRef} style={{ opacity: 0 }}>
            <span className="text-label text-gold mb-4 block">Get in Touch</span>
            <h2 className="font-display text-display-lg text-[#F6F6F6] mb-6">
              Let's plan
              <br />
              <span className="text-gold">your day.</span>
            </h2>

            <p className="font-body text-base text-[#B8B4AA] leading-relaxed mb-10 max-w-md">
              Every great story starts with a conversation. Tell us about your
              vision, and we'll help bring it to life.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="text-label text-[#B8B4AA] block mb-1">Email</span>
                  <a
                    href="mailto:hello@aksharaphotography.com"
                    className="text-[#F6F6F6] hover:text-gold transition-colors"
                  >
                    hello@aksharaphotography.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="text-label text-[#B8B4AA] block mb-1">Phone</span>
                  <a
                    href="tel:+917396910620"
                    className="text-[#F6F6F6] hover:text-gold transition-colors"
                  >
                    +91 73969 10620
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <span className="text-label text-[#B8B4AA] block mb-1">Studio</span>
                  <p className="text-[#F6F6F6]">
                    8-6-371, Samatha Nagar
                    <br />
                    Old Bowenpally, Secunderabad
                    <br />
                    Telangana 500011
                  </p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <span className="text-label text-[#B8B4AA] block mb-4">Follow Us</span>
              <div className="flex items-center gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-charcoal-light border border-gold/20 flex items-center justify-center text-[#F6F6F6] hover:bg-gold/10 hover:border-gold transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            ref={formRef}
            className="bg-charcoal-light rounded-2xl p-6 lg:p-10 border border-gold/10"
            style={{ opacity: 0 }}
          >
            <h3 className="font-display text-2xl text-[#F6F6F6] mb-6">
              Send an enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="text-label text-[#B8B4AA] block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-charcoal border border-gold/20 text-[#F6F6F6] placeholder:text-[#B8B4AA]/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                  placeholder="Your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-label text-[#B8B4AA] block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-charcoal border border-gold/20 text-[#F6F6F6] placeholder:text-[#B8B4AA]/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                  placeholder="your@email.com"
                />
              </div>

              {/* Event Date & Location */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-label text-[#B8B4AA] block mb-2">
                    Event Date
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-charcoal border border-gold/20 text-[#F6F6F6] placeholder:text-[#B8B4AA]/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                  />
                </div>
                <div>
                  <label className="text-label text-[#B8B4AA] block mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-charcoal border border-gold/20 text-[#F6F6F6] placeholder:text-[#B8B4AA]/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                    placeholder="City, Venue"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-label text-[#B8B4AA] block mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-charcoal border border-gold/20 text-[#F6F6F6] placeholder:text-[#B8B4AA]/50 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold transition-all resize-none"
                  placeholder="Tell us about your wedding vision..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full btn-primary group justify-center"
              >
                Send enquiry
                <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="bg-charcoal-light border-gold/20 text-[#F6F6F6]">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-gold">
              Thank You!
            </DialogTitle>
            <DialogDescription className="text-[#B8B4AA]">
              We've received your enquiry and will get back to you within 4 hours.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <button
              onClick={() => setShowDialog(false)}
              className="btn-primary w-full"
            >
              Got it
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
