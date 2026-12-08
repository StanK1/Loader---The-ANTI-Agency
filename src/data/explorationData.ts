export type VerdictType = 'retain' | 'combine' | 'reject';
export type DirectionId = 'direction-a' | 'direction-b' | 'direction-c';

export interface ReferenceConcept {
  id: string;
  index: string;
  name: string;
  tagline: string;
  sheetCol: number; // 0..3 in 4x2 reference grids
  sheetRow: number; // 0..1 in 4x2 reference grids
  palette: { hex: string; name: string }[];
  identityAndMood: string;
  typographyDirection: string;
  photographyTreatment: string;
  objectsAndTextures: string;
  layoutAndComposition: string;
  interactionOpportunities: string;
  distinctiveFactor: string;
  verdict: VerdictType;
  verdictRationale: string;
}

export interface ColorTokenSample {
  name: string;
  hex: string;
  role: string;
  textColor: string;
}

export interface CreativeDirection {
  id: DirectionId;
  code: string;
  name: string;
  subtitle: string;
  synthesizedFrom: string[];
  manifesto: string;
  palette: ColorTokenSample[];
  typography: {
    displayFont: string;
    displaySample: string;
    secondaryFont: string;
    secondarySample: string;
    monoFont: string;
    monoSample: string;
    rules: string[];
  };
  photographyDirection: {
    title: string;
    description: string;
    primaryAsset: string;
    secondaryAsset: string;
    artNotes: string[];
  };
  materialsAnd3D: {
    title: string;
    materials: string[];
    description: string;
  };
  motionPrinciples: {
    curve: string;
    tempo: string;
    behaviors: { name: string; detail: string }[];
  };
  strengths: string[];
  weaknesses: string[];
  clientFit: string;
  longevityScore: string;
  recommended: boolean;
}

export interface ImageryPillar {
  id: string;
  title: string;
  category: string;
  asset: string;
  objectPosition: string;
  purpose: string;
  avoid: string;
  adopt: string;
}

export interface HomepageTranslationStep {
  sectionNumber: string;
  sectionName: string;
  baselineState: string;
  refinedUpgrade: string;
  sourceInfluence: string;
}

export const REF_BOARD_HOMEPAGES = '/assets/aistudio/image_2565f42a.png';
export const REF_BOARD_HEROES = '/assets/aistudio/image_3a6b74d1.png';
export const KEY_VISUAL_PLAYGROUND = '/assets/aistudio/image_93558ed6.png';
export const KEY_VISUAL_CHAOS_HYBRID = '/assets/aistudio/image_8db3fd70.png';
export const KEY_VISUAL_ANTI_AGENCY = '/assets/aistudio/image_5cf4594d.png';
export const KEY_VISUAL_PLASTIC_DREAM = '/assets/aistudio/image_2d760ab6.png';

