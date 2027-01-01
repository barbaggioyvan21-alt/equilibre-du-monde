// Interactive Episode Choice Tree — built dynamically from episodes/*.json + save.history (0 credits)
import { pickText, t, escapeHtml } from './i18n.js';
import { interpolateText } from './creator.js';
import { loadEpisodesManifest, loadEpisode } from './engine.js';
import { SLOT_IDS, loadSlot } from './storage.js';

let cachedManifest = null;

async function getManifest() {
  if (!cachedManifest) {
    cachedManifest = await loadEpisodesManifest();
  }
  return cachedManifest;
}

function getUnlockedTrilogyEndingsCount() {
  try {
    const arr = JSON.parse(localStorage.getItem('edm_unlocked_endings') || '[]');
    return Array.isArray(arr) ? arr.length : 0;
  } catch {
    return 0;
  }
}

function computeDiscoveredForEpisode(episode, save) {
  const discovered = new Set();
  const chosenByScene = new Map();
  const scenes = episode?.scenes || {};

  if (save?.episodeId === episode.id && save.sceneId && scenes[save.sceneId]) {
    discovered.add(save.sceneId);
  }

  for (const h of save?.history || []) {
    if (h.episodeId !== episode.id) continue;
    if (h.sceneId && scenes[h.sceneId]) {
      discovered.add(h.sceneId);
      if (!chosenByScene.has(h.sceneId)) chosenByScene.set(h.sceneId, new Set());
      if (h.choiceId) chosenByScene.get(h.sceneId).add(h.choiceId);
      const sc = scenes[h.sceneId];
      const ch = (sc.choices || []).find((c) => c.id === h.choiceId);
      if (ch?.nextScene && scenes[ch.nextScene]) {
        discovered.add(ch.nextScene);
      }
    }
  }

  return { discovered, chosenByScene };
}

function orderEpisodeScenes(episode) {
  const scenes = episode?.scenes || {};
  const allIds = Object.keys(scenes);
  const visited = new Set();
  const ordered = [];

  function bfs(startId) {
    const queue = [{ id: startId, depth: 0 }];
    visited.add(startId);
    while (queue.length) {
      const { id, depth } = queue.shift();
      ordered.push({ id, depth, scene: scenes[id] });
      const chList = scenes[id]?.choices || [];
      for (const ch of chList) {
        if (ch.nextScene && scenes[ch.nextScene] && !visited.has(ch.nextScene)) {
          visited.add(ch.nextScene);
          queue.push({ id: ch.nextScene, depth: depth + 1 });
        }
      }
    }
  }

  for (const id of allIds) {
    if (!visited.has(id)) bfs(id);
  }
  return ordered;
}

