// Strict Sequential Multilingual Voice Queue (Web Speech API)
// - NEVER cancels an in-progress utterance when queuing the next line.
// - Waits strictly for utterance.onend + 250ms before starting the next line.
// - Calls speechSynthesis.cancel() ONLY on explicit user action (stopSpeech).

const PREFERRED_LOCALES = {
  fr: ['fr-FR', 'fr-CA', 'fr-BE', 'fr-CH'],
  en: ['en-US', 'en-GB', 'en-AU', 'en-CA'],
  es: ['es-ES', 'es-MX', 'es-US', 'es-419'],
  de: ['de-DE', 'de-AT', 'de-CH'],
  it: ['it-IT', 'it-CH'],
  pt: ['pt-PT', 'pt-BR'],
  ja: ['ja-JP'],
  ar: ['ar-SA', 'ar-EG', 'ar-AE', 'ar-MA', 'ar-JO', 'ar-LB']
};

const STORAGE_KEY_SOUND = 'edm_sound_enabled';
const STORAGE_KEY_DUB_MODE = 'edm_dub_mode'; // 'dub' | 'vo'
const QUEUE_PAUSE_MS = 250;

let soundEnabled = localStorage.getItem(STORAGE_KEY_SOUND) !== 'false';
let dubMode = localStorage.getItem(STORAGE_KEY_DUB_MODE) === 'vo' ? 'vo' : 'dub';
let availableVoices = [];
let voicesListeners = [];

// Strict sequential queue state
let speechQueue = [];
let isSpeakingQueue = false;
let queuePauseTimer = null;
let speechWatchdogTimer = null;
let queueGeneration = 0;
let activeUtterance = null; // Prevent GC of active utterance in Chrome
let lastUtteranceEndTs = 0;
let lastUtteranceEvent = null;

function refreshVoices() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    availableVoices = window.speechSynthesis.getVoices() || [];
    window.__edmDetectedVoices = availableVoices.map((v) => ({
      name: v.name,
      lang: v.lang,
      localService: v.localService
    }));
    console.info(
      '[VoiceQueue] Detected voices (' + availableVoices.length + '):',
      availableVoices.map((v) => `${v.name} [${v.lang}]`).join(' | ') || 'NONE'
    );
    voicesListeners.forEach((fn) => fn(availableVoices));
  }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.__edmVoiceEvents = [];
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
  window.speechSynthesis.onvoiceschanged = refreshVoices;
}

export function isVoiceQueueBusy() {
  const synthSpeaking =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    Boolean(window.speechSynthesis.speaking);
  return isSpeakingQueue || Boolean(queuePauseTimer) || speechQueue.length > 0 || synthSpeaking;
}

export function getLastVoiceEndInfo() {
  return { ts: lastUtteranceEndTs, event: lastUtteranceEvent };
}

export function onVoicesReady(callback) {
  voicesListeners.push(callback);
  if (availableVoices.length > 0) callback(availableVoices);
}

export function getDetectedVoices() {
  if (!availableVoices.length) refreshVoices();
  return availableVoices.map((v) => ({ name: v.name, lang: v.lang }));
}

export function unlockSpeechAudio() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.resume();
    if (!availableVoices.length) refreshVoices();
  } catch {
    // Ignore
  }
}

export function isSoundEnabled() {
  return soundEnabled;
}

export function setSoundEnabled(next) {
  soundEnabled = Boolean(next);
  localStorage.setItem(STORAGE_KEY_SOUND, String(soundEnabled));
  if (!soundEnabled) {
    stopSpeech();
  }
  return soundEnabled;
}

export function getDubMode() {
  return dubMode;
}

export function setDubMode(nextMode) {
  dubMode = nextMode === 'vo' ? 'vo' : 'dub';
  localStorage.setItem(STORAGE_KEY_DUB_MODE, dubMode);
  if (dubMode === 'vo') {
    stopSpeech();
  }
  return dubMode;
}

/**
 * Explicitly stops speech and clears the queue.
 * ONLY call on voluntary user actions (choice click, language switch, sound OFF, replay, leaving scene).
 */
