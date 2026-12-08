import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ANTI_AGENCY_CUTOUTS,
  ANTI_AGENCY_MANIFESTO,
} from '../../data/antiAgencyData';
import { CutoutImage } from '../CutoutImage';
import { BrushUnderline, DoodleCrown, FloatingObject } from '../FloatingObject';
import { MagneticButton } from '../MagneticButton';
import {
  CheckerboardCorner,
  CobaltPaintBackdrop,
  HotPinkBrushStroke,
  LimeBrushButtonBg,
  ManifestoBoltIcon,
  ManifestoFlameIcon,
  ManifestoFlaskIcon,
  ManifestoGlowSmiley,
  ManifestoPeopleIcon,
  PinkDrippingUnderline,
  PinkSprayX,
  SilverDuctTape,
  WhitePaintAsterisk,
} from './AntiAgencyHeroArt';

interface AntiAgencyManifestoProps {
  onExploreWork: () => void;
  onOpenFullManifesto: () => void;
}

const TOP_TICKER_ITEMS = [
  'THE ANTI-AGENCY',
  'KILL THE SAFE OPTION',
  'BRAND WORLDS',
  'CULTURE OVER CORPORATE',
  'MOTION IS THE LOGO',
] as const;

const SUB_TICKER_ITEMS = [
  'NO 120-SLIDE SYNERGY DECKS',
  'ZERO ACCOUNT LAYERS',
  'DIRECT TO DIRECTORS',
  'LONDON & BERLIN',
  'EST. 2024',
] as const;

const MANIFESTO_PILLARS = [
  {
    id: 'kill-safe',
    posterIndex: 0,
    label: 'NO CORPORATE BULLSHIT.',
    hasUnderline: true,
    icon: 'bolt',
  },
  {
    id: 'culture-native',
    posterIndex: 1,
    label: 'MORE CREATIVE EXPERIMENTS.',
    hasUnderline: false,
    icon: 'flask',
  },
  {
    id: 'motion-native',
    posterIndex: 2,
    label: 'REAL IMPACT OVER SAFE IDEAS.',
    hasUnderline: false,
    icon: 'flame',
  },
  {
    id: 'direct-craft',
    posterIndex: 3,
    label: 'PEOPLE, NOT PROCESSES.',
    hasUnderline: false,
    icon: 'people',
  },
] as const;

const POSTER_THEMES = [
  {
    bg: '#F3EFE6',
    ink: '#141414',
    stampBg: '#CBFF38',
    stampInk: '#141414',
    splashColor: '#1B3BFF',
    tilt: '-rotate-[2.5deg]',
  },
  {
    bg: '#FF2090',
    ink: '#141414',
    stampBg: '#141414',
    stampInk: '#CBFF38',
    splashColor: '#F3EFE6',
    tilt: 'rotate-[2.5deg]',
  },
  {
    bg: '#1B3BFF',
    ink: '#FFFFFF',
    stampBg: '#CBFF38',
    stampInk: '#141414',
    splashColor: '#FF2090',
    tilt: '-rotate-[1.8deg]',
  },
  {
    bg: '#CBFF38',
    ink: '#141414',
    stampBg: '#141414',
    stampInk: '#F3EFE6',
    splashColor: '#FF2090',
    tilt: 'rotate-[3deg]',
  },
] as const;