export async function renderChoiceTreeView({
  containerEl,
  save,
  selectedEpisodeId,
  lang,
  onSelectEpisode,
  onReplayFromScene,
  onBack
}) {
  const manifest = await getManifest();
  const episodes = manifest.episodes || [];
  const activeEpId =
    selectedEpisodeId && episodes.some((e) => e.id === selectedEpisodeId)
      ? selectedEpisodeId
      : save?.episodeId || episodes[0]?.id || 'ep01-marseille';

  const episode = await loadEpisode(activeEpId);
  const { discovered, chosenByScene } = computeDiscoveredForEpisode(episode, save);
  const orderedNodes = orderEpisodeScenes(episode);

  const totalScenes = orderedNodes.length;
  const discoveredCount = orderedNodes.filter((n) => discovered.has(n.id)).length;
  const endingNodes = orderedNodes.filter((n) => n.scene?.isEnding);
  const discoveredEndings = endingNodes.filter((n) => discovered.has(n.id)).length;
  const trilogyEndingsFound = getUnlockedTrilogyEndingsCount();

  const firstEmptySlot = SLOT_IDS.find((id) => !loadSlot(id)) || null;
  const isRtl = lang === 'ar';

  const epPillsHtml = episodes
    .map((ep) => {
      const isActive = ep.id === activeEpId;
      const seasonTag = `S${ep.season || 1}·É${ep.number || 1}`;
      return `
        <button
          type="button"
          class="dossier-country-pill tree-ep-pill ${isActive ? 'active' : ''}"
          data-tree-ep="${escapeHtml(ep.id)}"
        >
          ${escapeHtml(seasonTag)}
        </button>
      `;
    })
    .join('');

  const nodesHtml = orderedNodes
    .map(({ id, scene }, idx) => {
      const isDiscovered = discovered.has(id);
      const isCurrent = save?.episodeId === activeEpId && save?.sceneId === id;

      if (!isDiscovered) {
        return `
          <article class="tree-node is-locked" data-tree-scene="${escapeHtml(id)}">
            <div class="tree-node-top">
              <span class="tree-step-badge">#${idx + 1}</span>
              <span class="tree-lock-label">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                ${escapeHtml(t('treeHiddenScene', lang))}
              </span>
            </div>
            <p class="tree-hidden-hint">???</p>
          </article>
        `;
      }

      const title = interpolateText(pickText(scene.title, lang), save);
      const location = interpolateText(pickText(scene.location, lang), save);
      const takenSet = chosenByScene.get(id) || new Set();
      const choices = scene.choices || [];

      const choicesHtml = choices.length
        ? `<ul class="tree-choices-list">
            ${choices
              .map((ch) => {
                const wasTaken = takenSet.has(ch.id);
                const label = interpolateText(pickText(ch.label, lang), save);
                const nextDiscovered = ch.nextScene && discovered.has(ch.nextScene);
                const nextTitle = nextDiscovered
                  ? interpolateText(pickText(episode.scenes[ch.nextScene]?.title, lang), save)
                  : '???';
                return `
                  <li class="tree-choice-item ${wasTaken ? 'is-taken' : ''}">
                    <span class="tree-choice-marker">${wasTaken ? '●' : '○'}</span>
                    <span class="tree-choice-text">${escapeHtml(label)}</span>
                    ${ch.nextScene ? `<span class="tree-choice-arrow">→ ${escapeHtml(nextTitle)}</span>` : ''}
                  </li>
                `;
              })
              .join('')}
          </ul>`
        : '';

      const replayBtnHtml = firstEmptySlot
        ? `<button type="button" class="btn-ghost tree-replay-btn" data-replay-ep="${escapeHtml(activeEpId)}" data-replay-scene="${escapeHtml(id)}">
             ${escapeHtml(t('treeReplayFromChoice', lang))} (${escapeHtml(t('slotLabel', lang))} ${firstEmptySlot})
           </button>`
        : `<button type="button" class="btn-ghost tree-replay-btn" disabled title="${escapeHtml(t('treeNoEmptySlot', lang))}">
             ${escapeHtml(t('treeNoEmptySlot', lang))}
           </button>`;

      return `
        <article class="tree-node is-discovered ${isCurrent ? 'is-current' : ''} ${scene.isEnding ? 'is-ending' : ''}" data-tree-scene="${escapeHtml(id)}">
          <div class="tree-node-top">
            <span class="tree-step-badge">#${idx + 1}</span>
            <span class="tree-loc-pill">${escapeHtml(location)}</span>
            ${isCurrent ? `<span class="season-pill season-pill-free">${escapeHtml(t('treeCurrentScene', lang))}</span>` : ''}
            ${scene.isEnding ? `<span class="season-pill season-pill-finale">${escapeHtml(t('treeEndingBadge', lang))}</span>` : ''}
          </div>
          <h3 class="tree-node-title">${escapeHtml(title)}</h3>
          ${choicesHtml}
          <div class="tree-node-actions">
            ${replayBtnHtml}
          </div>
        </article>
      `;
    })
    .join('');

  containerEl.innerHTML = `
    <div class="choice-tree-shell" dir="${isRtl ? 'rtl' : 'ltr'}">
      <div class="tree-header">
        <div>
          <p class="eyebrow">${escapeHtml(t('treeEyebrow', lang))}</p>
          <h2>${escapeHtml(pickText(episode.title, lang))}</h2>
        </div>
        <div class="tree-counters">
          <span class="episode-badge">${escapeHtml(t('treeScenesCounter', lang))}: ${discoveredCount}/${totalScenes}</span>
          <span class="episode-badge">${escapeHtml(t('treeEpEndingsCounter', lang))}: ${discoveredEndings}/${endingNodes.length}</span>
          <span class="season-pill season-pill-finale">${escapeHtml(t('treeTrilogyEndingsCounter', lang))}: ${trilogyEndingsFound}/4</span>
        </div>
      </div>

      <div class="tree-episodes-bar" role="tablist" aria-label="${escapeHtml(t('treeNav', lang))}">
        ${epPillsHtml}
      </div>

      <p class="tree-safety-note">${escapeHtml(t('treeCopyNote', lang))}</p>

      <div class="tree-nodes-list">
        ${nodesHtml}
      </div>

      <div class="tree-footer">
        <button id="btn-tree-return" class="btn-ghost" type="button">${escapeHtml(t('returnToGame', lang))}</button>
      </div>
    </div>
  `;

  containerEl.querySelectorAll('[data-tree-ep]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectEpisode?.(btn.dataset.treeEp));
  });

  containerEl.querySelectorAll('[data-replay-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onReplayFromScene?.({
        episodeId: btn.dataset.replayEp,
        sceneId: btn.dataset.replayScene
      });
    });
  });

  containerEl.querySelector('#btn-tree-return')?.addEventListener('click', () => onBack?.());
}
