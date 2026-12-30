import { CONFIGURATOR_BASE, EMAIL, GALLERY_DATA, getGalleryText, safeImageUrl } from './catalog-data.js?v=27';
import { I18N } from './i18n.js?v=27';

export function showToast(message) {
  const toastEl = document.getElementById('toast');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  if (showToast._timer) clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function initUiModals({
  getLang,
  setLanguage,
  toggleLanguage,
  track,
  prefersReduced,
  getPassportApi,
  getAutomationsApi,
  resumeHeroParticles,
}) {
  let activeLightboxIndex = null;

  const header = document.getElementById('header');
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
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const studioOverlay = document.getElementById('studioOverlay');
  const studioFrame = document.getElementById('studioFrame');
  const studioLoader = document.getElementById('studioLoader');
  const studioExternalLink = document.getElementById('studioExternalLink');
  const studioLoaderExt = document.getElementById('studioLoaderExt');

  function isAnyModalOpen() {
    return Boolean(
      lightbox?.open ||
      cmdPalette?.open ||
      konamiModal?.open ||
      studioOverlay?.open,
    );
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
    }, { passive: true });
  }

  // Mobile drawer quick-tools (Search / Saved / Passport)
  document.getElementById('drawerCmdBtn')?.addEventListener('click', () => {
    setDrawerOpen(false);
    openCmdPalette();
  });
  document.getElementById('drawerFavBtn')?.addEventListener('click', () => {
    setDrawerOpen(false);
    getAutomationsApi?.()?.openFavorites?.();
  });
  document.getElementById('drawerPassportBtn')?.addEventListener('click', () => {
    setDrawerOpen(false);
    document.getElementById('passportPill')?.click();
  });
  document.getElementById('desktopDockFavBtn')?.addEventListener('click', () => {
    getAutomationsApi?.()?.openFavorites?.();
  });

  // Mobile Channels Popover Sheet (native popover with fallback)
  const dockChannelsBtn = document.getElementById('dockChannelsBtn');
  const mobileChannelsPopover = document.getElementById('mobileChannelsPopover');
  const supportsPopover = typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;
  const supportsAnchorPos = Boolean(window.CSS?.supports?.('position-area: bottom'));

  function closeChannelsPopover() {
    if (!mobileChannelsPopover) return;
    if (supportsPopover) {
      try { mobileChannelsPopover.hidePopover(); } catch { /* ignore */ }
    } else {
      mobileChannelsPopover.hidden = true;
      mobileChannelsPopover.classList.remove('is-open-fallback');
    }
  }

  if (mobileChannelsPopover && dockChannelsBtn) {
    if (!supportsPopover) {
      mobileChannelsPopover.hidden = true;
      dockChannelsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = mobileChannelsPopover.hidden;
        mobileChannelsPopover.hidden = !willOpen;
        mobileChannelsPopover.classList.toggle('is-open-fallback', willOpen);
      });
      document.addEventListener('pointerdown', (e) => {
        if (!mobileChannelsPopover.hidden && !mobileChannelsPopover.contains(e.target) && !dockChannelsBtn.contains(e.target)) {
          closeChannelsPopover();
        }
      }, { passive: true });
    }
    document.getElementById('channelsSheetCloseBtn')?.addEventListener('click', closeChannelsPopover);
    mobileChannelsPopover.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeChannelsPopover());
    });
  }

  // Desktop Header Channels Popover (native popover + Anchor Positioning fallback)
  const headerChannelsBtn = document.getElementById('headerChannelsBtn');
  const desktopChannelsPopover = document.getElementById('desktopChannelsPopover');

  const positionDesktopChannelsPopover = () => {
    if (!headerChannelsBtn || !desktopChannelsPopover || supportsAnchorPos) return;
    const r = headerChannelsBtn.getBoundingClientRect();
    desktopChannelsPopover.style.position = 'fixed';
    desktopChannelsPopover.style.top = `${Math.round(r.bottom + 8)}px`;
    desktopChannelsPopover.style.right = `${Math.max(12, Math.round(window.innerWidth - r.right))}px`;
    desktopChannelsPopover.style.left = 'auto';
  };

  function closeDesktopChannelsPopover() {
    if (!desktopChannelsPopover) return;
    if (supportsPopover) {
      try { desktopChannelsPopover.hidePopover(); } catch { /* ignore */ }
    } else {
      desktopChannelsPopover.hidden = true;
      desktopChannelsPopover.classList.remove('is-open-fallback');
    }
  }

  function openDesktopChannelsPopover() {
    if (!desktopChannelsPopover) return;
    positionDesktopChannelsPopover();
    if (supportsPopover) {
      try { desktopChannelsPopover.showPopover(); } catch { /* ignore */ }
    } else {
      desktopChannelsPopover.hidden = false;
      desktopChannelsPopover.classList.add('is-open-fallback');
    }
  }

  if (desktopChannelsPopover && headerChannelsBtn) {
    if (supportsPopover) {
      desktopChannelsPopover.addEventListener('beforetoggle', (e) => {
        if (e.newState === 'open') positionDesktopChannelsPopover();
      });
    } else {
      desktopChannelsPopover.hidden = true;
      headerChannelsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = desktopChannelsPopover.hidden;
        if (willOpen) positionDesktopChannelsPopover();
        desktopChannelsPopover.hidden = !willOpen;
        desktopChannelsPopover.classList.toggle('is-open-fallback', willOpen);
      });
      document.addEventListener('pointerdown', (e) => {
        if (!desktopChannelsPopover.hidden && !desktopChannelsPopover.contains(e.target) && !headerChannelsBtn.contains(e.target)) {
          closeDesktopChannelsPopover();
        }
      }, { passive: true });
    }
    document.getElementById('desktopChannelsCloseBtn')?.addEventListener('click', closeDesktopChannelsPopover);
    desktopChannelsPopover.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDesktopChannelsPopover());
    });
  }

  // Unified Atelier Hub 3-Tab Controller (Desktop >= 769px tabbed · Mobile unstacked + folds)
  const atelierTabBtns = Array.from(document.querySelectorAll('#atelierTabs [data-atelier-tab]'));
  const atelierPanels = Array.from(document.querySelectorAll('.atelier-panel[data-atelier-panel]'));
  let activeAtelierTab = 'lines';

  function revealInsidePanel(panel) {
    if (!panel) return;
    panel.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    panel.querySelectorAll('[data-count-to]').forEach((numEl) => {
      if (numEl.dataset.counted) return;
      numEl.dataset.counted = '1';
      const target = Number(numEl.dataset.countTo || 0);
      if (target <= 0 || prefersReduced) {
        numEl.textContent = String(target);
        return;
      }
      const start = performance.now();
      const dur = 750;
      function step(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  function selectAtelierTab(tabId, { trackEvent = false, focusTab = false } = {}) {
    if (!atelierTabBtns.length || !atelierPanels.length) return;
    activeAtelierTab = tabId;
    atelierTabBtns.forEach((btn) => {
      const active = btn.getAttribute('data-atelier-tab') === tabId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active && focusTab) btn.focus();
    });
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    atelierPanels.forEach((panel) => {
      const matches = panel.getAttribute('data-atelier-panel') === tabId;
      if (isMobile) {
        panel.hidden = false;
      } else if (matches) {
        panel.hidden = false;
        revealInsidePanel(panel);
      } else {
        panel.hidden = 'until-found';
      }
    });
    if (trackEvent) track('atelier_tab', undefined, { tab: tabId });
  }

  atelierTabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-atelier-tab');
      if (id && id !== activeAtelierTab) selectAtelierTab(id, { trackEvent: true });
    });
    btn.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % atelierTabBtns.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + atelierTabBtns.length) % atelierTabBtns.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = atelierTabBtns.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        const nextId = atelierTabBtns[nextIdx].getAttribute('data-atelier-tab');
        if (nextId) selectAtelierTab(nextId, { trackEvent: true, focusTab: true });
      }
    });
  });

  atelierPanels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const id = panel.getAttribute('data-atelier-panel');
      if (id) selectAtelierTab(id, { trackEvent: false });
    });
  });

  // Responsive <details class="mobile-fold"> + Atelier panels sync
  const mobileMq = window.matchMedia('(max-width: 768px)');
  function syncMobileFolds(isMobile) {
    document.querySelectorAll('details.mobile-fold').forEach((d) => {
      d.open = !isMobile;
    });
    if (isMobile) {
      const firstFaq = document.querySelector('#faq details.faq-item[open]');
      if (firstFaq) firstFaq.open = false;
      atelierPanels.forEach((panel) => { panel.hidden = false; });
    } else {
      selectAtelierTab(activeAtelierTab, { trackEvent: false });
    }
  }
  syncMobileFolds(mobileMq.matches);
  mobileMq.addEventListener?.('change', (e) => syncMobileFolds(e.matches));

  // 4-Language Native Popover (with manual fallback + Anchor Positioning fallback)
  const langToggleBtn = document.getElementById('langToggle');
  const langPopover = document.getElementById('langPopover');

  const positionLangPopover = () => {
    if (!langToggleBtn || !langPopover || supportsAnchorPos) return;
    const r = langToggleBtn.getBoundingClientRect();
    langPopover.style.position = 'fixed';
    langPopover.style.top = `${Math.round(r.bottom + 8)}px`;
    langPopover.style.right = `${Math.max(12, Math.round(window.innerWidth - r.right))}px`;
    langPopover.style.left = 'auto';
  };

  if (langPopover && langToggleBtn) {
    if (supportsPopover) {
      langPopover.addEventListener('beforetoggle', (e) => {
        if (e.newState === 'open') positionLangPopover();
      });
    } else {
      langPopover.hidden = true;
      langToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = langPopover.hidden;
        if (willOpen) positionLangPopover();
        langPopover.hidden = !willOpen;
        langPopover.classList.toggle('is-open-fallback', willOpen);
      });
      document.addEventListener('pointerdown', (e) => {
        if (!langPopover.hidden && !langPopover.contains(e.target) && !langToggleBtn.contains(e.target)) {
          langPopover.hidden = true;
          langPopover.classList.remove('is-open-fallback');
        }
      }, { passive: true });
    }

    langPopover.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const nextLang = btn.getAttribute('data-lang');
        if (supportsPopover) {
          try { langPopover.hidePopover(); } catch { /* ignore */ }
        } else {
          langPopover.hidden = true;
          langPopover.classList.remove('is-open-fallback');
        }
        if (nextLang && typeof setLanguage === 'function') {
          await setLanguage(nextLang);
        }
      });
    });
  }

  // Gallery filter + Saved filter + Mobile 6-card collapse + Surprise Me Random Picker
  const galleryGridEl = document.getElementById('galleryGrid');
  const galleryExpandMobileBtn = document.getElementById('galleryExpandMobileBtn');

  function applyGalleryFilter(filter) {
    const favSet = new Set(getAutomationsApi?.()?.getFavorites?.() || []);
    document.querySelectorAll('.gallery-card').forEach((card) => {
      const cat = card.getAttribute('data-category');
      const idx = Number(card.getAttribute('data-lightbox-index') || -1);
      const slug = GALLERY_DATA[idx]?.slug || '';
      const hide =
        filter === 'saved'
          ? !favSet.has(slug)
          : filter !== 'all' && cat !== filter;
      card.toggleAttribute('hidden', hide);
    });
  }

  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      getPassportApi()?.unlockPassport('filter');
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
      const canViewTransition = typeof document.startViewTransition === 'function' && !prefersReduced && window.innerWidth > 768;
      if (canViewTransition) {
        document.startViewTransition(() => applyGalleryFilter(filter));
      } else {
        applyGalleryFilter(filter);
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
    getPassportApi()?.unlockPassport('random');
    const rand = Math.floor(Math.random() * GALLERY_DATA.length);
    openLightbox(rand);
  });

  // Lightbox 2.0 (Native <dialog> for Gallery + Specs + Filmstrip + Save + Custom Artwork)
  const lightboxPrevBtn = document.getElementById('lightboxPrev');
  const lightboxNextBtn = document.getElementById('lightboxNext');
  const lightboxShareBtn = document.getElementById('lightboxShareBtn');
  const lightboxFavBtn = document.getElementById('lightboxFavBtn');
  const lightboxFavLabel = document.getElementById('lightboxFavLabel');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxModel = document.getElementById('lightboxModel');
  const lightboxSpecs = document.getElementById('lightboxSpecs');
  const lightboxFilmstrip = document.getElementById('lightboxFilmstrip');
  const lightboxEbayBtn = document.getElementById('lightboxEbayBtn');
  const lightboxCtaLabel = document.getElementById('lightboxCtaLabel');
  const lightboxMedia = document.getElementById('lightboxMedia');

  // Build Lightbox filmstrip once
  if (lightboxFilmstrip) {
    const stripFrag = document.createDocumentFragment();
    GALLERY_DATA.forEach((item, idx) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'lightbox-thumb';
      thumb.setAttribute('data-lb-idx', String(idx));
      thumb.setAttribute('aria-label', item.capIt);
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = '';
      img.width = 56;
      img.height = 56;
      img.loading = 'lazy';
      img.decoding = 'async';
      thumb.appendChild(img);
      thumb.addEventListener('click', () => openLightbox(idx));
      stripFrag.appendChild(thumb);
    });
    lightboxFilmstrip.replaceChildren(stripFrag);
  }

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
      }, { passive: true });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutsideDialog(e, dialog)) dialog.close();
      }, { passive: true });
    });
  }

  function setLightboxGalleryControls(visible) {
    if (lightboxPrevBtn) lightboxPrevBtn.hidden = !visible;
    if (lightboxNextBtn) lightboxNextBtn.hidden = !visible;
    if (lightboxShareBtn) lightboxShareBtn.hidden = !visible;
    if (lightboxFavBtn) lightboxFavBtn.hidden = !visible;
    if (lightboxEbayBtn) lightboxEbayBtn.hidden = !visible;
    if (lightboxCta) lightboxCta.hidden = !visible;
    if (lightboxSpecs) lightboxSpecs.hidden = !visible;
    if (lightboxModel) lightboxModel.hidden = !visible;
    if (lightboxFilmstrip) lightboxFilmstrip.hidden = !visible;
  }

  function syncLightboxFavBtn(slug) {
    if (!lightboxFavBtn) return;
    const saved = Boolean(getAutomationsApi?.()?.isFavorite?.(slug));
    const dict = I18N[getLang()] || I18N.en;
    lightboxFavBtn.classList.toggle('is-saved', saved);
    lightboxFavBtn.setAttribute('aria-pressed', String(saved));
    if (lightboxFavLabel) {
      lightboxFavLabel.textContent = saved ? (dict.lightboxSaved || 'Salvato') : (dict.lightboxSave || 'Salva');
    }
  }

  function renderLightbox(index) {
    const item = GALLERY_DATA[index];
    if (!item || !lightboxImg || !lightboxTitle || !lightboxCounter || !lightboxCta) return;
    const lang = getLang();
    const dict = I18N[lang] || I18N.en;
    setLightboxGalleryControls(true);
    lightboxImg.src = item.src;
    lightboxImg.alt = getGalleryText(item, 'alt', lang);
    lightboxTitle.textContent = getGalleryText(item, 'cap', lang);
    lightboxCounter.textContent = `${index + 1} / ${GALLERY_DATA.length}`;
    lightboxCta.href = item.url;
    if (lightboxCtaLabel) {
      lightboxCtaLabel.textContent = item.url.includes('/Galleria')
        ? (dict.lightboxGalleryCta || I18N.en.lightboxGalleryCta)
        : (dict.lightboxCta || I18N.en.lightboxCta);
    }
    if (lightboxBadge) {
      const badgeMap = { casio: 'Casio', '3d': '3D', gameboy: 'Game Boy' };
      lightboxBadge.textContent = badgeMap[item.category] || '';
      lightboxBadge.hidden = !badgeMap[item.category];
    }
    if (lightboxModel) {
      lightboxModel.textContent = item.model || '';
      lightboxModel.hidden = !item.model;
    }
    if (lightboxSpecs) {
      const specs = getGalleryText(item, 'specs', lang);
      lightboxSpecs.replaceChildren(
        ...specs.map((s) => {
          const chip = document.createElement('span');
          chip.className = 'lightbox-spec-chip';
          chip.textContent = s;
          return chip;
        }),
      );
      lightboxSpecs.hidden = !specs.length;
    }
    syncLightboxFavBtn(item.slug);

    if (lightboxFilmstrip) {
      lightboxFilmstrip.querySelectorAll('.lightbox-thumb').forEach((btn, i) => {
        const active = i === index;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-current', active ? 'true' : 'false');
        if (active) btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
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
    getPassportApi()?.unlockPassport('gallery');
    activeLightboxIndex = ((index % GALLERY_DATA.length) + GALLERY_DATA.length) % GALLERY_DATA.length;
    const item = GALLERY_DATA[activeLightboxIndex];
    getAutomationsApi?.()?.onGalleryZoom?.(item?.category);
    track('gallery_open', undefined, { item: (item?.src || '').split('/').pop() });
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
    const wasGallery = activeLightboxIndex !== null;
    activeLightboxIndex = null;
    setLightboxGalleryControls(true);
    if (lightboxBadge) lightboxBadge.hidden = true;
    resumeHeroParticles?.();
    if (wasGallery) getAutomationsApi?.()?.onLightboxClose?.();
  });

  lightboxFavBtn?.addEventListener('click', () => {
    if (activeLightboxIndex === null) return;
    const item = GALLERY_DATA[activeLightboxIndex];
    if (!item) return;
    getAutomationsApi?.()?.toggleFavorite?.(item.slug);
    syncLightboxFavBtn(item.slug);
    const activeFilter = galleryGridEl?.getAttribute('data-active-filter');
    if (activeFilter === 'saved') applyGalleryFilter('saved');
  });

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

  document.querySelectorAll('.gallery-card-hit[data-gallery-open]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(Number(el.getAttribute('data-gallery-open') || 0));
    });
  });

  document.querySelectorAll('[data-lightbox-index]:not(.gallery-card)').forEach((el) => {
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
    const lang = getLang();
    const url = new URL(window.location.href);
    url.searchParams.set('item', item.slug || String(activeLightboxIndex));
    url.hash = 'gallery';
    const shareUrl = url.toString();
    const shareTitle = lang === 'en' ? item.capEn : item.capIt;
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
      showToast(I18N[lang].lightboxCopiedToast);
    }
  });

  // Integrated Full-Screen Studio Workspace (#studioOverlay)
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
  let cmdSelectedIdx = 0;

  function buildCommandItems() {
    const lang = getLang();
    const isEn = lang === 'en';
    return [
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
      { title: isEn ? 'Official Channels (eBay / Wallapop / IG / Ko-fi)' : 'Canali Ufficiali (eBay / Wallapop / IG / Ko-fi)', tag: 'Canali', run: () => { if (window.innerWidth >= 900) openDesktopChannelsPopover(); else document.getElementById('mobilePlatformsHub')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); } },
      { title: isEn ? 'Casio 4-Piece Collector Kit' : 'Kit Collector Casio 4 Accessori', tag: 'Casio', run: () => { selectAtelierTab('kit', { trackEvent: true }); const fk = document.getElementById('foldKit'); if (fk) fk.open = true; document.getElementById('atelierHub')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); } },
      { title: isEn ? 'Saved Ideas & Collector Brief' : 'Idee Salvate & Scheda IG DM', tag: 'Salvati', run: () => getAutomationsApi?.()?.openFavorites?.() },
      { title: 'Email: retroaviaofficial@gmail.com', tag: 'Email', run: async () => { if (await copyText(EMAIL)) { track('copy_email'); showToast((I18N[getLang()] || I18N.en).emailCopiedToast); } } },
      { title: isEn ? 'Privacy & Cookie Notice (GDPR)' : 'Informativa Privacy & Cookie (GDPR)', tag: 'Legale', run: () => { window.location.href = './privacy.html'; } },
      { title: isEn ? 'Legal Notice & Challenge Rules' : 'Note Legali & Regolamento Sfida', tag: 'Legale', run: () => { window.location.href = './note-legali.html'; } },
      { title: isEn ? 'Switch Language: Italiano / English' : 'Cambia Lingua: English / Italiano', tag: 'IT / EN', run: () => toggleLanguage() },
      ...GALLERY_DATA.map((g, idx) => ({
        title: isEn ? g.capEn : g.capIt,
        tag: `#${String(idx + 1).padStart(2, '0')}`,
        run: () => openLightbox(idx),
      })),
    ];
  }

  let filteredCmds = [];
  function renderCommandList(query = '') {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const all = buildCommandItems();
    filteredCmds = q ? all.filter((i) => i.title.toLowerCase().includes(q) || i.tag.toLowerCase().includes(q)) : all.slice(0, 16);
    cmdSelectedIdx = Math.min(cmdSelectedIdx, Math.max(0, filteredCmds.length - 1));
    const frag = document.createDocumentFragment();
    if (!filteredCmds.length) {
      const empty = document.createElement('div');
      empty.className = 'cmd-empty';
      empty.textContent = I18N[getLang()].cmdEmpty;
      cmdList.replaceChildren(empty);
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
      frag.appendChild(btn);
    });
    cmdList.replaceChildren(frag);
    cmdList.querySelector('.cmd-item.is-selected')?.scrollIntoView({ block: 'nearest' });
  }

  function openCmdPalette() {
    if (!cmdPalette) return;
    getPassportApi()?.unlockPassport('cmd');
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
      const passport = getPassportApi();
      if (passport?.isPassportDrawerOpen()) passport.closePassportDrawer();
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
      showToast(I18N[getLang()].konamiCopiedToast);
    }
  });

  return {
    isAnyModalOpen,
    openLightbox,
    openCustomLightbox,
    renderLightbox,
    openStudio,
    openCmdPalette,
    getActiveLightboxIndex: () => activeLightboxIndex,
  };
}
