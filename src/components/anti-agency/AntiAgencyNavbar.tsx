import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { UI_COPY, useLang } from '../../i18n/translations';
import { MagneticButton } from '../MagneticButton';
import { LimeBrushButtonBg } from './AntiAgencyHeroArt';

interface AntiAgencyNavbarProps {
  onOpenContact: (preselectedService?: string) => void;
}

const ANTI_NAV_LINKS = [
  { key: 'WORK', href: '#work' },
  { key: 'SERVICES', href: '#services' },
  { key: 'ABOUT', href: '#manifesto' },
  { key: 'CONTACT', href: '#contact' },
] as const;

export function AntiAgencyNavbar({ onOpenContact }: AntiAgencyNavbarProps) {
  const { lang, setLang } = useLang();
  const t = UI_COPY[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (key: string, href: string) => {
    setMobileOpen(false);
    if (key === 'CONTACT') {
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
      className={`sticky top-0 z-50 w-full bg-[#F3EFE6] transition-all duration-200 ${
        scrolled
          ? 'border-b-2 border-[#141414] shadow-[0_6px_18px_rgba(20,20,20,0.14)]'
          : 'border-b border-transparent'
      }`}
    >
      {/* Seamless printed newsprint paper filter flowing into the hero */}
      <div className="pointer-events-none absolute inset-0 anti-newsprint-filter opacity-85" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex h-14 md:h-16 max-w-[1440px] items-center justify-between gap-3 md:gap-8 px-4 sm:px-8 lg:px-10">
        {/* Zone 1: Bold Condensed Italic Wordmark matching reference */}
        <a
          href="#anti-agency-top"
          aria-label="LOUDER Anti-Agency home"
          data-cursor="HOME"
          className="font-display text-[30px] sm:text-[34px] md:text-[38px] font-black italic leading-none tracking-[-0.02em] text-[#141414] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
        >
          LOUDER<sup className="text-[10px] md:text-[11px] not-italic font-sans font-extrabold ml-0.5 align-super">®</sup>
        </a>

        {/* Zone 2: Exact Reference Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {ANTI_NAV_LINKS.map((link) => (
            <button
              key={link.key}
              type="button"
              onClick={() => handleNavClick(link.key, link.href)}
              data-cursor="GO"
              className="relative py-1 font-sans text-xs font-extrabold uppercase tracking-[0.14em] text-[#141414] hover:text-[#FF2090] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-0 after:bg-[#FF2090] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
            >
              {t[link.key]}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Mobile Hamburger + Acid-Lime Brushstroke CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center border-2 border-[#141414] bg-[#F8F5EE] p-0.5 shadow-[2px_2px_0_#141414]"
          >
            <button
              type="button"
              onClick={() => setLang('bg')}
              aria-pressed={lang === 'bg'}
              className={`px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors ${
                lang === 'bg' ? 'bg-[#141414] text-[#CBFF38]' : 'text-[#141414] hover:text-[#FF2090]'
              }`}
            >
              BG
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors ${
                lang === 'en' ? 'bg-[#141414] text-[#CBFF38]' : 'text-[#141414] hover:text-[#FF2090]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center text-[#141414] hover:text-[#FF2090] transition-colors focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
          >
            {mobileOpen ? (
              <X className="w-6 h-6 stroke-[2.6]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[2.6]" />
            )}
          </button>

          <MagneticButton
            onClick={() => onOpenContact()}
            cursorLabel="TALK"
            className="relative inline-flex min-h-[40px] items-center gap-1 px-4 py-1.5 sm:px-5 sm:py-2 md:px-6 md:py-2.5 text-[#141414] -rotate-[1.5deg] hover:rotate-0 transition-transform duration-150 group focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
          >
            <LimeBrushButtonBg className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_2px_4px_rgba(20,20,20,0.12)] transition-transform duration-200 group-hover:scale-[1.05]" />
            <span className="relative z-10 font-display text-[19px] sm:text-xl md:text-[22px] font-black italic uppercase leading-none tracking-[0.02em] text-[#141414] whitespace-nowrap">
              {t.letsTalk}
            </span>
            <ArrowUpRight className="relative z-10 w-4 h-4 stroke-[2.75] text-[#141414] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>
        </div>
      </div>

      {/* Subtle torn hairline separator on mobile matching reference */}
      <div
        aria-hidden="true"
        className="md:hidden pointer-events-none h-[2px] w-full bg-[#141414]/20"
        style={{
          clipPath:
            'polygon(0% 40%, 14% 0%, 28% 80%, 44% 10%, 60% 90%, 76% 20%, 90% 85%, 100% 30%, 100% 100%, 0% 100%)',
        }}
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden relative z-20 overflow-hidden border-t-2 border-[#141414] bg-[#F3EFE6] px-5 pb-6 pt-3 shadow-[0_14px_28px_rgba(20,20,20,0.22)]"
          >
            <div className="flex flex-col">
              {ANTI_NAV_LINKS.map((link, idx) => (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => handleNavClick(link.key, link.href)}
                  className="flex min-h-[52px] items-center justify-between py-2.5 text-left font-display text-3xl font-black italic tracking-tight text-[#141414] hover:text-[#FF2090] transition-colors border-b border-[#141414]/15"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] not-italic font-extrabold text-[#1B3BFF]">
                      0{idx + 1}
                    </span>
                    <span>{t[link.key]}</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-[#141414]" />
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#141414]/65">
              <span>{t.mobileMetaLeft}</span>
              <span>{t.mobileMetaRight}</span>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
