/**
 * Hand-crafted punk-zine graphic collage vectors for the animated Anti-Agency Hero.
 * Every element mirrors the uploaded reference art direction while remaining crisp,
 * resolution-independent, and independently animatable on GPU compositor layers.
 */

export function CobaltPaintBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 520"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Rough hand-brushed electric cobalt blue paint block with organic splatters */}
      <path
        d="M52 88 L114 58 L138 22 L198 34 L256 66 L362 42 L448 56 L536 32 L592 78 L576 146 L618 206 L584 282 L614 358 L552 442 L462 478 L344 494 L214 482 L106 498 L62 428 L26 364 L68 298 L22 224 L58 158 L18 118 Z"
        fill="#1B3BFF"
      />
      {/* Dry-brush secondary texture strokes & paint flecks */}
      <path
        d="M84 44 L142 18 L156 54 L94 74 Z M524 14 L574 28 L556 62 L512 44 Z M14 248 L44 236 L52 278 L18 286 Z M590 128 L628 144 L612 184 L582 168 Z"
        fill="#1B3BFF"
      />
      <circle cx="38" cy="186" r="8" fill="#1B3BFF" />
      <circle cx="614" cy="96" r="9" fill="#1B3BFF" />
      <circle cx="598" cy="396" r="11" fill="#1B3BFF" />
      <circle cx="72" cy="46" r="6" fill="#1B3BFF" />
    </svg>
  );
}

export function WhitePaintAsterisk({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M58 12 L50 96 M16 44 L94 64 M26 84 L86 24 M34 18 L76 92"
        stroke="#F5F2EB"
        strokeWidth="7.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HotPinkBrushStroke({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 150"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 34 C94 18 220 12 418 10 L446 28 L428 46 L454 68 L434 94 L448 118 C340 128 190 134 22 142 L6 122 L28 100 L4 74 L26 52 Z"
        fill="#FF2090"
      />
      {/* Bristle end streaks */}
      <path
        d="M424 18 L458 14 L452 24 L424 28 Z M428 108 L456 104 L450 114 L424 118 Z M0 42 L26 38 L22 48 L2 52 Z M2 118 L34 114 L28 126 L4 130 Z"
        fill="#FF2090"
      />
    </svg>
  );
}

export function LimeBrushButtonBg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 62"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M14 13 C58 7 148 5 224 9 L236 18 L226 28 L238 39 L222 50 C168 55 82 57 12 53 L3 42 L15 32 L2 22 Z"
        fill="#CBFF38"
      />
      <path
        d="M220 12 L239 10 L235 17 L218 19 Z M4 46 L22 45 L18 52 L2 53 Z M216 44 L236 42 L232 49 L214 51 Z"
        fill="#CBFF38"
      />
    </svg>
  );
}

export function PinkSlashStrike({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 28"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 19 C92 14 218 9 354 6 L358 14 C236 17 110 21 8 25 Z"
        fill="#FF2090"
      />
      <path
        d="M28 10 C130 7 250 4 342 3 L345 7 C248 9 130 12 24 14 Z"
        fill="#FF2090"
        opacity="0.7"
      />
    </svg>
  );
}

export function DrippingLimeSmiley({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 170 215"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Outer spray-painted neon lime circle */}
      <circle
        cx="84"
        cy="78"
        r="58"
        stroke="#CBFF38"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="340 12"
      />
      {/* Spray paint drips hanging from lower rim */}
      <path
        d="M46 124 C45 148 42 162 46 174 C50 176 53 162 54 132 Z"
        fill="#CBFF38"
      />
      <path
        d="M68 134 C66 164 62 184 68 202 C73 204 77 184 77 136 Z"
        fill="#CBFF38"
      />
      <path
        d="M92 135 C90 156 88 172 93 184 C98 184 100 166 100 134 Z"
        fill="#CBFF38"
      />
      <path
        d="M114 126 C113 144 111 156 116 164 C120 164 122 148 121 122 Z"
        fill="#CBFF38"
      />
      {/* Tall spray eyes */}
      <path
        d="M66 50 L68 74 M100 46 L102 72"
        stroke="#CBFF38"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Wide rebellious grin */}
      <path
        d="M48 86 C56 114 110 114 120 82"
        stroke="#CBFF38"
        strokeWidth="11"
        strokeLinecap="round"
      />
      {/* Tiny inner grin drip */}
      <path
        d="M82 104 C81 116 80 124 84 128 C87 128 88 116 88 104 Z"
        fill="#CBFF38"
      />
    </svg>
  );
}

export function NeonLimeFlame({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M68 14 C72 40 98 54 98 84 C98 108 80 124 58 124 C34 124 20 106 20 84 C20 66 32 52 40 42 C42 54 46 60 50 62 C48 42 56 24 68 14 Z"
        stroke="#CBFF38"
        strokeWidth="11"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M58 114 C48 114 42 106 42 96 C42 86 50 78 56 70 C62 78 72 86 72 96 C72 106 66 114 58 114 Z"
        fill="#CBFF38"
        opacity="0.35"
      />
    </svg>
  );
}

