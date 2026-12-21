import { createContext, useContext } from 'react';
import type { ProjectCategory, ProjectItem, ServiceItem, StatItem } from '../data/studioData';
import type { ManifestoRule } from '../data/antiAgencyData';

export type Lang = 'bg' | 'en';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'bg',
  setLang: () => {},
  toggleLang: () => {},
});

export function useLang() {
  return useContext(LanguageContext);
}

export const UI_COPY = {
  en: {
    nav: {
      WORK: 'WORK',
      SERVICES: 'SERVICES',
      ABOUT: 'ABOUT',
      CONTACT: 'CONTACT',
      MANIFESTO: 'MANIFESTO',
      STUDIO: 'STUDIO',
      letsTalk: "LET'S TALK",
      mobileMetaLeft: 'SOFIA & EU',
      mobileMetaRight: 'EST. 2024 / NO SAFE OPTIONS',
    },
    hero: {
      line1: 'THE',
      line2: 'ANTI-',
      line3: 'AGENCY.',
      subline: 'A CREATIVE STUDIO FOR BRANDS THAT REFUSE TO PLAY BY THE RULES.',
      corner: ['IDEAS', 'BRANDS', 'CULTURE', 'CHAOS'],
      exploreWork: 'EXPLORE WORK ↓',
    },
    manifesto: {
      topTicker: [
        'THE ANTI-AGENCY',
        'KILL THE SAFE OPTION',
        'BRAND WORLDS',
        'CULTURE OVER CORPORATE',
        'MOTION IS THE LOGO',
      ],
      subTicker: [
        'NO 120-SLIDE SYNERGY DECKS',
        'ZERO ACCOUNT LAYERS',
        'DIRECT TO DIRECTORS',
        'SOFIA & EU',
        'EST. 2024',
      ],
      aboutStamp: 'ABOUT US',
      hLine1: 'THE',
      hLine2: 'ANTI-',
      hLine3: 'MANIFESTO.',
      leftSubPrefix: 'OUR TAKE ON A ',
      leftSubStrong: 'CREATIVE STUDIO',
      leftSubSuffix: '. A MANIFESTO FOR BRANDS THAT REFUSE TO BE BORING.',
      rightL1: "WE'RE A CREATIVE",
      rightL2: 'STUDIO THAT',
      rightL3: 'REFUSES TO FOLLOW',
      rightL4: 'THE RULES.',
      rightBody:
        'We mix strategy, design, tech and culture to build brands, experiences and campaigns that actually feel alive.',
      ourProcess: 'OUR PROCESS',
      studioNotes: 'STUDIO NOTES',
      pillars: [
        'NO CORPORATE BULLSHIT.',
        'MORE CREATIVE EXPERIMENTS.',
        'REAL IMPACT OVER SAFE IDEAS.',
        'PEOPLE, NOT PROCESSES.',
      ],
      howEyebrow: 'HOW WE ACTUALLY WORK',
      howL1: 'HOW WE',
      howL2: 'THINK.',
      howDesc:
        'Four simple rules that guide every brief, sketch, shoot, and line of code inside our studio.',
      prev: 'PREV',
      next: 'NEXT',
      exploreWorkBtn: 'SEE SELECTED WORK',
    },
    dossier: {
      eyebrow: 'SELECTED WORK / 2025 TO 2026',
      h1: 'SELECTED ',
      h2: 'DAMAGE.',
      all: 'ALL',
      categories: {
        'Brand Identity': 'BRAND IDENTITY',
        'Digital Experience': 'DIGITAL EXPERIENCE',
        Campaign: 'CAMPAIGN',
      } as Record<ProjectCategory, string>,
      casePrefix: 'CASE',
      inspectDossier: 'INSPECT DOSSIER ↗',
      archiveTitle: 'MORE FROM THE ARCHIVE',
      open: 'OPEN ↗',
    },
    lab: {
      eyebrow: 'WHAT WE MAKE',
      heading: 'DISCIPLINE LAB.',
      sub: 'PICK A DISCIPLINE TO SEE WHAT WE BUILD TOGETHER, HOW FAST WE MOVE, AND HOW TO KICK OFF.',
      note: 'WANT THE WHOLE WORLD? WE TEAM UP FROM FIRST SPARK ALL THE WAY TO LAUNCH DAY.',
      timelineLabel: 'TIMELINE:',
      whatWeMake: 'WHAT WE MAKE TOGETHER',
      builtFor: 'BUILT FOR',
      cta: 'START THIS PROJECT',
    },
    wall: {
      eyebrow: 'INSIDE THE STUDIO / SOFIA & EU',
      heading: 'THE STUDIO WALL.',
      sub: 'ANALOG FILM SCANS, SCULPTURAL STUDIES, AND LATE NIGHT PAPER CUTS MADE BY HAND IN OUR STUDIO.',
      ctaL1: 'GOT A BIG IDEA?',
      ctaL2A: "LET'S",
      ctaL2B: 'MAKE A SCENE.',
      ctaBody:
        "Whether it's a brand, a product, or a wild idea you can't stop thinking about, we're in.",
      footerRights: '© 2026 LOUDER® STUDIO, SOFIA & EU',
    },
    modals: {
      contactH1: "LET'S MAKE ",
      contactH2: 'A SCENE.',
      contactSub: "Tell us what you're dreaming up. Real humans from our studio reply within 24 hours.",
      briefReceived: 'BRIEF RECEIVED',
      loudAndClear: 'LOUD AND CLEAR,',
      receivedBody1: 'Our creative directors have your brief for',
      receivedBody2: 'and will reach out to',
      receivedBody3: 'shortly.',
      backToStudio: 'BACK TO STUDIO',
      sendAnother: 'SEND ANOTHER BRIEF',
      whatMaking: 'WHAT ARE WE MAKING?',
      yourName: 'YOUR NAME *',
      namePlaceholder: 'Alex Rivera',
      email: 'EMAIL ADDRESS *',
      emailPlaceholder: 'alex@brand.com',
      company: 'BRAND / COMPANY',
      optional: 'Optional',
      budget: 'ESTIMATED BUDGET',
      brief: 'PROJECT BRIEF *',
      briefPlaceholder: 'Tell us about your launch timeline, goals, or wildest creative idea...',
      orEmail: 'Or email hello@louder.studio',
      sendBrief: 'SEND BRIEF',
      challenge: 'THE CHALLENGE',
      solution: 'THE APPROACH',
      deliverables: 'DELIVERABLES',
      startSimilar: 'START A SIMILAR PROJECT',
      manifestoTag: 'STUDIO NOTES / THE ANTI-AGENCY',
      manifestoTitle1: 'WHY WE BUILT ',
      manifestoTitle2: 'LOUDER®.',
      manifestoIntro:
        'We started LOUDER because too many brave founders were getting handed the exact same polite deck and beige website. Our studio pairs high-voltage taste with real engineering and social craft.',
      manifestoCta: "LET'S BUILD SOMETHING LOUD",
    },
  },
  bg: {
    nav: {
      WORK: 'ПРОЕКТИ',
      SERVICES: 'УСЛУГИ',
      ABOUT: 'ЗА НАС',
      CONTACT: 'КОНТАКТ',
      MANIFESTO: 'МАНИФЕСТ',
      STUDIO: 'СТУДИО',
      letsTalk: 'ДА ПОГОВОРИМ',
      mobileMetaLeft: 'СОФИЯ И ЕВРОПА',
      mobileMetaRight: 'EST. 2024 / БЕЗ СИГУРНИ ОПЦИИ',
    },
    hero: {
      line1: 'ТОВА Е',
      line2: 'АНТИ-',
      line3: 'АГЕНЦИЯТА.',
      subline: 'КРЕАТИВНО СТУДИО ЗА БРАНДОВЕ, КОИТО ОТКАЗВАТ ДА ИГРАЯТ ПО ПРАВИЛАТА.',
      corner: ['ИДЕИ', 'БРАНДОВЕ', 'КУЛТУРА', 'ХАОС'],
      exploreWork: 'ВИЖ ПРОЕКТИТЕ ↓',
    },
    manifesto: {
      topTicker: [
        'АНТИ-АГЕНЦИЯТА',
        'УБИЙ СИГУРНИЯ ВАРИАНТ',
        'БРАНД СВЕТОВЕ',
        'КУЛТУРА ПРЕД КОРПОРАТИВНО',
        'ДВИЖЕНИЕТО Е ЛОГОТО',
      ],
      subTicker: [
        'БЕЗ 120-СЛАЙДОВИ ПРЕЗЕНТАЦИИ',
        'БЕЗ ПОСРЕДНИЦИ',
        'ДИРЕКТНО С КРЕАТИВНИТЕ',
        'СОФИЯ И ЕВРОПА',
        'EST. 2024',
      ],
      aboutStamp: 'ЗА НАС',
      hLine1: 'ТОВА Е',
      hLine2: 'АНТИ-',
      hLine3: 'МАНИФЕСТЪТ.',
      leftSubPrefix: 'НАШИЯТ ПОГЛЕД ВЪРХУ ',
      leftSubStrong: 'КРЕАТИВНОТО СТУДИО',
      leftSubSuffix: '. МАНИФЕСТ ЗА БРАНДОВЕ, КОИТО ОТКАЗВАТ ДА СА СКУЧНИ.',
      rightL1: 'СТУДИО, КОЕТО',
      rightL2: 'НЕ ИГРАЕ ПО',
      rightL3: 'СКУЧНИТЕ',
      rightL4: 'ПРАВИЛА.',
      rightBody:
        'Смесваме стратегия, дизайн, технологии и култура, за да градим брандове, преживявания и кампании, които наистина живеят.',
      ourProcess: 'НАШИЯТ ПРОЦЕС',
      studioNotes: 'БЕЛЕЖКИ ОТ СТУДИОТО',
      pillars: [
        'БЕЗ КОРПОРАТИВНИ ГЛУПОСТИ.',
        'ПОВЕЧЕ КРЕАТИВНИ ЕКСПЕРИМЕНТИ.',
        'РЕАЛЕН ЕФЕКТ ПРЕД СИГУРНИ ИДЕИ.',
        'ХОРА, НЕ ПРОЦЕСИ.',
      ],
      howEyebrow: 'КАК РАБОТИМ ВСЪЩНОСТ',
      howL1: 'КАК',
      howL2: 'МИСЛИМ.',
      howDesc:
        'Четири прости правила, които водят всеки бриф, скица, снимка и ред код в нашето студио.',
      prev: 'НАЗАД',
      next: 'НАПРЕД',
      exploreWorkBtn: 'ВИЖ ИЗБРАНИ ПРОЕКТИ',
    },
    dossier: {
      eyebrow: 'ИЗБРАНИ ПРОЕКТИ / 2025 ДО 2026',
      h1: 'ИЗБРАНИ ',
      h2: 'ЩЕТИ.',
      all: 'ВСИЧКИ',
      categories: {
        'Brand Identity': 'БРАНД ИДЕНТИЧНОСТ',
        'Digital Experience': 'ДИГИТАЛНО',
        Campaign: 'КАМПАНИИ',
      } as Record<ProjectCategory, string>,
      casePrefix: 'ПРОЕКТ',
      inspectDossier: 'ОТВОРИ ПРОЕКТА ↗',
      archiveTitle: 'ОЩЕ ОТ АРХИВА',
      open: 'ОТВОРИ ↗',
    },
    lab: {
      eyebrow: 'КАКВО СЪЗДАВАМЕ',
      heading: 'ЛАБОРАТОРИЯ.',
      sub: 'ИЗБЕРИ ДИСЦИПЛИНА, ЗА ДА ВИДИШ КАКВО ИЗГРАЖДАМЕ ЗАЕДНО, КОЛКО БЪРЗО ДЕЙСТВАМЕ И КАК ДА ЗАПОЧНЕМ.',
      note: 'ИСКАШ ЦЕЛИЯ СВЯТ? РАБОТИМ ЗАЕДНО ОТ ПЪРВАТА ИСКРА ДО ДЕНЯ НА СТАРТА.',
      timelineLabel: 'СРОК:',
      whatWeMake: 'КАКВО СЪЗДАВАМЕ ЗАЕДНО',
      builtFor: 'СЪЗДАДЕНО ЗА',
      cta: 'ЗАПОЧНИ ТОЗИ ПРОЕКТ',
    },
    wall: {
      eyebrow: 'ВЪТРЕ В СТУДИОТО / СОФИЯ И ЕВРОПА',
      heading: 'СТЕНАТА НА СТУДИОТО.',
      sub: 'АНАЛОГОВИ СКАНОВЕ, СКУЛПТУРНИ ЕКСПЕРИМЕНТИ И СРЕДНОЩНИ КОЛАЖИ, НАПРАВЕНИ НА РЪКА В СТУДИОТО.',
      ctaL1: 'ИМАШ СМЕЛА ИДЕЯ?',
      ctaL2A: 'ДА',
      ctaL2B: 'НАПРАВИМ СЦЕНА.',
      ctaBody:
        'Независимо дали е бранд, продукт или дива идея, която не ти излиза от главата, вътре сме.',
      footerRights: '© 2026 LOUDER® STUDIO, СОФИЯ И ЕВРОПА',
    },
    modals: {
      contactH1: 'ДА НАПРАВИМ ',
      contactH2: 'СЦЕНА.',
      contactSub: 'Разкажи ни какво замисляш. Истински хора от студиото отговарят до 24 часа.',
      briefReceived: 'БРИФЪТ Е ПОЛУЧЕН',
      loudAndClear: 'ЯСНО И СИЛНО,',
      receivedBody1: 'Креативните ни директори вече имат твоя бриф за',
      receivedBody2: 'и ще ти пишат на',
      receivedBody3: 'съвсем скоро.',
      backToStudio: 'ОБРАТНО В СТУДИОТО',
      sendAnother: 'ИЗПРАТИ НОВ БРИФ',
      whatMaking: 'КАКВО ЩЕ ПРАВИМ?',
      yourName: 'ТВОЕТО ИМЕ *',
      namePlaceholder: 'Алекс Иванов',
      email: 'ИМЕЙЛ АДРЕС *',
      emailPlaceholder: 'alex@brand.bg',
      company: 'БРАНД / КОМПАНИЯ',
      optional: 'По желание',
      budget: 'ОРИЕНТИРОВЪЧЕН БЮДЖЕТ',
      brief: 'ЗА ПРОЕКТА *',
      briefPlaceholder: 'Разкажи ни за сроковете, целите или най-смелата си креативна идея...',
      orEmail: 'Или пиши на hello@louder.studio',
      sendBrief: 'ИЗПРАТИ БРИФ',
      challenge: 'ПРЕДИЗВИКАТЕЛСТВОТО',
      solution: 'ПОДХОДЪТ',
      deliverables: 'КАКВО ВКЛЮЧВА',
      startSimilar: 'ЗАПОЧНИ ПОДОБЕН ПРОЕКТ',
      manifestoTag: 'БЕЛЕЖКИ ОТ СТУДИОТО / АНТИ-АГЕНЦИЯТА',
      manifestoTitle1: 'ЗАЩО СЪЗДАДОХМЕ ',
      manifestoTitle2: 'LOUDER®.',
      manifestoIntro:
        'Създадохме LOUDER, защото твърде много смели основатели получават една и съща скучна презентация и бежов сайт. Съчетаваме силен вкус, реална изработка и културен заряд.',
      manifestoCta: 'ДА СЪЗДАДЕМ НЕЩО СИЛНО',
    },
  },
} as const;

