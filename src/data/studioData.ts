export type ProjectCategory = 'Brand Identity' | 'Digital Experience' | 'Campaign';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  trademark?: boolean;
  category: ProjectCategory;
  shortDescription: string;
  image?: string;
  accentBg: string;
  accentText: string;
  year: string;
  client: string;
  featured: boolean;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: ProjectMetric[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  iconName: 'chess' | 'layers' | 'monitor' | 'megaphone';
  capabilities: string[];
  timeline: string;
}

export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  line1: string;
  line2: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
  accent: string;
}

export const HERO_MASCOT_IMG = '/src/assets/images/hero_blue_mascot_1796670515277.jpg';
export const CTA_BUST_IMG = '/src/assets/images/cta_marble_bust_1796670519421.jpg';

export const NAV_LINKS = [
  { label: 'WORK', href: '#work' },
  { label: 'SERVICES', href: '#services' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'offscript',
    title: 'OFFSCRIPT',
    trademark: true,
    category: 'Brand Identity',
    shortDescription: 'Fashion brand identity for a new generation.',
    image: '/src/assets/images/project_offscript_1796670519851.jpg',
    accentBg: '#FF4FA3',
    accentText: '#171717',
    year: '2026',
    client: 'Concept Lab Study',
    featured: true,
    challenge:
      'Streetwear feeds were drowning in identical beige minimalism. This concept explores a visual language that feels raw, tactile, and impossible to miss in a quick scroll.',
    solution:
      'Built an identity direction around expressive condensed type, cut-paper lookbook photography, custom woven tags, and a playful campaign kit teams can remix season after season.',
    deliverables: [
      'Brand Strategy & Positioning',
      'Visual Identity & Custom Wordmark',
      'Art Direction & Lookbook System',
      'Packaging & Woven Labels',
    ],
    metrics: [
      { value: 'SPEC LAB', label: 'Concept direction study' },
      { value: '4 ASSETS', label: 'Identity, lookbook, social, merch' },
      { value: '2 WEEKS', label: 'Typical delivery sprint' },
    ],
  },
  {
    id: 'playmode',
    title: 'PLAYMODE',
    trademark: true,
    category: 'Digital Experience',
    shortDescription: 'An interactive platform concept for modern play.',
    image: '/src/assets/images/project_playmode_1796670518048.jpg',
    accentBg: '#334DFF',
    accentText: '#FFFFFF',
    year: '2026',
    client: 'Concept Lab Study',
    featured: true,
    challenge:
      'Indie hardware and community launches often default to sterile SaaS dashboards instead of spaces built for joy and curiosity.',
    solution:
      'Designed a tactile web playground concept with spring-physics navigation, bold hardware art direction, and kinetic micro-interactions that turn browsing into play.',
    deliverables: [
      'Interactive Web Concept',
      'Hardware Art Direction',
      'Motion Design System',
      'Design Tokens & Component Kit',
    ],
    metrics: [
      { value: 'SPEC LAB', label: 'Interactive web concept' },
      { value: '48H', label: 'One-pager sprint option' },
      { value: 'MOTION', label: 'Scroll & micro-interaction kit' },
    ],
  },
  {
    id: 'good-juice',
    title: 'GOOD JUICE',
    trademark: true,
    category: 'Campaign',
    shortDescription: 'A bold campaign concept for a louder beverage shelf.',
    image: '/src/assets/images/project_good_juice_1796670519384.jpg',
    accentBg: '#FF7438',
    accentText: '#171717',
    year: '2026',
    client: 'Concept Lab Study',
    featured: true,
    challenge:
      'Functional sodas lean heavily into clinical wellness stereotypes. This concept pushes pure, joyful shelf presence and shareable social energy.',
    solution:
      'Stripped the can down to huge typography on matte cream aluminum, paired with splash visuals, street wheatpaste posters, and creator flavor reels.',
    deliverables: [
      'Launch Campaign Concept',
      'Packaging Direction',
      'Product Stills & Reels Pack',
      'OOH & Social Creator Toolkit',
    ],
    metrics: [
      { value: 'SPEC LAB', label: 'Campaign & packaging concept' },
      { value: 'REELS + IG', label: 'Social-first rollout kit' },
      { value: 'OOH', label: 'Wheatpaste & street posters' },
    ],
  },
  {
    id: 'hyperloop-fm',
    title: 'HYPERLOOP FM',
    trademark: false,
    category: 'Digital Experience',
    shortDescription: '24/7 underground radio and visual synthesizer concept.',
    accentBg: '#CBFF38',
    accentText: '#171717',
    year: '2026',
    client: 'Concept Lab Study',
    featured: false,
    challenge:
      'Independent radio stations struggle to translate the tactile energy of late-night broadcasts into a browser listening experience.',
    solution:
      'Explored an audio-reactive live player with zine episode covers, instant track IDs, and community chat rooms that feel like hanging out in the studio booth.',
    deliverables: [
      'Web Audio Concept',
      'Generative Cover System',
      'Live Broadcast Identity',
    ],
    metrics: [
      { value: 'SPEC LAB', label: 'Digital product concept' },
      { value: 'WEB + UI', label: 'Live player art direction' },
    ],
  },
  {
    id: 'velvet-riot',
    title: 'VELVET RIOT',
    trademark: true,
    category: 'Brand Identity',
    shortDescription: 'Unapologetic beauty system built for stage lights and late nights.',
    accentBg: '#B7A0FF',
    accentText: '#171717',
    year: '2026',
    client: 'Concept Lab Study',
    featured: false,
    challenge:
      'Clean-girl beige aesthetics have flattened the color cosmetics aisle. This study explores packaging people proudly leave on the table.',
    solution:
      'Created chrome-dipped sculptural compacts, loud condensed shade naming, and an editorial campaign direction inspired by 35mm flash film.',
    deliverables: [
      'Brand World & Tone of Voice',
      'Structural Packaging Direction',
      '35mm Campaign Direction',
    ],
    metrics: [
      { value: 'SPEC LAB', label: 'Brand identity concept' },
      { value: '35MM', label: 'Flash editorial art direction' },
    ],
  },
  {
    id: 'sonic-drop',
    title: 'SONIC DROP',
    trademark: false,
    category: 'Campaign',
    shortDescription: 'Pop-up listening tour concept turning subway exits into stages.',
    accentBg: '#171717',
    accentText: '#CBFF38',
    year: '2026',
    client: 'Concept Lab Study',
    featured: false,
    challenge:
      'Hardware spec sheets rarely convert younger music fans. People need to feel the energy before ever checking the price tag.',
    solution:
      'Mapped out surprise city pop-up booths with giant fluorescent posters, NFC vinyl passes, and instant live-mixed reels captured on site.',
    deliverables: [
      'Experiential Campaign Concept',
      'Guerrilla OOH & Poster System',
      'Creator Event Playbook',
    ],
    metrics: [
      { value: 'SPEC LAB', label: 'Experiential campaign concept' },
      { value: 'REELS', label: 'On-site social capture system' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'brand-strategy',
    title: 'BRAND STRATEGY',
    description: 'Positioning, storytelling and brand worlds.',
    bgColor: '#CBFF38',
    iconName: 'chess',
    capabilities: [
      'Cultural & Category Audits',
      'Brand Positioning & Architecture',
      'Verbal Identity & Tone of Voice',
      'Launch Playbooks & Worldbuilding',
    ],
    timeline: '3 to 5 weeks',
  },
  {
    id: 'visual-identities',
    title: 'VISUAL IDENTITIES',
    description: 'Distinctive, scalable and culture-ready design.',
    bgColor: '#B7A0FF',
    iconName: 'layers',
    capabilities: [
      'Logo Systems & Custom Typography',
      'Color, Motion & Illustration Worlds',
      'Packaging & Tactile Merch Systems',
      'Living Brand Guidelines',
    ],
    timeline: '4 to 8 weeks',
  },
  {
    id: 'digital-experiences',
    title: 'DIGITAL EXPERIENCES',
    description: 'Web, product and interactive experiences that hit.',
    bgColor: '#FF4FA3',
    iconName: 'monitor',
    capabilities: [
      'Flagship Websites & Creative Dev',
      'Interactive Product Launches',
      'Motion Systems & WebGL Moments',
      'Design Systems & Prototyping',
    ],
    timeline: '6 to 10 weeks',
  },
  {
    id: 'culture-campaigns',
    title: 'CULTURE & CAMPAIGNS',
    description: 'Ideas, content and campaigns that get people talking.',
    bgColor: '#FF7438',
    iconName: 'megaphone',
    capabilities: [
      'Integrated Campaign Concepts',
      'Art Direction & Film Production',
      'Social-First Content Engines',
      'Pop-Ups, OOH & Guerrilla Drops',
    ],
    timeline: '4 to 6 weeks',
  },
];

export const STUDIO_STATS: StatItem[] = [
  { id: 'sprint', target: 48, suffix: 'H', line1: 'SPRINT', line2: 'ONE-PAGERS' },
  { id: 'launch', target: 350, suffix: '€', line1: 'LAUNCH', line2: 'STARTING TIER' },
  { id: 'craft', target: 100, suffix: '%', line1: 'DIRECT', line2: 'SENIOR CRAFT' },
  { id: 'templates', target: 0, suffix: '', line1: 'SAFE', line2: 'TEMPLATES' },
];

export const STUDIO_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'BLENDING IN IS THE REAL RISK',
    description:
      'Safe work disappears in half a second. We craft sharp visual and verbal hooks that earn attention without begging for it.',
    accent: '#CBFF38',
  },
  {
    number: '02',
    title: 'MOTION IS PART OF THE LOGO',
    description:
      'Static brand PDFs belong in 2012. Every system we design is born to move, react, scroll, and feel alive across every screen.',
    accent: '#FF4FA3',
  },
  {
    number: '03',
    title: 'CULTURE FIRST, FORMAT SECOND',
    description:
      'Before opening Figma or code editors, we spend real time inside the communities you care about, listening to how they talk and share so your brand arrives like a friend.',
    accent: '#B7A0FF',
  },
  {
    number: '04',
    title: 'PLAYFUL ENERGY, RUTHLESS CRAFT',
    description:
      'Behind every wild color clash and expressive headline sits crisp typography, real accessibility, fast performance, and measurable growth.',
    accent: '#FF7438',
  },
];

export const BUDGET_OPTIONS = [
  '$15K to $30K',
  '$30K to $60K',
  '$60K to $100K',
  '$100K+',
] as const;
