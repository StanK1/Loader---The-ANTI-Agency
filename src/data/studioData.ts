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
    client: 'Offscript Apparel London',
    featured: true,
    challenge:
      'Streetwear feeds were drowning in identical beige minimalism. Offscript wanted a visual language that felt raw, tactile, and impossible to miss in a quick scroll.',
    solution:
      'We built a bold identity around expressive condensed type, cut-paper lookbook photography, custom woven tags, and a playful campaign kit their team can remix season after season.',
    deliverables: [
      'Brand Strategy & Positioning',
      'Visual Identity & Custom Wordmark',
      'Art Direction & Lookbook System',
      'Packaging & Woven Labels',
    ],
    metrics: [
      { value: '4.2x', label: 'Drop-day sellout velocity' },
      { value: '+185%', label: 'Organic social mentions in 90 days' },
      { value: '62K', label: 'Waitlist signups pre-launch' },
    ],
  },
  {
    id: 'playmode',
    title: 'PLAYMODE',
    trademark: true,
    category: 'Digital Experience',
    shortDescription: 'An interactive platform for modern play.',
    image: '/src/assets/images/project_playmode_1796670518048.jpg',
    accentBg: '#334DFF',
    accentText: '#FFFFFF',
    year: '2026',
    client: 'Playmode Interactive',
    featured: true,
    challenge:
      'Playmode was launching an indie arcade community and hardware drop, but their early prototypes felt like another sterile SaaS dashboard instead of a place built for joy and curiosity.',
    solution:
      'We designed a tactile web playground with spring-physics navigation, custom 3D hardware showcases, sound-reactive micro-interactions, and an arcade leaderboard that turns browsing into play.',
    deliverables: [
      'Interactive Web Platform',
      '3D Hardware Art Direction',
      'Motion Design System',
      'Design Tokens & Component Kit',
    ],
    metrics: [
      { value: '6m 40s', label: 'Average session dwell time' },
      { value: '+240%', label: 'Community sign-up conversion' },
      { value: 'Awwwards', label: 'Site of the Day Honoree' },
    ],
  },
  {
    id: 'good-juice',
    title: 'GOOD JUICE',
    trademark: true,
    category: 'Campaign',
    shortDescription: 'A bold campaign for a healthier, happier you.',
    image: '/src/assets/images/project_good_juice_1796670519384.jpg',
    accentBg: '#FF7438',
    accentText: '#171717',
    year: '2025',
    client: 'Good Juice Beverage Co.',
    featured: true,
    challenge:
      'Functional sodas were leaning into clinical wellness stereotypes. Good Juice wanted pure, joyful shelf presence and real word of mouth.',
    solution:
      'We stripped the can down to huge typography on matte cream aluminum, then brought it to life with splash photography, street wheatpaste posters, and creator flavor challenges.',
    deliverables: [
      'Integrated Launch Campaign',
      'Packaging Refresh',
      'High-Speed Product Film & Stills',
      'OOH & Social Creator Toolkit',
    ],
    metrics: [
      { value: '1.8M', label: 'Cans sold in launch quarter' },
      { value: '14M+', label: 'Campaign impressions across TikTok & IG' },
      { value: '320+', label: 'New retail doors unlocked' },
    ],
  },
  {
    id: 'hyperloop-fm',
    title: 'HYPERLOOP FM',
    trademark: false,
    category: 'Digital Experience',
    shortDescription: '24/7 underground radio and visual synthesizer on the web.',
    accentBg: '#CBFF38',
    accentText: '#171717',
    year: '2025',
    client: 'Hyperloop Radio Collective',
    featured: false,
    challenge:
      'Independent radio stations struggled to translate the tactile energy of late-night pirate broadcasts into a browser listening experience.',
    solution:
      'Built an audio-reactive live player with hand-styled zine episode covers, instant track IDs, and community chat rooms that feel like hanging out in the studio booth.',
    deliverables: [
      'Web Audio Experience',
      'Generative Cover System',
      'Live Broadcast Identity',
    ],
    metrics: [
      { value: '94K', label: 'Monthly active live listeners' },
      { value: '3.1x', label: 'Merch store revenue lift' },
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
    year: '2025',
    client: 'Velvet Riot Beauty',
    featured: false,
    challenge:
      'Clean-girl beige aesthetics had flattened the color cosmetics aisle. Velvet Riot wanted packaging people proudly leave on the table.',
    solution:
      'Created chrome-dipped sculptural compacts, loud condensed shade naming, and an editorial campaign shot entirely on 35mm flash film.',
    deliverables: [
      'Brand World & Tone of Voice',
      'Structural Packaging Direction',
      '35mm Launch Campaign',
    ],
    metrics: [
      { value: '78%', label: 'Repeat customer rate in 6 months' },
      { value: '+310%', label: 'Direct-to-consumer launch week sales' },
    ],
  },
  {
    id: 'sonic-drop',
    title: 'SONIC DROP',
    trademark: false,
    category: 'Campaign',
    shortDescription: 'Pop-up listening tour turning subway exits into live stages.',
    accentBg: '#171717',
    accentText: '#CBFF38',
    year: '2026',
    client: 'Soundwave Audio',
    featured: false,
    challenge:
      'Hardware spec sheets rarely convert younger music fans. Soundwave needed people to physically feel the bass before ever checking the price tag.',
    solution:
      'Orchestrated 6 surprise city pop-up booths with giant fluorescent posters, NFC vinyl passes, and instant live-mixed reels captured on site.',
    deliverables: [
      'Experiential Campaign',
      'Guerrilla OOH & Poster System',
      'Creator Event Production',
    ],
    metrics: [
      { value: '22K', label: 'In-person attendees across 6 cities' },
      { value: '9.4M', label: 'Earned social video views' },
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
  { id: 'brands', target: 50, suffix: '+', line1: 'BRANDS', line2: '& CREATORS' },
  { id: 'projects', target: 120, suffix: '+', line1: 'PROJECTS', line2: 'DELIVERED' },
  { id: 'industries', target: 8, suffix: '+', line1: 'INDUSTRIES', line2: '(AND COUNTING)' },
  { id: 'energy', target: 100, suffix: '%', line1: 'CREATIVE', line2: 'ENERGY' },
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
