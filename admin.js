(() => {
  'use strict';

  const SUPABASE_URL = 'https://jmtqixgtuavpjwkurakt.supabase.co';
  const SUPABASE_ANON_KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImptdHFpeGd0dWF2cGp3a3VyYWt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4OTUzMDIsImV4cCI6MjA5OTQ3MTMwMn0.4r1vL__rkvkp5f1VlD83Sdfsy9YewyO7D4T2XeIbyhM';
  const SAFE_STORAGE_PREFIX = `${SUPABASE_URL}/storage/v1/object/public/retroavia-media/`;
  const ALLOWED_IMAGE_MIMES = new Set(['image/png', 'image/jpeg', 'image/webp', 'image/gif']);
  const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;
  const IDLE_LOCK_MS = 30 * 60 * 1000;

  let adminPin = sessionStorage.getItem('retroavia_admin_pin') || '';
  let activeTab = sessionStorage.getItem('retroavia_admin_tab') || 'tournament';
  let entryFilter = 'all';
  let currentState = null;
  let customSeedOrder = [];
  let toastTimer = null;
  let idleTimer = null;

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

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

  function showToast(text, isErr = false) {
    const el = document.getElementById('adminToast');
    if (!el || !text) return;
    el.textContent = text;
    el.classList.toggle('is-err', isErr);
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 3400);
  }

  function setMsg(el, text, isErr = false) {
    if (el) {
      el.textContent = text;
      el.classList.toggle('is-err', isErr);
    }
    if (text && !text.endsWith('…') && el?.id !== 'loginMsg') {
      showToast(text, isErr);
    }
  }

  function setRangeFill(input) {
    if (!input) return;
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const val = Number(input.value || 0);
    const pct = max > min ? Math.round(((val - min) / (max - min)) * 100) : 0;
    input.style.setProperty('--range-pct', `${pct}%`);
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

  function lockSession(reason = '') {
    adminPin = '';
    currentState = null;
    statsData = null;
    statsFetchedAt = 0;
    clearInterval(statsAutoTimer);
    statsAutoTimer = null;
    clearTimeout(idleTimer);
    idleTimer = null;
    try {
      sessionStorage.removeItem('retroavia_admin_pin');
    } catch {
      /* ignore */
    }
    const autoChk = document.getElementById('stAutoRefresh');
    if (autoChk) autoChk.checked = false;
    const autoLbl = document.getElementById('stAutoRefreshLabel');
    if (autoLbl) autoLbl.textContent = 'Auto 60s';
    const pinInp = document.getElementById('pinInput');
    if (pinInp) pinInp.value = '';
    document.getElementById('dashboard').hidden = true;
    document.getElementById('logoutBtn').hidden = true;
    document.getElementById('refreshAdminBtn').hidden = true;
    document.getElementById('loginCard').hidden = false;
    const msg = document.getElementById('loginMsg');
    if (msg) {
      msg.textContent = reason;
      msg.classList.toggle('is-err', Boolean(reason));
    }
  }

  function bumpIdleTimer() {
    if (!adminPin) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      lockSession('Sessione bloccata dopo 30 minuti di inattività. Reinserisci il PIN.');
    }, IDLE_LOCK_MS);
  }
  ['pointerdown', 'keydown', 'click'].forEach((evt) => window.addEventListener(evt, bumpIdleTimer, { passive: true }));

  function switchTab(tabName) {
    const valid = ['stats', 'tournament', 'settings', 'poll', 'media', 'archive'];
    activeTab = valid.includes(tabName) ? tabName : 'tournament';
    try {
      sessionStorage.setItem('retroavia_admin_tab', activeTab);
    } catch {
      /* ignore */
    }
    document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
      const isSel = btn.getAttribute('data-tab') === activeTab;
      btn.classList.toggle('is-active', isSel);
      btn.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });
    document.querySelectorAll('.admin-tab-panel').forEach((panel) => {
      panel.hidden = panel.getAttribute('data-panel') !== activeTab;
    });
    if (activeTab === 'stats' && adminPin && (!statsData || Date.now() - statsFetchedAt > 30000)) {
      loadAnalytics(true);
    }
  }

  async function cleanupDeletedPaths(paths) {
    if (!Array.isArray(paths) || !paths.length) return;
    await Promise.allSettled(
      paths.map((objPath) =>
        fetchWithTimeout(`${SUPABASE_URL}/storage/v1/object/retroavia-media/${objPath}`, {
          method: 'DELETE',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
        }),
      ),
    );
  }

  async function adminAction(action, payload = {}) {
    bumpIdleTimer();
    const res = await fetchWithTimeout(`${SUPABASE_URL}/rest/v1/rpc/retroavia_admin_action`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        p_pin: adminPin,
        p_action: action,
        p_payload: payload,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      throw new Error(data?.message || data?.error || 'Errore richiesta');
    }
    if (Array.isArray(data.delete_paths) && data.delete_paths.length) {
      cleanupDeletedPaths(data.delete_paths);
    }
    return data;
  }

  function buildSeedOrder(size) {
    let order = [0];
    while (order.length < size) {
      const nextSize = order.length * 2;
      order = order.flatMap((s) => [s, nextSize - 1 - s]);
    }
    return order;
  }

  function toLocalInputValue(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function fromLocalInputValue(val) {
    if (!val) return '';
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? '' : d.toISOString();
  }

  async function compressImageToBlob(file, maxDim = 1200, quality = 0.85) {
    if (!file || !ALLOWED_IMAGE_MIMES.has(file.type)) {
      throw new Error('Seleziona un file immagine valido (PNG, JPG, WebP o GIF).');
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error('Immagine troppo pesante (massimo 12 MB).');
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Impossibile decodificare immagine.'));
        el.src = url;
      });
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (!w || !h) throw new Error('Dimensioni immagine non valide.');
      if (w > maxDim || h > maxDim) {
        const r = Math.min(maxDim / w, maxDim / h);
        w = Math.max(1, Math.round(w * r));
        h = Math.max(1, Math.round(h * r));
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);

      const toBlob = (m, q) => new Promise((resolve) => canvas.toBlob(resolve, m, q));
      let blob = await toBlob('image/webp', quality);
      let ext = 'webp';
      if (!blob || blob.type !== 'image/webp') {
        blob = await toBlob('image/jpeg', quality);
        ext = 'jpg';
      }
      if (!blob) throw new Error('Compressione immagine fallita.');
      return { blob, ext };
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function adminUploadImage(file, folder, maxDim) {
    const { token } = await adminAction('admin_request_upload_token', { folder });
    const { blob, ext } = await compressImageToBlob(file, maxDim, 0.85);
    const objectPath = `${folder}/${token}_${Date.now()}.${ext}`;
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
      throw new Error(errData.message || errData.error || 'Upload Storage fallito.');
    }
    return `${SAFE_STORAGE_PREFIX}${objectPath}`;
  }

  function getRoundLabel(roundNum, totalRounds) {
    const rem = Math.max(0, totalRounds - roundNum);
    if (rem === 0) return 'Gran Finale';
    if (rem === 1) return 'Semifinali';
    if (rem === 2) return 'Quarti di Finale';
    if (rem === 3) return 'Ottavi';
    return `Round ${roundNum}`;
  }

  function getCategoryLabel(cat) {
    switch (cat) {
      case 'gameboy':
        return 'Shell Game Boy';
      case '3d':
        return 'Stampa 3D';
      case 'other':
        return 'Altro Concept';
      default:
        return 'Quadrante Casio';
    }
  }

  function updatePollRowPreview(row, imgUrl) {
    const thumbBox = row.querySelector('.admin-thumb');
    const urlInput = row.querySelector('.opt-img');
    const removePhotoBtn = row.querySelector('.remove-photo');
    const safeUrl = safeImageUrl(imgUrl);
    if (urlInput) urlInput.value = safeUrl;
    if (removePhotoBtn) removePhotoBtn.hidden = !safeUrl;
    if (!thumbBox) return;
    if (safeUrl) {
      thumbBox.innerHTML = `<img src="${escapeHtml(safeUrl)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:0.55rem;" />`;
    } else {
      thumbBox.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
    }
  }

  function createOptionRow(opt, votes, totalVotes) {
    const box = document.getElementById('optionsContainer');
    const row = document.createElement('div');
    row.className = 'admin-poll-card';
    const imgUrl = safeImageUrl(opt.image_url);
    const pct = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;

    row.innerHTML = `
      <div class="admin-opt-media">
        <div class="admin-thumb"></div>
        <input type="file" class="opt-file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
        <input type="hidden" class="opt-img" value="${escapeHtml(imgUrl)}" />
        <div style="display:grid; gap:0.35rem;">
          <button type="button" class="btn btn-secondary btn-sm upload-photo">Foto</button>
          <button type="button" class="btn btn-danger-ghost btn-sm remove-photo" hidden>Togli</button>
        </div>
      </div>
      <div class="admin-poll-fields">
        <div class="admin-grid-2">
          <input type="text" class="contest-input opt-it" placeholder="Titolo Tema (IT) *" value="${escapeHtml(opt.label_it || '')}" required />
          <input type="text" class="contest-input opt-en" placeholder="Title (EN, opzionale)" value="${escapeHtml(opt.label_en || '')}" />
        </div>
        <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
          <input type="text" class="contest-input opt-id" style="max-width:9.5rem; font-family:var(--font-mono); font-size:0.76rem;" placeholder="id_opzione" value="${escapeHtml(opt.id || '')}" />
          <div style="flex:1 1 8rem; display:grid; gap:0.25rem;">
            <div style="display:flex; justify-content:space-between; font-size:0.74rem; font-family:var(--font-mono); color:var(--accent);">
              <span>${votes} voti</span>
              <span>${pct}%</span>
            </div>
            <div class="admin-vote-bar-track"><div class="admin-vote-bar-fill" style="width:${pct}%"></div></div>
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-danger-ghost btn-sm remove-opt">Rimuovi</button>
    `;
    updatePollRowPreview(row, imgUrl);

    const fileInput = row.querySelector('.opt-file');
    const upBtn = row.querySelector('.upload-photo');
    const remPhotoBtn = row.querySelector('.remove-photo');
    const pollMsg = document.getElementById('pollMsg');

    upBtn.addEventListener('click', () => fileInput.click());
    remPhotoBtn.addEventListener('click', () => updatePollRowPreview(row, ''));
    fileInput.addEventListener('change', async () => {
      const f = fileInput.files?.[0];
      if (!f) return;
      upBtn.disabled = true;
      setMsg(pollMsg, 'Caricamento foto sondaggio…');
      try {
        const url = await adminUploadImage(f, 'polls', 600);
        updatePollRowPreview(row, url);
        setMsg(pollMsg, 'Foto caricata! Clicca Salva Sondaggio Live.');
      } catch (err) {
        setMsg(pollMsg, err.message, true);
      } finally {
        upBtn.disabled = false;
        fileInput.value = '';
      }
    });

    row.querySelector('.remove-opt').addEventListener('click', () => {
      if (box.children.length > 2) row.remove();
      else showToast('Servono almeno 2 opzioni nel sondaggio.', true);
    });
    return row;
  }

  function renderOptions(options, counts, totalVotes) {
    const box = document.getElementById('optionsContainer');
    if (!box) return;
    box.replaceChildren();
    options.forEach((opt) => {
      const votes = Number((counts && counts[opt.id]) || 0);
      box.appendChild(createOptionRow(opt, votes, totalVotes));
    });
  }

  function updateStepper(status) {
    const steps = document.querySelectorAll('#adminWorkflowStepper .admin-step');
    const order = { hidden: 0, submissions: 1, tournament: 2, completed: 3 };
    const cur = order[status] ?? 1;
    steps.forEach((el, idx) => {
      const stepNum = idx + 1;
      el.classList.toggle('is-active', stepNum === cur);
      el.classList.toggle('is-done', cur > stepNum || (cur === 3 && stepNum === 3));
    });
  }

  function renderTournamentControl(data) {
    const contest = data.contest || {};
    const tourney = data.tournament;
    const body = document.getElementById('tourneyAdminBody');
    const heading = document.getElementById('tourneyAdminHeading');
    const meta = document.getElementById('tourneyAdminMeta');
    const msgEl = document.getElementById('tourneyAdminMsg');
    if (!body) return;

    const status = contest.status || 'submissions';
    updateStepper(status);
    const approvedCount = Number(contest.approved_entries_count || 0);
    if (meta) meta.textContent = `${approvedCount} proposte approvate`;

    if (status === 'submissions' || status === 'hidden') {
      if (heading) heading.textContent = 'Pronto per trasformare le idee in un Torneo';
      const allEntries = Array.isArray(data.entries) ? data.entries : [];
      const approved = allEntries.filter((e) => e.is_approved !== false);
      const approvedMap = new Map(approved.map((e) => [e.id, e]));

      const defaultSortedIds = approved
        .toSorted((a, b) => {
          const diff = Number(b.jury_score ?? 7) - Number(a.jury_score ?? 7);
          if (Math.abs(diff) > 0.001) return diff;
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        })
        .map((e) => e.id);

      customSeedOrder = customSeedOrder.filter((id) => approvedMap.has(id));
      defaultSortedIds.forEach((id) => {
        if (!customSeedOrder.includes(id)) customSeedOrder.push(id);
      });
      const orderedEntries = customSeedOrder.slice(0, 32).map((id) => approvedMap.get(id)).filter(Boolean);

      const n = orderedEntries.length;
      const rounds = n >= 2 ? Math.ceil(Math.log2(n)) : 0;
      const bracketSize = rounds > 0 ? Math.pow(2, rounds) : 0;
      const byes = bracketSize - n;
      const bracketDesc = rounds === 1 ? '1 round (Gran Finale secca)' : `${rounds} round (${getRoundLabel(1, rounds)} → Gran Finale)`;

      let pairingPreviewHtml = '';
      if (n >= 2) {
        const sOrder = buildSeedOrder(bracketSize);
        const pairsHtml = [];
        for (let i = 0; i < bracketSize; i += 2) {
          let a = orderedEntries[sOrder[i]] || null;
          let b = orderedEntries[sOrder[i + 1]] || null;
          if (!a && !b) continue;
          if (!a && b) {
            a = b;
            b = null;
          }
          const mNum = pairsHtml.length + 1;
          if (a && !b) {
            pairsHtml.push(`
              <div class="admin-match-card" style="padding:0.65rem 0.85rem;">
                <div style="display:flex; align-items:center; gap:0.55rem; font-size:0.82rem; color:var(--accent);">
                  ${safeImageUrl(a.image_url) ? `<img src="${escapeHtml(safeImageUrl(a.image_url))}" alt="" class="admin-thumb" style="width:2.2rem;height:2.2rem;" />` : ''}
                  <span>Sfida ${mNum} (BYE): <strong>${escapeHtml(a.theme_title)}</strong> avanza al Round 2</span>
                </div>
              </div>`);
          } else if (a && b) {
            pairsHtml.push(`
              <div class="admin-match-card" style="padding:0.65rem 0.85rem;">
                <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap; font-size:0.82rem;">
                  <span class="eco-pill">Sfida ${mNum}</span>
                  ${safeImageUrl(a.image_url) ? `<img src="${escapeHtml(safeImageUrl(a.image_url))}" alt="" class="admin-thumb" style="width:2.2rem;height:2.2rem;" />` : ''}
                  <strong>${escapeHtml(a.theme_title)}</strong>
                  <span style="color:var(--accent); font-weight:800;">VS</span>
                  ${safeImageUrl(b.image_url) ? `<img src="${escapeHtml(safeImageUrl(b.image_url))}" alt="" class="admin-thumb" style="width:2.2rem;height:2.2rem;" />` : ''}
                  <strong>${escapeHtml(b.theme_title)}</strong>
                </div>
              </div>`);
          }
        }

        const seedListHtml = orderedEntries
          .map(
            (e, idx) => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; padding:0.45rem 0.65rem; border-radius:0.65rem; background:var(--surface-2); border:1px solid var(--border);">
              <div style="display:flex; align-items:center; gap:0.5rem; min-width:0;">
                ${safeImageUrl(e.image_url) ? `<img src="${escapeHtml(safeImageUrl(e.image_url))}" alt="" class="admin-thumb" style="width:2.1rem;height:2.1rem;" />` : ''}
                <span style="font-size:0.82rem; font-weight:700; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">#${idx + 1} · ${escapeHtml(e.theme_title)} <span style="color:var(--ink-muted); font-weight:500;">(${escapeHtml(e.nickname)} · ${Number(e.jury_score ?? 7).toFixed(1)})</span></span>
              </div>
              <div style="display:flex; gap:0.3rem; flex-shrink:0;">
                <button type="button" class="btn btn-secondary btn-sm seed-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''}>Su</button>
                <button type="button" class="btn btn-secondary btn-sm seed-down" data-idx="${idx}" ${idx === orderedEntries.length - 1 ? 'disabled' : ''}>Giu</button>
              </div>
            </div>
          `,
          )
          .join('');

        pairingPreviewHtml = `
          <details class="admin-collapse">
            <summary>
              <span>Ordine Teste di Serie &amp; Anteprima Accoppiamenti Round 1 (${pairsHtml.length} ${pairsHtml.length === 1 ? 'sfida' : 'sfide'})</span>
              <span style="font-family:var(--font-mono); font-size:0.7rem;">Espandi</span>
            </summary>
            <div class="admin-grid">
              <div class="admin-grid">${seedListHtml}</div>
              <hr class="admin-divider" />
              <div class="admin-grid">${pairsHtml.join('')}</div>
            </div>
          </details>
        `;
      }

      body.innerHTML = `
        <p style="font-size:0.88rem; color:var(--ink-muted); line-height:1.55;">
          Tutte le proposte spuntate come <strong>Ammesse</strong> nella sezione qui sotto entrano nel tabellone.
          ${n >= 2 ? `<br><strong style="color:var(--accent);">Anteprima tabellone:</strong> ${n} partecipanti · ${bracketDesc}${byes > 0 ? ` · ${byes} BYE per le teste di serie.` : '.'}` : '<br><strong style="color:#f87171;">Servono almeno 2 proposte approvate per avviare il torneo.</strong>'}
        </p>
        ${pairingPreviewHtml}
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center;">
          <button type="button" id="startTourneyBtn" class="btn btn-primary btn-sm" ${n < 2 ? 'disabled' : ''}>
            Chiudi Iscrizioni &amp; Avvia Torneo
          </button>
        </div>
      `;

      body.querySelectorAll('.seed-up').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-idx'));
          if (i > 0) {
            const tmp = customSeedOrder[i - 1];
            customSeedOrder[i - 1] = customSeedOrder[i];
            customSeedOrder[i] = tmp;
            renderTournamentControl(data);
          }
        });
      });
      body.querySelectorAll('.seed-down').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.getAttribute('data-idx'));
          if (i < customSeedOrder.length - 1) {
            const tmp = customSeedOrder[i + 1];
            customSeedOrder[i + 1] = customSeedOrder[i];
            customSeedOrder[i] = tmp;
            renderTournamentControl(data);
          }
        });
      });

      document.getElementById('startTourneyBtn')?.addEventListener('click', async () => {
        if (!confirm(`Vuoi chiudere le iscrizioni e avviare il torneo con ${n} proposte?`)) return;
        setMsg(msgEl, 'Generazione tabellone in corso…');
        try {
          const nextData = await adminAction('admin_start_tournament', {
            community_weight: Number(document.getElementById('cCommunityWeight').value),
            show_jury_live: document.getElementById('cShowJuryLive').checked,
            round_ends_at: fromLocalInputValue(document.getElementById('cRoundEndsAt').value),
            custom_order: customSeedOrder.slice(0, 32),
          });
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Torneo avviato live sul sito!');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
      return;
    }

    if (status === 'tournament' && tourney) {
      const curR = Number(tourney.current_round || 1);
      const totR = Number(tourney.total_rounds || 1);
      const roundName = getRoundLabel(curR, totR);
      const commW = Number(tourney.community_weight ?? 50);
      const juryW = 100 - commW;
      if (heading) heading.textContent = `Torneo Live · ${roundName} (${curR}/${totR})`;
      if (meta) meta.textContent = `${tourney.total_votes || 0} voti nel torneo · ${commW}% Comm / ${juryW}% Giuria`;

      const matches = (tourney.matches || []).filter((m) => Number(m.round_number) === curR);
      const isFinal = matches.filter((m) => !m.is_bye).length === 1 && curR >= totR;

      const matchesHtml = matches
        .map((m, idx) => {
          if (m.is_bye && m.entry_a) {
            return `
              <div class="admin-match-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
                  <strong style="font-size:0.86rem; color:var(--accent);">BYE Automatico — Passa al turno successivo</strong>
                  <span class="eco-pill">Testa di serie</span>
                </div>
                <div style="font-size:0.88rem; font-weight:700;">${escapeHtml(m.entry_a.theme_title)} (${escapeHtml(m.entry_a.nickname)})</div>
              </div>
            `;
          }
          if (!m.entry_a || !m.entry_b) return '';
          const sa = Number(m.score_a ?? 50);
          const sb = Number(m.score_b ?? 50);
          const aLeads = sa >= sb;

          const sideHtml = (entry, votes, commPct, score, leads) => {
            const img = safeImageUrl(entry.image_url);
            return `
              <div class="admin-match-side${leads ? ' is-leading' : ''}">
                <div style="display:flex; gap:0.65rem; align-items:center;">
                  ${img ? `<img src="${escapeHtml(img)}" alt="" class="admin-thumb" />` : ''}
                  <div style="min-width:0;">
                    <div style="font-weight:800; font-size:0.88rem;">${escapeHtml(entry.theme_title)}</div>
                    <div style="font-size:0.75rem; color:var(--ink-muted);">${escapeHtml(entry.nickname)} ${entry.instagram ? `(${escapeHtml(entry.instagram)})` : ''}</div>
                  </div>
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
                  <span class="eco-pill">${votes} voti (${commPct}%)</span>
                  <span class="eco-pill" style="border-color:rgba(242,188,82,0.5);">Totale Misto: ${score.toFixed(1)}/100</span>
                </div>
                <div class="admin-jury-inline">
                  <span>Giuria (0–10):</span>
                  <input type="number" class="admin-jury-input match-jury-val" data-entry-id="${escapeHtml(entry.id)}" min="0" max="10" step="0.5" value="${Number(entry.jury_score ?? 7).toFixed(1)}" />
                  <button type="button" class="btn btn-secondary btn-sm save-match-jury" data-entry-id="${escapeHtml(entry.id)}">Aggiorna</button>
                </div>
              </div>
            `;
          };

          return `
            <div class="admin-match-card">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
                <strong style="font-size:0.88rem; color:var(--accent);">${escapeHtml(roundName)} · Sfida ${idx + 1}</strong>
                <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
                  <span class="eco-pill">In vantaggio: ${escapeHtml(aLeads ? m.entry_a.theme_title : m.entry_b.theme_title)}</span>
                  <button type="button" class="btn btn-secondary btn-sm admin-story-match-btn" data-match-id="${escapeHtml(m.id)}">Storia IG 9:16</button>
                </div>
              </div>
              <div class="admin-match-grid">
                ${sideHtml(m.entry_a, m.votes_a, m.comm_pct_a, sa, aLeads)}
                ${sideHtml(m.entry_b, m.votes_b, m.comm_pct_b, sb, !aLeads)}
              </div>
            </div>
          `;
        })
        .join('');

      body.innerHTML = `
        ${matchesHtml}
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center; margin-top:0.25rem;">
          <button type="button" id="advanceRoundBtn" class="btn btn-primary btn-sm">
            ${isFinal ? 'Calcola &amp; Incorona il Campione sotto la Coppa!' : 'Calcola &amp; Avanza al Prossimo Round'}
          </button>
          ${curR > 1 ? '<button type="button" id="undoRoundBtn" class="btn btn-secondary btn-sm">Torna indietro di 1 Round</button>' : ''}
          <button type="button" id="resetTourneyBtn" class="btn btn-danger-ghost btn-sm">Reimposta / Annulla Torneo</button>
        </div>
      `;

      body.querySelectorAll('.admin-story-match-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const mid = btn.getAttribute('data-match-id');
          const m = matches.find((x) => x.id === mid);
          if (!m || !window.RetroAviaStoryCard) return;
          btn.disabled = true;
          try {
            await window.RetroAviaStoryCard.downloadMatchStory({
              roundLabel: roundName,
              title: `${m.entry_a.theme_title} vs ${m.entry_b.theme_title}`,
              entryA: m.entry_a,
              entryB: m.entry_b,
              commPctA: m.comm_pct_a,
              commPctB: m.comm_pct_b,
              votesA: m.votes_a,
              votesB: m.votes_b,
              scoreA: m.score_a,
              scoreB: m.score_b,
              communityWeight: commW,
            });
            setMsg(msgEl, 'Card Storia 9:16 esportata!');
          } finally {
            btn.disabled = false;
          }
        });
      });

      document.getElementById('undoRoundBtn')?.addEventListener('click', async () => {
        if (!confirm(`Vuoi annullare l'avanzamento a ${roundName} e riaprire il round precedente?`)) return;
        setMsg(msgEl, 'Ripristino round precedente…');
        try {
          const nextData = await adminAction('admin_undo_round');
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Round precedente riaperto!');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });

      body.querySelectorAll('.save-match-jury').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const entryId = btn.getAttribute('data-entry-id');
          const input = body.querySelector(`.match-jury-val[data-entry-id="${CSS.escape(entryId || '')}"]`);
          if (!entryId || !input) return;
          btn.disabled = true;
          setMsg(msgEl, 'Aggiornamento voto giuria…');
          try {
            const nextData = await adminAction('admin_update_entry', {
              entry_id: entryId,
              jury_score: Number(input.value),
            });
            applyAdminPayload(nextData);
            setMsg(msgEl, 'Punteggio Giuria e anteprima calcolo aggiornati!');
          } catch (err) {
            setMsg(msgEl, err.message, true);
          } finally {
            btn.disabled = false;
          }
        });
      });

      document.getElementById('advanceRoundBtn')?.addEventListener('click', async () => {
        const promptTxt = isFinal
          ? 'Confermi il calcolo finale e l’incoronazione del Campione sotto la Coppa RetroAvia?'
          : `Confermi la chiusura di ${roundName} e il passaggio automatico dei vincitori al round successivo?`;
        if (!confirm(promptTxt)) return;
        setMsg(msgEl, 'Calcolo punteggi e avanzamento round…');
        try {
          const nextData = await adminAction('admin_advance_round');
          applyAdminPayload(nextData);
          setMsg(msgEl, isFinal ? 'Campione incoronato e mostrato sotto la Coppa!' : 'Round avanzato automaticamente!');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });

      document.getElementById('resetTourneyBtn')?.addEventListener('click', async () => {
        if (!confirm('Vuoi annullare il torneo corrente e tornare alla Raccolta Idee? I voti del torneo verranno azzerati.')) return;
        setMsg(msgEl, 'Ripristino in corso…');
        try {
          const nextData = await adminAction('admin_reset_tournament', { next_status: 'submissions' });
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Torneo reimpostato su Raccolta Idee.');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
      return;
    }

    if (status === 'completed' && tourney) {
      if (heading) heading.textContent = 'Torneo Concluso — Campione sotto la Coppa RetroAvia';
      const champ = tourney.champion;
      const ru = tourney.runner_up;
      const champImg = champ ? safeImageUrl(champ.image_url) : '';
      body.innerHTML = `
        <div class="admin-match-card">
          <strong style="color:var(--accent);">1° Classificato (Coppa RetroAvia):</strong>
          <div style="display:flex; align-items:center; gap:0.85rem;">
            ${champImg ? `<img src="${escapeHtml(champImg)}" alt="" class="admin-thumb" />` : ''}
            <div>
              <div style="font-weight:800; font-size:1rem;">${champ ? escapeHtml(champ.theme_title) : '—'}</div>
              <div style="font-size:0.8rem; color:var(--ink-muted);">${champ ? escapeHtml(champ.nickname) : ''}</div>
            </div>
          </div>
          ${ru ? `<div style="font-size:0.82rem; color:var(--ink-muted);"><strong>2° Classificato:</strong> ${escapeHtml(ru.theme_title)} (${escapeHtml(ru.nickname)})</div>` : ''}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
          <button type="button" id="adminChampStoryBtn" class="btn btn-secondary btn-sm">Storia IG 9:16 Campione</button>
          <button type="button" id="undoChampBtn" class="btn btn-secondary btn-sm">Torna alla Finale (Annulla Esito)</button>
          <button type="button" id="reopenEdBtn" class="btn btn-primary btn-sm">Apri Nuova Edizione</button>
          <button type="button" id="hideContestBtn" class="btn btn-danger-ghost btn-sm">Nascondi Contest</button>
        </div>
      `;
      document.getElementById('adminChampStoryBtn')?.addEventListener('click', async () => {
        if (!champ || !window.RetroAviaStoryCard) return;
        const fm = (tourney.matches || []).find((m) => Number(m.round_number) === Number(tourney.total_rounds) && !m.is_bye);
        const isA = fm && fm.entry_a_id === champ.id;
        await window.RetroAviaStoryCard.downloadChampionStory({
          editionLabel: contest.deadline_text || '',
          champion: champ,
          runnerUp: ru,
          finalScore: fm ? (isA ? fm.score_a : fm.score_b) : null,
          commPct: fm ? (isA ? fm.comm_pct_a : fm.comm_pct_b) : null,
          juryScore: champ.jury_score,
        });
        setMsg(msgEl, 'Card Storia Campione 9:16 esportata!');
      });
      document.getElementById('undoChampBtn')?.addEventListener('click', async () => {
        if (!confirm('Vuoi annullare la chiusura della Finale e riaprirla al voto?')) return;
        try {
          const nextData = await adminAction('admin_undo_round');
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Finale riaperta al voto!');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
      document.getElementById('reopenEdBtn')?.addEventListener('click', async () => {
        if (!confirm('Vuoi archiviare questa Coppa e riaprire il modulo di Raccolta Idee per una nuova edizione?')) return;
        try {
          const nextData = await adminAction('admin_reset_tournament', { next_status: 'submissions' });
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Nuova edizione aperta in Raccolta Idee!');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
      document.getElementById('hideContestBtn')?.addEventListener('click', async () => {
        try {
          const nextData = await adminAction('admin_reset_tournament', { next_status: 'hidden' });
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Contest nascosto dal sito.');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
    }
  }

  function renderEntries(entries) {
    const list = document.getElementById('entriesList');
    const span = document.getElementById('entriesCountSpan');
    const approvedEntries = entries.filter((x) => x.is_approved !== false);
    const pendingEntries = entries.filter((x) => x.is_approved === false);

    if (span) span.textContent = String(entries.length);
    const cAll = document.getElementById('efCountAll');
    const cApp = document.getElementById('efCountApp');
    const cPend = document.getElementById('efCountPend');
    if (cAll) cAll.textContent = String(entries.length);
    if (cApp) cApp.textContent = String(approvedEntries.length);
    if (cPend) cPend.textContent = String(pendingEntries.length);

    if (!list) return;
    const visible = entryFilter === 'approved' ? approvedEntries : entryFilter === 'pending' ? pendingEntries : entries;

    if (!visible.length) {
      list.innerHTML = `<p style="color: var(--ink-muted); font-size: 0.9rem; grid-column: 1 / -1;">${
        entries.length ? 'Nessuna proposta corrisponde al filtro selezionato.' : 'Nessuna proposta ricevuta finora. Puoi aggiungerne una manualmente o attendere gli invii dal sito.'
      }</p>`;
      return;
    }
    list.replaceChildren();
    visible.forEach((item) => {
      const card = document.createElement('div');
      card.className = 'admin-entry-card';
      const when = item.created_at ? new Date(item.created_at).toLocaleDateString('it-IT') : '';
      const imgUrl = safeImageUrl(item.image_url);
      const metaParts = [item.instagram, item.email, item.consent_version ? `Consenso ${item.consent_version}` : ''].filter(Boolean);

      card.innerHTML = `
        ${
          imgUrl
            ? `<a href="${escapeHtml(imgUrl)}" target="_blank" rel="noopener noreferrer" title="Apri immagine originale"><img src="${escapeHtml(imgUrl)}" alt="" class="admin-entry-thumb" /></a>`
            : `<div class="admin-entry-thumb" title="Immagine assente o non verificata"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg></div>`
        }
        <div class="admin-entry-body">
          <div class="admin-entry-head">
            <span class="eco-pill">${escapeHtml(getCategoryLabel(item.category))}</span>
            <span class="entry-when" style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent);"></span>
          </div>
          <strong class="entry-title" style="font-size:0.94rem;"></strong>
          <p class="entry-idea" style="font-size: 0.82rem; color: var(--ink-muted);"></p>
          <div class="entry-meta" style="font-size: 0.74rem; color: var(--ink-muted);"></div>
          <div class="admin-entry-controls">
            <div class="admin-jury-inline">
              <label style="display:inline-flex; align-items:center; gap:0.35rem; cursor:pointer;">
                <input type="checkbox" class="entry-approved-chk" ${item.is_approved !== false ? 'checked' : ''} />
                <span>Ammessa</span>
              </label>
              <span>· Giuria:</span>
              <input type="number" class="admin-jury-input entry-jury-val" min="0" max="10" step="0.5" value="${Number(item.jury_score ?? 7).toFixed(1)}" />
              <button type="button" class="btn btn-secondary btn-sm save-entry-btn">Salva</button>
            </div>
            <button type="button" class="btn btn-danger-ghost btn-sm del-entry">Elimina</button>
          </div>
        </div>
      `;
      card.querySelector('.entry-title').textContent = `${item.theme_title} — di ${item.nickname}`;
      card.querySelector('.entry-when').textContent = when;
      card.querySelector('.entry-idea').textContent = item.idea_details;
      card.querySelector('.entry-meta').textContent = metaParts.join(' · ') || 'Nessun contatto aggiuntivo';

      card.querySelector('.save-entry-btn').addEventListener('click', async () => {
        const juryVal = Number(card.querySelector('.entry-jury-val').value);
        const approvedVal = card.querySelector('.entry-approved-chk').checked;
        try {
          const nextData = await adminAction('admin_update_entry', {
            entry_id: item.id,
            jury_score: juryVal,
            is_approved: approvedVal,
          });
          applyAdminPayload(nextData);
          showToast('Proposta aggiornata!');
        } catch (err) {
          showToast(err.message, true);
        }
      });

      card.querySelector('.del-entry').addEventListener('click', async () => {
        if (!confirm(`Eliminare "${item.theme_title}"?`)) return;
        try {
          const nextData = await adminAction('admin_delete_entry', { entry_id: item.id });
          applyAdminPayload(nextData);
          showToast('Proposta eliminata.');
        } catch (err) {
          showToast(err.message, true);
        }
      });

      list.appendChild(card);
    });
  }

  function syncWeightReadout() {
    const inp = document.getElementById('cCommunityWeight');
    const val = Number(inp?.value ?? 50);
    setRangeFill(inp);
    const el = document.getElementById('weightReadout');
    if (el) el.textContent = `${val}% Community · ${100 - val}% Giuria`;
  }

  function updateWbPreview(url) {
    const safeUrl = safeImageUrl(url);
    document.getElementById('wbImageUrl').value = safeUrl;
    document.getElementById('wbRemoveImgBtn').hidden = !safeUrl;
    const box = document.getElementById('wbThumbBox');
    if (!box) return;
    if (safeUrl) {
      box.innerHTML = `<img src="${escapeHtml(safeUrl)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:0.55rem;" />`;
    } else {
      box.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
    }
  }

  function renderWorkbenchAdmin(wb) {
    if (!wb) return;
    document.getElementById('wbActiveCheck').checked = wb.is_active !== false;
    document.getElementById('wbTitleIt').value = wb.title_it || '';
    document.getElementById('wbTitleEn').value = wb.title_en || '';
    document.getElementById('wbCategory').value = wb.category || 'casio';
    const pct = Number(wb.progress_pct ?? 75);
    const progInp = document.getElementById('wbProgress');
    progInp.value = String(pct);
    setRangeFill(progInp);
    document.getElementById('wbPctReadout').textContent = `${pct}%`;
    document.getElementById('wbNoteIt').value = wb.status_note_it || '';
    document.getElementById('wbNoteEn').value = wb.status_note_en || '';
    document.getElementById('wbEtaIt').value = wb.eta_text_it || '';
    document.getElementById('wbEtaEn').value = wb.eta_text_en || '';
    updateWbPreview(safeImageUrl(wb.image_url));
  }

  function renderHofAdmin(list) {
    const box = document.getElementById('hofAdminList');
    const countEl = document.getElementById('hofAdminCount');
    const msgEl = document.getElementById('hofAdminMsg');
    if (countEl) countEl.textContent = String(list.length);
    if (!box) return;
    if (!list.length) {
      box.innerHTML =
        '<p style="color:var(--ink-muted); font-size:0.88rem;">Nessun campione archiviato finora. Si popolerà automaticamente al termine del primo torneo.</p>';
      return;
    }
    box.replaceChildren();
    list.forEach((h) => {
      const card = document.createElement('div');
      card.className = 'admin-entry-card';
      const cImg = safeImageUrl(h.concept_image_url);
      const rImg = safeImageUrl(h.real_prototype_image_url);
      card.innerHTML = `
        <div style="display:flex; gap:0.55rem;">
          <div style="display:grid; gap:0.2rem; text-align:center;">
            ${cImg ? `<img src="${escapeHtml(cImg)}" alt="" class="admin-thumb" />` : '<div class="admin-thumb">—</div>'}
            <span style="font-size:0.64rem; color:var(--ink-muted); font-family:var(--font-mono);">Concept</span>
          </div>
          <div style="display:grid; gap:0.2rem; text-align:center;">
            ${rImg ? `<img src="${escapeHtml(rImg)}" alt="" class="admin-thumb" />` : '<div class="admin-thumb">WIP</div>'}
            <span style="font-size:0.64rem; color:var(--ink-muted); font-family:var(--font-mono);">Reale</span>
          </div>
        </div>
        <div class="admin-entry-body">
          <div class="admin-entry-head">
            <strong>${escapeHtml(h.theme_title)} — ${escapeHtml(h.nickname)}</strong>
            <span class="eco-pill">${h.final_score !== null ? `${Number(h.final_score).toFixed(1)}/100` : 'Campione'}</span>
          </div>
          <div class="admin-grid-2">
            <input type="text" class="contest-input hof-ed-input" value="${escapeHtml(h.edition_label || '')}" placeholder="Nome Edizione" />
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
              <input type="file" class="hof-real-file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
              <input type="hidden" class="hof-real-url" value="${escapeHtml(rImg)}" />
              <button type="button" class="btn btn-secondary btn-sm hof-upload-btn">Carica Prototipo Reale</button>
              <button type="button" class="btn btn-danger-ghost btn-sm hof-rem-btn" ${rImg ? '' : 'hidden'}>Togli</button>
            </div>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:0.25rem;">
            <button type="button" class="btn btn-primary btn-sm hof-save-btn">Salva Edizione</button>
            <button type="button" class="btn btn-danger-ghost btn-sm hof-del-btn">Elimina dall'Albo</button>
          </div>
        </div>
      `;
      const fInput = card.querySelector('.hof-real-file');
      const upBtn = card.querySelector('.hof-upload-btn');
      const remBtn = card.querySelector('.hof-rem-btn');
      const urlInp = card.querySelector('.hof-real-url');

      upBtn.addEventListener('click', () => fInput.click());
      remBtn.addEventListener('click', () => {
        urlInp.value = '';
        remBtn.hidden = true;
        setMsg(msgEl, 'Foto rimossa: clicca Salva Edizione per confermare.');
      });
      fInput.addEventListener('change', async () => {
        const f = fInput.files?.[0];
        if (!f) return;
        upBtn.disabled = true;
        setMsg(msgEl, 'Caricamento foto prototipo…');
        try {
          const url = await adminUploadImage(f, 'hof', 1200);
          urlInp.value = url;
          remBtn.hidden = false;
          setMsg(msgEl, 'Foto caricata! Clicca Salva Edizione.');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        } finally {
          upBtn.disabled = false;
        }
      });
      card.querySelector('.hof-save-btn').addEventListener('click', async () => {
        try {
          const nextData = await adminAction('admin_update_hof', {
            hof_id: h.id,
            edition_label: card.querySelector('.hof-ed-input').value.trim(),
            real_prototype_image_url: urlInp.value.trim(),
          });
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Albo d’Oro aggiornato!');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
      card.querySelector('.hof-del-btn').addEventListener('click', async () => {
        if (!confirm(`Eliminare "${h.theme_title}" dall'Albo d'Oro?`)) return;
        try {
          const nextData = await adminAction('admin_delete_hof', { hof_id: h.id });
          applyAdminPayload(nextData);
          setMsg(msgEl, 'Voce eliminata dall’Albo d’Oro.');
        } catch (err) {
          setMsg(msgEl, err.message, true);
        }
      });
      box.appendChild(card);
    });
  }

  function createReelRow(r) {
    const list = document.getElementById('reelsAdminList');
    const msg = document.getElementById('reelsMsg');
    const row = document.createElement('div');
    row.className = 'admin-reel-card';
    const img = safeImageUrl(r.cover_url, true);
    row.innerHTML = `
      <div style="display:grid; gap:0.4rem; justify-items:center; flex-shrink:0;">
        <div class="admin-thumb-reel reel-thumb">${img ? `<img src="${escapeHtml(img)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:0.55rem;" />` : ''}</div>
        <input type="file" class="reel-file" accept="image/png,image/jpeg,image/webp,image/gif" hidden />
        <input type="hidden" class="reel-cover" value="${escapeHtml(img)}" />
        <button type="button" class="btn btn-secondary btn-sm reel-up-btn">Cover</button>
      </div>
      <div style="flex:1 1 auto; min-width:0; display:grid; gap:0.48rem;">
        <div class="admin-grid-2">
          <input type="text" class="contest-input reel-tag" placeholder="Tag (es. Casio Mod)" value="${escapeHtml(r.tag_label || 'Casio Mod')}" />
          <input type="text" class="contest-input reel-it" placeholder="Titolo IT *" value="${escapeHtml(r.title_it || '')}" required />
        </div>
        <input type="text" class="contest-input reel-en" placeholder="Title EN (opzionale)" value="${escapeHtml(r.title_en || '')}" />
        <div style="display:flex; gap:0.45rem; align-items:center;">
          <input type="url" class="contest-input reel-url" style="flex:1 1 auto;" placeholder="https://www.instagram.com/..." value="${escapeHtml(r.reel_url || 'https://www.instagram.com/retroavia_/reels/')}" />
          <button type="button" class="btn btn-danger-ghost btn-sm reel-del-btn">Rimuovi</button>
        </div>
      </div>
    `;
    const fInp = row.querySelector('.reel-file');
    const uBtn = row.querySelector('.reel-up-btn');
    uBtn.addEventListener('click', () => fInp.click());
    fInp.addEventListener('change', async () => {
      const f = fInp.files?.[0];
      if (!f) return;
      uBtn.disabled = true;
      setMsg(msg, 'Caricamento cover Reel…');
      try {
        const url = await adminUploadImage(f, 'reels', 900);
        row.querySelector('.reel-cover').value = url;
        row.querySelector('.reel-thumb').innerHTML = `<img src="${escapeHtml(url)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:0.55rem;" />`;
        setMsg(msg, 'Cover caricata! Clicca Salva Strip Reel.');
      } catch (err) {
        setMsg(msg, err.message, true);
      } finally {
        uBtn.disabled = false;
      }
    });
    row.querySelector('.reel-del-btn').addEventListener('click', () => {
      if (list.children.length > 1) row.remove();
      else showToast('Mantieni almeno 1 Reel nella strip.', true);
    });
    return row;
  }

  function renderReelsAdmin(reels) {
    const list = document.getElementById('reelsAdminList');
    if (!list) return;
    list.replaceChildren();
    (reels || []).forEach((r) => list.appendChild(createReelRow(r)));
  }

  function applyAdminPayload(data) {
    currentState = data;
    document.getElementById('loginCard').hidden = true;
    document.getElementById('dashboard').hidden = false;
    document.getElementById('logoutBtn').hidden = false;
    document.getElementById('refreshAdminBtn').hidden = false;
    bumpIdleTimer();
    switchTab(activeTab);

    const entries = Array.isArray(data.entries) ? data.entries : [];
    const approvedCount = entries.filter((e) => e.is_approved !== false).length;
    const totalPollVotes = Number(data.poll?.total_votes || 0);
    const totalTourneyVotes = Number(data.tournament?.total_votes || 0);

    document.getElementById('kpiEntries').textContent = `${approvedCount} approvate`;
    document.getElementById('kpiEntriesSub').textContent = `${entries.length} totali in archivio`;
    document.getElementById('kpiTourneyVotes').textContent = String(totalTourneyVotes);
    document.getElementById('kpiPollVotes').textContent = String(totalPollVotes);

    document.getElementById('tabBadgeEntries').textContent = String(entries.length);
    document.getElementById('tabBadgePoll').textContent = String(totalPollVotes);
    document.getElementById('tabBadgeHof').textContent = String((data.hall_of_fame || []).length);

    if (data.poll) {
      document.getElementById('pollTitleIt').value = data.poll.title_it || '';
      document.getElementById('pollTitleEn').value = data.poll.title_en || '';
      document.getElementById('pollSubIt').value = data.poll.subtitle_it || '';
      document.getElementById('pollSubEn').value = data.poll.subtitle_en || '';
      document.getElementById('adminTotalVotes').textContent = `${totalPollVotes} voti reali`;
      renderOptions(data.poll.options || [], data.poll.counts || {}, totalPollVotes);
    }

    if (data.contest) {
      const st = data.contest.status || (data.contest.is_active ? 'submissions' : 'hidden');
      const stPill = document.getElementById('contestStatusPill');
      const stSel = document.getElementById('contestStatusSelect');
      const kpiSt = document.getElementById('kpiStatus');
      const kpiDot = document.getElementById('kpiStatusDot');
      const shortLabels = {
        hidden: 'Nascosto',
        submissions: 'Raccolta Idee',
        tournament: `Torneo R${data.contest.current_round || 1}/${data.contest.total_rounds || 1}`,
        completed: 'Coppa Assegnata',
      };
      const statusLabels = {
        hidden: 'Stato: Nascosto',
        submissions: 'Stato: Raccolta Idee',
        tournament: `Stato: Torneo Live (${data.contest.current_round}/${data.contest.total_rounds})`,
        completed: 'Stato: Concluso (Coppa)',
      };
      if (kpiSt) kpiSt.textContent = shortLabels[st] || st;
      if (kpiDot) {
        kpiDot.className =
          'status-dot ' + (st === 'submissions' ? 'is-sub' : st === 'tournament' ? 'is-live' : st === 'completed' ? 'is-done' : '');
      }
      document.getElementById('kpiCategorySub').textContent = `Categoria: ${getCategoryLabel(data.contest.category)}`;
      const commW = Number(data.contest.community_weight ?? 50);
      document.getElementById('kpiWeightSub').textContent = `${commW}% Comm / ${100 - commW}% Giuria`;

      if (stPill) stPill.textContent = statusLabels[st] || st;
      if (stSel) {
        if (st === 'tournament' || st === 'completed') {
          stSel.value = 'submissions';
          stSel.disabled = true;
        } else {
          stSel.disabled = false;
          stSel.value = st;
        }
      }
      document.getElementById('cCategory').value = data.contest.category || 'casio';
      const mCatEl = document.getElementById('mCategory');
      if (mCatEl) mCatEl.value = data.contest.category || 'casio';
      document.getElementById('cCommunityWeight').value = String(commW);
      syncWeightReadout();
      document.getElementById('cShowJuryLive').checked = data.contest.show_jury_live !== false;
      document.getElementById('cTitleIt').value = data.contest.title_it || '';
      document.getElementById('cTitleEn').value = data.contest.title_en || '';
      document.getElementById('cDescIt').value = data.contest.description_it || '';
      document.getElementById('cDescEn').value = data.contest.description_en || '';
      document.getElementById('cRecIt').value = data.contest.recognition_it || '';
      document.getElementById('cRecEn').value = data.contest.recognition_en || '';
      document.getElementById('cDeadline').value = data.contest.deadline_text || '';
      document.getElementById('cRoundEndsAt').value = toLocalInputValue(data.contest.round_ends_at);
    }

    renderTournamentControl(data);
    renderEntries(entries);
    renderWorkbenchAdmin(data.workbench);
    renderHofAdmin(data.hall_of_fame || []);
    renderReelsAdmin(data.reels || []);
  }

  /* ================= STATISTICHE / ANALYTICS ================= */
  let statsDays = Number(sessionStorage.getItem('retroavia_admin_st_days') || 7);
  if (![1, 7, 30, 90, 365].includes(statsDays)) statsDays = 7;
  let statsSite = sessionStorage.getItem('retroavia_admin_st_site') || 'hub';
  let statsData = null;
  let statsFetchedAt = 0;
  let statsLoading = false;
  let statsAutoTimer = null;

  const ST_OPTOUT_KEY = 'retroavia_analytics_optout';
  const ST_RANGE_LABELS = {
    1: 'Ultime 24 ore',
    7: 'Ultimi 7 giorni',
    30: 'Ultimi 30 giorni',
    90: 'Ultimi 90 giorni',
    365: 'Ultimi 12 mesi',
  };
  const ST_SITE_LABELS = {
    hub: 'Sito principale (RetroAvia)',
    configurator: 'Sandbox 2D/3D (Configuratore)',
    gallery: 'Galleria 76+',
    game: 'The Dark Chronicles',
  };
  const ST_PAGE_LABELS = {
    '/': 'Home (/)',
    '/privacy.html': 'Privacy & Cookie',
    '/note-legali.html': 'Note Legali',
  };
  const ST_SECTION_LABELS = {
    home: 'Hero & Intro',
    creations: 'Le mie passioni (Casio · 3D · GB)',
    tools: 'Sandbox, Gioco & Shop',
    'lab-hub': 'Community (Quiz · Sondaggio · Sfida)',
    gallery: 'Galleria & Ultimi Reel',
    process: 'Come nasce un progetto',
    faq: 'FAQ',
    contact: 'Contatti & Footer',
  };
  const ST_EVENT_LABELS = {
    poll_vote: 'Voto Sondaggio Live',
    tournament_vote: 'Voto Duello Torneo',
    contest_submit: 'Invio Idea Sfida',
    quiz_complete: 'Quiz 15s completato',
    studio_open: 'Apertura Sandbox 2D/3D',
    gallery_open: 'Zoom foto Galleria',
    gallery_filter: 'Filtro Galleria',
    gallery_share: 'Condivisione creazione',
    fav_add: 'Salvataggio nei Preferiti',
    fav_remove: 'Rimozione dai Preferiti',
    fav_open: 'Apertura bacheca Salvati',
    fav_brief_copy: 'Copia Scheda Idea (DM)',
    kit_inspect: 'Ispezione Kit 4 Accessori',
    welcome_cta: 'Click Welcome Contestuale',
    nudge_shown: 'Smart Nudge mostrato',
    nudge_click: 'Click Smart Nudge',
    quick_casio: 'Scorciatoia Hero Casio',
    quick_gameboy: 'Scorciatoia Hero Game Boy',
    quick_cases3d: 'Scorciatoia Hero Custodie 3D',
    quick_channels: 'Scorciatoia Canali Ufficiali',
    passport_complete: 'Passaporto 5/5 sbloccato',
    cmd_palette_open: 'Ricerca rapida (Cmd+K)',
    lang_switch: 'Cambio lingua',
    copy_email: 'Copia email contatto',
    js_error: 'Errore JavaScript rilevato',
  };
  const ST_OUTBOUND_LABELS = {
    'configuratore-five.vercel.app': 'Sandbox 2D/3D',
    'retroavia.github.io/Galleria': 'Galleria Completa',
    'thedarkchronicles.vercel.app': 'The Dark Chronicles',
    'instagram.com': 'Instagram @retroavia_',
    'ebay.it': 'eBay retroavia',
    'it.wallapop.com': 'Wallapop',
    'wallapop.com': 'Wallapop',
    'ko-fi.com': 'Ko-fi Supporto',
    email: 'Email diretta',
  };
  const ST_REF_LABELS = {
    'com.pinterest': 'Pinterest App',
    'pinterest.com': 'Pinterest',
    'com.instagram.android': 'Instagram App',
    'instagram.com': 'Instagram',
    'facebook.com': 'Facebook',
    'tiktok.com': 'TikTok',
    'youtube.com': 'YouTube',
    'google.com': 'Google',
    'x.com': 'X / Twitter',
  };
  const ST_DEVICE_LABELS = { mobile: 'Smartphone', desktop: 'Desktop / PC', tablet: 'Tablet' };
  const ST_DEVICE_COLORS = { mobile: '#f2bc52', desktop: '#d92d34', tablet: '#22d3ee' };

  function stPlural(n, one, many) {
    return Number(n) === 1 ? one : many;
  }
  function stRefLabel(ref) {
    if (!ref) return '';
    return ST_REF_LABELS[ref] || ref;
  }

  let regionDisplay = null;
  let langDisplay = null;
  try {
    regionDisplay = new Intl.DisplayNames(['it'], { type: 'region' });
  } catch {
    /* unsupported */
  }
  try {
    langDisplay = new Intl.DisplayNames(['it'], { type: 'language' });
  } catch {
    /* unsupported */
  }

  function stCountryName(code) {
    if (!code) return 'Non rilevato';
    try {
      return `${regionDisplay ? regionDisplay.of(code) : code} (${code})`;
    } catch {
      return code;
    }
  }
  function stLangName(code) {
    if (!code) return 'Sconosciuta';
    try {
      const label = langDisplay ? langDisplay.of(code) : code;
      return `${label.charAt(0).toUpperCase()}${label.slice(1)} (${code})`;
    } catch {
      return code;
    }
  }
  function stFmtDur(sec) {
    const s = Math.max(0, Math.round(Number(sec || 0)));
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}m ${String(rem).padStart(2, '0')}s`;
  }
  function stFmtNum(n) {
    return new Intl.NumberFormat('it-IT').format(Math.round(Number(n || 0)));
  }
  function stDeltaBadge(curr, prev, { invert = false, isPct = false } = {}) {
    if (curr == null || prev == null) return '<span class="st-delta">n/d</span>';
    const c = Number(curr);
    const p = Number(prev);
    if (!Number.isFinite(c) || !Number.isFinite(p)) return '<span class="st-delta">n/d</span>';
    if (p === 0 && c === 0) return '<span class="st-delta">= 0% vs prec.</span>';
    if (p === 0) return `<span class="st-delta ${invert ? 'is-down' : 'is-up'}">nuovo</span>`;
    let diffPct;
    let label;
    if (isPct) {
      diffPct = c - p;
      label = `${diffPct > 0 ? '+' : ''}${diffPct.toFixed(1)} pt`;
    } else {
      diffPct = ((c - p) / p) * 100;
      label = `${diffPct > 0 ? '+' : ''}${Math.round(diffPct)}%`;
    }
    const cls = Math.abs(diffPct) < 0.5 ? '' : (diffPct > 0 ? !invert : invert) ? 'is-up' : 'is-down';
    return `<span class="st-delta ${cls}">${escapeHtml(label)} vs prec.</span>`;
  }

  function computeFunnelMetrics(d) {
    const sum = d?.summary || {};
    const sessions = Math.max(0, Number(sum.sessions || 0));
    const secMap = new Map((d?.top?.sections || []).map((x) => [x.k, Number(x.s || x.c || 0)]));
    const pctOfSessions = (count) => (sessions > 0 ? Math.min(100, Math.round((count / sessions) * 100)) : 0);
    const outSessions = sum.outbound_sessions != null ? Number(sum.outbound_sessions) : Math.min(sessions, Number(sum.outbound_clicks || 0));
    const intSessions = sum.interaction_sessions != null ? Number(sum.interaction_sessions) : Math.min(sessions, Number(sum.interactions || 0));
    return {
      sessions,
      creationsPct: pctOfSessions(secMap.get('creations') || 0),
      toolsPct: pctOfSessions(secMap.get('tools') || 0),
      communityPct: pctOfSessions(secMap.get('lab-hub') || 0),
      galleryPct: pctOfSessions(secMap.get('gallery') || 0),
      outboundRatePct: sessions > 0 ? Math.min(100, Math.round((outSessions / sessions) * 1000) / 10) : 0,
      interactionRatePct: sessions > 0 ? Math.min(100, Math.round((intSessions / sessions) * 1000) / 10) : 0,
    };
  }

  function stRenderFunnel(d) {
    const el = document.getElementById('stFunnel');
    if (!el) return;
    const f = computeFunnelMetrics(d);
    const items = [
      { label: 'Superano Hero → Creazioni', val: `${f.creationsPct}%`, sub: 'delle sessioni' },
      { label: 'Raggiungono Sandbox & Shop', val: `${f.toolsPct}%`, sub: 'delle sessioni' },
      { label: 'Esplorano Community Hub', val: `${f.communityPct}%`, sub: 'delle sessioni' },
      { label: 'Click verso Canali / Sandbox', val: `${f.outboundRatePct}%`, sub: `${f.interactionRatePct}% interazioni attive` },
    ];
    el.innerHTML = items
      .map(
        (x) => `
        <div class="st-kpi">
          <span class="st-kpi-label">${escapeHtml(x.label)}</span>
          <div class="st-kpi-value" style="font-size:1.3rem;">${escapeHtml(x.val)}</div>
          <span class="admin-kpi-sub">${escapeHtml(x.sub)}</span>
        </div>`,
      )
      .join('');
  }

  function stRenderBars(elId, rows, { emptyMsg = 'Nessun dato nel periodo.', labelFn = (k) => k || '—', subFn = null, totalBase = null, valFn = null, fillByShare = false } = {}) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (!Array.isArray(rows) || !rows.length) {
      el.innerHTML = `<div class="st-empty">${escapeHtml(emptyMsg)}</div>`;
      return;
    }
    const getVal = valFn || ((r) => Number(r.c || 0));
    const maxC = Math.max(1, ...rows.map(getVal));
    const sumC = totalBase && totalBase > 0 ? totalBase : rows.reduce((acc, r) => acc + getVal(r), 0) || 1;
    el.innerHTML = rows
      .map((r, i) => {
        const count = getVal(r);
        const sharePct = Math.min(100, Math.round((count / sumC) * 100));
        const fillPct = fillByShare ? Math.max(3, sharePct) : Math.max(3, Math.round((count / maxC) * 100));
        const main = escapeHtml(labelFn(r.k, r));
        const sub = subFn ? subFn(r.k, r) : '';
        return `
          <div class="st-bar">
            <span class="st-bar-fill" style="width:${fillPct}%; animation-delay:${Math.min(i * 35, 280)}ms;"></span>
            <span class="st-bar-label">${main}${sub ? `<small>${escapeHtml(sub)}</small>` : ''}</span>
            <span class="st-bar-num">${stFmtNum(count)}<em>${sharePct}%</em></span>
          </div>`;
      })
      .join('');
  }

  function stRenderChart(series, bucket) {
    const wrap = document.getElementById('stChartWrap');
    if (!wrap) return;
    const pts = Array.isArray(series) ? series : [];
    if (!pts.length) {
      wrap.innerHTML = '<div class="st-empty">Nessun punto dati disponibile.</div>';
      return;
    }

    const W = 820;
    const H = 220;
    const pad = { top: 16, right: 16, bottom: 28, left: 42 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;
    const maxY = Math.max(4, ...pts.map((p) => Number(p.pv || 0)));
    const niceMax = Math.ceil(maxY / 4) * 4;

    const xAt = (i) => pad.left + (pts.length === 1 ? cw / 2 : (i / (pts.length - 1)) * cw);
    const yAt = (v) => pad.top + ch - (Math.max(0, Number(v || 0)) / niceMax) * ch;

    const pvCoords = pts.map((p, i) => [xAt(i), yAt(p.pv)]);
    const uvCoords = pts.map((p, i) => [xAt(i), yAt(p.uv)]);
    const pvLine = pvCoords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const uvLine = uvCoords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const pvArea = `${pvLine} L${pvCoords[pvCoords.length - 1][0].toFixed(1)},${(pad.top + ch).toFixed(1)} L${pvCoords[0][0].toFixed(1)},${(pad.top + ch).toFixed(1)} Z`;

    const gridLines = [0, 0.25, 0.5, 0.75, 1]
      .map((t) => {
        const val = Math.round(niceMax * t);
        const y = yAt(val).toFixed(1);
        return `<line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="rgba(255,236,204,0.08)" /><text x="${pad.left - 8}" y="${Number(y) + 3}" text-anchor="end">${val}</text>`;
      })
      .join('');

    const fmtTick = (iso) => {
      if (!iso) return '';
      if (bucket === 'hour') return iso.slice(11, 16);
      return `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
    };
    const step = Math.max(1, Math.ceil(pts.length / 7));
    const xTicks = pts
      .map((p, i) =>
        (i % step === 0 && pts.length - 1 - i >= Math.ceil(step * 0.45)) || i === pts.length - 1
          ? `<text x="${xAt(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${escapeHtml(fmtTick(p.t))}</text>`
          : '',
      )
      .join('');

    wrap.innerHTML = `
      <svg class="st-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafico pagine viste e visitatori">
        <defs>
          <linearGradient id="stPvGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f2bc52" stop-opacity="0.34" />
            <stop offset="100%" stop-color="#f2bc52" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${xTicks}
        <path d="${pvArea}" fill="url(#stPvGrad)" />
        <path d="${pvLine}" fill="none" stroke="#f2bc52" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
        <path d="${uvLine}" fill="none" stroke="#d92d34" stroke-width="2" stroke-dasharray="4 3" stroke-linejoin="round" stroke-linecap="round" />
        <line id="stHoverLine" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + ch}" stroke="rgba(255,236,204,0.3)" stroke-dasharray="2 2" hidden />
        <circle id="stDotPv" r="4.5" fill="#f2bc52" stroke="#080606" stroke-width="2" hidden />
        <circle id="stDotUv" r="4" fill="#d92d34" stroke="#080606" stroke-width="2" hidden />
        <rect id="stHitArea" x="${pad.left}" y="${pad.top}" width="${cw}" height="${ch}" fill="transparent" style="cursor:crosshair;" />
      </svg>
      <div class="st-tip" id="stTip" hidden></div>`;

    const svg = wrap.querySelector('svg');
    const hit = wrap.querySelector('#stHitArea');
    const tip = wrap.querySelector('#stTip');
    const hLine = wrap.querySelector('#stHoverLine');
    const dPv = wrap.querySelector('#stDotPv');
    const dUv = wrap.querySelector('#stDotUv');

    const showAt = (clientX) => {
      const rect = svg.getBoundingClientRect();
      const svgX = ((clientX - rect.left) / Math.max(1, rect.width)) * W;
      const ratio = Math.min(1, Math.max(0, (svgX - pad.left) / Math.max(1, cw)));
      const idx = pts.length === 1 ? 0 : Math.round(ratio * (pts.length - 1));
      const p = pts[idx];
      if (!p) return;
      const cx = xAt(idx);
      const cyPv = yAt(p.pv);
      const cyUv = yAt(p.uv);
      hLine.setAttribute('x1', cx.toFixed(1));
      hLine.setAttribute('x2', cx.toFixed(1));
      hLine.removeAttribute('hidden');
      dPv.setAttribute('cx', cx.toFixed(1));
      dPv.setAttribute('cy', cyPv.toFixed(1));
      dPv.removeAttribute('hidden');
      dUv.setAttribute('cx', cx.toFixed(1));
      dUv.setAttribute('cy', cyUv.toFixed(1));
      dUv.removeAttribute('hidden');
      const label =
        bucket === 'hour' ? `${p.t.slice(8, 10)}/${p.t.slice(5, 7)} ore ${p.t.slice(11, 16)}` : `${p.t.slice(8, 10)}/${p.t.slice(5, 7)}/${p.t.slice(0, 4)}`;
      tip.innerHTML = `<div style="font-family:var(--font-mono);color:var(--accent);font-weight:700;">${escapeHtml(label)}</div><div>Pagine viste: <strong>${stFmtNum(p.pv)}</strong></div><div>Visitatori: <strong>${stFmtNum(p.uv)}</strong> · Sessioni: <strong>${stFmtNum(p.ss)}</strong></div>`;
      const leftPct = Math.min(86, Math.max(14, (cx / W) * 100));
      const topPct = Math.max(22, (Math.min(cyPv, cyUv) / H) * 100);
      tip.style.left = `${leftPct}%`;
      tip.style.top = `${topPct}%`;
      tip.hidden = false;
    };
    const hideTip = () => {
      tip.hidden = true;
      hLine.setAttribute('hidden', '');
      dPv.setAttribute('hidden', '');
      dUv.setAttribute('hidden', '');
    };
    hit?.addEventListener('mousemove', (ev) => showAt(ev.clientX));
    hit?.addEventListener(
      'touchstart',
      (ev) => {
        if (ev.touches?.[0]) showAt(ev.touches[0].clientX);
      },
      { passive: true },
    );
    hit?.addEventListener(
      'touchmove',
      (ev) => {
        if (ev.touches?.[0]) showAt(ev.touches[0].clientX);
      },
      { passive: true },
    );
    hit?.addEventListener('touchend', hideTip, { passive: true });
    hit?.addEventListener('mouseleave', hideTip);
  }

  function stRenderInsights(d) {
    const el = document.getElementById('stInsights');
    if (!el) return;
    const sum = d.summary || {};
    const prev = d.previous || {};
    const top = d.top || {};
    const items = [];
    const icon =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>';

    if ((sum.pageviews || 0) > 0 && (prev.pageviews || 0) > 0) {
      const diff = Math.round(((sum.pageviews - prev.pageviews) / prev.pageviews) * 100);
      if (Math.abs(diff) >= 5) {
        items.push(
          diff > 0
            ? `Traffico in crescita del <strong>+${diff}%</strong> rispetto al periodo precedente (${stFmtNum(sum.pageviews)} vs ${stFmtNum(prev.pageviews)} viste).`
            : `Traffico in calo del <strong>${diff}%</strong> rispetto al periodo precedente (${stFmtNum(sum.pageviews)} vs ${stFmtNum(prev.pageviews)} viste).`,
        );
      }
    }
    const topRef = (top.referrers || [])[0];
    if (topRef && (sum.sessions || 0) > 0) {
      const pct = Math.min(100, Math.round((topRef.s / Math.max(1, sum.sessions)) * 100));
      items.push(`Provenienza principale: <strong>${escapeHtml(stRefLabel(topRef.k) || 'Accesso diretto')}</strong> (${pct}% delle sessioni).`);
    }
    const topOut = (top.outbound || [])[0];
    if (topOut) {
      items.push(`Link più cliccato: <strong>${escapeHtml(ST_OUTBOUND_LABELS[topOut.k] || topOut.k)}</strong> (${stFmtNum(topOut.c)} click).`);
    } else if ((top.devices || []).length) {
      const m = top.devices.find((x) => x.k === 'mobile');
      const tot = top.devices.reduce((a, x) => a + Number(x.c || 0), 0);
      if (m && tot > 0) items.push(`Il <strong>${Math.round((m.c / tot) * 100)}%</strong> delle visite arriva da smartphone.`);
    }
    const errN = Number(sum.js_errors || 0);
    if (errN > 0) {
      items.unshift(`<span style="color:#fca5a5;">${stPlural(errN, 'Rilevato', 'Rilevati')} <strong>${errN} ${stPlural(errN, 'errore JavaScript', 'errori JavaScript')}</strong> nel periodo: controlla i dettagli tecnici qui sotto.</span>`);
    }

    el.innerHTML = items.slice(0, 4).map((txt) => `<div class="st-insight">${icon}<span>${txt}</span></div>`).join('');
  }

  function stRenderDiagnostics(d) {
    const scoreEl = document.getElementById('stHealthScore');
    const sumEl = document.getElementById('stHealthSummary');
    const pillarsEl = document.getElementById('stHealthPillars');
    const listEl = document.getElementById('stDiagnosticsList');
    if (!scoreEl || !pillarsEl || !listEl) return;

    const sum = d.summary || {};
    const top = d.top || {};
    const vitals = d.vitals || {};
    const f = computeFunnelMetrics(d);
    const alerts = [];

    let funnelPts = 25;
    if (f.sessions >= 5 && f.creationsPct < 45 && f.galleryPct < 45) {
      funnelPts -= 12;
      alerts.push({ sev: 'warn', txt: `<strong>Drop-off Hero alto</strong>: solo ${f.galleryPct}% arriva in Galleria e ${f.creationsPct}% a Creazioni. Verifica CTA above-the-fold.` });
    }
    const bounce = Number(sum.bounce_rate || 0);
    if (f.sessions >= 5 && bounce > 45) {
      funnelPts -= 8;
      alerts.push({ sev: 'warn', txt: `<strong>Rimbalzo al ${bounce.toFixed(1)}%</strong>: valuta hook visivo e lingua automatica per utenti esteri.` });
    }
    if (sum.avg_scroll != null && Number(sum.avg_scroll) < 35 && f.sessions >= 5) {
      funnelPts -= 5;
      alerts.push({ sev: 'warn', txt: `<strong>Scroll medio ${Math.round(Number(sum.avg_scroll))}%</strong>: porta i contenuti chiave (foto, Kit 4 Accessori, canali) nei primi 2 schermi.` });
    }

    let convPts = 25;
    if (f.sessions >= 5 && f.outboundRatePct < 12) {
      convPts -= 12;
      alerts.push({ sev: 'warn', txt: `<strong>Click in uscita bassi (${f.outboundRatePct}%)</strong>: spingi i link verso Sandbox, Wallapop, eBay e Ko-fi anche nella Lightbox.` });
    }
    const kofiClicks = (top.outbound || []).find((x) => /ko-fi/i.test(x.k || ''))?.c || 0;
    if (f.sessions >= 10 && kofiClicks === 0) {
      convPts -= 5;
      alerts.push({ sev: 'warn', txt: '<strong>Ko-fi a 0 click</strong>: evidenzia i file 3D gratuiti nel Vault Ko-fi oltre al supporto volontario.' });
    }

    let cwvPts = 25;
    const cls = vitals.CLS?.p75 != null ? Number(vitals.CLS.p75) : null;
    const inp = vitals.INP?.p75 != null ? Number(vitals.INP.p75) : null;
    const lcp = vitals.LCP?.p75 != null ? Number(vitals.LCP.p75) : null;
    if (cls != null && cls > 0.1) {
      cwvPts -= cls > 0.25 ? 12 : 7;
      alerts.push({ sev: cls > 0.25 ? 'bad' : 'warn', txt: `<strong>CLS p75 = ${cls.toFixed(3)}</strong> (target &lt; 0.100): stabilizza altezze contenitori dinamici e font fallback.` });
    }
    if (inp != null && inp > 200) {
      cwvPts -= inp > 500 ? 12 : 7;
      alerts.push({ sev: inp > 500 ? 'bad' : 'warn', txt: `<strong>INP p75 = ${Math.round(inp)}ms</strong> (target &lt; 200ms): evita reflow e animazioni pesanti su Android WebView.` });
    }
    if (lcp != null && lcp > 2500) {
      cwvPts -= lcp > 4000 ? 10 : 5;
      alerts.push({ sev: lcp > 4000 ? 'bad' : 'warn', txt: `<strong>LCP p75 = ${(lcp / 1000).toFixed(2)}s</strong> (target &lt; 2.5s): controlla preload immagine Hero.` });
    }

    let relPts = 25;
    const realErrs = (Array.isArray(d.errors) ? d.errors : []).filter(
      (er) => !/navigation_performance_logger|Java object is gone|_AutofillCallbackHandler/i.test(`${er.src || ''} ${er.msg || ''}`),
    );
    const errTotal = realErrs.reduce((a, x) => a + Number(x.c || 0), 0);
    if (errTotal > 0) {
      relPts = Math.max(0, 25 - Math.min(25, errTotal * 3));
      alerts.unshift({ sev: errTotal >= 5 ? 'bad' : 'warn', txt: `<strong>${errTotal} errori JS reali</strong> rilevati (${realErrs.length} gruppi): controlla la card Dettaglio errori.` });
    }

    const itSessions = (top.countries || []).find((x) => x.k === 'IT')?.s || 0;
    if (f.sessions >= 10 && itSessions / Math.max(1, f.sessions) < 0.55) {
      const intlPct = Math.round(((f.sessions - itSessions) / f.sessions) * 100);
      alerts.push({ sev: 'good', txt: `<strong>Pubblico estero al ${intlPct}%</strong>: le 4 lingue auto-rilevate (IT · EN · ES · FR) coprono la quasi totalità delle visite.` });
    }
    if (!alerts.length) {
      alerts.push({ sev: 'good', txt: '<strong>Tutto in ottima salute</strong>: nessun collo di bottiglia critico nel periodo selezionato.' });
    }

    const totalScore = Math.max(0, Math.min(100, funnelPts + convPts + cwvPts + relPts));
    scoreEl.textContent = String(totalScore);
    scoreEl.classList.remove('is-good', 'is-warn', 'is-bad');
    scoreEl.classList.add(totalScore >= 82 ? 'is-good' : totalScore >= 60 ? 'is-warn' : 'is-bad');
    if (sumEl) {
      sumEl.textContent = totalScore >= 82 ? 'Ottimo stato generale · Continua a ottimizzare i canali.' : totalScore >= 60 ? 'Buona base con margini chiari su funnel o CWV.' : 'Priorità alta: risolvi gli avvisi rossi/gialli sotto.';
    }
    const pillarCls = (pts) => (pts >= 22 ? 'is-good' : pts >= 15 ? 'is-warn' : 'is-bad');
    pillarsEl.innerHTML = [
      { label: 'Funnel', pts: funnelPts },
      { label: 'Conversioni', pts: convPts },
      { label: 'CWV', pts: cwvPts },
      { label: 'Affidabilità', pts: relPts },
    ]
      .map((p) => `<span class="st-pillar ${pillarCls(p.pts)}">${p.label}: ${p.pts}/25</span>`)
      .join('');

    listEl.innerHTML = alerts
      .slice(0, 6)
      .map((a) => `<div class="st-diag-row is-${a.sev}"><span class="st-diag-dot" aria-hidden="true"></span><span>${a.txt}</span></div>`)
      .join('');
  }

  async function copyQuickSummary() {
    if (!statsData || !statsData.ok) {
      showToast('Carica prima le statistiche.', true);
      return;
    }
    const d = statsData;
    const sum = d.summary || {};
    const f = computeFunnelMetrics(d);
    const cls = d.vitals?.CLS?.p75 != null ? Number(d.vitals.CLS.p75).toFixed(3) : 'n/d';
    const inp = d.vitals?.INP?.p75 != null ? `${Math.round(Number(d.vitals.INP.p75))}ms` : 'n/d';
    const lcp = d.vitals?.LCP?.p75 != null ? `${(Number(d.vitals.LCP.p75) / 1000).toFixed(2)}s` : 'n/d';
    const score = document.getElementById('stHealthScore')?.textContent || '—';
    const quick = [
      `RetroAvia Hub (${ST_RANGE_LABELS[d.days] || `${d.days}g`}) · Health Score: ${score}/100`,
      `Visite: ${sum.pageviews || 0} pv · ${sum.sessions || 0} sess · ${sum.visitors || 0} unici · Durata: ${stFmtDur(sum.avg_session_sec)}`,
      `Rimbalzo: ${sum.bounce_rate ?? 'n/d'}% · Scroll: ${sum.avg_scroll != null ? `${Math.round(sum.avg_scroll)}%` : 'n/d'} · Azioni: ${sum.interactions || 0} · Click out: ${sum.outbound_clicks || 0}`,
      `Funnel: Galleria ${f.galleryPct}% · Creazioni ${f.creationsPct}% · Tools ${f.toolsPct}% · Community ${f.communityPct}%`,
      `CWV p75: LCP ${lcp} · INP ${inp} · CLS ${cls} · Errori JS: ${sum.js_errors || 0}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(quick);
      showToast('Sintesi rapida copiata!');
    } catch {
      showToast('Copia non riuscita.', true);
    }
  }

  function renderAnalytics(d) {
    if (!d || !d.ok) return;
    statsData = d;
    const sum = d.summary || {};
    const prev = d.previous || {};
    const top = d.top || {};

    document.getElementById('stRangeLabel').textContent = ST_RANGE_LABELS[d.days] || `Ultimi ${d.days} giorni`;

    const siteSel = document.getElementById('stSiteSelect');
    if (siteSel) {
      const siteList = Array.from(new Set(['hub', ...(Array.isArray(d.sites) ? d.sites : [])]));
      siteSel.innerHTML = siteList.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(ST_SITE_LABELS[s] || s)}</option>`).join('');
      siteSel.value = d.site || 'hub';
    }

    const liveCount = Number(d.live?.sessions || 0);
    document.getElementById('tabBadgeLive').textContent = String(liveCount);
    const liveBox = document.getElementById('stLive');
    liveBox?.classList.toggle('is-idle', liveCount === 0);
    document.getElementById('stLiveCount').textContent = liveCount === 1 ? '1 visitatore ora' : `${stFmtNum(liveCount)} visitatori ora`;
    const livePagesEl = document.getElementById('stLivePages');
    if (livePagesEl) {
      const lp = Array.isArray(d.live?.pages) ? d.live.pages : [];
      livePagesEl.innerHTML = lp.map((p) => `<span class="eco-pill">${escapeHtml(ST_PAGE_LABELS[p.k] || p.k)} (${p.c})</span>`).join('');
    }

    const onboard = document.getElementById('stOnboard');
    if (onboard) onboard.hidden = (sum.pageviews || 0) > 0 || (sum.interactions || 0) > 0;

    const kpis = [
      { label: 'Pagine viste', val: stFmtNum(sum.pageviews), delta: stDeltaBadge(sum.pageviews, prev.pageviews), icon: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>' },
      { label: 'Visitatori unici', val: stFmtNum(sum.visitors), delta: stDeltaBadge(sum.visitors, prev.visitors), icon: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
      { label: 'Sessioni', val: stFmtNum(sum.sessions), delta: stDeltaBadge(sum.sessions, prev.sessions), icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
      { label: 'Durata media', val: stFmtDur(sum.avg_session_sec), delta: stDeltaBadge(sum.avg_session_sec, prev.avg_session_sec), icon: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>' },
      { label: 'Pagine / sessione', val: sum.pages_per_session != null ? Number(sum.pages_per_session).toFixed(2) : '0.00', delta: stDeltaBadge(sum.pages_per_session, prev.pages_per_session), icon: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>' },
      { label: 'Rimbalzo', val: sum.bounce_rate != null ? `${Number(sum.bounce_rate).toFixed(1)}%` : '0%', delta: stDeltaBadge(sum.bounce_rate, prev.bounce_rate, { invert: true, isPct: true }), icon: '<path d="m17 7-5 5-5-5"/><path d="M12 12V3"/><path d="M5 21h14"/>' },
      { label: 'Scroll medio', val: sum.avg_scroll != null ? `${Math.round(Number(sum.avg_scroll))}%` : '0%', delta: stDeltaBadge(sum.avg_scroll, prev.avg_scroll, { isPct: true }), icon: '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>' },
      { label: 'Click + Azioni', val: stFmtNum((sum.outbound_clicks || 0) + (sum.interactions || 0)), delta: stDeltaBadge((sum.outbound_clicks || 0) + (sum.interactions || 0), (prev.outbound_clicks || 0) + (prev.interactions || 0)), icon: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>' },
    ];
    document.getElementById('stKpis').innerHTML = kpis
      .map(
        (k) => `
        <div class="st-kpi">
          <span class="st-kpi-label"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k.icon}</svg>${escapeHtml(k.label)}</span>
          <div class="st-kpi-value">${escapeHtml(k.val)}</div>
          ${k.delta}
        </div>`,
      )
      .join('');

    stRenderFunnel(d);
    stRenderInsights(d);
    stRenderDiagnostics(d);
    stRenderChart(d.series, d.bucket);

    stRenderBars('stTopPages', top.pages, {
      emptyMsg: 'Nessuna pagina visitata.',
      labelFn: (k) => ST_PAGE_LABELS[k] || k,
      subFn: (k) => (ST_PAGE_LABELS[k] && k !== '/' ? k : ''),
    });
    stRenderBars('stReferrers', top.referrers, {
      emptyMsg: 'Nessun dato di provenienza.',
      labelFn: (k) => stRefLabel(k) || 'Accesso diretto / Segnalibro',
    });
    stRenderBars('stSections', top.sections, {
      emptyMsg: 'Nessuna sezione letta ancora.',
      labelFn: (k) => ST_SECTION_LABELS[k] || `#${k}`,
      totalBase: Math.max(1, sum.sessions || 0),
      valFn: (r) => Number(r.s || r.c || 0),
      fillByShare: true,
    });
    stRenderBars('stOutbound', top.outbound, {
      emptyMsg: 'Nessun click verso link esterni.',
      labelFn: (k) => ST_OUTBOUND_LABELS[k] || k,
      subFn: (k) => (ST_OUTBOUND_LABELS[k] && k !== 'email' ? k : ''),
    });
    const customEvents = (top.events || []).filter((e) => e.k && e.k !== 'js_error');
    stRenderBars('stEvents', customEvents, {
      emptyMsg: 'Nessuna interazione community ancora.',
      labelFn: (k) => ST_EVENT_LABELS[k] || k,
    });
    const utmCampaigns = (top.campaigns || []).filter((x) => x.k);
    const utmSources = (top.utm_sources || []).filter((x) => x.k);
    stRenderBars('stCampaigns', utmCampaigns.length ? utmCampaigns : utmSources, {
      emptyMsg: 'Nessun link con ?utm_source / ?utm_campaign.',
      labelFn: (k) => k,
      subFn: !utmCampaigns.length && utmSources.length ? () => 'utm_source' : null,
    });

    const devEl = document.getElementById('stDevices');
    if (devEl) {
      const devs = Array.isArray(top.devices) ? top.devices : [];
      const tot = devs.reduce((a, x) => a + Number(x.c || 0), 0);
      if (!tot) {
        devEl.innerHTML = '<div class="st-empty">Nessun dato dispositivi.</div>';
      } else {
        const stack = devs
          .map((x) => `<span style="width:${((x.c / tot) * 100).toFixed(1)}%; background:${ST_DEVICE_COLORS[x.k] || '#9ca3af'};" title="${escapeHtml(ST_DEVICE_LABELS[x.k] || x.k)}: ${x.c}"></span>`)
          .join('');
        const rows = devs
          .map((x) => {
            const pct = Math.round((x.c / tot) * 100);
            return `<div class="st-bar"><span class="st-bar-label"><i style="display:inline-block;width:0.55rem;height:0.55rem;border-radius:50%;background:${ST_DEVICE_COLORS[x.k] || '#9ca3af'};margin-right:0.45rem;"></i>${escapeHtml(ST_DEVICE_LABELS[x.k] || x.k)}</span><span class="st-bar-num">${stFmtNum(x.c)}<em>${pct}%</em></span></div>`;
          })
          .join('');
        devEl.innerHTML = `<div class="st-stack">${stack}</div><div class="st-bars" style="margin-top:0.65rem;">${rows}</div>`;
      }
    }

    stRenderBars('stBrowsers', top.browsers, { emptyMsg: 'Nessun dato browser.', labelFn: (k) => k || 'Altro' });
    stRenderBars('stOs', top.os, { emptyMsg: 'Nessun dato sistemi.', labelFn: (k) => k || 'Altro' });
    stRenderBars('stCountries', top.countries, { emptyMsg: 'Paese disponibile da richieste con geo-header.', labelFn: stCountryName });
    stRenderBars('stLangs', top.langs, { emptyMsg: 'Nessun dato lingue.', labelFn: stLangName });

    const healthRows = [
      { k: 'Errori JS rilevati', c: Number(sum.js_errors || 0), warn: true },
      { k: 'Tentativi PIN falliti (7g)', c: Number(d.security?.pin_failed_7d || 0), warn: true },
      { k: 'Blocchi PIN (30g)', c: Number(d.security?.pin_lockouts_30d || 0), warn: true },
      { k: 'Spam / abusi bloccati (7g)', c: Number(d.security?.spam_blocked_7d || 0) },
      { k: 'Click esterni', c: Number(sum.outbound_clicks || 0) },
      { k: 'Azioni community', c: Number(sum.interactions || 0) },
    ];
    const firstAt = d.first_event_at ? new Date(d.first_event_at).toLocaleDateString('it-IT') : '—';
    document.getElementById('stHealth').innerHTML =
      healthRows
        .map(
          (r) => `
          <div class="st-bar">
            <span class="st-bar-label">${escapeHtml(r.k)}</span>
            <span class="st-bar-num" style="color:${r.warn ? (r.c > 0 ? '#fca5a5' : '#6ee7b7') : 'var(--accent)'};">${stFmtNum(r.c)}</span>
          </div>`,
        )
        .join('') + `<div style="font-size:0.72rem; color:var(--ink-muted); margin-top:0.25rem;">Prima rilevazione: <strong>${escapeHtml(firstAt)}</strong></div>`;

    const hoursEl = document.getElementById('stHours');
    const axisEl = document.getElementById('stHoursAxis');
    if (hoursEl && axisEl) {
      const hrs = Array.isArray(d.hours) && d.hours.length === 24 ? d.hours : Array.from({ length: 24 }, (_, h) => ({ h, pv: 0 }));
      const maxH = Math.max(1, ...hrs.map((x) => Number(x.pv || 0)));
      hoursEl.innerHTML = hrs
        .map((x) => {
          const hPct = Math.max(3, Math.round((Number(x.pv || 0) / maxH) * 100));
          return `<div class="st-hour" style="height:${hPct}%;" title="Ore ${String(x.h).padStart(2, '0')}:00 — ${x.pv} ${stPlural(x.pv, 'pagina vista', 'pagine viste')}"></div>`;
        })
        .join('');
      axisEl.innerHTML = hrs.map((x) => `<span>${x.h % 3 === 0 ? String(x.h).padStart(2, '0') : ''}</span>`).join('');
    }

    const vitalsMeta = [
      { key: 'LCP', label: 'Caricamento (LCP)', good: 2500, poor: 4000, fmt: (v) => `${(v / 1000).toFixed(2)}s` },
      { key: 'INP', label: 'Reattività (INP)', good: 200, poor: 500, fmt: (v) => `${Math.round(v)}ms` },
      { key: 'CLS', label: 'Stabilità (CLS)', good: 0.1, poor: 0.25, fmt: (v) => Number(v).toFixed(3) },
      { key: 'FCP', label: 'Primo render (FCP)', good: 1800, poor: 3000, fmt: (v) => `${(v / 1000).toFixed(2)}s` },
      { key: 'TTFB', label: 'Risposta server (TTFB)', good: 800, poor: 1800, fmt: (v) => `${Math.round(v)}ms` },
    ];
    document.getElementById('stVitals').innerHTML = vitalsMeta
      .map((vm) => {
        const entry = d.vitals?.[vm.key];
        if (!entry || entry.p75 == null) {
          return `<div class="st-vital"><b>${vm.label}</b><strong>—</strong><small>In attesa campioni</small></div>`;
        }
        const val = Number(entry.p75);
        const cls = val <= vm.good ? 'is-good' : val <= vm.poor ? 'is-ni' : 'is-poor';
        const tag = val <= vm.good ? 'Ottimo' : val <= vm.poor ? 'Migliorabile' : 'Lento';
        return `<div class="st-vital ${cls}"><b>${vm.label}</b><strong>${escapeHtml(vm.fmt(val))}</strong><small>${tag} · ${stFmtNum(entry.n)} ${stPlural(entry.n, 'campione', 'campioni')}</small></div>`;
      })
      .join('');

    const errCard = document.getElementById('stErrorsCard');
    const errList = document.getElementById('stErrorsList');
    const errBadge = document.getElementById('stErrorsBadge');
    const errGroups = Array.isArray(d.errors) ? d.errors : [];
    if (errCard && errList) {
      if (!errGroups.length) {
        errCard.hidden = true;
        errList.replaceChildren();
      } else {
        errCard.hidden = false;
        const totErr = errGroups.reduce((a, x) => a + Number(x.c || 0), 0);
        if (errBadge) errBadge.textContent = `${totErr} ${stPlural(totErr, 'evento', 'eventi')}`;
        errList.innerHTML = errGroups
          .map((er) => {
            const dt = new Date(er.last_at);
            const tm = Number.isNaN(dt.getTime()) ? '' : dt.toLocaleString('it-IT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
            const isWebViewNoise = /navigation_performance_logger|Java object is gone/i.test(`${er.src || ''} ${er.msg || ''}`);
            const loc = er.src ? `${er.src}${er.line ? `:${er.line}` : ''}` : '';
            const sub = [loc, er.browser, er.os].filter(Boolean).join(' · ');
            return `
              <div class="st-feed-row">
                <time title="${escapeHtml(dt.toLocaleString('it-IT'))}">${escapeHtml(tm)}</time>
                <span class="st-feed-ico is-error"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span>
                <span class="st-feed-main">
                  <span class="st-feed-title" title="${escapeHtml(er.msg)}">${escapeHtml(er.msg)}${isWebViewNoise ? '<span class="st-err-tag">WebView esterna</span>' : ''}</span>
                  ${sub ? `<span class="st-feed-sub">${escapeHtml(sub)}</span>` : ''}
                </span>
                <span class="st-feed-meta">${stFmtNum(er.c)}×</span>
              </div>`;
          })
          .join('');
      }
    }

    const feedEl = document.getElementById('stFeed');
    if (feedEl) {
      const rec = Array.isArray(d.recent) ? d.recent : [];
      if (!rec.length) {
        feedEl.innerHTML = '<div class="st-empty">Nessun evento registrato finora.</div>';
      } else {
        const todayStr = new Date().toLocaleDateString('it-IT');
        feedEl.innerHTML = rec
          .map((ev) => {
            const dt = new Date(ev.at);
            const isToday = !Number.isNaN(dt.getTime()) && dt.toLocaleDateString('it-IT') === todayStr;
            const tm = Number.isNaN(dt.getTime())
              ? ''
              : isToday
                ? dt.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })
                : dt.toLocaleString('it-IT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
            const isErr = ev.type === 'custom' && ev.name === 'js_error';
            const icoCls = isErr ? 'is-error' : ev.type === 'click' ? 'is-click' : ev.type === 'custom' ? 'is-custom' : '';
            const icoSvg = isErr
              ? '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>'
              : ev.type === 'click'
                ? '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'
                : ev.type === 'custom'
                  ? '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'
                  : '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>';
            let desc = '';
            let sub = '';
            const m = ev.meta && typeof ev.meta === 'object' ? ev.meta : null;
            if (ev.type === 'pageview') {
              desc = `Visita ${ST_PAGE_LABELS[ev.path] || ev.path}${ev.ref ? ` · da ${stRefLabel(ev.ref)}` : ''}`;
            } else if (ev.type === 'click') {
              desc = `Click → ${ST_OUTBOUND_LABELS[ev.name] || ev.name}`;
              if (m?.label) sub = m.label;
            } else if (isErr) {
              desc = ST_EVENT_LABELS[ev.name] || 'Errore JavaScript rilevato';
              if (m?.msg) sub = `${m.msg}${m.src ? ` (${m.src}${m.line ? `:${m.line}` : ''})` : ''}`;
            } else {
              desc = ST_EVENT_LABELS[ev.name] || ev.name || 'Evento';
              if (m?.target) sub = `Area: ${m.target}`;
              else if (m?.filter) sub = `Filtro: ${m.filter}`;
              else if (m?.option) sub = `Opzione: ${m.option}`;
              else if (m?.result) sub = `Risultato: ${m.result}`;
              else if (m?.item) sub = m.item;
            }
            const meta = [ST_DEVICE_LABELS[ev.device] || ev.device, ev.browser, ev.country].filter(Boolean).join(' · ');
            return `
              <div class="st-feed-row">
                <time title="${escapeHtml(Number.isNaN(dt.getTime()) ? '' : dt.toLocaleString('it-IT'))}">${escapeHtml(tm)}</time>
                <span class="st-feed-ico ${icoCls}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icoSvg}</svg></span>
                <span class="st-feed-main">
                  <span class="st-feed-title">${escapeHtml(desc)}</span>
                  ${sub ? `<span class="st-feed-sub" title="${escapeHtml(sub)}">${escapeHtml(sub)}</span>` : ''}
                </span>
                <span class="st-feed-meta">${escapeHtml(meta)}</span>
              </div>`;
          })
          .join('');
      }
    }
  }

  async function loadAnalytics(silent = false) {
    if (!adminPin || statsLoading) return;
    statsLoading = true;
    const body = document.getElementById('stBody');
    if (body && !silent) body.classList.add('st-loading');
    try {
      const res = await fetchWithTimeout(`${SUPABASE_URL}/rest/v1/rpc/retroavia_admin_analytics`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ p_pin: adminPin, p_days: statsDays, p_site: statsSite }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok === false) {
        throw new Error(data?.message || 'Errore caricamento statistiche');
      }
      statsFetchedAt = Date.now();
      renderAnalytics(data);
    } catch (err) {
      if (!silent) showToast(err.message || 'Errore statistiche', true);
    } finally {
      statsLoading = false;
      body?.classList.remove('st-loading');
    }
  }

  async function copyStatsForAi() {
    if (!statsData || !statsData.ok) {
      showToast('Carica prima le statistiche.', true);
      return;
    }
    const d = statsData;
    const sum = d.summary || {};
    const prev = d.previous || {};
    const top = d.top || {};
    const f = computeFunnelMetrics(d);
    const deltaText = (c, p, isPct = false) => {
      if (c == null || p == null || p === 0) return 'n/d';
      const diff = isPct ? c - p : ((c - p) / p) * 100;
      return isPct ? `${diff > 0 ? '+' : ''}${diff.toFixed(1)} pt` : `${diff > 0 ? '+' : ''}${Math.round(diff)}%`;
    };
    const fmtList = (arr, mapFn = (k) => k || 'Diretto', limit = 8) => {
      const clean = (arr || []).slice(0, limit);
      if (!clean.length) return '- Nessun dato';
      return clean.map((x) => `- ${mapFn(x.k)}: ${x.c} (${x.s} sessioni)`).join('\n');
    };
    const topHours = (d.hours || [])
      .toSorted((a, b) => (b.pv || 0) - (a.pv || 0))
      .slice(0, 4)
      .filter((x) => (x.pv || 0) > 0)
      .map((x) => `${String(x.h).padStart(2, '0')}:00 (${x.pv} viste)`)
      .join(', ');
    const vitalsLines = Object.entries(d.vitals || {})
      .map(([k, v]) => `- ${k} p75: ${k === 'CLS' ? Number(v.p75).toFixed(3) : Math.round(Number(v.p75))} (${v.n} ${stPlural(v.n, 'campione', 'campioni')})`)
      .join('\n');
    const secLines = [
      `- PIN falliti (7g): ${d.security?.pin_failed_7d || 0} | Blocchi PIN (30g): ${d.security?.pin_lockouts_30d || 0} | Spam bloccato (7g): ${d.security?.spam_blocked_7d || 0}`,
      ...(Array.isArray(d.errors) && d.errors.length
        ? d.errors.map((er) => `- JS Error (${er.c}x, ${er.browser || '—'}/${er.os || '—'}): ${er.msg}${er.src ? ` [${er.src}:${er.line || 0}]` : ''}`)
        : ['- Nessun errore JavaScript registrato nel periodo']),
    ].join('\n');

    const md = [
      `# Report Analytics RetroAvia (${ST_SITE_LABELS[d.site] || d.site})`,
      `Periodo: ${ST_RANGE_LABELS[d.days] || `${d.days} giorni`} · Generato: ${new Date().toLocaleString('it-IT')} · Live 5m: ${d.live?.sessions || 0}`,
      '',
      '## KPI Principali',
      `- Pagine viste: ${sum.pageviews || 0} (${deltaText(sum.pageviews, prev.pageviews)})`,
      `- Visitatori unici: ${sum.visitors || 0} (${deltaText(sum.visitors, prev.visitors)})`,
      `- Sessioni: ${sum.sessions || 0} (${deltaText(sum.sessions, prev.sessions)})`,
      `- Durata media sessione: ${stFmtDur(sum.avg_session_sec)} (${deltaText(sum.avg_session_sec, prev.avg_session_sec)})`,
      `- Pagine / sessione: ${sum.pages_per_session ?? '0.00'}`,
      `- Rimbalzo: ${sum.bounce_rate != null ? `${sum.bounce_rate}%` : 'n/d'} (${deltaText(sum.bounce_rate, prev.bounce_rate, true)})`,
      `- Scroll medio: ${sum.avg_scroll != null ? `${Math.round(sum.avg_scroll)}%` : 'n/d'} (${deltaText(sum.avg_scroll, prev.avg_scroll, true)})`,
      `- Click in uscita: ${sum.outbound_clicks || 0} | Interazioni community: ${sum.interactions || 0} | Errori JS: ${sum.js_errors || 0}`,
      '',
      '## Funnel Ritenzione & Conversione (% su Sessioni)',
      `- Superano Hero → Creazioni: ${f.creationsPct}%`,
      `- Arrivano a Sandbox & Shop (eBay/Wallapop/Ko-fi): ${f.toolsPct}%`,
      `- Esplorano Community Hub: ${f.communityPct}%`,
      `- Arrivano in Galleria & Reel: ${f.galleryPct}%`,
      `- Sessioni con Click Uscita: ${f.outboundRatePct}% | Sessioni con Interazioni: ${f.interactionRatePct}%`,
      '',
      '## Provenienza & Campagne',
      fmtList(top.referrers, (k) => stRefLabel(k) || 'Accesso diretto'),
      ...(top.campaigns?.some((x) => x.k) ? ['', 'Campagne UTM:', fmtList(top.campaigns.filter((x) => x.k))] : []),
      '',
      '## Link Esterni & Destinazioni Cliccate',
      fmtList(top.outbound, (k) => ST_OUTBOUND_LABELS[k] || k),
      '',
      '## Interazioni Community',
      fmtList((top.events || []).filter((x) => x.k !== 'js_error'), (k) => ST_EVENT_LABELS[k] || k),
      '',
      '## Sezioni Lette (Sessioni)',
      fmtList(top.sections, (k) => `${ST_SECTION_LABELS[k] || k} (${f.sessions ? Math.min(100, Math.round(((k ? top.sections.find((y) => y.k === k)?.s || 0 : 0) / f.sessions) * 100)) : 0}%)`),
      '',
      '## Tech, Orari & Performance',
      'Dispositivi:\n' + fmtList(top.devices, (k) => ST_DEVICE_LABELS[k] || k, 5),
      'Browser:\n' + fmtList(top.browsers, (k) => k || 'Altro', 6),
      'Paesi:\n' + fmtList(top.countries, stCountryName, 6),
      `- Ore di picco (IT): ${topHours || 'nessun picco ancora'}`,
      vitalsLines || '- Core Web Vitals: in attesa di campioni sufficienti',
      '',
      '## Sicurezza & Errori JS',
      secLines,
      '',
      '---',
      'Richiesta per Antigravity: Analizza questi dati reali di RetroAvia (colli di bottiglia nel funnel, drop-off mobile/desktop, click su Sandbox/eBay/Wallapop/Ko-fi/Instagram, durata sessione e rimbalzo) e proponi interventi concreti e ad alto impatto per aumentare permanenza, engagement e traffico verso i canali ufficiali, mantenendo il sito 100% conforme come progetto hobbistico/collezionistico senza P.IVA.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(md);
      showToast('Report copiato! Incollalo direttamente in Antigravity.');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = md;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Report copiato negli appunti!');
    }
  }

  function exportStatsCsv() {
    if (!statsData || !statsData.ok) {
      showToast('Carica prima le statistiche.', true);
      return;
    }
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = [['Sezione', 'Voce', 'Valore', 'Sessioni / Extra']];
    const sum = statsData.summary || {};
    [
      ['Riepilogo', 'Sito', statsData.site, `${statsData.days} giorni`],
      ['Riepilogo', 'Pagine viste', sum.pageviews || 0, ''],
      ['Riepilogo', 'Visitatori unici', sum.visitors || 0, ''],
      ['Riepilogo', 'Sessioni', sum.sessions || 0, ''],
      ['Riepilogo', 'Durata media (sec)', sum.avg_session_sec || 0, ''],
      ['Riepilogo', 'Pagine per sessione', sum.pages_per_session || 0, ''],
      ['Riepilogo', 'Rimbalzo (%)', sum.bounce_rate || 0, ''],
      ['Riepilogo', 'Scroll medio (%)', sum.avg_scroll || 0, ''],
      ['Riepilogo', 'Click esterni', sum.outbound_clicks || 0, ''],
      ['Riepilogo', 'Azioni community', sum.interactions || 0, ''],
      ['Riepilogo', 'Errori JS', sum.js_errors || 0, ''],
    ].forEach((r) => rows.push(r));
    (statsData.series || []).forEach((s) => rows.push(['Serie temporale', s.t, s.pv, `Visitatori: ${s.uv} | Sessioni: ${s.ss}`]));
    [
      ['Top Pagine', statsData.top?.pages],
      ['Provenienze', statsData.top?.referrers],
      ['Sezioni lette', statsData.top?.sections],
      ['Click esterni', statsData.top?.outbound],
      ['Interazioni', statsData.top?.events],
      ['Dispositivi', statsData.top?.devices],
      ['Browser', statsData.top?.browsers],
      ['Paesi', statsData.top?.countries],
    ].forEach(([grp, arr]) => (arr || []).forEach((x) => rows.push([grp, x.k || 'Diretto', x.c, x.s])));
    const csv = '\uFEFF' + rows.map((r) => r.map(esc).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `retroavia-stats-${statsData.site}-${statsData.days}g-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Report CSV esportato!');
  }

  function syncAdminOptout() {
    const btn = document.getElementById('stOptoutBtn');
    const st = document.getElementById('stOptoutStatus');
    if (!btn || !st) return;
    const sigOff = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
    let opted = false;
    try {
      opted = localStorage.getItem(ST_OPTOUT_KEY) === '1';
    } catch {
      /* ignore */
    }
    st.textContent = sigOff
      ? 'Già escluso automaticamente dal segnale Do Not Track / GPC del browser.'
      : opted
        ? 'Escluso: le tue visite su questo browser non vengono conteggiate.'
        : 'Attivo: le visite di questo browser al sito pubblico vengono conteggiate.';
    btn.textContent = opted ? 'Riattiva conteggio su questo browser' : 'Escludi questo browser';
    btn.disabled = sigOff;
  }
  syncAdminOptout();

  async function bootDashboard(includeAnalytics = true) {
    const data = await adminAction('admin_login');
    applyAdminPayload(data);
    if (includeAnalytics) {
      loadAnalytics(activeTab !== 'stats');
    }
  }

  document.querySelectorAll('#stPeriodSeg button').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.getAttribute('data-days')) === statsDays);
    btn.addEventListener('click', () => {
      statsDays = Number(btn.getAttribute('data-days') || 7);
      try {
        sessionStorage.setItem('retroavia_admin_st_days', String(statsDays));
      } catch {
        /* ignore */
      }
      document.querySelectorAll('#stPeriodSeg button').forEach((b) => b.classList.toggle('is-active', b === btn));
      loadAnalytics();
    });
  });

  document.getElementById('stSiteSelect')?.addEventListener('change', (e) => {
    statsSite = e.target.value || 'hub';
    try {
      sessionStorage.setItem('retroavia_admin_st_site', statsSite);
    } catch {
      /* ignore */
    }
    loadAnalytics();
  });

  document.getElementById('stRefreshBtn')?.addEventListener('click', () => loadAnalytics());
  document.getElementById('stCopyQuickBtn')?.addEventListener('click', copyQuickSummary);
  document.getElementById('stCopyAiBtn')?.addEventListener('click', copyStatsForAi);
  document.getElementById('stExportBtn')?.addEventListener('click', exportStatsCsv);

  let statsAutoRemaining = 60;
  document.getElementById('stAutoRefresh')?.addEventListener('change', (e) => {
    clearInterval(statsAutoTimer);
    statsAutoTimer = null;
    const lbl = document.getElementById('stAutoRefreshLabel');
    if (e.target.checked) {
      statsAutoRemaining = 60;
      if (lbl) lbl.textContent = `Auto ${statsAutoRemaining}s`;
      statsAutoTimer = setInterval(() => {
        if (document.hidden || !adminPin) return;
        statsAutoRemaining -= 1;
        if (statsAutoRemaining <= 0) {
          statsAutoRemaining = 60;
          loadAnalytics(true);
        }
        if (lbl) lbl.textContent = `Auto ${statsAutoRemaining}s`;
      }, 1000);
      showToast('Aggiornamento automatico ogni 60s attivato.');
    } else if (lbl) {
      lbl.textContent = 'Auto 60s';
    }
  });

  // UTM Campaign & QR Studio Controller
  const UTM_HIST_KEY = 'retroavia_admin_utm_history_v1';
  const UTM_PRESETS = {
    ig_bio: { source: 'instagram', medium: 'bio', campaign: 'bio_main' },
    ig_reel: { source: 'instagram', medium: 'reel', campaign: 'reel_drop' },
    pinterest: { source: 'pinterest', medium: 'pin', campaign: 'pin_showcase' },
    tiktok: { source: 'tiktok', medium: 'bio', campaign: 'tiktok_bio' },
    youtube: { source: 'youtube', medium: 'description', campaign: 'yt_short' },
    card_qr: { source: 'collector_card', medium: 'qr', campaign: 'box_insert' },
  };
  const initUtmBuilder = () => {
    const destEl = document.getElementById('utmDestSelect');
    const srcEl = document.getElementById('utmSourceInput');
    const medEl = document.getElementById('utmMediumInput');
    const campEl = document.getElementById('utmCampaignInput');
    const previewEl = document.getElementById('utmUrlPreview');
    const qrBox = document.getElementById('utmQrPreview');
    const histEl = document.getElementById('utmHistoryList');
    if (!destEl || !srcEl || !medEl || !campEl || !previewEl) return;

    const cleanSlug = (v) => String(v || '').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 48);
    const buildUrl = () => {
      try {
        const u = new URL(destEl.value);
        const s = cleanSlug(srcEl.value);
        const m = cleanSlug(medEl.value);
        const c = cleanSlug(campEl.value);
        if (s) u.searchParams.set('utm_source', s);
        if (m) u.searchParams.set('utm_medium', m);
        if (c) u.searchParams.set('utm_campaign', c);
        return u.toString();
      } catch {
        return destEl.value;
      }
    };

    const renderHist = () => {
      if (!histEl) return;
      let hist = [];
      try { hist = JSON.parse(localStorage.getItem(UTM_HIST_KEY) || '[]'); } catch { hist = []; }
      if (!Array.isArray(hist) || !hist.length) {
        histEl.replaceChildren();
        return;
      }
      histEl.innerHTML = `<span style="font-size:0.7rem;color:var(--ink-muted);font-family:var(--font-mono);text-transform:uppercase;">Ultimi link creati</span>` +
        hist.slice(0, 5).map((u) => `<div class="utm-hist-row"><code>${escapeHtml(u)}</code><button type="button" class="btn btn-secondary btn-sm utm-hist-copy" data-copy-url="${escapeHtml(u)}">Copia</button></div>`).join('');
      histEl.querySelectorAll('.utm-hist-copy').forEach((b) => {
        b.addEventListener('click', async () => {
          await navigator.clipboard.writeText(b.getAttribute('data-copy-url') || '').catch(() => {});
          showToast('Link UTM copiato!');
        });
      });
    };

    const saveHist = (url) => {
      try {
        const prev = JSON.parse(localStorage.getItem(UTM_HIST_KEY) || '[]');
        const next = [url, ...(Array.isArray(prev) ? prev.filter((x) => x !== url) : [])].slice(0, 6);
        localStorage.setItem(UTM_HIST_KEY, JSON.stringify(next));
      } catch { /* ignore */ }
      renderHist();
    };

    const updatePreview = () => {
      const url = buildUrl();
      previewEl.textContent = url;
      if (qrBox && window.RetroAviaQR?.toSvg) {
        try {
          qrBox.innerHTML = window.RetroAviaQR.toSvg(url, 160);
        } catch (err) {
          qrBox.textContent = err?.message || 'URL troppo lungo';
        }
      }
    };

    document.querySelectorAll('#utmPresetBar [data-utm-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = UTM_PRESETS[btn.getAttribute('data-utm-preset')];
        if (!p) return;
        document.querySelectorAll('#utmPresetBar [data-utm-preset]').forEach((b) => b.classList.toggle('is-active', b === btn));
        srcEl.value = p.source;
        medEl.value = p.medium;
        campEl.value = p.campaign;
        updatePreview();
      });
    });
    [destEl, srcEl, medEl, campEl].forEach((el) => el.addEventListener('input', updatePreview));
    destEl.addEventListener('change', updatePreview);

    document.getElementById('utmCopyBtn')?.addEventListener('click', async () => {
      const url = buildUrl();
      try {
        await navigator.clipboard.writeText(url);
        saveHist(url);
        showToast('Link UTM copiato e salvato nella cronologia!');
      } catch {
        showToast('Copia non riuscita.', true);
      }
    });

    document.getElementById('utmDownloadQrBtn')?.addEventListener('click', () => {
      if (!window.RetroAviaQR?.drawToCanvas) {
        showToast('Generatore QR non pronto.', true);
        return;
      }
      const url = buildUrl();
      const canvas = document.createElement('canvas');
      const label = `${cleanSlug(srcEl.value) || 'retroavia'} · ${cleanSlug(campEl.value) || 'hub'}`.toUpperCase();
      try {
        window.RetroAviaQR.drawToCanvas(canvas, url, 720, label);
        const a = document.createElement('a');
        a.download = `retroavia-qr-${cleanSlug(campEl.value) || 'link'}.png`;
        a.href = canvas.toDataURL('image/png');
        a.click();
        saveHist(url);
        showToast('QR Code PNG scaricato!');
      } catch (err) {
        showToast(err?.message || 'Errore generazione QR', true);
      }
    });

    updatePreview();
    renderHist();
  };
  initUtmBuilder();

  // Keyboard Shortcuts: 1-6 tabs, R refresh, L lock (ignored inside form controls)
  const TAB_ORDER = ['stats', 'tournament', 'settings', 'poll', 'media', 'archive'];
  document.addEventListener('keydown', (e) => {
    if (!adminPin || document.getElementById('dashboard')?.hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target?.tagName || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
    if (/^[1-6]$/.test(e.key)) {
      const targetTab = TAB_ORDER[Number(e.key) - 1];
      if (targetTab) {
        e.preventDefault();
        switchTab(targetTab);
      }
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      if (activeTab === 'stats') loadAnalytics();
      else bootDashboard(false).catch(() => {});
    } else if (e.key.toLowerCase() === 'l') {
      e.preventDefault();
      lockSession('Sessione bloccata manualmente.');
    }
  });

  document.getElementById('stOptoutBtn')?.addEventListener('click', () => {
    try {
      const off = localStorage.getItem(ST_OPTOUT_KEY) === '1';
      if (off) {
        localStorage.removeItem(ST_OPTOUT_KEY);
        showToast('Conteggio su questo browser riattivato.');
      } else {
        localStorage.setItem(ST_OPTOUT_KEY, '1');
        sessionStorage.removeItem('retroavia_sid_v1');
        showToast('Browser escluso dalle statistiche.');
      }
    } catch {
      showToast('Impossibile salvare la preferenza.', true);
    }
    syncAdminOptout();
  });

  document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  document.querySelectorAll('#entriesFilterBar .admin-filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      entryFilter = btn.getAttribute('data-entry-filter') || 'all';
      document.querySelectorAll('#entriesFilterBar .admin-filter-pill').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderEntries(currentState?.entries || []);
    });
  });

  document.getElementById('togglePinBtn')?.addEventListener('click', () => {
    const inp = document.getElementById('pinInput');
    const btn = document.getElementById('togglePinBtn');
    if (!inp || !btn) return;
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    btn.textContent = show ? 'Nascondi' : 'Mostra';
  });

  document.getElementById('refreshAdminBtn')?.addEventListener('click', async () => {
    const btn = document.getElementById('refreshAdminBtn');
    if (btn) btn.disabled = true;
    try {
      await bootDashboard(false);
      await loadAnalytics(false);
      showToast('Dati aggiornati da Supabase!');
    } catch (err) {
      showToast(err.message || 'Errore aggiornamento', true);
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  document.getElementById('cCommunityWeight')?.addEventListener('input', syncWeightReadout);

  document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('loginMsg');
    setMsg(msg, 'Verifica PIN…');
    adminPin = document.getElementById('pinInput').value.trim();
    try {
      await bootDashboard();
      sessionStorage.setItem('retroavia_admin_pin', adminPin);
      setMsg(msg, '');
    } catch (err) {
      lockSession(err.message || 'PIN errato');
    }
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    lockSession('Sessione chiusa manualmente.');
  });

  document.getElementById('addOptBtn')?.addEventListener('click', () => {
    const box = document.getElementById('optionsContainer');
    const totalVotes = Number(currentState?.poll?.total_votes || 0);
    box.appendChild(createOptionRow({ id: `tema_${box.children.length + 1}`, label_it: '', label_en: '', image_url: '' }, 0, totalVotes));
  });

  document.getElementById('pollForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('pollMsg');
    setMsg(msg, 'Salvataggio…');
    const rows = Array.from(document.querySelectorAll('#optionsContainer .admin-poll-card'));
    const options = rows.map((r, i) => ({
      id: r.querySelector('.opt-id').value.trim() || `opt_${i + 1}`,
      label_it: r.querySelector('.opt-it').value.trim(),
      label_en: r.querySelector('.opt-en').value.trim() || r.querySelector('.opt-it').value.trim(),
      image_url: r.querySelector('.opt-img').value.trim(),
    }));
    const titleIt = document.getElementById('pollTitleIt').value.trim();
    const subIt = document.getElementById('pollSubIt').value.trim();
    try {
      const nextData = await adminAction('admin_save_poll', {
        title_it: titleIt,
        title_en: document.getElementById('pollTitleEn').value.trim() || titleIt,
        subtitle_it: subIt,
        subtitle_en: document.getElementById('pollSubEn').value.trim() || subIt,
        options,
        reset_votes: document.getElementById('resetVotesCheck').checked,
      });
      document.getElementById('resetVotesCheck').checked = false;
      applyAdminPayload(nextData);
      setMsg(msg, 'Sondaggio salvato e aggiornato live!');
    } catch (err) {
      setMsg(msg, err.message, true);
    }
  });

  document.getElementById('contestAdminForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('contestAdminMsg');
    setMsg(msg, 'Salvataggio…');
    const stSel = document.getElementById('contestStatusSelect');
    const titleIt = document.getElementById('cTitleIt').value.trim();
    const descIt = document.getElementById('cDescIt').value.trim();
    const recIt = document.getElementById('cRecIt').value.trim();
    try {
      const nextData = await adminAction('admin_save_contest', {
        status: stSel.disabled ? currentState?.contest?.status || 'tournament' : stSel.value,
        category: document.getElementById('cCategory').value,
        community_weight: Number(document.getElementById('cCommunityWeight').value),
        show_jury_live: document.getElementById('cShowJuryLive').checked,
        title_it: titleIt,
        title_en: document.getElementById('cTitleEn').value.trim() || titleIt,
        description_it: descIt,
        description_en: document.getElementById('cDescEn').value.trim() || descIt,
        recognition_it: recIt,
        recognition_en: document.getElementById('cRecEn').value.trim() || recIt,
        deadline_text: document.getElementById('cDeadline').value.trim(),
        round_ends_at: fromLocalInputValue(document.getElementById('cRoundEndsAt').value),
      });
      applyAdminPayload(nextData);
      setMsg(msg, 'Impostazioni Sfida aggiornate live!');
    } catch (err) {
      setMsg(msg, err.message, true);
    }
  });

  document.querySelectorAll('.cd-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hrs = Number(btn.getAttribute('data-hours') || 0);
      const inp = document.getElementById('cRoundEndsAt');
      if (!inp) return;
      inp.value = hrs > 0 ? toLocalInputValue(new Date(Date.now() + hrs * 3600000).toISOString()) : '';
    });
  });

  document.getElementById('wbProgress')?.addEventListener('input', (e) => {
    setRangeFill(e.target);
    document.getElementById('wbPctReadout').textContent = `${e.target.value}%`;
  });
  document.getElementById('wbUploadBtn')?.addEventListener('click', () => {
    document.getElementById('wbFileInput')?.click();
  });
  document.getElementById('wbRemoveImgBtn')?.addEventListener('click', () => {
    updateWbPreview('');
  });
  document.getElementById('wbFileInput')?.addEventListener('change', async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const msg = document.getElementById('wbMsg');
    setMsg(msg, 'Caricamento foto WIP…');
    try {
      const url = await adminUploadImage(f, 'workbench', 1000);
      updateWbPreview(url);
      setMsg(msg, 'Foto caricata! Clicca Salva Widget Banco.');
    } catch (err) {
      setMsg(msg, err.message, true);
    } finally {
      e.target.value = '';
    }
  });
  document.getElementById('wbForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('wbMsg');
    setMsg(msg, 'Salvataggio widget banco…');
    const titleIt = document.getElementById('wbTitleIt').value.trim();
    const noteIt = document.getElementById('wbNoteIt').value.trim();
    const etaIt = document.getElementById('wbEtaIt').value.trim();
    try {
      const nextData = await adminAction('admin_save_workbench', {
        is_active: document.getElementById('wbActiveCheck').checked,
        title_it: titleIt,
        title_en: document.getElementById('wbTitleEn').value.trim() || titleIt,
        category: document.getElementById('wbCategory').value,
        progress_pct: Number(document.getElementById('wbProgress').value),
        status_note_it: noteIt,
        status_note_en: document.getElementById('wbNoteEn').value.trim() || noteIt,
        eta_text_it: etaIt,
        eta_text_en: document.getElementById('wbEtaEn').value.trim() || etaIt,
        image_url: document.getElementById('wbImageUrl').value.trim(),
      });
      applyAdminPayload(nextData);
      setMsg(msg, 'Widget Banco Live salvato!');
    } catch (err) {
      setMsg(msg, err.message, true);
    }
  });

  document.getElementById('addReelBtn')?.addEventListener('click', () => {
    const list = document.getElementById('reelsAdminList');
    if (list && list.children.length < 8) {
      list.appendChild(
        createReelRow({
          cover_url: './assets/gallery/casio-f91w-spiderman-watch.webp',
          tag_label: 'Casio Mod',
          title_it: '',
          title_en: '',
          reel_url: 'https://www.instagram.com/retroavia_/reels/',
        }),
      );
    } else {
      showToast('Massimo 8 Reel nella strip.', true);
    }
  });
  document.getElementById('reelsForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('reelsMsg');
    setMsg(msg, 'Salvataggio strip Reel…');
    const rows = Array.from(document.querySelectorAll('#reelsAdminList .admin-reel-card'));
    const reels = rows
      .map((r) => ({
        cover_url: r.querySelector('.reel-cover').value.trim(),
        tag_label: r.querySelector('.reel-tag').value.trim(),
        title_it: r.querySelector('.reel-it').value.trim(),
        title_en: r.querySelector('.reel-en').value.trim() || r.querySelector('.reel-it').value.trim(),
        reel_url: r.querySelector('.reel-url').value.trim(),
      }))
      .filter((x) => x.title_it && x.cover_url);
    try {
      const nextData = await adminAction('admin_save_reels', { reels });
      applyAdminPayload(nextData);
      setMsg(msg, 'Strip Ultimi Reel aggiornata live!');
    } catch (err) {
      setMsg(msg, err.message, true);
    }
  });

  document.getElementById('toggleAddEntryBtn')?.addEventListener('click', () => {
    const f = document.getElementById('manualEntryForm');
    if (f) f.hidden = !f.hidden;
  });

  let mPreviewObjUrl = null;
  document.getElementById('mImageFile')?.addEventListener('change', (e) => {
    const f = e.target.files?.[0];
    const prev = document.getElementById('mImagePreview');
    if (!prev) return;
    if (mPreviewObjUrl) {
      URL.revokeObjectURL(mPreviewObjUrl);
      mPreviewObjUrl = null;
    }
    if (!f || !ALLOWED_IMAGE_MIMES.has(f.type)) {
      prev.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
      return;
    }
    mPreviewObjUrl = URL.createObjectURL(f);
    const img = document.createElement('img');
    img.src = mPreviewObjUrl;
    img.alt = '';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '0.55rem';
    prev.replaceChildren(img);
  });

  document.getElementById('manualEntryForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('mSubmitBtn');
    const msg = document.getElementById('mMsg');
    const file = document.getElementById('mImageFile').files?.[0];
    if (!file) {
      setMsg(msg, 'Seleziona una foto per il partecipante.', true);
      return;
    }
    btn.disabled = true;
    setMsg(msg, 'Caricamento immagine e salvataggio…');
    try {
      const imageUrl = await adminUploadImage(file, 'contest', 1200);
      const nextData = await adminAction('admin_add_entry', {
        theme_title: document.getElementById('mTitle').value.trim(),
        category: document.getElementById('mCategory').value,
        nickname: document.getElementById('mNickname').value.trim() || 'RetroAvia Lab',
        instagram: document.getElementById('mInstagram').value.trim(),
        jury_score: Number(document.getElementById('mJuryScore').value),
        idea_details: document.getElementById('mIdeaDetails').value.trim(),
        image_url: imageUrl,
        is_approved: true,
      });
      e.target.reset();
      document.getElementById('mJuryScore').value = '8.0';
      document.getElementById('mImagePreview').innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
      applyAdminPayload(nextData);
      setMsg(msg, 'Partecipante aggiunto al tabellone!');
    } catch (err) {
      setMsg(msg, err.message, true);
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('clearEntriesBtn')?.addEventListener('click', async () => {
    if (!confirm('Vuoi eliminare tutte le proposte e azzerare eventuali tornei salvati?')) return;
    try {
      const nextData = await adminAction('admin_clear_entries');
      applyAdminPayload(nextData);
      showToast('Archivio proposte svuotato.');
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('pinChangeForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('pinMsg');
    const nextPin = document.getElementById('newPinInput').value.trim();
    if (nextPin.length < 8) {
      setMsg(msg, 'Usa un PIN robusto di almeno 8 caratteri.', true);
      return;
    }
    try {
      await adminAction('admin_change_pin', { new_pin: nextPin });
      adminPin = nextPin;
      sessionStorage.setItem('retroavia_admin_pin', adminPin);
      document.getElementById('newPinInput').value = '';
      setMsg(msg, 'PIN robusto aggiornato!');
    } catch (err) {
      setMsg(msg, err.message, true);
    }
  });

  if (adminPin) {
    bootDashboard().catch((err) => {
      lockSession(/bloccato/i.test(err?.message || '') ? err.message : '');
    });
  }
})();
