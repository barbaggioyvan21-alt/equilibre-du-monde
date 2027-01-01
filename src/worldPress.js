// World Press ("Le Journal du Monde"), Moral Reputation Nuance, and Season 1 Finale Statistics (5 languages, 0 credits)
import { pickText, t, escapeHtml } from './i18n.js';
import { interpolateText, getSaveGenders } from './creator.js';

export function computeReputationNuance(save) {
  const { playerIsF } = getSaveGenders(save);
  if (save?.flags?.doubleAgent) {
    return {
      id: 'double_agent',
      tone: 'cyan',
      label: {
        fr: 'Agent double',
        en: 'Double Agent',
        es: 'Agente doble',
        it: 'Doppio gioco',
        ar: playerIsF ? 'عميلة مزدوجة' : 'عميل مزدوج'
      }
    };
  }

  const balance = save?.worldBalance ?? 50;
  const isGood = save?.camp === 'good';

  if (isGood && balance >= 60) {
    return {
      id: 'upright',
      tone: 'good',
      label: {
        fr: 'Intègre',
        en: 'Upright',
        es: playerIsF ? 'Íntegra' : 'Íntegro',
        it: playerIsF ? 'Integra' : 'Integro',
        ar: playerIsF ? 'نزيهة' : 'نزيه'
      }
    };
  }
  if (!isGood && balance <= 38) {
    return {
      id: 'ruthless',
      tone: 'evil',
      label: {
        fr: 'Sans pitié',
        en: 'Ruthless',
        es: playerIsF ? 'Despiadada' : 'Despiadado',
        it: playerIsF ? 'Spietata' : 'Spietato',
        ar: 'بلا رحمة'
      }
    };
  }
  return {
    id: 'pragmatic',
    tone: 'amber',
    label: {
      fr: 'Pragmatique',
      en: 'Pragmatic',
      es: playerIsF ? 'Pragmática' : 'Pragmático',
      it: playerIsF ? 'Pragmatica' : 'Pragmatico',
      ar: playerIsF ? 'براغماتية' : 'براغماتي'
    }
  };
}

