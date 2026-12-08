import { ArrowRight, CheckCircle2, MinusCircle, Sparkles, XCircle } from 'lucide-react';
import {
  CREATIVE_DIRECTIONS,
  HOMEPAGE_TRANSLATION,
  IMAGERY_PILLARS,
  KEY_VISUAL_PLASTIC_DREAM,
  KEY_VISUAL_PLAYGROUND,
  REFERENCE_CONCEPTS,
} from '../../data/explorationData';

interface ImageryAndSynthesisProps {
  onSwitchToBaseline: () => void;
}

export function ImageryAndSynthesis({ onSwitchToBaseline }: ImageryAndSynthesisProps) {
  return (
    <>
      {/* ==================== CHAPTER 03: IMAGERY ART DIRECTION ==================== */}
      <section id="imagery" className="py-14 sm:py-20 border-b border-[#171717]/15">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#334DFF]">
              03. IMAGERY &amp; VISUAL STORYTELLING OVERHAUL
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.8rem,5.5vw,4.5rem)] font-black italic uppercase leading-[0.9] tracking-[-0.02em] text-[#171717]">
              KILL STOCK CLICHÉS. SHOOT CULTURE.
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-[#171717]/75">
              Every frame across LOUDER® must earn its space—retiring repetitive AI-smooth faces and random decorative stickers in favor of art-directed editorial photography, sculptural chrome/glass 3D, experimental product stills, and authentic studio contact sheets.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {IMAGERY_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="flex flex-col overflow-hidden rounded-[24px] border-2 border-[#171717] bg-white shadow-[5px_5px_0_#171717]"
              >
                <div className="relative h-48 overflow-hidden border-b-2 border-[#171717] bg-[#141414]">
                  <img
                    src={pillar.asset}
                    alt={pillar.title}
                    style={{ objectPosition: pillar.objectPosition }}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded bg-[#171717] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#CBFF38]">
                    {pillar.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-2xl font-black uppercase leading-none text-[#171717]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm font-medium leading-relaxed text-[#171717]/80">
                      {pillar.purpose}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-[#171717]/15 pt-3.5 text-xs">
                    <div className="flex items-start gap-2">
                      <XCircle className="w-4 h-4 shrink-0 text-[#D91656] mt-0.5" />
                      <p className="text-[#171717]/80">
                        <strong className="font-extrabold text-[#171717]">Retire:</strong>{' '}
                        {pillar.avoid}
                      </p>
                    </div>
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1F8A4C] mt-0.5" />
                      <p className="text-[#171717]/80">
                        <strong className="font-extrabold text-[#171717]">Adopt:</strong>{' '}
                        {pillar.adopt}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CHAPTER 04: COMPARISON & FINAL RECOMMENDATION ==================== */}
      <section id="recommendation" className="py-14 sm:py-20 bg-[#F7F2E8]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FF4FA3]">
              04. STRATEGIC EVALUATION &amp; FINAL RECOMMENDATION
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.8rem,5.5vw,4.5rem)] font-black italic uppercase leading-[0.9] tracking-[-0.02em] text-[#171717]">
              COMPARISON &amp; THE VERDICT.
            </h2>
          </div>

          {/* Side-by-Side 3-Direction Comparison */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {CREATIVE_DIRECTIONS.map((dir) => (
              <div
                key={dir.id}
                className={`flex flex-col justify-between rounded-[24px] border-2 border-[#171717] p-6 ${
                  dir.recommended
                    ? 'bg-[#171717] text-white shadow-[8px_8px_0_#CBFF38]'
                    : 'bg-white text-[#171717]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold uppercase tracking-[0.12em] ${
                        dir.recommended ? 'text-[#CBFF38]' : 'text-[#334DFF]'
                      }`}
                    >
                      {dir.code}
                    </span>
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded ${
                        dir.recommended
                          ? 'bg-[#CBFF38] text-[#171717]'
                          : 'bg-[#F7F2E8] text-[#171717] border border-[#171717]/20'
                      }`}
                    >
                      Longevity: {dir.longevityScore}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-4xl font-black italic uppercase leading-none">
                    {dir.name}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      dir.recommended ? 'text-white/80' : 'text-[#171717]/75'
                    }`}
                  >
                    {dir.manifesto}
                  </p>

                  {/* Strengths */}
                  <div className="mt-5">
                    <p
                      className={`font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${
                        dir.recommended ? 'text-[#CBFF38]' : 'text-[#1F8A4C]'
                      }`}
                    >
                      STRENGTHS
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs sm:text-sm">
                      {dir.strengths.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <span aria-hidden="true" className="font-bold">
                            +
                          </span>
                          <span className={dir.recommended ? 'text-white/90' : 'text-[#171717]/85'}>
                            {s}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="mt-4">
                    <p
                      className={`font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${
                        dir.recommended ? 'text-[#FF4FA3]' : 'text-[#D91656]'
                      }`}
                    >
                      TRADE-OFFS &amp; RISKS
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs sm:text-sm">
                      {dir.weaknesses.map((w) => (
                        <li key={w} className="flex items-start gap-2">
                          <span aria-hidden="true" className="font-bold">
                            −
                          </span>
                          <span className={dir.recommended ? 'text-white/80' : 'text-[#171717]/80'}>
                            {w}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={`mt-5 border-t pt-4 text-xs ${
                    dir.recommended ? 'border-white/15 text-white/75' : 'border-[#171717]/15 text-[#171717]/75'
                  }`}
                >
                  <strong className={dir.recommended ? 'text-white' : 'text-[#171717]'}>
                    Best Client Fit:
                  </strong>{' '}
                  {dir.clientFit}
                </div>
              </div>
            ))}
          </div>

          {/* Selected Refined Identity Callout */}
          <div className="rounded-[28px] border-2 border-[#171717] bg-[#1450FF] p-6 sm:p-9 text-white shadow-[8px_8px_0_#171717]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#CBFF38] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.1em] text-[#171717]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SELECTED DIRECTION FOR LOUDER®</span>
                </div>
                <h3 className="mt-4 font-display text-4xl sm:text-6xl font-black italic uppercase leading-[0.88] text-white">
                  DIRECTION A+ : <span className="text-[#CBFF38]">DIGITAL PLAYGROUND.</span>
                </h3>
                <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-white/95">
                  Lead LOUDER® with <strong>Direction A (Digital Playground)</strong> as the unmistakable core—vibrant cobalt/cream daylight energy, kinetic condensed typography, spring-physics micro-interactions, and surreal 3D compositions—then elevate it with <strong>Plastic Paradise’s hyper-tactile chrome &amp; glossy vinyl 3D craft</strong>, <strong>Future Nostalgia’s metallic precision</strong>, and <strong>Anti-Agency’s art-directed editorial portrait photography</strong>.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  Upgrading cartoon stickers into sculptural chrome/vinyl 3D artifacts and genuine high-fashion photography keeps all the joyful, high-voltage energy of Digital Playground while giving it award-winning agency polish.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#171717]">
                  <img
                    src={KEY_VISUAL_PLAYGROUND}
                    alt="Digital Playground fashion portrait and chrome 3D objects"
                    className="h-44 w-full object-cover"
                  />
                  <p className="px-3 py-2 font-mono text-[10px] font-bold uppercase text-[#CBFF38]">
                    65% DIGITAL PLAYGROUND CORE
                  </p>
                </div>
                <div className="overflow-hidden rounded-2xl border-2 border-[#171717] bg-[#171717]">
                  <img
                    src={KEY_VISUAL_PLASTIC_DREAM}
                    alt="Glossy inflatable vinyl and iridescent 3D material craft"
                    className="h-44 w-full object-cover"
                  />
                  <p className="px-3 py-2 font-mono text-[10px] font-bold uppercase text-[#FF4FA3]">
                    35% CHROME &amp; GLOSS 3D CRAFT
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 8-Reference Retain / Combine / Reject Decision Map */}
          <div className="rounded-[24px] border-2 border-[#171717] bg-white p-5 sm:p-7">
            <h3 className="font-display text-3xl sm:text-4xl font-black italic uppercase leading-none text-[#171717]">
              8-CONCEPT RETAIN / COMBINE / REJECT MATRIX
            </h3>
            <div className="mt-5 divide-y divide-[#171717]/15">
              {REFERENCE_CONCEPTS.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-1 gap-2 py-3.5 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-3 flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#334DFF]">
                      {c.index}
                    </span>
                    <span className="font-display text-2xl font-black uppercase text-[#171717]">
                      {c.name}
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    {c.verdict === 'retain' && (
                      <span className="inline-flex items-center gap-1 rounded bg-[#CBFF38] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#171717] border border-[#171717]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> RETAIN CORE
                      </span>
                    )}
                    {c.verdict === 'combine' && (
                      <span className="inline-flex items-center gap-1 rounded bg-[#B7A0FF] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-[#171717] border border-[#171717]">
                        <MinusCircle className="w-3.5 h-3.5" /> COMBINE
                      </span>
                    )}
                    {c.verdict === 'reject' && (
                      <span className="inline-flex items-center gap-1 rounded bg-[#171717] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-white">
                        <XCircle className="w-3.5 h-3.5" /> REJECT / LIMIT
                      </span>
                    )}
                  </div>
                  <p className="md:col-span-7 text-xs sm:text-sm leading-relaxed text-[#171717]/80">
                    {c.verdictRationale}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section-by-Section Homepage Translation Blueprint */}
          <div className="rounded-[24px] border-2 border-[#171717] bg-[#171717] p-5 sm:p-7 text-white">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#CBFF38]">
                  TRANSLATION BLUEPRINT · READY FOR PHASE 2 APPROVAL
                </p>
                <h3 className="mt-1 font-display text-3xl sm:text-5xl font-black italic uppercase leading-none">
                  HOW IT TRANSLATES INTO THE EXISTING HOMEPAGE
                </h3>
              </div>
              <button
                type="button"
                onClick={onSwitchToBaseline}
                className="inline-flex items-center gap-2 rounded-full bg-[#CBFF38] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] hover:bg-[#dcff73] transition-colors whitespace-nowrap"
              >
                <span>Compare Against Preserved Baseline</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {HOMEPAGE_TRANSLATION.map((step) => (
                <div
                  key={step.sectionNumber}
                  className="rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-black italic uppercase text-[#CBFF38]">
                      {step.sectionNumber}. {step.sectionName}
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
                      {step.sourceInfluence}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs text-white/60 leading-relaxed">
                    <strong className="text-white/80">Baseline:</strong> {step.baselineState}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-white/95 leading-relaxed">
                    <strong className="text-[#FF4FA3]">Refined Direction:</strong>{' '}
                    {step.refinedUpgrade}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
