import { useState } from 'react';
import { Check, Copy, Sparkles, Wand2 } from 'lucide-react';
import {
  CREATIVE_DIRECTIONS,
  REF_BOARD_HEROES,
  type DirectionId,
} from '../../data/explorationData';
import { getDirectionById } from '../../utils/studioLogic';
import { DirectionHeroPreview } from './DirectionHeroPreview';

export function DirectionExplorer() {
  const [activeId, setActiveId] = useState<DirectionId>('direction-a');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const direction = getDirectionById(CREATIVE_DIRECTIONS, activeId);

  const handleCopyHex = (hex: string) => {
    setCopiedHex(hex);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    window.setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1400);
  };

  return (
    <section id="directions" className="py-14 sm:py-20 border-b border-[#171717]/15">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FF4FA3]">
              02. THREE CREATIVE DIRECTIONS · MOODBOARDS, TYPE, HERO &amp; MOTION
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.8rem,5.5vw,4.6rem)] font-black italic uppercase leading-[0.9] tracking-[-0.02em] text-[#171717]">
              EXPLORE THE THREE WORLDS.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm sm:text-base font-medium text-[#171717]/75">
              Switch between Direction A, B, and C to inspect full visual moodboards, color &amp; typography systems, live alternative homepage heroes, project cards, and motion principles.
            </p>
          </div>
        </div>

        {/* Direction Tabs */}
        <div
          role="tablist"
          aria-label="Creative directions"
          className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {CREATIVE_DIRECTIONS.map((dir) => {
            const active = dir.id === activeId;
            return (
              <button
                key={dir.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(dir.id)}
                className={`group relative flex flex-col justify-between rounded-2xl border-2 p-5 text-left transition-all duration-150 ${
                  active
                    ? 'border-[#171717] bg-[#171717] text-white shadow-[6px_6px_0_#CBFF38] -translate-y-0.5'
                    : 'border-[#171717]/25 bg-white text-[#171717] hover:border-[#171717]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${
                      active ? 'text-[#CBFF38]' : 'text-[#334DFF]'
                    }`}
                  >
                    {dir.code}
                  </span>
                  {dir.recommended && (
                    <span className="rounded bg-[#CBFF38] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#171717]">
                      SELECTED
                    </span>
                  )}
                </div>
                <div className="mt-2">
                  <h3 className="font-display text-3xl font-black italic uppercase leading-none">
                    {dir.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs font-medium leading-snug ${
                      active ? 'text-white/80' : 'text-[#171717]/70'
                    }`}
                  >
                    {dir.subtitle}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-1.5">
                  {dir.palette.map((c) => (
                    <span
                      key={c.hex}
                      style={{ backgroundColor: c.hex }}
                      className="h-3.5 w-3.5 rounded-full border border-white/40"
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Direction Workspace */}
        <div
          data-testid="active-direction-board"
          className="mt-8 space-y-8"
        >
          {/* Row 1: Moodboard Collage + Color & Typography Specimen */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left 7 Cols: Art-Directed Visual Moodboard & 3D Material References */}
            <div className="lg:col-span-7 rounded-[28px] border-2 border-[#171717] bg-white p-5 sm:p-6 shadow-[6px_6px_0_#171717]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#334DFF]">
                    VISUAL MOODBOARD · PHOTOGRAPHY &amp; 3D MATERIALITY
                  </p>
                  <h4 className="font-display text-3xl font-black italic uppercase leading-tight text-[#171717]">
                    {direction.photographyDirection.title}
                  </h4>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#171717]/65">
                  Synthesized from: {direction.synthesizedFrom.join(' + ')}
                </span>
              </div>

              {/* Real Visual Collage Grid */}
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-12 sm:col-span-7 overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#141414]">
                  {direction.id === 'direction-c' ? (
                    <div
                      role="img"
                      aria-label="Direction C Future Culture neon editorial hero moodboard frame"
                      style={{
                        backgroundImage: `url(${REF_BOARD_HEROES})`,
                        backgroundSize: '400% 200%',
                        backgroundPosition: '100% 92%',
                      }}
                      className="h-60 sm:h-72 w-full bg-no-repeat"
                    />
                  ) : (
                    <img
                      src={direction.photographyDirection.primaryAsset}
                      alt={`${direction.name} primary photography moodboard reference`}
                      className="h-60 sm:h-64 w-full object-cover"
                    />
                  )}
                </div>

                <div className="col-span-12 sm:col-span-5 flex flex-col gap-3">
                  <div className="overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#141414] flex-1">
                    {direction.id === 'direction-c' ? (
                      <div
                        role="img"
                        aria-label="Direction C Y2K chrome and Future Nostalgia moodboard frame"
                        style={{
                          backgroundImage: `url(${REF_BOARD_HEROES})`,
                          backgroundSize: '400% 200%',
                          backgroundPosition: '66.66% 0%',
                        }}
                        className="h-40 sm:h-full min-h-[150px] w-full bg-no-repeat"
                      />
                    ) : (
                      <img
                        src={direction.photographyDirection.secondaryAsset}
                        alt={`${direction.name} secondary collage and 3D reference`}
                        className="h-40 sm:h-full w-full object-cover"
                      />
                    )}
                  </div>

                  {/* Material Callouts */}
                  <div className="rounded-xl border-2 border-[#171717] bg-[#F7F2E8] p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#171717]/65">
                      3D &amp; TEXTURE PALETTE
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug text-[#171717]">
                      {direction.materialsAnd3D.materials.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Art Direction Notes */}
              <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 border-t border-[#171717]/15 pt-4">
                {direction.photographyDirection.artNotes.map((note, idx) => (
                  <div key={note} className="text-xs leading-relaxed text-[#171717]/85">
                    <span className="font-mono font-bold text-[#334DFF] mr-1">
                      0{idx + 1}.
                    </span>
                    {note}
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Color System + Typography Specimen */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Interactive Color Palette Swatches */}
              <div className="rounded-[28px] border-2 border-[#171717] bg-white p-5 sm:p-6 shadow-[6px_6px_0_#171717]">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#334DFF]">
                    COLOR SYSTEM (CLICK TO COPY HEX)
                  </p>
                  {copiedHex && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#171717] bg-[#CBFF38] px-2 py-0.5 rounded">
                      <Check className="w-3 h-3" /> {copiedHex}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {direction.palette.map((swatch) => (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      style={{ backgroundColor: swatch.hex, color: swatch.textColor }}
                      className="group flex flex-col justify-between rounded-xl border-2 border-[#171717] p-3 text-left h-24 transition-transform hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-mono text-[11px] font-bold">
                          {swatch.hex}
                        </span>
                        <Copy className="w-3 h-3 opacity-60 group-hover:opacity-100" />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold leading-tight">
                          {swatch.name}
                        </p>
                        <p className="text-[10px] opacity-80 leading-tight mt-0.5 truncate">
                          {swatch.role}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Typography Specimen */}
              <div
                className={`rounded-[28px] border-2 border-[#171717] p-5 sm:p-6 shadow-[6px_6px_0_#171717] flex-1 ${
                  direction.id === 'direction-c'
                    ? 'bg-[#0B0814] text-white'
                    : 'bg-[#F7F2E8] text-[#171717]'
                }`}
              >
                <p
                  className={`font-mono text-[11px] font-bold uppercase tracking-[0.12em] ${
                    direction.id === 'direction-c' ? 'text-[#8894FF]' : 'text-[#334DFF]'
                  }`}
                >
                  TYPOGRAPHY SPECIMEN
                </p>

                <div className="mt-3 space-y-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase opacity-65">
                      Display — {direction.typography.displayFont}
                    </span>
                    <p
                      style={
                        direction.id === 'direction-c'
                          ? { fontFamily: '"Fraunces", Georgia, serif' }
                          : undefined
                      }
                      className={`mt-1 leading-[0.9] ${
                        direction.id === 'direction-c'
                          ? 'text-3xl sm:text-4xl font-light italic tracking-tight'
                          : 'font-display text-4xl sm:text-[42px] font-black italic uppercase tracking-[-0.025em]'
                      }`}
                    >
                      {direction.typography.displaySample}
                    </p>
                  </div>

                  <div className="border-t border-current/15 pt-3">
                    <span className="font-mono text-[10px] uppercase opacity-65">
                      Body — {direction.typography.secondaryFont}
                    </span>
                    <p className="mt-1 text-sm font-medium leading-relaxed opacity-90">
                      {direction.typography.secondarySample}
                    </p>
                  </div>

                  <div className="border-t border-current/15 pt-2.5">
                    <p className="font-mono text-[11px] font-bold tracking-[0.08em] opacity-80">
                      {direction.typography.monoSample}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Live Alternative Homepage Hero & Project Cards Prototype */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#334DFF]" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#171717]">
                  LIVE HOMEPAGE HERO + PROJECT CARDS PROTOTYPE ({direction.code} — {direction.name.toUpperCase()})
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#171717]/65">
                Interactive art-direction mockup · Baseline homepage remains preserved
              </span>
            </div>

            <DirectionHeroPreview directionId={direction.id} />
          </div>

          {/* Row 3: Interaction & Motion Principles */}
          <div className="rounded-[24px] border-2 border-[#171717] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Wand2 className="w-5 h-5 text-[#FF4FA3]" />
                <h4 className="font-display text-2xl sm:text-3xl font-black italic uppercase text-[#171717]">
                  INTERACTION &amp; MOTION PRINCIPLES
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold text-[#171717]">
                <span className="rounded bg-[#F7F2E8] px-2.5 py-1 border border-[#171717]/20">
                  Easing: {direction.motionPrinciples.curve}
                </span>
                <span className="rounded bg-[#CBFF38] px-2.5 py-1 border border-[#171717]">
                  Feel: {direction.motionPrinciples.tempo}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {direction.motionPrinciples.behaviors.map((b, i) => (
                <div
                  key={b.name}
                  className="group rounded-2xl border-2 border-[#171717]/15 bg-[#F7F2E8]/70 p-4 transition-all duration-200 hover:border-[#171717] hover:-translate-y-1 hover:shadow-[4px_4px_0_#171717]"
                >
                  <p className="font-mono text-[11px] font-bold text-[#334DFF]">
                    MOTION 0{i + 1}
                  </p>
                  <h5 className="mt-1 font-display text-2xl font-black uppercase text-[#171717]">
                    {b.name}
                  </h5>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {b.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