export function getNewspaperEdition(episodeId, save, lang) {
  const balance = save?.worldBalance ?? 50;
  const flags = save?.flags || {};

  const paperName = {
    fr: 'LE JOURNAL DU MONDE · FLASH INFO',
    en: 'THE WORLD CHRONICLE · BREAKING NEWS',
    es: 'EL DIARIO DEL MUNDO · ÚLTIMA HORA',
    it: 'IL GIORNALE DEL MONDO · FLASH NEWS',
    ar: 'جريدة العالم · خبر عاجل'
  };

  if (episodeId === 'ep01-marseille') {
    const goodOutcome = flags.exposedValenti || balance >= 54;
    return {
      masthead: pickText(paperName, lang),
      dateline: { fr: 'MARSEILLE · ÉDITION SPÉCIALE', en: 'MARSEILLE · SPECIAL EDITION', es: 'MARSELLA · EDICIÓN ESPECIAL', it: 'MARSIGLIA · EDIZIONE SPECIALE', ar: 'مرسيليا · طبعة خاصة' }[lang],
      headline: goodOutcome
        ? {
            fr: 'SCANDALE AU PORT DE MARSEILLE : LE JUGE VALENTI VISÉ PAR UNE ENQUÊTE',
            en: 'MARSEILLE HARBOR SCANDAL: JUDGE VALENTI UNDER INVESTIGATION',
            es: 'ESCÁNDALO EN MARSELLA: EL JUEZ VALENTI BAJO INVESTIGACIÓN',
            it: 'SCANDALO A MARSIGLIA: IL GIUDICE VALENTI SOTTO INCHIESTA',
            ar: 'فضيحة في ميناء مرسيليا: فتح تحقيق رسمي مع القاضي فالينتي'
          }[lang]
        : {
            fr: 'PORT DE MARSEILLE : DES CONTENEURS FANTÔMES FILENT VERS NAPLES',
            en: 'MARSEILLE HARBOR: GHOST CONTAINERS SLIP OUT TOWARD NAPLES',
            es: 'PUERTO DE MARSELLA: CONTENEDORES FANTASMA RUMBO A NÁPOLES',
            it: 'PORTO DI MARSIGLIA: CONTAINER FANTASMA VERSO NAPOLI',
            ar: 'ميناء مرسيليا: حاويات شبحية تغادر سراً نحو نابولي'
          }[lang],
      subhead: goodOutcome
        ? {
            fr: "Des révélations courageuses fissurent le réseau portuaire. Les enquêteurs européens mettent le cap sur Naples.",
            en: 'Courageous leaks crack the harbor syndicate. European investigators now turn toward Naples.',
            es: 'Filtraciones valientes agrietan la red portuaria. Los investigadores apuntan a Nápoles.',
            it: 'Rivelazioni coraggiose incrinano la rete portuale. Gli inquirenti puntano su Napoli.',
            ar: 'تسريبات شجاعة تصدّع شبكة الميناء والمحققون الأوروبيون يتجهون الآن إلى نابولي.'
          }[lang]
        : {
            fr: "Sous couvert de calme nocturne, un nouveau pacte financier verrouille la route Marseille–Naples.",
            en: 'Under cover of dusk, a new shadow pact locks down the Marseille–Naples corridor.',
            es: 'Al amparo de la noche, un nuevo pacto oculto blinda la ruta Marsella–Nápoles.',
            it: 'Nel silenzio della notte, un nuovo patto oscuro blinda la rotta Marsiglia–Napoli.',
            ar: 'تحت جنح الليل، اتفاق مالي خفي يحكم السيطرة على خط مرسيليا–نابولي.'
          }[lang]
    };
  }

  if (episodeId === 'ep02-naples') {
    const doubleAgent = Boolean(flags.doubleAgent);
    const goodOutcome = flags.naplesRaid || balance >= 54;
    return {
      masthead: pickText(paperName, lang),
      dateline: { fr: 'NAPLES · ÉDITION SPÉCIALE', en: 'NAPLES · SPECIAL EDITION', es: 'NÁPOLES · EDICIÓN ESPECIAL', it: 'NAPOLI · EDIZIONE SPECIALE', ar: 'نابولي · طبعة خاصة' }[lang],
      headline: doubleAgent
        ? {
            fr: 'NAPLES : UNE TAUPE INFILTRE LES SOMMETS ENTRE MAFIA ET JUSTICE',
            en: 'NAPLES: A DOUBLE AGENT INFILTRATES BOTH SYNDICATE AND COURTS',
            es: 'NÁPOLES: UN AGENTE DOBLE SE INFILTRA ENTRE LA MAFIA Y LA JUSTICIA',
            it: 'NAPOLI: UN DOPPIOGIOCHISTA SI INFILTRA TRA MAFIA E GIUSTIZIA',
            ar: 'نابولي: عميل مزدوج يخترق القمة بين المافيا والعدالة'
          }[lang]
        : goodOutcome
          ? {
              fr: 'OPÉRATION HISTORIQUE EN BAIE DE NAPLES : DON SALVATORE RECULE',
              en: 'HISTORIC RAID IN BAY OF NAPLES: DON SALVATORE PUSHED BACK',
              es: 'OPERACIÓN HISTÓRICA EN NÁPOLES: DON SALVATORE RETROCEDE',
              it: 'BLITZ STORICO NEL GOLFO DI NAPOLI: DON SALVATORE ARRETRA',
              ar: 'عملية تاريخية في خليج نابولي: تراجع نفوذ دون سالفاتوري'
            }[lang]
          : {
              fr: 'BAIE DE NAPLES : LES CLANS SCELLENT UN COULOIR MARITIME VERS LA MER ROUGE',
              en: 'BAY OF NAPLES: CLANS SEAL A MARITIME CORRIDOR TO THE RED SEA',
              es: 'BAHÍA DE NÁPOLES: LOS CLANES SELLAN UN CORREDOR HACIA EL MAR ROJO',
              it: 'GOLFO DI NAPOLI: I CLAN SIGLANO UN CORRIDOIO VERSO IL MAR ROSSO',
              ar: 'خليج نابولي: العائلات تحكم ممراً بحرياً نحو البحر الأحمر'
            }[lang],
      subhead: {
        fr: "Un cargo non déclaré a déjà quitté la Méditerranée. Tous les radars convergent vers la Mer Rouge.",
        en: 'An undeclared freighter has already left the Mediterranean. All eyes turn to the Red Sea.',
        es: 'Un carguero sin declarar ya dejó el Mediterráneo rumbo al Mar Rojo.',
        it: 'Un cargo non dichiarato ha già lasciato il Mediterraneo verso il Mar Rosso.',
        ar: 'سفينة شحن غير مصرّح بها غادرت المتوسط بالفعل نحو البحر الأحمر.'
      }[lang]
    };
  }

  if (episodeId === 'ep02-corse') {
    const goodOutcome = balance >= 54;
    return {
      masthead: pickText(paperName, lang),
      dateline: { fr: 'CORSE · ÉDITION SPÉCIALE', en: 'CORSICA · SPECIAL EDITION', es: 'CÓRCEGA · EDICIÓN ESPECIAL', it: 'CORSICA · EDIZIONE SPECIALE', ar: 'كورسيكا · طبعة خاصة' }[lang],
      headline: goodOutcome
        ? {
            fr: 'CORSE : LA JUGE ORSINI BRISE LE SILENCE ENTRE LES CLANS SANTONI ET ROCCA',
            en: 'CORSICA: JUDGE ORSINI BREAKS THE SILENCE BETWEEN THE SANTONI AND ROCCA CLANS',
            es: 'CÓRCEGA: LA JUEZA ORSINI ROMPE EL SILENCIO ENTRE LOS CLANES',
            it: 'CORSICA: IL GIUDICE ORSINI SPEZZA IL SILENZIO TRA I CLAN',
            ar: 'كورسيكا: القاضية أورسيني تكسر صمت العشائر'
          }[lang]
        : {
            fr: 'LITTORAL CORSE : UN PACTE DE NUIT RELIE LES PORTS INSULAIRES À NAPLES',
            en: 'CORSICAN COAST: A MIDNIGHT PACT LINKS ISLAND HARBORS TO NAPLES',
            es: 'COSTA CORSA: UN PACTO NOCTURNO CONECTA LA ISLA CON NÁPOLES',
            it: 'COSTA CORSA: UN PATTO NOTTURNO COLLEGA L’ISOLA A NAPOLI',
            ar: 'ساحل كورسيكا: اتفاق ليلي يربط الموانئ بنابولي'
          }[lang],
      subhead: {
        fr: "Les dossiers du tribunal de Bastia pointent déjà vers New York, Miami et la Famille Moretti-Vance.",
        en: 'Court files from Corsica already point straight toward New York, Miami, and the Moretti-Vance Family.',
        es: 'Los expedientes de Córcega apuntan ya hacia Nueva York y Miami.',
        it: 'I fascicoli corsi puntano già verso New York e Miami.',
        ar: 'تشير ملفات المحكمة بالفعل نحو نيويورك وميامي وعائلة موريتي-فانس.'
      }[lang]
    };
  }

  if (episodeId === 'ep03-tokyo' || episodeId === 'ep05-usa' || episodeId === 'ep06-mexico' || episodeId === 'ep07-hk' || episodeId === 'ep08-east') {
    const cityMap = {
      'ep03-tokyo': { fr: 'TOKYO', en: 'TOKYO', es: 'TOKIO', it: 'TOKYO', ar: 'طوكيو' },
      'ep05-usa': { fr: 'NEW YORK & MIAMI', en: 'NEW YORK & MIAMI', es: 'NUEVA YORK Y MIAMI', it: 'NEW YORK E MIAMI', ar: 'نيويورك وميامي' },
      'ep06-mexico': { fr: 'ROUTE DU NORD · MEXIQUE', en: 'NORTHERN ROUTE · MEXICO', es: 'RUTA DEL NORTE · MÉXICO', it: 'ROTTA NORD · MESSICO', ar: 'طريق الشمال · المكسيك' },
      'ep07-hk': { fr: 'HONG KONG & MACAO', en: 'HONG KONG & MACAU', es: 'HONG KONG Y MACAO', it: 'HONG KONG E MACAO', ar: 'هونغ كونغ وماكاو' },
      'ep08-east': { fr: 'EUROPE DE L’EST', en: 'EASTERN EUROPE', es: 'EUROPA DEL ESTE', it: 'EUROPA DELL’EST', ar: 'شرق أوروبا' }
    };
    const city = pickText(cityMap[episodeId], lang);
    const goodOutcome = balance >= 54;
    return {
      masthead: pickText(paperName, lang),
      dateline: `${city} · FLASH`,
      headline: goodOutcome
        ? {
            fr: `${city} : LES ENQUÊTEURS FRAPPENT AU CŒUR DES RÉSEAUX INTERNATIONAUX`,
            en: `${city}: INVESTIGATORS STRIKE AT THE HEART OF GLOBAL SYNDICATES`,
            es: `${city}: LOS INVESTIGADORES GOLPEAN EL CORAZÓN DE LAS REDES`,
            it: `${city}: GLI INQUIRENTI COLPISCONO AL CUORE LE RETI GLOBALI`,
            ar: `${city}: المحققون يوجهون ضربة في قلب الشبكات العالمية`
          }[lang]
        : {
            fr: `${city} : LES GRANDES FAMILLES REDESSINENT LES ROUTES FINANCIÈRES`,
            en: `${city}: GLOBAL FAMILIES REDRAW THE SHADOW FINANCIAL CORRIDORS`,
            es: `${city}: LAS GRANDES FAMILIAS REDISEÑAN LAS RUTAS FINANCIERAS`,
            it: `${city}: LE GRANDI FAMIGLIE RIDISEGNANO LE ROTTE FINANZIARIE`,
            ar: `${city}: العائلات الكبرى تعيد رسم المسارات المالية الخفية`
          }[lang],
      subhead: {
        fr: "Interpol active une alerte mondiale. Tous les fils convergent vers la Salle de Crise.",
        en: 'Interpol raises a global red alert. Every lead converges on the Crisis Room.',
        es: 'Interpol activa una alerta mundial. Todas las pistas convergen en la Sala de Crisis.',
        it: 'Interpol attiva un’allerta mondiale. Tutte le piste convergono nella Sala Crisi.',
        ar: 'يرفع الإنتربول حالة التأهب العالمي، وكل الخيوط تتجه نحو غرفة الأزمات.'
      }[lang]
    };
  }

  // Episode 3 (Red Sea)
  const goodOutcome = balance >= 54;
  return {
    masthead: pickText(paperName, lang),
    dateline: { fr: 'MER ROUGE · FLASH MONDIAL', en: 'RED SEA · GLOBAL FLASH', es: 'MAR ROJO · FLASH MUNDIAL', it: 'MAR ROSSO · FLASH MONDIALE', ar: 'البحر الأحمر · عاجل عالمي' }[lang],
    headline: goodOutcome
      ? {
          fr: 'MER ROUGE : COULOIR HUMANITAIRE OUVERT, LES SERVEURS POINTENT VERS TOKYO',
          en: 'RED SEA: HUMANITARIAN CORRIDOR OPENED, SEIZED SERVERS POINT TO TOKYO',
          es: 'MAR ROJO: CORREDOR HUMANITARIO ABIERTO, SERVIDORES APUNTAN A TOKIO',
          it: 'MAR ROSSO: CORRIDOIO UMANITARIO APERTO, I SERVER PUNTANO A TOKYO',
          ar: 'البحر الأحمر: فتح الممر الإنساني والخوادم المضبوطة تشير إلى طوكيو'
        }[lang]
      : {
          fr: 'CRISE EN MER ROUGE : LES MARCHÉS S’AFFOLENT, LES CAPITAUX FILENT À TOKYO',
          en: 'RED SEA CRISIS: MARKETS REEL AS SHADOW CAPITAL RACES TO TOKYO',
          es: 'CRISIS EN EL MAR ROJO: LOS MERCADOS TIEMBLAN Y EL CAPITAL VUELA A TOKIO',
          it: 'CRISI NEL MAR ROSSO: MERCATI IN TENSIONE, CAPITALI VERSO TOKYO',
          ar: 'أزمة البحر الأحمر: اضطراب الأسواق وتدفق رؤوس الأموال الخفية إلى طوكيو'
        }[lang],
    subhead: {
      fr: "À 42 étages au-dessus de Shinjuku, la vérité sur le véritable commanditaire mondial s'apprête à éclater.",
      en: '42 floors above Shinjuku, the truth behind the world’s hidden mastermind is about to break.',
      es: 'A 42 pisos sobre Shinjuku, la verdad sobre el verdadero cerebro mundial está por estallar.',
      it: 'A 42 piani sopra Shinjuku, la verità sul vero mandante mondiale sta per esplodere.',
      ar: 'على ارتفاع 42 طابقاً فوق شينجوكو، تقترب الحقيقة حول العقل المدبر الخفي من الانكشاف.'
    }[lang]
  };
}

