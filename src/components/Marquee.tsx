import { LimeStarburst } from './FloatingObject';

const MARQUEE_SEGMENT = [
  { text: 'BRAND WORLDS', italic: false },
  { text: 'DIGITAL EXPERIENCES', italic: true },
  { text: 'CULTURE', italic: false },
  { text: 'CAMPAIGNS', italic: false },
];

export function Marquee() {
  return (
    <section
      aria-label="Studio disciplines ticker"
      className="relative w-full overflow-hidden bg-[#334DFF] py-3.5 sm:py-4 border-y-2 border-[#171717]"
    >
      <div className="flex w-max animate-marquee items-center">
        {[0, 1, 2, 3].map((dupIdx) => (
          <div key={dupIdx} className="flex items-center shrink-0">
            <LimeStarburst className="mx-5 sm:mx-7 w-7 h-7 sm:w-8 sm:h-8 shrink-0 animate-spin-slow" />
            {MARQUEE_SEGMENT.map((item, idx) => (
              <div key={`${dupIdx}-${idx}`} className="flex items-center shrink-0">
                <span
                  className={`font-sans text-sm sm:text-base md:text-lg font-extrabold tracking-[0.14em] text-white whitespace-nowrap ${
                    item.italic ? 'italic' : ''
                  }`}
                >
                  {item.text}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-5 sm:mx-7 text-white/95 text-base font-black"
                >
                  {idx === MARQUEE_SEGMENT.length - 1 ? '★' : '•'}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
