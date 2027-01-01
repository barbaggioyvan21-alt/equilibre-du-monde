// Playable heroes (4) & supporting cast with localized role badges and stylized CSS/SVG portraits (0 credits)

export const HEROES = {
  leo: {
    id: 'leo',
    camp: 'good',
    name: { fr: 'Léo', en: 'Léo', es: 'Léo', it: 'Léo', ar: 'ليو' },
    role: {
      fr: 'Pompier · Policier · Justice internationale',
      en: 'Firefighter · Police · International Justice',
      es: 'Bombero · Policía · Justicia internacional',
      it: 'Vigile del fuoco · Polizia · Giustizia internazionale',
      ar: 'رجل إطفاء · شرطة · العدالة الدولية'
    },
    desc: {
      fr: "Protéger la ville, payer son loyer honnêtement et remonter les filières criminelles avec l'aide d'Elena.",
      en: 'Protect the city, pay rent honestly, and dismantle criminal networks alongside Elena.',
      es: 'Proteger la ciudad, pagar el alquiler con honradez y desmantelar redes criminales junto a Elena.',
      it: 'Proteggere la città, pagare l’affitto onestamente e smantellare le reti criminali con Elena.',
      ar: 'حماية المدينة، دفع الإيجار بشرف، وتفكيك الشبكات الإجرامية بالتعاون مع إيلينا.'
    },
    image: './assets/images/leo.webp',
    startMoney: 140,
    startBills: 420,
    startEnergy: 78,
    ep1Scene: 'leo_intro',
    ep2Scene: 'leo_naples_intro'
  },
  elena: {
    id: 'elena',
    camp: 'good',
    name: { fr: 'Elena', en: 'Elena', es: 'Elena', it: 'Elena', ar: 'إيلينا' },
    role: {
      fr: 'Magistrate · Enquêtrice financière',
      en: 'Magistrate · Financial Investigator',
      es: 'Magistrada · Investigadora financiera',
      it: 'Magistrata · Investigatrice finanziaria',
      ar: 'قاضية · محققة مالية'
    },
    desc: {
      fr: "Traquer l'argent sale des mafias et des juges corrompus tout en finançant les soins médicaux de sa mère.",
      en: 'Track dirty mafia money and corrupt judges while struggling to pay for her mother’s medical care.',
      es: 'Rastrear el dinero sucio de las mafias y jueces corruptos mientras paga los cuidados de su madre.',
      it: 'Tracciare il denaro sporco delle mafie e dei giudici corrotti mentre paga le cure della madre.',
      ar: 'تتبع الأموال القذرة للمافيا والقضاة الفاسدين بينما تناضل لدفع تكاليف علاج والدتها.'
    },
    image: null,
    svgPortrait: 'elena',
    startMoney: 120,
    startBills: 460,
    startEnergy: 74,
    ep1Scene: 'elena_intro',
    ep2Scene: 'elena_naples_intro'
  },
  karim: {
    id: 'karim',
    camp: 'evil',
    name: { fr: 'Karim', en: 'Karim', es: 'Karim', it: 'Karim', ar: 'كريم' },
    role: {
      fr: 'Homme de terrain · Réseaux & Mafias',
      en: 'Street Operator · Networks & Syndicates',
      es: 'Operador de calle · Redes y Mafias',
      it: 'Uomo sul campo · Reti e Mafie',
      ar: 'رجل ميدان · شبكات ومافيات'
    },
    desc: {
      fr: "S'arracher à la misère par l'ombre, prendre le contrôle des docks et s'allier à Nadia pour bâtir un empire.",
      en: 'Claw out of poverty through the shadows, seize the docks, and team up with Nadia to build an empire.',
      es: 'Salir de la miseria desde las sombras, dominar los muelles y aliarse con Nadia para crear un imperio.',
      it: 'Uscire dalla miseria nell’ombra, prendere i moli e allearsi con Nadia per costruire un impero.',
      ar: 'الهروب من الفقر عبر الظلال، والسيطرة على الأرصفة، والتحالف مع نادية لبناء إمبراطورية.'
    },
    image: './assets/images/karim.webp',
    startMoney: 85,
    startBills: 420,
    startEnergy: 80,
    ep1Scene: 'karim_intro',
    ep2Scene: 'karim_naples_intro'
  },
  nadia: {
    id: 'nadia',
    camp: 'evil',
    name: { fr: 'Nadia', en: 'Nadia', es: 'Nadia', it: 'Nadia', ar: 'نادية' },
    role: {
      fr: 'Stratège financière · Blanchiment international',
      en: 'Financial Strategist · Global Laundering',
      es: 'Estratega financiera · Blanqueo internacional',
      it: 'Stratega finanziaria · Riciclaggio globale',
      ar: 'استراتيجية مالية · غسل أموال دولي'
    },
    desc: {
      fr: "Sœur d'Elena. Elle blanchit l'argent des mafias internationales pour sortir sa famille de la misère à tout prix.",
      en: "Elena's sister. She launders global syndicate money to lift her family out of poverty at any cost.",
      es: 'Hermana de Elena. Blanquea dinero de mafias internacionales para sacar a su familia de la miseria.',
      it: 'Sorella di Elena. Ricicla il denaro delle mafie internazionali per salvare la famiglia dalla miseria.',
      ar: 'شقيقة إيلينا. تغسل أموال المافيات الدولية لإخراج عائلتها من الفقر بأي ثمن.'
    },
    image: null,
    svgPortrait: 'nadia',
    startMoney: 110,
    startBills: 460,
    startEnergy: 76,
    ep1Scene: 'nadia_intro',
    ep2Scene: 'nadia_naples_intro'
  }
};

