import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/studioData';
import { filterProjects, type ProjectFilter } from '../utils/studioLogic';
import { BrushUnderline, CurlyArrow } from './FloatingObject';
import { MagneticButton } from './MagneticButton';
import { ProjectCard } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

const FILTER_OPTIONS: ProjectFilter[] = [
  'All',
  'Brand Identity',
  'Digital Experience',
  'Campaign',
];

interface SelectedChaosProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function SelectedChaos({ onSelectProject }: SelectedChaosProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const visibleProjects = filterProjects(PROJECTS, activeFilter, showAllArchive);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card-item', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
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
      className="relative bg-[#F7F2E8] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header Row matching reference */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <h2 className="font-display text-[clamp(3.2rem,7.2vw,5.4rem)] font-black italic uppercase leading-[0.88] tracking-[-0.02em] text-[#171717]">
              SELECTED{' '}
              <span className="relative inline-block text-[#FF4FA3]">
                CHAOS.
                <span className="pointer-events-none absolute -bottom-1.5 left-0 right-0">
                  <BrushUnderline color="#FF4FA3" className="w-full h-3" />
                </span>
              </span>
            </h2>
            <CurlyArrow className="hidden sm:block w-24 md:w-28 h-12 shrink-0 translate-y-1" />
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <p className="font-mono text-[11px] sm:text-xs font-bold uppercase leading-snug tracking-[0.08em] text-[#171717] max-w-[190px]">
              A FEW PROJECTS WE&apos;RE PROUDLY LOUD ABOUT.
            </p>
            <MagneticButton
              onClick={handleToggleArchive}
              cursorLabel={showAllArchive ? 'LESS' : 'ALL'}
              className="rounded-full border-[1.75px] border-[#171717] bg-[#F7F2E8] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#171717] transition-all duration-150 hover:bg-[#171717] hover:text-[#CBFF38] group"
            >
              <span>{showAllArchive ? 'SHOW FEATURED 3' : 'VIEW ALL WORK'}</span>
              <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Interactive Category Filter Bar (appears when full archive is toggled open) */}
        {showAllArchive && (
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="mt-7 flex flex-wrap items-center gap-2 border-y border-[#171717]/15 py-3.5"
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
                  className={`rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#171717] text-[#CBFF38]'
                      : 'bg-transparent text-[#171717] hover:bg-[#171717]/10'
                  }`}
                >
                  {option === 'All' ? `All Work (${PROJECTS.length})` : option}
                </button>
              );
            })}
          </div>
        )}

        {/* 3-Column Project Grid */}
        <div
          data-testid="projects-grid"
          className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
