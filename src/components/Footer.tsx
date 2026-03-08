import { Instagram, Heart } from 'lucide-react';

const footerLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
];

export default function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-charcoal border-t border-gold/10 py-12 lg:py-16">
      <div className="w-full px-6 lg:px-[6vw]">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-16 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="font-mono text-lg uppercase tracking-[0.14em] text-[#F6F6F6] hover:text-gold transition-colors block mb-4"
            >
              Akshara
            </a>
            <p className="text-sm text-[#B8B4AA] max-w-xs">
              Capturing timeless wedding stories with editorial craft and cinematic
              vision.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span className="text-label text-[#B8B4AA] block mb-4">Navigation</span>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-[#F6F6F6] hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <span className="text-label text-[#B8B4AA] block mb-4">Connect</span>
            <div className="flex items-center gap-4 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-charcoal-light border border-gold/20 flex items-center justify-center text-[#F6F6F6] hover:bg-gold/10 hover:border-gold transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
            <p className="text-sm text-[#B8B4AA]">
              <a
                href="mailto:hello@aksharaphotography.com"
                className="text-[#F6F6F6] hover:text-gold transition-colors"
              >
                hello@aksharaphotography.com
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/10 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-sm text-[#B8B4AA]">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-gold fill-gold" />
            <span>in Secunderabad</span>
          </div>

          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#B8B4AA] hover:text-[#F6F6F6] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="text-sm text-[#B8B4AA]">
            © {new Date().getFullYear()} Akshara Photography. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
