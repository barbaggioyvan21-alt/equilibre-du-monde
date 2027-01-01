// Universal Character Creator — 14 real local portraits (7 origins x 2 genders), 0 Higgsfield credits

export const ORIGINS = [
  {
    id: 'european',
    code: 'eu',
    label: { fr: 'Européen', en: 'European', es: 'Europeo', it: 'Europeo', ar: 'أوروبي' },
    names: {
      male: ['Léo', 'Lucas', 'Matteo', 'Hugo', 'Sébastien', 'Lorenzo'],
      female: ['Elena', 'Clara', 'Sofia', 'Camille', 'Giulia', 'Léa']
    }
  },
  {
    id: 'african',
    code: 'af',
    label: { fr: 'Africain', en: 'African', es: 'Africano', it: 'Africano', ar: 'أفريقي' },
    names: {
      male: ['Moussa', 'Idris', 'Kofi', 'Samba', 'Darius', 'Bakary'],
      female: ['Amina', 'Fatou', 'Awa', 'Zara', 'Nia', 'Mariam']
    }
  },
  {
    id: 'asian',
    code: 'as',
    label: { fr: 'Asiatique', en: 'Asian', es: 'Asiático', it: 'Asiatico', ar: 'آسيوي' },
    names: {
      male: ['Kenji', 'Min-Jun', 'Hiro', 'Lin', 'Sora', 'Ren'],
      female: ['Yuki', 'Mei', 'Hana', 'Ji-Eun', 'Sakura', 'Linh']
    }
  },
  {
    id: 'mena',
    code: 'ma',
    label: { fr: 'Maghrébin / Moyen-Orient', en: 'North African / Middle Eastern', es: 'Magrebí / Oriente Medio', it: 'Magrebino / Medio Oriente', ar: 'مغاربي / شرق أوسطي' },
    names: {
      male: ['Karim', 'Yanis', 'Tariq', 'Sami', 'Rayan', 'Adam'],
      female: ['Nadia', 'Yasmine', 'Inès', 'Leila', 'Salma', 'Amira']
    }
  },
  {
    id: 'latino',
    code: 'la',
    label: { fr: 'Latino', en: 'Latino', es: 'Latino', it: 'Latino', ar: 'لاتيني' },
    names: {
      male: ['Mateo', 'Diego', 'Carlos', 'Rafael', 'Santiago', 'Javier'],
      female: ['Lucia', 'Valeria', 'Camila', 'Isabella', 'Paloma', 'Carmen']
    }
  },
  {
    id: 'indian',
    code: 'in',
    label: { fr: 'Indien / Asie du Sud', en: 'Indian / South Asian', es: 'Indio / Sur de Asia', it: 'Indiano / Asia del Sud', ar: 'هندي / جنوب آسيا' },
    names: {
      male: ['Arjun', 'Rohan', 'Vikram', 'Kabir', 'Dev', 'Aarav'],
      female: ['Priya', 'Ananya', 'Meera', 'Kavya', 'Diya', 'Sana']
    }
  },
  {
    id: 'mixed',
    code: 'me',
    label: { fr: 'Métis', en: 'Mixed Heritage', es: 'Mestizo', it: 'Meticcio', ar: 'مختلط الأصول' },
    names: {
      male: ['Noah', 'Malik', 'Élias', 'Liam', 'Milan', 'Raphaël'],
      female: ['Maya', 'Naomi', 'Alia', 'Soraia', 'Lina', 'Klara']
    }
  }
];

export const PROFESSIONS = {
  good: [
    {
      id: 'firefighter',
      label: { fr: 'Pompier / Secours', en: 'Firefighter / Rescue', es: 'Bombero / Rescate', it: 'Vigile del fuoco / Soccorso', ar: 'إطفاء وإنقاذ' },
      trialId: 'fire_rescue',
      startMoney: 140,
      startBills: 420
    },
    {
      id: 'medic',
      label: { fr: 'Médecine / Chirurgie', en: 'Medicine / Surgery', es: 'Medicina / Cirugía', it: 'Medicina / Chirurgia', ar: 'طب وجراحة' },
      trialId: 'hospital_surgery',
      startMoney: 165,
      startBills: 450
    },
    {
      id: 'justice',
      label: { fr: 'Police / Justice', en: 'Police / Justice', es: 'Policía / Justicia', it: 'Polizia / Giustizia', ar: 'شرطة وعدالة' },
      trialId: 'police_interrogation',
      startMoney: 150,
      startBills: 440
    },
    {
      id: 'spiritual_mediator',
      label: { fr: 'Médiateur spirituel / Humanitaire', en: 'Spiritual Mediator / Humanitarian', es: 'Mediador espiritual / Humanitario', it: 'Mediatore spirituale / Umanitario', ar: 'وسيط روحي وإنساني' },
      trialId: 'sanctuary_truce',
      startMoney: 125,
      startBills: 410
    }
  ],
  evil: [
    {
      id: 'operator',
      label: { fr: 'Réseaux / Terrain', en: 'Networks / Street Ops', es: 'Redes / Terreno', it: 'Reti / Campo', ar: 'شبكات وميدان' },
      trialId: 'mafia_operation',
      startMoney: 95,
      startBills: 420
    },
    {
      id: 'financier',
      label: { fr: 'Affaires occultes / Blanchiment', en: 'Shadow Finance / Laundering', es: 'Finanzas ocultas / Blanqueo', it: 'Finanza occulta / Riciclaggio', ar: 'تمويل خفي وغسل أموال' },
      trialId: 'mafia_operation',
      startMoney: 130,
      startBills: 460
    },
    {
      id: 'cult_manipulator',
      label: { fr: 'Gourou / Manipulateur sectaire', en: 'Cult Leader / Manipulator', es: 'Gurú / Manipulador sectario', it: 'Guru / Manipolatore settario', ar: 'مرشد مزيف / متلاعب طائفي' },
      trialId: 'cult_fund_diversion',
      startMoney: 145,
      startBills: 440
    }
  ]
};

