/**
 * 活著返隊｜All Buddies Come Back Home! — 互動式 SVG 俯視戰術平面圖元件（跨卷共用引擎）
 * =========================================================================
 * - 支援三卷專屬地圖：
 *   1. `apt4f`（第一卷・深夜四樓）：四樓玄關與客廳＋進門前 2 處找碴＋EMT 圓形頭像標記
 *   2. `stair2f`（第二卷・深夜階梯）：二樓 85cm 轉角窄梯＋頭腳端隊員圓形頭像標記
 *   3. `road2lane`（第三卷・雨夜路口）：平面雙線道＋慢車道＋可複用台灣 119 俯視救護車 SVG＋進場前 2 處找碴
 * - 內建共用元件：
 *   - `renderAvatarToken(...)`：圓形 EMT／隊員大頭頭像標記（可於所有卷次複用）
 *   - `renderAmbulanceTopDown(...)`：俯視台灣 119 救護車（紅黃斜紋反光條＋紅藍爆閃燈＋斜停角度，可供未來所有道路卷宗複用）
 * - 每局選項隨機洗牌由引擎傳入 `spotLabels`（確保圖上 A/B/C 與選項 100% 同步）。
 */
window.TACTICAL_MAPS = {
  /**
   * 共用元件：圓形人物／EMT 大頭頭像標記（附 fallback 文字、描邊環與下方名牌）
   */
  renderAvatarToken: function (uid, idSuffix, imgPath, cx, cy, r, ringColor, bgColor, fallbackChar, labelText, labelBg, labelBorder, labelColor, labelW) {
    const clipId = `av-clip-${uid}-${idSuffix}`;
    const w = labelW || 92;
    const labelHtml = labelText
      ? `<rect x="${cx - w / 2}" y="${cy + r + 4}" width="${w}" height="23" rx="5" fill="${labelBg || "#141820"}" fill-opacity="0.94" stroke="${labelBorder || ringColor}" stroke-width="1.2"/>
         <text x="${cx}" y="${cy + r + 20}" text-anchor="middle" class="tac-micro-label" fill="${labelColor || "#f3ede0"}">${labelText}</text>`
      : "";
    return `
      <g class="tac-avatar-token" data-avatar-key="${idSuffix}">
        <defs>
          <clipPath id="${clipId}">
            <circle cx="${cx}" cy="${cy}" r="${r - 2}"/>
          </clipPath>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bgColor || "#1c2430"}" stroke="${ringColor || "#85b6ff"}" stroke-width="2.8"/>
        <text x="${cx}" y="${cy + 6}" text-anchor="middle" class="tac-unit-text">${fallbackChar || "員"}</text>
        <image href="${imgPath}" x="${cx - r + 2}" y="${cy - r + 2}" width="${(r - 2) * 2}" height="${(r - 2) * 2}" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMin slice"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${ringColor || "#85b6ff"}" stroke-width="2.6"/>
        ${labelHtml}
      </g>`;
  },

  /**
   * 共用元件：可點擊 A/B/C 站位圓點（選中預覽時自動顯示玩家 EMT 圓形頭像＋角標 A/B/C）
   */
  renderSpotMarker: function (uid, sp, lbl, active, ariaPrefix, usePlayerAvatar) {
    const clipId = `spot-av-${uid}-${sp.geomId}`;
    if (active && usePlayerAvatar) {
      return `
        <g class="tac-spot is-active" data-geom-id="${sp.geomId}" data-spot-label="${lbl}" role="button" tabindex="0" aria-label="${ariaPrefix} ${lbl}">
          <defs>
            <clipPath id="${clipId}">
              <circle cx="${sp.x}" cy="${sp.y}" r="20"/>
            </clipPath>
          </defs>
          <circle cx="${sp.x}" cy="${sp.y}" r="30" class="tac-spot-ring" />
          <circle cx="${sp.x}" cy="${sp.y}" r="22" fill="#251d17" stroke="#f5d27a" stroke-width="2.6" />
          <image href="assets/characters/player_avatar.png" x="${sp.x - 20}" y="${sp.y - 20}" width="40" height="40" clip-path="url(#${clipId})" preserveAspectRatio="xMidYMin slice"/>
          <circle cx="${sp.x}" cy="${sp.y}" r="21" fill="none" stroke="#f5d27a" stroke-width="2.4" />
          <circle cx="${sp.x + 17}" cy="${sp.y - 17}" r="11" fill="#b82c25" stroke="#fff3d1" stroke-width="1.8" />
          <text x="${sp.x + 17}" y="${sp.y - 13}" text-anchor="middle" class="tac-spot-pip">${lbl}</text>
        </g>`;
    }
    return `
      <g class="tac-spot ${active ? "is-active" : ""}" data-geom-id="${sp.geomId}" data-spot-label="${lbl}" role="button" tabindex="0" aria-label="${ariaPrefix} ${lbl}">
        <circle cx="${sp.x}" cy="${sp.y}" r="${active ? 29 : 24}" class="tac-spot-ring" />
        <circle cx="${sp.x}" cy="${sp.y}" r="19" class="tac-spot-core" />
        <text x="${sp.x}" y="${sp.y + 6}" text-anchor="middle" class="tac-spot-label">${lbl}</text>
      </g>`;
  },

  /**
   * 共用元件：台灣 119 救護車俯視圖示（車頭朝右 +X，車尾在左 -X；angleDeg 負值代表車頭向左／上方斜停 Block Left）
   * 可重複應用於本卷與未來所有道路救護安全情境。
   */
  renderAmbulanceTopDown: function (cx, cy, angleDeg, opts) {
    const o = opts || {};
    const scale = o.scale || 1;
    const isGhost = Boolean(o.isGhost);
    const badge = o.badge || "";
    const opacity = isGhost ? 0.58 : 0.98;
    const strokeCol = o.highlightColor || "#f5d27a";
    return `
      <g class="tac-ambulance-icon" transform="translate(${cx}, ${cy}) rotate(${angleDeg || 0}) scale(${scale})" opacity="${opacity}">
        <!-- 車底微陰影 -->
        <rect x="-46" y="-20" width="94" height="44" rx="9" fill="#060708" opacity="0.52"/>
        <!-- 白色救護車車身 -->
        <rect x="-46" y="-21" width="92" height="42" rx="8" fill="#f3f6f8" stroke="${strokeCol}" stroke-width="${isGhost ? 1.8 : 2.5}"/>
        <!-- 車側紅黃交錯反光條（強化夜間引導辨識） -->
        <rect x="-42" y="-20" width="60" height="4.5" fill="#d62828"/>
        <rect x="-32" y="-20" width="12" height="4.5" fill="#f7c948"/>
        <rect x="-8" y="-20" width="12" height="4.5" fill="#f7c948"/>
        <rect x="-42" y="15.5" width="60" height="4.5" fill="#d62828"/>
        <rect x="-32" y="15.5" width="12" height="4.5" fill="#f7c948"/>
        <rect x="-8" y="15.5" width="12" height="4.5" fill="#f7c948"/>
        <!-- 車頭前擋風玻璃與引擎蓋（右側 +X 為車頭方向） -->
        <path d="M22 -16 L34 -13 L34 13 L22 16 Z" fill="#1d2d3a" stroke="#53728a" stroke-width="1"/>
        <line x1="44" y1="-13" x2="46" y2="-8" stroke="#fff3b0" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="44" y1="13" x2="46" y2="8" stroke="#fff3b0" stroke-width="2.4" stroke-linecap="round"/>
        <!-- 車頂紅藍爆閃警示燈排 -->
        <rect x="11" y="-14" width="6" height="12" rx="2" fill="#e63946"/>
        <rect x="11" y="2" width="6" height="12" rx="2" fill="#3a86ff"/>
        <!-- 車頂 119 紅十字辨識標 -->
        <rect x="-24" y="-9" width="24" height="18" rx="3" fill="#ffffff" stroke="#d5dde4" stroke-width="1"/>
        <rect x="-15" y="-6.5" width="6" height="13" rx="1" fill="#c92a2a"/>
        <rect x="-18.5" y="-3" width="13" height="6" rx="1" fill="#c92a2a"/>
        <!-- 後廂尾門線（左側 -X） -->
        <line x1="-45" y1="-12" x2="-45" y2="12" stroke="#99a8b4" stroke-width="2" stroke-dasharray="4 2"/>
        ${
          badge
            ? `<g transform="rotate(${-(angleDeg || 0)})">
                 <circle cx="0" cy="-31" r="12" fill="#b82c25" stroke="#fff3d1" stroke-width="1.8"/>
                 <text x="0" y="-26.5" text-anchor="middle" class="tac-spot-pip">${badge}</text>
               </g>`
            : ""
        }
      </g>`;
  },

  /**
   * 綁定戰術圖標準事件（站位、放大窗、找碴熱點、8 秒計時切換）
   */
  bindCommonEvents: function (el, onSelectGeom, opts, hz) {
    el.querySelectorAll(".tac-spot").forEach((node) => {
      const handler = (e) => {
        if (e) e.stopPropagation();
        const gid = node.getAttribute("data-geom-id");
        if (typeof onSelectGeom === "function") onSelectGeom(gid);
      };
      node.addEventListener("click", handler);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler(e);
        }
      });
    });

    const zoomBtn = el.querySelector(".tactical-zoom-btn");
    if (zoomBtn && opts && typeof opts.onZoom === "function") {
      zoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        opts.onZoom();
      });
    }

    if (hz) {
      el.querySelectorAll(".tac-hazard").forEach((hNode) => {
        const onTap = (e) => {
          if (e) e.stopPropagation();
          const hid = hNode.getAttribute("data-hazard-id");
          if (typeof hz.onClickHazard === "function") hz.onClickHazard(hid);
        };
        hNode.addEventListener("click", onTap);
        hNode.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onTap(e);
          }
        });
      });

      const modeBtn = el.querySelector("[data-hazard-mode-toggle]");
      if (modeBtn && typeof hz.onToggleTimer === "function") {
        modeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          hz.onToggleTimer();
        });
      }
    }
  },

  render: function (mapId, tier, selectedGeomId, spotLabels, onSelectGeom, options) {
    if (mapId === "stair2f") {
      return this.renderStair2F(tier, selectedGeomId, spotLabels, onSelectGeom, options);
    }
    if (mapId === "road2lane") {
      return this.renderRoad2Lane(tier, selectedGeomId, spotLabels, onSelectGeom, options);
    }
    if (mapId === "apt_co_balcony") {
      return this.renderAptCoBalcony(tier, selectedGeomId, spotLabels, onSelectGeom, options);
    }
    return this.renderApt4F(tier, selectedGeomId, spotLabels, onSelectGeom, options);
  },

  /**
   * 第一卷《深夜四樓》節點 4：四樓玄關與客廳戰術俯視圖
   * （含進門前 2 處隱藏風險找碴、常駐隊員頭像與選中站位 EMT 頭像預覽）
   */
  renderApt4F: function (tier, selectedGeomId, spotLabels, onSelectGeom, options) {
    const opts = options || {};
    const isZoomed = Boolean(opts.isZoomed);
    const uid = isZoomed ? "z" : "m";
    const isEmt = tier === "emt";
    const labels =
      spotLabels ||
      (isEmt
        ? { safe: "A", trapped: "B", crossfire: "C" }
        : { door_guard: "A", enter_room: "B", close_door: "C" });

    const spots = isEmt
      ? [
          { geomId: "safe", x: 222, y: 158 },
          { geomId: "trapped", x: 522, y: 354 },
          { geomId: "crossfire", x: 146, y: 254 }
        ]
      : [
          { geomId: "door_guard", x: 300, y: 68 },
          { geomId: "enter_room", x: 256, y: 274 },
          { geomId: "close_door", x: 368, y: 126 }
        ];

    const spotSvg = spots
      .map((sp) => this.renderSpotMarker(uid, sp, labels[sp.geomId] || "?", selectedGeomId === sp.geomId, "選擇站位", true))
      .join("");

    // 中性空間距離與視線幾何預覽（絕不劇透答案對錯）
    let previewOverlay = "";
    if (isEmt && selectedGeomId === "safe") {
      previewOverlay = `
        <line x1="222" y1="158" x2="342" y2="286" stroke="#d99b26" stroke-width="3" stroke-dasharray="7 5"/>
        <path d="M228 134 L292 78" stroke="#52b788" stroke-width="3.5" stroke-dasharray="7 5" marker-end="url(#arrowGreen-${uid})"/>
        <path d="M536 210 L342 286 L222 158" fill="none" stroke="#64b5f6" stroke-width="2.4" opacity="0.72"/>
        <rect x="52" y="186" width="206" height="28" rx="6" fill="#12100e" fill-opacity="0.93" stroke="#d99b26" stroke-width="1.4"/>
        <text x="155" y="205" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">距離約 2.5–3m（隔茶几）</text>
      `;
    } else if (isEmt && selectedGeomId === "trapped") {
      previewOverlay = `
        <line x1="522" y1="354" x2="342" y2="286" stroke="#d99b26" stroke-width="3" stroke-dasharray="6 4"/>
        <path d="M512 328 Q420 218 308 106" fill="none" stroke="#d99b26" stroke-width="2.6" stroke-dasharray="5 5" opacity="0.88"/>
        <rect x="378" y="376" width="218" height="28" rx="6" fill="#12100e" fill-opacity="0.93" stroke="#d99b26" stroke-width="1.4"/>
        <text x="487" y="395" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">距離近｜出口在斜對面後方</text>
      `;
    } else if (isEmt && selectedGeomId === "crossfire") {
      previewOverlay = `
        <line x1="146" y1="254" x2="536" y2="210" stroke="#d99b26" stroke-width="3" stroke-dasharray="8 5"/>
        <rect x="196" y="160" width="214" height="28" rx="6" fill="#12100e" fill-opacity="0.93" stroke="#d99b26" stroke-width="1.4"/>
        <text x="303" y="179" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">與高剛警員呈 180° 連線</text>
      `;
    } else if (!isEmt && selectedGeomId === "door_guard") {
      previewOverlay = `
        <path d="M214 68 Q304 14 394 68" fill="none" stroke="#52b788" stroke-width="3" stroke-dasharray="6 4"/>
        <line x1="304" y1="68" x2="342" y2="286" stroke="#d99b26" stroke-width="2.4" stroke-dasharray="6 5" opacity="0.78"/>
        <rect x="180" y="108" width="248" height="28" rx="6" fill="#12100e" fill-opacity="0.93" stroke="#52b788" stroke-width="1.4"/>
        <text x="304" y="127" text-anchor="middle" class="tac-preview-label" fill="#9be0bc">玄關門外｜兼顧梯廳與屋內動靜</text>
      `;
    } else if (!isEmt && selectedGeomId === "enter_room") {
      previewOverlay = `
        <line x1="256" y1="274" x2="342" y2="286" stroke="#d99b26" stroke-width="3" stroke-dasharray="6 4"/>
        <rect x="166" y="218" width="182" height="28" rx="6" fill="#12100e" fill-opacity="0.93" stroke="#d99b26" stroke-width="1.4"/>
        <text x="257" y="237" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">進入客廳茶几內側區域</text>
      `;
    } else if (!isEmt && selectedGeomId === "close_door") {
      previewOverlay = `
        <line x1="242" y1="98" x2="358" y2="98" stroke="#d99b26" stroke-width="7"/>
        <rect x="208" y="152" width="188" height="28" rx="6" fill="#12100e" fill-opacity="0.93" stroke="#d99b26" stroke-width="1.4"/>
        <text x="302" y="171" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">玄關老舊防盜門帶上</text>
      `;
    }

    const zoomBtnHtml = isZoomed
      ? ""
      : `<button type="button" class="tactical-zoom-btn" title="開啟全螢幕大圖檢視平面配置">
           <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <circle cx="11" cy="11" r="7"></circle>
             <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             <line x1="11" y1="8" x2="11" y2="14"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>
           </svg>
           <span>放大檢視</span>
         </button>`;

    const hz = opts.hazardScan || null;
    const foundIds = hz && Array.isArray(hz.foundIds) ? hz.foundIds : [];
    const hzDone = Boolean(hz && hz.completed);
    const hzExpired = Boolean(hz && hz.expired && !hzDone);
    const hzTimerOn = Boolean(hz && hz.timedMode);
    const hzRemain = hz && typeof hz.secondsLeft === "number" ? hz.secondsLeft : 8;

    let hazardBarHtml = "";
    let hazardHotspotsSvg = "";
    if (hz) {
      const bonusLbl = hz.controlLabel || "現場掌控";
      const statusText = hzDone
        ? `掃視完成（${foundIds.length}/${hz.requiredCount}）— ${bonusLbl} +${hz.controlBonus}！已預判茶几暗藏異物與房門死角`
        : hzExpired
          ? `時間到（找出 ${foundIds.length}/${hz.requiredCount}）— 仍可直接點選下方站位`
          : `進門前掃視：點圖找 ${hz.requiredCount} 個隱藏風險（已找 ${foundIds.length}/${hz.requiredCount}）`;

      const timerBtnHtml = hzDone
        ? ""
        : `<button type="button" class="hazard-mode-btn ${hzTimerOn ? "is-timed" : ""}" data-hazard-mode-toggle="1" title="切換課堂無倒數模式或限時 8 秒挑戰">
             ${hzTimerOn ? (hzExpired ? "重試 8 秒" : `限時 ${hzRemain}s`) : "限時 8 秒"}
           </button>`;

      hazardBarHtml = `
        <div class="hazard-scan-bar ${hzDone ? "is-complete" : hzExpired ? "is-expired" : ""}">
          <span class="hazard-scan-status">${statusText}</span>
          ${timerBtnHtml}
        </div>`;

      const h1Found = foundIds.includes("hz_table");
      const h2Found = foundIds.includes("hz_darkroom");
      hazardHotspotsSvg = `
        <g class="tac-hazard ${h1Found ? "is-found" : ""}" data-hazard-id="hz_table" role="button" tabindex="0" aria-label="檢視茶几反光異物">
          <circle cx="398" cy="218" r="24" class="tac-hazard-hit" />
          <path d="M389 222 L405 210 L408 214 L392 226 Z" fill="${h1Found ? "#7ee2b8" : "#ffe08a"}" stroke="#1a140e" stroke-width="1"/>
          <circle cx="398" cy="218" r="${h1Found ? 18 : 13}" class="tac-hazard-ring" />
          ${h1Found ? `<rect x="336" y="168" width="124" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="398" y="183" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 茶几反光利器</text>` : ""}
        </g>
        <g class="tac-hazard ${h2Found ? "is-found" : ""}" data-hazard-id="hz_darkroom" role="button" tabindex="0" aria-label="檢視左下昏暗房門死角">
          <circle cx="133" cy="304" r="26" class="tac-hazard-hit" />
          <line x1="106" y1="298" x2="156" y2="298" stroke="${h2Found ? "#5cd69d" : "#f58c84"}" stroke-width="4" stroke-dasharray="4 3"/>
          <circle cx="133" cy="304" r="${h2Found ? 17 : 13}" class="tac-hazard-ring" />
          ${h2Found ? `<rect x="58" y="318" width="150" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="133" y="333" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 未關妥房門死角</text>` : ""}
        </g>`;
    }

    const policeAvatar = this.renderAvatarToken(
      uid, "police", "assets/characters/police_tense.png",
      536, 210, 23, "#85b6ff", "#203b66", "警",
      "高剛警員", "#121824", "#649eff", "#b8d4ff", 92
    );
    const seniorAvatar = !isEmt
      ? this.renderAvatarToken(
          uid, "senior", "assets/characters/senior_calm.png",
          150, 168, 22, "#75d4a8", "#1e4a3b", "顧",
          "老顧（警消主手）", "#111d18", "#52b788", "#a2ebd0", 142
        )
      : "";

    const html = `
    <div class="tactical-card ${isZoomed ? "is-zoomed" : ""}" aria-label="四樓客廳俯視戰術圖">
      <div class="tactical-header">
        <span class="tactical-title">【戰術俯視圖】四樓玄關與客廳</span>
        <div class="tactical-header-right">
          <span class="tactical-legend">
            <span class="lg-item"><i class="lg-dot lg-exit"></i>撤離出口</span>
            <span class="lg-item"><i class="lg-dot lg-police"></i>高剛警員</span>
            <span class="lg-item"><i class="lg-dot lg-patient"></i>四樓住戶</span>
            <span class="lg-item"><i class="lg-dot lg-hazard"></i>碎玻璃／死角</span>
          </span>
          ${zoomBtnHtml}
        </div>
      </div>
      ${hazardBarHtml}

      <svg class="tactical-svg" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowGreen-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52b788"/>
          </marker>
          <pattern id="gridInk-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#c8beaa" stroke-width="0.6" opacity="0.16"/>
          </pattern>
        </defs>

        <rect width="640" height="420" rx="10" fill="#171513"/>
        <rect width="640" height="420" rx="10" fill="url(#gridInk-${uid})"/>

        <rect x="150" y="10" width="292" height="82" rx="6" fill="#1c2c24" stroke="#52b788" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="296" y="36" text-anchor="middle" class="tac-zone-text" fill="#98f0c0">樓梯間退路（往 3F 出口）</text>

        <rect x="458" y="12" width="146" height="76" rx="5" fill="#2e2520" stroke="#8a7360" stroke-width="2"/>
        <text x="531" y="56" text-anchor="middle" class="tac-furn-text">鞋櫃與雜物</text>

        <!-- 客廳地板（獨立矩形，無斜線）與開放外牆（嚴禁閉合 Z） -->
        <rect x="36" y="98" width="568" height="308" fill="#221f1c" stroke="none"/>
        <path d="M242 98 L36 98 L36 406 L604 406 L604 98 L358 98" fill="none" stroke="#c4b59b" stroke-width="5" stroke-linejoin="round" stroke-linecap="square"/>

        <path d="M242 98 A 116 116 0 0 0 404 148" fill="none" stroke="#d99b26" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.28"/>
        <line x1="358" y1="98" x2="404" y2="148" stroke="#e0a635" stroke-width="5.5" stroke-linecap="round"/>
        <rect x="412" y="106" width="136" height="25" rx="5" fill="#141916" fill-opacity="0.92" stroke="#52b788" stroke-width="1.2"/>
        <text x="480" y="123" text-anchor="middle" class="tac-micro-label" fill="#9be0bc">玄關鐵門（敞開）</text>

        <rect x="48" y="298" width="170" height="98" rx="5" fill="#2e1c1c" stroke="#ad4d47" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="133" y="360" text-anchor="middle" class="tac-furn-text" fill="#f5b3ad">廚房／臥室</text>
        <text x="133" y="383" text-anchor="middle" class="tac-micro-label" fill="#e59790">昏暗死角（疑有利器）</text>

        <rect x="236" y="344" width="212" height="52" rx="8" fill="#38322d" stroke="#7d7164" stroke-width="2"/>
        <text x="342" y="376" text-anchor="middle" class="tac-furn-text">深色沙發</text>

        <rect x="246" y="196" width="180" height="48" rx="5" fill="#4f3c2d" stroke="#997c60" stroke-width="2"/>
        <text x="314" y="226" text-anchor="middle" class="tac-furn-text">實木茶几</text>
        <circle cx="452" cy="246" r="18" fill="#c93b33" opacity="0.26" stroke="#e5736a" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="416" y="268" width="72" height="24" rx="5" fill="#241313" fill-opacity="0.92" stroke="#c95b54" stroke-width="1.1"/>
        <text x="452" y="285" text-anchor="middle" class="tac-micro-label" fill="#ffb8b2">碎玻璃</text>

        <circle cx="342" cy="286" r="94" fill="#c93b33" fill-opacity="0.06" stroke="#d99b26" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.52"/>

        ${policeAvatar}
        ${seniorAvatar}

        <g transform="translate(342, 286)">
          <circle r="23" fill="#702b26" stroke="#f58c84" stroke-width="3"/>
          <text y="7" text-anchor="middle" class="tac-unit-text">住</text>
          <rect x="-46" y="26" width="92" height="24" rx="5" fill="#241312" fill-opacity="0.94" stroke="#e5736a" stroke-width="1.2"/>
          <text y="43" text-anchor="middle" class="tac-micro-label" fill="#ffc2bc">四樓住戶</text>
        </g>

        ${previewOverlay}
        ${hazardHotspotsSvg}
        ${spotSvg}
      </svg>

      <div class="tactical-tip">點選圖上 <strong>A／B／C</strong> 可預覽 EMT 站位頭像與相對位置${isZoomed ? "；關閉放大窗後點選對應選項即可執行" : "，或點右上角「放大檢視」看全尺寸大圖"}。</div>
    </div>`;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const el = wrapper.firstElementChild;
    this.bindCommonEvents(el, onSelectGeom, opts, hz);
    return el;
  },

  /**
   * 第二卷《深夜階梯》節點 4：二樓 90° 轉角窄梯搬運隊形戰術圖
   * （已升級隊員圓形頭像 ICON 與選中站位 EMT 頭像預覽）
   */
  renderStair2F: function (tier, selectedGeomId, spotLabels, onSelectGeom, options) {
    const opts = options || {};
    const isZoomed = Boolean(opts.isZoomed);
    const uid = isZoomed ? "sz" : "sm";
    const isEmt = tier === "emt";
    const labels =
      spotLabels ||
      (isEmt
        ? { head_lead: "A", foot_lead: "B", side_squeeze: "C" }
        : { spotter_front: "A", side_grab: "B", call_cadence: "C" });

    const spots = isEmt
      ? [
          { geomId: "head_lead", x: 248, y: 98 },
          { geomId: "foot_lead", x: 404, y: 98 },
          { geomId: "side_squeeze", x: 326, y: 176 }
        ]
      : [
          { geomId: "spotter_front", x: 528, y: 248 },
          { geomId: "side_grab", x: 326, y: 176 },
          { geomId: "call_cadence", x: 528, y: 118 }
        ];

    const spotSvg = spots
      .map((sp) => this.renderSpotMarker(uid, sp, labels[sp.geomId] || "?", selectedGeomId === sp.geomId, "選擇隊形", true))
      .join("");

    let previewOverlay = "";
    if (isEmt && selectedGeomId === "head_lead") {
      previewOverlay = `
        <path d="M270 98 L478 98 Q528 98 528 152 L528 334" fill="none" stroke="#52b788" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#arrowGreen-${uid})"/>
        <rect x="44" y="216" width="268" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.4"/>
        <text x="178" y="236" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">頭端（上方）控主把並統一發口令</text>
      `;
    } else if (isEmt && selectedGeomId === "foot_lead") {
      previewOverlay = `
        <path d="M404 124 L478 124 Q514 124 514 166 L514 334" fill="none" stroke="#d99b26" stroke-width="3" stroke-dasharray="6 4"/>
        <rect x="44" y="216" width="276" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.4"/>
        <text x="182" y="236" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">腳端（下方）朝前控下把並喊節奏</text>
      `;
    } else if (isEmt && selectedGeomId === "side_squeeze") {
      previewOverlay = `
        <line x1="296" y1="68" x2="356" y2="146" stroke="#d99b26" stroke-width="3" stroke-dasharray="5 4"/>
        <rect x="44" y="216" width="276" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.4"/>
        <text x="182" y="236" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">兩人貼近窄梯左右兩側橫轉過彎</text>
      `;
    } else if (!isEmt && selectedGeomId === "spotter_front") {
      previewOverlay = `
        <path d="M528 220 L528 150" fill="none" stroke="#52b788" stroke-width="3" stroke-dasharray="6 4"/>
        <path d="M528 276 L528 344" fill="none" stroke="#52b788" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#arrowGreen-${uid})"/>
        <rect x="44" y="216" width="286" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#52b788" stroke-width="1.4"/>
        <text x="187" y="236" text-anchor="middle" class="tac-preview-label" fill="#9be0bc">前方階梯守望｜標示油漬並淨空 1F</text>
      `;
    } else if (!isEmt && selectedGeomId === "side_grab") {
      previewOverlay = `
        <line x1="326" y1="152" x2="326" y2="112" stroke="#d99b26" stroke-width="3" stroke-dasharray="5 4"/>
        <rect x="44" y="216" width="276" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.4"/>
        <text x="182" y="236" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">貼近 85cm 階梯側面伸手分攤重量</text>
      `;
    } else if (!isEmt && selectedGeomId === "call_cadence") {
      previewOverlay = `
        <circle cx="528" cy="118" r="42" fill="none" stroke="#d99b26" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="44" y="216" width="276" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.4"/>
        <text x="182" y="236" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">站轉角喊一二三帶動兩端步伐</text>
      `;
    }

    const zoomBtnHtml = isZoomed
      ? ""
      : `<button type="button" class="tactical-zoom-btn" title="開啟全螢幕大圖檢視窄梯隊形">
           <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <circle cx="11" cy="11" r="7"></circle>
             <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             <line x1="11" y1="8" x2="11" y2="14"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>
           </svg>
           <span>放大檢視</span>
         </button>`;

    const stairSquadAvatars = !isEmt
      ? this.renderAvatarToken(uid, "senior", "assets/characters/senior_calm.png", 238, 98, 20, "#75d4a8", "#1e4a3b", "顧", "", "", "", "", 0) +
        this.renderAvatarToken(uid, "partner", "assets/characters/partner_eager.png", 414, 98, 20, "#85b6ff", "#203b66", "衝", "", "", "", "", 0)
      : "";

    const html = `
    <div class="tactical-card ${isZoomed ? "is-zoomed" : ""}" aria-label="二樓轉角窄梯俯視戰術圖">
      <div class="tactical-header">
        <span class="tactical-title">【搬運戰術圖】二樓 85cm 轉角窄梯</span>
        <div class="tactical-header-right">
          <span class="tactical-legend">
            <span class="lg-item"><i class="lg-dot lg-exit"></i>1F 擔架出口</span>
            <span class="lg-item"><i class="lg-dot lg-patient"></i>95kg 搬運椅</span>
            <span class="lg-item"><i class="lg-dot lg-hazard"></i>90° 微濕轉角</span>
          </span>
          ${zoomBtnHtml}
        </div>
      </div>

      <svg class="tactical-svg" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowGreen-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52b788"/>
          </marker>
          <pattern id="gridStair-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#c8beaa" stroke-width="0.6" opacity="0.16"/>
          </pattern>
        </defs>

        <rect width="640" height="420" rx="10" fill="#171513"/>
        <rect width="640" height="420" rx="10" fill="url(#gridStair-${uid})"/>

        <rect x="24" y="24" width="136" height="156" rx="8" fill="#26211c" stroke="#9d8b70" stroke-width="2"/>
        <text x="92" y="88" text-anchor="middle" class="tac-zone-text" fill="#f4e6c8">2F 餐廳包廂</text>
        <text x="92" y="116" text-anchor="middle" class="tac-micro-label" fill="#c9baa0">起點（高處）</text>

        <rect x="160" y="40" width="296" height="122" fill="#2b2622" stroke="#c4b59b" stroke-width="3"/>
        <g stroke="#7c7061" stroke-width="2" opacity="0.82">
          <line x1="196" y1="42" x2="196" y2="160"/>
          <line x1="232" y1="42" x2="232" y2="160"/>
          <line x1="268" y1="42" x2="268" y2="160"/>
          <line x1="304" y1="42" x2="304" y2="160"/>
          <line x1="340" y1="42" x2="340" y2="160"/>
          <line x1="376" y1="42" x2="376" y2="160"/>
          <line x1="412" y1="42" x2="412" y2="160"/>
        </g>
        <text x="308" y="30" text-anchor="middle" class="tac-micro-label" fill="#e6d6b8">梯寬僅 85cm（下樓方向 →）</text>

        <rect x="456" y="40" width="146" height="140" fill="#332220" stroke="#e5736a" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="529" y="64" text-anchor="middle" class="tac-micro-label" fill="#ffb8b2">90° 轉角平台（微濕）</text>

        <rect x="464" y="180" width="130" height="148" fill="#2b2622" stroke="#c4b59b" stroke-width="3"/>
        <g stroke="#7c7061" stroke-width="2" opacity="0.82">
          <line x1="466" y1="204" x2="592" y2="204"/>
          <line x1="466" y1="230" x2="592" y2="230"/>
          <line x1="466" y1="256" x2="592" y2="256"/>
          <line x1="466" y1="282" x2="592" y2="282"/>
          <line x1="466" y1="308" x2="592" y2="308"/>
        </g>

        <rect x="386" y="330" width="228" height="72" rx="6" fill="#1c2c24" stroke="#52b788" stroke-width="2.2" stroke-dasharray="6 4"/>
        <text x="500" y="362" text-anchor="middle" class="tac-zone-text" fill="#98f0c0">1F 出口與主擔架動線</text>
        <text x="500" y="388" text-anchor="middle" class="tac-micro-label" fill="#bcefd4">救護車停放待命區</text>

        <rect x="292" y="68" width="68" height="60" rx="8" fill="#6b2b26" stroke="#f59a92" stroke-width="2.8"/>
        <text x="326" y="95" text-anchor="middle" class="tac-unit-text">椅</text>
        <text x="326" y="117" text-anchor="middle" class="tac-micro-label" fill="#ffe1dd">95kg</text>

        ${stairSquadAvatars}

        <rect x="24" y="266" width="336" height="136" rx="8" fill="#1e1b18" stroke="rgba(217,198,165,0.34)" stroke-width="1.5"/>
        <text x="40" y="294" class="tac-zone-text" fill="#f2cf7e">現場關鍵條件提醒</text>
        <text x="40" y="322" class="tac-micro-label" fill="#e6ddd0">• 病人約 95 公斤、嗜睡意識改變，坐搬運椅朝下移動</text>
        <text x="40" y="348" class="tac-micro-label" fill="#e6ddd0">• 樓梯實測僅寬 85 公分，無法雙人左右並肩同行</text>
        <text x="40" y="374" class="tac-micro-label" fill="#f5b3ad">• 90° 轉角地板有茶水微濕，一樓店內仍有圍觀客</text>

        ${previewOverlay}
        ${spotSvg}
      </svg>

      <div class="tactical-tip">點選圖上 <strong>A／B／C</strong> 可預覽 EMT 頭像站位與搬運方向${isZoomed ? "；關閉放大窗後點選對應選項即可執行" : "，或點右上角「放大檢視」看全尺寸大圖"}。</div>
    </div>`;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const el = wrapper.firstElementChild;
    this.bindCommonEvents(el, onSelectGeom, opts, null);
    return el;
  },

  /**
   * 第三卷《雨夜路口：車道上的紅藍燈》節點 4：平面雙線道車禍戰術俯視圖
   * - 車流方向由左（上游）往右（下游）；上方內側快車道、中央外側車道、下方慢車道與人行道
   * - 警消線：點擊 A/B/C 直接於車道上擺放「台灣 119 救護車俯視圖示」（向左斜停 Block Left vs 直停斷腿區 vs 下游停放）
   * - 協勤線：救護車已斜停上游，點擊 A/B/C 預覽後方警戒哨 EMT 頭像站位（人行道外側安全側 vs 兩車斷腿區 vs 快車道中央）
   * - 內建 2 處進場前找碴熱點（`hz_oil` 五彩油膜反光、`hz_crushzone` 兩車間斷腿區）
   */
  renderRoad2Lane: function (tier, selectedGeomId, spotLabels, onSelectGeom, options) {
    const opts = options || {};
    const isZoomed = Boolean(opts.isZoomed);
    const uid = isZoomed ? "rz" : "rm";
    const isEmt = tier === "emt";
    const labels =
      spotLabels ||
      (isEmt
        ? { fend_left: "A", close_straight: "B", downstream_park: "C" }
        : { sidewalk_watch: "A", crush_zone_help: "B", lane_wave: "C" });

    const spots = isEmt
      ? [
          { geomId: "fend_left", x: 238, y: 226 },
          { geomId: "close_straight", x: 356, y: 256 },
          { geomId: "downstream_park", x: 554, y: 256 }
        ]
      : [
          { geomId: "sidewalk_watch", x: 122, y: 360 },
          { geomId: "crush_zone_help", x: 354, y: 254 },
          { geomId: "lane_wave", x: 146, y: 158 }
        ];

    // 警消線：選中點位時直接把整台俯視救護車擺上對應角度與位置；未選中顯示 A/B/C 圓點（並於選中點附上角標）
    const spotSvg = spots
      .map((sp) => {
        const active = selectedGeomId === sp.geomId;
        const lbl = labels[sp.geomId] || "?";
        if (isEmt && active) {
          const angleMap = { fend_left: -28, close_straight: 0, downstream_park: 0 };
          return `
            <g class="tac-spot is-active" data-geom-id="${sp.geomId}" data-spot-label="${lbl}" role="button" tabindex="0" aria-label="選擇停放 ${lbl}">
              ${this.renderAmbulanceTopDown(sp.x, sp.y, angleMap[sp.geomId] || 0, {
                scale: 1.0,
                badge: lbl,
                highlightColor: "#f7dc94"
              })}
            </g>`;
        }
        return this.renderSpotMarker(uid, sp, lbl, active, isEmt ? "選擇停放" : "選擇警戒位", !isEmt);
      })
      .join("");

    // 中性幾何預覽線（不劇透答案對錯）
    let previewOverlay = "";
    if (isEmt && selectedGeomId === "fend_left") {
      previewOverlay = `
        <path d="M98 228 Q170 218 228 158 L412 158" fill="none" stroke="#52b788" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#arrowGreen-${uid})"/>
        <line x1="288" y1="256" x2="404" y2="256" stroke="#f5d27a" stroke-width="2.4" stroke-dasharray="5 4"/>
        <rect x="262" y="130" width="218" height="26" rx="5" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="371" y="148" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">上游向左斜停 28°｜預留 ≥10m 緩衝</text>
      `;
    } else if (isEmt && selectedGeomId === "close_straight") {
      previewOverlay = `
        <rect x="394" y="232" width="24" height="46" rx="4" fill="#c93b33" fill-opacity="0.32" stroke="#f58c84" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="220" y="130" width="224" height="26" rx="5" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="332" y="148" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">直向貼近事故車約 3m（車間窄縫）</text>
      `;
    } else if (isEmt && selectedGeomId === "downstream_park") {
      previewOverlay = `
        <path d="M96 256 L402 256" fill="none" stroke="#d99b26" stroke-width="3" stroke-dasharray="7 5"/>
        <rect x="242" y="130" width="224" height="26" rx="5" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="354" y="148" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">停於事故車下游｜上游無車體阻擋</text>
      `;
    } else if (!isEmt && selectedGeomId === "sidewalk_watch") {
      previewOverlay = `
        <path d="M122 332 L68 258" fill="none" stroke="#52b788" stroke-width="3" stroke-dasharray="6 4"/>
        <path d="M148 358 L200 358" fill="none" stroke="#52b788" stroke-width="2.6" stroke-dasharray="5 4"/>
        <rect x="190" y="344" width="248" height="26" rx="5" fill="#12100e" fill-opacity="0.94" stroke="#52b788" stroke-width="1.3"/>
        <text x="314" y="362" text-anchor="middle" class="tac-preview-label" fill="#9be0bc">人行道外側安全側｜全程面向來車</text>
      `;
    } else if (!isEmt && selectedGeomId === "crush_zone_help") {
      previewOverlay = `
        <rect x="318" y="230" width="76" height="48" rx="5" fill="#c93b33" fill-opacity="0.22" stroke="#f58c84" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="210" y="130" width="234" height="26" rx="5" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="327" y="148" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">站於救護車尾與事故機車之間空隙</text>
      `;
    } else if (!isEmt && selectedGeomId === "lane_wave") {
      previewOverlay = `
        <path d="M40 158 L120 158" fill="none" stroke="#d99b26" stroke-width="3.2" stroke-dasharray="6 4"/>
        <rect x="206" y="130" width="232" height="26" rx="5" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="322" y="148" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">立於內側行車線中直接揮棒攔車</text>
      `;
    }

    const zoomBtnHtml = isZoomed
      ? ""
      : `<button type="button" class="tactical-zoom-btn" title="開啟全螢幕大圖檢視平面車道配置">
           <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <circle cx="11" cy="11" r="7"></circle>
             <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             <line x1="11" y1="8" x2="11" y2="14"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>
           </svg>
           <span>放大檢視</span>
         </button>`;

    // 進場前找碴熱點（2 處：路面油膜反光、兩車間斷腿區）
    const hz = opts.hazardScan || null;
    const foundIds = hz && Array.isArray(hz.foundIds) ? hz.foundIds : [];
    const hzDone = Boolean(hz && hz.completed);
    const hzExpired = Boolean(hz && hz.expired && !hzDone);
    const hzTimerOn = Boolean(hz && hz.timedMode);
    const hzRemain = hz && typeof hz.secondsLeft === "number" ? hz.secondsLeft : 8;

    let hazardBarHtml = "";
    let hazardHotspotsSvg = "";
    if (hz) {
      const bonusLbl = hz.controlLabel || "路權控管";
      const statusText = hzDone
        ? `掃視完成（${foundIds.length}/${hz.requiredCount}）— ${bonusLbl} +${hz.controlBonus}！已鎖定路面油膜與兩車間斷腿區`
        : hzExpired
          ? `時間到（找出 ${foundIds.length}/${hz.requiredCount}）— 仍可直接點選下方配置`
          : `進場前掃視：點圖找 ${hz.requiredCount} 個隱藏風險（已找 ${foundIds.length}/${hz.requiredCount}）`;

      const timerBtnHtml = hzDone
        ? ""
        : `<button type="button" class="hazard-mode-btn ${hzTimerOn ? "is-timed" : ""}" data-hazard-mode-toggle="1" title="切換課堂無倒數模式或限時 8 秒挑戰">
             ${hzTimerOn ? (hzExpired ? "重試 8 秒" : `限時 ${hzRemain}s`) : "限時 8 秒"}
           </button>`;

      hazardBarHtml = `
        <div class="hazard-scan-bar ${hzDone ? "is-complete" : hzExpired ? "is-expired" : ""}">
          <span class="hazard-scan-status">${statusText}</span>
          ${timerBtnHtml}
        </div>`;

      const h1Found = foundIds.includes("hz_oil");
      const h2Found = foundIds.includes("hz_crushzone");
      hazardHotspotsSvg = `
        <g class="tac-hazard ${h1Found ? "is-found" : ""}" data-hazard-id="hz_oil" role="button" tabindex="0" aria-label="檢視機車旁五彩油膜反光">
          <circle cx="486" cy="288" r="24" class="tac-hazard-hit" />
          <ellipse cx="486" cy="288" rx="18" ry="9" fill="${h1Found ? "#5cd69d" : "#a87ffb"}" fill-opacity="0.45" stroke="${h1Found ? "#7ee2b8" : "#ffe08a"}" stroke-width="1.5"/>
          <circle cx="486" cy="288" r="${h1Found ? 18 : 13}" class="tac-hazard-ring" />
          ${h1Found ? `<rect x="424" y="308" width="128" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="488" y="323" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 路面油膜與煙源</text>` : ""}
        </g>
        <g class="tac-hazard ${h2Found ? "is-found" : ""}" data-hazard-id="hz_crushzone" role="button" tabindex="0" aria-label="檢視兩車間斷腿區盲角">
          <circle cx="388" cy="212" r="24" class="tac-hazard-hit" />
          <path d="M376 206 L400 218 M400 206 L376 218" stroke="${h2Found ? "#5cd69d" : "#f58c84"}" stroke-width="3" stroke-linecap="round"/>
          <circle cx="388" cy="212" r="${h2Found ? 17 : 13}" class="tac-hazard-ring" />
          ${h2Found ? `<rect x="316" y="168" width="144" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="388" y="183" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 兩車間斷腿區盲角</text>` : ""}
        </g>`;
    }

    // 協勤視角先固定顯示斜停救護車＋老顧與芝薇安全區頭像；警消視角顯示芝薇於外側安全側待命
    const fixedAmbSvg = !isEmt
      ? this.renderAmbulanceTopDown(238, 226, -28, { scale: 0.96, highlightColor: "#75d4a8" })
      : "";
    const nurseAvatar = this.renderAvatarToken(
      uid, "nurse", "assets/characters/c3_nurse_vest.png",
      470, 356, 19, "#f2c45a", "#3a2e1a", "薇",
      "林芝薇（背心）", "#1f1b13", "#d99b26", "#f7dc94", 108
    );
    const seniorOnRoad = !isEmt
      ? this.renderAvatarToken(
          uid, "seniorRoad", "assets/characters/senior_calm.png",
          568, 356, 19, "#75d4a8", "#1e4a3b", "顧",
          "老顧", "#111d18", "#52b788", "#a2ebd0", 60
        )
      : "";

    const html = `
    <div class="tactical-card ${isZoomed ? "is-zoomed" : ""}" aria-label="雨夜平面雙線道俯視戰術圖">
      <div class="tactical-header">
        <span class="tactical-title">【道路戰術圖】雨夜平面雙線道（速限 60）</span>
        <div class="tactical-header-right">
          <span class="tactical-legend">
            <span class="lg-item"><i class="lg-dot lg-exit"></i>外側人行道安全區</span>
            <span class="lg-item"><i class="lg-dot lg-police"></i>119 救護車</span>
            <span class="lg-item"><i class="lg-dot lg-patient"></i>事故機車／傷患</span>
            <span class="lg-item"><i class="lg-dot lg-hazard"></i>上游來車／油膜</span>
          </span>
          ${zoomBtnHtml}
        </div>
      </div>
      ${hazardBarHtml}

      <svg class="tactical-svg" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowGreen-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52b788"/>
          </marker>
          <marker id="arrowTraffic-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f58c84"/>
          </marker>
        </defs>

        <!-- 深色雨夜柏油路面底 -->
        <rect width="640" height="420" rx="10" fill="#17191d"/>

        <!-- 頂部：中央雙黃分向線與對向示意 -->
        <rect x="0" y="10" width="640" height="62" fill="#1f2228"/>
        <text x="320" y="45" text-anchor="middle" class="tac-micro-label" fill="#9aa4b2">← 對向車道（雨夜視線霧茫）</text>
        <line x1="0" y1="74" x2="640" y2="74" stroke="#e3b341" stroke-width="3.2"/>
        <line x1="0" y1="81" x2="640" y2="81" stroke="#e3b341" stroke-width="3.2"/>

        <!-- 內側快車道（y: 84–192）與外側車道（y: 192–316） -->
        <rect x="0" y="83" width="640" height="234" fill="#23262c"/>
        <!-- 車道分隔白虛線（實務 4m 線段＋6m 間隔＝10 公尺參考尺） -->
        <line x1="16" y1="192" x2="624" y2="192" stroke="#dce2ea" stroke-width="3.2" stroke-dasharray="44 52"/>
        <rect x="26" y="92" width="174" height="24" rx="5" fill="#14181e" fill-opacity="0.9" stroke="rgba(220,226,234,0.35)" stroke-width="1"/>
        <text x="113" y="109" text-anchor="middle" class="tac-micro-label" fill="#dbe3ee">內側車道（車流 → 下游）</text>
        <rect x="424" y="92" width="194" height="24" rx="5" fill="#14181e" fill-opacity="0.9" stroke="rgba(217,155,38,0.45)" stroke-width="1"/>
        <text x="521" y="109" text-anchor="middle" class="tac-micro-label" fill="#f5d27a">標線參考：1 虛線＋間隔＝10m</text>

        <!-- 上游來車方向箭頭＋盲彎警示（左側） -->
        <rect x="10" y="198" width="96" height="106" rx="6" fill="#3a1c1b" fill-opacity="0.6" stroke="#e5736a" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="58" y="226" text-anchor="middle" class="tac-micro-label" fill="#ffb8b2">上游盲彎</text>
        <text x="58" y="246" text-anchor="middle" class="tac-micro-label" fill="#f5d27a">50m+ 佈錐</text>
        <line x1="22" y1="274" x2="88" y2="274" stroke="#f58c84" stroke-width="3.5" marker-end="url(#arrowTraffic-${uid})"/>

        <!-- 交通錐示意（上游漸變線） -->
        <g fill="#f97316" stroke="#fff7ed" stroke-width="1.3">
          <polygon points="118,292 124,278 130,292"/>
          <polygon points="146,274 152,260 158,274"/>
          <polygon points="174,256 180,242 186,256"/>
        </g>

        <!-- 外側白實邊線與底部人行道／騎樓安全區（y: 320–410） -->
        <line x1="0" y1="318" x2="640" y2="318" stroke="#f0f4f8" stroke-width="4"/>
        <rect x="0" y="321" width="640" height="90" fill="#1c2c24"/>
        <text x="20" y="401" text-anchor="start" class="tac-micro-label" fill="#98f0c0">外側人行道與騎樓（相對安全區・撤離方向 ↓）</text>

        <!-- 外側車道事故機車與倒地騎士 -->
        <g transform="translate(454, 256)">
          <ellipse cx="0" cy="0" rx="46" ry="22" fill="#c93b33" fill-opacity="0.22" stroke="#f58c84" stroke-width="1.8" stroke-dasharray="5 3"/>
          <rect x="-42" y="-13" width="84" height="26" rx="6" fill="#6b2b26" stroke="#f59a92" stroke-width="2.2"/>
          <text x="0" y="5" text-anchor="middle" class="tac-micro-label" fill="#ffe1dd">事故車/傷患</text>
        </g>

        ${fixedAmbSvg}
        ${nurseAvatar}
        ${seniorOnRoad}
        ${previewOverlay}
        ${hazardHotspotsSvg}
        ${spotSvg}
      </svg>

      <div class="tactical-tip">點選圖上 <strong>A／B／C</strong> 可直接預覽${isEmt ? "救護車停放角度與緩衝距離" : "警戒哨 EMT 頭像站位"}${isZoomed ? "；關閉放大窗後點選對應選項即可執行" : "，或點右上角「放大檢視」看全尺寸大圖"}。</div>
    </div>`;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const el = wrapper.firstElementChild;
    this.bindCommonEvents(el, onSelectGeom, opts, hz);
    return el;
  },

  /**
   * 第四卷《寒夜急病：99% 的假象》節點 4：台灣北部冬季封閉違建陽台公寓俯視戰術圖
   * - 呈現「玄關室外新鮮空氣區 → 門窗緊閉客廳 → 浴室 → 緊鄰陽台之阿嬤臥室 → 加蓋鋁窗封閉＋曬滿厚重冬衣＋室外型熱水器之增建陽台」
   * - 內建 2 處環境掃視找碴熱點（`hz_heater` 封閉陽台室外型熱水器與滿掛冬衣、`hz_vent_window` 倒灌進臥室床頭的氣窗）
   * - 點選 A/B/C 顯示 EMT 圓形大頭頭像 ICON 與空間幾何／氣體路徑預覽（零劇透）
   */
  renderAptCoBalcony: function (tier, selectedGeomId, spotLabels, onSelectGeom, options) {
    const opts = options || {};
    const isZoomed = Boolean(opts.isZoomed);
    const uid = isZoomed ? "cz" : "cm";
    const isEmt = tier === "emt";
    const labels =
      spotLabels ||
      (isEmt
        ? { outdoor_scba: "A", crack_door_only: "B", enter_balcony: "C" }
        : { muster_outside: "A", open_room_win: "B", shut_heater_self: "C" });

    const spots = isEmt
      ? [
          { geomId: "outdoor_scba", x: 108, y: 204 },
          { geomId: "crack_door_only", x: 256, y: 176 },
          { geomId: "enter_balcony", x: 526, y: 112 }
        ]
      : [
          { geomId: "muster_outside", x: 108, y: 204 },
          { geomId: "open_room_win", x: 356, y: 274 },
          { geomId: "shut_heater_self", x: 526, y: 112 }
        ];

    const spotSvg = spots
      .map((sp) => this.renderSpotMarker(uid, sp, labels[sp.geomId] || "?", selectedGeomId === sp.geomId, "選擇處置位置", true))
      .join("");

    let previewOverlay = "";
    if (selectedGeomId === "outdoor_scba" || selectedGeomId === "muster_outside") {
      previewOverlay = `
        <path d="M224 204 L138 204" fill="none" stroke="#52b788" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#arrowGreen-${uid})"/>
        <rect x="24" y="340" width="234" height="28" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#52b788" stroke-width="1.3"/>
        <text x="141" y="359" text-anchor="middle" class="tac-preview-label" fill="#9be0bc">退守室外新鮮空氣區＋請求 SCBA</text>
      `;
    } else if (selectedGeomId === "crack_door_only" || selectedGeomId === "open_room_win") {
      previewOverlay = `
        <path d="M474 166 Q418 220 356 268" fill="none" stroke="#d99b26" stroke-width="2.8" stroke-dasharray="6 4"/>
        <rect x="218" y="340" width="218" height="28" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="327" y="359" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">停留在室內門邊或臥室開窗區域</text>
      `;
    } else if (selectedGeomId === "enter_balcony" || selectedGeomId === "shut_heater_self") {
      previewOverlay = `
        <circle cx="526" cy="112" r="44" fill="#c93b33" fill-opacity="0.18" stroke="#f58c84" stroke-width="2" stroke-dasharray="5 4"/>
        <rect x="364" y="340" width="246" height="28" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.3"/>
        <text x="487" y="359" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">無空氣呼吸器直接踏入封閉陽台</text>
      `;
    }

    const zoomBtnHtml = isZoomed
      ? ""
      : `<button type="button" class="tactical-zoom-btn" title="開啟全螢幕大圖檢視公寓與違建陽台配置">
           <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <circle cx="11" cy="11" r="7"></circle>
             <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             <line x1="11" y1="8" x2="11" y2="14"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>
           </svg>
           <span>放大檢視</span>
         </button>`;

    const hz = opts.hazardScan || null;
    const foundIds = hz && Array.isArray(hz.foundIds) ? hz.foundIds : [];
    const hzDone = Boolean(hz && hz.completed);
    const hzExpired = Boolean(hz && hz.expired && !hzDone);
    const hzTimerOn = Boolean(hz && hz.timedMode);
    const hzRemain = hz && typeof hz.secondsLeft === "number" ? hz.secondsLeft : 8;

    let hazardBarHtml = "";
    let hazardHotspotsSvg = "";
    if (hz) {
      const bonusLbl = hz.controlLabel || "鑑別洞察";
      const statusText = hzDone
        ? `掃視完成（${foundIds.length}/${hz.requiredCount}）— ${bonusLbl} +${hz.controlBonus}！已找出陽台熱水器與臥室氣窗兩處異狀`
        : hzExpired
          ? `時間到（找出 ${foundIds.length}/${hz.requiredCount}）— 仍可直接點選下方處置`
          : `環境掃視：點圖找出 ${hz.requiredCount} 處異常環境（已找 ${foundIds.length}/${hz.requiredCount}）`;

      const timerBtnHtml = hzDone
        ? ""
        : `<button type="button" class="hazard-mode-btn ${hzTimerOn ? "is-timed" : ""}" data-hazard-mode-toggle="1" title="切換課堂無倒數模式或限時 8 秒挑戰">
             ${hzTimerOn ? (hzExpired ? "重試 8 秒" : `限時 ${hzRemain}s`) : "限時 8 秒"}
           </button>`;

      hazardBarHtml = `
        <div class="hazard-scan-bar ${hzDone ? "is-complete" : hzExpired ? "is-expired" : ""}">
          <span class="hazard-scan-status">${statusText}</span>
          ${timerBtnHtml}
        </div>`;

      const h1Found = foundIds.includes("hz_heater");
      const h2Found = foundIds.includes("hz_vent_window");
      hazardHotspotsSvg = `
        <g class="tac-hazard ${h1Found ? "is-found" : ""}" data-hazard-id="hz_heater" role="button" tabindex="0" aria-label="檢視封閉違建陽台內室外型燃氣熱水器與滿掛冬衣">
          <circle cx="564" cy="70" r="24" class="tac-hazard-hit" />
          <rect x="553" y="54" width="22" height="30" rx="4" fill="${h1Found ? "#1f4f3c" : "#6b2620"}" stroke="${h1Found ? "#7ee2b8" : "#ffe08a"}" stroke-width="2"/>
          <circle cx="564" cy="70" r="${h1Found ? 19 : 14}" class="tac-hazard-ring" />
          ${h1Found ? `<rect x="404" y="24" width="204" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="506" y="39" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 室外型熱水器＋滿掛冬衣</text>` : ""}
        </g>
        <g class="tac-hazard ${h2Found ? "is-found" : ""}" data-hazard-id="hz_vent_window" role="button" tabindex="0" aria-label="檢視緊貼阿嬤床頭的後陽台倒灌氣窗">
          <circle cx="472" cy="212" r="24" class="tac-hazard-hit" />
          <line x1="472" y1="194" x2="472" y2="230" stroke="${h2Found ? "#5cd69d" : "#f58c84"}" stroke-width="5" stroke-dasharray="5 3"/>
          <circle cx="472" cy="212" r="${h2Found ? 18 : 13}" class="tac-hazard-ring" />
          ${h2Found ? `<rect x="456" y="244" width="158" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="535" y="259" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 廢氣倒灌臥室氣窗</text>` : ""}
        </g>`;
    }

    const seniorOutdoor = this.renderAvatarToken(
      uid, "seniorCo", "assets/characters/senior_calm.png",
      74, 118, 20, "#75d4a8", "#1e4a3b", "顧",
      "老顧（室外）", "#111d18", "#52b788", "#a2ebd0", 98
    );

    const html = `
    <div class="tactical-card ${isZoomed ? "is-zoomed" : ""}" aria-label="台灣冬季封閉違建陽台公寓戰術圖">
      <div class="tactical-header">
        <span class="tactical-title">【環境戰術圖】二樓公寓與加蓋封閉違建陽台</span>
        <div class="tactical-header-right">
          <span class="tactical-legend">
            <span class="lg-item"><i class="lg-dot lg-exit"></i>室外新鮮空氣區</span>
            <span class="lg-item"><i class="lg-dot lg-police"></i>隊員位置</span>
            <span class="lg-item"><i class="lg-dot lg-hazard"></i>封閉違建熱水器／倒灌區</span>
          </span>
          ${zoomBtnHtml}
        </div>
      </div>
      ${hazardBarHtml}

      <svg class="tactical-svg" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowGreen-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52b788"/>
          </marker>
          <marker id="arrowGas-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f58c84"/>
          </marker>
          <pattern id="gridCo-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#c8beaa" stroke-width="0.6" opacity="0.14"/>
          </pattern>
        </defs>

        <rect width="640" height="420" rx="10" fill="#161514"/>
        <rect width="640" height="420" rx="10" fill="url(#gridCo-${uid})"/>

        <!-- 左側：玄關外開放梯廳與 1F 室外新鮮空氣區 -->
        <rect x="16" y="20" width="166" height="310" rx="8" fill="#1a2c24" stroke="#52b788" stroke-width="2.2" stroke-dasharray="6 4"/>
        <text x="99" y="52" text-anchor="middle" class="tac-zone-text" fill="#98f0c0">室外新鮮空氣區</text>
        <text x="99" y="74" text-anchor="middle" class="tac-micro-label" fill="#bfead2">通風梯廳・往 1F 救護車</text>

        <!-- 中央與右側：門窗緊閉二樓公寓室內 -->
        <rect x="200" y="20" width="272" height="310" rx="6" fill="#231f1c" stroke="#c4b59b" stroke-width="4"/>
        <!-- 玄關大門開口 -->
        <line x1="200" y1="176" x2="200" y2="232" stroke="#161514" stroke-width="6"/>
        <line x1="200" y1="176" x2="232" y2="152" stroke="#e0a635" stroke-width="4.5" stroke-linecap="round"/>

        <!-- 客廳區域（中上） -->
        <text x="278" y="54" text-anchor="middle" class="tac-furn-text" fill="#e6d9c3">客廳（鋁窗緊閉）</text>
        <!-- 浴室（右下小隔間） -->
        <rect x="204" y="246" width="106" height="82" fill="#212933" stroke="#6c849c" stroke-width="2"/>
        <text x="257" y="284" text-anchor="middle" class="tac-micro-label" fill="#b8d4ff">浴室（熱水聲）</text>
        <text x="257" y="306" text-anchor="middle" class="tac-micro-label" fill="#89a8c9">水蒸氣瀰漫</text>

        <!-- 阿嬤臥室（中右側，緊貼違建後陽台） -->
        <rect x="314" y="138" width="156" height="190" fill="#2d201e" stroke="#d98b6c" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="392" y="166" text-anchor="middle" class="tac-furn-text" fill="#f7cab8">阿嬤臥室</text>
        <text x="392" y="190" text-anchor="middle" class="tac-micro-label" fill="#f59a92">偵測器警報 115 ppm!</text>
        <rect x="348" y="216" width="96" height="44" rx="6" fill="#47332d" stroke="#a67f72" stroke-width="1.6"/>
        <text x="396" y="243" text-anchor="middle" class="tac-micro-label" fill="#f0dfd8">臥床（靠氣窗）</text>

        <!-- 最右側：台灣特有加蓋鋁窗封閉＋曬滿厚重冬衣之違建陽台 -->
        <rect x="472" y="20" width="150" height="310" rx="6" fill="#3b1b1a" stroke="#e5736a" stroke-width="3.2"/>
        <text x="547" y="156" text-anchor="middle" class="tac-furn-text" fill="#ffb8b2">違建封閉陽台</text>
        <text x="547" y="178" text-anchor="middle" class="tac-micro-label" fill="#f5d27a">加蓋鋁窗全封死</text>
        <text x="547" y="198" text-anchor="middle" class="tac-micro-label" fill="#f5b3ad">曬滿厚重濕冬衣</text>

        <!-- 廢氣由違建陽台倒灌進臥室示意虛線 -->
        <path d="M542 94 Q504 148 446 212" fill="none" stroke="#f58c84" stroke-width="2.6" stroke-dasharray="5 4" marker-end="url(#arrowGas-${uid})"/>

        <!-- 底部環境條件提示條 -->
        <text x="20" y="402" text-anchor="start" class="tac-micro-label" fill="#e6ddd0">※ 屋內門窗緊閉、氣體偵測器讀數已破百｜請先看清現場格局再決定怎麼處理</text>

        ${seniorOutdoor}
        ${previewOverlay}
        ${hazardHotspotsSvg}
        ${spotSvg}
      </svg>

      <div class="tactical-tip">點選圖上 <strong>A／B／C</strong> 可預覽 EMT 頭像位置與處置動線${isZoomed ? "；關閉放大窗後點選對應選項即可執行" : "，或點右上角「放大檢視」看全尺寸大圖"}。</div>
    </div>`;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const el = wrapper.firstElementChild;
    this.bindCommonEvents(el, onSelectGeom, opts, hz);
    return el;
  }
};
