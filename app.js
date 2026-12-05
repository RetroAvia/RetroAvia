(() => {
  'use strict';

  const CONFIGURATOR_BASE = 'https://configuratore-five.vercel.app';
  const EMAIL = 'retroaviaofficial@gmail.com';

  const GALLERY_DATA = [
    {
      src: './assets/gallery/casio-f91w-spiderman-watch.jpg',
      altIt: 'Casio A158W personalizzato con display a tema Spider-Man',
      altEn: 'Casio A158W customized with a Spider-Man themed display',
      capIt: 'Casio A158W — tema Spider-Man',
      capEn: 'Casio A158W — Spider-Man theme',
      url: `${CONFIGURATOR_BASE}/orologi/casio-a158w`,
    },
    {
      src: './assets/gallery/box-3d-spiderman.jpg',
      altIt: 'Box 3D personalizzato Casio x Spider-Man',
      altEn: 'Custom 3D box, Casio x Spider-Man',
      capIt: 'Box 3D su misura abbinato all’orologio',
      capEn: 'Custom 3D box matched to the watch',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    },
    {
      src: './assets/gallery/gba-sp-gameboy-boot.jpg',
      altIt: 'Game Boy Advance SP con scocca viola trasparente',
      altEn: 'Game Boy Advance SP with a clear purple shell',
      capIt: 'Game Boy Advance SP — scocca trasparente',
      capEn: 'Game Boy Advance SP — clear shell',
      url: `${CONFIGURATOR_BASE}/console/gba-sp`,
    },
    {
      src: './assets/gallery/gba-advance-dragonite.jpg',
      altIt: 'Game Boy personalizzato con grafica Dragonite Pokémon',
      altEn: 'Game Boy customized with Pokémon Dragonite artwork',
      capIt: 'Game Boy — tema Pokémon Dragonite',
      capEn: 'Game Boy — Pokémon Dragonite theme',
      url: `${CONFIGURATOR_BASE}/console/gba-advance`,
    },
    {
      src: './assets/gallery/pokemon-3d-cases-trio.jpg',
      altIt: 'Tre custodie stampate in 3D con incisioni Pokémon',
      altEn: 'Three 3D-printed cases with Pokémon engravings',
      capIt: 'Custodie 3D su misura',
      capEn: 'Custom 3D-printed cases',
      url: `${CONFIGURATOR_BASE}/console/gba-sp`,
    },
    {
      src: './assets/gallery/casio-zelda.webp',
      altIt: 'Casio F-91W personalizzato a tema The Legend of Zelda',
      altEn: 'Custom The Legend of Zelda Casio F-91W',
      capIt: 'Casio F-91W — The Legend of Zelda',
      capEn: 'Casio F-91W — The Legend of Zelda',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    },
    {
      src: './assets/gallery/casio-blastoise.webp',
      altIt: 'Casio F-91W personalizzato a tema Pokémon Blastoise',
      altEn: 'Custom Pokémon Blastoise Casio F-91W',
      capIt: 'Casio F-91W — Pokémon Blastoise',
      capEn: 'Casio F-91W — Pokémon Blastoise',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    },
    {
      src: './assets/gallery/gba-sp-mega-charizard-x.webp',
      altIt: 'Game Boy Advance SP IPS custom Mega Charizard X',
      altEn: 'Custom Mega Charizard X IPS Game Boy Advance SP',
      capIt: 'GBA SP IPS — Mega Charizard X',
      capEn: 'GBA SP IPS — Mega Charizard X',
      url: `${CONFIGURATOR_BASE}/console/gba-sp`,
    },
    {
      src: './assets/gallery/gba-sp-gengar.webp',
      altIt: 'Game Boy Advance SP personalizzato a tema Gengar',
      altEn: 'Custom Gengar IPS Game Boy Advance SP',
      capIt: 'GBA SP IPS — Pokémon Gengar',
      capEn: 'GBA SP IPS — Pokémon Gengar',
      url: `${CONFIGURATOR_BASE}/console/gba-sp`,
    },
    {
      src: './assets/gallery/gbc-charizard.webp',
      altIt: 'Game Boy Color custom a tema Charizard',
      altEn: 'Custom Charizard Game Boy Color',
      capIt: 'Game Boy Color — Charizard',
      capEn: 'Game Boy Color — Charizard',
      url: `${CONFIGURATOR_BASE}/console/game-boy-color`,
    },
    {
      src: './assets/gallery/dsi-spiderman.webp',
      altIt: 'Nintendo DSi custom a tema Spider-Man',
      altEn: 'Custom Spider-Man Nintendo DSi',
      capIt: 'Nintendo DSi — tema Spider-Man',
      capEn: 'Nintendo DSi — Spider-Man theme',
      url: 'https://retroavia.github.io/Galleria/',
    },
    {
      src: './assets/gallery/custodia-3d-umbreon.webp',
      altIt: 'Custodia protettiva stampata in 3D Umbreon VMAX per GBA SP',
      altEn: 'Umbreon VMAX 3D-printed protective case for GBA SP',
      capIt: 'Custodia 3D — Umbreon VMAX',
      capEn: '3D Case — Umbreon VMAX',
      url: 'https://retroavia.github.io/Galleria/',
    },
  ];

  const HOLO_ITEMS = [
    {
      title: 'Casio F-91W Spider-Man',
      badgeIt: 'Casio Mod',
      badgeEn: 'Casio Mod',
      code: 'RA-MOD #01',
      subIt: 'Quadrante & filtro personalizzato',
      subEn: 'Custom dial insert & LCD filter',
      img: './assets/gallery/casio-f91w-spiderman-watch.jpg',
    },
    {
      title: 'GBA SP Mega Charizard X',
      badgeIt: 'Console IPS',
      badgeEn: 'IPS Handheld',
      code: 'RA-MOD #42',
      subIt: 'Scocca UV custom · Schermo IPS V3',
      subEn: 'UV custom shell · IPS V3 screen',
      img: './assets/gallery/gba-sp-mega-charizard-x.webp',
    },
    {
      title: 'Custodia 3D Umbreon VMAX',
      badgeIt: 'Stampa 3D',
      badgeEn: '3D Print',
      code: 'RA-3D #18',
      subIt: 'Case rigido multicolore stampato in 3D',
      subEn: 'Multi-color 3D-printed hard case',
      img: './assets/gallery/custodia-3d-umbreon.webp',
    },
  ];

  const COMPARE_MODELS = [
    {
      switchToIt: 'Cambia: GBA SP',
      switchToEn: 'Switch: GBA SP',
      before: './assets/products/casio-f91w-thumb.webp',
      after: './assets/gallery/casio-f91w-spiderman-watch.jpg',
    },
    {
      switchToIt: 'Cambia: Casio F-91W',
      switchToEn: 'Switch: Casio F-91W',
      before: './assets/products/gba-sp-thumb.webp',
      after: './assets/gallery/gba-sp-mega-charizard-x.webp',
    },
  ];

  const I18N = {
    it: {
      skipToContent: 'Vai al contenuto principale',
      navCreations: 'Creazioni',
      navWorkbench: 'Workbench 3D',
      navEcosystem: 'Sandbox & Archivi',
      navGallery: 'Galleria',
      navFaq: 'FAQ',
      navContact: 'Contatti',
      navConfigure: 'Apri Sandbox 2D',
      heroBadge: 'Progetto Hobbistico & Collezionistico · dal 2023',
      heroTitlePrefix: 'Oggetti iconici,',
      heroTitleAccent: 'resi pezzi unici',
      heroTitleFlourish: 'al banco',
      heroSubtitle:
        'Orologi Casio personalizzati, creazioni in stampa 3D e restauri Game Boy realizzati nel tempo libero per pura passione retro. Sperimenta la tua idea nel sandbox 2D gratuito o esplora l’archivio completo.',
      heroCtaPrimary: 'Prova il Sandbox 2D',
      heroCtaSecondary: 'Esplora in 3D',
      trustOrders: '76+ Creazioni nell’archivio',
      trustRating: '4,9★ Feedback Community',
      trustShipping: '100% Passione Artigianale',
      bentoCasioPill: 'Mod · F-91W / A158W',
      bentoCasioCap: 'Casio A158W & F-91W Custom',
      bento3dPill: 'Box 3D',
      bento3dCap: 'Stampa 3D su misura',
      bentoGbPill: 'Custom Shell',
      bentoGbCap: 'Game Boy Collector Mod',
      linesEyebrow: 'Le mie passioni',
      linesTitle: 'Tre anime, un solo banco da lavoro',
      linesSubtitle:
        'Dalla micro-personalizzazione sugli orologi digitali fino alla stampa 3D creativa e al restauro di console portatili.',
      line1Tag: 'Casio F-91W · A158W',
      line1Title: 'Orologi Casio Mod',
      line1Desc:
        'Quadranti personalizzati con grafiche e temi iconici, leggibilità LCD preservata e box espositivi in carta o stampati in 3D coordinati al pezzo.',
      line1Spec1: 'Display F-91W / A158W',
      line1Spec2: 'Box Carta o 3D',
      line1Spec3: 'Cura hobbistica',
      line1Cta: 'Prova nel Sandbox Casio',
      line2Tag: 'Box · Custodie · Desk Setup',
      line2Title: 'Stampa 3D Creativa',
      line2Desc:
        'Box da collezione per orologi, custodie rigide e grip per console, portachiavi, stand da vetrina e piccoli gadget stampati in multicolore.',
      line2Spec1: 'Stampa multicolore',
      line2Spec2: 'Incastri su misura',
      line2Spec3: '16+ modelli in archivio',
      line2Cta: 'Esplora in Galleria',
      line3Tag: 'GBA SP · GBC · GBA',
      line3Title: 'Restauri & Mod Game Boy',
      line3Desc:
        'Progetti collezionistici curati nei dettagli: scocche UV personalizzate, schermi IPS ad alta luminosità, kit LED, ricarica USB-C e audio revisionato.',
      line3Spec1: 'Schermi IPS V3',
      line3Spec2: 'Anche su tua console',
      line3Spec3: '50+ esemplari creati',
      line3Cta: 'Prova nel Sandbox Console',
      wbEyebrow: 'Esperienza Interattiva',
      wbTitle: 'Esplora i dettagli in 3D',
      wbSubtitle:
        'Trascina la vetrina 3D per inclinare il pezzo sotto la luce del laboratorio, oppure scorri il cursore per confrontare base stock e risultato mod.',
      wbHoloKicker: 'Vetrina 3D · Trascina per ruotare',
      wbOrbit: 'Auto-Orbita',
      wbCompareKicker: 'Prima / Dopo · Trascina lo slider',
      wbStock: 'Base Stock',
      wbModded: 'Mod RetroAvia',
      wbCompareDesc:
        'Dal modello classico di fabbrica a un pezzo unico curato su misura nei colori, nel quadrante e nei materiali.',
      ecoEyebrow: 'Sandbox, Gioco & Archivi',
      ecoTitle: 'Tutto l’ecosistema RetroAvia, collegato',
      ecoSubtitle:
        'Progetta liberamente nel sandbox 2D interattivo, gioca per sbloccare badge e bonus community o scopri i pezzi della collezione personale.',
      ecoLabPill: 'Gratis · Interattivo',
      ecoLabTitle: 'RetroAvia Lab — Sandbox 2D / 3D',
      ecoLabDesc:
        'Carica una tua immagine o prova un preset demo, aggiungi testo personalizzato, regola filtri, attiva l’ispezione 3D, vedi una stima indicativa dei componenti ed esporta il render.',
      ecoLabCta: 'Apri il Sandbox 2D',
      ecoGamePill: 'v4.2 · 8 Dimensioni',
      ecoGameDesc:
        'Otto dimensioni, 4 boss, colonna sonora chiptune e classifica settimanale live: gioca gratis dal browser e sblocca codici bonus community.',
      ecoGameCta: 'Gioca ora',
      ecoEbayPill: 'Privato · 100% Feedback',
      ecoEbayTitle: 'Profilo Collezionista eBay',
      ecoEbayDesc:
        'Cessione occasionale tra privati di alcuni orologi e prototipi 3D dalla collezione personale, con spedizione tracciata tra appassionati in Italia e UE.',
      ecoEbayCta: 'Vedi profilo eBay',
      ecoWallapopPill: 'Privato · 4,9★ Community',
      ecoWallapopTitle: 'Bacheca Privata Wallapop',
      ecoWallapopDesc:
        'Annunci tra privati e collezionisti con oltre 100 scambi e cessioni occasionali concluse positivamente: Casio mod, custodie 3D e console della mia raccolta.',
      ecoWallapopCta: 'Apri annunci Wallapop',
      galleryEyebrow: 'Archivio del banco',
      galleryTitle: 'Creazioni reali, foto senza filtri',
      filterAll: 'Tutti',
      filterCasio: 'Casio',
      filter3d: 'Stampa 3D',
      filterGb: 'Game Boy',
      randomCta: 'Sorprendimi!',
      galCap0: 'Casio A158W — tema Spider-Man',
      galCap1: 'Box 3D su misura abbinato all’orologio',
      galCap2: 'Game Boy Advance SP — scocca trasparente',
      galCap3: 'Game Boy — tema Pokémon Dragonite',
      galCap4: 'Custodie 3D su misura',
      galCap5: 'Casio F-91W — The Legend of Zelda',
      galCap6: 'Casio F-91W — Pokémon Blastoise',
      galCap7: 'GBA SP IPS — Mega Charizard X',
      galCap8: 'GBA SP IPS — Pokémon Gengar',
      galCap9: 'Game Boy Color — Charizard',
      galCap10: 'Nintendo DSi — tema Spider-Man',
      galCap11: 'Custodia 3D — Umbreon VMAX',
      galleryAllCta: 'Esplora tutta la Galleria (76 progetti)',
      processEyebrow: 'Come nasce un progetto',
      processTitle: 'Dall’idea sul sandbox al pezzo da collezione',
      processSubtitle:
        'Ogni creazione prende forma nel tempo libero, curando assemblaggio, stampa e dettagli come per la mia collezione personale.',
      step1Num: 'Passo 1',
      step1Title: 'Sperimenta in 2D',
      step1Desc: 'Scegli Casio o Game Boy nel sandbox, carica una grafica o usa un esempio e ruotala in tempo reale.',
      step2Num: 'Passo 2',
      step2Title: 'Scegli finiture e mod',
      step2Desc: 'Esplora combinazioni di scocche, box 3D o display IPS vedendo una stima indicativa dei materiali.',
      step3Num: 'Passo 3',
      step3Title: 'Condividi il render',
      step3Desc: 'Mandami la bozza su Instagram o via email per scambiarci idee, consigli tecnici o valutare una mod dedicata.',
      step4Num: 'Passo 4',
      step4Title: 'Banco & Collezionismo',
      step4Desc: 'Lavorazione hobbistica accurata e spedizione tracciata sicura per eventuali scambi o cessioni tra privati.',
      stat1: 'Progetti custom documentati in Galleria',
      stat2: 'Media feedback community & appassionati',
      stat3: 'Foto reali ad alta risoluzione dell’archivio',
      stat4: 'Dimensioni giocabili gratis su Dark Chronicles',
      faqEyebrow: 'Domande frequenti',
      faqTitle: 'Tutto spiegato in trasparenza',
      faqQ1: 'RetroAvia è un negozio online o un progetto personale?',
      faqA1: 'RetroAvia è il mio portfolio hobbistico e creativo dedicato a Casio custom, Game Boy e stampa 3D. Non è un e-commerce commerciale né un’attività con P.IVA: non c’è alcun carrello né checkout, e alcuni pezzi della mia raccolta appaiono solo occasionalmente come cessioni tra privati.',
      faqQ2: 'Quanto tempo richiede una creazione nel tempo libero?',
      faqA2: 'Essendo una passione coltivata al di fuori degli impegni quotidiani, servono indicativamente circa 1 settimana per un quadrante Casio e 4–5 settimane per un restauro completo Game Boy.',
      faqQ3: 'Il Sandbox 2D online ha qualche costo o vincolo?',
      faqA3: 'Assolutamente no: è uno strumento interattivo completamente gratuito e accessibile a tutti. Le immagini restano nel tuo browser e i totali mostrati sono solo stime indicative di componenti e materiali.',
      faqQ4: 'Posso restaurare o personalizzare un mio Game Boy?',
      faqA4: 'Sì! Nel sandbox trovi l’opzione dedicata a chi possiede già una console base (stima ridotta di 50 € perché non serve procurare una console donatrice). Scrivimi in DM per parlarne insieme.',
      faqQ5: 'Realizzi anche oggetti 3D o temi su ispirazione della community?',
      faqA5: 'Volentieri: se hai in mente una stampa 3D creativa, una custodia o un tema particolare per un Casio o una console retro, raccontami l’idea su Instagram @retroavia_ o via email.',
      contactEyebrow: 'Parliamone tra appassionati',
      contactTitle: 'Hai un’idea retro o 3D in mente?',
      contactDesc: 'Gioca con il Sandbox 2D per provare grafiche dal vivo, esplora i 76 progetti in Galleria oppure scrivimi direttamente su Instagram.',
      copyEmail: 'Copia email',
      emailCopiedToast: 'Email copiata negli appunti!',
      footerEyebrow: 'Passione Custom Tech & Collezionismo',
      footerConfig: 'Sandbox 2D',
      footerGallery: 'Galleria',
      footerNote: 'Progetto amatoriale e portfolio collezionistico personale dal 2023 — nessuna attività commerciale o vendita diretta su questo sito.',
      lightboxCta: 'Prova nel Sandbox 2D',
      konamiEyebrow: 'Easter Egg Sbloccato',
      konamiTitle: 'Club Segreto Aviatore!',
      konamiDesc: 'Hai sbloccato il badge collezionista della community RetroAvia. Menziona questo codice segreto quando ci scrivi su Instagram:',
      konamiCopy: 'Copia badge',
      konamiCopiedToast: 'Badge KONAMI10 copiato!',
      closeLabel: 'Chiudi',
    },
    en: {
      skipToContent: 'Skip to main content',
      navCreations: 'Creations',
      navWorkbench: '3D Workbench',
      navEcosystem: 'Sandbox & Archives',
      navGallery: 'Gallery',
      navFaq: 'FAQ',
      navContact: 'Contact',
      navConfigure: 'Open 2D Sandbox',
      heroBadge: 'Hobbyist & Collector Passion Project · since 2023',
      heroTitlePrefix: 'Iconic tech,',
      heroTitleAccent: 'crafted one-of-a-kind',
      heroTitleFlourish: 'at the bench',
      heroSubtitle:
        'Custom Casio watches, creative 3D prints, and Game Boy restorations crafted in my spare time out of pure retro passion. Experiment in the free 2D sandbox or explore the archive.',
      heroCtaPrimary: 'Try 2D Sandbox',
      heroCtaSecondary: 'Explore in 3D',
      trustOrders: '76+ Archived builds',
      trustRating: '4.9★ Community Feedback',
      trustShipping: '100% Hobbyist Craft',
      bentoCasioPill: 'Mod · F-91W / A158W',
      bentoCasioCap: 'Custom Casio A158W & F-91W',
      bento3dPill: '3D Box',
      bento3dCap: 'Tailor-made 3D prints',
      bentoGbPill: 'Custom Shell',
      bentoGbCap: 'Game Boy Collector Mod',
      linesEyebrow: 'What I tinker with',
      linesTitle: 'Three lines, one hobbyist workbench',
      linesSubtitle:
        'From micro-customized digital watches to creative 3D printing and collector-grade handheld restorations.',
      line1Tag: 'Casio F-91W · A158W',
      line1Title: 'Custom Casio Watches',
      line1Desc:
        'Custom dials featuring iconic artwork and themes, full LCD digit legibility preserved, plus optional matching paper or 3D-printed collector boxes.',
      line1Spec1: 'F-91W / A158W Display',
      line1Spec2: 'Paper or 3D Box',
      line1Spec3: 'Hobbyist craft',
      line1Cta: 'Try Casio Sandbox',
      line2Tag: 'Boxes · Cases · Desk Setup',
      line2Title: 'Creative 3D Printing',
      line2Desc:
        'Collector watch display boxes, rigid console cases and grips, keychains, display stands, and multi-color 3D-printed desk accessories.',
      line2Spec1: 'Multicolor printing',
      line2Spec2: 'Precision fit',
      line2Spec3: '16+ models archived',
      line2Cta: 'Browse Full Gallery',
      line3Tag: 'GBA SP · GBC · GBA',
      line3Title: 'Game Boy Mods & Restorations',
      line3Desc:
        'Collector-grade builds: UV-printed shells, high-brightness IPS screens, LED kits, USB-C charging, and serviced audio.',
      line3Spec1: 'IPS V3 Screens',
      line3Spec2: 'Also on your console',
      line3Spec3: '50+ builds archived',
      line3Cta: 'Try Handheld Sandbox',
      wbEyebrow: 'Interactive Experience',
      wbTitle: 'Inspect details in 3D',
      wbSubtitle:
        'Drag the 3D showcase to tilt each collector piece under studio light, or slide the bar to compare a factory stock unit against a RetroAvia mod.',
      wbHoloKicker: '3D Showcase · Drag to tilt',
      wbOrbit: 'Auto-Orbit',
      wbCompareKicker: 'Before / After · Drag slider',
      wbStock: 'Stock Base',
      wbModded: 'RetroAvia Mod',
      wbCompareDesc:
        'From a classic factory unit to a bespoke collector piece dialed in across colors, dial insert, and hardware.',
      ecoEyebrow: 'Sandbox, Game & Archives',
      ecoTitle: 'The RetroAvia ecosystem, connected',
      ecoSubtitle:
        'Experiment freely inside the 2D sandbox, play to unlock community badges and bonuses, or browse pieces from my personal collection.',
      ecoLabPill: 'Free · Interactive',
      ecoLabTitle: 'RetroAvia Lab — 2D / 3D Sandbox',
      ecoLabDesc:
        'Upload artwork or test 1-tap demo presets, add custom text, tweak filters, toggle 3D inspect mode, check indicative part estimates, and export your render.',
      ecoLabCta: 'Launch 2D Sandbox',
      ecoGamePill: 'v4.2 · 8 Dimensions',
      ecoGameDesc:
        'Eight dimensions, 4 bosses, chiptune music, and live weekly leaderboard: play free in your browser and unlock community bonus codes.',
      ecoGameCta: 'Play now',
      ecoEbayPill: 'Private · 100% Feedback',
      ecoEbayTitle: 'eBay Collector Profile',
      ecoEbayDesc:
        'Occasional private collector listings for watches and 3D prototypes from my personal collection with tracked EU shipping.',
      ecoEbayCta: 'View eBay profile',
      ecoWallapopPill: 'Private · 4.9★ Community',
      ecoWallapopTitle: 'Private Wallapop Listings',
      ecoWallapopDesc:
        'Private collector swaps and listings backed by 100+ positive community exchanges: custom Casios, 3D cases, stands, and modded handhelds.',
      ecoWallapopCta: 'Open Wallapop listings',
      galleryEyebrow: 'Workbench archive',
      galleryTitle: 'Real builds, unfiltered photography',
      filterAll: 'All',
      filterCasio: 'Casio',
      filter3d: '3D Print',
      filterGb: 'Game Boy',
      randomCta: 'Surprise me!',
      galCap0: 'Casio A158W — Spider-Man theme',
      galCap1: 'Custom 3D box matched to the watch',
      galCap2: 'Game Boy Advance SP — clear shell',
      galCap3: 'Game Boy — Pokémon Dragonite theme',
      galCap4: 'Custom 3D-printed cases',
      galCap5: 'Casio F-91W — The Legend of Zelda',
      galCap6: 'Casio F-91W — Pokémon Blastoise',
      galCap7: 'GBA SP IPS — Mega Charizard X',
      galCap8: 'GBA SP IPS — Pokémon Gengar',
      galCap9: 'Game Boy Color — Charizard',
      galCap10: 'Nintendo DSi — Spider-Man theme',
      galCap11: '3D Case — Umbreon VMAX',
      galleryAllCta: 'Explore the Full Gallery (76 projects)',
      processEyebrow: 'How a build comes to life',
      processTitle: 'From sandbox mockup to collector piece',
      processSubtitle:
        'Every creation takes shape in my free time, crafted and assembled with the same care as pieces in my own shelf.',
      step1Num: 'Step 1',
      step1Title: 'Experiment in 2D',
      step1Desc: 'Pick a Casio or Game Boy in the sandbox, drop an image or preset, and align it live.',
      step2Num: 'Step 2',
      step2Title: 'Explore finishes & mods',
      step2Desc: 'Test shells, 3D boxes, or IPS screens while seeing an indicative parts & materials estimate.',
      step3Num: 'Step 3',
      step3Title: 'Share the render',
      step3Desc: 'Send your concept via Instagram or email to swap ideas, tech tips, or discuss a dedicated hobby build.',
      step4Num: 'Step 4',
      step4Title: 'Bench & Collecting',
      step4Desc: 'Careful spare-time craftsmanship and tracked shipping for private collector swaps or occasional transfers.',
      stat1: 'Documented custom builds in Gallery',
      stat2: 'Community & collector feedback rating',
      stat3: 'High-res real workbench photographs',
      stat4: 'Playable dimensions in Dark Chronicles',
      faqEyebrow: 'FAQ',
      faqTitle: 'Full transparency',
      faqQ1: 'Is RetroAvia a commercial store or a personal hobby project?',
      faqA1: 'RetroAvia is my personal hobbyist & collector portfolio dedicated to custom Casio watches, Game Boy mods, and creative 3D printing. It is NOT a commercial e-commerce store: there is no cart or checkout, and select pieces from my collection appear only occasionally as private collector transfers.',
      faqQ2: 'How long does a build take in your spare time?',
      faqA2: 'Because everything is crafted outside daily commitments, a custom Casio dial takes roughly 1 week while a full Game Boy restoration takes 4–5 weeks.',
      faqQ3: 'Does the 2D Sandbox cost anything or create obligations?',
      faqA3: 'Never: the sandbox is completely free and open to everyone. Uploaded artwork stays inside your browser and any numbers shown are indicative parts estimates only.',
      faqQ4: 'Can I restore or mod a Game Boy I already own?',
      faqA4: 'Yes! The sandbox includes a mode for your own donor console (reducing the parts estimate by €50). Message me on Instagram to talk details.',
      faqQ5: 'Do you also make custom 3D prints inspired by community ideas?',
      faqA5: 'Gladly! If you have a creative 3D stand, case, or custom retro theme in mind, message @retroavia_ on Instagram or drop an email.',
      contactEyebrow: 'Connect as collectors',
      contactTitle: 'Got a retro or 3D idea in mind?',
      contactDesc: 'Tinker in the free 2D Sandbox, browse all 76 Gallery projects, or message me directly on Instagram.',
      copyEmail: 'Copy email',
      emailCopiedToast: 'Email copied to clipboard!',
      footerEyebrow: 'Hobbyist Custom Tech & Collecting',
      footerConfig: '2D Sandbox',
      footerGallery: 'Gallery',
      footerNote: 'Personal amateur & collector portfolio since 2023 — no commercial business activity or direct online store.',
      lightboxCta: 'Try in 2D Sandbox',
      konamiEyebrow: 'Easter Egg Unlocked',
      konamiTitle: 'Secret Aviator Club!',
      konamiDesc: 'You unlocked the RetroAvia community collector badge. Mention this secret code when messaging on Instagram:',
      konamiCopy: 'Copy badge',
      konamiCopiedToast: 'Badge KONAMI10 copied!',
      closeLabel: 'Close',
    },
  };

  let currentLang = localStorage.getItem('retroavia_site_lang') === 'en' ? 'en' : 'it';
  let activeLightboxIndex = null;

  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scrollProgress');
  const scrollTopBtn = document.getElementById('scrollTop');
  const toastEl = document.getElementById('toast');
  const langToggle = document.getElementById('langToggle');
  const langCodeEl = document.getElementById('langCode');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuOpenIcon = document.getElementById('menuOpenIcon');
  const menuCloseIcon = document.getElementById('menuCloseIcon');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxCta = document.getElementById('lightboxCta');
  const konamiModal = document.getElementById('konamiModal');

  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  let activeHoloIdx = 0;
  let activeCompareIdx = 0;

  function renderHoloState() {
    const item = HOLO_ITEMS[activeHoloIdx];
    if (!item) return;
    const titleEl = document.getElementById('holoTitle');
    const imgEl = document.getElementById('holoImg');
    const badgeEl = document.getElementById('holoBadge');
    const codeEl = document.getElementById('holoCode');
    const subEl = document.getElementById('holoSub');
    if (titleEl) titleEl.textContent = item.title;
    if (imgEl) { imgEl.src = item.img; imgEl.alt = item.title; }
    if (badgeEl) badgeEl.textContent = currentLang === 'en' ? item.badgeEn : item.badgeIt;
    if (codeEl) codeEl.textContent = item.code;
    if (subEl) subEl.textContent = currentLang === 'en' ? item.subEn : item.subIt;
    document.querySelectorAll('.wb-pill').forEach((b, i) => b.classList.toggle('is-active', i === activeHoloIdx));
  }

  function renderCompareModel() {
    const model = COMPARE_MODELS[activeCompareIdx];
    const btn = document.getElementById('compareModelBtn');
    const beforeImg = document.getElementById('compareBeforeImg');
    const afterImg = document.getElementById('compareAfterImg');
    if (!model) return;
    if (beforeImg) beforeImg.src = model.before;
    if (afterImg) afterImg.src = model.after;
    if (btn) btn.textContent = currentLang === 'en' ? model.switchToEn : model.switchToIt;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('retroavia_site_lang', lang);
    document.documentElement.lang = lang;
    if (langCodeEl) langCodeEl.textContent = lang.toUpperCase();
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) el.textContent = dict[key];
    });
    renderHoloState();
    renderCompareModel();
    if (activeLightboxIndex !== null) {
      renderLightbox(activeLightboxIndex);
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'it' ? 'en' : 'it');
    });
  }

  // Mobile drawer
  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (menuOpenIcon && menuCloseIcon) {
      menuOpenIcon.toggleAttribute('hidden', open);
      menuCloseIcon.toggleAttribute('hidden', !open);
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Hero Interactive Amber/Crimson Ember Canvas (pauses when reduced-motion or off-screen)
  const heroCanvas = document.getElementById('heroCanvas');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroCanvas && heroCanvas.getContext && !prefersReduced) {
    const ctx = heroCanvas.getContext('2d');
    const sparks = [];
    const mouse = { x: -9999, y: -9999 };
    let heroVisible = true;
    let cw = 0;
    let ch = 0;

    function resizeCanvas() {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      cw = rect.width;
      ch = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      heroCanvas.width = Math.max(1, Math.floor(cw * dpr));
      heroCanvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const sparkCount = window.innerWidth < 768 ? 22 : 42;
    for (let i = 0; i < sparkCount; i++) {
      sparks.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 1 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.35,
        alpha: 0.2 + Math.random() * 0.55,
        brass: Math.random() > 0.38,
      });
    }

    heroCanvas.parentElement.addEventListener('pointermove', (e) => {
      const r = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    heroCanvas.parentElement.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      }).observe(heroCanvas.parentElement);
    }

    function drawParticles() {
      if (heroVisible && ctx) {
        ctx.clearRect(0, 0, cw, ch);
        for (let i = 0; i < sparks.length; i++) {
          const s = sparks[i];
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            s.x += (dx / dist) * 0.8;
            s.y += (dy / dist) * 0.8;
          }
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -8) { s.y = ch + 8; s.x = Math.random() * cw; }
          if (s.x < -8) s.x = cw + 8;
          if (s.x > cw + 8) s.x = -8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = s.brass
            ? `rgba(232, 176, 75, ${s.alpha})`
            : `rgba(193, 39, 45, ${s.alpha * 0.85})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(drawParticles);
    }
    requestAnimationFrame(drawParticles);
  }

  // Desktop 3D Pointer Tilt + Specular Glare
  const canHoverTilt = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHoverTilt && !prefersReduced) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 9;
        const ry = (px - 0.5) * 9;
        card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Interactive 3D Collector Showcase (#holoStage)
  const holoViewport = document.getElementById('holoViewport');
  const holoCard = document.getElementById('holoCard');
  const holoOrbitBtn = document.getElementById('holoOrbitBtn');
  let holoAutoOrbit = true;
  let holoDragging = false;
  let holoRx = 4;
  let holoRy = -8;
  let lastDragX = 0;
  let lastDragY = 0;
  let orbitAngle = 0;

  document.querySelectorAll('.wb-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeHoloIdx = Number(btn.getAttribute('data-holo-index') || 0);
      renderHoloState();
    });
  });

  holoOrbitBtn?.addEventListener('click', () => {
    holoAutoOrbit = !holoAutoOrbit;
    holoOrbitBtn.classList.toggle('is-active', holoAutoOrbit);
    holoOrbitBtn.setAttribute('aria-pressed', String(holoAutoOrbit));
  });

  if (holoViewport && holoCard) {
    holoViewport.addEventListener('pointerdown', (e) => {
      holoDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      holoViewport.setPointerCapture(e.pointerId);
    });
    holoViewport.addEventListener('pointermove', (e) => {
      const r = holoViewport.getBoundingClientRect();
      holoCard.style.setProperty('--holo-x', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
      holoCard.style.setProperty('--holo-y', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      if (!holoDragging) return;
      holoRy = Math.max(-26, Math.min(26, holoRy + (e.clientX - lastDragX) * 0.35));
      holoRx = Math.max(-20, Math.min(20, holoRx - (e.clientY - lastDragY) * 0.35));
      lastDragX = e.clientX;
      lastDragY = e.clientY;
    });
    const endDrag = () => { holoDragging = false; };
    holoViewport.addEventListener('pointerup', endDrag);
    holoViewport.addEventListener('pointercancel', endDrag);

    function animateHolo() {
      if (!holoDragging && holoAutoOrbit && !prefersReduced) {
        orbitAngle += 0.018;
        holoRy = Math.sin(orbitAngle) * 14;
        holoRx = Math.cos(orbitAngle * 0.7) * 6;
      }
      holoCard.style.transform = `rotateX(${holoRx.toFixed(2)}deg) rotateY(${holoRy.toFixed(2)}deg)`;
      requestAnimationFrame(animateHolo);
    }
    requestAnimationFrame(animateHolo);
  }

  // Interactive Before / After Comparison Slider
  const compareStage = document.getElementById('compareStage');
  const compareClip = document.getElementById('compareClip');
  const compareHandle = document.getElementById('compareHandle');
  let comparePct = 52;
  let compareDragging = false;

  function setComparePercent(pct) {
    comparePct = Math.max(5, Math.min(95, pct));
    if (compareClip) compareClip.style.clipPath = `inset(0 ${(100 - comparePct).toFixed(1)}% 0 0)`;
    if (compareHandle) {
      compareHandle.style.left = `${comparePct.toFixed(1)}%`;
      compareHandle.setAttribute('aria-valuenow', String(Math.round(comparePct)));
    }
  }

  if (compareStage && compareHandle) {
    const updateFromClientX = (clientX) => {
      const r = compareStage.getBoundingClientRect();
      setComparePercent(((clientX - r.left) / r.width) * 100);
    };
    compareStage.addEventListener('pointerdown', (e) => {
      compareDragging = true;
      updateFromClientX(e.clientX);
      compareStage.setPointerCapture(e.pointerId);
    });
    compareStage.addEventListener('pointermove', (e) => {
      if (compareDragging) updateFromClientX(e.clientX);
    });
    const stopCmp = () => { compareDragging = false; };
    compareStage.addEventListener('pointerup', stopCmp);
    compareStage.addEventListener('pointercancel', stopCmp);
    compareHandle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') setComparePercent(comparePct - 4);
      if (e.key === 'ArrowRight') setComparePercent(comparePct + 4);
    });
    setComparePercent(52);
  }

  document.getElementById('compareModelBtn')?.addEventListener('click', () => {
    activeCompareIdx = (activeCompareIdx + 1) % COMPARE_MODELS.length;
    renderCompareModel();
  });

  // Gallery filter + Surprise Me Random Picker
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.gallery-card').forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.toggleAttribute('hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  document.getElementById('randomWorkBtn')?.addEventListener('click', () => {
    const rand = Math.floor(Math.random() * GALLERY_DATA.length);
    openLightbox(rand);
  });

  // Lightbox
  function renderLightbox(index) {
    const item = GALLERY_DATA[index];
    if (!item || !lightboxImg || !lightboxTitle || !lightboxCounter || !lightboxCta) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = currentLang === 'en' ? item.altEn : item.altIt;
    lightboxTitle.textContent = currentLang === 'en' ? item.capEn : item.capIt;
    lightboxCounter.textContent = `${index + 1} / ${GALLERY_DATA.length}`;
    lightboxCta.href = item.url;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    activeLightboxIndex = ((index % GALLERY_DATA.length) + GALLERY_DATA.length) % GALLERY_DATA.length;
    renderLightbox(activeLightboxIndex);
    lightbox.removeAttribute('hidden');
  }

  function closeLightbox() {
    if (!lightbox) return;
    activeLightboxIndex = null;
    lightbox.setAttribute('hidden', '');
  }

  document.querySelectorAll('[data-lightbox-index]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(Number(el.getAttribute('data-lightbox-index') || 0));
    });
  });

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => {
    if (activeLightboxIndex !== null) openLightbox(activeLightboxIndex - 1);
  });
  document.getElementById('lightboxNext')?.addEventListener('click', () => {
    if (activeLightboxIndex !== null) openLightbox(activeLightboxIndex + 1);
  });
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // FAQ accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const willOpen = !item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('is-open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  // Copy email
  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    if (await copyText(EMAIL)) {
      showToast(I18N[currentLang].emailCopiedToast);
    }
  });

  // Passive scroll listener: progress bar + header + scroll-to-top
  let scrollTicking = false;
  function updateScrollState() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollProgress) scrollProgress.style.width = `${Math.min(100, (y / maxScroll) * 100).toFixed(2)}%`;
    header?.classList.toggle('is-scrolled', y > 36);
    scrollTopBtn?.classList.toggle('is-visible', y > 320);
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });
  updateScrollState();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Scroll reveal + Count-Up numbers + Scroll-Spy
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('[data-count-to]').forEach((numEl) => {
              if (numEl.dataset.counted) return;
              numEl.dataset.counted = '1';
              const target = Number(numEl.dataset.countTo || 0);
              if (prefersReduced || target <= 0) {
                numEl.textContent = String(target);
                return;
              }
              const start = performance.now();
              const dur = 900;
              function step(now) {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                numEl.textContent = String(Math.round(target * eased));
                if (p < 1) requestAnimationFrame(step);
              }
              requestAnimationFrame(step);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );
    revealEls.forEach((el) => observer.observe(el));

    const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');
    const spySections = ['creations', 'workbench', 'tools', 'gallery', 'faq', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' },
    );
    spySections.forEach((sec) => spyObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Konami Code + Global Escape / Arrow navigation
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
  const keyBuffer = [];

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeLightboxIndex !== null) closeLightbox();
      if (konamiModal && !konamiModal.hasAttribute('hidden')) konamiModal.setAttribute('hidden', '');
      setDrawerOpen(false);
    } else if (activeLightboxIndex !== null) {
      if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    }

    keyBuffer.push(e.code);
    if (keyBuffer.length > KONAMI.length) keyBuffer.shift();
    if (keyBuffer.join(',') === KONAMI.join(',')) {
      keyBuffer.length = 0;
      konamiModal?.removeAttribute('hidden');
    }
  });

  document.getElementById('closeKonamiBtn')?.addEventListener('click', () => konamiModal?.setAttribute('hidden', ''));
  konamiModal?.addEventListener('click', (e) => {
    if (e.target === konamiModal) konamiModal.setAttribute('hidden', '');
  });
  document.getElementById('copyKonamiBtn')?.addEventListener('click', async () => {
    if (await copyText('KONAMI10')) {
      showToast(I18N[currentLang].konamiCopiedToast);
    }
  });

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyLanguage(currentLang);
})();