export const ORIENTATIONS = [
  { id: 'women', label: { fr: 'Attiré(e) par les femmes', en: 'Attracted to women', es: 'Atraído/a por mujeres', it: 'Attratto/a dalle donne', ar: 'منجذب للنساء' } },
  { id: 'men', label: { fr: 'Attiré(e) par les hommes', en: 'Attracted to men', es: 'Atraído/a por hombres', it: 'Attratto/a dagli uomini', ar: 'منجذب للرجال' } },
  { id: 'both', label: { fr: 'Attiré(e) par les deux', en: 'Attracted to both', es: 'Atraído/a por ambos', it: 'Attratto/a da entrambi', ar: 'منجذب لكليهما' } },
  { id: 'none', label: { fr: 'Aucune romance (focus mission)', en: 'No romance (mission focus)', es: 'Sin romance (foco misión)', it: 'Nessuna storia (focus missione)', ar: 'بدون رومانسية (تركيز على المهمة)' } }
];

export const HERO_PORTRAIT_CATALOG = [
  { id: 'eu_h', origin: 'european', gender: 'male', path: './assets/portraits/eu_h.jpg?v=2', label: { fr: 'Europe · Homme', en: 'Europe · Male', es: 'Europa · Hombre', it: 'Europa · Uomo', ar: 'أوروبا · رجل' } },
  { id: 'eu_f', origin: 'european', gender: 'female', path: './assets/portraits/eu_f.jpg', label: { fr: 'Europe · Femme', en: 'Europe · Female', es: 'Europa · Mujer', it: 'Europa · Donna', ar: 'أوروبا · امرأة' } },
  { id: 'af_h', origin: 'african', gender: 'male', path: './assets/portraits/af_h.jpg', label: { fr: 'Afrique · Homme', en: 'Africa · Male', es: 'África · Hombre', it: 'Africa · Uomo', ar: 'أفريقيا · رجل' } },
  { id: 'af_f', origin: 'african', gender: 'female', path: './assets/portraits/af_f.jpg', label: { fr: 'Afrique · Femme', en: 'Africa · Female', es: 'África · Mujer', it: 'Africa · Donna', ar: 'أفريقيا · امرأة' } },
  { id: 'as_h', origin: 'asian', gender: 'male', path: './assets/portraits/as_h.jpg', label: { fr: 'Asie · Homme', en: 'Asia · Male', es: 'Asia · Hombre', it: 'Asia · Uomo', ar: 'آسيا · رجل' } },
  { id: 'as_f', origin: 'asian', gender: 'female', path: './assets/portraits/as_f.jpg', label: { fr: 'Asie · Femme', en: 'Asia · Female', es: 'Asia · Mujer', it: 'Asia · Donna', ar: 'آسيا · امرأة' } },
  { id: 'ma_h', origin: 'mena', gender: 'male', path: './assets/portraits/ma_h.jpg', label: { fr: 'Maghreb · Homme', en: 'Maghreb · Male', es: 'Magreb · Hombre', it: 'Maghreb · Uomo', ar: 'المغرب العربي · رجل' } },
  { id: 'ma_f', origin: 'mena', gender: 'female', path: './assets/portraits/ma_f.jpg', label: { fr: 'Maghreb · Femme', en: 'Maghreb · Female', es: 'Magreb · Mujer', it: 'Maghreb · Donna', ar: 'المغرب العربي · امرأة' } },
  { id: 'la_h', origin: 'latino', gender: 'male', path: './assets/portraits/la_h.jpg', label: { fr: 'Amérique latine · H', en: 'Latin America · M', es: 'Latinoamérica · H', it: 'America Latina · U', ar: 'أمريكا اللاتينية · رجل' } },
  { id: 'la_f', origin: 'latino', gender: 'female', path: './assets/portraits/la_f.jpg', label: { fr: 'Amérique latine · F', en: 'Latin America · F', es: 'Latinoamérica · M', it: 'America Latina · D', ar: 'أمريكا اللاتينية · امرأة' } },
  { id: 'in_h', origin: 'indian', gender: 'male', path: './assets/portraits/in_h.jpg', label: { fr: 'Inde · Homme', en: 'India · Male', es: 'India · Hombre', it: 'India · Uomo', ar: 'الهند · رجل' } },
  { id: 'in_f', origin: 'indian', gender: 'female', path: './assets/portraits/in_f.jpg', label: { fr: 'Inde · Femme', en: 'India · Female', es: 'India · Mujer', it: 'India · Donna', ar: 'الهند · امرأة' } },
  { id: 'me_h', origin: 'mixed', gender: 'male', path: './assets/portraits/me_h.jpg', label: { fr: 'Moyen-Orient / Métis · H', en: 'Middle East / Mixed · M', es: 'Oriente Medio / Mestizo · H', it: 'Medio Oriente / Meticcio · U', ar: 'الشرق الأوسط · رجل' } },
  { id: 'me_f', origin: 'mixed', gender: 'female', path: './assets/portraits/me_f.jpg', label: { fr: 'Moyen-Orient / Métis · F', en: 'Middle East / Mixed · F', es: 'Oriente Medio / Mestizo · M', it: 'Medio Oriente / Meticcio · D', ar: 'الشرق الأوسط · امرأة' } }
];

