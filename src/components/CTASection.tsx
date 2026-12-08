import { ArrowUpRight } from 'lucide-react';
import { CTA_BUST_IMG } from '../data/studioData';
import { CutoutImage } from './CutoutImage';
import { DoodleMotionLines, FloatingObject } from './FloatingObject';
import { MagneticButton } from './MagneticButton';

interface CTASectionProps {
  onOpenContact: () => void;
}

export function CTASection({ onOpenContact }: CTASectionProps) {
  return (
    <section
      id="contact"
      aria-label="Start a project with LOUDER"
      className="relative overflow-hidden cta-cobalt-bg pt-12 pb-12 sm:pt-14 sm:pb-14 lg:py-10"
    >
      {/* Subtle zine grain texture */}
      <div className="pointer-events-none absolute inset-0 louder-grain opacity-45" aria-hidden="true" />

      {/* Decorative starburst / paint accents behind sculpture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#FF4FA3]/30 blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: Giant Slanted Headline */}
          <div className="lg:col-span-6">
            <h2 className="font-display font-black italic uppercase leading-[0.88] tracking-[-0.025em] text-[clamp(2.8rem,5.6vw,4.55rem)]">
              <span className="block text-white">GOT A BIG IDEA?</span>
              <span className="mt-1 inline-flex items-center gap-x-2.5 flex-wrap sm:flex-nowrap">
                <span className="text-white">LET&apos;S</span>
                <span className="text-[#CBFF38] whitespace-nowrap">MAKE A SCENE.</span>
                <span className="inline-block shrink-0 -translate-y-1">
                  <DoodleMotionLines color="#FF4FA3" className="w-8 h-8 sm:w-9 sm:h-9" />
                </span>
              </span>
            </h2>
          </div>

          {/* Center: Copy & Bright Lime CTA */}
          <div className="lg:col-span-3 flex flex-col items-start gap-5">
            <p className="max-w-[260px] text-sm sm:text-base font-medium leading-relaxed text-white/95">
              Whether it&apos;s a brand, a product or a wild campaign — we&apos;re in.
            </p>
            <MagneticButton
              onClick={onOpenContact}
              cursorLabel="TALK"
              className="rounded-full bg-[#CBFF38] px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-[0.08em] text-[#171717] shadow-[0_10px_24px_rgba(23,23,23,0.28)] transition-all duration-150 hover:bg-[#dcff73] hover:scale-[1.03] active:scale-95 group"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Right: Floating Marble Bust with Hot Pink Lightning Sunglasses */}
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
                className="w-full h-auto drop-shadow-[0_16px_26px_rgba(23,23,23,0.38)]"
              />
            </FloatingObject>
          </div>
        </div>
      </div>
    </section>
  );
}
