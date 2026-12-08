import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STUDIO_STATS } from '../data/studioData';
import { formatCounterValue } from '../utils/studioLogic';
import { DoodleCrown, FloatingObject } from './FloatingObject';

gsap.registerPlugin(ScrollTrigger);

export function Statistics() {
  const sectionRef = useRef<HTMLElement>(null);
  const [displayValues, setDisplayValues] = useState<string[]>(() =>
    STUDIO_STATS.map((s) => `${s.target}${s.suffix}`)
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) {
      return;
    }

    const animState = { progress: 0 };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(animState, {
            progress: 1,
            duration: 1.35,
            ease: 'power2.out',
            onUpdate: () => {
              setDisplayValues(
                STUDIO_STATS.map((s) =>
                  formatCounterValue(animState.progress, s.target, s.suffix)
                )
              );
            },
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="LOUDER studio statistics"
      className="relative overflow-hidden bg-[#171717] text-white"
    >
      {/* Torn zine paper top edge transitioning from Cream #F7F2E8 */}
      <svg
        viewBox="0 0 1440 34"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-5 sm:h-7 fill-[#F7F2E8] -mt-px"
      >
        <path d="M0,0 L1440,0 L1440,14 L1385,22 L1315,10 L1245,24 L1170,13 L1085,26 L995,12 L910,20 L820,8 L740,22 L650,12 L560,25 L475,14 L390,23 L300,11 L215,24 L130,10 L55,20 L0,12 Z" />
      </svg>

      {/* Subtle noise texture */}
      <div className="pointer-events-none absolute inset-0 louder-grain opacity-40" aria-hidden="true" />

      {/* Decorative top-right checkerboard corner accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-0 top-1 w-20 h-20 opacity-90 rotate-12 translate-x-4"
      >
        <svg viewBox="0 0 80 80" className="w-full h-full">
          <rect x="0" y="0" width="20" height="20" fill="#F7F2E8" />
          <rect x="40" y="0" width="20" height="20" fill="#F7F2E8" />
          <rect x="20" y="20" width="20" height="20" fill="#F7F2E8" />
          <rect x="60" y="20" width="20" height="20" fill="#F7F2E8" />
          <rect x="0" y="40" width="20" height="20" fill="#F7F2E8" />
          <rect x="40" y="40" width="20" height="20" fill="#F7F2E8" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-4">
          {/* Left Lime Hand-Drawn Crown */}
          <FloatingObject
            duration={5.4}
            yRange={6}
            rotateRange={8}
            className="hidden xl:block shrink-0 -rotate-12"
          >
            <DoodleCrown color="#CBFF38" className="w-16 h-12" />
          </FloatingObject>

          {/* 4 Animated Stats separated by Acid Lime Slashes */}
          <div className="grid w-full grid-cols-2 gap-y-8 gap-x-6 lg:flex lg:flex-1 lg:items-center lg:justify-around">
            {STUDIO_STATS.map((stat, idx) => (
              <div key={stat.id} className="flex items-center gap-4 lg:gap-6">
                <div className="flex items-center gap-3">
                  <span className="font-display text-5xl sm:text-[56px] font-black italic leading-none tracking-[-0.02em] text-white tabular-nums">
                    {displayValues[idx]}
                  </span>
                  <div className="flex flex-col text-[11px] sm:text-xs font-extrabold uppercase leading-[1.2] tracking-[0.06em] text-white/90">
                    <span>{stat.line1}</span>
                    <span>{stat.line2}</span>
                  </div>
                </div>

                {/* Acid Lime Diagonal Divider between stats on desktop */}
                {idx < STUDIO_STATS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:inline-block h-11 w-[2.5px] rotate-[22deg] bg-[#CBFF38]/85 ml-2 xl:ml-5"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Right Lime Hand-Drawn X Accent */}
          <FloatingObject
            duration={6.2}
            delay={0.3}
            yRange={6}
            rotateRange={12}
            className="hidden xl:block shrink-0"
          >
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11">
              <path
                d="M10 10L38 38M38 10L10 38"
                stroke="#CBFF38"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>
          </FloatingObject>
        </div>
      </div>

      {/* Torn zine paper bottom edge transitioning into Electric Blue CTA #334DFF */}
      <svg
        viewBox="0 0 1440 30"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block w-full h-5 sm:h-6 fill-[#334DFF] -mb-px"
      >
        <path d="M0,30 L1440,30 L1440,12 L1360,20 L1275,8 L1190,22 L1095,10 L1005,21 L920,9 L830,19 L745,7 L655,20 L570,11 L480,22 L385,9 L295,18 L200,8 L110,20 L35,10 L0,16 Z" />
      </svg>
    </section>
  );
}
