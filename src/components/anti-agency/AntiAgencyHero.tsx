import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import {
  ANTI_AGENCY_CUTOUTS,
  HERO_SERVICE_HOTSPOTS,
} from '../../data/antiAgencyData';
import { BG_SERVICE_LABELS, UI_COPY, useLang } from '../../i18n/translations';
import { CutoutImage } from '../CutoutImage';
import { BrushUnderline, DoodleCrown, FloatingObject } from '../FloatingObject';
import {
  BarcodeEstStamp,
  CheckerboardCorner,
  CobaltPaintBackdrop,
  DrippingLimeSmiley,
  FilmstripBrutalistArch,
  FilmstripSkyClouds,
  HotPinkBrushStroke,
  NeonLimeFlame,
  SilverDuctTape,
  WhitePaintAsterisk,
  WireframeGlobe,
} from './AntiAgencyHeroArt';

interface AntiAgencyHeroProps {
  onSelectServiceTitle: (serviceTitle: string) => void;
  onOpenContact?: () => void;
  onExploreWork?: () => void;
}

export function AntiAgencyHero({
  onSelectServiceTitle,
  onOpenContact,
  onExploreWork,
}: AntiAgencyHeroProps) {
  const { lang } = useLang();
  const t = UI_COPY[lang].hero;
  const navT = UI_COPY[lang].nav;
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
        rotate: -4,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'y,rotate',
      });

      gsap.from('.hero-aa-strip', {
        x: 34,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'x',
      });

      gsap.from('.hero-aa-cutout', {
        y: 22,
        scale: 0.96,
        duration: 0.68,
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
      x: Number((nx * 24).toFixed(2)),
      y: Number((ny * 16).toFixed(2)),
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

      {/* ==================== DESKTOP / TABLET FULL-BLEED ANIMATED CUTOUT HERO ==================== */}
      <div className="hidden md:block relative z-10 w-full">
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-testid="anti-agency-animated-hero"
          className="relative mx-auto w-full max-w-[1600px] h-[660px] lg:h-[745px] xl:h-[780px] overflow-hidden bg-[#F3EFE6]"
        >
          {/* Printed newsletter halftone & paper-fold overlay across desktop canvas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] anti-newsprint-filter"
          />

          {/* Torn black zine scrap — Bottom Left behind globe & barcode */}
          <svg
            viewBox="0 0 210 210"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-[2] w-44 h-44 fill-[#141414]"
          >
            <path d="M0 24 L28 46 L54 106 L102 138 L168 176 L202 210 L0 210 Z" />
          </svg>

          {/* Top-Right Checkerboard Flag Peeking Behind David Bust */}
          <div
            className="pointer-events-none absolute right-0 top-0 z-[2] w-28 lg:w-36"
            style={layerTransform(-0.2)}
          >
            <CheckerboardCorner className="w-full h-auto" />
          </div>

          {/* Animated Electric Cobalt Blue Paint Splatter Behind Center Model */}
          <div
            className="pointer-events-none absolute left-[28%] lg:left-[30%] top-[0%] z-[4] w-[52%] lg:w-[49%]"
            style={layerTransform(-0.35)}
          >
            <CobaltPaintBackdrop className="anti-paint-breathe w-full h-auto drop-shadow-[0_6px_14px_rgba(27,59,255,0.22)]" />
          </div>

          {/* Spinning Hand-Drawn White Asterisk Inside Cobalt Paint */}
          <div
            className="pointer-events-none absolute left-[33.5%] lg:left-[35%] top-[8.5%] z-[6] w-16 lg:w-20"
            style={layerTransform(0.55)}
          >
            <FloatingObject duration={6.4} yRange={6} rotateRange={14}>
              <WhitePaintAsterisk className="w-full h-auto" />
            </FloatingObject>
          </div>

          {/* ==================== TOP-RIGHT CUTOUT: DAVID MARBLE BUST + DRIPPING PINK SLASH ==================== */}
          <div
            className="hero-aa-cutout pointer-events-none absolute right-[0.5%] lg:right-[1%] -top-[6%] z-[10] w-[32%] lg:w-[30.5%] max-w-[460px]"
            style={layerTransform(-0.75)}
          >
            {/* Raw torn black halftone scrap behind David's shoulder */}
            <div
              aria-hidden="true"
              className="absolute right-[-4%] bottom-[-18%] h-[48%] w-[84%] -rotate-6 bg-[#141414]/95"
              style={{
                clipPath:
                  'polygon(10% 8%, 98% 0%, 100% 90%, 82% 100%, 2% 94%, 0% 38%)',
              }}
            />
            <FloatingObject duration={5.8} yRange={8} rotateRange={2} scaleRange={0.015}>
              <CutoutImage
                src={ANTI_AGENCY_CUTOUTS.davidBust}
                alt="Classical marble bust of David with dripping hot-pink acrylic paint slash across the eyes"
                mode="chroma"
                tolerance={74}
                maxProcessingSize={820}
                className="relative z-10 w-full h-auto drop-shadow-[0_14px_24px_rgba(20,20,20,0.34)]"
              />
            </FloatingObject>
          </div>

          {/* ==================== CENTER HERO CUTOUT: EDITORIAL MODEL IN LIME GLASSES ==================== */}
          <div
            data-cursor="LOOK"
            className="hero-aa-cutout absolute left-[26%] lg:left-[28%] bottom-[58px] lg:bottom-[68px] z-[14] w-[46%] lg:w-[43.5%] max-w-[630px] pointer-events-none"
            style={layerTransform(0.65)}
          >
            <FloatingObject duration={6.6} yRange={5} rotateRange={1} scaleRange={0.012}>
              <CutoutImage
                src={ANTI_AGENCY_CUTOUTS.model}
                alt="Editorial model wearing neon acid-lime rectangular sunglasses, cow-print hoodie, and yellow smiley sticker on tongue"
                mode="chroma"
                tolerance={72}
                maxProcessingSize={900}
                className="w-full h-auto drop-shadow-[0_18px_30px_rgba(20,20,20,0.36)]"
              />
            </FloatingObject>
          </div>

          {/* ==================== LEFT COLUMN: LIVE ANIMATED ANTI-AGENCY TYPOGRAPHY & STAMPS ==================== */}
          <div
            className="absolute left-[2.2%] lg:left-[2.8%] top-[2.5%] z-[18] w-[36%]"
            style={layerTransform(0.3)}
          >
            <h1 className="select-none">
              {/* Row 1: THE + Animated Hand-Drawn Crown */}
              <span className="hero-aa-word flex items-center gap-2 lg:gap-3 -rotate-[3deg]">
                <span className="font-display text-[clamp(5.2rem,9.8vw,9.4rem)] font-black uppercase leading-[0.78] tracking-[-0.03em] text-[#141414]">
                  {t.line1}
                </span>
                <FloatingObject
                  duration={4.6}
                  yRange={7}
                  rotateRange={7}
                  className="-translate-y-2 lg:-translate-y-3"
                >
                  <DoodleCrown color="#141414" className="w-18 h-14 lg:w-28 lg:h-20" />
                </FloatingObject>
              </span>

              {/* Row 2: ANTI- on Vivid Wide Hot-Pink Brushstroke */}
              <span className="hero-aa-word relative my-1.5 inline-block -rotate-[3deg]">
                <HotPinkBrushStroke className="pointer-events-none absolute -inset-x-6 -inset-y-2 z-0 h-[116%] w-[128%]" />
                <span className="relative z-10 font-display text-[clamp(5.4rem,10vw,9.6rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                  {t.line2}
                </span>
              </span>

              {/* Row 3: AGENCY. */}
              <span className="hero-aa-word block -rotate-[3deg] font-display text-[clamp(5.2rem,9.8vw,9.4rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                {t.line3}
              </span>
            </h1>

            {/* Typewriter Subcopy + Acid-Lime Highlighter Underline */}
            <div className="hero-aa-word mt-4 lg:mt-5 ml-[5%] lg:ml-[8%] max-w-[255px]">
              <p className="font-mono text-[12px] lg:text-[14px] font-bold uppercase leading-[1.36] tracking-[0.04em] text-[#141414]">
                {t.subline}
              </p>
              <div className="mt-1 w-44 lg:w-52">
                <BrushUnderline color="#CBFF38" className="w-full h-3.5" />
              </div>
            </div>
          </div>

          {/* Wireframe Spinning Globe Stamp (Bottom-Left) */}
          <div
            className="pointer-events-none absolute left-[4.8%] bottom-[106px] lg:bottom-[118px] z-[18] w-16 h-16 lg:w-[78px] lg:h-[78px]"
            style={layerTransform(0.45)}
          >
            <FloatingObject duration={7.2} yRange={5} rotateRange={10}>
              <WireframeGlobe className="w-full h-full" />
            </FloatingObject>
          </div>

          {/* ==================== RIGHT COLUMN: GENUINE TORN-PAPER STRIPS + DRIPPING SMILEY + PINK CRT TV ==================== */}

          {/* 4 Genuine Torn-Paper Service Strips (NO heavy rectangular borders — pure ripped paper matching reference!) */}
          <div
            className="absolute right-[0.8%] lg:right-[1.4%] top-[33%] lg:top-[32%] z-[24] flex flex-col items-end gap-2 lg:gap-2.5"
            style={layerTransform(0.5)}
          >
            {HERO_SERVICE_HOTSPOTS.map((spot) => {
              const active = hoveredService === spot.id;
              const displayLabel = lang === 'bg' ? BG_SERVICE_LABELS[spot.id] ?? spot.label : spot.label;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectServiceTitle(spot.serviceTitle)}
                  onMouseEnter={() => setHoveredService(spot.id)}
                  onMouseLeave={() => setHoveredService(null)}
                  onFocus={() => setHoveredService(spot.id)}
                  onBlur={() => setHoveredService(null)}
                  data-cursor="INQUIRE"
                  aria-label={`Inquire about ${displayLabel}`}
                  className={`hero-aa-strip group flex items-center gap-2 px-4 py-1.5 lg:px-5 lg:py-2 font-display text-xl lg:text-[26px] font-black uppercase leading-none tracking-[0.02em] -rotate-[5deg] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-[#1B3BFF] ${
                    active
                      ? 'bg-[#CBFF38] text-[#141414] -translate-x-3 drop-shadow-[4px_5px_0_rgba(20,20,20,0.85)]'
                      : 'bg-[#F6F2E9] text-[#141414] drop-shadow-[0_4px_6px_rgba(0,0,0,0.34)] hover:bg-[#CBFF38] hover:-translate-x-2.5'
                  }`}
                  style={{
                    clipPath:
                      'polygon(2% 6%, 98% 0%, 100% 34%, 97% 66%, 99% 96%, 1% 100%, 0% 62%, 2% 28%)',
                  }}
                >
                  <span className="whitespace-nowrap">{displayLabel}</span>
                  <ArrowUpRight className="w-4 h-4 lg:w-5 lg:h-5 stroke-[2.7] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              );
            })}
          </div>

          {/* Animated Dripping Acid-Lime Spray-Paint Smiley */}
          <div
            className="pointer-events-none absolute right-[23.5%] lg:right-[24.8%] bottom-[154px] lg:bottom-[178px] z-[22] w-26 lg:w-[126px]"
            style={layerTransform(0.9)}
          >
            <FloatingObject duration={5.0} yRange={9} rotateRange={5} scaleRange={0.03}>
              <DrippingLimeSmiley className="w-full h-auto drop-shadow-[0_6px_12px_rgba(20,20,20,0.45)]" />
            </FloatingObject>
          </div>

          {/* Lower-Right Cutout Retro Hot-Pink CRT TV + Flickering Lime Flame + Silver Duct Tape */}
          <div
            className="hero-aa-cutout pointer-events-none absolute right-[1.2%] lg:right-[1.8%] bottom-[44px] lg:bottom-[52px] z-[20] w-[26.5%] lg:w-[25.5%] max-w-[375px] rotate-[6deg]"
            style={layerTransform(1.0)}
          >
            <FloatingObject duration={6.1} yRange={7} rotateRange={2.2} scaleRange={0.02}>
              <div className="relative">
                <CutoutImage
                  src={ANTI_AGENCY_CUTOUTS.pinkTv}
                  alt="Retro 1980s hot-pink CRT television displaying analog static snow"
                  mode="chroma"
                  tolerance={76}
                  maxProcessingSize={760}
                  className="w-full h-auto drop-shadow-[0_14px_24px_rgba(20,20,20,0.42)]"
                />

                {/* Animated CRT Scanline Sheen & Glowing Acid-Lime Flame inside the TV Screen */}
                <div
                  aria-hidden="true"
                  className="anti-crt-scanlines absolute left-[18%] top-[28%] flex h-[43%] w-[36%] items-center justify-center overflow-hidden rounded-[12px]"
                >
                  <NeonLimeFlame className="anti-flame-flicker w-[64%] h-auto drop-shadow-[0_0_10px_rgba(203,255,56,0.9)]" />
                </div>
              </div>
            </FloatingObject>
          </div>

          {/* ==================== BOTTOM FLUSH 6-FRAME CONTACT-SHEET FILMSTRIP ==================== */}
          <div className="absolute inset-x-0 bottom-0 z-[16] bg-[#141414] pt-2 pb-1.5">
            {/* Torn-paper horizontal edge seam */}
            <svg
              viewBox="0 0 1440 16"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 left-0 w-full h-3.5 fill-[#141414]"
            >
              <path d="M0,16 L1440,16 L1440,5 L1330,11 L1220,3 L1110,12 L1005,4 L890,10 L785,2 L670,11 L550,3 L440,12 L330,4 L210,11 L110,3 L0,9 Z" />
            </svg>

            <div className="mx-auto grid grid-cols-6 gap-2 px-[11.5%] pr-[12.5%]">
              {/* Frame 1: Macro B&W Eye */}
              <div className="group h-15 lg:h-[70px] overflow-hidden border border-white/25 bg-[#141414]">
                <img
                  src={ANTI_AGENCY_CUTOUTS.stripEye}
                  alt="Black and white 35mm macro eye photograph"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Frame 2: Chrome Balloon Dog on Hot Pink */}
              <div className="group h-15 lg:h-[70px] overflow-hidden border border-white/25 bg-[#FF2090]">
                <img
                  src={ANTI_AGENCY_CUTOUTS.stripBalloon}
                  alt="Liquid chrome balloon dog on hot pink backdrop"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* Frame 3: Speeding B&W Subway (scaled cleanly past sprocket holes) */}
              <div className="group h-15 lg:h-[70px] overflow-hidden border border-white/25 bg-[#141414]">
                <img
                  src={ANTI_AGENCY_CUTOUTS.stripSubway}
                  alt="Motion-blurred black and white underground subway train"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover scale-[1.35] transition-transform duration-300 group-hover:scale-[1.48]"
                />
              </div>

              {/* Frame 4: Acid-Lime Lightning Bolt */}
              <div className="group flex h-15 lg:h-[70px] items-center justify-center overflow-hidden border border-white/25 bg-[#CBFF38]">
                <svg
                  viewBox="0 0 60 60"
                  aria-hidden="true"
                  className="h-11 w-11 fill-[#141414] transition-transform duration-200 group-hover:scale-115 group-hover:-rotate-6"
                >
                  <path d="M35 4 L12 33 H28 L22 56 L48 25 H32 Z" />
                </svg>
              </div>

              {/* Frame 5: Vivid Cobalt Sky & Fluffy Clouds */}
              <div className="group h-15 lg:h-[70px] overflow-hidden border border-white/25 bg-[#1B4DFF]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                  <FilmstripSkyClouds />
                </div>
              </div>

              {/* Frame 6: Brutalist B&W Concrete Architecture */}
              <div className="group h-15 lg:h-[70px] overflow-hidden border border-white/25 bg-[#D9D6CE]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                  <FilmstripBrutalistArch />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom-Left Tilted Barcode Ticket Overlapping Filmstrip */}
          <div
            className="pointer-events-none absolute left-[1.8%] bottom-[8px] z-[26] -rotate-6"
            style={layerTransform(0.35)}
          >
            <BarcodeEstStamp />
          </div>

          {/* Bottom-Right Torn Paper Corner Note: IDEAS / BRANDS / CULTURE / CHAOS */}
          <div
            className="pointer-events-none absolute right-[-4px] bottom-[-4px] z-[26] -rotate-6 bg-[#F3EFE6] px-5 py-3 drop-shadow-[-4px_-3px_8px_rgba(0,0,0,0.3)]"
            style={{
              ...layerTransform(0.4),
              clipPath: 'polygon(10% 0%, 100% 6%, 100% 100%, 0% 100%, 3% 26%)',
            }}
          >
            <p className="font-display text-xl lg:text-2xl font-black italic uppercase leading-[0.88] tracking-[0.02em] text-[#141414]">
              {t.corner[0]}
              <br />
              {t.corner[1]}
              <br />
              {t.corner[2]}
              <br />
              {t.corner[3]}
            </p>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE FULL-BLEED LAYERED CUTOUT POSTER HERO (< 768px) ==================== */}
      <div
        data-testid="anti-agency-mobile-hero"
        className="md:hidden relative z-10 w-full overflow-hidden bg-[#F3EFE6]"
      >
        {/* Unified Vertical Zine Poster Canvas (fits full poster + bottom CTA above the fold on 390x844) */}
        <div className="relative mx-auto w-full h-[575px] sm:h-[710px] overflow-hidden bg-[#F3EFE6]">
          {/* Printed newsletter / broadsheet halftone, paper fiber & fold-crease filter over cream background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] anti-newsprint-filter"
          />

          {/* LAYER 1A: Top-Right Crisp Fine-Grid Torn Diagonal Checkerboard */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[5%] top-0 z-[3] w-[50%] h-[205px] sm:h-[250px]"
            style={{
              backgroundColor: '#F3EFE6',
              backgroundImage:
                'repeating-conic-gradient(#141414 0% 25%, #F3EFE6 0% 50%)',
              backgroundSize: '34px 34px',
              clipPath:
                'polygon(2% 0%, 100% 0%, 92% 48%, 74% 82%, 52% 100%, 42% 84%, 38% 54%, 20% 28%)',
            }}
          />

          {/* LAYER 1B: Right-Edge Bleeding Electric Cobalt Rip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 z-[4] w-[30%] h-[82%] bg-[#1B3BFF]"
            style={{
              clipPath:
                'polygon(66% 0%, 100% 0%, 100% 100%, 8% 100%, 24% 72%, 6% 46%, 44% 24%)',
            }}
          />

          {/* LAYER 1C: Mid-Left Electric Cobalt Paint Splash Behind Model */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[-6%] top-[43%] z-[5] w-[86%]"
          >
            <CobaltPaintBackdrop className="anti-paint-breathe w-full h-auto drop-shadow-[0_6px_12px_rgba(27,59,255,0.22)]" />
          </div>

          {/* LAYER 1D: Lower-Left Torn Black Halftone Scrap */}
          <svg
            viewBox="0 0 180 180"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-[6] w-32 h-32 fill-[#141414]"
          >
            <path d="M0 18 L30 48 L52 94 L98 130 L152 180 L0 180 Z" />
          </svg>

          {/* LAYER 1E: Spinning White Hand-Drawn Asterisk on Left Cobalt Patch */}
          <div className="pointer-events-none absolute left-[3.5%] top-[58%] z-[8] w-10 sm:w-12">
            <FloatingObject duration={6.2} yRange={5} rotateRange={14}>
              <WhitePaintAsterisk className="w-full h-auto" />
            </FloatingObject>
          </div>

          {/* LAYER 2A: Top-Left Monumental Slanted Headline + Crown + Hot-Pink Brush */}
          <div className="absolute left-[3.5%] top-[12px] sm:top-[18px] z-[16] w-[66%]">
            <div className="select-none">
              <div className="hero-aa-word flex items-center gap-1.5 -rotate-[4deg]">
                <span className="font-display text-[clamp(4.05rem,18.2vw,5.8rem)] font-black uppercase leading-[0.78] tracking-[-0.03em] text-[#141414]">
                  {t.line1}
                </span>
                <FloatingObject duration={4.5} yRange={5} rotateRange={6} className="-translate-y-1.5">
                  <DoodleCrown color="#141414" className="w-13 h-10 sm:w-16 sm:h-12" />
                </FloatingObject>
              </div>

              <div className="hero-aa-word relative my-0.5 inline-block -rotate-[4deg]">
                <HotPinkBrushStroke className="pointer-events-none absolute -inset-x-5 -inset-y-1.5 z-0 h-[116%] w-[130%]" />
                <span className="relative z-10 font-display text-[clamp(4.2rem,19vw,6rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                  {t.line2}
                </span>
              </div>

              <div className="hero-aa-word -rotate-[4deg] font-display text-[clamp(4.05rem,18.2vw,5.8rem)] font-black uppercase leading-[0.80] tracking-[-0.03em] text-[#141414]">
                {t.line3}
              </div>
            </div>

            {/* Typewriter Tagline + Acid-Lime Highlighter Underline */}
            <div className="hero-aa-word mt-2 ml-1 max-w-[225px] sm:max-w-[270px] -rotate-[3deg]">
              <p className="font-mono text-[10px] sm:text-[12px] font-extrabold uppercase leading-[1.3] tracking-[0.03em] text-[#141414]">
                {t.subline}
              </p>
              <div className="mt-0.5 ml-auto w-26 sm:w-32">
                <BrushUnderline color="#CBFF38" className="w-full h-2.5" />
              </div>
            </div>
          </div>

          {/* LAYER 2B: Top-Right Cutout David Bust with Dripping Hot-Pink Slash (replacing globes) */}
          <div className="hero-aa-cutout pointer-events-none absolute right-[-6%] top-[6.5%] sm:top-[7%] z-[13] w-[52%] sm:w-[46%] max-w-[260px]">
            <FloatingObject duration={5.8} yRange={6} rotateRange={2} scaleRange={0.014}>
              <CutoutImage
                src={ANTI_AGENCY_CUTOUTS.davidBust}
                alt="Classical marble bust of David with dripping hot-pink acrylic paint slash across the eyes"
                mode="chroma"
                tolerance={74}
                maxProcessingSize={560}
                className="w-full h-auto drop-shadow-[0_14px_22px_rgba(20,20,20,0.36)]"
              />
            </FloatingObject>
          </div>

          {/* LAYER 2C: Silver Duct Tape & EST. 2024 Barcode Stamp Bridging David & Service Strips */}
          <SilverDuctTape className="absolute right-[-3%] top-[39%] z-[14] h-5 w-16 rotate-[18deg]" />
          <div className="pointer-events-none absolute right-[4%] top-[41.5%] z-[15] -rotate-[4deg] scale-[0.68] sm:scale-[0.8] origin-top-right">
            <BarcodeEstStamp />
          </div>

          {/* LAYER 3B: Center-Left Foreground Cutout Editorial Model in Lime Sunglasses */}
          <div className="hero-aa-cutout pointer-events-none absolute left-[-4%] bottom-0 z-[18] w-[73%] sm:w-[68%] max-w-[360px]">
            <FloatingObject duration={6.4} yRange={4} rotateRange={1} scaleRange={0.01}>
              <CutoutImage
                src={ANTI_AGENCY_CUTOUTS.model}
                alt="Editorial model wearing neon acid-lime rectangular sunglasses, cow-print hoodie, and yellow smiley sticker on tongue"
                mode="chroma"
                tolerance={72}
                maxProcessingSize={660}
                className="w-full h-auto drop-shadow-[0_14px_24px_rgba(20,20,20,0.38)]"
              />
            </FloatingObject>
          </div>

          {/* LAYER 4A: 4 Interactive Torn-Paper Service Strips Layered on Right Side */}
          <div className="absolute right-[1.5%] top-[51.5%] sm:top-[53.5%] z-[24] flex flex-col items-end gap-1">
            {HERO_SERVICE_HOTSPOTS.map((spot) => {
              const displayLabel = lang === 'bg' ? BG_SERVICE_LABELS[spot.id] ?? spot.label : spot.label;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectServiceTitle(spot.serviceTitle)}
                  aria-label={`Inquire about ${displayLabel}`}
                  className="hero-aa-strip group flex min-h-[30px] items-center gap-1 bg-[#F6F2E9] px-2.5 py-1 sm:px-3.5 sm:py-1.5 font-display text-[14px] sm:text-[18px] font-black uppercase leading-none tracking-[0.02em] text-[#141414] -rotate-[4.5deg] drop-shadow-[0_3px_5px_rgba(0,0,0,0.38)] active:bg-[#CBFF38] hover:bg-[#CBFF38] transition-colors focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
                  style={{
                    clipPath:
                      'polygon(2% 6%, 98% 0%, 100% 34%, 97% 66%, 99% 96%, 1% 100%, 0% 62%, 2% 28%)',
                  }}
                >
                  <span className="whitespace-nowrap">{displayLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.7] shrink-0" />
                </button>
              );
            })}
          </div>

          {/* LAYER 4B: Animated Dripping Acid-Lime Spray Smiley Tucked Cleanly Between Model & Pink CRT TV */}
          <div className="pointer-events-none absolute right-[33%] bottom-[82px] sm:bottom-[104px] z-[25] w-[50px] sm:w-[66px]">
            <FloatingObject duration={5.0} yRange={5} rotateRange={5} scaleRange={0.025}>
              <DrippingLimeSmiley className="w-full h-auto drop-shadow-[0_5px_10px_rgba(20,20,20,0.45)]" />
            </FloatingObject>
          </div>

          {/* LAYER 4C: Lower-Right Cutout Retro Hot-Pink CRT TV + Flickering Lime Flame + Silver Duct Tape */}
          <div className="hero-aa-cutout pointer-events-none absolute right-[-2%] bottom-[6px] z-[23] w-[39%] sm:w-[36%] max-w-[195px] rotate-[7deg]">
            <FloatingObject duration={6.0} yRange={5} rotateRange={2} scaleRange={0.015}>
              <div className="relative">
                <CutoutImage
                  src={ANTI_AGENCY_CUTOUTS.pinkTv}
                  alt="Retro 1980s hot-pink CRT television displaying analog static snow"
                  mode="chroma"
                  tolerance={76}
                  maxProcessingSize={500}
                  className="w-full h-auto drop-shadow-[0_12px_20px_rgba(20,20,20,0.42)]"
                />
                <div
                  aria-hidden="true"
                  className="anti-crt-scanlines absolute left-[18%] top-[28%] flex h-[43%] w-[36%] items-center justify-center overflow-hidden rounded-[8px]"
                >
                  <NeonLimeFlame className="anti-flame-flicker w-[65%] h-auto drop-shadow-[0_0_8px_rgba(203,255,56,0.9)]" />
                </div>
              </div>
            </FloatingObject>
          </div>

          {/* LAYER 4D: Lower-Left Clickable Torn-Paper Mini Nav Strip */}
          <nav
            aria-label="Quick section jump"
            className="absolute left-[2.5%] bottom-[8px] z-[26] flex items-center gap-1.5 bg-[#F6F2E9]/95 px-2.5 py-1 shadow-[0_4px_10px_rgba(0,0,0,0.28)]"
            style={{
              clipPath: 'polygon(1% 6%, 99% 0%, 100% 94%, 0% 100%)',
            }}
          >
            {([
              { key: 'WORK', href: '#work' },
              { key: 'SERVICES', href: '#services' },
              { key: 'ABOUT', href: '#manifesto' },
              { key: 'CONTACT', href: '#contact' },
            ] as const).map((item, idx) => (
              <span key={item.key} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[8px] font-black text-[#141414]/60">
                    /
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (item.key === 'CONTACT' && onOpenContact) {
                      onOpenContact();
                      return;
                    }
                    document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="font-mono text-[9px] font-extrabold uppercase tracking-[0.06em] text-[#141414] active:text-[#FF2090]"
                >
                  {navT[item.key]}
                </button>
              </span>
            ))}
          </nav>
        </div>

        {/* LAYER 5: Flush 6-Frame Contact-Sheet Filmstrip + Corner Note */}
        <div className="relative z-[28] bg-[#141414] px-1.5 py-1.5">
          <div className="grid grid-cols-6 gap-1">
            <div className="h-11 sm:h-14 overflow-hidden border border-white/25 bg-[#141414]">
              <img
                src={ANTI_AGENCY_CUTOUTS.stripEye}
                alt="Black and white 35mm macro eye photograph"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-11 sm:h-14 overflow-hidden border border-white/25 bg-[#FF2090]">
              <img
                src={ANTI_AGENCY_CUTOUTS.stripBalloon}
                alt="Chrome balloon dog on hot pink backdrop"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="h-11 sm:h-14 overflow-hidden border border-white/25 bg-[#141414]">
              <img
                src={ANTI_AGENCY_CUTOUTS.stripSubway}
                alt="Motion-blurred black and white subway train"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover scale-[1.35]"
              />
            </div>
            <div className="flex h-11 sm:h-14 items-center justify-center overflow-hidden border border-white/25 bg-[#CBFF38]">
              <svg viewBox="0 0 60 60" aria-hidden="true" className="h-7 w-7 fill-[#141414]">
                <path d="M35 4 L12 33 H28 L22 56 L48 25 H32 Z" />
              </svg>
            </div>
            <div className="h-11 sm:h-14 overflow-hidden border border-white/25 bg-[#1B4DFF]">
              <FilmstripSkyClouds />
            </div>
            <div className="h-11 sm:h-14 overflow-hidden border border-white/25 bg-[#D9D6CE]">
              <FilmstripBrutalistArch />
            </div>
          </div>

          {/* Bottom-Right Torn Paper Corner Note overlapping filmstrip + hot-pink band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 -bottom-5 z-[30] -rotate-[5deg] bg-[#F3EFE6] px-2.5 py-1 drop-shadow-[-3px_-2px_6px_rgba(0,0,0,0.3)]"
            style={{
              clipPath: 'polygon(8% 0%, 100% 4%, 100% 100%, 0% 96%, 3% 24%)',
            }}
          >
            <p className="font-display text-[12px] font-black italic uppercase leading-[0.9] tracking-[0.02em] text-[#141414]">
              {t.corner[0]}
              <br />
              {t.corner[1]}
              <br />
              {t.corner[2]}
              <br />
              {t.corner[3]}
            </p>
            <svg viewBox="0 0 64 12" className="mt-0.5 w-11 h-2.5" fill="none">
              <path
                d="M2 8 C20 5 40 4 60 5 M52 1 L61 5 L53 10"
                stroke="#FF2090"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* LAYER 6: Bottom Jagged Hot-Pink Band + Full-Width Acid-Lime CTA Bar */}
        <div className="relative z-[26] bg-[#FF2090] px-3.5 pt-3.5 pb-4">
          {/* Torn White/Cream Paper Rip Along Top of Pink Band */}
          <svg
            viewBox="0 0 400 12"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-0 w-full h-2.5 fill-[#F3EFE6]"
          >
            <path d="M0,12 L400,12 L400,4 L360,9 L310,2 L260,8 L210,1 L160,9 L110,2 L60,8 L20,3 L0,7 Z" />
          </svg>

          <div className="border-[3px] border-[#141414] bg-[#CBFF38] shadow-[4px_4px_0_#141414]">
            <button
              type="button"
              onClick={() => (onOpenContact ? onOpenContact() : onSelectServiceTitle('BRAND STRATEGY'))}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 pt-2 pb-0.5 text-[#141414] active:bg-[#d8ff66] transition-colors focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
            >
              <span className="font-display text-[28px] font-black italic uppercase leading-none tracking-[0.02em]">
                {navT.letsTalk}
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
              className="flex min-h-[26px] w-full items-center justify-center gap-1 pb-1.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#141414]/85 active:text-[#1B3BFF]"
            >
              <span>{t.exploreWork}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