export function stopSpeech() {
  queueGeneration += 1;
  speechQueue = [];
  isSpeakingQueue = false;
  activeUtterance = null;
  if (queuePauseTimer) {
    clearTimeout(queuePauseTimer);
    queuePauseTimer = null;
  }
  if (speechWatchdogTimer) {
    clearTimeout(speechWatchdogTimer);
    speechWatchdogTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export function pickVoiceForLang(langCode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  if (!availableVoices.length) refreshVoices();
  if (!availableVoices.length) return null;

  const prefix = (langCode || 'fr').toLowerCase();

  // For Arabic, accept ANY voice starting with 'ar' (ar, ar-SA, ar-EG, ar-AE, ar-MA, etc.)
  if (prefix === 'ar') {
    const exactAr = PREFERRED_LOCALES.ar
      .map((loc) =>
        availableVoices.find(
          (v) => v.lang && v.lang.replace('_', '-').toLowerCase() === loc.toLowerCase()
        )
      )
      .find(Boolean);
    if (exactAr) return exactAr;
    return (
      availableVoices.find(
        (v) => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith('ar')
      ) || null
    );
  }

  const preferred = PREFERRED_LOCALES[prefix] || ['fr-FR'];
  for (const loc of preferred) {
    const exact = availableVoices.find(
      (v) => v.lang && v.lang.replace('_', '-').toLowerCase() === loc.toLowerCase()
    );
    if (exact) return exact;
  }

  return (
    availableVoices.find(
      (v) => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(`${prefix}-`)
    ) ||
    availableVoices.find(
      (v) => v.lang && v.lang.replace('_', '-').toLowerCase() === prefix
    ) ||
    null
  );
}

export function hasVoiceForLang(langCode) {
  return Boolean(pickVoiceForLang(langCode));
}

const CHARACTER_PROFILES = {
  leo: { rate: 0.94, pitch: 0.88 },
  elena: { rate: 0.97, pitch: 1.18 },
  karim: { rate: 1.08, pitch: 1.05 },
  nadia: { rate: 1.04, pitch: 1.12 },
  valenti: { rate: 0.85, pitch: 0.78 },
  clara: { rate: 1.11, pitch: 1.22 },
  salvatore: { rate: 0.81, pitch: 0.72 },
  malik: { rate: 1.17, pitch: 1.09 },
  mother: { rate: 0.87, pitch: 1.15 },
  landlord: { rate: 1.06, pitch: 0.91 }
};

function resolveCharacterProfile(speakerId = '', speakerName = '') {
  if (speakerId && CHARACTER_PROFILES[speakerId]) {
    return CHARACTER_PROFILES[speakerId];
  }
  const s = speakerName.toLowerCase();
  if (s.includes('léo') || s.includes('leo') || s.includes('ليو')) return CHARACTER_PROFILES.leo;
  if (s.includes('elena') || s.includes('إيلينا')) return CHARACTER_PROFILES.elena;
  if (s.includes('karim') || s.includes('كريم')) return CHARACTER_PROFILES.karim;
  if (s.includes('nadia') || s.includes('نادية')) return CHARACTER_PROFILES.nadia;
  if (s.includes('valenti') || s.includes('moretti') || s.includes('فالينتي')) return CHARACTER_PROFILES.valenti;
  if (s.includes('clara') || s.includes('sarah') || s.includes('كلارا')) return CHARACTER_PROFILES.clara;
  if (s.includes('salvatore') || s.includes('سالفاتوري')) return CHARACTER_PROFILES.salvatore;
  if (s.includes('malik') || s.includes('kuro') || s.includes('مالك')) return CHARACTER_PROFILES.malik;
  if (s.includes('mère') || s.includes('mother') || s.includes('madre') || s.includes('الأم')) return CHARACTER_PROFILES.mother;
  if (s.includes('rossi') || s.includes('propriétaire') || s.includes('landlord') || s.includes('المالك')) return CHARACTER_PROFILES.landlord;
  return { rate: 0.96, pitch: 0.95 };
}

// Keep individual chunks short to avoid Chrome's ~15s speechSynthesis cutoff bug
function splitLongLine(text, maxLen = 190) {
  const clean = (text || '').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];
  const sentences = clean.match(/[^.!?؟]+[.!?؟]*/g) || [clean];
  const chunks = [];
  let buf = '';
  for (const s of sentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if ((buf + ' ' + trimmed).trim().length <= maxLen) {
      buf = (buf + ' ' + trimmed).trim();
    } else {
      if (buf) chunks.push(buf);
      buf = trimmed;
    }
  }
  if (buf) chunks.push(buf);
  return chunks;
}

function logVoiceEvent(type, item, extra = {}) {
  const entry = {
    type,
    seqId: item.seqId,
    lang: item.resolvedLang,
    speaker: item.speaker,
    ts: Date.now(),
    ...extra
  };
  if (typeof window !== 'undefined') {
    if (!Array.isArray(window.__edmVoiceEvents)) window.__edmVoiceEvents = [];
    window.__edmVoiceEvents.push(entry);
  }
  console.info(`[VoiceQueue] ${type} #${item.seqId} (${item.resolvedLang})`, item.speaker || '');
}

function processQueue(gen) {
  if (gen !== queueGeneration || !soundEnabled) {
    isSpeakingQueue = false;
    activeUtterance = null;
    return;
  }
  if (!speechQueue.length) {
    isSpeakingQueue = false;
    activeUtterance = null;
    return;
  }

  isSpeakingQueue = true;
  const item = speechQueue.shift();

  const utterance = new SpeechSynthesisUtterance(item.text);
  utterance.lang = item.resolvedLang;
  if (item.voice) utterance.voice = item.voice;

  const profile = resolveCharacterProfile(item.speakerId, item.speaker);
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = 1;

  activeUtterance = utterance;

  utterance.onstart = () => {
    if (gen !== queueGeneration) return;
    logVoiceEvent('onstart', item, { voiceName: item.voice?.name || null });
    item.onStart?.(item);
  };

  let settled = false;
  const handleComplete = (eventName) => {
    if (settled || gen !== queueGeneration) return;
    settled = true;
    if (speechWatchdogTimer) {
      clearTimeout(speechWatchdogTimer);
      speechWatchdogTimer = null;
    }
    logVoiceEvent(eventName, item);
    lastUtteranceEndTs = Date.now();
    lastUtteranceEvent = eventName;
    activeUtterance = null;
    item.onEnd?.(item);
    // Strict sequential handoff: wait 250ms AFTER onend before launching the next line
    queuePauseTimer = setTimeout(() => {
      queuePauseTimer = null;
      processQueue(gen);
    }, QUEUE_PAUSE_MS);
  };

  utterance.onend = () => handleComplete('onend');
  utterance.onerror = (ev) => handleComplete(`onerror:${ev?.error || 'unknown'}`);

  // Generous watchdog guard: never cuts long sentences (min 20s or 120ms/char), cleared immediately on onend
  const maxMs = Math.max(20000, (item.text?.length || 40) * 120);
  if (speechWatchdogTimer) clearTimeout(speechWatchdogTimer);
  speechWatchdogTimer = setTimeout(() => handleComplete('watchdog_timeout'), maxMs);

  try {
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  } catch {
    handleComplete('speak_exception');
  }
}

let seqCounter = 0;

/**
 * Enqueues one or more complete lines into the strict sequential queue WITHOUT cancelling
 * any currently playing utterance.
 */
export function enqueueDialogues(lines, lang = 'fr') {
  if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return { queued: 0, missingVoicePack: false, voiceName: null, voiceLang: null };
  }

  const voice = pickVoiceForLang(lang);
  // If browser voices are loaded and none matches the active language, do NOT read in French
  if (availableVoices.length > 0 && !voice) {
    return { queued: 0, missingVoicePack: true, voiceName: null, voiceLang: null };
  }

  const defaultLoc = lang === 'ar' ? 'ar-SA' : (PREFERRED_LOCALES[lang] && PREFERRED_LOCALES[lang][0]) || 'fr-FR';
  const resolvedLang = voice?.lang || defaultLoc;

  let added = 0;
  for (const line of lines) {
    const chunks = splitLongLine(line.text);
    for (const chunk of chunks) {
      seqCounter += 1;
      speechQueue.push({
        seqId: seqCounter,
        text: chunk,
        speaker: line.speaker || '',
        speakerId: line.speakerId || '',
        lang,
        resolvedLang,
        voice,
        onStart: line.onStart,
        onEnd: line.onEnd
      });
      added += 1;
    }
  }

  if (added > 0 && !isSpeakingQueue && !queuePauseTimer) {
    processQueue(queueGeneration);
  }

  return {
    queued: added,
    missingVoicePack: false,
    voiceName: voice?.name || null,
    voiceLang: resolvedLang
  };
}

/**
 * Convenience helper for single-line scenes (does NOT cancel unless caller called stopSpeech() first).
 */
export function speakDialogue({ text, speaker = '', speakerId = '', lang = 'fr' }) {
  const res = enqueueDialogues([{ text, speaker, speakerId }], lang);
  return {
    spoken: res.queued > 0,
    missingVoicePack: res.missingVoicePack,
    voiceName: res.voiceName,
    voiceLang: res.voiceLang
  };
}
