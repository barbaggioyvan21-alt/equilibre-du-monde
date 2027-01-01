// Interactive World Families Dossier — 9 Territories, 30+ real portraits & dynamic relationship statuses (0 credits)
import { pickText, t, escapeHtml } from './i18n.js';
import { loadSlot, SLOT_IDS } from './storage.js';
import { getPortraitPath } from './creator.js';

export const STATUS_LABELS = {
  allied: { fr: 'Allié', en: 'Allied', es: 'Aliado', it: 'Alleato', ar: 'حليف', tone: 'good' },
  neutral: { fr: 'Neutre', en: 'Neutral', es: 'Neutral', it: 'Neutrale', ar: 'محايد', tone: 'slate' },
  wary: { fr: 'Méfiant', en: 'Wary', es: 'Receloso', it: 'Diffidente', ar: 'حذر', tone: 'amber' },
  enemy: { fr: 'Ennemi', en: 'Enemy', es: 'Enemigo', it: 'Nemico', ar: 'عدو', tone: 'evil' },
  protected: { fr: 'Protégé', en: 'Protected', es: 'Protegido', it: 'Protetto', ar: 'محمي', tone: 'cyan' },
  arrested: { fr: 'Arrêté', en: 'Arrested', es: 'Arrestado', it: 'Arrestato', ar: 'موقوف', tone: 'evil' },
  betrayed: { fr: 'Trahi', en: 'Betrayed', es: 'Traicionado', it: 'Tradito', ar: 'مخدوع', tone: 'amber' }
};

