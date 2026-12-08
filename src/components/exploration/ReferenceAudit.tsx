import { useState } from 'react';
import { Eye, Layers, Sparkles, X } from 'lucide-react';
import {
  REF_BOARD_HEROES,
  REF_BOARD_HOMEPAGES,
  REFERENCE_CONCEPTS,
  type ReferenceConcept,
} from '../../data/explorationData';
import {
  filterConceptsByVerdict,
  type VerdictFilter,
} from '../../utils/studioLogic';

function ConceptTileCrop({
  concept,
  sheetSrc,
  className = 'aspect-[3/4]',
}: {
  concept: ReferenceConcept;
  sheetSrc: string;
  className?: string;
}) {
  // 4 columns x 2 rows sprite crop using background-size: 400% 200%
  const posX = (concept.sheetCol / 3) * 100;
  const posY = concept.sheetRow * 100;
  return (
    <div
      role="img"
      aria-label={`${concept.name} reference preview`}
      style={{
        backgroundImage: `url(${sheetSrc})`,
        backgroundSize: '400% 200%',
        backgroundPosition: `${posX}% ${posY}%`,
      }}
      className={`w-full bg-no-repeat ${className}`}
    />
  );
}

const VERDICT_META: Record<
  ReferenceConcept['verdict'],
  { label: string; bg: string; text: string }
> = {
  retain: { label: 'RETAIN CORE', bg: '#CBFF38', text: '#171717' },
  combine: { label: 'COMBINE SELECTIVELY', bg: '#B7A0FF', text: '#171717' },
  reject: { label: 'REJECT / LIMIT', bg: '#171717', text: '#F7F2E8' },
};

