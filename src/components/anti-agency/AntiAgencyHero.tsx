import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import {
  ANTI_AGENCY_CUTOUTS,
  HERO_SERVICE_HOTSPOTS,
} from '../../data/antiAgencyData';
import { CutoutImage } from '../CutoutImage';
import { BrushUnderline, DoodleCrown, FloatingObject } from '../FloatingObject';
import {
  CobaltPaintBackdrop,
  HotPinkBrushStroke,
} from './AntiAgencyHeroArt';

interface AntiAgencyHeroProps {
  onSelectServiceTitle: (serviceTitle: string) => void;
  onOpenContact?: () => void;
  onExploreWork?: () => void;
}

const HERO_ORIGINAL_STRIP = [
  {
    id: 'strip-zine',
    src: '/src/assets/images/genz_cassette_zine.webp',
    alt: 'Original Gen Z neon cassette and torn zine editorial art',
    label: '01 / ZINE & PRINT',
  },
  {
    id: 'strip-drop',
    src: '/src/assets/images/genz_sneaker_pop.webp',
    alt: 'Original Y2K chrome sneaker and halftone splash art',
    label: '02 / DROP DIRECTION',
  },
  {
    id: 'strip-reels',
    src: '/src/assets/images/genz_camcorder_reels.webp',
    alt: 'Original Y2K mini-DV camcorder and neon soundwave art',
    label: '03 / REELS & VIDEO',
  },
  {
    id: 'strip-playmode',
    src: '/src/assets/images/project_playmode_1796670518048.jpg',
    alt: 'Playmode interactive hardware concept visual',
    label: '04 / WEB SPRINTS',
  },
] as const;

/** Printed-newsletter masthead: issue line over a thick + thin double rule. */
function NewsletterMasthead({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      <div
        className={`flex items-center justify-between font-mono font-extrabold uppercase text-[#141414] ${
          compact ? 'text-[9px] tracking-[0.12em] pb-1.5' : 'text-[11px] tracking-[0.18em] pb-2'
        }`}
      >
        <span>Vol. I &mdash; Issue No. 01</span>
        <span
          className={`italic normal-case tracking-[0.02em] font-semibold ${compact ? 'text-[12px]' : 'text-[15px]'}`}
          style={{ fontFamily: '"Fraunces", Georgia, serif' }}
        >
          Winter 2026
        </span>
        <span>Free copy</span>
      </div>
      <div className="h-[3px] bg-[#141414]" />
      <div className="mt-[3px] h-px bg-[#141414]" />
    </div>
  );
}

/** Faint "greeked" body copy: two narrow newsprint columns seen from a distance. */
function NewsprintColumns({ className }: { className: string }) {
  const lines = {
    backgroundImage: 'repeating-linear-gradient(180deg, rgba(20,20,20,0.08) 0 3px, transparent 3px 8px)',
  };
  return (
    <div aria-hidden="true" className={`flex gap-3 ${className}`}>
      <div className="flex-1" style={lines} />
      <div className="flex-1" style={lines} />
    </div>
  );
}