export const BG_SERVICE_LABELS: Record<string, string> = {
  'brand-strategy': 'БРАНД СТРАТЕГИЯ',
  'visual-identities': 'ВИЗУАЛНА ИДЕНТИЧНОСТ',
  'digital-experiences': 'ДИГИТАЛНИ ПРЕЖИВЯВАНИЯ',
  'culture-campaigns': 'КУЛТУРА И КАМПАНИИ',
};

export const BG_SERVICES: Record<
  string,
  Pick<ServiceItem, 'title' | 'description' | 'timeline'>
> = {
  'brand-strategy': {
    title: 'БРАНД СТРАТЕГИЯ',
    description: 'Позициониране, истории и цели бранд светове.',
    timeline: '3 до 5 седмици',
  },
  'visual-identities': {
    title: 'ВИЗУАЛНА ИДЕНТИЧНОСТ',
    description: 'Отличителен, мащабируем и културно жив дизайн.',
    timeline: '4 до 8 седмици',
  },
  'digital-experiences': {
    title: 'ДИГИТАЛНИ ПРЕЖИВЯВАНИЯ',
    description: 'Сайтове, продукти и интерактивни преживявания, които удрят право в целта.',
    timeline: '6 до 10 седмици',
  },
  'culture-campaigns': {
    title: 'КУЛТУРА И КАМПАНИИ',
    description: 'Идеи, съдържание и кампании, за които хората говорят.',
    timeline: '4 до 6 седмици',
  },
};

