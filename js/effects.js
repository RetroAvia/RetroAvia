export function launchConfetti() {
  const cvs = document.getElementById('confettiCanvas');
  if (!cvs || !cvs.getContext) return;
  const cctx = cvs.getContext('2d');
  cvs.width = window.innerWidth;
  cvs.height = window.innerHeight;
  const pieces = Array.from({ length: 78 }, () => ({
    x: Math.random() * cvs.width,
    y: -20 - Math.random() * 140,
    w: 6 + Math.random() * 6,
    h: 4 + Math.random() * 5,
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.2,
    color: ['#e8b04b', '#c1272d', '#f6efe4', '#6fae6f'][Math.floor(Math.random() * 4)],
  }));
  const endAt = performance.now() + 2600;
  function frame(now) {
    cctx.clearRect(0, 0, cvs.width, cvs.height);
    let alive = false;
    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.rot += p.vr;
      if (p.y < cvs.height + 30) alive = true;
      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cctx.restore();
    }
    if (alive && now < endAt) {
      requestAnimationFrame(frame);
    } else {
      cctx.clearRect(0, 0, cvs.width, cvs.height);
    }
  }
  requestAnimationFrame(frame);
}

export function initEffects({ isAnyModalOpen }) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scrollProgress');
  const scrollTopBtn = document.getElementById('scrollTop');

  // Hero Interactive Amber/Crimson Ember Canvas (always sizes & renders initial frame)
  let resumeHeroParticles = null;
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    const sparks = [];
    const mouse = { x: -9999, y: -9999 };
    let heroVisible = true;
    let cw = 1280;
    let ch = 720;

    const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    let heroRafId = 0;

    function resizeCanvas() {
      const rect = heroCanvas.parentElement.getBoundingClientRect();
      cw = rect.width || 1280;
      ch = rect.height || 720;
      heroCanvas.width = Math.max(1, Math.floor(cw * dpr));
      heroCanvas.height = Math.max(1, Math.floor(ch * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const isMobileViewport = window.innerWidth < 768;
    const sparkCount = isMobileViewport ? 10 : 24;
    let particleFrameSkip = 0;
    for (let i = 0; i < sparkCount; i++) {
      sparks.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 1 + Math.random() * 2.1,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.35,
        alpha: 0.2 + Math.random() * 0.55,
        brass: Math.random() > 0.38,
      });
    }

    function paintHeroFrame() {
      ctx.clearRect(0, 0, cw, ch);
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          s.x += (dx / dist) * 0.8;
          s.y += (dy / dist) * 0.8;
        }
        s.x += s.vx;
        s.y += s.vy;
        if (s.y < -8) { s.y = ch + 8; s.x = Math.random() * cw; }
        if (s.x < -8) s.x = cw + 8;
        if (s.x > cw + 8) s.x = -8;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.brass
          ? `rgba(232, 176, 75, ${s.alpha})`
          : `rgba(193, 39, 45, ${s.alpha * 0.85})`;
        ctx.fill();
      }
    }

    paintHeroFrame();

    heroCanvas.parentElement.addEventListener('pointermove', (e) => {
      const r = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });
    heroCanvas.parentElement.addEventListener('pointerleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    }, { passive: true });

    function drawParticles() {
      heroRafId = 0;
      if (!heroVisible || document.hidden || isAnyModalOpen()) return;
      if (isMobileViewport) {
        particleFrameSkip = (particleFrameSkip + 1) & 1;
        if (particleFrameSkip === 1) {
          heroRafId = requestAnimationFrame(drawParticles);
          return;
        }
      }
      if (ctx) paintHeroFrame();
      heroRafId = requestAnimationFrame(drawParticles);
    }

    function ensureParticlesRunning() {
      if (!heroRafId && heroVisible && !document.hidden && !prefersReduced && !isAnyModalOpen()) {
        heroRafId = requestAnimationFrame(drawParticles);
      }
    }
    resumeHeroParticles = ensureParticlesRunning;

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
        if (heroVisible) ensureParticlesRunning();
      }).observe(heroCanvas.parentElement);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && heroVisible) ensureParticlesRunning();
    });

    ensureParticlesRunning();
  }

  // Desktop 3D Pointer Tilt + Specular Glare + Magnetic CTAs & Cursor Spotlight (rAF throttled)
  const canHoverTilt = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHoverTilt) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      let raf = 0;
      let lastEv = null;
      card.addEventListener('pointermove', (e) => {
        if (e.target && e.target.closest('input, textarea, select, form')) {
          card.style.transform = '';
          return;
        }
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastEv) return;
          const rect = card.getBoundingClientRect();
          const px = (lastEv.clientX - rect.left) / rect.width;
          const py = (lastEv.clientY - rect.top) / rect.height;
          const rx = (0.5 - py) * 9;
          const ry = (px - 0.5) * 9;
          card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        lastEv = null;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        card.style.transform = '';
      }, { passive: true });
    });

    document.querySelectorAll('.line-card, .eco-card, .hub-card').forEach((card) => {
      let raf = 0;
      let lastEv = null;
      card.addEventListener('pointermove', (e) => {
        if (e.target && e.target.closest('input, textarea, select, form')) {
          card.style.transform = '';
          return;
        }
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastEv) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${(lastEv.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty('--my', `${(lastEv.clientY - rect.top).toFixed(1)}px`);
        });
      }, { passive: true });
    });

    document.querySelectorAll('.btn-primary').forEach((btn) => {
      let raf = 0;
      let lastEv = null;
      btn.addEventListener('pointermove', (e) => {
        lastEv = e;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (!lastEv) return;
          const rect = btn.getBoundingClientRect();
          const dx = ((lastEv.clientX - rect.left) / rect.width - 0.5) * 8;
          const dy = ((lastEv.clientY - rect.top) / rect.height - 0.5) * 6;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px)`;
        });
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        lastEv = null;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        btn.style.transform = '';
      }, { passive: true });
    });
  }

  // Passive scroll listener: GPU fallback progress bar + header + circular scroll-to-top ring
  const supportsNativeScrollProgress = Boolean(window.CSS?.supports?.('animation-timeline: scroll()'));
  const scrollRingCircle = document.getElementById('scrollRingCircle');
  const scrollRingCircumference = 119.38;
  let scrollTicking = false;
  let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  function refreshMaxScroll() {
    requestAnimationFrame(() => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    });
  }
  window.addEventListener('resize', refreshMaxScroll, { passive: true });
  window.addEventListener('load', refreshMaxScroll, { once: true });
  document.querySelectorAll('details.faq-item, details.mobile-fold').forEach((d) => {
    d.addEventListener('toggle', refreshMaxScroll, { passive: true });
  });
  const desktopDock = document.getElementById('desktopDock');
  function updateScrollState() {
    const y = window.scrollY;
    const pct = Math.min(1, Math.max(0, y / cachedMaxScroll));
    if (scrollProgress && !supportsNativeScrollProgress) {
      scrollProgress.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    if (scrollRingCircle) scrollRingCircle.style.strokeDashoffset = String((scrollRingCircumference * (1 - pct)).toFixed(2));
    header?.classList.toggle('is-scrolled', y > 36);
    scrollTopBtn?.classList.toggle('is-visible', y > 320);
    if (desktopDock) {
      const showDock = window.innerWidth >= 960 && y > 460 && y < cachedMaxScroll - 220;
      desktopDock.classList.toggle('is-visible', showDock);
      desktopDock.setAttribute('aria-hidden', String(!showDock));
    }
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });
  updateScrollState();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Scroll reveal + Count-Up numbers + Scroll-Spy
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            entry.target.querySelectorAll('[data-count-to]').forEach((numEl) => {
              if (numEl.dataset.counted) return;
              numEl.dataset.counted = '1';
              const target = Number(numEl.dataset.countTo || 0);
              if (target <= 0) {
                numEl.textContent = String(target);
                return;
              }
              const start = performance.now();
              const dur = 900;
              function step(now) {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                numEl.textContent = String(Math.round(target * eased));
                if (p < 1) requestAnimationFrame(step);
              }
              requestAnimationFrame(step);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );
    revealEls.forEach((el) => observer.observe(el));

    const navLinks = document.querySelectorAll('.nav-desktop a[href^="#"]');
    const dockLinks = document.querySelectorAll('.mobile-dock a[data-dock-target]');
    const spySections = ['gallery', 'atelierHub', 'tools', 'lab-hub']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const supportsScrollTargetGroup = Boolean(window.CSS?.supports?.('scroll-target-group: auto'));

    const dockSpySections = ['home', 'gallery', 'channelsShowcase', 'creations', 'tools', 'lab-hub', 'process', 'faq', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const syncDockActive = (activeId) => {
      const normalized = ['home', 'channelsShowcase', 'creations'].includes(activeId)
        ? 'gallery'
        : ['process', 'faq', 'contact'].includes(activeId)
          ? 'lab-hub'
          : activeId;
      dockLinks.forEach((dl) => {
        const t = dl.getAttribute('data-dock-target');
        const match =
          (normalized === 'tools' && t === 'gameCard') ||
          t === normalized;
        dl.classList.toggle('is-active', Boolean(match));
      });
    };

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector('.nav-desktop a:target-current');
        navLinks.forEach((a) => {
          a.setAttribute('aria-current', a === currentLink ? 'location' : 'false');
        });
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
    } else {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                const isAct = a.getAttribute('href') === `#${id}`;
                a.classList.toggle('is-active', isAct);
                a.setAttribute('aria-current', isAct ? 'location' : 'false');
              });
            }
          });
        },
        { rootMargin: '-40% 0px -50% 0px' },
      );
      spySections.forEach((sec) => spyObserver.observe(sec));
    }

    const dockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) syncDockActive(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );
    dockSpySections.forEach((sec) => dockObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  document.getElementById('mobileDock')?.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-dock-target]');
    if (!link) return;
    const targetId = link.getAttribute('data-dock-target');
    if (targetId === 'top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    }
  });

  return {
    prefersReduced,
    resumeHeroParticles: () => resumeHeroParticles?.(),
  };
}