export const REFERENCE_CONCEPTS: ReferenceConcept[] = [
  {
    id: 'digital-playground',
    index: '01',
    name: 'Digital Playground',
    tagline: 'Kinetic tactile optimism meets bold street-editorial collage',
    sheetCol: 0,
    sheetRow: 0,
    palette: [
      { hex: '#F7F2E8', name: 'Warm Zine Cream' },
      { hex: '#171717', name: 'Ink Black' },
      { hex: '#CBFF38', name: 'Acid Lime' },
      { hex: '#FF4FA3', name: 'Bubblegum Pink' },
      { hex: '#1450FF', name: 'Cobalt Sky' },
    ],
    identityAndMood:
      'High-voltage, joyful, hyper-expressive studio energy. Feels like cracking open an independent art book that immediately starts moving.',
    typographyDirection:
      'Heavy slanted condensed display headlines with mixed color emphasis, hand-drawn underlines, and crisp grotesque body UI.',
    photographyTreatment:
      'Low-angle youth fashion portraits in saturated jackets and tinted eyewear, paired with cut-out silhouettes and graphic starburst backdrops.',
    objectsAndTextures:
      'Inflatable metallic stars, glossy smiley badges, warped checkerboard flags, hand-drawn doodle crowns, and crisp halftone spray edges.',
    layoutAndComposition:
      'Asymmetric split hero with overlapping stickers breaking container edges, balanced by rounded 3-column showcase cards underneath.',
    interactionOpportunities:
      'Spring-physics draggable stickers, cursor-reactive parallax layers, bouncy hover rotations, and tactile magnetic buttons.',
    distinctiveFactor:
      'Unmistakable creative joy and immediate brand recall—never mistaken for a polite corporate consultancy.',
    verdict: 'retain',
    verdictRationale:
      'CHOSEN CORE IDENTITY. Keeps LOUDER® unmistakably joyful, kinetic, and ownable—upgraded with art-directed editorial fashion photography and hyper-tactile chrome/vinyl 3D sculptures.',
  },
  {
    id: 'internet-chaos',
    index: '02',
    name: 'Internet Chaos',
    tagline: 'Post-ironic desktop OS nostalgia layered with brutalist wit',
    sheetCol: 1,
    sheetRow: 0,
    palette: [
      { hex: '#7D6BFF', name: 'Hyperlink Violet' },
      { hex: '#FF4FA3', name: 'Vapor Magenta' },
      { hex: '#CBFF38', name: 'Alert Lime' },
      { hex: '#F2F2F7', name: 'Classic OS Gray' },
      { hex: '#111116', name: 'Terminal Black' },
    ],
    identityAndMood:
      'Witty, self-aware, internet-native rebellion ("CREATIVE CHAOS AS A SERVICE"). Celebrates desktop culture and digital craft.',
    typographyDirection:
      'Bold italic condensed statements inside crisp 1px/2px bordered UI chrome, paired with pixel-sharp monospace labels (`louder.exe`, `Selected_Projects.exe`).',
    photographyTreatment:
      'Classical marble sculptures remixed with 8-bit pixel sunglasses, plush surreal objects, and framed studio artifacts inside mini browser windows.',
    objectsAndTextures:
      'Draggable retro OS windows, desktop folder stacks, pixel hourglasses, oversized pointer cursors, and subtle perspective wiregrids.',
    layoutAndComposition:
      'Multi-window desktop workspace composition where services, stats, and work live inside layered, overlapping UI frames.',
    interactionOpportunities:
      'Draggable/focusable project windows, interactive folder-tab service switcher, live progress bar micro-Easter eggs (`Creating chaos...`).',
    distinctiveFactor:
      'Turns the website itself into an interactive digital artifact rather than a passive scrolling brochure.',
    verdict: 'combine',
    verdictRationale:
      'Selectively adopt interactive OS micro-frames (e.g., folder service tabs or a draggable "Lab" drawer) as surgical punctuation—avoid covering the whole site in Windows 95 chrome.',
  },
  {
    id: 'future-nostalgia',
    index: '03',
    name: 'Future Nostalgia',
    tagline: 'Y2K chrome aerodynamics fused with sleek youth culture',
    sheetCol: 2,
    sheetRow: 0,
    palette: [
      { hex: '#0B0B14', name: 'Deep Void' },
      { hex: '#8894FF', name: 'Chrome Periwinkle' },
      { hex: '#CBFF38', name: 'Highlighter Volt' },
      { hex: '#D8DDE8', name: 'Liquid Silver' },
      { hex: '#5D40FF', name: 'Ultraviolet' },
    ],
    identityAndMood:
      'Aspirational, forward-looking, music-video polish. Bridges early-2000s optimism with next-generation product and culture design.',
    typographyDirection:
      'Wide metallic chrome wordmarks paired with ultra-tight italicized grotesque headlines and neon highlighter marker blocks.',
    photographyTreatment:
      'Dramatic low-angle fashion portraits in metallic silver puffer jackets and wraparound visor sunglasses under cool violet-blue rim lighting.',
    objectsAndTextures:
      'Iridescent compact discs, translucent purple game controllers, glowing retro CRT monitors, and hairline cybernetic grid meshes.',
    layoutAndComposition:
      'Full-bleed dark editorial framing with luminous foreground subjects and sleek rounded showcase cards.',
    interactionOpportunities:
      'Mouse-reactive specular chrome shaders, subtle CRT scanline reveals on hover, and smooth depth-of-field scroll transitions.',
    distinctiveFactor:
      'Elevates Gen Z nostalgia into a high-budget, culturally credible aesthetic that appeals to tech, music, and sneaker brands.',
    verdict: 'combine',
    verdictRationale:
      'Borrow the chrome/liquid-metal material craft and high-fashion editorial lighting for showcase projects and 3D hero artifacts; avoid dated CD/CRT clichés as primary framing.',
  },
  {
    id: 'plastic-paradise',
    index: '04',
    name: 'Plastic Paradise',
    tagline: 'Hyper-glossy inflatable surrealism in candy-colored dream worlds',
    sheetCol: 3,
    sheetRow: 0,
    palette: [
      { hex: '#F7C6F0', name: 'Cotton Candy' },
      { hex: '#FF46A2', name: 'Vinyl Pink' },
      { hex: '#7DA8FF', name: 'Poolside Sky' },
      { hex: '#D4FF2A', name: 'Balloon Lime' },
      { hex: '#171717', name: 'Contrast Ink' },
    ],
    identityAndMood:
      'Playful, hyper-tactile, candy-coated escapism. Feels like a glossy summer campaign drop for a cult beverage or beauty label.',
    typographyDirection:
      'Chunky inflated bubble-style display letters with subtle 3D drop shadows, contrasted against clean black rounded pill CTAs.',
    photographyTreatment:
      'Surreal 3D architectural poolscapes, translucent gummy bears, glistening beverage cans, and reflective water ripples under pastel skies.',
    objectsAndTextures:
      'Inflatable Mylar flowers, shiny PVC lounge chairs, translucent jelly materials, soft clouds, and glossy liquid ribbons.',
    layoutAndComposition:
      'Centered postcard composition with open sky negative space and soft, pillowy rounded card frames.',
    interactionOpportunities:
      'Squishy elastic hover physics, buoyant water-ripple reflections, and glossy sheen sweeps across cards.',
    distinctiveFactor:
      'Masterclass in tactile 3D surface finish—objects look physically squeezable and hyper-real.',
    verdict: 'combine',
    verdictRationale:
      'Adopt its hyper-tactile inflatable vinyl, glossy Mylar, and translucent jelly 3D material craft to elevate Digital Playground’s floating objects—avoiding pastel candy overload.',
  },
  {
    id: 'anti-agency',
    index: '05',
    name: 'Anti-Agency',
    tagline: 'Torn-paper punk zine brutality with razor-sharp fashion photography',
    sheetCol: 0,
    sheetRow: 1,
    palette: [
      { hex: '#F5F2EB', name: 'Newsprint Cream' },
      { hex: '#121212', name: 'Xerox Black' },
      { hex: '#CBFF38', name: 'Vandal Lime' },
      { hex: '#FF2D8B', name: 'Punk Paint Pink' },
      { hex: '#2845FF', name: 'Cobalt Wash' },
    ],
    identityAndMood:
      'Fearless, raw, gallery-grade rebellion. Communicates instant senior creative authority—confident enough to break rules with restraint.',
    typographyDirection:
      'Monumental compressed grotesque headlines (`ANTI-AGENCY.`) paired with typewriter/monospace captions, barcode metadata stamps, and aggressive scale contrast.',
    photographyTreatment:
      'High-contrast B&W editorial portraits interrupted by single surgical hits of neon paint, xerox halftone grain, and raw flash documentary photography.',
    objectsAndTextures:
      'Torn paper masks, masking tape strips, spray-painted crowns and crosses, brutalist halftone dots, and editorial contact-sheet strips.',
    layoutAndComposition:
      'Collage-driven editorial spreads with deliberate tension between crisp Swiss grid alignment and ripped organic edges.',
    interactionOpportunities:
      'Tactile paper-tear scroll wipes, paint-stroke underline draws on reveal, stamp-down hover states, and rapid film contact-sheet scrubs.',
    distinctiveFactor:
      'Feels like an Awwwards Agency of the Year—timeless editorial gravitas with unmistakable punk edge.',
    verdict: 'combine',
    verdictRationale:
      'Borrow its crisp editorial photography discipline and torn-paper ink contrast for the Statistics band and case study spreads so Digital Playground always reads as senior and art-directed.',
  },
  {
    id: 'dreamcore-studio',
    index: '06',
    name: 'Dreamcore Studio',
    tagline: 'Poetic surrealist worldbuilding with architectural serenity',
    sheetCol: 1,
    sheetRow: 1,
    palette: [
      { hex: '#3B5898', name: 'Twilight Cerulean' },
      { hex: '#F4A69E', name: 'Peach Horizon' },
      { hex: '#D8B4E2', name: 'Cloud Lavender' },
      { hex: '#F9F6F0', name: 'Alabaster' },
      { hex: '#CBFF38', name: 'Signal Lime' },
    ],
    identityAndMood:
      'Cinematic, calm, poetic, and architectural. Prioritizes atmospheric worldbuilding and spatial immersion over kinetic loudness.',
    typographyDirection:
      'Refined high-contrast editorial serif headlines (`Creative Worldbuilding.`) set softly against expansive sky gradients.',
    photographyTreatment:
      'Liminal surrealist 3D environments: floating botanical islands, classical colonnades, glass orbs hovering over mirror lakes, velvet sofas in clouds.',
    objectsAndTextures:
      'Refractive glass spheres, soft volumetric mist, carved marble arches, iridescent ice cubes, and painterly pastel skies.',
    layoutAndComposition:
      'Expansive full-bleed atmospheric canvas with generous negative space and tranquil bottom gallery cards.',
    interactionOpportunities:
      'Slow cinematic camera drifts on scroll, gentle refraction distortion on hover, and ambient spatial audio transitions.',
    distinctiveFactor:
      'Demonstrates museum-level compositional restraint and atmospheric storytelling.',
    verdict: 'reject',
    verdictRationale:
      'Too tranquil and ethereal for a studio named LOUDER®. Keep the respect for breathing room and glass/marble sculptural polish, but reject the sleepy liminal tone.',
  },
  {
    id: 'pop-culture-lab',
    index: '07',
    name: 'Pop Culture Laboratory',
    tagline: 'Manga-zine illustration energy with comic-book kinetic punch',
    sheetCol: 2,
    sheetRow: 1,
    palette: [
      { hex: '#FFF9F0', name: 'Comic Paper' },
      { hex: '#141414', name: 'India Ink' },
      { hex: '#FF4FA3', name: 'Pop Magenta' },
      { hex: '#D9FF26', name: 'Highlighter Yellow' },
      { hex: '#9E7BFF', name: 'Anime Violet' },
    ],
    identityAndMood:
      'Hyper-cultural, fandom-literate, graphic-novel energy. Speaks fluently to gaming, streetwear, anime, and internet subcultures.',
    typographyDirection:
      'Heavy black-outlined comic headline boxes stacked at rebellious angles with vibrant highlighter fills.',
    photographyTreatment:
      'Bold cel-shaded editorial illustration mixed with pop-art halftone photography (bubblegum fashion close-ups, illustrated ramen cups, custom sneakers).',
    objectsAndTextures:
      'Ben-Day halftone dot fields, thick 3px ink strokes, jagged comic lightning bolts, sticker patches, and hand-drawn crowns.',
    layoutAndComposition:
      'Graphic-novel panel rhythm with thick black frames and punchy asymmetric overlap.',
    interactionOpportunities:
      'Frame-by-frame comic flip animations, halftone hover reveals, and crisp sticker stamp sound/motion cues.',
    distinctiveFactor:
      'Zero corporate stiffness—instantly signals deep fluency in contemporary youth and internet culture.',
    verdict: 'reject',
    verdictRationale:
      'Full anime/comic illustration styling narrows perceived studio range to gaming/merch; keep only the bold graphic-panel confidence and halftone print texture as subtle accents.',
  },
  {
    id: 'neon-editorial',
    index: '08',
    name: 'Neon Editorial',
    tagline: 'High-fashion luxury lighting meets fluid futuristic sculpture',
    sheetCol: 3,
    sheetRow: 1,
    palette: [
      { hex: '#0B0714', name: 'Obsidian Plum' },
      { hex: '#FF2F92', name: 'Editorial Magenta' },
      { hex: '#38B6FF', name: 'Electric Cyan' },
      { hex: '#D4D0E8', name: 'Silver Mist' },
      { hex: '#CBFF38', name: 'Accent Volt' },
    ],
    identityAndMood:
      'Sensual, luxurious, nocturnal fashion-house sophistication. Feels like a global fragrance or spatial-computing keynote campaign.',
    typographyDirection:
      'Tall, razor-thin condensed editorial serif (`BRAND CULTURE EXPERIENCE.`) paired with restrained lowercase body copy and ghost outline buttons.',
    photographyTreatment:
      'Ultra-polished beauty and fashion photography bathed in bioluminescent magenta/cyan studio gels, paired with motion-blur portraits and backlit glass bottles.',
    objectsAndTextures:
      'Sculptural liquid glass ribbons, translucent iridescent chrome blobs, fine specular glow, and subtle 35mm darkroom grain.',
    layoutAndComposition:
      'Classic luxury magazine cover structure—commanding portrait bleed on right, airy vertical typographic column on left.',
    interactionOpportunities:
      'Fluid WebGL glass refraction trails, slow magnetic parallax, and silky exposure/focus transitions on project hover.',
    distinctiveFactor:
      'Proves LOUDER® can operate at luxury-fashion and flagship global-brand altitude.',
    verdict: 'reject',
    verdictRationale:
      'Full nocturnal dark-mode luxury clashes with Digital Playground’s sunny, bold daylight energy; keep only crisp studio specular lighting discipline on chrome 3D objects.',
  },
];

