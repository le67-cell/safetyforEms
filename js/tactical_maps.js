/**
 * 活著返隊｜All Buddies Come Back Home! — 互動式 SVG 俯視戰術平面圖元件
 * =========================================================================
 * - 支援每局選項隨機洗牌：由引擎傳入 `spotLabels`（如 { safe: "B", trapped: "A", crossfire: "C" }），
 *   使圖上 A / B / C 標記與選項完全同步。
 * - 修正外牆路徑改為獨立地板矩形＋開放外牆線段（徹底消除貫穿客廳的誤閉合斜線）。
 * - 全面放大圖內字級並加底色標籤襯底；提供「放大檢視」全尺寸彈窗互動。
 */
window.TACTICAL_MAPS = {
  render: function (mapId, tier, selectedGeomId, spotLabels, onSelectGeom, options) {
    if (mapId === "stair2f") {
      return this.renderStair2F(tier, selectedGeomId, spotLabels, onSelectGeom, options);
    }
    return this.renderApt4F(tier, selectedGeomId, spotLabels, onSelectGeom, options);
  },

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
      .map((sp) => {
        const active = selectedGeomId === sp.geomId;
        const lbl = labels[sp.geomId] || "?";
        return `
        <g class="tac-spot ${active ? "is-active" : ""}" data-geom-id="${sp.geomId}" data-spot-label="${lbl}" role="button" tabindex="0" aria-label="選擇站位 ${lbl}">
          <circle cx="${sp.x}" cy="${sp.y}" r="${active ? 29 : 24}" class="tac-spot-ring" />
          <circle cx="${sp.x}" cy="${sp.y}" r="19" class="tac-spot-core" />
          <text x="${sp.x}" y="${sp.y + 6}" text-anchor="middle" class="tac-spot-label">${lbl}</text>
        </g>`;
      })
      .join("");

    // 僅顯示中性空間距離與視線幾何預覽（不直接用文字劇透對錯）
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

    // 進門前找碴熱點互動（2 個潛在危險因子：茶几反光異物、半開房門死角）
    const hz = opts.hazardScan || null;
    const foundIds = hz && Array.isArray(hz.foundIds) ? hz.foundIds : [];
    const hzDone = Boolean(hz && hz.completed);
    const hzExpired = Boolean(hz && hz.expired && !hzDone);
    const hzTimerOn = Boolean(hz && hz.timedMode);
    const hzRemain = hz && typeof hz.secondsLeft === "number" ? hz.secondsLeft : 8;

    let hazardBarHtml = "";
    let hazardHotspotsSvg = "";
    if (hz) {
      const statusText = hzDone
        ? `掃視完成（${foundIds.length}/${hz.requiredCount}）— 現場掌控 +${hz.controlBonus}！已預判茶几暗藏異物與房門死角`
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
        <!-- 熱點 1：茶几右側酒瓶旁反光異物 -->
        <g class="tac-hazard ${h1Found ? "is-found" : ""}" data-hazard-id="hz_table" role="button" tabindex="0" aria-label="檢視茶几反光異物">
          <circle cx="398" cy="218" r="24" class="tac-hazard-hit" />
          <path d="M389 222 L406 210 L409 214 L392 226 Z" fill="${h1Found ? "#7ee2b8" : "#ffe08a"}" stroke="#1a140e" stroke-width="1"/>
          <circle cx="398" cy="218" r="${h1Found ? 18 : 13}" class="tac-hazard-ring" />
          ${h1Found ? `<rect x="336" y="168" width="124" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="398" y="183" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 茶几反光利器</text>` : ""}
        </g>
        <!-- 熱點 2：左下角半開未關妥房門死角 -->
        <g class="tac-hazard ${h2Found ? "is-found" : ""}" data-hazard-id="hz_darkroom" role="button" tabindex="0" aria-label="檢視左下昏暗房門死角">
          <circle cx="133" cy="304" r="26" class="tac-hazard-hit" />
          <line x1="106" y1="298" x2="156" y2="298" stroke="${h2Found ? "#5cd69d" : "#f58c84"}" stroke-width="4" stroke-dasharray="4 3"/>
          <circle cx="133" cy="304" r="${h2Found ? 17 : 13}" class="tac-hazard-ring" />
          ${h2Found ? `<rect x="58" y="318" width="150" height="22" rx="5" fill="#102119" stroke="#5cd69d" stroke-width="1.3"/><text x="133" y="333" text-anchor="middle" class="tac-micro-label" fill="#9cf2cb">✓ 未關妥房門死角</text>` : ""}
        </g>
      `;
    }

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

        <!-- 宣紙深墨底與格線 -->
        <rect width="640" height="420" rx="10" fill="#171513"/>
        <rect width="640" height="420" rx="10" fill="url(#gridInk-${uid})"/>

        <!-- 頂部：四樓梯廳與往 3F 撤離出口 -->
        <rect x="150" y="10" width="292" height="82" rx="6" fill="#1c2c24" stroke="#52b788" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="296" y="36" text-anchor="middle" class="tac-zone-text" fill="#98f0c0">樓梯間退路（往 3F 出口）</text>

        <!-- 梯廳右側：鞋櫃雜物 -->
        <rect x="458" y="12" width="146" height="76" rx="5" fill="#2e2520" stroke="#8a7360" stroke-width="2"/>
        <text x="531" y="56" text-anchor="middle" class="tac-furn-text">鞋櫃與雜物</text>

        <!-- 客廳地板（獨立矩形，無斜線）與開放外牆（嚴禁在雙 M 路徑尾端使用 Z） -->
        <rect x="36" y="98" width="568" height="308" fill="#221f1c" stroke="none"/>
        <path d="M242 98 L36 98 L36 406 L604 406 L604 98 L358 98" fill="none" stroke="#c4b59b" stroke-width="5" stroke-linejoin="round" stroke-linecap="square"/>

        <!-- 敞開的玄關鐵門（由右側門樞向內開啟，保留完整無阻擋的撤離門廊） -->
        <path d="M242 98 A 116 116 0 0 0 404 148" fill="none" stroke="#d99b26" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.28"/>
        <line x1="358" y1="98" x2="404" y2="148" stroke="#e0a635" stroke-width="5.5" stroke-linecap="round"/>
        <rect x="412" y="106" width="136" height="25" rx="5" fill="#141916" fill-opacity="0.92" stroke="#52b788" stroke-width="1.2"/>
        <text x="480" y="123" text-anchor="middle" class="tac-micro-label" fill="#9be0bc">玄關鐵門（敞開）</text>

        <!-- 左下角：廚房／臥室昏暗死角 -->
        <rect x="48" y="298" width="170" height="98" rx="5" fill="#2e1c1c" stroke="#ad4d47" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="133" y="360" text-anchor="middle" class="tac-furn-text" fill="#f5b3ad">廚房／臥室</text>
        <text x="133" y="383" text-anchor="middle" class="tac-micro-label" fill="#e59790">昏暗死角（疑有利器）</text>

        <!-- 下方中央：深色沙發 -->
        <rect x="236" y="344" width="212" height="52" rx="8" fill="#38322d" stroke="#7d7164" stroke-width="2"/>
        <text x="342" y="376" text-anchor="middle" class="tac-furn-text">深色沙發</text>

        <!-- 客廳中央：實木茶几與碎玻璃 -->
        <rect x="246" y="196" width="180" height="48" rx="5" fill="#4f3c2d" stroke="#997c60" stroke-width="2"/>
        <text x="314" y="226" text-anchor="middle" class="tac-furn-text">實木茶几</text>
        <circle cx="452" cy="246" r="18" fill="#c93b33" opacity="0.26" stroke="#e5736a" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="416" y="268" width="72" height="24" rx="5" fill="#241313" fill-opacity="0.92" stroke="#c95b54" stroke-width="1.1"/>
        <text x="452" y="285" text-anchor="middle" class="tac-micro-label" fill="#ffb8b2">碎玻璃</text>

        <!-- 個案周邊警戒半徑（示意距離） -->
        <circle cx="342" cy="286" r="94" fill="#c93b33" fill-opacity="0.06" stroke="#d99b26" stroke-width="1.4" stroke-dasharray="6 5" opacity="0.52"/>

        <!-- 高剛警員 -->
        <g transform="translate(536, 210)">
          <circle r="22" fill="#203b66" stroke="#85b6ff" stroke-width="3"/>
          <text y="7" text-anchor="middle" class="tac-unit-text">警</text>
          <rect x="-46" y="26" width="92" height="25" rx="5" fill="#121824" fill-opacity="0.92" stroke="#649eff" stroke-width="1.2"/>
          <text y="43" text-anchor="middle" class="tac-micro-label" fill="#b8d4ff">高剛警員</text>
        </g>

        <!-- 協勤模式顯示主手老顧站位 -->
        ${
          !isEmt
            ? `
        <g transform="translate(150, 168)">
          <circle r="21" fill="#1e4a3b" stroke="#75d4a8" stroke-width="3"/>
          <text y="7" text-anchor="middle" class="tac-unit-text">顧</text>
          <rect x="-78" y="25" width="156" height="25" rx="5" fill="#111d18" fill-opacity="0.92" stroke="#52b788" stroke-width="1.2"/>
          <text y="42" text-anchor="middle" class="tac-micro-label" fill="#a2ebd0">老顧（警消主接觸）</text>
        </g>`
            : ""
        }

        <!-- 四樓住戶（使用「住」標記） -->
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

      <div class="tactical-tip">點選圖上 <strong>A／B／C</strong> 可先預覽相對位置${isZoomed ? "；關閉放大窗後點選對應選項即可執行站位" : "，或點右上角「放大檢視」看全尺寸大圖"}。</div>
    </div>`;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const el = wrapper.firstElementChild;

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
    if (zoomBtn && typeof opts.onZoom === "function") {
      zoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        opts.onZoom();
      });
    }

    el.querySelectorAll(".tac-hazard").forEach((hNode) => {
      const onTap = (e) => {
        if (e) e.stopPropagation();
        const hid = hNode.getAttribute("data-hazard-id");
        if (hz && typeof hz.onClickHazard === "function") hz.onClickHazard(hid);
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
    if (modeBtn && hz && typeof hz.onToggleTimer === "function") {
      modeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        hz.onToggleTimer();
      });
    }

    return el;
  },

  /**
   * 第二卷《深夜階梯》節點 4：二樓 90° 轉角窄梯搬運隊形戰術圖
   * 支援每局選項隨機洗牌（spotLabels 同步 A/B/C）與全尺寸放大檢視。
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
      .map((sp) => {
        const active = selectedGeomId === sp.geomId;
        const lbl = labels[sp.geomId] || "?";
        return `
        <g class="tac-spot ${active ? "is-active" : ""}" data-geom-id="${sp.geomId}" data-spot-label="${lbl}" role="button" tabindex="0" aria-label="選擇隊形 ${lbl}">
          <circle cx="${sp.x}" cy="${sp.y}" r="${active ? 29 : 24}" class="tac-spot-ring" />
          <circle cx="${sp.x}" cy="${sp.y}" r="19" class="tac-spot-core" />
          <text x="${sp.x}" y="${sp.y + 6}" text-anchor="middle" class="tac-spot-label">${lbl}</text>
        </g>`;
      })
      .join("");

    // 中性空間幾何與動線預覽（絕不劇透答案對錯）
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
        <rect x="44" y="216" width="286" height="30" rx="6" fill="#12100e" fill-opacity="0.94" stroke="#d99b26" stroke-width="1.4"/>
        <text x="187" y="236" text-anchor="middle" class="tac-preview-label" fill="#f5d27a">於轉角大聲代喊拍子並回頭安撫友人</text>
      `;
    }

    const zoomBtnHtml = isZoomed
      ? ""
      : `<button type="button" class="tactical-zoom-btn" title="開啟全螢幕大圖檢視階梯配置">
           <svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
             <circle cx="11" cy="11" r="7"></circle>
             <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             <line x1="11" y1="8" x2="11" y2="14"></line>
             <line x1="8" y1="11" x2="14" y2="11"></line>
           </svg>
           <span>放大檢視</span>
         </button>`;

    const html = `
    <div class="tactical-card ${isZoomed ? "is-zoomed" : ""}" aria-label="二樓轉角窄梯搬運隊形戰術圖">
      <div class="tactical-header">
        <span class="tactical-title">【搬運戰術圖】2F 轉角窄梯（寬 85cm）</span>
        <div class="tactical-header-right">
          <span class="tactical-legend">
            <span class="lg-item"><i class="lg-dot lg-exit"></i>1F 出口動線</span>
            <span class="lg-item"><i class="lg-dot lg-patient"></i>搬運椅（95kg）</span>
            <span class="lg-item"><i class="lg-dot lg-hazard"></i>微濕油漬／轉角盲區</span>
          </span>
          ${zoomBtnHtml}
        </div>
      </div>

      <svg class="tactical-svg" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowGreen-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#52b788"/>
          </marker>
          <pattern id="gridInk-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#c8beaa" stroke-width="0.6" opacity="0.16"/>
          </pattern>
        </defs>

        <!-- 深墨底與網格 -->
        <rect width="640" height="420" rx="10" fill="#171513"/>
        <rect width="640" height="420" rx="10" fill="url(#gridInk-${uid})"/>

        <!-- 左上：2F 包廂出口 -->
        <rect x="24" y="28" width="166" height="140" rx="6" fill="#25201b" stroke="#998772" stroke-width="2.4"/>
        <text x="107" y="76" text-anchor="middle" class="tac-zone-text" fill="#f0e4cc">2F 包廂區</text>
        <text x="107" y="106" text-anchor="middle" class="tac-micro-label" fill="#cfc3b0">同桌友人聚集</text>
        <text x="107" y="132" text-anchor="middle" class="tac-micro-label" fill="#f5c97a">（無電梯入口）</text>

        <!-- 上段狹窄階梯（寬 85cm，2F → 轉角） -->
        <rect x="190" y="42" width="276" height="112" fill="#2c2620" stroke="#c4b59b" stroke-width="3"/>
        <g stroke="#8c7d6b" stroke-width="1.6" opacity="0.62">
          <line x1="216" y1="42" x2="216" y2="154"/>
          <line x1="244" y1="42" x2="244" y2="154"/>
          <line x1="272" y1="42" x2="272" y2="154"/>
          <line x1="300" y1="42" x2="300" y2="154"/>
          <line x1="328" y1="42" x2="328" y2="154"/>
          <line x1="356" y1="42" x2="356" y2="154"/>
          <line x1="384" y1="42" x2="384" y2="154"/>
          <line x1="412" y1="42" x2="412" y2="154"/>
          <line x1="440" y1="42" x2="440" y2="154"/>
        </g>
        <rect x="256" y="14" width="144" height="24" rx="5" fill="#181512" stroke="#b99e74" stroke-width="1.2"/>
        <text x="328" y="31" text-anchor="middle" class="tac-micro-label" fill="#f2cf7e">上段窄梯（85cm）→</text>

        <!-- 右上：90° 轉角平台（微濕油漬與牆角盲區） -->
        <rect x="466" y="42" width="148" height="136" fill="#2e231d" stroke="#c4b59b" stroke-width="3"/>
        <ellipse cx="566" cy="144" rx="34" ry="18" fill="#c93b33" opacity="0.26" stroke="#e5736a" stroke-width="1.5" stroke-dasharray="4 3"/>
        <rect x="478" y="52" width="124" height="24" rx="5" fill="#281614" stroke="#d95d55" stroke-width="1.1"/>
        <text x="540" y="69" text-anchor="middle" class="tac-micro-label" fill="#ffc2bc">90° 轉角・微濕</text>

        <!-- 右下：下段窄梯（往 1F） -->
        <rect x="466" y="178" width="126" height="152" fill="#2c2620" stroke="#c4b59b" stroke-width="3"/>
        <g stroke="#8c7d6b" stroke-width="1.6" opacity="0.62">
          <line x1="466" y1="204" x2="592" y2="204"/>
          <line x1="466" y1="230" x2="592" y2="230"/>
          <line x1="466" y1="256" x2="592" y2="256"/>
          <line x1="466" y1="282" x2="592" y2="282"/>
          <line x1="466" y1="308" x2="592" y2="308"/>
        </g>

        <!-- 下方：1F 店門與擔架車區 -->
        <rect x="386" y="330" width="228" height="72" rx="6" fill="#1c2c24" stroke="#52b788" stroke-width="2.2" stroke-dasharray="6 4"/>
        <text x="500" y="362" text-anchor="middle" class="tac-zone-text" fill="#98f0c0">1F 出口與主擔架動線</text>
        <text x="500" y="388" text-anchor="middle" class="tac-micro-label" fill="#bcefd4">救護車停放待命區</text>

        <!-- 搬運椅與病人（位於上段階梯中央，頭端在左高處、腳端朝右低處） -->
        <rect x="292" y="68" width="68" height="60" rx="8" fill="#6b2b26" stroke="#f59a92" stroke-width="2.8"/>
        <text x="326" y="95" text-anchor="middle" class="tac-unit-text">椅</text>
        <text x="326" y="117" text-anchor="middle" class="tac-micro-label" fill="#ffe1dd">95kg</text>

        <!-- 協勤視角顯示頭腳端警消位置 -->
        ${
          !isEmt
            ? `
        <g transform="translate(238, 98)">
          <circle r="19" fill="#1e4a3b" stroke="#75d4a8" stroke-width="2.8"/>
          <text y="6" text-anchor="middle" class="tac-unit-text">顧</text>
        </g>
        <g transform="translate(414, 98)">
          <circle r="19" fill="#203b66" stroke="#85b6ff" stroke-width="2.8"/>
          <text y="6" text-anchor="middle" class="tac-unit-text">衝</text>
        </g>`
            : ""
        }

        <!-- 左下樓梯坡度與頭腳方向說明框 -->
        <rect x="24" y="266" width="336" height="136" rx="8" fill="#1e1b18" stroke="rgba(217,198,165,0.34)" stroke-width="1.5"/>
        <text x="40" y="294" class="tac-zone-text" fill="#f2cf7e">現場關鍵條件提醒</text>
        <text x="40" y="322" class="tac-micro-label" fill="#e6ddd0">• 病人約 95 公斤、嗜睡意識改變，坐搬運椅朝下移動</text>
        <text x="40" y="348" class="tac-micro-label" fill="#e6ddd0">• 樓梯實測僅寬 85 公分，無法雙人左右並肩同行</text>
        <text x="40" y="374" class="tac-micro-label" fill="#f5b3ad">• 90° 轉角地板有茶水微濕，一樓店內仍有圍觀客</text>

        ${previewOverlay}
        ${spotSvg}
      </svg>

      <div class="tactical-tip">點選圖上 <strong>A／B／C</strong> 可先預覽搬運隊形位置${isZoomed ? "；關閉放大窗後點選對應選項即可執行" : "，或點右上角「放大檢視」看全尺寸大圖"}。</div>
    </div>`;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = html.trim();
    const el = wrapper.firstElementChild;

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
    if (zoomBtn && typeof opts.onZoom === "function") {
      zoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        opts.onZoom();
      });
    }

    return el;
  }
};
