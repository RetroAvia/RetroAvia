import {
  COLLECTOR_KIT_ITEMS,
  CONFIGURATOR_BASE,
  GALLERY_DATA,
  SUPPORT_URL,
  getGalleryText,
} from './catalog-data.js?v=27';
import { I18N } from './i18n.js?v=27';

const FAV_KEY = 'retroavia_favorites_v1';
const NUDGE_KEY = 'retroavia_nudge_seen_v1';
const WELCOME_KEY = 'retroavia_welcome_dismissed_v1';

const KIT_SCHEMATICS = {
  sleeve: `
    <svg class="kit-schematic" viewBox="0 0 320 200" fill="none" role="img" aria-label="Box Sleeve 3 Lati blueprint">
      <rect x="14" y="18" width="292" height="164" rx="14" fill="rgba(16,12,11,0.8)" stroke="rgba(242,188,82,0.22)"/>
      <rect x="30" y="54" width="16" height="92" rx="3" fill="rgba(255,236,204,0.05)" stroke="rgba(242,188,82,0.4)" stroke-dasharray="3 2"/>
      <rect x="46" y="54" width="76" height="92" rx="3" fill="rgba(217,45,52,0.16)" stroke="#d92d34" stroke-width="1.5"/>
      <rect x="122" y="54" width="76" height="92" rx="3" fill="rgba(242,188,82,0.16)" stroke="#f2bc52" stroke-width="2"/>
      <rect x="198" y="54" width="76" height="92" rx="3" fill="rgba(217,45,52,0.16)" stroke="#d92d34" stroke-width="1.5"/>
      <rect x="274" y="54" width="16" height="92" rx="3" fill="rgba(255,236,204,0.05)" stroke="rgba(242,188,82,0.4)" stroke-dasharray="3 2"/>
      <text x="84" y="104" text-anchor="middle" fill="#fcf7f0" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">LEFT</text>
      <text x="160" y="96" text-anchor="middle" fill="#f2bc52" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">TOP LID</text>
      <text x="160" y="112" text-anchor="middle" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="8">6.6 cm</text>
      <text x="236" y="104" text-anchor="middle" fill="#fcf7f0" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">RIGHT</text>
      <text x="160" y="166" text-anchor="middle" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.2">26.0 × 9.1 CM · 600 DPI</text>
    </svg>`,
  card: `
    <svg class="kit-schematic" viewBox="0 0 320 200" fill="none" role="img" aria-label="Collector Card 5x5.5cm blueprint">
      <rect x="14" y="18" width="292" height="164" rx="14" fill="rgba(16,12,11,0.8)" stroke="rgba(242,188,82,0.22)"/>
      <rect x="92" y="34" width="136" height="132" rx="12" fill="#181311" stroke="#f2bc52" stroke-width="2"/>
      <rect x="104" y="46" width="112" height="108" rx="7" fill="#0c0909" stroke="rgba(255,236,204,0.16)"/>
      <rect x="116" y="58" width="44" height="12" rx="6" fill="rgba(217,45,52,0.28)" stroke="#d92d34"/>
      <text x="138" y="67" text-anchor="middle" fill="#fcf7f0" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700">#001</text>
      <rect x="172" y="58" width="32" height="32" rx="4" fill="#fcf7f0"/>
      <rect x="176" y="62" width="10" height="10" fill="#080606"/>
      <rect x="190" y="62" width="10" height="10" fill="#080606"/>
      <rect x="176" y="76" width="10" height="10" fill="#080606"/>
      <rect x="192" y="78" width="6" height="6" fill="#080606"/>
      <text x="116" y="114" fill="#f2bc52" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">RETROAVIA</text>
      <text x="116" y="128" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="7.5">COLLECTOR ARCHIVE</text>
      <line x1="116" y1="138" x2="204" y2="138" stroke="rgba(242,188,82,0.35)"/>
      <text x="160" y="176" text-anchor="middle" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.2">5.0 × 5.5 CM · SERIAL + QR</text>
    </svg>`,
  stand: `
    <svg class="kit-schematic" viewBox="0 0 320 200" fill="none" role="img" aria-label="Folding display stand blueprint">
      <rect x="14" y="18" width="292" height="164" rx="14" fill="rgba(16,12,11,0.8)" stroke="rgba(242,188,82,0.22)"/>
      <path d="M108 148 L142 52 L178 52 L212 148 Z" fill="rgba(242,188,82,0.12)" stroke="#f2bc52" stroke-width="1.8"/>
      <path d="M126 144 L148 76 L172 76 L194 144" stroke="rgba(255,236,204,0.28)" stroke-dasharray="4 3"/>
      <rect x="116" y="64" width="88" height="72" rx="8" fill="#181311" stroke="#d92d34" stroke-width="1.8" transform="rotate(-4 160 100)"/>
      <text x="160" y="99" text-anchor="middle" fill="#f2bc52" font-family="Space Grotesk, sans-serif" font-size="10" font-weight="700" transform="rotate(-4 160 100)">CARD STAND</text>
      <text x="160" y="114" text-anchor="middle" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="7.5" transform="rotate(-4 160 100)">FOLD · NO GLUE</text>
      <line x1="88" y1="150" x2="232" y2="150" stroke="rgba(242,188,82,0.45)" stroke-width="2"/>
      <text x="160" y="170" text-anchor="middle" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.2">DIE-CUT CARDBOARD DISPLAY</text>
    </svg>`,
  tag: `
    <svg class="kit-schematic" viewBox="0 0 320 200" fill="none" role="img" aria-label="Technical hang tag blueprint">
      <rect x="14" y="18" width="292" height="164" rx="14" fill="rgba(16,12,11,0.8)" stroke="rgba(242,188,82,0.22)"/>
      <path d="M160 28 C160 39, 152 45, 146 54" stroke="#f2bc52" stroke-width="2" stroke-linecap="round"/>
      <path d="M98 64 L134 46 L186 46 L222 64 L222 152 L98 152 Z" fill="#181311" stroke="#f2bc52" stroke-width="2"/>
      <circle cx="160" cy="62" r="5" fill="#080606" stroke="#f2bc52" stroke-width="1.5"/>
      <text x="160" y="88" text-anchor="middle" fill="#d92d34" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" letter-spacing="1.2">BENCH SPECS</text>
      <line x1="114" y1="98" x2="206" y2="98" stroke="rgba(255,236,204,0.18)"/>
      <text x="114" y="114" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="7.5">REF: F-91W / A158W</text>
      <text x="114" y="128" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="7.5">DIAL: CUSTOM LCD</text>
      <text x="114" y="142" fill="#f2bc52" font-family="JetBrains Mono, monospace" font-size="7.5">SER: RA-2026-001</text>
      <text x="160" y="170" text-anchor="middle" fill="#d2c4b4" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="1.2">TECHNICAL HANG TAG</text>
    </svg>`,
};