export const HERO_LIST = [HEROES.leo, HEROES.elena, HEROES.karim, HEROES.nadia];

export const SUPPORTING_ROLES = {
  leo: {
    badge: { fr: 'HÉROS · LE BIEN', en: 'HERO · GOOD', es: 'HÉROE · EL BIEN', it: 'EROE · IL BENE', ar: 'بطل · الخير' },
    tone: 'good'
  },
  elena: {
    badge: { fr: 'MAGISTRATE · LE BIEN', en: 'MAGISTRATE · GOOD', es: 'MAGISTRADA · EL BIEN', it: 'MAGISTRATA · IL BENE', ar: 'قاضية · الخير' },
    tone: 'good'
  },
  karim: {
    badge: { fr: 'TERRAIN · LE MAL', en: 'OPERATOR · EVIL', es: 'CALLE · EL MAL', it: 'CAMPO · IL MALE', ar: 'ميدان · الشر' },
    tone: 'evil'
  },
  nadia: {
    badge: { fr: 'STRATÈGE · LE MAL', en: 'STRATEGIST · EVIL', es: 'ESTRATEGA · EL MAL', it: 'STRATEGA · IL MALE', ar: 'استراتيجية · الشر' },
    tone: 'evil'
  },
  valenti: {
    badge: { fr: 'JUGE CORROMPU', en: 'CORRUPT JUDGE', es: 'JUEZ CORRUPTO', it: 'GIUDICE CORROTTO', ar: 'قاضٍ فاسد' },
    tone: 'amber'
  },
  clara: {
    badge: { fr: "JOURNALISTE D'INVESTIGATION", en: 'INVESTIGATIVE JOURNALIST', es: 'PERIODISTA DE INVESTIGACIÓN', it: "GIORNALISTA D'INCHIESTA", ar: 'صحفية استقصائية' },
    tone: 'good'
  },
  salvatore: {
    badge: { fr: 'PARRAIN · CHEF DE RÉSEAU', en: 'SYNDICATE BOSS', es: 'PADRINO · JEFE DE RED', it: 'PADRINO · CAPO RETE', ar: 'عرّاب · زعيم شبكة' },
    tone: 'evil'
  },
  malik: {
    badge: { fr: 'HACKER · DOUBLE-JEU', en: 'HACKER · DOUBLE AGENT', es: 'HACKER · DOBLE JUEGO', it: 'HACKER · DOPPIO GIOCO', ar: 'هاكر · عميل مزدوج' },
    tone: 'cyan'
  },
  mother: {
    badge: { fr: 'PROCHE · SOINS MÉDICAUX', en: 'FAMILY · MEDICAL CARE', es: 'FAMILIA · CUIDADOS', it: 'FAMIGLIA · CURE MEDICHE', ar: 'العائلة · رعاية طبية' },
    tone: 'amber'
  },
  landlord: {
    badge: { fr: 'PROPRIÉTAIRE · LOYER', en: 'LANDLORD · RENT', es: 'PROPIETARIO · ALQUILER', it: 'PROPRIETARIO · AFFITTO', ar: 'المالك · الإيجار' },
    tone: 'amber'
  }
};

export function getHero(heroId, fallbackCamp = 'good') {
  if (heroId && HEROES[heroId]) return HEROES[heroId];
  return fallbackCamp === 'evil' ? HEROES.karim : HEROES.leo;
}