export const FAMILY_TERRITORIES = [
  {
    id: 'heroes',
    tab: { fr: 'Héros', en: 'Heroes', es: 'Héroes', de: 'Helden', it: 'Eroi', pt: 'Heróis', ja: '主人公', ar: 'الأبطال' },
    title: { fr: 'Héros & Proches (4 Destins)', en: 'Heroes & Allies (4 Destinies)', es: 'Héroes y Cercanos', de: 'Helden & Verbündete', it: 'Eroi e Alleati', pt: 'Heróis e Aliados', ja: '主人公と仲間', ar: 'الأبطال والمقربون' },
    dynamicHeroes: true,
    members: []
  },
  {
    id: 'seven_families',
    tab: { fr: '7 Familles (42)', en: '7 Families (42)', es: '7 Familias (42)', de: '7 Familien (42)', it: '7 Famiglie (42)', pt: '7 Famílias (42)', ja: '7家族 (42)', ar: 'العائلات السبع (42)' },
    title: { fr: 'Les 7 Familles du Monde (42 Visages Uniques)', en: 'The 7 Families of the World (42 Unique Portraits)', es: 'Las 7 Familias del Mundo (42 Rostros)', de: 'Die 7 Familien der Welt (42 Porträts)', it: 'Le 7 Famiglie del Mondo (42 Volti)', pt: 'As 7 Famílias do Mundo (42 Rostos)', ja: '世界の7家族（42名）', ar: 'العائلات السبع العالمية (42 وجهاً)' },
    members: [
      { id: 'f_eu_gp', name: 'Henri Moreau', clan: 'Famille Européenne', camp: 'good', portrait: './assets/familles/eu_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_eu_gm', name: 'Jeanne Moreau', clan: 'Famille Européenne', camp: 'good', portrait: './assets/familles/eu_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_eu_h', name: 'Léo Moreau', clan: 'Famille Européenne', camp: 'good', portrait: './assets/portraits/eu_h.jpg?v=2', role: { fr: 'Père / Héros', en: 'Father / Hero', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_eu_f', name: 'Elena Moreau', clan: 'Famille Européenne', camp: 'good', portrait: './assets/portraits/eu_f.jpg', role: { fr: 'Mère / Magistrate', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_eu_fils', name: 'Lucas Moreau', clan: 'Famille Européenne', camp: 'neutral', portrait: './assets/familles/eu_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_eu_fille', name: 'Camille Moreau', clan: 'Famille Européenne', camp: 'neutral', portrait: './assets/familles/eu_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } },
      { id: 'f_af_gp', name: 'Mamadou Diallo', clan: 'Famille Africaine', camp: 'good', portrait: './assets/familles/af_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_af_gm', name: 'Mariama Diallo', clan: 'Famille Africaine', camp: 'good', portrait: './assets/familles/af_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_af_h', name: 'Idris Diallo', clan: 'Famille Africaine', camp: 'good', portrait: './assets/portraits/af_h.jpg', role: { fr: 'Père', en: 'Father', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_af_f', name: 'Fatou Diallo', clan: 'Famille Africaine', camp: 'good', portrait: './assets/portraits/af_f.jpg', role: { fr: 'Mère', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_af_fils', name: 'Kofi Diallo', clan: 'Famille Africaine', camp: 'neutral', portrait: './assets/familles/af_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_af_fille', name: 'Amina Diallo', clan: 'Famille Africaine', camp: 'neutral', portrait: './assets/familles/af_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } },
      { id: 'f_as_gp', name: 'Haruo Sato', clan: 'Famille Asiatique', camp: 'neutral', portrait: './assets/familles/as_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_as_gm', name: 'Keiko Sato', clan: 'Famille Asiatique', camp: 'neutral', portrait: './assets/familles/as_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_as_h', name: 'Hiro Sato', clan: 'Famille Asiatique', camp: 'good', portrait: './assets/portraits/as_h.jpg', role: { fr: 'Père', en: 'Father', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_as_f', name: 'Mei Sato', clan: 'Famille Asiatique', camp: 'good', portrait: './assets/portraits/as_f.jpg', role: { fr: 'Mère', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_as_fils', name: 'Sora Sato', clan: 'Famille Asiatique', camp: 'neutral', portrait: './assets/familles/as_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_as_fille', name: 'Hana Sato', clan: 'Famille Asiatique', camp: 'neutral', portrait: './assets/familles/as_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } },
      { id: 'f_ma_gp', name: 'Omar Benali', clan: 'Famille Maghrébine / M-O', camp: 'good', portrait: './assets/familles/ma_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_ma_gm', name: 'Zhor Benali', clan: 'Famille Maghrébine / M-O', camp: 'good', portrait: './assets/familles/ma_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_ma_h', name: 'Tariq Benali', clan: 'Famille Maghrébine / M-O', camp: 'neutral', portrait: './assets/portraits/ma_h.jpg', role: { fr: 'Père', en: 'Father', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_ma_f', name: 'Samira Benali', clan: 'Famille Maghrébine / M-O', camp: 'good', portrait: './assets/portraits/ma_f.jpg', role: { fr: 'Mère', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_ma_fils', name: 'Rayan Benali', clan: 'Famille Maghrébine / M-O', camp: 'neutral', portrait: './assets/familles/ma_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_ma_fille', name: 'Yasmine Benali', clan: 'Famille Maghrébine / M-O', camp: 'neutral', portrait: './assets/familles/ma_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } },
      { id: 'f_la_gp', name: 'Arturo Mendoza', clan: 'Famille Latino', camp: 'good', portrait: './assets/familles/la_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_la_gm', name: 'Rosa Mendoza', clan: 'Famille Latino', camp: 'good', portrait: './assets/familles/la_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_la_h', name: 'Mateo Mendoza', clan: 'Famille Latino', camp: 'good', portrait: './assets/portraits/la_h.jpg', role: { fr: 'Père', en: 'Father', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_la_f', name: 'Lucia Mendoza', clan: 'Famille Latino', camp: 'good', portrait: './assets/portraits/la_f.jpg', role: { fr: 'Mère', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_la_fils', name: 'Santiago Mendoza', clan: 'Famille Latino', camp: 'neutral', portrait: './assets/familles/la_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_la_fille', name: 'Camila Mendoza', clan: 'Famille Latino', camp: 'neutral', portrait: './assets/familles/la_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } },
      { id: 'f_in_gp', name: 'Rajesh Verma', clan: 'Famille Indienne / Asie Sud', camp: 'good', portrait: './assets/familles/in_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_in_gm', name: 'Lakshmi Verma', clan: 'Famille Indienne / Asie Sud', camp: 'good', portrait: './assets/familles/in_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_in_h', name: 'Arjun Verma', clan: 'Famille Indienne / Asie Sud', camp: 'good', portrait: './assets/portraits/in_h.jpg', role: { fr: 'Père', en: 'Father', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_in_f', name: 'Priya Verma', clan: 'Famille Indienne / Asie Sud', camp: 'good', portrait: './assets/portraits/in_f.jpg', role: { fr: 'Mère', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_in_fils', name: 'Rohan Verma', clan: 'Famille Indienne / Asie Sud', camp: 'neutral', portrait: './assets/familles/in_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_in_fille', name: 'Ananya Verma', clan: 'Famille Indienne / Asie Sud', camp: 'neutral', portrait: './assets/familles/in_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } },
      { id: 'f_me_gp', name: 'Gabriel Laurent', clan: 'Famille Métisse', camp: 'good', portrait: './assets/familles/me_gp.jpg', role: { fr: 'Grand-père', en: 'Grandfather', es: 'Abuelo', de: 'Großvater', it: 'Nonno', pt: 'Avô', ja: '祖父', ar: 'الجد' } },
      { id: 'f_me_gm', name: 'Nadine Laurent', clan: 'Famille Métisse', camp: 'good', portrait: './assets/familles/me_gm.jpg', role: { fr: 'Grand-mère', en: 'Grandmother', es: 'Abuela', de: 'Großmutter', it: 'Nonna', pt: 'Avó', ja: '祖母', ar: 'الجدة' } },
      { id: 'f_me_h', name: 'Noah Laurent', clan: 'Famille Métisse', camp: 'good', portrait: './assets/portraits/me_h.jpg', role: { fr: 'Père', en: 'Father', es: 'Padre', de: 'Vater', it: 'Padre', pt: 'Pai', ja: '父', ar: 'الأب' } },
      { id: 'f_me_f', name: 'Maya Laurent', clan: 'Famille Métisse', camp: 'good', portrait: './assets/portraits/me_f.jpg', role: { fr: 'Mère', en: 'Mother', es: 'Madre', de: 'Mutter', it: 'Madre', pt: 'Mãe', ja: '母', ar: 'الأم' } },
      { id: 'f_me_fils', name: 'Élias Laurent', clan: 'Famille Métisse', camp: 'neutral', portrait: './assets/familles/me_fils.jpg', role: { fr: 'Fils', en: 'Son', es: 'Hijo', de: 'Sohn', it: 'Figlio', pt: 'Filho', ja: '息子', ar: 'الابن' } },
      { id: 'f_me_fille', name: 'Lina Laurent', clan: 'Famille Métisse', camp: 'neutral', portrait: './assets/familles/me_fille.jpg', role: { fr: 'Fille', en: 'Daughter', es: 'Hija', de: 'Tochter', it: 'Figlia', pt: 'Filha', ja: '娘', ar: 'الابنة' } }
    ]
  },
  {
    id: 'france',
    tab: { fr: 'Marseille & Corse', en: 'Marseille & Corsica', es: 'Marsella y Córcega', it: 'Marsiglia e Corsica', ar: 'مرسيليا وكورسيكا' },
    title: { fr: 'France — Clan Ferretti, Corse & Justice', en: 'France — Ferretti Clan, Corsica & Justice', es: 'Francia — Marsella y Córcega', it: 'Francia — Marsiglia e Corsica', ar: 'فرنسا — مرسيليا وكورسيكا' },
    members: [
      { id: 'tony_ferretti', name: 'Tony Ferretti', clan: 'Clan Ferretti · Marseille', camp: 'evil', portrait: './assets/world/portraits/marseille_tony_ferretti.jpg', role: { fr: 'Chef des docks de Marseille', en: 'Marseille Dock Boss', es: 'Jefe portuario', it: 'Capo dei moli', ar: 'زعيم الأرصفة' } },
      { id: 'nadia_kamel', name: 'Nadia Kamel', clan: 'Marseille', camp: 'evil', portrait: './assets/world/portraits/marseille_nadia_kamel.jpg', role: { fr: 'Stratège financière', en: 'Financial Strategist', es: 'Estratega financiera', it: 'Stratega finanziaria', ar: 'استراتيجية مالية' } },
      { id: 'karim_ziani', name: 'Karim Ziani', clan: 'Marseille', camp: 'evil', portrait: './assets/portraits/ma_h.jpg', role: { fr: 'Homme de terrain', en: 'Street Operator', es: 'Operador de calle', it: 'Uomo sul campo', ar: 'رجل ميدان' } },
      { id: 'don_matteo', name: 'Don Matteo Santoni', clan: 'Clan Santoni-Valli · Corse', camp: 'evil', portrait: './assets/world/portraits/corse_don_matteo.jpg', role: { fr: 'Patriarche du littoral', en: 'Coastal Patriarch', es: 'Patriarca corso', it: 'Patriarca corso', ar: 'كبير عشيرة سانتوني' } },
      { id: 'dario_santoni', name: 'Dario Santoni', clan: 'Clan Santoni-Valli · Corse', camp: 'evil', portrait: './assets/world/portraits/corse_dario.jpg', role: { fr: 'Héritier impulsif', en: 'Impulsive Heir', es: 'Heredero impulsivo', it: 'Erede impulsivo', ar: 'الوريث المندفع' } },
      { id: 'clara_bellini', name: 'Maître Clara Bellini', clan: 'Barreau · Corse', camp: 'neutral', portrait: './assets/world/portraits/corse_clara_bellini.jpg', role: { fr: 'Avocate d’affaires', en: 'Defense Attorney', es: 'Abogada penalista', it: 'Avvocatessa', ar: 'محامية نافذة' } },
      { id: 'lisandru_rocca', name: 'Lisandru Rocca', clan: 'Clan Rocca-Nera · Corse', camp: 'evil', portrait: './assets/world/portraits/corse_lisandru.jpg', role: { fr: 'Chef du Maquis', en: 'Maquis Clan Chief', es: 'Jefe del Maquis', it: 'Capo del Maquis', ar: 'زعيم الجبل' } },
      { id: 'vittoria_rocca', name: 'Vittoria Rocca', clan: 'Clan Rocca-Nera · Corse', camp: 'evil', portrait: './assets/world/portraits/corse_vittoria.jpg', role: { fr: 'Négociatrice du clan', en: 'Clan Negotiator', es: 'Negociadora', it: 'Negoziatrice', ar: 'مفاوضة العشيرة' } },
      { id: 'helene_orsini', name: 'Juge Hélène Orsini', clan: 'Palais de Justice · Corse', camp: 'good', portrait: './assets/world/portraits/corse_helene_orsini.jpg', role: { fr: 'Juge d’instruction antimafia', en: 'Anti-Mafia Judge', es: 'Jueza antimafia', it: 'Giudice antimafia', ar: 'قاضية مكافحة المافيا' } },
      { id: 'marcelli', name: 'Capitaine Marcelli', clan: 'Gendarmerie · Corse', camp: 'good', portrait: './assets/world/portraits/corse_marcelli.jpg', role: { fr: 'Commandant de brigade', en: 'Brigade Commander', es: 'Capitán de brigada', it: 'Capitano', ar: 'قائد الفرقة' } }
    ]
  },
  {
    id: 'naples',
    tab: { fr: 'Naples', en: 'Naples', es: 'Nápoles', it: 'Napoli', ar: 'نابولي' },
    title: { fr: 'Italie — Famille Conti (Naples)', en: 'Italy — Conti Family (Naples)', es: 'Italia — Familia Conti', it: 'Italia — Famiglia Conti', ar: 'إيطاليا — عائلة كونتي' },
    members: [
      { id: 'don_lorenzo', name: 'Don Lorenzo Conti', clan: 'Famille Conti · Naples', camp: 'evil', portrait: './assets/world/portraits/naples_don_lorenzo.jpg', role: { fr: 'Parrain de la Baie', en: 'Bay Patriarch', es: 'Padrino de la Bahía', it: 'Padrino del Golfo', ar: 'عرّاب الخليج' } },
      { id: 'sofia_conti', name: 'Sofia Conti', clan: 'Famille Conti · Naples', camp: 'neutral', portrait: './assets/world/portraits/naples_sofia_conti.jpg', role: { fr: 'Directrice logistique', en: 'Logistics Director', es: 'Directora logística', it: 'Direttrice logistica', ar: 'مديرة اللوجستيات' } },
      { id: 'marco_russi', name: 'Marco Russi', clan: 'Famille Conti · Naples', camp: 'evil', portrait: './assets/world/portraits/naples_marco_russi.jpg', role: { fr: 'Lieutenant des quais', en: 'Dock Lieutenant', es: 'Lugarteniente', it: 'Luogotenente', ar: 'ملازم الأرصفة' } }
    ]
  },
  {
    id: 'tokyo',
    tab: { fr: 'Tokyo', en: 'Tokyo', es: 'Tokio', it: 'Tokyo', ar: 'طوكيو' },
    title: { fr: 'Japon — Syndicat Kurogane (Tokyo)', en: 'Japan — Kurogane Syndicate (Tokyo)', es: 'Japón — Sindicato Kurogane', it: 'Giappone — Sindacato Kurogane', ar: 'اليابان — نقابة كوروغاني' },
    members: [
      { id: 'kenji_takahashi', name: 'Kenji Takahashi', clan: 'Syndicat Kurogane · Tokyo', camp: 'evil', portrait: './assets/world/portraits/tokyo_kenji.jpg', role: { fr: 'Oyabun financier', en: 'Financial Oyabun', es: 'Oyabun financiero', it: 'Oyabun finanziario', ar: 'زعيم مالي' } },
      { id: 'yuki_sato', name: 'Yuki Sato', clan: 'Tokyo · Cyber-Audit', camp: 'good', portrait: './assets/world/portraits/tokyo_yuki.jpg', role: { fr: 'Analyste cyber-finance', en: 'Cyber-Finance Analyst', es: 'Analista ciberfinanciera', it: 'Analista cyberfinanza', ar: 'محللة مالية رقمية' } },
      { id: 'ren_kuroda', name: 'Ren Kuroda', clan: 'Syndicat Kurogane · Tokyo', camp: 'evil', portrait: './assets/world/portraits/tokyo_ren.jpg', role: { fr: 'Exécuteur silencieux', en: 'Silent Enforcer', es: 'Ejecutor silencioso', it: 'Esecutore silenzioso', ar: 'منفّذ صامت' } }
    ]
  },
  {
    id: 'usa',
    tab: { fr: 'États-Unis', en: 'USA', es: 'EE. UU.', it: 'Stati Uniti', ar: 'أمريكا' },
    title: { fr: 'États-Unis — Famille Moretti-Vance (NY & Miami)', en: 'USA — Moretti-Vance Family (NY & Miami)', es: 'EE. UU. — Familia Moretti-Vance', it: 'USA — Famiglia Moretti-Vance', ar: 'أمريكا — عائلة موريتي-فانس' },
    members: [
      { id: 'vincent_moretti', name: 'Vincent Moretti', clan: 'Moretti-Vance · Manhattan', camp: 'evil', portrait: './assets/world/portraits/usa_vincent_moretti.jpg', role: { fr: 'Magnat de Wall Street', en: 'Wall Street Magnate', es: 'Magnate financiero', it: 'Magnate finanziario', ar: 'قطب مالي في مانهاتن' } },
      { id: 'elena_vance', name: 'Elena Vance', clan: 'Moretti-Vance · Miami', camp: 'evil', portrait: './assets/world/portraits/usa_elena_vance.jpg', role: { fr: 'Architecte offshore', en: 'Offshore Architect', es: 'Arquitecta offshore', it: 'Architetta offshore', ar: 'مهندسة حسابات خارجية' } },
      { id: 'marcus_cole', name: 'Marcus Cole', clan: 'FBI / Miami', camp: 'good', portrait: './assets/world/portraits/usa_marcus_cole.jpg', role: { fr: 'Agent fédéral infiltré', en: 'Undercover Federal Agent', es: 'Agente federal', it: 'Agente federale', ar: 'عميل فيدرالي' } }
    ]
  },
  {
    id: 'mexico',
    tab: { fr: 'Mexique', en: 'Mexico', es: 'México', it: 'Messico', ar: 'المكسيك' },
    title: { fr: 'Mexique — Clan Salazar (Route du Nord)', en: 'Mexico — Salazar Clan (Northern Route)', es: 'México — Clan Salazar', it: 'Messico — Clan Salazar', ar: 'المكسيك — عشيرة سالازار' },
    members: [
      { id: 'hector_salazar', name: 'Hector Salazar', clan: 'Clan Salazar · Nord', camp: 'evil', portrait: './assets/world/portraits/mex_hector_salazar.jpg', role: { fr: 'Chef de la Route du Nord', en: 'Northern Route Boss', es: 'Jefe de la Ruta del Norte', it: 'Capo della Rotta Nord', ar: 'زعيم طريق الشمال' } },
      { id: 'carmen_salazar', name: 'Carmen Salazar', clan: 'Clan Salazar · Hacienda', camp: 'evil', portrait: './assets/world/portraits/mex_carmen_salazar.jpg', role: { fr: 'Trésorière du clan', en: 'Clan Treasurer', es: 'Tesorera del clan', it: 'Tesoriera del clan', ar: 'أمينة خزينة العشيرة' } },
      { id: 'diego_vargas', name: 'Diego Vargas', clan: 'Route du Nord', camp: 'neutral', portrait: './assets/world/portraits/mex_diego_vargas.jpg', role: { fr: 'Passeur & éclaireur', en: 'Smuggler & Scout', es: 'Guía y enlace', it: 'Corriere e guida', ar: 'مهرب ودليل' } }
    ]
  },
  {
    id: 'hk',
    tab: { fr: 'Hong Kong', en: 'Hong Kong', es: 'Hong Kong', it: 'Hong Kong', ar: 'هونغ كونغ' },
    title: { fr: 'Hong Kong & Macao — Triade du Lotus d’Or', en: 'Hong Kong & Macau — Golden Lotus Triad', es: 'Hong Kong y Macao — Tríada Loto de Oro', it: 'Hong Kong e Macao — Triade Loto d’Oro', ar: 'هونغ كونغ وماكاو — اللوتس الذهبي' },
    members: [
      { id: 'wei_chen', name: 'Maître Wei Chen', clan: 'Lotus d’Or · Macao', camp: 'evil', portrait: './assets/world/portraits/hk_wei_chen.jpg', role: { fr: 'Grand Maître des casinos', en: 'Casino Grandmaster', es: 'Gran Maestro', it: 'Gran Maestro', ar: 'سيد كازينوهات ماكاو' } },
      { id: 'meilin_zhao', name: 'Mei-Lin Zhao', clan: 'Lotus d’Or · Macao', camp: 'neutral', portrait: './assets/world/portraits/hk_meilin_zhao.jpg', role: { fr: 'Directrice salon VIP', en: 'VIP Salon Director', es: 'Directora VIP', it: 'Direttrice VIP', ar: 'مديرة الصالون الخاص' } },
      { id: 'jian_wu', name: 'Jian Wu', clan: 'Port de Hong Kong', camp: 'evil', portrait: './assets/world/portraits/hk_jian_wu.jpg', role: { fr: 'Contrôleur des conteneurs', en: 'Container Controller', es: 'Controlador portuario', it: 'Controllore container', ar: 'مراقب الحاويات' } }
    ]
  },
  {
    id: 'east',
    tab: { fr: 'Europe Est', en: 'East Europe', es: 'Europa Este', it: 'Europa Est', ar: 'شرق أوروبا' },
    title: { fr: 'Europe de l’Est — Syndicat Volkov', en: 'Eastern Europe — Volkov Syndicate', es: 'Europa del Este — Sindicato Volkov', it: 'Europa dell’Est — Sindacato Volkov', ar: 'شرق أوروبا — نقابة فولكوف' },
    members: [
      { id: 'viktor_volkov', name: 'Viktor Volkov', clan: 'Syndicat Volkov', camp: 'evil', portrait: './assets/world/portraits/east_viktor_volkov.jpg', role: { fr: 'Parrain du Nord', en: 'Northern Syndicate Boss', es: 'Jefe del Sindicato', it: 'Capo del Sindacato', ar: 'زعيم الشمال' } },
      { id: 'katya_morozova', name: 'Katya Morozova', clan: 'Club Souterrain', camp: 'neutral', portrait: './assets/world/portraits/east_katya_morozova.jpg', role: { fr: 'Intermédiaire renseignements', en: 'Intelligence Broker', es: 'Intermediaria', it: 'Intermediaria', ar: 'وسيطة معلومات' } },
      { id: 'alexei_sokolov', name: 'Alexei Sokolov', clan: 'Syndicat Volkov', camp: 'evil', portrait: './assets/world/portraits/east_alexei_sokolov.jpg', role: { fr: 'Chef sécurité armée', en: 'Armed Security Chief', es: 'Jefe de seguridad', it: 'Capo sicurezza', ar: 'رئيس الأمن المسلح' } }
    ]
  },
  {
    id: 'interpol',
    tab: { fr: 'Interpol', en: 'Interpol', es: 'Interpol', it: 'Interpol', ar: 'الإنتربول' },
    title: { fr: 'Interpol & Justice Mondiale (Camp du Bien)', en: 'Interpol & Global Justice (Good)', es: 'Interpol y Justicia Mundial', it: 'Interpol e Giustizia Mondiale', ar: 'الإنتربول والعدالة الدولية' },
    members: [
      { id: 'claire_delacroix', name: 'Claire Delacroix', clan: 'Interpol · QG Mondial', camp: 'good', portrait: './assets/world/portraits/interpol_claire_delacroix.jpg', role: { fr: 'Directrice des opérations', en: 'Operations Director', es: 'Directora de operaciones', it: 'Direttrice operativa', ar: 'مديرة العمليات' } },
      { id: 'david_park', name: 'Agent David Park', clan: 'Interpol · Unité Crime Financier', camp: 'good', portrait: './assets/world/portraits/interpol_david_park.jpg', role: { fr: 'Enquêteur international', en: 'International Investigator', es: 'Investigador internacional', it: 'Investigatore internazionale', ar: 'محقق دولي' } }
    ]
  }
];

export const SPEAKER_PORTRAITS = {
  leo: './assets/portraits/eu_h.jpg?v=2',
  tony_ferretti: './assets/world/portraits/marseille_tony_ferretti.jpg',
  nadia_kamel: './assets/world/portraits/marseille_nadia_kamel.jpg',
  karim_ziani: './assets/portraits/ma_h.jpg',
  karim: './assets/portraits/ma_h.jpg',
  nadia: './assets/world/portraits/marseille_nadia_kamel.jpg',
  don_matteo: './assets/world/portraits/corse_don_matteo.jpg',
  dario_santoni: './assets/world/portraits/corse_dario.jpg',
  clara_bellini: './assets/world/portraits/corse_clara_bellini.jpg',
  lisandru_rocca: './assets/world/portraits/corse_lisandru.jpg',
  vittoria_rocca: './assets/world/portraits/corse_vittoria.jpg',
  helene_orsini: './assets/world/portraits/corse_helene_orsini.jpg',
  marcelli: './assets/world/portraits/corse_marcelli.jpg',
  don_lorenzo: './assets/world/portraits/naples_don_lorenzo.jpg',
  salvatore: './assets/world/portraits/naples_don_lorenzo.jpg',
  sofia_conti: './assets/world/portraits/naples_sofia_conti.jpg',
  marco_russi: './assets/world/portraits/naples_marco_russi.jpg',
  kenji_takahashi: './assets/world/portraits/tokyo_kenji.jpg',
  yuki_sato: './assets/world/portraits/tokyo_yuki.jpg',
  ren_kuroda: './assets/world/portraits/tokyo_ren.jpg',
  vincent_moretti: './assets/world/portraits/usa_vincent_moretti.jpg',
  elena_vance: './assets/world/portraits/usa_elena_vance.jpg',
  marcus_cole: './assets/world/portraits/usa_marcus_cole.jpg',
  hector_salazar: './assets/world/portraits/mex_hector_salazar.jpg',
  carmen_salazar: './assets/world/portraits/mex_carmen_salazar.jpg',
  diego_vargas: './assets/world/portraits/mex_diego_vargas.jpg',
  wei_chen: './assets/world/portraits/hk_wei_chen.jpg',
  meilin_zhao: './assets/world/portraits/hk_meilin_zhao.jpg',
  jian_wu: './assets/world/portraits/hk_jian_wu.jpg',
  viktor_volkov: './assets/world/portraits/east_viktor_volkov.jpg',
  katya_morozova: './assets/world/portraits/east_katya_morozova.jpg',
  alexei_sokolov: './assets/world/portraits/east_alexei_sokolov.jpg',
  claire_delacroix: './assets/world/portraits/interpol_claire_delacroix.jpg',
  david_park: './assets/world/portraits/interpol_david_park.jpg',
  elena: './assets/portraits/eu_f.jpg',
  clara: './assets/portraits/me_f.jpg',
  valenti: './assets/familles/eu_gp.jpg',
  landlord: './assets/familles/la_gp.jpg',
  malik: './assets/portraits/me_h.jpg',
  mother: './assets/familles/ma_gm.jpg',
  amira: './assets/portraits/ma_f.jpg',
  doctor: './assets/portraits/af_f.jpg',
  partner_f: './assets/portraits/as_f.jpg',
  partner_m: './assets/portraits/af_h.jpg',
  rival: './assets/portraits/ma_h.jpg',
  partner: './assets/portraits/as_f.jpg'
};

export function resolveMemberStatus(member, save) {
  const custom = save?.familyStatus?.[member.id];
  if (custom && STATUS_LABELS[custom]) return STATUS_LABELS[custom];

  const isGood = (save?.camp || 'good') === 'good';
  const bal = save?.worldBalance ?? 50;
  if (save?.flags?.doubleAgent && member.camp !== 'neutral') return STATUS_LABELS.wary;
  if (member.camp === 'neutral') return STATUS_LABELS.neutral;
  if ((isGood && member.camp === 'good') || (!isGood && member.camp === 'evil')) {
    return bal >= 58 || bal <= 42 ? STATUS_LABELS.allied : STATUS_LABELS.protected;
  }
  return bal >= 65 || bal <= 35 ? STATUS_LABELS.enemy : STATUS_LABELS.wary;
}

export function renderFamiliesModalContent({ tabsEl, bodyEl, titleEl, activeTabId, save, lang, onSelectTab }) {
  const activeTab = FAMILY_TERRITORIES.find((x) => x.id === activeTabId) || FAMILY_TERRITORIES[0];
  titleEl.textContent = pickText(activeTab.title, lang);

  tabsEl.innerHTML = FAMILY_TERRITORIES.map(
    (ter) => `
    <button type="button" class="dossier-country-pill ${ter.id === activeTab.id ? 'active' : ''}" data-family-tab="${ter.id}">
      ${pickText(ter.tab, lang)}
    </button>
  `
  ).join('');

  tabsEl.querySelectorAll('[data-family-tab]').forEach((btn) => {
    btn.addEventListener('click', () => onSelectTab(btn.dataset.familyTab));
  });

  let cards = [];
  if (activeTab.dynamicHeroes) {
    // Show Léo (new official portrait) + all active saves (Fatou & other destinies)
    const slotCards = SLOT_IDS.map((id) => {
      const s = loadSlot(id);
      if (!s) return null;
      const pName = s.profile?.name || s.protagonist || 'Léo';
      const isLeo = pName.toLowerCase() === 'léo' || pName.toLowerCase() === 'leo';
      const portrait = s.profile?.customPhoto
        ? s.profile.customPhoto
        : isLeo
          ? './assets/portraits/eu_h.jpg?v=2'
          : getPortraitPath(s.profile?.origin, s.profile?.gender);
      return {
        name: pName,
        clan: `${t('slotLabel', lang)} ${id} · ${t(s.camp === 'good' ? 'campGoodLabel' : 'campEvilLabel', lang)}`,
        role: { fr: `${s.money} € · Équilibre ${s.worldBalance}%`, en: `€${s.money} · Balance ${s.worldBalance}%`, es: `${s.money} € · Equilibrio ${s.worldBalance}%`, it: `${s.money} € · Equilibrio ${s.worldBalance}%`, ar: `${s.money} € · التوازن ${s.worldBalance}%` },
        portrait,
        status: s.alive === false ? STATUS_LABELS.betrayed : STATUS_LABELS.allied
      };
    }).filter(Boolean);

    if (!slotCards.some((c) => c.name.toLowerCase() === 'léo' || c.name.toLowerCase() === 'leo')) {
      slotCards.unshift({
        name: 'Léo',
        clan: `Marseille · ${t('campGoodLabel', lang)}`,
        role: { fr: 'Héros principal · Justice & Secours', en: 'Main Hero · Justice & Rescue', es: 'Héroe principal', it: 'Eroe principale', ar: 'البطل الرئيسي' },
        portrait: './assets/portraits/eu_h.jpg?v=2',
        status: STATUS_LABELS.allied
      });
    }
    cards = slotCards;
  } else {
    cards = activeTab.members.map((m) => ({
      name: m.name,
      clan: m.clan,
      role: m.role,
      portrait: m.portrait,
      status: resolveMemberStatus(m, save)
    }));
  }

  bodyEl.innerHTML = `
    <div class="families-grid">
      ${cards
        .map(
          (c) => `
        <article class="family-card">
          <img class="family-photo" src="${escapeHtml(c.portrait)}" alt="${escapeHtml(c.name)}" />
          <div class="family-info">
            <div class="family-top">
              <strong>${escapeHtml(c.name)}</strong>
              <span class="role-badge tone-${escapeHtml(c.status.tone)}">${escapeHtml(pickText(c.status, lang))}</span>
            </div>
            <span class="family-clan">${escapeHtml(c.clan)}</span>
            <span class="family-role">${escapeHtml(pickText(c.role, lang))}</span>
          </div>
        </article>
      `
        )
        .join('')}
    </div>
  `;
}
