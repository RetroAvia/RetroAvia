export const CONFIGURATOR_BASE = 'https://configuratore-five.vercel.app';
export const EMAIL = 'retroaviaofficial@gmail.com';
export const SUPPORT_URL = 'https://ko-fi.com/retroavia';
export const SUPABASE_URL = 'https://jmtqixgtuavpjwkurakt.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImptdHFpeGd0dWF2cGp3a3VyYWt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4OTUzMDIsImV4cCI6MjA5OTQ3MTMwMn0.4r1vL__rkvkp5f1VlD83Sdfsy9YewyO7D4T2XeIbyhM';
export const SAFE_STORAGE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/retroavia-media/`;

export const GALLERY_DATA = [
  {
    slug: 'casio-spiderman',
    src: './assets/gallery/casio-f91w-spiderman-watch.webp',
    altIt: 'Casio A158W personalizzato con display a tema Spider-Man',
    altEn: 'Casio A158W customized with a Spider-Man themed display',
    capIt: 'Casio A158W — tema Spider-Man',
    capEn: 'Casio A158W — Spider-Man theme',
    url: `${CONFIGURATOR_BASE}/orologi/casio-a158w`,
  },
  {
    slug: 'box-3d-spiderman',
    src: './assets/gallery/box-3d-spiderman.webp',
    altIt: 'Box 3D personalizzato Casio x Spider-Man',
    altEn: 'Custom 3D box, Casio x Spider-Man',
    capIt: 'Box 3D su misura abbinato all’orologio',
    capEn: 'Custom 3D box matched to the watch',
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
  },
  {
    slug: 'gba-sp-clear',
    src: './assets/gallery/gba-sp-gameboy-boot.webp',
    altIt: 'Game Boy Advance SP con scocca viola trasparente',
    altEn: 'Game Boy Advance SP with a clear purple shell',
    capIt: 'Game Boy Advance SP — scocca trasparente',
    capEn: 'Game Boy Advance SP — clear shell',
    url: `${CONFIGURATOR_BASE}/console/gba-sp`,
  },
  {
    slug: 'gba-dragonite',
    src: './assets/gallery/gba-advance-dragonite.webp',
    altIt: 'Game Boy personalizzato con grafica Dragonite Pokémon',
    altEn: 'Game Boy customized with Pokémon Dragonite artwork',
    capIt: 'Game Boy — tema Pokémon Dragonite',
    capEn: 'Game Boy — Pokémon Dragonite theme',
    url: `${CONFIGURATOR_BASE}/console/gba-advance`,
  },
  {
    slug: 'custodie-3d-pokemon',
    src: './assets/gallery/pokemon-3d-cases-trio.webp',
    altIt: 'Tre custodie stampate in 3D con incisioni Pokémon',
    altEn: 'Three 3D-printed cases with Pokémon engravings',
    capIt: 'Custodie 3D su misura',
    capEn: 'Custom 3D-printed cases',
    url: `${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`,
  },
  {
    slug: 'casio-zelda',
    src: './assets/gallery/casio-zelda.webp',
    altIt: 'Casio F-91W personalizzato a tema The Legend of Zelda',
    altEn: 'Custom The Legend of Zelda Casio F-91W',
    capIt: 'Casio F-91W — The Legend of Zelda',
    capEn: 'Casio F-91W — The Legend of Zelda',
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
  },
  {
    slug: 'casio-blastoise',
    src: './assets/gallery/casio-blastoise.webp',
    altIt: 'Casio F-91W personalizzato a tema Pokémon Blastoise',
    altEn: 'Custom Pokémon Blastoise Casio F-91W',
    capIt: 'Casio F-91W — Pokémon Blastoise',
    capEn: 'Casio F-91W — Pokémon Blastoise',
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
  },
  {
    slug: 'gba-sp-charizard-x',
    src: './assets/gallery/gba-sp-mega-charizard-x.webp',
    altIt: 'Game Boy Advance SP IPS custom Mega Charizard X',
    altEn: 'Custom Mega Charizard X IPS Game Boy Advance SP',
    capIt: 'GBA SP IPS — Mega Charizard X',
    capEn: 'GBA SP IPS — Mega Charizard X',
    url: `${CONFIGURATOR_BASE}/console/gba-sp`,
  },
  {
    slug: 'gba-sp-gengar',
    src: './assets/gallery/gba-sp-gengar.webp',
    altIt: 'Game Boy Advance SP personalizzato a tema Gengar',
    altEn: 'Custom Gengar IPS Game Boy Advance SP',
    capIt: 'GBA SP IPS — Pokémon Gengar',
    capEn: 'GBA SP IPS — Pokémon Gengar',
    url: `${CONFIGURATOR_BASE}/console/gba-sp`,
  },
  {
    slug: 'gbc-charizard',
    src: './assets/gallery/gbc-charizard.webp',
    altIt: 'Game Boy Color custom a tema Charizard',
    altEn: 'Custom Charizard Game Boy Color',
    capIt: 'Game Boy Color — Charizard',
    capEn: 'Game Boy Color — Charizard',
    url: `${CONFIGURATOR_BASE}/console/gba-color`,
  },
  {
    slug: 'dsi-spiderman',
    src: './assets/gallery/dsi-spiderman.webp',
    altIt: 'Nintendo DSi custom a tema Spider-Man',
    altEn: 'Custom Spider-Man Nintendo DSi',
    capIt: 'Nintendo DSi — tema Spider-Man',
    capEn: 'Nintendo DSi — Spider-Man theme',
    url: 'https://retroavia.github.io/Galleria/',
  },
  {
    slug: 'custodia-3d-umbreon',
    src: './assets/gallery/custodia-3d-umbreon.webp',
    altIt: 'Custodia protettiva stampata in 3D Umbreon VMAX per GBA SP',
    altEn: 'Umbreon VMAX 3D-printed protective case for GBA SP',
    capIt: 'Custodia 3D — Umbreon VMAX',
    capEn: '3D Case — Umbreon VMAX',
    url: `${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`,
  },
];

export const FINDER_QUESTIONS = [
  {
    key: 'category',
    it: '1. Cosa ti ispira di più dal banco?',
    en: '1. What inspires you most on the bench?',
    options: [
      { val: 'casio', it: 'Orologio Casio Custom', en: 'Custom Casio Watch', subIt: 'F-91W, Matte WB, Crystal WS, A158W', subEn: 'F-91W, Matte WB, Crystal WS, A158W' },
      { val: 'console', it: 'Game Boy Moddato o Solo Scocca', en: 'Modded Game Boy or Custom Shell', subIt: 'GBA SP, Color, Pocket, Advance', subEn: 'GBA SP, Color, Pocket, Advance' },
      { val: '3d', it: 'Custodia 3D Su Misura (4 Colori / SVG)', en: 'Custom 3D Case (4 Colors / SVG)', subIt: 'Bambu A1 · Incisione SVG o grafica', subEn: 'Bambu A1 · SVG cut or artwork' },
    ],
  },
  {
    key: 'vibe',
    it: '2. Qual è il tuo stile preferito?',
    en: '2. Which visual vibe fits you best?',
    options: [
      { val: 'stealth', it: 'Stealth & Minimal', en: 'Stealth & Minimal', subIt: 'Tinte scure, contrasti puliti o acciaio', subEn: 'Dark tones, crisp contrast or steel' },
      { val: 'crystal', it: 'Trasparente Crystal / Ghiaccio', en: 'Translucent Crystal / Ice', subIt: 'Resina crystal o scocche clear', subEn: 'Crystal resin or clear shells' },
      { val: 'iconic', it: 'Pop & Iconico (Anime / Marvel / Retro)', en: 'Pop & Iconic (Anime / Marvel / Retro)', subIt: 'Grafiche vivaci e colori saturi', subEn: 'Bold artwork and vibrant hues' },
    ],
  },
  {
    key: 'goal',
    it: '3. Come vuoi partire oggi?',
    en: '3. How do you want to start today?',
    options: [
      { val: 'sandbox', it: 'Voglio caricare una mia immagine subito', en: 'Upload my own artwork right now', subIt: 'Prova dal vivo nel Sandbox 2D', subEn: 'Live preview inside 2D Sandbox' },
      { val: 'gift', it: 'Cerco un’idea da collezione completa di Box', en: 'Looking for a collector idea + Box', subIt: 'Pezzo coordinato con espositore 3D', subEn: 'Coordinated build with 3D box' },
      { val: 'browse', it: 'Voglio prima lasciarmi ispirare', en: 'I want inspiration first', subIt: 'Esplora combinazioni e progetti reali', subEn: 'Explore combos and real archive builds' },
    ],
  },
];

export function resolveFinderResult(finderAnswers) {
  const { category, vibe, goal } = finderAnswers;
  if (category === 'console') {
    if (vibe === 'crystal' || goal === 'browse') {
      return {
        badgeIt: 'CONSIGLIO RETROAVIA · HANDHELD',
        badgeEn: 'RETROAVIA PICK · HANDHELD',
        titleIt: 'Game Boy Advance SP — Shell Custom + IPS V3',
        titleEn: 'Game Boy Advance SP — Custom Shell + IPS V3',
        descIt: 'Il re dei restauri dal banco: schermo IPS ad alta luminosità, scocca clear o a tema e possibilità di usare anche la tua console.',
        descEn: 'Workbench favorite: high-brightness IPS panel, translucent or themed shell, and optional donor-console mode.',
        priceIt: 'GBA SP · Modalità IPS V3 / Console tua',
        priceEn: 'GBA SP · IPS V3 / Own-Unit Mode',
        thumb: './assets/products/gba-sp-thumb.webp',
        url: `${CONFIGURATOR_BASE}/console/gba-sp`,
      };
    }
    if (vibe === 'stealth') {
      return {
        badgeIt: 'NUOVO MODELLO · GAME BOY POCKET',
        badgeEn: 'NEW MODEL · GAME BOY POCKET',
        titleIt: 'Game Boy Pocket — Scocca Custom o Mod',
        titleEn: 'Game Boy Pocket — Custom Shell or Mod',
        descIt: 'Il classico compatto del 1996: personalizza la scocca (anche solo shell o con display IPS e USB-C) lasciando intatto il display.',
        descEn: 'The 1996 compact classic: customize the shell alone or go full IPS + USB-C with precision display masking.',
        priceIt: 'GB Pocket · Console o Solo Scocca',
        priceEn: 'GB Pocket · Full Mod or Shell Only',
        thumb: './assets/products/gb-pocket-thumb.webp',
        url: `${CONFIGURATOR_BASE}/console/gb-pocket`,
      };
    }
    return {
      badgeIt: 'CONSIGLIO RETROAVIA · POCKET RETRO',
      badgeEn: 'RETROAVIA PICK · POCKET RETRO',
      titleIt: 'Game Boy Color — Edizione IPS Custom',
      titleEn: 'Game Boy Color — Custom IPS Edition',
      descIt: 'Compatto, leggero e iconico con grafiche Pokémon/anime e schermo laminato ad alta resa cromatica.',
      descEn: 'Compact and iconic with vivid anime/Pokémon artwork and crisp laminated IPS screen.',
      priceIt: 'GBC · Sandbox Shell & Display',
      priceEn: 'GBC · Shell & Display Sandbox',
      thumb: './assets/products/gba-color-thumb.webp',
      url: `${CONFIGURATOR_BASE}/console/gba-color`,
    };
  }

  if (category === '3d') {
    return {
      badgeIt: 'NOVITÀ SANDBOX · STAMPA BAMBU A1',
      badgeEn: 'NEW SANDBOX · BAMBU A1 PRINT',
      titleIt: 'Custodia 3D Personalizzata (4 Colori o SVG)',
      titleEn: 'Custom 3D Case (4 Colors or SVG)',
      descIt: 'Carica un’immagine (ridotta ai 4 colori AMS) oppure un file .SVG per taglio in incavo/rilievo con anteprima PLA dal vivo.',
      descEn: 'Upload artwork (auto-mapped up to 4 AMS colors) or an .SVG file for recessed/raised engraving with live PLA tinting.',
      priceIt: 'Custodie 3D · SP / Color / Pocket / GBA',
      priceEn: '3D Cases · SP / Color / Pocket / GBA',
      thumb: './assets/gallery/pokemon-3d-cases-trio.webp',
      cover: true,
      url: `${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`,
    };
  }

  if (vibe === 'crystal') {
    return {
      badgeIt: 'NUOVA EDIZIONE · SERIE WS CRYSTAL',
      badgeEn: 'NEW EDITION · WS CRYSTAL SERIES',
      titleIt: 'Casio F-91WS-7 — Trasparente Crystal',
      titleEn: 'Casio F-91WS-7 — Translucent Crystal',
      descIt: 'Cassa e cinturino traslucidi che esaltano i quadranti luminosi e le grafiche retro con effetto ghiaccio unico.',
      descEn: 'Translucent resin case & strap highlighting luminous custom dials with an unmistakable ice aesthetic.',
      priceIt: 'F-91WS-7 · Sandbox + Box 3D',
      priceEn: 'F-91WS-7 · Sandbox + 3D Box',
      thumb: './assets/gallery/casio-zelda.webp',
      cover: true,
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91ws-7`,
    };
  }

  if (vibe === 'stealth' && goal === 'gift') {
    return {
      badgeIt: 'EDIZIONE ACCIAIO · COLLEZIONE',
      badgeEn: 'STEEL EDITION · COLLECTOR',
      titleIt: 'Casio A158WA-1 — Acciaio Vintage + Box 3D',
      titleEn: 'Casio A158WA-1 — Vintage Steel + 3D Box',
      descIt: 'Bracciale in acciaio inossidabile e quadrante personalizzato con leggibilità LCD intatta, perfetto abbinato a un Box 3D.',
      descEn: 'Stainless steel bracelet and custom dial with crisp LCD readability, ideal paired with a matching 3D Box.',
      priceIt: 'A158WA-1 · Serie Acciaio 2D/3D',
      priceEn: 'A158WA-1 · Steel Series 2D/3D',
      thumb: './assets/products/casio-a158w-thumb.webp',
      url: `${CONFIGURATOR_BASE}/orologi/casio-a158w`,
    };
  }

  if (vibe === 'stealth') {
    return {
      badgeIt: 'NUOVA EDIZIONE · MATTE BLACK',
      badgeEn: 'NEW EDITION · MATTE BLACK',
      titleIt: 'Casio F-91WB-1A — Nero Opaco Minimal',
      titleEn: 'Casio F-91WB-1A — Minimal Matte Black',
      descIt: 'Look pulitissimo senza scritte esterne superflue: cornice ideale per esaltare grafiche scure come Doctor Doom o Batman.',
      descEn: 'Clean minimalist bezel that frames dark artwork like Doctor Doom or stealth themes cleanly.',
      priceIt: 'F-91WB-1A · Sandbox Matte Black',
      priceEn: 'F-91WB-1A · Matte Black Sandbox',
      thumb: './assets/products/casio-f91w-thumb.webp',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91wb-1a`,
    };
  }

  if (goal === 'sandbox') {
    return {
      badgeIt: 'IL CLASSICO INTRAMONTABILE',
      badgeEn: 'TIMELESS CLASSIC',
      titleIt: 'Casio F-91W-1 — Il Classico da Personalizzare',
      titleEn: 'Casio F-91W-1 — Classic Custom Edition',
      descIt: 'L’icona degli anni ’90: leggero, affidabile e pronto per testare qualsiasi immagine o scritta nel Sandbox 2D.',
      descEn: 'The 90s icon: lightweight, timeless, and ready to preview your artwork or custom caption in the 2D Sandbox.',
      priceIt: 'F-91W-1 · Sandbox 2D Gratis',
      priceEn: 'F-91W-1 · Free 2D Sandbox',
      thumb: './assets/products/casio-f91w-thumb.webp',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    };
  }

  return {
    badgeIt: 'NUOVA EDIZIONE · SERIE MATTE BLU',
    badgeEn: 'NEW EDITION · MATTE BLUE SERIES',
    titleIt: 'Casio F-91WB-2A1 — Blu Opaco Pop',
    titleEn: 'Casio F-91WB-2A1 — Pop Matte Blue',
    descIt: 'Colore intenso dal fascino moderno, pensato per grafiche Pokémon, Spider-Man o One Piece dal contrasto spettacolare.',
    descEn: 'Bold matte blue finish tailored for Pokémon, Spider-Man, or One Piece dial builds.',
    priceIt: 'F-91WB-2A1 · Sandbox Matte Pop',
    priceEn: 'F-91WB-2A1 · Matte Pop Sandbox',
    thumb: './assets/products/casio-f91w-thumb.webp',
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91wb-2a1`,
  };
}

export function safeImageUrl(url, allowReelsCdn = false) {
  if (typeof url !== 'string') return '';
  const s = url.trim();
  if (!s || /[\s"'<>\\]/.test(s)) return '';
  if (s.startsWith('./assets/') && !s.includes('..')) return s;
  if (s.startsWith(SAFE_STORAGE_PREFIX)) return s;
  if (allowReelsCdn) {
    try {
      const u = new URL(s);
      if (
        u.protocol === 'https:' &&
        (/(^|\.)instagram\.com$/i.test(u.hostname) ||
          /(^|\.)cdninstagram\.com$/i.test(u.hostname) ||
          /(^|\.)fbcdn\.net$/i.test(u.hostname))
      ) {
        return u.toString();
      }
    } catch {
      return '';
    }
  }
  return '';
}

export function safeReelUrl(url) {
  if (typeof url !== 'string') return 'https://www.instagram.com/retroavia_/reels/';
  try {
    const u = new URL(url.trim());
    if (u.protocol === 'https:' && /^(www\.)?instagram\.com$/i.test(u.hostname)) {
      return u.toString();
    }
  } catch {
    /* fallback */
  }
  return 'https://www.instagram.com/retroavia_/reels/';
}

export function getCategoryMeta(cat, lang) {
  const isEn = lang === 'en';
  switch (cat) {
    case 'gameboy':
      return {
        label: isEn ? 'Game Boy Shell' : 'Shell Game Boy',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2"/><rect width="8" height="6" x="8" y="5" rx="1"/><line x1="9" x2="9" y1="14" y2="18"/><line x1="7" x2="11" y1="16" y2="16"/><circle cx="15" cy="15" r="0.8"/><circle cx="15" cy="17.5" r="0.8"/></svg>',
      };
    case '3d':
      return {
        label: isEn ? '3D Print' : 'Stampa 3D',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
      };
    case 'other':
      return {
        label: isEn ? 'Custom Concept' : 'Altro Concept',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3"/><path d="M18.36 5.64 16.24 7.76"/><path d="M21 12h-3"/><path d="M18.36 18.36l-2.12-2.12"/><path d="M12 21v-3"/><path d="M5.64 18.36l2.12-2.12"/><path d="M3 12h3"/><path d="M5.64 5.64l2.12 2.12"/></svg>',
      };
    default:
      return {
        label: isEn ? 'Casio Dial' : 'Quadrante Casio',
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="12" x="6" y="6" rx="2"/><path d="M9 6V2h6v4"/><path d="M9 18v4h6v-4"/><path d="M9.5 12h5"/></svg>',
      };
  }
}

export function getRoundLabel(roundNum, totalRounds, isEn) {
  const remaining = Math.max(0, totalRounds - roundNum);
  if (remaining === 0) return isEn ? 'Grand Final' : 'Gran Finale';
  if (remaining === 1) return isEn ? 'Semifinals' : 'Semifinali';
  if (remaining === 2) return isEn ? 'Quarterfinals' : 'Quarti di Finale';
  if (remaining === 3) return isEn ? 'Round of 16' : 'Ottavi';
  return `Round ${roundNum}`;
}
