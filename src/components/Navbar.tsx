import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenContact: (preselectedService?: string) => void;
  onOpenAbout: () => void;
}

export function Navbar({ onOpenContact, onOpenAbout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (label: string, href: string) => {
    setMobileOpen(false);
    if (label === 'ABOUT') {
      onOpenAbout();
      return;
    }
    if (label === 'CONTACT') {
      onOpenContact();
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#171717]/95 backdrop-blur-md border-b border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.22)]'
          : 'bg-[#171717]'
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          aria-label="LOUDER home"
          data-cursor="HOME"
          className="font-display text-3xl md:text-[34px] font-black italic tracking-tight text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#CBFF38]"
        >
          LOUDER<sup className="text-sm not-italic font-sans font-bold ml-0.5 align-super">®</sup>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNavClick(link.label, link.href)}
              data-cursor="GO"
              className="relative py-1 text-xs font-bold tracking-[0.14em] text-white/90 hover:text-[#CBFF38] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#CBFF38] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#CBFF38]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <MagneticButton
            onClick={() => onOpenContact()}
            cursorLabel="TALK"
            className="rounded-full bg-[#CBFF38] px-4 py-2 md:px-5 md:py-2.5 text-xs md:text-[13px] font-extrabold tracking-[0.06em] text-[#171717] transition-all duration-150 hover:bg-[#d8ff66] hover:shadow-[0_0_20px_rgba(203,255,56,0.45)] active:scale-95 group"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#CBFF38] hover:text-[#CBFF38] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#171717] px-5 pb-6 pt-4"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.label, link.href)}
                  className="flex items-center justify-between py-2.5 text-left font-display text-3xl font-black italic tracking-tight text-white hover:text-[#CBFF38] transition-colors border-b border-white/10"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#CBFF38]" />
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
