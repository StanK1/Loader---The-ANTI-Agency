import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_SHEET_FRAMES } from '../../data/antiAgencyData';
import { PROJECTS, type ProjectItem } from '../../data/studioData';
import {
  computeTiltTransform,
  filterProjects,
  type ProjectFilter,
} from '../../utils/studioLogic';
import { CurlyArrow } from '../FloatingObject';
import { MagneticButton } from '../MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'Brand Identity',
  'Digital Experience',
  'Campaign',
];

interface AntiAgencyWorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

interface EditorialProjectCardProps {
  project: ProjectItem;
  index: number;
  featuredLead?: boolean;
  onSelect: (project: ProjectItem) => void;
}

function EditorialProjectCard({
  project,
  index,
  featuredLead = false,
  onSelect,
}: EditorialProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(computeTiltTransform(relX, relY, 4.5));
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="OPEN"
      aria-label={`Open ${project.title} case study — ${project.category}`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${hovered ? -5 : 0}px)`,
      }}
      className={`anti-project-item group relative flex w-full flex-col overflow-hidden border-2 border-[#141414] bg-white text-left shadow-[6px_6px_0_#141414] transition-shadow duration-200 hover:shadow-[9px_9px_0_#FF2B97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3EFF] ${
        featuredLead ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Visual Media Container */}
      <div
        className={`relative w-full overflow-hidden border-b-2 border-[#141414] ${
          featuredLead ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
        }`}
        style={{ backgroundColor: project.accentBg }}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} — ${project.shortDescription}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-6">
            <span
              className="font-mono text-xs font-extrabold uppercase tracking-[0.14em]"
              style={{ color: project.accentText }}
            >
              {indexLabel} / {project.client} · {project.year}
            </span>
            <p
              className="font-display text-5xl sm:text-6xl font-black italic uppercase leading-[0.86] tracking-tight"
              style={{ color: project.accentText }}
            >
              {project.title}
              {project.trademark ? '®' : ''}
            </p>
          </div>
        )}

        {/* Measured Contrast Scrim for Photographic Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-[#141414]/20 to-transparent"
        />

        {/* Bottom-left monumental project title overlay */}
        <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#CBFF38]">
              {indexLabel} / {project.category} · {project.year}
            </p>
            <h3 className="mt-1 font-display text-4xl sm:text-5xl font-black italic uppercase leading-[0.86] tracking-[-0.02em] text-white">
              {project.title}
              {project.trademark && (
                <sup className="ml-0.5 font-sans text-xs not-italic align-super">®</sup>
              )}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-[#141414] bg-[#CBFF38] text-[#141414] transition-transform duration-200 group-hover:rotate-12 group-hover:bg-[#FF2B97] group-hover:text-white"
          >
            <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
          </span>
        </div>
      </div>

      {/* Editorial Footer Metadata Row (Clean Unboxed Proof Metrics) */}
      <div className="flex flex-1 flex-col justify-between gap-3 bg-[#F3EFE6] p-4 sm:p-5">
        <p className="text-sm font-semibold leading-snug text-[#141414]">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#141414]/20 pt-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#141414]/75">
          <span>{project.client}</span>
          {project.metrics[0] && (
            <span className="text-[#1E3EFF] tabular-nums">
              {project.metrics[0].value} {project.metrics[0].label}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

export function AntiAgencyWork({ onSelectProject }: AntiAgencyWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const visibleProjects = filterProjects(PROJECTS, activeFilter, showAllArchive);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.anti-project-item', {
        y: 18,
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

  const handleToggleArchive = () => {
    setShowAllArchive((prev) => {
      const next = !prev;
      if (!next) setActiveFilter('All');
      return next;
    });
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#F3EFE6] py-14 sm:py-20 text-[#141414]"
    >
      <div className="pointer-events-none absolute inset-0 louder-grain opacity-50" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="flex flex-col gap-5 border-b-2 border-[#141414] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <h2 className="font-display text-[clamp(3.2rem,7vw,5.4rem)] font-black italic uppercase leading-[0.86] tracking-[-0.025em] text-[#141414]">
              SELECTED{' '}
              <span className="inline-block -rotate-1 bg-[#FF2B97] px-3 py-0.5 text-white shadow-[4px_4px_0_#141414]">
                CHAOS.
              </span>
            </h2>
            <CurlyArrow className="hidden sm:block w-24 md:w-28 h-12 shrink-0 translate-y-1" />
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <p className="max-w-[210px] font-mono text-[11px] sm:text-xs font-bold uppercase leading-snug tracking-[0.08em] text-[#141414]">
              A FEW PROJECTS WE&apos;RE PROUDLY LOUD ABOUT.
            </p>
            <MagneticButton
              onClick={handleToggleArchive}
              cursorLabel={showAllArchive ? 'LESS' : 'ALL'}
              className="border-2 border-[#141414] bg-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#141414] shadow-[4px_4px_0_#141414] transition-all duration-150 hover:bg-[#141414] hover:text-[#CBFF38] group"
            >
              <span>{showAllArchive ? 'SHOW FEATURED 3' : 'VIEW ALL WORK'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Interactive Discipline Filter Tabs when Full Archive is Active */}
        {showAllArchive && (
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#141414]/20 pb-4"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(option)}
                  className={`border-2 border-[#141414] px-4 py-2 font-mono text-xs font-extrabold uppercase tracking-[0.08em] transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#141414] text-[#CBFF38] shadow-[3px_3px_0_#FF2B97]'
                      : 'bg-[#F3EFE6] text-[#141414] hover:bg-[#CBFF38]'
                  }`}
                >
                  {option === 'All' ? `All Work (${PROJECTS.length})` : option}
                </button>
              );
            })}
          </div>
        )}

        {/* Asymmetric Editorial Showcase Grid */}
        <div
          data-testid="anti-agency-projects-grid"
          className={`mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 ${
            showAllArchive ? 'lg:grid-cols-3' : 'lg:grid-cols-3'
          }`}
        >
          {visibleProjects.map((project, idx) => (
            <EditorialProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={onSelectProject}
            />
          ))}
        </div>

        {/* Contact-Sheet Studio Proof Strip echoing the Hero's Bottom Filmstrip */}
        <div className="mt-10 border-t-2 border-[#141414] pt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#141414]/75">
            <span>STUDIO CONTACT SHEET · RAW PRODUCTION FRAMES</span>
            <span>35MM FLASH / MARBLE / CRT / ZINE COLLAGE</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CONTACT_SHEET_FRAMES.map((frame) => (
              <div
                key={frame.id}
                className="group overflow-hidden border-2 border-[#141414] bg-[#141414] shadow-[4px_4px_0_#141414]"
              >
                <div
                  role="img"
                  aria-label={frame.caption}
                  style={{
                    backgroundImage: `url(${frame.asset})`,
                    backgroundSize: frame.bgSize,
                    backgroundPosition: frame.bgPos,
                  }}
                  className="h-20 sm:h-24 w-full bg-no-repeat grayscale contrast-125 transition-all duration-300 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="flex items-center justify-between bg-[#141414] px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#CBFF38]">
                  <span className="truncate">{frame.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
