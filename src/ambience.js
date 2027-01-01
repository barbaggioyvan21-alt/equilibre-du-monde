// 100% Procedural Web Audio API Ambience & Music Engine (0 external files, 0 404s, 0 Higgsfield credits)
// - Smooth 1.0s crossfade between scenes (never overlaps two ambiences)
// - Automatic 25% ducking while character MP3 voices or unmuted video dialogue play
// - Instant mute sync with "Son ON / OFF"

const CROSSFADE_SEC = 1.0;
const DUCK_LEVEL = 0.25;

let ctx = null;
let masterGain = null;
let duckGain = null;
let noiseBuffer = null;

let currentKey = null;
let activeScene = null;
let isMuted = false;
let isDucked = false;
let pendingKey = null;

function syncDataset() {
  if (typeof document === 'undefined' || !document.body) return;
  document.body.dataset.ambience = isMuted ? 'muted' : currentKey || 'off';
  document.body.dataset.ambienceKey = currentKey || 'off';
  document.body.dataset.ambienceDucked = String(isDucked);
  document.body.dataset.ambienceMuted = String(isMuted);
}

function ensureContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    duckGain = ctx.createGain();
    masterGain.gain.value = isMuted ? 0 : 1;
    duckGain.gain.value = isDucked ? DUCK_LEVEL : 1;
    duckGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Pre-generate 3s pink-ish noise buffer reused across wind/waves/rain/room tone
    const len = ctx.sampleRate * 3;
    noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.04) * 0.6;
    }
  }
  return ctx;
}

function createNoiseSource(c) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  src.loop = true;
  return src;
}

function buildSoundscape(c, key, dest) {
  const nodes = [];
  const timers = [];

  if (key === 'menu') {
    // Deep geopolitical thriller cinema pad (D2 + A2 + soft E3 through slow lowpass)
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 300;
    lp.connect(dest);

    const freqs = [73.42, 110.0, 164.81];
    const gains = [0.11, 0.075, 0.04];
    freqs.forEach((f, idx) => {
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      g.gain.value = gains[idx];
      osc.connect(g);
      g.connect(lp);
      osc.start();
      nodes.push(osc, g);
    });

    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 90;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();
    nodes.push(lp, lfo, lfoGain);
  } else if (key === 'harbor') {
    // Marseille & Naples: gentle lapping waves + night harbor breeze
    const waves = createNoiseSource(c);
    const waveFilter = c.createBiquadFilter();
    waveFilter.type = 'lowpass';
    waveFilter.frequency.value = 340;
    const waveGain = c.createGain();
    waveGain.gain.value = 0.14;

    const lfo = c.createOscillator();
    const lfoGain = c.createGain();
    lfo.frequency.value = 0.14;
    lfoGain.gain.value = 0.07;
    lfo.connect(lfoGain);
    lfoGain.connect(waveGain.gain);

    waves.connect(waveFilter);
    waveFilter.connect(waveGain);
    waveGain.connect(dest);
    waves.start();
    lfo.start();
    nodes.push(waves, waveFilter, waveGain, lfo, lfoGain);
  } else if (key === 'redsea') {
    // Deep open ocean swell + subtle cargo engine hum
    const swell = createNoiseSource(c);
    const swellFilter = c.createBiquadFilter();
    swellFilter.type = 'lowpass';
    swellFilter.frequency.value = 210;
    const swellGain = c.createGain();
    swellGain.gain.value = 0.15;

    const engine = c.createOscillator();
    const engineGain = c.createGain();
    engine.type = 'sawtooth';
    engine.frequency.value = 52;
    const engineFilter = c.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 120;
    engineGain.gain.value = 0.035;

    swell.connect(swellFilter);
    swellFilter.connect(swellGain);
    swellGain.connect(dest);
    engine.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(dest);

    swell.start();
    engine.start();
    nodes.push(swell, swellFilter, swellGain, engine, engineFilter, engineGain);
  } else if (key === 'tokyo') {
    // Fine continuous night rain + soft distant urban hum
    const rain = createNoiseSource(c);
    const rainFilter = c.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1800;
    rainFilter.Q.value = 0.7;
    const rainGain = c.createGain();
    rainGain.gain.value = 0.085;

    const city = c.createOscillator();
    const cityGain = c.createGain();
    city.type = 'sine';
    city.frequency.value = 92;
    cityGain.gain.value = 0.024;

    rain.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(dest);
    city.connect(cityGain);
    cityGain.connect(dest);

    rain.start();
    city.start();
    nodes.push(rain, rainFilter, rainGain, city, cityGain);
  } else if (key === 'hospital') {
    // Calm hospital room tone + soft spaced heart-monitor beep
    const room = createNoiseSource(c);
    const roomFilter = c.createBiquadFilter();
    roomFilter.type = 'lowpass';
    roomFilter.frequency.value = 260;
    const roomGain = c.createGain();
    roomGain.gain.value = 0.05;
    room.connect(roomFilter);
    roomFilter.connect(roomGain);
    roomGain.connect(dest);
    room.start();
    nodes.push(room, roomFilter, roomGain);

    const beepInterval = setInterval(() => {
      if (!ctx || ctx.state !== 'running') return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'sine';
      osc.frequency.value = 880;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.032, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g);
      g.connect(dest);
      osc.start(now);
      osc.stop(now + 0.11);
    }, 1350);
    timers.push(beepInterval);
  } else if (key === 'prison') {
    // Heavy silent cell rumble + occasional distant metallic resonance
    const rumble = createNoiseSource(c);
    const rumbleFilter = c.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.value = 115;
    const rumbleGain = c.createGain();
    rumbleGain.gain.value = 0.09;
    rumble.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(dest);
    rumble.start();
    nodes.push(rumble, rumbleFilter, rumbleGain);

    const metalInterval = setInterval(() => {
      if (!ctx || ctx.state !== 'running') return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 196;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.025, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
      osc.connect(g);
      g.connect(dest);
      osc.start(now);
      osc.stop(now + 0.7);
    }, 4600);
    timers.push(metalInterval);
  }

  return {
    stop() {
      timers.forEach((t) => clearInterval(t));
      nodes.forEach((n) => {
        try {
          if (typeof n.stop === 'function') n.stop();
        } catch {}
        try {
          n.disconnect();
        } catch {}
      });
    }
  };
}

