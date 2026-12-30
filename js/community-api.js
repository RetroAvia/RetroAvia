import {
  SUPABASE_URL,
  SUPABASE_ANON_KEY,
  SAFE_STORAGE_PREFIX,
  safeImageUrl,
  safeReelUrl,
  getCategoryMeta,
  getRoundLabel,
} from './catalog-data.js?v=25';
import { I18N } from './i18n.js?v=25';
import { launchConfetti } from './effects.js?v=25';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ALLOWED_IMAGE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;
const MIN_CONTEST_DIM = 120;
const CONTEST_COOLDOWN_MS = 5 * 60 * 1000;
const CONTEST_LAST_SUBMIT_KEY = 'retroavia_contest_last_submit';
const HUB_CACHE_KEY = 'retroavia_hub_cache_v1';
const HUB_CACHE_TTL_MS = 5 * 60 * 1000;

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

export function initCommunityHub({ getLang, track, showToast, copyText, unlockPassport, openCustomLightbox }) {
  const contestFormBootTs = Date.now();
  const voterId = getOrCreateVoterId();

  const getDict = (l) => I18N[l || getLang()] || I18N.en;
  const hubState = {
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

    const lang = getLang();
    const p = hubState.poll;
    const isEn = lang !== 'it';
    if (titleEl) titleEl.textContent = (isEn ? p.title_en : p.title_it) || p.title_it;
    if (descEl) descEl.textContent = (isEn ? p.subtitle_en : p.subtitle_it) || p.subtitle_it;

    const total = Number(p.total_votes || 0);
    const opts = Array.isArray(p.options) ? p.options : [];
    const frag = document.createDocumentFragment();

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
        img.decoding = 'async';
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
      frag.appendChild(btn);
    });
    listEl.replaceChildren(frag);

    if (totalEl) {
      totalEl.textContent = isEn ? `${total} real community votes` : `${total} voti reali community`;
    }
  }

  function renderBracketTreeHtml(t, isEnArg) {
    if (!t || !Array.isArray(t.matches) || !t.matches.length) {
      return `<p class="hub-desc">${isEn ? 'Bracket not yet generated.' : 'Tabellone non ancora generato.'}</p>`;
    }
    const totalRounds = Math.max(1, Number(t.total_rounds || 1));
    const isEn = typeof isEnArg === 'string' ? isEnArg !== 'it' : Boolean(isEnArg);
    const lCode = typeof isEnArg === 'string' ? isEnArg : (isEn ? 'en' : 'it');
    let colsHtml = '';
    for (let r = 1; r <= totalRounds; r++) {
      const roundMatches = t.matches.filter((m) => Number(m.round_number) === r);
      const rTitle = getRoundLabel(r, totalRounds, lCode);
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
                  ${img ? `<img src="${escapeHtml(img)}" alt="" loading="lazy" decoding="async" />` : ''}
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

  function renderFighterCard(match, entry, side, showJuryLive, lang) {
    if (!entry) return '';
    const isEn = lang === 'en';
    const imgUrl = safeImageUrl(entry.image_url);
    const cat = getCategoryMeta(entry.category, lang);
    const voted = match.user_vote === entry.id;
    const score = side === 'a' ? match.score_a : match.score_b;
    const otherScore = side === 'a' ? match.score_b : match.score_a;
    const isLeading = score !== null && otherScore !== null && Number(score) > Number(otherScore);
    const authorText = entry.instagram ? `${entry.nickname} (${entry.instagram})` : entry.nickname;

    return `
      <div class="tourney-fighter${voted ? ' is-voted' : ''}${isLeading ? ' is-leading' : ''}">
        <div class="tourney-fighter-media" data-zoom-src="${escapeHtml(imgUrl)}" data-zoom-title="${escapeHtml(entry.theme_title)}" data-zoom-badge="${escapeHtml(cat.label)}">
          ${imgUrl ? `<img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(entry.theme_title)}" loading="lazy" decoding="async" />` : ''}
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

  function renderTournamentView(c, t, lang) {
    const isEn = lang !== 'it';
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
      stepHtml += `<span class="tourney-step ${cls}">${escapeHtml(getRoundLabel(r, totalRounds, lang))}</span>`;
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
              <span class="tourney-duel-title">${escapeHtml(getRoundLabel(currentRound, totalRounds, lang))} · ${isEn ? 'Match' : 'Sfida'} ${idx + 1}</span>
              <div class="tourney-duel-actions">
                <span class="eco-pill">${Number(m.votes_a || 0) + Number(m.votes_b || 0)} ${isEn ? 'votes' : 'voti'}</span>
                <button type="button" class="btn btn-secondary btn-sm tourney-story-btn" data-match-id="${escapeHtml(m.id)}">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="12" height="20" x="6" y="2" rx="2"/><path d="M12 18h.01"/></svg>
                  <span>${escapeHtml(getDict(lang).storyBtnCta)}</span>
                </button>
              </div>
            </div>
            <div class="tourney-contenders">
              ${renderFighterCard(m, m.entry_a, 'a', Boolean(t.show_jury_live), lang)}
              <div class="tourney-vs-wrap"><span class="tourney-vs-badge">VS</span></div>
              ${renderFighterCard(m, m.entry_b, 'b', Boolean(t.show_jury_live), lang)}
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
            roundLabel: getRoundLabel(currentRound, totalRounds, lang),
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
          showToast(getDict().storySavedToast);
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
                return `<span class="tourney-bye-chip">${img ? `<img src="${escapeHtml(img)}" alt="" loading="lazy" decoding="async" />` : ''}<span>${escapeHtml(m.entry_a.theme_title)}</span></span>`;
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

  function renderChampionView(t, lang) {
    const isEn = lang === 'en';
    const pedestalEl = document.getElementById('championPedestal');
    const runnerEl = document.getElementById('runnerUpCard');
    const champBracketEl = document.getElementById('championBracketTree');
    if (!t || !t.champion || !pedestalEl) return;

    const champ = t.champion;
    const cat = getCategoryMeta(champ.category, lang);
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
          <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(champ.theme_title)}" loading="lazy" decoding="async" />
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
            ${ruImg ? `<img src="${escapeHtml(ruImg)}" alt="${escapeHtml(ru.theme_title)}" class="runnerup-thumb" loading="lazy" decoding="async" />` : ''}
            <div>
              <span class="eco-pill" style="margin-bottom:0.3rem;">${escapeHtml(getDict(lang).runnerUpBadge)}</span>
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

  function renderContest() {
    const card = document.getElementById('contestCard');
    if (!card) return;
    const lang = getLang();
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
    const isEn = lang !== 'it';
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
      const cat = getCategoryMeta(c.category || 'casio', lang);
      catPill.hidden = false;
      catPill.innerHTML = `${cat.svg}<span>${escapeHtml(cat.label)}</span>`;
    }

    if (deadlineEl) {
      if (status === 'tournament' && hubState.tournament) {
        const rName = getRoundLabel(hubState.tournament.current_round, hubState.tournament.total_rounds, lang);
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
      renderTournamentView(c, hubState.tournament, lang);
      startTourneyCountdown(c.round_ends_at || hubState.tournament.round_ends_at, isEn);
    } else {
      startTourneyCountdown(null, isEn);
      if (status === 'completed' && hubState.tournament) {
        renderChampionView(hubState.tournament, lang);
      }
    }
  }

  function renderWorkbench() {
    const card = document.getElementById('workbenchCard');
    if (!card) return;
    const wb = hubState.workbench;
    if (!wb || wb.is_active === false) {
      card.hidden = true;
      return;
    }
    const lang = getLang();
    const isEn = lang !== 'it';
    const cat = getCategoryMeta(wb.category || 'casio', lang);
    const title = (isEn ? wb.title_en : wb.title_it) || wb.title_it;
    const note = (isEn ? wb.status_note_en : wb.status_note_it) || wb.status_note_it;
    const eta = (isEn ? wb.eta_text_en : wb.eta_text_it) || wb.eta_text_it;
    const pct = Math.min(100, Math.max(0, Number(wb.progress_pct ?? 70)));
    const imgUrl = safeImageUrl(wb.image_url);

    card.hidden = false;
    card.innerHTML = `
      ${imgUrl ? `
        <div class="workbench-media" id="workbenchZoomBox" title="${isEn ? 'Zoom WIP photo' : 'Ingrandisci foto lavori'}">
          <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(title)}" loading="lazy" decoding="async" />
        </div>
      ` : ''}
      <div class="workbench-body">
        <div class="workbench-top">
          <div class="tourney-duel-actions">
            <span class="hub-live-beacon"><span class="hub-live-dot" aria-hidden="true"></span><span>${escapeHtml(getDict(lang).wbLivePill)}</span></span>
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
      openCustomLightbox({ src: imgUrl, title, badge: getDict().wbLivePill });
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
    const lang = getLang();
    const isEn = lang !== 'it';
    if (countPill) {
      countPill.textContent = isEn ? `${list.length} editions` : `${list.length} ${list.length === 1 ? 'edizione' : 'edizioni'}`;
    }
    grid.innerHTML = list
      .map((h) => {
        const cat = getCategoryMeta(h.category || 'casio', lang);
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
                  <img src="${escapeHtml(cImg)}" alt="${escapeHtml(h.theme_title)}" loading="lazy" decoding="async" />
                  <span class="hof-photo-tag">${rImg ? 'Concept' : 'RetroAvia Cup'}</span>
                </div>
              ` : ''}
              ${rImg ? `
                <div class="hof-photo-box" data-zoom-src="${escapeHtml(rImg)}" data-zoom-title="${escapeHtml(h.theme_title)} — Prototipo Reale" data-zoom-badge="${escapeHtml(h.edition_label)}">
                  <img src="${escapeHtml(rImg)}" alt="${escapeHtml(h.theme_title)} real" loading="lazy" decoding="async" />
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
    const isEn = getLang() !== 'it';
    strip.innerHTML = list
      .map((r) => {
        const img = safeImageUrl(r.cover_url, true);
        const href = safeReelUrl(r.reel_url);
        const title = (isEn ? r.title_en : r.title_it) || r.title_it;
        return `
          <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="reel-card">
            ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(title)}" class="reel-cover" loading="lazy" decoding="async" />` : ''}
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
    const lang = getLang();
    const entries = tdcLeaderboardCache?.entries || [];
    if (!entries.length) {
      strip.innerHTML = `
        <div class="tdc-lb-head"><span>${escapeHtml(getDict(lang).lbTitle)}</span><span>${tdcLeaderboardCache?.offline ? 'ARENA' : 'LIVE'}</span></div>
        <div style="font-size:0.74rem; color:var(--ink-muted);">${escapeHtml(getDict(lang).lbEmpty)}</div>
      `;
      return;
    }
    strip.innerHTML = `
      <div class="tdc-lb-head"><span>${escapeHtml(tdcLeaderboardCache.label || getDict(lang).lbTitle)}</span><span>TOP 3</span></div>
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
        try { sessionStorage.removeItem(HUB_CACHE_KEY); } catch { /* ignore */ }
        unlockPassport('hub');
        track('poll_vote', undefined, { option: String(optionId).slice(0, 40) });
        showToast(getDict().pollVotedToast);
      }
    } catch (err) {
      showToast(err.message || (getLang() === 'en' ? 'Vote error, please try again.' : 'Errore durante il voto, riprova.'));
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
      try { sessionStorage.removeItem(HUB_CACHE_KEY); } catch { /* ignore */ }
      unlockPassport('hub');
      track('tournament_vote');
      showToast(getDict().tourneyVotedToast);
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
    const lang = getLang();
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
        feedback.textContent = getDict(lang).contestSentToast;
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
          feedback.textContent = getDict(lang).contestCooldown;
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
        feedback.textContent = getDict(lang).contestInvalidFields;
        feedback.classList.add('is-error');
      }
      return;
    }

    const ruleOk = document.getElementById('contestRuleCheck')?.checked;
    const privacyOk = document.getElementById('contestPrivacyCheck')?.checked;
    if (!ruleOk || !privacyOk) {
      if (feedback) {
        feedback.textContent = getDict(lang).contestNeedConsent;
        feedback.classList.add('is-error');
      }
      return;
    }
    if (!pendingContestUpload?.blob) {
      if (feedback) {
        feedback.textContent = getDict(lang).contestNeedImg;
        feedback.classList.add('is-error');
      }
      uploadZone?.focus();
      return;
    }

    if (btn) btn.disabled = true;
    if (feedback) {
      feedback.textContent = getDict(lang).contestUploading;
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
      try { localStorage.setItem(CONTEST_LAST_SUBMIT_KEY, String(Date.now())); } catch { /* ignore */ }
      if (hubState.contest) hubState.contest.entries_count = data.entries_count;
      clearPendingUpload();
      e.target.reset();
      renderContest();
      unlockPassport('hub');
      track('contest_submit', undefined, { category: String(category || '').slice(0, 20) });
      if (feedback) feedback.textContent = getDict(lang).contestSentToast;
      showToast(getDict(lang).contestSentToast);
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
    shareHubAnchor(getDict().tourneyShareToast);
  });
  document.getElementById('championShareBtn')?.addEventListener('click', () => {
    shareHubAnchor(getDict().champShareToast);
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
      showToast(getDict().storySavedToast);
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
      const lang = getLang();
      span.textContent = willShow ? getDict(lang).champHideBracket : getDict(lang).champReviewBracket;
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

  // Collapsible Contest Form on Desktop + Mobile
  const contestCollapsible = document.getElementById('contestCollapsible');
  const contestToggleBtn = document.getElementById('contestToggleBtn');
  function syncContestToggleText() {
    if (!contestToggleBtn || !contestCollapsible) return;
    const isOpen = contestCollapsible.classList.contains('is-open');
    const dict = getDict();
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

  return {
    renderWorkbench,
    renderPoll,
    renderContest,
    renderHallOfFame,
    renderReelsStrip,
    renderTdcLeaderboard,
    syncContestToggleText,
    loadHubState,
    loadDarkChroniclesTop3,
  };
}