export function ReferenceAudit() {
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>('all');
  const [sheetMode, setSheetMode] = useState<'heroes' | 'homepages'>('heroes');
  const [selectedId, setSelectedId] = useState<string>(REFERENCE_CONCEPTS[0].id);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const visibleConcepts = filterConceptsByVerdict(REFERENCE_CONCEPTS, verdictFilter);
  const activeConcept =
    visibleConcepts.find((c) => c.id === selectedId) ?? visibleConcepts[0] ?? REFERENCE_CONCEPTS[0];
  const sheetSrc = sheetMode === 'heroes' ? REF_BOARD_HEROES : REF_BOARD_HOMEPAGES;

  return (
    <section id="audit" className="py-12 sm:py-16 border-b border-[#171717]/15">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#334DFF]">
              01. REFERENCE STUDY · 8 GEN Z ART-DIRECTION CONCEPTS
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.8rem,5.5vw,4.5rem)] font-black italic uppercase leading-[0.9] tracking-[-0.02em] text-[#171717]">
              EIGHT WORLDS, DISSECTED.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm sm:text-base font-medium text-[#171717]/75">
              Select any concept below to inspect its mood, palette, typography, photography treatment, 3D materiality, layout system, and motion opportunities.
            </p>
          </div>

          {/* Interactive Board Mode + Lightbox Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Reference board view"
              className="inline-flex rounded-full border-2 border-[#171717] bg-white p-1"
            >
              <button
                type="button"
                onClick={() => setSheetMode('heroes')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.06em] transition-colors whitespace-nowrap ${
                  sheetMode === 'heroes'
                    ? 'bg-[#171717] text-[#CBFF38]'
                    : 'text-[#171717] hover:bg-[#171717]/10'
                }`}
              >
                Hero Art Sheets
              </button>
              <button
                type="button"
                onClick={() => setSheetMode('homepages')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.06em] transition-colors whitespace-nowrap ${
                  sheetMode === 'homepages'
                    ? 'bg-[#171717] text-[#CBFF38]'
                    : 'text-[#171717] hover:bg-[#171717]/10'
                }`}
              >
                Homepage Grid
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#171717] bg-[#F7F2E8] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.06em] text-[#171717] hover:bg-[#CBFF38] transition-colors whitespace-nowrap"
            >
              <Eye className="w-4 h-4" />
              <span>Full Contact Sheet</span>
            </button>
          </div>
        </div>

        {/* Verdict Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter concepts by strategic verdict"
          className="mt-7 flex flex-wrap items-center gap-2"
        >
          {(
            [
              { id: 'all', label: 'All 8 Concepts' },
              { id: 'retain', label: 'Retain Core (1)' },
              { id: 'combine', label: 'Combine Selectively (4)' },
              { id: 'reject', label: 'Reject / Limit (3)' },
            ] as { id: VerdictFilter; label: string }[]
          ).map((tab) => {
            const active = verdictFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setVerdictFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[0.08em] transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#171717] text-[#CBFF38]'
                    : 'border border-[#171717]/25 bg-white text-[#171717] hover:border-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 8-Concept Visual Selector Strip */}
        <div
          data-testid="reference-concepts-grid"
          className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
        >
          {visibleConcepts.map((concept) => {
            const isSelected = activeConcept.id === concept.id;
            const verdict = VERDICT_META[concept.verdict];
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => setSelectedId(concept.id)}
                aria-pressed={isSelected}
                className={`group flex flex-col overflow-hidden rounded-2xl border-2 text-left transition-all duration-150 ${
                  isSelected
                    ? 'border-[#171717] bg-[#171717] text-white shadow-[4px_4px_0_#334DFF] -translate-y-1'
                    : 'border-[#171717]/25 bg-white text-[#171717] hover:border-[#171717] hover:-translate-y-0.5'
                }`}
              >
                <div className="relative overflow-hidden border-b border-[#171717]/15">
                  <ConceptTileCrop
                    concept={concept}
                    sheetSrc={sheetSrc}
                    className="aspect-[3/4] transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    style={{ backgroundColor: verdict.bg, color: verdict.text }}
                    className="absolute left-1.5 top-1.5 rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider border border-[#171717]/30"
                  >
                    {concept.index}
                  </span>
                </div>
                <div className="p-2.5">
                  <p className="font-display text-base font-black uppercase leading-tight tracking-tight truncate">
                    {concept.name}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1">
                    {concept.palette.slice(0, 4).map((swatch) => (
                      <span
                        key={swatch.hex}
                        style={{ backgroundColor: swatch.hex }}
                        className="h-2.5 w-2.5 rounded-full border border-[#171717]/30 shrink-0"
                        title={`${swatch.name} ${swatch.hex}`}
                      />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Concept Deep-Dive Breakdown Panel */}
        <div
          data-testid="active-concept-detail"
          className="mt-7 grid grid-cols-1 gap-6 rounded-[28px] border-2 border-[#171717] bg-white p-5 sm:p-7 lg:grid-cols-12 shadow-[8px_8px_0_#171717]"
        >
          {/* Left: Enlarged Side-by-Side Reference Frames (Hero + Homepage) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="overflow-hidden rounded-2xl border-2 border-[#171717]">
                <ConceptTileCrop
                  concept={activeConcept}
                  sheetSrc={REF_BOARD_HEROES}
                  className="aspect-[3/4]"
                />
                <p className="bg-[#171717] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white/85">
                  Hero Direction
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border-2 border-[#171717]">
                <ConceptTileCrop
                  concept={activeConcept}
                  sheetSrc={REF_BOARD_HOMEPAGES}
                  className="aspect-[3/4]"
                />
                <p className="bg-[#171717] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white/85">
                  Full Page System
                </p>
              </div>
            </div>

            {/* Color Swatches */}
            <div className="rounded-2xl border border-[#171717]/15 bg-[#F7F2E8] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#171717]/65 mb-2.5">
                EXTRACTED COLOR PALETTE
              </p>
              <div className="grid grid-cols-5 gap-2">
                {activeConcept.palette.map((c) => (
                  <div key={c.hex} className="flex flex-col items-start">
                    <div
                      style={{ backgroundColor: c.hex }}
                      className="h-10 w-full rounded-lg border border-[#171717]/30"
                    />
                    <span className="mt-1 font-mono text-[10px] font-bold text-[#171717]">
                      {c.hex}
                    </span>
                    <span className="text-[10px] leading-tight text-[#171717]/65 truncate w-full">
                      {c.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: 8-Dimension Art Director Critique */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/15 pb-4">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#334DFF]">
                      CONCEPT {activeConcept.index}
                    </span>
                    <span aria-hidden="true" className="text-[#171717]/35">
                      /
                    </span>
                    <span
                      style={{
                        backgroundColor: VERDICT_META[activeConcept.verdict].bg,
                        color: VERDICT_META[activeConcept.verdict].text,
                      }}
                      className="rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider border border-[#171717]"
                    >
                      {VERDICT_META[activeConcept.verdict].label}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-4xl sm:text-5xl font-black italic uppercase leading-none text-[#171717]">
                    {activeConcept.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#171717]/75">
                    {activeConcept.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F7F2E8]/70 p-4 border border-[#171717]/10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#334DFF]">
                    Core Identity &amp; Mood
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                    {activeConcept.identityAndMood}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F2E8]/70 p-4 border border-[#171717]/10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#334DFF]">
                    Typography Direction
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                    {activeConcept.typographyDirection}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F2E8]/70 p-4 border border-[#171717]/10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#334DFF]">
                    Photography &amp; Image Treatment
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                    {activeConcept.photographyTreatment}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F2E8]/70 p-4 border border-[#171717]/10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#334DFF]">
                    3D Objects, Textures &amp; Graphics
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                    {activeConcept.objectsAndTextures}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F2E8]/70 p-4 border border-[#171717]/10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#334DFF]">
                    Layout &amp; Composition
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                    {activeConcept.layoutAndComposition}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7F2E8]/70 p-4 border border-[#171717]/10">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#334DFF]">
                    Interaction &amp; Motion Opportunities
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                    {activeConcept.interactionOpportunities}
                  </p>
                </div>
              </div>
            </div>

            {/* Distinctive Edge + Verdict Rationale */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 border-t border-[#171717]/15 pt-4">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#FF4FA3] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717]">
                    What Makes It Distinctive
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-snug text-[#171717]/80">
                    {activeConcept.distinctiveFactor}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#334DFF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#171717]">
                    LOUDER® Art-Direction Verdict
                  </p>
                  <p className="mt-1 text-xs sm:text-sm leading-snug text-[#171717]/80">
                    {activeConcept.verdictRationale}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full Contact Sheet Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full 8-concept art direction contact sheet"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#171717]/90 p-4 sm:p-8"
        >
          <div className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-[24px] border-2 border-white/20 bg-[#171717] p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#CBFF38]">
                  COMPLETE 8-CONCEPT REFERENCE BOARDS
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSheetMode((prev) => (prev === 'heroes' ? 'homepages' : 'heroes'))
                  }
                  className="rounded-full border border-white/25 px-3 py-1 text-xs font-bold text-white hover:border-[#CBFF38] hover:text-[#CBFF38]"
                >
                  Switch to {sheetMode === 'heroes' ? 'Homepage Grid' : 'Hero Art Sheets'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close contact sheet lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#171717] hover:bg-[#CBFF38]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={sheetSrc}
              alt="All eight LOUDER Gen Z art direction reference boards"
              className="w-full h-auto rounded-xl border border-white/15"
            />
          </div>
        </div>
      )}
    </section>
  );
}
