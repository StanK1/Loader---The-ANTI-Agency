import { useState } from 'react';
import { ArrowUpRight, Folder, Sparkles } from 'lucide-react';
import {
  KEY_VISUAL_ANTI_AGENCY,
  KEY_VISUAL_CHAOS_HYBRID,
  KEY_VISUAL_PLASTIC_DREAM,
  KEY_VISUAL_PLAYGROUND,
  REF_BOARD_HEROES,
  REF_BOARD_HOMEPAGES,
  type DirectionId,
} from '../../data/explorationData';
import { PROJECTS } from '../../data/studioData';

interface DirectionHeroPreviewProps {
  directionId: DirectionId;
}

const SERVICE_LIST = [
  { name: 'BRAND STRATEGY', note: 'Positioning & brand worlds', color: '#CBFF38' },
  { name: 'VISUAL IDENTITIES', note: 'Culture-ready systems', color: '#B7A0FF' },
  { name: 'DIGITAL EXPERIENCES', note: 'Interactive web & 3D', color: '#FF4FA3' },
  { name: 'CULTURE & CAMPAIGNS', note: 'Ideas that make noise', color: '#FF7438' },
];

/**
 * Live, interactive alternative LOUDER® Homepage Hero + Project Cards + Services Section
 * rendered in each direction's authentic visual language (Direction A, B, or C).
 */
