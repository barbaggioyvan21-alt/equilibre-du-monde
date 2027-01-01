import { getLang, setLang, t, pickText, escapeHtml } from './i18n.js';
import { SLOT_IDS, loadSlot, createNewSave, deleteSlot, saveSlot } from './storage.js';
import { loadEpisode, getIntroSceneForEpisode, canAffordChoice, applyChoice, getActiveSubtitleCue } from './engine.js';
import { renderWorldMap, WORLD_ZONES } from './worldMap.js';
import {
  isSoundEnabled,
  setSoundEnabled,
  unlockSpeechAudio,
  getDubMode,
  setDubMode,
  isVoiceQueueBusy,
  getLastVoiceEndInfo,
  onVoicesReady,
  enqueueDialogues,
  stopSpeech
} from './voice.js';
import { SUPPORTING_ROLES, getNaplesBackdropSvg } from './characters.js';
import { COUNTRY_DOSSIERS, getDynamicFutureText } from './countryDossiers.js';
import {
  HERO_PORTRAIT_CATALOG,
  ORIGINS,
  PROFESSIONS,
  ORIENTATIONS,
  getProfession,
  getPortraitPath,
  resizeImageFileToDataUrl,
  suggestName,
  interpolateText,
  renderAvatarSvg
} from './creator.js';
import { runTimedTrial } from './trials.js';
import { getLifeBackdropSvg, getLifeEventScene, renderDeathSummaryHtml } from './lifeEvents.js';
import {
  setAmbience,
  unlockAmbienceAudio,
  setAmbienceMuted,
  setAmbienceDucked
} from './ambience.js';
import {
  computeReputationNuance,
  getNewspaperEdition,
  renderSeason1StatsHtml,
  renderPreviouslyOnHtml,
  renderTrilogyFinaleHtml
} from './worldPress.js';
import {
  SPEAKER_PORTRAITS,
  renderFamiliesModalContent
} from './familiesDossier.js';
import {
  renderHelpModalContent,
  stopHelpSpeech
} from './helpModal.js';
import { renderChoiceTreeView } from './choiceTree.js';

const state = {
  lang: getLang(),
  activeSlotId: null,
  save: null,
  episode: null,
  previousView: 'menu',
  currentView: 'menu',
  pendingSlotForNewGame: null,
  activeMediaMode: 'none',
  videoOriginalLang: 'fr',
  ccEnabled: localStorage.getItem('edm_cc_enabled') !== 'false',
  filmMode: false,
  filmGeneration: 0,
  filmTimers: [],
  lastTtsQueued: 0,
  sceneRenderGen: 0,
  triggeredCues: new Set(),
  lastSpokenCueIndex: -1,
  dossierModalZoneId: 'ep01-marseille',
  treeEpisodeId: 'ep01-marseille',
  familiesTabId: 'heroes',
  helpStepIndex: 0,
  creatorDraft: {
    camp: 'good',
    profession: 'firefighter',
    gender: 'male',
    origin: 'european',
    portraitPath: './assets/portraits/eu_h.jpg',
    name: 'Léo',
    nameTouched: false,
    orientation: 'both',
    customPhoto: null
  }
};

