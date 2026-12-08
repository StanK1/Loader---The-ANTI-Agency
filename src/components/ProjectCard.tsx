import { useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/studioData';
import { computeTiltTransform } from '../utils/studioLogic';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [imgFailed, setImgFailed] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt(computeTiltTransform(relX, relY, 5));
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="VIEW ↗"
      aria-label={`Inspect ${project.title} — ${project.category} case study`}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition:
          tilt.rotateX === 0 && tilt.rotateY === 0
            ? 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 100ms ease-out',
        backgroundColor: project.accentBg,
      }}
      className="project-card-item group relative flex aspect-[1.08/1] sm:aspect-[1.05/1] w-full flex-col justify-between overflow-hidden rounded-[24px] border-2 border-[#171717] p-5 text-left shadow-[0_8px_0_rgba(23,23,23,0.08)] transition-shadow duration-200 hover:shadow-[0_14px_30px_rgba(23,23,23,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#334DFF]"
    >
      {/* Full-bleed artwork or bold graphic poster fallback */}
      {project.image && !imgFailed ? (
        <img
          src={project.image}
          alt={`${project.title} — ${project.shortDescription}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden p-6 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          style={{ backgroundColor: project.accentBg }}
          aria-hidden="true"
        >
          {/* Bespoke graphic poster backdrop for archive entries */}
          <svg viewBox="0 0 400 400" className="h-full w-full opacity-25">
            <defs>
              <pattern id={`pat-${project.id}`} width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
                <rect width="20" height="20" fill="#171717" />
                <rect x="20" y="20" width="20" height="20" fill="#171717" />
              </pattern>
            </defs>
            <circle cx="200" cy="180" r="140" fill={`url(#pat-${project.id})`} />
            <circle cx="290" cy="90" r="65" fill="#FFFFFF" opacity="0.5" />
          </svg>
          <span
            className="absolute font-display text-7xl font-black italic uppercase tracking-tighter opacity-20 select-none"
            style={{ color: project.accentText }}
          >
            {project.year}
          </span>
        </div>
      )}

      {/* Measured contrast gradient scrim at bottom for crisp typography */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#171717]/90 via-[#171717]/48 to-transparent transition-opacity duration-300 group-hover:from-[#171717]/95"
        aria-hidden="true"
      />

      {/* Top row: Category marker matching reference */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-block rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#171717] shadow-sm">
          {project.category}
        </span>
      </div>

      {/* Bottom row: Giant Condensed Title + Description + Circular Arrow */}
      <div className="relative z-10 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-4xl sm:text-[44px] xl:text-[48px] font-black italic uppercase leading-[0.88] tracking-[-0.02em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
            {project.title}
            {project.trademark && (
              <sup className="ml-0.5 text-base not-italic font-sans font-bold align-super">®</sup>
            )}
          </h3>
          <p className="mt-1.5 text-xs sm:text-[13px] font-medium leading-snug text-white/95 line-clamp-2">
            {project.shortDescription}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#171717] shadow-md transition-all duration-200 group-hover:scale-110 group-hover:bg-[#CBFF38]"
        >
          <ArrowUpRight className="w-5 h-5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </button>
  );
}
