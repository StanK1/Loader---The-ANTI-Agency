import { ANTI_AGENCY_MARQUEE_ITEMS } from '../../data/antiAgencyData';
import { LimeStarburst } from '../FloatingObject';

export function AntiAgencyMarquee() {
  return (
    <section
      aria-label="Studio disciplines ticker"
      className="relative w-full overflow-hidden border-y-2 border-[#141414] bg-[#1E3EFF] py-3.5 sm:py-4"
    >
      <div className="flex w-max animate-marquee items-center">
        {[0, 1, 2, 3].map((dupIdx) => (
          <div key={dupIdx} className="flex items-center shrink-0">
            <LimeStarburst className="mx-5 sm:mx-7 w-7 h-7 sm:w-8 sm:h-8 shrink-0 animate-spin-slow" />
            {ANTI_AGENCY_MARQUEE_ITEMS.map((item, idx) => (
              <div key={`${dupIdx}-${idx}`} className="flex items-center shrink-0">
                <span
                  className={`font-display text-2xl sm:text-[28px] font-black uppercase tracking-[0.06em] text-white whitespace-nowrap ${
                    item.italic ? 'italic text-[#CBFF38]' : ''
                  }`}
                >
                  {item.text}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-5 sm:mx-7 font-mono text-sm font-black text-white/90"
                >
                  {idx === ANTI_AGENCY_MARQUEE_ITEMS.length - 1 ? '★' : '/'}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