export function DirectionHeroPreview({ directionId }: DirectionHeroPreviewProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(2);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const featured = PROJECTS.slice(0, 3);

  /* ===================== DIRECTION A: DIGITAL PLAYGROUND ===================== */
  if (directionId === 'direction-a') {
    return (
      <div className="space-y-6">
        {/* Alternative Hero Concept A */}
        <div className="overflow-hidden rounded-[28px] border-2 border-[#171717] bg-[#1450FF] shadow-[8px_8px_0_#171717]">
          {/* Mini Browser Header */}
          <div className="flex items-center justify-between bg-[#171717] px-5 py-3 text-white">
            <span className="font-display text-2xl font-black italic">
              LOUDER<sup className="text-[10px] not-italic">®</sup>
            </span>
            <div className="hidden sm:flex items-center gap-6 text-[11px] font-bold tracking-[0.14em] text-white/85">
              <span>WORK</span>
              <span>SERVICES</span>
              <span>ABOUT</span>
              <span>CONTACT</span>
            </div>
            <span className="rounded-full bg-[#CBFF38] px-3.5 py-1 text-[11px] font-extrabold text-[#171717]">
              LET&apos;S TALK ↗
            </span>
          </div>

          {/* Live Hero Composition A */}
          <div className="relative min-h-[420px] sm:min-h-[470px] overflow-hidden">
            <img
              src={KEY_VISUAL_PLAYGROUND}
              alt="Direction A Digital Playground hero art featuring fashion portrait, chrome smiley flower, holographic controller and 3D props"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1C5C]/85 via-[#0B1C5C]/40 to-transparent" />

            <div className="relative z-10 flex h-full min-h-[420px] sm:min-h-[470px] flex-col justify-between p-6 sm:p-10 max-w-xl">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#171717] bg-[#CBFF38] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#171717] shadow-[3px_3px_0_#171717]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>SELECTED DIRECTION · HERO CONCEPT A · DIGITAL PLAYGROUND</span>
              </div>

              <div>
                <h4 className="font-display text-6xl sm:text-7xl font-black italic uppercase leading-[0.86] tracking-[-0.025em] text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                  WE MAKE
                  <br />
                  <span className="text-[#CBFF38]">GOOD</span>{' '}
                  <span className="text-[#FF4FA3]">NOISE.</span>
                </h4>
                <p className="mt-4 max-w-md text-sm sm:text-base font-semibold text-white/95 drop-shadow">
                  Playful 3D brand worlds, spring-physics web playgrounds, and tactile campaigns that refuse to sit still.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#CBFF38] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#171717] shadow-[4px_4px_0_#171717]">
                    EXPLORE OUR WORK <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center rounded-full border-2 border-white/80 bg-[#171717]/60 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white">
                    ENTER THE LAB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Alternative Project Cards & Services Preview A */}
        <div className="rounded-[24px] border-2 border-[#171717] bg-[#F7F2E8] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <p className="font-display text-3xl font-black italic uppercase text-[#171717]">
              SELECTED <span className="text-[#FF4FA3]">PLAY.</span>
            </p>
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#171717]/65">
              Hover cards to feel bouncy 3D spring lift
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {featured.map((proj) => (
              <div
                key={proj.id}
                onMouseEnter={() => setHoveredCard(proj.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative aspect-[4/3] overflow-hidden rounded-[26px] border-2 border-[#171717] shadow-[5px_5px_0_#171717] transition-transform duration-200 hover:-translate-y-2 hover:rotate-[-1deg]"
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#171717]/90 via-[#171717]/35 to-transparent" />
                <div className="absolute left-3.5 top-3.5 rounded-full border border-[#171717] bg-[#CBFF38] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#171717]">
                  {proj.category}
                </div>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                  <div>
                    <p className="font-display text-3xl font-black italic uppercase leading-none text-white">
                      {proj.title}®
                    </p>
                    <p className="mt-1 text-xs font-medium text-white/85">
                      {proj.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#171717] bg-white text-[#171717] transition-colors group-hover:bg-[#CBFF38]">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Glossy Secondary Material Strip */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-4">
            {SERVICE_LIST.map((svc) => (
              <div
                key={svc.name}
                style={{ backgroundColor: svc.color }}
                className="rounded-2xl border-2 border-[#171717] p-4 shadow-[4px_4px_0_#171717] transition-transform hover:-translate-y-1"
              >
                <p className="font-display text-2xl font-black uppercase leading-none text-[#171717]">
                  {svc.name}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#171717]/80">{svc.note}</p>
              </div>
            ))}
          </div>
          {hoveredCard && (
            <p className="sr-only">Previewing {hoveredCard}</p>
          )}
        </div>
      </div>
    );
  }

  /* ===================== DIRECTION B: EDITORIAL CHAOS ===================== */
  if (directionId === 'direction-b') {
    return (
      <div className="space-y-6">
        {/* Alternative Hero Concept B (Zine + Editorial + Surgical OS Window) */}
        <div className="overflow-hidden rounded-[28px] border-2 border-[#171717] bg-[#F5F1E8] shadow-[8px_8px_0_#171717]">
          {/* Editorial Zine Top Bar */}
          <div className="flex items-center justify-between border-b-2 border-[#171717] bg-[#F5F1E8] px-5 py-3 text-[#171717]">
            <span className="font-display text-2xl font-black italic">
              LOUDER<sup className="text-[10px] not-italic">®</sup>
            </span>
            <div className="hidden sm:flex items-center gap-6 text-[11px] font-extrabold tracking-[0.14em]">
              <span>WORK</span>
              <span>SERVICES</span>
              <span>ABOUT</span>
              <span>LAB</span>
            </div>
            <span className="rounded-full border-2 border-[#171717] bg-[#CBFF38] px-3.5 py-1 text-[11px] font-extrabold text-[#171717] shadow-[2px_2px_0_#171717]">
              LET&apos;S TALK ↗
            </span>
          </div>

          {/* Live Hero Composition B */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[450px] overflow-hidden">
            {/* Left Editorial Typography Column */}
            <div className="lg:col-span-6 relative z-10 flex flex-col justify-between p-6 sm:p-9 bg-[#F5F1E8]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]/75">
                  HERO CONCEPT B · ANTI-AGENCY + EDITORIAL CHAOS
                </span>
                <span className="font-mono text-[10px] font-bold uppercase bg-[#171717]/10 text-[#171717] px-2 py-0.5">
                  ALTERNATIVE
                </span>
              </div>

              <div className="my-5">
                <h4 className="font-display text-6xl sm:text-[74px] font-black italic uppercase leading-[0.84] tracking-[-0.03em] text-[#171717]">
                  <span className="block">WE MAKE</span>
                  <span className="inline-block bg-[#FF2D8B] px-3 py-0.5 text-white -rotate-1 my-1 shadow-[4px_4px_0_#171717]">
                    GOOD
                  </span>{' '}
                  <span className="text-[#171717]">NOISE.</span>
                </h4>
                <p className="mt-4 max-w-md text-sm sm:text-base font-semibold leading-snug text-[#171717]">
                  Independent creative studio for brands that refuse to play by safe rules. Raw editorial craft meets interactive precision.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#CBFF38] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#171717] shadow-[3px_3px_0_#171717]">
                    EXPLORE OUR WORK <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <span className="inline-flex items-center rounded-full border-2 border-[#171717] bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#171717]">
                    HOW WE THINK
                  </span>
                </div>
              </div>

              {/* Surgical OS Micro-Bar */}
              <div className="flex items-center justify-between border-t-2 border-[#171717] pt-3 font-mono text-[11px] font-bold text-[#171717]">
                <span>EST. 2024 · LONDON / BERLIN</span>
                <span className="text-[#2B4CFF]">50+ BRANDS · 120+ PROJECTS</span>
              </div>
            </div>

            {/* Right Art-Directed Collage + Interactive OS Folder Overlay */}
            <div className="lg:col-span-6 relative min-h-[340px] overflow-hidden border-t-2 lg:border-t-0 lg:border-l-2 border-[#171717] bg-[#141414]">
              <img
                src={KEY_VISUAL_ANTI_AGENCY}
                alt="Direction B Editorial Chaos hero visual with torn paper fashion portrait, lime glasses, and punk paint collage"
                className="h-full w-full object-cover object-[66%_54%] scale-[1.32]"
              />
              {/* Surgical Retro OS Window Overlay from Internet Chaos */}
              <div className="absolute right-4 top-4 w-48 rounded-lg border-2 border-[#171717] bg-[#F5F1E8] shadow-[4px_4px_0_#171717]">
                <div className="flex items-center justify-between border-b-2 border-[#171717] bg-[#171717] px-2.5 py-1 text-[10px] font-mono font-bold text-white">
                  <span>creative.exe</span>
                  <span>×</span>
                </div>
                <div className="p-2.5">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`h-3 flex-1 border border-[#171717] ${
                          n <= 4 ? 'bg-[#FF2D8B]' : 'bg-white'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] font-bold text-[#171717]">
                    Creating chaos... 84%
                  </p>
                </div>
              </div>

              {/* Interactive Ripped Service Strip Selector */}
              <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:w-64 space-y-1.5">
                {SERVICE_LIST.map((svc, idx) => {
                  const selected = idx === activeServiceIdx;
                  return (
                    <button
                      key={svc.name}
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className={`flex w-full items-center justify-between border-2 border-[#171717] px-3 py-1.5 text-left font-display text-lg font-black uppercase leading-none transition-transform ${
                        selected
                          ? 'bg-[#CBFF38] text-[#171717] -translate-x-1 shadow-[3px_3px_0_#171717]'
                          : 'bg-[#F5F1E8] text-[#171717] hover:-translate-x-0.5'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Folder className="w-3.5 h-3.5 shrink-0" />
                        {svc.name}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Alternative Asymmetric Editorial Project Spread + Contact Sheet Strip */}
        <div className="rounded-[24px] border-2 border-[#171717] bg-[#F5F1E8] p-5 sm:p-6">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#171717] pb-3 mb-5">
            <h5 className="font-display text-4xl font-black italic uppercase leading-none text-[#171717]">
              SELECTED <span className="text-[#FF2D8B]">CHAOS.</span>
            </h5>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717]/75">
              ASYMMETRIC SPREAD · UNBOXED METADATA · CONTACT-SHEET PROVENANCE
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Commanding 7-column lead editorial case study */}
            <div className="lg:col-span-7 group overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#141414]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={featured[0].image}
                  alt={featured[0].title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#CBFF38]">
                      01 / BRAND IDENTITY · LONDON · 2026
                    </p>
                    <p className="font-display text-4xl sm:text-5xl font-black italic uppercase leading-none text-white mt-1">
                      {featured[0].title}®
                    </p>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#CBFF38] text-[#171717] border-2 border-[#171717]">
                    <ArrowUpRight className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5-column stacked editorial pairs */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              {featured.slice(1).map((proj, idx) => (
                <div
                  key={proj.id}
                  className="group flex items-center gap-4 rounded-2xl border-2 border-[#171717] bg-white p-3 transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#171717]"
                >
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-24 w-28 shrink-0 rounded-xl border border-[#171717] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#2B4CFF]">
                      0{idx + 2} / {proj.category} · {proj.year}
                    </p>
                    <p className="font-display text-3xl font-black italic uppercase leading-none text-[#171717] mt-1">
                      {proj.title}®
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#171717]/75 line-clamp-2">
                      {proj.shortDescription}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-[#171717] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              ))}
            </div>
          </div>

          {/* Editorial Contact-Sheet Strip Motif */}
          <div className="mt-5 grid grid-cols-4 gap-2 border-t-2 border-[#171717] pt-4">
            {[
              { img: KEY_VISUAL_ANTI_AGENCY, pos: '50% 96%', label: 'FILM STRIP 01' },
              { img: KEY_VISUAL_CHAOS_HYBRID, pos: '16% 88%', label: 'CHROME LAB 02' },
              { img: KEY_VISUAL_ANTI_AGENCY, pos: '86% 24%', label: 'MARBLE EDIT 03' },
              { img: KEY_VISUAL_CHAOS_HYBRID, pos: '52% 42%', label: '35MM FLASH 04' },
            ].map((frame) => (
              <div key={frame.label} className="overflow-hidden rounded-lg border border-[#171717]">
                <div
                  style={{
                    backgroundImage: `url(${frame.img})`,
                    backgroundSize: '280%',
                    backgroundPosition: frame.pos,
                  }}
                  className="h-14 w-full bg-no-repeat grayscale hover:grayscale-0 transition-all duration-300"
                />
                <p className="bg-[#171717] px-2 py-0.5 font-mono text-[9px] font-bold text-white/80">
                  {frame.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ===================== DIRECTION C: FUTURE CULTURE ===================== */
  return (
    <div className="space-y-6">
      {/* Alternative Hero Concept C (Nocturnal Luxury + Chrome + Glass) */}
      <div className="overflow-hidden rounded-[28px] border-2 border-[#171717] bg-[#0B0814] text-white shadow-[8px_8px_0_#171717]">
        {/* Nocturnal Minimal Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-3.5">
          <span className="font-display text-2xl font-black italic tracking-wide bg-gradient-to-b from-white via-[#D8DFEE] to-[#7D8AB8] bg-clip-text text-transparent">
            LOUDER®
          </span>
          <div className="hidden sm:flex items-center gap-7 text-[11px] font-semibold tracking-[0.16em] text-white/75">
            <span>WORK</span>
            <span>SERVICES</span>
            <span>STUDIO</span>
            <span>CONTACT</span>
          </div>
          <span className="rounded-full bg-[#CBFF38] px-3.5 py-1 text-[11px] font-extrabold text-[#0B0814]">
            LET&apos;S TALK ↗
          </span>
        </div>

        {/* Hero Split C */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[440px]">
          {/* Atmospheric Magenta/Ultraviolet Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-[#FF2F92]/25 blur-3xl"
          />

          <div className="lg:col-span-7 relative z-10 flex flex-col justify-between p-7 sm:p-10">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#8894FF]">
              HERO CONCEPT C · FUTURE CULTURE &amp; NEON EDITORIAL
            </span>

            <div className="my-6">
              <h4
                style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                className="text-5xl sm:text-6xl font-light tracking-[-0.02em] leading-[0.95] text-white"
              >
                BRAND.
                <br />
                CULTURE.
                <br />
                <span className="italic bg-gradient-to-r from-[#FF2F92] via-[#D8DFEE] to-[#38B6FF] bg-clip-text text-transparent">
                  NEXT ERA.
                </span>
              </h4>
              <p className="mt-5 max-w-md text-sm sm:text-base font-normal leading-relaxed text-white/75">
                A creative studio at the intersection of luxury editorial design, liquid-chrome identity, and spatial digital technology.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF2F92] px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white shadow-[0_0_24px_rgba(255,47,146,0.45)]">
                  EXPLORE WORK <ArrowUpRight className="w-4 h-4" />
                </span>
                <span className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-xs font-bold tracking-[0.08em] text-white">
                  OUR STUDIO
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6 font-mono text-[10px] tracking-[0.14em] text-white/55">
              <span>SPATIAL BRANDING</span>
              <span>·</span>
              <span>CHROME 3D</span>
              <span>·</span>
              <span>WEBGL EXPERIENCES</span>
            </div>
          </div>

          {/* Right: Dual-Cropped Neon Editorial + Future Nostalgia Portrait Visuals */}
          <div className="lg:col-span-5 relative grid grid-cols-2 gap-3 p-5 items-center">
            <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
              <div
                role="img"
                aria-label="Neon Editorial bioluminescent portrait reference"
                style={{
                  backgroundImage: `url(${REF_BOARD_HEROES})`,
                  backgroundSize: '400% 200%',
                  backgroundPosition: '100% 100%',
                }}
                className="aspect-[3/4] w-full bg-no-repeat"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/15 translate-y-4 shadow-2xl">
              <div
                role="img"
                aria-label="Future Nostalgia metallic Y2K portrait reference"
                style={{
                  backgroundImage: `url(${REF_BOARD_HEROES})`,
                  backgroundSize: '400% 200%',
                  backgroundPosition: '66.66% 0%',
                }}
                className="aspect-[3/4] w-full bg-no-repeat"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Nocturnal Glass Project Cards & Services Strip C */}
      <div className="rounded-[24px] border-2 border-[#171717] bg-[#0F0B1A] p-5 sm:p-6 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <p
            style={{ fontFamily: '"Fraunces", Georgia, serif' }}
            className="text-2xl sm:text-3xl font-light italic text-white"
          >
            Selected Artifacts
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8894FF]">
            SMOKED GLASS CARDS · SPECULAR HOVER
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              title: 'OFFSCRIPT®',
              cat: 'Luxury Identity',
              bg: REF_BOARD_HOMEPAGES,
              pos: '100% 100%',
              size: '400% 200%',
            },
            {
              title: 'PLAYMODE®',
              cat: 'Spatial Interface',
              bg: REF_BOARD_HOMEPAGES,
              pos: '66.66% 0%',
              size: '400% 200%',
            },
            {
              title: 'LIQUID FORM',
              cat: '3D Sculpture',
              bg: KEY_VISUAL_PLASTIC_DREAM,
              pos: '50% 50%',
              size: '130%',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition-all duration-300 hover:border-[#FF2F92]/80"
            >
              <div
                style={{
                  backgroundImage: `url(${item.bg})`,
                  backgroundSize: item.size,
                  backgroundPosition: item.pos,
                }}
                className="absolute inset-0 bg-no-repeat transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0814] via-[#0B0814]/35 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38B6FF]">
                    {item.cat}
                  </p>
                  <p className="font-display text-2xl font-bold uppercase tracking-wide text-white mt-0.5">
                    {item.title}
                  </p>
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white group-hover:bg-[#CBFF38] group-hover:text-[#0B0814] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
