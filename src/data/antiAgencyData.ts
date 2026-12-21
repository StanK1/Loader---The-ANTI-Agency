export const ANTI_AGENCY_HERO_IMG = '/assets/aistudio/image_1d830048.png';

export const ANTI_AGENCY_CUTOUTS = {
  model: '/src/assets/images/anti_agency_model_1796678239404.jpg',
  davidBust: '/src/assets/images/anti_agency_david_bust_1796678240068.jpg',
  davidHeadphones: '/src/assets/images/david_headphones_manifesto_1796682569096.jpg',
  pinkTv: '/src/assets/images/anti_agency_pink_tv_1796678241216.jpg',
  stripEye: '/src/assets/images/anti_agency_strip_eye_1796678242891.jpg',
  stripBalloon: '/src/assets/images/anti_agency_strip_balloon_1796678242901.jpg',
  stripSubway: '/src/assets/images/anti_agency_strip_subway_1796678243729.jpg',
} as const;

export interface HeroServiceHotspot {
  id: string;
  label: string;
  serviceTitle: string;
  /** Position percentages relative to the cropped hero artboard */
  topPct: number;
  leftPct: number;
  widthPct: number;
  heightPct: number;
  rotateDeg: number;
}

/**
 * Interactive ripped-paper service strips for the Anti-Agency hero.
 */
export const HERO_SERVICE_HOTSPOTS: HeroServiceHotspot[] = [
  {
    id: 'brand-strategy',
    label: 'BRAND STRATEGY',
    serviceTitle: 'BRAND STRATEGY',
    topPct: 26.2,
    leftPct: 80.5,
    widthPct: 18.2,
    heightPct: 7.4,
    rotateDeg: -4.5,
  },
  {
    id: 'visual-identities',
    label: 'VISUAL IDENTITIES',
    serviceTitle: 'VISUAL IDENTITIES',
    topPct: 34.4,
    leftPct: 80.0,
    widthPct: 18.4,
    heightPct: 7.4,
    rotateDeg: -4.5,
  },
  {
    id: 'digital-experiences',
    label: 'DIGITAL EXPERIENCES',
    serviceTitle: 'DIGITAL EXPERIENCES',
    topPct: 42.4,
    leftPct: 78.8,
    widthPct: 20.2,
    heightPct: 7.6,
    rotateDeg: -4.5,
  },
  {
    id: 'culture-campaigns',
    label: 'CULTURE & CAMPAIGNS',
    serviceTitle: 'CULTURE & CAMPAIGNS',
    topPct: 50.8,
    leftPct: 81.8,
    widthPct: 15.8,
    heightPct: 7.4,
    rotateDeg: -4.5,
  },
];

export interface AntiAgencyServiceStyle {
  id: string;
  index: string;
  bgColor: string;
  textColor: string;
  mutedTextColor: string;
  accentBadgeBg: string;
  accentBadgeText: string;
  tapeColor: string;
}

export const ANTI_AGENCY_SERVICE_STYLES: Record<string, AntiAgencyServiceStyle> = {
  'brand-strategy': {
    id: 'brand-strategy',
    index: '01',
    bgColor: '#CBFF38',
    textColor: '#141414',
    mutedTextColor: 'rgba(20,20,20,0.82)',
    accentBadgeBg: '#141414',
    accentBadgeText: '#CBFF38',
    tapeColor: '#E5DFD2',
  },
  'visual-identities': {
    id: 'visual-identities',
    index: '02',
    bgColor: '#1E3EFF',
    textColor: '#FFFFFF',
    mutedTextColor: 'rgba(255,255,255,0.88)',
    accentBadgeBg: '#CBFF38',
    accentBadgeText: '#141414',
    tapeColor: '#FF2B97',
  },
  'digital-experiences': {
    id: 'digital-experiences',
    index: '03',
    bgColor: '#FF2B97',
    textColor: '#141414',
    mutedTextColor: 'rgba(20,20,20,0.85)',
    accentBadgeBg: '#141414',
    accentBadgeText: '#FFFFFF',
    tapeColor: '#CBFF38',
  },
  'culture-campaigns': {
    id: 'culture-campaigns',
    index: '04',
    bgColor: '#F3EFE6',
    textColor: '#141414',
    mutedTextColor: 'rgba(20,20,20,0.80)',
    accentBadgeBg: '#141414',
    accentBadgeText: '#CBFF38',
    tapeColor: '#1E3EFF',
  },
};