export function renderSeason1StatsHtml(save, lang, seasonNumber = 1) {
  const isSeason2 = seasonNumber === 2;
  const name = save?.profile?.name || save?.protagonist || t('heroFallback', lang);
  const nuance = computeReputationNuance(save);
  const balance = save?.worldBalance ?? 50;
  const flags = save?.flags || {};

  // Compute player choice rarity highlights
  const choiceStats = [
    {
      label: flags.doubleAgent
        ? { fr: 'Bascule secrète : Agent Double', en: 'Secret Flip: Double Agent', es: 'Giro secreto: Agente Doble', it: 'Svolta segreta: Doppio gioco', ar: 'التحول السري: عميل مزدوج' }
        : { fr: 'Fidélité absolue à son camp', en: 'Unwavering loyalty to faction', es: 'Lealtad absoluta a tu bando', it: 'Fedeltà assoluta alla fazione', ar: 'ولاء كامل لمعسكرك' },
      rarity: flags.doubleAgent ? '11%' : '62%'
    },
    {
      label: flags.exposedValenti
        ? { fr: 'Juge Valenti démasqué à Marseille', en: 'Exposed Judge Valenti in Marseille', es: 'Juez Valenti desenmascarado', it: 'Giudice Valenti smascherato', ar: 'فضح القاضي فالينتي في مرسيليا' }
        : { fr: 'Réseaux portuaires restés dans l’ombre', en: 'Harbor networks kept in the shadows', es: 'Redes portuarias en la sombra', it: 'Reti portuali rimaste nell’ombra', ar: 'بقاء شبكات الميناء في الظل' },
      rarity: flags.exposedValenti ? '38%' : '41%'
    },
    {
      label: balance >= 55
        ? { fr: 'Équilibre mondial penché vers la Justice', en: 'World Balance tilted toward Justice', es: 'Equilibrio mundial hacia la Justicia', it: 'Equilibrio mondiale verso la Giustizia', ar: 'ميل توازن العالم نحو العدالة' }
        : { fr: 'Équilibre mondial capté par l’Ombre', en: 'World Balance captured by the Shadows', es: 'Equilibrio mundial en manos de la Sombra', it: 'Equilibrio mondiale nelle mani dell’Ombra', ar: 'سيطرة الظل على توازن العالم' },
      rarity: balance >= 55 ? '47%' : '34%'
    }
  ];

  const cliffhangerReveal = isSeason2
    ? {
        fr: "FINAL MONDIAL INTERPOL : De la Corse aux USA, du Mexique à Macao et l'Europe de l'Est jusqu'au QG Interpol, la Toile Mondiale est scellée par vos choix.",
        en: 'INTERPOL GLOBAL FINALE: From Corsica to the USA, Mexico, Macau, Eastern Europe, and Interpol HQ, the Global Web has been sealed by your decisions.',
        es: 'FINAL MUNDIAL INTERPOL: De Córcega a EE. UU., México, Macao, Europa del Este e Interpol, la Red Mundial queda sellada por tus decisiones.',
        it: 'FINALE MONDIALE INTERPOL: Dalla Corsica agli USA, Messico, Macao, Est Europa e Interpol, la Rete Mondiale è segnata dalle tue scelte.',
        ar: 'الختام العالمي للإنتربول: من كورسيكا إلى أمريكا والمكسيك وماكاو وشرق أوروبا ومقر الإنتربول، حُسمت الشبكة العالمية بقراراتك.'
      }
    : {
        fr: "RÉVÉLATION SAISON 2 · LA TOILE MONDIALE : Les clés chiffrées de Tokyo relient les clans de Corse, New York, Miami, Mexique, Hong Kong, Europe de l'Est et Interpol au « Conseil d'Obsidienne ».",
        en: 'SEASON 2 REVEAL · THE GLOBAL WEB: Tokyo’s encrypted keys link Corsica, New York, Miami, Mexico, Hong Kong, Eastern Europe, and Interpol to "The Obsidian Council".',
        es: 'REVELACIÓN TEMPORADA 2 · LA RED MUNDIAL: Las claves de Tokio conectan Córcega, EE. UU., México, Hong Kong, Europa del Este e Interpol con el «Consejo de Obsidiana».',
        it: 'RIVELAZIONE STAGIONE 2 · LA RETE MONDIALE: Le chiavi di Tokyo collegano Corsica, USA, Messico, Hong Kong, Est Europa e Interpol al «Consiglio d’Ossidiana».',
        ar: 'كشف الموسم الثاني · الشبكة العالمية: المفاتيح المشفرة في طوكيو تربط كورسيكا وأمريكا والمكسيك وهونغ كونغ وشرق أوروبا والإنتربول بـ «مجلس الأوبسيديان».'
      };

  return `
    <div class="season-stats-card">
      <div class="season-stats-top">
        <p class="eyebrow">${t(isSeason2 ? 'season2StatsEyebrow' : 'season1StatsEyebrow', lang)}</p>
        <span class="season-pill ${isSeason2 ? 'season-pill-premium' : 'season-pill-free'}">${t(isSeason2 ? 'season2Badge' : 'season1Badge', lang)}</span>
      </div>
      <h2>${escapeHtml(name)} — ${escapeHtml(pickText(nuance.label, lang))}</h2>

      <div class="cliffhanger-box">
        <strong>${escapeHtml(isSeason2 ? t('season2Name', lang) : t('season2TeaserTitle', lang))}</strong>
        <p>${escapeHtml(interpolateText(pickText(cliffhangerReveal, lang), save))}</p>
      </div>

      <div class="death-stats-grid">
        <div class="death-stat">
          <span>${t('hudReputation', lang)}</span>
          <strong>${pickText(nuance.label, lang)}</strong>
        </div>
        <div class="death-stat">
          <span>${t('hudBalance', lang)}</span>
          <strong>${balance}%</strong>
        </div>
        <div class="death-stat">
          <span>${t('hudMoney', lang)}</span>
          <strong>${save?.money ?? 0} €</strong>
        </div>
        <div class="death-stat">
          <span>${t('deathDecisions', lang)}</span>
          <strong>${save?.history?.length || 0}</strong>
        </div>
      </div>

      <div class="rarity-list">
        <h4>${t('majorChoicesRarity', lang)}</h4>
        ${choiceStats
          .map(
            (item) => `
          <div class="rarity-row">
            <span>${pickText(item.label, lang)}</span>
            <strong class="rarity-badge">${item.rarity} ${t('playersSuffix', lang)}</strong>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="death-actions">
        ${
          !isSeason2
            ? `<button id="btn-stats-start-season2" class="btn-primary btn-season2-premium" type="button">
                 <span>${t('continueSeason2', lang)}</span>
                 <span class="season-inline-badge">${t('season2Badge', lang)}</span>
               </button>`
            : `<button id="btn-stats-start-season3" class="btn-primary btn-season3-finale" type="button">
                 <span>${t('continueSeason3', lang)}</span>
                 <span class="season-inline-badge">${t('season3Badge', lang)}</span>
               </button>`
        }
        <button id="btn-stats-worldmap" class="btn-ghost" type="button">${t('openWorldMap', lang)}</button>
        <button id="btn-stats-replay-destiny" class="btn-ghost" type="button">${t('replayAnotherDestiny', lang)}</button>
      </div>
    </div>
  `;
}

export function renderPreviouslyOnHtml(targetSeason, save, lang) {
  const isS3 = targetSeason === 3;
  const campText = t(save?.camp === 'evil' ? 'campEvilLabel' : 'campGoodLabel', lang);
  const nuance = computeReputationNuance(save);
  const { rivalIsF, partnerIsF } = getSaveGenders(save);
  const partnerAff = save?.romance?.affection ?? 50;
  const partnerLine =
    partnerAff >= 70
      ? {
          fr: '{partnerName} reste votre ancre la plus fidèle malgré la tempête.',
          en: '{partnerName} remains your fiercest anchor through the storm.',
          es: '{partnerName} sigue siendo tu mayor apoyo en plena tormenta.',
          it: '{partnerName} resta la tua ancora più fedele nella tempesta.',
          ar: `${partnerIsF ? 'تبقى' : 'يبقى'} {partnerName} سندك الأوفى رغم العاصفة.`
        }
      : {
          fr: `La distance pèse sur votre lien avec {partnerName}, aujourd’hui ${partnerIsF ? 'prise pour cible' : 'pris pour cible'}.`,
          en: 'Distance weighs on your bond with {partnerName}, now caught in the crosshairs.',
          es: 'La distancia pesa sobre tu vínculo con {partnerName}, ahora en la mira.',
          it: 'La distanza pesa sul tuo legame con {partnerName}, ora nel mirino.',
          ar: `يثقل البُعد علاقتك بـ {partnerName} ${partnerIsF ? 'التي باتت' : 'الذي بات'} الآن في دائرة الخطر.`
        };

  const rivalLine = isS3
    ? {
        fr: `Le dossier secret d'Interpol vient de tomber : {rivalName}, votre ${rivalIsF ? "amie d'enfance" : "ami d'enfance"} de Marseille, est ${rivalIsF ? 'reliée' : 'relié'} au sommet du Conseil d'Obsidienne.`,
        en: "Interpol's classified file just broke: {rivalName}, your childhood friend from Marseille, is tied to the summit of the Obsidian Council.",
        es: `El archivo secreto de Interpol confirma que {rivalName}, ${rivalIsF ? 'tu amiga' : 'tu amigo'} de Marsella, está ${rivalIsF ? 'ligada' : 'ligado'} a la cúpula del Consejo de Obsidiana.`,
        it: `Il fascicolo segreto dell'Interpol prova che {rivalName}, ${rivalIsF ? 'la tua amica' : 'il tuo amico'} di Marsiglia, è ${rivalIsF ? 'legata' : 'legato'} al vertice del Consiglio d'Ossidiana.`,
        ar: `أثبت ملف الإنتربول السري أن {rivalName}، ${rivalIsF ? 'صديقة طفولتك' : 'صديق طفولتك'} من مرسيليا، ${rivalIsF ? 'مرتبطة' : 'مرتبط'} بقمة مجلس الأوبسيديان.`
      }
    : {
        fr: "Depuis Marseille, Naples, la Mer Rouge et Tokyo, l'ombre de {rivalName} plane sur chaque piste financière menant au Conseil d'Obsidienne.",
        en: 'From Marseille, Naples, the Red Sea, and Tokyo, the shadow of {rivalName} hangs over every trail leading to the Obsidian Council.',
        es: 'Desde Marsella hasta Tokio, la sombra de {rivalName} planea sobre cada pista del Consejo de Obsidiana.',
        it: "Da Marsiglia a Tokyo, l'ombra di {rivalName} incombe su ogni pista del Consiglio d'Ossidiana.",
        ar: 'من مرسيليا حتى طوكيو، يخيم ظل {rivalName} على كل خيط يقود إلى مجلس الأوبسيديان.'
      };

  const summaryTitle = isS3 ? t('season3Name', lang) : t('season2Name', lang);
  const voiceScript = interpolateText(
    `${t('recapEyebrow', lang)} ${pickText(rivalLine, lang)} ${pickText(partnerLine, lang)}`,
    save,
    lang
  );

  return {
    voiceScript,
    html: `
      <div class="season-stats-card recap-card" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
        <div class="season-stats-top">
          <p class="eyebrow">${t('recapEyebrow', lang)}</p>
          <span class="season-pill ${isS3 ? 'season-pill-finale' : 'season-pill-premium'}">${t(isS3 ? 'season3Badge' : 'season2Badge', lang)}</span>
        </div>
        <h2>${summaryTitle}</h2>
        <div class="death-stats-grid">
          <div class="death-stat"><span>${t('creatorCamp', lang)}</span><strong>${campText}</strong></div>
          <div class="death-stat"><span>${t('hudReputation', lang)}</span><strong>${pickText(nuance.label, lang)}</strong></div>
          <div class="death-stat"><span>${t('hudBalance', lang)}</span><strong>${save?.worldBalance ?? 50}%</strong></div>
          <div class="death-stat"><span>${t('hudMoney', lang)}</span><strong>${save?.money ?? 0} €</strong></div>
        </div>
        <div class="cliffhanger-box">
          <p>${escapeHtml(interpolateText(pickText(rivalLine, lang), save, lang))}</p>
          <p style="margin-top:0.45rem;opacity:0.9">${escapeHtml(interpolateText(pickText(partnerLine, lang), save, lang))}</p>
        </div>
        <div class="death-actions">
          <button id="btn-recap-continue" class="btn-primary ${isS3 ? 'btn-season3-finale' : 'btn-season2-premium'}" type="button">${t('recapContinueBtn', lang)}</button>
        </div>
      </div>
    `
  };
}

export function computeTrilogyEnding(save) {
  const flags = save?.flags || {};
  const bal = save?.worldBalance ?? 50;
  const energy = save?.energy ?? 50;
  const { playerIsF } = getSaveGenders(save);
  const criticalCollapse =
    flags.finalChoice === 'fall' ||
    (save?.alive === false) ||
    (!save?.billsPaid && (save?.money ?? 0) < 50 && energy <= 15);

  if (criticalCollapse) {
    const hasDebtCrisis = !save?.billsPaid && (save?.money ?? 0) < 250;
    return {
      num: 4,
      id: 'fall',
      tone: 'evil',
      title: { fr: 'FIN 4 — LA CHUTE', en: 'ENDING 4 — THE FALL', es: 'FINAL 4 — LA CAÍDA', it: 'FINALE 4 — LA CADUTA', ar: 'النهاية 4 — السقوط' },
      epilogue: hasDebtCrisis
        ? {
            fr: `${playerIsF ? 'Épuisée' : 'Épuisé'} par les dettes et les blessures, {playerName} tombe lors du dernier assaut. L'exil ou la prison referment le chapitre, tandis que le monde continue de tourner.`,
            en: 'Exhausted by debts and scars, {playerName} falls in the final assault. Exile or prison closes the chapter while the world turns on.',
            es: `${playerIsF ? 'Agotada' : 'Agotado'} por las deudas y las heridas, {playerName} cae en el último asalto. El exilio o la prisión cierran el capítulo.`,
            it: `${playerIsF ? 'Stremata' : 'Stremato'} da debiti e ferite, {playerName} cade nell'ultimo assalto. Esilio o prigione chiudono il capitolo.`,
            ar: `${playerIsF ? 'منهكةً بالديون والجراح، تسقط' : 'منهكاً بالديون والجراح، يسقط'} {playerName} في الهجوم الأخير. يغلق المنفى أو السجن هذا الفصل بينما يستمر العالم.`
          }
        : {
            fr: `${playerIsF ? 'Rattrapée' : 'Rattrapé'} par ses ennemis et les blessures du dernier assaut, {playerName} tombe malgré ses réserves. L'exil ou la prison referment le chapitre, tandis que le monde continue de tourner.`,
            en: 'Overtaken by enemies and the wounds of the final assault, {playerName} falls despite their reserves. Exile or prison closes the chapter while the world turns on.',
            es: `${playerIsF ? 'Alcanzada' : 'Alcanzado'} por sus enemigos y las heridas del último asalto, {playerName} cae pese a sus recursos. El exilio o la prisión cierran el capítulo.`,
            it: `${playerIsF ? 'Raggiunta' : 'Raggiunto'} dai nemici e dalle ferite dell'ultimo assalto, {playerName} cade nonostante le risorse. Esilio o prigione chiudono il capitolo.`,
            ar: `${playerIsF ? 'تلاحقها الأعداء وجراح الهجوم الأخير، فتسقط' : 'يلاحقه الأعداء وجراح الهجوم الأخير، فيسقط'} {playerName} رغم ما تبقى من مال. يغلق المنفى أو السجن هذا الفصل بينما يستمر العالم.`
          }
    };
  }

  if (flags.finalChoice === 'balance' || (flags.doubleAgent && flags.finalChoice !== 'throne' && flags.finalChoice !== 'justice')) {
    return {
      num: 3,
      id: 'balance',
      tone: 'cyan',
      title: { fr: "FIN 3 — L'ÉQUILIBRE (FIN SECRÈTE)", en: 'ENDING 3 — THE BALANCE (SECRET ENDING)', es: 'FINAL 3 — EL EQUILIBRIO (FINAL SECRETO)', it: "FINALE 3 — L'EQUILIBRIO (FINALE SEGRETO)", ar: 'النهاية 3 — التوازن (نهاية سرّية)' },
      epilogue: {
        fr: "En agent double, {playerName} a déclenché l'autodestruction du Conseil d'Obsidienne de l'intérieur avant d'effacer toutes ses traces pour refaire sa vie loin du chaos avec {partnerName}.",
        en: 'As a double agent, {playerName} triggered the Obsidian Council’s collapse from within before erasing every trace to start a new life far from the chaos with {partnerName}.',
        es: 'Como agente doble, {playerName} destruyó el Consejo de Obsidiana desde dentro y desapareció para rehacer su vida con {partnerName}.',
        it: `Da doppiogiochista, {playerName} ha distrutto il Consiglio d'Ossidiana dall'interno ed è ${playerIsF ? 'sparita' : 'sparito'} per ricominciare con {partnerName}.`,
        ar: `${playerIsF ? 'كعميلة مزدوجة، دمّرت' : 'كعميل مزدوج، دمّر'} {playerName} مجلس الأوبسيديان من الداخل ثم ${playerIsF ? 'اختفت لتعيد بناء حياتها' : 'اختفى ليعيد بناء حياته'} بعيداً عن الفوضى مع {partnerName}.`
      }
    };
  }

  if (flags.finalChoice === 'throne' || (save?.camp === 'evil' && bal < 50 && flags.finalChoice !== 'justice')) {
    return {
      num: 2,
      id: 'throne',
      tone: 'amber',
      title: { fr: 'FIN 2 — LE TRÔNE', en: 'ENDING 2 — THE THRONE', es: 'FINAL 2 — EL TRONO', it: 'FINALE 2 — IL TRONO', ar: 'النهاية 2 — العرش' },
      epilogue: {
        fr: "{playerName} s'empare de la clé maîtresse et prend la tête du réseau mondial. Pouvoir absolu sur cinq continents, mais dans un silence glacé et une solitude totale.",
        en: '{playerName} seizes the master key and takes command of the global shadow network. Absolute power across five continents, bought at the price of total solitude.',
        es: '{playerName} toma la llave maestra y domina la red mundial. Poder absoluto, pero en soledad total.',
        it: '{playerName} prende la chiave maestra e guida la rete mondiale. Potere assoluto, ma solitudine totale.',
        ar: `${playerIsF ? 'تستولي' : 'يستولي'} {playerName} على المفتاح الرئيسي و${playerIsF ? 'تقود' : 'يقود'} الشبكة العالمية. سلطة مطلقة عبر خمس قارات، لكن بثمن العزلة التامة.`
      }
    };
  }

  return {
    num: 1,
    id: 'justice',
    tone: 'good',
    title: { fr: 'FIN 1 — LA JUSTICE', en: 'ENDING 1 — JUSTICE', es: 'FINAL 1 — LA JUSTICIA', it: 'FINALE 1 — LA GIUSTIZIA', ar: 'النهاية 1 — العدالة' },
    epilogue: {
      fr: "Les archives du Conseil d'Obsidienne éclatent au grand jour devant le monde entier. La justice triomphe de Marseille à Genève, au prix d'un lourd sacrifice personnel pour {playerName}.",
      en: 'The Obsidian Council’s archives are broadcast before the entire world. Justice triumphs from Marseille to Geneva, at the cost of a heavy personal sacrifice for {playerName}.',
      es: 'Los archivos del Consejo de Obsidiana salen a la luz ante el mundo entero. La justicia triunfa a costa de un duro sacrificio para {playerName}.',
      it: "Gli archivi del Consiglio d'Ossidiana vengono svelati al mondo intero. La giustizia trionfa al prezzo di un pesante sacrificio per {playerName}.",
      ar: 'ينكشف أرشيف مجلس الأوبسيديان أمام العالم أجمع. تنتصر العدالة من مرسيليا إلى جنيف، بثمن تضحية شخصية كبيرة من {playerName}.'
    }
  };
}

