// Interactive Help & Tutorial Modal (1/4 -> 4/4) with Web Speech API vocal reading & Print support (7+1 languages, 0 credits)
import { pickText, t } from './i18n.js';
import { pickVoiceForLang } from './voice.js';

export const HELP_STEPS = [
  {
    step: 1,
    title: {
      fr: '1/4 · Choisir son camp & son héros',
      en: '1/4 · Choose Your Faction & Hero',
      es: '1/4 · Elegir bando y héroe',
      de: '1/4 · Lager & Helden wählen',
      it: '1/4 · Scegli fazione ed eroe',
      pt: '1/4 · Escolher facção e herói',
      ja: '1/4 · 陣営と主人公を選ぶ',
      ar: '1/4 · اختيار المعسكر والبطل'
    },
    body: {
      fr: "Au lancement d'une nouvelle partie, vous choisissez définitivement votre camp : Le Bien (Secours, Médecine, Police, Justice, Médiation) ou Le Mal (Réseaux, Finance occulte, Manipulation). Vous personnalisez votre prénom, votre origine, votre orientation et pouvez importer votre propre photo dans le HUD.",
      en: 'When starting a new save, you permanently lock your faction: Good (Rescue, Medicine, Police, Justice, Mediation) or Evil (Networks, Shadow Finance, Manipulation). Customize your name, origin, orientation, and upload your own photo directly in the HUD.',
      es: 'Al iniciar una partida eliges definitivamente tu bando: El Bien o El Mal. Personaliza nombre, origen, orientación e importa tu propia foto en el HUD.',
      de: 'Zu Beginn eines Spielstands wählst du endgültig dein Lager: Gut (Rettung, Medizin, Polizei, Justiz) oder Böse (Netzwerke, Schattenfinanz). Passe Name, Herkunft und eigenes Foto im HUD an.',
      it: 'All’avvio scegli definitivamente la tua fazione: Il Bene o Il Male. Personalizza nome, origine, orientamento e importa la tua foto nell’HUD.',
      pt: 'Ao iniciar um jogo, você escolhe definitivamente sua facção: O Bem ou O Mal. Personalize nome, origem, orientação e importe sua própria foto no HUD.',
      ja: '新しいゲームで「善」または「悪」の陣営を確定します。名前・出身・プロフィールを自由に設定し、HUDから自分の写真を読み込めます。',
      ar: 'عند بدء لعبة جديدة تختار معسكرك بشكل نهائي: الخير أو الشر، مع تخصيص الاسم والأصل واستيراد صورتك الشخصية في الشريط العلوي.'
    }
  },
  {
    step: 2,
    title: {
      fr: '2/4 · Barre de survie & Équilibre du Monde',
      en: '2/4 · Survival Bar & World Balance',
      es: '2/4 · Barra de supervivencia y Equilibrio',
      de: '2/4 · Überlebensleiste & Weltgleichgewicht',
      it: '2/4 · Barra di sopravvivenza ed Equilibrio',
      pt: '2/4 · Barra de sobrevivência e Equilíbrio',
      ja: '2/4 · サバイバルバーと世界の均衡',
      ar: '2/4 · شريط البقاء وتوازن العالم'
    },
    body: {
      fr: "Chaque décision agit en temps réel sur votre Argent, votre Loyer/Factures à régler avant la fin de l'épisode, votre Faim/Énergie et la jauge Équilibre du Monde. Les autres personnages agissent en coulisses à chaque tour et font évoluer votre Réputation.",
      en: 'Every decision updates your Cash, Rent/Bills due before the episode ends, Hunger/Energy, and the World Balance gauge in real time. Other characters act behind the scenes on every turn and shape your Reputation.',
      es: 'Cada decisión afecta en tiempo real a tu Dinero, Alquiler/Facturas, Hambre/Energía y al Equilibrio del Mundo. Los demás personajes actúan entre bastidores.',
      de: 'Jede Entscheidung beeinflusst Bargeld, Miete/Rechnungen, Energie und das Weltgleichgewicht in Echtzeit. Andere Figuren handeln im Hintergrund und prägen deinen Ruf.',
      it: 'Ogni decisione aggiorna Denaro, Affitto/Bollette, Energia ed Equilibrio del Mondo in tempo reale. Gli altri personaggi agiscono dietro le quinte.',
      pt: 'Cada decisão altera Dinheiro, Aluguel/Contas, Energia e o Equilíbrio do Mundo em tempo real. Os outros personagens agem nos bastidores.',
      ja: 'すべての選択が所持金・家賃/請求書・エネルギー・世界の均衡ゲージに即座に影響します。他の登場人物も裏で動き、評判が変化します。',
      ar: 'كل قرار يؤثر فوراً في المال والإيجار والطاقة ومقياس توازن العالم، بينما تتحرك الشخصيات الأخرى في الكواليس.'
    }
  },
  {
    step: 3,
    title: {
      fr: '3/4 · Épreuves métier, Hôpital, Prison & Vie privée',
      en: '3/4 · Field Trials, Hospital, Prison & Private Life',
      es: '3/4 · Pruebas de oficio, Hospital, Prisión y Vida privada',
      de: '3/4 · Berufsprüfungen, Krankenhaus, Gefängnis & Privatleben',
      it: '3/4 · Prove di mestiere, Ospedale, Carcere e Vita privata',
      pt: '3/4 · Provas de profissão, Hospital, Prisão e Vida privada',
      ja: '3/4 · 職業試験・病院・刑務所・私生活',
      ar: '3/4 · اختبارات المهنة والمستشفى والسجن والحياة الخاصة'
    },
    body: {
      fr: "Déclenchez des épreuves métier chronométrées en 3 décisions rapides : plus votre énergie est basse, plus la pression monte. Un échec peut vous mener à l'Hôpital ou dans un chapitre Prison jouable à 4 issues, sans simple Game Over.",
      en: 'Launch timed 3-decision field trials: lower energy increases pressure. Failure can send you to the Hospital or a playable Prison chapter with 4 ways out instead of a flat Game Over.',
      es: 'Lanza pruebas cronometradas de 3 decisiones: menos energía implica más presión. Un fallo puede llevarte al Hospital o a una Prisión jugable con 4 salidas.',
      de: 'Starte zeitbegrenzte Berufsprüfungen in 3 Schritten: weniger Energie erhöht den Druck. Ein Fehlschlag führt ins Krankenhaus oder in ein spielbares Gefängniskapitel mit 4 Auswegen.',
      it: 'Avvia prove a tempo in 3 scelte: meno energia significa più pressione. Un fallimento può portarti in Ospedale o in un capitolo Carcere giocabile con 4 vie d’uscita.',
      pt: 'Inicie provas cronometradas de 3 decisões: menos energia aumenta a pressão. Uma falha pode levá-lo ao Hospital ou à Prisão jogável com 4 saídas.',
      ja: '制限時間付きの3段階職業試験に挑戦できます。エネルギーが低いほど難易度が上がり、失敗すると病院や4通りの脱出路がある刑務所編へ進みます。',
      ar: 'خض اختبارات مهنية مؤقّتة من 3 قرارات؛ الفشل قد يقودك إلى المستشفى أو فصل سجن قابل للعب بـ 4 مخارج.'
    }
  },
  {
    step: 4,
    title: {
      fr: '4/4 · Carte du Monde, Familles, Mode Film & 7 Langues',
      en: '4/4 · World Map, Families, Film Mode & 7 Languages',
      es: '4/4 · Mapa Mundial, Familias, Modo Cine y 7 Idiomas',
      de: '4/4 · Weltkarte, Familien, Filmmodus & 7 Sprachen',
      it: '4/4 · Mappa del Mondo, Famiglie, Modalità Film e 7 Lingue',
      pt: '4/4 · Mapa Mundial, Famílias, Modo Filme e 7 Idiomas',
      ja: '4/4 · 世界地図・ファミリー・映画モード・7言語',
      ar: '4/4 · خريطة العالم والعائلات ووضع الفيلم و7 لغات'
    },
    body: {
      fr: "Explorez la Carte du Monde satellite (Marseille, Corse, Naples, Mer Rouge, Tokyo, USA, Mexique, Hong Kong, Europe de l'Est, Interpol), consultez le Dossier des Familles, activez le Mode Film pour regarder la saison en continu, et changez de langue en direct (FR, EN, ES, DE, IT, PT, JA).",
      en: 'Explore the tactical World Map (Marseille, Corsica, Naples, Red Sea, Tokyo, USA, Mexico, Hong Kong, Eastern Europe, Interpol), track relationships in the Families Dossier, turn on Film Mode for hands-free viewing, and switch live across 7 languages (FR, EN, ES, DE, IT, PT, JA).',
      es: 'Explora el Mapa Mundial táctico, consulta el Dossier de Familias, activa el Modo Cine automático y cambia entre 7 idiomas en directo (FR, EN, ES, DE, IT, PT, JA).',
      de: 'Erkunde die taktische Weltkarte, verfolge Beziehungen im Familiendossier, aktiviere den Filmmodus für automatisches Abspielen und wechsle live zwischen 7 Sprachen (FR, EN, ES, DE, IT, PT, JA).',
      it: 'Esplora la Mappa del Mondo tattica, consulta il Dossier Famiglie, attiva la Modalità Film automatica e cambia lingua dal vivo tra 7 lingue (FR, EN, ES, DE, IT, PT, JA).',
      pt: 'Explore o Mapa Mundial tático, acompanhe o Dossiê das Famílias, ative o Modo Filme automático e alterne ao vivo entre 7 idiomas (FR, EN, ES, DE, IT, PT, JA).',
      ja: '戦術世界地図で世界各国のエピソードを巡り、ファミリーファイルで関係を確認。映画モードで自動再生し、7言語（FR, EN, ES, DE, IT, PT, JA）をリアルタイム切替できます。',
      ar: 'استكشف خريطة العالم التكتيكية وملف العائلات وشغّل وضع الفيلم التلقائي وبدّل بين اللغات السبع مباشرة.'
    }
  }
];

