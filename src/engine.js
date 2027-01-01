import { saveSlot } from './storage.js';
import { getHero } from './characters.js';

export async function loadEpisodesManifest() {
  const res = await fetch('./episodes/index.json');
  if (!res.ok) throw new Error('Failed to load episodes manifest');
  return res.json();
}

export async function loadEpisode(episodeId) {
  const res = await fetch(`./episodes/${episodeId}.json`);
  if (!res.ok) throw new Error(`Failed to load episode: ${episodeId}`);
  return res.json();
}

export function getIntroSceneForEpisode(episodeId, save) {
  if (episodeId === 'ep02-corse') return 'corse_port';
  if (episodeId === 'crisis-redsea') return 'redsea_intro';
  if (episodeId === 'ep03-tokyo') return 'tokyo_intro';
  if (episodeId === 'ep05-usa') return 'usa_manhattan';
  if (episodeId === 'ep06-mexico') return 'mex_desert';
  if (episodeId === 'ep07-hk') return 'hk_macao';
  if (episodeId === 'ep08-east') return 'east_snow';
  if (episodeId === 'ep09-interpol') return 'interpol_hq';
  if (episodeId === 'ep10-backlash') return 's3_ep1_return';
  if (episodeId === 'ep11-obsidian') return 's3_ep2_summit';
  if (episodeId === 'ep12-newworld') return 's3_ep3_choice';
  const hero = getHero(save?.heroId, save?.camp);
  if (episodeId === 'ep02-naples') return hero.ep2Scene;
  return hero.ep1Scene;
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export function canAffordChoice(save, choice) {
  const req = choice.requires || {};
  if (choice.effects?.payBills === true && save.money < (save.billsDue ?? 0)) {
    return { ok: false, reasonKey: 'insufficientMoney' };
  }
  if (typeof req.minMoney === 'number' && save.money < req.minMoney) {
    return { ok: false, reasonKey: 'insufficientMoney' };
  }
  if (typeof req.minEnergy === 'number' && save.energy < req.minEnergy) {
    return { ok: false, reasonKey: 'insufficientEnergy' };
  }
  return { ok: true, reasonKey: null };
}

/**
 * Applies a player's choice, updates survival stats, simulates the other 3 heroes
 * acting behind the scenes, and auto-saves immediately.
 */
export function applyChoice(save, choice, episode) {
  const next = structuredClone(save);
  const effects = choice.effects || {};

  if (typeof effects.money === 'number') {
    next.money = Math.max(0, next.money + effects.money);
  }
  if (typeof effects.billsDue === 'number') {
    next.billsDue = Math.max(0, next.billsDue + effects.billsDue);
  }
  if (effects.payBills === true && next.money >= next.billsDue) {
    next.money -= next.billsDue;
    next.billsDue = 0;
    next.billsPaid = true;
  }
  if (typeof effects.energy === 'number') {
    next.energy = clamp(next.energy + effects.energy, 0, 100);
  }
  if (typeof effects.worldBalance === 'number') {
    next.worldBalance = clamp(next.worldBalance + effects.worldBalance, 0, 100);
  }
  if (typeof effects.romanceDelta === 'number' && next.profile?.orientation !== 'none') {
    if (!next.romance) next.romance = { affection: 50, status: 'spark' };
    next.romance.affection = clamp((next.romance.affection ?? 50) + effects.romanceDelta, 0, 100);
    next.romance.status =
      next.romance.affection >= 75 ? 'partner' : next.romance.affection <= 25 ? 'strained' : 'spark';
  }
  if (effects.setFlags) {
    Object.assign(next.flags, effects.setFlags);
  }
  if (effects.familyStatus && typeof effects.familyStatus === 'object') {
    next.familyStatus = { ...(next.familyStatus || {}), ...effects.familyStatus };
  }

  // Check lethal risk (e.g., desperate prison break while exhausted)
  if (typeof choice.lethalIfEnergyBelow === 'number' && save.energy < choice.lethalIfEnergyBelow) {
    next.alive = false;
    return saveSlot(next.slotId, next);
  }

  // Other characters act behind the scenes on every decision
  const rivalShift = next.camp === 'good' ? -2 : 2;
  next.worldBalance = clamp(next.worldBalance + rivalShift, 0, 100);
  next.rivalInfluence = clamp((next.rivalInfluence ?? 50) + 3, 0, 100);

  next.history.push({
    episodeId: episode.id,
    sceneId: save.sceneId,
    choiceId: choice.id,
    at: new Date().toISOString()
  });

  if (choice.resumeFromLifeEvent && next.returnSceneId) {
    next.sceneId = next.returnSceneId;
    next.returnSceneId = null;
  } else if (choice.nextScene) {
    next.sceneId = choice.nextScene;
  }

  const nextSceneObj = episode.scenes[next.sceneId];
  if (nextSceneObj?.isEnding && !next.completedEpisodes.includes(episode.id)) {
    next.completedEpisodes.push(episode.id);
  }

  return saveSlot(next.slotId, next);
}

/**
 * Resolves the active subtitle cue for a video timestamp (returns null outside active cue windows)
 * or cue 0 for static image scenes.
 */
export function getActiveSubtitleCue(scene, currentTimeSec = 0, isVideo = false) {
  const cues = scene?.subtitles || [];
  if (!cues.length) return null;
  if (!isVideo) return cues[0];
  for (const cue of cues) {
    const start = cue.start ?? 0;
    const end = cue.end ?? Infinity;
    if (currentTimeSec >= start && currentTimeSec < end) {
      return cue;
    }
  }
  return null;
}
