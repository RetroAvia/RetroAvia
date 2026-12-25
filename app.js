(() => {
  'use strict';

  const CONFIGURATOR_BASE = 'https://configuratore-five.vercel.app';
  const EMAIL = 'retroaviaofficial@gmail.com';
  const SUPPORT_URL = 'https://ko-fi.com/retroavia';
  const SUPABASE_URL = 'https://jmtqixgtuavpjwkurakt.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImptdHFpeGd0dWF2cGp3a3VyYWt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4OTUzMDIsImV4cCI6MjA5OTQ3MTMwMn0.4r1vL__rkvkp5f1VlD83Sdfsy9YewyO7D4T2XeIbyhM';

  // Privacy-first first-party analytics (analytics.js). Safe no-op if blocked/opted-out.
  const trackedOnce = new Set();
  function track(name, value, meta, onceKey) {
    try {
      if (onceKey) {
        if (trackedOnce.has(onceKey)) return;
        trackedOnce.add(onceKey);
      }
      window.RetroAviaAnalytics?.track(name, value, meta);
    } catch {
      /* analytics must never break the site */
    }
  }

  const GALLERY_DATA = [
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

  const I18N = {
    it: {
      skipToContent: 'Vai al contenuto principale',
      navCreations: 'Creazioni',
      navEcosystem: 'Sandbox & Archivi',
      navCommunity: 'Community',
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
        'Quadranti personalizzati con grafiche iconiche sulle versioni classiche F-91W/A158W e sulle nuove varianti Matte e Crystal, con leggibilità LCD preservata e Kit Collector 4 accessori (Box Sleeve 3 lati, Scheda Collector, Stand & Hang Tag).',
      line1Spec1: '8 modelli Casio (F-91W · A158W · Matte · Crystal)',
      line1Spec2: 'Kit 4 Accessori o Box 3D',
      line1Spec3: 'Cura hobbistica',
      line1Cta: 'Prova nel Sandbox Casio',
      line2Tag: 'Custodie 3D · Box · Desk Setup',
      line2Title: 'Stampa 3D Creativa',
      line2Desc:
        'Custodie rigide per Game Boy personalizzabili dal vivo (fino a 4 colori AMS o taglio/incisione SVG), box per orologi, stand da vetrina e gadget su misura.',
      line2Spec1: 'Max 4 colori AMS',
      line2Spec2: 'Incisione da file SVG',
      line2Spec3: '4 modelli GB nel Sandbox',
      line2Cta: 'Personalizza Custodia 3D',
      line3Tag: 'GBA SP · GBC · GBA · GB Pocket',
      line3Title: 'Restauri & Mod Game Boy',
      line3Desc:
        'Progetti collezionistici curati nei dettagli: scocche UV personalizzate (anche solo scocca), schermi IPS ad alta luminosità, kit LED, USB-C e pellicole su misura.',
      line3Spec1: '4 Modelli + Solo Scocca',
      line3Spec2: 'Anche su tua console',
      line3Spec3: '50+ esemplari creati',
      line3Cta: 'Prova nel Sandbox Console',
      quickCasio: 'Casio Mod',
      quickGameboy: 'Game Boy & Shell',
      quickCases3d: 'Custodie 3D · SVG',
      quickChannels: 'Canali Ufficiali',
      chanEbayKicker: 'eBay · Privato',
      chanEbayMeta: '100% Feedback Positivi',
      chanWallapopKicker: 'Wallapop · Privato',
      chanWallapopTitle: 'Bacheca Scambi',
      chanWallapopMeta: '4,9★ · 100+ Scambi',
      chanIgKicker: 'Instagram · DM',
      chanIgMeta: 'Reel, WIP & Consigli',
      chanKofiKicker: 'Ko-fi · Volontario',
      chanKofiTitle: 'Offri un caffè',
      chanKofiMeta: 'Sostieni il Sandbox gratis',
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
      ecoSandboxBadge: 'SANDBOX 2D / 3D · GRATIS',
      ecoLabFeat1: 'Preview 2D / 3D',
      ecoLabFeat2: 'Casio & Console',
      ecoLabFeat3: 'Upload & Testo',
      ecoLabFeat4: 'Export Render',
      ecoEbayBadge: 'eBay · 100% FEEDBACK',
      ecoEbayFeat1: '100% Positivi',
      ecoEbayFeat2: 'Pezzi Unici',
      ecoEbayFeat3: 'Corriere IT / UE',
      ecoWallapopBadge: 'WALLAPOP · 4,9★',
      ecoWallapopFeat1: '4,9★ Media',
      ecoWallapopFeat2: '100+ Scambi',
      ecoWallapopFeat3: 'Tra Privati',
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
      faqA3: 'Assolutamente no: è uno strumento interattivo completamente gratuito e accessibile a tutti, senza carrello né pagamenti online. Le immagini restano nel tuo browser e i riepiloghi tecnici hanno solo scopo hobbistico e dimostrativo.',
      faqQ4: 'Posso restaurare o personalizzare un mio Game Boy?',
      faqA4: 'Sì! Nel Sandbox 2D puoi simulare una personalizzazione anche partendo da una console che possiedi già. Scrivimi in DM su Instagram per scambiare idee e dettagli tecnici tra appassionati.',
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
      footerNote: 'Progetto amatoriale e portfolio collezionistico privato senza Partita IVA dal 2023 — nessuna attività commerciale o vendita diretta su questo sito.',
      footerTrademarkNote:
        'Sito indipendente non affiliato a Casio, Nintendo, Pokémon o altri marchi citati, che appartengono ai rispettivi proprietari.',
      footerLegalPrivacy: 'Privacy & Cookie',
      footerLegalNotes: 'Note Legali & Marchi',
      footerLegalRules: 'Regolamento Sfida',
      footerLegalSecurity: 'Sicurezza',
      cmdTriggerLabel: 'Cerca',
      hubEyebrow: 'Interagisci col Laboratorio',
      hubTitle: 'Trova il tuo pezzo ideale o scegli il prossimo tema',
      hubSubtitle:
        'Rispondi a 3 domande lampo per lanciare il modello giusto nel Sandbox 2D oppure vota la prossima grafica Casio che vedrai nascere al banco.',
      finderTitle: 'Trova il tuo Custom in 15 secondi',
      finderLaunchCta: 'Aprilo nel Sandbox 2D',
      finderBackCta: 'Indietro',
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
      contestLblTheme: 'Titolo della tua idea *',
      contestLblCategory: 'Categoria creazione *',
      catCasio: 'Quadrante Casio',
      catGameboy: 'Shell Game Boy',
      cat3d: 'Stampa 3D',
      catOther: 'Altro Concept',
      contestLblEmail: 'Email (facoltativa, solo contatto esito)',
      contestLblIdea: 'Descrivi la tua idea o grafica *',
      contestLblImage: 'Immagine grafica o concept * (obbligatoria · PNG, JPG, WebP)',
      contestUploadTitle: 'Trascina qui la tua grafica o tocca per caricarla',
      contestUploadSub: 'Ottimizzazione e rimozione metadati EXIF nel browser · Quadranti, render 3D, bozze o foto',
      contestChangeImg: 'Cambia immagine',
      contestRemoveImg: 'Rimuovi',
      contestNeedImg: 'Devi allegare un’immagine della tua grafica o idea prima di inviare.',
      contestCooldown: 'Attendi qualche minuto prima di inviare un’altra proposta da questo dispositivo.',
      contestInvalidFields: 'Controlla i campi: evita link esterni e inserisci titolo/descrizione completi.',
      contestUploading: 'Ottimizzazione e invio in corso…',
      contestRuleLead:
        'Dichiaro di avere 18+ anni (o autorizzazione dei genitori), di essere titolare dell’immagine caricata (concedendone l’uso gratuito non esclusivo per il torneo/@retroavia_) e accetto il',
      contestLinkRules: 'Regolamento Sfida (Art. 6 D.P.R. 430/2001)',
      contestRuleTail: '.',
      contestPrivacyLead: 'Ho letto l’',
      contestLinkPrivacy: 'Informativa Privacy & GDPR',
      contestPrivacyTail: ' e acconsento al trattamento della proposta e dell’eventuale email facoltativa (sempre privata).',
      contestPrivacyHint:
        'L’email resta sempre privata. Puoi chiedere la modifica o la cancellazione della tua proposta in qualsiasi momento scrivendo a retroaviaofficial@gmail.com.',
      contestNeedConsent: 'Accetta il Regolamento della Sfida e l’Informativa Privacy prima di inviare.',
      contestSubmitCta: 'Invia proposta alla Sfida Creativa',
      contestSentToast: 'Proposta inviata alla Sfida Creativa! In bocca al lupo!',
      contestToggleOpen: 'Partecipa alla Sfida (Apri modulo)',
      contestToggleClose: 'Nascondi modulo',
      contestStep1: '1. Carica Concept',
      contestStep2: '2. Duelli Live',
      contestStep3: '3. Prototipo + Reel',
      contestDeadlineDefault: 'Edizione aperta · Chiusura decisa dal laboratorio',
      phNick: 'Es. Marco / PixelCollector',
      phIg: '@tuoprofilo',
      phTheme: 'Es. Casio F-91WS Cyber Gundam / Shell Gengar 3D',
      phEmail: 'nome@email.it',
      phIdea: 'Colori, modello Casio o console consigliato, dettagli del quadrante/scocca o mood del Reel...',
      tourneyLivePill: 'TORNEO LIVE',
      tourneyShareCta: 'Condividi Torneo',
      tourneyShareToast: 'Link al torneo copiato negli appunti!',
      tourneyTabDuels: 'Sfide Live',
      tourneyTabBracket: 'Tabellone Completo',
      tourneyVotedToast: 'Voto nel torneo registrato!',
      champKicker: 'Vincitore Ufficiale · RetroAvia Cup',
      champCelebrate: 'Festeggia',
      champShare: 'Condividi Vincitore',
      champShareToast: 'Link al vincitore copiato!',
      champReviewBracket: 'Rivedi il Tabellone',
      champHideBracket: 'Nascondi Tabellone',
      runnerUpBadge: '2° Classificato · Finalista',
      storyBtnCta: 'Storia IG 9:16',
      storySavedToast: 'Card Storia 9:16 pronta per Instagram!',
      hofEyebrow: 'Albo d’Oro Ufficiale',
      hofTitle: 'Campioni RetroAvia Cup',
      reelsEyebrow: 'Dal Profilo @retroavia_',
      reelsTitle: 'Ultimi Reel dal Banco',
      reelsAllCta: 'Tutti i Reel',
      wbLivePill: 'AL BANCO ORA',
      lbTitle: 'Top 3 Settimanale · Dim. 1',
      lbEmpty: 'Classifica settimanale aperta — Segna il primo record!',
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
      cmdEmpty: 'Nessun risultato trovato. Prova con Casio, Game Boy o 3D.',
      cmdHintNav: 'Naviga',
      cmdHintOpen: 'Apri',
      cmdHintClose: 'Chiudi',
      studioClose: 'Chiudi',
      studioOpenFull: 'Apri intero',
      studioLoading: 'Caricamento RetroAvia Studio…',
      studioOpenExternalHint: 'Apri in una nuova scheda',
      studioTabCases: 'Custodie 3D',
      studioTabGallery: 'Galleria (76)',
      lightboxCta: 'Prova nel Sandbox 2D',
      lightboxGalleryCta: 'Esplora in Galleria',
      lightboxShare: 'Condividi',
      lightboxCopiedToast: 'Link alla creazione copiato!',
      ariaLightboxShare: 'Condividi creazione',
      ariaCmdOpen: 'Cerca o apri comandi',
      ariaLangToggle: 'Cambia lingua',
      ariaMenuOpen: 'Apri menu',
      ariaScrollTop: 'Torna in cima',
      ariaPrev: 'Precedente',
      ariaNext: 'Successivo',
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
      navCommunity: 'Community',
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
        'Custom dials featuring iconic artwork on classic F-91W/A158W and the new Matte & Crystal editions, with full LCD digit legibility preserved plus the 4-piece Collector Kit (3-side Box Sleeve, Collector Card, Stand & Hang Tag).',
      line1Spec1: '8 Casio models (F-91W · A158W · Matte · Crystal)',
      line1Spec2: '4-Piece Collector Kit or 3D Box',
      line1Spec3: 'Hobbyist craft',
      line1Cta: 'Try Casio Sandbox',
      line2Tag: '3D Cases · Boxes · Desk Setup',
      line2Title: 'Creative 3D Printing',
      line2Desc:
        'Rigid Game Boy cases customizable live (up to 4 AMS colors or SVG engraving/cut), watch display boxes, stands, and multi-color prints.',
      line2Spec1: 'Max 4 AMS colors',
      line2Spec2: 'SVG cut / engraving',
      line2Spec3: '4 GB cases in Sandbox',
      line2Cta: 'Customize 3D Case',
      line3Tag: 'GBA SP · GBC · GBA · GB Pocket',
      line3Title: 'Game Boy Mods & Restorations',
      line3Desc:
        'Collector-grade builds: UV-printed shells (or custom shell alone), high-brightness IPS screens, LED kits, USB-C charging, and custom decals.',
      line3Spec1: '4 Models + Shell Only',
      line3Spec2: 'Also on your console',
      line3Spec3: '50+ builds archived',
      line3Cta: 'Try Handheld Sandbox',
      quickCasio: 'Casio Mod',
      quickGameboy: 'Game Boy & Shell',
      quickCases3d: '3D Cases · SVG',
      quickChannels: 'Official Channels',
      chanEbayKicker: 'eBay · Private',
      chanEbayMeta: '100% Positive Feedback',
      chanWallapopKicker: 'Wallapop · Private',
      chanWallapopTitle: 'Collector Listings',
      chanWallapopMeta: '4.9★ · 100+ Trades',
      chanIgKicker: 'Instagram · DM',
      chanIgMeta: 'Reels, WIP & Chat',
      chanKofiKicker: 'Ko-fi · Voluntary',
      chanKofiTitle: 'Buy a coffee',
      chanKofiMeta: 'Support free Sandbox',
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
      ecoSandboxBadge: '2D / 3D SANDBOX · FREE',
      ecoLabFeat1: '2D / 3D Preview',
      ecoLabFeat2: 'Casio & Consoles',
      ecoLabFeat3: 'Upload & Text',
      ecoLabFeat4: 'Export Render',
      ecoEbayBadge: 'eBay · 100% FEEDBACK',
      ecoEbayFeat1: '100% Positive',
      ecoEbayFeat2: 'One-Off Pieces',
      ecoEbayFeat3: 'Tracked IT / EU',
      ecoWallapopBadge: 'WALLAPOP · 4.9★',
      ecoWallapopFeat1: '4.9★ Rating',
      ecoWallapopFeat2: '100+ Trades',
      ecoWallapopFeat3: 'Private Collector',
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
      faqA3: 'Never: the sandbox is completely free and open to everyone, with no cart or online checkout. Uploaded artwork stays in your browser and technical summaries are purely hobbyist.',
      faqQ4: 'Can I restore or mod a Game Boy I already own?',
      faqA4: 'Yes! In the 2D Sandbox you can simulate a custom build starting from a console you already own. Message me on Instagram to talk technical details among fellow collectors.',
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
      footerNote: 'Personal amateur & collector portfolio (non-commercial, no VAT / Partita IVA) since 2023 — no direct online store.',
      footerTrademarkNote:
        'Independent fan project not affiliated with Casio, Nintendo, Pokémon or any mentioned trademarks, which belong to their respective owners.',
      footerLegalPrivacy: 'Privacy & Cookies',
      footerLegalNotes: 'Legal Notice & Trademarks',
      footerLegalRules: 'Challenge Rules',
      footerLegalSecurity: 'Security',
      cmdTriggerLabel: 'Search',
      hubEyebrow: 'Interactive Lab',
      hubTitle: 'Find your ideal build or vote the next theme',
      hubSubtitle:
        'Answer 3 quick prompts to jump straight to your best-fit model in the 2D Sandbox, or vote which Casio artwork hits the workbench next.',
      finderTitle: 'Find Your Custom in 15 Seconds',
      finderLaunchCta: 'Open in 2D Sandbox',
      finderBackCta: 'Back',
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
      contestLblTheme: 'Your idea title *',
      contestLblCategory: 'Creation category *',
      catCasio: 'Casio Dial',
      catGameboy: 'Game Boy Shell',
      cat3d: '3D Print',
      catOther: 'Other Concept',
      contestLblEmail: 'Email (optional, for result contact)',
      contestLblIdea: 'Describe your idea or artwork *',
      contestLblImage: 'Artwork or concept image * (required · PNG, JPG, WebP)',
      contestUploadTitle: 'Drag your artwork here or tap to upload',
      contestUploadSub: 'Auto-optimized with EXIF metadata stripped in browser · Dials, 3D renders, sketches or photos',
      contestChangeImg: 'Change image',
      contestRemoveImg: 'Remove',
      contestNeedImg: 'Please attach an artwork or concept image before submitting.',
      contestCooldown: 'Please wait a few minutes before submitting another entry from this device.',
      contestInvalidFields: 'Check your fields: avoid external links and enter a complete title/description.',
      contestUploading: 'Optimizing and uploading…',
      contestRuleLead:
        'I confirm I am 18+ (or have parental consent), own the rights to the uploaded artwork (granting free non-exclusive use for the tournament/@retroavia_), and accept the',
      contestLinkRules: 'Challenge Rules (Art. 6 D.P.R. 430/2001)',
      contestRuleTail: '.',
      contestPrivacyLead: 'I have read the ',
      contestLinkPrivacy: 'Privacy & GDPR Notice',
      contestPrivacyTail: ' and consent to processing my entry and optional private email.',
      contestPrivacyHint:
        'Your email stays strictly private. You may request editing or deletion of your entry anytime via retroaviaofficial@gmail.com.',
      contestNeedConsent: 'Please accept the Challenge Rules and Privacy Notice before submitting.',
      contestSubmitCta: 'Submit Creative Entry',
      contestSentToast: 'Idea submitted to the Creative Challenge!',
      contestToggleOpen: 'Join the Challenge (Open form)',
      contestToggleClose: 'Hide form',
      contestStep1: '1. Upload Concept',
      contestStep2: '2. Live Bracket',
      contestStep3: '3. Bench Build + Reel',
      contestDeadlineDefault: 'Open edition · Closing date set by the lab',
      phNick: 'e.g. Mark / PixelCollector',
      phIg: '@yourhandle',
      phTheme: 'e.g. Casio F-91WS Cyber Gundam / Gengar 3D Shell',
      phEmail: 'name@email.com',
      phIdea: 'Colors, recommended Casio or console model, dial/shell details or Reel mood...',
      tourneyLivePill: 'LIVE BRACKET',
      tourneyShareCta: 'Share Tournament',
      tourneyShareToast: 'Tournament link copied to clipboard!',
      tourneyTabDuels: 'Live Matchups',
      tourneyTabBracket: 'Full Bracket',
      tourneyVotedToast: 'Tournament vote recorded!',
      champKicker: 'Official Champion · RetroAvia Cup',
      champCelebrate: 'Celebrate',
      champShare: 'Share Winner',
      champShareToast: 'Champion link copied!',
      champReviewBracket: 'Review Bracket',
      champHideBracket: 'Hide Bracket',
      runnerUpBadge: '2nd Place · Finalist',
      storyBtnCta: 'IG Story 9:16',
      storySavedToast: '9:16 Story card ready for Instagram!',
      hofEyebrow: 'Official Archive',
      hofTitle: 'RetroAvia Cup Champions',
      reelsEyebrow: 'From @retroavia_',
      reelsTitle: 'Latest Reels from the Bench',
      reelsAllCta: 'All Reels',
      wbLivePill: 'ON THE BENCH NOW',
      lbTitle: 'Weekly Top 3 · Dim. 1',
      lbEmpty: 'Weekly board open — Set the first record!',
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
      cmdEmpty: 'No matches found. Try Casio, Game Boy, or 3D.',
      cmdHintNav: 'Navigate',
      cmdHintOpen: 'Open',
      cmdHintClose: 'Close',
      studioClose: 'Close',
      studioOpenFull: 'Open full page',
      studioLoading: 'Loading RetroAvia Studio…',
      studioOpenExternalHint: 'Open in a new tab',
      studioTabCases: '3D Cases',
      studioTabGallery: 'Gallery (76)',
      lightboxCta: 'Try in 2D Sandbox',
      lightboxGalleryCta: 'View in Gallery',
      lightboxShare: 'Share',
      lightboxCopiedToast: 'Build link copied to clipboard!',
      ariaLightboxShare: 'Share creation',
      ariaCmdOpen: 'Search or open commands',
      ariaLangToggle: 'Switch language',
      ariaMenuOpen: 'Open menu',
      ariaScrollTop: 'Back to top',
      ariaPrev: 'Previous',
      ariaNext: 'Next',
      konamiEyebrow: 'Easter Egg Unlocked',
      konamiTitle: 'Secret Aviator Club!',
      konamiDesc: 'You unlocked the RetroAvia community collector badge. Mention this secret code when messaging on Instagram:',
      konamiCopy: 'Copy badge',
      konamiCopiedToast: 'Badge KONAMI10 copied!',
      closeLabel: 'Close',
    },
  };

  const savedLang = (() => {
    try { return localStorage.getItem('retroavia_site_lang'); } catch { return null; }
  })();
  const browserIsItalian = (navigator.language || 'it').toLowerCase().startsWith('it');
  let currentLang = savedLang === 'en' || savedLang === 'it' ? savedLang : (browserIsItalian ? 'it' : 'en');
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
    const phMap = {
      contestNickname: dict.phNick,
      contestInstagram: dict.phIg,
      contestThemeTitle: dict.phTheme,
      contestEmail: dict.phEmail,
      contestIdea: dict.phIdea,
    };
    Object.entries(phMap).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el && text) el.placeholder = text;
    });
    const ariaMap = {
      cmdOpenBtn: dict.ariaCmdOpen,
      langToggle: dict.ariaLangToggle,
      mobileMenuBtn: dict.ariaMenuOpen,
      scrollTop: dict.ariaScrollTop,
      lightboxClose: dict.closeLabel,
      lightboxPrev: dict.ariaPrev,
      lightboxNext: dict.ariaNext,
      lightboxShareBtn: dict.ariaLightboxShare,
      cmdCloseBtn: dict.closeLabel,
      passportCloseBtn: dict.closeLabel,
    };
    Object.entries(ariaMap).forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el && text) el.setAttribute('aria-label', text);
    });
    if (typeof renderFinder === 'function') renderFinder();
    if (typeof renderWorkbench === 'function') renderWorkbench();
    if (typeof renderPoll === 'function') renderPoll();
    if (typeof renderContest === 'function') renderContest();
    if (typeof renderHallOfFame === 'function') renderHallOfFame();
    if (typeof renderReelsStrip === 'function') renderReelsStrip();
    if (typeof renderTdcLeaderboard === 'function') renderTdcLeaderboard();
    if (typeof syncContestToggleText === 'function') syncContestToggleText();
    if (activeLightboxIndex !== null) {
      renderLightbox(activeLightboxIndex);
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'it' ? 'en' : 'it');
      track('lang_switch', undefined, { to: currentLang });
    });
  }

  // Mobile drawer
  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.inert = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    if (menuOpenIcon && menuCloseIcon) {
      menuOpenIcon.toggleAttribute('hidden', open);
      menuCloseIcon.toggleAttribute('hidden', !open);
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileDrawer.inert = true;
    mobileMenuBtn.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
    document.addEventListener('pointerdown', (e) => {
      if (!mobileDrawer.classList.contains('is-open')) return;
      if (!mobileDrawer.contains(e.target) && !header?.contains(e.target)) {
        setDrawerOpen(false);
      }
    });
  }

  // Hero Interactive Amber/Crimson Ember Canvas (always sizes & renders initial frame)
  let resumeHeroParticles = null;
  function isAnyModalOpen() {
    const so = document.getElementById('studioOverlay');
    return Boolean(
      lightbox?.open ||
      cmdPalette?.open ||
      konamiModal?.open ||
      so?.open,
    );
  }

  const heroCanvas = document.getElementById('heroCanvas');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroCanvas && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    const sparks = [];
    const mouse = { x: -9999, y: -9999 };
    let heroVisible = true;
    let cw = 1280;
    let ch = 720;

    const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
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

    const isMobileViewport = window.innerWidth < 768;
    const sparkCount = isMobileViewport ? 10 : 24;
    let particleFrameSkip = 0;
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
      if (!heroVisible || document.hidden || isAnyModalOpen()) return;
      if (isMobileViewport) {
        particleFrameSkip = (particleFrameSkip + 1) & 1;
        if (particleFrameSkip === 1) {
          heroRafId = requestAnimationFrame(drawParticles);
          return;
        }
      }
      if (ctx) paintHeroFrame();
      heroRafId = requestAnimationFrame(drawParticles);
    }

    function ensureParticlesRunning() {
      if (!heroRafId && heroVisible && !document.hidden && !prefersReduced && !isAnyModalOpen()) {
        heroRafId = requestAnimationFrame(drawParticles);
      }
    }
    resumeHeroParticles = ensureParticlesRunning;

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
        if (e.target && e.target.closest('input, textarea, select, form')) {
          card.style.transform = '';
          return;
        }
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
        if (e.target && e.target.closest('input, textarea, select, form')) {
          card.style.transform = '';
          return;
        }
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
      track('passport_complete', undefined, undefined, 'passport_complete');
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
  function closePassportDrawer() {
    passportDrawer?.setAttribute('hidden', '');
    passportPill?.setAttribute('aria-expanded', 'false');
  }
  document.getElementById('passportCloseBtn')?.addEventListener('click', closePassportDrawer);
  document.addEventListener('pointerdown', (e) => {
    if (!passportDrawer || passportDrawer.hasAttribute('hidden')) return;
    if (passportWidget && !passportWidget.contains(e.target)) {
      closePassportDrawer();
    }
  });
  document.getElementById('copyPassportCodeBtn')?.addEventListener('click', async () => {
    if (await copyText('AVIATORE-PRO')) {
      showToast(I18N[currentLang].passBadgeCopied);
    }
  });
  const passportTaskActions = {
    gallery: () => openLightbox(0),
    filter: () => {
      const target = document.getElementById('gallery');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const casioBtn = document.querySelector('.filter-pill[data-filter="casio"]');
      setTimeout(() => casioBtn?.focus({ preventScroll: true }), 420);
    },
    random: () => document.getElementById('randomWorkBtn')?.click(),
    cmd: () => openCmdPalette(),
    hub: () => document.getElementById('lab-hub')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
  };
  document.querySelectorAll('#passportList li[data-pass-key]').forEach((li) => {
    const key = li.getAttribute('data-pass-key');
    if (!key || !passportTaskActions[key]) return;
    li.setAttribute('tabindex', '0');
    li.setAttribute('role', 'button');
    const triggerTask = () => {
      closePassportDrawer();
      passportTaskActions[key]();
    };
    li.addEventListener('click', triggerTask);
    li.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerTask();
      }
    });
  });
  renderPassport();

  // Gallery filter + Mobile 6-card collapse + Surprise Me Random Picker
  const galleryGridEl = document.getElementById('galleryGrid');
  const galleryExpandMobileBtn = document.getElementById('galleryExpandMobileBtn');

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      unlockPassport('filter');
      const filter = btn.getAttribute('data-filter') || 'all';
      track('gallery_filter', undefined, { filter });
      if (galleryGridEl) galleryGridEl.setAttribute('data-active-filter', filter);
      if (galleryExpandMobileBtn) {
        const expanded = galleryGridEl && !galleryGridEl.classList.contains('is-collapsed-mobile');
        galleryExpandMobileBtn.hidden = filter !== 'all' || expanded;
      }
      document.querySelectorAll('.filter-pill').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      const applyFilter = () => {
        document.querySelectorAll('.gallery-card').forEach((card) => {
          const cat = card.getAttribute('data-category');
          card.toggleAttribute('hidden', filter !== 'all' && cat !== filter);
        });
      };
      if (typeof document.startViewTransition === 'function' && !prefersReduced) {
        document.startViewTransition(applyFilter);
      } else {
        applyFilter();
      }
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

  // Lightbox (Native <dialog> for Gallery + Custom Poll/Tournament Artwork)
  const lightboxPrevBtn = document.getElementById('lightboxPrev');
  const lightboxNextBtn = document.getElementById('lightboxNext');
  const lightboxShareBtn = document.getElementById('lightboxShareBtn');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxCtaLabel = document.getElementById('lightboxCtaLabel');
  const lightboxMedia = document.getElementById('lightboxMedia');

  // Modern Web Guidance fallback for browsers lacking <dialog closedby="any">
  if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutsideDialog(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutsideDialog(e, dialog)) dialog.close();
      });
    });
  }

  function setLightboxGalleryControls(visible) {
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = !visible;
    if (lightboxNextBtn) lightboxNextBtn.hidden = !visible;
    if (lightboxShareBtn) lightboxShareBtn.hidden = !visible;
    if (lightboxCta) lightboxCta.hidden = !visible;
  }

  function renderLightbox(index) {
    const item = GALLERY_DATA[index];
    if (!item || !lightboxImg || !lightboxTitle || !lightboxCounter || !lightboxCta) return;
    setLightboxGalleryControls(true);
    lightboxImg.src = item.src;
    lightboxImg.alt = currentLang === 'en' ? item.altEn : item.altIt;
    lightboxTitle.textContent = currentLang === 'en' ? item.capEn : item.capIt;
    lightboxCounter.textContent = `${index + 1} / ${GALLERY_DATA.length}`;
    lightboxCta.href = item.url;
    if (lightboxCtaLabel) {
      lightboxCtaLabel.textContent = item.url.includes('/Galleria')
        ? I18N[currentLang].lightboxGalleryCta
        : I18N[currentLang].lightboxCta;
    }
    if (lightboxBadge) {
      const cardEl = document.querySelector(`.gallery-card[data-lightbox-index="${index}"]`);
      const cat = cardEl?.getAttribute('data-category') || '';
      const badgeMap = { casio: 'Casio', '3d': '3D', gameboy: 'Game Boy' };
      lightboxBadge.textContent = badgeMap[cat] || '';
      lightboxBadge.hidden = !badgeMap[cat];
    }
    const len = GALLERY_DATA.length;
    [GALLERY_DATA[(index + 1) % len], GALLERY_DATA[(index - 1 + len) % len]].forEach((adj) => {
      if (adj?.src) {
        const pre = new Image();
        pre.src = adj.src;
      }
    });
  }

  function openLightbox(index) {
    if (!lightbox) return;
    unlockPassport('gallery');
    activeLightboxIndex = ((index % GALLERY_DATA.length) + GALLERY_DATA.length) % GALLERY_DATA.length;
    track('gallery_open', undefined, { item: (GALLERY_DATA[activeLightboxIndex]?.src || '').split('/').pop() });
    renderLightbox(activeLightboxIndex);
    if (!lightbox.open) lightbox.showModal();
  }

  function openCustomLightbox({ src, title, badge }) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxCounter) return;
    const safeSrc = safeImageUrl(src);
    if (!safeSrc) return;
    activeLightboxIndex = null;
    setLightboxGalleryControls(false);
    lightboxImg.src = safeSrc;
    lightboxImg.alt = title || 'RetroAvia Artwork';
    lightboxTitle.textContent = title || '';
    lightboxCounter.textContent = badge || 'HD Preview';
    if (lightboxBadge) lightboxBadge.hidden = true;
    if (!lightbox.open) lightbox.showModal();
  }

  function closeLightbox() {
    if (lightbox?.open) lightbox.close();
  }

  lightbox?.addEventListener('close', () => {
    activeLightboxIndex = null;
    setLightboxGalleryControls(true);
    if (lightboxBadge) lightboxBadge.hidden = true;
    resumeHeroParticles?.();
  });

  // Touch/pointer swipe inside gallery Lightbox
  if (lightboxMedia) {
    let swipeStartX = 0;
    let swipeActive = false;
    lightboxMedia.addEventListener('pointerdown', (e) => {
      if (activeLightboxIndex === null || e.target.closest('button')) return;
      swipeStartX = e.clientX;
      swipeActive = true;
    }, { passive: true });
    lightboxMedia.addEventListener('pointerup', (e) => {
      if (!swipeActive || activeLightboxIndex === null) return;
      swipeActive = false;
      const dx = e.clientX - swipeStartX;
      if (Math.abs(dx) >= 48) {
        openLightbox(activeLightboxIndex + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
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
  lightboxShareBtn?.addEventListener('click', async () => {
    if (activeLightboxIndex === null) return;
    const item = GALLERY_DATA[activeLightboxIndex];
    if (!item) return;
    const url = new URL(window.location.href);
    url.searchParams.set('item', item.slug || String(activeLightboxIndex));
    url.hash = 'gallery';
    const shareUrl = url.toString();
    const shareTitle = currentLang === 'en' ? item.capEn : item.capIt;
    track('gallery_share', undefined, { item: item.slug || String(activeLightboxIndex) });
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      } catch {
        /* fallback to clipboard */
      }
    }
    if (await copyText(shareUrl)) {
      showToast(I18N[currentLang].lightboxCopiedToast);
    }
  });

  // Copy email
  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    if (await copyText(EMAIL)) {
      track('copy_email');
      showToast(I18N[currentLang].emailCopiedToast);
    }
  });

  // Passive scroll listener: GPU fallback progress bar + header + circular scroll-to-top ring
  const supportsNativeScrollProgress = Boolean(window.CSS?.supports?.('animation-timeline: scroll()'));
  const scrollRingCircle = document.getElementById('scrollRingCircle');
  const scrollRingCircumference = 119.38;
  let scrollTicking = false;
  let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  function refreshMaxScroll() {
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }
  window.addEventListener('resize', refreshMaxScroll, { passive: true });
  window.addEventListener('load', refreshMaxScroll, { once: true });
  if ('ResizeObserver' in window && document.body) {
    new ResizeObserver(refreshMaxScroll).observe(document.body);
  }
  function updateScrollState() {
    const y = window.scrollY;
    const pct = Math.min(1, Math.max(0, y / cachedMaxScroll));
    if (scrollProgress && !supportsNativeScrollProgress) {
      scrollProgress.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    if (scrollRingCircle) scrollRingCircle.style.strokeDashoffset = String((scrollRingCircumference * (1 - pct)).toFixed(2));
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
    const dockLinks = document.querySelectorAll('.mobile-dock a[data-dock-target]');
    const spySections = ['creations', 'tools', 'lab-hub', 'gallery', 'faq', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const supportsScrollTargetGroup = Boolean(window.CSS?.supports?.('scroll-target-group: auto'));

    const dockSpySections = ['home', 'tools', 'lab-hub', 'gallery', 'process', 'faq', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const syncDockActive = (activeId) => {
      const normalized = ['process', 'faq', 'contact'].includes(activeId) ? 'gallery' : activeId;
      dockLinks.forEach((dl) => {
        const t = dl.getAttribute('data-dock-target');
        const match =
          (normalized === 'home' && t === 'top') ||
          (normalized === 'tools' && t === 'sandboxCard') ||
          t === normalized;
        dl.classList.toggle('is-active', Boolean(match));
      });
    };

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector('.nav-desktop a:target-current');
        navLinks.forEach((a) => {
          a.setAttribute('aria-current', a === currentLink ? 'location' : 'false');
        });
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
    } else {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                const isAct = a.getAttribute('href') === `#${id}`;
                a.classList.toggle('is-active', isAct);
                a.setAttribute('aria-current', isAct ? 'location' : 'false');
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' },
      );
      spySections.forEach((sec) => spyObserver.observe(sec));
    }

    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) syncDockActive(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    dockSpySections.forEach((sec) => dockObserver.observe(sec));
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

  let studioLoadSeq = 0;
  let studioSlowTimer = null;
  const studioLoaderExt = document.getElementById('studioLoaderExt');

  function openStudio(rawUrl) {
    if (!studioOverlay || !studioFrame) return;
    const cleanUrl = toCleanStudioUrl(rawUrl);
    const embedObj = new URL(cleanUrl);
    embedObj.searchParams.set('embed', '1');
    const embedUrl = embedObj.toString();

    if (studioExternalLink) studioExternalLink.href = cleanUrl;
    if (studioLoaderExt) {
      studioLoaderExt.href = cleanUrl;
      studioLoaderExt.hidden = true;
    }
    if (studioSlowTimer) {
      clearTimeout(studioSlowTimer);
      studioSlowTimer = null;
    }
    document.querySelectorAll('.studio-tab').forEach((tab) => {
      const target = tab.getAttribute('data-studio-target') || '';
      const cleanPath = cleanUrl.replace(/\/+$/, '');
      const targetPath = target.replace(/\/+$/, '');
      const active =
        target === `${CONFIGURATOR_BASE}/`
          ? cleanPath === CONFIGURATOR_BASE
          : cleanPath === targetPath;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (studioLoader) studioLoader.hidden = false;
    studioFrame.onload = () => {
      if (studioSlowTimer) {
        clearTimeout(studioSlowTimer);
        studioSlowTimer = null;
      }
      if (studioLoader) studioLoader.hidden = true;
    };
    studioSlowTimer = setTimeout(() => {
      if (studioLoader && !studioLoader.hidden && studioLoaderExt) {
        studioLoaderExt.hidden = false;
      }
    }, 4500);
    studioOverlay.setAttribute('data-open', 'true');
    if (!studioOverlay.open) studioOverlay.showModal();
    track('studio_open', undefined, { target: cleanUrl.replace(CONFIGURATOR_BASE, '') || '/' });
    setDrawerOpen(false);
    if (lightbox?.open) closeLightbox();

    const seq = ++studioLoadSeq;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (seq !== studioLoadSeq || !studioOverlay.open) return;
        studioFrame.src = embedUrl;
      });
    });
  }

  function closeStudio() {
    if (!studioOverlay) return;
    if (studioOverlay.open) studioOverlay.close();
  }

  studioOverlay?.addEventListener('close', () => {
    studioLoadSeq += 1;
    if (studioSlowTimer) {
      clearTimeout(studioSlowTimer);
      studioSlowTimer = null;
    }
    studioOverlay.removeAttribute('data-open');
    if (studioFrame) studioFrame.src = 'about:blank';
    resumeHeroParticles?.();
  });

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
      { title: isEn ? 'Studio — Casio F-91W (Classic)' : 'Studio — Casio F-91W (Classico)', tag: 'Sandbox 2D', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91w`) },
      { title: isEn ? 'Studio — Casio F-91WB Matte' : 'Studio — Casio F-91WB Matte', tag: 'Matte · 2D', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91wb-1a`) },
      { title: isEn ? 'Studio — Casio F-91WS Crystal' : 'Studio — Casio F-91WS Crystal', tag: 'Crystal · 2D', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91ws-7`) },
      { title: isEn ? 'Studio — Casio A158W' : 'Studio — Casio A158W', tag: 'Acciaio · 2D', run: () => openStudio(`${CONFIGURATOR_BASE}/orologi/casio-a158w`) },
      { title: isEn ? 'Studio — Game Boy Advance SP' : 'Studio — Game Boy Advance SP', tag: 'Console', run: () => openStudio(`${CONFIGURATOR_BASE}/console/gba-sp`) },
      { title: isEn ? 'Studio — Game Boy Pocket' : 'Studio — Game Boy Pocket', tag: 'Console', run: () => openStudio(`${CONFIGURATOR_BASE}/console/gb-pocket`) },
      { title: isEn ? 'Studio — 3D Printed Cases (4 colors / SVG)' : 'Studio — Custodie 3D (4 colori / SVG)', tag: 'Bambu A1', run: () => openStudio(`${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`) },
      { title: isEn ? 'Interactive — Quiz & Theme Vote' : 'Interattivo — Quiz & Voto Prossimo Tema', tag: 'Lab Hub', run: () => document.getElementById('lab-hub')?.scrollIntoView({ behavior: 'smooth' }) },
      { title: isEn ? 'Full Archive Gallery (76 projects)' : 'Galleria Archivio Completa (76 progetti)', tag: 'Galleria', run: () => openStudio('https://retroavia.github.io/Galleria/') },
      { title: 'The Dark Chronicles (v4.2.0)', tag: 'Gioco', run: () => window.open('https://thedarkchronicles.vercel.app/', '_blank', 'noopener') },
      { title: isEn ? 'Official Channels (eBay / Wallapop / IG / Ko-fi)' : 'Canali Ufficiali (eBay / Wallapop / IG / Ko-fi)', tag: 'Canali', run: () => document.getElementById('officialChannelsBar')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) },
      { title: isEn ? 'Copy Email: retroaviaofficial@gmail.com' : 'Copia Email: retroaviaofficial@gmail.com', tag: 'Email', run: async () => { if (await copyText(EMAIL)) { track('copy_email'); showToast(I18N[currentLang].emailCopiedToast); } } },
      { title: isEn ? 'Privacy & Cookie Notice (GDPR)' : 'Informativa Privacy & Cookie (GDPR)', tag: 'Legale', run: () => { window.location.href = './privacy.html'; } },
      { title: isEn ? 'Legal Notice & Challenge Rules' : 'Note Legali & Regolamento Sfida', tag: 'Legale', run: () => { window.location.href = './note-legali.html'; } },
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
    filteredCmds = q ? all.filter((i) => i.title.toLowerCase().includes(q) || i.tag.toLowerCase().includes(q)) : all.slice(0, 16);
    cmdSelectedIdx = Math.min(cmdSelectedIdx, Math.max(0, filteredCmds.length - 1));
    cmdList.replaceChildren();
    if (!filteredCmds.length) {
      const empty = document.createElement('div');
      empty.className = 'cmd-empty';
      empty.textContent = I18N[currentLang].cmdEmpty;
      cmdList.appendChild(empty);
      return;
    }
    filteredCmds.forEach((item, idx) => {
      const isSelected = idx === cmdSelectedIdx;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-item${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', String(isSelected));
      btn.innerHTML = `<span class="cmd-item-title"></span><span class="cmd-item-tag"></span>`;
      btn.querySelector('.cmd-item-title').textContent = item.title;
      btn.querySelector('.cmd-item-tag').textContent = item.tag;
      btn.addEventListener('click', () => {
        closeCmdPalette();
        item.run();
      });
      cmdList.appendChild(btn);
    });
    cmdList.querySelector('.cmd-item.is-selected')?.scrollIntoView({ block: 'nearest' });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    unlockPassport('cmd');
    track('cmd_palette_open');
    if (cmdInput) cmdInput.value = '';
    cmdSelectedIdx = 0;
    renderCommandList('');
    if (!cmdPalette.open) cmdPalette.showModal();
    cmdInput?.focus();
  }

  function closeCmdPalette() {
    if (cmdPalette?.open) cmdPalette.close();
  }

  cmdPalette?.addEventListener('close', () => {
    resumeHeroParticles?.();
  });

  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmdPalette);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closeCmdPalette);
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
      if (cmdPalette?.open) closeCmdPalette();
      else openCmdPalette();
      return;
    }

    if (cmdPalette?.open) {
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
      return;
    }

    if (e.key === 'Escape') {
      if (passportDrawer && !passportDrawer.hasAttribute('hidden')) closePassportDrawer();
      setDrawerOpen(false);
    } else if (lightbox?.open && activeLightboxIndex !== null) {
      if (e.key === 'ArrowRight') openLightbox(activeLightboxIndex + 1);
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxIndex - 1);
    }

    keyBuffer.push(e.code);
    if (keyBuffer.length > KONAMI.length) keyBuffer.shift();
    if (keyBuffer.join(',') === KONAMI.join(',')) {
      keyBuffer.length = 0;
      if (konamiModal && !konamiModal.open) konamiModal.showModal();
    }
  });

  document.getElementById('closeKonamiBtn')?.addEventListener('click', () => konamiModal?.close());
  konamiModal?.addEventListener('close', () => {
    resumeHeroParticles?.();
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

  function renderFinder() {
    const stepPill = document.getElementById('finderStepPill');
    const backBtn = document.getElementById('finderBackBtn');
    const progressBar = document.getElementById('finderProgressBar');
    const questionEl = document.getElementById('finderQuestion');
    const optionsEl = document.getElementById('finderOptions');
    const bodyEl = document.getElementById('finderBody');
    const resultEl = document.getElementById('finderResult');
    if (!questionEl || !optionsEl || !bodyEl || !resultEl) return;

    const isEn = currentLang === 'en';
    if (backBtn) backBtn.hidden = !(finderStep > 0 && finderStep < FINDER_QUESTIONS.length);
    if (finderStep < FINDER_QUESTIONS.length) {
      const q = FINDER_QUESTIONS[finderStep];
      bodyEl.hidden = false;
      resultEl.hidden = true;
      if (stepPill) stepPill.textContent = `${finderStep + 1} / ${FINDER_QUESTIONS.length}`;
      if (progressBar) progressBar.style.width = `${Math.round(((finderStep + 1) / FINDER_QUESTIONS.length) * 100)}%`;
      questionEl.textContent = isEn ? q.en : q.it;
      optionsEl.replaceChildren();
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
      const quizKey = `${finderAnswers.category}-${finderAnswers.vibe}-${finderAnswers.goal}`;
      track('quiz_complete', undefined, { result: quizKey }, `quiz:${quizKey}`);
      bodyEl.hidden = true;
      resultEl.hidden = false;
      if (stepPill) stepPill.textContent = isEn ? 'Match ✓' : 'Match ✓';
      if (progressBar) progressBar.style.width = '100%';
      const badgeEl = document.getElementById('finderResultBadge');
      const titleEl = document.getElementById('finderResultTitle');
      const descEl = document.getElementById('finderResultDesc');
      const priceEl = document.getElementById('finderResultPrice');
      const launchEl = document.getElementById('finderLaunchBtn');
      const thumbEl = document.getElementById('finderResultThumb');
      if (thumbEl && res.thumb) {
        thumbEl.src = res.thumb;
        thumbEl.alt = isEn ? res.titleEn : res.titleIt;
        thumbEl.classList.toggle('is-cover', Boolean(res.cover));
      }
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

  document.getElementById('finderBackBtn')?.addEventListener('click', () => {
    if (finderStep > 0) {
      finderStep -= 1;
      renderFinder();
    }
  });
  document.getElementById('finderResetBtn')?.addEventListener('click', () => {
    finderStep = 0;
    finderAnswers = {};
    renderFinder();
  });

  // Real Supabase Community Poll, Creative Challenge & Live Tournament (#pollCard + #contestCard)
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const SAFE_STORAGE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/retroavia-media/`;
  const ALLOWED_IMAGE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
  const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;
  const MIN_CONTEST_DIM = 120;
  const CONTEST_COOLDOWN_MS = 5 * 60 * 1000;
  const CONTEST_LAST_SUBMIT_KEY = 'retroavia_contest_last_submit';
  const contestFormBootTs = Date.now();

  function safeImageUrl(url, allowReelsCdn = false) {
    if (typeof url !== 'string') return '';
    const s = url.trim();
    if (!s || /[\s"'<>\\]/.test(s)) return '';
    if (s.startsWith('./assets/') && !s.includes('..')) return s;
    if (s.startsWith(SAFE_STORAGE_PREFIX)) return s;
    if (allowReelsCdn) {
      try {
        const u = new URL(s);
        if (u.protocol === 'https:' && (/(^|\.)instagram\.com$/i.test(u.hostname) || /(^|\.)cdninstagram\.com$/i.test(u.hostname) || /(^|\.)fbcdn\.net$/i.test(u.hostname))) {
          return u.toString();
        }
      } catch {
        return '';
      }
    }
    return '';
  }

  function safeReelUrl(url) {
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

  async function fetchWithTimeout(url, options = {}, timeoutMs = 20000) {
    if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function' && !options.signal) {
      return fetch(url, { ...options, signal: AbortSignal.timeout(timeoutMs) });
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      return await fetch(url, ctrl ? { ...options, signal: ctrl.signal } : options);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function rpcCall(fnName, params = {}) {
    const res = await fetchWithTimeout(`${SUPABASE_URL}/rest/v1/rpc/${fnName}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || data.error || 'Errore connessione server');
    }
    return data;
  }

  async function compressImageToBlob(file, maxDim = 1200, quality = 0.84, minDim = MIN_CONTEST_DIM) {
    if (!file || !ALLOWED_IMAGE_MIMES.has(file.type)) {
      throw new Error('Formato non supportato: carica un file PNG, JPG, WebP o GIF.');
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error('Immagine troppo pesante (massimo 12 MB).');
    }
    const bitmapUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Impossibile leggere il file immagine.'));
        el.src = bitmapUrl;
      });
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (!w || !h || w < minDim || h < minDim) {
        throw new Error(`Immagine troppo piccola: usa almeno ${minDim}×${minDim} px.`);
      }
      if (w > maxDim || h > maxDim) {
        const ratio = Math.min(maxDim / w, maxDim / h);
        w = Math.max(1, Math.round(w * ratio));
        h = Math.max(1, Math.round(h * ratio));
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);

      const toBlobPromise = (mime, q) => new Promise((resolve) => canvas.toBlob(resolve, mime, q));
      let blob = await toBlobPromise('image/webp', quality);
      let ext = 'webp';
      if (!blob || blob.type !== 'image/webp') {
        blob = await toBlobPromise('image/jpeg', quality);
        ext = 'jpg';
      }
      if (!blob) throw new Error('Compressione immagine non riuscita.');
      return { blob, ext, width: w, height: h };
    } finally {
      URL.revokeObjectURL(bitmapUrl);
    }
  }

  async function uploadContestImageBlob(blob, ext) {
    let rand = '';
    try {
      const arr = new Uint8Array(8);
      crypto.getRandomValues(arr);
      rand = Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
    } catch {
      rand = Math.random().toString(36).slice(2, 12);
    }
    const objectPath = `contest/${Date.now()}_${rand}.${ext}`;
    const res = await fetchWithTimeout(`${SUPABASE_URL}/storage/v1/object/retroavia-media/${objectPath}`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': blob.type || 'image/webp',
        'x-upsert': 'false',
      },
      body: blob,
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.message || errData.error || 'Upload immagine non riuscito.');
    }
    return `${SAFE_STORAGE_PREFIX}${objectPath}`;
  }

  function getCategoryMeta(cat) {
    const isEn = currentLang === 'en';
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

  function getRoundLabel(roundNum, totalRounds, isEn) {
    const remaining = Math.max(0, totalRounds - roundNum);
    if (remaining === 0) return isEn ? 'Grand Final' : 'Gran Finale';
    if (remaining === 1) return isEn ? 'Semifinals' : 'Semifinali';
    if (remaining === 2) return isEn ? 'Quarterfinals' : 'Quarti di Finale';
    if (remaining === 3) return isEn ? 'Round of 16' : 'Ottavi';
    return `Round ${roundNum}`;
  }

  function getOrCreateVoterId() {
    const key = 'retroavia_voter_id_v1';
    const validRe = /^[a-zA-Z0-9_-]{8,64}$/;
    try {
      let id = localStorage.getItem(key);
      if (!id || !validRe.test(id)) {
        id = (crypto.randomUUID && crypto.randomUUID()) || `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(key, id);
      }
      return id;
    } catch {
      return `v_${Date.now().toString(36)}`;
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
    tournament: null,
    hall_of_fame: [],
    workbench: null,
    reels: [
      { title_it: 'Casio A158W Spider-Man Mod', title_en: 'Casio A158W Spider-Man Mod', tag_label: 'Casio Mod', cover_url: './assets/gallery/casio-f91w-spiderman-watch.webp', reel_url: 'https://www.instagram.com/retroavia_/reels/' },
      { title_it: 'GBA SP IPS Mega Charizard X', title_en: 'GBA SP IPS Mega Charizard X', tag_label: 'Game Boy', cover_url: './assets/gallery/gba-sp-mega-charizard-x.webp', reel_url: 'https://www.instagram.com/retroavia_/reels/' },
      { title_it: 'Box 3D Su Misura Multicolore', title_en: 'Custom Multicolor 3D Box', tag_label: 'Stampa 3D', cover_url: './assets/gallery/box-3d-spiderman.webp', reel_url: 'https://www.instagram.com/retroavia_/reels/' },
      { title_it: 'Casio F-91W The Legend of Zelda', title_en: 'Casio F-91W The Legend of Zelda', tag_label: 'Casio Mod', cover_url: './assets/gallery/casio-zelda.webp', reel_url: 'https://www.instagram.com/retroavia_/reels/' },
    ],
  };
  let isVotingBusy = false;
  let isTourneyVotingBusy = false;
  let activeTourneyTab = 'duels';
  let championConfettiTriggered = false;
  let pendingContestUpload = null;
  let countdownTimerId = null;
  let tdcLeaderboardCache = null;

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
    listEl.replaceChildren();

    opts.forEach((opt) => {
      const count = Number((p.counts && p.counts[opt.id]) || 0);
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      const voted = p.user_vote === opt.id;
      const imgUrl = safeImageUrl(opt.image_url);
      const labelText = (isEn ? opt.label_en : opt.label_it) || opt.label_it || opt.id;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `poll-option${imgUrl ? ' poll-option--media' : ''}${voted ? ' is-voted' : ''}`;
      btn.setAttribute('aria-pressed', String(voted));
      btn.disabled = isVotingBusy;

      const fill = document.createElement('span');
      fill.className = 'poll-bar-fill';
      fill.style.width = `${pct}%`;
      btn.appendChild(fill);

      const labelWrap = document.createElement('span');
      labelWrap.className = 'poll-label';

      if (imgUrl) {
        const thumbWrap = document.createElement('span');
        thumbWrap.className = 'poll-thumb-wrap';
        const img = document.createElement('img');
        img.src = imgUrl;
        img.alt = labelText;
        img.className = 'poll-thumb-img';
        img.loading = 'lazy';
        thumbWrap.appendChild(img);

        const zoomBtn = document.createElement('span');
        zoomBtn.className = 'poll-thumb-zoom';
        zoomBtn.setAttribute('role', 'button');
        zoomBtn.setAttribute('tabindex', '0');
        zoomBtn.setAttribute('aria-label', isEn ? `Zoom ${labelText}` : `Ingrandisci ${labelText}`);
        zoomBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><line x1="11" x2="11" y1="8" y2="14"/><line x1="8" x2="14" y1="11" y2="11"/></svg>';
        const triggerZoom = (ev) => {
          ev.stopPropagation();
          ev.preventDefault();
          openCustomLightbox({
            src: imgUrl,
            title: labelText,
            badge: isEn ? 'Poll Preview' : 'Anteprima Tema',
          });
        };
        zoomBtn.addEventListener('click', triggerZoom);
        zoomBtn.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') triggerZoom(ev);
        });
        thumbWrap.appendChild(zoomBtn);
        labelWrap.appendChild(thumbWrap);
      }

      if (voted) {
        const checkWrap = document.createElement('span');
        checkWrap.style.display = 'inline-flex';
        checkWrap.style.flexShrink = '0';
        checkWrap.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
        labelWrap.appendChild(checkWrap);
      }

      const textSpan = document.createElement('span');
      textSpan.className = 'poll-label-text';
      textSpan.textContent = labelText;
      labelWrap.appendChild(textSpan);

      const pctSpan = document.createElement('span');
      pctSpan.className = 'poll-pct';
      pctSpan.textContent = `${pct}% · ${count}`;

      btn.appendChild(labelWrap);
      btn.appendChild(pctSpan);
      btn.addEventListener('click', () => submitVote(opt.id));
      listEl.appendChild(btn);
    });

    if (totalEl) {
      totalEl.textContent = isEn ? `${total} real community votes` : `${total} voti reali community`;
    }
  }

  function renderBracketTreeHtml(t, isEn) {
    if (!t || !Array.isArray(t.matches) || !t.matches.length) {
      return `<p class="hub-desc">${isEn ? 'Bracket not yet generated.' : 'Tabellone non ancora generato.'}</p>`;
    }
    const totalRounds = Math.max(1, Number(t.total_rounds || 1));
    let colsHtml = '';
    for (let r = 1; r <= totalRounds; r++) {
      const roundMatches = t.matches.filter((m) => Number(m.round_number) === r);
      const rTitle = getRoundLabel(r, totalRounds, isEn);
      const matchesHtml = roundMatches
        .map((m) => {
          const a = m.entry_a;
          const b = m.entry_b;
          const slotHtml = (entry, scoreVal, isWinner, isByeSlot) => {
            if (!entry) {
              return `<div class="bracket-slot"><span class="bracket-slot-name" style="opacity:0.5;">${isByeSlot ? 'BYE' : (isEn ? 'TBD' : 'In attesa')}</span></div>`;
            }
            const img = safeImageUrl(entry.image_url);
            return `
              <div class="bracket-slot${isWinner ? ' is-winner' : ''}">
                <span class="bracket-slot-left">
                  ${img ? `<img src="${escapeHtml(img)}" alt="" loading="lazy" />` : ''}
                  <span class="bracket-slot-name">${escapeHtml(entry.theme_title)}</span>
                </span>
                <span class="bracket-slot-score">${scoreVal !== null && scoreVal !== undefined ? `${Number(scoreVal).toFixed(1)}` : (m.is_bye ? 'BYE' : '·')}</span>
              </div>
            `;
          };
          return `
            <div class="bracket-match">
              ${slotHtml(a, m.score_a, m.winner_id && a && m.winner_id === a.id, false)}
              ${slotHtml(b, m.score_b, m.winner_id && b && m.winner_id === b.id, m.is_bye)}
            </div>
          `;
        })
        .join('');

      colsHtml += `
        <div class="bracket-col">
          <div class="bracket-col-title">${escapeHtml(rTitle)}</div>
          <div class="bracket-col-matches">${matchesHtml}</div>
        </div>
      `;
    }

    const champ = t.champion;
    colsHtml += `
      <div class="bracket-col" style="min-width: 12rem;">
        <div class="bracket-col-title">${isEn ? 'RetroAvia Cup' : 'Coppa RetroAvia'}</div>
        <div class="bracket-col-matches">
          <div class="bracket-cup-node">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
            <strong style="font-size:0.84rem; color:#fff6df;">${champ ? escapeHtml(champ.theme_title) : (isEn ? 'To be crowned' : 'In attesa del Re')}</strong>
            ${champ ? `<span style="font-size:0.74rem; color:var(--accent);">${escapeHtml(champ.instagram || champ.nickname)}</span>` : ''}
          </div>
        </div>
      </div>
    `;
    return `<div class="bracket-tree">${colsHtml}</div>`;
  }

  function renderFighterCard(match, entry, side, communityWeight, showJuryLive, isEn) {
    if (!entry) return '';
    const imgUrl = safeImageUrl(entry.image_url);
    const cat = getCategoryMeta(entry.category);
    const voted = match.user_vote === entry.id;
    const score = side === 'a' ? match.score_a : match.score_b;
    const otherScore = side === 'a' ? match.score_b : match.score_a;
    const isLeading = score !== null && otherScore !== null && Number(score) > Number(otherScore);
    const authorText = entry.instagram ? `${entry.nickname} (${entry.instagram})` : entry.nickname;

    return `
      <div class="tourney-fighter${voted ? ' is-voted' : ''}${isLeading ? ' is-leading' : ''}">
        <div class="tourney-fighter-media" data-zoom-src="${escapeHtml(imgUrl)}" data-zoom-title="${escapeHtml(entry.theme_title)}" data-zoom-badge="${escapeHtml(cat.label)}">
          ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(entry.theme_title)}" loading="lazy" />` : ''}
          <span class="tourney-fighter-zoom">${isEn ? 'Zoom' : 'Ingrandisci'}</span>
        </div>
        <div class="tourney-fighter-top">
          <span class="tourney-cat-pill">${cat.svg}<span>${escapeHtml(cat.label)}</span></span>
          ${showJuryLive && entry.jury_score !== undefined ? `<span class="tourney-jury-pill">${isEn ? 'Lab Jury' : 'Giuria'}: ${Number(entry.jury_score).toFixed(1)}/10</span>` : ''}
        </div>
        <div class="tourney-fighter-name">${escapeHtml(entry.theme_title)}</div>
        <div class="tourney-fighter-author">${escapeHtml(authorText)}</div>
        <p class="tourney-fighter-desc">${escapeHtml(entry.idea_details)}</p>
        <button type="button" class="btn btn-secondary btn-sm tourney-vote-btn${voted ? ' is-voted' : ''}" data-match-id="${escapeHtml(match.id)}" data-entry-id="${escapeHtml(entry.id)}" ${isTourneyVotingBusy ? 'disabled' : ''}>
          ${voted ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
          <span>${voted ? (isEn ? 'Voted' : 'Votato') : (isEn ? 'Vote this build' : 'Vota questa idea')}</span>
        </button>
      </div>
    `;
  }

  function renderTournamentView(c, t, isEn) {
    const stepperEl = document.getElementById('tourneyStepper');
    const formulaEl = document.getElementById('tourneyFormulaPill');
    const votesEl = document.getElementById('tourneyVotesPill');
    const duelsGridEl = document.getElementById('tourneyDuelsGrid');
    const byeStripEl = document.getElementById('tourneyByeStrip');
    const bracketTreeEl = document.getElementById('tourneyBracketTree');
    const duelsPanel = document.getElementById('tourneyDuelsPanel');
    const bracketPanel = document.getElementById('tourneyBracketPanel');
    if (!t || !stepperEl || !duelsGridEl) return;

    const currentRound = Number(t.current_round || 1);
    const totalRounds = Math.max(1, Number(t.total_rounds || 1));
    const commW = Number(t.community_weight ?? 50);
    const juryW = 100 - commW;

    let stepHtml = '';
    for (let r = 1; r <= totalRounds; r++) {
      const cls = r < currentRound ? 'is-done' : r === currentRound ? 'is-current' : '';
      stepHtml += `<span class="tourney-step ${cls}">${escapeHtml(getRoundLabel(r, totalRounds, isEn))}</span>`;
    }
    stepHtml += `<span class="tourney-step">${isEn ? 'Cup' : 'Coppa'}</span>`;
    stepperEl.innerHTML = stepHtml;

    if (formulaEl) {
      formulaEl.textContent = isEn
        ? `${commW}% Community · ${juryW}% Lab Jury`
        : `${commW}% Community · ${juryW}% Giuria Lab`;
    }
    if (votesEl) {
      const tv = Number(t.total_votes || 0);
      votesEl.textContent = isEn ? `${tv} tournament votes` : `${tv} voti nel torneo`;
    }

    document.querySelectorAll('.tourney-tab').forEach((btn) => {
      const isAct = btn.getAttribute('data-tourney-tab') === activeTourneyTab;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    if (duelsPanel) duelsPanel.hidden = activeTourneyTab !== 'duels';
    if (bracketPanel) bracketPanel.hidden = activeTourneyTab !== 'bracket';

    const matches = Array.isArray(t.matches) ? t.matches : [];
    const roundMatches = matches.filter((m) => Number(m.round_number) === currentRound);
    const activeDuels = roundMatches.filter((m) => !m.is_bye && m.entry_a && m.entry_b);
    const byeMatches = roundMatches.filter((m) => m.is_bye && m.entry_a);

    duelsGridEl.innerHTML = activeDuels
      .map((m, idx) => {
        const pctA = Number(m.comm_pct_a ?? 50);
        const pctB = Number(m.comm_pct_b ?? 50);
        const scorePartA = m.score_a !== null && m.score_a !== undefined ? ` · ${isEn ? 'Score' : 'Tot'} ${Number(m.score_a).toFixed(1)}` : '';
        const scorePartB = m.score_b !== null && m.score_b !== undefined ? ` · ${isEn ? 'Score' : 'Tot'} ${Number(m.score_b).toFixed(1)}` : '';
        return `
          <article class="tourney-duel-card">
            <div class="tourney-duel-head">
              <span class="tourney-duel-title">${escapeHtml(getRoundLabel(currentRound, totalRounds, isEn))} · ${isEn ? 'Match' : 'Sfida'} ${idx + 1}</span>
              <div class="tourney-duel-actions">
                <span class="eco-pill">${Number(m.votes_a || 0) + Number(m.votes_b || 0)} ${isEn ? 'votes' : 'voti'}</span>
                <button type="button" class="btn btn-secondary btn-sm tourney-story-btn" data-match-id="${escapeHtml(m.id)}">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="20" x="6" y="2" rx="2"/><path d="M12 18h.01"/></svg>
                  <span>${escapeHtml(I18N[currentLang].storyBtnCta)}</span>
                </button>
              </div>
            </div>
            <div class="tourney-contenders">
              ${renderFighterCard(m, m.entry_a, 'a', commW, Boolean(t.show_jury_live), isEn)}
              <div class="tourney-vs-wrap"><span class="tourney-vs-badge">VS</span></div>
              ${renderFighterCard(m, m.entry_b, 'b', commW, Boolean(t.show_jury_live), isEn)}
            </div>
            <div class="tourney-tug-wrap">
              <div class="tourney-tug-bar" aria-hidden="true">
                <div class="tourney-tug-a" style="width:${pctA}%"></div>
                <div class="tourney-tug-b" style="width:${pctB}%"></div>
              </div>
              <div class="tourney-tug-meta">
                <span>${escapeHtml(m.entry_a.theme_title)}: ${pctA}% (${m.votes_a})${scorePartA}</span>
                <span>${escapeHtml(m.entry_b.theme_title)}: ${pctB}% (${m.votes_b})${scorePartB}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    duelsGridEl.querySelectorAll('.tourney-story-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const mid = btn.getAttribute('data-match-id');
        const m = activeDuels.find((x) => x.id === mid);
        if (!m || !window.RetroAviaStoryCard) return;
        btn.disabled = true;
        try {
          const cdEl = document.getElementById('tourneyCountdownPill');
          await window.RetroAviaStoryCard.downloadMatchStory({
            roundLabel: getRoundLabel(currentRound, totalRounds, isEn),
            title: `${m.entry_a?.theme_title || ''} vs ${m.entry_b?.theme_title || ''}`,
            entryA: m.entry_a,
            entryB: m.entry_b,
            commPctA: m.comm_pct_a,
            commPctB: m.comm_pct_b,
            votesA: m.votes_a,
            votesB: m.votes_b,
            scoreA: m.score_a,
            scoreB: m.score_b,
            communityWeight: commW,
            countdownText: cdEl && !cdEl.hidden ? cdEl.textContent : '',
          });
          showToast(I18N[currentLang].storySavedToast);
        } finally {
          btn.disabled = false;
        }
      });
    });

    duelsGridEl.querySelectorAll('.tourney-vote-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const matchId = btn.getAttribute('data-match-id');
        const entryId = btn.getAttribute('data-entry-id');
        if (matchId && entryId) submitTournamentVote(matchId, entryId);
      });
    });

    duelsGridEl.querySelectorAll('.tourney-fighter-media[data-zoom-src]').forEach((box) => {
      box.addEventListener('click', () => {
        openCustomLightbox({
          src: box.getAttribute('data-zoom-src'),
          title: box.getAttribute('data-zoom-title'),
          badge: box.getAttribute('data-zoom-badge'),
        });
      });
    });

    if (byeStripEl) {
      if (byeMatches.length > 0) {
        byeStripEl.hidden = false;
        byeStripEl.innerHTML = `
          <span class="tourney-bye-title">${isEn ? 'Top seeds advancing directly to the next round (BYE):' : 'Teste di serie già qualificate al turno successivo (BYE):'}</span>
          <div class="tourney-bye-pills">
            ${byeMatches
              .map((m) => {
                const img = safeImageUrl(m.entry_a.image_url);
                return `<span class="tourney-bye-chip">${img ? `<img src="${escapeHtml(img)}" alt="" />` : ''}<span>${escapeHtml(m.entry_a.theme_title)}</span></span>`;
              })
              .join('')}
          </div>
        `;
      } else {
        byeStripEl.hidden = true;
        byeStripEl.replaceChildren();
      }
    }

    if (bracketTreeEl) {
      bracketTreeEl.innerHTML = renderBracketTreeHtml(t, isEn);
    }
  }

  function renderChampionView(t, isEn) {
    const pedestalEl = document.getElementById('championPedestal');
    const runnerEl = document.getElementById('runnerUpCard');
    const champBracketEl = document.getElementById('championBracketTree');
    if (!t || !t.champion || !pedestalEl) return;

    const champ = t.champion;
    const cat = getCategoryMeta(champ.category);
    const imgUrl = safeImageUrl(champ.image_url);
    const authorText = champ.instagram ? `${champ.nickname} (${champ.instagram})` : champ.nickname;

    const matches = Array.isArray(t.matches) ? t.matches : [];
    const finalMatch = matches.find((m) => Number(m.round_number) === Number(t.total_rounds) && !m.is_bye);
    let finalScore = null;
    let finalCommPct = null;
    if (finalMatch) {
      const isA = finalMatch.entry_a_id === champ.id;
      finalScore = isA ? finalMatch.score_a : finalMatch.score_b;
      finalCommPct = isA ? finalMatch.comm_pct_a : finalMatch.comm_pct_b;
    }

    pedestalEl.innerHTML = `
      ${imgUrl ? `
        <div class="champion-media" id="championZoomBox" title="${isEn ? 'Inspect winning artwork' : 'Ingrandisci opera vincitrice'}">
          <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(champ.theme_title)}" />
          <span class="tourney-fighter-zoom">${isEn ? 'HD Preview' : 'Vedi HD'}</span>
        </div>
      ` : ''}
      <span class="tourney-cat-pill">${cat.svg}<span>${escapeHtml(cat.label)}</span></span>
      <h4 class="champion-title">${escapeHtml(champ.theme_title)}</h4>
      <div class="champion-author">${isEn ? 'Created by' : 'Ideato da'} ${escapeHtml(authorText)}</div>
      <p class="champion-desc">${escapeHtml(champ.idea_details)}</p>
      <div class="champion-scores">
        ${finalCommPct !== null ? `<span class="eco-pill">${isEn ? 'Community Final' : 'Voti Finale'}: ${finalCommPct}%</span>` : ''}
        ${champ.jury_score !== undefined ? `<span class="eco-pill">${isEn ? 'Lab Jury' : 'Giuria Lab'}: ${Number(champ.jury_score).toFixed(1)}/10</span>` : ''}
        ${finalScore !== null ? `<span class="eco-pill">${isEn ? 'Final Score' : 'Punteggio Finale'}: ${Number(finalScore).toFixed(1)}/100</span>` : ''}
      </div>
    `;

    document.getElementById('championZoomBox')?.addEventListener('click', () => {
      openCustomLightbox({
        src: imgUrl,
        title: champ.theme_title,
        badge: isEn ? 'RetroAvia Cup Champion' : 'Campione RetroAvia Cup',
      });
    });

    if (runnerEl) {
      if (t.runner_up) {
        const ru = t.runner_up;
        const ruImg = safeImageUrl(ru.image_url);
        const ruAuthor = ru.instagram ? `${ru.nickname} (${ru.instagram})` : ru.nickname;
        runnerEl.hidden = false;
        runnerEl.innerHTML = `
          <div class="runnerup-left">
            ${ruImg ? `<img src="${escapeHtml(ruImg)}" alt="${escapeHtml(ru.theme_title)}" class="runnerup-thumb" />` : ''}
            <div>
              <span class="eco-pill" style="margin-bottom:0.3rem;">${escapeHtml(I18N[currentLang].runnerUpBadge)}</span>
              <div style="font-weight:800; font-size:0.95rem;">${escapeHtml(ru.theme_title)}</div>
              <div style="font-size:0.78rem; color:var(--ink-muted);">${escapeHtml(ruAuthor)}</div>
            </div>
          </div>
          ${ru.jury_score !== undefined ? `<span class="eco-pill">${isEn ? 'Lab Jury' : 'Giuria'}: ${Number(ru.jury_score).toFixed(1)}/10</span>` : ''}
        `;
      } else {
        runnerEl.hidden = true;
      }
    }

    if (champBracketEl) {
      champBracketEl.innerHTML = renderBracketTreeHtml(t, isEn);
    }
  }

  function renderContest() {
    const card = document.getElementById('contestCard');
    if (!card) return;
    const c = hubState.contest;
    const status = c ? (c.status || (c.is_active ? 'submissions' : 'hidden')) : 'hidden';
    const beacon = document.getElementById('hubTournamentBeacon');
    const dockDot = document.getElementById('dockTournamentDot');
    if (beacon) beacon.hidden = status !== 'tournament';
    if (dockDot) dockDot.hidden = status !== 'tournament';

    if (!c || status === 'hidden') {
      card.setAttribute('hidden', '');
      return;
    }
    card.removeAttribute('hidden');
    const isEn = currentLang === 'en';
    const titleEl = document.getElementById('contestTitleEl');
    const descEl = document.getElementById('contestDescEl');
    const recEl = document.getElementById('contestRecognitionEl');
    const deadlineEl = document.getElementById('contestDeadlineEl');
    const catPill = document.getElementById('contestCategoryPill');
    const countBadge = document.getElementById('contestEntriesBadge');

    if (titleEl) titleEl.textContent = (isEn ? c.title_en : c.title_it) || c.title_it;
    if (descEl) descEl.textContent = (isEn ? c.description_en : c.description_it) || c.description_it;
    if (recEl) recEl.textContent = (isEn ? c.recognition_en : c.recognition_it) || c.recognition_it;
    if (catPill) {
      const cat = getCategoryMeta(c.category || 'casio');
      catPill.hidden = false;
      catPill.innerHTML = `${cat.svg}<span>${escapeHtml(cat.label)}</span>`;
    }

    if (deadlineEl) {
      if (status === 'tournament' && hubState.tournament) {
        const rName = getRoundLabel(hubState.tournament.current_round, hubState.tournament.total_rounds, isEn);
        deadlineEl.textContent = isEn ? `Live Tournament · ${rName}` : `Torneo Live · ${rName}`;
      } else if (status === 'completed') {
        deadlineEl.textContent = isEn ? 'Edition Completed · Winner Crowned' : 'Edizione Conclusa · Campione Eletto';
      } else {
        const rawDeadline = String(c.deadline_text || '').trim();
        const deadlineEn = String(c.deadline_text_en || '').trim();
        if (isEn) {
          deadlineEl.textContent =
            deadlineEn ||
            (!rawDeadline || /^edizione aperta/i.test(rawDeadline)
              ? I18N.en.contestDeadlineDefault
              : rawDeadline);
        } else {
          deadlineEl.textContent = rawDeadline || I18N.it.contestDeadlineDefault;
        }
      }
    }
    if (countBadge) {
      const n = Number(c.entries_count || 0);
      if (status === 'tournament' && hubState.tournament) {
        const tv = Number(hubState.tournament.total_votes || 0);
        countBadge.textContent = isEn ? `${tv} duel votes` : `${tv} voti torneo`;
      } else {
        countBadge.textContent = isEn ? `${n} ideas submitted` : `${n} idee inviate`;
      }
    }

    const subView = document.getElementById('contestSubmissionsView');
    const tourneyView = document.getElementById('contestTournamentView');
    const champView = document.getElementById('contestChampionView');

    if (subView) subView.hidden = status !== 'submissions';
    if (tourneyView) tourneyView.hidden = status !== 'tournament';
    if (champView) champView.hidden = status !== 'completed';

    if (status === 'tournament' && hubState.tournament) {
      renderTournamentView(c, hubState.tournament, isEn);
      startTourneyCountdown(c.round_ends_at || hubState.tournament.round_ends_at, isEn);
    } else {
      startTourneyCountdown(null, isEn);
      if (status === 'completed' && hubState.tournament) {
        renderChampionView(hubState.tournament, isEn);
      }
    }
  }

  function startTourneyCountdown(isoEnd, isEn) {
    if (countdownTimerId) {
      clearInterval(countdownTimerId);
      countdownTimerId = null;
    }
    const pill = document.getElementById('tourneyCountdownPill');
    if (!pill) return;
    if (!isoEnd) {
      pill.hidden = true;
      return;
    }
    const targetMs = new Date(isoEnd).getTime();
    if (!Number.isFinite(targetMs)) {
      pill.hidden = true;
      return;
    }
    const tick = () => {
      const diff = targetMs - Date.now();
      pill.hidden = false;
      if (diff <= 0) {
        pill.textContent = isEn ? 'Round closing shortly' : 'Chiusura round imminente';
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      const d = Math.floor(totalSec / 86400);
      const h = Math.floor((totalSec % 86400) / 3600);
      const m = Math.floor((totalSec % 3600) / 60);
      const s = totalSec % 60;
      const parts = d > 0 ? `${d}g ${h}h ${m}m` : `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
      pill.textContent = isEn ? `Closes in ${parts}` : `Chiude tra ${parts}`;
    };
    tick();
    countdownTimerId = setInterval(tick, 1000);
  }

  function renderWorkbench() {
    const card = document.getElementById('workbenchCard');
    if (!card) return;
    const wb = hubState.workbench;
    if (!wb || wb.is_active === false) {
      card.hidden = true;
      return;
    }
    const isEn = currentLang === 'en';
    const cat = getCategoryMeta(wb.category || 'casio');
    const title = (isEn ? wb.title_en : wb.title_it) || wb.title_it;
    const note = (isEn ? wb.status_note_en : wb.status_note_it) || wb.status_note_it;
    const eta = (isEn ? wb.eta_text_en : wb.eta_text_it) || wb.eta_text_it;
    const pct = Math.min(100, Math.max(0, Number(wb.progress_pct ?? 70)));
    const imgUrl = safeImageUrl(wb.image_url);

    card.hidden = false;
    card.innerHTML = `
      ${imgUrl ? `
        <div class="workbench-media" id="workbenchZoomBox" title="${isEn ? 'Zoom WIP photo' : 'Ingrandisci foto lavori'}">
          <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(title)}" loading="lazy" />
        </div>
      ` : ''}
      <div class="workbench-body">
        <div class="workbench-top">
          <div class="tourney-duel-actions">
            <span class="hub-live-beacon"><span class="hub-live-dot" aria-hidden="true"></span><span>${escapeHtml(I18N[currentLang].wbLivePill)}</span></span>
            <span class="tourney-cat-pill">${cat.svg}<span>${escapeHtml(cat.label)}</span></span>
          </div>
          <span class="eco-pill">${escapeHtml(eta)}</span>
        </div>
        <h3 class="workbench-title">${escapeHtml(title)}</h3>
        <p class="workbench-desc">${escapeHtml(note)}</p>
        <div class="workbench-progress-row">
          <div class="workbench-progress-bar" aria-hidden="true"><div class="workbench-progress-fill" style="width:${pct}%"></div></div>
          <span class="workbench-pct">${pct}%</span>
        </div>
      </div>
    `;
    document.getElementById('workbenchZoomBox')?.addEventListener('click', () => {
      openCustomLightbox({ src: imgUrl, title, badge: I18N[currentLang].wbLivePill });
    });
  }

  function renderHallOfFame() {
    const sec = document.getElementById('hofSection');
    const grid = document.getElementById('hofGrid');
    const countPill = document.getElementById('hofCountPill');
    if (!sec || !grid) return;
    const list = Array.isArray(hubState.hall_of_fame) ? hubState.hall_of_fame : [];
    if (!list.length) {
      sec.hidden = true;
      return;
    }
    sec.hidden = false;
    const isEn = currentLang === 'en';
    if (countPill) {
      countPill.textContent = isEn ? `${list.length} editions` : `${list.length} ${list.length === 1 ? 'edizione' : 'edizioni'}`;
    }
    grid.innerHTML = list
      .map((h) => {
        const cat = getCategoryMeta(h.category || 'casio');
        const cImg = safeImageUrl(h.concept_image_url);
        const rImg = safeImageUrl(h.real_prototype_image_url);
        const author = h.instagram ? `${h.nickname} (${h.instagram})` : h.nickname;
        return `
          <article class="hof-card">
            <div class="hof-card-head">
              <span class="eco-pill">${escapeHtml(h.edition_label)}</span>
              <span class="tourney-cat-pill">${cat.svg}<span>${escapeHtml(cat.label)}</span></span>
            </div>
            <div class="hof-photos">
              ${cImg ? `
                <div class="hof-photo-box" data-zoom-src="${escapeHtml(cImg)}" data-zoom-title="${escapeHtml(h.theme_title)}" data-zoom-badge="${escapeHtml(h.edition_label)}">
                  <img src="${escapeHtml(cImg)}" alt="${escapeHtml(h.theme_title)}" loading="lazy" />
                  <span class="hof-photo-tag">${rImg ? (isEn ? 'Concept' : 'Concept') : 'RetroAvia Cup'}</span>
                </div>
              ` : ''}
              ${rImg ? `
                <div class="hof-photo-box" data-zoom-src="${escapeHtml(rImg)}" data-zoom-title="${escapeHtml(h.theme_title)} — Prototipo Reale" data-zoom-badge="${escapeHtml(h.edition_label)}">
                  <img src="${escapeHtml(rImg)}" alt="${escapeHtml(h.theme_title)} real" loading="lazy" />
                  <span class="hof-photo-tag">${isEn ? 'Real Build' : 'Prototipo Reale'}</span>
                </div>
              ` : ''}
            </div>
            <div style="font-weight:800; font-size:0.98rem;">${escapeHtml(h.theme_title)}</div>
            <div style="font-size:0.78rem; color:var(--accent); font-weight:600;">${isEn ? 'By' : 'Ideato da'} ${escapeHtml(author)}</div>
            <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
              ${h.final_score !== null && h.final_score !== undefined ? `<span class="eco-pill">${isEn ? 'Score' : 'Totale'}: ${Number(h.final_score).toFixed(1)}/100</span>` : ''}
              ${h.community_pct !== null && h.community_pct !== undefined ? `<span class="eco-pill">Community: ${Number(h.community_pct).toFixed(0)}%</span>` : ''}
              ${h.jury_score !== null && h.jury_score !== undefined ? `<span class="eco-pill">${isEn ? 'Jury' : 'Giuria'}: ${Number(h.jury_score).toFixed(1)}/10</span>` : ''}
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.hof-photo-box[data-zoom-src]').forEach((box) => {
      box.addEventListener('click', () => {
        openCustomLightbox({
          src: box.getAttribute('data-zoom-src'),
          title: box.getAttribute('data-zoom-title'),
          badge: box.getAttribute('data-zoom-badge'),
        });
      });
    });
  }

  function renderReelsStrip() {
    const strip = document.getElementById('reelsStrip');
    const sec = document.getElementById('reelsStripSection');
    if (!strip || !sec) return;
    const list = Array.isArray(hubState.reels) ? hubState.reels : [];
    if (!list.length) {
      sec.hidden = true;
      return;
    }
    sec.hidden = false;
    const isEn = currentLang === 'en';
    strip.innerHTML = list
      .map((r) => {
        const img = safeImageUrl(r.cover_url, true);
        const href = safeReelUrl(r.reel_url);
        const title = (isEn ? r.title_en : r.title_it) || r.title_it;
        return `
          <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="reel-card">
            ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(title)}" class="reel-cover" loading="lazy" />` : ''}
            <span class="reel-play-badge" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </span>
            <div class="reel-overlay">
              <span class="reel-tag">${escapeHtml(r.tag_label || 'RetroAvia')}</span>
              <span class="reel-title">${escapeHtml(title)}</span>
            </div>
          </a>
        `;
      })
      .join('');
  }

  function renderTdcLeaderboard() {
    const strip = document.getElementById('tdcLeaderboardStrip');
    if (!strip) return;
    const isEn = currentLang === 'en';
    const entries = tdcLeaderboardCache?.entries || [];
    if (!entries.length) {
      strip.innerHTML = `
        <div class="tdc-lb-head"><span>${escapeHtml(I18N[currentLang].lbTitle)}</span><span>${tdcLeaderboardCache?.offline ? 'ARENA' : 'LIVE'}</span></div>
        <div style="font-size:0.74rem; color:var(--ink-muted);">${escapeHtml(I18N[currentLang].lbEmpty)}</div>
      `;
      return;
    }
    strip.innerHTML = `
      <div class="tdc-lb-head"><span>${escapeHtml(tdcLeaderboardCache.label || I18N[currentLang].lbTitle)}</span><span>TOP 3</span></div>
      <div class="tdc-lb-list">
        ${entries.slice(0, 3).map((e, i) => `
          <div class="tdc-lb-row">
            <span class="tdc-lb-left">
              <span class="tdc-lb-rank">#${i + 1}</span>
              <span class="tdc-lb-name">${escapeHtml(e.name || 'Explorer')}</span>
            </span>
            <span class="tdc-lb-time">${Number(e.time || 0).toFixed(1)}s</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  async function loadDarkChroniclesTop3() {
    renderTdcLeaderboard();
    try {
      const res = await fetchWithTimeout('https://thedarkchronicles.vercel.app/api/leaderboard?level=1', {}, 8000);
      if (res.status >= 500) {
        tdcLeaderboardCache = { offline: true, entries: [] };
        renderTdcLeaderboard();
        return;
      }
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.entries) && data.entries.length > 0) {
          tdcLeaderboardCache = { label: data.weekLabel || '', entries: data.entries };
          renderTdcLeaderboard();
          return;
        }
      }
      const hallRes = await fetchWithTimeout('https://thedarkchronicles.vercel.app/api/leaderboard?hall=1', {}, 8000);
      if (hallRes.ok) {
        const hData = await hallRes.json();
        const latest = Array.isArray(hData.weeks) ? hData.weeks[0] : null;
        if (latest && Array.isArray(latest.champions) && latest.champions.length > 0) {
          tdcLeaderboardCache = { label: latest.weekStart || '', entries: latest.champions };
          renderTdcLeaderboard();
        }
      }
    } catch {
      tdcLeaderboardCache = { offline: true, entries: [] };
      renderTdcLeaderboard();
    }
  }

  const HUB_CACHE_KEY = 'retroavia_hub_cache_v1';
  const HUB_CACHE_TTL_MS = 5 * 60 * 1000;

  function applyHubPayload(data) {
    if (!data || typeof data !== 'object') return;
    if (data.poll) hubState.poll = data.poll;
    hubState.contest = data.contest || null;
    hubState.tournament = data.tournament || null;
    if (Array.isArray(data.hall_of_fame)) hubState.hall_of_fame = data.hall_of_fame;
    if (data.workbench) hubState.workbench = data.workbench;
    if (Array.isArray(data.reels) && data.reels.length) hubState.reels = data.reels;
    renderWorkbench();
    renderPoll();
    renderContest();
    renderHallOfFame();
    renderReelsStrip();
  }

  async function loadHubState() {
    try {
      const rawCache = sessionStorage.getItem(HUB_CACHE_KEY);
      if (rawCache) {
        const parsed = JSON.parse(rawCache);
        if (
          parsed &&
          parsed.voterId === voterId &&
          Date.now() - Number(parsed.ts || 0) < HUB_CACHE_TTL_MS &&
          parsed.data
        ) {
          applyHubPayload(parsed.data);
        }
      }
    } catch {
      /* ignore corrupt or blocked sessionStorage */
    }

    try {
      const data = await rpcCall('retroavia_get_state', { p_voter_id: voterId });
      applyHubPayload(data);
      try {
        sessionStorage.setItem(
          HUB_CACHE_KEY,
          JSON.stringify({ ts: Date.now(), voterId, data }),
        );
      } catch {
        /* ignore quota errors */
      }
    } catch {
      /* keep cached or graceful defaults when offline */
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
      const data = await rpcCall('retroavia_poll_vote', {
        p_poll_id: hubState.poll.id,
        p_voter_id: voterId,
        p_option_id: optionId,
      });
      if (data.poll) {
        hubState.poll = data.poll;
        try { sessionStorage.removeItem(HUB_CACHE_KEY); } catch {}
        unlockPassport('hub');
        track('poll_vote', undefined, { option: String(optionId).slice(0, 40) });
        showToast(I18N[currentLang].pollVotedToast);
      }
    } catch (err) {
      showToast(err.message || (currentLang === 'en' ? 'Vote error, please try again.' : 'Errore durante il voto, riprova.'));
    } finally {
      isVotingBusy = false;
      renderPoll();
    }
  }

  async function submitTournamentVote(matchId, entryId) {
    if (isTourneyVotingBusy) return;
    isTourneyVotingBusy = true;
    renderContest();
    try {
      const data = await rpcCall('retroavia_tournament_vote', {
        p_match_id: matchId,
        p_voter_id: voterId,
        p_entry_id: entryId,
      });
      if (data.contest) hubState.contest = data.contest;
      if (data.tournament) hubState.tournament = data.tournament;
      try { sessionStorage.removeItem(HUB_CACHE_KEY); } catch {}
      unlockPassport('hub');
      track('tournament_vote');
      showToast(I18N[currentLang].tourneyVotedToast);
    } catch (err) {
      showToast(err.message || 'Errore voto');
    } finally {
      isTourneyVotingBusy = false;
      renderContest();
    }
  }

  // Contest Image Upload Dropzone
  const uploadZone = document.getElementById('contestUploadZone');
  const uploadInput = document.getElementById('contestImageInput');
  const uploadEmpty = document.getElementById('contestUploadEmpty');
  const uploadPreview = document.getElementById('contestUploadPreview');
  const previewImg = document.getElementById('contestPreviewImg');
  const uploadName = document.getElementById('contestUploadName');
  const uploadMeta = document.getElementById('contestUploadMeta');

  function clearPendingUpload() {
    if (pendingContestUpload?.previewUrl) {
      URL.revokeObjectURL(pendingContestUpload.previewUrl);
    }
    pendingContestUpload = null;
    if (uploadInput) uploadInput.value = '';
    if (previewImg) previewImg.src = '';
    if (uploadPreview) uploadPreview.hidden = true;
    if (uploadEmpty) uploadEmpty.hidden = false;
  }

  async function handleSelectedContestFile(file) {
    if (!file) return;
    const feedback = document.getElementById('contestFeedback');
    if (feedback) { feedback.textContent = ''; feedback.classList.remove('is-error'); }
    try {
      const { blob, ext, width, height } = await compressImageToBlob(file, 1200, 0.84);
      if (pendingContestUpload?.previewUrl) URL.revokeObjectURL(pendingContestUpload.previewUrl);
      const previewUrl = URL.createObjectURL(blob);
      const kb = Math.max(1, Math.round(blob.size / 1024));
      pendingContestUpload = { blob, ext, previewUrl };
      if (previewImg) previewImg.src = previewUrl;
      if (uploadName) uploadName.textContent = file.name || 'artwork.' + ext;
      if (uploadMeta) uploadMeta.textContent = `${width}×${height}px · ${kb} KB (${ext.toUpperCase()})`;
      if (uploadEmpty) uploadEmpty.hidden = true;
      if (uploadPreview) uploadPreview.hidden = false;
    } catch (err) {
      clearPendingUpload();
      if (feedback) {
        feedback.textContent = err.message || 'File non valido.';
        feedback.classList.add('is-error');
      }
    }
  }

  if (uploadZone && uploadInput) {
    uploadZone.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      uploadInput.click();
    });
    uploadZone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        uploadInput.click();
      }
    });
    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('is-dragover');
    });
    uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('is-dragover'));
    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('is-dragover');
      const file = e.dataTransfer?.files?.[0];
      if (file) handleSelectedContestFile(file);
    });
    uploadInput.addEventListener('change', () => {
      const file = uploadInput.files?.[0];
      if (file) handleSelectedContestFile(file);
    });
  }

  document.getElementById('contestChangeImgBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    uploadInput?.click();
  });
  document.getElementById('contestRemoveImgBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    clearPendingUpload();
  });

  document.getElementById('contestForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('contestSubmitBtn');
    const feedback = document.getElementById('contestFeedback');
    const nickname = document.getElementById('contestNickname')?.value.trim() || '';
    const instagram = document.getElementById('contestInstagram')?.value.trim() || '';
    const email = document.getElementById('contestEmail')?.value.trim() || '';
    const themeTitle = document.getElementById('contestThemeTitle')?.value.trim() || '';
    const category = hubState.contest?.category || 'casio';
    const ideaDetails = document.getElementById('contestIdea')?.value.trim() || '';

    if (!nickname || !themeTitle || !ideaDetails) return;
    const hpVal = document.getElementById('contestWebsiteHp')?.value || '';
    if (hpVal.trim().length > 0 || Date.now() - contestFormBootTs < 2500) {
      if (feedback) {
        feedback.textContent = I18N[currentLang].contestSentToast;
        feedback.classList.remove('is-error');
      }
      e.target.reset();
      clearPendingUpload();
      return;
    }

    try {
      const lastTs = Number(localStorage.getItem(CONTEST_LAST_SUBMIT_KEY) || 0);
      if (lastTs && Date.now() - lastTs < CONTEST_COOLDOWN_MS) {
        if (feedback) {
          feedback.textContent = I18N[currentLang].contestCooldown;
          feedback.classList.add('is-error');
        }
        return;
      }
    } catch {
      /* ignore storage access errors */
    }

    const hasUrlOrHtml = /(https?:\/\/|www\.|<script|<\/|\bjavascript:)/i;
    const validEmail = !email || /^[^\s@<>]{1,64}@[^\s@<>]{1,120}\.[^\s@<>]{2,20}$/.test(email);
    const cleanIg = instagram ? (instagram.startsWith('@') ? instagram : `@${instagram}`) : '';
    const validIg = !cleanIg || /^@[a-zA-Z0-9._]{1,30}$/.test(cleanIg);
    if (
      nickname.length < 2 ||
      themeTitle.length < 3 ||
      ideaDetails.length < 8 ||
      hasUrlOrHtml.test(nickname) ||
      hasUrlOrHtml.test(themeTitle) ||
      hasUrlOrHtml.test(ideaDetails) ||
      !validEmail ||
      !validIg
    ) {
      if (feedback) {
        feedback.textContent = I18N[currentLang].contestInvalidFields;
        feedback.classList.add('is-error');
      }
      return;
    }

    const ruleOk = document.getElementById('contestRuleCheck')?.checked;
    const privacyOk = document.getElementById('contestPrivacyCheck')?.checked;
    if (!ruleOk || !privacyOk) {
      if (feedback) {
        feedback.textContent = I18N[currentLang].contestNeedConsent;
        feedback.classList.add('is-error');
      }
      return;
    }
    if (!pendingContestUpload?.blob) {
      if (feedback) {
        feedback.textContent = I18N[currentLang].contestNeedImg;
        feedback.classList.add('is-error');
      }
      uploadZone?.focus();
      return;
    }

    if (btn) btn.disabled = true;
    if (feedback) {
      feedback.textContent = I18N[currentLang].contestUploading;
      feedback.classList.remove('is-error');
    }

    try {
      const imageUrl = await uploadContestImageBlob(pendingContestUpload.blob, pendingContestUpload.ext);
      const data = await rpcCall('retroavia_contest_submit', {
        p_nickname: nickname,
        p_instagram: cleanIg,
        p_email: email,
        p_theme_title: themeTitle,
        p_idea_details: ideaDetails,
        p_category: category,
        p_image_url: imageUrl,
        p_honeypot: hpVal,
      });
      try { localStorage.setItem(CONTEST_LAST_SUBMIT_KEY, String(Date.now())); } catch {}
      if (hubState.contest) hubState.contest.entries_count = data.entries_count;
      clearPendingUpload();
      e.target.reset();
      renderContest();
      unlockPassport('hub');
      track('contest_submit', undefined, { category: String(category || '').slice(0, 20) });
      if (feedback) feedback.textContent = I18N[currentLang].contestSentToast;
      showToast(I18N[currentLang].contestSentToast);
    } catch (err) {
      if (feedback) {
        feedback.textContent = err.message || 'Connessione non riuscita, riprova tra poco.';
        feedback.classList.add('is-error');
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  // Tournament Tabs, Share & Champion Controls
  document.querySelectorAll('.tourney-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTourneyTab = btn.getAttribute('data-tourney-tab') || 'duels';
      renderContest();
    });
  });

  async function shareHubAnchor(toastText) {
    const shareUrl = `${window.location.origin}${window.location.pathname}#contestCard`;
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: shareUrl });
        return;
      } catch {
        /* fallback to clipboard */
      }
    }
    if (await copyText(shareUrl)) {
      showToast(toastText);
    }
  }

  document.getElementById('tourneyShareBtn')?.addEventListener('click', () => {
    shareHubAnchor(I18N[currentLang].tourneyShareToast);
  });
  document.getElementById('championShareBtn')?.addEventListener('click', () => {
    shareHubAnchor(I18N[currentLang].champShareToast);
  });
  document.getElementById('championStoryBtn')?.addEventListener('click', async () => {
    const t = hubState.tournament;
    if (!t || !t.champion || !window.RetroAviaStoryCard) return;
    const btn = document.getElementById('championStoryBtn');
    if (btn) btn.disabled = true;
    try {
      const matches = Array.isArray(t.matches) ? t.matches : [];
      const finalMatch = matches.find((m) => Number(m.round_number) === Number(t.total_rounds) && !m.is_bye);
      let finalScore = null;
      let commPct = null;
      if (finalMatch) {
        const isA = finalMatch.entry_a_id === t.champion.id;
        finalScore = isA ? finalMatch.score_a : finalMatch.score_b;
        commPct = isA ? finalMatch.comm_pct_a : finalMatch.comm_pct_b;
      }
      await window.RetroAviaStoryCard.downloadChampionStory({
        editionLabel: hubState.contest?.deadline_text || '',
        champion: t.champion,
        runnerUp: t.runner_up,
        finalScore,
        commPct,
        juryScore: t.champion.jury_score,
      });
      showToast(I18N[currentLang].storySavedToast);
    } finally {
      if (btn) btn.disabled = false;
    }
  });
  document.getElementById('championConfettiBtn')?.addEventListener('click', () => {
    launchConfetti();
  });
  document.getElementById('championBracketToggleBtn')?.addEventListener('click', () => {
    const wrap = document.getElementById('championBracketWrap');
    const btn = document.getElementById('championBracketToggleBtn');
    if (!wrap || !btn) return;
    const willShow = wrap.hidden;
    wrap.hidden = !willShow;
    btn.setAttribute('aria-expanded', String(willShow));
    const span = btn.querySelector('span');
    if (span) {
      span.textContent = willShow ? I18N[currentLang].champHideBracket : I18N[currentLang].champReviewBracket;
    }
  });

  const champViewEl = document.getElementById('contestChampionView');
  if (champViewEl && 'IntersectionObserver' in window) {
    const champObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !championConfettiTriggered && hubState.contest?.status === 'completed') {
          championConfettiTriggered = true;
          launchConfetti();
        }
      });
    }, { threshold: 0.35 });
    champObs.observe(champViewEl);
  }

  // Live character counter on Contest idea textarea
  const contestIdeaEl = document.getElementById('contestIdea');
  const contestIdeaCountEl = document.getElementById('contestIdeaCount');
  const updateIdeaCount = () => {
    if (!contestIdeaEl || !contestIdeaCountEl) return;
    contestIdeaCountEl.textContent = `${contestIdeaEl.value.length} / 1500`;
  };
  contestIdeaEl?.addEventListener('input', updateIdeaCount);
  document.getElementById('contestForm')?.addEventListener('reset', () => {
    setTimeout(updateIdeaCount, 0);
  });

  // Collapsible Contest Form on Desktop + Mobile + Sticky Bottom Mobile Dock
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
  renderWorkbench();
  renderPoll();
  renderReelsStrip();
  loadHubState();
  loadDarkChroniclesTop3();

  // Lightbox deep-link support (?item=<slug-or-index>#gallery)
  try {
    const params = new URLSearchParams(window.location.search);
    const rawItem = params.get('item');
    if (rawItem) {
      const idx = GALLERY_DATA.findIndex((g) => g.slug === rawItem);
      const numericIdx = /^\d+$/.test(rawItem) ? Number(rawItem) : -1;
      const targetIdx = idx >= 0 ? idx : (numericIdx >= 0 && numericIdx < GALLERY_DATA.length ? numericIdx : -1);
      if (targetIdx >= 0) {
        params.delete('item');
        const qs = params.toString();
        const cleanHref = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
        window.history.replaceState(null, '', cleanHref);
        openLightbox(targetIdx);
      }
    }
  } catch {
    /* ignore malformed query */
  }
})();