export function AntiAgencyHero({
  onSelectServiceTitle,
  onOpenContact,
  onExploreWork,
}: AntiAgencyHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-aa-word', {
        y: 26,
        rotate: -3,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'y,rotate',
      });

      gsap.from('.hero-aa-strip', {
        x: 28,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'x',
      });

      gsap.from('.hero-aa-cutout', {
        y: 20,
        scale: 0.96,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'y,scale',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({
      x: Number((nx * 20).toFixed(2)),
      y: Number((ny * 12).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setMouse({ x: 0, y: 0 });
    setHoveredService(null);
  };

  const layerTransform = (depth: number) => ({
    transform: `translate3d(${(mouse.x * depth).toFixed(1)}px, ${(mouse.y * depth).toFixed(1)}px, 0)`,
    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
  });

  return (
    <section
      id="anti-agency-top"
      ref={sectionRef}
      aria-label="LOUDER, The Anti-Agency"
      className="relative bg-[#F3EFE6] text-[#141414] overflow-hidden"
    >
      {/* Tactile printed newsletter / broadsheet newsprint filter over cream background */}
      <div className="pointer-events-none absolute inset-0 z-[1] anti-newsprint-filter" aria-hidden="true" />

      {/* ==================== DESKTOP / TABLET FOCUSED EDITORIAL HERO (>= 768px) ==================== */}
      <div className="hidden md:block relative z-10 w-full">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-testid="anti-agency-animated-hero"
          className="relative mx-auto w-full max-w-[1600px] h-[660px] lg:h-[740px] xl:h-[780px] overflow-hidden bg-[#F3EFE6]"
        >
          {/* Printed newsletter halftone & paper-fold overlay across desktop canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] anti-newsprint-filter"
          />

          {/* ==================== NEWSLETTER BACKDROP: MASTHEAD, COLUMN RULES, NEWSPRINT COLUMNS ==================== */}
          <div className="absolute inset-x-[3%] lg:inset-x-[3.5%] top-4 z-[2]">
            <NewsletterMasthead />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-[3%] lg:inset-x-[3.5%] top-[64px] bottom-[110px] z-[2]">
            {/* Thin column rules splitting the page into three newspaper columns */}
            <div className="absolute inset-y-0 left-[34%] w-px bg-[#141414]/25" />
            <div className="absolute inset-y-0 left-[69%] w-px bg-[#141414]/25" />
            {/* Greeked body copy filling the quiet ends of the side columns */}
            <NewsprintColumns className="absolute bottom-0 left-0 w-[31%] h-[56px]" />
            <NewsprintColumns className="absolute bottom-0 right-0 w-[28%] h-[88px]" />
          </div>

          {/* Electric Cobalt Blue Paint Splatter Behind Center Model */}
          <div
            className="pointer-events-none absolute left-[27%] lg:left-[29%] top-[2%] z-[4] w-[48%] lg:w-[46%]"
            style={layerTransform(-0.35)}
          >
            <CobaltPaintBackdrop className="anti-paint-breathe w-full h-auto drop-shadow-[0_6px_14px_rgba(27,59,255,0.22)]" />
          </div>

          {/* Center Hero Focal Anchor: Editorial Model in Lime Glasses */}
          <div
            className="hero-aa-cutout absolute left-[25%] lg:left-[28%] bottom-[82px] lg:bottom-[92px] z-[12] w-[43%] lg:w-[40%] max-w-[590px] pointer-events-none"
            style={layerTransform(0.55)}
          >
            <FloatingObject duration={6.6} yRange={5} rotateRange={1} scaleRange={0.012}>
              <CutoutImage
                src={ANTI_AGENCY_CUTOUTS.model}
                alt="Editorial model wearing neon acid-lime rectangular sunglasses and cow-print hoodie"
                mode="chroma"
                tolerance={72}
                maxProcessingSize={900}
                className="w-full h-auto drop-shadow-[0_18px_30px_rgba(20,20,20,0.34)]"
              />
            </FloatingObject>
          </div>

          {/* ==================== LEFT COLUMN: HEADLINE + LARGE READABLE SUBLINE ==================== */}
          <div
            className="absolute left-[3%] lg:left-[3.5%] top-[84px] lg:top-[88px] z-[18] w-[36%] max-w-[490px]"
            style={layerTransform(0.25)}
          >
            <div className="hero-aa-word mb-3 inline-flex items-center gap-2 border-2 border-[#141414] bg-[#F8F5EE] px-3 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#141414] shadow-[3px_3px_0_#141414]">
              <span>SOFIA, EU</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#1B3BFF]">CREATIVE LAB</span>
            </div>

            <h1 className="select-none">
              <span className="hero-aa-word flex items-center gap-2 lg:gap-3 -rotate-[2.5deg]">
                <span className="font-display text-[clamp(4.8rem,9vw,8.8rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                  THE
                </span>
                <FloatingObject
                  duration={4.8}
                  yRange={6}
                  rotateRange={6}
                  className="-translate-y-2 lg:-translate-y-3"
                >
                  <DoodleCrown color="#141414" className="w-16 h-12 lg:w-24 lg:h-18" />
                </FloatingObject>
              </span>

              <span className="hero-aa-word relative my-1.5 inline-block -rotate-[2.5deg]">
                <HotPinkBrushStroke className="pointer-events-none absolute -inset-x-5 -inset-y-2 z-0 h-[116%] w-[124%]" />
                <span className="relative z-10 font-display text-[clamp(5rem,9.2vw,9rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                  ANTI-
                </span>
              </span>

              <span className="hero-aa-word block -rotate-[2.5deg] font-display text-[clamp(4.8rem,9vw,8.8rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                AGENCY.
              </span>
            </h1>

            {/* Larger, high-contrast subcopy so visitors immediately understand the studio */}
            <div className="hero-aa-word mt-5 lg:mt-6 max-w-[360px]">
              <p className="font-sans text-[16px] lg:text-[19px] font-bold leading-[1.35] tracking-[-0.01em] text-[#141414]">
                A creative studio for brands that refuse to play by the rules. Reels, social content, creative direction, and bold web sprints.
              </p>
              <div className="mt-2 w-48 lg:w-56">
                <BrushUnderline color="#CBFF38" className="w-full h-3.5" />
              </div>
            </div>
          </div>

          {/* ==================== RIGHT COLUMN: CLEAN, READABLE SERVICE STICKER NAVIGATION ==================== */}
          <div
            className="absolute right-[3%] lg:right-[3.5%] top-[18%] lg:top-[20%] z-[24] flex flex-col items-end gap-3.5 lg:gap-4"
            style={layerTransform(0.35)}
          >
            <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#141414]/75 bg-[#F3EFE6]/90 px-2.5 py-1 border border-[#141414]/25">
              PICK A DISCIPLINE ↓
            </span>

            {HERO_SERVICE_HOTSPOTS.map((spot, idx) => {
              const active = hoveredService === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectServiceTitle(spot.serviceTitle)}
                  onMouseEnter={() => setHoveredService(spot.id)}
                  onMouseLeave={() => setHoveredService(null)}
                  onFocus={() => setHoveredService(spot.id)}
                  onBlur={() => setHoveredService(null)}
                  aria-label={`Inquire about ${spot.label}`}
                  className={`hero-aa-strip group flex items-center gap-3 border-2 border-[#141414] px-5 py-2.5 lg:px-6 lg:py-3 font-display text-2xl lg:text-[28px] font-black uppercase leading-none tracking-[0.02em] -rotate-[1.5deg] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#1B3BFF] ${
                    active
                      ? 'bg-[#CBFF38] text-[#141414] -translate-x-2 rotate-0 shadow-[6px_6px_0_#141414]'
                      : 'bg-[#F8F5EE] text-[#141414] shadow-[4px_4px_0_#141414] hover:bg-[#CBFF38] hover:-translate-x-2 hover:rotate-0'
                  }`}
                >
                  <span className="font-mono text-xs font-extrabold tracking-[0.12em] text-[#1B3BFF]">
                    0{idx + 1}
                  </span>
                  <span className="whitespace-nowrap">{spot.label}</span>
                  <ArrowUpRight className="w-5 h-5 stroke-[2.7] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => (onExploreWork ? onExploreWork() : document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }))}
              className="mt-2 inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[#141414] underline decoration-[#FF2090] decoration-2 underline-offset-4 hover:text-[#1B3BFF] transition-colors"
            >
              SEE CONCEPT LAB ↓
            </button>
          </div>

          {/* ==================== BOTTOM 4-FRAME ORIGINAL ARTWORK STRIP ==================== */}
          <div className="absolute inset-x-0 bottom-0 z-[16] bg-[#141414] pt-2.5 pb-2">
            <svg
              viewBox="0 0 1440 16"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-0 w-full h-3.5 fill-[#141414]"
            >
              <path d="M0,16 L1440,16 L1440,5 L1330,11 L1220,3 L1110,12 L1005,4 L890,10 L785,2 L670,11 L550,3 L440,12 L330,4 L210,11 L110,3 L0,9 Z" />
            </svg>

            <div className="mx-auto grid max-w-[1380px] grid-cols-4 gap-3 px-4 sm:px-6 lg:px-8">
              {HERO_ORIGINAL_STRIP.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative h-[74px] lg:h-[82px] overflow-hidden border border-white/25 bg-[#1D1D1D] text-left focus-visible:outline-2 focus-visible:outline-[#CBFF38]"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-108"
                  />
                  <span className="absolute bottom-1.5 left-1.5 bg-[#141414]/90 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#CBFF38]">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE CLEAN STACKED ZINE POSTER HERO (< 768px) ==================== */}
      <div
        data-testid="anti-agency-mobile-hero"
        className="md:hidden relative z-10 w-full overflow-hidden bg-[#F3EFE6]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 anti-newsprint-filter" />
        <div className="relative px-4 pt-4 pb-6">
          <NewsletterMasthead compact />

          {/* Origin Stamp */}
          <div className="mt-4 inline-flex items-center gap-2 border-2 border-[#141414] bg-[#F8F5EE] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#141414] shadow-[2px_2px_0_#141414]">
            <span>SOFIA, EU</span>
            <span aria-hidden="true">/</span>
            <span className="text-[#1B3BFF]">CREATIVE LAB</span>
          </div>

          {/* Headline */}
          <div className="mt-3 select-none">
            <div className="hero-aa-word flex items-center gap-2 -rotate-[2deg]">
              <span className="font-display text-[clamp(3.8rem,17vw,5.4rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                THE
              </span>
              <DoodleCrown color="#141414" className="w-12 h-9 -translate-y-1" />
            </div>
            <div className="hero-aa-word relative my-1 inline-block -rotate-[2deg]">
              <HotPinkBrushStroke className="pointer-events-none absolute -inset-x-4 -inset-y-1.5 z-0 h-[116%] w-[124%]" />
              <span className="relative z-10 font-display text-[clamp(4rem,18vw,5.6rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                ANTI-
              </span>
            </div>
            <div className="hero-aa-word -rotate-[2deg] font-display text-[clamp(3.8rem,17vw,5.4rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
              AGENCY.
            </div>
          </div>

          {/* Crisp, readable subline on mobile */}
          <p className="mt-4 max-w-[340px] font-sans text-[15px] font-bold leading-[1.4] text-[#141414]">
            A creative studio for brands that refuse to play by the rules. Reels, social content, creative direction, and bold web sprints.
          </p>
          <div className="mt-1.5 w-36">
            <BrushUnderline color="#CBFF38" className="w-full h-3" />
          </div>

          {/* Focal Visual Anchor (Cleanly framed, zero text collisions) */}
          <div className="relative mt-5 flex justify-center overflow-hidden border-2 border-[#141414] bg-[#F8F5EE] pt-4 shadow-[5px_5px_0_#141414]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-2 z-0 flex justify-center">
              <CobaltPaintBackdrop className="w-[92%] max-w-[360px] h-auto" />
            </div>
            <div className="relative z-10 w-[72%] max-w-[280px]">
              <CutoutImage
                src={ANTI_AGENCY_CUTOUTS.model}
                alt="Editorial model wearing neon acid-lime rectangular sunglasses and cow-print hoodie"
                mode="chroma"
                tolerance={72}
                maxProcessingSize={620}
                className="w-full h-auto drop-shadow-[0_12px_20px_rgba(20,20,20,0.34)]"
              />
            </div>
          </div>

          {/* Clean 2x2 Readable Service Stickers */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {HERO_SERVICE_HOTSPOTS.map((spot, idx) => (
              <button
                key={spot.id}
                type="button"
                onClick={() => onSelectServiceTitle(spot.serviceTitle)}
                aria-label={`Inquire about ${spot.label}`}
                className="flex min-h-[48px] items-center justify-between gap-1.5 border-2 border-[#141414] bg-[#F8F5EE] px-3 py-2 text-left font-display text-[17px] font-black uppercase leading-tight text-[#141414] shadow-[3px_3px_0_#141414] active:bg-[#CBFF38] focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
              >
                <span className="flex flex-col">
                  <span className="font-mono text-[9px] font-extrabold tracking-[0.12em] text-[#1B3BFF]">
                    0{idx + 1}
                  </span>
                  <span>{spot.label}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.7] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* 3-Frame Original Gen Z Artwork Strip */}
        <div className="bg-[#141414] px-3 py-2.5">
          <div className="grid grid-cols-3 gap-2">
            {HERO_ORIGINAL_STRIP.slice(0, 3).map((item) => (
              <div key={item.id} className="relative h-20 overflow-hidden border border-white/25 bg-[#1D1D1D]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <span className="absolute bottom-1 left-1 bg-[#141414]/90 px-1.5 py-0.5 font-mono text-[8px] font-extrabold uppercase tracking-[0.08em] text-[#CBFF38]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Primary CTA Bar */}
        <div className="bg-[#FF2090] px-4 py-4 border-t-2 border-[#141414]">
          <div className="border-[3px] border-[#141414] bg-[#CBFF38] shadow-[4px_4px_0_#141414]">
            <button
              type="button"
              onClick={() => (onOpenContact ? onOpenContact() : onSelectServiceTitle('BRAND STRATEGY'))}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 pt-2 pb-0.5 text-[#141414] active:bg-[#d8ff66] transition-colors focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
            >
              <span className="font-display text-[28px] font-black italic uppercase leading-none tracking-[0.02em]">
                LET&apos;S TALK
              </span>
              <ArrowUpRight className="w-5 h-5 stroke-[2.8]" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (onExploreWork) {
                  onExploreWork();
                } else {
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex min-h-[30px] w-full items-center justify-center gap-1 pb-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#141414]/85 active:text-[#1B3BFF]"
            >
              <span>SEE CONCEPT LAB ↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
