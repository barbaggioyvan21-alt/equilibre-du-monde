import { getProfession, generateSupportingNames, getPortraitPath, inferGenderFromName } from './creator.js';

const STORAGE_PREFIX = 'edm_save_slot_';
const PHOTO_MIGRATION_KEY = 'edm_cleared_old_custom_photo_v3';
export const SLOT_IDS = [1, 2, 3, 4];

// Automatic cleanup on page load: purges any legacy base64 customPhoto or old face in localStorage (Partie 1, Partie 2, etc.)
if (typeof localStorage !== 'undefined' && !localStorage.getItem(PHOTO_MIGRATION_KEY)) {
  try {
    for (const id of SLOT_IDS) {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${id}`);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      let changed = false;
      if (parsed?.customPhoto) {
        delete parsed.customPhoto;
        changed = true;
      }
      if (parsed?.profile?.customPhoto && String(parsed.profile.customPhoto).startsWith('data:')) {
        parsed.profile.customPhoto = null;
        changed = true;
      }
      if (
        parsed?.profile?.portraitPath &&
        /eu_h\.jpg|leo_official\.jpg|data:/i.test(String(parsed.profile.portraitPath))
      ) {
        parsed.profile.portraitPath = './assets/portraits/eu_h.jpg?v=2';
        changed = true;
      }
      if (changed) {
        localStorage.setItem(`${STORAGE_PREFIX}${id}`, JSON.stringify(parsed));
      }
    }
    localStorage.setItem(PHOTO_MIGRATION_KEY, '1');
  } catch {
    // Ignore storage errors
  }
}

export function loadSlot(slotId) {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${slotId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    // Backward compatibility with earlier saves
    if (!parsed.profile) {
      const isEvil = parsed.camp === 'evil';
      parsed.profile = {
        name: parsed.protagonist || (isEvil ? 'Karim' : 'Léo'),
        camp: isEvil ? 'evil' : 'good',
        profession: isEvil ? 'operator' : 'firefighter',
        gender: parsed.heroId === 'elena' || parsed.heroId === 'nadia' ? 'female' : 'male',
        origin: isEvil ? 'mena' : 'european',
        orientation: 'both',
        rivalName: isEvil ? 'Léo' : 'Karim',
        partnerName: 'Sofia',
        partnerGender: 'female'
      };
    }
    if (!parsed.profile.rivalGender) {
      parsed.profile.rivalGender = parsed.profile.rivalName
        ? inferGenderFromName(parsed.profile.rivalName)
        : (parsed.profile.gender === 'female' ? 'female' : 'male');
    }
    if (!parsed.profile.partnerGender) {
      parsed.profile.partnerGender = parsed.profile.partnerName
        ? inferGenderFromName(parsed.profile.partnerName)
        : 'female';
    }
    const catalogPortrait = getPortraitPath(parsed.profile.origin, parsed.profile.gender, null, null);
    if (!parsed.profile.portraitPath || String(parsed.profile.portraitPath).startsWith('data:')) {
      parsed.profile.portraitPath = catalogPortrait;
    }
    if (!parsed.episodeId) parsed.episodeId = 'ep01-marseille';
    if (!parsed.sceneId) {
      parsed.sceneId = parsed.camp === 'evil' ? 'karim_intro' : 'leo_intro';
    }
    if (!parsed.romance) {
      parsed.romance = { affection: 50, status: parsed.profile.orientation === 'none' ? 'none' : 'spark' };
    }
    if (typeof parsed.alive !== 'boolean') parsed.alive = true;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSlot(slotId, state) {
  const payload = {
    ...state,
    slotId,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(`${STORAGE_PREFIX}${slotId}`, JSON.stringify(payload));
  return payload;
}

export function deleteSlot(slotId) {
  localStorage.removeItem(`${STORAGE_PREFIX}${slotId}`);
}

export function createNewSave(slotId, creatorInput) {
  const camp = creatorInput.camp === 'evil' ? 'evil' : 'good';
  const prof = getProfession(camp, creatorInput.profession);
  const { rivalName, rivalGender, partnerName, partnerGender } = generateSupportingNames(creatorInput);
  const cleanName = (creatorInput.name || '').trim() || (camp === 'good' ? 'Léo' : 'Karim');

  const resolvedGender = creatorInput.gender === 'female' ? 'female' : 'male';
  const resolvedOrigin = creatorInput.origin || 'european';
  const catalogPortrait = getPortraitPath(resolvedOrigin, resolvedGender, null, null);
  const resolvedPortrait =
    creatorInput.portraitPath && !String(creatorInput.portraitPath).startsWith('data:')
      ? creatorInput.portraitPath
      : catalogPortrait;

  const profile = {
    name: cleanName,
    camp,
    profession: prof.id,
    gender: resolvedGender,
    origin: resolvedOrigin,
    orientation: creatorInput.orientation || 'both',
    customPhoto: creatorInput.customPhoto || null,
    portraitPath: resolvedPortrait,
    rivalName,
    rivalGender,
    partnerName,
    partnerGender
  };

  // Map universal profile cleanly to Episode 1 entry scene
  let ep1Scene = 'leo_intro';
  if (camp === 'good') {
    ep1Scene = prof.id === 'justice' ? 'elena_intro' : 'leo_intro';
  } else {
    ep1Scene = prof.id === 'financier' ? 'nadia_intro' : 'karim_intro';
  }

  const initial = {
    slotId,
    camp,
    heroId: ep1Scene.split('_')[0],
    protagonist: cleanName,
    profile,
    romance: {
      affection: profile.orientation === 'none' ? 0 : 50,
      status: profile.orientation === 'none' ? 'none' : 'spark'
    },
    alive: true,
    returnSceneId: null,
    episodeId: 'ep01-marseille',
    sceneId: ep1Scene,
    money: prof.startMoney,
    billsDue: prof.startBills,
    billsPaid: false,
    energy: 78,
    worldBalance: 50,
    rivalInfluence: 50,
    flags: {},
    history: [],
    completedEpisodes: [],
    updatedAt: new Date().toISOString()
  };
  return saveSlot(slotId, initial);
}