export const BG_DISCIPLINE_EXTRAS: Record<
  string,
  { code: string; mantra: string; outputs: string[]; idealFor: string }
> = {
  'brand-strategy': {
    code: '01 / ПОЗИЦИОНИРАНЕ',
    mantra: 'Открий истината, която само твоят бранд може да каже, и я заяви достатъчно силно.',
    outputs: [
      'Дълбок анализ на категорията и културата',
      'Бранд история и креативен манифест',
      'Именуване, глас и остри слогани',
      'План за старт и изграждане на свят',
    ],
    idealFor: 'Основатели от нулата, смели ребрандове и брандове, които чупят статуквото',
  },
  'visual-identities': {
    code: '02 / АРТ ДИРЕКЦИЯ',
    mantra: 'Визуални светове, толкова разпознаваеми, че хората те познават и без логото.',
    outputs: [
      'Изразителни лога и авторска типография',
      'Колажна арт дирекция и 35mm фотография',
      'Тактилни опаковки, печатни зинове и мърч',
      'Живи, интерактивни бранд книги',
    ],
    idealFor: 'Модни марки, независими продукти, музиканти и бюти брандове',
  },
  'digital-experiences': {
    code: '03 / КРЕАТИВЕН УЕБ',
    mantra: 'Сайтове с пулс, усещане за допир и тръпката да откриеш нещо създадено на ръка.',
    outputs: [
      'Флагмански сайтове и уанпейджъри за старт',
      'Авторски анимации и хореография при скрол',
      'Интерактивни продуктови истории и 3D моменти',
      'Чист, бърз React и дизайн системи',
    ],
    idealFor: 'Продуктови дропове, креативни студиа, нови брандове и културни платформи',
  },
  'culture-campaigns': {
    code: '04 / КАМПАНИИ И ВИДЕО',
    mantra: 'Истории и ходове, които хората пращат в груповия чат в полунощ без никой да ги моли.',
    outputs: [
      'Улични плакати, билбордове и OOH',
      'Къси видеа, Reels и 35mm кадри',
      'Instagram съдържание и криейтър комплекти',
      'Поп-ъп събития и реални преживявания',
    ],
    idealFor: 'Големи стартове, културни моменти и брандове, готови да вдигнат шум',
  },
};

