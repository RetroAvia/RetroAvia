import { EMAIL, GALLERY_DATA, SUPPORT_URL } from './js/catalog-data.js?v=24';
import { applyStaticTranslations, getInitialLang } from './js/i18n.js?v=24';
import { initEffects } from './js/effects.js?v=24';
import { initQuizPassport } from './js/quiz-passport.js?v=24';
import { initCommunityHub } from './js/community-api.js?v=24';
import { copyText, initUiModals, showToast } from './js/ui-modals.js?v=24';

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

let currentLang = getInitialLang();
const langToggle = document.getElementById('langToggle');
const langCodeEl = document.getElementById('langCode');

let uiModals = null;
let quizPassport = null;
let communityHub = null;

const effects = initEffects({
  isAnyModalOpen: () => uiModals?.isAnyModalOpen() ?? false,
});

function applyLanguage(lang) {
  currentLang = lang;
  applyStaticTranslations(lang, langCodeEl);
  quizPassport?.renderFinder();
  communityHub?.renderWorkbench();
  communityHub?.renderPoll();
  communityHub?.renderContest();
  communityHub?.renderHallOfFame();
  communityHub?.renderReelsStrip();
  communityHub?.renderTdcLeaderboard();
  communityHub?.syncContestToggleText();
  const lbIdx = uiModals?.getActiveLightboxIndex();
  if (lbIdx !== null && lbIdx !== undefined) {
    uiModals.renderLightbox(lbIdx);
  }
}

uiModals = initUiModals({
  getLang: () => currentLang,
  toggleLanguage: () => applyLanguage(currentLang === 'it' ? 'en' : 'it'),
  track,
  prefersReduced: effects.prefersReduced,
  getPassportApi: () => quizPassport,
  resumeHeroParticles: effects.resumeHeroParticles,
});

quizPassport = initQuizPassport({
  getLang: () => currentLang,
  track,
  showToast,
  copyText,
  openLightbox: uiModals.openLightbox,
  openCmdPalette: uiModals.openCmdPalette,
});

communityHub = initCommunityHub({
  getLang: () => currentLang,
  track,
  showToast,
  copyText,
  unlockPassport: quizPassport.unlockPassport,
  openCustomLightbox: uiModals.openCustomLightbox,
});

if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'it' ? 'en' : 'it');
    track('lang_switch', undefined, { to: currentLang });
  });
}

document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
  if (await copyText(EMAIL)) {
    track('copy_email');
    showToast(currentLang === 'en' ? 'Email copied to clipboard!' : 'Email copiata negli appunti!');
  }
});

const supportCoffeeBtn = document.getElementById('supportCoffeeBtn');
if (supportCoffeeBtn) supportCoffeeBtn.href = SUPPORT_URL;

const yearEl = document.getElementById('yearNow');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

applyLanguage(currentLang);
communityHub.loadHubState();
communityHub.loadDarkChroniclesTop3();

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
      uiModals.openLightbox(targetIdx);
    }
  }
} catch {
  /* ignore malformed query */
}