export const ANTI_AGENCY_MARQUEE_ITEMS = [
  { text: 'THE ANTI-AGENCY', italic: true },
  { text: 'BRAND WORLDS', italic: false },
  { text: 'DIGITAL EXPERIENCES', italic: true },
  { text: 'CULTURE', italic: false },
  { text: 'CAMPAIGNS', italic: false },
] as const;

export const CONTACT_SHEET_FRAMES = [
  {
    id: 'frame-01',
    code: 'ROLL 01 / 35MM EYE',
    caption: 'Raw monochrome 35mm macro eye study',
    asset: '/src/assets/images/anti_agency_strip_eye_1796678242891.jpg',
    bgSize: 'cover',
    bgPos: '50% 50%',
  },
  {
    id: 'frame-02',
    code: 'ROLL 02 / CHROME POP',
    caption: 'Liquid chrome balloon sculpture on punk pink',
    asset: '/src/assets/images/anti_agency_strip_balloon_1796678242901.jpg',
    bgSize: 'cover',
    bgPos: '50% 45%',
  },
  {
    id: 'frame-03',
    code: 'ROLL 03 / TRANSIT BLUR',
    caption: 'High-speed 35mm underground subway motion blur',
    asset: '/src/assets/images/anti_agency_strip_subway_1796678243729.jpg',
    bgSize: '132%',
    bgPos: '50% 50%',
  },
  {
    id: 'frame-04',
    code: 'ROLL 04 / PLAYMODE',
    caption: 'Raw studio contact proofs & hardware editorial study',
    asset: '/src/assets/images/project_playmode_1796670518048.jpg',
    bgSize: 'cover',
    bgPos: '50% 50%',
  },
] as const;

export const ANTI_AGENCY_CLICHES = [
  '120-SLIDE SYNERGY DECKS',
  'SAFE BEIGE REBRANDS',
  '6-MONTH DISCOVERY CALLS',
  'COPY-PASTE SAAS TEMPLATES',
  'DESIGN BY COMMITTEE',
] as const;

export interface ManifestoRule {
  id: string;
  number: string;
  title: string;
  tagline: string;
  body: string;
  proofMetric: string;
  accentColor: string;
  textColor: string;
}

export const ANTI_AGENCY_MANIFESTO: ManifestoRule[] = [
  {
    id: 'kill-safe',
    number: '01',
    title: 'KILL THE SAFE OPTION FIRST.',
    tagline: 'Polite work disappears before anyone finishes scrolling.',
    body: 'Most pitch decks sneak in two cautious backups just in case someone gets nervous. We skip straight to the brave idea, the one that gives you butterflies, and craft it until it sings.',
    proofMetric: '4.2X LAUNCH VELOCITY',
    accentColor: '#FF2090',
    textColor: '#FFFFFF',
  },
  {
    id: 'culture-native',
    number: '02',
    title: 'CULTURE OVER CORPORATE.',
    tagline: 'Good ideas live in the streets, not inside glass boardrooms.',
    body: 'Before we sketch a single letter, we listen closely to the music, zines, corners of the internet, and late night conversations your audience actually loves. Real resonance starts with paying attention.',
    proofMetric: '14M+ ORGANIC REACH',
    accentColor: '#CBFF38',
    textColor: '#141414',
  },
  {
    id: 'motion-native',
    number: '03',
    title: 'MOTION IS THE LOGO.',
    tagline: 'A living brand should never feel frozen inside a PDF.',
    body: 'We design marks, type, and worlds that breathe, tilt, and answer back the moment you touch the screen. When craft moves with soul, people want to linger inside it.',
    proofMetric: '6M 40S AVG DWELL TIME',
    accentColor: '#1B3BFF',
    textColor: '#FFFFFF',
  },
  {
    id: 'direct-craft',
    number: '04',
    title: 'ZERO ACCOUNT LAYERS.',
    tagline: 'You sit right across the table from the people making the work.',
    body: 'No telephone games and no disappearing act after kickoff. The writers, designers, artists, and builders who fall in love with your brief stay with it all the way to launch night.',
    proofMetric: '3 TO 8 WEEK SPRINTS',
    accentColor: '#141414',
    textColor: '#CBFF38',
  },
];

export const DISCIPLINE_LAB_EXTRAS: Record<
  string,
  {
    code: string;
    mantra: string;
    outputs: string[];
    idealFor: string;
    accent: string;
    ink: string;
  }