export const BG_MANIFESTO_RULES: Record<
  string,
  Pick<ManifestoRule, 'title' | 'tagline' | 'body' | 'proofMetric'>
> = {
  'kill-safe': {
    title: 'УБИЙ СИГУРНИЯ ВАРИАНТ ПЪРВИ.',
    tagline: 'Учтивият дизайн изчезва още преди някой да спре да скролва.',
    body: 'Повечето агенции промъкват два скучни резервни варианта за всеки случай. Ние скачаме директно към смелата идея, онази, от която ти трепва сърцето, и я полираме до съвършенство.',
    proofMetric: '4.2X СКОРОСТ НА СТАРТ',
  },
  'culture-native': {
    title: 'КУЛТУРА ПРЕД КОРПОРАТИВНО.',
    tagline: 'Добрите идеи живеят на улицата, не в стъклени заседателни зали.',
    body: 'Преди да нарисуваме и една буква, слушаме внимателно музиката, зиновете, ъгълчетата на интернет и късните разговори, които аудиторията ти наистина обича.',
    proofMetric: '14M+ ОРГАНИЧЕН ОБХВАТ',
  },
  'motion-native': {
    title: 'ДВИЖЕНИЕТО Е ЛОГОТО.',
    tagline: 'Живият бранд никога не трябва да изглежда замръзнал в PDF.',
    body: 'Проектираме знаци, шрифтове и светове, които дишат, реагират и отвръщат в мига, в който докоснеш екрана. Когато има душа, хората остават.',
    proofMetric: '6M 40S СРЕДЕН ПРЕСТОЙ',
  },
  'direct-craft': {
    title: 'НУЛА ПОСРЕДНИЦИ.',
    tagline: 'Седиш директно срещу хората, които реално създават проекта ти.',
    body: 'Без развален телефон и без изчезване след първата среща. Дизайнерите, авторите и разработчиците, които се влюбват в брифа ти, остават с него до вечерта на пускането.',
    proofMetric: '3 ДО 8 СЕДМИЦИ СПРИНТ',
  },
};