function readFavorites() {
  try {
    const raw = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    const validSlugs = new Set(GALLERY_DATA.map((g) => g.slug));
    return raw.filter((s) => typeof s === 'string' && validSlugs.has(s));
  } catch {
    return [];
  }
}

function writeFavorites(list) {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
  } catch {
    /* ignore storage errors */
  }
}

export function initAutomations({
  getLang,
  track,
  showToast,
  copyText,
  openStudio,
  openLightbox,
  getLastQuizResult,
}) {
  let favorites = readFavorites();
  let galleryZoomCount = 0;
  let lastZoomCategory = 'casio';
  let activeKitId = 'sleeve';
  let nudgeVisible = false;
  let nudgeTimer = null;
  let studioPreconnected = false;
  const favSubscribers = new Set();

  const dict = () => I18N[getLang()] || I18N.en;

  /* ---------- 1. Speculative Studio Preconnect ---------- */
  function ensureStudioPreconnect() {
    if (studioPreconnected) return;
    studioPreconnected = true;
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = CONFIGURATOR_BASE;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }
  const onStudioIntent = (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (target?.closest('[data-studio-url], #lightboxCta')) ensureStudioPreconnect();
  };
  document.addEventListener('pointerenter', onStudioIntent, { capture: true, passive: true });
  document.addEventListener('touchstart', onStudioIntent, { capture: true, passive: true });

  /* ---------- 2. Favorites State Manager ---------- */
  function syncFavoriteUi() {
    const favSet = new Set(favorites);
    const count = favorites.length;
    const badge = document.getElementById('favCountBadge');
    const headerBtn = document.getElementById('favOpenBtn');
    const dockBadge = document.getElementById('desktopDockFavCount');
    const dockFavBtn = document.getElementById('desktopDockFavBtn');
    const filterCount = document.getElementById('favFilterCount');
    const savedFilterPill = document.querySelector('.filter-pill[data-filter="saved"]');

    if (badge) badge.textContent = String(count);
    if (headerBtn) headerBtn.classList.toggle('has-items', count > 0);
    if (dockBadge) dockBadge.textContent = String(count);
    if (dockFavBtn) dockFavBtn.classList.toggle('has-items', count > 0);
    if (filterCount) filterCount.textContent = String(count);
    if (savedFilterPill) savedFilterPill.hidden = count === 0 && !savedFilterPill.classList.contains('is-active');

    const d = dict();
    document.querySelectorAll('.gallery-card[data-lightbox-index]').forEach((card) => {
      const idx = Number(card.getAttribute('data-lightbox-index') || -1);
      const item = GALLERY_DATA[idx];
      const saved = Boolean(item && favSet.has(item.slug));
      card.classList.toggle('is-saved', saved);
      card.setAttribute('data-saved', saved ? 'true' : 'false');
      const saveBtn = card.querySelector('.gqa-save');
      if (saveBtn) {
        saveBtn.classList.toggle('is-saved', saved);
        saveBtn.setAttribute('aria-pressed', String(saved));
        const lbl = saveBtn.querySelector('.gqa-label');
        if (lbl) lbl.textContent = saved ? (d.lightboxSaved || 'Salvato') : (d.lightboxSave || 'Salva');
      }
    });

    favSubscribers.forEach((fn) => fn(favorites));
  }

  function toggleFavorite(slug) {
    if (!slug) return false;
    const exists = favorites.includes(slug);
    favorites = exists ? favorites.filter((s) => s !== slug) : [...favorites, slug];
    writeFavorites(favorites);
    syncFavoriteUi();
    renderFavoritesDialog();
    track(exists ? 'fav_remove' : 'fav_add', undefined, { item: slug });
    if (!exists && favorites.length === 2) {
      maybeShowNudge('fav');
    }
    return !exists;
  }

  function clearFavorites() {
    favorites = [];
    writeFavorites(favorites);
    syncFavoriteUi();
    renderFavoritesDialog();
    const activeSaved = document.querySelector('.filter-pill[data-filter="saved"].is-active');
    if (activeSaved) {
      document.querySelector('.filter-pill[data-filter="all"]')?.click();
    }
  }

  function buildIdeaBrief() {
    const lang = getLang();
    const d = dict();
    const items = favorites
      .map((slug) => GALLERY_DATA.find((g) => g.slug === slug))
      .filter(Boolean);
    const lines = [d.favBriefHeading || 'Hi @retroavia_!'];
    items.forEach((item, i) => {
      const base = `${window.location.origin}${window.location.pathname}`;
      lines.push(`${i + 1}. ${getGalleryText(item, 'cap', lang)} (${item.model}) — ${base}?item=${item.slug}#gallery`);
    });
    const quizRes = getLastQuizResult?.();
    if (quizRes) {
      lines.push('');
      lines.push(`${d.favBriefQuiz || 'Quiz match:'} ${quizRes}`);
    }
    lines.push('');
    lines.push(d.favBriefFooter || '');
    return lines.join('\n').trim();
  }

  function renderFavoritesDialog() {
    const listEl = document.getElementById('favItemsList');
    const emptyEl = document.getElementById('favEmptyState');
    const actionsEl = document.getElementById('favDialogActions');
    const briefBox = document.getElementById('favBriefPreview');
    if (!listEl || !emptyEl || !actionsEl) return;

    const lang = getLang();
    const items = favorites
      .map((slug) => ({ idx: GALLERY_DATA.findIndex((g) => g.slug === slug), item: GALLERY_DATA.find((g) => g.slug === slug) }))
      .filter((x) => x.item && x.idx >= 0);

    if (!items.length) {
      emptyEl.hidden = false;
      listEl.replaceChildren();
      actionsEl.hidden = true;
      if (briefBox) briefBox.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    actionsEl.hidden = false;
    if (briefBox) {
      briefBox.hidden = false;
      briefBox.textContent = buildIdeaBrief();
    }

    const frag = document.createDocumentFragment();
    items.forEach(({ idx, item }) => {
      const row = document.createElement('div');
      row.className = 'fav-item-row';

      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'fav-item-main';
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = getGalleryText(item, 'alt', lang);
      img.width = 56;
      img.height = 56;
      img.loading = 'lazy';
      img.decoding = 'async';
      const info = document.createElement('span');
      info.className = 'fav-item-info';
      const title = document.createElement('strong');
      title.textContent = getGalleryText(item, 'cap', lang);
      const sub = document.createElement('small');
      sub.textContent = item.model;
      info.append(title, sub);
      thumbBtn.append(img, info);
      thumbBtn.addEventListener('click', () => {
        document.getElementById('favoritesDialog')?.close();
        openLightbox(idx);
      });

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'fav-item-remove';
      removeBtn.setAttribute('aria-label', `${dict().closeLabel || 'Remove'} ${getGalleryText(item, 'cap', lang)}`);
      removeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
      removeBtn.addEventListener('click', () => toggleFavorite(item.slug));

      row.append(thumbBtn, removeBtn);
      frag.appendChild(row);
    });
    listEl.replaceChildren(frag);
  }

  function openFavorites() {
    const dlg = document.getElementById('favoritesDialog');
    if (!dlg) return;
    renderFavoritesDialog();
    track('fav_open', undefined, { count: favorites.length });
    if (!dlg.open) dlg.showModal();
  }

  document.getElementById('favOpenBtn')?.addEventListener('click', openFavorites);
  document.getElementById('favCloseBtn')?.addEventListener('click', () => {
    document.getElementById('favoritesDialog')?.close();
  });
  document.getElementById('favClearBtn')?.addEventListener('click', clearFavorites);
  document.getElementById('favCopyBriefBtn')?.addEventListener('click', async () => {
    if (!favorites.length) return;
    if (await copyText(buildIdeaBrief())) {
      track('fav_brief_copy', undefined, { count: favorites.length });
      showToast(dict().favCopiedBrief || 'Idea Brief copied!');
    }
  });

  /* ---------- 3. Interactive 4-Accessory Collector Kit Explorer ---------- */
  function renderKitExplorer() {
    const stage = document.getElementById('kitStage');
    const tabs = document.querySelectorAll('#kitTabs [data-kit-id]');
    if (!stage || !tabs.length) return;
    const lang = getLang();
    const item = COLLECTOR_KIT_ITEMS.find((x) => x.id === activeKitId) || COLLECTOR_KIT_ITEMS[0];

    tabs.forEach((btn) => {
      const isAct = btn.getAttribute('data-kit-id') === item.id;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
      btn.setAttribute('tabindex', isAct ? '0' : '-1');
    });

    const title = item.title[lang] || item.title.en;
    const subtitle = item.subtitle[lang] || item.subtitle.en;
    const desc = item.desc[lang] || item.desc.en;
    const tags = item.tags[lang] || item.tags.en || [];

    stage.innerHTML = `
      <div class="kit-stage-visual">${KIT_SCHEMATICS[item.id] || ''}</div>
      <div class="kit-stage-copy">
        <span class="kit-code-pill">${item.code}</span>
        <h3 class="kit-stage-title"></h3>
        <p class="kit-stage-sub"></p>
        <p class="kit-stage-desc"></p>
        <div class="kit-stage-tags"></div>
      </div>
    `;
    stage.querySelector('.kit-stage-title').textContent = title;
    stage.querySelector('.kit-stage-sub').textContent = subtitle;
    stage.querySelector('.kit-stage-desc').textContent = desc;
    const tagsEl = stage.querySelector('.kit-stage-tags');
    tags.forEach((t) => {
      const chip = document.createElement('span');
      chip.className = 'eco-chip';
      chip.textContent = t;
      tagsEl.appendChild(chip);
    });
  }

  const kitTabsContainer = document.getElementById('kitTabs');
  if (kitTabsContainer) {
    const kitBtns = Array.from(kitTabsContainer.querySelectorAll('[data-kit-id]'));
    kitBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-kit-id');
        if (!id || id === activeKitId) return;
        activeKitId = id;
        renderKitExplorer();
        track('kit_inspect', undefined, { part: id });
      });
      btn.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % kitBtns.length;
        if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + kitBtns.length) % kitBtns.length;
        if (nextIdx >= 0) {
          e.preventDefault();
          kitBtns[nextIdx].focus();
          kitBtns[nextIdx].click();
        }
      });
    });
  }

  /* ---------- 4. Source-Aware Welcome Ribbon ---------- */
  function detectSourceGroup() {
    const ctx = window.RetroAviaAnalytics?.getContext?.() || {};
    let qsSource = '';
    try {
      const qs = new URLSearchParams(window.location.search);
      qsSource = `${qs.get('utm_source') || ''} ${qs.get('ref') || ''}`;
    } catch {
      /* ignore */
    }
    const raw = `${qsSource} ${ctx.us || ''} ${ctx.ref || ''} ${document.referrer || ''}`.toLowerCase();
    if (/instagram|\big\b/.test(raw)) return 'instagram';
    if (/pinterest|pin\.it/.test(raw)) return 'pinterest';
    if (/tiktok|youtube|facebook/.test(raw)) return 'social';
    return '';
  }

  function renderWelcomeRibbon() {
    const wrap = document.getElementById('smartWelcomePill');
    if (!wrap) return;
    try {
      if (sessionStorage.getItem(WELCOME_KEY) === '1') {
        wrap.hidden = true;
        return;
      }
    } catch {
      /* ignore */
    }
    const source = detectSourceGroup();
    if (!source) {
      wrap.hidden = true;
      return;
    }
    const d = dict();
    const textEl = document.getElementById('smartWelcomeText');
    const ctaEl = document.getElementById('smartWelcomeCta');
    if (textEl) {
      textEl.textContent = source === 'instagram' ? d.welcomeIg : source === 'pinterest' ? d.welcomePin : d.welcomeSocial;
    }
    if (ctaEl) {
      ctaEl.textContent = source === 'pinterest' ? d.welcomeCtaGallery : d.welcomeCtaSandbox;
    }
    wrap.dataset.source = source;
    wrap.hidden = false;
  }

  document.getElementById('smartWelcomeCta')?.addEventListener('click', () => {
    const src = document.getElementById('smartWelcomePill')?.dataset.source || 'social';
    track('welcome_cta', undefined, { source: src });
    if (src === 'pinterest') {
      document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      openStudio(`${CONFIGURATOR_BASE}/`);
    }
  });
  document.getElementById('smartWelcomeClose')?.addEventListener('click', () => {
    const wrap = document.getElementById('smartWelcomePill');
    if (wrap) wrap.hidden = true;
    try { sessionStorage.setItem(WELCOME_KEY, '1'); } catch { /* ignore */ }
  });

  /* ---------- 5. Intent-Triggered Smart Collector Nudge ---------- */
  function hideNudge() {
    const el = document.getElementById('smartNudge');
    if (el) {
      el.classList.remove('is-open');
      setTimeout(() => { el.hidden = true; }, 220);
    }
    nudgeVisible = false;
    if (nudgeTimer) {
      clearTimeout(nudgeTimer);
      nudgeTimer = null;
    }
  }

  function maybeShowNudge(kind) {
    try {
      if (sessionStorage.getItem(NUDGE_KEY) === '1') return;
    } catch {
      /* ignore */
    }
    const el = document.getElementById('smartNudge');
    if (!el || nudgeVisible) return;
    if (document.querySelector('dialog[open]')) return;

    const d = dict();
    const titleEl = document.getElementById('smartNudgeTitle');
    const descEl = document.getElementById('smartNudgeDesc');
    const ctaEl = document.getElementById('smartNudgeCta');
    const secEl = document.getElementById('smartNudgeSec');
    if (!titleEl || !descEl || !ctaEl || !secEl) return;

    const mode = kind === 'fav' ? 'fav' : lastZoomCategory;
    if (mode === 'fav') {
      titleEl.textContent = d.nudgeFavTitle;
      descEl.textContent = d.nudgeFavDesc;
      ctaEl.textContent = d.nudgeCtaFav;
      ctaEl.dataset.nudgeAction = 'fav';
      secEl.hidden = true;
    } else if (mode === '3d') {
      titleEl.textContent = d.nudge3dTitle;
      descEl.textContent = d.nudge3dDesc;
      ctaEl.textContent = d.nudgeCtaSandbox;
      ctaEl.dataset.nudgeAction = 'studio-3d';
      secEl.textContent = d.nudgeCtaKofi;
      secEl.href = SUPPORT_URL;
      secEl.hidden = false;
    } else if (mode === 'gameboy') {
      titleEl.textContent = d.nudgeGbTitle;
      descEl.textContent = d.nudgeGbDesc;
      ctaEl.textContent = d.nudgeCtaSandbox;
      ctaEl.dataset.nudgeAction = 'studio-gb';
      secEl.hidden = true;
    } else {
      titleEl.textContent = d.nudgeCasioTitle;
      descEl.textContent = d.nudgeCasioDesc;
      ctaEl.textContent = d.nudgeCtaSandbox;
      ctaEl.dataset.nudgeAction = 'studio-casio';
      secEl.hidden = true;
    }

    try { sessionStorage.setItem(NUDGE_KEY, '1'); } catch { /* ignore */ }
    el.hidden = false;
    nudgeVisible = true;
    requestAnimationFrame(() => el.classList.add('is-open'));
    track('nudge_shown', undefined, { mode });
    nudgeTimer = setTimeout(hideNudge, 14000);
  }

  document.getElementById('smartNudgeClose')?.addEventListener('click', hideNudge);
  document.getElementById('smartNudgeCta')?.addEventListener('click', (e) => {
    const action = e.currentTarget.dataset.nudgeAction || 'studio-casio';
    track('nudge_click', undefined, { action });
    hideNudge();
    if (action === 'fav') openFavorites();
    else if (action === 'studio-3d') openStudio(`${CONFIGURATOR_BASE}/custodie-3d/case-gba-sp`);
    else if (action === 'studio-gb') openStudio(`${CONFIGURATOR_BASE}/console/gba-sp`);
    else openStudio(`${CONFIGURATOR_BASE}/orologi/casio-f91w`);
  });

  function onGalleryZoom(category) {
    galleryZoomCount += 1;
    if (category) lastZoomCategory = category;
  }

  function onLightboxClose() {
    if (galleryZoomCount >= 3) {
      setTimeout(() => maybeShowNudge('zoom'), 650);
    }
  }

  /* ---------- 2b. Desktop Gallery Hover Quick-Actions ---------- */
  function injectGalleryQuickActions() {
    const d = dict();
    document.querySelectorAll('.gallery-card[data-lightbox-index]').forEach((card) => {
      if (card.querySelector('.gallery-quick-actions')) return;
      const idx = Number(card.getAttribute('data-lightbox-index') || -1);
      const item = GALLERY_DATA[idx];
      if (!item) return;
      const isGalleryLink = item.url.includes('/Galleria');

      const bar = document.createElement('div');
      bar.className = 'gallery-quick-actions';

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'gqa-btn gqa-save';
      saveBtn.setAttribute('data-fav-slug', item.slug);
      saveBtn.setAttribute('aria-pressed', 'false');
      saveBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg><span class="gqa-label"></span>`;
      saveBtn.querySelector('.gqa-label').textContent = d.lightboxSave || 'Salva';
      saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const nowSaved = toggleFavorite(item.slug);
        if (nowSaved) showToast(dict().lightboxSaved || 'Salvato');
      });

      const sandboxLink = document.createElement('a');
      sandboxLink.className = 'gqa-btn gqa-sandbox';
      sandboxLink.href = item.url;
      sandboxLink.setAttribute('data-studio-url', item.url);
      sandboxLink.target = '_blank';
      sandboxLink.rel = 'noopener noreferrer';
      sandboxLink.setAttribute('data-track-label', isGalleryLink ? 'gallery-hover-gallery' : 'gallery-hover-sandbox');
      sandboxLink.setAttribute('data-gqa-kind', isGalleryLink ? 'gallery' : 'sandbox');
      sandboxLink.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><circle cx="9" cy="12" r="2.2"/><path d="M4 6h16"/><path d="M4 18h16"/></svg><span class="gqa-label"></span>`;
      sandboxLink.querySelector('.gqa-label').textContent = isGalleryLink
        ? (d.galleryQuickGallery || 'Galleria')
        : (d.galleryQuickSandbox || 'Sandbox 2D');
      sandboxLink.addEventListener('click', (e) => {
        e.stopPropagation();
      });

      bar.append(saveBtn, sandboxLink);
      card.appendChild(bar);
    });
  }

  function refreshGalleryQuickLabels() {
    const d = dict();
    document.querySelectorAll('.gallery-quick-actions .gqa-sandbox').forEach((link) => {
      const kind = link.getAttribute('data-gqa-kind');
      const lbl = link.querySelector('.gqa-label');
      if (lbl) {
        lbl.textContent = kind === 'gallery'
          ? (d.galleryQuickGallery || 'Galleria')
          : (d.galleryQuickSandbox || 'Sandbox 2D');
      }
    });
    syncFavoriteUi();
  }

  function renderLanguage() {
    renderKitExplorer();
    renderWelcomeRibbon();
    refreshGalleryQuickLabels();
    if (document.getElementById('favoritesDialog')?.open) {
      renderFavoritesDialog();
    }
  }

  // Initial render
  injectGalleryQuickActions();
  syncFavoriteUi();
  renderKitExplorer();
  renderWelcomeRibbon();

  return {
    getFavorites: () => [...favorites],
    isFavorite: (slug) => favorites.includes(slug),
    toggleFavorite,
    clearFavorites,
    openFavorites,
    onFavoritesChange: (fn) => favSubscribers.add(fn),
    onGalleryZoom,
    onLightboxClose,
    renderLanguage,
    renderKitExplorer,
  };
}
