import { CONFIGURATOR_BASE, EMAIL, GALLERY_DATA, safeImageUrl } from './catalog-data.js?v=24';
import { I18N } from './i18n.js?v=24';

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
  toggleLanguage,
  track,
  prefersReduced,
  getPassportApi,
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

  // Gallery filter + Mobile 6-card collapse + Surprise Me Random Picker
  const galleryGridEl = document.getElementById('galleryGrid');
  const galleryExpandMobileBtn = document.getElementById('galleryExpandMobileBtn');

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
    getPassportApi()?.unlockPassport('random');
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
    if (lightboxCta) lightboxCta.hidden = !visible;
  }

  function renderLightbox(index) {
    const item = GALLERY_DATA[index];
    if (!item || !lightboxImg || !lightboxTitle || !lightboxCounter || !lightboxCta) return;
    const lang = getLang();
    setLightboxGalleryControls(true);
    lightboxImg.src = item.src;
    lightboxImg.alt = lang === 'en' ? item.altEn : item.altIt;
    lightboxTitle.textContent = lang === 'en' ? item.capEn : item.capIt;
    lightboxCounter.textContent = `${index + 1} / ${GALLERY_DATA.length}`;
    lightboxCta.href = item.url;
    if (lightboxCtaLabel) {
      lightboxCtaLabel.textContent = item.url.includes('/Galleria')
        ? I18N[lang].lightboxGalleryCta
        : I18N[lang].lightboxCta;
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
    getPassportApi()?.unlockPassport('gallery');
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
      { title: isEn ? 'Official Channels (eBay / Wallapop / IG / Ko-fi)' : 'Canali Ufficiali (eBay / Wallapop / IG / Ko-fi)', tag: 'Canali', run: () => document.getElementById('officialChannelsBar')?.scrollIntoView({ behavior: 'smooth', block: 'center' }) },
      { title: 'Email: retroaviaofficial@gmail.com', tag: 'Email', run: async () => { if (await copyText(EMAIL)) { track('copy_email'); showToast(I18N[getLang()].emailCopiedToast); } } },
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
    openCmdPalette,
    getActiveLightboxIndex: () => activeLightboxIndex,
  };
}
