export const CONFIGURATOR_BASE = 'https://configuratore-five.vercel.app';
export const EMAIL = 'retroaviaofficial@gmail.com';
export const SUPPORT_URL = 'https://ko-fi.com/retroavia';
export const SUPABASE_URL = 'https://jmtqixgtuavpjwkurakt.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImptdHFpeGd0dWF2cGp3a3VyYWt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4OTUzMDIsImV4cCI6MjA5OTQ3MTMwMn0.4r1vL__rkvkp5f1VlD83Sdfsy9YewyO7D4T2XeIbyhM';
export const SAFE_STORAGE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/retroavia-media/`;

export const GALLERY_DATA = [
  {
    slug: 'casio-spiderman',
    category: 'casio',
    model: 'Casio A158WA-1',
    src: './assets/gallery/casio-f91w-spiderman-watch.webp',
    altIt: 'Casio A158W personalizzato con display a tema Spider-Man',
    altEn: 'Casio A158W customized with a Spider-Man themed display',
    altEs: 'Casio A158W personalizado con esfera temática Spider-Man',
    altFr: 'Casio A158W personnalisé avec cadran thème Spider-Man',
    capIt: 'Casio A158W — tema Spider-Man',
    capEn: 'Casio A158W — Spider-Man theme',
    capEs: 'Casio A158W — tema Spider-Man',
    capFr: 'Casio A158W — thème Spider-Man',
    specs: {
      it: ['LCD Preservato', 'Cassa Acciaio', 'Kit 4 Accessori'],
      en: ['Crisp LCD Mask', 'Steel Case', '4-Piece Kit'],
      es: ['LCD Preservado', 'Caja de Acero', 'Kit 4 Piezas'],
      fr: ['LCD Préservé', 'Boîtier Acier', 'Kit 4 Pièces'],
    },
    url: `${CONFIGURATOR_BASE}/orologi/casio-a158w`,
  },
  {
    slug: 'box-3d-spiderman',
    category: '3d',
    model: 'Bambu Lab A1 · AMS',
    src: './assets/gallery/box-3d-spiderman.webp',
    altIt: 'Box 3D personalizzato Casio x Spider-Man',
    altEn: 'Custom 3D box, Casio x Spider-Man',
    altEs: 'Caja 3D personalizada Casio x Spider-Man',
    altFr: 'Boîte 3D personnalisée Casio x Spider-Man',
    capIt: 'Box 3D su misura abbinato all’orologio',
    capEn: 'Custom 3D box matched to the watch',
    capEs: 'Caja 3D a medida para reloj Casio',
    capFr: 'Boîte 3D sur mesure assortie à la montre',
    specs: {
      it: ['Stampa Multicolore', 'Incastro Su Misura', 'Display Vetrina'],
      en: ['Multicolor AMS', 'Snug Fit Tray', 'Shelf Display'],
      es: ['Multicolor AMS', 'Ajuste Preciso', 'Expositor'],
      fr: ['Multicolore AMS', 'Calage Sur Mesure', 'Vitrine'],
    },
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
  },
  {
    slug: 'gba-sp-clear',
    category: 'gameboy',
    model: 'GBA SP · Clear Shell',
    src: './assets/gallery/gba-sp-gameboy-boot.webp',
    altIt: 'Game Boy Advance SP con scocca viola trasparente',
    altEn: 'Game Boy Advance SP with a clear purple shell',
    altEs: 'Game Boy Advance SP con carcasa púrpura translúcida',
    altFr: 'Game Boy Advance SP avec coque violette translucide',
    capIt: 'Game Boy Advance SP — scocca trasparente',
    capEn: 'Game Boy Advance SP — clear shell',
    capEs: 'Game Boy Advance SP — carcasa translúcida',
    capFr: 'Game Boy Advance SP — coque translucide',
    specs: {
      it: ['Shell Trasparente', 'Schermo IPS', 'Restauro Banco'],
      en: ['Clear Shell', 'IPS Screen', 'Bench Restore'],
      es: ['Carcasa Clear', 'Pantalla IPS', 'Restauración'],
      fr: ['Coque Clear', 'Écran IPS', 'Restauration'],
    },
    url: `${CONFIGURATOR_BASE}/console/gba-sp`,
  },
  {
    slug: 'gba-dragonite',
    category: 'gameboy',
    model: 'GBA · UV Custom',
    src: './assets/gallery/gba-advance-dragonite.webp',
    altIt: 'Game Boy personalizzato con grafica Dragonite Pokémon',
    altEn: 'Game Boy customized with Pokémon Dragonite artwork',
    altEs: 'Game Boy personalizado con arte Pokémon Dragonite',
    altFr: 'Game Boy personnalisé avec illustration Pokémon Dracolosse',
    capIt: 'Game Boy — tema Pokémon Dragonite',
    capEn: 'Game Boy — Pokémon Dragonite theme',
    capEs: 'Game Boy — tema Pokémon Dragonite',
    capFr: 'Game Boy — thème Pokémon Dracolosse',
    specs: {
      it: ['Grafica UV', 'Tasti Abbinati', 'Pezzo Unico'],
      en: ['UV Artwork', 'Matched Buttons', 'One-Off Build'],
      es: ['Impresión UV', 'Botones a Juego', 'Pieza Única'],
      fr: ['Impression UV', 'Boutons Assortis', 'Pièce Unique'],
    },
    url: `${CONFIGURATOR_BASE}/console/gba-advance`,
  },
  {
    slug: 'custodie-3d-pokemon',
    category: '3d',
    model: 'Bambu Lab A1 · SVG/AMS',
    src: './assets/gallery/pokemon-3d-cases-trio.webp',
    altIt: 'Tre custodie stampate in 3D con incisioni Pokémon',
    altEn: 'Three 3D-printed cases with Pokémon engravings',
    altEs: 'Tres fundas impresas en 3D con grabados Pokémon',
    altFr: 'Trois étuis imprimés en 3D avec gravures Pokémon',
    capIt: 'Custodie 3D su misura',
    capEn: 'Custom 3D-printed cases',
    capEs: 'Fundas 3D a medida',
    capFr: 'Étuis 3D sur mesure',
    specs: {
      it: ['Fino a 4 Colori AMS', 'Incisione SVG', 'Scelta Modello GB'],
      en: ['Up to 4 AMS Colors', 'SVG Engraving', 'Multi-GB Fit'],
      es: ['Hasta 4 Colores AMS', 'Grabado SVG', 'Ajuste GB'],
      fr: ['Jusqu’à 4 Couleurs AMS', 'Gravure SVG', 'Multi-Modèles GB'],
    },
    url: `${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`,
  },
  {
    slug: 'casio-zelda',
    category: 'casio',
    model: 'Casio F-91W-1',
    src: './assets/gallery/casio-zelda.webp',
    altIt: 'Casio F-91W personalizzato a tema The Legend of Zelda',
    altEn: 'Custom The Legend of Zelda Casio F-91W',
    altEs: 'Casio F-91W personalizado tema The Legend of Zelda',
    altFr: 'Casio F-91W personnalisé thème The Legend of Zelda',
    capIt: 'Casio F-91W — The Legend of Zelda',
    capEn: 'Casio F-91W — The Legend of Zelda',
    capEs: 'Casio F-91W — The Legend of Zelda',
    capFr: 'Casio F-91W — The Legend of Zelda',
    specs: {
      it: ['Quadrante Custom', 'LCD Preservato', 'Kit 4 Accessori'],
      en: ['Custom Dial', 'Crisp LCD Mask', '4-Piece Kit'],
      es: ['Esfera Custom', 'LCD Preservado', 'Kit 4 Piezas'],
      fr: ['Cadran Custom', 'LCD Préservé', 'Kit 4 Pièces'],
    },
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
  },
  {
    slug: 'casio-blastoise',
    category: 'casio',
    model: 'Casio F-91W-1',
    src: './assets/gallery/casio-blastoise.webp',
    altIt: 'Casio F-91W personalizzato a tema Pokémon Blastoise',
    altEn: 'Custom Pokémon Blastoise Casio F-91W',
    altEs: 'Casio F-91W personalizado tema Pokémon Blastoise',
    altFr: 'Casio F-91W personnalisé thème Pokémon Tortank',
    capIt: 'Casio F-91W — Pokémon Blastoise',
    capEn: 'Casio F-91W — Pokémon Blastoise',
    capEs: 'Casio F-91W — Pokémon Blastoise',
    capFr: 'Casio F-91W — Pokémon Tortank',
    specs: {
      it: ['Grafica Blu Pop', 'LCD Preservato', 'Kit 4 Accessori'],
      en: ['Pop Blue Artwork', 'Crisp LCD Mask', '4-Piece Kit'],
      es: ['Arte Azul Pop', 'LCD Preservado', 'Kit 4 Piezas'],
      fr: ['Graphisme Bleu Pop', 'LCD Préservé', 'Kit 4 Pièces'],
    },
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
  },
  {
    slug: 'gba-sp-charizard-x',
    category: 'gameboy',
    model: 'GBA SP · IPS V3',
    src: './assets/gallery/gba-sp-mega-charizard-x.webp',
    altIt: 'Game Boy Advance SP IPS custom Mega Charizard X',
    altEn: 'Custom Mega Charizard X IPS Game Boy Advance SP',
    altEs: 'Game Boy Advance SP IPS custom Mega Charizard X',
    altFr: 'Game Boy Advance SP IPS custom Méga-Dracaufeu X',
    capIt: 'GBA SP IPS — Mega Charizard X',
    capEn: 'GBA SP IPS — Mega Charizard X',
    capEs: 'GBA SP IPS — Mega Charizard X',
    capFr: 'GBA SP IPS — Méga-Dracaufeu X',
    specs: {
      it: ['IPS Alta Luminosità', 'Scocca UV Custom', 'Solo Scocca / Mod'],
      en: ['High-Bright IPS', 'UV Custom Shell', 'Shell / Full Mod'],
      es: ['IPS Alto Brillo', 'Carcasa UV Custom', 'Carcasa / Mod'],
      fr: ['IPS Haute Luminosité', 'Coque UV Custom', 'Coque / Mod'],
    },
    url: `${CONFIGURATOR_BASE}/console/gba-sp`,
  },
  {
    slug: 'gba-sp-gengar',
    category: 'gameboy',
    model: 'GBA SP · IPS V3',
    src: './assets/gallery/gba-sp-gengar.webp',
    altIt: 'Game Boy Advance SP personalizzato a tema Gengar',
    altEn: 'Custom Gengar IPS Game Boy Advance SP',
    altEs: 'Game Boy Advance SP personalizado tema Gengar',
    altFr: 'Game Boy Advance SP personnalisé thème Ectoplasma',
    capIt: 'GBA SP IPS — Pokémon Gengar',
    capEn: 'GBA SP IPS — Pokémon Gengar',
    capEs: 'GBA SP IPS — Pokémon Gengar',
    capFr: 'GBA SP IPS — Pokémon Ectoplasma',
    specs: {
      it: ['Display IPS', 'Scocca Viola UV', 'Collezione Custom'],
      en: ['IPS Display', 'Violet UV Shell', 'Collector Build'],
      es: ['Pantalla IPS', 'Carcasa Violeta UV', 'Edición Colección'],
      fr: ['Écran IPS', 'Coque Violette UV', 'Édition Collection'],
    },
    url: `${CONFIGURATOR_BASE}/console/gba-sp`,
  },
  {
    slug: 'gbc-charizard',
    category: 'gameboy',
    model: 'GBC · IPS Custom',
    src: './assets/gallery/gbc-charizard.webp',
    altIt: 'Game Boy Color custom a tema Charizard',
    altEn: 'Custom Charizard Game Boy Color',
    altEs: 'Game Boy Color custom tema Charizard',
    altFr: 'Game Boy Color custom thème Dracaufeu',
    capIt: 'Game Boy Color — Charizard',
    capEn: 'Game Boy Color — Charizard',
    capEs: 'Game Boy Color — Charizard',
    capFr: 'Game Boy Color — Dracaufeu',
    specs: {
      it: ['Laminato IPS', 'Guscio Personalizzato', 'Restauro Completo'],
      en: ['Laminated IPS', 'Custom Shell', 'Full Restore'],
      es: ['IPS Laminado', 'Carcasa Custom', 'Restauración'],
      fr: ['IPS Laminé', 'Coque Custom', 'Restauration'],
    },
    url: `${CONFIGURATOR_BASE}/console/gba-color`,
  },
  {
    slug: 'dsi-spiderman',
    category: 'gameboy',
    model: 'Nintendo DSi · Archive',
    src: './assets/gallery/dsi-spiderman.webp',
    altIt: 'Nintendo DSi custom a tema Spider-Man',
    altEn: 'Custom Spider-Man Nintendo DSi',
    altEs: 'Nintendo DSi custom tema Spider-Man',
    altFr: 'Nintendo DSi custom thème Spider-Man',
    capIt: 'Nintendo DSi — tema Spider-Man',
    capEn: 'Nintendo DSi — Spider-Man theme',
    capEs: 'Nintendo DSi — tema Spider-Man',
    capFr: 'Nintendo DSi — thème Spider-Man',
    specs: {
      it: ['Doppio Schermo', 'Wrap Custom', 'Archivio Storico'],
      en: ['Dual Screen', 'Custom Artwork', 'Archive Piece'],
      es: ['Doble Pantalla', 'Arte Custom', 'Archivo Histórico'],
      fr: ['Double Écran', 'Habillage Custom', 'Archive'],
    },
    url: 'https://retroavia.github.io/Galleria/',
  },
  {
    slug: 'custodia-3d-umbreon',
    category: '3d',
    model: 'Custodia 3D · GBA SP',
    src: './assets/gallery/custodia-3d-umbreon.webp',
    altIt: 'Custodia protettiva stampata in 3D Umbreon VMAX per GBA SP',
    altEn: 'Umbreon VMAX 3D-printed protective case for GBA SP',
    altEs: 'Funda protectora impresa en 3D Umbreon VMAX para GBA SP',
    altFr: 'Étui protecteur imprimé en 3D Noctali VMAX pour GBA SP',
    capIt: 'Custodia 3D — Umbreon VMAX',
    capEn: '3D Case — Umbreon VMAX',
    capEs: 'Funda 3D — Umbreon VMAX',
    capFr: 'Étui 3D — Noctali VMAX',
    specs: {
      it: ['4 Colori AMS', 'Texture PEI', 'Protezione GBA SP'],
      en: ['4 AMS Colors', 'PEI Texture', 'GBA SP Shield'],
      es: ['4 Colores AMS', 'Textura PEI', 'Protección GBA SP'],
      fr: ['4 Couleurs AMS', 'Texture PEI', 'Protection GBA SP'],
    },
    url: `${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`,
  },
];

export const COLLECTOR_KIT_ITEMS = [
  {
    id: 'sleeve',
    code: '01 / 04',
    title: {
      it: 'Sovracopertina Box 3 Lati',
      en: '3-Side Box Sleeve',
      es: 'Funda Exterior 3 Caras',
      fr: 'Fourreau Boîte 3 Faces',
    },
    subtitle: {
      it: '26,0 × 9,1 cm · Coperchio + 2 lati stampati',
      en: '26.0 × 9.1 cm · Top lid + 2 printed sides',
      es: '26,0 × 9,1 cm · Tapa + 2 lados impresos',
      fr: '26,0 × 9,1 cm · Couvercle + 2 côtés imprimés',
    },
    desc: {
      it: 'Fascia esterna illustrata a tema su tre facce, abbinata a un nucleo interno pulito in cartoncino bianco opaco che protegge e valorizza ogni Casio custom.',
      en: 'Theme-matched outer sleeve printed across three faces, wrapped around a crisp matte-white cardboard core built to showcase every custom Casio.',
      es: 'Funda exterior ilustrada en tres caras sobre un núcleo interior en cartón blanco mate que protege y realza cada Casio personalizado.',
      fr: 'Fourreau extérieur illustré sur trois faces, glissé sur une boîte intérieure en carton blanc mat pensée pour sublimer chaque Casio custom.',
    },
    tags: {
      it: ['600 DPI Print', '3 Facce Grafiche', 'Nucleo Bianco'],
      en: ['600 DPI Print', '3 Artwork Faces', 'Matte White Core'],
      es: ['Impresión 600 DPI', '3 Caras Gráficas', 'Interior Blanco'],
      fr: ['Impression 600 DPI', '3 Faces Illustrées', 'Noyau Blanc Mat'],
    },
  },
  {
    id: 'card',
    code: '02 / 04',
    title: {
      it: 'Scheda Collector Numerata',
      en: 'Numbered Collector Card',
      es: 'Tarjeta Collector Numerada',
      fr: 'Carte Collector Numérotée',
    },
    subtitle: {
      it: '5,0 × 5,5 cm · Edizione #001 + QR Archivio',
      en: '5.0 × 5.5 cm · #001 Edition + Archive QR',
      es: '5,0 × 5,5 cm · Edición #001 + QR Archivo',
      fr: '5,0 × 5,5 cm · Édition #001 + QR Archive',
    },
    desc: {
      it: 'Biglietto da collezione dedicato al singolo tema, con numero seriale di lavorazione e codice QR che apre direttamente l’archivio digitale RetroAvia.',
      en: 'Dedicated collector insert styled around the watch theme, featuring an edition serial and direct QR link to the RetroAvia digital archive.',
      es: 'Tarjeta de colección a juego con el tema del reloj, con número de serie y código QR directo al archivo digital de RetroAvia.',
      fr: 'Carte de collection dédiée au thème de la montre, numérotée avec un QR code menant directement à l’archive numérique RetroAvia.',
    },
    tags: {
      it: ['Card 5×5,5 cm', 'Seriale #001', 'Link QR Hub'],
      en: ['5×5.5 cm Card', 'Serial #001', 'Hub QR Link'],
      es: ['Tarjeta 5×5,5 cm', 'Serie #001', 'QR al Hub'],
      fr: ['Carte 5×5,5 cm', 'Série #001', 'Lien QR Hub'],
    },
  },
  {
    id: 'stand',
    code: '03 / 04',
    title: {
      it: 'Stand Espositivo Pieghevole',
      en: 'Folding Display Stand',
      es: 'Soporte Expositor Plegable',
      fr: 'Support Présentoir Pliable',
    },
    subtitle: {
      it: 'Cartoncino rigido · Vetrina & Scrivania',
      en: 'Rigid cardstock · Desk & Shelf Display',
      es: 'Cartón rígido · Escritorio y Vitrina',
      fr: 'Carton rigide · Bureau & Vitrine',
    },
    desc: {
      it: 'Supporto in cartoncino sagomato che si apre in un gesto per esporre la Scheda Collector accanto all’orologio sulla scrivania o in vetrina.',
      en: 'Custom die-cut folding cardboard stand designed to display your Collector Card upright right next to the watch on a desk or shelf.',
      es: 'Soporte troquelado en cartón rígido que se despliega al instante para mostrar la tarjeta collector junto al reloj en tu vitrina.',
      fr: 'Support en carton découpé pliable en un geste pour exposer la carte collector juste à côté de la montre sur votre bureau ou étagère.',
    },
    tags: {
      it: ['Taglio Sagomato', 'Montaggio Rapido', 'Zero Colla'],
      en: ['Die-Cut Fold', 'Instant Setup', 'No Glue Needed'],
      es: ['Troquelado', 'Montaje Rápido', 'Sin Pegamento'],
      fr: ['Découpe Précise', 'Montage Rapide', 'Sans Colle'],
    },
  },
  {
    id: 'tag',
    code: '04 / 04',
    title: {
      it: 'Hang Tag · Bench Specs',
      en: 'Hang Tag · Bench Specs',
      es: 'Etiqueta · Bench Specs',
      fr: 'Étiquette · Bench Specs',
    },
    subtitle: {
      it: 'Scheda tecnica al polso · Seriale & QR',
      en: 'Technical build tag · Serial & QR',
      es: 'Ficha técnica · Serie y QR',
      fr: 'Fiche technique · Série & QR',
    },
    desc: {
      it: 'Etichetta tecnica stile laboratorio che accompagna il pezzo con modello base, tipo di finitura, note del banco da lavoro e riferimento seriale.',
      en: 'Bench-spec hang tag summarizing the base watch reference, finish notes, serial code, and hobby craftsmanship signature.',
      es: 'Etiqueta técnica estilo taller que resume el modelo base, acabados, número de serie y notas del montaje artesanal.',
      fr: 'Étiquette technique façon atelier résumant la référence de base, les finitions, le numéro de série et les notes de montage.',
    },
    tags: {
      it: ['Bench Specifications', 'Finitura Custom', 'Firma Lab'],
      en: ['Bench Specifications', 'Custom Finish', 'Lab Signature'],
      es: ['Bench Specifications', 'Acabado Custom', 'Firma Lab'],
      fr: ['Bench Specifications', 'Finition Custom', 'Signature Lab'],
    },
  },
];

export const FINDER_QUESTIONS = [
  {
    key: 'category',
    it: '1. Cosa ti ispira di più dal banco?',
    en: '1. What inspires you most on the bench?',
    es: '1. ¿Qué te inspira más del banco?',
    fr: '1. Qu’est-ce qui vous inspire le plus ?',
    options: [
      {
        val: 'casio',
        it: 'Orologio Casio Custom', en: 'Custom Casio Watch',
        es: 'Reloj Casio Custom', fr: 'Montre Casio Custom',
        subIt: 'F-91W, Matte WB, Crystal WS, A158W', subEn: 'F-91W, Matte WB, Crystal WS, A158W',
        subEs: 'F-91W, Matte WB, Crystal WS, A158W', subFr: 'F-91W, Matte WB, Crystal WS, A158W',
      },
      {
        val: 'console',
        it: 'Game Boy Moddato o Solo Scocca', en: 'Modded Game Boy or Custom Shell',
        es: 'Game Boy Mod o Solo Carcasa', fr: 'Game Boy Moddé ou Coque Seule',
        subIt: 'GBA SP, Color, Pocket, Advance', subEn: 'GBA SP, Color, Pocket, Advance',
        subEs: 'GBA SP, Color, Pocket, Advance', subFr: 'GBA SP, Color, Pocket, Advance',
      },
      {
        val: '3d',
        it: 'Custodia 3D Su Misura (4 Colori / SVG)', en: 'Custom 3D Case (4 Colors / SVG)',
        es: 'Funda 3D a Medida (4 Colores / SVG)', fr: 'Étui 3D Sur Mesure (4 Couleurs / SVG)',
        subIt: 'Bambu A1 · Incisione SVG o grafica', subEn: 'Bambu A1 · SVG cut or artwork',
        subEs: 'Bambu A1 · Grabado SVG o arte', subFr: 'Bambu A1 · Gravure SVG ou artwork',
      },
    ],
  },
  {
    key: 'vibe',
    it: '2. Qual è il tuo stile preferito?',
    en: '2. Which visual vibe fits you best?',
    es: '2. ¿Cuál es tu estilo favorito?',
    fr: '2. Quel style visuel préférez-vous ?',
    options: [
      {
        val: 'stealth',
        it: 'Stealth & Minimal', en: 'Stealth & Minimal',
        es: 'Stealth & Minimal', fr: 'Stealth & Minimal',
        subIt: 'Tinte scure, contrasti puliti o acciaio', subEn: 'Dark tones, crisp contrast or steel',
        subEs: 'Tonos oscuros, contraste limpio o acero', subFr: 'Tons sombres, contraste net ou acier',
      },
      {
        val: 'crystal',
        it: 'Trasparente Crystal / Ghiaccio', en: 'Translucent Crystal / Ice',
        es: 'Translúcido Crystal / Hielo', fr: 'Translucide Crystal / Glace',
        subIt: 'Resina crystal o scocche clear', subEn: 'Crystal resin or clear shells',
        subEs: 'Resina crystal o carcasas clear', subFr: 'Résine crystal ou coques clear',
      },
      {
        val: 'iconic',
        it: 'Pop & Iconico (Anime / Marvel / Retro)', en: 'Pop & Iconic (Anime / Marvel / Retro)',
        es: 'Pop & Icónico (Anime / Marvel / Retro)', fr: 'Pop & Iconique (Anime / Marvel / Rétro)',
        subIt: 'Grafiche vivaci e colori saturi', subEn: 'Bold artwork and vibrant hues',
        subEs: 'Gráficas vibrantes y colores intensos', subFr: 'Illustrations vives et couleurs franches',
      },
    ],
  },
  {
    key: 'goal',
    it: '3. Come vuoi partire oggi?',
    en: '3. How do you want to start today?',
    es: '3. ¿Cómo quieres empezar hoy?',
    fr: '3. Comment voulez-vous démarrer ?',
    options: [
      {
        val: 'sandbox',
        it: 'Voglio caricare una mia immagine subito', en: 'Upload my own artwork right now',
        es: 'Quiero subir mi propia imagen ahora', fr: 'Importer mon image tout de suite',
        subIt: 'Prova dal vivo nel Sandbox 2D', subEn: 'Live preview inside 2D Sandbox',
        subEs: 'Vista previa en el Sandbox 2D', subFr: 'Aperçu en direct dans le Sandbox 2D',
      },
      {
        val: 'gift',
        it: 'Cerco un’idea da collezione completa di Box', en: 'Looking for a collector idea + Box',
        es: 'Busco una idea de colección con Caja', fr: 'Je cherche une idée collector avec Boîte',
        subIt: 'Pezzo coordinato con espositore 3D', subEn: 'Coordinated build with 3D box',
        subEs: 'Pieza coordinada con expositor 3D', subFr: 'Pièce coordonnée avec présentoir 3D',
      },
      {
        val: 'browse',
        it: 'Voglio prima lasciarmi ispirare', en: 'I want inspiration first',
        es: 'Primero quiero inspirarme', fr: 'Je veux d’abord m’inspirer',
        subIt: 'Esplora combinazioni e progetti reali', subEn: 'Explore combos and real archive builds',
        subEs: 'Explora combinaciones y proyectos reales', subFr: 'Explorez des créations réelles',
      },
    ],
  },
];

function pickLocale(map, lang) {
  return map[lang] || map.en || map.it || '';
}

export function resolveFinderResult(finderAnswers) {
  const { category, vibe, goal } = finderAnswers;
  if (category === 'console') {
    if (vibe === 'crystal' || goal === 'browse') {
      return {
        badgeIt: 'CONSIGLIO RETROAVIA · HANDHELD',
        badgeEn: 'RETROAVIA PICK · HANDHELD',
        badgeEs: 'RECOMENDADO · CONSOLA',
        badgeFr: 'SÉLECTION · CONSOLE',
        titleIt: 'Game Boy Advance SP — Shell Custom + IPS V3',
        titleEn: 'Game Boy Advance SP — Custom Shell + IPS V3',
        titleEs: 'Game Boy Advance SP — Carcasa Custom + IPS V3',
        titleFr: 'Game Boy Advance SP — Coque Custom + IPS V3',
        descIt: 'Il re dei restauri dal banco: schermo IPS ad alta luminosità, scocca clear o a tema e possibilità di usare anche la tua console.',
        descEn: 'Workbench favorite: high-brightness IPS panel, translucent or themed shell, and optional donor-console mode.',
        descEs: 'Favorito del banco: pantalla IPS de alto brillo, carcasa translúcida o temática y opción de usar tu consola.',
        descFr: 'Favori de l’atelier : écran IPS haute luminosité, coque translucide ou à thème et mode console personnelle.',
        priceIt: 'GBA SP · Modalità IPS V3 / Console tua',
        priceEn: 'GBA SP · IPS V3 / Own-Unit Mode',
        priceEs: 'GBA SP · Modo IPS V3 / Tu Consola',
        priceFr: 'GBA SP · Mode IPS V3 / Votre Console',
        thumb: './assets/products/gba-sp-thumb.webp',
        url: `${CONFIGURATOR_BASE}/console/gba-sp`,
      };
    }
    if (vibe === 'stealth') {
      return {
        badgeIt: 'NUOVO MODELLO · GAME BOY POCKET',
        badgeEn: 'NEW MODEL · GAME BOY POCKET',
        badgeEs: 'NUEVO MODELO · GAME BOY POCKET',
        badgeFr: 'NOUVEAU MODÈLE · GAME BOY POCKET',
        titleIt: 'Game Boy Pocket — Scocca Custom o Mod',
        titleEn: 'Game Boy Pocket — Custom Shell or Mod',
        titleEs: 'Game Boy Pocket — Carcasa Custom o Mod',
        titleFr: 'Game Boy Pocket — Coque Custom ou Mod',
        descIt: 'Il classico compatto del 1996: personalizza la scocca (anche solo shell o con display IPS e USB-C) lasciando intatto il display.',
        descEn: 'The 1996 compact classic: customize the shell alone or go full IPS + USB-C with precision display masking.',
        descEs: 'El clásico compacto de 1996: personaliza solo la carcasa o añade pantalla IPS y USB-C manteniendo la máscara LCD.',
        descFr: 'Le classique compact de 1996 : personnalisez la coque seule ou passez en IPS + USB-C avec masque précis.',
        priceIt: 'GB Pocket · Console o Solo Scocca',
        priceEn: 'GB Pocket · Full Mod or Shell Only',
        priceEs: 'GB Pocket · Consola o Solo Carcasa',
        priceFr: 'GB Pocket · Mod Complet ou Coque',
        thumb: './assets/products/gb-pocket-thumb.webp',
        url: `${CONFIGURATOR_BASE}/console/gb-pocket`,
      };
    }
    return {
      badgeIt: 'CONSIGLIO RETROAVIA · POCKET RETRO',
      badgeEn: 'RETROAVIA PICK · POCKET RETRO',
      badgeEs: 'RECOMENDADO · POCKET RETRO',
      badgeFr: 'SÉLECTION · POCKET RÉTRO',
      titleIt: 'Game Boy Color — Edizione IPS Custom',
      titleEn: 'Game Boy Color — Custom IPS Edition',
      titleEs: 'Game Boy Color — Edición IPS Custom',
      titleFr: 'Game Boy Color — Édition IPS Custom',
      descIt: 'Compatto, leggero e iconico con grafiche Pokémon/anime e schermo laminato ad alta resa cromatica.',
      descEn: 'Compact and iconic with vivid anime/Pokémon artwork and crisp laminated IPS screen.',
      descEs: 'Compacto e icónico con arte anime/Pokémon y pantalla IPS laminada de gran contraste.',
      descFr: 'Compact et iconique avec visuels anime/Pokémon et écran IPS laminé très lumineux.',
      priceIt: 'GBC · Sandbox Shell & Display',
      priceEn: 'GBC · Shell & Display Sandbox',
      priceEs: 'GBC · Sandbox Carcasa & Pantalla',
      priceFr: 'GBC · Sandbox Coque & Écran',
      thumb: './assets/products/gba-color-thumb.webp',
      url: `${CONFIGURATOR_BASE}/console/gba-color`,
    };
  }

  if (category === '3d') {
    return {
      badgeIt: 'NOVITÀ SANDBOX · STAMPA BAMBU A1',
      badgeEn: 'NEW SANDBOX · BAMBU A1 PRINT',
      badgeEs: 'NOVEDAD SANDBOX · BAMBU A1',
      badgeFr: 'NOUVEAU SANDBOX · BAMBU A1',
      titleIt: 'Custodia 3D Personalizzata (4 Colori o SVG)',
      titleEn: 'Custom 3D Case (4 Colors or SVG)',
      titleEs: 'Funda 3D Personalizada (4 Colores o SVG)',
      titleFr: 'Étui 3D Personnalisé (4 Couleurs ou SVG)',
      descIt: 'Carica un’immagine (ridotta ai 4 colori AMS) oppure un file .SVG per taglio in incavo/rilievo con anteprima PLA dal vivo.',
      descEn: 'Upload artwork (auto-mapped up to 4 AMS colors) or an .SVG file for recessed/raised engraving with live PLA tinting.',
      descEs: 'Sube una imagen (reducida a 4 colores AMS) o un archivo .SVG para grabado en relieve o bajorrelieve en PLA.',
      descFr: 'Importez une image (4 couleurs AMS auto) ou un fichier .SVG pour gravure en relief/creux sur PLA en direct.',
      priceIt: 'Custodie 3D · SP / Color / Pocket / GBA',
      priceEn: '3D Cases · SP / Color / Pocket / GBA',
      priceEs: 'Fundas 3D · SP / Color / Pocket / GBA',
      priceFr: 'Étuis 3D · SP / Color / Pocket / GBA',
      thumb: './assets/gallery/pokemon-3d-cases-trio.webp',
      cover: true,
      url: `${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`,
    };
  }

  if (vibe === 'crystal') {
    return {
      badgeIt: 'NUOVA EDIZIONE · SERIE WS CRYSTAL',
      badgeEn: 'NEW EDITION · WS CRYSTAL SERIES',
      badgeEs: 'NUEVA EDICIÓN · SERIE WS CRYSTAL',
      badgeFr: 'NOUVELLE ÉDITION · SÉRIE WS CRYSTAL',
      titleIt: 'Casio F-91WS-7 — Trasparente Crystal',
      titleEn: 'Casio F-91WS-7 — Translucent Crystal',
      titleEs: 'Casio F-91WS-7 — Translúcido Crystal',
      titleFr: 'Casio F-91WS-7 — Translucide Crystal',
      descIt: 'Cassa e cinturino traslucidi che esaltano i quadranti luminosi e le grafiche retro con effetto ghiaccio unico.',
      descEn: 'Translucent resin case & strap highlighting luminous custom dials with an unmistakable ice aesthetic.',
      descEs: 'Caja y correa translúcidas que realzan esferas luminosas y gráficos retro con efecto hielo.',
      descFr: 'Boîtier et bracelet translucides mettant en valeur les cadrans lumineux avec un effet glacé unique.',
      priceIt: 'F-91WS-7 · Sandbox + Box 3D',
      priceEn: 'F-91WS-7 · Sandbox + 3D Box',
      priceEs: 'F-91WS-7 · Sandbox + Caja 3D',
      priceFr: 'F-91WS-7 · Sandbox + Boîte 3D',
      thumb: './assets/gallery/casio-zelda.webp',
      cover: true,
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91ws-7`,
    };
  }

  if (vibe === 'stealth' && goal === 'gift') {
    return {
      badgeIt: 'EDIZIONE ACCIAIO · COLLEZIONE',
      badgeEn: 'STEEL EDITION · COLLECTOR',
      badgeEs: 'EDICIÓN ACERO · COLECCIÓN',
      badgeFr: 'ÉDITION ACIER · COLLECTION',
      titleIt: 'Casio A158WA-1 — Acciaio Vintage + Box 3D',
      titleEn: 'Casio A158WA-1 — Vintage Steel + 3D Box',
      titleEs: 'Casio A158WA-1 — Acero Vintage + Caja 3D',
      titleFr: 'Casio A158WA-1 — Acier Vintage + Boîte 3D',
      descIt: 'Bracciale in acciaio inossidabile e quadrante personalizzato con leggibilità LCD intatta, perfetto abbinato a un Box 3D.',
      descEn: 'Stainless steel bracelet and custom dial with crisp LCD readability, ideal paired with a matching 3D Box.',
      descEs: 'Correa de acero inoxidable y esfera personalizada con lectura LCD intacta, ideal junto a una Caja 3D.',
      descFr: 'Bracelet en acier inoxydable et cadran personnalisé avec lisibilité LCD préservée, idéal avec boîte 3D.',
      priceIt: 'A158WA-1 · Serie Acciaio 2D/3D',
      priceEn: 'A158WA-1 · Steel Series 2D/3D',
      priceEs: 'A158WA-1 · Serie Acero 2D/3D',
      priceFr: 'A158WA-1 · Série Acier 2D/3D',
      thumb: './assets/products/casio-a158w-thumb.webp',
      url: `${CONFIGURATOR_BASE}/orologi/casio-a158w`,
    };
  }

  if (vibe === 'stealth') {
    return {
      badgeIt: 'NUOVA EDIZIONE · MATTE BLACK',
      badgeEn: 'NEW EDITION · MATTE BLACK',
      badgeEs: 'NUEVA EDICIÓN · MATTE BLACK',
      badgeFr: 'NOUVELLE ÉDITION · MATTE BLACK',
      titleIt: 'Casio F-91WB-1A — Nero Opaco Minimal',
      titleEn: 'Casio F-91WB-1A — Minimal Matte Black',
      titleEs: 'Casio F-91WB-1A — Negro Mate Minimal',
      titleFr: 'Casio F-91WB-1A — Noir Mat Minimal',
      descIt: 'Look pulitissimo senza scritte esterne superflue: cornice ideale per esaltare grafiche scure come Doctor Doom o Batman.',
      descEn: 'Clean minimalist bezel that frames dark artwork like Doctor Doom or stealth themes cleanly.',
      descEs: 'Bisel minimalista sin textos sobrantes, perfecto para resaltar diseños oscuros o stealth.',
      descFr: 'Lunette épurée idéale pour sublimer les illustrations sombres ou minimalistes.',
      priceIt: 'F-91WB-1A · Sandbox Matte Black',
      priceEn: 'F-91WB-1A · Matte Black Sandbox',
      priceEs: 'F-91WB-1A · Sandbox Negro Mate',
      priceFr: 'F-91WB-1A · Sandbox Noir Mat',
      thumb: './assets/products/casio-f91w-thumb.webp',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91wb-1a`,
    };
  }

  if (goal === 'sandbox') {
    return {
      badgeIt: 'IL CLASSICO INTRAMONTABILE',
      badgeEn: 'TIMELESS CLASSIC',
      badgeEs: 'EL CLÁSICO ATEMPORAL',
      badgeFr: 'LE CLASSIQUE INTEMPOREL',
      titleIt: 'Casio F-91W-1 — Il Classico da Personalizzare',
      titleEn: 'Casio F-91W-1 — Classic Custom Edition',
      titleEs: 'Casio F-91W-1 — Clásico Personalizable',
      titleFr: 'Casio F-91W-1 — Édition Classique Custom',
      descIt: 'L’icona degli anni ’90: leggero, affidabile e pronto per testare qualsiasi immagine o scritta nel Sandbox 2D.',
      descEn: 'The 90s icon: lightweight, timeless, and ready to preview your artwork or custom caption in the 2D Sandbox.',
      descEs: 'El icono de los 90: ligero, fiable y listo para probar cualquier imagen o texto en el Sandbox 2D.',
      descFr: 'L’icône des années 90 : légère, fiable et prête à tester n’importe quel visuel dans le Sandbox 2D.',
      priceIt: 'F-91W-1 · Sandbox 2D Gratis',
      priceEn: 'F-91W-1 · Free 2D Sandbox',
      priceEs: 'F-91W-1 · Sandbox 2D Gratis',
      priceFr: 'F-91W-1 · Sandbox 2D Gratuit',
      thumb: './assets/products/casio-f91w-thumb.webp',
      url: `${CONFIGURATOR_BASE}/orologi/casio-f91w`,
    };
  }

  return {
    badgeIt: 'NUOVA EDIZIONE · SERIE MATTE BLU',
    badgeEn: 'NEW EDITION · MATTE BLUE SERIES',
    badgeEs: 'NUEVA EDICIÓN · AZUL MATE',
    badgeFr: 'NOUVELLE ÉDITION · BLEU MAT',
    titleIt: 'Casio F-91WB-2A1 — Blu Opaco Pop',
    titleEn: 'Casio F-91WB-2A1 — Pop Matte Blue',
    titleEs: 'Casio F-91WB-2A1 — Azul Mate Pop',
    titleFr: 'Casio F-91WB-2A1 — Bleu Mat Pop',
    descIt: 'Colore intenso dal fascino moderno, pensato per grafiche Pokémon, Spider-Man o One Piece dal contrasto spettacolare.',
    descEn: 'Bold matte blue finish tailored for Pokémon, Spider-Man, or One Piece dial builds.',
    descEs: 'Acabado azul mate intenso pensado para diseños Pokémon, Spider-Man o One Piece.',
    descFr: 'Finition bleu mat intense pensée pour les cadrans Pokémon, Spider-Man ou One Piece.',
    priceIt: 'F-91WB-2A1 · Sandbox Matte Pop',
    priceEn: 'F-91WB-2A1 · Matte Pop Sandbox',
    priceEs: 'F-91WB-2A1 · Sandbox Azul Mate',
    priceFr: 'F-91WB-2A1 · Sandbox Bleu Mat',
    thumb: './assets/products/casio-f91w-thumb.webp',
    url: `${CONFIGURATOR_BASE}/orologi/casio-f91wb-2a1`,
  };
}

export function getGalleryText(item, field, lang) {
  if (!item) return '';
  if (field === 'cap') return pickLocale({ it: item.capIt, en: item.capEn, es: item.capEs, fr: item.capFr }, lang);
  if (field === 'alt') return pickLocale({ it: item.altIt, en: item.altEn, es: item.altEs, fr: item.altFr }, lang);
  if (field === 'specs') return pickLocale(item.specs || {}, lang) || [];
  return '';
}

export function getFinderText(res, field, lang) {
  if (!res) return '';
  if (field === 'badge') return pickLocale({ it: res.badgeIt, en: res.badgeEn, es: res.badgeEs, fr: res.badgeFr }, lang);
  if (field === 'title') return pickLocale({ it: res.titleIt, en: res.titleEn, es: res.titleEs, fr: res.titleFr }, lang);
  if (field === 'desc') return pickLocale({ it: res.descIt, en: res.descEn, es: res.descEs, fr: res.descFr }, lang);
  if (field === 'price') return pickLocale({ it: res.priceIt, en: res.priceEn, es: res.priceEs, fr: res.priceFr }, lang);
  return '';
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
  switch (cat) {
    case 'gameboy':
      return {
        label: pickLocale({ it: 'Shell Game Boy', en: 'Game Boy Shell', es: 'Carcasa Game Boy', fr: 'Coque Game Boy' }, lang),
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2"/><rect width="8" height="6" x="8" y="5" rx="1"/><line x1="9" x2="9" y1="14" y2="18"/><line x1="7" x2="11" y1="16" y2="16"/><circle cx="15" cy="15" r="0.8"/><circle cx="15" cy="17.5" r="0.8"/></svg>',
      };
    case '3d':
      return {
        label: pickLocale({ it: 'Stampa 3D', en: '3D Print', es: 'Impresión 3D', fr: 'Impression 3D' }, lang),
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
      };
    case 'other':
      return {
        label: pickLocale({ it: 'Altro Concept', en: 'Custom Concept', es: 'Otro Concepto', fr: 'Autre Concept' }, lang),
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v3"/><path d="M18.36 5.64 16.24 7.76"/><path d="M21 12h-3"/><path d="M18.36 18.36l-2.12-2.12"/><path d="M12 21v-3"/><path d="M5.64 18.36l2.12-2.12"/><path d="M3 12h3"/><path d="M5.64 5.64l2.12 2.12"/></svg>',
      };
    default:
      return {
        label: pickLocale({ it: 'Quadrante Casio', en: 'Casio Dial', es: 'Esfera Casio', fr: 'Cadran Casio' }, lang),
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="12" x="6" y="6" rx="2"/><path d="M9 6V2h6v4"/><path d="M9 18v4h6v-4"/><path d="M9.5 12h5"/></svg>',
      };
  }
}

export function getRoundLabel(roundNum, totalRounds, lang) {
  const l = lang === true ? 'en' : lang === false ? 'it' : (lang || 'it');
  const remaining = Math.max(0, totalRounds - roundNum);
  if (remaining === 0) return pickLocale({ it: 'Gran Finale', en: 'Grand Final', es: 'Gran Final', fr: 'Grande Finale' }, l);
  if (remaining === 1) return pickLocale({ it: 'Semifinali', en: 'Semifinals', es: 'Semifinales', fr: 'Demi-finales' }, l);
  if (remaining === 2) return pickLocale({ it: 'Quarti di Finale', en: 'Quarterfinals', es: 'Cuartos de Final', fr: 'Quarts de finale' }, l);
  if (remaining === 3) return pickLocale({ it: 'Ottavi', en: 'Round of 16', es: 'Octavos', fr: 'Huitièmes' }, l);
  return `Round ${roundNum}`;
}
