import { pickText, t, escapeHtml } from './i18n.js';
import { COUNTRY_DOSSIERS, getDynamicFutureText } from './countryDossiers.js';

// Robinson projection constants (matching assets/data/world-geo.json compiler)
const PLEN = [
  1.0000, 0.9986, 0.9954, 0.9900, 0.9822, 0.9730, 0.9600, 0.9427, 0.9216,
  0.8962, 0.8679, 0.8350, 0.7986, 0.7597, 0.7186, 0.6732, 0.6213, 0.5722, 0.5322
];
const PDFE = [
  0.0000, 0.0620, 0.1240, 0.1860, 0.2480, 0.3100, 0.3720, 0.4340, 0.4958,
  0.5571, 0.6176, 0.6769, 0.7346, 0.7903, 0.8435, 0.8936, 0.9394, 0.9761, 1.0000
];

function robinsonRaw(lon, lat) {
  const clampedLat = Math.max(-90, Math.min(90, lat));
  const absLat = Math.abs(clampedLat);
  const idx = Math.min(17, Math.floor(absLat / 5));
  const frac = (absLat - idx * 5) / 5;
  const plen = PLEN[idx] + (PLEN[idx + 1] - PLEN[idx]) * frac;
  const pdfe = PDFE[idx] + (PDFE[idx + 1] - PDFE[idx]) * frac;
  return [(lon / 180) * plen, (clampedLat >= 0 ? 1 : -1) * pdfe * 0.5072];
}

const [, Y_MAX] = robinsonRaw(0, 84);
const [, Y_MIN] = robinsonRaw(0, -58);
const PAD_X = 22;
const PAD_Y = 18;
const PROJ_W = 1000 - PAD_X * 2;
const PROJ_H = 500 - PAD_Y * 2;

