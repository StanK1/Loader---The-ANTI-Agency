import { ArrowLeft, Compass } from 'lucide-react';
import { ReferenceAudit } from './ReferenceAudit';
import { DirectionExplorer } from './DirectionExplorer';
import { ImageryAndSynthesis } from './ImageryAndSynthesis';

interface VisualDirectionExplorationProps {
  onSwitchToBaseline: () => void;
}

const CHAPTERS = [
  { label: '01. 8-Concept Audit', href: '#audit' },
  { label: '02. Three Directions', href: '#directions' },
  { label: '03. Imagery Overhaul', href: '#imagery' },
  { label: '04. Verdict & Blueprint', href: '#recommendation' },
];

export function VisualDirectionExploration({
  onSwitchToBaseline,
}: VisualDirectionExplorationProps) {
  return (
    <div className="min-h-screen bg-[#F7F2E8] text-[#171717]">
      {/* Exploration Cover Header */}
      <section className="relative overflow-hidden bg-[#171717] text-white border-b-2 border-[#171717] py-10 sm:py-14">
        <div className="pointer-events-none absolute inset-0 louder-grain opacity-40" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#CBFF38]">
                <Compass className="w-4 h-4" />
                <span>LOUDER® ART DIRECTION WORKSPACE · EXPLORATION PHASE</span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(3.2rem,7vw,5.8rem)] font-black italic uppercase leading-[0.86] tracking-[-0.025em]">
                VISUAL DIRECTION{' '}
                <span className="text-[#FF4FA3]">EXPLORATION.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-white/80">
                Systematic visual study of all eight Gen Z art-direction concepts, three fully composed creative directions with live alternative homepage prototypes, an imagery overhaul, and a strategic recommendation—while preserving the original LOUDER® homepage untouched as baseline.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              <button
                type="button"
                onClick={onSwitchToBaseline}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/25 bg-white/10 px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-white hover:border-[#CBFF38] hover:text-[#CBFF38] transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>View Preserved Baseline Site</span>
              </button>
              <span className="font-mono text-[11px] text-white/55">
                Baseline preserved · Final redesign not yet implemented
              </span>
            </div>
          </div>

          {/* Chapter Jump Navigation */}
          <nav
            aria-label="Exploration chapters"
            className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/15 pt-5"
          >
            {CHAPTERS.map((ch) => (
              <a
                key={ch.href}
                href={ch.href}
                className="rounded-full border border-white/20 bg-white/5 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-white/90 hover:border-[#CBFF38] hover:bg-[#CBFF38] hover:text-[#171717] transition-colors whitespace-nowrap"
              >
                {ch.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <main>
        <ReferenceAudit />
        <DirectionExplorer />
        <ImageryAndSynthesis onSwitchToBaseline={onSwitchToBaseline} />
      </main>
    </div>
  );
}
