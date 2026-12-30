import { FINDER_QUESTIONS, getFinderText, resolveFinderResult } from './catalog-data.js?v=27';
import { I18N } from './i18n.js?v=27';
import { launchConfetti } from './effects.js?v=27';

const PASSPORT_KEYS = ['gallery', 'filter', 'random', 'cmd', 'hub'];

export function initQuizPassport({ getLang, track, showToast, copyText, openLightbox, openCmdPalette }) {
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

  function closePassportDrawer() {
    passportDrawer?.setAttribute('hidden', '');
    passportPill?.setAttribute('aria-expanded', 'false');
  }

  function isPassportDrawerOpen() {
    return Boolean(passportDrawer && !passportDrawer.hasAttribute('hidden'));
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

  document.getElementById('passportCloseBtn')?.addEventListener('click', closePassportDrawer);
  document.addEventListener('pointerdown', (e) => {
    if (!passportDrawer || passportDrawer.hasAttribute('hidden')) return;
    if (passportWidget && !passportWidget.contains(e.target)) {
      closePassportDrawer();
    }
  }, { passive: true });
  document.getElementById('copyPassportCodeBtn')?.addEventListener('click', async () => {
    if (await copyText('AVIATORE-PRO')) {
      showToast(I18N[getLang()].passBadgeCopied);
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

  // Interactive 15s Finder Quiz (#finderCard)
  let finderStep = 0;
  let finderAnswers = {};
  let lastQuizTitle = '';

  function renderFinder() {
    const stepPill = document.getElementById('finderStepPill');
    const backBtn = document.getElementById('finderBackBtn');
    const progressBar = document.getElementById('finderProgressBar');
    const questionEl = document.getElementById('finderQuestion');
    const optionsEl = document.getElementById('finderOptions');
    const bodyEl = document.getElementById('finderBody');
    const resultEl = document.getElementById('finderResult');
    if (!questionEl || !optionsEl || !bodyEl || !resultEl) return;

    const lang = getLang();
    const pickOpt = (opt, base) => opt[lang] || opt.en || opt.it || base || '';
    const pickSub = (opt) => {
      const key = `sub${lang.charAt(0).toUpperCase()}${lang.slice(1)}`;
      return opt[key] || opt.subEn || opt.subIt || '';
    };

    if (backBtn) backBtn.hidden = !(finderStep > 0 && finderStep < FINDER_QUESTIONS.length);
    if (finderStep < FINDER_QUESTIONS.length) {
      const q = FINDER_QUESTIONS[finderStep];
      bodyEl.hidden = false;
      resultEl.hidden = true;
      if (stepPill) stepPill.textContent = `${finderStep + 1} / ${FINDER_QUESTIONS.length}`;
      if (progressBar) progressBar.style.width = `${Math.round(((finderStep + 1) / FINDER_QUESTIONS.length) * 100)}%`;
      questionEl.textContent = q[lang] || q.en || q.it;
      const frag = document.createDocumentFragment();
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'finder-opt-btn';
        btn.innerHTML = `<span><strong></strong><span class="finder-opt-sub"></span></span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;
        btn.querySelector('strong').textContent = pickOpt(opt);
        btn.querySelector('.finder-opt-sub').textContent = pickSub(opt);
        btn.addEventListener('click', () => {
          finderAnswers[q.key] = opt.val;
          finderStep += 1;
          if (finderStep >= FINDER_QUESTIONS.length) {
            unlockPassport('hub');
          }
          renderFinder();
        });
        frag.appendChild(btn);
      });
      optionsEl.replaceChildren(frag);
    } else {
      const res = resolveFinderResult(finderAnswers);
      lastQuizTitle = getFinderText(res, 'title', lang);
      const quizKey = `${finderAnswers.category}-${finderAnswers.vibe}-${finderAnswers.goal}`;
      track('quiz_complete', undefined, { result: quizKey }, `quiz:${quizKey}`);
      bodyEl.hidden = true;
      resultEl.hidden = false;
      if (stepPill) stepPill.textContent = 'Match ✓';
      if (progressBar) progressBar.style.width = '100%';
      const badgeEl = document.getElementById('finderResultBadge');
      const titleEl = document.getElementById('finderResultTitle');
      const descEl = document.getElementById('finderResultDesc');
      const priceEl = document.getElementById('finderResultPrice');
      const launchEl = document.getElementById('finderLaunchBtn');
      const thumbEl = document.getElementById('finderResultThumb');
      if (thumbEl && res.thumb) {
        thumbEl.src = res.thumb;
        thumbEl.alt = lastQuizTitle;
        thumbEl.classList.toggle('is-cover', Boolean(res.cover));
      }
      if (badgeEl) badgeEl.textContent = getFinderText(res, 'badge', lang);
      if (titleEl) titleEl.textContent = lastQuizTitle;
      if (descEl) descEl.textContent = getFinderText(res, 'desc', lang);
      if (priceEl) priceEl.textContent = getFinderText(res, 'price', lang);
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

  return {
    unlockPassport,
    closePassportDrawer,
    isPassportDrawerOpen,
    renderFinder,
    getLastQuizResult: () => lastQuizTitle,
  };
}
