(() => {
  'use strict';

  const btn = document.getElementById('clearLocalDataBtn');
  const msg = document.getElementById('clearLocalMsg');
  const keys = [
    'retroavia_site_lang',
    'retroavia_lang',
    'retroavia_voter_id_v1',
    'retroavia_passport',
    'retroavia_passport_v1',
    'retroavia_contest_last_submit',
    'retroavia_hub_cache_v1',
    'retroavia_sid_v1',
    'retroavia_favorites_v1',
    'retroavia_nudge_seen_v1',
    'retroavia_welcome_dismissed_v1',
    'retroavia_admin_utm_history_v1',
  ];

  const OPTOUT_KEY = 'retroavia_analytics_optout';
  const optBtn = document.getElementById('optoutToggleBtn');
  const optStatus = document.getElementById('optoutStatus');
  const optMsg = document.getElementById('optoutMsg');
  const signalOff = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';

  const isOptedOut = () => {
    try {
      return localStorage.getItem(OPTOUT_KEY) === '1';
    } catch {
      return false;
    }
  };

  const renderOptout = () => {
    if (!optBtn || !optStatus) return;
    const off = isOptedOut();
    optStatus.textContent = signalOff
      ? 'Stato: statistiche già disattivate automaticamente dal segnale Do Not Track / GPC del tuo browser.'
      : off
        ? 'Stato: questo browser è escluso dalle statistiche.'
        : 'Stato: statistiche anonime attive su questo browser.';
    optBtn.textContent = off ? 'Riattiva statistiche' : 'Disattiva statistiche';
    optBtn.disabled = signalOff;
  };

  optBtn?.addEventListener('click', () => {
    try {
      if (isOptedOut()) {
        localStorage.removeItem(OPTOUT_KEY);
        if (optMsg) optMsg.textContent = 'Statistiche anonime riattivate.';
      } else {
        localStorage.setItem(OPTOUT_KEY, '1');
        sessionStorage.removeItem('retroavia_sid_v1');
        if (optMsg) optMsg.textContent = 'Fatto: da ora questo browser non invia più statistiche.';
      }
    } catch {
      if (optMsg) optMsg.textContent = 'Impossibile accedere allo storage del browser in questa sessione.';
    }
    renderOptout();
  });

  renderOptout();

  btn?.addEventListener('click', () => {
    try {
      keys.forEach((k) => {
        localStorage.removeItem(k);
        sessionStorage.removeItem(k);
      });
      if (msg) msg.textContent = 'Tutti i dati tecnici locali di RetroAvia sono stati rimossi da questo browser.';
    } catch {
      if (msg) msg.textContent = 'Impossibile accedere allo storage del browser in questa sessione.';
    }
  });
})();