let helpSpeaking = false;

export function stopHelpSpeech() {
  helpSpeaking = false;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function renderHelpModalContent({ bodyEl, stepIndex, lang, onChangeStep }) {
  const safeIdx = Math.max(0, Math.min(HELP_STEPS.length - 1, stepIndex));
  const current = HELP_STEPS[safeIdx];
  const titleText = pickText(current.title, lang);
  const bodyText = pickText(current.body, lang);

  bodyEl.innerHTML = `
    <div class="help-progress-row" role="tablist" aria-label="Tutorial steps">
      ${HELP_STEPS.map(
        (s, i) => `
        <button type="button" class="help-step-pill ${i === safeIdx ? 'active' : ''}" data-help-step="${i}">
          ${s.step}/4
        </button>
      `
      ).join('')}
    </div>

    <div class="help-step-card">
      <h3 id="help-step-heading">${titleText}</h3>
      <p id="help-step-body">${bodyText}</p>
    </div>

    <!-- Print-only full 4-step summary -->
    <div class="help-print-all">
      ${HELP_STEPS.map(
        (s) => `
        <div class="help-print-item">
          <h4>${pickText(s.title, lang)}</h4>
          <p>${pickText(s.body, lang)}</p>
        </div>
      `
      ).join('')}
    </div>

    <div class="help-actions-bar">
      <div class="help-nav-group">
        <button type="button" id="btn-help-prev" class="btn-ghost" ${safeIdx === 0 ? 'disabled' : ''}>${t('helpPrev', lang)}</button>
        <span class="help-counter" id="help-step-counter">${safeIdx + 1} / ${HELP_STEPS.length}</span>
        <button type="button" id="btn-help-next" class="btn-primary" ${safeIdx === HELP_STEPS.length - 1 ? 'disabled' : ''}>${t('helpNext', lang)}</button>
      </div>
      <div class="help-tools-group">
        <button type="button" id="btn-help-speak" class="btn-ghost">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span>${helpSpeaking ? t('helpStopSpeak', lang) : t('helpSpeak', lang)}</span>
        </button>
        <button type="button" id="btn-help-print" class="btn-ghost">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          <span>${t('helpPrint', lang)}</span>
        </button>
      </div>
    </div>
  `;

  bodyEl.querySelectorAll('[data-help-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopHelpSpeech();
      onChangeStep(Number(btn.dataset.helpStep));
    });
  });

  bodyEl.querySelector('#btn-help-prev')?.addEventListener('click', () => {
    stopHelpSpeech();
    if (safeIdx > 0) onChangeStep(safeIdx - 1);
  });

  bodyEl.querySelector('#btn-help-next')?.addEventListener('click', () => {
    stopHelpSpeech();
    if (safeIdx < HELP_STEPS.length - 1) onChangeStep(safeIdx + 1);
  });

  bodyEl.querySelector('#btn-help-speak')?.addEventListener('click', () => {
    if (helpSpeaking) {
      stopHelpSpeech();
      renderHelpModalContent({ bodyEl, stepIndex: safeIdx, lang, onChangeStep });
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(`${titleText}. ${bodyText}`);
      const voice = pickVoiceForLang(lang);
      if (voice) {
        utt.voice = voice;
        utt.lang = voice.lang;
      } else {
        const locMap = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE', it: 'it-IT', pt: 'pt-PT', ja: 'ja-JP', ar: 'ar-SA' };
        utt.lang = locMap[lang] || 'fr-FR';
      }
      helpSpeaking = true;
      utt.onend = () => {
        helpSpeaking = false;
        renderHelpModalContent({ bodyEl, stepIndex: safeIdx, lang, onChangeStep });
      };
      utt.onerror = () => {
        helpSpeaking = false;
        renderHelpModalContent({ bodyEl, stepIndex: safeIdx, lang, onChangeStep });
      };
      window.speechSynthesis.speak(utt);
      renderHelpModalContent({ bodyEl, stepIndex: safeIdx, lang, onChangeStep });
    }
  });

  bodyEl.querySelector('#btn-help-print')?.addEventListener('click', () => {
    window.print();
  });
}