export function getStylizedPortraitSvg(key) {
  if (key === 'elena') {
    return `
      <svg class="camp-portrait svg-portrait" viewBox="0 0 320 180" role="img" aria-label="Elena">
        <defs>
          <linearGradient id="elenaBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f2342"/>
            <stop offset="55%" stop-color="#17345e"/>
            <stop offset="100%" stop-color="#0a1324"/>
          </linearGradient>
          <radialGradient id="elenaRim" cx="72%" cy="32%" r="55%">
            <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#60a5fa" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="320" height="180" fill="url(#elenaBg)"/>
        <rect width="320" height="180" fill="url(#elenaRim)"/>
        <!-- Architectural courthouse columns subtle backdrop -->
        <g stroke="rgba(147,197,253,0.14)" stroke-width="1">
          <line x1="28" y1="0" x2="28" y2="180"/><line x1="56" y1="0" x2="56" y2="180"/>
          <line x1="264" y1="0" x2="264" y2="180"/><line x1="292" y1="0" x2="292" y2="180"/>
        </g>
        <!-- Stylized silhouette & portrait of Elena (magistrate) -->
        <g transform="translate(160, 22)">
          <!-- Dark tailored blazer shoulders -->
          <path d="M-74,158 C-68,118 -46,104 -18,100 L18,100 C46,104 68,118 74,158 Z" fill="#111b2e" stroke="#3b82f6" stroke-opacity="0.45" stroke-width="1.2"/>
          <!-- White collar / lapel -->
          <path d="M-20,101 L0,132 L20,101 L10,100 L0,118 L-10,100 Z" fill="#dbeafe" opacity="0.9"/>
          <!-- Neck -->
          <rect x="-11" y="79" width="22" height="24" rx="8" fill="#d8a88b"/>
          <!-- Back hair (tied dark brown) -->
          <path d="M-32,54 C-36,24 -22,6 0,6 C22,6 36,24 32,54 L36,88 C26,95 16,90 12,84 L-12,84 C-16,90 -26,95 -36,88 Z" fill="#1e1b24"/>
          <!-- Face -->
          <path d="M-23,46 C-23,24 -13,15 0,15 C13,15 23,24 23,46 C23,68 13,84 0,84 C-13,84 -23,68 -23,46 Z" fill="#e5b89b"/>
          <!-- Hair fringe -->
          <path d="M-24,42 C-20,20 -8,14 5,15 C18,16 24,26 24,42 C18,29 8,24 -4,25 C-14,26 -20,33 -24,42 Z" fill="#1e1b24"/>
          <!-- Focused eyes & brows -->
          <path d="M-14,44 Q-9,41 -4,44" fill="none" stroke="#1e1b24" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M4,44 Q9,41 14,44" fill="none" stroke="#1e1b24" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="-9" cy="49" r="2.2" fill="#1e293b"/>
          <circle cx="9" cy="49" r="2.2" fill="#1e293b"/>
          <!-- Determined mouth -->
          <path d="M-7,67 Q0,69 7,67" fill="none" stroke="#9f5f52" stroke-width="1.6" stroke-linecap="round"/>
          <!-- Subtle justice scale emblem -->
          <g transform="translate(88, 122)" stroke="#60a5fa" stroke-width="1.2" fill="none" opacity="0.7">
            <line x1="0" y1="-12" x2="0" y2="10"/>
            <line x1="-12" y1="-6" x2="12" y2="-6"/>
            <path d="M-12,-6 L-16,3 L-8,3 Z"/>
            <path d="M12,-6 L8,3 L16,3 Z"/>
          </g>
        </g>
        <text x="14" y="22" fill="#93c5fd" font-size="9" font-family="ui-monospace,Consolas,monospace" letter-spacing="0.12em">DOSSIER · ELENA</text>
      </svg>
    `;
  }

  return `
    <svg class="camp-portrait svg-portrait" viewBox="0 0 320 180" role="img" aria-label="Nadia">
      <defs>
        <linearGradient id="nadiaBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#240b12"/>
          <stop offset="55%" stop-color="#3a111c"/>
          <stop offset="100%" stop-color="#0d0910"/>
        </linearGradient>
        <radialGradient id="nadiaRim" cx="28%" cy="32%" r="55%">
          <stop offset="0%" stop-color="#ef4444" stop-opacity="0.42"/>
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#nadiaBg)"/>
      <rect width="320" height="180" fill="url(#nadiaRim)"/>
      <!-- Financial market / offshore ledger lines subtle backdrop -->
      <path d="M0,138 L46,122 L88,132 L138,98 L195,112 L252,72 L320,84" fill="none" stroke="rgba(248,113,113,0.22)" stroke-width="1.4"/>
      <g transform="translate(160, 22)">
        <!-- Sharp dark coat / turtleneck -->
        <path d="M-76,158 C-70,118 -46,103 -16,99 L16,99 C46,103 70,118 76,158 Z" fill="#121016" stroke="#ef4444" stroke-opacity="0.45" stroke-width="1.2"/>
        <path d="M-14,96 L14,96 L12,116 L-12,116 Z" fill="#1f1620"/>
        <!-- Neck -->
        <rect x="-10" y="79" width="20" height="20" rx="8" fill="#d9a98c"/>
        <!-- Sleek dark shoulder-length hair -->
        <path d="M-34,48 C-36,18 -20,5 0,5 C20,5 36,18 34,48 L40,104 C28,108 18,98 15,88 L-15,88 C-18,98 -28,108 -40,104 Z" fill="#131018"/>
        <!-- Face -->
        <path d="M-22,46 C-22,24 -12,15 0,15 C12,15 22,24 22,46 C22,68 12,83 0,83 C-12,83 -22,68 -22,46 Z" fill="#e4b79a"/>
        <!-- Side-parted hair -->
        <path d="M-23,44 C-19,20 -5,13 10,16 C20,18 24,28 23,44 C15,30 3,24 -9,27 C-16,29 -20,36 -23,44 Z" fill="#131018"/>
        <!-- Sharp eyes & brows -->
        <path d="M-15,43 L-4,45" stroke="#131018" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M15,43 L4,45" stroke="#131018" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="-9" cy="49" r="2.2" fill="#1e1b24"/>
        <circle cx="9" cy="49" r="2.2" fill="#1e1b24"/>
        <!-- Cool confident mouth -->
        <path d="M-7,67 Q0,66 8,65" fill="none" stroke="#9f3f4a" stroke-width="1.7" stroke-linecap="round"/>
        <!-- Subtle global network glyph -->
        <g transform="translate(88, 122)" stroke="#f87171" stroke-width="1.2" fill="none" opacity="0.7">
          <circle cx="0" cy="0" r="10"/>
          <ellipse cx="0" cy="0" rx="4.5" ry="10"/>
          <line x1="-10" y1="0" x2="10" y2="0"/>
        </g>
      </g>
      <text x="14" y="22" fill="#fca5a5" font-size="9" font-family="ui-monospace,Consolas,monospace" letter-spacing="0.12em">DOSSIER · NADIA</text>
    </svg>
  `;
}

