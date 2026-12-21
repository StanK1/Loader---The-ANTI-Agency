import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/studioData';
import { filterProjects } from '../../utils/studioLogic';
import { HotPinkBrushStroke, SilverDuctTape } from './AntiAgencyHeroArt';

interface AntiAgencyDossierProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: ('All' | ProjectCategory)[] = [
  'All',
  'Brand Identity',
  'Digital Experience',
  'Campaign',
];

export function AntiAgencyDossier({ onSelectProject }: AntiAgencyDossierProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const visibleProjects = filterProjects(PROJECTS, activeCategory, true);

  const leadProject = visibleProjects[0];
  const secondaryProjects = visibleProjects.slice(1, 3);
  const archiveProjects = visibleProjects.slice(3);

  return (
    <section
      id="work"
      aria-labelledby="selected-damage-heading"
      className="relative scroll-mt-20 border-t-2 border-[#141414] bg-[#F3EFE6] py-16 md:py-24 text-[#141414] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 anti-newsprint-filter" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-extrabold uppercase tracking-[0.16em] text-[#141414]/70">
              CONCEPT LAB / SPEC DIRECTIONS
            </p>
            <h2
              id="selected-damage-heading"
              className="mt-2 font-display text-6xl sm:text-7xl lg:text-[84px] font-black uppercase leading-[0.86] tracking-[-0.03em] text-[#141414]"
            >
              <span>SELECTED </span>
              <span className="relative inline-block -rotate-1">
                <HotPinkBrushStroke className="pointer-events-none absolute -inset-x-3 -inset-y-1 z-0 h-[112%] w-[114%]" />
                <span className="relative z-10 text-[#141414]">DAMAGE.</span>
              </span>
            </h2>
          </div>

          {/* Interactive Discipline Filter Tabs (clean horizontal swipe on mobile, wrap on sm+) */}
          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeCategory === category;
              const count = filterProjects(PROJECTS, category, true).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  data-cursor="FILTER"
                  className={`min-h-[44px] shrink-0 whitespace-nowrap border-2 border-[#141414] px-3.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1B3BFF] ${
                    isSelected
                      ? 'bg-[#141414] text-[#CBFF38] shadow-[3px_3px_0_#FF2090]'
                      : 'bg-[#F6F2E9] text-[#141414] hover:bg-[#CBFF38]'
                  }`}
                >
                  {category === 'All' ? `ALL (${count})` : `${category.toUpperCase()} (${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Broadsheet Grid */}
        {leadProject && (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lead Wheatpaste Poster Card (7 columns on desktop) */}
            <article
              className={`${
                secondaryProjects.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'
              } group relative`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(leadProject)}
                data-cursor="CASE"
                className="relative flex h-full w-full flex-col overflow-hidden border-2 border-[#141414] bg-[#141414] text-left shadow-[6px_6px_0_#141414] transition-shadow duration-200 hover:shadow-[9px_9px_0_#FF2090] focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
              >
                {/* Decorative Masking Tape Top-Right */}
                <SilverDuctTape className="absolute -right-2 top-3 sm:-right-3 sm:top-4 z-20 h-6 w-16 sm:h-7 sm:w-20 rotate-[18deg]" />

                {/* Hero Poster Visual Frame */}
                <div className="relative h-[275px] sm:h-[380px] lg:h-[430px] w-full overflow-hidden bg-[#1D1D1D]">
                  {leadProject.image ? (
                    <img
                      src={leadProject.image}
                      alt={`${leadProject.title}: ${leadProject.shortDescription}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover grayscale-[35%] contrast-[1.1] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full flex-col justify-between p-6 sm:p-8"
                      style={{ backgroundColor: leadProject.accentBg, color: leadProject.accentText }}
                    >
                      <span className="font-mono text-xs font-extrabold uppercase tracking-[0.14em]">
                        {leadProject.client}, {leadProject.year}
                      </span>
                      <span className="font-display text-6xl sm:text-7xl font-black italic uppercase leading-none">
                        {leadProject.title}
                      </span>
                    </div>
                  )}

                  {/* Dark Gradient Scrim for Crisp Text Legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/35 to-transparent"
                  />

                  {/* Top-Left Stamp */}
                  <div className="absolute left-3 top-3 sm:left-4 sm:top-4 z-10 flex items-center gap-1.5 sm:gap-2 bg-[#F3EFE6] px-2.5 py-1 sm:px-3 font-mono text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#141414] shadow-[3px_3px_0_#141414]">
                    <span>CONCEPT 01</span>
                    <span aria-hidden="true">/</span>
                    <span>{leadProject.category}</span>
                    <span className="hidden sm:inline" aria-hidden="true">/</span>
                    <span className="hidden sm:inline">{leadProject.year}</span>
                  </div>

                  {/* Bottom Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-7">
                    <div className="flex items-end justify-between gap-3 sm:gap-4">
                      <div>
                        <h3 className="font-display text-4xl sm:text-6xl font-black italic uppercase leading-[0.88] tracking-[-0.02em] text-[#F3EFE6]">
                          {leadProject.title}
                          {leadProject.trademark ? '®' : ''}
                        </h3>
                        <p className="mt-1.5 sm:mt-2 max-w-md font-sans text-xs sm:text-base font-medium text-[#F3EFE6]/90">
                          {leadProject.shortDescription}
                        </p>
                      </div>
                      <span className="inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center border-2 border-[#F3EFE6] bg-[#CBFF38] text-[#141414] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                        <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Quantified Impact Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 border-t-2 border-[#141414] bg-[#F6F2E9] px-4 py-3.5 sm:px-7 sm:py-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {leadProject.metrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="flex items-baseline gap-2">
                        <span className="font-display text-2xl sm:text-3xl font-black uppercase leading-none text-[#1B3BFF]">
                          {m.value}
                        </span>
                        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#141414]/80">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <span className="font-mono text-xs font-extrabold uppercase tracking-[0.12em] text-[#141414] group-hover:text-[#FF2090] transition-colors">
                    INSPECT DOSSIER ↗
                  </span>
                </div>
              </button>
            </article>

            {/* Stacked Editorial Contact-Sheet Cases (5 columns on desktop) */}
            {secondaryProjects.length > 0 && (
              <div className="flex flex-col gap-6 lg:col-span-5">
                {secondaryProjects.map((project, idx) => (
                  <article key={project.id} className="group flex-1">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-cursor="CASE"
                      className="flex h-full w-full flex-col sm:flex-row overflow-hidden border-2 border-[#141414] bg-[#F6F2E9] text-left shadow-[5px_5px_0_#141414] transition-shadow duration-200 hover:shadow-[8px_8px_0_#1B3BFF] focus-visible:outline-2 focus-visible:outline-[#1B3BFF]"
                    >
                      {/* Thumbnail Column */}
                      <div className="relative h-48 sm:h-auto sm:w-[44%] shrink-0 overflow-hidden border-b-2 sm:border-b-0 sm:border-r-2 border-[#141414] bg-[#141414]">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={`${project.title}: ${project.shortDescription}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover grayscale-[45%] contrast-[1.1] transition-all duration-400 group-hover:scale-108 group-hover:grayscale-0"
                          />
                        ) : (
                          <div
                            className="flex h-full w-full flex-col justify-between p-4"
                            style={{ backgroundColor: project.accentBg, color: project.accentText }}
                          >
                            <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.12em]">
                              {project.year}
                            </span>
                            <span className="font-display text-3xl font-black italic uppercase leading-none">
                              {project.title}
                            </span>
                          </div>
                        )}
                        <span className="absolute left-2.5 top-2.5 bg-[#141414] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#CBFF38]">
                          CONCEPT 0{idx + 2}
                        </span>
                      </div>

                      {/* Details Column */}
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#141414]/65">
                            {project.category} / {project.year}
                          </p>
                          <h3 className="mt-1 font-display text-3xl sm:text-4xl font-black italic uppercase leading-[0.9] text-[#141414] group-hover:text-[#1B3BFF] transition-colors">
                            {project.title}
                            {project.trademark ? '®' : ''}
                          </h3>
                          <p className="mt-2 font-sans text-sm leading-snug text-[#141414]/80">
                            {project.shortDescription}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#141414]/20 pt-3">
                          {project.metrics[0] && (
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-display text-2xl font-black text-[#FF2090]">
                                {project.metrics[0].value}
                              </span>
                              <span className="font-mono text-[10px] font-bold uppercase text-[#141414]/75">
                                {project.metrics[0].label}
                              </span>
                            </div>
                          )}
                          <ArrowUpRight className="w-5 h-5 shrink-0 text-[#141414] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Underground Archive Index Strip (Remaining Projects) */}
        {archiveProjects.length > 0 && (
          <div className="mt-8 border-2 border-[#141414] bg-[#141414] text-[#F3EFE6]">
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-4 sm:px-5 py-3">
              <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#CBFF38]">
                FROM THE ARCHIVE
              </span>
              <span className="hidden sm:inline font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-white/60">
                TAP ANY PROJECT TO EXPLORE
              </span>
            </div>

            <div className="divide-y divide-white/15">
              {archiveProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  data-cursor="OPEN"
                  className="group flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#CBFF38] hover:text-[#141414] sm:flex-row sm:items-center sm:justify-between focus-visible:outline-2 focus-visible:outline-[#CBFF38]"
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-extrabold tracking-[0.14em] text-[#FF2090] group-hover:text-[#141414]">
                      0{idx + 4}
                    </span>
                    <span className="font-display text-3xl sm:text-4xl font-black italic uppercase leading-none">
                      {project.title}
                      {project.trademark ? '®' : ''}
                    </span>
                    <span className="hidden md:inline font-mono text-[11px] font-bold uppercase tracking-[0.1em] opacity-65">
                      {project.category} / {project.year}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-sans text-xs sm:text-sm opacity-80 line-clamp-1 max-w-sm">
                      {project.shortDescription}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-extrabold uppercase tracking-[0.1em] shrink-0">
                      <span>{project.metrics[0]?.value}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