const els = {
  langSelect: document.getElementById('lang-select'),
  btnHome: document.getElementById('btn-home'),
  btnFilmMode: document.getElementById('btn-film-mode'),
  filmModeLabel: document.getElementById('film-mode-label'),
  btnHelpNav: document.getElementById('btn-help-nav'),
  btnHomeHelp: document.getElementById('btn-home-help'),
  btnHomeTrailer: document.getElementById('btn-home-trailer'),
  trailerModal: document.getElementById('trailer-modal'),
  trailerVideo: document.getElementById('trailer-video'),
  btnTrailerClose: document.getElementById('btn-trailer-close'),
  btnFamiliesNav: document.getElementById('btn-families-nav'),
  btnTreeNav: document.getElementById('btn-tree-nav'),
  btnDossierNav: document.getElementById('btn-dossier-nav'),
  btnWorldMapNav: document.getElementById('btn-worldmap-nav'),
  btnSoundToggle: document.getElementById('btn-sound-toggle'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  soundToggleLabel: document.getElementById('sound-toggle-label'),
  btnReplayVoice: document.getElementById('btn-replay-voice'),
  hudEpisodeBadge: document.getElementById('hud-episode-badge'),
  survivalHud: document.getElementById('survival-hud'),
  hudCampAvatar: document.getElementById('hud-camp-avatar'),
  btnHudImportPhoto: document.getElementById('btn-hud-import-photo'),
  hudPhotoInput: document.getElementById('hud-photo-input'),
  hudCampValue: document.getElementById('hud-camp-value'),
  hudMoneyValue: document.getElementById('hud-money-value'),
  hudBillsValue: document.getElementById('hud-bills-value'),
  hudEnergyValue: document.getElementById('hud-energy-value'),
  hudEnergyBar: document.getElementById('hud-energy-bar'),
  hudBalanceMarker: document.getElementById('hud-balance-marker'),
  hudReputationValue: document.getElementById('hud-reputation-value'),

  viewMenu: document.getElementById('view-menu'),
  viewCamp: document.getElementById('view-camp'),
  viewCinema: document.getElementById('view-cinema'),
  viewWorldMap: document.getElementById('view-worldmap'),
  viewDeath: document.getElementById('view-death'),
  viewNewspaper: document.getElementById('view-newspaper'),
  viewRecap: document.getElementById('view-recap'),
  viewSeasonStats: document.getElementById('view-season-stats'),
  viewTree: document.getElementById('view-tree'),

  cinemaTitleCard: document.getElementById('cinema-title-card'),
  titleCardEyebrow: document.getElementById('title-card-eyebrow'),
  titleCardHeading: document.getElementById('title-card-heading'),
  titleCardSkip: document.getElementById('title-card-skip'),

  slotsGrid: document.getElementById('slots-grid'),
  btnWatchSeason1: document.getElementById('btn-watch-season1'),
  btnPlaySeason2: document.getElementById('btn-play-season2'),
  btnWatchSeason2: document.getElementById('btn-watch-season2'),
  btnPlaySeason3: document.getElementById('btn-play-season3'),
  btnWatchSeason3: document.getElementById('btn-watch-season3'),
  btnFilmContinueSave: document.getElementById('btn-film-continue-save'),
  campSlotLabel: document.getElementById('camp-slot-label'),
  creatorContainer: document.getElementById('creator-container'),
  btnCampBack: document.getElementById('btn-camp-back'),

  sceneVideo: document.getElementById('scene-video'),
  sceneAudio: document.getElementById('scene-audio'),
  sceneImage: document.getElementById('scene-image'),
  sceneCastStage: document.getElementById('scene-cast-stage'),
  castLeft: document.getElementById('cast-left'),
  castLeftImg: document.getElementById('cast-left-img'),
  castLeftName: document.getElementById('cast-left-name'),
  castRight: document.getElementById('cast-right'),
  castRightImg: document.getElementById('cast-right-img'),
  castRightName: document.getElementById('cast-right-name'),
  sceneSvgLayer: document.getElementById('scene-svg-layer'),
  scenePlaceholder: document.getElementById('scene-placeholder'),
  placeholderRef: document.getElementById('placeholder-ref'),
  placeholderTitle: document.getElementById('placeholder-title'),
  sceneLocation: document.getElementById('scene-location'),
  sceneChapter: document.getElementById('scene-chapter'),
  btnCcToggle: document.getElementById('btn-cc-toggle'),
  btnDubToggle: document.getElementById('btn-dub-toggle'),
  btnReplay: document.getElementById('btn-replay'),
  btnMute: document.getElementById('btn-mute'),
  iconMuteOn: document.getElementById('icon-mute-on'),
  iconMuteOff: document.getElementById('icon-mute-off'),
  voicePackNotice: document.getElementById('voice-pack-notice'),
  subtitleBand: document.getElementById('subtitle-band'),
  rivalToast: document.getElementById('rival-toast'),
  rivalToastText: document.getElementById('rival-toast-text'),
  subtitleAvatar: document.getElementById('subtitle-avatar'),
  subtitleSpeaker: document.getElementById('subtitle-speaker'),
  subtitleRoleBadge: document.getElementById('subtitle-role-badge'),
  subtitleText: document.getElementById('subtitle-text'),
  deltaBar: document.getElementById('delta-bar'),
  lifeActionStrip: document.getElementById('life-action-strip'),
  trialOverlay: document.getElementById('trial-overlay'),
  choicesPanel: document.getElementById('choices-panel'),

  mapCanvas: document.getElementById('map-canvas'),
  mapDossier: document.getElementById('map-dossier'),
  worldmapStats: document.getElementById('worldmap-stats'),
  btnMapReturn: document.getElementById('btn-map-return'),

  dossierModal: document.getElementById('country-dossier-modal'),
  dossierModalTitle: document.getElementById('dossier-modal-title'),
  dossierModalCountries: document.getElementById('dossier-modal-countries'),
  dossierModalBody: document.getElementById('dossier-modal-body'),
  btnDossierClose: document.getElementById('btn-dossier-close'),

  familiesModal: document.getElementById('families-modal'),
  familiesModalTitle: document.getElementById('families-modal-title'),
  familiesModalTabs: document.getElementById('families-modal-tabs'),
  familiesModalBody: document.getElementById('families-modal-body'),
  btnFamiliesClose: document.getElementById('btn-families-close'),

  helpModal: document.getElementById('help-modal'),
  helpModalBody: document.getElementById('help-modal-body'),
  btnHelpClose: document.getElementById('btn-help-close'),

  seasonStartModal: document.getElementById('season-start-modal'),
  seasonStartModalActions: document.getElementById('season-start-modal-actions'),
  btnSeasonStartClose: document.getElementById('btn-season-start-close')
};

function isExactDefaultLeoHero(save) {
  if (!save || save.camp !== 'good') return false;
  const p = save.profile || {};
  const name = (p.name || save.protagonist || '').trim().toLowerCase();
  const isDefaultName = name === 'léo' || name === 'leo';
  const isDefaultOrigin = !p.origin || p.origin === 'european';
  const isDefaultGender = !p.gender || p.gender === 'male';
  const hasCustomPhoto = Boolean(p.customPhoto);
  const isDefaultPortrait = !p.portraitPath || p.portraitPath === './assets/portraits/eu_h.jpg';
  return isDefaultName && isDefaultOrigin && isDefaultGender && !hasCustomPhoto && isDefaultPortrait;
}

function isPlayerSpeakerCue(cue, save) {
  if (!cue || !save) return false;
  return Boolean(
    cue.speakerId === save.heroId ||
      (cue.speakerId === 'leo' && save.camp === 'good') ||
      (cue.speakerId === 'karim' && save.camp === 'evil')
  );
}

function resetCreatorDraftForSlot(slotId) {
  const safeSlot = Number(slotId) || 1;
  const defaultEntry =
    HERO_PORTRAIT_CATALOG[((safeSlot - 1) * 2) % HERO_PORTRAIT_CATALOG.length] || HERO_PORTRAIT_CATALOG[0];
  state.creatorDraft = {
    camp: safeSlot % 2 === 0 ? 'evil' : 'good',
    profession: safeSlot % 2 === 0 ? 'operator' : 'firefighter',
    gender: defaultEntry.gender,
    origin: defaultEntry.origin,
    portraitPath: defaultEntry.path,
    name: suggestName(defaultEntry.origin, defaultEntry.gender, ''),
    nameTouched: false,
    orientation: 'both',
    customPhoto: null
  };
}

function shouldUseVideoDubbing() {
  return (
    state.activeMediaMode === 'video' &&
    state.lang !== state.videoOriginalLang &&
    getDubMode() === 'dub'
  );
}

function updateCcUi() {
  if (!els.btnCcToggle) return;
  const isVideo = state.activeMediaMode === 'video';
  els.btnCcToggle.classList.toggle('hidden', !isVideo);
  els.btnCcToggle.setAttribute('aria-pressed', String(state.ccEnabled));
  els.btnCcToggle.classList.toggle('is-off', !state.ccEnabled);
  if (els.subtitleBand) {
    els.subtitleBand.classList.toggle('is-cc-off', isVideo && !state.ccEnabled);
  }
}

function updateDubUi() {
  if (!els.btnDubToggle) return;
  const isVideo = state.activeMediaMode === 'video';
  els.btnDubToggle.classList.toggle('hidden', !isVideo);
  updateCcUi();
  if (!isVideo) return;
  const mode = getDubMode();
  const isVo = mode === 'vo' || state.lang === state.videoOriginalLang;
  els.btnDubToggle.classList.toggle('is-vo', isVo);
  els.btnDubToggle.textContent = isVo ? t('modeVo', state.lang) : t('modeDub', state.lang);
}

function setVoicePackNotice(visible) {
  if (!els.voicePackNotice) return;
  if (!visible) {
    els.voicePackNotice.innerHTML = '';
    els.voicePackNotice.classList.add('hidden');
    return;
  }
  els.voicePackNotice.innerHTML = `
    <span>${t('voicePackMissing', state.lang)}</span>
    <button type="button" class="voice-help-btn" id="btn-voice-pack-help">${t('voicePackHelpBtn', state.lang)}</button>
    <span class="voice-help-detail hidden" id="voice-pack-help-detail">${t('voicePackHelpText', state.lang)}</span>
  `;
  els.voicePackNotice.classList.remove('hidden');
  const helpBtn = els.voicePackNotice.querySelector('#btn-voice-pack-help');
  const detail = els.voicePackNotice.querySelector('#voice-pack-help-detail');
  if (helpBtn && detail) {
    helpBtn.addEventListener('click', () => detail.classList.toggle('hidden'));
  }
}

function resolveAmbienceForState() {
  if (state.currentView === 'menu' || state.currentView === 'camp' || state.currentView === 'worldmap') {
    return 'menu';
  }
  if (state.currentView === 'death') return 'prison';
  if (state.currentView === 'cinema' && state.save) {
    const sid = state.save.sceneId || '';
    if (sid === 'hospital_er') return 'hospital';
    if (sid === 'prison_cell' || sid === 'prison_exit_choice') return 'prison';
    const ep = state.save.episodeId || 'ep01-marseille';
    if (ep === 'crisis-redsea' || ep === 'ep06-mexico') return 'redsea';
    if (ep === 'ep03-tokyo' || ep === 'ep05-usa' || ep === 'ep07-hk' || ep === 'ep08-east') return 'tokyo';
    if (ep === 'ep09-interpol') return 'menu';
    return 'harbor';
  }
  return 'menu';
}

function refreshAmbienceDucking() {
  const mp3Playing = !els.sceneAudio.paused && !els.sceneAudio.ended && Boolean(els.sceneAudio.src);
  const videoTalking =
    state.activeMediaMode === 'video' &&
    !els.sceneVideo.paused &&
    !els.sceneVideo.ended &&
    !els.sceneVideo.muted;
  const ttsTalking = isVoiceQueueBusy();
  setAmbienceDucked(isSoundEnabled() && (mp3Playing || videoTalking || ttsTalking));
}

function updateSoundUi() {
  const on = isSoundEnabled();
  setAmbienceMuted(!on);
  els.btnSoundToggle.setAttribute('aria-pressed', String(on));
  els.btnSoundToggle.classList.toggle('is-muted', !on);
  els.iconSoundOn.classList.toggle('hidden', !on);
  els.iconSoundOff.classList.toggle('hidden', on);
  els.soundToggleLabel.textContent = on ? t('soundOn', state.lang) : t('soundOff', state.lang);

  // If video is being dubbed in another language, ALWAYS keep native video track muted
  const dubbingVideo = shouldUseVideoDubbing();
  els.sceneVideo.muted = dubbingVideo ? true : !on;
  els.sceneVideo.dataset.audioMode = dubbingVideo ? 'dub' : 'vo';
  els.sceneAudio.muted = !on;
  if (els.iconMuteOn && els.iconMuteOff) {
    els.iconMuteOn.classList.toggle('hidden', !on);
    els.iconMuteOff.classList.toggle('hidden', on);
  }
  updateDubUi();
  refreshAmbienceDucking();
}

function stopAllAudio() {
  stopSpeech();
  state.lastSpokenCueIndex = -1;
  state.triggeredCues.clear();
  setVoicePackNotice(false);
  els.sceneVideo.pause();
  els.sceneAudio.pause();
  els.sceneAudio.onloadedmetadata = null;
  els.sceneAudio.onended = null;
}

function resolveActiveScene() {
  if (!state.save) return null;
  const lifeScene = getLifeEventScene(state.save.sceneId, state.save);
  if (lifeScene) return lifeScene;
  return state.episode?.scenes?.[state.save.sceneId] || null;
}

function getActiveCueWithIndex(scene, timeSec = 0, isVideo = false) {
  const cues = scene?.subtitles || [];
  if (!cues.length) return { cue: null, index: -1 };
  if (!isVideo) return { cue: cues[0], index: 0 };
  for (let i = 0; i < cues.length; i++) {
    const start = cues[i].start ?? 0;
    const end = cues[i].end ?? Infinity;
    if (timeSec >= start && timeSec < end) {
      return { cue: cues[i], index: i };
    }
  }
  return { cue: null, index: -1 };
}

async function playTimedCueAudio(cue, index, videoTimeSec) {
  if (!isSoundEnabled() || !cue) return;
  const mp3Url = cue.audioTemplate ? cue.audioTemplate.replace('{lang}', state.lang) : null;
  if (mp3Url && (await checkAssetExists(mp3Url))) {
    stopSpeech();
    setVoicePackNotice(false);
    const windowSec = Math.max(1.5, (cue.end ?? 15) - (cue.start ?? 0) - 0.12);
    els.sceneAudio.pause();
    els.sceneAudio.src = mp3Url;
    els.sceneAudio.muted = !isSoundEnabled();
    els.sceneAudio.currentTime = 0;

    const startPlayback = () => {
      const dur = els.sceneAudio.duration;
      let rate = 1.0;
      if (Number.isFinite(dur) && dur > windowSec) {
        rate = Math.min(1.25, Math.max(1.0, dur / windowSec));
      }
      els.sceneAudio.playbackRate = rate;
      els.sceneVideo.dataset.lastAudioCue = String(index);
      els.sceneVideo.dataset.lastAudioStart = videoTimeSec.toFixed(2);
      els.sceneVideo.dataset.lastAudioRate = rate.toFixed(2);
      console.info(
        `[AudioSync] start cue #${index} at video=${videoTimeSec.toFixed(2)}s rate=${rate.toFixed(2)} dur=${Number.isFinite(dur) ? dur.toFixed(2) : '?'}s (${mp3Url})`
      );
      els.sceneAudio.play().catch(() => {});
    };

    els.sceneAudio.onloadedmetadata = startPlayback;
    els.sceneAudio.onended = () => {
      const endT = els.sceneVideo.currentTime || 0;
      els.sceneVideo.dataset.lastAudioEnd = endT.toFixed(2);
      console.info(`[AudioSync] end cue #${index} at video=${endT.toFixed(2)}s`);
    };
    if (els.sceneAudio.readyState >= 1) {
      startPlayback();
    }
    return;
  }

  // Fallback to browser Web Speech API only if MP3 does not exist
  const res = enqueueDialogues(
    [
      {
        text: interpolateText(pickText(cue.text, state.lang), state.save),
        speaker: interpolateText(pickText(cue.speaker, state.lang), state.save),
        speakerId: cue.speakerId || ''
      }
    ],
    state.lang
  );
  setVoicePackNotice(Boolean(res.missingVoicePack));
  els.sceneVideo.dataset.voiceLang = res.voiceLang || '';
}

function speakSceneSequence(scene) {
  if (!scene || !state.save || state.currentView !== 'cinema') return { queued: 0 };
  const cues = scene.subtitles || [];
  if (!cues.length) return { queued: 0 };
  const lines = cues.map((cue) => ({
    text: interpolateText(pickText(cue.text, state.lang), state.save),
    speaker: interpolateText(pickText(cue.speaker, state.lang), state.save),
    speakerId: cue.speakerId || '',
    onStart: () => {
      if (state.currentView === 'cinema' && state.activeMediaMode !== 'video') {
        renderSubtitleCue(scene, cue, false);
      }
    }
  }));
  const res = enqueueDialogues(lines, state.lang);
  state.lastTtsQueued = res.queued || 0;
  setVoicePackNotice(Boolean(res.missingVoicePack));
  els.sceneVideo.dataset.voiceLang = res.voiceLang || '';
  return res;
}

function speakCurrentScene() {
  if (!state.save || state.currentView !== 'cinema') return { queued: 0 };
  const scene = resolveActiveScene();
  if (!scene) return { queued: 0 };
  return speakSceneSequence(scene);
}

function replayCurrentAudio() {
  if (state.currentView !== 'cinema') return;
  stopSpeech();
  els.sceneAudio.pause();
  state.lastSpokenCueIndex = -1;
  state.triggeredCues.clear();
  if (state.activeMediaMode === 'video') {
    const dubbing = shouldUseVideoDubbing();
    els.sceneVideo.muted = dubbing ? true : !isSoundEnabled();
    els.sceneVideo.currentTime = 0;
    const scene = resolveActiveScene();
    renderSubtitle(scene, 0, true);
    els.sceneVideo.play().catch(() => {});
    if (!dubbing) {
      setVoicePackNotice(false);
    }
  } else if (state.activeMediaMode === 'audio') {
    setVoicePackNotice(false);
    els.sceneAudio.muted = !isSoundEnabled();
    els.sceneAudio.currentTime = 0;
    els.sceneAudio.play().catch(() => {});
  } else {
    speakCurrentScene();
  }
}

function cancelFilmTimers() {
  state.filmGeneration += 1;
  for (const id of state.filmTimers) {
    clearTimeout(id);
    clearInterval(id);
  }
  state.filmTimers = [];
  els.choicesPanel?.querySelectorAll('.film-auto-target').forEach((b) => {
    b.classList.remove('film-auto-target');
    b.querySelector('.film-countdown-pill')?.remove();
  });
}

function updateFilmModeUi() {
  if (!els.btnFilmMode || !els.filmModeLabel) return;
  els.btnFilmMode.setAttribute('aria-pressed', String(state.filmMode));
  els.btnFilmMode.classList.toggle('is-active', state.filmMode);
  els.filmModeLabel.textContent = state.filmMode
    ? t('filmModeOn', state.lang)
    : t('filmModeOff', state.lang);
}

function setFilmMode(next) {
  state.filmMode = Boolean(next);
  updateFilmModeUi();
  if (!state.filmMode) {
    cancelFilmTimers();
  }
}

const FILM_VOICE_SAFETY_PAUSE_MS = 800;

function getSceneDialogueCharCount(scene) {
  const cues = scene?.subtitles || [];
  return cues.reduce((sum, cue) => {
    const txt = interpolateText(pickText(cue.text, state.lang), state.save) || '';
    return sum + txt.length;
  }, 0);
}

function recordFilmVoiceSync(entry) {
  if (typeof window === 'undefined') return;
  if (!Array.isArray(window.__edmFilmVoiceSync)) window.__edmFilmVoiceSync = [];
  window.__edmFilmVoiceSync.push(entry);
  document.getElementById('app')?.setAttribute('data-film-voice-sync', JSON.stringify(window.__edmFilmVoiceSync));
}

function waitForSceneMediaComplete(gen, scene) {
  return new Promise((resolve) => {
    const totalChars = getSceneDialogueCharCount(scene);
    const fallbackMs = Math.max(20000, totalChars * 120);
    let settled = false;
    let fallbackTimer = null;
    let pollTimer = null;
    let safetyTimer = null;

    const cleanup = () => {
      if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
      if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
      if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
    };

    const resolveNow = (ok, info = {}) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({ ok: ok && gen === state.filmGeneration, ...info });
    };

    const finishAfterSafetyPause = (reason, voiceEndedAt = Date.now()) => {
      if (settled) return;
      cleanup();
      if (gen !== state.filmGeneration) {
        resolveNow(false);
        return;
      }
      console.info(
        `[FilmVoiceSync] ${reason} scene=${state.save?.sceneId} ep=${state.episode?.id} mode=${state.activeMediaMode} fallbackMs=${fallbackMs}`
      );
      safetyTimer = setTimeout(() => {
        resolveNow(true, { reason, voiceEndedAt, fallbackMs });
      }, FILM_VOICE_SAFETY_PAUSE_MS);
      state.filmTimers.push(safetyTimer);
    };

    const waitAudioElementStrict = () => {
      if (gen !== state.filmGeneration) return resolveNow(false);
      if (!isSoundEnabled() || !els.sceneAudio.src) {
        const silentTimer = setTimeout(() => resolveNow(true, { reason: 'sound_off', voiceEndedAt: Date.now() }), 1800);
        state.filmTimers.push(silentTimer);
        return;
      }
      if (els.sceneAudio.ended) {
        finishAfterSafetyPause('audio_ended', Date.now());
        return;
      }
      const onAudioEnd = () => {
        els.sceneAudio.removeEventListener('ended', onAudioEnd);
        els.sceneAudio.removeEventListener('error', onAudioErr);
        finishAfterSafetyPause('audio_ended', Date.now());
      };
      const onAudioErr = () => {
        els.sceneAudio.removeEventListener('ended', onAudioEnd);
        els.sceneAudio.removeEventListener('error', onAudioErr);
        finishAfterSafetyPause('audio_error', Date.now());
      };
      els.sceneAudio.addEventListener('ended', onAudioEnd, { once: true });
      els.sceneAudio.addEventListener('error', onAudioErr, { once: true });

      if (els.sceneAudio.paused && !els.sceneAudio.ended) {
        els.sceneAudio.play().catch(() => {});
      }

      fallbackTimer = setTimeout(() => {
        els.sceneAudio.removeEventListener('ended', onAudioEnd);
        els.sceneAudio.removeEventListener('error', onAudioErr);
        finishAfterSafetyPause('audio_fallback_timeout', Date.now());
      }, fallbackMs);
      state.filmTimers.push(fallbackTimer);
    };

    if (state.activeMediaMode === 'video') {
      if (els.sceneVideo.ended) {
        if (shouldUseVideoDubbing() && isSoundEnabled()) {
          waitAudioElementStrict();
        } else {
          finishAfterSafetyPause('video_ended', Date.now());
        }
        return;
      }
      let vidFinished = false;
      const onVidEnd = () => {
        if (vidFinished) return;
        vidFinished = true;
        els.sceneVideo.removeEventListener('ended', onVidEnd);
        els.sceneVideo.removeEventListener('error', onVidEnd);
        if (shouldUseVideoDubbing() && isSoundEnabled() && !els.sceneAudio.ended && els.sceneAudio.src) {
          waitAudioElementStrict();
        } else {
          finishAfterSafetyPause('video_ended', Date.now());
        }
      };
      els.sceneVideo.addEventListener('ended', onVidEnd, { once: true });
      els.sceneVideo.addEventListener('error', onVidEnd, { once: true });

      if (els.sceneVideo.paused) {
        els.sceneVideo.play().catch(() => {
          els.sceneVideo.muted = true;
          els.sceneVideo.play().catch(() => {});
        });
      }

      fallbackTimer = setTimeout(() => {
        if (gen !== state.filmGeneration || vidFinished) return;
        onVidEnd();
      }, fallbackMs);
      state.filmTimers.push(fallbackTimer);
      return;
    }

    if (state.activeMediaMode === 'audio') {
      waitAudioElementStrict();
      return;
    }

    // TTS mode: wait strictly for utterance.onend AND speechSynthesis.speaking === false + 800ms safety pause
    if (!isSoundEnabled() || state.lastTtsQueued === 0) {
      const silentTimer = setTimeout(
        () => resolveNow(true, { reason: !isSoundEnabled() ? 'sound_off' : 'no_tts_queued', voiceEndedAt: Date.now() }),
        1800
      );
      state.filmTimers.push(silentTimer);
      return;
    }

    fallbackTimer = setTimeout(() => {
      finishAfterSafetyPause('tts_fallback_timeout', Date.now());
    }, fallbackMs);
    state.filmTimers.push(fallbackTimer);

    const startPollTimer = setTimeout(() => {
      if (gen !== state.filmGeneration || settled) return;
      const checkDone = () => {
        if (gen !== state.filmGeneration || settled) {
          cleanup();
          return;
        }
        const synthSpeaking =
          typeof window !== 'undefined' &&
          'speechSynthesis' in window &&
          Boolean(window.speechSynthesis.speaking);
        if (!isVoiceQueueBusy() && !synthSpeaking) {
          const endInfo = getLastVoiceEndInfo();
          finishAfterSafetyPause(endInfo.event || 'onend', endInfo.ts || Date.now());
        }
      };
      checkDone();
      if (!settled) {
        pollTimer = setInterval(checkDone, 120);
        state.filmTimers.push(pollTimer);
      }
    }, 300);
    state.filmTimers.push(startPollTimer);
  });
}