export function getNaplesBackdropSvg() {
  return `
    <svg class="cinema-media naples-svg-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Naples">
      <defs>
        <linearGradient id="napSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#070d1c"/>
          <stop offset="55%" stop-color="#14233f"/>
          <stop offset="100%" stop-color="#2a2436"/>
        </linearGradient>
        <linearGradient id="napSea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0d1a2e"/>
          <stop offset="100%" stop-color="#040811"/>
        </linearGradient>
        <radialGradient id="napMoon" cx="76%" cy="28%" r="34%">
          <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#napSky)"/>
      <rect width="1280" height="720" fill="url(#napMoon)"/>
      <!-- Mount Vesuvius silhouette -->
      <path d="M680,430 L880,220 L955,255 L1035,215 L1280,430 Z" fill="#0b1222" opacity="0.92"/>
      <!-- Naples hillside & skyline -->
      <path d="M0,430 L0,330 L95,310 L170,340 L260,295 L380,335 L510,360 L640,390 L760,430 Z" fill="#0e1627"/>
      <!-- Harbor cranes -->
      <g stroke="#334155" stroke-width="4" fill="none">
        <path d="M180,435 L180,290 L265,255 M180,320 L245,320"/>
        <path d="M320,435 L320,275 L410,242 M320,308 L390,308"/>
        <path d="M510,435 L510,305 L585,278"/>
      </g>
      <!-- Warm harbor lights -->
      <g fill="#f59e0b" opacity="0.85">
        <circle cx="120" cy="365" r="2.5"/><circle cx="155" cy="378" r="2"/><circle cx="210" cy="355" r="2.5"/>
        <circle cx="265" cy="340" r="2"/><circle cx="315" cy="372" r="2.5"/><circle cx="430" cy="390" r="2"/>
        <circle cx="485" cy="382" r="2.5"/><circle cx="605" cy="408" r="2"/><circle cx="725" cy="412" r="2"/>
      </g>
      <!-- Mediterranean Bay water & container ship -->
      <rect y="430" width="1280" height="290" fill="url(#napSea)"/>
      <g transform="translate(760, 412)">
        <path d="M0,22 L290,22 L272,44 L16,44 Z" fill="#111827" stroke="#475569" stroke-width="1.2"/>
        <rect x="28" y="4" width="44" height="18" fill="#1e3a5f"/>
        <rect x="76" y="4" width="44" height="18" fill="#7c2d12"/>
        <rect x="124" y="4" width="44" height="18" fill="#1f2937"/>
        <rect x="172" y="4" width="44" height="18" fill="#1e3a5f"/>
        <rect x="225" y="-12" width="32" height="34" fill="#cbd5e1" opacity="0.85"/>
      </g>
      <!-- Water light reflections -->
      <g stroke="#f59e0b" stroke-opacity="0.28" stroke-width="2" stroke-linecap="round">
        <line x1="110" y1="465" x2="145" y2="465"/><line x1="200" y1="490" x2="255" y2="490"/>
        <line x1="470" y1="475" x2="520" y2="475"/><line x1="880" y1="485" x2="960" y2="485"/>
      </g>
    </svg>
  `;
}
