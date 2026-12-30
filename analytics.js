/*!
 * RetroAvia Analytics — privacy-first, cookieless, first-party statistics.
 * Cos'è: tracker leggero (≈4 KB) che invia a Supabase (RPC `retroavia_track`) solo dati
 * aggregabili e anonimi: pagine viste, sezioni lette, click in uscita, tempo attivo,
 * scroll, Core Web Vitals ed errori JS. Nessun cookie, nessun IP salvato
 * (hash giornaliero con salt rotante lato server), rispetta Do Not Track / GPC e opt-out.
 * API pubblica: window.RetroAviaAnalytics.track(name, value?, meta?)
 */
(() => {
  'use strict';

  const ENDPOINT = 'https://jmtqixgtuavpjwkurakt.supabase.co/rest/v1/rpc/retroavia_track';
  const KEY =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImptdHFpeGd0dWF2cGp3a3VyYWt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4OTUzMDIsImV4cCI6MjA5OTQ3MTMwMn0.4r1vL__rkvkp5f1VlD83Sdfsy9YewyO7D4T2XeIbyhM';
  const OPTOUT_KEY = 'retroavia_analytics_optout';
  const SID_KEY = 'retroavia_sid_v1';
  const noop = { track() {}, enabled: false };

  const disabled = (() => {
    try {
      if (navigator.webdriver) return true;
      if (navigator.globalPrivacyControl === true) return true;
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return true;
      if (localStorage.getItem(OPTOUT_KEY) === '1') return true;
    } catch {
      /* storage blocked: keep going without opt-out check */
    }
    const host = location.hostname;
    return location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '';
  })();

  if (disabled) {
    window.RetroAviaAnalytics = noop;
    return;
  }

  const rand = () => {
    try {
      const a = new Uint8Array(12);
      crypto.getRandomValues(a);
      return Array.from(a, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 20);
    } catch {
      return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
    }
  };

  let sid = '';
  try {
    sid = sessionStorage.getItem(SID_KEY) || '';
    if (!sid) {
      sid = rand();
      sessionStorage.setItem(SID_KEY, sid);
    }
  } catch {
    sid = rand();
  }

  const normPath = () => {
    let p = location.pathname.replace(/^\/RetroAvia(?=\/|$)/i, '') || '/';
    p = p.replace(/\/index\.html?$/i, '/');
    return p || '/';
  };

  const ua = navigator.userAgent || '';
  const detectBrowser = () => {
    if (/Instagram/i.test(ua)) return 'Instagram App';
    if (/FBAN|FBAV/i.test(ua)) return 'Facebook App';
    if (/TikTok|musical_ly|BytedanceWebview/i.test(ua)) return 'TikTok App';
    if (/Edg\//.test(ua)) return 'Edge';
    if (/OPR\/|Opera/.test(ua)) return 'Opera';
    if (/SamsungBrowser/.test(ua)) return 'Samsung Internet';
    if (/Firefox|FxiOS/.test(ua)) return 'Firefox';
    if (/CriOS|Chrome/.test(ua)) return 'Chrome';
    if (/Safari/.test(ua)) return 'Safari';
    return 'Altro';
  };
  const detectOs = () => {
    if (/iPhone|iPad|iPod/.test(ua)) return 'iOS';
    if (/Android/.test(ua)) return 'Android';
    if (/Windows/.test(ua)) return 'Windows';
    if (/Mac OS X|Macintosh/.test(ua)) return /Mobile/.test(ua) ? 'iOS' : 'macOS';
    if (/CrOS/.test(ua)) return 'ChromeOS';
    if (/Linux/.test(ua)) return 'Linux';
    return 'Altro';
  };
  const detectDevice = () => {
    if (/iPad|Tablet/i.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))) return 'tablet';
    if (/Mobi|iPhone|Android/i.test(ua)) return 'mobile';
    if (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua)) return 'tablet';
    return 'desktop';
  };

  const REF_MAP = {
    'com.pinterest': 'pinterest.com',
    'pin.it': 'pinterest.com',
    'com.instagram.android': 'instagram.com',
    'com.google.android.googlequicksearchbox': 'google.com',
    'com.zhiliaoapp.musically': 'tiktok.com',
    'm.facebook.com': 'facebook.com',
    'lm.facebook.com': 'facebook.com',
    'l.facebook.com': 'facebook.com',
    'l.instagram.com': 'instagram.com',
    't.co': 'x.com',
  };

  const refHost = (() => {
    try {
      if (!document.referrer) return '';
      const h = new URL(document.referrer).hostname.replace(/^www\./, '').replace(/^l\.|^lm\.|^m\./, '').toLowerCase();
      if (h === location.hostname.toLowerCase()) return '';
      if (REF_MAP[h]) return REF_MAP[h];
      if (/(^|\.)pinterest\.[a-z.]+$/i.test(h)) return 'pinterest.com';
      if (/(^|\.)instagram\.com$/i.test(h)) return 'instagram.com';
      if (/(^|\.)facebook\.com$/i.test(h)) return 'facebook.com';
      if (/(^|\.)tiktok\.com$/i.test(h)) return 'tiktok.com';
      if (/(^|\.)google\.[a-z.]+$/i.test(h)) return 'google.com';
      return h;
    } catch {
      return '';
    }
  })();

  const qs = new URLSearchParams(location.search);
  const ctx = {
    sid,
    site: document.documentElement.getAttribute('data-ra-site') || 'hub',
    path: normPath(),
    ref: refHost,
    us: (qs.get('utm_source') || qs.get('ref') || '').slice(0, 60),
    um: (qs.get('utm_medium') || '').slice(0, 60),
    uc: (qs.get('utm_campaign') || '').slice(0, 80),
    dev: detectDevice(),
    br: detectBrowser(),
    os: detectOs(),
    lang: (navigator.language || '').slice(0, 2).toLowerCase(),
    vw: String(Math.round(window.innerWidth || 0)),
  };

  /* ---------- Queue & transport ---------- */
  let queue = [];
  let flushTimer = null;
  let sentCount = 0;
  const MAX_EVENTS_PER_PAGE = 150;

  function send(events) {
    if (!events.length) return;
    const body = JSON.stringify({ p_ctx: ctx, p_events: events });
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        keepalive: body.length < 60000,
        headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
        body,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      }).catch(() => {});
    } catch {
      /* network unavailable */
    }
  }

  function flush() {
    clearTimeout(flushTimer);
    flushTimer = null;
    while (queue.length) send(queue.splice(0, 25));
  }

  function push(t, n, v, m) {
    if (sentCount >= MAX_EVENTS_PER_PAGE) return;
    sentCount += 1;
    const ev = { t, p: ctx.path };
    if (n) ev.n = String(n).slice(0, 80);
    if (typeof v === 'number' && Number.isFinite(v)) ev.v = Math.round(v * 1000) / 1000;
    if (m && typeof m === 'object') ev.m = m;
    queue.push(ev);
    if (queue.length >= 20) flush();
    else if (!flushTimer) flushTimer = setTimeout(flush, 2500);
  }

  /* ---------- Pageview ---------- */
  push('pageview');

  /* ---------- Engagement: active time + scroll depth ---------- */
  let activeMs = 0;
  let lastTick = document.visibilityState === 'visible' ? performance.now() : 0;
  let maxScroll = 0;
  let lastInput = performance.now();
  const IDLE_MS = 45000;

  const tick = () => {
    const now = performance.now();
    if (lastTick && now - lastInput < IDLE_MS) activeMs += now - lastTick;
    lastTick = document.visibilityState === 'visible' ? now : 0;
  };
  ['pointerdown', 'keydown', 'scroll', 'touchstart', 'mousemove'].forEach((evt) =>
    window.addEventListener(
      evt,
      () => {
        const now = performance.now();
        if (!lastTick && document.visibilityState === 'visible') lastTick = now;
        if (now - lastInput >= 1000) lastInput = now;
      },
      { passive: true },
    ),
  );
  setInterval(tick, 5000);

  let cachedScrollTotal = 0;
  const updateScrollTotal = () => {
    const doc = document.documentElement;
    cachedScrollTotal = Math.max(1, doc.scrollHeight - window.innerHeight);
  };
  window.addEventListener('resize', () => { cachedScrollTotal = 0; }, { passive: true });
  window.addEventListener('load', updateScrollTotal, { once: true });

  const measureScroll = () => {
    if (!cachedScrollTotal) updateScrollTotal();
    const doc = document.documentElement;
    const pct = Math.min(100, Math.round(((window.scrollY || doc.scrollTop) / cachedScrollTotal) * 100));
    if (pct > maxScroll) maxScroll = pct;
  };
  let scrollRaf = 0;
  window.addEventListener(
    'scroll',
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        measureScroll();
      });
    },
    { passive: true },
  );

  function sendEngagement() {
    tick();
    const secs = Math.round(activeMs / 100) / 10;
    activeMs = 0;
    if (secs >= 1) push('engagement', 'time', Math.min(secs, 1800), { scroll: maxScroll });
  }

  /* ---------- Section visibility (which parts of the page are actually read) ---------- */
  const seenSections = new Set();
  const startSectionObserver = () => {
    if (!('IntersectionObserver' in window)) return;
    const timers = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          const id = en.target.id;
          if (!id || seenSections.has(id)) return;
          const visibleEnough =
            en.isIntersecting &&
            (en.intersectionRatio >= 0.3 ||
              en.intersectionRect.height >= Math.min(en.boundingClientRect.height * 0.3, window.innerHeight * 0.45));
          if (visibleEnough) {
            if (!timers.has(id)) {
              timers.set(
                id,
                setTimeout(() => {
                  seenSections.add(id);
                  timers.delete(id);
                  push('section', id);
                  io.unobserve(en.target);
                }, 1200),
              );
            }
          } else if (timers.has(id)) {
            clearTimeout(timers.get(id));
            timers.delete(id);
          }
        });
      },
      { threshold: [0.05, 0.15, 0.35] },
    );
    document.querySelectorAll('section[id], footer[id], [data-track-section]').forEach((el) => {
      if (!el.id && el.getAttribute('data-track-section')) el.id = el.getAttribute('data-track-section');
      if (el.id) io.observe(el);
    });
  };

  /* ---------- Clicks: outbound links, mail, custom data-track ---------- */
  document.addEventListener(
    'click',
    (e) => {
      const target = e.target instanceof Element ? e.target : null;
      if (!target) return;
      const custom = target.closest('[data-track]');
      if (custom) push('custom', custom.getAttribute('data-track'));
      const a = target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      const label = (a.getAttribute('data-track-label') || a.getAttribute('aria-label') || a.textContent || '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 48);
      if (href.startsWith('mailto:')) {
        push('click', 'email', undefined, { label });
        return;
      }
      try {
        const url = new URL(a.href, location.href);
        const isModified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
        if (
          !isModified &&
          (a.hasAttribute('data-studio-url') || a.id === 'lightboxCta') &&
          (url.origin === 'https://configuratore-five.vercel.app' || url.href.startsWith('https://retroavia.github.io/Galleria'))
        ) {
          return;
        }
        if (url.hostname && url.hostname !== location.hostname) {
          push('click', url.hostname.replace(/^www\./, ''), undefined, { label });
        } else if (url.hostname === location.hostname && url.pathname !== location.pathname && url.protocol.startsWith('http')) {
          const sub = url.pathname.replace(/^\/RetroAvia(?=\/|$)/i, '').split('/').filter(Boolean)[0] || '';
          if (sub && !/\.html?$/i.test(sub)) push('click', `${url.hostname}/${sub}`, undefined, { label });
        }
      } catch {
        /* malformed href */
      }
    },
    { capture: true, passive: true },
  );

  /* ---------- Core Web Vitals (LCP, CLS, INP approx, FCP, TTFB) ---------- */
  const vitals = {};
  let wasVisible = document.visibilityState === 'visible';
  try {
    if (typeof PerformanceObserver === 'function' && PerformanceObserver.supportedEntryTypes?.includes('layout-shift')) {
      vitals.CLS = 0;
    }
  } catch {
    /* unsupported */
  }
  const observe = (type, cb, extra) => {
    try {
      const po = new PerformanceObserver((list) => list.getEntries().forEach(cb));
      po.observe({ type, buffered: true, ...(extra || {}) });
    } catch {
      /* unsupported entry type */
    }
  };
  observe('largest-contentful-paint', (en) => {
    vitals.LCP = en.renderTime || en.loadTime || en.startTime;
  });
  observe('paint', (en) => {
    if (en.name === 'first-contentful-paint') vitals.FCP = en.startTime;
  });
  let clsValue = 0;
  let clsSession = 0;
  let clsLast = 0;
  let clsFirst = 0;
  observe('layout-shift', (en) => {
    if (en.hadRecentInput) return;
    if (clsSession && en.startTime - clsLast < 1000 && en.startTime - clsFirst < 5000) {
      clsSession += en.value;
    } else {
      clsSession = en.value;
      clsFirst = en.startTime;
    }
    clsLast = en.startTime;
    if (clsSession > clsValue) clsValue = clsSession;
    vitals.CLS = clsValue;
  });
  observe(
    'event',
    (en) => {
      if (en.interactionId && (!vitals.INP || en.duration > vitals.INP)) vitals.INP = en.duration;
    },
    { durationThreshold: 40 },
  );
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.responseStart > 0) vitals.TTFB = nav.responseStart;
  } catch {
    /* ignore */
  }
  const sentVitals = new Set();
  function sendVitals() {
    if (!wasVisible) return;
    Object.keys(vitals).forEach((k) => {
      if (sentVitals.has(k)) return;
      const v = vitals[k];
      if (typeof v === 'number' && v >= 0) {
        sentVitals.add(k);
        push('vitals', k, k === 'CLS' ? Math.round(v * 1000) / 1000 : Math.round(v));
      }
    });
  }

  /* ---------- JS error health monitor (max 3 per page, filtered) ---------- */
  function isNoiseError(msg, filename) {
    const m = String(msg || '').trim();
    const f = String(filename || '').trim();
    if (!m || /^script error\.?$/i.test(m)) return true;
    if (
      /navigation_performance_logger|Java object is gone|Error invoking postMessage|_AutofillCallbackHandler|webkit\.messageHandlers|__gCrWeb|fb_xd_fragment|instantSearchSDK|ResizeObserver loop/i.test(
        m,
      )
    ) {
      return true;
    }
    if (/^(chrome|moz|safari|ms-browser)-extension:\/\//i.test(f)) return true;
    if (/^https?:\/\//i.test(f)) {
      try {
        if (new URL(f).origin !== location.origin) return true;
      } catch {
        return true;
      }
    } else if (f && !f.includes('/') && !/\.js$/i.test(f) && /postMessage|Java object/i.test(m)) {
      return true;
    }
    return false;
  }

  let errCount = 0;
  window.addEventListener('error', (e) => {
    if (errCount >= 3 || !e || !e.message) return;
    if (isNoiseError(e.message, e.filename)) return;
    errCount += 1;
    const src = (e.filename || '').split('/').pop().split('?')[0];
    push('custom', 'js_error', undefined, {
      msg: String(e.message).slice(0, 140),
      src: src.slice(0, 40),
      line: e.lineno || 0,
      col: e.colno || 0,
    });
  });
  window.addEventListener('unhandledrejection', (e) => {
    if (errCount >= 3) return;
    if (e && e.reason && e.reason.name === 'AbortError') return;
    const reason = e && e.reason ? e.reason.message || String(e.reason) : 'unknown';
    if (isNoiseError(reason, '')) return;
    errCount += 1;
    push('custom', 'js_error', undefined, { msg: `Promise: ${String(reason).slice(0, 130)}` });
  });

  /* ---------- Lifecycle ---------- */
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      sendEngagement();
      sendVitals();
      flush();
    } else {
      wasVisible = true;
      lastTick = performance.now();
      lastInput = performance.now();
    }
  });
  window.addEventListener('pagehide', () => {
    sendEngagement();
    sendVitals();
    flush();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startSectionObserver, { once: true });
  } else {
    startSectionObserver();
  }

  window.RetroAviaAnalytics = {
    enabled: true,
    getContext() {
      return { ref: ctx.ref, us: ctx.us, uc: ctx.uc, dev: ctx.dev, br: ctx.br };
    },
    track(name, value, meta) {
      if (!name) return;
      push('custom', String(name).replace(/[^a-zA-Z0-9_:.-]/g, '_').slice(0, 60), typeof value === 'number' ? value : undefined, meta);
    },
  };
})();