const CREATOR_TEST_MODE = true; // Débloqué en Mode Créateur/Test, prêt pour un futur paiement

function isSeason2Unlocked(save) {
  if (CREATOR_TEST_MODE) return true;
  return Boolean(save?.flags?.season2Purchased || localStorage.getItem('edm_season2_unlocked') === 'true');
}

const SEASON1_EPISODES = [
  'ep01-marseille',
  'ep02-naples',
  'crisis-redsea',
  'ep03-tokyo'
];

const SEASON2_EPISODES = [
  'ep02-corse',
  'ep05-usa',
  'ep06-mexico',
  'ep07-hk',
  'ep08-east',
  'ep09-interpol'
];

const SEASON3_EPISODES = [
  'ep10-backlash',
  'ep11-obsidian',
  'ep12-newworld'
];

const FULL_SERIES_ORDER = [...SEASON1_EPISODES, ...SEASON2_EPISODES, ...SEASON3_EPISODES];

function getEpisodeTitleCardLabel(episodeId, episode, lang) {
  const s1Idx = SEASON1_EPISODES.indexOf(episodeId);
  const s2Idx = SEASON2_EPISODES.indexOf(episodeId);
  const s3Idx = SEASON3_EPISODES.indexOf(episodeId);
  const seasonNum = s1Idx !== -1 ? 1 : s2Idx !== -1 ? 2 : 3;
  const epNum = s1Idx !== -1 ? s1Idx + 1 : s2Idx !== -1 ? s2Idx + 1 : Math.max(1, s3Idx + 1);
  return {
    eyebrow: `${t('seasonWord', lang)} ${seasonNum} · ${t('episodeWord', lang)} ${epNum}`,
    heading: pickText(episode?.title, lang) || episodeId
  };
}

function showCinemaTitleCard(episodeId, episode) {
  if (!els.cinemaTitleCard) return Promise.resolve();
  return new Promise((resolve) => {
    const { eyebrow, heading } = getEpisodeTitleCardLabel(episodeId, episode, state.lang);
    els.titleCardEyebrow.textContent = eyebrow;
    els.titleCardHeading.textContent = heading;
    if (els.titleCardSkip) els.titleCardSkip.textContent = t('titleCardSkip', state.lang);
    els.cinemaTitleCard.classList.remove('hidden');

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      els.cinemaTitleCard.removeEventListener('click', finish);
      els.cinemaTitleCard.classList.add('hidden');
      resolve();
    };
    const timer = setTimeout(finish, 2000);
    els.cinemaTitleCard.addEventListener('click', finish, { once: true });
  });
}

function getNextSeasonEpisodeId(currentEpisodeId) {
  const idx = FULL_SERIES_ORDER.indexOf(currentEpisodeId);
  if (idx === -1) return FULL_SERIES_ORDER[0];
  return idx + 1 < FULL_SERIES_ORDER.length ? FULL_SERIES_ORDER[idx + 1] : null;
}

function scheduleFilmModeOnWorldMap(nextEpId) {
  cancelFilmTimers();
  if (!state.filmMode || state.currentView !== 'worldmap') return;

  if (!nextEpId) {
    // Season 1 complete! Show clean completion state and stop Film Mode gracefully
    setFilmMode(false);
    return;
  }

  const gen = state.filmGeneration;
  const launchBtn = els.mapDossier.querySelector('#btn-launch-zone');
  if (!launchBtn || launchBtn.disabled) return;

  launchBtn.classList.add('film-auto-target');
  const origLabel = launchBtn.textContent;
  launchBtn.textContent = `${origLabel} · ${t('filmAutoBadge', state.lang)} 2s`;

  const t1 = setTimeout(() => {
    if (gen !== state.filmGeneration || !state.filmMode) return;
    launchBtn.textContent = `${origLabel} · ${t('filmAutoBadge', state.lang)} 1s`;
  }, 1000);

  const t2 = setTimeout(() => {
    if (gen !== state.filmGeneration || !state.filmMode) return;
    launchBtn.dataset.filmAutoClick = '1';
    launchBtn.click();
  }, 2000);

  state.filmTimers.push(t1, t2);
}

function pickCoherentChoiceButton(scene) {
  const buttons = Array.from(els.choicesPanel.querySelectorAll('.choice-btn:not(:disabled)'));
  if (!buttons.length) return null;
  if (scene.isEnding) {
    if (scene.isSeasonFinale) {
      const statsBtn = buttons.find((b) => b.dataset.endingAction === 'stats');
      return statsBtn || buttons[0];
    }
    // In Film Mode, route through the World Map so the spectator sees Marseille -> Naples -> Red Sea -> Tokyo -> Corse -> ... -> Interpol on the map
    const mapBtn = buttons.find((b) => b.dataset.endingAction === 'map');
    return mapBtn || buttons[0];
  }

  const isGood = state.save?.camp === 'good';
  const choices = scene.choices || [];
  let bestBtn = buttons[0];
  let bestScore = -Infinity;

  buttons.forEach((btn) => {
    const idx = Number(btn.dataset.choiceIndex);
    const ch = choices[idx];
    if (!ch) return;
    const eff = ch.effects || {};
    let score = 0;
    if (eff.payBills) score += 25;
    if (typeof eff.worldBalance === 'number') {
      score += isGood ? eff.worldBalance * 3 : -eff.worldBalance * 3;
    }
    if (typeof eff.money === 'number') {
      score += isGood ? eff.money * 0.02 : eff.money * 0.05;
    }
    if (score > bestScore) {
      bestScore = score;
      bestBtn = btn;
    }
  });

  return bestBtn;
}

async function scheduleFilmModeForCurrentScene() {
  cancelFilmTimers();
  if (!state.filmMode || state.currentView !== 'cinema') return;
  const scene = resolveActiveScene();
  if (!scene) return;

  const gen = state.filmGeneration;
  const mediaDone = await waitForSceneMediaComplete(gen, scene);
  if (!mediaDone?.ok || !state.filmMode || state.currentView !== 'cinema') return;

  const targetBtn = pickCoherentChoiceButton(scene);
  if (!targetBtn) return;

  const countdownStartedAt = Date.now();
  const voiceEndedAt = mediaDone.voiceEndedAt || countdownStartedAt;

  targetBtn.classList.add('film-auto-target');
  const pill = document.createElement('span');
  pill.className = 'film-countdown-pill';
  pill.textContent = `${t('filmAutoBadge', state.lang)} · 2s`;
  targetBtn.querySelector('.choice-top-row')?.appendChild(pill);

  const t1 = setTimeout(() => {
    if (gen !== state.filmGeneration || !state.filmMode) return;
    pill.textContent = `${t('filmAutoBadge', state.lang)} · 1s`;
  }, 1000);

  const t2 = setTimeout(() => {
    if (gen !== state.filmGeneration || !state.filmMode) return;
    const autoClickedAt = Date.now();
    const syncEntry = {
      episodeId: state.episode?.id || '',
      sceneId: state.save?.sceneId || '',
      mode: state.activeMediaMode,
      reason: mediaDone.reason || 'unknown',
      voiceEndedAt,
      countdownStartedAt,
      autoClickedAt,
      pauseAfterVoiceMs: countdownStartedAt - voiceEndedAt,
      totalAfterVoiceMs: autoClickedAt - voiceEndedAt,
      voiceFinishedBeforeClick: voiceEndedAt <= countdownStartedAt && countdownStartedAt < autoClickedAt
    };
    recordFilmVoiceSync(syncEntry);
    console.info('[FilmVoiceSync] auto_click', JSON.stringify(syncEntry));
    if (scene.isEnding && scene.isSeasonFinale && scene.seasonNumber === 3) {
      setFilmMode(false);
    }
    targetBtn.dataset.filmAutoClick = '1';
    targetBtn.click();
  }, 2000);

  state.filmTimers.push(t1, t2);
}

function applyStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    node.textContent = t(key, state.lang);
  });
  document.title = `${t('gameTitle', state.lang)} — ${t('docTitleSuffix', state.lang)}`;
  if (els.btnHudImportPhoto) {
    const label = t('importPhoto', state.lang);
    els.btnHudImportPhoto.title = label;
    els.btnHudImportPhoto.setAttribute('aria-label', label);
  }
  updateSoundUi();
  updateFilmModeUi();
}

function showView(viewName) {
  if (state.currentView !== viewName) {
    state.previousView = state.currentView;
    state.currentView = viewName;
  }
  els.viewMenu.classList.toggle('hidden', viewName !== 'menu');
  els.viewCamp.classList.toggle('hidden', viewName !== 'camp');
  els.viewCinema.classList.toggle('hidden', viewName !== 'cinema');
  els.viewWorldMap.classList.toggle('hidden', viewName !== 'worldmap');
  els.viewDeath.classList.toggle('hidden', viewName !== 'death');
  els.viewNewspaper.classList.toggle('hidden', viewName !== 'newspaper');
  els.viewRecap?.classList.toggle('hidden', viewName !== 'recap');
  els.viewSeasonStats.classList.toggle('hidden', viewName !== 'season-stats');
  els.viewTree?.classList.toggle('hidden', viewName !== 'tree');

  const inSession = Boolean(
    state.save &&
      (viewName === 'cinema' ||
        viewName === 'worldmap' ||
        viewName === 'newspaper' ||
        viewName === 'recap' ||
        viewName === 'season-stats' ||
        viewName === 'tree')
  );
  els.survivalHud.classList.toggle('hidden', !inSession);
  els.hudEpisodeBadge.classList.toggle('hidden', !inSession);
  els.btnTreeNav?.classList.toggle('hidden', !inSession || viewName === 'tree');
  els.btnDossierNav.classList.toggle('hidden', !inSession);
  els.btnWorldMapNav.classList.toggle('hidden', !inSession || viewName === 'worldmap');
  els.btnReplayVoice.classList.toggle('hidden', viewName !== 'cinema');

  if (viewName !== 'cinema') {
    stopAllAudio();
    cancelFilmTimers();
    els.trialOverlay.classList.add('hidden');
  }
  setAmbience(resolveAmbienceForState());
  refreshAmbienceDucking();
}

