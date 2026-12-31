/**
 * 活著返隊｜All Buddies Come Back Home!
 * 五維能力雷達圖（SVG）與結算印章卡（980×580 純 Canvas PNG 下載）模組（SUMMARY_CARD）
 * =========================================================================
 * - 純靜態零相依，完整支援 file:// 與靜態網站（含離線頭像安全退避）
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

  function buildResultCardDataUrl(opts) {
    const p = opts.payload;
    const cfg = opts.cfg || window.GAME_CONFIG || {};
    const statLabels = opts.statLabels || { stress: "壓力負荷", calm: "冷靜抗壓" };
    const avatarEl = opts.avatarEl || null;
    const hasAvatar = Boolean(avatarEl && avatarEl.complete && avatarEl.naturalWidth > 0);

    function renderCardToDataUrl(includeAvatar) {
      const canvas = document.createElement("canvas");
      canvas.width = 980;
      canvas.height = 580;
      const ctx = canvas.getContext("2d");

      // 宣紙底色與水墨雙框
      const grad = ctx.createLinearGradient(0, 0, 0, 580);
      grad.addColorStop(0, "#f7f0e3");
      grad.addColorStop(1, "#e3d5bd");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 980, 580);

      ctx.strokeStyle = "#2b2520";
      ctx.lineWidth = 6;
      ctx.strokeRect(18, 18, 944, 544);
      ctx.strokeStyle = "rgba(178,42,36,0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(30, 30, 920, 520);

      // 主角執勤頭像圓框（http/https 直接繪頭像；file:// 若遇安全限制自動改繪古銅姓氏圓徽）
      const avX = 52;
      const avY = 50;
      const avSize = 80;
      ctx.save();
      ctx.beginPath();
      ctx.arc(avX + avSize / 2, avY + avSize / 2, avSize / 2, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();
      if (includeAvatar && hasAvatar) {
        ctx.drawImage(avatarEl, avX, avY, avSize, avSize);
      } else {
        ctx.fillStyle = "#241f1b";
        ctx.fillRect(avX, avY, avSize, avSize);
        ctx.fillStyle = "#f2cf7e";
        ctx.font = "bold 36px serif";
        ctx.textAlign = "center";
        ctx.fillText((p.playerName || "返").slice(0, 1), avX + avSize / 2, avY + 52);
      }
      ctx.restore();
      ctx.strokeStyle = "#b98a32";
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(avX + avSize / 2, avY + avSize / 2, avSize / 2, 0, Math.PI * 2);
      ctx.stroke();

      // 左欄標題與學員資訊
      ctx.textAlign = "left";
      ctx.fillStyle = "#7e1915";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(`${cfg.appTitle || "活著返隊"}｜${cfg.appSubtitleEn || "All Buddies Come Back Home!"}`, 148, 74);

      ctx.fillStyle = "#1c1815";
      ctx.font = "bold 27px serif";
      ctx.fillText(p.endingTitle, 148, 118, 410);

      ctx.fillStyle = "#4d4339";
      ctx.font = "bold 17.5px sans-serif";
      ctx.fillText(`代號：${p.playerName}  ｜  ${p.roleLabel}  ｜  ${p.passModeShort}`, 52, 168, 500);
      ctx.font = "15.5px sans-serif";
      ctx.fillText(`卷宗：${p.caseAndEvent}`, 52, 200, 500);

      // 左欄分隔線
      ctx.strokeStyle = "rgba(43,37,32,0.26)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(52, 220);
      ctx.lineTo(548, 220);
      ctx.stroke();

      // 個人防護／安全檢核（依項目兩兩分行，絕不從字詞中間切斷）
      ctx.fillStyle = "#7e1915";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText(`${p.ppeSectionTitle || "個人防護著裝"}：`, 52, 250);
      ctx.fillStyle = "#241f1b";
      ctx.font = "15.5px sans-serif";
      const ppeItems = String(p.ppeSummary || "").split(" / ");
      const ppeLine1 = ppeItems.slice(0, 2).join("　｜　");
      const ppeLine2 = ppeItems.slice(2).join("　｜　");
      if (ppeLine1) ctx.fillText(ppeLine1, 52, 276, 500);
      if (ppeLine2) ctx.fillText(ppeLine2, 52, 302, 500);

      // 復盤紀錄（依真實像素寬度逐筆換行，絕不硬切斷詞與出現斷裂分號）
      ctx.fillStyle = "#7e1915";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText("下趟上車提醒：", 52, 342);
      ctx.fillStyle = "#2b2520";
      ctx.font = "14.5px sans-serif";
      const items =
        Array.isArray(p.mistakesList) && p.mistakesList.length
          ? p.mistakesList
          : ["這趟沒踩雷——該慢的時候慢下來、該撤的時候沒逞強，保持這個節奏就對了。"];
      const allLines = [];
      items.forEach((entry) => {
        const prefix = items.length > 1 || (p.mistakesList && p.mistakesList.length) ? "• " : "";
        const wrapped = wrapCanvasLines(ctx, prefix + entry, 496);
        wrapped.forEach((ln) => allLines.push(ln));
      });
      const maxLines = 6;
      const shown = allLines.slice(0, maxLines);
      if (allLines.length > maxLines) {
        shown[maxLines - 1] =
          shown[maxLines - 1].replace(/[，、。；：\s]*$/, "").slice(0, -1) + "…（其餘見網頁復盤）";
      }
      shown.forEach((ln, idx) => {
        ctx.fillText(ln, 52, 368 + idx * 23);
      });

      // 底部出處
      ctx.fillStyle = "#6e6256";
      ctx.font = "13px sans-serif";
      const ed = cfg.handbookEdition || "2026 年 7 月初版";
      ctx.fillText(`全部弟兄，平安回家｜內政部消防署《救護安全手冊》（${ed}）與參考教科書對應`, 52, 526, 500);

      // 右側深墨底面板（五維正五邊形雷達圖＋獨立壓力警戒條）
      drawRoundRect(ctx, 574, 48, 354, 484, 12);
      ctx.fillStyle = "#1c1916";
      ctx.fill();
      ctx.strokeStyle = "#9b8157";
      ctx.lineWidth = 2;
      ctx.stroke();

      // 右上角朱紅小方印
      ctx.fillStyle = "#b22a24";
      ctx.fillRect(850, 60, 64, 64);
      ctx.strokeStyle = "#f6efe2";
      ctx.lineWidth = 2;
      ctx.strokeRect(855, 65, 54, 54);
      ctx.fillStyle = "#f6efe2";
      ctx.font = "bold 20px serif";
      ctx.textAlign = "center";
      ctx.fillText("活著", 882, 88);
      ctx.fillText("返隊", 882, 114);

      ctx.textAlign = "left";
      ctx.fillStyle = "#f2cf7e";
      ctx.font = "bold 16px serif";
      ctx.fillText("五維能力雷達圖", 594, 82);
      ctx.fillStyle = "#b5aba0";
      ctx.font = "12px sans-serif";
      ctx.fillText("越往外撐開代表表現越穩健", 594, 102);

      // 繪製正五邊形雷達圖
      const rcx = 751;
      const rcy = 272;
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
        ctx.strokeStyle = lv === 100 ? "#bfa474" : "rgba(217,198,165,0.24)";
        ctx.lineWidth = lv === 100 ? 1.6 : 1;
        ctx.stroke();
      });

      axes.forEach((_, i) => {
        const [x, y] = polar(i, 100);
        ctx.beginPath();
        ctx.moveTo(rcx, rcy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = "rgba(217,198,165,0.24)";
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
      ctx.lineWidth = 2.5;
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
        { x: 751, y: 152 },
        { x: 874, y: 236 },
        { x: 832, y: 364 },
        { x: 670, y: 364 },
        { x: 628, y: 236 }
      ];
      axes.forEach((a, i) => {
        const pos = cPos[i];
        if (!pos) return;
        const g = getScoreGrade(a.value);
        drawRoundRect(ctx, pos.x - 27, pos.y - 13, 20, 18, 4);
        ctx.fillStyle = g.bg;
        ctx.fill();
        ctx.strokeStyle = g.stroke;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#18130e";
        ctx.font = "bold 12px Georgia, serif";
        ctx.fillText(g.letter, pos.x - 17, pos.y);

        ctx.textAlign = "left";
        ctx.fillStyle = a.value < 50 ? "#ff9e96" : "#fff8e8";
        ctx.font = "bold 12.5px sans-serif";
        ctx.fillText(String(a.value), pos.x - 2, pos.y);

        ctx.textAlign = "center";
        ctx.fillStyle = "#efe4ce";
        ctx.font = "bold 12.5px sans-serif";
        ctx.fillText(a.label, pos.x, pos.y + 18);
      });

      // 右下方：獨立「壓力負荷」三段變色警示條
      const sm = p.stressMeta || getStressMeta(p.stressVal);
      const sLbl = statLabels.stress || "壓力負荷";
      const cLbl = statLabels.calm || "冷靜抗壓";
      drawRoundRect(ctx, 594, 424, 314, 88, 8);
      ctx.fillStyle = sm.tier === "high" ? "rgba(158, 36, 30, 0.32)" : "rgba(255, 255, 255, 0.05)";
      ctx.fill();
      ctx.strokeStyle = sm.color;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#f4ede0";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(`${sLbl}（${sm.fullTag}）`, 608, 449);

      ctx.textAlign = "right";
      ctx.fillStyle = sm.color;
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(`${p.stressVal} / 100`, 894, 449);

      drawRoundRect(ctx, 608, 462, 286, 12, 6);
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.fill();
      const fillW = Math.max(8, Math.round((286 * p.stressVal) / 100));
      drawRoundRect(ctx, 608, 462, fillW, 12, 6);
      ctx.fillStyle = sm.color;
      ctx.fill();

      ctx.textAlign = "left";
      ctx.fillStyle = "#bdb3a4";
      ctx.font = "11.5px sans-serif";
      ctx.fillText(`※ 越低越穩（上方「${cLbl}」＝ 100 − ${sLbl}）`, 608, 497);

      return canvas.toDataURL("image/png");
    }

    try {
      return renderCardToDataUrl(true);
    } catch (_) {
      return renderCardToDataUrl(false);
    }
  }

  function downloadResultCard(opts) {
    const dataUrl = buildResultCardDataUrl(opts);
    const cfg = (opts && opts.cfg) || window.GAME_CONFIG || {};
    const p = (opts && opts.payload) || {};
    const a = document.createElement("a");
    a.download = `${cfg.appTitle || "活著返隊"}_結算卡_${p.playerName || "學員"}.png`;
    a.href = dataUrl;
    a.click();
    return dataUrl;
  }

  window.SUMMARY_CARD = {
    getStressMeta: getStressMeta,
    getScoreGrade: getScoreGrade,
    renderSummaryRadarSvg: renderSummaryRadarSvg,
    drawRoundRect: drawRoundRect,
    wrapCanvasLines: wrapCanvasLines,
    buildResultCardDataUrl: buildResultCardDataUrl,
    downloadResultCard: downloadResultCard
  };
})();
