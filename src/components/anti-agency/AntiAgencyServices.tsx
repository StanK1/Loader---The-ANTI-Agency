import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Megaphone, Monitor, Plus, Minus } from 'lucide-react';
import { ANTI_AGENCY_SERVICE_STYLES } from '../../data/antiAgencyData';
import { SERVICES, type ServiceItem } from '../../data/studioData';
import { BrushUnderline } from '../FloatingObject';

gsap.registerPlugin(ScrollTrigger);

interface AntiAgencyServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

function DisciplineIcon({
  name,
  color,
}: {
  name: ServiceItem['iconName'];
  color: string;
}) {
  if (name === 'chess') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="w-7 h-7">
        <path
          d="M9 27H23M10 23H22L20.5 19C20.5 19 23 15.5 22.5 11C22 7.5 19 5.5 15.5 5.5L13.5 4L13 7C10.5 8 9 10.5 8.5 13L11.5 14L13.5 12.5C13.5 15 11.5 17 10 23Z"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14.5" cy="9.5" r="1.2" fill={color} />
      </svg>
    );
  }
  if (name === 'layers') {
    return <Layers className="w-7 h-7 stroke-[2.2]" style={{ color }} aria-hidden="true" />;
  }
  if (name === 'monitor') {
    return <Monitor className="w-7 h-7 stroke-[2.2]" style={{ color }} aria-hidden="true" />;
  }
  return <Megaphone className="w-7 h-7 stroke-[2.2]" style={{ color }} aria-hidden="true" />;
}

export function AntiAgencyServices({ onSelectService }: AntiAgencyServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.anti-service-card', {
        y: 16,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'y',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#F3EFE6] pt-4 pb-16 sm:pt-6 sm:pb-24 text-[#141414]"
    >
      <div className="pointer-events-none absolute inset-0 louder-grain opacity-50" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Asymmetric Heading Column */}
          <div className="lg:col-span-3 flex flex-col justify-start">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141414]/65 mb-2">
              05 / STUDIO CAPABILITIES
            </p>
            <h2 className="font-display text-[clamp(3.6rem,6.4vw,5.2rem)] font-black italic uppercase leading-[0.84] tracking-[-0.025em] text-[#141414]">
              WHAT
              <br />
              WE DO.
            </h2>
            <div className="mt-2 w-40">
              <BrushUnderline color="#CBFF38" className="w-full h-3.5" />
            </div>
            <p className="mt-4 max-w-[260px] text-sm font-medium leading-relaxed text-[#141414]/80">
              Four core disciplines built to cut through polite industry noise. Click any discipline to brief us directly.
            </p>
          </div>

          {/* Right 4 Zine-Collage Service Tiles */}
          <div className="lg:col-span-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {SERVICES.map((service) => {
              const style = ANTI_AGENCY_SERVICE_STYLES[service.id] ?? {
                id: service.id,
                index: '01',
                bgColor: service.bgColor,
                textColor: '#141414',
                mutedTextColor: 'rgba(20,20,20,0.8)',
                accentBadgeBg: '#141414',
                accentBadgeText: '#CBFF38',
                tapeColor: '#E5DFD2',
              };
              const isExpanded = expandedId === service.id;

              return (
                <div
                  key={service.id}
                  style={{
                    backgroundColor: style.bgColor,
                    color: style.textColor,
                  }}
                  className="anti-service-card relative flex flex-col justify-between border-2 border-[#141414] p-6 shadow-[6px_6px_0_#141414] transition-transform duration-200 hover:-translate-y-1"
                >
                  {/* Decorative Masking Tape Strip at Top Corner */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: style.tapeColor }}
                    className="pointer-events-none absolute -top-2.5 right-6 h-5 w-16 rotate-3 border border-[#141414]/40 opacity-90"
                  />

                  {/* Top Row: Editorial Number + Icon + Direct Brief Trigger */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-extrabold tracking-[0.12em] opacity-80">
                        {style.index}.
                      </span>
                      <DisciplineIcon name={service.iconName} color={style.textColor} />
                    </div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] opacity-80">
                      {service.timeline}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-6">
                    <h3 className="font-display text-4xl font-black italic uppercase leading-[0.9] tracking-[-0.02em]">
                      {service.title}
                    </h3>
                    <p
                      className="mt-2.5 text-sm font-semibold leading-snug"
                      style={{ color: style.mutedTextColor }}
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* Expandable Capabilities List */}
                  {isExpanded && (
                    <ul
                      className="mt-4 space-y-1.5 border-t border-current/25 pt-3.5 text-xs font-semibold"
                      style={{ color: style.textColor }}
                    >
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-center gap-2">
                          <span aria-hidden="true" className="font-mono font-black">
                            +
                          </span>
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Bottom Interactive Controls */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-current/20 pt-4">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : service.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
                    >
                      {isExpanded ? (
                        <>
                          <Minus className="w-3.5 h-3.5" />
                          <span>Hide Deliverables</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>See Deliverables</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      data-cursor="INQUIRE"
                      aria-label={`Start a ${service.title} project`}
                      style={{
                        backgroundColor: style.accentBadgeBg,
                        color: style.accentBadgeText,
                      }}
                      className="inline-flex items-center gap-1.5 border-2 border-[#141414] px-3.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] transition-transform duration-150 hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
                    >
                      <span>BRIEF THIS</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