function renderCharacterCreator() {
  const d = state.creatorDraft;
  const profList = PROFESSIONS[d.camp] || PROFESSIONS.good;
  if (!profList.some((p) => p.id === d.profession)) {
    d.profession = profList[0].id;
  }
  const activePortrait = getPortraitPath(d.origin, d.gender, d.customPhoto, d.portraitPath);
  const selectedEntry = HERO_PORTRAIT_CATALOG.find((item) => item.path === activePortrait);

  els.creatorContainer.innerHTML = `
    <div class="creator-grid">
      <div class="creator-preview-panel">
        <div class="creator-avatar-frame">${renderAvatarSvg({ ...d, portraitPath: activePortrait })}</div>
        <div class="creator-preview-meta">
          <span class="camp-badge ${d.camp === 'good' ? 'badge-good' : 'badge-evil'}">${escapeHtml(t(d.camp === 'good' ? 'campGoodLabel' : 'campEvilLabel', state.lang))}</span>
          <strong>${escapeHtml(d.name || '—')}</strong>
          <span class="muted-small">${escapeHtml(selectedEntry ? pickText(selectedEntry.label, state.lang) : '')} · ${escapeHtml(pickText(getProfession(d.camp, d.profession).label, state.lang))}</span>
        </div>
        <div class="creator-photo-actions">
          <button type="button" id="btn-creator-import-photo" class="btn-ghost">${t('importPhoto', state.lang)}</button>
          <button type="button" id="btn-creator-reset-photo" class="btn-ghost">${t('resetPhoto', state.lang)}</button>
          <input id="creator-photo-input" type="file" accept="image/*" class="hidden" />
        </div>
      </div>

      <form id="creator-form" class="creator-form" novalidate>
        <!-- Visual Face & Nationality Picker (14 distinct portraits, 0 duplicate) -->
        <div class="creator-field">
          <label>${escapeHtml(t('creatorFacePicker', state.lang))}</label>
          <div class="face-picker-grid" id="face-picker-grid">
            ${HERO_PORTRAIT_CATALOG.map((item) => {
              const isSelected = !d.customPhoto && activePortrait === item.path;
              return `
                <button
                  type="button"
                  class="face-card ${isSelected ? 'is-selected' : ''}"
                  data-face-path="${escapeHtml(item.path)}"
                  data-face-origin="${escapeHtml(item.origin)}"
                  data-face-gender="${escapeHtml(item.gender)}"
                  aria-pressed="${isSelected}"
                >
                  <img class="face-card-img" src="${escapeHtml(item.path)}" alt="${escapeHtml(pickText(item.label, state.lang))}" loading="eager" />
                  <span class="face-card-label">${escapeHtml(pickText(item.label, state.lang))}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Free Name + Suggest -->
        <div class="creator-field">
          <label for="cr-name-input">${escapeHtml(t('creatorName', state.lang))}</label>
          <div class="name-input-row">
            <input id="cr-name-input" type="text" maxlength="24" value="${escapeHtml(d.name || '')}" placeholder="Ex. Yvan, Léo, Nadia..." />
            <button type="button" id="btn-suggest-name" class="btn-ghost">${escapeHtml(t('creatorSuggest', state.lang))}</button>
          </div>
        </div>

        <!-- Permanent Camp -->
        <div class="creator-field">
          <label>${t('creatorCamp', state.lang)}</label>
          <div class="pill-toggle-row">
            <button type="button" class="pill-opt ${d.camp === 'good' ? 'active-good' : ''}" data-cr-camp="good">${t('campGoodLabel', state.lang)}</button>
            <button type="button" class="pill-opt ${d.camp === 'evil' ? 'active-evil' : ''}" data-cr-camp="evil">${t('campEvilLabel', state.lang)}</button>
          </div>
        </div>

        <!-- Profession -->
        <div class="creator-field">
          <label>${t('creatorProfession', state.lang)}</label>
          <div class="pill-toggle-row">
            ${profList
              .map(
                (p) => `
              <button type="button" class="pill-opt ${d.profession === p.id ? 'active' : ''}" data-cr-prof="${p.id}">
                ${pickText(p.label, state.lang)}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Orientation -->
        <div class="creator-field">
          <label>${t('creatorOrientation', state.lang)}</label>
          <div class="pill-toggle-row">
            ${ORIENTATIONS.map(
              (ori) => `
              <button type="button" class="pill-opt ${d.orientation === ori.id ? 'active' : ''}" data-cr-ori="${ori.id}">
                ${pickText(ori.label, state.lang)}
              </button>
            `
            ).join('')}
          </div>
        </div>

        <button type="submit" id="btn-creator-start" class="btn-primary ${d.camp === 'good' ? 'btn-good' : 'btn-evil'} creator-submit-btn">
          ${t('creatorStart', state.lang)}
        </button>
      </form>
    </div>
  `;

  els.creatorContainer.querySelectorAll('[data-face-path]').forEach((b) =>
    b.addEventListener('click', () => {
      d.customPhoto = null;
      d.portraitPath = b.dataset.facePath;
      d.origin = b.dataset.faceOrigin;
      d.gender = b.dataset.faceGender;
      if (!d.nameTouched || !d.name.trim()) {
        d.name = suggestName(d.origin, d.gender, '');
      }
      renderCharacterCreator();
    })
  );

  els.creatorContainer.querySelectorAll('[data-cr-camp]').forEach((b) =>
    b.addEventListener('click', () => {
      d.camp = b.dataset.crCamp;
      renderCharacterCreator();
    })
  );
  els.creatorContainer.querySelectorAll('[data-cr-prof]').forEach((b) =>
    b.addEventListener('click', () => {
      d.profession = b.dataset.crProf;
      renderCharacterCreator();
    })
  );
  els.creatorContainer.querySelectorAll('[data-cr-ori]').forEach((b) =>
    b.addEventListener('click', () => {
      d.orientation = b.dataset.crOri;
      renderCharacterCreator();
    })
  );

  const nameInput = els.creatorContainer.querySelector('#cr-name-input');
  const previewNameEl = els.creatorContainer.querySelector('.creator-preview-meta strong');
  nameInput.addEventListener('input', () => {
    d.name = nameInput.value;
    d.nameTouched = Boolean(nameInput.value.trim());
    if (previewNameEl) previewNameEl.textContent = d.name.trim() || '—';
  });

  els.creatorContainer.querySelector('#btn-suggest-name').addEventListener('click', () => {
    d.name = suggestName(d.origin, d.gender, d.name);
    d.nameTouched = false;
    renderCharacterCreator();
  });

  const creatorPhotoInput = els.creatorContainer.querySelector('#creator-photo-input');
  els.creatorContainer.querySelector('#btn-creator-import-photo')?.addEventListener('click', () => {
    creatorPhotoInput?.click();
  });
  els.creatorContainer.querySelector('#btn-creator-reset-photo')?.addEventListener('click', () => {
    d.customPhoto = null;
    if (creatorPhotoInput) creatorPhotoInput.value = '';
    const slotId = state.pendingSlotForNewGame;
    if (slotId) {
      const existing = loadSlot(slotId);
      if (existing?.profile?.customPhoto) {
        existing.profile.customPhoto = null;
        saveSlot(slotId, existing);
      }
    }
    renderCharacterCreator();
  });
  creatorPhotoInput?.addEventListener('change', async () => {
    const file = creatorPhotoInput.files?.[0];
    if (!file) return;
    try {
      d.customPhoto = await resizeImageFileToDataUrl(file, 256);
      renderCharacterCreator();
    } catch {
      // Ignore invalid image files
    }
  });

  els.creatorContainer.querySelector('#creator-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const slotId = state.pendingSlotForNewGame || 1;
    const latestName = (nameInput?.value || d.name || '').trim();
    const catalogPortrait = getPortraitPath(d.origin, d.gender, null, null);
    const chosenName = latestName || suggestName(d.origin, d.gender, '');
    const chosenPhoto = d.customPhoto || null;
    createNewSave(slotId, {
      ...d,
      name: chosenName,
      customPhoto: chosenPhoto,
      portraitPath: catalogPortrait
    });
    // Clear draft photo immediately so it can never leak into a subsequent new game
    d.customPhoto = null;
    d.portraitPath = catalogPortrait;
    await openSlot(slotId);
  });
}

function renderSlots() {
  els.slotsGrid.innerHTML = '';
  const hasAnySave = SLOT_IDS.some((id) => Boolean(loadSlot(id)));
  if (els.btnFilmContinueSave) {
    els.btnFilmContinueSave.classList.toggle('hidden', !hasAnySave);
  }
  SLOT_IDS.forEach((slotId) => {
    const saved = loadSlot(slotId);
    const card = document.createElement('article');
    card.className = `slot-card ${saved ? `camp-${saved.camp}` : ''}`;

    if (!saved) {
      card.innerHTML = `
        <div class="slot-header">
          <h3 class="slot-title">${t('slotLabel', state.lang)} ${slotId}</h3>
          <span class="scene-pill muted">${t('emptySlot', state.lang)}</span>
        </div>
        <div class="slot-meta">
          <p style="margin:0">${t('emptySlotDesc', state.lang)}</p>
        </div>
        <div class="slot-actions">
          <button class="btn-primary" data-new-slot="${slotId}" type="button">${t('newGame', state.lang)}</button>
        </div>
      `;
    } else {
      const pName = saved.profile?.name || saved.protagonist || t('heroFallback', state.lang);
      const portraitSrc = getPortraitPath(
        saved.profile?.origin,
        saved.profile?.gender,
        saved.profile?.customPhoto,
        saved.profile?.portraitPath
      );
      const campBadge =
        saved.camp === 'good'
          ? `<span class="camp-badge badge-good">${escapeHtml(t('campGoodLabel', state.lang))} · ${escapeHtml(pName)}</span>`
          : `<span class="camp-badge badge-evil">${escapeHtml(t('campEvilLabel', state.lang))} · ${escapeHtml(pName)}</span>`;
      const billsText = saved.billsPaid ? t('billsPaid', state.lang) : `${saved.billsDue} €`;
      const epLabelMap = {
        'ep01-marseille': `S1 · ${t('ep1Short', state.lang)}`,
        'ep02-naples': `S1 · ${t('ep2Short', state.lang)}`,
        'crisis-redsea': 'S1 · Mer Rouge',
        'ep03-tokyo': 'S1 · Tokyo',
        'ep02-corse': 'S2 · Corse',
        'ep05-usa': 'S2 · USA · NY & Miami',
        'ep06-mexico': 'S2 · Mexique',
        'ep07-hk': 'S2 · Hong Kong & Macao',
        'ep08-east': 'S2 · Europe de l’Est',
        'ep09-interpol': 'S2 · Interpol',
        'ep10-backlash': 'S3 · Retour de Flamme',
        'ep11-obsidian': 'S3 · Sommet d’Obsidienne',
        'ep12-newworld': 'S3 · Nouveau Monde'
      };
      const epNum = epLabelMap[saved.episodeId] || t('ep1Short', state.lang);
      card.innerHTML = `
        <div class="slot-header">
          <div class="slot-title-group">
            <img class="slot-avatar" src="${escapeHtml(portraitSrc)}" alt="${escapeHtml(pName)}" />
            <h3 class="slot-title">${escapeHtml(t('slotLabel', state.lang))} ${slotId}</h3>
          </div>
          ${campBadge}
        </div>
        <div class="slot-meta">
          <div><strong>${escapeHtml(epNum)}</strong> · ${escapeHtml(t('hudBalance', state.lang))}: <strong>${saved.worldBalance}%</strong></div>
          <div>${escapeHtml(t('hudMoney', state.lang))}: <strong>${saved.money} €</strong> · ${escapeHtml(t('hudBills', state.lang))}: <strong>${escapeHtml(billsText)}</strong> · ${saved.energy}%</div>
        </div>
        <div class="slot-actions">
          <button class="btn-primary ${saved.camp === 'good' ? 'btn-good' : 'btn-evil'}" data-load-slot="${slotId}" type="button">${escapeHtml(t('continueGame', state.lang))}</button>
          <button class="btn-danger" data-delete-slot="${slotId}" type="button">${escapeHtml(t('deleteSave', state.lang))}</button>
        </div>
      `;
    }

    els.slotsGrid.appendChild(card);
  });

  els.slotsGrid.querySelectorAll('[data-new-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pendingSlotForNewGame = Number(btn.dataset.newSlot);
      resetCreatorDraftForSlot(state.pendingSlotForNewGame);
      els.campSlotLabel.textContent = `${t('slotLabel', state.lang).toUpperCase()} ${state.pendingSlotForNewGame}`;
      renderCharacterCreator();
      showView('camp');
    });
  });

  els.slotsGrid.querySelectorAll('[data-load-slot]').forEach((btn) => {
    btn.addEventListener('click', () => openSlot(Number(btn.dataset.loadSlot)));
  });

  els.slotsGrid.querySelectorAll('[data-delete-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (confirm(t('confirmDelete', state.lang))) {
        deleteSlot(Number(btn.dataset.deleteSlot));
        renderSlots();
      }
    });
  });
}

function updateHud() {
  if (!state.save) return;
  const s = state.save;
  const pName = s.profile?.name || s.protagonist || t('heroFallback', state.lang);
  if (els.hudCampAvatar) {
    els.hudCampAvatar.src = getPortraitPath(
      s.profile?.origin,
      s.profile?.gender,
      s.profile?.customPhoto,
      s.profile?.portraitPath
    );
    els.hudCampAvatar.alt = pName;
    els.hudCampAvatar.classList.remove('hidden');
  }
  els.hudCampValue.textContent = pName;
  els.hudCampValue.title = `${pName} (${t(s.camp === 'good' ? 'campGoodLabel' : 'campEvilLabel', state.lang)})`;
  els.hudMoneyValue.textContent = `${s.money} €`;
  els.hudBillsValue.textContent = s.billsPaid ? t('billsPaid', state.lang) : `${s.billsDue} €`;
  els.hudEnergyValue.textContent = `${s.energy}%`;
  els.hudEnergyBar.style.width = `${s.energy}%`;
  els.hudEnergyBar.classList.toggle('warn', s.energy <= 45 && s.energy > 20);
  els.hudEnergyBar.classList.toggle('danger', s.energy <= 20);
  els.hudBalanceMarker.style.left = `${s.worldBalance}%`;

  if (els.hudReputationValue) {
    const nuance = computeReputationNuance(s);
    els.hudReputationValue.textContent = pickText(nuance.label, state.lang);
    els.hudReputationValue.className = `tone-${nuance.tone}`;
  }

  if (state.episode) {
    els.hudEpisodeBadge.textContent = pickText(state.episode.title, state.lang);
  }
}

const PORTRAIT_ALIASES = {
  'assets/world/portraits/leo_official.jpg': 'assets/portraits/eu_h.jpg'
};

const FEMALE_SPEAKER_IDS = new Set([
  'elena',
  'nadia',
  'nadia_kamel',
  'clara',
  'clara_bellini',
  'vittoria_rocca',
  'helene_orsini',
  'sofia_conti',
  'yuki_sato',
  'elena_vance',
  'carmen_salazar',
  'meilin_zhao',
  'katya_morozova',
  'claire_delacroix',
  'mother',
  'amira',
  'doctor',
  'partner_f'
]);

function normalizePortraitKey(src) {
  if (!src || typeof src !== 'string') return '';
  if (src.startsWith('data:')) return src;
  let cleaned = src.trim().replace(/^https?:\/\/[^/]+\//i, '').replace(/^\.?\//, '').split('?')[0].toLowerCase();
  if (PORTRAIT_ALIASES[cleaned]) {
    cleaned = PORTRAIT_ALIASES[cleaned];
  }
  return cleaned;
}

function inferNpcGender(speakerId, speakerName, save) {
  if (speakerId && FEMALE_SPEAKER_IDS.has(speakerId)) return 'female';
  if (speakerId === 'partner_m') return 'male';
  const cleanName = (speakerName || '').replace(/\s*\([^)]*\)\s*/g, '').trim().toLowerCase();
  if (cleanName) {
    for (const orig of ORIGINS) {
      if (orig.names.female.some((n) => n.toLowerCase() === cleanName)) return 'female';
      if (orig.names.male.some((n) => n.toLowerCase() === cleanName)) return 'male';
    }
  }
  if (save?.profile?.partnerName && cleanName === save.profile.partnerName.toLowerCase()) {
    return save.profile.partnerGender === 'male' ? 'male' : 'female';
  }
  return 'male';
}

