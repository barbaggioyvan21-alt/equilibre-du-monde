// Playable Hospital, Playable Prison (4 exits), Evolving Romance / Double Life & Life Summary Death Screen (0 credits)
import { pickText, t, escapeHtml } from './i18n.js';
import { interpolateText } from './creator.js';

export function getLifeBackdropSvg(type) {
  if (type === 'hospital-svg') {
    return `
      <svg class="cinema-media naples-svg-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Hospital">
        <defs>
          <linearGradient id="hospBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b1b2b"/>
            <stop offset="100%" stop-color="#060c14"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#hospBg)"/>
        <rect x="820" y="130" width="320" height="170" rx="12" fill="#04101c" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="2"/>
        <path d="M840,220 L905,220 L925,175 L945,255 L965,200 L985,220 L1120,220" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
        <circle cx="240" cy="210" r="140" fill="#38bdf8" opacity="0.08"/>
        <rect x="0" y="500" width="1280" height="220" fill="#07111d"/>
        <rect x="140" y="420" width="540" height="95" rx="14" fill="#132236" stroke="#475569" stroke-width="1.5"/>
      </svg>
    `;
  }
  if (type === 'prison-svg') {
    return `
      <svg class="cinema-media naples-svg-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Prison">
        <defs>
          <linearGradient id="prisBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#13161f"/>
            <stop offset="100%" stop-color="#07080d"/>
          </linearGradient>
        </defs>
        <rect width="1280" height="720" fill="url(#prisBg)"/>
        <!-- High barred window light beam -->
        <rect x="520" y="80" width="240" height="120" fill="#38bdf8" opacity="0.14"/>
        <polygon points="520,200 760,200 940,720 340,720" fill="#93c5fd" opacity="0.05"/>
        <!-- Vertical prison bars -->
        <g stroke="#1e293b" stroke-width="14">
          <line x1="180" y1="0" x2="180" y2="720"/><line x1="340" y1="0" x2="340" y2="720"/>
          <line x1="500" y1="0" x2="500" y2="720"/><line x1="660" y1="0" x2="660" y2="720"/>
          <line x1="820" y1="0" x2="820" y2="720"/><line x1="980" y1="0" x2="980" y2="720"/>
          <line x1="1140" y1="0" x2="1140" y2="720"/>
        </g>
        <line x1="0" y1="360" x2="1280" y2="360" stroke="#0f172a" stroke-width="18"/>
      </svg>
    `;
  }
  return `
    <svg class="cinema-media naples-svg-backdrop" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening">
      <defs>
        <linearGradient id="romBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1c1124"/>
          <stop offset="55%" stop-color="#281629"/>
          <stop offset="100%" stop-color="#090c14"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#romBg)"/>
      <circle cx="920" cy="240" r="190" fill="#f59e0b" opacity="0.12"/>
      <circle cx="320" cy="480" r="220" fill="#ef4444" opacity="0.08"/>
    </svg>
  `;
}