export function WireframeGlobe({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="48" cy="48" r="40" stroke="#141414" strokeWidth="3.2" />
      <ellipse cx="48" cy="48" rx="22" ry="40" stroke="#141414" strokeWidth="2.5" />
      <ellipse cx="48" cy="48" rx="8" ry="40" stroke="#141414" strokeWidth="2" />
      <path d="M8 48 H88" stroke="#141414" strokeWidth="2.5" />
      <path d="M14 28 C34 35 62 35 82 28" stroke="#141414" strokeWidth="2.3" />
      <path d="M14 68 C34 61 62 61 82 68" stroke="#141414" strokeWidth="2.3" />
    </svg>
  );
}

export function BarcodeEstStamp({ className = '' }: { className?: string }) {
  const bars = [
    { x: 10, w: 3 },
    { x: 15, w: 1.5 },
    { x: 19, w: 4 },
    { x: 25, w: 2 },
    { x: 30, w: 3.5 },
    { x: 36, w: 1.5 },
    { x: 40, w: 5 },
    { x: 47, w: 2 },
    { x: 52, w: 3 },
    { x: 57, w: 1.5 },
    { x: 61, w: 4 },
    { x: 67, w: 2.5 },
    { x: 72, w: 2 },
    { x: 76, w: 4.5 },
    { x: 83, w: 2 },
    { x: 88, w: 3.5 },
    { x: 94, w: 1.5 },
    { x: 98, w: 3 },
  ];

  return (
    <div
      className={`inline-flex flex-col items-center bg-[#F6F2E9] px-3 py-2 shadow-[0_6px_14px_rgba(0,0,0,0.28)] ${className}`}
      style={{
        clipPath: 'polygon(1% 3%, 98% 0%, 100% 96%, 2% 100%, 0% 52%)',
      }}
    >
      <svg viewBox="0 0 112 36" className="w-24 h-7" aria-hidden="true">
        {bars.map((b) => (
          <rect key={b.x} x={b.x} y="2" width={b.w} height="32" fill="#141414" />
        ))}
      </svg>
      <span className="mt-0.5 font-mono text-[10px] font-extrabold tracking-[0.16em] text-[#141414]">
        EST. 2024
      </span>
    </div>
  );
}