export const BG_STUDIO_WALL: Record<string, { title: string; subtitle: string; tag: string }> = {
  'wall-01': {
    title: '35MM И ПЕЧАТНА ЛАБОРАТОРИЯ',
    subtitle: 'Аналогов филм, ксерокс растер и ръчно скъсана хартия, сканирани на масата в студиото.',
    tag: 'АНАЛОГОВ КРАФТ',
  },
  'wall-02': {
    title: 'СКУЛПТУРНО 3D И ХРОМ',
    subtitle: 'Течен хром, гланцов винил и класически мрамор, опръскани със свежа неонова боя.',
    tag: 'МАТЕРИАЛИ',
  },
  'wall-03': {
    title: 'УЛИЧНА ЕНЕРГИЯ',
    subtitle: 'Създадено за стени в метрото, плакати, късни дропове и любопитни палци.',
    tag: 'РЕАЛЕН СВЯТ',
  },
  'wall-04': {
    title: 'КАСЕТА И ЗИН ШУМ',
    subtitle: 'Полупрозрачен неон, скъсани кобалтови парчета и 35mm светкавица, които спират скрола.',
    tag: 'GEN Z ЗИН',
  },
  'wall-05': {
    title: 'Y2K ХРОМ И ДРОП КУЛТУРА',
    subtitle: 'Течно сребро, киселинно зелено и силни растерни пръски за фийдове и стрийтуеър стартове.',
    tag: 'ПОП ДИРЕКЦИЯ',
  },
  'wall-06': {
    title: 'LO FI КАМЕРА И REELS',
    subtitle: 'Мини DV енергия със стикери, стегнат къс монтаж и социално съдържание, което звучи човешки.',
    tag: 'ВИДЕО И СОЦИАЛНИ',
  },
};