function inferPortraitFromOriginName(speakerName) {
  const cleanName = (speakerName || '').replace(/\s*\([^)]*\)\s*/g, '').trim().toLowerCase();
  if (!cleanName) return null;
  for (const orig of ORIGINS) {
    if (orig.names.male.some((n) => n.toLowerCase() === cleanName)) {
      return `./assets/portraits/${orig.code}_h.jpg`;
    }
    if (orig.names.female.some((n) => n.toLowerCase() === cleanName)) {
      return `./assets/portraits/${orig.code}_f.jpg`;
    }
  }
  return null;
}

function resolveDistinctNpcPortrait(candidateSrc, speakerId, speakerName, save) {
  const profile = save?.profile || {};
  const playerPortrait = getPortraitPath(profile.origin, profile.gender, profile.customPhoto, profile.portraitPath);
  const playerCatalogPortrait = getPortraitPath(profile.origin, profile.gender, null, profile.portraitPath);
  const forbiddenKeys = new Set(
    [normalizePortraitKey(playerPortrait), normalizePortraitKey(playerCatalogPortrait)].filter(Boolean)
  );

  // Strict consistency lock: whenever the NPC is Karim, always use his canonical trailer portrait (ma_h.jpg)
  // unless the player chose that exact portrait for themselves
  const cleanSpeakerName = (speakerName || '').replace(/\s*\([^)]*\)\s*/g, '').trim().toLowerCase();
  const isNamedKarim =
    cleanSpeakerName === 'karim' ||
    cleanSpeakerName === 'karim ziani' ||
    cleanSpeakerName === 'كريم';
  if (isNamedKarim) {
    const karimCanonical = './assets/portraits/ma_h.jpg';
    if (!forbiddenKeys.has(normalizePortraitKey(karimCanonical))) {
      return karimCanonical;
    }
  }

  // If this is a generated rival (e.g. Moussa) or Season 3 rival/partner, resolve their distinct portrait
  const isRivalSlot =
    speakerId === 'rival' ||
    (speakerId === 'leo' && save?.camp === 'evil') ||
    (speakerId === 'karim' && save?.camp === 'good');
  let chosen = candidateSrc;
  if (speakerId === 'partner') {
    chosen = profile.partnerGender === 'male' ? './assets/portraits/af_h.jpg' : './assets/portraits/as_f.jpg';
  }
  if (isRivalSlot && speakerName) {
    const originMatched = inferPortraitFromOriginName(speakerName);
    if (originMatched && !forbiddenKeys.has(normalizePortraitKey(originMatched))) {
      chosen = originMatched;
    }
  }

  const chosenKey = normalizePortraitKey(chosen);
  if (chosen && chosenKey && !forbiddenKeys.has(chosenKey)) {
    return chosen;
  }

  // Strict fallback: pick a guaranteed distinct portrait from assets/portraits/ matching NPC gender
  const gender = inferNpcGender(speakerId, speakerName, save);
  const candidates = HERO_PORTRAIT_CATALOG.filter(
    (item) => item.gender === gender && !forbiddenKeys.has(normalizePortraitKey(item.path))
  );
  const pool = candidates.length
    ? candidates
    : HERO_PORTRAIT_CATALOG.filter((item) => !forbiddenKeys.has(normalizePortraitKey(item.path)));

  const seedStr = `${speakerId || ''}|${speakerName || ''}|${save?.slotId || 1}`;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  return (pool[hash % pool.length] || HERO_PORTRAIT_CATALOG[0]).path;
}

function updateSceneCastStage(scene, cue, isVideo) {
  if (!els.sceneCastStage) return;
  if (isVideo || !state.save || !scene) {
    els.sceneCastStage.classList.add('hidden');
    return;
  }

  const profile = state.save.profile || {};
  const heroSrc = getPortraitPath(profile.origin, profile.gender, profile.customPhoto, profile.portraitPath);
  const heroName = profile.name || state.save.protagonist || 'Léo';

  const isPlayerSpeaking = isPlayerSpeakerCue(cue, state.save);
  const isNarrator = !cue || cue.speakerId === 'narrator';

  // Resolve right-side interlocutor portrait
  let rightSrc = null;
  let rightAlt = '';
  let rightSpeakerId = '';
  if (cue && !isPlayerSpeaking && !isNarrator && cue.speakerId && SPEAKER_PORTRAITS[cue.speakerId]) {
    rightSpeakerId = cue.speakerId;
    rightSrc = SPEAKER_PORTRAITS[cue.speakerId];
    rightAlt = els.subtitleSpeaker?.textContent || '';
  } else {
    // Fallback to another character in this scene, or the main rival
    const otherCue = (scene.subtitles || []).find(
      (c) => c.speakerId && c.speakerId !== 'narrator' && SPEAKER_PORTRAITS[c.speakerId] && !isPlayerSpeakerCue(c, state.save)
    );
    if (otherCue) {
      rightSpeakerId = otherCue.speakerId;
      rightSrc = SPEAKER_PORTRAITS[otherCue.speakerId];
      rightAlt = interpolateText(pickText(otherCue.speaker, state.lang), state.save);
    } else {
      rightSpeakerId = state.save.camp === 'good' ? 'karim' : 'leo';
      rightSrc =
        state.save.camp === 'good'
          ? './assets/portraits/ma_h.jpg'
          : './assets/world/portraits/leo_official.jpg';
      rightAlt = profile.rivalName || (state.save.camp === 'good' ? 'Karim' : 'Léo');
    }
  }

  const shortRightName = (rightAlt || '').replace(/\s*\([^)]*\)\s*/g, '').trim() || '—';
  // Strict safeguard: NPC/rival NEVER shares the player's portrait
  rightSrc = resolveDistinctNpcPortrait(rightSrc, rightSpeakerId, shortRightName, state.save);

  els.castLeftImg.src = heroSrc;
  els.castLeftImg.alt = heroName;
  if (els.castLeftName) els.castLeftName.textContent = heroName;
  els.castRightImg.src = rightSrc;
  els.castRightImg.alt = shortRightName;
  if (els.castRightName) els.castRightName.textContent = shortRightName;

  els.castLeft.classList.toggle('is-speaking', isPlayerSpeaking);
  els.castLeft.classList.toggle('is-listening', !isPlayerSpeaking && !isNarrator);
  els.castRight.classList.toggle('is-speaking', !isPlayerSpeaking && !isNarrator);
  els.castRight.classList.toggle('is-listening', isPlayerSpeaking);

  els.sceneCastStage.classList.remove('hidden');
}

function renderSubtitleCue(scene, cue, isVideo = state.activeMediaMode === 'video') {
  const isRtl = state.lang === 'ar';
  if (els.subtitleBand) {
    els.subtitleBand.dir = isRtl ? 'rtl' : 'ltr';
  }
  els.subtitleText.dir = isRtl ? 'rtl' : 'ltr';

  if (!cue) {
    els.subtitleSpeaker.textContent = '';
    els.subtitleRoleBadge.classList.add('hidden');
    if (els.subtitleAvatar) els.subtitleAvatar.classList.add('hidden');
    els.subtitleText.textContent = '';
    if (els.subtitleBand) els.subtitleBand.classList.add('is-empty');
    updateSceneCastStage(scene, null, isVideo);
    return;
  }

  if (els.subtitleBand) {
    els.subtitleBand.classList.remove('is-empty');
    els.subtitleBand.classList.toggle('is-cc-off', isVideo && !state.ccEnabled);
  }
  els.subtitleSpeaker.textContent = interpolateText(pickText(cue.speaker, state.lang), state.save);
  els.subtitleText.textContent = interpolateText(pickText(cue.text, state.lang), state.save);

  if (els.subtitleAvatar) {
    const isPlayerSpeaking = Boolean(state.save?.profile && isPlayerSpeakerCue(cue, state.save));
    const mappedPortrait = cue.speakerId ? SPEAKER_PORTRAITS[cue.speakerId] : null;
    if (isPlayerSpeaking) {
      els.subtitleAvatar.src = getPortraitPath(
        state.save.profile.origin,
        state.save.profile.gender,
        state.save.profile.customPhoto,
        state.save.profile.portraitPath
      );
      els.subtitleAvatar.alt = state.save.profile.name || '';
      els.subtitleAvatar.classList.remove('hidden');
    } else if (mappedPortrait) {
      const safeNpcSrc = resolveDistinctNpcPortrait(
        mappedPortrait,
        cue.speakerId,
        els.subtitleSpeaker.textContent || '',
        state.save
      );
      els.subtitleAvatar.src = safeNpcSrc;
      els.subtitleAvatar.alt = els.subtitleSpeaker.textContent || '';
      els.subtitleAvatar.classList.remove('hidden');
    } else {
      els.subtitleAvatar.classList.add('hidden');
    }
  }

  const roleMeta = cue.speakerId ? SUPPORTING_ROLES[cue.speakerId] : null;
  if (roleMeta) {
    els.subtitleRoleBadge.textContent = pickText(roleMeta.badge, state.lang);
    els.subtitleRoleBadge.className = `role-badge tone-${roleMeta.tone}`;
  } else {
    els.subtitleRoleBadge.classList.add('hidden');
  }

  updateSceneCastStage(scene, cue, isVideo);
}

function renderSubtitle(scene, timeSec = 0, isVideo = state.activeMediaMode === 'video') {
  const cue = getActiveSubtitleCue(scene, timeSec, isVideo);
  renderSubtitleCue(scene, cue, isVideo);
}

async function checkAssetExists(url) {
  if (!url) return false;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.ok;
  } catch {
    return false;
  }
}

function openDeathScreen() {
  stopAllAudio();
  els.viewDeath.innerHTML = renderDeathSummaryHtml(state.save, state.lang);
  showView('death');

  els.viewDeath.querySelector('#btn-death-restart-ep').addEventListener('click', () => {
    state.save.alive = true;
    state.save.energy = 75;
    state.save.returnSceneId = null;
    launchEpisode(state.save.episodeId || 'ep01-marseille');
  });

  els.viewDeath.querySelector('#btn-death-new-game').addEventListener('click', () => {
    if (!confirm(t('confirmDelete', state.lang))) return;
    deleteSlot(state.save.slotId);
    state.save = null;
    renderSlots();
    showView('menu');
  });
}

function triggerLifeEvent(eventSceneId) {
  if (!state.save) return;
  if (!getLifeEventScene(state.save.sceneId, state.save)) {
    state.save.returnSceneId = state.save.sceneId;
  }
  state.save.sceneId = eventSceneId;
  state.save = saveSlot(state.save.slotId, state.save);
  renderScene();
}

function startProfessionTrial() {
  if (!state.save) return;
  stopAllAudio();
  const prof = getProfession(state.save.camp, state.save.profile?.profession);
  els.trialOverlay.classList.remove('hidden');
  els.choicesPanel.classList.add('hidden');
  els.lifeActionStrip.classList.add('hidden');

  runTimedTrial({
    containerEl: els.trialOverlay,
    trialId: prof.trialId,
    save: state.save,
    lang: state.lang,
    isFilmMode: () => state.filmMode,
    onComplete: ({ effects, triggerLifeEvent: lifeEventId }) => {
      els.trialOverlay.classList.add('hidden');
      els.choicesPanel.classList.remove('hidden');
      state.save = applyChoice(state.save, { id: `trial_${prof.trialId}`, effects }, state.episode);
      if (lifeEventId) {
        triggerLifeEvent(lifeEventId);
      } else {
        renderScene();
      }
    }
  });
}

async function launchEpisode(episodeId, { skipTitleCard = false } = {}) {
  if (!state.save || !episodeId) return;
  cancelFilmTimers();
  stopAllAudio();
  try {
    const loadedEpisode = await loadEpisode(episodeId);
    state.episode = loadedEpisode;
    state.save.alive = true;
    state.save.episodeId = episodeId;
    state.save.returnSceneId = null;
    let introScene = getIntroSceneForEpisode(episodeId, state.save);
    if (!loadedEpisode.scenes?.[introScene]) {
      introScene = Object.keys(loadedEpisode.scenes || {})[0] || introScene;
    }
    state.save.sceneId = introScene;
    state.save = saveSlot(state.save.slotId, state.save);
    showView('cinema');
    if (!skipTitleCard) {
      await showCinemaTitleCard(episodeId, loadedEpisode);
    }
    await renderScene();
  } catch (err) {
    console.error('[launchEpisode] Failed to launch episode:', episodeId, err);
  }
}

