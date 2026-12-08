import { NAV_LINKS } from '../data/studioData';

interface FooterProps {
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.76 1.52V6.76a4.85 4.85 0 0 1-1-.07Z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9Z" />
      </svg>
    ),
  },
];

export function Footer({ onOpenContact, onOpenAbout }: FooterProps) {
  const handleNav = (label: string, href: string) => {
    if (label === 'ABOUT') {
      onOpenAbout();
      return;
    }
    if (label === 'CONTACT') {
      onOpenContact();
      return;
    }
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171717] text-white border-t border-white/10">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          aria-label="Back to top — LOUDER"
          className="font-display text-3xl font-black italic tracking-tight text-white hover:text-[#CBFF38] transition-colors whitespace-nowrap shrink-0"
        >
          LOUDER<sup className="text-xs not-italic font-sans font-bold ml-0.5 align-super">®</sup>
        </a>

        {/* Navigation */}
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 sm:gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNav(link.label, link.href)}
              className="text-xs font-bold tracking-[0.14em] text-white/85 hover:text-[#CBFF38] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Socials & Copyright */}
        <div className="flex flex-wrap items-center justify-between gap-6 md:justify-end">
          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LOUDER on ${social.name}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/90 transition-all duration-150 hover:border-[#CBFF38] hover:bg-[#CBFF38] hover:text-[#171717]"
              >
                {social.icon}
              </a>
            ))}
          </div>

          <p className="text-[11px] font-medium uppercase leading-tight tracking-[0.06em] text-white/65 md:text-right">
            © 2026 LOUDER STUDIO.
            <br />
            ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
