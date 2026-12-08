import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CTA_BUST_IMG, NAV_LINKS, STUDIO_STATS } from '../../data/studioData';
import { formatCounterValue } from '../../utils/studioLogic';
import { CutoutImage } from '../CutoutImage';
import {
  DoodleCrown,
  DoodleMotionLines,
  FloatingObject,
} from '../FloatingObject';
import { MagneticButton } from '../MagneticButton';

gsap.registerPlugin(ScrollTrigger);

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

interface AntiAgencyStatsAndCTAProps {
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

export function AntiAgencyStatsAndCTA({
  onOpenContact,
  onOpenAbout,
}: AntiAgencyStatsAndCTAProps) {
  const statsRef = useRef<HTMLElement>(null);
  const [displayValues, setDisplayValues] = useState<string[]>(() =>
    STUDIO_STATS.map((s) => `${s.target}${s.suffix}`)
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !statsRef.current) {
      return;
    }

    const animState = { progress: 0 };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: statsRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(animState, {
            progress: 1,
            duration: 1.3,
            ease: 'power2.out',
            onUpdate: () => {
              setDisplayValues(
                STUDIO_STATS.map((s) =>
                  formatCounterValue(animState.progress, s.target, s.suffix)
                )
              );
            },
          });
        },
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

  const handleFooterNav = (label: string, href: string) => {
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
    <>
      {/* ==================== STEP 06: TORN-EDGE XEROX INK STATISTICS ==================== */}
      <section
        id="about"
        ref={statsRef}
        aria-label="LOUDER Anti-Agency studio statistics"
        className="relative scroll-mt-20 overflow-hidden bg-[#141414] text-white"
      >
        {/* Torn newsprint paper top edge transitioning from #F3EFE6 */}
        <svg
          viewBox="0 0 1440 34"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full h-5 sm:h-7 fill-[#F3EFE6] -mt-px"
        >
          <path d="M0,0 L1440,0 L1440,14 L1385,22 L1315,10 L1245,24 L1170,13 L1085,26 L995,12 L910,20 L820,8 L740,22 L650,12 L560,25 L475,14 L390,23 L300,11 L215,24 L130,10 L55,20 L0,12 Z" />
        </svg>

        <div className="pointer-events-none absolute inset-0 louder-grain opacity-40" aria-hidden="true" />

        {/* Decorative Checkerboard Corner Accent matching the Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-0 top-1 w-20 h-20 opacity-90 rotate-12 translate-x-4"
        >
          <svg viewBox="0 0 80 80" className="w-full h-full">
            <rect x="0" y="0" width="20" height="20" fill="#F3EFE6" />
            <rect x="40" y="0" width="20" height="20" fill="#F3EFE6" />
            <rect x="20" y="20" width="20" height="20" fill="#F3EFE6" />
            <rect x="60" y="20" width="20" height="20" fill="#F3EFE6" />
            <rect x="0" y="40" width="20" height="20" fill="#F3EFE6" />
            <rect x="40" y="40" width="20" height="20" fill="#F3EFE6" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 py-9 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-4">
            {/* Left Acid Lime Hand-Drawn Crown */}
            <FloatingObject
              duration={5.4}
              yRange={6}
              rotateRange={8}
              className="hidden xl:block shrink-0 -rotate-12"
            >
              <DoodleCrown color="#CBFF38" className="w-16 h-12" />
            </FloatingObject>

            {/* 4 Animated Tabular Counters */}
            <div className="grid w-full grid-cols-2 gap-y-8 gap-x-6 lg:flex lg:flex-1 lg:items-center lg:justify-around">
              {STUDIO_STATS.map((stat, idx) => (
                <div key={stat.id} className="flex items-center gap-4 lg:gap-6">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-5xl sm:text-[60px] font-black italic leading-none tracking-[-0.02em] text-white tabular-nums">
                      {displayValues[idx]}
                    </span>
                    <div className="flex flex-col font-mono text-[11px] font-bold uppercase leading-[1.25] tracking-[0.06em] text-white/85">
                      <span>{stat.line1}</span>
                      <span>{stat.line2}</span>
                    </div>
                  </div>

                  {idx < STUDIO_STATS.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:inline-block h-11 w-[2.5px] rotate-[22deg] bg-[#CBFF38]/90 ml-2 xl:ml-5"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Right Punk-Pink Cross Mark */}
            <FloatingObject
              duration={6.2}
              delay={0.3}
              yRange={6}
              rotateRange={12}
              className="hidden xl:block shrink-0"
            >
              <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11">
                <path
                  d="M10 10L38 38M38 10L10 38"
                  stroke="#FF2B97"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
              </svg>
            </FloatingObject>
          </div>
        </div>

        {/* Torn edge transitioning into Cobalt Closing CTA */}
        <svg
          viewBox="0 0 1440 30"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block w-full h-5 sm:h-6 fill-[#1E3EFF] -mb-px"
        >
          <path d="M0,30 L1440,30 L1440,12 L1360,20 L1275,8 L1190,22 L1095,10 L1005,21 L920,9 L830,19 L745,7 L655,20 L570,11 L480,22 L385,9 L295,18 L200,8 L110,20 L35,10 L0,16 Z" />
        </svg>
      </section>

      {/* ==================== STEP 07: COBALT + MARBLE BUST CLOSING CTA ==================== */}
      <section
        id="contact"
        aria-label="Start a project with LOUDER"
        className="relative overflow-hidden bg-[#1E3EFF] pt-12 pb-12 sm:pt-14 sm:pb-14 lg:py-10 text-white"
      >
        <div className="pointer-events-none absolute inset-0 louder-grain opacity-45" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#FF2B97]/40 blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#CBFF38]">
                07 / BREAK THE RULES WITH US
              </p>
              <h2 className="font-display font-black italic uppercase leading-[0.86] tracking-[-0.025em] text-[clamp(2.9rem,5.6vw,4.75rem)]">
                <span className="block text-white">GOT A BIG IDEA?</span>
                <span className="mt-1 inline-flex items-center gap-x-2.5 flex-wrap sm:flex-nowrap">
                  <span className="text-white">LET&apos;S</span>
                  <span className="inline-block -rotate-1 bg-[#FF2B97] px-2.5 py-0.5 text-[#CBFF38] shadow-[4px_4px_0_#141414] whitespace-nowrap">
                    MAKE A SCENE.
                  </span>
                  <span className="inline-block shrink-0 -translate-y-1">
                    <DoodleMotionLines color="#CBFF38" className="w-8 h-8 sm:w-9 sm:h-9" />
                  </span>
                </span>
              </h2>
            </div>

            <div className="lg:col-span-3 flex flex-col items-start gap-5">
              <p className="max-w-[260px] text-sm sm:text-base font-semibold leading-relaxed text-white/95">
                Whether it&apos;s a brand, a digital product, or a fearless campaign — we&apos;re in.
              </p>
              <MagneticButton
                onClick={onOpenContact}
                cursorLabel="TALK"
                className="border-2 border-[#141414] bg-[#CBFF38] px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-[#141414] shadow-[5px_5px_0_#141414] transition-all duration-150 hover:bg-[#dcff73] hover:shadow-[7px_7px_0_#141414] active:translate-x-[1px] active:translate-y-[1px] group"
              >
                <span>LET&apos;S TALK</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <div className="lg:col-span-3 relative flex justify-center lg:justify-end">
              <FloatingObject
                duration={5.8}
                yRange={9}
                rotateRange={3}
                scaleRange={0.02}
                className="relative w-52 sm:w-60 lg:w-64 -mb-12 sm:-mb-14 lg:-mb-10"
              >
                <CutoutImage
                  src={CTA_BUST_IMG}
                  alt="Classical marble bust wearing hot pink sunglasses with acid lime lightning bolts"
                  tolerance={54}
                  className="w-full h-auto drop-shadow-[0_16px_26px_rgba(20,20,20,0.42)]"
                />
              </FloatingObject>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STEP 08: GROUNDING XEROX INK FOOTER ==================== */}
      <footer className="border-t-2 border-[#141414] bg-[#141414] text-white">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href="#anti-agency-top"
              aria-label="Back to top — LOUDER Anti-Agency"
              className="font-display text-3xl font-black italic tracking-tight text-white hover:text-[#CBFF38] transition-colors whitespace-nowrap shrink-0"
            >
              LOUDER<sup className="text-xs not-italic font-sans font-bold ml-0.5 align-super">®</sup>
            </a>
            {/* Subtle EST. 2024 Barcode Stamp Echoing Hero */}
            <div className="hidden sm:flex items-center gap-2 border border-white/25 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/75">
              <span>EST. 2024</span>
              <span aria-hidden="true" className="text-[#CBFF38]">
                ||||| || |||
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 sm:gap-8">
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => handleFooterNav(link.label, link.href)}
                className="font-mono text-xs font-bold tracking-[0.12em] text-white/85 hover:text-[#CBFF38] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-6 md:justify-end">
            <div className="flex items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LOUDER on ${social.name}`}
                  className="inline-flex h-9 w-9 items-center justify-center border border-white/20 text-white/90 transition-all duration-150 hover:border-[#CBFF38] hover:bg-[#CBFF38] hover:text-[#141414]"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <p className="font-mono text-[11px] font-medium uppercase leading-tight tracking-[0.06em] text-white/65 md:text-right">
              © 2026 LOUDER STUDIO.
              <br />
              ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