export const CREATIVE_DIRECTIONS: CreativeDirection[] = [
  {
    id: 'direction-a',
    code: 'DIRECTION A',
    name: 'Digital Playground',
    subtitle: 'Playful 3D objects, bold kinetic typography, surreal compositions & tactile joy',
    synthesizedFrom: ['01 Digital Playground', '04 Plastic Paradise', '07 Pop Culture Lab'],
    manifesto:
      'LOUDER® as an electric creative toybox for ambitious culture brands—where glossy 3D sculptures, spring physics, and saturated color clashes turn every scroll into play.',
    palette: [
      { name: 'Cream Canvas', hex: '#F7F2E8', role: 'Primary 60% background', textColor: '#171717' },
      { name: 'Cobalt Sky', hex: '#1450FF', role: 'Hero & brand immersion', textColor: '#FFFFFF' },
      { name: 'Acid Lime', hex: '#CBFF38', role: 'Primary CTA & kinetic highlight', textColor: '#171717' },
      { name: 'Bubblegum Pink', hex: '#FF4FA3', role: 'Expressive accent & badges', textColor: '#171717' },
      { name: 'Tangerine Pop', hex: '#FF6B2B', role: 'Secondary warm energy', textColor: '#171717' },
      { name: 'Ink Black', hex: '#171717', role: 'High-contrast type & strokes', textColor: '#FFFFFF' },
    ],
    typography: {
      displayFont: 'Barlow Condensed Black Italic',
      displaySample: 'WE MAKE GOOD NOISE.',
      secondaryFont: 'Inter Bold / Medium',
      secondarySample: 'Surreal 3D brand worlds and interactive playgrounds built for the internet generation.',
      monoFont: 'JetBrains Mono Bold',
      monoSample: 'PLAYFUL ENERGY · 60FPS PHYSICS · DROP 04',
      rules: [
        'Slanted condensed headlines set at -0.03em tracking with mixed cobalt/lime/pink word highlights.',
        'Hand-drawn brush underlines and sticker stamps break out of text baselines.',
        'Rounded 24–32px cards with 2px solid ink borders and playful drop shadows.',
      ],
    },
    photographyDirection: {
      title: 'Saturated Youth-Culture Fashion + Surreal 3D Props',
      description:
        'Low-angle daylight portraits in glossy puffers and neon eyewear composited with hyper-tactile 3D objects (chrome flowers, translucent vinyl characters, holographic hardware).',
      primaryAsset: KEY_VISUAL_PLAYGROUND,
      secondaryAsset: KEY_VISUAL_PLASTIC_DREAM,
      artNotes: [
        'Shoot talent on crisp clean backdrops with bold directional sunlight for authentic specular skin & fabric reflections.',
        'Treat 3D props as real physical studio objects—matching shadows and bounce light to the photography.',
        'Avoid flat cartoon clipart; every object must carry believable chrome, vinyl, or inflatable materiality.',
      ],
    },
    materialsAnd3D: {
      title: 'Chrome Vinyl, Inflatable Mylar & Translucent Jelly',
      materials: ['Liquid Chrome Petals', 'Inflatable Gloss PVC', 'Holographic Polycarbonate', 'Warped Op-Art Checkerboard'],
      description:
        'Tactile objects that feel physically squeezable or cold-metallic, floating with staggered organic buoyancy and cursor-driven tilt.',
    },
    motionPrinciples: {
      curve: 'Spring (stiffness: 320, damping: 18)',
      tempo: 'Snappy, buoyant, rubbery settle',
      behaviors: [
        { name: 'Magnetic Toybox', detail: 'Floating 3D props gently repel or lean toward the desktop cursor with depth-layered parallax.' },
        { name: 'Elastic Hover Pop', detail: 'Project cards tilt in 3D space while embedded badges spring outward by 6px.' },
        { name: 'Sticker Stamp Reveal', detail: 'Section tags slam onto the viewport with a subtle rotation overshoot.' },
      ],
    },
    strengths: [
      'Instant emotional dopamine—unforgettable within the first 1.5 seconds of landing.',
      'Direct evolution of the current LOUDER® baseline with higher photographic and 3D polish.',
      'Natural fit for consumer drops, beverage, gaming, music, and Gen Z lifestyle brands.',
    ],
    weaknesses: [
      'High density of bright props risks visual fatigue and lowers perceived seniority for $100K+ enterprise rebrands.',
      'Can age faster as maximalist inflatable 3D tropes become widely copied by templates.',
      'Requires disciplined whitespace control so copy never fights colorful 3D clutter.',
    ],
    clientFit: 'CPG / Beverage, Gaming, Youth Fashion, Creator Brands, Entertainment',
    longevityScore: '9.2 / 10 (Elevated)',
    recommended: true,
  },
  {
    id: 'direction-b',
    code: 'DIRECTION B',
    name: 'Editorial Chaos',
    subtitle: 'High-end editorial photography, brutalist zine typography & rebellious mixed-media collage',
    synthesizedFrom: ['05 Anti-Agency', '02 Internet Chaos', '01 Digital Playground'],
    manifesto:
      'LOUDER® as an unapologetic cultural powerhouse—anchoring fearless punk-zine art direction and razor-sharp editorial photography with surgical hits of neon, chrome, and interactive OS wit.',
    palette: [
      { name: 'Newsprint Cream', hex: '#F5F1E8', role: 'Tactile editorial canvas (60%)', textColor: '#141414' },
      { name: 'Xerox Ink', hex: '#141414', role: 'Brutalist type & dark bands (30%)', textColor: '#FFFFFF' },
      { name: 'Vandal Lime', hex: '#CBFF38', role: 'Primary action & vandal highlights', textColor: '#141414' },
      { name: 'Punk Pink', hex: '#FF2D8B', role: 'Paint slashes & editorial disruption', textColor: '#FFFFFF' },
      { name: 'Cobalt Wash', hex: '#2B4CFF', role: 'Collage contrast & interactive states', textColor: '#FFFFFF' },
      { name: 'Chrome Silver', hex: '#D6D9E2', role: 'Sculptural 3D focal punctuation', textColor: '#141414' },
    ],
    typography: {
      displayFont: 'Barlow Condensed Black + Brutalist Cutouts',
      displaySample: 'THE ANTI-AGENCY. WE MAKE GOOD NOISE.',
      secondaryFont: 'Inter SemiBold + Editorial Contrast',
      secondarySample: 'Strategy, identity and interactive culture for brands that refuse to play by safe rules.',
      monoFont: 'JetBrains Mono Medium',
      monoSample: 'EST. 2024 // CREATIVE STUDIO · 50+ BRANDS · LONDON / BERLIN',
      rules: [
        'Monumental ink-black condensed headlines disrupted by a single paint slash or highlighter block—never rainbow text.',
        'Monospace editorial stamps, barcodes, and contact-sheet indices give authentic studio provenance.',
        'Deliberate tension between rigid 12-column Swiss grids and raw ripped-paper / tape-strip overlays.',
      ],
    },
    photographyDirection: {
      title: 'Flash Editorial Portraits + Raw Studio Contact Sheets',
      description:
        'Unapologetic 35mm flash fashion photography, B&W high-contrast tonal cuts disrupted by neon eyewear or paint strokes, and authentic studio contact strips.',
      primaryAsset: KEY_VISUAL_ANTI_AGENCY,
      secondaryAsset: KEY_VISUAL_CHAOS_HYBRID,
      artNotes: [
        'Prioritize real editorial attitude, eye contact, and imperfect film grain over airbrushed perfection.',
        'Pair monochrome/desaturated portrait photography with ONE saturated focal color (acid lime or punk pink) for razor-sharp hierarchy.',
        'Use micro contact-sheet filmstrips to showcase breadth of studio craft without cluttering cards.',
      ],
    },
    materialsAnd3D: {
      title: 'Torn Rag Paper, Duct Tape, Liquid Chrome & Classic Marble',
      materials: ['Torn Heavy Paper Stock', '35mm Halftone Film Grain', 'Paint-Slashed Classical Marble', 'Surgical Liquid Chrome Artifacts'],
      description:
        'Analog tactile craft collides with crisp digital artifacts (occasional retro OS dialog boxes or chrome 3D objects framed inside clean editorial windows).',
    },
    motionPrinciples: {
      curve: 'Expo Out (cubic-bezier(0.16, 1, 0.3, 1))',
      tempo: 'Decisive, punchy, print-press snap',
      behaviors: [
        { name: 'Kinetic Paint Slash', detail: 'Neon paint strokes and marker underlines wipe rapidly behind headlines on scroll entry.' },
        { name: 'Ripped-Strip Shift', detail: 'Service strips slide horizontally with tactile offset shadows and instant arrow flips.' },
        { name: 'Contact-Sheet Scrub', detail: 'Hovering project rows reveals rapid frame-by-frame editorial contact-sheet previews.' },
      ],
    },
    strengths: [
      'Highest Awwwards-level craft ceiling—commands respect from both indie founders and luxury/enterprise CMOs.',
      'Strongest visual hierarchy: newsprint + ink + surgical neon never fights readability.',
      'Effortlessly integrates the best playful OS/3D moments from Internet Chaos & Digital Playground without feeling cluttered.',
    ],
    weaknesses: [
      'Depends heavily on strong art-directed photography; weak stock photos immediately expose the layout.',
      'If pushed too dark or gritty, can lose the upbeat warmth that makes LOUDER® approachable.',
    ],
    clientFit: 'Fashion, Luxury Streetwear, Music & Culture, Challenger Consumer Tech, Global Campaigns',
    longevityScore: '9.0 / 10',
    recommended: false,
  },
  {
    id: 'direction-c',
    code: 'DIRECTION C',
    name: 'Future Culture',
    subtitle: 'Y2K chrome materiality, bioluminescent editorial lighting & spatial digital interfaces',
    synthesizedFrom: ['08 Neon Editorial', '03 Future Nostalgia', '06 Dreamcore Studio'],
    manifesto:
      'LOUDER® as a forward-looking cultural laboratory at the intersection of fashion, spatial tech, and sound—draped in dark obsidian surfaces, liquid glass, and chrome aerodynamics.',
    palette: [
      { name: 'Obsidian Void', hex: '#0B0814', role: 'Primary nocturnal canvas (60%)', textColor: '#FFFFFF' },
      { name: 'Editorial Magenta', hex: '#FF2F92', role: 'Bioluminescent rim glow', textColor: '#FFFFFF' },
      { name: 'Liquid Chrome', hex: '#D8DFEE', role: 'Display highlights & 3D metal', textColor: '#0B0814' },
      { name: 'Ultraviolet', hex: '#6E56FF', role: 'Holographic glass & HUD accents', textColor: '#FFFFFF' },
      { name: 'Electric Cyan', hex: '#38B6FF', role: 'Secondary specular light', textColor: '#0B0814' },
      { name: 'Signal Volt', hex: '#CBFF38', role: 'High-contrast CTA action', textColor: '#0B0814' },
    ],
    typography: {
      displayFont: 'Fraunces Light / Chrome Wide Display',
      displaySample: 'BRAND. CULTURE. NEXT ERA.',
      secondaryFont: 'Inter Regular (Optical Dark Mode)',
      secondarySample: 'A creative studio operating at the intersection of luxury editorial design and interactive technology.',
      monoFont: 'JetBrains Mono Regular',
      monoSample: 'SPATIAL IDENTITY · WEBGL LAB · 2026',
      rules: [
        'Contrasts razor-thin high-fashion serif/condensed display with metallic Y2K wordmarks.',
        'Ghost-bordered frosted glass secondary buttons paired with single high-visibility magenta or volt primary CTA.',
        'Generous dark negative space lets illuminated photography and chrome 3D forms act as the sole light source.',
      ],
    },
    photographyDirection: {
      title: 'Nocturnal Gel-Lit Fashion + Iridescent Hardware Stills',
      description:
        'Studio fashion portraits bathed in magenta/blue dual-gel lighting, motion-blurred movement studies, and sculptural glass/chrome product still-lifes.',
      primaryAsset: REF_BOARD_HEROES,
      secondaryAsset: REF_BOARD_HOMEPAGES,
      artNotes: [
        'Use dual-color studio key/rim gels (magenta + electric blue) with glossy skin/metallic fabric highlights.',
        'Embrace deliberate slow-shutter motion blur for kinetic editorial tension.',
        'Frame product shots like luxury fragrance campaigns—backlit translucent glass and crisp dark reflections.',
      ],
    },
    materialsAnd3D: {
      title: 'Liquid Mercury, Dichroic Glass & Holographic Foil',
      materials: ['Liquid Glass Ribbons', 'Dichroic Chrome Blobs', 'Smoked Acrylic HUD Frames', 'Fine Darkroom Film Grain'],
      description:
        'Fluid, refractive 3D forms that bend background light smoothly—feeling sleek, expensive, and technologically advanced.',
    },
    motionPrinciples: {
      curve: 'Quintic Ease (cubic-bezier(0.22, 1, 0.36, 1))',
      tempo: 'Fluid, cinematic, weighted inertia',
      behaviors: [
        { name: 'Liquid Specular Sweep', detail: 'Pointer position subtly shifts chrome highlight angles across typography and glass borders.' },
        { name: 'Optical Focus Pull', detail: 'Project imagery resolves from artistic motion-blur into razor-sharp focus on hover.' },
        { name: 'Spatial Depth Drift', detail: 'Scroll drives smooth z-axis parallax between dark photography and floating glass UI.' },
      ],
    },
    strengths: [
      'Unquestionably premium and fashion-forward—instantly signals high production value.',
      'Showcases WebGL, 3D, and spatial product capabilities naturally.',
      'Cohesive dark canvas makes colorful client case studies glow dramatically.',
    ],
    weaknesses: [
      'Dark-mode neon aesthetic is heavily saturated across AI startups and digital agencies—harder to own uniquely.',
      'Risks losing LOUDER®’s signature cream-paper daylight warmth, wit, and rebellious playfulness.',
      'Heavy shader/glass aesthetics can feel cold or overly serious for playful culture campaigns.',
    ],
    clientFit: 'Audio & Hardware Tech, Luxury Beauty/Fragrance, Spatial Computing, Electronic Music, Automotive',
    longevityScore: '8.2 / 10',
    recommended: false,
  },
];