export function getOrigin(originId) {
  return ORIGINS.find((o) => o.id === originId) || ORIGINS[0];
}

export function getProfession(camp, profId) {
  const list = PROFESSIONS[camp] || PROFESSIONS.good;
  return list.find((p) => p.id === profId) || list[0];
}

export function getPortraitPath(originId = 'european', gender = 'male', customPhoto = null, portraitPath = null) {
  if (customPhoto && typeof customPhoto === 'string') {
    return customPhoto;
  }
  if (portraitPath && typeof portraitPath === 'string') {
    if (/eu_h\.jpg(\?|$)/i.test(portraitPath)) {
      return './assets/portraits/eu_h.jpg?v=2';
    }
    return portraitPath;
  }
  const origin = getOrigin(originId);
  const gSuffix = gender === 'female' ? 'f' : 'h';
  if (origin.code === 'eu' && gSuffix === 'h') {
    return './assets/portraits/eu_h.jpg?v=2';
  }
  return `./assets/portraits/${origin.code}_${gSuffix}.jpg`;
}

export function resizeImageFileToDataUrl(file, maxSize = 256) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file provided'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function suggestName(originId, gender, currentName = '') {
  const origin = getOrigin(originId);
  const pool = origin.names[gender === 'female' ? 'female' : 'male'] || origin.names.male;
  const idx = pool.indexOf(currentName);
  return pool[(idx + 1) % pool.length];
}

export function generateSupportingNames(profile) {
  const otherOrigins = ORIGINS.filter((o) => o.id !== profile.origin);
  const rivalOrigin = otherOrigins[0] || ORIGINS[1];
  const rivalGender = profile.gender === 'female' ? 'female' : 'male';
  const rivalName = rivalOrigin.names[rivalGender][0];

  const partnerOrigin = otherOrigins[1] || ORIGINS[2];
  let partnerGender = 'female';
  if (profile.orientation === 'men') partnerGender = 'male';
  else if (profile.orientation === 'women') partnerGender = 'female';
  else if (profile.orientation === 'both') partnerGender = profile.gender === 'male' ? 'female' : 'male';
  else partnerGender = profile.gender;

  const partnerName = partnerOrigin.names[partnerGender][1] || partnerOrigin.names[partnerGender][0];
  return { rivalName, partnerName, partnerGender };
}

export function interpolateText(text, save) {
  if (!text || typeof text !== 'string') return text || '';
  const playerName = save?.profile?.name || save?.protagonist || 'Léo';
  const rivalName = save?.profile?.rivalName || (save?.camp === 'good' ? 'Karim' : 'Léo');
  const partnerName = save?.profile?.partnerName || 'Sofia';
  return text
    .replaceAll('{playerName}', playerName)
    .replaceAll('{rivalName}', rivalName)
    .replaceAll('{partnerName}', partnerName);
}

export function renderAvatarSvg({ gender = 'male', origin = 'european', name = '', customPhoto = null, portraitPath = null }) {
  const src = getPortraitPath(origin, gender, customPhoto, portraitPath);
  const safeAlt = (name || 'Portrait').replace(/"/g, '&quot;');
  return `<img id="creator-portrait-img" class="creator-avatar-img" src="${src}" alt="${safeAlt}" />`;
}
