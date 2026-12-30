/*!
 * RetroAvia QR Lite — Zero-dependency ISO/IEC 18004 QR Code generator (Byte mode, ECC M).
 * Cos'è: generatore QR locale conforme a CSP strict (`script-src 'self'`), versioni 1–10.
 * API: window.RetroAviaQR = { toSvg(text, size), drawToCanvas(canvas, text, size), encodeMatrix(text) }
 */
(() => {
  'use strict';

  // GF(256) exp/log tables with primitive polynomial 0x11d
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    EXP[i] = x;
    EXP[i + 255] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }

  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

  function rsGenerator(deg) {
    let poly = [1];
    for (let i = 0; i < deg; i += 1) {
      const next = new Array(poly.length + 1).fill(0);
      const root = EXP[i];
      for (let j = 0; j < poly.length; j += 1) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], root);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const rem = new Uint8Array(ecCount);
    for (let i = 0; i < data.length; i += 1) {
      const factor = data[i] ^ rem[0];
      rem.copyWithin(0, 1);
      rem[ecCount - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecCount; j += 1) {
          rem[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return rem;
  }

  // ECC Level M table for Versions 1..10: [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignmentCoords]
  const VERSION_M = [
    null,
    [26, 10, 1, 16, 0, 0, []],
    [44, 16, 1, 28, 0, 0, [6, 18]],
    [70, 26, 1, 44, 0, 0, [6, 22]],
    [100, 18, 2, 32, 0, 0, [6, 26]],
    [134, 24, 2, 43, 0, 0, [6, 30]],
    [172, 16, 4, 27, 0, 0, [6, 34]],
    [196, 18, 4, 31, 0, 0, [6, 22, 38]],
    [242, 22, 2, 38, 2, 39, [6, 24, 42]],
    [292, 22, 3, 36, 2, 37, [6, 26, 46]],
    [346, 26, 4, 43, 1, 44, [6, 28, 50]],
  ];

  // BCH(15,5) format bits for ECC Level M (00) + mask 0..7, XORed with 0x5412
  function formatBits(mask) {
    const data = (0b00 << 3) | (mask & 7);
    let rem = data << 10;
    for (let i = 14; i >= 10; i -= 1) {
      if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  // BCH(18,6) version info for version >= 7
  function versionBits(ver) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i -= 1) {
      if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12);
    }
    return (ver << 12) | rem;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(str));
    const s = unescape(encodeURIComponent(str));
    return Array.from(s, (c) => c.charCodeAt(0));
  }

  function chooseVersion(byteLen) {
    for (let v = 1; v <= 10; v += 1) {
      const info = VERSION_M[v];
      const totalData = info[2] * info[3] + info[4] * info[5];
      const headerBits = 4 + (v <= 9 ? 8 : 16);
      const maxBytes = Math.floor((totalData * 8 - headerBits) / 8);
      if (byteLen <= maxBytes) return v;
    }
    throw new Error('URL troppo lungo per il generatore QR (max ~210 caratteri).');
  }

  function buildCodewords(bytes, ver) {
    const info = VERSION_M[ver];
    const ecPerBlock = info[1];
    const g1b = info[2];
    const g1d = info[3];
    const g2b = info[4];
    const g2d = info[5];
    const totalData = g1b * g1d + g2b * g2d;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i -= 1) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, ver <= 9 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);

    const maxBits = totalData * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let val = 0;
      for (let j = 0; j < 8; j += 1) val = (val << 1) | bits[i + j];
      data.push(val);
    }
    let padToggle = 0;
    while (data.length < totalData) {
      data.push(padToggle === 0 ? 0xec : 0x11);
      padToggle ^= 1;
    }

    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1b; i += 1) {
      const blk = data.slice(offset, offset + g1d);
      offset += g1d;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlock));
    }
    for (let i = 0; i < g2b; i += 1) {
      const blk = data.slice(offset, offset + g2d);
      offset += g2d;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(blk, ecPerBlock));
    }

    const out = [];
    const maxDataLen = Math.max(g1d, g2d);
    for (let i = 0; i < maxDataLen; i += 1) {
      for (const blk of dataBlocks) if (i < blk.length) out.push(blk[i]);
    }
    for (let i = 0; i < ecPerBlock; i += 1) {
      for (const ec of ecBlocks) out.push(ec[i]);
    }
    return out;
  }

  function makeBaseMatrix(ver) {
    const size = ver * 4 + 17;
    const mat = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, dark) => {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mat[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr += 1) {
        for (let dc = -1; dc <= 7; dc += 1) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inBox &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setMod(r, c, dark);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const coords = VERSION_M[ver][6];
    for (const r of coords) {
      for (const c of coords) {
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr += 1) {
          for (let dc = -2; dc <= 2; dc += 1) {
            setMod(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i += 1) {
      setMod(6, i, i % 2 === 0);
      setMod(i, 6, i % 2 === 0);
    }

    // Dark module
    setMod(size - 8, 8, true);

    // Reserve format areas
    for (let i = 0; i < 9; i += 1) {
      if (!isFunc[8][i]) isFunc[8][i] = 1;
      if (!isFunc[i][8]) isFunc[i][8] = 1;
    }
    for (let i = 0; i < 8; i += 1) {
      isFunc[8][size - 1 - i] = 1;
      isFunc[size - 1 - i][8] = 1;
    }

    // Version info
    if (ver >= 7) {
      const vb = versionBits(ver);
      for (let i = 0; i < 18; i += 1) {
        const bit = ((vb >> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setMod(a, b, bit);
        setMod(b, a, bit);
      }
    }

    return { size, mat, isFunc };
  }

  function applyFormat(mat, size, mask) {
    const fmt = formatBits(mask);
    const bit = (i) => ((fmt >> i) & 1) === 1;
    for (let i = 0; i <= 5; i += 1) mat[8][i] = bit(i) ? 1 : 0;
    mat[8][7] = bit(6) ? 1 : 0;
    mat[8][8] = bit(7) ? 1 : 0;
    mat[7][8] = bit(8) ? 1 : 0;
    for (let i = 9; i <= 14; i += 1) mat[14 - i][8] = bit(i) ? 1 : 0;

    for (let i = 0; i <= 7; i += 1) mat[size - 1 - i][8] = bit(i) ? 1 : 0;
    for (let i = 8; i <= 14; i += 1) mat[8][size - 15 + i] = bit(i) ? 1 : 0;
  }

  function maskFn(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  }

  function penaltyScore(mat, size) {
    let score = 0;
    // Run lengths
    for (let r = 0; r < size; r += 1) {
      let run = 1;
      for (let c = 1; c < size; c += 1) {
        if (mat[r][c] === mat[r][c - 1]) {
          run += 1;
        } else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < size; c += 1) {
      let run = 1;
      for (let r = 1; r < size; r += 1) {
        if (mat[r][c] === mat[r - 1][c]) {
          run += 1;
        } else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    // 2x2 blocks
    for (let r = 0; r < size - 1; r += 1) {
      for (let c = 0; c < size - 1; c += 1) {
        const v = mat[r][c];
        if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) score += 3;
      }
    }
    return score;
  }

  function encodeMatrix(text) {
    const bytes = utf8Bytes(String(text || ''));
    const ver = chooseVersion(bytes.length);
    const codewords = buildCodewords(bytes, ver);
    const { size, mat: base, isFunc } = makeBaseMatrix(ver);

    // Place data bits in zig-zag order
    const placed = base.map((row) => new Uint8Array(row));
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col = 5;
      const goingUp = ((col > 6 ? size - 1 - col : size - col) / 2) % 2 === 0;
      for (let step = 0; step < size; step += 1) {
        const r = goingUp ? size - 1 - step : step;
        for (let d = 0; d < 2; d += 1) {
          const c = col - d;
          if (!isFunc[r][c]) {
            let bit = 0;
            if (bitIdx < totalBits) {
              bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
              bitIdx += 1;
            }
            placed[r][c] = bit;
          }
        }
      }
    }

    let bestMat = placed;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask += 1) {
      const cand = placed.map((row) => new Uint8Array(row));
      for (let r = 0; r < size; r += 1) {
        for (let c = 0; c < size; c += 1) {
          if (!isFunc[r][c] && maskFn(mask, r, c)) cand[r][c] ^= 1;
        }
      }
      applyFormat(cand, size, mask);
      const sc = penaltyScore(cand, size);
      if (sc < bestScore) {
        bestScore = sc;
        bestMat = cand;
      }
    }
    return bestMat;
  }

  function toSvg(text, pxSize = 200, quiet = 4) {
    const mat = encodeMatrix(text);
    const n = mat.length;
    const view = n + quiet * 2;
    let d = '';
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (mat[r][c]) d += `M${c + quiet},${r + quiet}h1v1h-1z`;
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${view} ${view}" width="${pxSize}" height="${pxSize}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${view}" height="${view}" fill="#fcf7f0"/><path d="${d}" fill="#080606"/></svg>`;
  }

  function drawToCanvas(canvas, text, pxSize = 720, label = '') {
    const mat = encodeMatrix(text);
    const n = mat.length;
    const quiet = 4;
    const cell = Math.floor((pxSize - 96) / (n + quiet * 2));
    const qrPx = cell * (n + quiet * 2);
    const padX = Math.floor((pxSize - qrPx) / 2);
    const footerH = label ? 58 : 0;

    canvas.width = pxSize;
    canvas.height = qrPx + padX * 2 + footerH;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#080606';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#f2bc52';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    ctx.fillStyle = '#fcf7f0';
    ctx.fillRect(padX, padX, qrPx, qrPx);

    ctx.fillStyle = '#080606';
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (mat[r][c]) {
          ctx.fillRect(padX + (c + quiet) * cell, padX + (r + quiet) * cell, cell, cell);
        }
      }
    }

    if (label) {
      ctx.fillStyle = '#f2bc52';
      ctx.font = 'bold 22px "JetBrains Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(label.slice(0, 38), canvas.width / 2, qrPx + padX + 42);
    }
  }

  const api = { encodeMatrix, toSvg, drawToCanvas };
  if (typeof window !== 'undefined') window.RetroAviaQR = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