> = {
  'brand-strategy': {
    code: '01 / POSITIONING',
    mantra: 'Uncover the truth only your brand can tell, then say it loud enough to wake up the room.',
    outputs: [
      'Category & Culture Deep Dive',
      'Brand Story & Creative Manifesto',
      'Naming, Voice & Sharp Taglines',
      'Launch Playbook & Worldbuilding',
    ],
    idealFor: 'Founders starting from scratch, bold relaunches, and restless challengers',
    accent: '#CBFF38',
    ink: '#141414',
  },
  'visual-identities': {
    code: '02 / ART DIRECTION',
    mantra: 'Visual worlds so unmistakable people know it is yours even when the logo is hidden.',
    outputs: [
      'Expressive Wordmarks & Custom Type',
      'Collage Art Direction & 35mm Photography',
      'Tactile Packaging, Print Zines & Merch',
      'Living, Interactive Brand Books',
    ],
    idealFor: 'Fashion labels, indie CPG drops, music artists, and beauty brands',
    accent: '#1B3BFF',
    ink: '#FFFFFF',
  },
  'digital-experiences': {
    code: '03 / CREATIVE DEV',
    mantra: 'Websites with pulse, tactile motion, and the thrill of discovering something handmade.',
    outputs: [
      'Flagship Websites & Launch Microsites',
      'Bespoke Motion & Scroll Choreography',
      'Interactive Product Stories & 3D Moments',
      'Clean, Scalable React & Design Systems',
    ],
    idealFor: 'Product drops, creative studios, hardware makers, and cultural platforms',
    accent: '#FF2090',
    ink: '#FFFFFF',
  },
  'culture-campaigns': {
    code: '04 / CAMPAIGNS',
    mantra: 'Stories and stunts people send to their group chat at midnight without being asked.',
    outputs: [
      'Street Wheatpaste, Billboards & OOH',
      '35mm Campaign Films & Studio Stills',
      'Creator Toolkits & Social Storytelling',
      'Pop Up Spaces & Real World Moments',
    ],
    idealFor: 'Big launches, cultural moments, and brands ready to make noise',
    accent: '#141414',
    ink: '#CBFF38',
  },
};

export const STUDIO_WALL_FRAMES = [
  {
    id: 'wall-01',
    index: '01',
    title: '35MM & PRINT PRESS LAB',
    subtitle: 'Analog film, xerox halftones, and hand torn paper scanned right on our studio table.',
    image: '/src/assets/images/anti_agency_strip_eye_1796678242891.jpg',
    imageClass: 'object-cover',
    tapeColor: '#CBFF38',
    tag: 'ANALOG CRAFT',
  },
  {
    id: 'wall-02',
    index: '02',
    title: 'SCULPTURAL 3D & CHROME',
    subtitle: 'Liquid chrome, glossy vinyl, and classical marble splashed with fresh neon paint.',
    image: '/src/assets/images/anti_agency_strip_balloon_1796678242901.jpg',
    imageClass: 'object-cover object-center',
    tapeColor: '#1B3BFF',
    tag: 'MATERIAL LAB',
  },
  {
    id: 'wall-03',
    index: '03',
    title: 'GUERRILLA STREET ENERGY',
    subtitle: 'Made for subway walls, wheatpaste corners, late night drops, and curious thumbs.',
    image: '/src/assets/images/anti_agency_strip_subway_1796678243729.jpg',
    imageClass: 'object-cover scale-[1.32]',
    tapeColor: '#FF2090',
    tag: 'REAL WORLD',
  },
  {
    id: 'wall-04',
    index: '04',
    title: 'ANALOG TAPE & ZINE NOISE',
    subtitle: 'Translucent neon plastic, torn cobalt scraps, and raw 35mm flash textures built to stop the scroll.',
    image: '/src/assets/images/genz_cassette_zine.webp',
    imageClass: 'object-cover object-center',
    tapeColor: '#FF2090',
    tag: 'GEN Z ZINE',
  },
  {
    id: 'wall-05',
    index: '05',
    title: 'Y2K CHROME & DROP CULTURE',
    subtitle: 'Liquid silver, acid lime mesh, and loud halftone splashes made for feeds and streetwear launches.',
    image: '/src/assets/images/genz_sneaker_pop.webp',
    imageClass: 'object-cover object-center',
    tapeColor: '#CBFF38',
    tag: 'POP DIRECTION',
  },
  {
    id: 'wall-06',
    index: '06',
    title: 'LO FI CAMCORDER & REELS',
    subtitle: 'Sticker bombed mini DV energy, punchy short form edits, and social content that feels human.',
    image: '/src/assets/images/genz_camcorder_reels.webp',
    imageClass: 'object-cover object-center',
    tapeColor: '#1B3BFF',
    tag: 'VIDEO & SOCIAL',
  },
] as const;
