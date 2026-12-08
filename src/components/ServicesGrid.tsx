import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers, Megaphone, Monitor } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { BrushUnderline } from './FloatingObject';

gsap.registerPlugin(ScrollTrigger);

interface ServicesGridProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  if (name === 'chess') {
    // Crisp custom chess knight matching the Brand Strategy reference tile
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="w-8 h-8">
        <path
          d="M9 27H23M10 23H22L20.5 19C20.5 19 23 15.5 22.5 11C22 7.5 19 5.5 15.5 5.5L13.5 4L13 7C10.5 8 9 10.5 8.5 13L11.5 14L13.5 12.5C13.5 15 11.5 17 10 23Z"
          stroke="#171717"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14.5" cy="9.5" r="1.2" fill="#171717" />
      </svg>
    );
  }
  if (name === 'layers') {
    return <Layers className="w-8 h-8 stroke-[2.2] text-[#171717]" aria-hidden="true" />;
  }
  if (name === 'monitor') {
    return <Monitor className="w-8 h-8 stroke-[2.2] text-[#171717]" aria-hidden="true" />;
  }
  return <Megaphone className="w-8 h-8 stroke-[2.2] text-[#171717]" aria-hidden="true" />;
}

export function ServicesGrid({ onSelectService }: ServicesGridProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card-item', {
        y: 30,
        opacity: 0,
        duration: 0.58,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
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
      className="relative bg-[#F7F2E8] pt-4 pb-16 sm:pt-6 sm:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Asymmetric Heading Column ("WHAT WE DO.") */}
          <div className="lg:col-span-2 flex flex-col justify-start">
            <h2 className="font-display text-[clamp(3.6rem,6.4vw,4.8rem)] font-black italic uppercase leading-[0.86] tracking-[-0.025em] text-[#171717]">
              WHAT
              <br />
              WE DO.
            </h2>
            <div className="mt-2 w-36 sm:w-40">
              <BrushUnderline color="#CBFF38" className="w-full h-3.5" />
            </div>
          </div>

          {/* 4 Colorful Service Tiles */}
          <div className="lg:col-span-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                data-cursor="INQUIRE"
                aria-label={`Inquire about ${service.title}: ${service.description}`}
                style={{ backgroundColor: service.bgColor }}
                className="service-card-item group relative flex min-h-[220px] flex-col justify-between rounded-[22px] border-2 border-[#171717] p-5 text-left transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[6px_6px_0px_#171717] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#334DFF]"
              >
                {/* Top Icon + Black Arrow Circle */}
                <div className="flex items-start justify-between gap-2">
                  <div className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#171717] text-white transition-transform duration-200 group-hover:scale-110"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Title & Description */}
                <div className="mt-6">
                  <h3 className="font-display text-[28px] xl:text-[30px] font-black uppercase leading-[0.94] tracking-[-0.015em] text-[#171717]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] font-medium leading-snug text-[#171717]/90">
                    {service.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
