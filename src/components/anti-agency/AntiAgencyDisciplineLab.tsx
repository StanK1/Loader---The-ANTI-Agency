import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../../data/studioData';
import { DISCIPLINE_LAB_EXTRAS } from '../../data/antiAgencyData';
import {
  BG_DISCIPLINE_EXTRAS,
  BG_SERVICES,
  UI_COPY,
  useLang,
} from '../../i18n/translations';
import { resolveItemByIdOrFirst } from '../../utils/studioLogic';
import { BrushUnderline } from '../FloatingObject';
import { MagneticButton } from '../MagneticButton';
import { SilverDuctTape } from './AntiAgencyHeroArt';

interface AntiAgencyDisciplineLabProps {
  onSelectService: (service: ServiceItem) => void;
}

export function AntiAgencyDisciplineLab({
  onSelectService,
}: AntiAgencyDisciplineLabProps) {
  const { lang } = useLang();
  const t = UI_COPY[lang].lab;
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);

  const activeService = resolveItemByIdOrFirst(SERVICES, activeId) ?? SERVICES[0];
  const baseExtra =
    DISCIPLINE_LAB_EXTRAS[activeService.id] ?? DISCIPLINE_LAB_EXTRAS['brand-strategy'];
  const bgService = lang === 'bg' ? BG_SERVICES[activeService.id] : undefined;
  const bgExtra = lang === 'bg' ? BG_DISCIPLINE_EXTRAS[activeService.id] : undefined;

  const displayTitle = bgService?.title ?? activeService.title;
  const displayTimeline = bgService?.timeline ?? activeService.timeline;
  const displayCode = bgExtra?.code ?? baseExtra.code;
  const displayMantra = bgExtra?.mantra ?? baseExtra.mantra;
  const displayOutputs = bgExtra?.outputs ?? baseExtra.outputs;
  const displayIdealFor = bgExtra?.idealFor ?? baseExtra.idealFor;

  return (
    <section
      id="services"
      aria-labelledby="discipline-lab-heading"
      className="relative scroll-mt-20 border-t-2 border-[#141414] bg-[#F3EFE6] py-16 md:py-24 text-[#141414] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 anti-newsprint-filter" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/70">
              {t.eyebrow}
            </p>
            <h2
              id="discipline-lab-heading"
              className="mt-2 font-display text-5xl sm:text-7xl lg:text-[84px] font-black uppercase leading-[0.86] tracking-[-0.03em] text-[#141414]"
            >
              {t.heading}
            </h2>
            <div className="mt-1.5 w-44 sm:w-52">
              <BrushUnderline color="#CBFF38" className="w-full h-3.5" />
            </div>
          </div>

          <p className="max-w-md font-mono text-xs sm:text-sm font-bold uppercase leading-relaxed tracking-[0.04em] text-[#141414]/80">
            {t.sub}
          </p>
        </div>

        {/* 12-Column Interactive Split */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: 4 Torn-Paper Service Strips echoing the Hero */}
          <div
            role="tablist"
            aria-label="Studio disciplines"
            className="flex flex-col gap-3 sm:gap-3.5 lg:col-span-5"
          >
            {SERVICES.map((service, index) => {
              const isSelected = service.id === activeService.id;
              const tabTitle = lang === 'bg' ? BG_SERVICES[service.id]?.title ?? service.title : service.title;
              const tiltClass =
                index % 2 === 0 ? '-rotate-[1.2deg] sm:-rotate-[1.8deg]' : 'rotate-[0.9deg] sm:rotate-[1.2deg]';
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(service.id)}
                  data-cursor="INSPECT"
                  style={{
                    clipPath:
                      'polygon(1.5% 4%, 98.5% 0%, 100% 38%, 98.5% 96%, 1.2% 100%, 0% 54%)',
                  }}
                  className={`group flex min-h-[54px] w-full items-center justify-between px-4 py-3.5 sm:px-6 sm:py-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#1B3BFF] ${tiltClass} ${
                    isSelected
                      ? 'bg-[#CBFF38] text-[#141414] translate-x-1 sm:translate-x-2 rotate-0 drop-shadow-[4px_5px_0_rgba(20,20,20,0.9)]'
                      : 'bg-[#F8F5EE] text-[#141414] drop-shadow-[0_4px_6px_rgba(0,0,0,0.22)] hover:bg-[#141414] hover:text-[#F3EFE6] sm:hover:translate-x-1.5'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-xs font-extrabold tracking-[0.14em] ${
                        isSelected
                          ? 'text-[#141414]'
                          : 'text-[#FF2090] group-hover:text-[#CBFF38]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="font-display text-[26px] sm:text-4xl font-black uppercase leading-none tracking-[-0.01em]">
                      {tabTitle}
                    </span>
                  </div>
                  <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              );
            })}

            <div className="mt-2 border-2 border-[#141414]/20 bg-[#F8F5EE] px-4 py-3 font-mono text-[11px] sm:text-xs font-bold uppercase leading-relaxed text-[#141414]/85">
              {t.note}
            </div>
          </div>

          {/* Right 7 Columns: Taped Studio Spec Sheet */}
          <div className="relative lg:col-span-7">
            {/* Silver Duct Tape Corners */}
            <SilverDuctTape className="absolute -left-2 -top-3 sm:-left-5 sm:-top-4 z-20 h-6 w-14 sm:h-8 sm:w-22 -rotate-[22deg]" />
            <SilverDuctTape className="absolute -right-2 -top-2.5 sm:-right-4 sm:-top-3 z-20 h-6 w-14 sm:h-8 sm:w-20 rotate-[18deg]" />

            <div
              role="tabpanel"
              aria-label={`${displayTitle} specification sheet`}
              className="relative border-2 border-[#141414] bg-[#F8F5EE] p-5 sm:p-8 lg:p-10 shadow-[6px_6px_0_#141414] sm:shadow-[8px_8px_0_#141414]"
            >
              {/* Colored Spec Top Accent Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#141414] pb-3.5 sm:pb-4">
                <span
                  className="px-2.5 py-1 sm:px-3 font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.14em]"
                  style={{
                    backgroundColor: baseExtra.accent,
                    color: baseExtra.ink,
                  }}
                >
                  {displayCode}
                </span>
                <span className="font-mono text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.1em] text-[#141414]">
                  {t.timelineLabel} {displayTimeline.toUpperCase()}
                </span>
              </div>

              {/* Discipline Title & Mantra */}
              <h3 className="mt-5 sm:mt-6 font-display text-4xl sm:text-6xl font-black italic uppercase leading-[0.88] tracking-[-0.02em] text-[#141414]">
                {displayTitle}
              </h3>
              <p className="mt-2.5 sm:mt-3 font-sans text-base sm:text-xl font-bold leading-snug text-[#141414]">
                {displayMantra}
              </p>

              {/* Deliverables Matrix */}
              <div className="mt-6 sm:mt-7 border-t-2 border-[#141414]/15 pt-5 sm:pt-6">
                <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#141414]/65">
                  {t.whatWeMake}
                </p>
                <ul className="mt-3.5 sm:mt-4 grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                  {displayOutputs.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 border border-[#141414]/20 bg-[#F3EFE6] p-3"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center bg-[#141414] text-[#CBFF38]">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <span className="font-sans text-sm font-semibold leading-snug text-[#141414]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Ideal For + Direct Brief CTA */}
              <div className="mt-7 sm:mt-8 flex flex-col gap-4 sm:gap-5 border-t-2 border-[#141414] pt-5 sm:pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="block font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#141414]/60">
                    {t.builtFor}
                  </span>
                  <span className="mt-0.5 block font-sans text-sm font-bold text-[#141414]">
                    {displayIdealFor}
                  </span>
                </div>

                <MagneticButton
                  onClick={() => onSelectService(activeService)}
                  cursorLabel="BRIEF"
                  className="inline-flex min-h-[48px] w-full sm:w-auto shrink-0 items-center justify-center gap-2 border-2 border-[#141414] bg-[#141414] px-6 py-3 font-display text-2xl font-black italic uppercase leading-none tracking-[0.02em] text-[#CBFF38] shadow-[4px_4px_0_#FF2090] transition-colors duration-150 hover:bg-[#FF2090] hover:text-white hover:shadow-[4px_4px_0_#141414] group"
                >
                  <span>{t.cta}</span>
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