export function renderTrilogyFinaleHtml(save, lang) {
  const ending = computeTrilogyEnding(save);
  try {
    const unlocked = JSON.parse(localStorage.getItem('edm_unlocked_endings') || '[]');
    if (!unlocked.includes(ending.num)) {
      unlocked.push(ending.num);
      localStorage.setItem('edm_unlocked_endings', JSON.stringify(unlocked.sort()));
    }
  } catch {
    // Ignore storage errors
  }

  const name = save?.profile?.name || save?.protagonist || t('heroFallback', lang);
  const nuance = computeReputationNuance(save);
  const flags = save?.flags || {};
  const { playerIsF, rivalIsF, partnerIsF } = getSaveGenders(save);

  // Distinct, non-contradictory rival fate for EACH of the 4 endings
  let rivalFate;
  if (ending.num === 4) {
    rivalFate =
      flags.rivalOutcome === 'redeemed'
        ? {
            fr: `{rivalName} a tenté de vous couvrir jusqu'au bout avant d'être ${rivalIsF ? 'contrainte' : 'contraint'} à la fuite face au Conseil.`,
            en: '{rivalName} tried to cover your retreat until the end before being forced to flee the Council.',
            es: `{rivalName} intentó cubrir tu retirada hasta el final antes de verse ${rivalIsF ? 'obligada' : 'obligado'} a huir del Consejo.`,
            it: '{rivalName} ha tentato di coprirti le spalle fino alla fine prima di dover fuggire dal Consiglio.',
            ar: `${rivalIsF ? 'حاولت' : 'حاول'} {rivalName} حمايتك حتى اللحظة الأخيرة قبل أن ${rivalIsF ? 'تضطر' : 'يضطر'} للفرار من المجلس.`
          }
        : {
            fr: '{rivalName} profite de votre chute pour reprendre la main sur les réseaux de Marseille à Genève.',
            en: '{rivalName} seizes on your fall to reclaim control over the networks from Marseille to Geneva.',
            es: '{rivalName} aprovecha tu caída para retomar el control de las redes de Marsella a Ginebra.',
            it: '{rivalName} approfitta della tua caduta per riprendere il controllo delle reti da Marsiglia a Ginevra.',
            ar: `${rivalIsF ? 'تستغل' : 'يستغل'} {rivalName} سقوطك لاستعادة السيطرة على الشبكات من مرسيليا إلى جنيف.`
          };
  } else if (ending.num === 3) {
    rivalFate =
      flags.rivalOutcome === 'redeemed'
        ? {
            fr: "{rivalName} a respecté votre pacte silencieux et a disparu de son côté après l'effondrement du Conseil.",
            en: '{rivalName} honored your silent pact and vanished on their own after the Council’s collapse.',
            es: '{rivalName} respetó tu pacto silencioso y desapareció por su cuenta tras la caída del Consejo.',
            it: `{rivalName} ha rispettato il vostro patto silenzioso ed è ${rivalIsF ? 'sparita' : 'sparito'} dopo il crollo del Consiglio.`,
            ar: `${rivalIsF ? 'احترمت' : 'احترم'} {rivalName} اتفاقكما الصامت و${rivalIsF ? 'اختفت' : 'اختفى'} بعد انهيار المجلس.`
          }
        : {
            fr: "{rivalName} n'a jamais su qui avait activé l'autodestruction : votre trace s'est effacée à jamais.",
            en: '{rivalName} never discovered who triggered the self-destruct: your trail vanished forever.',
            es: '{rivalName} nunca supo quién activó la autodestrucción: tu rastro se borró para siempre.',
            it: "{rivalName} non ha mai scoperto chi abbia attivato l'autodistruzione: le tue tracce sono sparite per sempre.",
            ar: `لم ${rivalIsF ? 'تعرف' : 'يعرف'} {rivalName} أبداً من فعّل التدمير الذاتي، فقد اختفى أثرك إلى الأبد.`
          };
  } else if (ending.num === 2) {
    rivalFate =
      flags.rivalOutcome === 'redeemed'
        ? {
            fr: `{rivalName} refuse votre règne et coupe tout lien, vous laissant ${playerIsF ? 'seule' : 'seul'} au sommet.`,
            en: '{rivalName} rejects your reign and severs all ties, leaving you alone at the summit.',
            es: `{rivalName} rechaza tu reinado y rompe todo vínculo, dejándote ${playerIsF ? 'sola' : 'solo'} en la cima.`,
            it: `{rivalName} rifiuta il tuo regno e tronca ogni legame, lasciandoti ${playerIsF ? 'sola' : 'solo'} in cima.`,
            ar: `${rivalIsF ? 'ترفض' : 'يرفض'} {rivalName} حكمك و${rivalIsF ? 'تقطع' : 'يقطع'} كل صلة بك، لتبقى ${playerIsF ? 'وحيدة' : 'وحيداً'} على القمة.`
          }
        : {
            fr: "{rivalName} s'efface devant votre empire : au sommet du Conseil, il n'y a plus d'alliés, seulement des sujets.",
            en: '{rivalName} yields to your empire: at the top of the Council, there are no allies left, only subjects.',
            es: '{rivalName} se inclina ante tu imperio: en la cima del Consejo ya no hay aliados, solo súbditos.',
            it: '{rivalName} si piega al tuo impero: in cima al Consiglio non ci sono più alleati, solo sudditi.',
            ar: `${rivalIsF ? 'تنحني' : 'ينحني'} {rivalName} أمام إمبراطوريتك: في قمة المجلس لا يبقى حلفاء، بل تابعون فقط.`
          };
  } else {
    // FIN 1 — LA JUSTICE
    rivalFate =
      flags.rivalOutcome === 'redeemed'
        ? {
            fr: '{rivalName} a choisi la rédemption et témoigne à vos côtés devant le tribunal international.',
            en: '{rivalName} chose redemption and testifies beside you before the international court.',
            es: '{rivalName} eligió la redención y testifica a tu lado ante el tribunal internacional.',
            it: '{rivalName} ha scelto la redenzione e testimonia al tuo fianco davanti al tribunale internazionale.',
            ar: `${rivalIsF ? 'اختارت' : 'اختار'} {rivalName} التكفير عن ${rivalIsF ? 'ماضيها' : 'ماضيه'} والشهادة إلى جانبك أمام المحكمة الدولية.`
          }
        : flags.rivalOutcome === 'ghost'
          ? {
              fr: `{rivalName} s'est ${rivalIsF ? 'volatilisée' : 'volatilisé'} avant l'arrivée d'Interpol après le protocole fantôme.`,
              en: '{rivalName} vanished before Interpol arrived after the Ghost Protocol.',
              es: '{rivalName} desapareció antes de la llegada de Interpol tras el protocolo fantasma.',
              it: `{rivalName} è ${rivalIsF ? 'sparita' : 'sparito'} prima dell'arrivo dell'Interpol dopo il protocollo fantasma.`,
              ar: `${rivalIsF ? 'اختفت' : 'اختفى'} {rivalName} قبل وصول الإنتربول بعد تفعيل البروتوكول الشبح.`
            }
          : {
              fr: '{rivalName} répond de ses actes devant la justice internationale après la chute du Conseil.',
              en: '{rivalName} answers for their actions before international justice after the Council’s fall.',
              es: '{rivalName} responde por sus actos ante la justicia internacional tras la caída del Consejo.',
              it: '{rivalName} risponde delle proprie azioni davanti alla giustizia internazionale dopo la caduta del Consiglio.',
              ar: `${rivalIsF ? 'تحاسَب' : 'يحاسَب'} {rivalName} أمام العدالة الدولية بعد سقوط المجلس.`
            };
  }

  // Distinct, non-contradictory partner fate for EACH of the 4 endings
  let partnerFate;
  if (ending.num === 4) {
    partnerFate = {
      fr: `{partnerName} est ${partnerIsF ? 'saine et sauve' : 'sain et sauf'}, mais doit reconstruire sa vie loin de vous pendant votre exil ou votre détention.`,
      en: '{partnerName} is safe, but must rebuild a life apart from you during your exile or imprisonment.',
      es: '{partnerName} está a salvo, pero debe rehacer su vida lejos de ti durante tu exilio o prisión.',
      it: '{partnerName} è al sicuro, ma deve ricostruire la propria vita lontano da te durante il tuo esilio o detenzione.',
      ar: `{partnerName} بأمان، لكن ${partnerIsF ? 'عليها إعادة بناء حياتها' : 'عليه إعادة بناء حياته'} بعيداً عنك أثناء نفيك أو سجنك.`
    };
  } else if (ending.num === 3) {
    partnerFate = {
      fr: '{partnerName} commence une nouvelle vie libre loin des réseaux avec {playerName}.',
      en: '{partnerName} starts a new, free life far from the networks with {playerName}.',
      es: '{partnerName} inicia una nueva vida libre junto a {playerName}.',
      it: '{partnerName} inizia una nuova vita libera con {playerName}.',
      ar: `${partnerIsF ? 'تبدأ' : 'يبدأ'} {partnerName} حياة جديدة حرة بعيداً عن الشبكات مع {playerName}.`
    };
  } else if (ending.num === 2) {
    partnerFate = {
      fr: "{partnerName} s'éloigne de l'empire glacé que vous avez bâti.",
      en: '{partnerName} walks away from the cold empire you built.',
      es: '{partnerName} se aleja del imperio frío que construiste.',
      it: '{partnerName} si allontana dal freddo impero che hai costruito.',
      ar: `${partnerIsF ? 'تبتعد' : 'يبتعد'} {partnerName} عن الإمبراطورية الباردة التي بنيتها.`
    };
  } else {
    partnerFate = {
      fr: `{partnerName} est ${partnerIsF ? 'saine et sauve' : 'sain et sauf'} et reste à vos côtés pour tourner la page.`,
      en: '{partnerName} is safe and stands beside you to turn the page.',
      es: '{partnerName} está a salvo y permanece a tu lado para pasar página.',
      it: '{partnerName} è al sicuro e resta al tuo fianco per voltare pagina.',
      ar: `{partnerName} بأمان و${partnerIsF ? 'تبقى' : 'يبقى'} إلى جانبك لبدء صفحة جديدة.`
    };
  }

  const badgeText = t('endingUnlockedBadge', lang).replace('{num}', String(ending.num));

  return `
    <div class="season-stats-card trilogy-finale-card" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
      <div class="season-stats-top">
        <p class="eyebrow">${t('trilogyFinaleEyebrow', lang)}</p>
        <span class="season-pill season-pill-finale">${badgeText}</span>
      </div>
      <h2>${pickText(ending.title, lang)}</h2>

      <div class="cliffhanger-box">
        <strong>${escapeHtml(name)} — ${escapeHtml(pickText(nuance.label, lang))}</strong>
        <p>${escapeHtml(interpolateText(pickText(ending.epilogue, lang), save, lang))}</p>
      </div>

      <div class="death-stats-grid">
        <div class="death-stat">
          <span>${escapeHtml(interpolateText(t('fateOfRival', lang), save, lang))}</span>
          <strong style="font-size:0.78rem;line-height:1.25">${escapeHtml(interpolateText(pickText(rivalFate, lang), save, lang))}</strong>
        </div>
        <div class="death-stat">
          <span>${escapeHtml(interpolateText(t('fateOfPartner', lang), save, lang))}</span>
          <strong style="font-size:0.78rem;line-height:1.25">${escapeHtml(interpolateText(pickText(partnerFate, lang), save, lang))}</strong>
        </div>
        <div class="death-stat">
          <span>${t('hudBalance', lang)}</span>
          <strong>${save?.worldBalance ?? 50}%</strong>
        </div>
        <div class="death-stat">
          <span>${t('deathDecisions', lang)}</span>
          <strong>${save?.history?.length || 0}</strong>
        </div>
      </div>

      <div class="death-actions">
        <button id="btn-trilogy-replay-other-camp" class="btn-primary btn-season3-finale" type="button">${t('replayOtherCamp', lang)}</button>
        <button id="btn-stats-worldmap" class="btn-ghost" type="button">${t('openWorldMap', lang)}</button>
        <button id="btn-trilogy-home" class="btn-ghost" type="button">${t('returnToGame', lang)}</button>
      </div>
    </div>
  `;
}