export const BG_STATS: Record<string, Pick<StatItem, 'line1' | 'line2'>> = {
  brands: { line1: 'БРАНДОВЕ', line2: 'И КРИЕЙТЪРИ' },
  projects: { line1: 'ЗАВЪРШЕНИ', line2: 'ПРОЕКТИ' },
  industries: { line1: 'ИНДУСТРИИ', line2: '(И ОЩЕ)' },
  energy: { line1: 'КРЕАТИВНА', line2: 'ЕНЕРГИЯ' },
};

export const BG_PROJECTS: Record<
  string,
  Pick<ProjectItem, 'shortDescription' | 'client' | 'challenge' | 'solution' | 'deliverables' | 'metrics'>
> = {
  offscript: {
    shortDescription: 'Модна бранд идентичност за новото поколение.',
    client: 'Offscript Apparel',
    challenge:
      'Стрийтуеър фийдовете се давят в еднакъв бежов минимализъм. Offscript искаха визуален език, който е суров, тактилен и невъзможен за подминаване.',
    solution:
      'Изградихме смела идентичност около тежка кондензирана типография, колажен лукбук, авторски етикети и кампания, която екипът ремиксира всеки сезон.',
    deliverables: [
      'Бранд стратегия и позициониране',
      'Визуална идентичност и лого',
      'Арт дирекция и лукбук система',
      'Опаковки и текстилни етикети',
    ],
    metrics: [
      { value: '4.2x', label: 'Скорост на разпродаване в деня на дропа' },
      { value: '+185%', label: 'Органични споменавания за 90 дни' },
      { value: '62K', label: 'Записани в списъка преди старта' },
    ],
  },
  playmode: {
    shortDescription: 'Интерактивна платформа за модерна игра.',
    client: 'Playmode Interactive',
    challenge:
      'Playmode стартираха инди аркадна общност и хардуерен дроп, но ранните прототипи приличаха на стерилно SaaS табло вместо на място за игра.',
    solution:
      'Създадохме тактилна уеб площадка с пружинна навигация, 3D хардуерна витрина, звукови микро-интеракции и класация, която превръща разглеждането в игра.',
    deliverables: [
      'Интерактивна уеб платформа',
      '3D хардуерна арт дирекция',
      'Motion дизайн система',
      'Дизайн токени и компоненти',
    ],
    metrics: [
      { value: '6m 40s', label: 'Среден престой в сайта' },
      { value: '+240%', label: 'Ръст на регистрациите в общността' },
      { value: 'Awwwards', label: 'Отличие Site of the Day' },
    ],
  },
  'good-juice': {
    shortDescription: 'Смела кампания за по-свежо и по-живо настроение.',
    client: 'Good Juice Beverage Co.',
    challenge:
      'Функционалните напитки залитат в клинични уелнес клишета. Good Juice искаха чисто, радостно присъствие на рафта и истинска мълва.',
    solution:
      'Свалихме всичко излишно от кена до огромна типография върху матов крем алуминий, подкрепена с улични плакати и криейтър предизвикателства.',
    deliverables: [
      'Интегрирана стартова кампания',
      'Обновяване на опаковките',
      'Продуктови видеа и кадри',
      'OOH и криейтър комплект',
    ],
    metrics: [
      { value: '1.8M', label: 'Продадени кенове през първото тримесечие' },
      { value: '14M+', label: 'Импресии в TikTok и Instagram' },
      { value: '320+', label: 'Нови търговски обекта' },
    ],
  },
  'hyperloop-fm': {
    shortDescription: '24/7 ъндърграунд радио и визуален синтезатор в уеб.',
    client: 'Hyperloop Radio Collective',
    challenge:
      'Независимите радиа трудно пренасят тактилната енергия на среднощните предавания в браузър.',
    solution:
      'Изградихме аудио-реактивен плейър с колажни корици, мигновено разпознаване на парчета и чат стаи с атмосфера на студио.',
    deliverables: ['Уеб аудио преживяване', 'Генеративна система за корици', 'Идентичност за живо излъчване'],
    metrics: [
      { value: '94K', label: 'Месечни слушатели на живо' },
      { value: '3.1x', label: 'Ръст в продажбите на мърч' },
    ],
  },
  'velvet-riot': {
    shortDescription: 'Дръзка бюти система за сценични светлини и късни нощи.',
    client: 'Velvet Riot Beauty',
    challenge:
      'Бежовата естетика изравни целия козметичен рафт. Velvet Riot искаха опаковки, които хората гордо оставят на масата.',
    solution:
      'Създадохме хромирани скулптурни палитри, смели имена на нюансите и кампания, заснета изцяло на 35mm светкавица.',
    deliverables: ['Бранд свят и тон на гласа', 'Дирекция на опаковките', '35mm стартова кампания'],
    metrics: [
      { value: '78%', label: 'Повторни клиенти за 6 месеца' },
      { value: '+310%', label: 'Онлайн продажби в първата седмица' },
    ],
  },
  'sonic-drop': {
    shortDescription: 'Поп-ъп музикално турне, превръщащо изходите на метрото в сцени.',
    client: 'Soundwave Audio',
    challenge:
      'Техническите спецификации рядко печелят младите меломани. Soundwave искаха хората да усетят баса преди да погледнат цената.',
    solution:
      'Организирахме 6 изненадващи градски поп-ъп кабини с неонови плакати, NFC винилови пропуски и живи Reels кадри на място.',
    deliverables: ['Преживяване и кампания', 'Партизански OOH плакати', 'Видео продукция на събития'],
    metrics: [
      { value: '22K', label: 'Посетители на живо в 6 града' },
      { value: '9.4M', label: 'Органични видео гледания' },
    ],
  },
};