export function getLifeEventScene(sceneId, save) {
  const noRomance = save?.profile?.orientation === 'none';
  const isEvil = save?.camp === 'evil';

  const scenes = {
    hospital_er: {
      chapter: { fr: 'Urgences · Hôpital', en: 'ER · Hospital', es: 'Urgencias · Hospital', it: 'Pronto Soccorso · Ospedale', ar: 'الطوارئ · المستشفى' },
      location: { fr: 'Marseille — Service Traumatologie', en: 'Marseille — Trauma Ward', es: 'Marsella — Unidad de Trauma', it: 'Marsiglia — Reparto Traumi', ar: 'مرسيليا — قسم الإصابات' },
      title: { fr: 'Réveil sous perfusion', en: 'Waking up on an IV drip', es: 'Despertar en urgencias', it: 'Risveglio in ospedale', ar: 'الاستيقاظ في غرفة الطوارئ' },
      media: { referenceTag: 'HÔPITAL · URGENCES', image: './assets/decors/decor_hopital.jpg' },
      subtitles: [
        {
          start: 0,
          end: 15,
          speakerId: save?.profile?.partnerGender === 'male' ? 'partner_m' : 'partner_f',
          speaker: { fr: '{partnerName}', en: '{partnerName}', es: '{partnerName}', it: '{partnerName}', ar: '{partnerName}' },
          text: noRomance
            ? {
                fr: "{playerName}, tu as frôlé le pire. Les frais d'urgence s'élèvent à 180 €. Reprends des forces avant de retourner sur le terrain.",
                en: '{playerName}, you barely made it. Emergency care costs €180. Recover your strength before heading back out.',
                es: '{playerName}, casi no lo cuentas. Urgencias cuesta 180 €. Recupera fuerzas antes de volver.',
                it: '{playerName}, l’hai vista brutta. Il ricovero costa 180 €. Riprendi fiato prima di tornare in campo.',
                ar: '{playerName}، نجوت بأعجوبة. تكلفة الطوارئ 180 يورو. استعد قوتك قبل العودة إلى الميدان.'
              }
            : {
                fr: "{playerName}, j'ai cru te perdre… Je reste à ton chevet toute la nuit. On paie les 180 € d'hôpital ensemble ou tu veux que je te cache la vérité sur ta double vie ?",
                en: '{playerName}, I thought I lost you… I’m staying by your bedside all night. Let’s split the €180 bill and talk honestly.',
                es: '{playerName}, creí que te perdía… Me quedo contigo toda la noche. Compartamos los 180 € y hablemos claro.',
                it: '{playerName}, ho temuto di perderti… Resto al tuo fianco stanotte. Dividiamo i 180 € e parliamo chiaro.',
                ar: '{playerName}، ظننت أنني فقدتك… سأبقى بجانبك طوال الليل. لنتقاسم فاتورة المستشفى 180 يورو ونتحدث بصراحة.'
              }
        }
      ],
      choices: [
        {
          id: 'hosp_pay_recover',
          label: {
            fr: 'Payer les soins et se reposer avec {partnerName} (-180 €, +35% Énergie)',
            en: 'Pay hospital care and rest with {partnerName} (-€180, +35% Energy)',
            es: 'Pagar cuidados y descansar con {partnerName} (-180 €, +35% Energía)',
            it: 'Pagare le cure e riposare con {partnerName} (-180 €, +35% Energia)',
            ar: 'دفع العلاج والراحة مع {partnerName} (-180 €، +35% طاقة)'
          },
          requires: { minMoney: 180 },
          effects: { money: -180, energy: 35, romanceDelta: noRomance ? 0 : 18 },
          resumeFromLifeEvent: true
        },
        {
          id: 'hosp_debt_discharge',
          label: {
            fr: 'Sortir contre avis médical et ajouter 180 € aux factures (+15% Énergie)',
            en: 'Sign out early and add €180 to unpaid bills (+15% Energy)',
            es: 'Pedir alta voluntaria y sumar 180 € a deudas (+15% Energía)',
            it: 'Dimettersi presto e aggiungere 180 € ai debiti (+15% Energia)',
            ar: 'المغادرة مبكراً وإضافة 180 € إلى الفواتير (+15% طاقة)'
          },
          effects: { billsDue: 180, energy: 15, romanceDelta: noRomance ? 0 : 8 },
          resumeFromLifeEvent: true
        }
      ]
    },

    prison_cell: {
      chapter: { fr: 'Chapitre Prison · Cellule 4B', en: 'Prison Chapter · Cell 4B', es: 'Capítulo Prisión · Celda 4B', it: 'Capitolo Carcere · Cella 4B', ar: 'فصل السجن · الزنزانة 4B' },
      location: { fr: 'Maison d’Arrêt des Baumettes', en: 'Baumettes Detention Center', es: 'Prisión de Les Baumettes', it: 'Carcere di Baumettes', ar: 'سجن بوميت' },
      title: { fr: 'Derrière les barreaux', en: 'Behind bars', es: 'Tras las rejas', it: 'Dietro le sbarre', ar: 'خلف القضبان' },
      media: { referenceTag: 'PRISON · CELLULE', image: './assets/decors/decor_prison.jpg' },
      subtitles: [
        {
          start: 0,
          end: 15,
          speakerId: 'narrator',
          speaker: { fr: 'Cellule 4B', en: 'Cell 4B', es: 'Celda 4B', it: 'Cella 4B', ar: 'الزنزانة 4B' },
          text: {
            fr: "{playerName}, la porte blindée claque. Avant de choisir comment sortir, tu peux travailler à l'atelier pour soutenir tes proches ou voir {partnerName} au parloir.",
            en: '{playerName}, the steel door slams shut. Before choosing how to get out, you can work in the prison workshop to help family or meet {partnerName} in the visiting room.',
            es: '{playerName}, la puerta metálica se cierra. Puedes trabajar en el taller para ayudar a tu familia o ver a {partnerName} en el locutorio.',
            it: '{playerName}, la porta blindata si chiude. Puoi lavorare in officina per aiutare i tuoi cari o incontrare {partnerName} al colloquio.',
            ar: '{playerName}، يُغلق الباب الحديدي. قبل اختيار طريق الخروج، يمكنك العمل في ورشة السجن لمساعدة عائلتك أو لقاء {partnerName} في قاعة الزيارة.'
          }
        }
      ],
      choices: [
        {
          id: 'prison_workshop',
          label: {
            fr: "Travailler à l'atelier pénitentiaire pour aider la famille (+90 €, -12% Énergie)",
            en: 'Work in the prison workshop to support family (+€90, -12% Energy)',
            es: 'Trabajar en el taller para ayudar a tu familia (+90 €, -12% Energía)',
            it: 'Lavorare in officina per aiutare la famiglia (+90 €, -12% Energia)',
            ar: 'العمل في ورشة السجن لمساعدة العائلة (+90 €، -12% طاقة)'
          },
          effects: { money: 90, energy: -12 },
          nextScene: 'prison_exit_choice'
        },
        {
          id: 'prison_parloir',
          label: {
            fr: 'Parloir avec {partnerName} : soutien moral (+20% Énergie)',
            en: 'Visiting room with {partnerName}: moral support (+20% Energy)',
            es: 'Locutorio con {partnerName}: apoyo moral (+20% Energía)',
            it: 'Colloquio con {partnerName}: sostegno morale (+20% Energia)',
            ar: 'قاعة الزيارة مع {partnerName}: دعم معنوي (+20% طاقة)'
          },
          effects: { energy: 20, romanceDelta: noRomance ? 0 : 15 },
          nextScene: 'prison_exit_choice'
        }
      ]
    },

    prison_exit_choice: {
      chapter: { fr: 'Chapitre Prison · Les 4 Issues', en: 'Prison Chapter · 4 Ways Out', es: 'Prisión · 4 Salidas', it: 'Carcere · 4 Vie d’Uscita', ar: 'السجن · 4 مخارج' },
      location: { fr: 'Cour de la Prison', en: 'Prison Yard', es: 'Patio de la Prisión', it: 'Cortile del Carcere', ar: 'ساحة السجن' },
      title: { fr: 'Comment sortir de prison ?', en: 'How will you leave prison?', es: '¿Cómo saldrás de prisión?', it: 'Come uscirai dal carcere?', ar: 'كيف ستخرج من السجن؟' },
      media: { referenceTag: 'PRISON · ISSUE', image: './assets/decors/decor_prison_cour.jpg' },
      subtitles: [
        {
          start: 0,
          end: 15,
          speakerId: 'malik',
          speaker: { fr: 'Malik (Codétenu / Informateur)', en: 'Malik (Inmate / Informant)', es: 'Malik (Recluso / Informante)', it: 'Malik (Detenuto / Informatore)', ar: 'مالك (سجين / مخبر)' },
          text: {
            fr: "{playerName}, quatre portes s'ouvrent : purger ta peine, payer un grand avocat, devenir repenti protégé… ou tenter le fourgon d'évasion ce soir.",
            en: '{playerName}, four ways out: serve your sentence, hire a top lawyer, flip as a protected informant… or risk the escape van tonight.',
            es: '{playerName}, cuatro salidas: cumplir condena, pagar un abogado, colaborar con la justicia… o intentar una fuga arriesgada.',
            it: '{playerName}, quattro uscite: scontare la pena, pagare un avvocato, pentirsi con la giustizia… o tentare l’evasione.',
            ar: '{playerName}، أمامك أربعة مخارج: قضاء العقوبة، توكيل محامٍ، التعاون مع العدالة… أو محاولة هروب خطيرة الليلة.'
          }
        }
      ],
      choices: [
        {
          id: 'prison_serve',
          label: {
            fr: '1. Purger sa peine (le temps avance, sortie libre, -10% Énergie)',
            en: '1. Serve your sentence (time passes, walk out free, -10% Energy)',
            es: '1. Cumplir la condena (el tiempo avanza, -10% Energía)',
            it: '1. Scontare la pena (il tempo avanza, -10% Energia)',
            ar: '1. قضاء العقوبة كاملة (يمر الوقت وتخرج حراً، -10% طاقة)'
          },
          effects: { energy: -10, worldBalance: 3, setFlags: { servedSentence: true } },
          resumeFromLifeEvent: true
        },
        {
          id: 'prison_lawyer',
          label: {
            fr: '2. Payer un avocat / Faire appel (-260 €, sortie propre)',
            en: '2. Pay a lawyer / Appeal (-€260, clean release)',
            es: '2. Pagar un abogado / Apelar (-260 €, salida limpia)',
            it: '2. Pagare un avvocato / Appello (-260 €, uscita pulita)',
            ar: '2. دفع أتعاب محامٍ والاستئناف (-260 €، خروج قانوني)'
          },
          requires: { minMoney: 260 },
          effects: { money: -260, energy: 5 },
          resumeFromLifeEvent: true
        },
        {
          id: 'prison_informant',
          label: {
            fr: '3. Coopérer avec la justice (repenti traqué, +8 Équilibre)',
            en: '3. Cooperate with justice (hunted informant, +8 Balance)',
            es: '3. Colaborar con la justicia (arrepentido perseguido, +8 Equilibrio)',
            it: '3. Collaborare con la giustizia (pentito braccato, +8 Equilibrio)',
            ar: '3. التعاون مع العدالة (شاهد مطارد، +8 توازن)'
          },
          effects: { worldBalance: 8, setFlags: { informantHunted: true } },
          resumeFromLifeEvent: true
        },
        {
          id: 'prison_escape',
          label: {
            fr: '4. Tenter une évasion risquée (danger mortel si Énergie < 35%)',
            en: '4. Attempt a risky prison break (fatal risk if Energy < 35%)',
            es: '4. Intentar una fuga arriesgada (peligro mortal si Energía < 35%)',
            it: '4. Tentare un’evasione rischiosa (rischio mortale se Energia < 35%)',
            ar: '4. محاولة هروب خطيرة (خطر الموت إذا كانت الطاقة أقل من 35%)'
          },
          effects: { energy: -20, worldBalance: -8, setFlags: { escapedPrison: true } },
          lethalIfEnergyBelow: 35,
          resumeFromLifeEvent: true
        }
      ]
    },

    romance_evening: {
      chapter: {
        fr: noRomance ? 'Hors Service · Allié' : 'Vie Privée · Amour & Double Vie',
        en: noRomance ? 'Off Duty · Ally' : 'Private Life · Love & Double Life',
        es: noRomance ? 'Fuera de Servicio' : 'Vida Privada · Amor y Doble Vida',
        it: noRomance ? 'Fuori Servizio' : 'Vita Privata · Amore e Doppia Vita',
        ar: noRomance ? 'خارج الخدمة · حليف' : 'الحياة الخاصة · الحب والحياة المزدوجة'
      },
      location: { fr: 'Marseille — Balcon & Rue, Soir', en: 'Marseille — Balcony & Street, Evening', es: 'Marsella — Balcón y Calle, Noche', it: 'Marsiglia — Balcone e Via, Sera', ar: 'مرسيليا — الشرفة والشارع، مساءً' },
      title: {
        fr: noRomance ? 'Point stratégique avec {partnerName}' : 'Face à {partnerName}',
        en: noRomance ? 'Strategy check with {partnerName}' : 'Evening with {partnerName}',
        es: noRomance ? 'Reunión táctica con {partnerName}' : 'Velada con {partnerName}',
        it: noRomance ? 'Punto tattico con {partnerName}' : 'Serata con {partnerName}',
        ar: noRomance ? 'اجتماع تكتيكي مع {partnerName}' : 'أمسية مع {partnerName}'
      },
      media: { referenceTag: 'VIE PRIVÉE · RELATION', image: './assets/decors/decor_marseille_appartement.jpg' },
      subtitles: [
        {
          start: 0,
          end: 15,
          speakerId: save?.profile?.partnerGender === 'male' ? 'partner_m' : 'partner_f',
          speaker: { fr: '{partnerName}', en: '{partnerName}', es: '{partnerName}', it: '{partnerName}', ar: '{partnerName}' },
          text: noRomance
            ? {
                fr: "{playerName}, je t'ai préparé un repas chaud et j'ai couvert 120 € de charges pour que tu restes concentré(e) sur la mission.",
                en: '{playerName}, I brought a hot meal and covered €120 of bills so you stay focused on the mission.',
                es: '{playerName}, traje comida caliente y cubrí 120 € de gastos para que te centres en la misión.',
                it: '{playerName}, ho portato un pasto caldo e coperto 120 € di spese così resti concentrato sulla missione.',
                ar: '{playerName}، أحضرت وجبة ساخنة وغطّيت 120 يورو من الفواتير لتبقى مركزاً على مهمتك.'
              }
            : isEvil
              ? {
                  fr: "{playerName}, d'où vient tout cet argent liquide ? Je t'aime et je peux partager le loyer (-120 €), mais dis-moi la vérité sur ta double vie…",
                  en: '{playerName}, where is all this cash coming from? I love you and I’ll split the rent (-€120), just tell me the truth about your double life…',
                  es: '{playerName}, ¿de dónde sale tanto efectivo? Te quiero y comparto el alquiler (-120 €), pero dime la verdad…',
                  it: '{playerName}, da dove arrivano tutti questi contanti? Ti amo e divido l’affitto (-120 €), ma dimmi la verità…',
                  ar: '{playerName}، من أين يأتي كل هذا المال؟ أحبك وسأتقاسم معك الإيجار (-120 €)، لكن أخبرني الحقيقة عن حياتك المزدوجة…'
                }
              : {
                  fr: `{playerName}, tu rentres ${save?.profile?.gender === 'female' ? 'épuisée' : 'épuisé'} chaque soir. On partage le loyer (-120 €) et on reste soudés — même si mes proches travaillent dans l'autre camp ?`,
                  en: '{playerName}, you come home exhausted every night. Let’s split rent (-€120) and stay together — even if my family is tied to the other side?',
                  es: `{playerName}, vuelves ${save?.profile?.gender === 'female' ? 'agotada' : 'agotado'} cada noche. Compartamos el alquiler (-120 €) aunque mi entorno esté en el otro bando.`,
                  it: `{playerName}, torni ${save?.profile?.gender === 'female' ? 'esausta' : 'esausto'} ogni sera. Dividiamo l’affitto (-120 €) anche se il mio ambiente è dall’altra parte?`,
                  ar: `{playerName}، ${save?.profile?.gender === 'female' ? 'تعودين منهكةً' : 'تعود منهكاً'} كل ليلة. لنتقاسم الإيجار (-120 €) ونبقَ معاً رغم أن محيطي ينتمي للمعسكر الآخر؟`
                }
        }
      ],
      choices: [
        {
          id: 'rom_honest_bond',
          label: {
            fr: noRomance
              ? 'Accepter le soutien logistique (-120 € Factures, +18% Énergie)'
              : 'Dire la vérité et partager le loyer (-120 € Factures, +18% Énergie)',
            en: noRomance
              ? 'Accept logistical support (-€120 Bills, +18% Energy)'
              : 'Tell the truth and split rent (-€120 Bills, +18% Energy)',
            es: noRomance
              ? 'Aceptar apoyo logístico (-120 € Facturas, +18% Energía)'
              : 'Decir la verdad y compartir alquiler (-120 € Facturas, +18% Energía)',
            it: noRomance
              ? 'Accettare sostegno logistico (-120 € Bollette, +18% Energia)'
              : 'Dire la verità e dividere l’affitto (-120 € Bollette, +18% Energia)',
            ar: noRomance
              ? 'قبول الدعم اللوجستي (-120 € فواتير، +18% طاقة)'
              : 'قول الحقيقة وتقاسم الإيجار (-120 € فواتير، +18% طاقة)'
          },
          effects: { billsDue: -120, energy: 18, romanceDelta: noRomance ? 0 : 25, setFlags: { sharedRent: true } },
          resumeFromLifeEvent: true
        },
        {
          id: 'rom_double_life_lie',
          label: {
            fr: noRomance
              ? 'Refuser toute dette personnelle et repartir immédiatement (+5% Énergie)'
              : 'Mentir pour protéger {partnerName} et garder ta double vie (+80 €, -5% Énergie)',
            en: noRomance
              ? 'Decline personal favors and head back out (+5% Energy)'
              : 'Lie to protect {partnerName} and preserve your double life (+€80, -5% Energy)',
            es: noRomance
              ? 'Rechazar favores personales y seguir (+5% Energía)'
              : 'Mentir para proteger a {partnerName} y tu doble vida (+80 €, -5% Energía)',
            it: noRomance
              ? 'Rifiutare favori e ripartire (+5% Energia)'
              : 'Mentire per proteggere {partnerName} e la doppia vita (+80 €, -5% Energia)',
            ar: noRomance
              ? 'رفض أي دين شخصي والمتابعة فوراً (+5% طاقة)'
              : 'الكذب لحماية {partnerName} والحفاظ على حياتك المزدوجة (+80 €، -5% طاقة)'
          },
          effects: { money: noRomance ? 0 : 80, energy: noRomance ? 5 : -5, romanceDelta: noRomance ? 0 : -12 },
          resumeFromLifeEvent: true
        }
      ]
    }
  };

  return scenes[sceneId] || null;
}