export const IMAGERY_PILLARS: ImageryPillar[] = [
  {
    id: 'fashion-editorial',
    title: 'Art-Directed Editorial Photography',
    category: 'HUMAN PRESENCE',
    asset: KEY_VISUAL_ANTI_AGENCY,
    objectPosition: '50% 24%',
    purpose: 'Ground the brand in real cultural attitude and tactile human emotion rather than sterile mockups.',
    avoid: 'Smooth, plastic-skinned AI portraits staring neutrally into studio ring lights.',
    adopt: 'Low-angle 35mm flash portraits, expressive body language, natural film grain, and bold eyewear/styling silhouettes.',
  },
  {
    id: 'surreal-3d',
    title: 'Surreal Sculptural 3D Compositions',
    category: 'SPATIAL OBJECTS',
    asset: KEY_VISUAL_PLASTIC_DREAM,
    objectPosition: '18% 58%',
    purpose: 'Create ownable visual metaphors that communicate creative imagination beyond standard photography.',
    avoid: 'Generic floating pastel spheres, rubbery clay blobs, and repetitive toy mascots.',
    adopt: 'High-contrast surreal pairings—iridescent glass sculptures, classical marble interrupted by neon paint, and architectural portals.',
  },
  {
    id: 'chrome-materials',
    title: 'Chrome, Liquid Metal & Glass Craft',
    category: 'MATERIAL SYSTEM',
    asset: KEY_VISUAL_CHAOS_HYBRID,
    objectPosition: '14% 92%',
    purpose: 'Inject high-craft luxury tension against raw paper/brutalist typography.',
    avoid: 'Flat vector gradients pretending to be metallic or noisy rainbow holograms.',
    adopt: 'Raytraced liquid-chrome ribbons, dichroic glass vessels, and crisp studio reflections anchored on dark or warm neutral fields.',
  },
  {
    id: 'mixed-media-collage',
    title: 'Mixed-Media Zine Collages',
    category: 'BRAND SIGNATURE',
    asset: KEY_VISUAL_CHAOS_HYBRID,
    objectPosition: '82% 48%',
    purpose: 'Unite strategy, typography, UI, and photography into a single unmistakable LOUDER® storytelling format.',
    avoid: 'Random decorative stickers pasted over empty corners with no compositional relationship.',
    adopt: 'Intentional layered stacks—torn paper edges, tactile masking tape, micro OS windows, and halftone cut-outs locked to an underlying grid.',
  },
  {
    id: 'product-experiments',
    title: 'Experimental Product Photography',
    category: 'CASE STUDIES',
    asset: '/src/assets/images/project_good_juice_1796670519384.jpg',
    objectPosition: '50% 50%',
    purpose: 'Turn client deliverables (packaging, hardware, wearables) into gallery-worthy hero artifacts.',
    avoid: 'Flat isometric laptop/iPhone frames floating on soft grey gradients.',
    adopt: 'High-speed liquid splashes, bold monochromatic set design, exaggerated hardware angles, and tangible texture close-ups.',
  },
  {
    id: 'studio-contact-sheets',
    title: 'Raw Studio Contact Sheets & Process Frames',
    category: 'AUTHENTICITY',
    asset: KEY_VISUAL_ANTI_AGENCY,
    objectPosition: '50% 96%',
    purpose: 'Prove creative depth and real-world production craft behind the finished pixels.',
    avoid: 'Staged stock photos of smiling teams pointing at sticky notes in glass boardrooms.',
    adopt: 'B&W contact strips, print press test sheets, lighting rig glimpses, typography sketches, and candid on-set frames.',
  },
];

