(() => {
  'use strict';

  const W = 1080;
  const H = 1920;

  const SAFE_STORAGE_PREFIX = 'https://jmtqixgtuavpjwkurakt.supabase.co/storage/v1/object/public/retroavia-media/';

  function isSafeMediaUrl(url) {
    if (typeof url !== 'string') return false;
    const s = url.trim();
    if (!s || /[\s"'<>\\]/.test(s)) return false;
    if (s.startsWith('./assets/') && !s.includes('..')) return true;
    return s.startsWith(SAFE_STORAGE_PREFIX);
  }

  function loadCorsImage(url) {
    return new Promise((resolve) => {
      if (!isSafeMediaUrl(url)) {
        resolve(null);
        return;
      }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = url.trim();
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function drawCoverRounded(ctx, img, x, y, w, h, r) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
    ctx.fillStyle = '#0d0a09';
    ctx.fillRect(x, y, w, h);
    if (img && img.naturalWidth && img.naturalHeight) {
      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      const dx = x + (w - dw) / 2;
      const dy = y + (h - dh) / 2;
      ctx.drawImage(img, dx, dy, dw, dh);
    }
    ctx.restore();
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || '').split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
        if (lines.length >= maxLines) break;
      } else {
        current = test;
      }
    }
    if (current && lines.length < maxLines) lines.push(current);
    lines.forEach((line, idx) => {
      ctx.fillText(line, x, y + idx * lineHeight);
    });
    return y + lines.length * lineHeight;
  }

  function drawBackdrop(ctx) {
    ctx.fillStyle = '#080606';
    ctx.fillRect(0, 0, W, H);

    // Subtle grid
    ctx.strokeStyle = 'rgba(242, 188, 82, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 90) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 90) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Crimson & Gold spotlights
    const gGold = ctx.createRadialGradient(W * 0.5, 220, 40, W * 0.5, 220, 680);
    gGold.addColorStop(0, 'rgba(242, 188, 82, 0.24)');
    gGold.addColorStop(1, 'rgba(242, 188, 82, 0)');
    ctx.fillStyle = gGold;
    ctx.fillRect(0, 0, W, 1000);

    const gCrim = ctx.createRadialGradient(W * 0.5, 1450, 40, W * 0.5, 1450, 700);
    gCrim.addColorStop(0, 'rgba(217, 45, 52, 0.22)');
    gCrim.addColorStop(1, 'rgba(217, 45, 52, 0)');
    ctx.fillStyle = gCrim;
    ctx.fillRect(0, 800, W, 1120);
  }

  function drawHeaderAndStickerZone(ctx, kickerText, titleText, subPillText) {
    // Top Brand Pill
    const pillW = 470;
    const pillH = 54;
    const pillX = (W - pillW) / 2;
    const pillY = 66;
    roundRectPath(ctx, pillX, pillY, pillW, pillH, 27);
    ctx.fillStyle = 'rgba(24, 19, 17, 0.92)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(242, 188, 82, 0.65)';
    ctx.stroke();

    ctx.fillStyle = '#f2bc52';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('RETROAVIA  ·  @RETROAVIA_', W / 2, pillY + 35);

    ctx.fillStyle = '#d92d34';
    ctx.font = '700 24px "JetBrains Mono", monospace';
    ctx.fillText(String(kickerText || '').toUpperCase(), W / 2, 168);

    ctx.fillStyle = '#fcf7f0';
    ctx.font = '800 50px "Space Grotesk", sans-serif';
    ctx.fillText(String(titleText || ''), W / 2, 228);

    if (subPillText) {
      const sw = Math.min(760, Math.max(380, ctx.measureText(subPillText).width + 64));
      const sx = (W - sw) / 2;
      roundRectPath(ctx, sx, 254, sw, 46, 23);
      ctx.fillStyle = 'rgba(242, 188, 82, 0.14)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(242, 188, 82, 0.5)';
      ctx.stroke();
      ctx.fillStyle = '#fff1c1';
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(subPillText, W / 2, 285);
    }

    // Bottom Instagram Link Sticker Zone (safe area for IG link sticker)
    const boxX = 110;
    const boxY = 1650;
    const boxW = W - 220;
    const boxH = 185;
    ctx.save();
    roundRectPath(ctx, boxX, boxY, boxW, boxH, 28);
    ctx.fillStyle = 'rgba(24, 19, 17, 0.78)';
    ctx.fill();
    ctx.setLineDash([12, 10]);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(242, 188, 82, 0.55)';
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2bc52';
    ctx.font = '700 23px "JetBrains Mono", monospace';
    ctx.fillText('VOTA DAL LINK QUI SOTTO', W / 2, boxY + 52);

    ctx.fillStyle = '#d2c4b4';
    ctx.font = '600 21px "Inter", sans-serif';
    ctx.fillText('retroavia.github.io/RetroAvia', W / 2, boxY + 148);
  }

  function catLabel(cat) {
    if (cat === 'gameboy') return 'SHELL GAME BOY';
    if (cat === '3d') return 'STAMPA 3D';
    if (cat === 'other') return 'CONCEPT CUSTOM';
    return 'QUADRANTE CASIO';
  }

  function drawCupIllustration(ctx, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);

    // Glow behind cup
    const glow = ctx.createRadialGradient(0, -10, 10, 0, -10, 175);
    glow.addColorStop(0, 'rgba(242, 188, 82, 0.45)');
    glow.addColorStop(1, 'rgba(242, 188, 82, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, -10, 175, 0, Math.PI * 2);
    ctx.fill();

    const goldGrad = ctx.createLinearGradient(-90, -120, 90, 90);
    goldGrad.addColorStop(0, '#fff4c8');
    goldGrad.addColorStop(0.32, '#f2bc52');
    goldGrad.addColorStop(0.75, '#c9851e');
    goldGrad.addColorStop(1, '#7b4b08');

    // Handles
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-76, -84);
    ctx.bezierCurveTo(-132, -88, -138, -18, -96, 8);
    ctx.bezierCurveTo(-80, 18, -62, 12, -52, -4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(76, -84);
    ctx.bezierCurveTo(132, -88, 138, -18, 96, 8);
    ctx.bezierCurveTo(80, 18, 62, 12, 52, -4);
    ctx.stroke();

    // Chalice
    ctx.fillStyle = goldGrad;
    ctx.strokeStyle = '#fff2c6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-78, -102);
    ctx.lineTo(78, -102);
    ctx.lineTo(62, -16);
    ctx.quadraticCurveTo(38, 36, 0, 40);
    ctx.quadraticCurveTo(-38, 36, -62, -16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rim ellipse
    ctx.beginPath();
    ctx.ellipse(0, -102, 78, 13, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fff5d4';
    ctx.fill();
    ctx.stroke();

    // Crimson emblem
    const crimGrad = ctx.createLinearGradient(0, -72, 0, -2);
    crimGrad.addColorStop(0, '#f25c54');
    crimGrad.addColorStop(1, '#8c141a');
    ctx.fillStyle = crimGrad;
    ctx.strokeStyle = '#fff2c6';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -72);
    ctx.lineTo(32, -54);
    ctx.lineTo(26, -14);
    ctx.lineTo(0, 4);
    ctx.lineTo(-26, -14);
    ctx.lineTo(-32, -54);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Diamond pixel core
    ctx.fillStyle = '#f2bc52';
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.lineTo(18, -34);
    ctx.lineTo(0, -16);
    ctx.lineTo(-18, -34);
    ctx.closePath();
    ctx.fill();

    // Stem & Base
    ctx.fillStyle = goldGrad;
    ctx.fillRect(-18, 38, 36, 20);
    ctx.beginPath();
    ctx.moveTo(-26, 58);
    ctx.lineTo(26, 58);
    ctx.lineTo(44, 80);
    ctx.lineTo(-44, 80);
    ctx.closePath();
    ctx.fill();

    roundRectPath(ctx, -88, 80, 176, 48, 10);
    ctx.fillStyle = '#181210';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = goldGrad;
    ctx.stroke();

    ctx.fillStyle = '#f2bc52';
    ctx.textAlign = 'center';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText('RETROAVIA CUP', 0, 110);

    ctx.restore();
  }

  async function exportCanvas(canvas, filename, shareTitle) {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('Generazione PNG fallita.');

    const file = new File([blob], filename, { type: 'image/png' });
    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: shareTitle });
        return 'shared';
      } catch {
        /* fallback to direct download */
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return 'downloaded';
  }

  async function downloadMatchStory(opts) {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const [imgA, imgB] = await Promise.all([
      loadCorsImage(opts.entryA?.image_url),
      loadCorsImage(opts.entryB?.image_url),
    ]);

    drawBackdrop(ctx);
    drawHeaderAndStickerZone(
      ctx,
      opts.roundLabel || 'TORNEO LIVE',
      opts.title || 'Sfida Creativa VS',
      opts.countdownText || `${opts.communityWeight ?? 50}% Community · ${100 - (opts.communityWeight ?? 50)}% Giuria Lab`,
    );

    const drawFighterCard = (entry, img, y, accentColor, commPct, votes, score) => {
      const cardX = 80;
      const cardW = W - 160;
      const cardH = 510;
      roundRectPath(ctx, cardX, y, cardW, cardH, 34);
      ctx.fillStyle = '#181311';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = accentColor;
      ctx.stroke();

      drawCoverRounded(ctx, img, cardX + 26, y + 26, 400, 458, 24);

      const textX = cardX + 458;
      const textW = cardW - 486;

      // Category pill
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(242, 188, 82, 0.14)';
      roundRectPath(ctx, textX, y + 34, 240, 40, 20);
      ctx.fill();
      ctx.fillStyle = '#f2bc52';
      ctx.font = '700 18px "JetBrains Mono", monospace';
      ctx.fillText(catLabel(entry?.category), textX + 18, y + 60);

      // Title
      ctx.fillStyle = '#fcf7f0';
      ctx.font = '800 38px "Space Grotesk", sans-serif';
      const nextY = drawWrappedText(ctx, entry?.theme_title || 'Proposta', textX, y + 132, textW, 46, 3);

      // Author
      const author = entry?.instagram ? `${entry.nickname} (${entry.instagram})` : (entry?.nickname || 'Community');
      ctx.fillStyle = '#f2bc52';
      ctx.font = '600 24px "Inter", sans-serif';
      drawWrappedText(ctx, author, textX, Math.max(nextY + 12, y + 260), textW, 30, 2);

      // Stats pills
      const statY = y + 390;
      roundRectPath(ctx, textX, statY, textW, 74, 20);
      ctx.fillStyle = '#241d18';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#fcf7f0';
      ctx.font = '700 24px "JetBrains Mono", monospace';
      const scoreTxt = score !== null && score !== undefined ? ` · Tot ${Number(score).toFixed(1)}` : '';
      ctx.fillText(`${Number(commPct ?? 50).toFixed(0)}% (${votes ?? 0} voti)${scoreTxt}`, textX + 20, statY + 46);
    };

    drawFighterCard(opts.entryA, imgA, 340, 'rgba(217, 45, 52, 0.85)', opts.commPctA, opts.votesA, opts.scoreA);
    drawFighterCard(opts.entryB, imgB, 930, 'rgba(242, 188, 82, 0.85)', opts.commPctB, opts.votesB, opts.scoreB);

    // Center VS Medallion
    const vsY = 890;
    const vsGrad = ctx.createLinearGradient(W / 2 - 64, vsY - 64, W / 2 + 64, vsY + 64);
    vsGrad.addColorStop(0, '#d92d34');
    vsGrad.addColorStop(1, '#f2bc52');
    ctx.save();
    ctx.shadowColor = 'rgba(217, 45, 52, 0.7)';
    ctx.shadowBlur = 32;
    ctx.beginPath();
    ctx.arc(W / 2, vsY, 64, 0, Math.PI * 2);
    ctx.fillStyle = vsGrad;
    ctx.fill();
    ctx.restore();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#080606';
    ctx.stroke();
    ctx.fillStyle = '#080606';
    ctx.textAlign = 'center';
    ctx.font = '900 44px "Space Grotesk", sans-serif';
    ctx.fillText('VS', W / 2, vsY + 15);

    // Tug-of-war bar
    const barX = 80;
    const barY = 1485;
    const barW = W - 160;
    const barH = 34;
    roundRectPath(ctx, barX, barY, barW, barH, 17);
    ctx.save();
    ctx.clip();
    const pctA = Math.min(100, Math.max(0, Number(opts.commPctA ?? 50)));
    const splitW = (barW * pctA) / 100;
    ctx.fillStyle = '#d92d34';
    ctx.fillRect(barX, barY, splitW, barH);
    ctx.fillStyle = '#f2bc52';
    ctx.fillRect(barX + splitW, barY, barW - splitW, barH);
    ctx.restore();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    roundRectPath(ctx, barX, barY, barW, barH, 17);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fcf7f0';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`${pctA.toFixed(0)}% · ${opts.votesA ?? 0} voti`, barX, barY + 68);
    ctx.textAlign = 'right';
    ctx.fillText(`${(100 - pctA).toFixed(0)}% · ${opts.votesB ?? 0} voti`, barX + barW, barY + 68);

    const slug = (opts.entryA?.theme_title || 'duel').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24);
    return exportCanvas(canvas, `RetroAvia-Storia-VS-${slug}.png`, 'RetroAvia Torneo VS');
  }

  async function downloadChampionStory(opts) {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const champ = opts.champion || {};
    const imgChamp = await loadCorsImage(champ.image_url);

    drawBackdrop(ctx);
    drawHeaderAndStickerZone(
      ctx,
      'VINCITORE UFFICIALE',
      'RetroAvia Cup',
      opts.editionLabel || 'Campione Eletto dalla Community',
    );

    drawCupIllustration(ctx, W / 2, 465);

    // Champion Pedestal
    const pedX = 95;
    const pedY = 630;
    const pedW = W - 190;
    const pedH = 930;
    roundRectPath(ctx, pedX, pedY, pedW, pedH, 38);
    ctx.fillStyle = '#181311';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#f2bc52';
    ctx.stroke();

    drawCoverRounded(ctx, imgChamp, pedX + 65, pedY + 42, pedW - 130, 490, 28);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(242, 188, 82, 0.75)';
    roundRectPath(ctx, pedX + 65, pedY + 42, pedW - 130, 490, 28);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2bc52';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(catLabel(champ.category), W / 2, pedY + 580);

    ctx.fillStyle = '#fff8e7';
    ctx.font = '800 44px "Space Grotesk", sans-serif';
    const nextY = drawWrappedText(ctx, champ.theme_title || 'Campione', W / 2, pedY + 642, pedW - 90, 52, 2);

    const author = champ.instagram ? `Ideato da ${champ.nickname} (${champ.instagram})` : `Ideato da ${champ.nickname || 'RetroAvia'}`;
    ctx.fillStyle = '#f2bc52';
    ctx.font = '700 26px "Inter", sans-serif';
    ctx.fillText(author, W / 2, Math.max(nextY + 14, pedY + 735));

    // Score badges row
    const pills = [];
    if (opts.commPct !== null && opts.commPct !== undefined) pills.push(`Finale: ${Number(opts.commPct).toFixed(0)}%`);
    if (champ.jury_score !== undefined) pills.push(`Giuria: ${Number(champ.jury_score).toFixed(1)}/10`);
    if (opts.finalScore !== null && opts.finalScore !== undefined) pills.push(`Totale: ${Number(opts.finalScore).toFixed(1)}/100`);

    if (pills.length) {
      const pillText = pills.join('   ·   ');
      roundRectPath(ctx, pedX + 55, pedY + 782, pedW - 110, 62, 31);
      ctx.fillStyle = 'rgba(242, 188, 82, 0.12)';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(242, 188, 82, 0.45)';
      ctx.stroke();
      ctx.fillStyle = '#fcf7f0';
      ctx.font = '700 22px "JetBrains Mono", monospace';
      ctx.fillText(pillText, W / 2, pedY + 821);
    }

    if (opts.runnerUp?.theme_title) {
      ctx.fillStyle = '#d2c4b4';
      ctx.font = '600 21px "Inter", sans-serif';
      ctx.fillText(`2° Classificato: ${opts.runnerUp.theme_title}`, W / 2, pedY + 892);
    }

    const slug = (champ.theme_title || 'campione').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 24);
    return exportCanvas(canvas, `RetroAvia-Cup-${slug}.png`, 'RetroAvia Cup Champion');
  }

  window.RetroAviaStoryCard = {
    downloadMatchStory,
    downloadChampionStory,
  };
})();