export function AntiAgencyManifesto({
  onExploreWork,
  onOpenFullManifesto,
}: AntiAgencyManifestoProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [activePosterIdx, setActivePosterIdx] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouse({
      x: Number((nx * 18).toFixed(2)),
      y: Number((ny * 12).toFixed(2)),
    });
  };

  const handleMouseLeave = () => setMouse({ x: 0, y: 0 });

  const layerTransform = (depth: number) => ({
    transform: `translate3d(${(mouse.x * depth).toFixed(1)}px, ${(mouse.y * depth).toFixed(1)}px, 0)`,
    transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
  });

  const handleJumpToPoster = (idx: number) => {
    setActivePosterIdx(idx);
    processRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handlePrevPoster = () => {
    setActivePosterIdx((prev) =>
      prev === 0 ? ANTI_AGENCY_MANIFESTO.length - 1 : prev - 1
    );
  };

  const handleNextPoster = () => {
    setActivePosterIdx((prev) => (prev + 1) % ANTI_AGENCY_MANIFESTO.length);
  };

  return (
    <section
      id="manifesto"
      aria-labelledby="anti-manifesto-heading"
      className="relative scroll-mt-20 bg-[#F3EFE6] text-[#141414] overflow-hidden"
    >
      {/* ==================== DUAL-RAIL PUNK-ZINE TICKER ==================== */}
      <div className="border-y-2 border-[#141414] bg-[#141414] text-[#F3EFE6] overflow-hidden">
        <div className="flex w-max animate-marquee py-3">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 pr-7" aria-hidden={dup === 1}>
              {TOP_TICKER_ITEMS.map((item, idx) => (
                <div key={`${dup}-${item}`} className="flex items-center gap-7">
                  <span
                    className={`font-display text-3xl sm:text-4xl font-black uppercase leading-none tracking-[0.02em] whitespace-nowrap ${
                      idx % 2 === 1 ? 'italic text-[#CBFF38]' : 'text-[#F3EFE6]'
                    }`}
                  >
                    {item}
                  </span>
                  <span className="font-mono text-sm font-black text-[#FF2090]" aria-hidden="true">
                    ✦
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-white/15 bg-[#1B3BFF] text-white overflow-hidden">
          <div className="flex w-max animate-marquee-reverse py-2">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
                {SUB_TICKER_ITEMS.map((item) => (
                  <div key={`${dup}-${item}`} className="flex items-center gap-6">
                    <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] whitespace-nowrap">
                      {item}
                    </span>
                    <span className="text-[#CBFF38]" aria-hidden="true">
                      /
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== PART A: THE ANTI-MANIFESTO ANIMATED COLLAGE SPREAD ==================== */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full bg-[#F3EFE6] pt-10 pb-0 md:pt-14 overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 z-[1] anti-newsprint-filter" aria-hidden="true" />

        {/* Top-Right Tilted Checkerboard Flag tucked cleanly at top seam above text */}
        <div
          className="pointer-events-none hidden md:block absolute right-[20%] lg:right-[23%] -top-10 z-[1] w-36 lg:w-44 h-28 overflow-hidden -rotate-[12deg] opacity-90"
          style={layerTransform(-0.25)}
        >
          <CheckerboardCorner className="w-full h-auto" />
        </div>

        {/* Floating Dripping Acid-Lime Glow Smiley — Upper Right (scaled cleanly for mobile too) */}
        <div
          className="pointer-events-none absolute right-[3%] top-[3%] md:right-[2.5%] md:top-[6%] z-[18] w-16 sm:w-20 md:w-24 lg:w-28"
          style={layerTransform(0.8)}
        >
          <FloatingObject duration={5.1} yRange={7} rotateRange={6} scaleRange={0.03}>
            <ManifestoGlowSmiley className="w-full h-auto drop-shadow-[0_6px_12px_rgba(20,20,20,0.2)]" />
          </FloatingObject>
        </div>

        {/* Right-edge Cobalt Paint Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-[-2%] bottom-[26%] z-[2] h-48 w-24 -rotate-6 bg-[#1B3BFF]"
          style={{
            clipPath: 'polygon(18% 0%, 100% 8%, 100% 94%, 0% 100%, 12% 48%)',
          }}
        />

        {/* Main 12-Column Animated Collage Composition */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* LEFT 4 COLS: ABOUT US Tape + THE ANTI-MANIFESTO. Headline */}
            <div className="relative z-20 lg:col-span-4" style={layerTransform(0.25)}>
              {/* Black Taped ABOUT US Stamp */}
              <div className="inline-block -rotate-3 bg-[#141414] px-3.5 py-1 font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F3EFE6] shadow-[3px_3px_0_rgba(20,20,20,0.25)]">
                ABOUT US
              </div>

              <h2 id="anti-manifesto-heading" className="mt-3 select-none">
                <span className="flex items-center gap-2 -rotate-[3.5deg]">
                  <span className="font-display text-[clamp(4.2rem,7.2vw,6.8rem)] font-black italic uppercase leading-[0.82] tracking-[-0.03em] text-[#141414]">
                    THE
                  </span>
                  <FloatingObject duration={4.5} yRange={6} rotateRange={7} className="-translate-y-2">
                    <DoodleCrown color="#141414" className="w-16 h-12 lg:w-20 lg:h-15" />
                  </FloatingObject>
                </span>

                <span className="relative my-1.5 inline-block -rotate-[3.5deg]">
                  <HotPinkBrushStroke className="pointer-events-none absolute -inset-x-5 -inset-y-1.5 z-0 h-[116%] w-[126%]" />
                  <span className="relative z-10 font-display text-[clamp(4.4rem,7.5vw,7rem)] font-black italic uppercase leading-[0.82] tracking-[-0.03em] text-[#141414]">
                    ANTI-
                  </span>
                </span>

                <span className="block -rotate-[3.5deg] font-display text-[clamp(4.1rem,6.9vw,6.4rem)] font-black italic uppercase leading-[0.84] tracking-[-0.03em] text-[#141414]">
                  MANIFESTO.
                </span>
              </h2>

              <div className="mt-1.5 w-48 lg:w-64 -rotate-2">
                <BrushUnderline color="#CBFF38" className="w-full h-3.5" />
              </div>

              <p className="mt-5 max-w-[290px] font-mono text-xs lg:text-[13px] font-bold uppercase leading-[1.45] tracking-[0.04em] text-[#141414]">
                OUR TAKE ON A <strong className="font-black">CREATIVE STUDIO</strong>. A MANIFESTO FOR BRANDS THAT REFUSE TO BE BORING.
              </p>
            </div>

            {/* CENTER 4 COLS: Animated David + Headphones Cutout over Electric Cobalt Splatter */}
            <div className="relative z-10 flex items-end justify-center lg:col-span-4 min-h-[290px] sm:min-h-[410px] lg:min-h-[500px]">
              {/* Cobalt Paint Splatter Backdrop */}
              <div
                className="pointer-events-none absolute inset-x-[-6%] sm:inset-x-[-10%] lg:inset-x-[-14%] top-[2%] sm:top-[4%] z-[2] w-[112%] sm:w-[120%] lg:w-[128%]"
                style={layerTransform(-0.35)}
              >
                <CobaltPaintBackdrop className="anti-paint-breathe w-full h-auto" />
              </div>

              {/* Spinning White Hand-Drawn Asterisk */}
              <div
                className="pointer-events-none absolute left-[2%] sm:left-[-2%] lg:left-[-4%] top-[10%] sm:top-[14%] z-[6] w-11 sm:w-14 lg:w-18"
                style={layerTransform(0.55)}
              >
                <FloatingObject duration={6.2} yRange={6} rotateRange={14}>
                  <WhitePaintAsterisk className="w-full h-auto" />
                </FloatingObject>
              </div>

              {/* Cutout B&W Halftone David Bust with Over-Ear Headphones + Dripping Hot-Pink Slash */}
              <div
                className="relative z-[10] w-[76%] sm:w-[66%] lg:w-[104%] max-w-[360px] lg:max-w-[440px] -mb-2 lg:-mb-8 pointer-events-none"
                style={layerTransform(0.5)}
              >
                <FloatingObject duration={6.0} yRange={7} rotateRange={1.5} scaleRange={0.014}>
                  <CutoutImage
                    src={ANTI_AGENCY_CUTOUTS.davidHeadphones}
                    alt="Halftone marble bust of David wearing matte-black over-ear headphones with a dripping hot-pink paint slash across the eyes"
                    mode="chroma"
                    tolerance={74}
                    maxProcessingSize={840}
                    className="w-full h-auto drop-shadow-[6px_0_0_#CBFF38] [filter:drop-shadow(6px_0_0_#CBFF38)_drop-shadow(0_16px_26px_rgba(20,20,20,0.34))]"
                  />
                </FloatingObject>
              </div>
            </div>

            {/* RIGHT 4 COLS: Editorial Statement with Acid-Lime Highlighter + OUR PROCESS CTA */}
            <div
              className="relative z-20 lg:col-span-4 lg:pl-4 pb-6 lg:pb-0"
              style={layerTransform(0.3)}
            >
              <div className="max-w-[360px]">
                <p className="font-display text-[32px] sm:text-4xl lg:text-[42px] font-black uppercase leading-[0.96] tracking-[-0.02em] text-[#141414]">
                  <span className="block">WE&apos;RE A CREATIVE</span>
                  <span className="block">STUDIO THAT</span>
                  <span className="relative my-1 inline-block -rotate-1 px-2 py-0.5">
                    <LimeBrushButtonBg className="pointer-events-none absolute inset-0 h-full w-full" />
                    <span className="relative z-10">REFUSES TO FOLLOW</span>
                  </span>
                  <br />
                  <span className="relative inline-block -rotate-1 px-2 py-0.5">
                    <LimeBrushButtonBg className="pointer-events-none absolute inset-0 h-full w-full" />
                    <span className="relative z-10">THE RULES.</span>
                  </span>
                </p>

                <p className="mt-4 sm:mt-5 font-mono text-xs sm:text-[13px] font-bold leading-[1.6] tracking-[0.02em] text-[#141414]/85">
                  We mix strategy, design, tech and culture to build brands, experiences and campaigns that actually feel alive.
                </p>

                <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    onClick={() => handleJumpToPoster(activePosterIdx)}
                    cursorLabel="PROCESS"
                    className="inline-flex min-h-[48px] items-center gap-2 -rotate-1 rounded-xl border-[2.5px] border-[#141414] bg-[#CBFF38] px-6 py-2.5 font-display text-2xl font-black italic uppercase leading-none tracking-[0.02em] text-[#141414] shadow-[4px_5px_0_#141414] transition-transform duration-150 hover:rotate-0 hover:bg-[#d8ff66] active:translate-y-0.5 group"
                  >
                    <span>OUR PROCESS</span>
                    <ArrowUpRight className="w-5 h-5 stroke-[2.7] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={onOpenFullManifesto}
                    data-cursor="NOTES"
                    className="min-h-[44px] px-3 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#141414] underline decoration-2 underline-offset-4 hover:text-[#FF2090] transition-colors"
                  >
                    STUDIO NOTES
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== BOTTOM TORN-PAPER 4-PILLAR MANIFESTO STRIP ==================== */}
        <div className="relative z-20 mt-4 lg:mt-0 border-t-2 border-[#141414]/15 bg-[#F6F2E9] shadow-[0_-8px_20px_rgba(20,20,20,0.08)]">
          {/* Jagged Torn Paper Top Edge */}
          <svg
            viewBox="0 0 1440 20"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute -top-4 left-0 w-full h-4 fill-[#F6F2E9]"
          >
            <path d="M0,20 L1440,20 L1440,6 L1330,14 L1210,3 L1090,15 L960,5 L840,16 L710,4 L590,14 L460,3 L340,15 L220,5 L100,14 L0,7 Z" />
          </svg>

          <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
            {/* Left Collage Accent: Taped 35mm Macro Eye + Pink Spray X */}
            <div className="hidden xl:block pointer-events-none absolute -left-2 -bottom-2 z-20 w-36 -rotate-6">
              <div className="relative border-2 border-[#141414] bg-[#141414] shadow-[4px_4px_0_#141414]">
                <img
                  src={ANTI_AGENCY_CUTOUTS.stripEye}
                  alt="Black and white 35mm macro eye cutout"
                  referrerPolicy="no-referrer"
                  className="h-24 w-full object-cover"
                />
                <SilverDuctTape className="absolute -left-4 -top-4 h-7 w-16 -rotate-[20deg]" />
                <PinkSprayX className="absolute -right-4 -top-5 h-12 w-12" />
              </div>
            </div>

            {/* Center 4 Interactive Manifesto Pillars (Crisp 2x2 Grid on Mobile, 4-Col on Desktop) */}
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-5 sm:gap-5 lg:grid-cols-4 xl:px-36">
              {MANIFESTO_PILLARS.map((pillar, idx) => (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => handleJumpToPoster(pillar.posterIndex)}
                  data-cursor={`RULE 0${idx + 1}`}
                  className={`group flex min-h-[52px] items-start sm:items-center gap-2.5 sm:gap-3.5 text-left transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#1B3BFF] ${
                    idx > 0 ? 'lg:border-l lg:border-[#141414]/25 lg:pl-5' : ''
                  }`}
                >
                  <div className="w-9 h-9 sm:w-12 sm:h-12 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                    {pillar.icon === 'bolt' && <ManifestoBoltIcon className="w-full h-full" />}
                    {pillar.icon === 'flask' && <ManifestoFlaskIcon className="w-full h-full" />}
                    {pillar.icon === 'flame' && <ManifestoFlameIcon className="w-full h-full" />}
                    {pillar.icon === 'people' && <ManifestoPeopleIcon className="w-full h-full" />}
                  </div>
                  <div>
                    <span className="block font-display text-[17px] sm:text-xl lg:text-[22px] font-black italic uppercase leading-[0.95] tracking-[0.01em] text-[#141414] group-hover:text-[#1B3BFF] transition-colors">
                      {pillar.label}
                    </span>
                    {pillar.hasUnderline && (
                      <div className="mt-1 w-20 sm:w-28">
                        <BrushUnderline color="#CBFF38" className="w-full h-2" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Right Collage Accent: Cutout Hot-Pink CRT TV with Flickering White Crown */}
            <div className="hidden xl:block pointer-events-none absolute right-2 -bottom-6 z-20 w-40 rotate-[7deg]">
              <FloatingObject duration={5.8} yRange={5} rotateRange={2}>
                <div className="relative">
                  <CutoutImage
                    src={ANTI_AGENCY_CUTOUTS.pinkTv}
                    alt="Retro hot-pink CRT television displaying a white hand-drawn crown"
                    mode="chroma"
                    tolerance={76}
                    maxProcessingSize={480}
                    className="w-full h-auto drop-shadow-[0_10px_18px_rgba(20,20,20,0.35)]"
                  />
                  <div
                    aria-hidden="true"
                    className="anti-crt-scanlines absolute left-[18%] top-[28%] flex h-[43%] w-[36%] items-center justify-center rounded-[8px]"
                  >
                    <DoodleCrown color="#FFFFFF" className="anti-flame-flicker w-[75%] h-auto" />
                  </div>
                </div>
              </FloatingObject>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== PART B: OPTION 2 PEELABLE WHEATPASTE PROCESS STACK ("HOW WE THINK.") ==================== */}
      <div
        ref={processRef}
        id="process"
        className="relative scroll-mt-20 bg-[#141414] text-[#F3EFE6] pt-14 pb-18 md:pt-20 md:pb-24 overflow-hidden"
      >
        {/* Torn Paper Top Edge from Newsprint into Xerox Black Wall */}
        <svg
          viewBox="0 0 1440 24"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-full h-5 fill-[#F6F2E9]"
        >
          <path d="M0,0 L1440,0 L1440,14 L1320,6 L1200,18 L1080,8 L940,19 L820,7 L680,17 L550,6 L420,18 L290,8 L160,17 L50,6 L0,13 Z" />
        </svg>

        <div className="pointer-events-none absolute inset-0 louder-grain opacity-45" aria-hidden="true" />

        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left 5 Cols: Giant HOW WE THINK. + Dripping Pink Underline + Shuffle Controls */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-[#CBFF38]">
                OUR PROCESS / PEEL THE STACK
              </p>

              <h3 className="mt-3 font-display text-6xl sm:text-7xl lg:text-[88px] font-black italic uppercase leading-[0.84] tracking-[-0.03em]">
                <span className="text-white">HOW </span>
                <span className="text-[#CBFF38]">WE</span>
                <span className="block text-[#CBFF38]">THINK.</span>
              </h3>

              <div className="mt-1 w-64 sm:w-72">
                <PinkDrippingUnderline className="w-full h-auto" />
              </div>

              <p className="mt-4 font-mono text-xs sm:text-sm font-bold uppercase leading-relaxed tracking-[0.08em] text-[#F3EFE6]/85">
                FOUR RULES.
                <br />
                ZERO SAFE OPTIONS.
              </p>

              {/* Tactile Next/Prev Shuffle Controls + Counter */}
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevPoster}
                      aria-label="Previous manifesto poster"
                      data-cursor="PREV"
                      className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center border-2 border-[#F3EFE6]/40 bg-[#141414] text-[#F3EFE6] hover:border-[#CBFF38] hover:bg-[#CBFF38] hover:text-[#141414] transition-colors focus-visible:outline-2 focus-visible:outline-[#CBFF38]"
                    >
                      <ArrowLeft className="w-5 h-5 stroke-[2.4]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPoster}
                      aria-label="Next manifesto poster"
                      data-cursor="NEXT"
                      className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center border-2 border-[#F3EFE6]/40 bg-[#141414] text-[#F3EFE6] hover:border-[#CBFF38] hover:bg-[#CBFF38] hover:text-[#141414] transition-colors focus-visible:outline-2 focus-visible:outline-[#CBFF38]"
                    >
                      <ArrowRight className="w-5 h-5 stroke-[2.4]" />
                    </button>
                  </div>

                  <div className="font-mono text-sm sm:text-base font-extrabold tracking-[0.14em] text-[#F3EFE6] tabular-nums">
                    <span className="border-b-2 border-[#CBFF38] pb-0.5 text-[#CBFF38]">
                      0{activePosterIdx + 1}
                    </span>
                    <span className="mx-1.5 sm:mx-2 text-white/40">/</span>
                    <span className="text-white/60">0{ANTI_AGENCY_MANIFESTO.length}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onExploreWork}
                  data-cursor="WORK"
                  className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.12em] text-[#CBFF38] hover:text-[#FF2090] transition-colors whitespace-nowrap"
                >
                  <span>SEE THE DAMAGE</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Right 7 Cols: Interactive Duct-Taped 4-Poster Wheatpaste Stack */}
            <div className="lg:col-span-7">
              <div className="relative mx-auto flex min-h-[385px] sm:min-h-[470px] w-full max-w-[660px] items-center justify-center">
                {ANTI_AGENCY_MANIFESTO.map((rule, idx) => {
                  const theme = POSTER_THEMES[idx];
                  const isFront = idx === activePosterIdx;
                  const relOffset =
                    (idx - activePosterIdx + ANTI_AGENCY_MANIFESTO.length) %
                    ANTI_AGENCY_MANIFESTO.length;

                  // Keep mobile fan compact inside 390px viewport while preserving dramatic desktop fan
                  const stackStyles: Record<number, string> = {
                    0: 'z-30 translate-x-0 translate-y-0 scale-100 rotate-[-1.2deg] sm:rotate-[-1.5deg] opacity-100 shadow-[0_20px_42px_rgba(0,0,0,0.65)]',
                    1: 'z-20 translate-x-[6%] sm:translate-x-[22%] translate-y-2 scale-[0.94] sm:scale-[0.92] rotate-[3.5deg] sm:rotate-[6deg] opacity-95 sm:hover:translate-x-[25%]',
                    2: 'z-10 -translate-x-[6%] sm:-translate-x-[20%] translate-y-3 scale-[0.91] sm:scale-[0.90] -rotate-[4deg] sm:-rotate-[7deg] opacity-95 sm:hover:-translate-x-[23%]',
                    3: 'z-[5] translate-x-[10%] sm:translate-x-[34%] translate-y-5 scale-[0.87] sm:scale-[0.86] rotate-[6deg] sm:rotate-[10deg] opacity-90 sm:hover:translate-x-[37%]',
                  };

                  return (
                    <button
                      key={rule.id}
                      type="button"
                      onClick={() => setActivePosterIdx(idx)}
                      aria-pressed={isFront}
                      aria-label={`Rule ${rule.number}: ${rule.title}`}
                      data-cursor={isFront ? 'ACTIVE' : `PEEL 0${idx + 1}`}
                      style={{
                        backgroundColor: theme.bg,
                        color: theme.ink,
                      }}
                      className={`absolute w-[88%] sm:w-[70%] min-h-[345px] sm:min-h-[420px] border-2 border-[#141414] p-5 sm:p-8 text-left transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-[#CBFF38] ${
                        stackStyles[relOffset]
                      }`}
                    >
                      {/* Realistic Silver Duct Tape Strips Pinning the Poster */}
                      <SilverDuctTape className="absolute -left-2.5 -top-3 sm:-left-5 sm:-top-4 h-5 w-14 sm:h-7 sm:w-20 -rotate-[32deg]" />
                      <SilverDuctTape className="absolute -right-2.5 -top-3 sm:-right-5 sm:-top-4 h-5 w-14 sm:h-7 sm:w-20 rotate-[30deg]" />
                      <SilverDuctTape className="absolute -left-2 -bottom-3 sm:-left-4 sm:-bottom-4 h-5 w-12 sm:h-6 sm:w-16 rotate-[24deg]" />
                      <SilverDuctTape className="absolute -right-2 -bottom-3 sm:-right-4 sm:-bottom-4 h-5 w-12 sm:h-6 sm:w-16 -rotate-[26deg]" />

                      {/* Expressive Paint Splash Corner Accent */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 bottom-0 h-32 w-32 sm:h-40 sm:w-40 opacity-25"
                        style={{
                          backgroundColor: theme.splashColor,
                          clipPath:
                            'polygon(32% 14%, 100% 0%, 100% 100%, 0% 100%, 14% 58%)',
                        }}
                      />

                      <div className="relative z-10 flex h-full flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em] opacity-75">
                              POSTER {rule.number} / 04
                            </span>
                            <span
                              className="-rotate-2 px-2 py-0.5 sm:px-2.5 sm:py-1 font-mono text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.1em]"
                              style={{
                                backgroundColor: theme.stampBg,
                                color: theme.stampInk,
                              }}
                            >
                              {rule.proofMetric}
                            </span>
                          </div>

                          <h4 className="mt-3.5 sm:mt-4 font-display text-[38px] sm:text-6xl font-black uppercase leading-[0.88] tracking-[-0.03em]">
                            {rule.number}. {rule.title}
                          </h4>

                          <p className="mt-3 sm:mt-4 font-sans text-[15px] sm:text-lg font-extrabold leading-snug opacity-95">
                            {rule.tagline}
                          </p>

                          <p className="mt-2.5 sm:mt-3 font-sans text-xs sm:text-sm leading-relaxed opacity-85">
                            {rule.body}
                          </p>
                        </div>

                        <div className="mt-5 sm:mt-6 flex items-center justify-between gap-2 border-t border-current/20 pt-2.5 sm:pt-3 font-mono text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-[0.1em] opacity-75">
                          <span className="whitespace-nowrap">LOUDER®</span>
                          <span className="whitespace-nowrap">{isFront ? 'TAP TO PEEL ↗' : 'BRING TO FRONT ↗'}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
