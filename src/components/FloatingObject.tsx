import type { CSSProperties, ReactNode } from 'react';

interface FloatingObjectProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  yRange?: number;
  rotateRange?: number;
  scaleRange?: number;
}

export function FloatingObject({
  children,
  className = '',
  duration = 5.4,
  delay = 0,
  yRange = 12,
  rotateRange = 5,
  scaleRange = 0.04,
}: FloatingObjectProps) {
  const style = {
    '--float-dur': `${duration}s`,
    '--float-delay': `${delay}s`,
    '--float-y': `${-yRange}px`,
    '--float-rot': `${rotateRange}deg`,
    '--float-rot-neg': `${-rotateRange / 2}deg`,
    '--float-scale': `${1 + scaleRange}`,
  } as CSSProperties;

  return (
    <div style={style} className={`louder-float ${className}`}>
      {children}
    </div>
  );
}

/** Glossy 3D Metallic Tangerine Star matching the Hero top-right */
export function GlossyStar3D({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={`drop-shadow-[0_14px_20px_rgba(23,23,23,0.22)] ${className}`}
    >
      <defs>
        <radialGradient id="starBody" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFE19A" />
          <stop offset="28%" stopColor="#FF8E3C" />
          <stop offset="68%" stopColor="#F2520D" />
          <stop offset="100%" stopColor="#942600" />
        </radialGradient>
        <linearGradient id="starSpec" x1="20%" y1="10%" x2="80%" y2="85%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="40%" stopColor="#FFD28E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4A1200" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <path
        d="M80 8C84 8 96 47 101 51C106 55 147 52 150 56C153 60 119 85 117 91C115 97 132 135 128 139C124 143 87 119 80 119C73 119 36 143 32 139C28 135 45 97 43 91C41 85 7 60 10 56C13 52 54 55 59 51C64 47 76 8 80 8Z"
        fill="url(#starBody)"
        stroke="#701E00"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M80 18L95 54L135 58L104 84L114 123L80 102L46 123L56 84L25 58L65 54L80 18Z"
        fill="url(#starSpec)"
      />
      <ellipse cx="64" cy="54" rx="14" ry="7" transform="rotate(-35 64 54)" fill="#FFFFFF" opacity="0.65" />
      <circle cx="96" cy="64" r="4" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

/** Glossy 3D Hot-Pink Smiley Flower matching the Hero bottom-left */
export function SmileyFlower3D({ className = 'w-28 h-28' }: { className?: string }) {
  const petals = [0, 60, 120, 180, 240, 300];
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden="true"
      className={`drop-shadow-[0_14px_18px_rgba(255,79,163,0.34)] ${className}`}
    >
      <defs>
        <radialGradient id="petalGrad" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFAED7" />
          <stop offset="40%" stopColor="#FF4FA3" />
          <stop offset="100%" stopColor="#B80C60" />
        </radialGradient>
        <radialGradient id="faceGrad" cx="36%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#FFF79A" />
          <stop offset="55%" stopColor="#E6FF2E" />
          <stop offset="100%" stopColor="#B6CE00" />
        </radialGradient>
      </defs>
      {petals.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 80 80)`}>
          <ellipse
            cx="80"
            cy="34"
            rx="24"
            ry="28"
            fill="url(#petalGrad)"
            stroke="#8A0647"
            strokeWidth="2"
          />
          <ellipse cx="73" cy="24" rx="8" ry="11" fill="#FFFFFF" opacity="0.45" />
        </g>
      ))}
      <circle cx="80" cy="80" r="32" fill="url(#faceGrad)" stroke="#171717" strokeWidth="3.5" />
      <ellipse cx="69" cy="64" rx="10" ry="5" transform="rotate(-24 69 64)" fill="#FFFFFF" opacity="0.65" />
      {/* Eyes */}
      <ellipse cx="69" cy="74" rx="4.2" ry="6.2" fill="#171717" />
      <ellipse cx="91" cy="74" rx="4.2" ry="6.2" fill="#171717" />
      {/* Wide smile */}
      <path
        d="M62 85C66 96 94 96 98 85"
        stroke="#171717"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="83" r="2.2" fill="#171717" />
      <circle cx="100" cy="83" r="2.2" fill="#171717" />
    </svg>
  );
}

/** Warped black-and-white Gen Z checkerboard wave ribbon */
export function CheckerboardRibbon({ className = 'w-64 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 120" fill="none" aria-hidden="true" className={className}>
      <defs>
        <pattern id="checkerPat" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
          <rect width="12" height="12" fill="#171717" />
          <rect x="12" width="12" height="12" fill="#F7F2E8" />
          <rect y="12" width="12" height="12" fill="#F7F2E8" />
          <rect x="12" y="12" width="12" height="12" fill="#171717" />
        </pattern>
      </defs>
      <path
        d="M12 52C52 14 106 8 158 26C198 40 232 32 268 12L254 78C214 104 176 106 132 88C84 68 42 82 6 106L12 52Z"
        fill="url(#checkerPat)"
        stroke="#171717"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Acid lime jagged starburst */
export function LimeStarburst({ className = 'w-40 h-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden="true" className={className}>
      <path
        d="M80 4L94 42L134 16L116 56L158 64L122 86L150 122L106 112L106 156L78 122L44 152L54 110L10 116L40 82L6 54L50 56L34 14L70 42L80 4Z"
        fill="#CBFF38"
      />
    </svg>
  );
}

/** Acid lime 3D wireframe sphere */
export function WireframeGlobe({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="globeLime" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#EAFF8C" />
          <stop offset="55%" stopColor="#CBFF38" />
          <stop offset="100%" stopColor="#8BB800" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="48" fill="url(#globeLime)" stroke="#171717" strokeWidth="2.2" />
      <ellipse cx="60" cy="60" rx="26" ry="48" stroke="#171717" strokeWidth="1.6" />
      <ellipse cx="60" cy="60" rx="10" ry="48" stroke="#171717" strokeWidth="1.4" />
      <line x1="12" y1="60" x2="108" y2="60" stroke="#171717" strokeWidth="1.6" />
      <path d="M18 36C38 44 82 44 102 36" stroke="#171717" strokeWidth="1.5" />
      <path d="M18 84C38 76 82 76 102 84" stroke="#171717" strokeWidth="1.5" />
    </svg>
  );
}

/** Retro crisp pixel pointer cursor */
export function PixelCursorArt({ className = 'w-14 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 4V42L14 33L21 48L29 44L22 29H36L4 4Z"
        fill="#FFFFFF"
        stroke="#171717"
        strokeWidth="4"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

/** Hand-drawn doodle crown */
export function DoodleCrown({
  color = '#171717',
  className = 'w-14 h-12',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 72 56" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 44L4 12L23 28L36 6L49 28L68 12L64 44L8 44Z"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M10 51H62" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** Hand-drawn flame accent */
export function DoodleFlame({ className = 'w-9 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 48" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21 4C21 4 33 14 33 27C33 36 27 43 19 43C11 43 6 36 6 28C6 20 12 14 14 10C15 16 18 18 20 15C22 12 21 4 21 4Z"
        fill="#171717"
      />
      <path
        d="M20 22C20 22 25 27 25 32C25 36 22 38 19 38C16 38 14 35 14 32C14 29 17 26 20 22Z"
        fill="#F7F2E8"
      />
    </svg>
  );
}

/** Hand-drawn 3-stroke motion burst lines */
export function DoodleMotionLines({
  color = '#171717',
  className = 'w-11 h-11',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className={className}>
      <path d="M8 24L24 6" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M18 35L44 16" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
      <path d="M26 46L50 38" stroke={color} strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** Expressive hand-drawn double brush underline */
export function BrushUnderline({
  color = '#FF4FA3',
  className = 'w-full h-5',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 280 26" fill="none" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path
        d="M4 13C72 5 186 4 276 11"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M36 21C112 16 196 15 262 20"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.88"
      />
    </svg>
  );
}

/** Playful curly editorial arrow pointing right (Selected Chaos header) */
export function CurlyArrow({ className = 'w-28 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 56" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 26C24 10 48 8 56 22C62 32 48 44 40 36C32 28 46 12 68 14C92 16 104 28 114 44"
        stroke="#171717"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M99 42L116 47L118 29"
        stroke="#171717"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Stacked torn lavender zine stickers on right of Hero */
export function StackedTagStickers({ className = '' }: { className?: string }) {
  const tags = [
    { text: 'CREATIVE', rot: '-4deg' },
    { text: 'BRAND', rot: '-2deg' },
    { text: 'DIGITAL', rot: '-5deg' },
    { text: 'CULTURE', rot: '-3deg' },
  ];
  return (
    <div className={`flex flex-col items-start gap-1.5 select-none ${className}`} aria-hidden="true">
      <DoodleFlame className="w-7 h-8 self-end -mb-1 mr-1" />
      {tags.map((tag) => (
        <div
          key={tag.text}
          style={{ transform: `rotate(${tag.rot})` }}
          className="bg-[#B7A0FF] text-[#171717] font-display font-black italic text-xl xl:text-2xl leading-none tracking-tight px-3 py-1 rounded-sm shadow-[3px_3px_0px_#171717] border border-[#171717]"
        >
          {tag.text}
        </div>
      ))}
    </div>
  );
}