export function renderDeathSummaryHtml(save, lang) {
  const name = save?.profile?.name || save?.protagonist || 'Héros';
  const campText = t(save?.camp === 'good' ? 'campGoodLabel' : 'campEvilLabel', lang);
  const balance = save?.worldBalance ?? 50;
  const decisions = save?.history?.length || 0;
  const romanceVal = save?.romance?.affection ?? 0;

  return `
    <div class="death-card">
      <p class="eyebrow">${escapeHtml(t('deathTitle', lang))}</p>
      <h2>${escapeHtml(name)}</h2>
      <p class="death-subtitle">${escapeHtml(interpolateText(t('deathSubtitle', lang), save))}</p>
      <div class="death-stats-grid">
        <div class="death-stat">
          <span>${t('hudCamp', lang)}</span>
          <strong>${campText}</strong>
        </div>
        <div class="death-stat">
          <span>${t('hudBalance', lang)}</span>
          <strong>${balance}%</strong>
        </div>
        <div class="death-stat">
          <span>${t('deathDecisions', lang)}</span>
          <strong>${decisions}</strong>
        </div>
        <div class="death-stat">
          <span>${t('deathBond', lang)}</span>
          <strong>${save?.profile?.orientation === 'none' ? '—' : `${romanceVal}%`}</strong>
        </div>
      </div>
      <div class="death-actions">
        <button id="btn-death-restart-ep" class="btn-primary" type="button">${t('restartEpisode', lang)}</button>
        <button id="btn-death-new-game" class="btn-ghost" type="button">${t('newGame', lang)}</button>
      </div>
    </div>
  `;
}