async function renderScene() {
  if (!state.save || !state.episode) return;
  if (state.save.alive === false) {
    openDeathScreen();
    return;
  }

  const scene = resolveActiveScene();
  if (!scene) return;

  const renderGen = ++state.sceneRenderGen;
  const isLifeEvent = Boolean(getLifeEventScene(state.save.sceneId, state.save));

  cancelFilmTimers();
  stopAllAudio();
  state.activeMediaMode = 'none';
  setAmbience(resolveAmbienceForState());
  els.trialOverlay.classList.add('hidden');
  els.choicesPanel.classList.remove('hidden');

  updateHud();
  els.sceneLocation.textContent = interpolateText(pickText(scene.location, state.lang), state.save);
  els.sceneChapter.textContent = interpolateText(pickText(scene.chapter, state.lang), state.save);
  els.placeholderRef.textContent = scene.media?.referenceTag || '@marseille';
  els.placeholderTitle.textContent = interpolateText(pickText(scene.title, state.lang), state.save);

  if (scene.rivalEvent) {
    els.rivalToastText.textContent = `${t('rivalActivityPrefix', state.lang)} · ${interpolateText(pickText(scene.rivalEvent, state.lang), state.save)}`;
    els.rivalToast.classList.remove('hidden');
  } else {
    els.rivalToast.classList.add('hidden');
  }

  // Render interactive action strip & choices IMMEDIATELY (synchronously) so clicks NEVER wait on async media probes
  if (!scene.isEnding && !isLifeEvent) {
    const prof = getProfession(state.save.camp, state.save.profile?.profession);
    const partnerName = state.save.profile?.partnerName || 'Sofia';
    els.lifeActionStrip.classList.remove('hidden');
    els.lifeActionStrip.innerHTML = `
      <button type="button" class="btn-ghost btn-life-action" id="btn-launch-trial">
        ${escapeHtml(t('launchFieldTrial', state.lang))} · ${escapeHtml(pickText(prof.label, state.lang))}
      </button>
      <button type="button" class="btn-ghost btn-life-action" id="btn-launch-romance">
        ${escapeHtml(t('romanceCheckIn', state.lang))} · ${escapeHtml(partnerName)}
      </button>
    `;
    els.lifeActionStrip.querySelector('#btn-launch-trial').addEventListener('click', () => startProfessionTrial());
    els.lifeActionStrip.querySelector('#btn-launch-romance').addEventListener('click', () => triggerLifeEvent('romance_evening'));
  } else {
    els.lifeActionStrip.classList.add('hidden');
  }

  els.choicesPanel.innerHTML = '';

  if (scene.isEnding) {
    if (scene.isSeasonFinale) {
      const seasonNum =
        scene.seasonNumber ||
        (scene.isTrilogyFinale || state.episode?.id === 'ep12-newworld'
          ? 3
          : state.episode?.id === 'ep09-interpol'
            ? 2
            : 1);
      const statsBtn = document.createElement('button');
      statsBtn.type = 'button';
      statsBtn.className = 'choice-btn';
      statsBtn.dataset.endingAction = 'stats';
      const statsLabelKey =
        seasonNum === 3
          ? 'viewTrilogyFinale'
          : seasonNum === 2
            ? 'viewSeason2Stats'
            : 'viewSeasonStats';
      statsBtn.innerHTML = `
        <div class="choice-top-row"><span class="choice-index">01 · ${seasonNum === 3 ? 'TRILOGIE' : seasonNum === 2 ? 'SAISON 2' : 'SAISON 1'}</span></div>
        <span class="choice-label">${t(statsLabelKey, state.lang)}</span>
      `;
      statsBtn.addEventListener('click', (e) => {
        const autoTriggered = statsBtn.dataset.filmAutoClick === '1';
        if (e.isTrusted && !autoTriggered && state.filmMode) setFilmMode(false);
        cancelFilmTimers();
        stopAllAudio();
        openSeason1Stats(seasonNum, Boolean(state.filmMode && seasonNum < 3));
      });
      els.choicesPanel.appendChild(statsBtn);

      if (seasonNum === 1 && isSeason2Unlocked(state.save)) {
        const s2Btn = document.createElement('button');
        s2Btn.type = 'button';
        s2Btn.className = 'choice-btn choice-btn-season2';
        s2Btn.dataset.endingAction = 'season2';
        s2Btn.innerHTML = `
          <div class="choice-top-row">
            <span class="choice-index">02 · ${t('season2Badge', state.lang)}</span>
            <span class="season-inline-badge">${t('season2CreatorUnlocked', state.lang)}</span>
          </div>
          <span class="choice-label">${t('continueSeason2', state.lang)}</span>
        `;
        s2Btn.addEventListener('click', (e) => {
          if (e.isTrusted && s2Btn.dataset.filmAutoClick !== '1' && state.filmMode) setFilmMode(false);
          cancelFilmTimers();
          stopAllAudio();
          openSeasonRecap(2, 'ep02-corse');
        });
        els.choicesPanel.appendChild(s2Btn);
      } else if (seasonNum === 2) {
        const s3Btn = document.createElement('button');
        s3Btn.type = 'button';
        s3Btn.className = 'choice-btn choice-btn-season3';
        s3Btn.dataset.endingAction = 'season3';
        s3Btn.innerHTML = `
          <div class="choice-top-row">
            <span class="choice-index">02 · ${t('season3Badge', state.lang)}</span>
          </div>
          <span class="choice-label">${t('continueSeason3', state.lang)}</span>
        `;
        s3Btn.addEventListener('click', (e) => {
          if (e.isTrusted && s3Btn.dataset.filmAutoClick !== '1' && state.filmMode) setFilmMode(false);
          cancelFilmTimers();
          stopAllAudio();
          openSeasonRecap(3, 'ep10-backlash');
        });
        els.choicesPanel.appendChild(s3Btn);
      } else {
        const mapBtn = document.createElement('button');
        mapBtn.type = 'button';
        mapBtn.className = 'choice-btn';
        mapBtn.dataset.endingAction = 'map';
        mapBtn.innerHTML = `
          <div class="choice-top-row"><span class="choice-index">02 · MAP</span></div>
          <span class="choice-label">${t('openWorldMap', state.lang)}</span>
        `;
        mapBtn.addEventListener('click', (e) => {
          if (e.isTrusted && mapBtn.dataset.filmAutoClick !== '1' && state.filmMode) setFilmMode(false);
          cancelFilmTimers();
          stopAllAudio();
          openWorldMap({ autoAdvanceNext: false });
        });
        els.choicesPanel.appendChild(mapBtn);
      }
    } else {
      if (scene.nextEpisodeId) {
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'choice-btn';
        nextBtn.dataset.endingAction = 'next';
        nextBtn.innerHTML = `
          <div class="choice-top-row"><span class="choice-index">01 · NEXT</span></div>
          <span class="choice-label">${scene.nextEpisodeId === 'ep02-naples' ? t('continueToNaples', state.lang) : t('continueNextEpisode', state.lang)}</span>
        `;
        nextBtn.addEventListener('click', (e) => {
          if (e.isTrusted && nextBtn.dataset.filmAutoClick !== '1' && state.filmMode) setFilmMode(false);
          cancelFilmTimers();
          stopAllAudio();
          launchEpisode(scene.nextEpisodeId);
        });
        els.choicesPanel.appendChild(nextBtn);
      }

      const mapBtn = document.createElement('button');
      mapBtn.type = 'button';
      mapBtn.className = 'choice-btn';
      mapBtn.dataset.endingAction = 'map';
      mapBtn.innerHTML = `
        <div class="choice-top-row"><span class="choice-index">${scene.nextEpisodeId ? '02 · MAP' : '01 · MAP'}</span></div>
        <span class="choice-label">${t('openWorldMap', state.lang)}</span>
      `;
      mapBtn.addEventListener('click', (e) => {
        if (e.isTrusted && mapBtn.dataset.filmAutoClick !== '1' && state.filmMode) setFilmMode(false);
        cancelFilmTimers();
        stopAllAudio();
        openNewspaperThenMap(state.episode.id, Boolean(state.filmMode));
      });
      els.choicesPanel.appendChild(mapBtn);
    }
  } else {
    const choiceList = scene.choices || [];
    const affordResults = choiceList.map((ch) => canAffordChoice(state.save, ch));
    const anyAffordable = affordResults.some((r) => r.ok);

    choiceList.forEach((choice, idx) => {
      const afford = affordResults[idx];
      // Anti-softlock: if no choice is affordable (e.g. 0€ and 1% energy), keep first choice clickable
      const isDisabled = anyAffordable ? !afford.ok : idx > 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.choiceIndex = String(idx);
      btn.disabled = isDisabled;

      const tags = [];
      if (choice.effects?.money) {
        const m = choice.effects.money;
        tags.push(`<span class="choice-tag ${m > 0 ? 'gain' : 'cost'}">${m > 0 ? '+' : ''}${m} €</span>`);
      }
      if (choice.effects?.payBills) {
        tags.push(`<span class="choice-tag cost">-${state.save.billsDue} € (${t('hudBills', state.lang)})</span>`);
      }
      if (choice.effects?.energy) {
        const e = choice.effects.energy;
        tags.push(`<span class="choice-tag ${e > 0 ? 'gain' : 'cost'}">${e > 0 ? '+' : ''}${e}% ${t('hudEnergy', state.lang)}</span>`);
      }
      if (!afford.ok && isDisabled) {
        tags.push(`<span class="choice-tag cost">${t(afford.reasonKey, state.lang)}</span>`);
      }

      btn.innerHTML = `
        <div class="choice-top-row"><span class="choice-index">0${idx + 1}</span></div>
        <span class="choice-label">${escapeHtml(interpolateText(pickText(choice.label, state.lang), state.save))}</span>
        <div class="choice-tags">${tags.join('')}</div>
      `;

      btn.addEventListener('click', (e) => {
        if (e.isTrusted && btn.dataset.filmAutoClick !== '1' && state.filmMode) {
          setFilmMode(false);
        }
        cancelFilmTimers();
        stopAllAudio();
        state.save = applyChoice(state.save, choice, state.episode);
        renderScene();
      });

      els.choicesPanel.appendChild(btn);
    });
  }

  // Reset media layers
  els.sceneVideo.classList.add('hidden');
  els.sceneImage.classList.add('hidden');
  els.sceneSvgLayer.classList.add('hidden');
  els.sceneSvgLayer.innerHTML = '';
  els.scenePlaceholder.classList.remove('hidden');
  els.btnCcToggle.classList.add('hidden');
  els.btnDubToggle.classList.add('hidden');
  els.btnReplay.classList.add('hidden');
  els.btnMute.classList.add('hidden');
  els.sceneVideo.ontimeupdate = null;
  els.sceneVideo.onpause = null;
  els.sceneVideo.onseeked = null;

  const rawVideoPath = scene.media?.video;
  const videoPath = rawVideoPath || null;
  const audioPath =
    scene.media?.audio ||
    (scene.media?.audioTemplate ? scene.media.audioTemplate.replace('{lang}', state.lang) : null);
  const imagePath = scene.media?.image;
  const backdrop = scene.media?.backdrop;

  if (videoPath && (await checkAssetExists(videoPath))) {
    if (renderGen !== state.sceneRenderGen) return;
    state.activeMediaMode = 'video';
    state.videoOriginalLang = scene.media?.videoLang || 'fr';
    state.lastSpokenCueIndex = -1;
    state.triggeredCues.clear();
    const dubbing = shouldUseVideoDubbing();

    els.sceneVideo.src = videoPath;
    els.sceneVideo.muted = dubbing ? true : !isSoundEnabled();
    els.sceneVideo.dataset.audioMode = dubbing ? 'dub' : 'vo';
    els.sceneVideo.classList.remove('hidden');
    els.scenePlaceholder.classList.add('hidden');
    els.btnReplay.classList.remove('hidden');
    els.btnMute.classList.remove('hidden');
    updateDubUi();

    els.sceneVideo.ontimeupdate = () => {
      const tNow = els.sceneVideo.currentTime;
      renderSubtitle(scene, tNow, true);
      if (shouldUseVideoDubbing() && isSoundEnabled()) {
        const { cue, index } = getActiveCueWithIndex(scene, tNow, true);
        if (cue && !state.triggeredCues.has(index)) {
          state.triggeredCues.add(index);
          playTimedCueAudio(cue, index, tNow);
        }
      }
    };

    els.sceneVideo.onpause = () => {
      els.sceneAudio.pause();
    };

    els.sceneVideo.onseeked = () => {
      const tNow = els.sceneVideo.currentTime;
      if (tNow < 0.3) state.triggeredCues.clear();
      renderSubtitle(scene, tNow, true);
    };

    els.sceneVideo.play().catch(() => {});
    stopSpeech();
    setVoicePackNotice(false);
    renderSubtitle(scene, 0, true);
  } else {
    if (renderGen !== state.sceneRenderGen) return;
    if (backdrop === 'naples-svg') {
      els.sceneSvgLayer.innerHTML = getNaplesBackdropSvg();
      els.sceneSvgLayer.classList.remove('hidden');
      els.scenePlaceholder.classList.add('hidden');
    } else if (backdrop === 'hospital-svg' || backdrop === 'prison-svg' || backdrop === 'romance-svg') {
      els.sceneSvgLayer.innerHTML = getLifeBackdropSvg(backdrop);
      els.sceneSvgLayer.classList.remove('hidden');
      els.scenePlaceholder.classList.add('hidden');
    } else if (imagePath) {
      els.sceneImage.onload = () => {
        if (renderGen !== state.sceneRenderGen) return;
        els.sceneImage.classList.remove('hidden');
        els.scenePlaceholder.classList.add('hidden');
      };
      els.sceneImage.onerror = () => {
        if (renderGen !== state.sceneRenderGen) return;
        els.sceneImage.classList.add('hidden');
        els.scenePlaceholder.classList.remove('hidden');
      };
      els.sceneImage.src = imagePath;
      els.sceneImage.alt = pickText(scene.title, state.lang);
      if (els.sceneImage.complete && els.sceneImage.naturalWidth > 0) {
        els.sceneImage.classList.remove('hidden');
        els.scenePlaceholder.classList.add('hidden');
      }
    }

    renderSubtitle(scene, 0, false);

    if (audioPath && (await checkAssetExists(audioPath))) {
      if (renderGen !== state.sceneRenderGen) return;
      state.activeMediaMode = 'audio';
      els.sceneAudio.src = audioPath;
      els.sceneAudio.playbackRate = 1.0;
      els.sceneAudio.muted = !isSoundEnabled();
      els.sceneAudio.currentTime = 0;
      els.sceneAudio.play().catch(() => {});
    } else {
      if (renderGen !== state.sceneRenderGen) return;
      state.activeMediaMode = 'tts';
      speakCurrentScene();
    }
  }

  if (renderGen === state.sceneRenderGen && state.filmMode) {
    scheduleFilmModeForCurrentScene();
  }
}

