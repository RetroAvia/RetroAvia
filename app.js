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
      craftIt: 'Inserto grafico + filtro polarizzato ad alto contrasto',
      craftEn: 'Custom dial insert + high-contrast polarized film',
      detailsIt: 'Leggibilità LCD nitida & guarnizione controllata al banco',
      detailsEn: 'Crisp LCD readability & bench-checked gasket seal',
      timeIt: '~1 settimana (tempo libero)',
      timeEn: '~1 week (spare time)',
      sandboxUrl: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    },
    {
      title: 'GBA SP Mega Charizard X',
      badgeIt: 'Console IPS',
      badgeEn: 'IPS Handheld',
      code: 'RA-MOD #42',
      subIt: 'Scocca UV custom · Schermo IPS V3',
      subEn: 'UV custom shell · IPS V3 screen',
      img: './assets/gallery/gba-sp-mega-charizard-x.webp',
      craftIt: 'Stampa UV dedicata + pannello IPS V3 laminato',
      craftEn: 'Custom UV-printed shell + laminated IPS V3 panel',
      detailsIt: 'Batteria ad alta capacità + pulsanti tattili calibrati',
      detailsEn: 'High-capacity cell + tuned tactile button membranes',
      timeIt: '~4-5 settimane (tempo libero)',
      timeEn: '~4-5 weeks (spare time)',
      sandboxUrl: `${CONFIGURATOR_BASE}/console/gba-sp`,
    },
    {
      title: 'Custodia 3D Umbreon VMAX',
      badgeIt: 'Stampa 3D',
      badgeEn: '3D Print',
      code: 'RA-3D #18',
      subIt: 'Case rigido multicolore stampato in 3D',
      subEn: 'Multi-color 3D-printed hard case',
      img: './assets/gallery/custodia-3d-umbreon.webp',
      craftIt: 'Stampa FDM multicolore multi-strato con rilievo',
      craftEn: 'Multi-color layered FDM print with embossed relief',
      detailsIt: 'Interno sagomato su misura + chiusura magnetica precisa',
      detailsEn: 'Precision contoured cradle + snug magnetic closure',
      timeIt: '~2-3 giorni di prototipazione',
      timeEn: '~2-3 days prototyping',
      sandboxUrl: 'https://retroavia.github.io/Galleria/',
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
      cmdTriggerLabel: 'Cerca',
      casioBtnHint: 'Premi i tasti laterali: LIGHT, MODE, START',
      casioKicker: 'Simulatore Casio Live · Audio & LCD Reali',
      casioTitle: 'Prova un Casio F-91W custom al polso',
      casioDesc: 'Clicca i 3 tasti fisici dell’orologio per accendere la retroilluminazione vintage, cambiare tra Ora locale / Cronometro / Test LCD (con beep piezo da 4096 Hz) e testare 6 quadranti dal vivo.',
      casioThemesLabel: 'Quadranti istantanei:',
      casioSandboxCta: 'Carica tua foto nel Sandbox 2D',
      wbFlip: 'Gira 180°',
      wbFlipFront: 'Fronte',
      holoSpecCraftLabel: 'Tecnica',
      holoSpecDetailsLabel: 'Dettagli',
      holoSpecTimeLabel: 'Tempo al banco',
      holoBackCtaLabel: 'Apri nel Sandbox',
      passEyebrow: 'Passaporto Collezionista',
      passTitle: 'Esplora il banco da lavoro',
      passTaskCasio: 'Accendi o prova il Casio F-91W Live',
      passTaskFlip: 'Ruota sul retro la scheda 3D Spec Sheet',
      passTaskCompare: 'Confronta base Stock vs Mod RetroAvia',
      passTaskRandom: 'Apri una creazione a sorpresa',
      passTaskCmd: 'Apri il navigatore rapido ⌘K',
      passUnlocked: 'Badge Sbloccato (5/5):',
      passPillLabel: 'Scoperte',
      passBadgeCopied: 'Badge AVIATORE-PRO copiato!',
      cmdPlaceholder: 'Cerca creazioni, Casio, Game Boy, Sandbox, Galleria...',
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
      cmdTriggerLabel: 'Search',
      casioBtnHint: 'Press watch side buttons: LIGHT, MODE, START',
      casioKicker: 'Live Casio Simulator · Real LCD & Piezo Beep',
      casioTitle: 'Try a custom Casio F-91W live',
      casioDesc: 'Press the 3 watch buttons to trigger vintage electro-backlight, cycle Local Time / Stopwatch / LCD Test (with 4096 Hz piezo chime), and swap 6 dials live.',
      casioThemesLabel: 'Instant dial presets:',
      casioSandboxCta: 'Upload your photo in 2D Sandbox',
      wbFlip: 'Flip 180°',
      wbFlipFront: 'Front',
      holoSpecCraftLabel: 'Craft',
      holoSpecDetailsLabel: 'Details',
      holoSpecTimeLabel: 'Bench time',
      holoBackCtaLabel: 'Open in Sandbox',
      passEyebrow: 'Collector Passport',
      passTitle: 'Explore the workbench',
      passTaskCasio: 'Test or light up the Live Casio F-91W',
      passTaskFlip: 'Flip the 3D card to its Spec Sheet back',
      passTaskCompare: 'Compare Stock vs RetroAvia Mod slider',
      passTaskRandom: 'Open a Surprise Me showcase piece',
      passTaskCmd: 'Open the ⌘K quick command palette',
      passUnlocked: 'Badge Unlocked (5/5):',
      passPillLabel: 'Discoveries',
      passBadgeCopied: 'Badge AVIATORE-PRO copied!',
      cmdPlaceholder: 'Search builds, Casio, Game Boy, Sandbox, Gallery...',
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
    const backCodeEl = document.getElementById('holoBackCode');
    const backModelEl = document.getElementById('holoBackModel');
    const backCraftEl = document.getElementById('holoBackCraft');
    const backDetailsEl = document.getElementById('holoBackDetails');
    const backTimeEl = document.getElementById('holoBackTime');
    const backCtaEl = document.getElementById('holoBackCta');
    if (titleEl) titleEl.textContent = item.title;
    if (imgEl) { imgEl.src = item.img; imgEl.alt = item.title; }
    if (badgeEl) badgeEl.textContent = currentLang === 'en' ? item.badgeEn : item.badgeIt;
    if (codeEl) codeEl.textContent = item.code;
    if (subEl) subEl.textContent = currentLang === 'en' ? item.subEn : item.subIt;
    if (backCodeEl) backCodeEl.textContent = item.code;
    if (backModelEl) backModelEl.textContent = item.title;
    if (backCraftEl) backCraftEl.textContent = currentLang === 'en' ? item.craftEn : item.craftIt;
    if (backDetailsEl) backDetailsEl.textContent = currentLang === 'en' ? item.detailsEn : item.detailsIt;
    if (backTimeEl) backTimeEl.textContent = currentLang === 'en' ? item.timeEn : item.timeIt;
    if (backCtaEl && item.sandboxUrl) backCtaEl.href = item.sandboxUrl;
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
    const cmdInputEl = document.getElementById('cmdInput');
    if (cmdInputEl && dict.cmdPlaceholder) cmdInputEl.placeholder = dict.cmdPlaceholder;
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

  // Hero Interactive Amber/Crimson Ember Canvas (always sizes & renders initial frame)
  const heroCanvas = document.getElementById('heroCanvas');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroCanvas && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    const sparks = [];
    const mouse = { x: -9999, y: -9999 };
    let heroVisible = true;
    let cw = 1280;
    let ch = 720;

    function resizeCanvas() {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      cw = rect.width || 1280;
      ch = rect.height || 720;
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

    function paintHeroFrame() {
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

    paintHeroFrame();

    if (!prefersReduced) {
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
        if (heroVisible && ctx) paintHeroFrame();
        requestAnimationFrame(drawParticles);
      }
      requestAnimationFrame(drawParticles);
    }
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

  // Collector Discovery Passport + Confetti
  const PASSPORT_KEYS = ['casio', 'flip', 'compare', 'random', 'cmd'];
  let passportState = {};
  try {
    passportState = JSON.parse(localStorage.getItem('retroavia_passport') || '{}') || {};
  } catch {
    passportState = {};
  }
  const passportPill = document.getElementById('passportPill');
  const passportDrawer = document.getElementById('passportDrawer');
  const passportCount = document.getElementById('passportCount');
  const passportReward = document.getElementById('passportReward');

  function launchConfetti() {
    const cvs = document.getElementById('confettiCanvas');
    if (!cvs || !cvs.getContext || prefersReduced) return;
    const cctx = cvs.getContext('2d');
    cvs.width = window.innerWidth;
    cvs.height = window.innerHeight;
    const pieces = Array.from({ length: 78 }, () => ({
      x: Math.random() * cvs.width,
      y: -20 - Math.random() * 140,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: ['#e8b04b', '#c1272d', '#f6efe4', '#6fae6f'][Math.floor(Math.random() * 4)],
    }));
    const endAt = performance.now() + 2600;
    function frame(now) {
      cctx.clearRect(0, 0, cvs.width, cvs.height);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vr;
        if (p.y < cvs.height + 30) alive = true;
        cctx.save();
        cctx.translate(p.x, p.y);
        cctx.rotate(p.rot);
        cctx.fillStyle = p.color;
        cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        cctx.restore();
      }
      if (alive && now < endAt) {
        requestAnimationFrame(frame);
      } else {
        cctx.clearRect(0, 0, cvs.width, cvs.height);
      }
    }
    requestAnimationFrame(frame);
  }

  function renderPassport() {
    const doneCount = PASSPORT_KEYS.filter((k) => Boolean(passportState[k])).length;
    if (passportCount) passportCount.textContent = `${doneCount}/${PASSPORT_KEYS.length}`;
    if (passportPill) passportPill.classList.toggle('is-complete', doneCount === PASSPORT_KEYS.length);
    document.querySelectorAll('#passportList li[data-pass-key]').forEach((li) => {
      const k = li.getAttribute('data-pass-key');
      li.classList.toggle('is-done', Boolean(k && passportState[k]));
    });
    if (passportReward) passportReward.toggleAttribute('hidden', doneCount < PASSPORT_KEYS.length);
  }

  function unlockPassport(key) {
    if (!PASSPORT_KEYS.includes(key) || passportState[key]) return;
    const prevDone = PASSPORT_KEYS.filter((k) => Boolean(passportState[k])).length;
    passportState[key] = true;
    try { localStorage.setItem('retroavia_passport', JSON.stringify(passportState)); } catch { /* ignore */ }
    renderPassport();
    const nowDone = PASSPORT_KEYS.filter((k) => Boolean(passportState[k])).length;
    if (prevDone < PASSPORT_KEYS.length && nowDone === PASSPORT_KEYS.length) {
      passportDrawer?.removeAttribute('hidden');
      passportPill?.setAttribute('aria-expanded', 'true');
      launchConfetti();
      showToast('5/5! Badge AVIATORE-PRO');
    }
  }

  passportPill?.addEventListener('click', () => {
    const isHidden = passportDrawer?.hasAttribute('hidden');
    if (isHidden) {
      passportDrawer.removeAttribute('hidden');
      passportPill.setAttribute('aria-expanded', 'true');
    } else {
      passportDrawer?.setAttribute('hidden', '');
      passportPill.setAttribute('aria-expanded', 'false');
    }
  });
  document.getElementById('passportCloseBtn')?.addEventListener('click', () => {
    passportDrawer?.setAttribute('hidden', '');
    passportPill?.setAttribute('aria-expanded', 'false');
  });
  document.getElementById('copyPassportCodeBtn')?.addEventListener('click', async () => {
    if (await copyText('AVIATORE-PRO')) {
      showToast(I18N[currentLang].passBadgeCopied);
    }
  });
  renderPassport();

  // Interactive 3D Collector Showcase (#holoViewport + #holoTiltWrap + #holoCard flip)
  const holoViewport = document.getElementById('holoViewport');
  const holoTiltWrap = document.getElementById('holoTiltWrap');
  const holoCard = document.getElementById('holoCard');
  const holoOrbitBtn = document.getElementById('holoOrbitBtn');
  const holoFlipBtn = document.getElementById('holoFlipBtn');
  const holoBackFlipBtn = document.getElementById('holoBackFlipBtn');
  let holoAutoOrbit = true;
  let holoFlipped = false;
  let holoDragging = false;
  let holoRx = 4;
  let holoRy = -8;
  let lastDragX = 0;
  let lastDragY = 0;
  let orbitAngle = 0;

  function setHoloFlipped(next) {
    holoFlipped = next;
    holoCard?.classList.toggle('is-flipped', holoFlipped);
    holoFlipBtn?.classList.toggle('is-active', holoFlipped);
    holoFlipBtn?.setAttribute('aria-pressed', String(holoFlipped));
    if (holoFlipped) unlockPassport('flip');
  }

  holoFlipBtn?.addEventListener('click', () => setHoloFlipped(!holoFlipped));
  holoBackFlipBtn?.addEventListener('click', () => setHoloFlipped(false));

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

  if (holoViewport && holoTiltWrap) {
    holoViewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button')) return;
      holoDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      holoViewport.setPointerCapture(e.pointerId);
    });
    holoViewport.addEventListener('pointermove', (e) => {
      const r = holoViewport.getBoundingClientRect();
      if (holoCard) {
        holoCard.style.setProperty('--holo-x', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        holoCard.style.setProperty('--holo-y', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      }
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
      holoTiltWrap.style.transform = `rotateX(${holoRx.toFixed(2)}deg) rotateY(${holoRy.toFixed(2)}deg)`;
      requestAnimationFrame(animateHolo);
    }
    requestAnimationFrame(animateHolo);
  }

  // Playable Live Casio F-91W Simulator
  const CASIO_SVG_CYBER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1a120b"/><stop offset="100%" stop-color="#4d3310"/></linearGradient></defs><rect width="260" height="180" fill="url(#g)"/><path d="M0 36H90L120 66H260M0 144H140L170 114H260" stroke="#e8b04b" stroke-width="2" fill="none" opacity="0.55"/><circle cx="120" cy="66" r="4" fill="#e8b04b"/><circle cx="170" cy="114" r="4" fill="#e8b04b"/></svg>');
  const CASIO_SVG_STEALTH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 180"><rect width="260" height="180" fill="#12100f"/><path d="M0 0L260 180M260 0L0 180" stroke="#c1272d" stroke-width="1.5" opacity="0.35"/><rect x="18" y="18" width="224" height="144" rx="12" fill="none" stroke="#3a2c22" stroke-width="2"/></svg>');
  const CASIO_THEMES = {
    spiderman: { img: './assets/gallery/casio-f91w-spiderman-watch.jpg', bezel: '#c1272d', label: 'Spider-Man Mod' },
    zelda: { img: './assets/gallery/casio-zelda.webp', bezel: '#6fae6f', label: 'The Legend of Zelda Mod' },
    blastoise: { img: './assets/gallery/casio-blastoise.webp', bezel: '#4a90e2', label: 'Pokémon Blastoise Mod' },
    gengar: { img: './assets/gallery/gba-sp-gengar.webp', bezel: '#a855f7', label: 'Pokémon Gengar Edition' },
    'cyber-gold': { img: CASIO_SVG_CYBER, bezel: '#e8b04b', label: 'Cyber Gold Circuit' },
    stealth: { img: CASIO_SVG_STEALTH, bezel: '#5a4638', label: 'Obsidian Stealth' },
  };
  let casioAudioCtx = null;
  function playCasioBeep(freq = 4096, dur = 0.055) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!casioAudioCtx) casioAudioCtx = new AC();
      const osc = casioAudioCtx.createOscillator();
      const gain = casioAudioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, casioAudioCtx.currentTime);
      gain.gain.setValueAtTime(0.035, casioAudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, casioAudioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(casioAudioCtx.destination);
      osc.start();
      osc.stop(casioAudioCtx.currentTime + dur);
    } catch { /* ignore audio errors */ }
  }

  const casioTimeEl = document.getElementById('casioTime');
  const casioDateEl = document.getElementById('casioDate');
  const casioDayEl = document.getElementById('casioDay');
  const casioModeTagEl = document.getElementById('casioModeTag');
  const casioGlowEl = document.getElementById('casioLcdGlow');
  const casioDialBgEl = document.getElementById('casioDialBg');
  const casioWatchFrame = document.getElementById('casioWatchFrame');
  const casioReadoutEl = document.getElementById('casioStatusReadout');
  const CASIO_MODES = ['TIME', 'STW', 'TEST'];
  let casioModeIdx = 0;
  let stwRunning = false;
  let stwElapsedMs = 0;
  let stwStartStamp = 0;
  let lightTimer = null;

  function renderCasioClock() {
    if (!casioTimeEl || !casioDateEl || !casioDayEl || !casioModeTagEl) return;
    const mode = CASIO_MODES[casioModeIdx];
    casioModeTagEl.textContent = mode;
    const now = new Date();
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    casioDayEl.textContent = days[now.getDay()];
    casioDateEl.textContent = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    if (mode === 'TEST') {
      casioTimeEl.textContent = '88:88:88';
      casioDayEl.textContent = 'CAS';
      casioDateEl.textContent = '10-88';
    } else if (mode === 'STW') {
      const total = stwRunning ? stwElapsedMs + (performance.now() - stwStartStamp) : stwElapsedMs;
      const mins = Math.floor(total / 60000) % 60;
      const secs = Math.floor(total / 1000) % 60;
      const cs = Math.floor((total % 1000) / 10);
      casioTimeEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
    } else {
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      casioTimeEl.textContent = `${h}:${m}:${s}`;
    }
  }
  if (casioTimeEl) {
    renderCasioClock();
    setInterval(renderCasioClock, 100);
  }

  document.getElementById('casioLightBtn')?.addEventListener('click', () => {
    playCasioBeep(3200, 0.04);
    unlockPassport('casio');
    if (CASIO_MODES[casioModeIdx] === 'STW' && !stwRunning && stwElapsedMs > 0) {
      stwElapsedMs = 0;
      renderCasioClock();
    }
    casioGlowEl?.classList.add('is-lit');
    if (casioReadoutEl) casioReadoutEl.textContent = currentLang === 'en' ? 'Electro Backlight Active (2.8s)' : 'Retroilluminazione Attiva (2.8s)';
    if (lightTimer) clearTimeout(lightTimer);
    lightTimer = setTimeout(() => casioGlowEl?.classList.remove('is-lit'), 2800);
  });

  document.getElementById('casioModeBtn')?.addEventListener('click', () => {
    playCasioBeep(4096, 0.06);
    unlockPassport('casio');
    casioModeIdx = (casioModeIdx + 1) % CASIO_MODES.length;
    const mode = CASIO_MODES[casioModeIdx];
    if (casioReadoutEl) {
      const labels = {
        TIME: currentLang === 'en' ? 'Clock Mode · Local Time' : 'Modalità Orologio · Fuso Locale',
        STW: currentLang === 'en' ? 'Stopwatch · Press START (LIGHT resets)' : 'Cronometro · Premi START (LIGHT azzera)',
        TEST: currentLang === 'en' ? 'Casio LCD Diagnostic Check' : 'Diagnostica Segmenti LCD Casio',
      };
      casioReadoutEl.textContent = labels[mode];
    }
    renderCasioClock();
  });

  document.getElementById('casioActionBtn')?.addEventListener('click', () => {
    playCasioBeep(4400, 0.075);
    unlockPassport('casio');
    if (CASIO_MODES[casioModeIdx] === 'STW') {
      if (stwRunning) {
        stwElapsedMs += performance.now() - stwStartStamp;
        stwRunning = false;
      } else {
        stwStartStamp = performance.now();
        stwRunning = true;
      }
      renderCasioClock();
    } else if (casioReadoutEl) {
      casioReadoutEl.textContent = currentLang === 'en' ? '4096 Hz Piezo Chime Triggered!' : 'Segnale Piezo 4096 Hz Attivato!';
    }
  });

  document.querySelectorAll('[data-casio-theme]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.getAttribute('data-casio-theme');
      const theme = key && CASIO_THEMES[key];
      if (!theme) return;
      unlockPassport('casio');
      playCasioBeep(3800, 0.04);
      document.querySelectorAll('[data-casio-theme]').forEach((b) => b.classList.toggle('is-active', b === pill));
      if (casioDialBgEl) {
        casioDialBgEl.src = theme.img;
        casioDialBgEl.alt = theme.label;
      }
      if (casioWatchFrame) casioWatchFrame.style.borderColor = theme.bezel;
      if (casioReadoutEl) casioReadoutEl.textContent = `${theme.label} · LCD Crisp`;
    });
  });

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
      unlockPassport('compare');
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
      if (e.key === 'ArrowLeft') { unlockPassport('compare'); setComparePercent(comparePct - 4); }
      if (e.key === 'ArrowRight') { unlockPassport('compare'); setComparePercent(comparePct + 4); }
    });
    setComparePercent(52);
  }

  document.getElementById('compareModelBtn')?.addEventListener('click', () => {
    unlockPassport('compare');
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
    unlockPassport('random');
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

  // Command Palette (Ctrl+K / Cmd+K)
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  let cmdSelectedIdx = 0;

  function buildCommandItems() {
    const isEn = currentLang === 'en';
    const items = [
      { title: isEn ? 'Sim: Casio F-91W Spider-Man' : 'Simulatore: Casio F-91W Spider-Man', tag: 'Casio Live', run: () => { document.getElementById('casioSimulator')?.scrollIntoView({ behavior: 'smooth' }); document.querySelector('[data-casio-theme="spiderman"]')?.click(); } },
      { title: isEn ? 'Sim: Casio F-91W Zelda' : 'Simulatore: Casio F-91W Zelda', tag: 'Casio Live', run: () => { document.getElementById('casioSimulator')?.scrollIntoView({ behavior: 'smooth' }); document.querySelector('[data-casio-theme="zelda"]')?.click(); } },
      { title: isEn ? 'Sim: Casio Cyber Gold' : 'Simulatore: Casio Cyber Gold', tag: 'Casio Live', run: () => { document.getElementById('casioSimulator')?.scrollIntoView({ behavior: 'smooth' }); document.querySelector('[data-casio-theme="cyber-gold"]')?.click(); } },
      { title: isEn ? '3D Flip Card: Spec Sheet' : 'Scheda 3D 180°: Spec Sheet', tag: 'Workbench 3D', run: () => { document.getElementById('workbench')?.scrollIntoView({ behavior: 'smooth' }); setHoloFlipped(true); } },
      { title: isEn ? 'Sandbox 2D — Casio F-91W' : 'Sandbox 2D — Casio F-91W', tag: 'Sandbox', run: () => window.open(`${CONFIGURATOR_BASE}/orologi/casio-f91w`, '_blank', 'noopener') },
      { title: isEn ? 'Sandbox 2D — Casio A158W' : 'Sandbox 2D — Casio A158W', tag: 'Sandbox', run: () => window.open(`${CONFIGURATOR_BASE}/orologi/casio-a158w`, '_blank', 'noopener') },
      { title: isEn ? 'Sandbox 2D — Game Boy Advance SP' : 'Sandbox 2D — Game Boy Advance SP', tag: 'Sandbox', run: () => window.open(`${CONFIGURATOR_BASE}/console/gba-sp`, '_blank', 'noopener') },
      { title: isEn ? 'Full Archive Gallery (76 projects)' : 'Galleria Archivio Completa (76 progetti)', tag: 'Galleria', run: () => window.open('https://retroavia.github.io/Galleria/', '_blank', 'noopener') },
      { title: 'The Dark Chronicles (v4.2.0)', tag: 'Gioco', run: () => window.open('https://thedarkchronicles.vercel.app/', '_blank', 'noopener') },
      { title: isEn ? 'Switch Language: Italiano / English' : 'Cambia Lingua: English / Italiano', tag: 'IT / EN', run: () => applyLanguage(currentLang === 'it' ? 'en' : 'it') },
      ...GALLERY_DATA.map((g, idx) => ({
        title: isEn ? g.capEn : g.capIt,
        tag: `#${String(idx + 1).padStart(2, '0')}`,
        run: () => openLightbox(idx),
      })),
    ];
    return items;
  }

  let filteredCmds = [];
  function renderCommandList(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const all = buildCommandItems();
    filteredCmds = q ? all.filter((i) => i.title.toLowerCase().includes(q) || i.tag.toLowerCase().includes(q)) : all.slice(0, 10);
    cmdSelectedIdx = Math.min(cmdSelectedIdx, Math.max(0, filteredCmds.length - 1));
    cmdList.innerHTML = '';
    filteredCmds.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${idx === cmdSelectedIdx ? ' is-selected' : ''}`;
      btn.setAttribute('role', 'option');
      btn.innerHTML = `<span class="cmd-item-title"></span><span class="cmd-item-tag"></span>`;
      btn.querySelector('.cmd-item-title').textContent = item.title;
      btn.querySelector('.cmd-item-tag').textContent = item.tag;
      btn.addEventListener('click', () => {
        closeCmdPalette();
        item.run();
      });
      cmdList.appendChild(btn);
    });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    unlockPassport('cmd');
    cmdPalette.removeAttribute('hidden');
    if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
    cmdSelectedIdx = 0;
    renderCommandList('');
  }

  function closeCmdPalette() {
    cmdPalette?.setAttribute('hidden', '');
  }

  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmdPalette);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closeCmdPalette);
  cmdPalette?.addEventListener('click', (e) => {
    if (e.target === cmdPalette) closeCmdPalette();
  });
  cmdInput?.addEventListener('input', () => {
    cmdSelectedIdx = 0;
    renderCommandList(cmdInput.value);
  });

  // Konami Code + Global Escape / Arrow / Ctrl+K navigation
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
  const keyBuffer = [];

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette && !cmdPalette.hasAttribute('hidden')) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    if (cmdPalette && !cmdPalette.hasAttribute('hidden')) {
      if (e.key === 'Escape') { closeCmdPalette(); return; }
      if (e.key === 'ArrowDown' && filteredCmds.length) {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % filteredCmds.length;
        renderCommandList(cmdInput?.value || '');
        return;
      }
      if (e.key === 'ArrowUp' && filteredCmds.length) {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + filteredCmds.length) % filteredCmds.length;
        renderCommandList(cmdInput?.value || '');
        return;
      }
      if (e.key === 'Enter' && filteredCmds[cmdSelectedIdx]) {
        e.preventDefault();
        const chosen = filteredCmds[cmdSelectedIdx];
        closeCmdPalette();
        chosen.run();
        return;
      }
    }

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