export function projectRobinson(lon, lat) {
  const [rx, ry] = robinsonRaw(lon, lat);
  const x = PAD_X + ((rx + 1) / 2) * PROJ_W;
  const y = PAD_Y + ((Y_MAX - ry) / (Y_MAX - Y_MIN)) * PROJ_H;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Major world metropolises for orbital night-lights effect
const NIGHT_LIGHTS = [
  // Europe & Mediterranean
  [2.35, 48.85], [-0.12, 51.51], [-3.7, 40.42], [12.5, 41.9], [13.4, 52.52],
  [4.9, 52.37], [23.72, 37.98], [28.97, 41.01], [37.62, 55.75], [18.06, 59.33],
  [-9.14, 38.72], [2.17, 41.38], [9.19, 45.46], [21.01, 52.23], [30.52, 50.45],
  // Africa & Middle East
  [31.23, 30.04], [-7.59, 33.57], [3.05, 36.75], [10.18, 36.8], [3.38, 6.52],
  [28.04, -26.2], [36.82, -1.29], [55.27, 25.2], [46.67, 24.71], [51.39, 35.69],
  [35.5, 33.89], [39.17, 21.54],
  // Asia & Pacific
  [72.88, 19.07], [77.21, 28.61], [88.36, 22.57], [100.5, 13.75], [103.82, 1.35],
  [106.84, -6.2], [121.47, 31.23], [116.4, 39.9], [114.17, 22.32], [126.98, 37.56],
  [135.5, 34.69], [120.98, 14.6], [151.21, -33.86], [144.96, -37.81], [174.76, -36.85],
  // Americas
  [-74.0, 40.71], [-118.24, 34.05], [-87.63, 41.88], [-79.38, 43.65], [-99.13, 19.43],
  [-80.19, 25.76], [-122.42, 37.77], [-46.63, -23.55], [-43.17, -22.91], [-58.38, -34.6],
  [-77.04, -12.05], [-74.07, 4.71], [-70.66, -33.45]
];

export const WORLD_ZONES = [
  {
    id: 'ep01-marseille',
    season: 1,
    previewImage: './assets/images/marseille.webp',
    lon: 5.3698,
    lat: 43.2965,
    coordsText: '43.30°N · 05.37°E',
    labelOffset: { dx: -78, dy: 4, anchor: 'end' },
    focusZoom: 2.8,
    status: 'available',
    episodeNumber: 1,
    name: {
      fr: 'Marseille, France',
      en: 'Marseille, France',
      es: 'Marsella, Francia',
      it: 'Marsiglia, Francia',
      ar: 'مرسيليا، فرنسا'
    },
    shortName: {
      fr: 'MARSEILLE',
      en: 'MARSEILLE',
      es: 'MARSELLA',
      it: 'MARSIGLIA',
      ar: 'مرسيليا'
    },
    title: {
      fr: 'Épisode 1 : La Survie',
      en: 'Episode 1: Survival',
      es: 'Episodio 1: La Supervivencia',
      it: 'Episodio 1: La Sopravvivenza',
      ar: 'الحلقة 1: البقاء'
    },
    brief: {
      fr: 'Quartiers populaires, port autonome et factures impayées. Le point de départ de Léo et Karim.',
      en: 'Working-class streets, harbor tensions, and overdue bills. Where Léo and Karim begin.',
      es: 'Barrios obreros, puerto y facturas pendientes. El punto de partida de Léo y Karim.',
      it: 'Quartieri popolari, porto e bollette arretrate. Il punto di partenza di Léo e Karim.',
      ar: 'الأحياء الشعبية والميناء والفواتير المتأخرة. نقطة انطلاق ليو وكريم.'
    }
  },
  {
    id: 'ep02-corse',
    season: 2,
    previewImage: './assets/world/decors/decor_corse_port.jpg',
    lon: 9.0129,
    lat: 42.0396,
    coordsText: '42.04°N · 09.01°E',
    labelOffset: { dx: -24, dy: 34, anchor: 'end' },
    focusZoom: 3.1,
    status: 'available',
    episodeNumber: 2,
    name: { fr: 'Corse, France', en: 'Corsica, France', es: 'Córcega, Francia', it: 'Corsica, Francia', ar: 'كورسيكا، فرنسا' },
    shortName: { fr: 'CORSE', en: 'CORSICA', es: 'CÓRCEGA', it: 'CORSICA', ar: 'كورسيكا' },
    title: { fr: 'Arc Corse : Clans & Justice', en: 'Corsica Arc: Clans & Justice', es: 'Arco Córcega', it: 'Arco Corsica', ar: 'فصل كورسيكا' },
    brief: { fr: 'Clans Santoni-Valli, Rocca-Nera et la Juge Hélène Orsini.', en: 'Santoni-Valli, Rocca-Nera clans & Judge Hélène Orsini.', es: 'Clanes corsos y la jueza Orsini.', it: 'Clan corsi e il giudice Orsini.', ar: 'عشائر كورسيكا والقاضية أورسيني.' }
  },
  {
    id: 'ep02-naples',
    season: 1,
    previewImage: './assets/decors/decor_naples.jpg',
    lon: 14.2681,
    lat: 40.8518,
    coordsText: '40.85°N · 14.27°E',
    labelOffset: { dx: 56, dy: 34, anchor: 'start' },
    focusZoom: 2.8,
    status: 'available',
    episodeNumber: 2,
    name: {
      fr: 'Naples, Italie',
      en: 'Naples, Italy',
      es: 'Nápoles, Italia',
      it: 'Napoli, Italia',
      ar: 'نابولي، إيطاليا'
    },
    shortName: {
      fr: 'NAPLES',
      en: 'NAPLES',
      es: 'NÁPOLES',
      it: 'NAPOLI',
      ar: 'نابولي'
    },
    title: {
      fr: 'Épisode 2 : Routes Maritimes',
      en: 'Episode 2: Maritime Routes',
      es: 'Episodio 2: Rutas Marítimas',
      it: 'Episodio 2: Rotte Marittime',
      ar: 'الحلقة 2: الطرق البحرية'
    },
    brief: {
      fr: 'Conteneurs détournés entre la Méditerranée et les clans napolitains. Coopération policière ou pacte mafieux.',
      en: 'Diverted shipping containers across the Mediterranean. Cross-border police work or mafia pact.',
      es: 'Contenedores desviados en el Mediterráneo. Cooperación policial o pacto mafioso.',
      it: 'Container dirottati nel Mediterraneo. Cooperazione di polizia o patto mafioso.',
      ar: 'حاويات محوّلة عبر المتوسط. تعاون شرطي أو تحالف مع المافيا.'
    }
  },
  {
    id: 'crisis-redsea',
    season: 1,
    previewImage: './assets/decors/decor_mer_rouge.jpg',
    lon: 39.2,
    lat: 19.5,
    coordsText: '19.50°N · 39.20°E',
    labelOffset: { dx: -56, dy: 30, anchor: 'end' },
    focusZoom: 2.5,
    status: 'available',
    isCrisis: true,
    episodeNumber: 3,
    name: {
      fr: 'Zone de Crise · Mer Rouge',
      en: 'Crisis Zone · Red Sea',
      es: 'Zona de Crisis · Mar Rojo',
      it: 'Zona di Crisi · Mar Rosso',
      ar: 'منطقة أزمة · البحر الأحمر'
    },
    shortName: {
      fr: 'MER ROUGE',
      en: 'RED SEA',
      es: 'MAR ROJO',
      it: 'MAR ROSSO',
      ar: 'البحر الأحمر'
    },
    title: {
      fr: 'Épisode 3 : Zone de Crise (Mer Rouge)',
      en: 'Episode 3: Crisis Zone (Red Sea)',
      es: 'Episodio 3: Zona de Crisis (Mar Rojo)',
      it: 'Episodio 3: Zona di Crisi (Mar Rosso)',
      ar: 'الحلقة 3: منطقة الأزمة (البحر الأحمر)'
    },
    brief: {
      fr: 'Module extensible inspiré de l’actualité : missions humanitaires, embargos et trafics de crise.',
      en: 'Expandable real-world module: humanitarian corridors, embargoes, and crisis smuggling.',
      es: 'Módulo ampliable inspirado en la actualidad: corredores humanitarios y contrabando.',
      it: 'Modulo espandibile ispirato all’attualità: corridoi umanitari e traffici di crisi.',
      ar: 'وحدة قابلة للتوسع مستوحاة من الأحداث الجارية: ممرات إنسانية وتهريب.'
    }
  },
  {
    id: 'ep03-tokyo',
    season: 1,
    previewImage: './assets/decors/decor_tokyo.jpg',
    lon: 139.6917,
    lat: 35.6895,
    coordsText: '35.69°N · 139.69°E',
    labelOffset: { dx: -48, dy: -26, anchor: 'end' },
    focusZoom: 2.5,
    status: 'available',
    episodeNumber: 4,
    name: {
      fr: 'Tokyo, Japon',
      en: 'Tokyo, Japan',
      es: 'Tokio, Japón',
      it: 'Tokyo, Giappone',
      ar: 'طوكيو، اليابان'
    },
    shortName: {
      fr: 'TOKYO',
      en: 'TOKYO',
      es: 'TOKIO',
      it: 'TOKYO',
      ar: 'طوكيو'
    },
    title: {
      fr: 'Épisode 4 : Flux Silencieux',
      en: 'Episode 4: Silent Flows',
      es: 'Episodio 4: Flujos Silenciosos',
      it: 'Episodio 4: Flussi Silenziosi',
      ar: 'الحلقة 4: التدفقات الصامتة'
    },
    brief: {
      fr: 'Blanchiment haute fréquence, cybercriminalité et tribunal international.',
      en: 'High-frequency laundering, cybercrime, and international tribunal.',
      es: 'Blanqueo de alta frecuencia, ciberdelincuencia y tribunal internacional.',
      it: 'Riciclaggio ad alta frequenza, cybercrimine e tribunale internazionale.',
      ar: 'غسل أموال عالي التردد، جرائم إلكترونية، ومحكمة دولية.'
    }
  },
  {
    id: 'ep05-usa',
    season: 2,
    previewImage: './assets/world/decors/decor_usa_manhattan.jpg',
    lon: -74.006,
    lat: 40.7128,
    coordsText: '40.71°N · 74.01°W',
    labelOffset: { dx: -44, dy: -26, anchor: 'end' },
    focusZoom: 2.5,
    status: 'available',
    episodeNumber: 5,
    name: { fr: 'New York & Miami, USA', en: 'New York & Miami, USA', es: 'Nueva York y Miami', it: 'New York e Miami', ar: 'نيويورك وميامي' },
    shortName: { fr: 'USA', en: 'USA', es: 'EE. UU.', it: 'USA', ar: 'أمريكا' },
    title: { fr: 'Arc USA : Famille Moretti-Vance', en: 'USA Arc: Moretti-Vance Family', es: 'Arco EE. UU.', it: 'Arco USA', ar: 'فصل أمريكا' },
    brief: { fr: 'Penthouse Manhattan, Marina de Miami et FBI.', en: 'Manhattan penthouse, Miami marina & FBI.', es: 'Manhattan, Miami y el FBI.', it: 'Manhattan, Miami e FBI.', ar: 'مانهاتن وميامي ومكتب التحقيقات.' }
  },
  {
    id: 'ep06-mexico',
    season: 2,
    previewImage: './assets/world/decors/decor_mex_desert.jpg',
    lon: -106.4245,
    lat: 31.6904,
    coordsText: '31.69°N · 106.42°W',
    labelOffset: { dx: -52, dy: 24, anchor: 'end' },
    focusZoom: 2.5,
    status: 'available',
    episodeNumber: 6,
    name: { fr: 'Route du Nord, Mexique', en: 'Northern Route, Mexico', es: 'Ruta del Norte, México', it: 'Rotta Nord, Messico', ar: 'طريق الشمال، المكسيك' },
    shortName: { fr: 'MEXIQUE', en: 'MEXICO', es: 'MÉXICO', it: 'MESSICO', ar: 'المكسيك' },
    title: { fr: 'Arc Mexique : Clan Salazar', en: 'Mexico Arc: Salazar Clan', es: 'Arco México', it: 'Arco Messico', ar: 'فصل المكسيك' },
    brief: { fr: 'Route du désert et Hacienda de nuit.', en: 'Desert highway and midnight Hacienda.', es: 'Desierto y Hacienda nocturna.', it: 'Deserto e Hacienda notturna.', ar: 'طريق الصحراء والهاسييندا.' }
  },
  {
    id: 'ep07-hk',
    season: 2,
    previewImage: './assets/world/decors/decor_hk_macao.jpg',
    lon: 114.1694,
    lat: 22.3193,
    coordsText: '22.32°N · 114.17°E',
    labelOffset: { dx: -54, dy: 24, anchor: 'end' },
    focusZoom: 2.6,
    status: 'available',
    episodeNumber: 7,
    name: { fr: 'Hong Kong & Macao', en: 'Hong Kong & Macau', es: 'Hong Kong y Macao', it: 'Hong Kong e Macao', ar: 'هونغ كونغ وماكاو' },
    shortName: { fr: 'HONG KONG', en: 'HONG KONG', es: 'HONG KONG', it: 'HONG KONG', ar: 'هونغ كونغ' },
    title: { fr: 'Arc Hong Kong : Lotus d’Or', en: 'Hong Kong Arc: Golden Lotus', es: 'Arco Hong Kong', it: 'Arco Hong Kong', ar: 'فصل هونغ كونغ' },
    brief: { fr: 'Salon VIP de Macao et port à conteneurs.', en: 'Macau VIP salon and container port.', es: 'Salón VIP Macao y puerto.', it: 'Salone VIP Macao e porto.', ar: 'صالون ماكاو وميناء الحاويات.' }
  },
  {
    id: 'ep08-east',
    season: 2,
    previewImage: './assets/world/decors/decor_east_snow.jpg',
    lon: 30.5234,
    lat: 50.4501,
    coordsText: '50.45°N · 30.52°E',
    labelOffset: { dx: 52, dy: -28, anchor: 'start' },
    focusZoom: 2.6,
    status: 'available',
    episodeNumber: 8,
    name: { fr: 'Europe de l’Est', en: 'Eastern Europe', es: 'Europa del Este', it: 'Europa dell’Est', ar: 'شرق أوروبا' },
    shortName: { fr: 'EUROPE EST', en: 'EAST EUROPE', es: 'EUROPA ESTE', it: 'EUROPA EST', ar: 'شرق أوروبا' },
    title: { fr: 'Arc Est : Syndicat Volkov', en: 'East Arc: Volkov Syndicate', es: 'Arco Este', it: 'Arco Est', ar: 'فصل شرق أوروبا' },
    brief: { fr: 'Entrepôt sous la neige et club souterrain.', en: 'Snow warehouse and underground club.', es: 'Almacén nevado y club subterráneo.', it: 'Magazzino innevato e club.', ar: 'مستودع الثلج والنادي السري.' }
  },
  {
    id: 'ep09-interpol',
    season: 2,
    previewImage: './assets/world/decors/decor_interpol_hq.jpg',
    lon: 4.8357,
    lat: 45.764,
    coordsText: '45.76°N · 04.84°E',
    labelOffset: { dx: -26, dy: -40, anchor: 'end' },
    focusZoom: 3.0,
    status: 'available',
    episodeNumber: 9,
    name: { fr: 'QG Interpol · Lyon', en: 'Interpol HQ · Lyon', es: 'Cuartel Interpol', it: 'QG Interpol', ar: 'مقر الإنتربول' },
    shortName: { fr: 'INTERPOL', en: 'INTERPOL', es: 'INTERPOL', it: 'INTERPOL', ar: 'الإنتربول' },
    title: { fr: 'Final : Salle de Crise Interpol', en: 'Finale: Interpol Crisis Room', es: 'Final: Sala de Crisis Interpol', it: 'Finale: Sala Crisi Interpol', ar: 'النهاية: غرفة أزمات الإنتربول' },
    brief: { fr: 'Claire Delacroix et l’Agent David Park coordonnent l’opération finale.', en: 'Claire Delacroix & Agent David Park lead the global finale.', es: 'Operación mundial final.', it: 'Operazione globale finale.', ar: 'العملية العالمية النهائية.' }
  },
  {
    id: 'ep10-backlash',
    season: 3,
    previewImage: './assets/decors/decor_tokyo_aube.jpg',
    lon: 6.1432,
    lat: 46.2044,
    coordsText: '46.20°N · 06.14°E',
    labelOffset: { dx: 34, dy: -54, anchor: 'start' },
    focusZoom: 3.0,
    status: 'available',
    episodeNumber: 10,
    name: { fr: 'Genève · Sommet d’Obsidienne', en: 'Geneva · Obsidian Summit', es: 'Ginebra · Cumbre de Obsidiana', it: 'Ginevra · Vertice d’Ossidiana', ar: 'جنيف · قمة الأوبسيديان' },
    shortName: { fr: 'GENÈVE', en: 'GENEVA', es: 'GINEBRA', it: 'GINEVRA', ar: 'جنيف' },
    title: { fr: "Saison 3 : L'Équilibre Final", en: 'Season 3: The Final Balance', es: 'Temporada 3: El Equilibrio Final', it: "Stagione 3: L'Equilibrio Finale", ar: 'الموسم 3: التوازن الأخير' },
    brief: { fr: 'Retour de Flamme, Sommet d’Obsidienne et choix des 4 Vraies Fins.', en: 'The Backlash, Obsidian Summit, and the 4 True Endings.', es: 'El desenlace final con 4 finales verdaderos.', it: 'Il capitolo conclusivo con 4 finali autentici.', ar: 'الفصل الختامي مع 4 نهايات حقيقية.' }
  }
];

const ROUTES = [
  // Season 1: Marseille -> Naples -> Red Sea -> Tokyo
  { id: 'route-mrs-nap', season: 1, from: 'ep01-marseille', to: 'ep02-naples', lift: -10, dur: '2.8s' },
  { id: 'route-nap-red', season: 1, from: 'ep02-naples', to: 'crisis-redsea', lift: -24, dur: '4.4s' },
  { id: 'route-red-tok', season: 1, from: 'crisis-redsea', to: 'ep03-tokyo', lift: -56, dur: '5.4s' },
  // Season 2: Corsica -> USA -> Mexico -> Hong Kong -> East Europe -> Interpol
  { id: 'route-cor-usa', season: 2, from: 'ep02-corse', to: 'ep05-usa', lift: -36, dur: '4.8s' },
  { id: 'route-usa-mex', season: 2, from: 'ep05-usa', to: 'ep06-mexico', lift: 18, dur: '3.6s' },
  { id: 'route-mex-hk', season: 2, from: 'ep06-mexico', to: 'ep07-hk', lift: 44, dur: '6.2s' },
  { id: 'route-hk-east', season: 2, from: 'ep07-hk', to: 'ep08-east', lift: -36, dur: '4.6s' },
  { id: 'route-east-int', season: 2, from: 'ep08-east', to: 'ep09-interpol', lift: -22, dur: '4.0s' },
  // Season 3: Interpol -> Geneva Obsidian Summit
  { id: 'route-int-gen', season: 3, from: 'ep09-interpol', to: 'ep10-backlash', lift: -16, dur: '2.8s' }
];

let cachedGeoData = null;

async function loadWorldGeo() {
  if (cachedGeoData) return cachedGeoData;
  const res = await fetch('./assets/data/world-geo.json');
  if (!res.ok) throw new Error('Failed to load local world-geo.json');
  cachedGeoData = await res.json();
  return cachedGeoData;
}

function makeArcPath(p1, p2, lift = -30) {
  const mx = (p1[0] + p2[0]) / 2;
  const my = (p1[1] + p2[1]) / 2 + lift;
  return `M${p1[0]},${p1[1]} Q${mx.toFixed(1)},${my.toFixed(1)} ${p2[0]},${p2[1]}`;
}

function getZoneColor(zone) {
  if (zone.isCrisis || zone.status === 'crisis') return '#ef4444';
  if (zone.season === 3) return '#c084fc';
  if (zone.season === 2) return '#38bdf8';
  return '#f59e0b';
}

export async function renderWorldMap({ canvasEl, dossierEl, statsEl, save, lang, initialZoneId = null, onLaunchEpisode }) {
  const geo = await loadWorldGeo();
  const balance = save?.worldBalance ?? 50;
  const completed = save?.completedEpisodes || [];

  // Balance ambient tint (0 = crimson evil, 50 = balanced amber/cyan, 100 = bright order cyan)
  const balanceHue = balance >= 55 ? '#38bdf8' : balance <= 45 ? '#ef4444' : '#f59e0b';
  const balanceGlowOpacity = balance >= 55 || balance <= 45 ? '0.16' : '0.09';

  const projectedZones = WORLD_ZONES.map((z) => {
    const [x, y] = projectRobinson(z.lon, z.lat);
    return { ...z, x, y };
  });
  const zoneById = Object.fromEntries(projectedZones.map((z) => [z.id, z]));

  let selectedId = initialZoneId || save?.episodeId || 'ep01-marseille';
  let activeTimeTab = 'future';

  // Camera state in SVG viewBox coordinates (full world: 0, 0, 1000, 500)
  const FULL_W = 1000;
  const FULL_H = 500;
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4.2;

  const cam = { x: 0, y: 0, w: FULL_W, h: FULL_H };
  let animRaf = null;
  let isDragging = false;
  let dragMoved = false;
  let dragStart = { px: 0, py: 0, vx: 0, vy: 0 };

  function clampCamera(x, y, w, h) {
    const cw = Math.max(FULL_W / MAX_ZOOM, Math.min(FULL_W / MIN_ZOOM, w));
    const ch = (cw / FULL_W) * FULL_H;
    const cx = Math.max(0, Math.min(FULL_W - cw, x));
    const cy = Math.max(0, Math.min(FULL_H - ch, y));
    return { x: cx, y: cy, w: cw, h: ch };
  }

  function applyViewBox(svgEl) {
    svgEl.setAttribute('viewBox', `${cam.x.toFixed(2)} ${cam.y.toFixed(2)} ${cam.w.toFixed(2)} ${cam.h.toFixed(2)}`);
    const zoom = FULL_W / cam.w;
    const invScale = 1 / Math.pow(zoom, 0.62);
    svgEl.querySelectorAll('.zoom-scale').forEach((el) => {
      el.setAttribute('transform', `scale(${invScale.toFixed(3)})`);
    });
  }

  function animateCameraTo(svgEl, target, durationMs = 460) {
    if (animRaf) cancelAnimationFrame(animRaf);
    const start = { ...cam };
    const end = clampCamera(target.x, target.y, target.w, target.h);
    const t0 = performance.now();

    function step(now) {
      const p = Math.min(1, (now - t0) / durationMs);
      const ease = 1 - Math.pow(1 - p, 3);
      cam.x = start.x + (end.x - start.x) * ease;
      cam.y = start.y + (end.y - start.y) * ease;
      cam.w = start.w + (end.w - start.w) * ease;
      cam.h = start.h + (end.h - start.h) * ease;
      applyViewBox(svgEl);
      if (p < 1) {
        animRaf = requestAnimationFrame(step);
      } else {
        animRaf = null;
      }
    }
    animRaf = requestAnimationFrame(step);
  }

  function focusOnZone(svgEl, zone) {
    const z = zone.focusZoom || 2.5;
    const tw = FULL_W / z;
    const th = FULL_H / z;
    animateCameraTo(svgEl, {
      x: zone.x - tw / 2,
      y: zone.y - th / 2,
      w: tw,
      h: th
    });
  }

  function resetCamera(svgEl) {
    animateCameraTo(svgEl, { x: 0, y: 0, w: FULL_W, h: FULL_H });
  }

  function zoomBy(svgEl, factor, anchorNormX = 0.5, anchorNormY = 0.5) {
    const nextW = cam.w / factor;
    const nextH = (nextW / FULL_W) * FULL_H;
    const clamped = clampCamera(
      cam.x + (cam.w - nextW) * anchorNormX,
      cam.y + (cam.h - nextH) * anchorNormY,
      nextW,
      nextH
    );
    animateCameraTo(svgEl, clamped, 220);
  }

  // Header stats badge
  statsEl.innerHTML = `
    <span class="episode-badge map-stat-pill">
      <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" fill="none" stroke="${balanceHue}" stroke-width="1.5"/><circle cx="6" cy="6" r="1.8" fill="${balanceHue}"/></svg>
      ${t('hudBalance', lang)}: ${balance}%
    </span>
  `;

  // Night lights SVG circles
  const nightLightsMarkup = NIGHT_LIGHTS.map(([lon, lat]) => {
    const [nx, ny] = projectRobinson(lon, lat);
    return `<circle cx="${nx}" cy="${ny}" r="1.15" fill="#fde68a" opacity="0.72"/>
            <circle cx="${nx}" cy="${ny}" r="3.2" fill="#f59e0b" opacity="0.14"/>`;
  }).join('');

  // Parallels & meridians graticule
  const parallelsMarkup = geo.parallels
    .map(
      (p) => `
      <path d="${p.d}" fill="none" stroke="${p.lat === 0 ? 'rgba(56,189,248,0.22)' : 'rgba(148,197,255,0.08)'}" stroke-width="${p.lat === 0 ? '0.8' : '0.5'}" stroke-dasharray="${p.lat === 0 ? '4 3' : 'none'}"/>
      <text x="${Math.max(4, p.x - 16)}" y="${p.y + 3}" fill="rgba(148,163,184,0.45)" font-size="6.5" font-family="ui-monospace,Consolas,monospace">${p.label}</text>
    `
    )
    .join('');

  const meridiansMarkup = geo.meridians
    .map(
      (m) => `
      <path d="${m.d}" fill="none" stroke="${m.lon === 0 ? 'rgba(56,189,248,0.18)' : 'rgba(148,197,255,0.07)'}" stroke-width="0.5"/>
      <text x="${m.x}" y="12" text-anchor="middle" fill="rgba(148,163,184,0.45)" font-size="6.5" font-family="ui-monospace,Consolas,monospace">${m.label}</text>
    `
    )
    .join('');

  // Geodesic routes markup (Season 1 = amber, Season 2 = cyan)
  const routesMarkup = ROUTES.map((r) => {
    const p1 = zoneById[r.from];
    const p2 = zoneById[r.to];
    const d = makeArcPath([p1.x, p1.y], [p2.x, p2.y], r.lift);
    const glowStroke = r.season === 3 ? '#c084fc' : r.season === 2 ? '#38bdf8' : '#f59e0b';
    const lineStroke = r.season === 3 ? '#e9d5ff' : r.season === 2 ? '#7dd3fc' : '#fcd34d';
    const dotFill = r.season === 3 ? '#f3e8ff' : r.season === 2 ? '#bae6fd' : '#fef08a';
    return `
      <g class="map-route" data-route-id="${r.id}" data-season="${r.season}" data-from="${r.from}" data-to="${r.to}">
        <path class="route-glow" d="${d}" fill="none" stroke="${glowStroke}" stroke-width="3.0" opacity="0.15" stroke-linecap="round"/>
        <path class="route-line" d="${d}" fill="none" stroke="${lineStroke}" stroke-width="1.15" stroke-dasharray="4 4" opacity="0.68"/>
        <circle r="2.2" fill="${dotFill}" filter="url(#pulseGlow)">
          <animateMotion dur="${r.dur}" repeatCount="indefinite" path="${d}"/>
        </circle>
      </g>
    `;
  }).join('');

  // Crisis Red Sea thermal aura
  const redSea = zoneById['crisis-redsea'];
  const crisisAuraMarkup = redSea
    ? `
      <g class="crisis-thermal" transform="translate(${redSea.x}, ${redSea.y})">
        <circle r="34" fill="url(#crisisThermalGrad)" opacity="0.85">
          <animate attributeName="r" values="26;38;26" dur="3.4s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.65;0.95;0.65" dur="3.4s" repeatCount="indefinite"/>
        </circle>
        <circle r="10" fill="none" stroke="#ef4444" stroke-width="0.9" opacity="0.7">
          <animate attributeName="r" values="8;34" dur="2.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.8;0" dur="2.6s" repeatCount="indefinite"/>
        </circle>
        <circle r="10" fill="none" stroke="#f87171" stroke-width="0.7" opacity="0.5">
          <animate attributeName="r" values="8;34" begin="1.3s" dur="2.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.65;0" begin="1.3s" dur="2.6s" repeatCount="indefinite"/>
        </circle>
      </g>
    `
    : '';

  function buildMarkersMarkup() {
    return projectedZones
      .map((z) => {
        const isSelected = z.id === selectedId;
        const isDone = completed.includes(z.id);
        const color = getZoneColor(z, isSelected, isDone);
        const label = `S${z.season || 1} · ${pickText(z.shortName, lang)}`;
        const { dx, dy, anchor } = z.labelOffset;
        const elbowX = dx > 0 ? dx * 0.48 : dx * 0.48;
        const boxW = Math.max(66, label.length * 6.0 + 16);
        const boxX = anchor === 'end' ? dx - boxW : dx;
        const textX = anchor === 'end' ? dx - 7 : dx + 7;

        return `
          <g class="map-pin ${isSelected ? 'is-selected' : ''}" data-zone-id="${z.id}" transform="translate(${z.x}, ${z.y})">
            <g class="zoom-scale">
              <!-- Leader line for guaranteed anti-overlap -->
              <polyline points="0,0 ${elbowX.toFixed(1)},${dy} ${dx},${dy}" fill="none" stroke="${color}" stroke-width="0.95" opacity="${isSelected ? '0.95' : '0.68'}"/>
              <circle cx="${dx}" cy="${dy}" r="1.5" fill="${color}"/>

              <!-- Tactical callout pill -->
              <g class="pin-label-group">
                <rect x="${boxX}" y="${dy - 9}" width="${boxW}" height="18" rx="3" fill="rgba(7, 12, 22, 0.92)" stroke="${color}" stroke-width="${isSelected ? '1.2' : '0.75'}" stroke-opacity="${isSelected ? '0.95' : '0.55'}"/>
                <rect x="${anchor === 'end' ? boxX + boxW - 2.5 : boxX}" y="${dy - 9}" width="2.5" height="18" rx="1" fill="${color}"/>
                <text x="${textX}" y="${dy + 3}" text-anchor="${anchor}" fill="#f8fafc" font-size="8.2" font-weight="700" letter-spacing="0.06em" font-family="ui-monospace,Consolas,monospace">${label}</text>
              </g>

              <!-- Marker halo & tactical reticle -->
              <circle r="${isSelected ? 11 : 8}" fill="${color}" opacity="0.18"/>
              <circle class="pulse" r="5" style="stroke:${color}"/>
              ${
                isSelected
                  ? `<circle r="9.5" fill="none" stroke="${color}" stroke-width="1" stroke-dasharray="3 2.5" opacity="0.95"/>`
                  : ''
              }
              <circle r="${isSelected ? 4.8 : 3.8}" fill="${color}" stroke="#060a12" stroke-width="1.5"/>
              <circle r="1.5" fill="#ffffff" opacity="0.92"/>
              <!-- Generous invisible hit area -->
              <circle r="8.5" fill="transparent"/>
            </g>
          </g>
        `;
      })
      .join('');
  }

  // Inject SVG + floating pure-SVG map controls
  canvasEl.innerHTML = `
    <div class="map-toolbar" role="toolbar" aria-label="Map controls">
      <button type="button" class="map-ctrl-btn" id="map-zoom-in" title="${t('mapZoomIn', lang)}" aria-label="${t('mapZoomIn', lang)}">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="8" y1="3.5" x2="8" y2="12.5"/><line x1="3.5" y1="8" x2="12.5" y2="8"/></svg>
      </button>
      <button type="button" class="map-ctrl-btn" id="map-zoom-out" title="${t('mapZoomOut', lang)}" aria-label="${t('mapZoomOut', lang)}">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="3.5" y1="8" x2="12.5" y2="8"/></svg>
      </button>
      <button type="button" class="map-ctrl-btn" id="map-reset" title="${t('mapResetView', lang)}" aria-label="${t('mapResetView', lang)}">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.5"/><line x1="2.5" y1="8" x2="13.5" y2="8"/><ellipse cx="8" cy="8" rx="2.6" ry="5.5"/></svg>
      </button>
    </div>

    <div class="map-legend">
      <span class="legend-item"><i class="legend-dot" style="background:#f59e0b"></i>${t('mapLegendS1', lang)}</span>
      <span class="legend-item"><i class="legend-dot" style="background:#38bdf8"></i>${t('mapLegendS2', lang)}</span>
      <span class="legend-item"><i class="legend-dot" style="background:#c084fc"></i>${t('mapLegendS3', lang)}</span>
      <span class="legend-item"><i class="legend-dot" style="background:#ef4444"></i>${t('statusCrisis', lang)}</span>
    </div>

    <svg id="world-map-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${t('worldMapTitle', lang)}">
      <defs>
        <radialGradient id="oceanBathymetry" cx="52%" cy="44%" r="65%">
          <stop offset="0%" stop-color="#0d223d"/>
          <stop offset="48%" stop-color="#081629"/>
          <stop offset="100%" stop-color="#040a14"/>
        </radialGradient>

        <radialGradient id="balanceAmbient" cx="50%" cy="48%" r="55%">
          <stop offset="0%" stop-color="${balanceHue}" stop-opacity="${balanceGlowOpacity}"/>
          <stop offset="100%" stop-color="${balanceHue}" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="landSurface" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1b293d"/>
          <stop offset="50%" stop-color="#142031"/>
          <stop offset="100%" stop-color="#0e1726"/>
        </linearGradient>

        <pattern id="topoTexture" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 6 Q3 4 6 6 T12 6" fill="none" stroke="rgba(148,197,255,0.045)" stroke-width="0.6"/>
          <circle cx="3" cy="3" r="0.45" fill="rgba(148,197,255,0.05)"/>
        </pattern>

        <radialGradient id="crisisThermalGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ef4444" stop-opacity="0.58"/>
          <stop offset="45%" stop-color="#dc2626" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0"/>
        </radialGradient>

        <linearGradient id="radarSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
          <stop offset="80%" stop-color="#38bdf8" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0.18"/>
        </linearGradient>

        <filter id="coastGlow" x="-4%" y="-4%" width="108%" height="108%">
          <feGaussianBlur stdDeviation="1.4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <filter id="pulseGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="1.6" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>

        <clipPath id="globeClip">
          <path d="${geo.globeOutline}"/>
        </clipPath>
      </defs>

      <!-- Deep Space / Outer Vignette -->
      <rect width="1000" height="500" fill="#040811"/>

      <!-- Clipped Robinson Ocean & Tactical Layers -->
      <g clip-path="url(#globeClip)">
        <rect width="1000" height="500" fill="url(#oceanBathymetry)"/>
        <rect width="1000" height="500" fill="url(#balanceAmbient)"/>

        <!-- Subtle bathymetric depth rings -->
        <g fill="none" stroke="rgba(56,189,248,0.045)" stroke-width="0.7">
          <ellipse cx="320" cy="240" rx="140" ry="95"/>
          <ellipse cx="320" cy="240" rx="95" ry="60"/>
          <ellipse cx="760" cy="310" rx="165" ry="90"/>
          <ellipse cx="635" cy="305" rx="95" ry="58"/>
        </g>

        <!-- Lat/Lon Graticule -->
        <g class="graticule">
          ${parallelsMarkup}
          ${meridiansMarkup}
        </g>

        <!-- Subtle Orbital Satellite Radar Sweep -->
        <rect x="-180" y="0" width="180" height="500" fill="url(#radarSweepGrad)">
          <animate attributeName="x" from="-180" to="1040" dur="14s" repeatCount="indefinite"/>
        </rect>

        <!-- Continents: Coastline Glow + Dark Surface + Topographic Texture -->
        <path d="${geo.landPath}" fill="none" stroke="#38bdf8" stroke-width="1.35" stroke-opacity="0.45" filter="url(#coastGlow)"/>
        <path d="${geo.landPath}" fill="url(#landSurface)" stroke="#7dd3fc" stroke-width="0.65" stroke-opacity="0.58"/>
        <path d="${geo.landPath}" fill="url(#topoTexture)" pointer-events="none"/>

        <!-- Fine Translucent National Borders -->
        <path d="${geo.bordersPath}" fill="none" stroke="rgba(186, 230, 253, 0.16)" stroke-width="0.45"/>

        <!-- Night-time Metropolis Lights -->
        <g class="night-lights" pointer-events="none">
          ${nightLightsMarkup}
        </g>

        <!-- Red Sea Thermal Crisis Aura -->
        ${crisisAuraMarkup}

        <!-- Animated Geodesic Routes -->
        <g class="routes-layer">
          ${routesMarkup}
        </g>
      </g>

      <!-- Robinson Globe Outer Frame -->
      <path d="${geo.globeOutline}" fill="none" stroke="rgba(125, 211, 252, 0.28)" stroke-width="1.1"/>

      <!-- Tactical City Markers & Anti-Overlap Labels -->
      <g id="map-markers-layer">
        ${buildMarkersMarkup()}
      </g>
    </svg>
  `;

  const svgEl = canvasEl.querySelector('#world-map-svg');
  const markersLayer = canvasEl.querySelector('#map-markers-layer');

  function updateDossier() {
    const zone = zoneById[selectedId] || projectedZones[0];
    const dossier = COUNTRY_DOSSIERS[zone.id];
    const statusLabel =
      zone.status === 'available'
        ? t('statusAvailable', lang)
        : zone.status === 'crisis'
          ? t('statusCrisis', lang)
          : t('statusUpcoming', lang);
    const statusClass =
      zone.status === 'crisis'
        ? 'badge-evil'
        : zone.status === 'available'
          ? 'episode-badge'
          : 'badge-good';

    const tabText =
      activeTimeTab === 'past'
        ? pickText(dossier?.past, lang)
        : activeTimeTab === 'present'
          ? pickText(dossier?.present, lang)
          : getDynamicFutureText(zone.id, save, lang);

    dossierEl.innerHTML = `
      ${
        zone.previewImage
          ? `<div class="dossier-preview-wrap"><img id="dossier-preview-img" class="dossier-preview-img" src="${escapeHtml(zone.previewImage)}" alt="${escapeHtml(pickText(zone.name, lang))}" /></div>`
          : ''
      }
      <div class="dossier-top-row">
        <span class="season-pill ${zone.season === 3 ? 'season-pill-finale' : zone.season === 2 ? 'season-pill-premium' : 'season-pill-free'}">${escapeHtml(t(zone.season === 3 ? 'season3Badge' : zone.season === 2 ? 'season2Badge' : 'season1Badge', lang))}</span>
        <span class="dossier-coords">${escapeHtml(zone.coordsText)}</span>
      </div>
      <h3 class="dossier-city">${escapeHtml(pickText(zone.name, lang))}</h3>
      <p class="dossier-ep-title">${escapeHtml(pickText(zone.title, lang))}</p>

      <div class="ppf-tabs" role="tablist">
        <button type="button" class="ppf-tab ${activeTimeTab === 'past' ? 'active' : ''}" data-ppf="past">${escapeHtml(t('dossierPast', lang))}</button>
        <button type="button" class="ppf-tab ${activeTimeTab === 'present' ? 'active' : ''}" data-ppf="present">${escapeHtml(t('dossierPresent', lang))}</button>
        <button type="button" class="ppf-tab ${activeTimeTab === 'future' ? 'active' : ''}" data-ppf="future">${escapeHtml(t('dossierFuture', lang))}</button>
      </div>
      <p class="dossier-brief ppf-content">${escapeHtml(tabText || pickText(zone.brief, lang))}</p>

      <div class="dossier-telemetry">
        <div class="telemetry-row">
          <span>${t('hudBalance', lang)}</span>
          <strong>${balance}%</strong>
        </div>
        <div class="telemetry-bar">
          <div class="telemetry-fill" style="width:${balance}%;background:${balanceHue}"></div>
        </div>
      </div>
      <div class="dossier-actions">
        ${
          zone.status === 'available'
            ? `<button id="btn-launch-zone" class="btn-primary" type="button">${t('playEpisode', lang)}</button>`
            : `<button class="btn-ghost" type="button" disabled>${statusLabel}</button>`
        }
        <button id="btn-dossier-world" class="btn-ghost" type="button">${t('mapResetView', lang)}</button>
      </div>
    `;

    dossierEl.querySelectorAll('[data-ppf]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        activeTimeTab = tabBtn.dataset.ppf;
        updateDossier();
      });
    });

    const launchBtn = dossierEl.querySelector('#btn-launch-zone');
    if (launchBtn && onLaunchEpisode) {
      launchBtn.addEventListener('click', () => onLaunchEpisode(zone.id));
    }
    const worldBtn = dossierEl.querySelector('#btn-dossier-world');
    if (worldBtn) {
      worldBtn.addEventListener('click', () => resetCamera(svgEl));
    }
  }

  function highlightConnectedRoutes(zoneId, active) {
    svgEl.querySelectorAll('.map-route').forEach((rEl) => {
      const linked = rEl.dataset.from === zoneId || rEl.dataset.to === zoneId;
      rEl.classList.toggle('route-highlight', active && linked);
    });
  }

  function bindMarkerEvents() {
    markersLayer.querySelectorAll('.map-pin').forEach((pin) => {
      const zId = pin.dataset.zoneId;
      pin.addEventListener('mouseenter', () => highlightConnectedRoutes(zId, true));
      pin.addEventListener('mouseleave', () => highlightConnectedRoutes(zId, false));
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        if (dragMoved) return;
        selectedId = zId;
        markersLayer.innerHTML = buildMarkersMarkup();
        applyViewBox(svgEl);
        bindMarkerEvents();
        updateDossier();
        focusOnZone(svgEl, zoneById[zId]);
      });
    });
  }

  // Toolbar controls
  canvasEl.querySelector('#map-zoom-in').addEventListener('click', () => zoomBy(svgEl, 1.45));
  canvasEl.querySelector('#map-zoom-out').addEventListener('click', () => zoomBy(svgEl, 1 / 1.45));
  canvasEl.querySelector('#map-reset').addEventListener('click', () => resetCamera(svgEl));

  // Mouse wheel zoom centered on cursor
  svgEl.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const rect = svgEl.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const factor = e.deltaY < 0 ? 1.24 : 1 / 1.24;
      zoomBy(svgEl, factor, nx, ny);
    },
    { passive: false }
  );

  // Bounded pointer drag pan
  svgEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.map-pin')) return;
    isDragging = true;
    dragMoved = false;
    dragStart = { px: e.clientX, py: e.clientY, vx: cam.x, vy: cam.y };
    svgEl.classList.add('is-panning');
    svgEl.setPointerCapture(e.pointerId);
  });

  svgEl.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const rect = svgEl.getBoundingClientRect();
    const dxPx = e.clientX - dragStart.px;
    const dyPx = e.clientY - dragStart.py;
    if (Math.hypot(dxPx, dyPx) > 4) dragMoved = true;
    const dxSvg = (dxPx / rect.width) * cam.w;
    const dySvg = (dyPx / rect.height) * cam.h;
    const clamped = clampCamera(dragStart.vx - dxSvg, dragStart.vy - dySvg, cam.w, cam.h);
    cam.x = clamped.x;
    cam.y = clamped.y;
    applyViewBox(svgEl);
  });

  const endPan = () => {
    if (!isDragging) return;
    isDragging = false;
    svgEl.classList.remove('is-panning');
  };
  svgEl.addEventListener('pointerup', endPan);
  svgEl.addEventListener('pointercancel', endPan);

  bindMarkerEvents();
  updateDossier();
  applyViewBox(svgEl);
}
