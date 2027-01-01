/**
 * 活著返隊｜All Buddies Come Back Home!
 * 五維能力雷達圖（SVG）、離線 ISO/IEC 18004 QR Code 與 1200×630 社群分享圖卡模組（SUMMARY_CARD）
 * =========================================================================
 * - 純靜態零外部 CDN，完整支援 file://（自動安全退避）與 GitHub Pages（含實景 CG 合成 PNG）
 */
(function () {
  "use strict";

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  function getStressMeta(val) {
    const v = clamp(Number(val) || 0, 0, 100);
    if (v <= 35) {
      return {
        tier: "low",
        shortTag: "穩",
        fullTag: "平穩可控",
        color: "#5cd69d",
        barClass: "fill-stress-low",
        cardColor: "#2d8a64"
      };
    }
    if (v <= 69) {
      return {
        tier: "mid",
        shortTag: "緊繃",
        fullTag: "緊繃升溫",
        color: "#f2b44d",
        barClass: "fill-stress-mid",
        cardColor: "#c2781a"
      };
    }
    return {
      tier: "high",
      shortTag: "過載",
      fullTag: "過載警戒",
      color: "#f05d54",
      barClass: "fill-stress-high",
      cardColor: "#b82c25"
    };
  }

  function getScoreGrade(val) {
    const v = clamp(Math.round(Number(val) || 0), 0, 100);
    if (v >= 90) return { letter: "S", bg: "#f0c243", stroke: "#c4362f" };
    if (v >= 80) return { letter: "A", bg: "#eb7c44", stroke: "#b23b18" };
    if (v >= 70) return { letter: "B", bg: "#e0b341", stroke: "#8f6a14" };
    if (v >= 60) return { letter: "C", bg: "#59c48c", stroke: "#246e48" };
    if (v >= 45) return { letter: "D", bg: "#64a8e0", stroke: "#285d8a" };
    return { letter: "E", bg: "#9c87a8", stroke: "#5c4a66" };
  }

  function renderSummaryRadarSvg(axes, endedViaBE) {
    const cx = 195;
    const cy = 166;
    const R = 96;
    const polar = (idx, pct) => {
      const rad = ((-90 + idx * 72) * Math.PI) / 180;
      const r = R * (pct / 100);
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    };
    const ringPts = (pct) =>
      axes
        .map((_, i) => {
          const [x, y] = polar(i, pct);
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(" ");

    const avg = axes.reduce((s, a) => s + a.value, 0) / (axes.length || 1);
    const isAlert = Boolean(endedViaBE || avg < 55);

    const gridRings = [20, 40, 60, 80, 100]
      .map((lv) => {
        const stroke = lv === 100 ? "#bfa474" : "rgba(217, 198, 165, 0.24)";
        const sw = lv === 100 ? "1.6" : "1";
        return `<polygon points="${ringPts(lv)}" fill="none" stroke="${stroke}" stroke-width="${sw}" />`;
      })
      .join("");

    const thresholdRing = `<polygon points="${ringPts(50)}" fill="none" stroke="rgba(240, 93, 84, 0.36)" stroke-width="1" stroke-dasharray="4 3" />`;

    const spokes = axes
      .map((_, i) => {
        const [x, y] = polar(i, 100);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(217, 198, 165, 0.24)" stroke-width="1" />`;
      })
      .join("");

    const dataPts = axes
      .map((a, i) => {
        const [x, y] = polar(i, Math.max(8, a.value));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

    const vertexDots = axes
      .map((a, i) => {
        const [x, y] = polar(i, Math.max(8, a.value));
        const low = a.value < 50;
        const fill = low ? "#f05d54" : "#f7e2a8";
        const stroke = low ? "#fff5f4" : "#221d18";
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${low ? 5.6 : 4.8}" fill="${fill}" stroke="${stroke}" stroke-width="1.8" />`;
      })
      .join("");

    const labelPos = [
      { x: 195, y: 24 },
      { x: 338, y: 126 },
      { x: 288, y: 274 },
      { x: 102, y: 274 },
      { x: 52, y: 126 }
    ];

    const axisLabels = axes
      .map((a, i) => {
        const pos = labelPos[i];
        const g = getScoreGrade(a.value);
        const bx = pos.x - 30;
        const by = pos.y - 14;
        const low = a.value < 50;
        return `
        <g class="radar-axis-node" data-axis-id="${a.id}">
          <rect x="${bx}" y="${by}" width="22" height="20" rx="4" fill="${g.bg}" stroke="${g.stroke}" stroke-width="1.4" />
          <text x="${bx + 11}" y="${pos.y + 0.5}" text-anchor="middle" class="radar-grade-text">${g.letter}</text>
          <text x="${pos.x - 2}" y="${pos.y + 0.5}" text-anchor="start" class="radar-axis-score" fill="${low ? "#ff9e96" : "#fff8e8"}">${a.value}</text>
          <text x="${pos.x}" y="${pos.y + 21}" text-anchor="middle" class="radar-axis-label">${a.label}</text>
        </g>`;
      })
      .join("");

    return `
    <svg class="radar-svg" viewBox="0 0 390 322" role="img" aria-label="五維能力正五邊形雷達圖" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="radarFillSafe" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="#52b788" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#e8b93c" stop-opacity="0.5"/>
        </radialGradient>
        <radialGradient id="radarFillWarn" cx="50%" cy="50%" r="65%">
          <stop offset="0%" stop-color="#d95d55" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#e88a3c" stop-opacity="0.48"/>
        </radialGradient>
      </defs>
      <polygon points="${ringPts(100)}" fill="rgba(20, 17, 14, 0.72)" />
      ${gridRings}
      ${thresholdRing}
      ${spokes}
      <g class="radar-data-group">
        <polygon points="${dataPts}" fill="url(#${isAlert ? "radarFillWarn" : "radarFillSafe"})" stroke="${isAlert ? "#f58c84" : "#f2cf7e"}" stroke-width="2.6" stroke-linejoin="round" />
        ${vertexDots}
      </g>
      ${axisLabels}
    </svg>`;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const lines = [];
    const noStartPunct = new Set(["，", "。", "、", "；", "：", "！", "？", "）", "」", "』", ")", ",", ".", ";"]);
    let line = "";
    for (const ch of String(text || "")) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line.length > 0) {
        if (noStartPunct.has(ch)) {
          lines.push(test);
          line = "";
        } else {
          lines.push(line);
          line = ch;
        }
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  // =========================================================================
  // 純離線 ISO/IEC 18004 QR Code 編碼器（Version 1–6, Byte Mode, EC Level M）
  // 零外部 CDN／零後端，支援最多 106 UTF-8 Bytes（含 GitHub Pages 公開網址）
  // =========================================================================
  const QR_GF_EXP = new Uint8Array(512);
  const QR_GF_LOG = new Uint8Array(256);
  (function initQrGalois() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      QR_GF_EXP[i] = x;
      QR_GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      QR_GF_EXP[i] = QR_GF_EXP[i - 255];
    }
  })();

  function qrGfMul(a, b) {
    return a && b ? QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]] : 0;
  }

  function qrRsPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = QR_GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= qrGfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function qrRsEncode(data, ecLen) {
    const gen = qrRsPoly(ecLen);
    const buf = new Uint8Array(data.length + ecLen);
    buf.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = buf[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          buf[i + j] ^= qrGfMul(gen[j], coef);
        }
      }
    }
    return buf.slice(data.length);
  }

  // ISO/IEC 18004 Table 9 — EC Level M (versions 1..6)
  const QR_M_SPECS = [
    { ver: 1, size: 21, totalData: 16, blocks: 1, dataPerBlock: 16, ecPerBlock: 10, maxBytes: 14, align: [] },
    { ver: 2, size: 25, totalData: 28, blocks: 1, dataPerBlock: 28, ecPerBlock: 16, maxBytes: 26, align: [6, 18] },
    { ver: 3, size: 29, totalData: 44, blocks: 1, dataPerBlock: 44, ecPerBlock: 26, maxBytes: 42, align: [6, 22] },
    { ver: 4, size: 33, totalData: 64, blocks: 2, dataPerBlock: 32, ecPerBlock: 18, maxBytes: 62, align: [6, 26] },
    { ver: 5, size: 37, totalData: 86, blocks: 2, dataPerBlock: 43, ecPerBlock: 24, maxBytes: 84, align: [6, 30] },
    { ver: 6, size: 41, totalData: 108, blocks: 4, dataPerBlock: 27, ecPerBlock: 16, maxBytes: 106, align: [6, 34] }
  ];

  function encodeUtf8Bytes(str) {
    const out = [];
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) {
      let c = s.charCodeAt(i);
      if (c < 0x80) {
        out.push(c);
      } else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function qrFormatBits(maskId) {
    // EC Level M = 00
    const data = (0x00 << 3) | (maskId & 7);
    let rem = data << 10;
    const gen = 0x537;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) {
        rem ^= gen << (i - 10);
      }
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function buildQrMatrix(text) {
    const bytes = encodeUtf8Bytes(text);
    const spec = QR_M_SPECS.find((s) => bytes.length <= s.maxBytes) || QR_M_SPECS[QR_M_SPECS.length - 1];
    const clipped = bytes.slice(0, spec.maxBytes);
    const N = spec.size;

    // 1. 建立資料位元流（Byte mode 0100 + 8-bit count + payload + terminator + pad）
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0x4, 4);
    pushBits(clipped.length, 8);
    for (let i = 0; i < clipped.length; i++) pushBits(clipped[i], 8);
    const capBits = spec.totalData * 8;
    const termLen = Math.min(4, capBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = new Uint8Array(spec.totalData);
    let byteIdx = 0;
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let k = 0; k < 8; k++) b = (b << 1) | bits[i + k];
      dataCw[byteIdx++] = b;
    }
    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (byteIdx < spec.totalData) {
      dataCw[byteIdx++] = padBytes[padIdx % 2];
      padIdx++;
    }

    // 2. Reed-Solomon 分塊與交錯
    const dBlocks = [];
    const eBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const start = b * spec.dataPerBlock;
      const chunk = dataCw.slice(start, start + spec.dataPerBlock);
      dBlocks.push(chunk);
      eBlocks.push(qrRsEncode(chunk, spec.ecPerBlock));
    }
    const finalBytes = [];
    for (let i = 0; i < spec.dataPerBlock; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(dBlocks[b][i]);
    }
    for (let i = 0; i < spec.ecPerBlock; i++) {
      for (let b = 0; b < spec.blocks; b++) finalBytes.push(eBlocks[b][i]);
    }

    // 3. 建立功能圖樣底座（Finder / Alignment / Timing / Dark module / Format 保留區）
    const baseMod = Array.from({ length: N }, () => new Uint8Array(N));
    const isFunc = Array.from({ length: N }, () => new Uint8Array(N));

    const setFunc = (r, c, dark) => {
      if (r < 0 || r >= N || c < 0 || c >= N) return;
      baseMod[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr;
          const c = tc + dc;
          if (r < 0 || r >= N || c < 0 || c >= N) continue;
          const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark =
            inBox &&
            (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(r, c, dark);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, N - 7);
    drawFinder(N - 7, 0);

    // Timing patterns
    for (let i = 8; i < N - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    const pos = spec.align;
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const cr = pos[i];
        const cc = pos[j];
        if (isFunc[cr][cc]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cr + dr, cc + dc, dist !== 1);
          }
        }
      }
    }

    // Reserve format info slots + dark module
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = N - 8; i < N; i++) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    setFunc(N - 8, 8, true);

    const maskFns = [
      (r, c) => (r + c) % 2 === 0,
      (r) => r % 2 === 0,
      (_, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    function placeFormat(mat, maskId) {
      const fb = qrFormatBits(maskId);
      const getBit = (idx) => (fb >> idx) & 1;
      const topLeftCols = [0, 1, 2, 3, 4, 5, 7, 8];
      for (let i = 0; i < 8; i++) mat[8][topLeftCols[i]] = getBit(14 - i);
      const topLeftRows = [7, 5, 4, 3, 2, 1, 0];
      for (let i = 0; i < 7; i++) mat[topLeftRows[i]][8] = getBit(6 - i);
      for (let i = 0; i < 7; i++) mat[N - 1 - i][8] = getBit(14 - i);
      for (let i = 0; i < 8; i++) mat[8][N - 8 + i] = getBit(7 - i);
      mat[N - 8][8] = 1;
    }

    function penaltyScore(mat) {
      let pen = 0;
      let darkCount = 0;
      for (let r = 0; r < N; r++) {
        let runR = 1;
        let runC = 1;
        for (let c = 0; c < N; c++) {
          if (mat[r][c]) darkCount++;
          if (c > 0) {
            if (mat[r][c] === mat[r][c - 1]) runR++;
            else {
              if (runR >= 5) pen += 3 + (runR - 5);
              runR = 1;
            }
            if (mat[c][r] === mat[c - 1][r]) runC++;
            else {
              if (runC >= 5) pen += 3 + (runC - 5);
              runC = 1;
            }
          }
          if (r < N - 1 && c < N - 1) {
            const v = mat[r][c];
            if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
              pen += 3;
            }
          }
        }
        if (runR >= 5) pen += 3 + (runR - 5);
        if (runC >= 5) pen += 3 + (runC - 5);
      }
      const ratio = Math.abs((darkCount * 100) / (N * N) - 50);
      pen += Math.floor(ratio / 5) * 10;
      return pen;
    }

    let bestMat = null;
    let bestPen = Infinity;

    for (let m = 0; m < 8; m++) {
      const mat = baseMod.map((row) => row.slice());
      const maskFn = maskFns[m];
      let bitPos = 0;
      const totalBits = finalBytes.length * 8;
      let upward = true;
      for (let col = N - 1; col >= 1; col -= 2) {
        if (col === 6) col = 5;
        for (let step = 0; step < N; step++) {
          const r = upward ? N - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (isFunc[r][c]) continue;
            let bit = 0;
            if (bitPos < totalBits) {
              bit = (finalBytes[bitPos >> 3] >> (7 - (bitPos & 7))) & 1;
              bitPos++;
            }
            mat[r][c] = maskFn(r, c) ? bit ^ 1 : bit;
          }
        }
        upward = !upward;
      }
      placeFormat(mat, m);
      const p = penaltyScore(mat);
      if (p < bestPen) {
        bestPen = p;
        bestMat = mat;
      }
    }
    return bestMat;
  }

  function drawQrOnCanvas(ctx, text, x, y, drawSize) {
    const mat = buildQrMatrix(text);
    const N = mat.length;
    const quiet = 3;
    const totalMod = N + quiet * 2;
    const cell = Math.max(2, Math.floor(drawSize / totalMod));
    const innerSize = totalMod * cell;
    const offX = x + Math.floor((drawSize - innerSize) / 2);
    const offY = y + Math.floor((drawSize - innerSize) / 2);
    ctx.save();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, drawSize, drawSize);
    ctx.fillStyle = "#111111";
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c]) {
          ctx.fillRect(offX + (c + quiet) * cell, offY + (r + quiet) * cell, cell, cell);
        }
      }
    }
    ctx.restore();
  }

  function renderQrDataUrl(text, size) {
    const mat = buildQrMatrix(text);
    const N = mat.length;
    const quiet = 4;
    const totalMod = N + quiet * 2;
    const scale = Math.max(4, Math.floor((Number(size) || 180) / totalMod));
    const dim = totalMod * scale;
    const canvas = document.createElement("canvas");
    canvas.width = dim;
    canvas.height = dim;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, dim, dim);
    ctx.fillStyle = "#111111";
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (mat[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return canvas.toDataURL("image/png");
  }

  function dataUrlToFile(dataUrl, filename) {
    try {
      const parts = String(dataUrl || "").split(",");
      if (parts.length < 2) return null;
      const mimeMatch = parts[0].match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : "image/png";
      const bin = atob(parts[1]);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return new File([arr], filename || "share_card.png", { type: mime });
    } catch (_) {
      return null;
    }
  }

  /**
   * 繪製 1200×630 Facebook / LINE 黃金比例社群分享戰績圖卡（純前端 Canvas PNG）
   * - 在 https:// 正式環境可完整合成該卷結尾實景 CG；
   * - 在本機 file:// 雙擊環境遇跨源畫布保護時，自動降級為無外連圖之精裝水墨印章卡並標記 usedFallback=true。
   */
  function buildShareCardResult(opts) {
    const p = opts.payload || {};
    const cfg = opts.cfg || window.GAME_CONFIG || {};
    const statLabels = opts.statLabels || { stress: "壓力負荷", calm: "冷靜抗壓" };
    const cgEl = opts.cgEl || null;
    const hasCg = Boolean(cgEl && cgEl.complete && cgEl.naturalWidth > 0);
    const shareUrl = p.shareUrl || cfg.shareUrl || "https://le67-cell.github.io/safetyforEms/";
    const shortUrl = shareUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "");
    const sealRaw = String(p.sealText || (p.endedViaBE ? "演練\n復盤" : "平安\n返隊")).split("\n");
    const clearedVols = Number(p.clearedVolumes || 0);
    const totalVols = Number(p.totalVolumes || 10);
    const progressLabel =
      clearedVols >= totalVols
        ? `全 ${totalVols} 卷通關達成`
        : clearedVols > 0
        ? `已完成 ${clearedVols} / ${totalVols} 卷`
        : `全 ${totalVols} 卷免費演練`;

    function renderCardToDataUrl(includeCg) {
      const W = 1200;
      const H = 630;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");

      // 深墨晨光質感底圖
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, "#1c1814");
      bgGrad.addColorStop(0.55, "#151a23");
      bgGrad.addColorStop(1, "#10141c");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 暖金晨曦柔光暈
      const glow = ctx.createRadialGradient(290, 90, 30, 290, 90, 480);
      glow.addColorStop(0, "rgba(217, 155, 56, 0.16)");
      glow.addColorStop(1, "rgba(217, 155, 56, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // 外雙層水墨金框
      drawRoundRect(ctx, 16, 16, W - 32, H - 32, 16);
      ctx.strokeStyle = "rgba(228, 192, 128, 0.65)";
      ctx.lineWidth = 2.6;
      ctx.stroke();

      drawRoundRect(ctx, 24, 24, W - 48, H - 48, 12);
      ctx.strokeStyle = "rgba(182, 54, 46, 0.42)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // === 頂部品牌列（左側）===
      drawRoundRect(ctx, 42, 38, 40, 40, 8);
      ctx.fillStyle = "#b22a24";
      ctx.fill();
      ctx.strokeStyle = "#f5ebdc";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = "#fff8ec";
      ctx.font = "bold 23px serif";
      ctx.textAlign = "center";
      ctx.fillText("返", 62, 66);

      ctx.textAlign = "left";
      ctx.fillStyle = "#fff6e3";
      ctx.font = "bold 24px serif";
      ctx.fillText(`${cfg.appTitle || "活著返隊"}｜${cfg.appSubtitleEn || "All Buddies Come Back Home!"}`, 94, 59);
      ctx.fillStyle = "#cabba2";
      ctx.font = "13.5px sans-serif";
      ctx.fillText("台灣 119 救護安全實務互動演練・全部弟兄，平安回家", 94, 78);

      // 進度徽章膠囊（右上角貼齊右欄邊界）
      drawRoundRect(ctx, 976, 40, 182, 34, 17);
      ctx.fillStyle = clearedVols >= totalVols ? "rgba(45, 118, 86, 0.42)" : "rgba(178, 42, 36, 0.34)";
      ctx.fill();
      ctx.strokeStyle = clearedVols >= totalVols ? "#7ee3ba" : "rgba(244, 186, 130, 0.68)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = "#fff3dc";
      ctx.font = "bold 14.5px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(progressLabel, 1067, 62);

      // === 左欄：16:9 結尾實景 CG 展示窗（x:42, y:92, w:574, h:322）===
      const cgX = 42;
      const cgY = 92;
      const cgW = 574;
      const cgH = 322;
      ctx.save();
      drawRoundRect(ctx, cgX, cgY, cgW, cgH, 12);
      ctx.clip();
      if (includeCg && hasCg) {
        const iw = cgEl.naturalWidth;
        const ih = cgEl.naturalHeight;
        const scale = Math.max(cgW / iw, cgH / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        ctx.drawImage(cgEl, cgX + (cgW - dw) / 2, cgY + (cgH - dh) / 2, dw, dh);
        const vig = ctx.createLinearGradient(0, cgY + cgH - 96, 0, cgY + cgH);
        vig.addColorStop(0, "rgba(12, 15, 22, 0)");
        vig.addColorStop(1, "rgba(12, 15, 22, 0.86)");
        ctx.fillStyle = vig;
        ctx.fillRect(cgX, cgY + cgH - 96, cgW, 96);
      } else {
        // 離線 file:// 精裝水墨退避底圖
        const fbGrad = ctx.createLinearGradient(cgX, cgY, cgX + cgW, cgY + cgH);
        fbGrad.addColorStop(0, "#2b2219");
        fbGrad.addColorStop(0.55, "#232a36");
        fbGrad.addColorStop(1, "#181d26");
        ctx.fillStyle = fbGrad;
        ctx.fillRect(cgX, cgY, cgW, cgH);

        const sun = ctx.createRadialGradient(cgX + cgW * 0.5, cgY + cgH * 0.44, 16, cgX + cgW * 0.5, cgY + cgH * 0.44, 210);
        sun.addColorStop(0, "rgba(245, 206, 124, 0.3)");
        sun.addColorStop(1, "rgba(245, 206, 124, 0)");
        ctx.fillStyle = sun;
        ctx.fillRect(cgX, cgY, cgW, cgH);

        ctx.textAlign = "center";
        ctx.fillStyle = "#f4d694";
        ctx.font = "bold 28px serif";
        ctx.fillText(p.volumeTitle || "活著返隊・救護安全實務演練", cgX + cgW / 2, cgY + 148, cgW - 64);
        ctx.fillStyle = "#dfd3be";
        ctx.font = "16px sans-serif";
        ctx.fillText(p.passModeText || "平安返隊通關紀錄", cgX + cgW / 2, cgY + 186, cgW - 64);
        ctx.fillStyle = "#a89d8a";
        ctx.font = "13.5px sans-serif";
        ctx.fillText("全部弟兄，平安回家・All Buddies Come Back Home!", cgX + cgW / 2, cgY + 224);
      }

      // 實景圖左下卷次與通關狀態字幕條
      const cleanEventTitle = String(p.eventTitle || "一般勤務").replace(/^突發狀況[：:]\s*/, "");
      ctx.textAlign = "left";
      ctx.fillStyle = "#fff6e5";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText(p.volumeTitle || "", cgX + 16, cgY + cgH - 34, cgW - 115);
      ctx.fillStyle = "#d9cdb7";
      ctx.font = "13.5px sans-serif";
      ctx.fillText(`突發狀況：${cleanEventTitle}  ｜  ${p.passModeShort || ""}`, cgX + 16, cgY + cgH - 13, cgW - 115);
      ctx.restore();

      drawRoundRect(ctx, cgX, cgY, cgW, cgH, 12);
      ctx.strokeStyle = "rgba(232, 198, 134, 0.52)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // 朱紅稱號方印（斜蓋於 CG 右上角）
      ctx.save();
      ctx.translate(cgX + cgW - 58, cgY + 56);
      ctx.rotate(-0.12);
      drawRoundRect(ctx, -40, -40, 80, 80, 10);
      ctx.fillStyle = p.endedViaBE ? "rgba(136, 36, 32, 0.94)" : "rgba(182, 38, 32, 0.95)";
      ctx.fill();
      ctx.strokeStyle = "#ffe5dc";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255, 229, 220, 0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(-33, -33, 66, 66);
      ctx.fillStyle = "#fff8ee";
      ctx.font = "bold 24px serif";
      ctx.textAlign = "center";
      ctx.fillText(sealRaw[0] || "平安", 0, -4);
      ctx.fillText(sealRaw[1] || "返隊", 0, 25);
      ctx.restore();

      // === 左下：稱號、代號與老顧短評 ===
      ctx.textAlign = "left";
      ctx.fillStyle = "#f6d78e";
      ctx.font = "bold 26px serif";
      ctx.fillText(p.endingTitle || "平安返隊", 44, 450, 570);

      ctx.fillStyle = "#e7dcc8";
      ctx.font = "bold 16.5px sans-serif";
      ctx.fillText(`執勤代號：${p.playerName || "趙安返"}　｜　執勤身分：${p.roleLabel || ""}`, 44, 480, 570);

      // 老顧短評框
      drawRoundRect(ctx, 42, 496, 574, 92, 10);
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)";
      ctx.fill();
      ctx.strokeStyle = "rgba(228, 192, 128, 0.34)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.fillStyle = "#e6c68b";
      ctx.fillRect(42, 496, 5, 92);

      const quoteRaw = String(p.seniorComment || "這趟守住安全紅線，平安把大家都帶回分隊了。").replace(/\s+/g, " ").trim();
      const quoteDisplay = quoteRaw.startsWith("老顧") ? quoteRaw : `老顧評語：${quoteRaw}`;
      ctx.fillStyle = "#efe5d2";
      ctx.font = "14.5px sans-serif";
      const qLines = wrapCanvasLines(ctx, quoteDisplay, 544);
      const qShown = qLines.slice(0, 3);
      if (qLines.length > 3) {
        qShown[2] = qShown[2].replace(/[，、。；：\s]*$/, "").slice(0, -1) + "…";
      }
      qShown.forEach((ln, idx) => {
        ctx.fillText(ln, 58, 522 + idx * 24);
      });

      // === 右欄面板（x:642, y:92, w:516, h:496）：五維雷達＋壓力條＋離線 QR Code ===
      drawRoundRect(ctx, 642, 92, 516, 496, 14);
      ctx.fillStyle = "rgba(13, 17, 24, 0.84)";
      ctx.fill();
      ctx.strokeStyle = "rgba(217, 198, 165, 0.36)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#f4d694";
      ctx.font = "bold 17px serif";
      ctx.fillText("五維救護安全雷達", 664, 122);
      ctx.textAlign = "right";
      ctx.fillStyle = "#b9ae9c";
      ctx.font = "12.5px sans-serif";
      ctx.fillText("全軸正向・越往外越穩健", 1138, 122);

      // 繪製五維正五邊形雷達圖
      const rcx = 900;
      const rcy = 240;
      const rR = 82;
      const axes = p.axes || [];
      const polar = (idx, pct) => {
        const rad = ((-90 + idx * 72) * Math.PI) / 180;
        const rr = rR * (pct / 100);
        return [rcx + rr * Math.cos(rad), rcy + rr * Math.sin(rad)];
      };

      [20, 40, 60, 80, 100].forEach((lv) => {
        ctx.beginPath();
        axes.forEach((_, i) => {
          const [x, y] = polar(i, lv);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.strokeStyle = lv === 100 ? "#bfa474" : "rgba(217,198,165,0.22)";
        ctx.lineWidth = lv === 100 ? 1.6 : 1;
        ctx.stroke();
      });

      axes.forEach((_, i) => {
        const [x, y] = polar(i, 100);
        ctx.beginPath();
        ctx.moveTo(rcx, rcy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = "rgba(217,198,165,0.22)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      const avg = axes.reduce((s, a) => s + a.value, 0) / (axes.length || 1);
      const isAlert = Boolean(p.endedViaBE || avg < 55);

      ctx.beginPath();
      axes.forEach((a, i) => {
        const [x, y] = polar(i, Math.max(8, a.value));
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = isAlert ? "rgba(229, 106, 92, 0.36)" : "rgba(116, 196, 126, 0.38)";
      ctx.fill();
      ctx.strokeStyle = isAlert ? "#f58c84" : "#f2cf7e";
      ctx.lineWidth = 2.6;
      ctx.stroke();

      axes.forEach((a, i) => {
        const [x, y] = polar(i, Math.max(8, a.value));
        const low = a.value < 50;
        ctx.beginPath();
        ctx.arc(x, y, low ? 5 : 4.2, 0, Math.PI * 2);
        ctx.fillStyle = low ? "#f05d54" : "#f7e2a8";
        ctx.fill();
        ctx.strokeStyle = low ? "#fff5f4" : "#1c1916";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      const cPos = [
        { x: 900, y: 140 },
        { x: 1034, y: 212 },
        { x: 990, y: 332 },
        { x: 810, y: 332 },
        { x: 766, y: 212 }
      ];
      axes.forEach((a, i) => {
        const pos = cPos[i];
        if (!pos) return;
        const g = getScoreGrade(a.value);
        drawRoundRect(ctx, pos.x - 28, pos.y - 13, 20, 18, 4);
        ctx.fillStyle = g.bg;
        ctx.fill();
        ctx.strokeStyle = g.stroke;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#18130e";
        ctx.font = "bold 12px Georgia, serif";
        ctx.fillText(g.letter, pos.x - 18, pos.y);

        ctx.textAlign = "left";
        ctx.fillStyle = a.value < 50 ? "#ff9e96" : "#fff8e8";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText(String(a.value), pos.x - 3, pos.y);

        ctx.textAlign = "center";
        ctx.fillStyle = "#efe4ce";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText(a.label, pos.x, pos.y + 18);
      });

      // 右中：壓力負荷警示條
      const sm = p.stressMeta || getStressMeta(p.stressVal);
      const sLbl = statLabels.stress || "壓力負荷";
      const cLbl = statLabels.calm || "冷靜抗壓";
      drawRoundRect(ctx, 662, 366, 476, 68, 9);
      ctx.fillStyle = sm.tier === "high" ? "rgba(158, 36, 30, 0.3)" : "rgba(255, 255, 255, 0.05)";
      ctx.fill();
      ctx.strokeStyle = sm.color;
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#f4ede0";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${sLbl}（${sm.fullTag}）`, 676, 389);

      ctx.textAlign = "right";
      ctx.fillStyle = sm.color;
      ctx.font = "bold 14.5px sans-serif";
      ctx.fillText(`${p.stressVal} / 100`, 1124, 389);

      drawRoundRect(ctx, 676, 398, 448, 10, 5);
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.fill();
      const fillW = Math.max(8, Math.round((448 * clamp(p.stressVal, 0, 100)) / 100));
      drawRoundRect(ctx, 676, 398, fillW, 10, 5);
      ctx.fillStyle = sm.color;
      ctx.fill();

      ctx.textAlign = "left";
      ctx.fillStyle = "#b8ae9f";
      ctx.font = "11.5px sans-serif";
      ctx.fillText(`※ 越低越穩（上方「${cLbl}」＝ 100 − ${sLbl}）`, 676, 426);

      // 右下：離線 QR Code 邀玩區（y:444..576）
      drawRoundRect(ctx, 662, 444, 476, 132, 10);
      ctx.fillStyle = "rgba(28, 34, 46, 0.78)";
      ctx.fill();
      ctx.strokeStyle = "rgba(232, 198, 134, 0.36)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      drawQrOnCanvas(ctx, shareUrl, 672, 452, 116);

      ctx.textAlign = "left";
      ctx.fillStyle = "#f6d78e";
      ctx.font = "bold 17px sans-serif";
      ctx.fillText("掃碼免費玩・免安裝開網頁即玩", 802, 480);
      ctx.fillStyle = "#e6dcc9";
      ctx.font = "14px sans-serif";
      ctx.fillText("手機／電腦皆可體驗全十卷救護安全實務演練", 802, 506);
      ctx.fillStyle = "#9fd0ff";
      ctx.font = "bold 13.5px monospace";
      ctx.fillText(shortUrl, 802, 533, 324);
      ctx.fillStyle = "#aba191";
      ctx.font = "12px sans-serif";
      ctx.fillText(`內政部消防署《救護安全手冊》(${cfg.handbookEdition || "2026 年 7 月初版"}) 對應`, 802, 558, 324);

      return canvas.toDataURL("image/png");
    }

    try {
      return {
        dataUrl: renderCardToDataUrl(true),
        usedFallback: !hasCg,
        width: 1200,
        height: 630
      };
    } catch (_) {
      return {
        dataUrl: renderCardToDataUrl(false),
        usedFallback: true,
        width: 1200,
        height: 630
      };
    }
  }

  function buildResultCardDataUrl(opts) {
    return buildShareCardResult(opts).dataUrl;
  }

  function downloadResultCard(opts) {
    const res = buildShareCardResult(opts);
    const cfg = (opts && opts.cfg) || window.GAME_CONFIG || {};
    const p = (opts && opts.payload) || {};
    const a = document.createElement("a");
    a.download = `${cfg.appTitle || "活著返隊"}_分享戰績卡_${p.playerName || "學員"}.png`;
    a.href = res.dataUrl;
    a.click();
    return res;
  }

  window.SUMMARY_CARD = {
    getStressMeta: getStressMeta,
    getScoreGrade: getScoreGrade,
    renderSummaryRadarSvg: renderSummaryRadarSvg,
    drawRoundRect: drawRoundRect,
    wrapCanvasLines: wrapCanvasLines,
    buildQrMatrix: buildQrMatrix,
    renderQrDataUrl: renderQrDataUrl,
    dataUrlToFile: dataUrlToFile,
    buildShareCardResult: buildShareCardResult,
    buildResultCardDataUrl: buildResultCardDataUrl,
    downloadResultCard: downloadResultCard
  };
})();
