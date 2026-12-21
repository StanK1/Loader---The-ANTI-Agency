import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CTA_BUST_IMG, STUDIO_STATS } from '../../data/studioData';
import { STUDIO_WALL_FRAMES } from '../../data/antiAgencyData';
import { formatCounterValue } from '../../utils/studioLogic';
import { CutoutImage } from '../CutoutImage';
import { DoodleMotionLines, FloatingObject } from '../FloatingObject';
import { MagneticButton } from '../MagneticButton';
import { BarcodeEstStamp, LimeBrushButtonBg } from './AntiAgencyHeroArt';

interface AntiAgencyStudioWallProps {
  onOpenContact: (preselectedService?: string) => void;
}

export function AntiAgencyStudioWall({ onOpenContact }: AntiAgencyStudioWallProps) {
  const statsRef = useRef<HTMLDivElement>(null);
  const [counterProgress, setCounterProgress] = useState(1);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el || hasAnimated) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCounterProgress(1);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const start = performance.now();
        const duration = 600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setCounterProgress(t);
          if (t < 1) {
            requestAnimationFrame(tick);
          }
        };
        setCounterProgress(0.15);
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ==================== 04. TORN-EDGE XEROX INK STATS + STUDIO WALL ==================== */}
      <section
        id="studio"
        aria-labelledby="studio-wall-heading"
        className="relative scroll-mt-20 bg-[#F3EFE6] text-[#141414] overflow-hidden"
      >
        {/* Torn-Paper Top Seam into Xerox Ink Proof Band */}
        <div className="relative bg-[#141414] text-[#F3EFE6]">
          <svg
            viewBox="0 0 1440 24"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block w-full h-5 fill-[#141414] bg-[#F3EFE6]"
          >
            <path d="M0,24 L1440,24 L1440,8 L1310,17 L1190,4 L1060,15 L930,6 L810,18 L680,5 L550,16 L410,6 L290,17 L160,5 L60,15 L0,10 Z" />
          </svg>

          <div
            ref={statsRef}
            className="mx-auto grid max-w-[1380px] grid-cols-2 gap-x-5 gap-y-6 px-4 py-10 sm:gap-6 sm:px-6 sm:py-12 md:grid-cols-4 lg:px-8"
          >
            {STUDIO_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className="flex flex-col border-t border-[#CBFF38]/40 pt-3 sm:pt-4"
              >
                <span className="font-display text-4xl sm:text-6xl lg:text-7xl font-black italic uppercase leading-none text-[#CBFF38] tabular-nums">
                  {formatCounterValue(counterProgress, stat.target, stat.suffix)}
                </span>
                <span className="mt-2 font-mono text-[10.5px] sm:text-[11px] font-extrabold uppercase leading-tight tracking-[0.11em] text-[#F3EFE6]">
                  {stat.line1}
                  <br />
                  <span className={idx % 2 === 1 ? 'text-[#FF2090]' : 'text-[#F3EFE6]/75'}>
                    {stat.line2}
                  </span>
                </span>
              </div>
            ))}
          </div>

          {/* Torn-Paper Bottom Seam back to Newsprint */}
          <svg
            viewBox="0 0 1440 24"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block w-full h-5 fill-[#F3EFE6] bg-[#141414]"
          >
            <path d="M0,24 L1440,24 L1440,9 L1340,16 L1210,5 L1080,17 L940,6 L810,15 L670,4 L530,17 L390,6 L250,15 L120,5 L0,14 Z" />
          </svg>
        </div>

        {/* 3-Column Raw Studio Process Wall */}
        <div className="relative py-16 md:py-22">
          <div className="pointer-events-none absolute inset-0 anti-newsprint-filter" aria-hidden="true" />

          <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/70">
                  INSIDE THE STUDIO / LONDON &amp; BERLIN
                </p>
                <h2
                  id="studio-wall-heading"
                  className="mt-2 font-display text-6xl sm:text-7xl font-black uppercase leading-[0.86] tracking-[-0.03em] text-[#141414]"
                >
                  THE STUDIO WALL.
                </h2>
              </div>
              <p className="max-w-sm font-mono text-xs font-bold uppercase leading-relaxed tracking-[0.04em] text-[#141414]/80">
                ANALOG FILM SCANS, SCULPTURAL STUDIES, AND LATE NIGHT PAPER CUTS MADE BY HAND IN OUR STUDIO.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {STUDIO_WALL_FRAMES.map((frame, index) => {
                const cardTilt =
                  index % 3 === 0
                    ? 'md:-rotate-[1.5deg]'
                    : index % 3 === 1
                    ? 'md:rotate-[1deg]'
                    : 'md:-rotate-[1deg]';
                return (
                  <article
                    key={frame.id}
                    className={`group relative border-2 border-[#141414] bg-[#F8F5EE] p-4 shadow-[6px_6px_0_#141414] transition-shadow duration-200 hover:shadow-[9px_9px_0_#1B3BFF] ${cardTilt}`}
                  >
                    {/* Colored Masking Tape Strip */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-3.5 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-2 opacity-95 shadow-sm"
                      style={{
                        backgroundColor: frame.tapeColor,
                        clipPath: 'polygon(3% 0%, 97% 6%, 100% 96%, 0% 92%)',
                      }}
                    />

                    {/* Framed 35mm / Studio Image */}
                    <div className="relative h-60 w-full overflow-hidden border-2 border-[#141414] bg-[#141414]">
                      <img
                        src={frame.image}
                        alt={frame.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full ${frame.imageClass} transition-transform duration-500 group-hover:scale-110`}
                      />
                      <span className="absolute left-2.5 top-2.5 bg-[#141414] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#CBFF38]">
                        {frame.index} / {frame.tag}
                      </span>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-display text-3xl font-black italic uppercase leading-none text-[#141414]">
                        {frame.title}
                      </h3>
                      <p className="mt-2 font-sans text-sm leading-snug text-[#141414]/80">
                        {frame.subtitle}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 05. GOT A BIG IDEA? LET'S MAKE A SCENE. (WITH SUNGLASSES STATUE) ==================== */}
      <section
        id="contact"
        aria-labelledby="big-idea-heading"
        className="relative scroll-mt-20 overflow-hidden border-t-2 border-[#141414] cta-cobalt-bg pt-11 pb-11 sm:pt-14 sm:pb-14 lg:py-10"
      >
        {/* Subtle zine grain texture */}
        <div className="pointer-events-none absolute inset-0 louder-grain opacity-45" aria-hidden="true" />

        {/* Hot pink airbrush accent glow behind marble sculpture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-[#FF4FA3]/30 blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
            {/* Left: Giant Slanted Headline matching 01 Baseline */}
            <div className="lg:col-span-6">
              <h2
                id="big-idea-heading"
                className="font-display font-black italic uppercase leading-[0.88] tracking-[-0.025em] text-[clamp(2.35rem,10vw,4.8rem)]"
              >
                <span className="block text-white">GOT A BIG IDEA?</span>
                <span className="mt-1 inline-flex items-center gap-x-2 flex-wrap sm:flex-nowrap">
                  <span className="text-white">LET&apos;S</span>
                  <span className="text-[#CBFF38] whitespace-nowrap">MAKE A SCENE.</span>
                  <span className="inline-block shrink-0 -translate-y-1">
                    <DoodleMotionLines color="#FF4FA3" className="w-7 h-7 sm:w-9 sm:h-9" />
                  </span>
                </span>
              </h2>
            </div>

            {/* Center: Copy & Hand-Painted Acid-Lime Brushstroke LET'S TALK CTA */}
            <div className="lg:col-span-3 flex flex-col items-start gap-4 sm:gap-5">
              <p className="max-w-[280px] text-sm sm:text-base font-medium leading-relaxed text-white/95">
                Whether it&apos;s a brand, a product, or a wild idea you can&apos;t stop thinking about, we&apos;re in.
              </p>
              <MagneticButton
                onClick={() => onOpenContact()}
                cursorLabel="TALK"
                className="relative inline-flex min-h-[52px] items-center gap-2 px-7 py-3 text-[#141414] -rotate-1 hover:rotate-0 transition-transform duration-150 group focus-visible:outline-2 focus-visible:outline-white"
              >
                <LimeBrushButtonBg className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_8px_18px_rgba(20,20,20,0.3)] transition-transform duration-200 group-hover:scale-[1.05]" />
                <span className="relative z-10 font-display text-2xl font-black italic uppercase leading-none tracking-[0.02em] text-[#141414]">
                  LET&apos;S TALK
                </span>
                <ArrowUpRight className="relative z-10 w-5 h-5 stroke-[2.75] text-[#141414] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            {/* Right: Floating Marble Statue with Hot Pink Lightning Sunglasses */}
            <div className="lg:col-span-3 relative flex justify-center lg:justify-end">
              <FloatingObject
                duration={5.8}
                yRange={9}
                rotateRange={3}
                scaleRange={0.02}
                className="relative w-44 sm:w-60 lg:w-64 -mb-11 sm:-mb-14 lg:-mb-10"
              >
                <CutoutImage
                  src={CTA_BUST_IMG}
                  alt="Classical marble bust wearing hot pink sunglasses with acid lime lightning bolts"
                  tolerance={54}
                  className="w-full h-auto drop-shadow-[0_16px_26px_rgba(23,23,23,0.38)]"
                />
              </FloatingObject>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== GROUNDING XEROX INK FOOTER ==================== */}
      <footer className="border-t-2 border-[#141414] bg-[#141414] text-[#F3EFE6]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-6 sm:gap-8 px-4 py-9 sm:px-6 sm:py-10 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-start sm:gap-6">
            <a
              href="#anti-agency-top"
              className="font-display text-4xl font-black italic uppercase leading-none tracking-[-0.02em] text-[#F3EFE6] hover:text-[#CBFF38] transition-colors"
            >
              LOUDER<sup className="text-xs not-italic font-sans font-bold ml-0.5 align-super">®</sup>
            </a>
            <BarcodeEstStamp className="-rotate-2 scale-[0.82] sm:scale-90 origin-left" />
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-6">
            {[
              { label: 'WORK', href: '#work' },
              { label: 'MANIFESTO', href: '#manifesto' },
              { label: 'SERVICES', href: '#services' },
              { label: 'STUDIO', href: '#studio' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.href)}
                className="min-h-[44px] inline-flex items-center font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[#F3EFE6]/85 hover:text-[#CBFF38] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <p className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-[#F3EFE6]/65">
            © 2026 LOUDER® STUDIO, LONDON &amp; BERLIN
          </p>
        </div>
      </footer>
    </>
  );
}