function renderDossierModal() {
  const zone = WORLD_ZONES.find((z) => z.id === state.dossierModalZoneId) || WORLD_ZONES[0];
  const dossier = COUNTRY_DOSSIERS[zone.id];

  els.dossierModalTitle.textContent = pickText(zone.name, state.lang);
  els.dossierModalCountries.innerHTML = WORLD_ZONES.map(
    (z) => `
      <button type="button" class="dossier-country-pill ${z.id === zone.id ? 'active' : ''}" data-modal-zone="${z.id}">
        ${pickText(z.shortName, state.lang)}
      </button>
    `
  ).join('');

  els.dossierModalCountries.querySelectorAll('[data-modal-zone]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dossierModalZoneId = btn.dataset.modalZone;
      renderDossierModal();
    });
  });

  els.dossierModalBody.innerHTML = `
    <div class="dossier-section">
      <h4>${t('dossierPast', state.lang)}</h4>
      <p>${pickText(dossier.past, state.lang)}</p>
    </div>
    <div class="dossier-section">
      <h4>${t('dossierPresent', state.lang)}</h4>
      <p>${pickText(dossier.present, state.lang)}</p>
    </div>
    <div class="dossier-section dossier-section-future">
      <h4>${t('dossierFuture', state.lang)} · ${t('hudBalance', state.lang)} ${state.save?.worldBalance ?? 50}%</h4>
      <p>${getDynamicFutureText(zone.id, state.save, state.lang)}</p>
    </div>
  `;
}

function openDossierModal() {
  state.dossierModalZoneId = state.save?.episodeId || 'ep01-marseille';
  renderDossierModal();
  els.dossierModal.classList.remove('hidden');
}

function closeDossierModal() {
  els.dossierModal.classList.add('hidden');
}

function renderFamiliesModal() {
  renderFamiliesModalContent({
    tabsEl: els.familiesModalTabs,
    bodyEl: els.familiesModalBody,
    titleEl: els.familiesModalTitle,
    activeTabId: state.familiesTabId,
    save: state.save,
    lang: state.lang,
    onSelectTab: (tabId) => {
      state.familiesTabId = tabId;
      renderFamiliesModal();
    }
  });
}

function openFamiliesModal() {
  renderFamiliesModal();
  els.familiesModal.classList.remove('hidden');
}

function closeFamiliesModal() {
  els.familiesModal.classList.add('hidden');
}

function renderHelpModal() {
  renderHelpModalContent({
    bodyEl: els.helpModalBody,
    stepIndex: state.helpStepIndex,
    lang: state.lang,
    onChangeStep: (nextIdx) => {
      state.helpStepIndex = nextIdx;
      renderHelpModal();
    }
  });
}

function openHelpModal(stepIndex = 0) {
  state.helpStepIndex = stepIndex;
  renderHelpModal();
  els.helpModal.classList.remove('hidden');
}

function closeHelpModal() {
  stopHelpSpeech();
  els.helpModal.classList.add('hidden');
}

function openTrailerModal() {
  if (!els.trailerModal || !els.trailerVideo) return;
  stopAllAudio();
  setAmbienceMuted(true);
  els.trailerModal.classList.remove('hidden');
  els.trailerVideo.muted = false;
  els.trailerVideo.volume = 1.0;
  els.trailerVideo.currentTime = 0;
  els.trailerVideo.play().catch(() => {});
}

function closeTrailerModal() {
  if (!els.trailerModal || !els.trailerVideo) return;
  els.trailerVideo.pause();
  els.trailerVideo.currentTime = 0;
  els.trailerModal.classList.add('hidden');
  setAmbienceMuted(!isSoundEnabled());
}

async function openSlot(slotId) {
  const saved = loadSlot(slotId);
  if (!saved) return;
  state.activeSlotId = slotId;
  state.save = saved;
  const targetEp = saved.episodeId || 'ep01-marseille';
  try {
    state.episode = await loadEpisode(targetEp);
  } catch {
    state.save.episodeId = 'ep01-marseille';
    state.episode = await loadEpisode('ep01-marseille');
  }
  // Guarantee sceneId exists in loaded episode or lifeEvents so Continue/New Game NEVER stalls on a blank screen
  const activeScene = resolveActiveScene();
  if (!activeScene) {
    state.save.sceneId = getIntroSceneForEpisode(state.save.episodeId, state.save);
    state.save = saveSlot(slotId, state.save);
  }
  if (saved.alive === false) {
    openDeathScreen();
    return;
  }
  showView('cinema');
  const introSceneId = getIntroSceneForEpisode(state.save.episodeId, state.save);
  if (state.save.sceneId === introSceneId) {
    await showCinemaTitleCard(state.save.episodeId, state.episode);
  }
  await renderScene();
}

function openNewspaperThenMap(episodeId, autoAdvanceNext = false) {
  stopAllAudio();
  const edition = getNewspaperEdition(episodeId, state.save, state.lang);
  els.viewNewspaper.innerHTML = `
    <article class="newspaper-card">
      <div class="newspaper-masthead">
        <span>${edition.masthead}</span>
        <span>${edition.dateline}</span>
      </div>
      <h2 class="newspaper-headline">${edition.headline}</h2>
      <p class="newspaper-subhead">${edition.subhead}</p>
      <div class="newspaper-footer">
        <button id="btn-newspaper-continue" class="btn-primary" type="button">${t('newspaperContinue', state.lang)}</button>
      </div>
    </article>
  `;
  showView('newspaper');

  const contBtn = els.viewNewspaper.querySelector('#btn-newspaper-continue');
  contBtn.addEventListener('click', (e) => {
    if (e.isTrusted && contBtn.dataset.filmAutoClick !== '1' && state.filmMode) setFilmMode(false);
    cancelFilmTimers();
    openWorldMap({ autoAdvanceNext: Boolean(state.filmMode || autoAdvanceNext) });
  });

  if (state.filmMode) {
    cancelFilmTimers();
    const gen = state.filmGeneration;
    let remaining = 4;
    const baseLabel = t('newspaperContinue', state.lang);
    contBtn.classList.add('film-auto-target');
    contBtn.textContent = `${baseLabel} · ${t('filmAutoBadge', state.lang)} ${remaining}s`;
    const iv = setInterval(() => {
      if (gen !== state.filmGeneration || !state.filmMode) {
        clearInterval(iv);
        return;
      }
      remaining -= 1;
      if (remaining > 0) {
        contBtn.textContent = `${baseLabel} · ${t('filmAutoBadge', state.lang)} ${remaining}s`;
      } else {
        clearInterval(iv);
        contBtn.dataset.filmAutoClick = '1';
        contBtn.click();
      }
    }, 1000);
    state.filmTimers.push(iv);
  }
}

function openSeasonRecap(targetSeason, targetEpisodeId) {
  stopAllAudio();
  cancelFilmTimers();
  if (!els.viewRecap) {
    launchEpisode(targetEpisodeId);
    return;
  }
  const { html, voiceScript } = renderPreviouslyOnHtml(targetSeason, state.save, state.lang);
  els.viewRecap.innerHTML = html;
  showView('recap');

  const contBtn = els.viewRecap.querySelector('#btn-recap-continue');
  contBtn?.addEventListener('click', (e) => {
    const autoTriggered = contBtn.dataset.filmAutoClick === '1';
    if (e.isTrusted && !autoTriggered && state.filmMode) setFilmMode(false);
    cancelFilmTimers();
    stopAllAudio();
    launchEpisode(targetEpisodeId);
  });

  if (isSoundEnabled() && voiceScript) {
    enqueueDialogues([{ text: voiceScript, speaker: 'Narrateur', speakerId: 'narrator' }], state.lang);
  }

  if (state.filmMode && contBtn) {
    const gen = state.filmGeneration;
    const poll = setInterval(() => {
      if (gen !== state.filmGeneration || !state.filmMode) {
        clearInterval(poll);
        return;
      }
      if (!isVoiceQueueBusy()) {
        clearInterval(poll);
        const pauseT = setTimeout(() => {
          if (gen !== state.filmGeneration || !state.filmMode) return;
          contBtn.classList.add('film-auto-target');
          const base = contBtn.textContent;
          contBtn.textContent = `${base} · ${t('filmAutoBadge', state.lang)} 2s`;
          const t1 = setTimeout(() => {
            if (gen === state.filmGeneration && state.filmMode) {
              contBtn.textContent = `${base} · ${t('filmAutoBadge', state.lang)} 1s`;
            }
          }, 1000);
          const t2 = setTimeout(() => {
            if (gen === state.filmGeneration && state.filmMode) {
              contBtn.dataset.filmAutoClick = '1';
              contBtn.click();
            }
          }, 2000);
          state.filmTimers.push(t1, t2);
        }, FILM_VOICE_SAFETY_PAUSE_MS);
        state.filmTimers.push(pauseT);
      }
    }, 200);
    state.filmTimers.push(poll);
  }
}

function openSeason1Stats(seasonNumber = 1, continueFilmToNext = false) {
  stopAllAudio();
  if (!continueFilmToNext || seasonNumber === 3) {
    setFilmMode(false);
  }
  els.viewSeasonStats.innerHTML =
    seasonNumber === 3
      ? renderTrilogyFinaleHtml(state.save, state.lang)
      : renderSeason1StatsHtml(state.save, state.lang, seasonNumber);
  showView('season-stats');

  const s2Btn = els.viewSeasonStats.querySelector('#btn-stats-start-season2');
  s2Btn?.addEventListener('click', (e) => {
    const autoTriggered = s2Btn.dataset.filmAutoClick === '1';
    if (e.isTrusted && !autoTriggered && state.filmMode) setFilmMode(false);
    cancelFilmTimers();
    if (isSeason2Unlocked(state.save)) {
      openSeasonRecap(2, 'ep02-corse');
    }
  });

  const s3Btn = els.viewSeasonStats.querySelector('#btn-stats-start-season3');
  s3Btn?.addEventListener('click', (e) => {
    const autoTriggered = s3Btn.dataset.filmAutoClick === '1';
    if (e.isTrusted && !autoTriggered && state.filmMode) setFilmMode(false);
    cancelFilmTimers();
    openSeasonRecap(3, 'ep10-backlash');
  });

  els.viewSeasonStats.querySelector('#btn-trilogy-replay-other-camp')?.addEventListener('click', () => {
    setFilmMode(false);
    const otherCamp = state.save?.camp === 'good' ? 'evil' : 'good';
    state.pendingSlotForNewGame = state.save?.slotId || 1;
    resetCreatorDraftForSlot(state.pendingSlotForNewGame);
    state.creatorDraft.camp = otherCamp;
    state.creatorDraft.profession = otherCamp === 'evil' ? 'operator' : 'firefighter';
    renderCharacterCreator();
    showView('camp');
  });

  els.viewSeasonStats.querySelector('#btn-trilogy-home')?.addEventListener('click', () => {
    setFilmMode(false);
    renderSlots();
    showView('menu');
  });

  els.viewSeasonStats.querySelector('#btn-stats-replay-destiny')?.addEventListener('click', () => {
    setFilmMode(false);
    state.pendingSlotForNewGame = state.save?.slotId || 1;
    resetCreatorDraftForSlot(state.pendingSlotForNewGame);
    renderCharacterCreator();
    showView('camp');
  });
  els.viewSeasonStats.querySelector('#btn-stats-worldmap')?.addEventListener('click', () => {
    setFilmMode(false);
    openWorldMap({ autoAdvanceNext: false });
  });

  const autoNextBtn = seasonNumber === 1 ? s2Btn : seasonNumber === 2 ? s3Btn : null;
  if (continueFilmToNext && state.filmMode && autoNextBtn) {
    cancelFilmTimers();
    const gen = state.filmGeneration;
    let remaining = 4;
    const labelSpan = autoNextBtn.querySelector('span');
    const baseLabel = labelSpan ? labelSpan.textContent : autoNextBtn.textContent;
    autoNextBtn.classList.add('film-auto-target');
    if (labelSpan) labelSpan.textContent = `${baseLabel} · ${t('filmAutoBadge', state.lang)} ${remaining}s`;
    const iv = setInterval(() => {
      if (gen !== state.filmGeneration || !state.filmMode) {
        clearInterval(iv);
        return;
      }
      remaining -= 1;
      if (remaining > 0) {
        if (labelSpan) labelSpan.textContent = `${baseLabel} · ${t('filmAutoBadge', state.lang)} ${remaining}s`;
      } else {
        clearInterval(iv);
        autoNextBtn.dataset.filmAutoClick = '1';
        autoNextBtn.click();
      }
    }, 1000);
    state.filmTimers.push(iv);
  }
}

async function openChoiceTree(episodeId = null) {
  if (!state.save || !els.viewTree) return;
  stopAllAudio();
  cancelFilmTimers();
  setFilmMode(false);
  state.treeEpisodeId = episodeId || state.save.episodeId || 'ep01-marseille';
  showView('tree');
  await renderChoiceTreeView({
    containerEl: els.viewTree,
    save: state.save,
    selectedEpisodeId: state.treeEpisodeId,
    lang: state.lang,
    onSelectEpisode: (epId) => openChoiceTree(epId),
    onReplayFromScene: async ({ episodeId: targetEp, sceneId: targetScene }) => {
      const emptySlot = SLOT_IDS.find((id) => !loadSlot(id));
      if (!emptySlot) return; // Never overwrite current save
      const cloned = structuredClone(state.save);
      cloned.slotId = emptySlot;
      cloned.alive = true;
      cloned.episodeId = targetEp;
      cloned.sceneId = targetScene;
      cloned.returnSceneId = null;
      // Trim history at or after this scene in this episode so the branch starts cleanly from this choice
      const cutIdx = (cloned.history || []).findIndex(
        (h) => h.episodeId === targetEp && h.sceneId === targetScene
      );
      if (cutIdx !== -1) {
        cloned.history = cloned.history.slice(0, cutIdx);
      }
      saveSlot(emptySlot, cloned);
      await openSlot(emptySlot);
    },
    onBack: () => {
      if (state.save && state.episode) {
        showView('cinema');
        renderScene();
      } else {
        renderSlots();
        showView('menu');
      }
    }
  });
}