export const BG_PRINCIPLES = [
  {
    number: '01',
    title: 'ДА СЕ СЛЕЕШ С ТЪЛПАТА Е ИСТИНСКИЯТ РИСК',
    description:
      'Сигурната работа изчезва за половин секунда. Създаваме остри визуални и словесни куки, които печелят внимание без да го молят.',
    accent: '#CBFF38',
  },
  {
    number: '02',
    title: 'ДВИЖЕНИЕТО Е ЧАСТ ОТ ЛОГОТО',
    description:
      'Статичните PDF бранд книги останаха в 2012. Всяка система, която правим, е родена да се движи, реагира и живее на всеки екран.',
    accent: '#FF4FA3',
  },
  {
    number: '03',
    title: 'ПЪРВО КУЛТУРАТА, ПОСЛЕ ФОРМАТЪТ',
    description:
      'Преди да отворим Figma или кода, прекарваме реално време в общностите, за които говориш, за да звучи брандът ти като приятел.',
    accent: '#B7A0FF',
  },
  {
    number: '04',
    title: 'ИГРИВА ЕНЕРГИЯ, БЕЗКОМПРОМИСЕН КРАФТ',
    description:
      'Зад всеки смел цвят и силно заглавие стоят чиста типография, достъпност, бързина и реални резултати.',
    accent: '#FF7438',
  },
] as const;

export function localizeProject(project: ProjectItem, lang: Lang): ProjectItem {
  if (lang === 'en') return project;
  const bg = BG_PROJECTS[project.id];
  if (!bg) return project;
  return { ...project, ...bg };
}
