(() => {
  'use strict';

  const CONFIGURATOR_BASE = 'https://configuratore-five.vercel.app';
  const EMAIL = 'retroaviaofficial@gmail.com';
  const SUPPORT_URL = 'https://ko-fi.com/retroavia';
  const HUB_API_URL = 'https://jmtqixgtuavpjwkurakt.supabase.co/functions/v1/retroavia-hub';

  const GALLERY_DATA = [
    {
      src: './assets/gallery/casio-f91w-spiderman-watch.webp',
      altIt: 'Casio A158W personalizzato con display a tema Spider-Man',
      altEn: 'Casio A158W customized with a Spider-Man themed display',
      capIt: 'Casio A158W — tema Spider-Man',
      capEn: 'Casio A158W — Spider-Man theme',
      url: `${CONFIGURATOR_BASE}/orologi/casio-a158w`,
    },
    {
      src: './assets/gallery/box-3d-spiderman.webp',
      altIt: 'Box 3D personalizzato Casio x Spider-Man',
      altEn: 'Custom 3D box, Casio x Spider-Man',
      capIt: 'Box 3D su misura abbinato all’orologio',
      capEn: 'Custom 3D box matched to the watch',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    },
    {
      src: './assets/gallery/gba-sp-gameboy-boot.webp',
      altIt: 'Game Boy Advance SP con scocca viola trasparente',
      altEn: 'Game Boy Advance SP with a clear purple shell',
      capIt: 'Game Boy Advance SP — scocca trasparente',
      capEn: 'Game Boy Advance SP — clear shell',
      url: `${CONFIGURATOR_BASE}/console/gba-sp`,
    },
    {
      src: './assets/gallery/gba-advance-dragonite.webp',
      altIt: 'Game Boy personalizzato con grafica Dragonite Pokémon',
      altEn: 'Game Boy customized with Pokémon Dragonite artwork',
      capIt: 'Game Boy — tema Pokémon Dragonite',
      capEn: 'Game Boy — Pokémon Dragonite theme',
      url: `${CONFIGURATOR_BASE}/console/gba-advance`,
    },
    {
      src: './assets/gallery/pokemon-3d-cases-trio.webp',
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
      url: `${CONFIGURATOR_BASE}/console/gba-color`,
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

  const I18N = {
    it: {
      skipToContent: 'Vai al contenuto principale',
      navCreations: 'Creazioni',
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
      heroCtaSecondary: 'Esplora le Creazioni',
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
      line1Tag: '8 Modelli · F-91W / WB / WS / A158W',
      line1Title: 'Orologi Casio Mod',
      line1Desc:
        'Quadranti personalizzati con grafiche iconiche sulle versioni classiche F-91W/A158W e sulle nuove varianti Matte e Crystal, con leggibilità LCD preservata e box coordinati.',
      line1Spec1: '8 modelli Casio (39,90 € / 49,90 €)',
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
      faqA1: 'RetroAvia è il mio portfolio hobbistico e creativo dedicato a Casio custom, Game Boy e stampa 3D: non c’è alcun carrello né checkout sul sito, e alcuni pezzi della mia raccolta appaiono solo occasionalmente come scambi o cessioni tra privati.',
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
      hubEyebrow: 'Interagisci col Laboratorio',
      hubTitle: 'Trova il tuo pezzo ideale o scegli il prossimo tema',
      hubSubtitle:
        'Rispondi a 3 domande lampo per lanciare il modello giusto nel Sandbox 2D oppure vota la prossima grafica Casio che vedrai nascere al banco.',
      finderTitle: 'Trova il tuo Custom in 15 secondi',
      finderLaunchCta: 'Aprilo nel Sandbox 2D',
      finderResetCta: 'Ricomincia',
      pollPill: 'Community · Live',
      pollTitle: 'Vota il Prossimo Tema Casio',
      pollDesc:
        'Scegli quale grafica tra i prossimi prototipi del banco vuoi vedere protagonista nei prossimi post e Reel.',
      pollSuggestDm: 'Proponi un tema in DM',
      pollVotedToast: 'Voto reale registrato! Grazie per aver partecipato.',
      contestLegalNote:
        'Iniziativa culturale e creativa gratuita aperta alla community (Art. 6 lett. a D.P.R. 430/2001): nessun acquisto, nessuna donazione richiesta, nessun sorteggio. Selezione basata esclusivamente su originalità e merito creativo.',
      contestLblNick: 'Il tuo nome o nickname *',
      contestLblIg: 'Profilo Instagram (per taggarti)',
      contestLblTheme: 'Titolo della tua idea Casio *',
      contestLblEmail: 'Email (facoltativa, solo contatto esito)',
      contestLblIdea: 'Descrivi la tua idea o grafica *',
      contestLblLink: 'Link condiviso dal Sandbox 2D (facoltativo)',
      contestAgreeText: 'Confermo che l’idea è una proposta creativa gratuita senza alcun costo o vincolo commerciale.',
      contestSubmitCta: 'Invia proposta alla Sfida Creativa',
      contestSentToast: 'Proposta inviata alla Sfida Creativa! In bocca al lupo!',
      contestToggleOpen: 'Partecipa alla Sfida (Apri modulo)',
      contestToggleClose: 'Nascondi modulo',
      swipeHintLines: 'Scorri le 3 anime',
      swipeHintEco: 'Scorri gli strumenti',
      ecoGameBadge: 'ARCADE PLATFORMER · GRATIS',
      ecoGameFeat1: '8 Dimensioni',
      ecoGameFeat2: '4 Boss',
      ecoGameFeat3: 'Audio 8-bit',
      ecoGameFeat4: 'Classifica Live',
      galleryExpandMobile: 'Mostra altre 6 foto',
      dockHome: 'Top',
      dockSandbox: 'Sandbox',
      dockGame: 'Gioco',
      dockVote: 'Vota',
      dockGallery: 'Galleria',
      supportBadge: 'Supporto Volontario · Progetto Hobbistico',
      supportTitle: 'Ti è piaciuto il Sandbox gratuito o il gioco?',
      supportDesc:
        'Tutti gli strumenti online, il Sandbox 2D e The Dark Chronicles sono 100% gratis. Se vuoi sostenere la passione per nuovi progetti al banco, puoi offrire un caffè simbolico o seguire i canali video.',
      supportCoffeeCta: 'Offrimi un caffè · Supporta',
      passEyebrow: 'Passaporto Collezionista',
      passTitle: 'Esplora il banco da lavoro',
      passTaskGallery: 'Esplora i dettagli di una creazione',
      passTaskFilter: 'Filtra l’archivio per categoria',
      passTaskRandom: 'Apri una creazione a sorpresa',
      passTaskCmd: 'Apri il navigatore rapido ⌘K',
      passTaskHub: 'Usa il Quiz o vota il prossimo tema',
      passUnlocked: 'Badge Sbloccato (5/5):',
      passPillLabel: 'Scoperte',
      passBadgeCopied: 'Badge AVIATORE-PRO copiato!',
      cmdPlaceholder: 'Cerca creazioni, Casio, Game Boy, Sandbox, Galleria...',
      studioClose: 'Chiudi',
      studioOpenFull: 'Apri intero',
      studioLoading: 'Caricamento RetroAvia Studio…',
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
      heroCtaSecondary: 'Explore Builds',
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
      line1Tag: '8 Models · F-91W / WB / WS / A158W',
      line1Title: 'Custom Casio Watches',
      line1Desc:
        'Custom dials featuring iconic artwork on classic F-91W/A158W and the new Matte & Crystal editions, with full LCD digit legibility preserved plus matching boxes.',
      line1Spec1: '8 Casio models (€39.90 / €49.90)',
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
      hubEyebrow: 'Interactive Lab',
      hubTitle: 'Find your ideal build or vote the next theme',
      hubSubtitle:
        'Answer 3 quick prompts to jump straight to your best-fit model in the 2D Sandbox, or vote which Casio artwork hits the workbench next.',
      finderTitle: 'Find Your Custom in 15 Seconds',
      finderLaunchCta: 'Open in 2D Sandbox',
      finderResetCta: 'Start over',
      pollPill: 'Community · Live',
      pollTitle: 'Vote the Next Casio Theme',
      pollDesc:
        'Pick which upcoming dial design from the bench you want featured in upcoming Reels and gallery drops.',
      pollSuggestDm: 'Suggest a theme via DM',
      pollVotedToast: 'Real vote recorded! Thanks for shaping the next build.',
      contestLegalNote:
        'Free creative community challenge (Italian D.P.R. 430/2001 Art. 6a exemption): no purchase required, no donations asked, no random draw. Selected purely on originality and creative merit.',
      contestLblNick: 'Your name or nickname *',
      contestLblIg: 'Instagram handle (for credit)',
      contestLblTheme: 'Your Casio idea title *',
      contestLblEmail: 'Email (optional, for result contact)',
      contestLblIdea: 'Describe your idea or artwork *',
      contestLblLink: 'Shared link from 2D Sandbox (optional)',
      contestAgreeText: 'I confirm this is a free creative submission with no cost or commercial obligation.',
      contestSubmitCta: 'Submit Creative Entry',
      contestSentToast: 'Idea submitted to the Creative Challenge!',
      contestToggleOpen: 'Join the Challenge (Open form)',
      contestToggleClose: 'Hide form',
      swipeHintLines: 'Swipe 3 branches',
      swipeHintEco: 'Swipe tools',
      ecoGameBadge: 'ARCADE PLATFORMER · FREE',
      ecoGameFeat1: '8 Dimensions',
      ecoGameFeat2: '4 Bosses',
      ecoGameFeat3: '8-bit Audio',
      ecoGameFeat4: 'Live Leaderboard',
      galleryExpandMobile: 'Show 6 more photos',
      dockHome: 'Top',
      dockSandbox: 'Sandbox',
      dockGame: 'Game',
      dockVote: 'Vote',
      dockGallery: 'Gallery',
      supportBadge: 'Voluntary Fan Tip · Hobbyist Project',
      supportTitle: 'Enjoyed the free 2D Sandbox or retro game?',
      supportDesc:
        'Every web tool, the 2D Sandbox and The Dark Chronicles are 100% free. If you want to fuel future spare-time builds, you can leave a small voluntary tip or follow the video channels.',
      supportCoffeeCta: 'Buy me a coffee · Support',
      passEyebrow: 'Collector Passport',
      passTitle: 'Explore the workbench',
      passTaskGallery: 'Inspect a custom build in Lightbox',
      passTaskFilter: 'Filter the archive by category',
      passTaskRandom: 'Open a Surprise Me showcase piece',
      passTaskCmd: 'Open the ⌘K quick command palette',
      passTaskHub: 'Complete the Quiz or vote next theme',
      passUnlocked: 'Badge Unlocked (5/5):',
      passPillLabel: 'Discoveries',
      passBadgeCopied: 'Badge AVIATORE-PRO copied!',
      cmdPlaceholder: 'Search builds, Casio, Game Boy, Sandbox, Gallery...',
      studioClose: 'Close',
      studioOpenFull: 'Open full page',
      studioLoading: 'Loading RetroAvia Studio…',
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
    if (typeof renderFinder === 'function') renderFinder();
    if (typeof renderPoll === 'function') renderPoll();
    if (typeof renderContest === 'function') renderContest();
    if (typeof syncContestToggleText === 'function') syncContestToggleText();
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

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let heroRafId = 0;

    function resizeCanvas() {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      cw = rect.width || 1280;
      ch = rect.height || 720;
      heroCanvas.width = Math.max(1, Math.floor(cw * dpr));
      heroCanvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const sparkCount = window.innerWidth < 768 ? 14 : 30;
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

    heroCanvas.parentElement.addEventListener('pointermove', (e) => {
      const r = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    heroCanvas.parentElement.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    }, { passive: true });

    function drawParticles() {
      heroRafId = 0;
      if (!heroVisible || document.hidden) return;
      if (ctx) paintHeroFrame();
      heroRafId = requestAnimationFrame(drawParticles);
    }

    function ensureParticlesRunning() {
      if (!heroRafId && heroVisible && !document.hidden && !prefersReduced) {
        heroRafId = requestAnimationFrame(drawParticles);
      }
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
        if (heroVisible) ensureParticlesRunning();
      }).observe(heroCanvas.parentElement);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && heroVisible) ensureParticlesRunning();
    });

    ensureParticlesRunning();
  }

  // Desktop 3D Pointer Tilt + Specular Glare + Magnetic CTAs & Cursor Spotlight (rAF throttled)
  const canHoverTilt = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHoverTilt) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      let raf = 0;
      let lastEv = null;
      card.addEventListener('pointermove', (e) => {
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastEv) return;
          const rect = card.getBoundingClientRect();
          const px = (lastEv.clientX - rect.left) / rect.width;
          const py = (lastEv.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 9;
          const ry = (px - 0.5) * 9;
          card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        lastEv = null;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.line-card, .eco-card, .hub-card').forEach((card) => {
      let raf = 0;
      let lastEv = null;
      card.addEventListener('pointermove', (e) => {
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastEv) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(lastEv.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(lastEv.clientY - rect.top).toFixed(1)}px`);
        });
      }, { passive: true });
    });

    document.querySelectorAll('.btn-primary').forEach((btn) => {
      let raf = 0;
      let lastEv = null;
      btn.addEventListener('pointermove', (e) => {
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastEv) return;
          const rect = btn.getBoundingClientRect();
          const dx = ((lastEv.clientX - rect.left) / rect.width - 0.5) * 8;
          const dy = ((lastEv.clientY - rect.top) / rect.height - 0.5) * 6;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px)`;
        });
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        lastEv = null;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        btn.style.transform = '';
      });
    });
  }

  // Collector Discovery Passport + Confetti
  const PASSPORT_KEYS = ['gallery', 'filter', 'random', 'cmd', 'hub'];
  let passportState = {};
  try {
    passportState = JSON.parse(localStorage.getItem('retroavia_passport') || '{}') || {};
  } catch {
    passportState = {};
  }
  const passportWidget = document.getElementById('passportWidget');
  const passportPill = document.getElementById('passportPill');
  const passportDrawer = document.getElementById('passportDrawer');
  const passportCount = document.getElementById('passportCount');
  const passportReward = document.getElementById('passportReward');

  function launchConfetti() {
    const cvs = document.getElementById('confettiCanvas');
    if (!cvs || !cvs.getContext) return;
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
      showToast(`${PASSPORT_KEYS.length}/${PASSPORT_KEYS.length}! Badge AVIATORE-PRO`);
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

  // Gallery filter + Mobile 6-card collapse + Surprise Me Random Picker
  const galleryGridEl = document.getElementById('galleryGrid');
  const galleryExpandMobileBtn = document.getElementById('galleryExpandMobileBtn');

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockPassport('filter');
      const filter = btn.getAttribute('data-filter') || 'all';
      if (galleryGridEl) galleryGridEl.setAttribute('data-active-filter', filter);
      if (galleryExpandMobileBtn) {
        const expanded = galleryGridEl && !galleryGridEl.classList.contains('is-collapsed-mobile');
        galleryExpandMobileBtn.hidden = filter !== 'all' || expanded;
      }
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.gallery-card').forEach((card) => {
        const cat = card.getAttribute('data-category');
        card.toggleAttribute('hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  if (galleryExpandMobileBtn && galleryGridEl) {
    galleryExpandMobileBtn.addEventListener('click', () => {
      galleryGridEl.classList.remove('is-collapsed-mobile');
      galleryExpandMobileBtn.hidden = true;
    });
  }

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
    unlockPassport('gallery');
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

  // Passive scroll listener: progress bar + header + circular scroll-to-top ring
  const scrollRingCircle = document.getElementById('scrollRingCircle');
  const scrollRingCircumference = 119.38;
  let scrollTicking = false;
  function updateScrollState() {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(1, Math.max(0, y / maxScroll));
    if (scrollProgress) scrollProgress.style.width = `${(pct * 100).toFixed(2)}%`;
    if (scrollRingCircle) scrollRingCircle.style.strokeDashoffset = String((scrollRingCircumference * (1 - pct)).toFixed(2));
    header?.classList.toggle('is-scrolled', y > 36);
    passportWidget?.classList.toggle('is-scrolled', y > 180);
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
              if (target <= 0) {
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
    const spySections = ['creations', 'tools', 'gallery', 'faq', 'contact']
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

  // Integrated Full-Screen Studio Workspace (#studioOverlay)
  const studioOverlay = document.getElementById('studioOverlay');
  const studioFrame = document.getElementById('studioFrame');
  const studioLoader = document.getElementById('studioLoader');
  const studioExternalLink = document.getElementById('studioExternalLink');

  function toCleanStudioUrl(rawUrl) {
    try {
      const u = new URL(rawUrl);
      if (u.origin === CONFIGURATOR_BASE) {
        if (u.pathname === '/orologi' || u.pathname === '/orologi/') {
          u.pathname = '/orologi/casio-f91w';
        } else if (u.pathname === '/console' || u.pathname === '/console/') {
          u.pathname = '/console/gba-sp';
        }
      }
      u.searchParams.delete('embed');
      return u.toString();
    } catch {
      return `${CONFIGURATOR_BASE}/`;
    }
  }

  function openStudio(rawUrl) {
    if (!studioOverlay || !studioFrame) return;
    const cleanUrl = toCleanStudioUrl(rawUrl);
    const embedObj = new URL(cleanUrl);
    embedObj.searchParams.set('embed', '1');
    const embedUrl = embedObj.toString();

    if (studioExternalLink) studioExternalLink.href = cleanUrl;
    document.querySelectorAll('.studio-tab').forEach((tab) => {
      const target = tab.getAttribute('data-studio-target') || '';
      const cleanPath = cleanUrl.replace(/\/+$/, '');
      const targetPath = target.replace(/\/+$/, '');
      const active =
        target === `${CONFIGURATOR_BASE}/`
          ? cleanPath === CONFIGURATOR_BASE
          : cleanPath === targetPath;
      tab.classList.toggle('is-active', active);
    });

    if (studioLoader) studioLoader.hidden = false;
    studioFrame.onload = () => {
      if (studioLoader) studioLoader.hidden = true;
    };
    studioFrame.src = embedUrl;
    studioOverlay.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setDrawerOpen(false);
    if (activeLightboxIndex !== null) closeLightbox();
  }

  function closeStudio() {
    if (!studioOverlay) return;
    studioOverlay.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (studioFrame) studioFrame.src = 'about:blank';
  }

  document.getElementById('studioCloseBtn')?.addEventListener('click', closeStudio);
  studioOverlay?.addEventListener('click', (e) => {
    if (e.target === studioOverlay) closeStudio();
  });
  document.querySelectorAll('.studio-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-studio-target');
      if (target) openStudio(target);
    });
  });

  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const anchor = e.target.closest('a[data-studio-url], #lightboxCta');
    if (!anchor) return;
    const studioTarget = anchor.getAttribute('data-studio-url') || anchor.getAttribute('href') || '';
    if (
      studioTarget.startsWith(CONFIGURATOR_BASE) ||
      studioTarget.startsWith('https://retroavia.github.io/Galleria')
    ) {
      e.preventDefault();
      openStudio(studioTarget);
    }
  });

  window.addEventListener('message', (e) => {
    if (e.origin !== 'https://retroavia.github.io') return;
    if (e.data && e.data.type === 'retroavia:openStudio' && typeof e.data.url === 'string') {
      const u = e.data.url;
      if (u.startsWith(CONFIGURATOR_BASE) || u.startsWith('https://retroavia.github.io/Galleria')) {
        openStudio(u);
      }
    }
  });

  // Command Palette (Ctrl+K / Cmd+K)
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  let cmdSelectedIdx = 0;

  function buildCommandItems() {
    const isEn = currentLang === 'en';
    const items = [
      { title: isEn ? 'Jump: Creations & Gallery' : 'Vai a: Creazioni & Galleria', tag: 'Sezione', run: () => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }) },
      { title: isEn ? 'Studio — Home Lab (All models)' : 'Studio — Home Lab (Tutti i modelli)', tag: 'Sandbox', run: () => openStudio(`${CONFIGURATOR_BASE}/`) },
      { title: isEn ? 'Studio — Casio F-91W (Classic)' : 'Studio — Casio F-91W (Classico)', tag: '39,90 €', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91w`) },
      { title: isEn ? 'Studio — Casio F-91WB Matte' : 'Studio — Casio F-91WB Matte', tag: '49,90 €', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91wb-1a`) },
      { title: isEn ? 'Studio — Casio F-91WS Crystal' : 'Studio — Casio F-91WS Crystal', tag: '49,90 €', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91ws-7`) },
      { title: isEn ? 'Studio — Casio A158W' : 'Studio — Casio A158W', tag: '54,90 €', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-a158w`) },
      { title: isEn ? 'Studio — Game Boy Advance SP' : 'Studio — Game Boy Advance SP', tag: 'Console', run: () => openStudio(`${CONFIGURATOR_BASE}/console/gba-sp`) },
      { title: isEn ? 'Interactive — Quiz & Theme Vote' : 'Interattivo — Quiz & Voto Prossimo Tema', tag: 'Lab Hub', run: () => document.getElementById('lab-hub')?.scrollIntoView({ behavior: 'smooth' }) },
      { title: isEn ? 'Full Archive Gallery (76 projects)' : 'Galleria Archivio Completa (76 progetti)', tag: 'Galleria', run: () => openStudio('https://retroavia.github.io/Galleria/') },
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
      if (studioOverlay && !studioOverlay.hasAttribute('hidden')) closeStudio();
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

  // Interactive 15s Finder Quiz (#finderCard)
  const FINDER_QUESTIONS = [
    {
      key: 'category',
      it: '1. Cosa ti ispira di più dal banco?',
      en: '1. What inspires you most on the bench?',
      options: [
        { val: 'casio', it: 'Orologio Casio Custom', en: 'Custom Casio Watch', subIt: 'F-91W, Matte WB, Crystal WS, A158W', subEn: 'F-91W, Matte WB, Crystal WS, A158W' },
        { val: 'console', it: 'Game Boy Moddato IPS', en: 'IPS Modded Game Boy', subIt: 'GBA SP, Game Boy Color, GBA', subEn: 'GBA SP, Game Boy Color, GBA' },
        { val: '3d', it: 'Box 3D & Accessori Setup', en: '3D Boxes & Setup Prints', subIt: 'Custodie, display stand e box', subEn: 'Cases, display stands and boxes' },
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

  let finderStep = 0;
  let finderAnswers = {};

  function resolveFinderResult() {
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
          priceIt: 'Stima da 130 € (o -50 € con tua console)',
          priceEn: 'Est. from €130 (-€50 with your unit)',
          url: `${CONFIGURATOR_BASE}/console/gba-sp`,
        };
      }
      return {
        badgeIt: 'CONSIGLIO RETROAVIA · POCKET RETRO',
        badgeEn: 'RETROAVIA PICK · POCKET RETRO',
        titleIt: 'Game Boy Color — Edizione IPS Custom',
        titleEn: 'Game Boy Color — Custom IPS Edition',
        descIt: 'Compatto, leggero e iconico con grafiche Pokémon/anime e schermo laminato ad alta resa cromatica.',
        descEn: 'Compact and iconic with vivid anime/Pokémon artwork and crisp laminated IPS screen.',
        priceIt: 'Stima da 135 €',
        priceEn: 'Est. from €135',
        url: `${CONFIGURATOR_BASE}/console/gba-color`,
      };
    }

    if (category === '3d') {
      return {
        badgeIt: 'CONSIGLIO RETROAVIA · STAMPA 3D',
        badgeEn: 'RETROAVIA PICK · 3D PRINTING',
        titleIt: 'Box & Custodie 3D Multicolore su Misura',
        titleEn: 'Tailor-Made Multicolor 3D Boxes & Cases',
        descIt: 'Scopri tutti i 16+ modelli in stampa 3D nella Galleria oppure abbina subito un Box 3D (+10 €) al tuo Casio nel Sandbox.',
        descEn: 'Browse all 16+ 3D-printed models in the Gallery or pair a 3D collector box (+€10) with a Casio in the Sandbox.',
        priceIt: 'Box 3D +10 € nel Sandbox Casio',
        priceEn: '3D Box +€10 in Casio Sandbox',
        url: 'https://retroavia.github.io/Galleria/',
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
        priceIt: '49,90 € stima base (Box 3D +10 €)',
        priceEn: '€49.90 base est. (3D Box +€10)',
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
        priceIt: '54,90 € stima base',
        priceEn: '€54.90 base est.',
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
        priceIt: '49,90 € stima base',
        priceEn: '€49.90 base est.',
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
        priceIt: '39,90 € stima base',
        priceEn: '€39.90 base est.',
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
      priceIt: '49,90 € stima base',
      priceEn: '€49.90 base est.',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91wb-2a1`,
    };
  }

  function renderFinder() {
    const stepPill = document.getElementById('finderStepPill');
    const progressBar = document.getElementById('finderProgressBar');
    const questionEl = document.getElementById('finderQuestion');
    const optionsEl = document.getElementById('finderOptions');
    const bodyEl = document.getElementById('finderBody');
    const resultEl = document.getElementById('finderResult');
    if (!questionEl || !optionsEl || !bodyEl || !resultEl) return;

    const isEn = currentLang === 'en';
    if (finderStep < FINDER_QUESTIONS.length) {
      const q = FINDER_QUESTIONS[finderStep];
      bodyEl.hidden = false;
      resultEl.hidden = true;
      if (stepPill) stepPill.textContent = `${finderStep + 1} / ${FINDER_QUESTIONS.length}`;
      if (progressBar) progressBar.style.width = `${Math.round(((finderStep + 1) / FINDER_QUESTIONS.length) * 100)}%`;
      questionEl.textContent = isEn ? q.en : q.it;
      optionsEl.innerHTML = '';
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'finder-opt-btn';
        btn.innerHTML = `<span><strong>${isEn ? opt.en : opt.it}</strong><span class="finder-opt-sub">${isEn ? opt.subEn : opt.subIt}</span></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;
        btn.addEventListener('click', () => {
          finderAnswers[q.key] = opt.val;
          finderStep += 1;
          if (finderStep >= FINDER_QUESTIONS.length) {
            unlockPassport('hub');
          }
          renderFinder();
        });
        optionsEl.appendChild(btn);
      });
    } else {
      const res = resolveFinderResult();
      bodyEl.hidden = true;
      resultEl.hidden = false;
      if (stepPill) stepPill.textContent = isEn ? 'Match ✓' : 'Match ✓';
      if (progressBar) progressBar.style.width = '100%';
      const badgeEl = document.getElementById('finderResultBadge');
      const titleEl = document.getElementById('finderResultTitle');
      const descEl = document.getElementById('finderResultDesc');
      const priceEl = document.getElementById('finderResultPrice');
      const launchEl = document.getElementById('finderLaunchBtn');
      if (badgeEl) badgeEl.textContent = isEn ? res.badgeEn : res.badgeIt;
      if (titleEl) titleEl.textContent = isEn ? res.titleEn : res.titleIt;
      if (descEl) descEl.textContent = isEn ? res.descEn : res.descIt;
      if (priceEl) priceEl.textContent = isEn ? res.priceEn : res.priceIt;
      if (launchEl) {
        launchEl.href = res.url;
        launchEl.setAttribute('data-studio-url', res.url);
      }
    }
  }

  document.getElementById('finderResetBtn')?.addEventListener('click', () => {
    finderStep = 0;
    finderAnswers = {};
    renderFinder();
  });

  // Real Supabase Community Poll & Creative Challenge (#pollCard + #contestCard)
  function getOrCreateVoterId() {
    const key = 'retroavia_voter_id_v1';
    try {
      let id = localStorage.getItem(key);
      if (!id) {
        id = (crypto.randomUUID && crypto.randomUUID()) || `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(key, id);
      }
      return id;
    } catch {
      return `v_${Date.now()}`;
    }
  }

  const voterId = getOrCreateVoterId();
  let hubState = {
    poll: {
      id: null,
      title_it: 'Vota il Prossimo Tema Casio',
      title_en: 'Vote the Next Casio Theme',
      subtitle_it: 'Scegli quale grafica tra i prossimi prototipi del banco vuoi vedere protagonista nei prossimi post e Reel.',
      subtitle_en: 'Pick which upcoming dial design from the bench you want featured in upcoming Reels and gallery drops.',
      options: [
        { id: 'doom', label_it: 'Doctor Doom — Avengers', label_en: 'Doctor Doom — Avengers' },
        { id: 'stranger', label_it: 'Stranger Things — Upside Down', label_en: 'Stranger Things — Upside Down' },
        { id: 'onepiece', label_it: 'One Piece — Grand Line', label_en: 'One Piece — Grand Line' },
        { id: 'goku', label_it: 'Dragon Ball — Goku', label_en: 'Dragon Ball — Goku' },
      ],
      counts: { doom: 0, stranger: 0, onepiece: 0, goku: 0 },
      total_votes: 0,
      user_vote: null,
    },
    contest: null,
  };
  let isVotingBusy = false;

  function renderPoll() {
    const listEl = document.getElementById('pollList');
    const totalEl = document.getElementById('pollTotalVotes');
    const titleEl = document.getElementById('pollTitleEl');
    const descEl = document.getElementById('pollDescEl');
    if (!listEl || !hubState.poll) return;

    const p = hubState.poll;
    const isEn = currentLang === 'en';
    if (titleEl) titleEl.textContent = (isEn ? p.title_en : p.title_it) || p.title_it;
    if (descEl) descEl.textContent = (isEn ? p.subtitle_en : p.subtitle_it) || p.subtitle_it;

    const total = Number(p.total_votes || 0);
    const opts = Array.isArray(p.options) ? p.options : [];
    listEl.innerHTML = '';

    opts.forEach((opt) => {
      const count = Number((p.counts && p.counts[opt.id]) || 0);
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      const voted = p.user_vote === opt.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `poll-option${voted ? ' is-voted' : ''}`;
      btn.setAttribute('aria-pressed', String(voted));
      btn.disabled = isVotingBusy;

      const labelText = (isEn ? opt.label_en : opt.label_it) || opt.label_it || opt.id;
      btn.innerHTML = `
        <span class="poll-bar-fill" style="width: ${pct}%;"></span>
        <span class="poll-label">${voted ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' : ''}<span></span></span>
        <span class="poll-pct">${pct}% · ${count}</span>
      `;
      const textSpan = btn.querySelector('.poll-label > span:last-child');
      if (textSpan) textSpan.textContent = labelText;

      btn.addEventListener('click', () => submitVote(opt.id));
      listEl.appendChild(btn);
    });

    if (totalEl) {
      totalEl.textContent = isEn ? `${total} real community votes` : `${total} voti reali community`;
    }
  }

  function renderContest() {
    const card = document.getElementById('contestCard');
    if (!card) return;
    const c = hubState.contest;
    if (!c || !c.is_active) {
      card.setAttribute('hidden', '');
      return;
    }
    card.removeAttribute('hidden');
    const isEn = currentLang === 'en';
    const titleEl = document.getElementById('contestTitleEl');
    const descEl = document.getElementById('contestDescEl');
    const recEl = document.getElementById('contestRecognitionEl');
    const deadlineEl = document.getElementById('contestDeadlineEl');
    const countBadge = document.getElementById('contestEntriesBadge');

    if (titleEl) titleEl.textContent = (isEn ? c.title_en : c.title_it) || c.title_it;
    if (descEl) descEl.textContent = (isEn ? c.description_en : c.description_it) || c.description_it;
    if (recEl) recEl.textContent = (isEn ? c.recognition_en : c.recognition_it) || c.recognition_it;
    if (deadlineEl) deadlineEl.textContent = c.deadline_text || (isEn ? 'Open round' : 'Edizione aperta');
    if (countBadge) {
      const n = Number(c.entries_count || 0);
      countBadge.textContent = isEn ? `${n} ideas submitted` : `${n} idee inviate`;
    }
  }

  async function loadHubState() {
    try {
      const res = await fetch(`${HUB_API_URL}?action=state&voter_id=${encodeURIComponent(voterId)}`);
      if (!res.ok) return;
      const data = await res.json();
      if (data.poll) hubState.poll = data.poll;
      hubState.contest = data.contest || null;
      renderPoll();
      renderContest();
    } catch {
      /* keep graceful defaults when offline */
    }
  }

  async function submitVote(optionId) {
    if (isVotingBusy) return;
    if (!hubState.poll || !hubState.poll.id) {
      await loadHubState();
      if (!hubState.poll?.id) return;
    }
    isVotingBusy = true;
    renderPoll();
    try {
      const res = await fetch(HUB_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'vote',
          poll_id: hubState.poll.id,
          voter_id: voterId,
          option_id: optionId,
        }),
      });
      const data = await res.json();
      if (res.ok && data.poll) {
        hubState.poll = data.poll;
        unlockPassport('hub');
        showToast(I18N[currentLang].pollVotedToast);
      }
    } finally {
      isVotingBusy = false;
      renderPoll();
    }
  }

  document.getElementById('contestForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('contestSubmitBtn');
    const feedback = document.getElementById('contestFeedback');
    const nickname = document.getElementById('contestNickname')?.value.trim() || '';
    const instagram = document.getElementById('contestInstagram')?.value.trim() || '';
    const email = document.getElementById('contestEmail')?.value.trim() || '';
    const themeTitle = document.getElementById('contestThemeTitle')?.value.trim() || '';
    const ideaDetails = document.getElementById('contestIdea')?.value.trim() || '';
    const sandboxLink = document.getElementById('contestSandboxLink')?.value.trim() || '';

    if (!nickname || !themeTitle || !ideaDetails) return;
    if (btn) btn.disabled = true;
    if (feedback) { feedback.textContent = ''; feedback.classList.remove('is-error'); }

    try {
      const res = await fetch(HUB_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'contest_submit',
          nickname,
          instagram,
          email,
          theme_title: themeTitle,
          idea_details: ideaDetails,
          sandbox_link: sandboxLink,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (feedback) {
          feedback.textContent = data.error || 'Errore durante invio.';
          feedback.classList.add('is-error');
        }
      } else {
        if (hubState.contest) hubState.contest.entries_count = data.entries_count;
        renderContest();
        e.target.reset();
        unlockPassport('hub');
        if (feedback) feedback.textContent = I18N[currentLang].contestSentToast;
        showToast(I18N[currentLang].contestSentToast);
      }
    } catch {
      if (feedback) {
        feedback.textContent = 'Connessione non riuscita, riprova tra poco.';
        feedback.classList.add('is-error');
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // Collapsible Contest Form on Mobile + Sticky Bottom Mobile Dock
  const contestCollapsible = document.getElementById('contestCollapsible');
  const contestToggleBtn = document.getElementById('contestToggleBtn');
  function syncContestToggleText() {
    if (!contestToggleBtn || !contestCollapsible) return;
    const isOpen = contestCollapsible.classList.contains('is-open');
    const dict = I18N[currentLang] || I18N.it;
    const span = contestToggleBtn.querySelector('span');
    if (span) span.textContent = isOpen ? dict.contestToggleClose : dict.contestToggleOpen;
    contestToggleBtn.setAttribute('aria-expanded', String(isOpen));
  }
  if (contestToggleBtn && contestCollapsible) {
    contestToggleBtn.addEventListener('click', () => {
      contestCollapsible.classList.toggle('is-open');
      syncContestToggleText();
    });
    syncContestToggleText();
  }

  document.getElementById('mobileDock')?.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-dock-target]');
    if (!link) return;
    const targetId = link.getAttribute('data-dock-target');
    if (targetId === 'top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }
  });

  const supportCoffeeBtn = document.getElementById('supportCoffeeBtn');
  if (supportCoffeeBtn) supportCoffeeBtn.href = SUPPORT_URL;

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyLanguage(currentLang);
  renderPoll();
  loadHubState();
})();