function teardownScene(sceneObj, fadeSec = CROSSFADE_SEC) {
  if (!sceneObj || !ctx) return;
  const now = ctx.currentTime;
  try {
    sceneObj.gain.gain.cancelScheduledValues(now);
    sceneObj.gain.gain.setValueAtTime(Math.max(0.0001, sceneObj.gain.gain.value), now);
    sceneObj.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
  } catch {}
  setTimeout(() => {
    sceneObj.graph.stop();
    try {
      sceneObj.gain.disconnect();
    } catch {}
  }, Math.round((fadeSec + 0.08) * 1000));
}

export function setAmbience(key) {
  pendingKey = key;
  if (key === currentKey && activeScene) {
    syncDataset();
    return;
  }
  currentKey = key;
  syncDataset();

  const c = ensureContext();
  if (!c) return;

  // Fade out and strictly dispose previous ambience (zero overlap)
  if (activeScene) {
    teardownScene(activeScene, CROSSFADE_SEC);
    activeScene = null;
  }

  if (!key || key === 'off') return;

  const sceneGain = c.createGain();
  const now = c.currentTime;
  sceneGain.gain.setValueAtTime(0.0001, now);
  sceneGain.gain.linearRampToValueAtTime(1.0, now + CROSSFADE_SEC);
  sceneGain.connect(duckGain);

  const graph = buildSoundscape(c, key, sceneGain);
  activeScene = { key, gain: sceneGain, graph };
}

export function unlockAmbienceAudio() {
  const c = ensureContext();
  if (c && c.state === 'suspended') {
    c.resume().catch(() => {});
  }
  if (pendingKey && !activeScene) {
    const target = pendingKey;
    currentKey = null;
    setAmbience(target);
  }
}

export function setAmbienceMuted(muted) {
  isMuted = Boolean(muted);
  syncDataset();
  if (!ctx || !masterGain) return;
  const now = ctx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(masterGain.gain.value, now);
  masterGain.gain.linearRampToValueAtTime(isMuted ? 0.0 : 1.0, now + 0.15);
}

export function setAmbienceDucked(ducked) {
  isDucked = Boolean(ducked);
  syncDataset();
  if (!ctx || !duckGain) return;
  const now = ctx.currentTime;
  duckGain.gain.cancelScheduledValues(now);
  duckGain.gain.setValueAtTime(duckGain.gain.value, now);
  duckGain.gain.linearRampToValueAtTime(isDucked ? DUCK_LEVEL : 1.0, now + (isDucked ? 0.15 : 0.45));
}
