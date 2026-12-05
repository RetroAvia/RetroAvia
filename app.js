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

  const I18N = {
    it: {
      skipToContent: 'Vai al contenuto principale',
      navCreations: 'Creazioni',
      navEcosystem: 'Ecosistema & Shop',
      navGallery: 'Galleria',
      navFaq: 'FAQ',
      navContact: 'Contatti',
      navConfigure: 'Configura ora',
      heroBadge: 'Custom Tech tra Retro e Moderno · dal 2023',
      heroTitlePrefix: 'Oggetti iconici,',
      heroTitleAccent: 'resi pezzi unici',
      heroSubtitle:
        'Orologi Casio personalizzati, oggetti stampati in 3D su misura e console Game Boy custom. Progettati e rifiniti al banco, con preventivo immediato online.',
      heroCtaPrimary: 'Apri il Configuratore',
      heroCtaSecondary: 'Guarda i lavori',
      trustOrders: '100+ vendite completate',
      trustRating: '4,9★ Wallapop · 100% eBay',
      trustShipping: 'Spedizione tracciata UE',
      bentoCasioPill: 'da 39,90 €',
      bentoCasioCap: 'Casio A158W & F-91W Custom',
      bento3dPill: 'Box 3D',
      bento3dCap: 'Stampa 3D su misura',
      bentoGbPill: 'Custom Shell',
      bentoGbCap: 'Game Boy Collector Mod',
      linesEyebrow: 'Le nostre creazioni',
      linesTitle: 'Tre anime, un solo banco da lavoro',
      linesSubtitle:
        'Dalla micro-personalizzazione sugli orologi digitali fino alla stampa 3D dedicata e al modding di console portatili.',
      line1Tag: 'Casio F-91W · A158W',
      line1Title: 'Orologi Casio Mod',
      line1Desc:
        'Quadranti personalizzati con la tua grafica o tema preferito, leggibilità digitale preservata e possibilità di abbinare il box in carta o stampato in 3D.',
      line1Spec1: 'Da 39,90 €',
      line1Spec2: 'Box Carta +5 € / 3D +10 €',
      line1Spec3: 'Pronto in ~1 settimana',
      line1Cta: 'Configura un Casio',
      line2Tag: 'Box · Custodie · Desk Setup',
      line2Title: 'Stampa 3D & Accessori',
      line2Desc:
        'Box espositivi su misura per orologi, custodie rigide e grip per console, portachiavi, stand da scrivania e piccoli oggetti tech stampati in multicolore.',
      line2Spec1: 'Stampa multicolore',
      line2Spec2: 'Incastri precisi',
      line2Spec3: 'Su richiesta in DM',
      line2Cta: 'Vedi gli shop ufficiali',
      line3Tag: 'GBA SP · GBC · GBA',
      line3Title: 'Game Boy Custom',
      line3Desc:
        'Progetti curati di livello collezionistico: scocche stampate UV, schermi IPS V3 ad alta luminosità, kit LED, ricarica USB-C e batterie maggiorate.',
      line3Spec1: 'Da 80 €',
      line3Spec2: '−50 € con tua console',
      line3Spec3: '4–5 settimane',
      line3Cta: 'Configura un Game Boy',
      ecoEyebrow: 'Strumenti & Shop',
      ecoTitle: 'Tutto l’ecosistema RetroAvia, collegato',
      ecoSubtitle:
        'Progetta il tuo pezzo nel configuratore interattivo, gioca per sbloccare sconti oppure acquista subito i pezzi pronti nei nostri store.',
      ecoLabPill: 'Nuovo · Live',
      ecoLabTitle: 'RetroAvia Lab — Configuratore 2D',
      ecoLabDesc:
        'Carica un’immagine o prova un preset demo, aggiungi testo personalizzato, regola luminosità e contrasto, vedi il prezzo in tempo reale ed esporta il render.',
      ecoLabCta: 'Lancia il Configuratore',
      ecoGamePill: 'v4.2 · 8 Dimensioni',
      ecoGameDesc:
        'Otto dimensioni, 4 boss e colonna sonora chiptune direttamente dal browser: completa le sfide e sblocca codici sconto verificati sui tuoi ordini.',
      ecoGameCta: 'Gioca ora',
      ecoEbayDesc:
        'Orologi Casio mod, accessori 3D e pezzi pronti alla spedizione con corriere tracciato in Italia e in tutta l’Unione Europea (zero dogana).',
      ecoEbayCta: 'Vai allo shop eBay',
      ecoWallapopDesc:
        'Catalogo completo con oltre 100 vendite concluse e media di 4,9 su 5: orologi Casio F-91W, custodie 3D, stand e scocche custom.',
      ecoWallapopCta: 'Apri catalogo Wallapop',
      galleryEyebrow: 'Lavori realizzati',
      galleryTitle: 'Dal banco alle mani dei clienti',
      filterAll: 'Tutti',
      filterCasio: 'Casio',
      filter3d: 'Stampa 3D',
      filterGb: 'Game Boy',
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
      processEyebrow: 'Come funziona',
      processTitle: 'Dall’idea al pezzo finito, senza sorprese',
      processSubtitle: 'Ogni pezzo nasce su richiesta o in piccole tirature curate nei dettagli.',
      step1Num: 'Passo 1',
      step1Title: 'Personalizza',
      step1Desc: 'Scegli Casio o Game Boy nel configuratore, carica la tua immagine o usa un preset e posizionala.',
      step2Num: 'Passo 2',
      step2Title: 'Vedi il preventivo',
      step2Desc: 'Seleziona box, finiture o mod tecniche: il totale si aggiorna in tempo reale senza impegno.',
      step3Num: 'Passo 3',
      step3Title: 'Invia & conferma',
      step3Desc: 'Mandaci render e codice richiesta su Instagram o email: confermiamo insieme prima di iniziare.',
      step4Num: 'Passo 4',
      step4Title: 'Ricevilo a casa',
      step4Desc: 'Circa 1 settimana per gli orologi e 4–5 settimane per i Game Boy, con spedizione tracciata in UE.',
      stat1: 'Vendite concluse tra Wallapop ed eBay',
      stat2: 'Media su 45 recensioni verificate Wallapop',
      stat3: 'Feedback positivi su eBay Italia',
      stat4: 'Spedizione tracciata Italia & Europa senza dogana',
      faqEyebrow: 'Domande frequenti',
      faqTitle: 'Tutto quello che devi sapere',
      faqQ1: 'Quali sono i tempi di realizzazione?',
      faqA1: 'Circa 1 settimana lavorativa per gli orologi Casio personalizzati e 4–5 settimane per i Game Boy custom, dalla conferma della richiesta.',
      faqQ2: 'Come funziona la spedizione in Italia e in Europa?',
      faqA2: 'Spediamo con corriere tracciato in Italia (€5,99) e in tutta l’Unione Europea (da €11,90), senza dogana né costi aggiuntivi alla consegna.',
      faqQ3: 'Come posso pagare e quanto costa il preventivo?',
      faqA3: 'Il configuratore è gratuito e senza addebiti immediati. Dopo la conferma del progetto puoi pagare tramite PayPal Beni e Servizi, bonifico o attraverso i nostri shop ufficiali eBay e Wallapop.',
      faqQ4: 'Posso inviare il mio Game Boy da modificare?',
      faqA4: 'Sì: selezionando l’opzione «Game Boy fornito da te» nel configuratore ricevi 50 € di sconto sul totale. Alla conferma ti forniamo i dettagli per la spedizione al laboratorio.',
      faqQ5: 'Realizzate oggetti 3D o temi su richiesta non presenti in catalogo?',
      faqA5: 'Sì, oltre ai modelli configurabili realizziamo box 3D, custodie, stand e personalizzazioni su misura. Scrivici in DM su Instagram @retroavia_ o via email con la tua idea.',
      contactEyebrow: 'Parliamone',
      contactTitle: 'Hai un’idea in mente?',
      contactDesc: 'Configura il tuo pezzo in autonomia oppure scrivici direttamente per una stampa 3D o un orologio personalizzato su misura.',
      copyEmail: 'Copia email',
      emailCopiedToast: 'Email copiata negli appunti!',
      footerEyebrow: 'Laboratorio Custom Tech',
      footerConfig: 'Configuratore',
      footerGallery: 'Galleria',
      footerNote: 'Orologi Casio personalizzati, stampa 3D su misura e Game Boy custom dal 2023.',
      lightboxCta: 'Personalizza questo modello',
      konamiEyebrow: 'Easter Egg Sbloccato',
      konamiTitle: 'Codice Konami Attivato!',
      konamiDesc: 'Hai sbloccato uno sconto esclusivo del 10% sul tuo prossimo ordine personalizzato. Inviaci questo codice su Instagram:',
      konamiCopy: 'Copia codice',
      konamiCopiedToast: 'Codice KONAMI10 copiato!',
      closeLabel: 'Chiudi',
    },
    en: {
      skipToContent: 'Skip to main content',
      navCreations: 'Creations',
      navEcosystem: 'Ecosystem & Shops',
      navGallery: 'Gallery',
      navFaq: 'FAQ',
      navContact: 'Contact',
      navConfigure: 'Configure now',
      heroBadge: 'Retro & Modern Custom Tech · since 2023',
      heroTitlePrefix: 'Iconic tech,',
      heroTitleAccent: 'made one-of-a-kind',
      heroSubtitle:
        'Custom Casio watches, tailor-made 3D-printed objects, and bespoke Game Boy builds. Crafted at the bench with instant online quoting.',
      heroCtaPrimary: 'Open Configurator',
      heroCtaSecondary: 'Browse our work',
      trustOrders: '100+ completed sales',
      trustRating: '4.9★ Wallapop · 100% eBay',
      trustShipping: 'Tracked EU shipping',
      bentoCasioPill: 'from €39.90',
      bentoCasioCap: 'Custom Casio A158W & F-91W',
      bento3dPill: '3D Box',
      bento3dCap: 'Tailor-made 3D prints',
      bentoGbPill: 'Custom Shell',
      bentoGbCap: 'Game Boy Collector Mod',
      linesEyebrow: 'What we build',
      linesTitle: 'Three lines, one workshop bench',
      linesSubtitle:
        'From micro-customized digital watches to purpose-built 3D prints and collector-grade handheld consoles.',
      line1Tag: 'Casio F-91W · A158W',
      line1Title: 'Custom Casio Watches',
      line1Desc:
        'Custom dials featuring your artwork or favorite theme, full LCD digit legibility preserved, and optional paper or 3D-printed presentation boxes.',
      line1Spec1: 'From €39.90',
      line1Spec2: 'Paper Box +€5 / 3D +€10',
      line1Spec3: 'Ready in ~1 week',
      line1Cta: 'Customize a Casio',
      line2Tag: 'Boxes · Cases · Desk Setup',
      line2Title: '3D Printing & Accessories',
      line2Desc:
        'Custom watch display boxes, protective console cases and grips, keychains, desk stands, and multicolor 3D-printed tech accessories.',
      line2Spec1: 'Multicolor printing',
      line2Spec2: 'Precision fit',
      line2Spec3: 'Custom orders via DM',
      line2Cta: 'Visit official shops',
      line3Tag: 'GBA SP · GBC · GBA',
      line3Title: 'Custom Game Boys',
      line3Desc:
        'Collector-grade builds: UV-printed shells, high-brightness IPS V3 displays, LED kits, USB-C charging, and upgraded batteries.',
      line3Spec1: 'From €80',
      line3Spec2: '−€50 with your console',
      line3Spec3: '4–5 weeks',
      line3Cta: 'Customize a Game Boy',
      ecoEyebrow: 'Tools & Shops',
      ecoTitle: 'The RetroAvia ecosystem, connected',
      ecoSubtitle:
        'Design your piece in our interactive configurator, play to unlock discounts, or grab ready-to-ship builds in our stores.',
      ecoLabPill: 'New · Live',
      ecoLabTitle: 'RetroAvia Lab — 2D Configurator',
      ecoLabDesc:
        'Upload your artwork or try a 1-tap demo preset, add custom text, tweak brightness & contrast, see live pricing, and export your render.',
      ecoLabCta: 'Launch Configurator',
      ecoGamePill: 'v4.2 · 8 Dimensions',
      ecoGameDesc:
        'Eight dimensions, 4 bosses, and an original chiptune soundtrack right in your browser: beat the challenge to unlock server-verified discount codes.',
      ecoGameCta: 'Play now',
      ecoEbayDesc:
        'Custom Casio watches, 3D accessories, and ready-to-ship builds with tracked delivery across Italy and the European Union (zero customs).',
      ecoEbayCta: 'Visit eBay shop',
      ecoWallapopDesc:
        'Full catalog backed by 100+ completed sales and a 4.9/5 rating: Casio F-91W mods, 3D cases, stands, and UV shells.',
      ecoWallapopCta: 'Open Wallapop catalog',
      galleryEyebrow: 'Featured builds',
      galleryTitle: 'From our bench to collectors',
      filterAll: 'All',
      filterCasio: 'Casio',
      filter3d: '3D Print',
      filterGb: 'Game Boy',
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
      processEyebrow: 'How it works',
      processTitle: 'From idea to finished piece, zero guesswork',
      processSubtitle: 'Every piece is built to order or crafted in small curated batches.',
      step1Num: 'Step 1',
      step1Title: 'Customize',
      step1Desc: 'Pick a Casio or Game Boy in the configurator, upload your image or try a preset, and align it.',
      step2Num: 'Step 2',
      step2Title: 'Instant quote',
      step2Desc: 'Select box style, finish, or hardware mods: the estimated total updates live with zero obligation.',
      step3Num: 'Step 3',
      step3Title: 'Send & confirm',
      step3Desc: 'Send us the render and request code on Instagram or email: we double-check details before crafting.',
      step4Num: 'Step 4',
      step4Title: 'Delivered home',
      step4Desc: 'About 1 week for watches and 4–5 weeks for Game Boys, with tracked EU shipping.',
      stat1: 'Completed sales across Wallapop & eBay',
      stat2: 'Average across 45 verified Wallapop reviews',
      stat3: 'Positive feedback on eBay Italy',
      stat4: 'Tracked Italy & EU shipping, zero customs',
      faqEyebrow: 'FAQ',
      faqTitle: 'Everything you should know',
      faqQ1: 'How long does production take?',
      faqA1: 'About 1 business week for custom Casio watches and 4–5 weeks for bespoke Game Boy builds from order confirmation.',
      faqQ2: 'How does shipping work in Italy and the EU?',
      faqA2: 'We ship with tracked courier in Italy (€5.99) and across the European Union (from €11.90), with zero customs fees.',
      faqQ3: 'How do payments work and is quoting free?',
      faqA3: 'The configurator is completely free with zero upfront charges. Once confirmed, you can pay via PayPal Goods & Services, bank transfer, or our official eBay and Wallapop shops.',
      faqQ4: 'Can I send in my own Game Boy for modding?',
      faqA4: 'Yes: selecting “Customer-supplied Game Boy” in the configurator takes €50 off the total. Upon confirmation we send you our workshop shipping address.',
      faqQ5: 'Do you make custom 3D prints or themes not listed?',
      faqA5: 'Yes — besides configurable models, we craft custom 3D boxes, cases, stands, and bespoke themes. Message @retroavia_ on Instagram or email us your idea.',
      contactEyebrow: 'Get in touch',
      contactTitle: 'Have an idea in mind?',
      contactDesc: 'Customize your piece directly in the Lab or message us for a bespoke 3D print or custom watch build.',
      copyEmail: 'Copy email',
      emailCopiedToast: 'Email copied to clipboard!',
      footerEyebrow: 'Custom Tech Workshop',
      footerConfig: 'Configurator',
      footerGallery: 'Gallery',
      footerNote: 'Custom Casio watches, tailor-made 3D prints, and bespoke Game Boys since 2023.',
      lightboxCta: 'Customize this model',
      konamiEyebrow: 'Easter Egg Unlocked',
      konamiTitle: 'Konami Code Activated!',
      konamiDesc: 'You unlocked an exclusive 10% discount on your next custom order. Send us this code on Instagram:',
      konamiCopy: 'Copy code',
      konamiCopiedToast: 'Code KONAMI10 copied!',
      closeLabel: 'Close',
    },
  };

  let currentLang = localStorage.getItem('retroavia_site_lang') === 'en' ? 'en' : 'it';
  let activeLightboxIndex = null;

  const header = document.getElementById('header');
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
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // Gallery filter
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';
      document.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.gallery-card').forEach((card) => {
        const cat = card.getAttribute('data-category');
        const visible = filter === 'all' || cat === filter;
        card.toggleAttribute('hidden', !visible);
      });
    });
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
      const idx = Number(el.getAttribute('data-lightbox-index') || 0);
      openLightbox(idx);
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

  // Single passive scroll listener
  let scrollTicking = false;
  function updateScrollState() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 36);
    scrollTopBtn?.classList.toggle('is-visible', y > 320);
    scrollTicking = false;
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollState);
      }
    },
    { passive: true },
  );
  updateScrollState();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );
    revealEls.forEach((el) => observer.observe(el));

    // Scroll-spy for sticky nav links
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

  // Dynamic footer year & initial language
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  applyLanguage(currentLang);
})();