async function openWorldMap({ autoAdvanceNext = false } = {}) {
  stopAllAudio();
  const nextEpId = state.save ? getNextSeasonEpisodeId(state.save.episodeId) : 'ep01-marseille';
  const focusZoneId = (state.filmMode && autoAdvanceNext && nextEpId) ? nextEpId : (state.save?.episodeId || 'ep01-marseille');
  showView('worldmap');
  await renderWorldMap({
    canvasEl: els.mapCanvas,
    dossierEl: els.mapDossier,
    statsEl: els.worldmapStats,
    save: state.save,
    lang: state.lang,
    initialZoneId: focusZoneId,
    onLaunchEpisode: (episodeId) => launchEpisode(episodeId)
  });
  if (state.filmMode) {
    scheduleFilmModeOnWorldMap(nextEpId);
  }
}

function bindEvents() {
  els.langSelect.value = state.lang;
  els.langSelect.addEventListener('change', () => {
    stopSpeech();
    state.lang = setLang(els.langSelect.value);
    applyStaticTranslations();
    if (state.currentView === 'menu') renderSlots();
    if (state.currentView === 'camp') renderCharacterCreator();
    if (state.currentView === 'cinema') renderScene();
    if (state.currentView === 'worldmap') openWorldMap();
    if (state.currentView === 'tree') openChoiceTree(state.treeEpisodeId);
    if (state.currentView === 'death') openDeathScreen();
    if (!els.dossierModal.classList.contains('hidden')) renderDossierModal();
    if (!els.familiesModal.classList.contains('hidden')) renderFamiliesModal();
    if (!els.helpModal.classList.contains('hidden')) renderHelpModal();
  });

  els.btnSoundToggle.addEventListener('click', () => {
    const next = setSoundEnabled(!isSoundEnabled());
    updateSoundUi();
    if (next && state.currentView === 'cinema') {
      if (state.activeMediaMode === 'tts' || shouldUseVideoDubbing()) {
        speakCurrentScene();
      }
    }
  });

  els.btnCcToggle.addEventListener('click', () => {
    state.ccEnabled = !state.ccEnabled;
    localStorage.setItem('edm_cc_enabled', String(state.ccEnabled));
    updateCcUi();
  });

  els.btnDubToggle.addEventListener('click', () => {
    const nextMode = getDubMode() === 'dub' ? 'vo' : 'dub';
    setDubMode(nextMode);
    // Automatically re-enable CC when switching to VO in a non-original language
    if (nextMode === 'vo' && state.lang !== state.videoOriginalLang) {
      state.ccEnabled = true;
      localStorage.setItem('edm_cc_enabled', 'true');
    }
    state.triggeredCues.clear();
    els.sceneAudio.pause();
    stopSpeech();
    setVoicePackNotice(false);
    updateSoundUi();
    if (state.currentView === 'cinema' && state.activeMediaMode === 'video') {
      const scene = resolveActiveScene();
      const tNow = els.sceneVideo.currentTime || 0;
      renderSubtitle(scene, tNow, true);
      if (shouldUseVideoDubbing() && isSoundEnabled()) {
        const { cue, index } = getActiveCueWithIndex(scene, tNow, true);
        if (cue) {
          state.triggeredCues.add(index);
          playTimedCueAudio(cue, index, tNow);
        }
      }
    }
  });

  onVoicesReady(() => {
    if (state.currentView === 'cinema' && isSoundEnabled()) {
      if (state.activeMediaMode === 'tts' || shouldUseVideoDubbing()) {
        if (!els.voicePackNotice.classList.contains('hidden')) {
          stopSpeech();
          speakCurrentScene();
        }
      }
    }
  });

  els.btnReplayVoice.addEventListener('click', () => {
    if (!isSoundEnabled()) {
      setSoundEnabled(true);
      updateSoundUi();
    }
    replayCurrentAudio();
  });

  function createFreshDefaultSlot(slotId) {
    return createNewSave(slotId, {
      camp: 'good',
      profession: 'firefighter',
      origin: 'european',
      gender: 'male',
      name: 'Léo',
      orientation: 'both',
      customPhoto: null,
      portraitPath: './assets/portraits/eu_h.jpg?v=2'
    });
  }

  async function launchFreshSeasonInSlot(slotId, seasonNum, filmMode) {
    setFilmMode(filmMode);
    const fresh = createFreshDefaultSlot(slotId);
    state.activeSlotId = slotId;
    state.save = fresh;
    if (seasonNum === 1) {
      await openSlot(slotId);
    } else if (seasonNum === 2) {
      openSeasonRecap(2, 'ep02-corse');
    } else {
      openSeasonRecap(3, 'ep10-backlash');
    }
  }

  function closeSeasonStartModal() {
    els.seasonStartModal?.classList.add('hidden');
  }

  function requestSeasonLaunch({ seasonNum, filmMode = false }) {
    if (seasonNum === 2 && !isSeason2Unlocked(state.save)) return;
    const firstUsedSlot = SLOT_IDS.find((id) => Boolean(loadSlot(id)));
    if (!firstUsedSlot) {
      launchFreshSeasonInSlot(1, seasonNum, filmMode);
      return;
    }

    const firstEmptySlot = SLOT_IDS.find((id) => !loadSlot(id));
    if (!els.seasonStartModal || !els.seasonStartModalActions) {
      if (firstEmptySlot) {
        launchFreshSeasonInSlot(firstEmptySlot, seasonNum, filmMode);
      } else {
        setFilmMode(filmMode);
        openSlot(firstUsedSlot);
      }
      return;
    }

    const usedSave = loadSlot(firstUsedSlot);
    const usedName = usedSave?.profile?.name || usedSave?.protagonist || t('heroFallback', state.lang);

    els.seasonStartModalActions.innerHTML = `
      <button type="button" id="btn-ss-continue" class="btn-primary">
        ${escapeHtml(t('seasonStartContinue', state.lang))} (${escapeHtml(t('slotLabel', state.lang))} ${firstUsedSlot} · ${escapeHtml(usedName)})
      </button>
      ${
        firstEmptySlot
          ? `<button type="button" id="btn-ss-empty" class="btn-ghost">${escapeHtml(t('seasonStartEmptySlot', state.lang).replace('{slot}', String(firstEmptySlot)))}</button>`
          : `<button type="button" class="btn-ghost" disabled>${escapeHtml(t('seasonStartNoEmptySlot', state.lang))}</button>`
      }
      <button type="button" id="btn-ss-replace" class="btn-danger">
        ${escapeHtml(t('seasonStartReplace', state.lang).replace('{slot}', String(firstUsedSlot)))}
      </button>
    `;

    els.seasonStartModalActions.querySelector('#btn-ss-continue')?.addEventListener('click', async () => {
      closeSeasonStartModal();
      setFilmMode(filmMode);
      await openSlot(firstUsedSlot);
    });

    els.seasonStartModalActions.querySelector('#btn-ss-empty')?.addEventListener('click', async () => {
      closeSeasonStartModal();
      await launchFreshSeasonInSlot(firstEmptySlot, seasonNum, filmMode);
    });

    els.seasonStartModalActions.querySelector('#btn-ss-replace')?.addEventListener('click', async () => {
      const msg = t('seasonStartReplaceConfirm', state.lang).replace('{slot}', String(firstUsedSlot));
      if (!confirm(msg)) return;
      closeSeasonStartModal();
      await launchFreshSeasonInSlot(firstUsedSlot, seasonNum, filmMode);
    });

    els.seasonStartModal.classList.remove('hidden');
  }

  els.btnSeasonStartClose?.addEventListener('click', () => closeSeasonStartModal());
  els.seasonStartModal?.addEventListener('click', (e) => {
    if (e.target === els.seasonStartModal) closeSeasonStartModal();
  });

  els.btnWatchSeason1?.addEventListener('click', () => requestSeasonLaunch({ seasonNum: 1, filmMode: true }));
  els.btnPlaySeason2?.addEventListener('click', () => requestSeasonLaunch({ seasonNum: 2, filmMode: false }));
  els.btnWatchSeason2?.addEventListener('click', () => requestSeasonLaunch({ seasonNum: 2, filmMode: true }));
  els.btnPlaySeason3?.addEventListener('click', () => requestSeasonLaunch({ seasonNum: 3, filmMode: false }));
  els.btnWatchSeason3?.addEventListener('click', () => requestSeasonLaunch({ seasonNum: 3, filmMode: true }));

  els.btnFilmContinueSave?.addEventListener('click', async () => {
    setFilmMode(true);
    const firstSlot = SLOT_IDS.find((id) => Boolean(loadSlot(id))) || 1;
    await openSlot(firstSlot);
  });

  els.btnFilmMode.addEventListener('click', async () => {
    const next = !state.filmMode;
    setFilmMode(next);
    if (!next) return;

    if (state.currentView === 'menu' || state.currentView === 'camp') {
      const firstSlot = SLOT_IDS.find((id) => Boolean(loadSlot(id)));
      if (firstSlot) {
        await openSlot(firstSlot);
      } else {
        await startSeason1FilmFromBeginning();
      }
      return;
    }

    if (state.currentView === 'cinema') {
      scheduleFilmModeForCurrentScene();
    } else if (state.currentView === 'worldmap') {
      const nextEpId = state.save ? getNextSeasonEpisodeId(state.save.episodeId) : 'ep01-marseille';
      scheduleFilmModeOnWorldMap(nextEpId);
    }
  });

  els.btnHome.addEventListener('click', () => {
    setFilmMode(false);
    stopAllAudio();
    closeDossierModal();
    closeFamiliesModal();
    closeHelpModal();
    renderSlots();
    showView('menu');
  });

  els.btnCampBack.addEventListener('click', () => {
    renderSlots();
    showView('menu');
  });

  els.btnHelpNav?.addEventListener('click', () => openHelpModal(0));
  els.btnHomeHelp?.addEventListener('click', () => openHelpModal(0));
  els.btnHelpClose?.addEventListener('click', () => closeHelpModal());
  els.helpModal?.addEventListener('click', (e) => {
    if (e.target === els.helpModal) closeHelpModal();
  });

  els.btnHomeTrailer?.addEventListener('click', () => openTrailerModal());
  els.btnTrailerClose?.addEventListener('click', () => closeTrailerModal());
  els.trailerModal?.addEventListener('click', (e) => {
    if (e.target === els.trailerModal) closeTrailerModal();
  });

  els.btnFamiliesNav.addEventListener('click', () => openFamiliesModal());
  els.btnHudImportPhoto?.addEventListener('click', () => els.hudPhotoInput?.click());
  els.hudPhotoInput?.addEventListener('change', async () => {
    const file = els.hudPhotoInput.files?.[0];
    if (!file || !state.save) return;
    try {
      const dataUrl = await resizeImageFileToDataUrl(file, 256);
      if (!state.save.profile) {
        state.save.profile = { origin: 'european', gender: 'male', name: state.save.protagonist || 'Léo' };
      }
      state.save.profile.customPhoto = dataUrl;
      state.save = saveSlot(state.save.slotId, state.save);
      updateHud();
      if (state.currentView === 'cinema') {
        const scene = resolveActiveScene();
        const isVid = state.activeMediaMode === 'video';
        renderSubtitle(scene, isVid ? els.sceneVideo.currentTime || 0 : 0, isVid);
      }
      if (!els.familiesModal.classList.contains('hidden')) renderFamiliesModal();
    } catch {
      // Ignore invalid image files
    } finally {
      els.hudPhotoInput.value = '';
    }
  });
  els.btnFamiliesClose.addEventListener('click', () => closeFamiliesModal());
  els.familiesModal.addEventListener('click', (e) => {
    if (e.target === els.familiesModal) closeFamiliesModal();
  });

  els.btnTreeNav?.addEventListener('click', () => openChoiceTree(state.save?.episodeId));
  els.btnDossierNav.addEventListener('click', () => openDossierModal());
  els.btnDossierClose.addEventListener('click', () => closeDossierModal());
  els.dossierModal.addEventListener('click', (e) => {
    if (e.target === els.dossierModal) closeDossierModal();
  });

  els.btnWorldMapNav.addEventListener('click', () => openWorldMap());
  els.btnMapReturn.addEventListener('click', () => {
    if (state.save && state.episode) {
      showView('cinema');
      renderScene();
    } else {
      renderSlots();
      showView('menu');
    }
  });

  els.btnReplay.addEventListener('click', () => replayCurrentAudio());
  els.btnMute.addEventListener('click', () => {
    setSoundEnabled(!isSoundEnabled());
    updateSoundUi();
  });

  // Unlock Web Audio API + Web Speech API on first user gesture and auto-duck ambience during MP3/video dialogue
  document.addEventListener('pointerdown', () => { unlockAmbienceAudio(); unlockSpeechAudio(); }, { once: true });
  document.addEventListener('keydown', () => { unlockAmbienceAudio(); unlockSpeechAudio(); }, { once: true });

  ['play', 'playing', 'pause', 'ended'].forEach((ev) => {
    els.sceneAudio.addEventListener(ev, () => refreshAmbienceDucking());
    els.sceneVideo.addEventListener(ev, () => refreshAmbienceDucking());
  });
}

function init() {
  setLang(state.lang);
  applyStaticTranslations();
  bindEvents();
  renderSlots();
  showView('menu');
}

init();
