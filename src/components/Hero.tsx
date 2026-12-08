import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { HERO_MASCOT_IMG } from '../data/studioData';
import { CutoutImage } from './CutoutImage';
import {
  BrushUnderline,
  CheckerboardRibbon,
  DoodleCrown,
  DoodleMotionLines,
  FloatingObject,
  GlossyStar3D,
  LimeStarburst,
  PixelCursorArt,
  SmileyFlower3D,
  StackedTagStickers,
  WireframeGlobe,
} from './FloatingObject';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onExploreWork: () => void;
  onHowWeThink: () => void;
}

export function Hero({ onExploreWork, onHowWeThink }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const parallaxLayerRef = useRef<HTMLDivElement>(null);
  const mascotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-word', {
        y: 44,
        opacity: 0,
        rotate: -4,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        delay: 0.28,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-pop', {
        scale: 0.82,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        delay: 0.15,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    // Mouse-responsive subtle parallax on desktop
    const handlePointerMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024 || !heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (mascotRef.current) {
        gsap.to(mascotRef.current, {
          x: nx * 20,
          y: ny * 16,
          rotate: nx * 4,
          duration: 0.65,
          ease: 'power2.out',
        });
      }
      if (parallaxLayerRef.current) {
        gsap.to(parallaxLayerRef.current, {
          x: -nx * 14,
          y: -ny * 10,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    };

    const node = heroRef.current;
    node.addEventListener('mousemove', handlePointerMove);

    return () => {
      node.removeEventListener('mousemove', handlePointerMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden hero-airbrush pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16"
    >
      {/* Animated subtle grain overlay */}
      <div className="pointer-events-none absolute inset-0 louder-grain opacity-75" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-4">
          {/* LEFT COLUMN: Giant Expressive Typography + CTAs */}
          <div className="lg:col-span-6 xl:col-span-6 relative z-20">
            <h1 className="font-display font-black italic uppercase tracking-[-0.025em] leading-[0.86] select-none">
              {/* Line 1: WE MAKE + Motion Lines */}
              <span className="flex items-start gap-2 sm:gap-3">
                <span className="hero-word inline-block text-[clamp(4.4rem,10.5vw,7.8rem)] text-[#171717]">
                  WE MAKE
                </span>
                <span className="hero-pop inline-block mt-1 sm:mt-2 shrink-0">
                  <DoodleMotionLines color="#171717" className="w-8 h-8 sm:w-11 sm:h-11" />
                </span>
              </span>

              {/* Line 2: GOOD (Electric Blue) + NOISE. (Hot Pink + Brush Underline) */}
              <span className="mt-1 flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
                <span className="hero-word inline-block text-[clamp(4.4rem,10.5vw,7.8rem)] text-[#334DFF]">
                  GOOD
                </span>
                <span className="hero-word relative inline-block text-[clamp(4.4rem,10.5vw,7.8rem)] text-[#FF4FA3]">
                  NOISE.
                  <span className="pointer-events-none absolute -bottom-2 left-0 right-1">
                    <BrushUnderline color="#FF4FA3" className="w-full h-3.5 sm:h-4.5" />
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero-fade mt-7 max-w-[440px] text-lg sm:text-[21px] font-semibold leading-[1.35] text-[#171717]">
              Independent creative studio for brands that refuse to blend in.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="hero-fade mt-7 flex flex-wrap items-center gap-5 sm:gap-7">
              <MagneticButton
                onClick={onExploreWork}
                cursorLabel="WORK"
                className="rounded-full bg-[#171717] px-6 py-3.5 text-xs sm:text-sm font-extrabold tracking-[0.06em] text-white transition-all duration-200 hover:bg-[#334DFF] hover:shadow-[0_10px_24px_rgba(51,77,255,0.34)] active:scale-95 group"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <button
                type="button"
                onClick={onHowWeThink}
                data-cursor="READ"
                className="inline-flex items-center min-h-[44px] text-xs sm:text-sm font-extrabold tracking-[0.06em] text-[#171717] underline decoration-[2.5px] underline-offset-[6px] transition-colors hover:text-[#334DFF] hover:decoration-[#FF4FA3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#334DFF]"
              >
                HOW WE THINK
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Dynamic 3D Playground Collage */}
          <div className="lg:col-span-6 xl:col-span-6 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[470px] flex items-center justify-center">
            {/* Back & accent parallax layer: tighter overlapping composition around the mascot */}
            <div ref={parallaxLayerRef} className="pointer-events-none absolute inset-0">
              <FloatingObject
                duration={7.2}
                yRange={8}
                rotateRange={7}
                className="hero-pop absolute top-0 left-10 sm:left-16 z-0"
              >
                <LimeStarburst className="w-40 h-40 sm:w-52 sm:h-52 opacity-95" />
              </FloatingObject>

              <FloatingObject
                duration={6.4}
                delay={0.4}
                yRange={7}
                rotateRange={3}
                className="hero-pop absolute top-4 left-20 sm:left-28 z-10"
              >
                <CheckerboardRibbon className="w-56 sm:w-72 h-auto" />
              </FloatingObject>

              {/* Hand-drawn doodle crown tucked beside left earcup */}
              <FloatingObject
                duration={4.8}
                delay={0.2}
                yRange={8}
                rotateRange={10}
                className="hero-pop absolute top-32 left-10 sm:left-16 z-20 -rotate-12"
              >
                <DoodleCrown color="#171717" className="w-12 h-10 sm:w-14 sm:h-12" />
              </FloatingObject>

              {/* Top-right glossy 3D orange star overlapping right of checkerboard */}
              <FloatingObject
                duration={5.2}
                delay={0.5}
                yRange={12}
                rotateRange={11}
                className="hero-pop absolute -top-2 right-6 sm:right-12 z-30"
              >
                <GlossyStar3D className="w-28 h-28 sm:w-36 sm:h-36" />
              </FloatingObject>

              {/* Bottom-left glossy 3D pink smiley flower nestled against mascot base */}
              <FloatingObject
                duration={5.8}
                delay={0.7}
                yRange={10}
                rotateRange={9}
                className="hero-pop absolute bottom-4 left-4 sm:left-10 z-30"
              >
                <SmileyFlower3D className="w-28 h-28 sm:w-32 sm:h-32" />
              </FloatingObject>

              {/* Right stacked lavender zine stickers */}
              <FloatingObject
                duration={6.8}
                delay={0.3}
                yRange={6}
                rotateRange={2}
                className="hero-pop hidden sm:block absolute top-32 right-2 lg:right-0 z-20"
              >
                <StackedTagStickers />
              </FloatingObject>

              {/* Bottom-right wireframe lime globe */}
              <FloatingObject
                duration={6.0}
                delay={0.9}
                yRange={9}
                rotateRange={14}
                className="hero-pop absolute bottom-0 right-14 sm:right-20 z-20"
              >
                <WireframeGlobe className="w-24 h-24 sm:w-28 sm:h-28" />
              </FloatingObject>

              {/* Retro pixel arrow pointer overlapping lower-right of mascot */}
              <FloatingObject
                duration={4.4}
                delay={0.6}
                yRange={7}
                rotateRange={6}
                className="hero-pop absolute bottom-6 right-32 sm:right-40 z-30"
              >
                <PixelCursorArt className="w-11 h-14 sm:w-12 sm:h-14" />
              </FloatingObject>
            </div>

            {/* Centerpiece: Glossy 3D Electric Blue Headphones Mascot (transparent cutout) */}
            <div ref={mascotRef} className="hero-pop relative z-20 w-[275px] sm:w-[345px] lg:w-[385px] translate-y-4 select-none">
              <FloatingObject duration={4.6} yRange={9} rotateRange={2.5} scaleRange={0.02}>
                <CutoutImage
                  src={HERO_MASCOT_IMG}
                  alt="LOUDER electric blue 3D mascot wearing studio headphones"
                  tolerance={44}
                  className="w-full h-auto drop-shadow-[0_22px_28px_rgba(51,77,255,0.28)]"
                />
              </FloatingObject>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