export const HOMEPAGE_TRANSLATION: HomepageTranslationStep[] = [
  {
    sectionNumber: '01',
    sectionName: 'Navigation',
    baselineState: 'Solid black bar, LOUDER® italic wordmark, 4 links, lime pill CTA.',
    refinedUpgrade:
      'Keep the crisp black 3-zone bar for grounding contrast, and upgrade LET’S TALK into a spring-magnetic acid lime pill with subtle tactile shadow pop.',
    sourceInfluence: 'Baseline + Digital Playground physics',
  },
  {
    sectionNumber: '02',
    sectionName: 'Hero ("WE MAKE GOOD NOISE.")',
    baselineState: 'Cream airbrush canvas, stacked blue/pink headline, 3D blue headphone blob surrounded by floating stickers.',
    refinedUpgrade:
      'Elevate the hero into a surreal Digital Playground centerpiece: pair bold cobalt/cream daylight energy and slanted lime/pink typography with an art-directed fashion portrait surrounded by hyper-tactile 3D sculptures (chrome smiley flower, holographic controller, translucent vinyl objects, warped checkerboard) reacting smoothly to cursor physics.',
    sourceInfluence: 'Digital Playground (65%) + Plastic Paradise 3D craft (20%) + Future Nostalgia chrome (15%)',
  },
  {
    sectionNumber: '03',
    sectionName: 'Marquee Ticker',
    baselineState: 'Solid electric blue band with white text and spinning lime starbursts.',
    refinedUpgrade:
      'Keep the signature high-voltage Cobalt Blue band, upgrade dividers to glossy 3D-shaded chrome/lime stars, and add smooth velocity-reactive scroll speed.',
    sourceInfluence: 'Digital Playground + Baseline signature',
  },
  {
    sectionNumber: '04',
    sectionName: 'Selected Chaos (Work)',
    baselineState: '3 equal rounded photo cards (OFFSCRIPT®, PLAYMODE®, GOOD JUICE®).',
    refinedUpgrade:
      'Upgrade cards with hyper-tactile experimental photography & 3D product renders (glossy splashes, neon hardware, daylight editorial styling), bouncy spring 3D cursor tilt, and popping category badges on hover.',
    sourceInfluence: 'Digital Playground + Plastic Paradise product craft',
  },
  {
    sectionNumber: '05',
    sectionName: 'Services ("WHAT WE DO.")',
    baselineState: '4 equal colored rounded cards (lime, lavender, pink, tangerine).',
    refinedUpgrade:
      'Amplify the iconic 4-color playground tiles with playful 3D-inspired icons, elastic hover lift with solid ink drop-shadows, and quick-expand capability drawers.',
    sourceInfluence: 'Digital Playground + Internet Chaos interactive wit',
  },
  {
    sectionNumber: '06',
    sectionName: 'Studio Statistics',
    baselineState: 'Torn-edge ink black band with 4 animated counters and lime crown/slashes.',
    refinedUpgrade:
      'Preserve the high-contrast torn ink-black band as an energetic palate cleanser between colorful playground sections, pairing animated counters with bouncy neon lime doodle accents.',
    sourceInfluence: 'Digital Playground + Anti-Agency contrast',
  },
  {
    sectionNumber: '07',
    sectionName: 'CTA ("GOT A BIG IDEA?")',
    baselineState: 'Cobalt blue band with white/lime display type and marble bust wearing pink lightning glasses.',
    refinedUpgrade:
      'Turn the closing Cobalt Blue banner into an unforgettable 3D playground climax: classical bust with neon pink headphones/visor + glossy chrome star and bouncy lime CTA.',
    sourceInfluence: 'Digital Playground + Future Nostalgia chrome',
  },
  {
    sectionNumber: '08',
    sectionName: 'Footer',
    baselineState: 'Minimal ink black row with logo, links, socials, and copyright.',
    refinedUpgrade:
      'Keep the clean ink-black grounding footer so the energetic playground above lands with unmistakable professional polish.',
    sourceInfluence: 'Baseline discipline',
  },
];