export function SilverDuctTape({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none border-y border-black/35 shadow-[0_6px_14px_rgba(0,0,0,0.28)] ${className}`}
      style={{
        background:
          'linear-gradient(112deg, #989DA4 0%, #D9DDE2 26%, #A3A8AF 48%, #ECEFF3 68%, #8E939A 100%)',
        clipPath:
          'polygon(2% 0%, 98% 2%, 96% 18%, 100% 34%, 97% 54%, 100% 78%, 97% 100%, 3% 98%, 0% 76%, 3% 56%, 0% 30%, 4% 14%)',
      }}
    />
  );
}

export function CheckerboardCorner({ className = '' }: { className?: string }) {
  const cells: { x: number; y: number }[] = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      if ((row + col) % 2 === 0) {
        cells.push({ x: col * 24, y: row * 24 });
      }
    }
  }
  return (
    <svg
      viewBox="0 0 96 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect width="96" height="120" fill="#F3EFE6" />
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x}
          y={c.y}
          width="24"
          height="24"
          fill="#141414"
        />
      ))}
    </svg>
  );
}

export function FilmstripSkyClouds() {
  return (
    <svg viewBox="0 0 220 110" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="antiSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B4DFF" />
          <stop offset="100%" stopColor="#4F86FF" />
        </linearGradient>
      </defs>
      <rect width="220" height="110" fill="url(#antiSkyGrad)" />
      <g fill="#FFFFFF" opacity="0.95">
        <circle cx="52" cy="88" r="24" />
        <circle cx="80" cy="80" r="28" />
        <circle cx="114" cy="86" r="24" />
        <circle cx="154" cy="70" r="32" />
        <circle cx="188" cy="76" r="28" />
        <circle cx="132" cy="54" r="22" />
        <rect x="20" y="82" width="196" height="30" />
      </g>
    </svg>
  );
}

export function FilmstripBrutalistArch() {
  return (
    <svg viewBox="0 0 220 110" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="220" height="110" fill="#D9D6CE" />
      {/* Sharp monochrome brutalist concrete planes */}
      <polygon points="0,110 78,18 136,110" fill="#8B8A86" />
      <polygon points="78,18 220,48 220,110 136,110" fill="#232323" />
      <polygon points="78,18 148,110 124,110 70,32" fill="#E6E3DC" />
      {/* Brutalist grid lines */}
      <g stroke="#141414" strokeWidth="1.5" opacity="0.55">
        <line x1="88" y1="32" x2="210" y2="58" />
        <line x1="98" y1="50" x2="216" y2="74" />
        <line x1="108" y1="68" x2="218" y2="90" />
        <line x1="118" y1="86" x2="218" y2="105" />
      </g>
    </svg>
  );
}

export function ManifestoGlowSmiley({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 205" fill="none" aria-hidden="true" className={className}>
      {/* Vivid acid-lime spray halo & drips */}
      <circle cx="75" cy="72" r="56" fill="#CBFF38" />
      <path d="M40 112 C39 142 36 164 41 178 C45 178 48 156 49 118 Z" fill="#CBFF38" />
      <path d="M62 122 C60 154 57 180 63 196 C68 196 71 172 72 124 Z" fill="#CBFF38" />
      <path d="M88 122 C87 148 85 168 90 182 C94 182 97 160 97 120 Z" fill="#CBFF38" />
      <path d="M108 112 C108 136 107 152 111 162 C115 162 117 142 116 110 Z" fill="#CBFF38" />
      {/* Bold black ink face */}
      <circle cx="75" cy="72" r="46" stroke="#141414" strokeWidth="7" />
      <path d="M58 50 L60 70 M91 48 L92 69" stroke="#141414" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M49 82 C57 104 94 104 102 80" stroke="#141414" strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  );
}

export function PinkSprayX({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <path d="M12 14 L68 66 M66 12 L14 68" stroke="#FF2090" strokeWidth="14" strokeLinecap="square" />
    </svg>
  );
}

export function ManifestoBoltIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" fill="none" aria-hidden="true" className={className}>
      <path
        d="M37 6 L12 44 H30 L21 74 L52 34 H33 Z"
        fill="#CBFF38"
        stroke="#141414"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ManifestoFlaskIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 78" fill="none" aria-hidden="true" className={className}>
      <path d="M24 10 H48 M28 10 V28 L12 62 C10 66 13 70 18 70 H54 C59 70 62 66 60 62 L44 28 V10" stroke="#141414" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 52 H53 L59 63 C60 66 58 68 54 68 H18 C14 68 12 66 13 63 Z" fill="#CBFF38" />
      <circle cx="30" cy="60" r="2.6" fill="#141414" />
      <circle cx="42" cy="58" r="2.2" fill="#141414" />
      <circle cx="36" cy="40" r="2.6" fill="#CBFF38" stroke="#141414" strokeWidth="1.8" />
    </svg>
  );
}

export function ManifestoFlameIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 68 78" fill="none" aria-hidden="true" className={className}>
      <path
        d="M38 8 C42 24 58 34 58 52 C58 65 48 73 34 73 C20 73 10 64 10 51 C10 40 17 31 23 25 C24 33 27 37 30 39 C29 26 32 16 38 8 Z"
        stroke="#FF2090"
        strokeWidth="6.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ManifestoPeopleIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 76" fill="none" aria-hidden="true" className={className}>
      {/* Acid-lime energy rays above center head */}
      <path d="M44 8 V16 M28 13 L33 19 M60 13 L55 19" stroke="#CBFF38" strokeWidth="4.5" strokeLinecap="round" />
      {/* Left person */}
      <circle cx="22" cy="36" r="8" stroke="#141414" strokeWidth="3.8" />
      <path d="M8 62 C8 53 14 48 22 48 C27 48 31 50 33 54" stroke="#141414" strokeWidth="3.8" strokeLinecap="round" />
      {/* Right person */}
      <circle cx="66" cy="36" r="8" stroke="#141414" strokeWidth="3.8" />
      <path d="M80 62 C80 53 74 48 66 48 C61 48 57 50 55 54" stroke="#141414" strokeWidth="3.8" strokeLinecap="round" />
      {/* Center person */}
      <circle cx="44" cy="32" r="9.5" fill="#F3EFE6" stroke="#141414" strokeWidth="4" />
      <path d="M27 64 C27 53 34 47 44 47 C54 47 61 53 61 64 Z" fill="#F3EFE6" stroke="#141414" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export function PinkDrippingUnderline({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 14 C80 8 220 7 310 12 C315 16 312 22 304 22 C226 19 98 20 14 23 C6 22 4 17 8 14 Z"
        fill="#FF2090"
      />
      <path d="M54 20 C53 32 51 40 55 44 C58 44 59 34 60 20 Z" fill="#FF2090" />
      <path d="M74 20 C73 29 72 35 75 38 C78 38 79 30 79 20 Z" fill="#FF2090" />
      <path d="M256 18 C255 30 254 39 258 43 C261 43 262 32 262 18 Z" fill="#FF2090" />
      <path d="M282 18 C281 26 280 32 283 35 C286 35 287 28 287 18 Z" fill="#FF2090" />
    </svg>
  );
}
