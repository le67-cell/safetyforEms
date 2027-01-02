/**
 * 救護安全活俠傳 — 核心遊戲引擎（原生零相依、相容 file:// 與靜態網站）
 * =========================================================================
 * 功能涵蓋：
 * - 開局身分（警消 EMT／義消／救護志工）與動態二級分工路由
 * - 四項狀態條＋即時變化動畫、四項個人防護裝備欄亮燈與後果連動
 * - 半自動 Google Flow 檔案槽偵測（自動嘗試 .png/.webp/.jpg，永不破圖）
 * - 互動式 SVG 俯視戰術圖（點選站位雙向高亮）
 * - 可控水墨突發轉盤（4 大事件、支援教官模式手動鎖定）
 * - 一鍵回溯歷史堆疊、嚴肅 BE 教官復盤、公正文化結算稱號印章
 * - localStorage 存檔＆結局事件圖鑑持久化
 * - Google 表單預填開啟＋文字戰報複製＋HTML5 Canvas 結算印章卡下載
 * - PIN 碼鎖定教官模式（投影大字、顯示提詞、轉盤鎖定、身分即時切換、章節跳轉）
 */
(function () {
  "use strict";

  const CFG = window.GAME_CONFIG;
  const STORAGE = window.GAME_STORAGE;
  const SUMMARY = window.SUMMARY_CARD;
  const CASES = [
    window.CASE_01,
    window.CASE_02,
    window.CASE_03,
    window.CASE_04,
    window.CASE_05,
    window.CASE_06,
    window.CASE_07,
    window.CASE_08,
    window.CASE_09,
    window.CASE_10
  ].filter(Boolean);
  window.GAME_CASES = CASES;
  const NIGHT_TALKS = Array.isArray(window.NIGHT_TALKS) ? window.NIGHT_TALKS : [];
  const AUDIO = window.AUDIO_ENGINE;
  const INST_SESSION_KEY = (STORAGE && STORAGE.KEYS.INST_SESSION) || "ems_hero_inst_unlocked";

  let activeCase = CASES[0];
  let activeLaunchPart = "part1";
  let codexViewCaseId = activeCase ? activeCase.id : "";
  let codexViewPart = "part1";
  let activeNightTalk = null;
  let nightTalkQueue = [];
  let nightTalkIdx = 0;
  let prevTrackBeforeNightTalk = null;

  // 統一古銅／水墨線稿 UI 圖示（徹底取代系統彩色 Emoji）
  const UI_ICONS = {
    volumeOff: `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="22" y1="9" x2="16" y2="15"></line><line x1="16" y1="9" x2="22" y2="15"></line></svg>`,
    volumeOn: `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    check: `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    triangle: `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    lockQ: `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.5-2 2-2 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
  };

  // -------------------------------------------------------------------------
  // 個人防護裝備內嵌 SVG 圖示（清晰俐落，不依賴外部 Icon CDN）
  // -------------------------------------------------------------------------
  const PPE_ICONS = {
    mask: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9c3-2 13-2 16 0v6c-3 3-13 3-16 0V9z"/><path d="M4 10H2.5a1.5 1.5 0 0 0 0 3H4m16-3h1.5a1.5 1.5 0 0 1 0 3H20"/><path d="M8 12h8M9 15h6"/></svg>`,
    gloves: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11V6a1.2 1.2 0 1 1 2.4 0v4m0-5a1.2 1.2 0 1 1 2.4 0v5m0-4.5a1.2 1.2 0 1 1 2.4 0V11m0-3.5a1.2 1.2 0 1 1 2.4 0v6.5c0 3.3-2.4 6-5.6 6H9.8C7.5 20 6 18.2 5.2 16l-1.5-3.6a1.3 1.3 0 0 1 2.3-1.2L7 12.5"/></svg>`,
    vest: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h3l3 4 3-4h3l2 4-2 2v12H6V9L4 7l2-4z"/><path d="M6 13h12M6 17h12"/></svg>`,
    helmet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a8 8 0 0 1 16 0v2H4v-2z"/><path d="M2.5 16h19"/><path d="M12 6v5M9 19c1.5 1.2 4.5 1.2 6 0"/></svg>`,
    strap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="6" height="8" rx="1.5"/><rect x="15" y="8" width="6" height="8" rx="1.5"/><path d="M9 12h6"/><path d="M12 9v6"/><path d="M6 4v4M18 4v4M6 16v4M18 16v4"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.4"/></svg>`,
    airway: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>`,
    ambulance: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h12v9H2z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/><path d="M8 9.5v4M6 11.5h4"/></svg>`,
    cone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l6 16H6L12 3z"/><path d="M4 19h16"/><path d="M9.3 10h5.4M7.8 14h8.4"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
    detector: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="12" height="18" rx="3"/><rect x="9" y="7" width="6" height="4" rx="1"/><circle cx="12" cy="16" r="1.6"/><path d="M3.5 8.5a5 5 0 0 0 0 7M20.5 8.5a5 5 0 0 1 0 7"/></svg>`,
    evac: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    medical: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M12 9v6M9 12h6"/></svg>`,
    oxygen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="6" width="8" height="15" rx="3"/><path d="M10 6V4a2 2 0 0 1 4 0v2"/><path d="M9 3h6"/><circle cx="12" cy="13.5" r="2.2"/></svg>`,
    triage: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-3.5L5 21V4a1 1 0 0 1 1-1z"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`,
    tourniquet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="6" rx="2"/><line x1="8" y1="5" x2="16" y2="5"/><line x1="12" y1="5" x2="12" y2="9"/><circle cx="12" cy="12" r="1.4"/></svg>`
  };

  function getCaseById(caseId) {
    return CASES.find((c) => c.id === caseId) || CASES[0];
  }

  // -------------------------------------------------------------------------
  // 預設狀態與分卷持久化工具（向下相容第一卷既有進度）
  // -------------------------------------------------------------------------
  function createInitialState(roleObj, playerName) {
    const ppeInit = {};
    getPpeCatalog().forEach((item) => {
      ppeInit[item.id] = "off";
    });
    const defaultFlags = Object.assign(
      {
        checkedPPE: false,
        hasFlashlight: false,
        calledPoliceEarly: false,
        hasIntel: false,
        didBrief: false,
        rushedPrep: false,
        safeParking: true,
        stagedProperly: false,
        goodPosition: true,
        exitClear: true,
        defusedWell: false,
        spottedKnife: false
      },
      activeCase.initialFlags || {}
    );
    return {
      caseId: activeCase.id,
      playerName: (playerName || CFG.defaultPlayerName).trim() || CFG.defaultPlayerName,
      roleId: roleObj.id,
      roleTier: roleObj.tier, // 'emt' | 'volunteer'
      roleLabel: roleObj.label,
      nodeId: activeCase.startNode || "intro_dispatch",
      stats: Object.assign({ safety: 60, control: 50, team: 60, stress: 20 }, activeCase.initialStats || {}),
      ppe: ppeInit,
      ppeNotes: {},
      prepDoneIds: [],
      flags: defaultFlags,
      competenciesHit: [],
      mistakes: [],
      beEncountered: [],
      hazardsFound: [],
      hazardBonusAwarded: false,
      rewindCount: 0,
      drawnEventId: null,
      selectedTacticalSpot: null, // 儲存 geomId（如 'safe' / 'head_lead'）
      isbarPickedIds: [], // ISBAR 排序組句節點已點選段落 ID
      choiceOrders: {}, // 每局每個節點的隨機洗牌索引陣列，避免同節點重繪亂跳
      pendingResponse: null,
      activeBE: null,
      isEnded: false,
      backlog: [], // 本局近期對話與關鍵選擇紀錄（上限 40 則，零劇透）
      history: [] // 歷史快照堆疊，用於一鍵回溯
    };
  }

  /**
   * 每局 Fisher-Yates 洗牌並記憶於本局 state.choiceOrders[key]
   */
  function getShuffledItems(orderKey, rawList) {
    if (!Array.isArray(rawList) || rawList.length <= 1) return rawList || [];
    if (!state.choiceOrders) state.choiceOrders = {};
    let indices = state.choiceOrders[orderKey];
    if (!Array.isArray(indices) || indices.length !== rawList.length) {
      indices = rawList.map((_, i) => i);
      for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = indices[i];
        indices[i] = indices[j];
        indices[j] = tmp;
      }
      state.choiceOrders[orderKey] = indices;
    }
    return indices.map((idx) => rawList[idx]);
  }

  function getDefaultFirstCaseId() {
    return CASES[0] ? CASES[0].id : "case01_violence_apt";
  }

  function loadAllCodex() {
    return STORAGE.loadAllCodex(getDefaultFirstCaseId());
  }

  function loadCodex(caseId) {
    return STORAGE.loadCodex(caseId || activeCase.id, getDefaultFirstCaseId());
  }

  function saveCodex(codex, caseId) {
    return STORAGE.saveCodex(codex, caseId || activeCase.id, getDefaultFirstCaseId());
  }

  function clearCodexForCase(caseId) {
    return STORAGE.clearCodexForCase(caseId || activeCase.id, getDefaultFirstCaseId());
  }

  function loadAllSaves() {
    return STORAGE.loadAllSaves(getDefaultFirstCaseId());
  }

  function saveGameSnapshot() {
    if (!state) return;
    STORAGE.saveGameSnapshot(state, getDefaultFirstCaseId());
  }

  function loadSavedGame(caseId) {
    return STORAGE.loadSavedGame(caseId || activeCase.id, getDefaultFirstCaseId());
  }

  function loadNightTalkReadIds() {
    return STORAGE.loadNightTalkReadIds();
  }

  function markNightTalkRead(ntId) {
    return STORAGE.markNightTalkRead(ntId);
  }

  function isNightTalkUnlockedByClear(nt) {
    if (!nt || !nt.caseId) return false;
    const cx = loadCodex(nt.caseId);
    return Array.isArray(cx.clearedTiers) && cx.clearedTiers.length > 0;
  }

  function isNightTalkAccessible(nt) {
    return isNightTalkUnlockedByClear(nt) || Boolean(instructor.unlocked);
  }

  function pushBacklogEntry(entry) {
    if (!state || !entry || !entry.text) return;
    if (!Array.isArray(state.backlog)) state.backlog = [];
    const cleanText = String(entry.text).replace(/\r\n/g, "\n").trim();
    if (!cleanText) return;
    const speaker = String(entry.speaker || "旁白").trim();
    const isChoice = Boolean(entry.isChoice);
    const last = state.backlog[state.backlog.length - 1];
    if (last && last.speaker === speaker && last.text === cleanText && Boolean(last.isChoice) === isChoice) {
      return;
    }
    state.backlog.push({
      speaker,
      chapter: String(entry.chapter || "").trim(),
      text: cleanText,
      isChoice
    });
    if (state.backlog.length > 40) {
      state.backlog = state.backlog.slice(-40);
    }
  }

  function escapeHtmlBasic(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBacklogModal() {
    const listEl = $("backlog-list");
    if (!listEl) return;
    const entries = state && Array.isArray(state.backlog) ? state.backlog : [];
    if (!entries.length) {
      listEl.innerHTML = `<div class="backlog-empty">本局尚無對話紀錄。開始推進現場後，近期台詞與已做決策將自動整理於此。</div>`;
      return;
    }
    listEl.innerHTML = entries
      .map(
        (it) => `
        <div class="backlog-item ${it.isChoice ? "is-choice" : ""}">
          <div class="backlog-head">
            <span class="backlog-speaker">${it.isChoice ? "▸ 你的決策" : escapeHtmlBasic(it.speaker)}</span>
            ${it.chapter ? `<span class="backlog-chapter">${escapeHtmlBasic(it.chapter)}</span>` : ""}
          </div>
          <p class="backlog-text">${escapeHtmlBasic(it.text)}</p>
        </div>`
      )
      .join("");
    requestAnimationFrame(() => {
      listEl.scrollTop = listEl.scrollHeight;
    });
  }

  function clearSavedGame(caseId) {
    const cid = caseId || (state ? state.caseId : activeCase.id);
    STORAGE.clearSavedGame(cid, getDefaultFirstCaseId());
  }

  // -------------------------------------------------------------------------
  // 全域執行期變數
  // -------------------------------------------------------------------------
  let state = null;
  let selectedTitleRoleId = activeCase.roles[0].id;
  let wheelSpinning = false;
  let wheelCurrentDeg = 0;
  let isTransitioning = false;
  let kbdFocusIdx = -1;
  let prevPpeSnapshot = {};
  let radioScanTimer = null;
  let sceneInspectStep = "inspect";
  let o2SimState = null;
  let actionSimState = null;
  let triageSimState = null;
  let tourniquetSimState = null;
  let sequenceBenchState = null;
  let drugManualSimState = null;
  let formAuditState = null;
  let pedsPatState = null;
  let drivingHazardState = null;
  let tactical25dState = null;
  let breathingCalmState = null;

  const instructor = {
    unlocked: false,
    projectorMode: false,
    showHints: false,
    disableCrisisTimer: false,
    wheelLock: "random" // 'random' | 'A' | 'B' | 'C' | 'D'
  };

  // DOM 參照快取
  const $ = (id) => document.getElementById(id);

  // -------------------------------------------------------------------------
  // 半自動圖片槽位載入器（支援 .png / .webp / .jpg 備援與不破圖處理）
  // -------------------------------------------------------------------------
  function clearAssetSlot(imgEl) {
    if (!imgEl) return;
    const token = String((Number(imgEl.dataset.assetLoadToken) || 0) + 1);
    imgEl.dataset.assetLoadToken = token;
    imgEl.dataset.loadedSlotKey = "";
    imgEl.onload = null;
    imgEl.onerror = null;
    imgEl.classList.add("is-img-loading");
    if (imgEl.parentElement) imgEl.parentElement.classList.remove("is-cg-loading");
    imgEl.removeAttribute("src");
  }

  function applyAssetSlot(imgEl, slotType, slotKey, opts) {
    if (!imgEl) return;
    if (!slotKey) {
      clearAssetSlot(imgEl);
      imgEl.alt = "";
      return;
    }
    const baseMap = CFG.assetSlots[slotType] || {};
    const primary =
      baseMap[slotKey] ||
      (slotType === "scenes" && CFG.assetSlots.endings ? CFG.assetSlots.endings[slotKey] : "");
    if (!primary) return;

    const stem = primary.replace(/\.(png|webp|jpg|jpeg)$/i, "");
    const primaryExt = (primary.match(/\.(png|webp|jpg|jpeg)$/i) || [".png"])[0].toLowerCase();
    const fallbacks = [primaryExt, ".png", ".webp", ".jpg"].filter((v, i, a) => a.indexOf(v) === i);

    const preventFlash = Boolean(opts && opts.preventFlash);
    const slotTag = slotType + ":" + slotKey;
    const token = String((Number(imgEl.dataset.assetLoadToken) || 0) + 1);
    imgEl.dataset.assetLoadToken = token;

    if (preventFlash) {
      if (imgEl.dataset.loadedSlotKey === slotTag && imgEl.complete && imgEl.naturalWidth > 0) {
        imgEl.classList.remove("is-img-loading");
        if (imgEl.parentElement) imgEl.parentElement.classList.remove("is-cg-loading");
        return;
      }
      imgEl.dataset.loadedSlotKey = "";
      imgEl.onload = null;
      imgEl.onerror = null;
      imgEl.classList.add("is-img-loading");
      if (imgEl.parentElement) imgEl.parentElement.classList.add("is-cg-loading");
      imgEl.removeAttribute("src");
    }

    let idx = 0;
    const finishLoad = () => {
      if (imgEl.dataset.assetLoadToken !== token) return;
      imgEl.dataset.loadedSlotKey = slotTag;
      const reveal = () => {
        if (imgEl.dataset.assetLoadToken !== token) return;
        imgEl.classList.remove("is-img-loading");
        if (imgEl.parentElement) imgEl.parentElement.classList.remove("is-cg-loading");
      };
      if (preventFlash && typeof imgEl.decode === "function") {
        imgEl.decode().then(reveal, reveal);
      } else {
        reveal();
      }
    };

    imgEl.onload = finishLoad;
    imgEl.onerror = function () {
      if (imgEl.dataset.assetLoadToken !== token) return;
      idx += 1;
      if (idx < fallbacks.length) {
        imgEl.src = stem + fallbacks[idx];
      } else {
        imgEl.onerror = null;
        if (slotType === "endings" || slotType === "scenes") {
          const phSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 960 540'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#191e28'/><stop offset='1' stop-color='#0e1218'/></linearGradient></defs><rect width='960' height='540' fill='url(#g)'/><rect x='26' y='26' width='908' height='488' rx='14' fill='none' stroke='#c9ae7a' stroke-opacity='0.35' stroke-width='2' stroke-dasharray='8 6'/><text x='480' y='252' text-anchor='middle' fill='#e8dcc4' font-size='28' font-family='serif' font-weight='700'>實景插圖待匯入</text><text x='480' y='296' text-anchor='middle' fill='#a99e8a' font-size='18' font-family='sans-serif'>Flow 工作台已預留槽位：${slotKey}</text></svg>`;
          imgEl.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(phSvg);
        }
        if (preventFlash) {
          imgEl.classList.remove("is-img-loading");
          if (imgEl.parentElement) imgEl.parentElement.classList.remove("is-cg-loading");
        }
      }
    };
    imgEl.src = stem + fallbacks[0];
    if (preventFlash && imgEl.complete && imgEl.naturalWidth > 0) {
      finishLoad();
    }
  }

  function interpolate(text) {
    if (!text) return "";
    return text
      .replace(/\{\{playerName\}\}/g, state ? state.playerName : CFG.defaultPlayerName)
      .replace(/\{\{roleName\}\}/g, state ? state.roleLabel : "警消（EMT）");
  }

  function clamp(num, min, max) {
    return Math.max(min, Math.min(max, num));
  }

  // 跨卷次通用指標標籤與裝備目錄讀取器（支援未來搬運摔傷／給藥錯誤等劇本自訂覆寫）
  function getStatLabels() {
    return Object.assign(
      {
        safety: "安全防護",
        control: "現場掌控",
        team: "團隊協作",
        calm: "冷靜抗壓",
        mastery: "考點落實",
        stress: "壓力負荷"
      },
      activeCase.statLabels || {}
    );
  }

  function getPpeCatalog() {
    return Array.isArray(activeCase.ppeCatalog) && activeCase.ppeCatalog.length ? activeCase.ppeCatalog : CFG.ppeCatalog;
  }

  function getPpeStatusText(st, isSummary) {
    const map = activeCase.ppeStatusLabels || { on: "已著裝", off: "未檢", unavailable: "無餘件" };
    if (isSummary) {
      if (st === "on") return map.on || "已著裝";
      if (st === "unavailable") return map.unavailableLong || "警消優先／無餘件";
      return map.offLong || "未著裝";
    }
    return map[st] || (st === "on" ? "已落實" : "未檢");
  }

  function syncCompassSvgLabels() {
    const events = activeCase.wheelEvents || [];
    events.forEach((ev) => {
      const mainEl = $("compass-main-" + ev.id);
      if (mainEl) mainEl.textContent = ev.shortTitle || ev.title;
    });
  }

  function syncBrandSubtitles() {
    const volLabel = `${activeCase.volumeTag || ""}《${activeCase.shortTitle || activeCase.title}》`;
    if ($("brand-sub")) $("brand-sub").textContent = `${CFG.appSubtitleEn}・${volLabel}`;
    if ($("hero-subtitle")) $("hero-subtitle").textContent = "全部弟兄，平安回家";
    if ($("summary-tag")) $("summary-tag").textContent = `${CFG.appTitle}・${activeCase.volumeTag || "演練"}結算評語`;
    if ($("ppe-panel-label")) $("ppe-panel-label").textContent = "本趟現場紀錄（完成處置翻牌解鎖）";
    syncCompassSvgLabels();
  }

  function loadUiPrefs() {
    return STORAGE.loadUiPrefs();
  }

  function saveUiPrefs(patch) {
    return STORAGE.saveUiPrefs(patch);
  }

  function getPartForCaseId(caseId) {
    const catalog = Array.isArray(CFG.seriesCatalog) ? CFG.seriesCatalog : [];
    const hit = catalog.find((item) => item.id === caseId);
    if (hit && hit.part) return hit.part;
    const idx = CASES.findIndex((c) => c.id === caseId);
    return idx >= 5 ? "part2" : "part1";
  }

  function selectActiveCase(caseId, shouldPersist) {
    const target = getCaseById(caseId);
    if (!target) return;
    activeCase = target;
    activeLaunchPart = getPartForCaseId(activeCase.id);
    codexViewCaseId = activeCase.id;
    codexViewPart = activeLaunchPart;
    selectedTitleRoleId = activeCase.roles[0].id;
    instructor.wheelLock = "random";
    syncBrandSubtitles();
    if (shouldPersist) {
      saveUiPrefs({ activeCaseId: activeCase.id });
    }
  }

  function getStressMeta(val) {
    return SUMMARY.getStressMeta(val);
  }

  function getScoreGrade(val) {
    return SUMMARY.getScoreGrade(val);
  }

  function getFiveAxisMetrics() {
    const lbl = getStatLabels();
    const totalComp = Array.isArray(activeCase.competencies) && activeCase.competencies.length ? activeCase.competencies.length : 5;
    const mastery = clamp(Math.round((state.competenciesHit.length / totalComp) * 100), 0, 100);
    const calm = clamp(100 - state.stats.stress, 0, 100);
    return [
      { id: "safety", label: lbl.safety, value: state.stats.safety },
      { id: "control", label: lbl.control, value: state.stats.control },
      { id: "team", label: lbl.team, value: state.stats.team },
      { id: "calm", label: lbl.calm, value: calm },
      { id: "mastery", label: lbl.mastery, value: mastery }
    ];
  }

  function renderSummaryRadarSvg(axes, endedViaBE) {
    return SUMMARY.renderSummaryRadarSvg(axes, endedViaBE);
  }

  // -------------------------------------------------------------------------
  // 高壓體感特效、打字機控制與進門前找碴計時器
  // -------------------------------------------------------------------------
  let typewriterTimer = null;
  let typewriterFullText = "";
  let hazardTimedMode = false;
  let hazardSecondsLeft = 8;
  let hazardExpired = false;
  let hazardInterval = null;
  let prevStressTier = "low";
  let muteHintShown = false;
  let muteHintTimer = null;
  let crisisInterval = null;
  let crisisSecondsLeft = 0;
  let crisisTimerNodeId = null;
  let crisisUrgedNodes = {};

  function clearTypewriter(fillNow) {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    const dlgEl = $("dialogue-text");
    if (dlgEl) {
      dlgEl.classList.remove("is-typing");
      if (fillNow && typewriterFullText) {
        dlgEl.textContent = typewriterFullText;
      }
    }
  }

  function setDialogueText(fullText, useTypewriter) {
    clearTypewriter(false);
    typewriterFullText = fullText || "";
    const dlgEl = $("dialogue-text");
    if (!dlgEl) return;
    const reduced = AUDIO && AUDIO.isReducedMotion();
    if (!useTypewriter || reduced || typewriterFullText.length < 4) {
      dlgEl.textContent = typewriterFullText;
      return;
    }
    dlgEl.textContent = "";
    dlgEl.classList.add("is-typing");
    let idx = 0;
    typewriterTimer = setInterval(() => {
      idx += 2;
      if (idx >= typewriterFullText.length) {
        clearTypewriter(true);
      } else {
        dlgEl.textContent = typewriterFullText.slice(0, idx);
      }
    }, 24);
  }

  function stopHazardTimer() {
    if (hazardInterval) {
      clearInterval(hazardInterval);
      hazardInterval = null;
    }
  }

  function computeDisplayBpm(stressVal) {
    const s = clamp(Number(stressVal) || 0, 0, 100);
    if (s <= 35) return 68 + Math.round(s * 0.45); // 68–84 bpm
    if (s < 70) return 88 + Math.round((s - 36) * 0.72); // 88–112 bpm
    return 116 + Math.round((s - 70) * 0.8); // 116–140 bpm
  }

  function showMuteHintOnce() {
    if (muteHintShown || !AUDIO || !AUDIO.getPrefs().muted) return;
    muteHintShown = true;
    const toast = $("mute-hint-toast");
    if (!toast) return;
    toast.classList.remove("hidden");
    if (muteHintTimer) clearTimeout(muteHintTimer);
    muteHintTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 4200);
  }

  function isSuddenCrisisNode(nodeId) {
    if (!activeCase || !Array.isArray(activeCase.wheelEvents) || !nodeId) return false;
    return activeCase.wheelEvents.some((ev) => ev.targetNode === nodeId);
  }

  function stopCrisisTimer(hideUrge) {
    if (crisisInterval) {
      clearInterval(crisisInterval);
      crisisInterval = null;
    }
    crisisTimerNodeId = null;
    const bar = $("crisis-timer-bar");
    if (bar) {
      bar.classList.add("hidden");
      bar.classList.remove("is-urgent");
    }
    if (hideUrge && $("crisis-urge-note")) {
      $("crisis-urge-note").classList.add("hidden");
      $("crisis-urge-note").textContent = "";
    }
  }

  function startCrisisTimerIfNeeded(nodeId) {
    stopCrisisTimer(false);
    const urgeEl = $("crisis-urge-note");
    if (
      !state ||
      state.pendingResponse ||
      !isSuddenCrisisNode(nodeId) ||
      instructor.disableCrisisTimer ||
      crisisUrgedNodes[nodeId]
    ) {
      if (urgeEl && !crisisUrgedNodes[nodeId]) {
        urgeEl.classList.add("hidden");
        urgeEl.textContent = "";
      }
      return;
    }

    const isHighStress = Boolean(state.stats && state.stats.stress >= 70);
    const totalSec = isHighStress
      ? Math.max(3, Number(CFG.highStressCrisisTimerSeconds) || 10)
      : Math.max(3, Number(CFG.crisisTimerSeconds) || 15);
    crisisSecondsLeft = totalSec;
    crisisTimerNodeId = nodeId;
    const bar = $("crisis-timer-bar");
    const secEl = $("crisis-timer-sec");
    const fillEl = $("crisis-timer-fill");
    const lblEl = $("crisis-timer-label");
    if (!bar || !secEl || !fillEl) return;

    if (lblEl) {
      if (isHighStress) {
        lblEl.innerHTML = `高壓突發迫近・隧道視野警戒 <span class="crisis-high-stress-tag">高壓縮時 ${totalSec}s</span>`;
      } else {
        lblEl.textContent = "突發狀況迫近・請迅速決斷";
      }
    }
    secEl.textContent = `${crisisSecondsLeft}s`;
    fillEl.style.width = "100%";
    bar.classList.remove("hidden", "is-urgent");
    bar.classList.toggle("is-high-stress", isHighStress);

    crisisInterval = setInterval(() => {
      if (
        !state ||
        state.nodeId !== crisisTimerNodeId ||
        state.pendingResponse ||
        $("screen-play").classList.contains("hidden") ||
        instructor.disableCrisisTimer
      ) {
        stopCrisisTimer(false);
        return;
      }
      crisisSecondsLeft -= 1;
      if (crisisSecondsLeft <= 0) {
        stopCrisisTimer(false);
        crisisUrgedNodes[nodeId] = true;
        const deltas = applyEffects({ stats: { control: -5, stress: 8 } });
        if (urgeEl) {
          urgeEl.textContent = "「快一點！現場已經撐不住了！」猶豫拖慢了反應節奏（掌控 -5、壓力 +8）— 立刻做出處置！";
          urgeEl.classList.remove("hidden");
        }
        saveGameSnapshot();
        renderHUD(deltas);
        triggerCrisisShake();
        if (AUDIO) {
          AUDIO.playSfx("crisisImpact");
          AUDIO.vibrateImpact([60, 75, 50]);
        }
        return;
      }
      secEl.textContent = `${crisisSecondsLeft}s`;
      fillEl.style.width = `${Math.max(0, Math.round((crisisSecondsLeft / totalSec) * 100))}%`;
      if (crisisSecondsLeft <= 5) {
        bar.classList.add("is-urgent");
        if (AUDIO) AUDIO.playSfx("timerTick");
      }
    }, 1000);
  }

  const CALM_STRESS_TRACKS = new Set(["station", "silence", "nighttalk", "finale_dawn", "victory"]);

  function isCalmStressNode(nodeId, node) {
    if (!node) return false;
    if (node.stageMood === "dawn" || node.type === "breathing_calm") return true;
    if (node.musicTrack && CALM_STRESS_TRACKS.has(node.musicTrack)) return true;
    if (node.type === "isbar_order" && (node.scene === "c4_er_triage_counter" || node.stageMood === "er")) {
      return true;
    }
    const calmList =
      (activeCase && activeCase.stationTrackNodes) || ["intro_dispatch", "intro_senior", "node1_prep", "node2a_park"];
    return calmList.includes(nodeId);
  }

  function isStressEffectsSuppressed() {
    if (!state || !activeCase) return false;
    const resp = state.pendingResponse;
    if (resp) {
      if (resp.nextNodeId === "ending_evaluation") return true;
      if (resp.stageMood === "dawn") return true;
      if (resp.musicTrack && CALM_STRESS_TRACKS.has(resp.musicTrack)) return true;
      const nextNode = resp.nextNodeId ? activeCase.nodes[resp.nextNodeId] : null;
      if (isCalmStressNode(resp.nextNodeId, nextNode)) return true;
    }
    const curNode = activeCase.nodes[state.nodeId];
    return isCalmStressNode(state.nodeId, curNode);
  }

  function syncStressEffects() {
    const onPlay = !$("screen-play").classList.contains("hidden");
    const stressFxActive = Boolean(onPlay && !isStressEffectsSuppressed());
    const stressVal = state && state.stats ? state.stats.stress : 0;
    const isHigh = Boolean(stressFxActive && stressVal >= 70);
    const isMid = Boolean(stressFxActive && stressVal >= 40 && stressVal < 70);
    const nextTier = isHigh ? "high" : isMid ? "mid" : "low";
    const tierRank = { low: 0, mid: 1, high: 2 };

    document.body.classList.toggle("mid-stress-alert", isMid);
    document.body.classList.toggle("high-stress-alert", isHigh);

    if (AUDIO && typeof AUDIO.setStressLevel === "function") {
      AUDIO.setStressLevel(stressVal, stressFxActive);
    } else if (AUDIO && typeof AUDIO.setHighStress === "function") {
      AUDIO.setHighStress(isHigh);
    }

    if (stressFxActive && tierRank[nextTier] > tierRank[prevStressTier]) {
      if (AUDIO) AUDIO.vibrateImpact(nextTier === "high" ? [55, 70, 45] : [35, 55, 25]);
      showMuteHintOnce();
    }
    prevStressTier = stressFxActive ? nextTier : "low";
  }

  function triggerCrisisShake() {
    if (AUDIO && AUDIO.isReducedMotion()) return;
    const appEl = $("app");
    if (!appEl) return;
    appEl.classList.remove("anim-crisis-shake");
    void appEl.offsetWidth;
    appEl.classList.add("anim-crisis-shake");
    setTimeout(() => appEl.classList.remove("anim-crisis-shake"), 340);
  }

  // -------------------------------------------------------------------------
  // 畫面切換
  // -------------------------------------------------------------------------
  function showScreen(name) {
    clearTypewriter(true);
    if (name !== "play") {
      stopHazardTimer();
      stopCrisisTimer(true);
      if (window.EMS_INSTRUMENTS) {
        window.EMS_INSTRUMENTS.clearTimers();
        window.EMS_INSTRUMENTS.unmountLiveCoDetector($("stage-detector-dock"));
      }
      if ($("choices-container")) $("choices-container").classList.remove("hidden");
    }
    ["title", "play", "be", "summary"].forEach((s) => {
      $("screen-" + s).classList.toggle("hidden", s !== name);
    });
    if (name !== "be") {
      clearAssetSlot($("be-cg-img"));
    }
    if (name !== "summary") {
      clearAssetSlot($("summary-cg-img"));
    }
    if (name !== "play" && window.EMS_SIMS_V6_10 && typeof window.EMS_SIMS_V6_10.clearTimers === "function") {
      window.EMS_SIMS_V6_10.clearTimers();
    }
    const inGame = name !== "title";
    document.body.classList.toggle("is-playing", name === "play");
    document.body.classList.toggle("is-summary", name === "summary");
    $("btn-home").classList.toggle("hidden", !inGame);
    if ($("m-btn-home")) $("m-btn-home").classList.toggle("hidden", !inGame);
    if ($("btn-backlog")) $("btn-backlog").classList.toggle("hidden", name !== "play");
    if ($("m-btn-backlog")) $("m-btn-backlog").classList.toggle("hidden", name !== "play");
    $("btn-undo").classList.toggle("hidden", name !== "play" || !state || state.history.length === 0);

    // 切換畫面時自動收合手機展開中的詳細 HUD
    const hudEl = $("hud-bar");
    if (hudEl) hudEl.classList.remove("is-mobile-expanded");
    if ($("btn-hud-expand")) $("btn-hud-expand").setAttribute("aria-expanded", "false");

    syncStressEffects();

    if (AUDIO && name === "title") {
      prevTrackBeforeNightTalk = null;
      if (typeof AUDIO.stopVoiceClip === "function") AUDIO.stopVoiceClip();
      AUDIO.setTrack("station");
    }
    if (name === "be" || name === "summary" || name === "play") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function spawnInkRipple(x, y) {
    if (!AUDIO || AUDIO.isReducedMotion()) return;
    const dot = document.createElement("div");
    dot.className = "ink-ripple";
    dot.style.left = x + "px";
    dot.style.top = y + "px";
    document.body.appendChild(dot);
    setTimeout(() => {
      if (dot.parentNode) dot.parentNode.removeChild(dot);
    }, 380);
  }

  function syncTrackForNode(nodeId) {
    if (!AUDIO) return;
    const node = activeCase.nodes[nodeId];
    if (node && node.musicTrack) {
      AUDIO.setTrack(node.musicTrack);
      return;
    }
    const calmList = activeCase.stationTrackNodes || ["intro_dispatch", "intro_senior", "node1_prep", "node2a_park"];
    if (calmList.includes(nodeId)) {
      AUDIO.setTrack("station");
    } else if (nodeId === "ending_evaluation") {
      AUDIO.setTrack(activeCase.victoryMusicTrack || "victory");
    } else {
      AUDIO.setTrack("tension");
    }
  }

  function runWithPickAnim(btn, container, sfxName, callback) {
    if (isTransitioning) return;
    if (AUDIO) AUDIO.playSfx(sfxName || "select");

    if (!btn || (AUDIO && AUDIO.isReducedMotion())) {
      callback();
      return;
    }

    isTransitioning = true;
    btn.classList.add("is-picking");
    if (container) {
      container.querySelectorAll(".choice-btn").forEach((b) => {
        if (b !== btn) b.classList.add("is-fading-out");
      });
    }
    setTimeout(() => {
      isTransitioning = false;
      callback();
    }, 115);
  }

  function updateKbdFocus(newIdx) {
    const btns = Array.from(document.querySelectorAll("#choices-container .choice-btn:not(:disabled)"));
    if (btns.length === 0) {
      kbdFocusIdx = -1;
      return;
    }
    kbdFocusIdx = ((newIdx % btns.length) + btns.length) % btns.length;
    btns.forEach((b, i) => b.classList.toggle("is-kbd-focus", i === kbdFocusIdx));
    btns[kbdFocusIdx].scrollIntoView({ block: "nearest", behavior: "smooth" });
    if (AUDIO) AUDIO.playSfx("hover");
    // 若在戰術圖節點，鍵盤上下移動也同步預覽對應站位動線
    const curNode = state ? activeCase.nodes[state.nodeId] : null;
    if (curNode && curNode.type === "tactical") {
      const gid = btns[kbdFocusIdx].dataset.geomId;
      if (gid) {
        state.selectedTacticalSpot = gid;
        refreshTacticalSvgOnly();
      }
    }
  }

  function buildTacticalLabelMap(orderedChoices) {
    const map = {};
    const letters = ["A", "B", "C", "D"];
    (orderedChoices || []).forEach((ch, idx) => {
      if (ch.geomId) map[ch.geomId] = letters[idx] || String(idx + 1);
    });
    return map;
  }

  function buildHazardScanOpts(node) {
    if (!node || !node.hazardScan || !state) return null;
    if (!Array.isArray(state.hazardsFound)) state.hazardsFound = [];
    const cfg = node.hazardScan;
    const reqCount = cfg.requiredCount || 2;
    const bonus = cfg.controlBonus || 15;
    const completed = state.hazardsFound.length >= reqCount;

    const refreshBothMaps = () => {
      refreshTacticalSvgOnly();
      if ($("modal-map-zoom") && !$("modal-map-zoom").classList.contains("hidden")) {
        renderTacticalZoomContent();
      }
    };

    return {
      requiredCount: reqCount,
      controlBonus: bonus,
      controlLabel: getStatLabels().control || "現場掌控",
      foundIds: state.hazardsFound.slice(),
      completed: completed,
      timedMode: hazardTimedMode,
      secondsLeft: hazardSecondsLeft,
      expired: hazardExpired,
      onClickHazard: (hid) => {
        if (!hid || (hazardTimedMode && hazardExpired)) return;
        if (!state.hazardsFound.includes(hid)) {
          state.hazardsFound.push(hid);
          if (AUDIO) AUDIO.playSfx("hazardFound");
          if (state.hazardsFound.length >= reqCount && !state.hazardBonusAwarded) {
            state.hazardBonusAwarded = true;
            state.flags.spottedKnife = true;
            stopHazardTimer();
            const deltas = applyEffects({ stats: { control: bonus } });
            if (AUDIO) AUDIO.playSfx("statUp");
            renderHUD(deltas);
          }
          saveGameSnapshot();
          refreshBothMaps();
        }
      },
      onToggleTimer: () => {
        if (completed) return;
        if (!hazardTimedMode || hazardExpired) {
          hazardTimedMode = true;
          hazardExpired = false;
          hazardSecondsLeft = cfg.timerSeconds || 8;
          stopHazardTimer();
          hazardInterval = setInterval(() => {
            hazardSecondsLeft -= 1;
            if (hazardSecondsLeft <= 0) {
              hazardSecondsLeft = 0;
              hazardExpired = true;
              stopHazardTimer();
            }
            refreshBothMaps();
          }, 1000);
        } else {
          hazardTimedMode = false;
          hazardExpired = false;
          stopHazardTimer();
        }
        refreshBothMaps();
      }
    };
  }

  function isTacticalSvgActiveNode(node) {
    return Boolean(
      node &&
        (node.type === "tactical" ||
          (node.type === "scene_inspect" && node.sceneInspect && node.sceneInspect.cutawayMode === "tactical_svg"))
    );
  }

  function renderTacticalMapElement(node, labelMap, onSelect, opts) {
    const mapId = (node && (node.mapId || (node.sceneInspect && node.sceneInspect.tacticalMapId))) || activeCase.tacticalMapId || "apt4f";
    const skipHz = Boolean(opts && opts.skipHazardScan);
    const mergedOpts = Object.assign({}, opts || {}, { hazardScan: skipHz ? null : buildHazardScanOpts(node) });
    if (typeof window.TACTICAL_MAPS.render === "function") {
      return window.TACTICAL_MAPS.render(mapId, state.roleTier, state.selectedTacticalSpot, labelMap, onSelect, mergedOpts);
    }
    return window.TACTICAL_MAPS.renderApt4F(state.roleTier, state.selectedTacticalSpot, labelMap, onSelect, mergedOpts);
  }

  function openTacticalZoomModal() {
    if (!state) return;
    const node = activeCase.nodes[state.nodeId];
    if (!isTacticalSvgActiveNode(node)) return;
    const zoomTitleEl = $("map-zoom-title-text");
    if (zoomTitleEl) {
      zoomTitleEl.textContent = node.zoomTitle || activeCase.tacticalZoomTitle || "全尺寸配置圖";
    }
    renderTacticalZoomContent();
    openModal("modal-map-zoom");
  }

  function renderTacticalZoomContent() {
    if (!state) return;
    const node = activeCase.nodes[state.nodeId];
    if (!isTacticalSvgActiveNode(node)) return;
    const rawChoices = node.roleChoices ? node.roleChoices[state.roleTier] : node.choices;
    const ordered = getShuffledItems(`${state.nodeId}_${state.roleTier}`, rawChoices);
    const labelMap = buildTacticalLabelMap(ordered);
    const zoomBody = $("map-zoom-body");
    if (!zoomBody) return;
    zoomBody.innerHTML = "";
    const skipHz = node.type === "scene_inspect";
    zoomBody.appendChild(
      renderTacticalMapElement(
        node,
        labelMap,
        (clickedGid) => {
          if (AUDIO) AUDIO.playSfx("mapSpot");
          state.selectedTacticalSpot = clickedGid;
          renderTacticalZoomContent();
          renderCurrentNode();
        },
        { isZoomed: true, skipHazardScan: skipHz }
      )
    );
  }

  function refreshTacticalSvgOnly() {
    if (!state) return;
    const node = activeCase.nodes[state.nodeId];
    if (!isTacticalSvgActiveNode(node)) return;
    const rawChoices = node.roleChoices ? node.roleChoices[state.roleTier] : node.choices;
    const ordered = getShuffledItems(`${state.nodeId}_${state.roleTier}`, rawChoices);
    const labelMap = buildTacticalLabelMap(ordered);
    const tacticalEl = $("stage-tactical");
    tacticalEl.innerHTML = "";
    const skipHz = node.type === "scene_inspect";
    tacticalEl.appendChild(
      renderTacticalMapElement(
        node,
        labelMap,
        (clickedGid) => {
          if (AUDIO) AUDIO.playSfx("mapSpot");
          state.selectedTacticalSpot = clickedGid;
          renderCurrentNode();
        },
        { isZoomed: false, onZoom: openTacticalZoomModal, skipHazardScan: skipHz }
      )
    );
  }

  // -------------------------------------------------------------------------
  // 開局畫面渲染（T1：卷宗總覽目錄＋點卷彈出出勤確認抽屜＋快速續玩列）
  // -------------------------------------------------------------------------
  function restoreSavedPlayerName() {
    const inp = $("input-player-name");
    if (!inp) return;
    const savedName = STORAGE.loadPlayerName();
    if (savedName) {
      inp.value = savedName;
    }
  }

  function persistPlayerName(val) {
    STORAGE.savePlayerName(val);
  }

  function getPlayableCasesInPart(partId) {
    return CASES.filter((c) => getPartForCaseId(c.id) === partId);
  }

  function renderLaunchModalContent() {
    const sealEl = $("launch-vol-seal");
    const themeEl = $("launch-theme-pill");
    const titleEl = $("launch-case-title");
    const sumEl = $("launch-case-summary");
    const container = $("role-cards");
    const startBtn = $("btn-start-game");
    const resumeBtn = $("btn-resume-game");

    const partPlayable = getPlayableCasesInPart(activeLaunchPart);
    if (partPlayable.length === 0) {
      const parts = Array.isArray(CFG.seriesParts) ? CFG.seriesParts : [];
      const partMeta = parts.find((p) => p.id === activeLaunchPart) || {
        label: "進階終章篇",
        rangeLabel: "卷六～十"
      };
      if (sealEl) sealEl.textContent = partMeta.rangeLabel || "後續篇幅";
      if (themeEl) themeEl.textContent = "依序籌備中";
      if (titleEl) titleEl.textContent = `${partMeta.label}（${partMeta.rangeLabel}）`;
      if (sumEl) {
        sumEl.textContent = "本篇幅卷宗將於後續里程碑依序上線；請切回「基礎防線篇（卷一～五）」選擇已開放卷宗出勤演練。";
      }
      if (container) {
        container.innerHTML = `<div class="launch-role-upcoming" role="note">本篇幅卷宗籌備中，開放後將同步提供「警消（EMT）」與「救護協勤」雙執勤身分。</div>`;
      }
      if (startBtn) {
        startBtn.disabled = true;
        startBtn.textContent = "本篇卷宗籌備中";
      }
      if (resumeBtn) {
        resumeBtn.classList.add("hidden");
      }
      return;
    }

    if (getPartForCaseId(activeCase.id) !== activeLaunchPart) {
      selectActiveCase(partPlayable[0].id, false);
    }
    if (!activeCase.roles.some((r) => r.id === selectedTitleRoleId)) {
      selectedTitleRoleId = activeCase.roles[0].id;
    }

    if (sealEl) sealEl.textContent = activeCase.volumeTag || "卷宗";
    if (themeEl) themeEl.textContent = activeCase.themeBadge || "安全演練";
    if (titleEl) titleEl.textContent = activeCase.title || "";
    if (sumEl) sumEl.textContent = activeCase.summary || activeCase.subtitle || "";

    if (container) {
      container.innerHTML = "";
      activeCase.roles.forEach((role) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "role-card" + (role.id === selectedTitleRoleId ? " is-selected" : "");
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", role.id === selectedTitleRoleId ? "true" : "false");
        btn.dataset.roleId = role.id;
        btn.innerHTML = `
          <div class="role-card-head">
            <span class="role-card-title">${role.label}</span>
            <span class="role-card-tier">${role.badge}</span>
          </div>
          <p class="role-card-desc">${role.summary}</p>
        `;
        btn.addEventListener("click", () => {
          selectedTitleRoleId = role.id;
          if (AUDIO) AUDIO.playSfx("hover");
          renderLaunchModalContent();
        });
        container.appendChild(btn);
      });
    }

    if (startBtn) {
      startBtn.disabled = false;
      startBtn.textContent = "開始出勤演練 →";
    }

    const saved = loadSavedGame(activeCase.id);
    if (resumeBtn) {
      if (saved) {
        resumeBtn.classList.remove("hidden");
        resumeBtn.textContent = `繼續${activeCase.volumeTag}勤務（${saved.playerName}｜${saved.roleLabel}）`;
      } else {
        resumeBtn.classList.add("hidden");
      }
    }
  }

  function findLatestSavedCase() {
    let latestSaved = loadSavedGame(activeCase.id);
    let latestCase = latestSaved ? activeCase : null;
    if (!latestSaved) {
      for (let i = 0; i < CASES.length; i++) {
        const s = loadSavedGame(CASES[i].id);
        if (s) {
          latestSaved = s;
          latestCase = CASES[i];
          break;
        }
      }
    }
    return latestSaved && latestCase ? { saved: latestSaved, caseObj: latestCase } : null;
  }

  function autoPickLaunchPart() {
    // 自動定位至上次遊玩或下一個尚未通關之可遊玩卷次所屬篇幅
    const latest = findLatestSavedCase();
    if (latest && latest.caseObj) {
      activeLaunchPart = getPartForCaseId(latest.caseObj.id);
      return;
    }
    const nextUncleared = CASES.find((c) => loadCodex(c.id).clearedTiers.length === 0);
    if (nextUncleared) {
      activeLaunchPart = getPartForCaseId(nextUncleared.id);
      return;
    }
    activeLaunchPart = getPartForCaseId(activeCase.id);
  }

  function renderVolumeListInModal() {
    const volContainer = $("volume-cards");
    if (!volContainer) return;
    volContainer.innerHTML = "";

    const partsWrap = $("launch-part-switcher");
    const parts = Array.isArray(CFG.seriesParts) && CFG.seriesParts.length
      ? CFG.seriesParts
      : [
          { id: "part1", label: "基礎防線篇", rangeLabel: "卷一～五" },
          { id: "part2", label: "進階終章篇", rangeLabel: "卷六～十" }
        ];
    if (partsWrap) {
      partsWrap.innerHTML = parts
        .map(
          (pt) => `
          <button type="button" class="part-tab-btn ${activeLaunchPart === pt.id ? "is-active" : ""}" data-launch-part="${pt.id}" role="tab" aria-selected="${activeLaunchPart === pt.id ? "true" : "false"}">
            <span>${pt.label}</span>
            <span class="part-tab-range">${pt.rangeLabel}</span>
          </button>`
        )
        .join("");
      partsWrap.querySelectorAll("[data-launch-part]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextPart = btn.dataset.launchPart;
          if (activeLaunchPart === nextPart) return;
          activeLaunchPart = nextPart;
          if (AUDIO) AUDIO.playSfx("hover");
          // 若目標篇幅已有可玩卷次，切換後若目前 activeCase 不在此篇則自動選該篇第一卷；否則同步更新身分卡與行動按鈕狀態
          const partPlayable = getPlayableCasesInPart(activeLaunchPart);
          if (partPlayable.length > 0 && getPartForCaseId(activeCase.id) !== activeLaunchPart) {
            selectActiveCase(partPlayable[0].id, true);
            renderTitleScreen();
            return;
          }
          renderVolumeListInModal();
          renderLaunchModalContent();
        });
      });
    }

    const loadedMap = {};
    CASES.forEach((c) => {
      loadedMap[c.id] = c;
    });
    const catalog = Array.isArray(CFG.seriesCatalog) && CFG.seriesCatalog.length
      ? CFG.seriesCatalog
      : CASES.map((c, idx) => ({ num: idx + 1, part: idx < 5 ? "part1" : "part2", id: c.id }));

    const partEntries = catalog.filter((entry) => (entry.part || (entry.num <= 5 ? "part1" : "part2")) === activeLaunchPart);
    partEntries.forEach((entry) => {
      const c = loadedMap[entry.id];
      if (!c) {
        const card = document.createElement("div");
        card.className = "volume-card is-upcoming";
        card.setAttribute("role", "listitem");
        card.dataset.caseId = entry.id;
        card.innerHTML = `
          <div class="volume-card-head">
            <span class="volume-tag-group">
              <span class="volume-seal">${entry.volumeTag || "卷宗"}</span>
              <span class="volume-theme-pill">${entry.themeBadge || "安全演練"}</span>
            </span>
            <span class="volume-upcoming-pill">依序籌備中</span>
          </div>
          <div class="volume-card-title">${entry.title || ""}</div>
          <p class="volume-card-summary">${entry.dispatchTeaser || "新卷劇本與實景互動籌備中，將於後續里程碑依序上線。"}</p>
        `;
        volContainer.appendChild(card);
        return;
      }

      const isSel = c.id === activeCase.id;
      const cx = loadCodex(c.id);
      const hasSave = Boolean(loadSavedGame(c.id));
      const totalEv = (c.wheelEvents || []).length;
      const totalBe = Object.keys(c.badEndings || {}).length;
      const emtOk = cx.clearedTiers.includes("emt");
      const volOk = cx.clearedTiers.includes("volunteer");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "volume-card" + (isSel ? " is-selected" : "");
      btn.dataset.caseId = c.id;
      btn.innerHTML = `
        <div class="volume-card-head">
          <span class="volume-tag-group">
            <span class="volume-seal">${c.volumeTag || "卷宗"}</span>
            <span class="volume-theme-pill">${c.themeBadge || "安全演練"}</span>
            ${hasSave ? '<span class="volume-save-pill">有進度</span>' : ""}
          </span>
          <span class="volume-launch-cue" aria-hidden="true">${isSel ? "已選取" : "點選"}</span>
        </div>
        <div class="volume-card-title">${c.title}</div>
        <p class="volume-card-summary">${c.summary || c.subtitle || ""}</p>
        <div class="volume-progress-row">
          <span class="vol-stat-chip ${emtOk ? "is-cleared" : ""}">${emtOk ? UI_ICONS.check : ""}<span>警消${emtOk ? "已通關" : "未通關"}</span></span>
          <span class="vol-stat-chip ${volOk ? "is-cleared" : ""}">${volOk ? UI_ICONS.check : ""}<span>協勤${volOk ? "已通關" : "未通關"}</span></span>
          <span class="vol-stat-chip">突發 ${cx.eventIds.length}/${totalEv}</span>
          <span class="vol-stat-chip">復盤 ${cx.beIds.length}/${totalBe}</span>
        </div>
      `;
      btn.addEventListener("click", () => {
        selectActiveCase(c.id, true);
        if (AUDIO) AUDIO.playSfx("select");
        renderVolumeListInModal();
        renderLaunchModalContent();
        renderTitleScreen();
      });
      volContainer.appendChild(btn);
    });
  }

  function renderTitleScreen() {
    syncBrandSubtitles();
    restoreSavedPlayerName();

    // 封面背景圖（套用 title_key_visual 槽位，若載入異常自動回退 station_night）
    const titleBg = $("title-bg-img");
    if (titleBg) {
      applyAssetSlot(titleBg, "scenes", "title_key_visual");
    }

    // 1) 繼續勤務選單項（有任一卷未完存檔時顯示並置頂）
    const resumeMenuBtn = $("btn-title-resume");
    const resumeSub = $("title-resume-sub");
    const volMenuBtn = $("btn-title-volumes");
    const latest = findLatestSavedCase();
    if (resumeMenuBtn && resumeSub) {
      if (latest) {
        resumeMenuBtn.classList.remove("hidden");
        resumeMenuBtn.dataset.caseId = latest.caseObj.id;
        resumeSub.textContent = `${latest.caseObj.volumeTag}・${latest.saved.playerName}`;
        if (volMenuBtn) volMenuBtn.classList.remove("is-featured");
      } else {
        resumeMenuBtn.classList.add("hidden");
        if (volMenuBtn) volMenuBtn.classList.add("is-featured");
      }
    }

    // 2) 分隊夜話解鎖進度提示
    const unlockedCount = NIGHT_TALKS.filter((nt) => isNightTalkUnlockedByClear(nt)).length;
    const ntSub = $("title-nighttalks-sub");
    if (ntSub) {
      ntSub.textContent = instructor.unlocked && unlockedCount < NIGHT_TALKS.length
        ? `教官預覽 ${NIGHT_TALKS.length}/${NIGHT_TALKS.length}`
        : `已解鎖 ${unlockedCount}/${NIGHT_TALKS.length}`;
    }
    const mNtState = $("m-nighttalks-state");
    if (mNtState) {
      mNtState.textContent = `已解鎖 ${unlockedCount}/${NIGHT_TALKS.length}`;
    }

    // 3) 卷宗數量與版本標記
    const volSub = $("title-volumes-sub");
    if (volSub) {
      const clearedVols = CASES.filter((c) => loadCodex(c.id).clearedTiers.length > 0).length;
      volSub.textContent = clearedVols > 0 ? `已通關 ${clearedVols}/${CASES.length} 卷` : `共 ${CASES.length} 卷演練`;
    }
    const verTag = $("title-version-tag");
    if (verTag) {
      verTag.textContent = `v${CFG.version}・支援離線自學與課堂投影`;
    }
    const dmBtn = $("btn-title-drug-manual");
    if (dmBtn) {
      const dmUnlocked =
        Boolean(instructor.unlocked) ||
        (loadCodex("case07_breath_page").clearedTiers || []).length > 0;
      dmBtn.classList.toggle("hidden", !dmUnlocked);
    }

    // 4) 同步整合出勤抽屜內的卷宗清單與身分區塊
    renderVolumeListInModal();
    renderLaunchModalContent();
  }

  // -------------------------------------------------------------------------
  // HUD 狀態列與四項個人防護裝備欄渲染
  // -------------------------------------------------------------------------
  function renderHUD(deltas) {
    if (!state) return;
    $("hud-player-name").textContent = state.playerName;
    $("hud-role-pill").textContent = state.roleLabel;

    const node = activeCase.nodes[state.nodeId];
    $("hud-chapter").textContent = node ? node.chapter : activeCase.title;

    const statLabels = getStatLabels();
    ["safety", "control", "team", "stress"].forEach((k) => {
      const lblEl = $("label-" + k);
      if (lblEl && statLabels[k]) lblEl.textContent = statLabels[k];
      const val = state.stats[k];
      $("val-" + k).textContent = String(val);
      $("bar-" + k).style.width = val + "%";

      if (k === "stress") {
        const sm = getStressMeta(val);
        const stressBox = $("stat-item-stress");
        const stressTag = $("hud-stress-tag");
        const stressBar = $("bar-stress");
        if (stressBox) {
          stressBox.classList.remove("stress-low", "stress-mid", "stress-high");
          stressBox.classList.add("stress-" + sm.tier);
        }
        if (stressTag) stressTag.textContent = sm.shortTag;
        if ($("hud-bpm-text")) $("hud-bpm-text").textContent = `${computeDisplayBpm(val)} bpm`;
        if (stressBar) {
          stressBar.className = "stat-fill " + sm.barClass;
          stressBar.style.width = val + "%";
        }
      }

      const deltaEl = $("delta-" + k);
      deltaEl.className = "stat-delta";
      deltaEl.textContent = "";
      if (deltas && typeof deltas[k] === "number" && deltas[k] !== 0) {
        const d = deltas[k];
        deltaEl.textContent = (d > 0 ? "+" : "") + d;
        // 壓力值上升視為負面，下降視為正面
        const isGood = k === "stress" ? d < 0 : d > 0;
        deltaEl.classList.add(isGood ? "show-pos" : "show-neg");
        setTimeout(() => {
          deltaEl.className = "stat-delta";
        }, 1400);
      }
    });

    // 渲染四項「1A 盲盒翻牌」現場紀錄徽章（未做到前隱藏名稱防劇透，做對當場翻牌亮燈；教官開提詞可預覽）
    const ppePanelLbl = $("ppe-panel-label");
    if (ppePanelLbl) ppePanelLbl.textContent = "本趟現場紀錄（完成處置翻牌解鎖）";
    const rack = $("ppe-rack");
    rack.innerHTML = "";
    const LOCK_ICO = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1"/></svg>`;
    const nextSnap = {};
    getPpeCatalog().forEach((item, idx) => {
      const st = state.ppe[item.id] || "off";
      nextSnap[item.id] = st;
      const isRevealed = st === "on" || st === "unavailable";
      const isHintPreview = !isRevealed && instructor.showHints;
      const justFlipped = isRevealed && prevPpeSnapshot[item.id] === "off";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.dataset.ppeId = item.id;
      const statusText = getPpeStatusText(st, false);

      if (!isRevealed && !isHintPreview) {
        btn.className = "ppe-badge state-off is-blind";
        btn.title = "尚未解鎖的現場關鍵處置（做出正確安全處置後自動翻牌顯示）";
        btn.innerHTML = `${LOCK_ICO}<span>紀錄 ${idx + 1}</span>`;
        btn.addEventListener("click", () => {
          openInfoModal(
            `現場紀錄槽 ${idx + 1}（尚未解鎖）`,
            `<p><strong>目前狀態：</strong>尚未觸發</p>
             <p>為避免提前洩漏本卷考點，關鍵安全處置於行動前保持隱藏；當你在現場做出正確處置時，此徽章將即時翻牌亮燈並記錄詳情。</p>`
          );
        });
      } else if (isHintPreview) {
        btn.className = "ppe-badge state-off is-hint-preview";
        btn.title = `[教官預覽] ${item.name}（尚未落實）`;
        btn.innerHTML = `${PPE_ICONS[item.icon] || ""}<span>${item.shortName}</span>`;
        btn.addEventListener("click", () => {
          openInfoModal(
            `[教官預覽] ${item.name}`,
            `<p><strong>目前狀態：</strong>${statusText}（學員端隱藏防劇透）</p>
             <p><strong>實務原則：</strong>${item.desc}</p>`
          );
        });
      } else {
        btn.className = "ppe-badge state-" + st + (justFlipped ? " is-just-flipped" : "");
        btn.title = `${item.name}（${statusText}）— 點擊檢視紀錄`;
        btn.innerHTML = `${PPE_ICONS[item.icon] || ""}<span>${item.shortName}</span>`;
        btn.addEventListener("click", () => {
          const note = state.ppeNotes[item.id] || (st === "on" ? "已完成確認並落實。" : "本趟不適用。");
          openInfoModal(
            `已解鎖現場紀錄：${item.name}`,
            `<p><strong>目前狀態：</strong>${statusText}</p>
             <p><strong>本趟紀錄：</strong>${note}</p>
             <p><strong>實務原則：</strong>${item.desc}</p>`
          );
        });
      }
      rack.appendChild(btn);
    });
    prevPpeSnapshot = nextSnap;

    // 同步手機單行迷你 HUD 數值與紀錄完成數
    const shortMap = {
      safety: (statLabels.safety || "安全防護").slice(0, 2),
      control: (statLabels.control || "現場掌控").slice(-2),
      team: (statLabels.team || "團隊協作").slice(-2)
    };
    if ($("m-lbl-safety")) $("m-lbl-safety").textContent = shortMap.safety;
    if ($("m-lbl-control")) $("m-lbl-control").textContent = shortMap.control;
    if ($("m-lbl-team")) $("m-lbl-team").textContent = shortMap.team;
    if ($("m-val-safety")) $("m-val-safety").textContent = String(state.stats.safety);
    if ($("m-val-control")) $("m-val-control").textContent = String(state.stats.control);
    if ($("m-val-team")) $("m-val-team").textContent = String(state.stats.team);
    if ($("m-val-stress")) $("m-val-stress").textContent = String(state.stats.stress);
    const mSm = getStressMeta(state.stats.stress);
    if ($("m-stress-tag")) $("m-stress-tag").textContent = mSm.shortTag;
    if ($("m-chip-stress")) {
      $("m-chip-stress").classList.remove("stress-low", "stress-mid", "stress-high");
      $("m-chip-stress").classList.add("stress-" + mSm.tier);
    }
    const ppeCat = getPpeCatalog();
    const ppeOnCount = ppeCat.filter((it) => state.ppe[it.id] === "on").length;
    if ($("m-ppe-count")) $("m-ppe-count").textContent = `紀錄 ${ppeOnCount}/${ppeCat.length}`;

    $("btn-undo").classList.toggle("hidden", state.history.length === 0);
    syncStressEffects();
  }

  // -------------------------------------------------------------------------
  // 快照記錄與一鍵回溯
  // -------------------------------------------------------------------------
  function pushHistory() {
    if (!state) return;
    const snap = JSON.parse(
      JSON.stringify({
        nodeId: state.nodeId,
        stats: state.stats,
        ppe: state.ppe,
        ppeNotes: state.ppeNotes,
        prepDoneIds: state.prepDoneIds,
        flags: state.flags,
        competenciesHit: state.competenciesHit,
        mistakes: state.mistakes,
        hazardsFound: state.hazardsFound || [],
        hazardBonusAwarded: Boolean(state.hazardBonusAwarded),
        drawnEventId: state.drawnEventId,
        selectedTacticalSpot: state.selectedTacticalSpot
      })
    );
    state.history.push(snap);
    if (state.history.length > 20) state.history.shift();
  }

  function rewindOneStep() {
    if (!state || state.history.length === 0) return;
    const prev = state.history.pop();
    state.nodeId = prev.nodeId;
    state.stats = prev.stats;
    state.ppe = prev.ppe;
    state.ppeNotes = prev.ppeNotes;
    state.prepDoneIds = prev.prepDoneIds;
    state.flags = prev.flags;
    state.competenciesHit = prev.competenciesHit;
    state.mistakes = prev.mistakes;
    state.hazardsFound = Array.isArray(prev.hazardsFound) ? prev.hazardsFound : [];
    state.hazardBonusAwarded = Boolean(prev.hazardBonusAwarded);
    state.rewindCount = (state.rewindCount || 0) + 1;
    state.drawnEventId = prev.drawnEventId;
    state.selectedTacticalSpot = prev.selectedTacticalSpot;
    state.isbarPickedIds = [];
    sceneInspectStep = "inspect";
    o2SimState = null;
    actionSimState = null;
    triageSimState = null;
    tourniquetSimState = null;
    sequenceBenchState = null;
    drugManualSimState = null;
    formAuditState = null;
    pedsPatState = null;
    drivingHazardState = null;
    tactical25dState = null;
    breathingCalmState = null;
    state.pendingResponse = null;
    state.activeBE = null;
    state.isEnded = false;
    crisisUrgedNodes = {};
    stopCrisisTimer(true);
    saveGameSnapshot();
    showScreen("play");
    renderCurrentNode();
  }

  // -------------------------------------------------------------------------
  // 套用數值與狀態變化
  // -------------------------------------------------------------------------
  function applyEffects(eff) {
    if (!eff) return null;
    const deltas = {};
    if (eff.stats) {
      ["safety", "control", "team", "stress"].forEach((k) => {
        if (typeof eff.stats[k] === "number") {
          const before = state.stats[k];
          state.stats[k] = clamp(before + eff.stats[k], 0, 100);
          deltas[k] = state.stats[k] - before;
        }
      });
    }
    if (eff.ppeOn) {
      eff.ppeOn.forEach((id) => {
        state.ppe[id] = "on";
      });
    }
    if (eff.ppeUnavailable) {
      eff.ppeUnavailable.forEach((id) => {
        state.ppe[id] = "unavailable";
      });
    }
    if (eff.ppeNote) {
      Object.assign(state.ppeNotes, eff.ppeNote);
    }
    if (eff.flags) {
      Object.assign(state.flags, eff.flags);
    }
    if (eff.competency && !state.competenciesHit.includes(eff.competency)) {
      state.competenciesHit.push(eff.competency);
    }
    if (eff.mistake && !state.mistakes.includes(eff.mistake)) {
      state.mistakes.push(eff.mistake);
    }
    return deltas;
  }

  // -------------------------------------------------------------------------
  // 舞台渲染（2.5D 背景＋大氣 Canvas＋立繪＋戰術圖／實景巡檢＋實機儀器＋R1 無線電）
  // -------------------------------------------------------------------------
  function renderStage(sceneKey, leftKey, rightKey, activeSide, mode, tacticalLabels, isAlarm, explicitMood) {
    applyAssetSlot($("stage-bg"), "scenes", sceneKey || "station_night");

    const spritesEl = $("stage-sprites");
    const tacticalEl = $("stage-tactical");
    const instEl = $("stage-instrument");
    const wheelEl = $("stage-wheel");

    const stageWrap = $("stage-wrap");
    const playScreen = $("screen-play");
    tacticalEl.classList.add("hidden");
    if (instEl) {
      instEl.classList.add("hidden");
      instEl.innerHTML = "";
    }
    wheelEl.classList.add("hidden");
    spritesEl.classList.remove("hidden");
    const isOverlay =
      mode === "tactical" ||
      mode === "wheel" ||
      mode === "scene_inspect" ||
      mode === "oxygen_sim" ||
      mode === "action_sim" ||
      mode === "triage_sim" ||
      mode === "tourniquet_sim" ||
      mode === "sequence_bench" ||
      mode === "drug_manual_sim" ||
      mode === "form_audit" ||
      mode === "peds_pat" ||
      mode === "driving_hazard" ||
      mode === "tactical_25d" ||
      mode === "breathing_calm";
    stageWrap.classList.toggle("has-overlay", isOverlay);
    playScreen.classList.toggle("is-tactical-layout", mode === "tactical");
    playScreen.classList.toggle("is-wheel-layout", mode === "wheel");
    playScreen.classList.toggle("is-isbar-layout", mode === "isbar");
    playScreen.classList.toggle(
      "is-instrument-layout",
      mode === "scene_inspect" ||
        mode === "oxygen_sim" ||
        mode === "action_sim" ||
        mode === "triage_sim" ||
        mode === "tourniquet_sim" ||
        mode === "sequence_bench" ||
        mode === "drug_manual_sim" ||
        mode === "form_audit" ||
        mode === "peds_pat" ||
        mode === "driving_hazard" ||
        mode === "tactical_25d" ||
        mode === "breathing_calm"
    );

    if (window.STAGE_FX) {
      window.STAGE_FX.setMood(activeCase.id, sceneKey || "station_night", Boolean(isAlarm), explicitMood);
    }

    // 若警消已完成防穿刺背心著裝，且老顧正在嚴肅警戒時，仍維持標準執勤立繪為主，
    // 亦可在選配槽存在時顯示對應表情（此處嚴格使用劇本指定槽位）
    const leftWrap = $("sprite-left-wrap");
    const rightWrap = $("sprite-right-wrap");
    const leftImg = $("sprite-left");
    const rightImg = $("sprite-right");

    leftWrap.className = "sprite-slot sprite-left";
    rightWrap.className = "sprite-slot sprite-right";

    if (leftKey) {
      applyAssetSlot(leftImg, "characters", leftKey);
      leftImg.alt = leftKey;
      leftWrap.classList.add(activeSide === "left" ? "is-active" : activeSide === "right" ? "is-dimmed" : "is-active");
    } else {
      leftWrap.classList.add("is-empty");
    }

    if (rightKey) {
      applyAssetSlot(rightImg, "characters", rightKey);
      rightImg.alt = rightKey;
      rightWrap.classList.add(activeSide === "right" ? "is-active" : activeSide === "left" ? "is-dimmed" : "is-active");
    } else {
      rightWrap.classList.add("is-empty");
    }

    if (mode === "tactical") {
      spritesEl.classList.add("hidden");
      tacticalEl.classList.remove("hidden");
      tacticalEl.innerHTML = "";
      const node = state ? activeCase.nodes[state.nodeId] : null;
      const mapEl = renderTacticalMapElement(
        node,
        tacticalLabels,
        (geomId) => {
          if (AUDIO) AUDIO.playSfx("mapSpot");
          state.selectedTacticalSpot = geomId;
          renderCurrentNode();
        },
        { isZoomed: false, onZoom: openTacticalZoomModal }
      );
      tacticalEl.appendChild(mapEl);
    } else if (mode === "wheel") {
      spritesEl.classList.add("hidden");
      wheelEl.classList.remove("hidden");
      renderWheelOverlay();
    } else if (mode === "scene_inspect") {
      spritesEl.classList.add("hidden");
      tacticalEl.classList.remove("hidden");
    } else if (
      mode === "oxygen_sim" ||
      mode === "action_sim" ||
      mode === "triage_sim" ||
      mode === "tourniquet_sim" ||
      mode === "sequence_bench" ||
      mode === "drug_manual_sim" ||
      mode === "form_audit" ||
      mode === "peds_pat" ||
      mode === "driving_hazard" ||
      mode === "tactical_25d" ||
      mode === "breathing_calm"
    ) {
      spritesEl.classList.add("hidden");
      if (instEl) instEl.classList.remove("hidden");
    }
  }

  function renderSpeaker(speakerId) {
    const c = activeCase.characters[speakerId] || activeCase.characters.narrator;
    $("speaker-name").textContent = c.name;
    $("speaker-title").textContent = c.title || "";
  }

  // -------------------------------------------------------------------------
  // 主節點渲染
  // -------------------------------------------------------------------------
  function renderCurrentNode(lastDeltas) {
    if (!state) return;
    if (state.nodeId === "ending_evaluation") {
      renderSummaryScreen(false);
      return;
    }

    const node = activeCase.nodes[state.nodeId];
    if (!node) return;

    kbdFocusIdx = -1;
    if (!node.hazardScan) {
      stopHazardTimer();
      hazardTimedMode = false;
      hazardExpired = false;
      hazardSecondsLeft = 8;
    }
    if (!isSuddenCrisisNode(state.nodeId)) {
      stopCrisisTimer(true);
    }
    syncTrackForNode(state.nodeId);
    renderHUD(lastDeltas);
    $("prep-counter").classList.add("hidden");

    if (window.EMS_INSTRUMENTS) {
      window.EMS_INSTRUMENTS.clearTimers();
      window.EMS_INSTRUMENTS.unmountLiveCoDetector($("stage-detector-dock"));
    }
    if (window.ARENA_25D && typeof window.ARENA_25D.clearTimers === "function") {
      window.ARENA_25D.clearTimers();
    }
    if (window.EMS_SIMS_V6_10 && typeof window.EMS_SIMS_V6_10.clearTimers === "function") {
      window.EMS_SIMS_V6_10.clearTimers();
    }

    // 1) 若正在顯示上一個選擇的「即時回應對話」
    if (state.pendingResponse) {
      stopCrisisTimer(true);
      const resp = state.pendingResponse;
      if (resp.musicTrack && AUDIO) {
        AUDIO.setTrack(resp.musicTrack);
      }
      renderStage(
        resp.scene || node.scene,
        resp.leftChar !== undefined ? resp.leftChar : node.leftChar,
        resp.rightChar !== undefined ? resp.rightChar : node.rightChar,
        resp.activeSide || "left",
        "dialogue",
        null,
        false,
        resp.stageMood || node.stageMood
      );
      renderSpeaker(resp.speaker || "senior");
      const respText = interpolate(resp.text);
      setDialogueText(respText, false);
      const respSpk = activeCase.characters[resp.speaker || "senior"] || activeCase.characters.senior;
      pushBacklogEntry({
        speaker: respSpk ? respSpk.name : "隊友回饋",
        chapter: node.chapter || "",
        text: respText,
        isChoice: false
      });
      saveGameSnapshot();

      const choicesEl = $("choices-container");
      choicesEl.innerHTML = "";
      choicesEl.classList.remove("hidden");
      const contBtn = document.createElement("button");
      contBtn.type = "button";
      contBtn.className = "primary-btn continue-btn";
      contBtn.textContent = "繼續推進 →";
      contBtn.addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        const nextId = resp.nextNodeId;
        state.pendingResponse = null;
        if (nextId === "ending_evaluation") {
          renderSummaryScreen(false);
        } else {
          state.nodeId = nextId;
          state.selectedTacticalSpot = null;
          state.isbarPickedIds = [];
          sceneInspectStep = "inspect";
          o2SimState = null;
          actionSimState = null;
          triageSimState = null;
          tourniquetSimState = null;
          sequenceBenchState = null;
          drugManualSimState = null;
          formAuditState = null;
          pedsPatState = null;
          drivingHazardState = null;
          tactical25dState = null;
          breathingCalmState = null;
          saveGameSnapshot();
          renderCurrentNode();
        }
      });
      choicesEl.appendChild(contBtn);
      return;
    }

    // 2) 判斷該節點類型：整備 / 戰術圖 / 實景巡檢 / 氧氣實機模擬 / 無線電突發 / ISBAR 組句 / 一般分支
    const mode =
      node.type === "tactical"
        ? "tactical"
        : node.type === "scene_inspect"
        ? "scene_inspect"
        : node.type === "oxygen_sim"
        ? "oxygen_sim"
        : node.type === "action_sim"
        ? "action_sim"
        : node.type === "triage_sim"
        ? "triage_sim"
        : node.type === "tourniquet_sim"
        ? "tourniquet_sim"
        : node.type === "sequence_bench"
        ? "sequence_bench"
        : node.type === "drug_manual_sim"
        ? "drug_manual_sim"
        : node.type === "form_audit"
        ? "form_audit"
        : node.type === "peds_pat"
        ? "peds_pat"
        : node.type === "driving_hazard"
        ? "driving_hazard"
        : node.type === "tactical_25d"
        ? "tactical_25d"
        : node.type === "breathing_calm"
        ? "breathing_calm"
        : node.type === "wheel"
        ? "wheel"
        : node.type === "isbar_order"
        ? "isbar"
        : "dialogue";

    // 先依每局隨機洗牌取得選項（讓戰術圖標籤與選項列表 100% 同步）
    const rawChoices = node.roleChoices ? node.roleChoices[state.roleTier] : node.choices;
    const orderedChoices = rawChoices ? getShuffledItems(`${state.nodeId}_${state.roleTier}`, rawChoices) : [];
    const tacticalLabels = mode === "tactical" ? buildTacticalLabelMap(orderedChoices) : null;
    const isAlarmNode = Boolean(node.liveInstrument === "co_alarm_meter" || node.isCrisisNode);

    renderStage(node.scene, node.leftChar, node.rightChar, node.activeSide, mode, tacticalLabels, isAlarmNode, node.stageMood);
    renderSpeaker(node.speaker);

    // 卷四節點 2：入屋立即於右上角浮出隨身氣體偵測器實機 0 → 115 ppm 狂飆視窗
    if (node.liveInstrument === "co_alarm_meter" && window.EMS_INSTRUMENTS) {
      window.EMS_INSTRUMENTS.mountLiveCoDetector($("stage-detector-dock"), node.livePeakPpm || 115);
    }

    const textRaw = node.dynamicText ? node.dynamicText[state.roleTier] : node.text;
    const finalNodeText = interpolate(textRaw);
    setDialogueText(finalNodeText, Boolean(node.typewriter));
    const nodeSpk = activeCase.characters[node.speaker] || activeCase.characters.narrator;
    pushBacklogEntry({
      speaker: nodeSpk ? nodeSpk.name : "現場敘述",
      chapter: node.chapter || "",
      text: finalNodeText,
      isChoice: false
    });
    saveGameSnapshot();
    if (node.onEnterSfx && AUDIO) {
      AUDIO.playSfx(node.onEnterSfx);
    }

    const choicesEl = $("choices-container");
    choicesEl.innerHTML = "";
    choicesEl.classList.remove("grid-2col", "hidden");

    // --- 節點類型：卷四實景水墨圖直接巡檢 → 無破題底色空間決策 ---
    if (node.type === "scene_inspect" && window.EMS_INSTRUMENTS) {
      renderSceneInspectNode(node, orderedChoices, choicesEl);
      return;
    }

    // --- 節點類型：卷四血氧 99% × 浮球氧氣流量錶與呼吸儲氣袋實機操作台 ---
    if (node.type === "oxygen_sim" && window.EMS_INSTRUMENTS) {
      renderOxygenSimNode(node, choicesEl);
      return;
    }

    // --- 節點類型：實景連貫處置切換／空間佈設模擬（卷二節點 3/5、卷三節點 3、卷五節點 4） ---
    if (node.type === "action_sim" && window.EMS_INSTRUMENTS) {
      renderActionSimNode(node, choicesEl);
      return;
    }

    // --- 節點類型：多重傷病患 2.5D 立體移動檢傷分類場（卷五節點 3） ---
    if (node.type === "triage_sim" && window.EMS_INSTRUMENTS) {
      renderTriageSimNode(node, choicesEl);
      return;
    }

    // --- 節點類型：止血帶 A–D 三階段實景操作台（卷五節點 4） ---
    if (node.type === "tourniquet_sim" && window.EMS_INSTRUMENTS) {
      renderTourniquetSimNode(node, choicesEl);
      return;
    }

    // --- 節點類型：無編號實景順序作業台（卷六脫除清消／針扎水槽／卷七氧瓶等） ---
    if (node.type === "sequence_bench" && window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderSequenceBenchSim) {
      renderSequenceBenchNode(node, choicesEl);
      return;
    }

    // --- 節點類型：實機《分隊隨身藥物使用手冊》雙重核對台（卷七／卷八共用） ---
    if (node.type === "drug_manual_sim" && window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderDrugManualSim) {
      renderDrugManualSimNode(node, choicesEl);
      return;
    }

    // --- 節點類型：電子救護紀錄表公文書防呆審核台（卷九專用） ---
    if (node.type === "form_audit" && window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderFormAuditSim) {
      renderFormAuditNode(node, choicesEl);
      return;
    }

    // --- 節點類型：小兒 30–60 秒不接觸評估三角（PAT）＋表 9-3 初步臆斷台（卷九專用） ---
    if (node.type === "peds_pat" && window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderPedsPatSim) {
      renderPedsPatNode(node, choicesEl);
      return;
    }

    // --- 節點類型：台灣左駕副駕駛防禦駕駛實景台（卷十幕一） ---
    if (node.type === "driving_hazard" && window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderDrivingHazardSim) {
      renderDrivingHazardNode(node, choicesEl);
      return;
    }

    // --- 節點類型：跨機關 2.5D 戰術活地圖（卷十幕二：暖區滾動 T 字／冷區接駁雙線） ---
    if (node.type === "tactical_25d" && window.ARENA_25D && window.ARENA_25D.renderTactical25DSim) {
      renderTactical25DNode(node, choicesEl);
      return;
    }

    // --- 節點類型：4-4-4-4 戰術呼吸陪伴與 REACT 心理止血帶（卷十幕三） ---
    if (node.type === "breathing_calm" && window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderBreathingCalmOverlay) {
      renderBreathingCalmNode(node, choicesEl);
      return;
    }

    // --- 節點類型：ISBAR 依序組句交班（每局隨機洗牌段落，逐段湊成完整回報） ---
    if (node.type === "isbar_order") {
      renderIsbarOrderNode(node, choicesEl);
      return;
    }

    // --- 節點類型：出勤前整備（多選 2 次行動，每局隨機洗牌） ---
    if (node.type === "prep") {
      const remaining = Math.max(0, node.maxActions - state.prepDoneIds.length);
      const counter = $("prep-counter");
      counter.classList.remove("hidden");
      counter.textContent = `剩餘準備：${remaining} / ${node.maxActions}`;

      const rawPrep = node.rolePrepActions ? node.rolePrepActions[state.roleTier] : node.prepActions;
      const orderedPrep = getShuffledItems(`${state.nodeId}_${state.roleTier}`, rawPrep);
      choicesEl.classList.add("grid-2col");

      orderedPrep.forEach((act, idx) => {
        const done = state.prepDoneIds.includes(act.id);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.style.setProperty("--stagger-idx", String(idx));
        btn.disabled = done || remaining <= 0;
        btn.dataset.choiceIndex = String(idx + 1);
        btn.dataset.actionId = act.id;
        btn.innerHTML = `
          <span class="choice-cursor" aria-hidden="true">▸</span>
          <div class="choice-main">
            <span class="choice-key">${idx + 1}</span>
            <span>${interpolate(act.label)}</span>
            ${done ? `<span class="choice-tag tag-done">已完成</span>` : ""}
          </div>
          ${instructor.showHints && act.instructorHint ? `<div class="choice-hint">[教官提詞] ${act.instructorHint}</div>` : ""}
        `;
        btn.addEventListener("mouseenter", () => {
          if (!btn.disabled && AUDIO) AUDIO.playSfx("hover");
        });
        btn.addEventListener("click", () => {
          const sfx = act.id === "prep_ppe" || act.sfx === "equip" ? "equip" : "select";
          if (act.instrumentCheck === "photo_equip_check" && act.equipCheck && window.EMS_INSTRUMENTS) {
            if (AUDIO) AUDIO.playSfx("equip");
            const playScreen = $("screen-play");
            const stageWrap = $("stage-wrap");
            const spritesEl = $("stage-sprites");
            const instEl = $("stage-instrument");
            if (playScreen) playScreen.classList.add("is-instrument-layout");
            if (stageWrap) stageWrap.classList.add("has-overlay");
            if (spritesEl) spritesEl.classList.add("hidden");
            if (choicesEl) choicesEl.classList.add("hidden");
            const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
            window.EMS_INSTRUMENTS.renderEquipmentCheckSim(instEl, {
              roleTier: state.roleTier,
              config: act.equipCheck,
              sceneSrc: scenesMap[act.equipCheck.sceneKey] || `assets/scenes/${act.equipCheck.sceneKey}.jpg`,
              showHints: instructor.showHints,
              isInstructor: instructor.unlocked,
              onComplete: (checkResult) => {
                if (playScreen) playScreen.classList.remove("is-instrument-layout");
                if (stageWrap) stageWrap.classList.remove("has-overlay");
                if (spritesEl) spritesEl.classList.remove("hidden");
                if (choicesEl) choicesEl.classList.remove("hidden");
                handlePrepAction(node, act, checkResult);
              }
            });
            return;
          }
          if (act.instrumentCheck === "gas_detector_prep" && window.EMS_INSTRUMENTS) {
            if (AUDIO) AUDIO.playSfx("equip");
            const playScreen = $("screen-play");
            const stageWrap = $("stage-wrap");
            const spritesEl = $("stage-sprites");
            const instEl = $("stage-instrument");
            if (playScreen) playScreen.classList.add("is-instrument-layout");
            if (stageWrap) stageWrap.classList.add("has-overlay");
            if (spritesEl) spritesEl.classList.add("hidden");
            if (choicesEl) choicesEl.classList.add("hidden");
            const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
            window.EMS_INSTRUMENTS.renderDetectorPrepCheck(instEl, {
              roleTier: state.roleTier,
              sceneSrc: scenesMap.c4_act_detector_pov || "assets/scenes/c4_act_detector_pov.jpg",
              wearSceneSrc: scenesMap.c4_act_detector_wear || "assets/scenes/c4_act_detector_wear.jpg",
              showHints: instructor.showHints,
              onComplete: (checkResult) => {
                if (playScreen) playScreen.classList.remove("is-instrument-layout");
                if (stageWrap) stageWrap.classList.remove("has-overlay");
                if (spritesEl) spritesEl.classList.remove("hidden");
                if (choicesEl) choicesEl.classList.remove("hidden");
                handlePrepAction(node, act, checkResult);
              }
            });
            return;
          }
          runWithPickAnim(btn, choicesEl, sfx, () => handlePrepAction(node, act));
        });
        choicesEl.appendChild(btn);
      });
      return;
    }

    // --- 節點類型：突發轉盤（由舞台上轉盤按鈕驅動） ---
    if (node.type === "wheel") {
      return;
    }

    // --- 純過場對話（只有 next） ---
    if (!orderedChoices || orderedChoices.length === 0) {
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "primary-btn continue-btn";
      nextBtn.textContent = "繼續 →";
      nextBtn.addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        pushHistory();
        state.nodeId = node.next;
        saveGameSnapshot();
        renderCurrentNode();
      });
      choicesEl.appendChild(nextBtn);
      return;
    }

    // 非戰術圖節點且選項 >= 2 時，桌面採精簡雙欄避免超屏捲動
    if (mode !== "tactical" && orderedChoices.length >= 2) {
      choicesEl.classList.add("grid-2col");
    }

    // --- 一般選項（或戰術圖連動選項，每局隨機洗牌） ---
    orderedChoices.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const spotLetter = ch.geomId && tacticalLabels ? tacticalLabels[ch.geomId] : null;
      const highlighted = node.type === "tactical" && ch.geomId && state.selectedTacticalSpot === ch.geomId;
      btn.className = "choice-btn" + (highlighted ? " is-highlighted" : "");
      btn.style.setProperty("--stagger-idx", String(idx));
      btn.dataset.choiceIndex = String(idx + 1);
      if (ch.geomId) btn.dataset.geomId = ch.geomId;
      if (ch.triggerBE) btn.dataset.beId = ch.triggerBE;
      const tacPrefix = node.tacticalChoicePrefix || activeCase.tacticalChoicePrefix || "站位";
      btn.innerHTML = `
        <span class="choice-cursor" aria-hidden="true">▸</span>
        <div class="choice-main">
          <span class="choice-key">${spotLetter || idx + 1}</span>
          <span>${spotLetter ? `${tacPrefix} ${spotLetter}：` : ""}${interpolate(ch.label)}</span>
        </div>
        ${instructor.showHints && ch.instructorHint ? `<div class="choice-hint">[教官提詞] ${ch.instructorHint}</div>` : ""}
      `;
      btn.addEventListener("mouseenter", () => {
        if (AUDIO) AUDIO.playSfx("hover");
        if (node.type === "tactical" && ch.geomId && state.selectedTacticalSpot !== ch.geomId) {
          state.selectedTacticalSpot = ch.geomId;
          refreshTacticalSvgOnly();
          choicesEl.querySelectorAll(".choice-btn").forEach((b, i) => {
            b.classList.toggle("is-highlighted", orderedChoices[i].geomId === ch.geomId);
          });
        }
      });
      btn.addEventListener("click", () => {
        stopCrisisTimer(true);
        runWithPickAnim(btn, choicesEl, "select", () => handleChoice(node, ch));
      });
      choicesEl.appendChild(btn);
    });

    // 方案 B：僅在壓力 >= 70 且進入轉盤突發事件時，啟動 15 秒非致命催促倒數條
    startCrisisTimerIfNeeded(state.nodeId);
  }

  function sidForIdx(choices, sid) {
    return sid;
  }

  // -------------------------------------------------------------------------
  // 實景水墨圖全物件無標點巡檢 → 手繪 2.5D 立體建築剖面空間決策（卷四節點 4）
  // -------------------------------------------------------------------------
  function renderSceneInspectNode(node, orderedChoices, choicesEl) {
    const cfg = node.sceneInspect;
    if (!cfg) return;
    if (!Array.isArray(state.hazardsFound)) state.hazardsFound = [];
    const reqCount = cfg.requiredCount || 2;
    const bonus = cfg.controlBonus || 15;
    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const sceneSrc = scenesMap[node.scene] || "assets/scenes/c4_winter_apt_balcony.jpg";
    const cutawaySrc = scenesMap[cfg.cutawayScene || "c4_act_apt_cutaway"] || "assets/scenes/c4_act_apt_cutaway.jpg";
    let lastNote = cfg.defaultNote || "直接點擊畫面內各處門窗、家具與陽台設備進行現場巡檢。";
    let lastNoteKind = "neutral"; // "neutral" | "anomaly" | "normal"
    let lastObjId = null;
    let totalInspectClicks = 0;
    let confirmZeroInspect = false;

    const applyInspectGradeOnce = () => {
      if (state.hazardBonusAwarded) return;
      state.hazardBonusAwarded = true;
      const allAnomalies = (cfg.objects || []).filter((o) => o.isAnomaly);
      const foundCount = allAnomalies.filter((o) => state.hazardsFound.includes(o.id)).length;
      const missed = allAnomalies.filter((o) => !state.hazardsFound.includes(o.id));
      if (missed.length === 0) {
        const deltas = applyEffects({ stats: { control: bonus } });
        if (AUDIO) AUDIO.playSfx("statUp");
        renderHUD(deltas);
      } else if (foundCount > 0) {
        const missedNames = missed.map((m) => m.title).join("、");
        const deltas = applyEffects({
          stats: { safety: -3, control: Math.round(bonus * 0.4), stress: 4 },
          mistake: `進場前實景巡檢遺漏風險：${missedNames}`
        });
        renderHUD(deltas);
      } else if (!instructor.unlocked) {
        const missedNames = missed.map((m) => m.title).join("、");
        const deltas = applyEffects({
          stats: { safety: -8, control: -6, stress: 8 },
          mistake: `進場前未確實巡檢環境風險（遺漏：${missedNames}）`
        });
        renderHUD(deltas);
      }
    };

    const rerender = () => {
      // 若第二步驟尚在等待手繪 2.5D Flow 圖，先以「去劇透色與小抄之平面配置圖」承接步驟 2 空間決策
      if (sceneInspectStep === "decide" && cfg.cutawayMode === "tactical_svg") {
        const stageTactical = $("stage-tactical");
        const labelMap = buildTacticalLabelMap(orderedChoices);
        stageTactical.innerHTML = "";
        const wrap = document.createElement("div");
        wrap.className = "photo-sim-wrap cutaway-decide-wrap";
        const bar = document.createElement("div");
        bar.className = "photo-sim-bar";
        bar.innerHTML = `
          <span class="photo-sim-status">${cfg.decidePrompt || "空間配置決策：點選圖上 A／B／C 預覽位置，再由下方選項執行"}</span>
          <button type="button" class="ghost-btn spatial-back-btn" id="btn-back-inspect">${cfg.backLabel || "← 回看現場實景"}</button>
        `;
        wrap.appendChild(bar);
        const mapEl = renderTacticalMapElement(
          node,
          labelMap,
          (gid) => {
            if (AUDIO) AUDIO.playSfx("mapSpot");
            state.selectedTacticalSpot = gid;
            rerender();
          },
          { isZoomed: false, onZoom: openTacticalZoomModal, skipHazardScan: true }
        );
        wrap.appendChild(mapEl);
        stageTactical.appendChild(wrap);

        const backBtn = bar.querySelector("#btn-back-inspect");
        if (backBtn) {
          backBtn.addEventListener("click", () => {
            if (AUDIO) AUDIO.playSfx("hover");
            sceneInspectStep = "inspect";
            rerender();
          });
        }

        choicesEl.innerHTML = "";
        const tacPrefix = node.tacticalChoicePrefix || activeCase.tacticalChoicePrefix || "站位";
        orderedChoices.forEach((ch, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          const spotLetter = ch.geomId && labelMap ? labelMap[ch.geomId] : null;
          const highlighted = Boolean(ch.geomId && state.selectedTacticalSpot === ch.geomId);
          btn.className = "choice-btn" + (highlighted ? " is-highlighted" : "");
          btn.style.setProperty("--stagger-idx", String(idx));
          btn.dataset.choiceIndex = String(idx + 1);
          if (ch.geomId) btn.dataset.geomId = ch.geomId;
          if (ch.triggerBE) btn.dataset.beId = ch.triggerBE;
          btn.innerHTML = `
            <span class="choice-cursor" aria-hidden="true">▸</span>
            <div class="choice-main">
              <span class="choice-key">${spotLetter || idx + 1}</span>
              <span>${spotLetter ? `${tacPrefix} ${spotLetter}：` : ""}${interpolate(ch.label)}</span>
            </div>
            ${instructor.showHints && ch.instructorHint ? `<div class="choice-hint">[教官提詞] ${ch.instructorHint}</div>` : ""}
          `;
          btn.addEventListener("mouseenter", () => {
            if (AUDIO) AUDIO.playSfx("hover");
            if (ch.geomId && state.selectedTacticalSpot !== ch.geomId) {
              state.selectedTacticalSpot = ch.geomId;
              rerender();
            }
          });
          btn.addEventListener("click", () => {
            stopCrisisTimer(true);
            runWithPickAnim(btn, choicesEl, "select", () => {
              applyInspectGradeOnce();
              sceneInspectStep = "inspect";
              handleChoice(node, ch);
            });
          });
          choicesEl.appendChild(btn);
        });
        return;
      }

      window.EMS_INSTRUMENTS.renderSceneInspectAndDecide($("stage-tactical"), choicesEl, {
        node: node,
        sceneSrc: sceneSrc,
        cutawaySrc: cutawaySrc,
        foundIds: state.hazardsFound.slice(),
        step: sceneInspectStep,
        lastNote: lastNote,
        lastNoteKind: lastNoteKind,
        lastObjId: lastObjId,
        controlLabel: getStatLabels().control || "鑑別洞察",
        orderedChoices: orderedChoices,
        selectedGeomId: state.selectedTacticalSpot,
        showHints: instructor.showHints,
        isInstructor: instructor.unlocked,
        confirmZeroInspect: confirmZeroInspect,
        onInspectObject: (obj) => {
          confirmZeroInspect = false;
          totalInspectClicks += 1;
          if (!obj) {
            lastObjId = null;
            lastNote = cfg.missNote || "此處看起來沒有明顯異常，試著查看牆面高處或後方陽台。";
            lastNoteKind = "normal";
            if (AUDIO) AUDIO.playSfx("hover");
            rerender();
            return;
          }
          lastObjId = obj.id;
          if (obj.isAnomaly) {
            lastNote = obj.note;
            lastNoteKind = "anomaly";
            if (!state.hazardsFound.includes(obj.id)) {
              state.hazardsFound.push(obj.id);
              if (AUDIO) AUDIO.playSfx("hazardFound");
              saveGameSnapshot();
            } else if (AUDIO) {
              AUDIO.playSfx("select");
            }
          } else {
            lastNote = `${obj.title}：${obj.note}`;
            lastNoteKind = "normal";
            if (AUDIO) AUDIO.playSfx("hover");
          }
          rerender();
        },
        onGoDecide: () => {
          if (
            totalInspectClicks === 0 &&
            state.hazardsFound.length === 0 &&
            !instructor.unlocked &&
            !confirmZeroInspect
          ) {
            confirmZeroInspect = true;
            lastNote = "你尚未點擊檢視現場中任何物件；若確定不巡檢直接進入 2.5D 配置，請再點一次前進按鈕。";
            lastNoteKind = "normal";
            if (AUDIO) AUDIO.playSfx("hover");
            rerender();
            return;
          }
          confirmZeroInspect = false;
          if (AUDIO) AUDIO.playSfx("select");
          sceneInspectStep = "decide";
          if (!state.selectedTacticalSpot && orderedChoices.length > 0) {
            state.selectedTacticalSpot = orderedChoices[0].geomId;
          }
          rerender();
        },
        onBackInspect: () => {
          if (AUDIO) AUDIO.playSfx("hover");
          confirmZeroInspect = false;
          sceneInspectStep = "inspect";
          rerender();
        },
        onSelectZone: (gid) => {
          if (AUDIO) AUDIO.playSfx("mapSpot");
          state.selectedTacticalSpot = gid;
          rerender();
        },
        onConfirmChoice: (ch) => {
          if (AUDIO) AUDIO.playSfx("select");
          applyInspectGradeOnce();
          sceneInspectStep = "inspect";
          handleChoice(node, ch);
        }
      });
    };

    rerender();
  }

  // -------------------------------------------------------------------------
  // 救護車後艙實景 5 連貫動作分解給氧操作（卷四節點 5）
  // -------------------------------------------------------------------------
  function renderOxygenSimNode(node, choicesEl) {
    const cfg = node.oxygenSim;
    if (!cfg) return;
    if (!o2SimState) {
      o2SimState = {
        view: "workbench", // "workbench" | "flowmeter" | "prime_valve"
        device: null, // "nasal" | "nrm"
        flow: 0, // 0 | 2 | 6 | 10 | 15
        bagPrimed: false,
        blanketOn: false,
        windowClosed: true,
        hvacFreshAir: false,
        activePopover: null, // null | "monitor" | "bag" | "window"
        statusNote: "直接點選車艙內實體器材操作：監視器、壁面流量計、前座急救包、上方毛毯櫃或右側車窗。",
        locked: false
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    window.EMS_INSTRUMENTS.renderOxygenSim($("stage-instrument"), choicesEl, {
      node: node,
      simState: o2SimState,
      showHints: instructor.showHints,
      assets: {
        workbench: scenesMap.c4_act_o2_workbench || "assets/scenes/c4_act_o2_workbench.jpg",
        flowmeter: scenesMap.c4_act_o2_flowmeter || "assets/scenes/c4_act_o2_flowmeter.jpg",
        primeValve: scenesMap.c4_act_o2_prime_valve || "assets/scenes/c4_act_o2_prime_valve.jpg",
        bagCollapse: scenesMap.c4_act_o2_bag_collapse || "assets/scenes/c4_act_o2_bag_collapse.jpg",
        perfectWarm: scenesMap.c4_act_o2_perfect_warm || "assets/scenes/c4_act_o2_perfect_warm.jpg"
      },
      onSubmitResult: (tier, meta) => {
        const roleOutcomes = cfg.outcomes[state.roleTier] || cfg.outcomes.emt;
        const baseChosen = roleOutcomes[tier] || roleOutcomes.perfect;
        const chosen = JSON.parse(JSON.stringify(baseChosen));
        if (tier === "perfect" && meta && chosen.response && chosen.response.text) {
          if (meta.windowClosed === false) {
            chosen.response.text += "\n\n老顧順手把透進冷雨的側窗拉回關好：「純居家一氧化碳毒源在屋裡不在衣物上，11 度寒流關窗蓋毛毯、空調切外氣循環就好！」";
          } else if (meta.blanketOn === false) {
            chosen.response.text += "\n\n老顧順手從上方器材櫃抽出深藍灰毛毯幫阿嬤蓋好：「外面才 11 度，高流量純氧接穩之餘，長輩保暖也別忘了。」";
          }
        }
        o2SimState = null;
        handleChoice(node, chosen);
      }
    });
  }

  // -------------------------------------------------------------------------
  // 實景連貫處置切換／空間佈設操作（卷二節點 3/5、卷三節點 3）
  // -------------------------------------------------------------------------
  function renderActionSimNode(node, choicesEl) {
    const cfg = node.actionSim;
    if (!cfg) return;
    if (!actionSimState || actionSimState.nodeId !== state.nodeId) {
      actionSimState = {
        nodeId: state.nodeId,
        doneTasks: [],
        selectedPlaceId: null,
        lastId: null,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          ""
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_INSTRUMENTS.renderActionSceneSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: actionSimState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey),
      beforeSceneSrc: resolveScene(cfg.beforeSceneKey),
      afterSceneSrc: resolveScene(cfg.afterSceneKey),
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "perfect";
        if (res.mode === "spatial_place") {
          outcomeKey = res.placeId;
        } else {
          const done = new Set(res.doneTasks || []);
          const req = cfg.requiredTaskIds || [];
          const beMissing = cfg.beIfMissingAny || [];
          const beMinReq = cfg.beIfCompletedFewerThan;
          const missingFatal = beMissing.some((id) => !done.has(id));
          const reqCountDone = req.filter((id) => done.has(id)).length;
          if (missingFatal || (typeof beMinReq === "number" && reqCountDone < beMinReq)) {
            outcomeKey = "be";
          } else if (req.every((id) => done.has(id))) {
            outcomeKey = "perfect";
          } else {
            const missingIds = req.filter((id) => !done.has(id));
            if (
              cfg.optionalAssistTaskId &&
              missingIds.length === 1 &&
              missingIds[0] === cfg.optionalAssistTaskId &&
              (state.stats.team || 0) >= 75 &&
              roleOutcomes.buddy_assist_time
            ) {
              outcomeKey = "buddy_assist_time";
            } else {
              outcomeKey = "partial";
            }
          }
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        actionSimState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 多重傷病患實景檢傷分類操作（卷五節點 3 — 紅 A 非黑牌＋高默契互助補位）
  // -------------------------------------------------------------------------
  function renderTriageSimNode(node, choicesEl) {
    const cfg = node.triageSim;
    if (!cfg) return;
    if (!triageSimState || triageSimState.nodeId !== state.nodeId) {
      triageSimState = {
        nodeId: state.nodeId,
        assigned: {},
        selectedPtId: null,
        crowdDirected: false,
        confirmZero: false,
        obsKind: "neutral",
        obsNote: cfg.defaultNote || ""
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const charsMap = (CFG.assetSlots && CFG.assetSlots.characters) || {};
    const sprites25dMap = (CFG.assetSlots && CFG.assetSlots.sprites25d) || {};
    const sprites25dReady = (CFG.assetSlots && CFG.assetSlots.sprites25dReady) || {};
    const sprites25dSheet = (CFG.assetSlots && CFG.assetSlots.sprites25dSheet) || "";
    const sprites25dSheetReady = Boolean(CFG.assetSlots && CFG.assetSlots.sprites25dSheetReady);
    const sprites25dMeta = (CFG.assetSlots && CFG.assetSlots.sprites25dMeta) || null;
    const spriteSets = (CFG.assetSlots && CFG.assetSlots.spriteSets) || null;
    const sceneSrc = scenesMap[cfg.sceneKey] || `assets/scenes/${cfg.sceneKey}.jpg`;

    window.EMS_INSTRUMENTS.renderTriageSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: triageSimState,
      roleTier: state.roleTier,
      playerName: state.playerName || CFG.defaultPlayerName,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: sceneSrc,
      sprites: charsMap,
      sprites25d: sprites25dMap,
      sprites25dReady: sprites25dReady,
      sprites25dSheet: sprites25dSheet,
      sprites25dSheetReady: sprites25dSheetReady,
      sprites25dMeta: sprites25dMeta,
      spriteSets: spriteSets,
      onSubmit: (res) => {
        const assigned = res.assigned || {};
        const patients = cfg.patients || [];
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};

        // 致命紅線：多重傷病患無明顯死亡徵象之 OHCA 未列「紅 A」（誤掛黑牌或漏判）→ 必觸發 BE-2（高默契絕不護航）
        const fatalOhcaFail = patients.some(
          (p) => p.fatalIfNotRedA && assigned[p.id] !== p.expectedTag
        );

        let outcomeKey = "partial";
        if (fatalOhcaFail) {
          outcomeKey = "be_ohca";
        } else {
          const allPtsCorrect = patients.every((p) => assigned[p.id] === p.expectedTag);
          if (allPtsCorrect && res.crowdDirected) {
            outcomeKey = "perfect";
          } else if (
            allPtsCorrect &&
            !res.crowdDirected &&
            (state.stats.team || 0) >= 75 &&
            roleOutcomes.buddy_assist_crowd
          ) {
            outcomeKey = "buddy_assist_crowd";
          } else {
            outcomeKey = "partial";
          }
        }

        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        triageSimState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 官方教科書止血帶 A–D 三階段實景操作台（卷五節點 4）
  // -------------------------------------------------------------------------
  function renderTourniquetSimNode(node, choicesEl) {
    const cfg = node.tourniquetSim;
    if (!cfg) return;
    if (!tourniquetSimState || tourniquetSimState.nodeId !== state.nodeId) {
      tourniquetSimState = {
        nodeId: state.nodeId,
        doneTasks: [],
        lastId: null,
        confirmZero: false,
        hitCClipEarlyTrap: false,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          ""
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_INSTRUMENTS.renderTourniquetSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: tourniquetSimState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      scenes: {
        base: resolveScene(cfg.baseSceneKey || "c5_act_tourniquet_base"),
        mid: resolveScene(cfg.midSceneKey || "c5_act_tourniquet_mid"),
        done: resolveScene(cfg.doneSceneKey || "c5_act_tourniquet_done")
      },
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        const done = new Set(res.doneTasks || []);
        const req = cfg.requiredTaskIds || [];
        const beMissing = cfg.beIfMissingAny || [];
        const missingFatal = beMissing.some((id) => !done.has(id));
        let outcomeKey = "partial";
        if (missingFatal) {
          outcomeKey = "be";
        } else if (req.every((id) => done.has(id))) {
          outcomeKey = "perfect";
        } else {
          const missingIds = req.filter((id) => !done.has(id));
          if (
            cfg.optionalAssistTaskId &&
            missingIds.length === 1 &&
            missingIds[0] === cfg.optionalAssistTaskId &&
            (state.stats.team || 0) >= 75 &&
            roleOutcomes.buddy_assist_time
          ) {
            outcomeKey = "buddy_assist_time";
          } else {
            outcomeKey = "partial";
          }
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        tourniquetSimState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 無編號實景順序作業台（卷六脫除清消／針扎水槽等，進階終章篇共用模組）
  // -------------------------------------------------------------------------
  function renderSequenceBenchNode(node, choicesEl) {
    const cfg = node.sequenceBench;
    if (!cfg) return;
    if (!sequenceBenchState || sequenceBenchState.nodeId !== state.nodeId) {
      sequenceBenchState = {
        nodeId: state.nodeId,
        steps: [],
        activeHotspotId: null,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          "",
        confirmZero: false,
        _actionOrders: {}
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_SIMS_V6_10.renderSequenceBenchSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: sequenceBenchState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      afterSceneSrc: resolveScene(cfg.afterSceneKey),
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "partial";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        } else {
          const steps = Array.isArray(res.steps) ? res.steps : [];
          const fatal = steps.find((s) => s.isFatal);
          const keys = new Set(res.stepKeys || []);
          const req = cfg.requiredStepKeys || [];
          if (fatal) {
            outcomeKey = "be";
          } else if (req.every((k) => keys.has(k)) && !steps.some((s) => s.isTrap)) {
            outcomeKey = "perfect";
          }
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        sequenceBenchState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 實機《分隊隨身藥物使用手冊》雙重核對台（卷七／卷八共用）
  // -------------------------------------------------------------------------
  function renderDrugManualSimNode(node, choicesEl) {
    const cfg = node.drugManualSim;
    if (!cfg) return;
    if (!drugManualSimState || drugManualSimState.nodeId !== state.nodeId) {
      drugManualSimState = {
        nodeId: state.nodeId,
        tabId: cfg.initialTabId || "green",
        drugId: cfg.initialDrugId || "green_3_salbutamol",
        side: "front",
        mobPane: "scene",
        inspectedIds: [],
        flippedDrugIds: [],
        lastClueId: null,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          "",
        confirmApprove: false,
        confirmUnflipped: false,
        confirmHoldUnflipped: false,
        guideNote: "",
        guideKind: "info",
        wrongSwapAttempts: 0
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_SIMS_V6_10.renderDrugManualSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: drugManualSimState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "wrong_swap";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.wrong_swap || roleOutcomes.perfect;
        drugManualSimState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 電子救護紀錄表公文書防呆審核台（卷九專用）
  // -------------------------------------------------------------------------
  function renderFormAuditNode(node, choicesEl) {
    const cfg = node.formAudit;
    if (!cfg) return;
    if (!formAuditState || formAuditState.nodeId !== state.nodeId) {
      formAuditState = {
        nodeId: state.nodeId,
        inspectedIds: [],
        activeFieldId: null,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          "",
        pendingConfirmId: null,
        _decisionOrder: null
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_SIMS_V6_10.renderFormAuditSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: formAuditState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "partial_skip";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial_skip || roleOutcomes.perfect;
        formAuditState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 小兒 30–60 秒不接觸評估三角（PAT）＋表 9-3 初步臆斷台（卷九專用）
  // -------------------------------------------------------------------------
  function renderPedsPatNode(node, choicesEl) {
    const cfg = node.pedsPat;
    if (!cfg) return;
    if (!pedsPatState || pedsPatState.nodeId !== state.nodeId) {
      pedsPatState = {
        nodeId: state.nodeId,
        inspectedIds: [],
        activeHotspotId: null,
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          "",
        pat: { A: null, B: null, C: null },
        discrepancyFlag: false,
        selectedDiagId: null,
        confirmIncomplete: false,
        elapsedSec: 0,
        overTime: false,
        _diagOrder: null
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_SIMS_V6_10.renderPedsPatSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: pedsPatState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      disableTimer: Boolean(instructor.disableCrisisTimer),
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "partial_ok";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        }
        let chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial_ok || roleOutcomes.perfect;
        pedsPatState = null;
        if (chosen) {
          if (res && res.overTime && !chosen.triggerBE) {
            const pacingNote = `小兒評估三角不接觸觀察本次耗時 ${res.elapsedSec} 秒（超過 60 秒建議節奏），下趟可加快 30–60 秒快篩（教科書 p.296）。`;
            chosen = Object.assign({}, chosen, {
              mistake: chosen.mistake ? `${chosen.mistake} ${pacingNote}` : pacingNote
            });
          }
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 台灣左駕副駕駛防禦駕駛協防實景台（卷十幕一）
  // -------------------------------------------------------------------------
  function renderDrivingHazardNode(node, choicesEl) {
    const cfg = node.drivingHazard;
    if (!cfg) return;
    if (!drivingHazardState || drivingHazardState.nodeId !== state.nodeId) {
      drivingHazardState = {
        nodeId: state.nodeId,
        steps: [],
        activeHotspotId: null,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          "",
        confirmZero: false,
        _actionOrders: {}
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");

    window.EMS_SIMS_V6_10.renderDrivingHazardSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: drivingHazardState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "partial";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        drivingHazardState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 跨機關 2.5D 戰術活地圖（卷十幕二：暖區滾動 T 字隊形 ／ 冷區接駁指揮點）
  // -------------------------------------------------------------------------
  function renderTactical25DNode(node, choicesEl) {
    const cfg =
      (node.tactical25dByRole && (node.tactical25dByRole[state.roleTier] || node.tactical25dByRole.emt)) ||
      node.tactical25d;
    if (!cfg) return;
    if (!tactical25dState || tactical25dState.nodeId !== state.nodeId || tactical25dState.roleTier !== state.roleTier) {
      tactical25dState = {
        nodeId: state.nodeId,
        roleTier: state.roleTier,
        steps: [],
        doneTargets: {},
        actionOrders: {},
        selectedTargetId: null,
        confirmZero: false,
        obsKind: "neutral",
        obsNote:
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[state.roleTier]) ||
          cfg.defaultNote ||
          ""
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");
    const charMap = (CFG.assetSlots && CFG.assetSlots.characters) || {};

    window.ARENA_25D.renderTactical25DSim($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: tactical25dState,
      roleTier: state.roleTier,
      playerName: (state && state.playerName) || CFG.defaultPlayerName,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      spriteSets: CFG.assetSlots && CFG.assetSlots.spriteSets,
      sprites25d: CFG.assetSlots && CFG.assetSlots.sprites25d,
      sprites25dReady: CFG.assetSlots && CFG.assetSlots.sprites25dReady,
      sprites25dSheet: CFG.assetSlots && CFG.assetSlots.sprites25dSheet,
      sprites25dSheetReady: CFG.assetSlots && CFG.assetSlots.sprites25dSheetReady,
      sprites25dMeta: CFG.assetSlots && CFG.assetSlots.sprites25dMeta,
      sprites: {
        playerFallback: charMap.player_avatar || "assets/characters/player_avatar.png",
        seniorFallback: charMap.senior_calm || "assets/characters/senior_calm.png"
      },
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "partial";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        tactical25dState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // 4-4-4-4 戰術呼吸陪伴與 REACT 心理止血帶（卷十幕三）
  // -------------------------------------------------------------------------
  function renderBreathingCalmNode(node, choicesEl) {
    const cfg = node.breathingCalm;
    if (!cfg) return;
    if (!breathingCalmState || breathingCalmState.nodeId !== state.nodeId) {
      breathingCalmState = {
        nodeId: state.nodeId,
        phase: "ready",
        completedRounds: 0,
        breathStepIdx: 0,
        breathSecLeft: 4,
        pickedStep1: null,
        pickedStep2: null,
        obsNote: "",
        _choiceOrders: {}
      };
    }

    const scenesMap = (CFG.assetSlots && CFG.assetSlots.scenes) || {};
    const charMap = (CFG.assetSlots && CFG.assetSlots.characters) || {};
    const resolveScene = (k) => (k ? scenesMap[k] || `assets/scenes/${k}.jpg` : "");
    const portraitKey = cfg.portraitKey || node.leftChar || "c10_senior_exhausted";

    window.EMS_SIMS_V6_10.renderBreathingCalmOverlay($("stage-instrument"), choicesEl, {
      node: node,
      config: cfg,
      simState: breathingCalmState,
      roleTier: state.roleTier,
      showHints: instructor.showHints,
      isInstructor: instructor.unlocked,
      sceneSrc: resolveScene(cfg.sceneKey || node.scene),
      portraitSrc: charMap[portraitKey] || `assets/characters/${portraitKey}.png`,
      onSubmit: (res) => {
        const roleOutcomes = (cfg.outcomes && (cfg.outcomes[state.roleTier] || cfg.outcomes.emt)) || {};
        let outcomeKey = "perfect";
        if (typeof cfg.evaluate === "function") {
          outcomeKey = cfg.evaluate(res, {
            team: (state.stats && state.stats.team) || 0,
            roleTier: state.roleTier,
            flags: state.flags || {}
          });
        }
        const chosen = roleOutcomes[outcomeKey] || roleOutcomes.partial || roleOutcomes.perfect;
        breathingCalmState = null;
        if (chosen) {
          handleChoice(node, chosen);
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // ISBAR 依序組句交班（逐段點選湊成完整回報，符合正確順序即答對）
  // -------------------------------------------------------------------------
  function renderIsbarOrderNode(node, choicesEl) {
    const cfg = node.roleIsbar ? node.roleIsbar[state.roleTier] : node.isbarConfig;
    if (!cfg || !Array.isArray(cfg.segments)) return;
    choicesEl.innerHTML = "";

    if (!Array.isArray(state.isbarPickedIds)) state.isbarPickedIds = [];
    const validIds = new Set(cfg.segments.map((s) => s.id));
    state.isbarPickedIds = state.isbarPickedIds.filter((id) => validIds.has(id));

    const orderedSegs = getShuffledItems(`${state.nodeId}_${state.roleTier}_isbar`, cfg.segments);
    const total = cfg.correctOrder ? cfg.correctOrder.length : cfg.segments.length;
    const segById = {};
    cfg.segments.forEach((s) => {
      segById[s.id] = s;
    });

    const picked = state.isbarPickedIds;
    const allPicked = picked.length >= total;

    // 1) 上方組句進度條與即時預覽區
    const composer = document.createElement("div");
    composer.className = "isbar-composer";
    const stepPillsHtml = Array.from({ length: total }, (_, idx) => {
      const pid = picked[idx];
      return `<span class="isbar-slot-pill ${pid ? "is-filled" : ""}">${idx + 1}</span>`;
    }).join('<span class="isbar-arrow" aria-hidden="true">→</span>');

    const assembledHtml =
      picked.length === 0
        ? `<span class="isbar-placeholder">依序點選下方 ${total} 個短句，從頭到尾湊成完整交班回報…</span>`
        : picked
            .map((pid, idx) => {
              const s = segById[pid];
              return `<span class="isbar-chunk"><b>${idx + 1}.</b>${interpolate(s ? s.text : "")}</span>`;
            })
            .join(" ");

    composer.innerHTML = `
      <div class="isbar-composer-head">
        <div class="isbar-slots-row" aria-label="交班順序進度">
          <span class="isbar-progress-label">交班組句（${picked.length}/${total}）</span>
          <div class="isbar-pills">${stepPillsHtml}</div>
        </div>
        <div class="isbar-ctrl-btns">
          <button type="button" class="ghost-btn isbar-mini-btn" id="btn-isbar-undo" ${picked.length === 0 ? "disabled" : ""}>退回一段</button>
          <button type="button" class="ghost-btn isbar-mini-btn" id="btn-isbar-reset" ${picked.length === 0 ? "disabled" : ""}>重排</button>
          <button type="button" class="primary-btn isbar-submit-btn ${allPicked ? "is-ready" : ""}" id="btn-isbar-submit" ${allPicked ? "" : "disabled"}>確認交班 →</button>
        </div>
      </div>
      <div class="isbar-preview" id="isbar-preview">${assembledHtml}</div>
    `;
    choicesEl.appendChild(composer);

    const undoBtn = composer.querySelector("#btn-isbar-undo");
    const resetBtn = composer.querySelector("#btn-isbar-reset");
    const submitBtn = composer.querySelector("#btn-isbar-submit");

    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (state.isbarPickedIds.length === 0) return;
        if (AUDIO) AUDIO.playSfx("hover");
        state.isbarPickedIds.pop();
        renderIsbarOrderNode(node, choicesEl);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (state.isbarPickedIds.length === 0) return;
        if (AUDIO) AUDIO.playSfx("hover");
        state.isbarPickedIds = [];
        renderIsbarOrderNode(node, choicesEl);
      });
    }
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        if (state.isbarPickedIds.length < total) return;
        if (AUDIO) AUDIO.playSfx("select");
        handleIsbarSubmit(node, cfg, segById);
      });
    }

    // 2) 下方 5 張打散的簡短段落卡片（1-2 行，零字母劇透；教官開提詞才顯示 ISBAR 代碼）
    const listWrap = document.createElement("div");
    listWrap.className = "isbar-seg-list";
    orderedSegs.forEach((seg, idx) => {
      const pickedIdx = picked.indexOf(seg.id);
      const isPicked = pickedIdx !== -1;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn isbar-seg-btn" + (isPicked ? " is-picked" : "");
      btn.dataset.segId = seg.id;
      btn.dataset.choiceIndex = String(idx + 1);
      btn.innerHTML = `
        <span class="choice-cursor" aria-hidden="true">▸</span>
        <div class="choice-main">
          <span class="choice-key isbar-key ${isPicked ? "is-picked" : ""}">${isPicked ? String(pickedIdx + 1) : "•"}</span>
          <span>${interpolate(seg.text)}</span>
          ${isPicked ? `<span class="choice-tag tag-done">第 ${pickedIdx + 1} 句</span>` : ""}
        </div>
        ${instructor.showHints && seg.instructorHint ? `<div class="choice-hint">[教官提詞] ${seg.instructorHint}</div>` : ""}
      `;
      btn.addEventListener("mouseenter", () => {
        if (AUDIO) AUDIO.playSfx("hover");
      });
      btn.addEventListener("click", () => {
        const pos = state.isbarPickedIds.indexOf(seg.id);
        if (pos !== -1) {
          state.isbarPickedIds.splice(pos, 1);
          if (AUDIO) AUDIO.playSfx("hover");
        } else if (state.isbarPickedIds.length < total) {
          state.isbarPickedIds.push(seg.id);
          if (AUDIO) AUDIO.playSfx("select");
        }
        renderIsbarOrderNode(node, choicesEl);
      });
      listWrap.appendChild(btn);
    });
    choicesEl.appendChild(listWrap);
  }

  function handleIsbarSubmit(node, cfg, segById) {
    pushHistory();
    const picked = (state.isbarPickedIds || []).slice();
    const expected = cfg.correctOrder || cfg.segments.map((s) => s.id);
    const isCorrect =
      picked.length === expected.length && picked.every((id, idx) => id === expected[idx]);

    const assembledSentence = picked
      .map((id) => interpolate((segById[id] && segById[id].text) || ""))
      .join("");
    const correctOutline = expected
      .map((id, i) => {
        const s = segById[id];
        return `${i + 1}. ${s ? s.stepLabel || id : id}`;
      })
      .join(" → ");

    state.isbarPickedIds = [];
    const outcome = isCorrect ? cfg.onSuccess : cfg.onWrongOrder;
    const deltas = applyEffects({
      stats: outcome.stats,
      ppeOn: outcome.ppeOn,
      ppeNote: outcome.ppeNote,
      flags: outcome.flags,
      competency: outcome.competency,
      mistake: outcome.mistake
    });

    if (AUDIO) {
      AUDIO.playSfx(isCorrect ? "statUp" : "statDown");
    }

    const resp = outcome.response || {};
    const finalRespText = interpolate(resp.text || "")
      .replace(/\{\{assembled\}\}/g, assembledSentence)
      .replace(/\{\{correctOutline\}\}/g, correctOutline);

    state.pendingResponse = {
      speaker: resp.speaker || "doctor",
      scene: resp.scene || node.scene,
      stageMood: resp.stageMood,
      musicTrack: resp.musicTrack,
      leftChar: resp.leftChar !== undefined ? resp.leftChar : node.leftChar,
      rightChar: resp.rightChar !== undefined ? resp.rightChar : node.rightChar,
      activeSide: resp.activeSide || "right",
      text: finalRespText,
      nextNodeId: outcome.next || "ending_evaluation"
    };
    saveGameSnapshot();
    renderCurrentNode(deltas);
  }

  // -------------------------------------------------------------------------
  // 處理整備動作
  // -------------------------------------------------------------------------
  function handlePrepAction(node, act, checkResult) {
    pushHistory();
    state.prepDoneIds.push(act.id);
    if (act && act.label) {
      pushBacklogEntry({
        speaker: state.playerName || CFG.defaultPlayerName,
        chapter: node ? node.chapter || "" : "",
        text: interpolate(act.label),
        isChoice: true
      });
    }

    let feedbackText = act.feedback || "";
    let deltas = null;
    let seniorMood = act.endsPrepImmediately ? "senior_serious" : "senior_calm";
    const wearOutcome =
      act.wearOutcomes && checkResult && checkResult.wearPos ? act.wearOutcomes[checkResult.wearPos] : null;

    if (wearOutcome && checkResult && checkResult.powerState && checkResult.powerState !== "ready") {
      seniorMood = "senior_serious";
      if (checkResult.powerState === "off") {
        feedbackText =
          "你把還沒開機的隨身氣體偵測器直接夾上身就準備發車——螢幕全黑、完全沒長按開機確認電量與警報！老顧低頭忙著清點急救包沒注意到，只是口頭提醒了一句：「偵測器記得確認有在運作喔。」";
        deltas = applyEffects({
          stats: { safety: -12, control: -10, team: -2, stress: 10 },
          flags: { silentBeeperTrap: true },
          mistake: "未長按開機即將隨身氣體偵測器帶出門（未確認電量與警報作動，進場將失去偵測預警）"
        });
      } else {
        const badPosText = checkResult.wearPos !== "chest" ? "，而且還掛錯了位置" : "";
        feedbackText = `你按開偵測器但沒等畫面完成新鮮空氣歸零（FAS?）就直接帶去佩戴${badPosText}！老顧瞥見螢幕提醒：「沒在戶外新鮮空氣先做完歸零就直接帶進屋，數值基準容易漂移誤判！下次一定要等歸零完成，而且夾胸前領口呼吸帶！」`;
        deltas = applyEffects({
          stats: { safety: -6, control: -8, team: 0, stress: 8 },
          ppeOn: ["co_detector"],
          ppeNote: { co_detector: "已開機但未完成新鮮空氣歸零即上勤（基準偏移風險）" },
          flags: { detectorTested: true },
          mistake: `隨身氣體偵測器開機後未完成新鮮空氣歸零即攜帶出勤${checkResult.wearPos !== "chest" ? "，且未佩戴於胸前領口呼吸帶" : ""}`
        });
      }
    } else if (wearOutcome) {
      feedbackText = wearOutcome.feedback || feedbackText;
      deltas = applyEffects({
        stats: wearOutcome.stats,
        ppeOn: wearOutcome.ppeOn,
        ppeUnavailable: wearOutcome.ppeUnavailable,
        ppeNote: wearOutcome.ppeNote,
        flags: wearOutcome.flags,
        competency: wearOutcome.competency,
        mistake: wearOutcome.mistake
      });
    } else if (checkResult && typeof checkResult.reqTotal === "number" && !checkResult.allDone) {
      seniorMood = "senior_serious";
      const missingList = Array.isArray(checkResult.missingItems) ? checkResult.missingItems : [];
      const missingCount = missingList.length;
      const missingIds = new Set(missingList.map((m) => m.id));
      const missedNames = missingList.map((m) => m.title).join("、");
      const severeOmission = checkResult.reqDone === 0 || missingCount > Math.ceil(checkResult.reqTotal / 2);

      // 依實際漏測項目過濾掉未確認的裝備旗標（如漏測手電筒就不給 hasFlashlight）
      const filteredFlags = Object.assign({}, act.flags || {});
      if (missingIds.has("flashlight")) delete filteredFlags.hasFlashlight;
      if (missingIds.has("vest")) delete filteredFlags.woreReflectiveVest;
      if (severeOmission) {
        Object.keys(filteredFlags).forEach((k) => {
          delete filteredFlags[k];
        });
      }

      if (severeOmission) {
        feedbackText = `你幾乎沒實測器材就急著發車（漏測：${missedNames}）！老顧一把拉住車門神色凝重：「裝備沒按過、扣環沒拉過就要上路？點班表不要只打勾，要真的測試過，這樣進現場太危險了！」`;
        deltas = applyEffects({
          stats: { safety: -12, control: -10, team: -4, stress: 12 },
          flags: filteredFlags,
          mistake: `發車前未落實裝備實機測試即出發，嚴重遺漏：${missedNames}（手冊 p.7 功能性實測）`
        });
      } else {
        const baseRoleEff = act.roleSpecificEffect ? act.roleSpecificEffect[state.roleTier] : act;
        const partialPpeNote = {};
        if (baseRoleEff && baseRoleEff.ppeNote) {
          Object.keys(baseRoleEff.ppeNote).forEach((k) => {
            partialPpeNote[k] = `${baseRoleEff.ppeNote[k]}（漏測 ${missedNames}，由老顧提醒補測）`;
          });
        }
        feedbackText = `你急著上車沒把檯面裝備全測完——漏測了「${missedNames}」！老顧皺眉替你補測一輪：「點班表不要只打勾，要真的測試過！少測任何一件，進現場失靈就是拿弟兄的安全去賭！」`;
        deltas = applyEffects({
          stats: {
            safety: -4 - missingCount * 2,
            control: -4 - missingCount * 2,
            team: 0,
            stress: 5 + missingCount * 2
          },
          ppeOn: baseRoleEff && baseRoleEff.ppeOn,
          ppeUnavailable: baseRoleEff && baseRoleEff.ppeUnavailable,
          ppeNote: partialPpeNote,
          flags: filteredFlags,
          mistake: `發車前裝備實測不完整，漏測：${missedNames}（手冊 p.7 功能性實測）`
        });
      }
    } else if (act.roleSpecificEffect) {
      const roleEff = act.roleSpecificEffect[state.roleTier];
      feedbackText = roleEff.feedback;
      deltas = applyEffects({
        stats: roleEff.stats,
        ppeOn: roleEff.ppeOn,
        ppeUnavailable: roleEff.ppeUnavailable,
        ppeNote: roleEff.ppeNote,
        flags: act.flags,
        competency: act.competency,
        mistake: act.mistake
      });
    } else {
      deltas = applyEffects({
        stats: act.stats,
        ppeOn: act.ppeOn,
        ppeUnavailable: act.ppeUnavailable,
        ppeNote: act.ppeNote,
        flags: act.flags,
        competency: act.competency,
        mistake: act.mistake
      });
    }

    const doneAll = act.endsPrepImmediately || state.prepDoneIds.length >= node.maxActions;
    const nextNodeId = doneAll ? node.next : state.nodeId;
    const finishNote = node.prepFinishNote || "（整備階段結束，救護車鳴笛駛出分隊前往現場！）";
    const remainNote = node.prepRemainNote || "（還有 1 項整備行動可執行。）";

    state.pendingResponse = {
      speaker: "senior",
      leftChar: seniorMood,
      rightChar: "partner_eager",
      activeSide: "left",
      text: feedbackText + "\n\n" + (doneAll ? finishNote : remainNote),
      nextNodeId: nextNodeId
    };
    saveGameSnapshot();
    renderCurrentNode(deltas);
  }

  // -------------------------------------------------------------------------
  // 處理一般選項（含退路檢查、裝備連動、Near-Miss 支線與 BE 觸發）
  // -------------------------------------------------------------------------
  function handleChoice(node, ch) {
    pushHistory();
    if (ch && ch.label) {
      pushBacklogEntry({
        speaker: state.playerName || CFG.defaultPlayerName,
        chapter: node ? node.chapter || "" : "",
        text: interpolate(ch.label),
        isChoice: true
      });
    }

    // 特殊判定 1：突發 A 撤離時，檢查先前站位退路是否暢通！
    if (ch.checkExitAndGear && !state.flags.exitClear) {
      if (state.flags.hasFlashlight) {
        // 整備時有檢查手電筒：觸發「強光＋器材格擋驚險脫困」支線
        const deltas = applyEffects({
          stats: { safety: -8, control: 5, team: 10, stress: 12 },
          mistake: "突發 A（驚險脫困）：因稍早退路受阻，所幸靠整備時實測過的手電筒強光直射與急救包格擋才硬生生衝出大門（手冊 p.111）。"
        });
        state.pendingResponse = {
          speaker: "senior",
          leftChar: "senior_serious",
          rightChar: "partner_shocked",
          activeSide: "left",
          text: "【驚險閃過！】剛才退路一時卡住，差點退不出去！危急瞬間你抽出整備時測過的手電筒直射強光干擾視線、順手舉起急救包擋在身前才硬生生衝出大門！老顧心有餘悸拍拍你：「這趟靠裝備撿回一條命，回分隊一定要把這起驚險插曲寫下來，大家好好檢討站位！」",
          nextNodeId: "ending_evaluation"
        };
        saveGameSnapshot();
        renderCurrentNode(deltas);
        return;
      } else {
        // 沒留退路又沒備手電筒 → 直接觸發 BE-4 受困死角
        const trappedNote =
          state.roleTier === "volunteer"
            ? "剛才踏進屋內彎腰收刀讓退路中斷、手電筒也沒先測，等亮刀才想退已經來不及——協勤務必穩守門外退路，別單身深入屋內。"
            : "前面站進沙發內側把退路堵死、手電筒也沒先測，等亮刀才想退已經出不去——進門第一步一定要先把退路站好。";
        applyEffects({
          stats: { safety: -60, control: -15, stress: 25 },
          mistake: trappedNote
        });
        triggerBadEnding("be4_trapped");
        return;
      }
    }

    // 一般效果套用（支援一般節點同時點亮安全檢核／裝備燈號）
    const deltas = applyEffects({
      stats: ch.stats,
      ppeOn: ch.ppeOn,
      ppeUnavailable: ch.ppeUnavailable,
      ppeNote: ch.ppeNote,
      flags: ch.flags,
      competency: ch.competency,
      mistake: ch.mistake
    });

    // 若觸發事故結局（BE）
    if (ch.triggerBE) {
      triggerBadEnding(ch.triggerBE);
      return;
    }

    // 數值正負向輕微音效反饋
    if (AUDIO && deltas) {
      if ((deltas.safety || 0) <= -14) AUDIO.playSfx("statDown");
      else if ((deltas.safety || 0) >= 6 || (deltas.control || 0) >= 12) AUDIO.playSfx("statUp");
    }

    // 特殊判定 2：突發 C 正確處置但未戴標準 PPE（口罩／手套）時補加提醒
    let respText = ch.response ? ch.response.text : "";
    if (ch.response && ch.response.textByFlag) {
      const bf = ch.response.textByFlag;
      respText = state.flags[bf.flag] ? bf.whenTrue : bf.whenFalse;
    }
    if (ch.checkStandardPPE && (state.ppe.mask !== "on" || state.ppe.gloves !== "on")) {
      const ppeWarn =
        "\n\n老顧補了一句：「這波判斷很準，不過剛才出門漏戴了口罩或手套，碰到劇烈掙扎的病人超容易被抓傷或噴到口水——下次上車先把基本防護戴滿！」";
      respText += ppeWarn;
      applyEffects({
        stats: { safety: -10 },
        mistake: "剛才出門漏戴口罩或手套，接觸躁動個案很容易被抓傷或噴到口水；下次上車前先把基本防護戴滿。"
      });
    }

    // 特殊判定 3（第二卷前因連動）：若車廂急煞前未落實輪腳鎖點／零飛射物，即使急煞當下沒解安全帶仍記錄 Near-Miss
    if (ch.checkStretcherLock && state.flags.stretcherLocked === false) {
      const lockWarn =
        "\n\n老顧捏了把冷汗：「急煞時你有乖乖繫好安全帶沒起身硬擋，做得很好！但剛才上車漏了固定氧氣鋼瓶跟拉測擔架鎖，鋼瓶還是滾出來撞到床腳——差點就變飛射物砸傷人了。」";
      respText += lockWarn;
      applyEffects({
        stats: { safety: -8, stress: 8 },
        mistake: "上車時漏了拉測擔架鎖點與固定鋼瓶，遇到急煞器材就會在車廂亂飛；開車前一定要把裝備扣回座架。"
      });
    }

    if (ch.response) {
      state.pendingResponse = {
        speaker: ch.response.speaker,
        scene: ch.response.scene,
        stageMood: ch.response.stageMood,
        musicTrack: ch.response.musicTrack,
        leftChar: ch.response.leftChar,
        rightChar: ch.response.rightChar,
        activeSide: ch.response.activeSide,
        text: respText,
        nextNodeId: ch.next
      };
      saveGameSnapshot();
      renderCurrentNode(deltas);
    } else {
      state.nodeId = ch.next;
      saveGameSnapshot();
      renderCurrentNode(deltas);
    }
  }

  // -------------------------------------------------------------------------
  // 節點 6：R1 現代 119 現場無線電掃頻突發鎖定邏輯（取代古銅轉盤）
  // -------------------------------------------------------------------------
  function renderWheelOverlay() {
    syncCompassSvgLabels();
    const lock = instructor.wheelLock;
    const badge = $("wheel-mode-badge");
    if (lock === "random") {
      badge.textContent = "自學隨機掃頻模式（4 大現場變數）";
    } else {
      const ev = activeCase.wheelEvents.find((e) => e.id === lock);
      badge.textContent = `教官指定頻道：將鎖定「${ev ? ev.title : lock}」`;
    }

    const spinBtn = $("btn-spin-wheel");
    const enterBtn = $("btn-enter-event");
    const resBox = $("wheel-result-box");
    const rxPill = $("radio-rx-pill");
    const freqEl = $("radio-freq");
    const waveEl = $("radio-wave-bars");
    const radioBody = $("radio-body");
    const cells = document.querySelectorAll("#radio-ch-grid .radio-ch-cell");

    cells.forEach((c) => {
      c.classList.remove("is-scanning-hit", "is-locked");
      if (state && state.drawnEventId && !wheelSpinning && c.dataset.eventId === state.drawnEventId) {
        c.classList.add("is-locked");
      }
    });

    if (waveEl) waveEl.classList.toggle("is-scanning", wheelSpinning);
    if (radioBody) {
      radioBody.classList.toggle("is-scanning", wheelSpinning);
      radioBody.classList.toggle("is-locked", Boolean(state && state.drawnEventId && !wheelSpinning));
    }

    if (state && state.drawnEventId && !wheelSpinning) {
      const ev = activeCase.wheelEvents.find((e) => e.id === state.drawnEventId);
      const freqMap = { A: "CH-119.2 MHz", B: "CH-119.4 MHz", C: "CH-119.6 MHz", D: "CH-119.8 MHz" };
      if (rxPill) rxPill.textContent = "RX LOCKED";
      if (freqEl) freqEl.textContent = freqMap[ev.id] || "CH-119.9 MHz";
      spinBtn.classList.add("hidden");
      enterBtn.classList.remove("hidden");
      resBox.classList.remove("hidden");
      resBox.textContent = `${ev.title} — ${ev.tag}`;
    } else {
      if (rxPill) rxPill.textContent = wheelSpinning ? "SCANNING..." : "RX STANDBY";
      if (freqEl && !wheelSpinning) freqEl.textContent = "CH-119.0 MHz";
      spinBtn.classList.remove("hidden");
      spinBtn.disabled = wheelSpinning;
      enterBtn.classList.add("hidden");
      resBox.classList.add("hidden");
    }
  }

  function spinWheel() {
    if (wheelSpinning) return;
    wheelSpinning = true;
    $("btn-spin-wheel").disabled = true;

    let chosen;
    if (instructor.wheelLock !== "random") {
      chosen = activeCase.wheelEvents.find((e) => e.id === instructor.wheelLock) || activeCase.wheelEvents[0];
    } else {
      const idx = Math.floor(Math.random() * activeCase.wheelEvents.length);
      chosen = activeCase.wheelEvents[idx];
    }

    if (radioScanTimer) {
      clearInterval(radioScanTimer);
      radioScanTimer = null;
    }
    renderWheelOverlay();
    if (AUDIO) AUDIO.playWheelSequence();

    const ids = ["A", "B", "C", "D"];
    const freqs = ["CH-119.1 MHz", "CH-119.3 MHz", "CH-119.5 MHz", "CH-119.7 MHz", "CH-119.9 MHz"];
    let tick = 0;
    const freqEl = $("radio-freq");
    const cells = Array.from(document.querySelectorAll("#radio-ch-grid .radio-ch-cell"));

    radioScanTimer = setInterval(() => {
      const curId = ids[tick % ids.length];
      cells.forEach((c) => c.classList.toggle("is-scanning-hit", c.dataset.eventId === curId));
      if (freqEl) freqEl.textContent = freqs[tick % freqs.length];
      tick += 1;
    }, 120);

    const scanMs = AUDIO && AUDIO.isReducedMotion() ? 350 : 1550;
    setTimeout(() => {
      if (radioScanTimer) {
        clearInterval(radioScanTimer);
        radioScanTimer = null;
      }
      wheelSpinning = false;
      state.drawnEventId = chosen.id;

      // 紀錄至該卷本機圖鑑
      const codex = loadCodex(activeCase.id);
      if (!codex.eventIds.includes(chosen.id)) {
        codex.eventIds.push(chosen.id);
        saveCodex(codex, activeCase.id);
      }

      saveGameSnapshot();
      renderWheelOverlay();
    }, scanMs);
  }

  function enterDrawnEvent() {
    if (!state || !state.drawnEventId) return;
    const ev = activeCase.wheelEvents.find((e) => e.id === state.drawnEventId);
    if (!ev) return;
    pushHistory();
    state.nodeId = ev.targetNode;
    delete crisisUrgedNodes[ev.targetNode];
    saveGameSnapshot();
    renderCurrentNode();
    triggerCrisisShake();
    if (AUDIO) {
      AUDIO.playSfx("crisisImpact");
      AUDIO.vibrateImpact([55, 70, 45]);
    }
  }

  // -------------------------------------------------------------------------
  // 事故結局（BE）定格畫面（安全紅線強制歸 0、老顧拍肩人話復盤＋手冊條文收合）
  // -------------------------------------------------------------------------
  function triggerBadEnding(beId) {
    const be = activeCase.badEndings[beId];
    if (!be) return;
    // 先立即靜音 BGM，避免後方 renderHUD() 內 syncStressEffects() 在切畫面瞬間重啟 tension 音軌
    if (AUDIO) {
      AUDIO.setTrack("silence");
    }
    state.activeBE = beId;
    // 踩踏致命安全紅線時，安全防護直接歸零（若點擊回溯將還原快照）
    state.stats.safety = 0;
    if (!state.beEncountered.includes(beId)) {
      state.beEncountered.push(beId);
    }

    const codex = loadCodex(activeCase.id);
    if (!codex.beIds.includes(beId)) {
      codex.beIds.push(beId);
      saveCodex(codex, activeCase.id);
    }
    saveGameSnapshot();
    renderHUD();

    const stampText = be.stamp.length === 4 ? be.stamp.slice(0, 2) + "\n" + be.stamp.slice(2) : be.stamp;
    $("be-stamp").innerHTML = stampText.replace("\n", "<br />");
    $("be-stamp").dataset.rawStamp = be.stamp;
    $("be-title").textContent = be.title;
    applyAssetSlot($("be-cg-img"), "endings", beId, { preventFlash: true });
    $("be-cg-img").alt = be.title + " 警示插圖";
    const sumRaw = be.roleSummary && be.roleSummary[state.roleTier] ? be.roleSummary[state.roleTier] : be.summary;
    $("be-summary").textContent = interpolate(sumRaw);

    // 動態裝備補充警示
    const extraEl = $("be-gear-extra");
    let extraMsg = "";
    if (beId === "be1_hotzone" && (state.ppe.vest === "on" || state.ppe.helmet === "on")) {
      extraMsg = be.vestNoteIfWorn;
    } else if (beId === "be3_barehand_knife" && (state.ppe.mask !== "on" || state.ppe.gloves !== "on")) {
      extraMsg = be.noPpeExtra;
    }
    if (extraMsg) {
      extraEl.textContent = extraMsg;
      extraEl.classList.remove("hidden");
    } else {
      extraEl.classList.add("hidden");
    }

    const rulesList = $("be-rules-list");
    rulesList.innerHTML = "";
    be.violatedRules.forEach((r) => {
      const li = document.createElement("li");
      li.textContent = r;
      rulesList.appendChild(li);
    });

    // 學員預設收合手冊條文、教官模式解鎖時自動展開方便教室引用
    const beDetails = $("be-manual-details");
    if (beDetails) {
      beDetails.open = Boolean(instructor.unlocked);
    }

    $("be-just-text").textContent = interpolate(be.justCulture);
    showScreen("be");
    triggerCrisisShake();

    // 嚴肅 BE 聲光演出：立刻靜音 BGM → 低鳴警鐘＋微震＋方印落章
    if (AUDIO) {
      AUDIO.setTrack("silence");
      AUDIO.playSfx("beAlarm");
      AUDIO.vibrateImpact([80, 70, 80]);
      setTimeout(() => AUDIO.playSfx("stamp"), 140);
    }
    const beCard = document.querySelector("#screen-be .be-card");
    const beSeal = $("be-stamp");
    if (beCard && beSeal) {
      beCard.classList.remove("anim-enter");
      beSeal.classList.remove("anim-stamp");
      void beCard.offsetWidth;
      beCard.classList.add("anim-enter");
      beSeal.classList.add("anim-stamp");
    }
  }

  // -------------------------------------------------------------------------
  // 結算稱號評定、Near-Miss 趣味印章解鎖、返隊人話復盤與回報
  // -------------------------------------------------------------------------
  function findUnlockedNearMiss(endedViaBE) {
    if (endedViaBE || !state || !Array.isArray(activeCase.nearMissStamps)) return null;
    const mCount = state.mistakes.length;
    for (let i = 0; i < activeCase.nearMissStamps.length; i++) {
      const nm = activeCase.nearMissStamps[i];
      if (nm.flagKey && state.flags && state.flags[nm.flagKey]) {
        return nm;
      }
      if (typeof nm.minMistakes === "number" && mCount >= nm.minMistakes) {
        return nm;
      }
    }
    return null;
  }

  function evaluateRank(endedViaBE) {
    const s = state.stats;
    const mCount = state.mistakes.length;
    const rc = activeCase.rankCopy || {};
    if (endedViaBE) {
      return (
        rc.be || {
          seal: "演練\n喊卡",
          title: "這趟先喊卡・幸好只是演練",
          comment: "老顧按住你肩膀：「幸好這只是演練，不是真的在現場。想幫人、想搶快我都懂，但我們受了傷就幫不了下一個病人——喘口氣，回溯再走一次看看哪裡能早點煞車。」"
        }
      );
    }
    if (s.safety >= 90 && s.team >= 75 && mCount === 0) {
      if (state.roleTier === "emt") {
        return (
          rc.perfectEmt || {
            seal: "準時\n交班",
            title: "08:00 準時交班・全員平安下莊",
            comment: "老顧把鋁罐咖啡丟給你：「這趟穩。該等警察沒硬衝、進門先留退路、亮刀果斷帶人撤——救護跑久了你就懂，平安交班去吃早餐，比什麼英雄事蹟都實在。」"
          }
        );
      }
      return (
        rc.perfectVolunteer || {
          seal: "準時\n交班",
          title: "08:00 準時交班・最放心的門口搭檔",
          comment: "老顧拍拍你肩膀：「今天多虧你守住門口跟死角，還記得開口提醒我。很多人以為來協勤就是要幫忙往前衝，其實幫大家顧好回家的路，才是最難也最值錢的。」"
        }
      );
    }
    const nmHit = findUnlockedNearMiss(false);
    if (nmHit && (mCount >= 2 || (nmHit.flagKey && state.flags[nmHit.flagKey]))) {
      return {
        seal: nmHit.seal || "險過\n一關",
        title: nmHit.title,
        comment: nmHit.comment,
        nearMissId: nmHit.id,
        nearMissStamp: nmHit
      };
    }
    if (s.safety >= 70 && mCount <= 1) {
      return (
        rc.good || {
          seal: "平安\n下莊",
          title: "平安下莊・差一點就更穩",
          comment: "老顧遞給你一杯水：「人都有安全回來就好！剛才那個小細節我自己菜鳥時期也踩過一次，下次出車前多瞄一眼，就完全沒問題了。」"
        }
      );
    }
    return (
      rc.nearMiss || {
        seal: "八字\n夠重",
        title: "八字夠重・差點上新聞",
        comment: "老顧拉張塑膠椅坐你旁邊：「別臉臭啦，這趟人都沒事就是賺到。不過剛才那幾下真的算運氣好——趁記憶還新順一遍，下次就不會再冷汗直流了。」"
      }
    );
  }

  function renderSummaryScreen(endedViaBE) {
    state.isEnded = true;
    clearSavedGame(activeCase.id);

    const rank = evaluateRank(endedViaBE);
    const nmHit = rank.nearMissStamp || findUnlockedNearMiss(endedViaBE);

    const codex = loadCodex(activeCase.id);
    codex.runs += 1;
    if (!endedViaBE && !codex.clearedTiers.includes(state.roleTier)) {
      codex.clearedTiers.push(state.roleTier);
    }
    if (!endedViaBE && Array.isArray(activeCase.nearMissStamps)) {
      const mCount = state.mistakes.length;
      activeCase.nearMissStamps.forEach((nm) => {
        const hit =
          (nm.flagKey && state.flags && state.flags[nm.flagKey]) ||
          (typeof nm.minMistakes === "number" && mCount >= nm.minMistakes);
        if (hit && !codex.nearMissIds.includes(nm.id)) {
          codex.nearMissIds.push(nm.id);
        }
      });
    }
    if (nmHit && !codex.nearMissIds.includes(nmHit.id)) {
      codex.nearMissIds.push(nmHit.id);
    }
    saveCodex(codex, activeCase.id);

    const evObj = activeCase.wheelEvents.find((e) => e.id === state.drawnEventId);
    const evName = evObj ? evObj.title : "尚未進入現場突發";
    const rw = state.rewindCount || 0;
    const passTag = endedViaBE ? `事故中止（回溯 ${rw} 次）` : rw === 0 ? "一次通關" : `回溯修正 ${rw} 次`;

    if ($("summary-tag")) $("summary-tag").textContent = `${CFG.appTitle}・${activeCase.volumeTag || "演練"}返隊總結`;
    $("summary-seal").innerHTML = rank.seal.replace("\n", "<br />");
    $("summary-rank").textContent = rank.title;
    $("summary-meta").textContent = `${activeCase.title}｜${state.playerName}（${state.roleLabel}）｜${evName}｜${passTag}`;
    $("summary-comment").textContent = interpolate(rank.comment);

    const seniorAv = document.querySelector(".senior-note-avatar");
    if (seniorAv) {
      applyAssetSlot(seniorAv, "characters", endedViaBE || nmHit ? "senior_calm" : "senior_smile");
    }

    const nmBanner = $("summary-nearmiss-banner");
    if (nmBanner) {
      if (nmHit) {
        nmBanner.innerHTML = `<strong>解鎖趣味 Near-Miss 印章：【${nmHit.stampName || nmHit.title}】</strong> — ${nmHit.badgeNote || "已收錄進本卷圖鑑，趁記憶還新順一下流程就好，別把運氣當常態！"}`;
        nmBanner.classList.remove("hidden");
      } else {
        nmBanner.classList.add("hidden");
      }
    }

    // 隱藏跨專業默契彩蛋（支援嚴格零失誤條件＋條件解鎖專屬結尾大圖與圖鑑紀錄）
    const ep = activeCase.juniorEpilogue;
    const epUnlocked = Boolean(
      ep &&
        !endedViaBE &&
        (!ep.requireZeroMistakes || state.mistakes.length === 0) &&
        (!ep.forbidFlag || !state.flags[ep.forbidFlag]) &&
        (Array.isArray(ep.requiredFlags)
          ? ep.requiredFlags.every((fk) => Boolean(state.flags[fk]))
          : typeof ep.minValue === "number"
            ? Number(state.flags[ep.flagKey] || 0) >= ep.minValue
            : Boolean(state.flags[ep.flagKey]))
    );
    if (epUnlocked && !codex.hiddenUnlocked) {
      codex.hiddenUnlocked = true;
      saveCodex(codex, activeCase.id);
    }

    const jrEl = $("summary-junior-epilogue");
    if (jrEl) {
      if (epUnlocked) {
        jrEl.innerHTML = `
          <img class="junior-epilogue-avatar" alt="${ep.speakerName || "搭檔"}" />
          <div class="junior-epilogue-body">
            <span class="junior-epilogue-badge">${ep.badge || "跨專業默契彩蛋"}</span>
            <p class="junior-epilogue-text">${interpolate(ep.text)}</p>
          </div>`;
        const jImg = jrEl.querySelector(".junior-epilogue-avatar");
        if (jImg && ep.avatarKey) applyAssetSlot(jImg, "characters", ep.avatarKey);
        jrEl.classList.remove("hidden");
      } else {
        jrEl.classList.add("hidden");
        jrEl.innerHTML = "";
      }
    }

    // 平安返隊解鎖對應幕間短章《分隊夜話》（純日常心境互動，課堂可略過）
    const ntCard = $("summary-nighttalk-card");
    if (ntCard) {
      const matchedNt = !endedViaBE ? NIGHT_TALKS.find((x) => x.caseId === activeCase.id) : null;
      if (matchedNt) {
        const alreadyRead = loadNightTalkReadIds().includes(matchedNt.id);
        ntCard.innerHTML = `
          <div class="snt-meta">
            <span class="snt-badge">${alreadyRead ? "幕間短章《分隊夜話》・已讀可重溫" : "新解鎖幕間《分隊夜話》"}</span>
            <span class="snt-title">${matchedNt.volLabel}：《${matchedNt.title}》</span>
            <span class="snt-note">約 2 分鐘分隊日常與人物心境（無考題、無 BE；課堂趕時間可略過，之後隨時於首頁重看）</span>
          </div>
          <button id="btn-summary-open-nt" class="primary-btn" type="button">${alreadyRead ? "重溫分隊夜話 →" : "進入幕間閱讀 →"}</button>
        `;
        ntCard.classList.remove("hidden");
        const openNtBtn = $("btn-summary-open-nt");
        if (openNtBtn) {
          openNtBtn.addEventListener("click", () => openNightTalkPlayer(matchedNt.id));
        }
      } else {
        ntCard.classList.add("hidden");
        ntCard.innerHTML = "";
      }
    }

    // 結尾插圖：若解鎖條件型專屬結尾圖則優先顯示；否則依本卷預設返隊圖；事故結局顯示對應警示定格
    const sumCgImg = $("summary-cg-img");
    const sumCgCap = $("summary-cg-caption");
    if (sumCgImg) {
      if (endedViaBE && state.activeBE) {
        applyAssetSlot(sumCgImg, "endings", state.activeBE, { preventFlash: true });
        sumCgImg.alt = "事故復盤警示插圖";
        if (sumCgCap) sumCgCap.textContent = "演練定格 — 每次出錯留在演練裡，就是為了真實出勤全部弟兄平安回家";
      } else {
        const finalCgKey = (epUnlocked && ep && ep.unlockEndingCgKey) || activeCase.endingCgKey || "ending_safe_return";
        const finalCgCap =
          (epUnlocked && ep && ep.unlockEndingCgCaption) ||
          activeCase.endingCgCaption ||
          `${CFG.appTitle}｜${CFG.appSubtitleEn} — 清晨歸隊，全部弟兄平安回家`;
        applyAssetSlot(sumCgImg, "endings", finalCgKey, { preventFlash: true });
        sumCgImg.alt = "全員平安返隊結尾插圖";
        if (sumCgCap) sumCgCap.textContent = finalCgCap;
      }
    }

    // 正五邊形五維雷達圖（全軸正向：越往外數值越高代表越穩健）
    const axes = getFiveAxisMetrics();
    const radarEl = $("summary-radar");
    if (radarEl) {
      radarEl.innerHTML = renderSummaryRadarSvg(axes, endedViaBE);
    }

    // 獨立「壓力負荷」三段變色警戒條（與頂部 HUD 壓力負荷完全對應，越低越穩）
    const stressVal = state.stats.stress;
    const sm = getStressMeta(stressVal);
    const stressLbl = getStatLabels().stress;
    const stressMeterEl = $("summary-stress-meter");
    if (stressMeterEl) {
      stressMeterEl.className = "summary-stress-meter stress-" + sm.tier;
      stressMeterEl.innerHTML = `
        <div class="stress-meter-head">
          <span class="stress-meter-title">
            <span>${stressLbl}</span>
            <span class="stress-meter-badge">${sm.fullTag}</span>
          </span>
          <strong class="stress-meter-val" style="color:${sm.color}">${stressVal} / 100</strong>
        </div>
        <div class="stress-meter-track">
          <div class="stress-meter-fill ${sm.barClass}" style="width:${stressVal}%"></div>
          <span class="stress-meter-mark" style="left:35%" title="35 分緊繃門檻"></span>
          <span class="stress-meter-mark" style="left:70%" title="70 分過載警戒"></span>
        </div>
        <p class="stress-meter-note">※ 越低越穩（0–35 平穩、36–69 緊繃、70 以上過載警戒）；上方五邊形「${getStatLabels().calm}」＝ 100 − ${stressLbl}</p>
      `;
    }

    // 個人防護／安全檢核摘要
    const ppeEl = $("summary-ppe");
    ppeEl.innerHTML = getPpeCatalog()
      .map((item) => {
        const st = state.ppe[item.id] || "off";
        const cls = st === "on" ? "on" : st === "unavailable" ? "unavail" : "off";
        const label = getPpeStatusText(st, true);
        return `<span class="sum-ppe-tag ${cls}">${item.name}：${label}</span>`;
      })
      .join("");

    // 這趟守住了哪幾關？（人話版）＋ 教官／手冊條文收合附錄
    const compEl = $("summary-competencies");
    compEl.innerHTML = activeCase.competencies
      .map((c) => {
        const hit = state.competenciesHit.includes(c.id);
        return `<li>
          <span class="${hit ? "comp-ok" : "comp-miss"}">${hit ? UI_ICONS.check : UI_ICONS.triangle}<span>${c.plainLabel || c.label}</span></span>
          <span class="comp-ref">${hit ? "有守住" : "下次留意"}</span>
        </li>`;
      })
      .join("");

    const manualListEl = $("summary-manual-list");
    if (manualListEl) {
      manualListEl.innerHTML = activeCase.competencies
        .map((c) => `<li><span>${c.label}</span><span>${c.ref}</span></li>`)
        .join("");
    }
    const sumDetails = $("summary-manual-details");
    if (sumDetails) {
      sumDetails.open = Boolean(instructor.unlocked);
    }

    // 下趟上車記得帶走的提醒（人話版）
    const misEl = $("summary-mistakes");
    if (state.mistakes.length === 0) {
      misEl.innerHTML = `<li class="no-mistake">${UI_ICONS.check}<span>這趟沒踩雷——該慢的時候慢下來、該撤的時候沒逞強，保持這個節奏就對了。</span></li>`;
    } else {
      misEl.innerHTML = state.mistakes.map((m) => `<li>${m}</li>`).join("");
    }

    // 動態控制「教官 Google 表單」與「前往下一卷／返回首頁」導覽按鈕
    const gfCfg = CFG.googleForm;
    const gformReady = Boolean(gfCfg && gfCfg.enabled && gfCfg.formUrl);
    if ($("btn-submit-gform")) {
      $("btn-submit-gform").classList.toggle("hidden", !gformReady);
    }

    const curCaseIdx = CASES.findIndex((c) => c.id === activeCase.id);
    const nextCaseObj = curCaseIdx >= 0 && curCaseIdx + 1 < CASES.length ? CASES[curCaseIdx + 1] : null;
    const nextBtnTop = $("btn-summary-next-top");
    const nextBtnBot = $("btn-summary-next");
    const nextLblTop = $("summary-next-top-label");
    const nextLblBot = $("summary-next-label");
    const homeBtnTopSpan = $("btn-summary-home-top") && $("btn-summary-home-top").querySelector("span");
    const homeBtnBotSpan = $("btn-replay-home") && $("btn-replay-home").querySelector("span");
    if (nextCaseObj) {
      const nextText = `前往下一卷：${nextCaseObj.volumeTag}《${nextCaseObj.shortTitle || nextCaseObj.title}》→`;
      if (nextBtnTop) {
        nextBtnTop.classList.remove("hidden");
        nextBtnTop.dataset.nextCaseId = nextCaseObj.id;
      }
      if (nextBtnBot) {
        nextBtnBot.classList.remove("hidden");
        nextBtnBot.dataset.nextCaseId = nextCaseObj.id;
      }
      if (nextLblTop) nextLblTop.textContent = nextText;
      if (nextLblBot) nextLblBot.textContent = nextText;
      if (homeBtnTopSpan) homeBtnTopSpan.textContent = "返回首頁選卷";
      if (homeBtnBotSpan) homeBtnBotSpan.textContent = "返回首頁選卷";
    } else {
      if (nextBtnTop) nextBtnTop.classList.add("hidden");
      if (nextBtnBot) nextBtnBot.classList.add("hidden");
      if (homeBtnTopSpan) homeBtnTopSpan.textContent = "重溫全系列・返回首頁選卷";
      if (homeBtnBotSpan) homeBtnBotSpan.textContent = "重溫全系列・返回首頁選卷";
    }

    $("report-toast").classList.add("hidden");
    showScreen("summary");

    // 結算稱號蓋印與氛圍配樂
    if (AUDIO) {
      AUDIO.setTrack(endedViaBE ? "silence" : activeCase.victoryMusicTrack || "victory");
      AUDIO.playSfx("stamp");
    }
    const sumSeal = $("summary-seal");
    if (sumSeal) {
      sumSeal.classList.remove("anim-stamp");
      void sumSeal.offsetWidth;
      sumSeal.classList.add("anim-stamp");
    }
  }

  // -------------------------------------------------------------------------
  // Google 表單預填開啟 / 文字戰報複製 / Canvas 結算印章卡下載
  // -------------------------------------------------------------------------
  function buildReportPayload() {
    const endedViaBE = Boolean(state.activeBE && state.nodeId !== "ending_evaluation");
    const rank = evaluateRank(endedViaBE);
    const evObj = activeCase.wheelEvents.find((e) => e.id === state.drawnEventId);
    const axes = getFiveAxisMetrics();
    const sm = getStressMeta(state.stats.stress);
    const ppeSummary = getPpeCatalog()
      .map((item) => {
        const st = state.ppe[item.id] || "off";
        return `${item.name}:${getPpeStatusText(st, false)}`;
      })
      .join(" / ");
    const axisSummary = axes
      .map((a) => `${a.label}:${a.value}(${getScoreGrade(a.value).letter})`)
      .join(" ");
    const rw = state.rewindCount || 0;
    const passModeText = endedViaBE
      ? `事故中止（曾回溯 ${rw} 次）`
      : rw === 0
        ? "一次通關（0 次回溯）"
        : `回溯修正通關（共回溯 ${rw} 次）`;
    const passModeShort = endedViaBE ? `事故中止・回溯${rw}次` : rw === 0 ? "一次通關" : `回溯${rw}次`;
    const clearedVols = CASES.filter((c) => {
      const cx = loadCodex(c.id);
      return Array.isArray(cx.clearedTiers) && cx.clearedTiers.length > 0;
    }).length;
    const shareUrl = CFG.shareUrl || "https://le67-cell.github.io/safetyforEms/";
    return {
      playerName: state.playerName,
      roleLabel: state.roleLabel,
      volumeTitle: activeCase.title,
      volumeTag: activeCase.volumeTag || "",
      volumeShortTitle: activeCase.shortTitle || activeCase.title,
      eventTitle: evObj ? evObj.title : "尚未進入突發轉盤",
      caseAndEvent: `${activeCase.title}｜${evObj ? evObj.title : "未至轉盤"}`,
      endingTitle: rank.title,
      sealText: rank.seal || (endedViaBE ? "演練\n復盤" : "平安\n返隊"),
      seniorComment: interpolate(rank.comment || ""),
      rewindCount: rw,
      passModeText: passModeText,
      passModeShort: passModeShort,
      statsSummary: `${axisSummary}｜壓力負荷:${state.stats.stress}(${sm.fullTag})`,
      ppeSectionTitle: activeCase.ppeSectionTitle || "個人防護著裝",
      ppeSummary: ppeSummary,
      mistakesLog: state.mistakes.length ? state.mistakes.join(" ； ") : "這趟沒踩雷，保持節奏平安返隊",
      mistakesList: state.mistakes.slice(),
      axes: axes,
      stressVal: state.stats.stress,
      stressMeta: sm,
      endedViaBE: endedViaBE,
      clearedVolumes: clearedVols,
      totalVolumes: CASES.length,
      shareUrl: shareUrl
    };
  }

  function submitToGoogleForm() {
    const gf = CFG.googleForm;
    if (!gf || !gf.enabled || !gf.formUrl) {
      openInfoModal(
        "尚未設定教官 Google 表單網址",
        `<p>目前 <code>js/config.js</code> 中的 Google 表單尚未啟用。離線或未設定前，學員可直接點選「<strong>複製文字戰報</strong>」或「<strong>下載結算印章卡</strong>」傳群組回報。</p>
         <p><strong>教官啟用步驟（零伺服器費用）：</strong></p>
         <ol>
           <li>在 Google 表單建立 7 個簡答題並點擊「取得預先填入的連結」。</li>
           <li>開啟 <code>js/config.js</code>，填入 <code>formUrl</code> 與對應的 <code>entry.數字</code>，並將 <code>enabled</code> 改為 <code>true</code> 即可！</li>
         </ol>`
      );
      return;
    }

    const payload = buildReportPayload();
    const params = new URLSearchParams();
    params.set("usp", "pp_url");
    Object.keys(gf.entries).forEach((k) => {
      if (gf.entries[k] && payload[k] !== undefined) {
        params.set(gf.entries[k], payload[k]);
      }
    });
    const url = gf.formUrl + (gf.formUrl.includes("?") ? "&" : "?") + params.toString();
    window.open(url, "_blank", "noopener");
    showReportToast("已開啟預填好的 Google 表單分頁，請於表單按下「提交」完成回報！");
  }

  function copyTextReport() {
    const p = buildReportPayload();
    const text = [
      `【${CFG.appTitle}｜${CFG.appSubtitleEn}・演練結算戰報】`,
      `・執勤卷宗：${p.volumeTitle}`,
      `・執勤代號：${p.playerName}`,
      `・執勤身分：${p.roleLabel}`,
      `・遭遇突發：${p.eventTitle}`,
      `・通關方式：${p.passModeText}`,
      `・最終結局：${p.endingTitle}`,
      `・狀態終值：${p.statsSummary}`,
      `・${p.ppeSectionTitle}：${p.ppeSummary}`,
      `・下趟提醒：${p.mistakesLog}`
    ].join("\n");

    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showReportToast("已複製完整文字戰報，可直接貼至分隊／班級群組！");
      } catch (_) {
        showReportToast("瀏覽器限制自動複製，請改用下載結算印章卡功能。");
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showReportToast("已複製完整文字戰報，可直接貼至分隊／班級群組！"),
        fallbackCopy
      );
    } else {
      fallbackCopy();
    }
  }

  function copyPlainText(text, onOk, onFail) {
    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        if (onOk) onOk();
      } catch (_) {
        if (onFail) onFail();
      }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => {
          if (onOk) onOk();
        },
        fallbackCopy
      );
    } else {
      fallbackCopy();
    }
  }

  function buildSocialShareCopy(p) {
    const grades = (p.axes || [])
      .map((a) => `${a.label}${getScoreGrade(a.value).letter}`)
      .join("・");
    const prog =
      p.clearedVolumes >= p.totalVolumes
        ? `全 ${p.totalVolumes} 卷通關達成！`
        : `目前進度 ${p.clearedVolumes}/${p.totalVolumes} 卷`;
    const hashtags = CFG.shareHashtags || "#活著返隊 #救護安全 #消防救護";
    return [
      `我在《${CFG.appTitle}｜${CFG.appSubtitleEn}》完成【${p.volumeTitle}】！`,
      `稱號：「${p.endingTitle}」（${p.passModeShort}｜${prog}）`,
      `五維救護安全雷達：${grades}`,
      `台灣 119 救護安全實務互動演練，免費開網頁就能玩：${p.shareUrl}`,
      hashtags
    ].join("\n");
  }

  let latestShareCardResult = null;

  function showShareToast(msg) {
    const el = $("share-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  function buildCurrentShareCard() {
    const p = buildReportPayload();
    const res = SUMMARY.buildShareCardResult({
      payload: p,
      cfg: CFG,
      statLabels: getStatLabels(),
      cgEl: $("summary-cg-img")
    });
    latestShareCardResult = { payload: p, card: res };
    return latestShareCardResult;
  }

  function openSocialShareModal() {
    const built = buildCurrentShareCard();
    const p = built.payload;
    const card = built.card;
    const prevImg = $("share-card-preview");
    if (prevImg) prevImg.src = card.dataUrl;
    const localNote = $("share-local-note");
    if (localNote) localNote.classList.toggle("hidden", !card.usedFallback);

    const postText = buildSocialShareCopy(p);
    const postTa = $("share-post-text");
    if (postTa) postTa.value = postText;

    const encUrl = encodeURIComponent(p.shareUrl);
    const encQuote = encodeURIComponent(postText);
    if ($("btn-share-fb")) {
      $("btn-share-fb").href = `https://www.facebook.com/sharer/sharer.php?u=${encUrl}&quote=${encQuote}`;
    }
    if ($("btn-share-line")) {
      $("btn-share-line").href = `https://social-plugins.line.me/lineit/share?url=${encUrl}&text=${encQuote}`;
    }
    if ($("share-toast")) $("share-toast").classList.add("hidden");
    openModal("modal-share");
  }

  function openScreenshotPoster() {
    const p = buildReportPayload();
    closeModal("modal-share");
    const progEl = $("poster-progress");
    if (progEl) {
      progEl.textContent =
        p.clearedVolumes >= p.totalVolumes
          ? `全 ${p.totalVolumes} 卷通關達成`
          : `已完成 ${p.clearedVolumes} / ${p.totalVolumes} 卷`;
    }
    const posterCg = $("poster-cg-img");
    const sumCg = $("summary-cg-img");
    if (posterCg && sumCg) {
      posterCg.src = sumCg.currentSrc || sumCg.src || "";
    }
    if ($("poster-seal")) {
      $("poster-seal").innerHTML = String(p.sealText || "平安\n返隊").replace(/\n/g, "<br />");
    }
    if ($("poster-rank")) $("poster-rank").textContent = p.endingTitle;
    if ($("poster-meta")) {
      $("poster-meta").textContent = `${p.volumeTitle}｜代號：${p.playerName}｜${p.roleLabel}｜${p.passModeShort}`;
    }
    if ($("poster-quote")) {
      const qTxt = String(p.seniorComment || "").trim();
      $("poster-quote").textContent = qTxt.startsWith("老顧") ? qTxt : `老顧評語：${qTxt}`;
    }
    if ($("poster-radar")) {
      $("poster-radar").innerHTML = renderSummaryRadarSvg(p.axes, p.endedViaBE);
    }
    if ($("poster-qr-img") && SUMMARY.renderQrDataUrl) {
      $("poster-qr-img").src = SUMMARY.renderQrDataUrl(p.shareUrl, 196);
    }
    if ($("poster-qr-url")) {
      $("poster-qr-url").textContent = p.shareUrl.replace(/^https?:\/\//i, "").replace(/\/$/, "");
    }
    if ($("modal-screenshot-poster")) {
      $("modal-screenshot-poster").classList.remove("hidden");
    }
  }

  function closeScreenshotPoster() {
    if ($("modal-screenshot-poster")) {
      $("modal-screenshot-poster").classList.add("hidden");
    }
  }

  function triggerNativeShare() {
    const built = latestShareCardResult || buildCurrentShareCard();
    const p = built.payload;
    const text = ($("share-post-text") && $("share-post-text").value) || buildSocialShareCopy(p);
    const filename = `${CFG.appTitle || "活著返隊"}_分享戰績卡_${p.playerName || "學員"}.png`;
    const file = SUMMARY.dataUrlToFile ? SUMMARY.dataUrlToFile(built.card.dataUrl, filename) : null;

    if (navigator.share) {
      const shareDataWithFile = file ? { files: [file], title: `${CFG.appTitle}｜${p.volumeTitle}`, text: text } : null;
      const canShareFiles = Boolean(shareDataWithFile && navigator.canShare && navigator.canShare({ files: [file] }));
      const payloadToShare = canShareFiles
        ? shareDataWithFile
        : { title: `${CFG.appTitle}｜${p.volumeTitle}`, text: text, url: p.shareUrl };
      navigator
        .share(payloadToShare)
        .then(() => showShareToast("已呼叫系統分享面板！"))
        .catch((err) => {
          if (err && err.name === "AbortError") return;
          downloadResultCard();
          copyPlainText(text, () => showShareToast("已下載分享圖卡並複製貼文文案，可直接貼上 FB／LINE！"));
        });
      return;
    }

    downloadResultCard();
    copyPlainText(
      text,
      () => showShareToast("電腦瀏覽器已自動下載 1200×630 圖卡並複製貼文文案，直接貼上 FB／LINE 即可！"),
      () => showShareToast("已下載 1200×630 分享圖卡，可搭配上方文案貼至 FB／LINE！")
    );
  }

  function goToNextVolume(nextCaseId) {
    if (!nextCaseId) {
      renderTitleScreen();
      showScreen("title");
      return;
    }
    selectActiveCase(nextCaseId, true);
    activeLaunchPart = getPartForCaseId(nextCaseId);
    renderTitleScreen();
    showScreen("title");
    renderVolumeListInModal();
    renderLaunchModalContent();
    openModal("modal-launch");
    if (AUDIO) AUDIO.playSfx("select");
  }

  function downloadResultCard() {
    const p = buildReportPayload();
    const res = SUMMARY.downloadResultCard({
      payload: p,
      cfg: CFG,
      statLabels: getStatLabels(),
      cgEl: $("summary-cg-img")
    });
    const note = res && res.usedFallback
      ? "已下載 1200×630 分享圖卡（離線精簡版）；若要含實景插圖可改用「乾淨全螢幕截圖模式」！"
      : "已下載 1200×630 高畫質社群分享圖卡（PNG）！";
    showReportToast(note);
    showShareToast(note);
  }

  function showReportToast(msg) {
    const el = $("report-toast");
    el.textContent = msg;
    el.classList.remove("hidden");
  }

  // -------------------------------------------------------------------------
  // 彈窗控制：教官模式（PIN 鎖定）、圖鑑、資訊說明
  // -------------------------------------------------------------------------
  function openModal(id) {
    $(id).classList.remove("hidden");
  }

  function closeModal(id) {
    const el = $(id);
    if (el) el.classList.add("hidden");
    if (id === "modal-nighttalk-player") {
      activeNightTalk = null;
      if (AUDIO) {
        if (typeof AUDIO.stopVoiceClip === "function") AUDIO.stopVoiceClip();
        if (prevTrackBeforeNightTalk !== null) {
          AUDIO.setTrack(prevTrackBeforeNightTalk);
          prevTrackBeforeNightTalk = null;
        }
      }
    }
  }

  function openInfoModal(title, htmlBody) {
    $("info-modal-title").textContent = title;
    $("info-modal-body").innerHTML = htmlBody;
    openModal("modal-info");
  }

  function renderInstructorModal() {
    const titleSpan = $("inst-modal-title-text");
    if (titleSpan) {
      titleSpan.textContent = `課堂教官模式控制台（${activeCase.volumeTag}《${activeCase.shortTitle}》）`;
    }
    $("inst-lock-view").classList.toggle("hidden", instructor.unlocked);
    $("inst-panel-view").classList.toggle("hidden", !instructor.unlocked);
    $("instructor-badge").classList.toggle("hidden", !instructor.unlocked);
    $("inst-pin-error").classList.add("hidden");

    if (!instructor.unlocked) {
      $("input-inst-pin").value = "";
      return;
    }

    $("chk-projector").checked = instructor.projectorMode;
    $("chk-hints").checked = instructor.showHints;
    if (AUDIO && $("chk-inst-sfx-only")) {
      $("chk-inst-sfx-only").checked = AUDIO.getPrefs().classroomSfxOnly;
    }
    if ($("chk-disable-crisis-timer")) {
      $("chk-disable-crisis-timer").checked = Boolean(instructor.disableCrisisTimer);
    }

    // 動態依當前卷次重建突發羅盤鎖定選單
    const selLock = $("sel-wheel-lock");
    if (selLock) {
      const optNames = { A: "甲", B: "乙", C: "丙", D: "丁" };
      selLock.innerHTML = `<option value="random">隨機抽取（預設自學模式）</option>` +
        (activeCase.wheelEvents || [])
          .map((ev) => `<option value="${ev.id}">鎖定突發${optNames[ev.id] || ev.id}：${ev.instructorLabel || ev.title}</option>`)
          .join("");
      selLock.value = instructor.wheelLock;
    }

    // 即時身分切換按鈕
    const roleWrap = $("inst-role-switchers");
    roleWrap.innerHTML = "";
    activeCase.roles.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "inst-chip-btn" + (state && state.roleId === r.id ? " is-current" : "");
      btn.textContent = `切換為：${r.label}`;
      btn.addEventListener("click", () => {
        if (!state || state.caseId !== activeCase.id) {
          selectedTitleRoleId = r.id;
          state = createInitialState(r, $("input-player-name").value);
          showScreen("play");
        } else {
          state.roleId = r.id;
          state.roleTier = r.tier;
          state.roleLabel = r.label;
          state.selectedTacticalSpot = null;
          state.isbarPickedIds = [];
          state.pendingResponse = null;
        }
        saveGameSnapshot();
        renderInstructorModal();
        renderCurrentNode();
      });
      roleWrap.appendChild(btn);
    });

    // 章節自由跳轉按鈕
    const chWrap = $("inst-chapter-list");
    chWrap.innerHTML = "";
    activeCase.chapters.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "inst-chip-btn" + (state && state.caseId === activeCase.id && state.nodeId === ch.id ? " is-current" : "");
      btn.textContent = ch.label;
      btn.addEventListener("click", () => {
        if (!state || state.caseId !== activeCase.id) {
          const roleObj = activeCase.roles.find((r) => r.id === selectedTitleRoleId) || activeCase.roles[0];
          state = createInitialState(roleObj, $("input-player-name").value);
        }
        pushHistory();
        state.nodeId = ch.id;
        state.pendingResponse = null;
        state.activeBE = null;
        state.isEnded = false;
        state.selectedTacticalSpot = null;
        state.isbarPickedIds = [];
        sceneInspectStep = "inspect";
        o2SimState = null;
        actionSimState = null;
        triageSimState = null;
        tourniquetSimState = null;
        sequenceBenchState = null;
        drugManualSimState = null;
        formAuditState = null;
        pedsPatState = null;
        drivingHazardState = null;
        tactical25dState = null;
        breathingCalmState = null;
        if (ch.id === (activeCase.wheelNodeId || "node6_wheel")) {
          state.drawnEventId = null;
        }
        saveGameSnapshot();
        closeModal("modal-instructor");
        showScreen("play");
        renderCurrentNode();
      });
      chWrap.appendChild(btn);
    });
  }

  function renderProfilesModal() {
    const wrap = $("profiles-content");
    if (!wrap) return;
    wrap.innerHTML = "";
    const list = Array.isArray(CFG.squadProfiles) ? CFG.squadProfiles : [];
    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = "profile-card";
      card.dataset.profileId = p.id;
      const unlockedGrowth = Array.isArray(p.growthNotes)
        ? p.growthNotes.filter((g) => g && g.caseId && loadCodex(g.caseId).clearedTiers.length > 0)
        : [];
      const growthHtml = unlockedGrowth.length
        ? `<div class="profile-growth-list">
             <span class="profile-growth-title">出勤成長紀錄（隨通關解鎖）</span>
             ${unlockedGrowth.map((g) => `<span>• ${escapeHtmlBasic(g.note)}</span>`).join("")}
           </div>`
        : "";
      card.innerHTML = `
        <div class="profile-portrait ${p.isAvatar ? "is-avatar" : ""}">
          <img alt="${p.name}" />
        </div>
        <div class="profile-body">
          <div class="profile-head">
            <h4 class="profile-name">${p.name}</h4>
            <span class="profile-role-pill">${p.roleBadge}</span>
          </div>
          <div class="profile-alias">${p.alias}</div>
          <p class="profile-desc"><strong>執勤定位：</strong>${p.duty}</p>
          <p class="profile-desc"><strong>團隊特質：</strong>${p.traits}</p>
          ${growthHtml}
          <blockquote class="profile-quote">${p.quote}</blockquote>
        </div>
      `;
      const img = card.querySelector("img");
      applyAssetSlot(img, "characters", p.spriteKey);
      wrap.appendChild(card);
    });
  }

  function launchClearedEventReplay(viewCase, specificEventId) {
    if (!viewCase) return;
    selectActiveCase(viewCase.id, true);
    const roleObj = activeCase.roles.find((r) => r.id === selectedTitleRoleId) || activeCase.roles[0];
    const nameInput = $("input-player-name");
    const playerName = (nameInput && nameInput.value) || CFG.defaultPlayerName;
    state = createInitialState(roleObj, playerName);

    // 補齊前段合理基礎安全整備狀態，讓直達突發重演不因未跑前段整備而誤觸無辜懲罰
    getPpeCatalog().forEach((item) => {
      if (item.tier === "highrisk" && state.roleTier === "volunteer") {
        state.ppe[item.id] = "unavailable";
      } else {
        state.ppe[item.id] = "on";
      }
    });
    Object.assign(state.flags, {
      checkedPPE: true,
      hasFlashlight: true,
      calledPoliceEarly: true,
      hasIntel: true,
      didBrief: true,
      rushedPrep: false,
      safeParking: true,
      stagedProperly: true,
      goodPosition: true,
      exitClear: true,
      detectorChecked: true,
      detectorWorn: true,
      strapChecked: true,
      o2Primed: true,
      coldOpenSafe: true,
      coldZoneGood: true,
      methaneReported: true,
      keptVolunteerSafe: true,
      triageRedACorrect: true,
      tourniquetPerfect: true,
      doorInspected: true,
      airborneProtected: true,
      patientMaskedSafe: true,
      cabinAirflowGood: true,
      noAnchorEarly: true,
      o2SwitchedBig: true,
      drugManualCaught: true,
      drugBackFlipped: true,
      twoChallengeDone: true
    });
    state.stats.safety = 85;
    state.stats.control = 70;
    state.stats.team = 75;
    state.stats.stress = 45;

    prevPpeSnapshot = Object.assign({}, state.ppe);
    sceneInspectStep = "inspect";
    o2SimState = null;
    actionSimState = null;
    triageSimState = null;
    tourniquetSimState = null;
    sequenceBenchState = null;
    drugManualSimState = null;
    formAuditState = null;
    pedsPatState = null;
    drivingHazardState = null;
    tactical25dState = null;
    breathingCalmState = null;
    crisisUrgedNodes = {};
    prevStressTier = "mid";

    if (specificEventId) {
      const ev = (activeCase.wheelEvents || []).find((x) => x.id === specificEventId);
      if (ev && ev.targetNode) {
        state.drawnEventId = ev.id;
        state.nodeId = ev.targetNode;
        const cx = loadCodex(activeCase.id);
        if (!cx.eventIds.includes(ev.id)) {
          cx.eventIds.push(ev.id);
          saveCodex(cx, activeCase.id);
        }
      } else {
        state.nodeId = activeCase.wheelNodeId || "node6_wheel";
        state.drawnEventId = null;
      }
    } else {
      state.nodeId = activeCase.wheelNodeId || "node6_wheel";
      state.drawnEventId = null;
    }

    saveGameSnapshot();
    closeModal("modal-codex");
    showScreen("play");
    if (AUDIO) {
      AUDIO.unlock();
      AUDIO.playSfx("select");
    }
    renderCurrentNode();
  }

  function renderNightTalksModal() {
    const wrap = $("nighttalks-list");
    if (!wrap) return;
    const readIds = loadNightTalkReadIds();
    wrap.innerHTML = "";
    NIGHT_TALKS.forEach((nt) => {
      const cleared = isNightTalkUnlockedByClear(nt);
      const accessible = isNightTalkAccessible(nt);
      const isRead = readIds.includes(nt.id);
      const targetCase = getCaseById(nt.caseId);
      const card = document.createElement("div");
      card.className = "nt-card " + (accessible ? "is-unlocked" : "is-locked");
      card.innerHTML = `
        <div class="nt-card-head">
          <span class="volume-seal">${nt.volLabel}</span>
          ${
            cleared
              ? `<span class="nt-read-pill">${isRead ? "已閱讀" : "已解鎖"}</span>`
              : accessible
              ? `<span class="nt-read-pill">教官預覽</span>`
              : `<span class="nt-lock-pill">通關${targetCase ? targetCase.volumeTag : "對應卷宗"}後解鎖</span>`
          }
        </div>
        <h4 class="nt-card-title">${accessible ? `《${nt.title}》` : "尚未解鎖之分隊夜話"}</h4>
        <div class="nt-card-sub">${accessible ? nt.subtitle : `完成${targetCase ? targetCase.title : "對應卷宗"}平安返隊即可閱讀`}</div>
        <p class="nt-card-summary">${accessible ? nt.summary : "返隊後車庫燈光亮起時的片刻喘息，藏著學長、夥伴與小師妹平常沒說出口的心裡話。"}</p>
      `;
      if (accessible) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "primary-btn";
        btn.textContent = isRead ? "重溫本篇夜話 →" : "開始閱讀（約 2 分鐘）→";
        btn.addEventListener("click", () => {
          closeModal("modal-nighttalks");
          openNightTalkPlayer(nt.id);
        });
        card.appendChild(btn);
      }
      wrap.appendChild(card);
    });
  }

  function renderNightTalkStep() {
    if (!activeNightTalk) return;
    const step = nightTalkQueue[nightTalkIdx];
    if (!step) {
      markNightTalkRead(activeNightTalk.id);
      closeModal("modal-nighttalk-player");
      activeNightTalk = null;
      renderTitleScreen();
      return;
    }

    const pName =
      (state && state.playerName) ||
      ($("input-player-name") && $("input-player-name").value.trim()) ||
      CFG.defaultPlayerName;
    const interpNt = (txt) => String(txt || "").replace(/\{\{playerName\}\}/g, pName);

    $("nt-player-badge").textContent = activeNightTalk.volLabel || "分隊夜話";
    $("nt-player-title").textContent = `《${activeNightTalk.title}》`;
    $("nt-player-progress").textContent = `${nightTalkIdx + 1} / ${nightTalkQueue.length}`;

    applyAssetSlot($("nt-stage-bg"), "scenes", step.scene || activeNightTalk.scene || "station_dawn");
    if (step.musicTrack && AUDIO) {
      AUDIO.setTrack(step.musicTrack);
    }

    const leftWrap = $("nt-sprite-left-wrap");
    const rightWrap = $("nt-sprite-right-wrap");
    const leftImg = $("nt-sprite-left");
    const rightImg = $("nt-sprite-right");
    if (step.leftChar) {
      applyAssetSlot(leftImg, "characters", step.leftChar);
      leftWrap.classList.remove("hidden");
      leftWrap.classList.toggle("is-dim", step.activeSide === "right");
    } else {
      leftWrap.classList.add("hidden");
    }
    if (step.rightChar) {
      applyAssetSlot(rightImg, "characters", step.rightChar);
      rightWrap.classList.remove("hidden");
      rightWrap.classList.toggle("is-dim", step.activeSide === "left");
    } else {
      rightWrap.classList.add("hidden");
    }

    const spkObj = (activeNightTalk.speakers && activeNightTalk.speakers[step.speaker]) || {
      name: "分隊夜話",
      title: ""
    };
    $("nt-speaker-name").textContent = spkObj.name;
    $("nt-speaker-title").textContent = spkObj.title || "";

    const textEl = $("nt-dialogue-text");
    const choicesEl = $("nt-choices");
    choicesEl.innerHTML = "";

    // 分隊夜話人聲旁白同步播放（零 404：僅播放已登記於 config.js voiceClips 的音檔，播放時自動壓低 BGM）
    const replayBtn = $("btn-nt-voice-replay");
    const replayLbl = $("nt-voice-replay-lbl");
    const voiceToggleBtn = $("btn-nt-voice-toggle");
    const voiceToggleLbl = $("nt-voice-toggle-lbl");
    const curVoiceId = step.voiceId || "";
    const hasClip = Boolean(AUDIO && curVoiceId && typeof AUDIO.hasVoiceClip === "function" && AUDIO.hasVoiceClip(curVoiceId));
    if (AUDIO && typeof AUDIO.stopVoiceClip === "function") {
      AUDIO.stopVoiceClip();
    }
    if (voiceToggleBtn && voiceToggleLbl && AUDIO && typeof AUDIO.isVoiceEnabled === "function") {
      const vOn = AUDIO.isVoiceEnabled();
      voiceToggleLbl.textContent = vOn ? "旁白：開" : "旁白：關";
      voiceToggleBtn.classList.toggle("is-voice-off", !vOn);
    }
    if (replayBtn) {
      replayBtn.classList.toggle("hidden", !hasClip);
      replayBtn.classList.remove("is-speaking");
      replayBtn.dataset.voiceId = curVoiceId;
      if (replayLbl) replayLbl.textContent = "重聽";
    }
    if (hasClip && AUDIO && AUDIO.isVoiceEnabled() && !AUDIO.getPrefs().muted) {
      AUDIO.playVoiceClip(curVoiceId, (speaking) => {
        if (!replayBtn || replayBtn.dataset.voiceId !== curVoiceId) return;
        replayBtn.classList.toggle("is-speaking", Boolean(speaking));
        if (replayLbl) replayLbl.textContent = speaking ? "播報中" : "重聽";
      });
    }

    if (step.type === "choice" && Array.isArray(step.choices)) {
      textEl.textContent = interpNt(step.prompt || "");
      step.choices.forEach((ch, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML = `<span class="choice-num">${idx + 1}</span><span class="choice-text">${interpNt(ch.label)}</span>`;
        btn.addEventListener("click", () => {
          if (AUDIO) AUDIO.playSfx("select");
          if (ch.storyChoice && ch.storyChoice.key && STORAGE && typeof STORAGE.saveStoryChoice === "function") {
            STORAGE.saveStoryChoice(ch.storyChoice.key, ch.storyChoice.value);
          }
          if (Array.isArray(ch.replySteps) && ch.replySteps.length) {
            nightTalkQueue.splice(nightTalkIdx + 1, 0, ...ch.replySteps);
          }
          nightTalkIdx += 1;
          renderNightTalkStep();
        });
        choicesEl.appendChild(btn);
      });
    } else {
      textEl.textContent = interpNt(step.text || "");
      const isLast = nightTalkIdx >= nightTalkQueue.length - 1;
      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "primary-btn continue-btn";
      nextBtn.textContent = isLast ? "結束夜話・收進分隊記憶 ✓" : "繼續 →";
      nextBtn.addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        nightTalkIdx += 1;
        renderNightTalkStep();
      });
      choicesEl.appendChild(nextBtn);
    }
  }

  function openNightTalkPlayer(ntId) {
    const nt = NIGHT_TALKS.find((x) => x.id === ntId);
    if (!nt) return;
    activeNightTalk = nt;
    const savedChoices = STORAGE && typeof STORAGE.loadStoryChoices === "function" ? STORAGE.loadStoryChoices() : {};
    nightTalkQueue = (nt.steps || []).filter((st) => {
      if (!st || !st.whenStoryChoice) return true;
      const cond = st.whenStoryChoice;
      const curVal = savedChoices[cond.key] || "";
      if (cond.equals !== undefined) return curVal === cond.equals;
      if (cond.notEquals !== undefined) return curVal !== cond.notEquals;
      return true;
    });
    nightTalkIdx = 0;
    if (AUDIO) {
      if (prevTrackBeforeNightTalk === null) {
        prevTrackBeforeNightTalk = AUDIO.getTrack();
      }
      AUDIO.setTrack("nighttalk");
      AUDIO.playSfx("select");
    }
    openModal("modal-nighttalk-player");
    renderNightTalkStep();
  }

  function renderCodexModal(targetCaseId, targetPart) {
    if (targetCaseId) {
      codexViewCaseId = targetCaseId;
      codexViewPart = getPartForCaseId(targetCaseId);
    }
    if (targetPart) {
      codexViewPart = targetPart;
    }
    const partCases = CASES.filter((c) => getPartForCaseId(c.id) === codexViewPart);
    let viewCase = getCaseById(codexViewCaseId || activeCase.id);
    if (partCases.length > 0 && !partCases.some((c) => c.id === viewCase.id)) {
      viewCase = partCases[0];
    }
    codexViewCaseId = partCases.length > 0 ? viewCase.id : "";

    const career = STORAGE.getSeriesCareerSummary(CFG.seriesCatalog, CASES);
    const stampCellsHtml = career.items
      .map((item) => {
        const isCurrent = partCases.length > 0 && item.id === viewCase.id;
        const cls = [
          "career-stamp-cell",
          item.cleared ? "is-cleared" : "",
          !item.isPlayable ? "is-upcoming" : "",
          isCurrent ? "is-active-view" : ""
        ]
          .filter(Boolean)
          .join(" ");
        const sealTxt = item.cleared ? "平安返隊" : item.isPlayable ? `第${item.num}卷` : `第${item.num}卷`;
        const tagAttr = item.isPlayable ? `data-stamp-case="${item.id}"` : `disabled`;
        return `<button type="button" class="${cls}" ${tagAttr} title="${escapeHtmlBasic(item.title)}">
          <span class="career-stamp-seal">${sealTxt}</span>
          <span class="career-stamp-name">${escapeHtmlBasic(item.shortTitle)}</span>
        </button>`;
      })
      .join("");

    const careerFootText = career.allCleared
      ? "全十卷皆已平安返隊！全系列終章真結局條件已達成。"
      : `全系列真結局解鎖條件：卷一～卷十皆達成一次「平安返隊」（目前已完成 ${career.clearedCount}/${career.totalVolumes} 卷，已上線 ${career.playableCount} 卷）。`;

    const careerWallHtml = `
      <section class="career-stamp-wall" aria-label="全系列十卷生涯印章牆">
        <div class="career-wall-head">
          <h4 class="career-wall-title">全系列生涯印章牆（卷一～卷十）</h4>
          <span class="career-wall-stat">平安返隊 ${career.clearedCount} / ${career.totalVolumes} 卷</span>
        </div>
        <div class="career-stamp-grid">${stampCellsHtml}</div>
        <p class="career-wall-foot">${careerFootText}</p>
      </section>
    `;

    const parts = Array.isArray(CFG.seriesParts) && CFG.seriesParts.length
      ? CFG.seriesParts
      : [
          { id: "part1", label: "基礎防線篇", rangeLabel: "卷一～五" },
          { id: "part2", label: "進階終章篇", rangeLabel: "卷六～十" }
        ];
    const partSwitchHtml = `
      <div class="part-switcher" role="tablist" aria-label="切換圖鑑篇幅">
        ${parts
          .map(
            (pt) => `
          <button type="button" class="part-tab-btn ${codexViewPart === pt.id ? "is-active" : ""}" data-codex-part="${pt.id}" role="tab" aria-selected="${codexViewPart === pt.id ? "true" : "false"}">
            <span>${pt.label}</span>
            <span class="part-tab-range">${pt.rangeLabel}</span>
          </button>`
          )
          .join("")}
      </div>
    `;

    const tabsHtml = partCases.length
      ? partCases
          .map(
            (c) =>
              `<button type="button" class="codex-tab-btn ${c.id === viewCase.id ? "is-active" : ""}" data-codex-case="${c.id}">${c.volumeTag}《${c.shortTitle}》</button>`
          )
          .join("")
      : `<div class="modal-desc" style="margin:4px 0;">進階終章篇（卷六～卷十）將於後續里程碑依序上線；上線後即可於此查閱各卷突發事件、Near-Miss 與復盤圖鑑。</div>`;

    const codex = loadCodex(viewCase.id);
    const totalBE = Object.keys(viewCase.badEndings).length;
    const totalEvents = viewCase.wheelEvents.length;
    const canReplayEvents = codex.clearedTiers.length > 0 || Boolean(instructor.unlocked);
    const chCodeMap = { A: "CH-01", B: "CH-02", C: "CH-03", D: "CH-04" };

    const replayBarHtml = canReplayEvents
      ? `<div class="codex-replay-bar">
          <span class="codex-replay-note">${
            codex.clearedTiers.length > 0
              ? "已通關本卷・解鎖直達無線電突發重演（免重跑前段整備）"
              : "教官模式預覽・可直接進入本卷無線電突發掃頻"
          }</span>
          <button type="button" class="codex-replay-btn" data-replay-wheel="${viewCase.id}">直達本卷無線電掃頻 →</button>
        </div>`
      : "";

    const eventCards = viewCase.wheelEvents
      .map((ev) => {
        const ok = codex.eventIds.includes(ev.id);
        const replayBtnHtml = canReplayEvents
          ? `<button type="button" class="codex-ev-replay-btn" data-replay-case="${viewCase.id}" data-replay-ev="${ev.id}">${
              ok ? "重演此突發 →" : `鎖定 ${chCodeMap[ev.id] || ev.id} 探索 →`
            }</button>`
          : "";
        return `<div class="codex-item ${ok ? "unlocked" : ""}">
          <strong>${ok ? UI_ICONS.check : UI_ICONS.lockQ}<span>${ok ? ev.title : "尚未遭遇突發 " + ev.id}</span></strong>
          <span>${ok ? ev.tag : "可透過 119 現場無線電突發掃頻或通關後指定頻道探索"}</span>
          ${replayBtnHtml}
        </div>`;
      })
      .join("");

    const teaMap = CFG.beTeaComments || {};
    const beCards = Object.values(viewCase.badEndings)
      .map((be) => {
        const ok = codex.beIds.includes(be.id);
        const teaNote = ok && teaMap[be.id] ? `<p class="codex-be-tea"><em>老顧茶水間備忘：</em>${teaMap[be.id]}</p>` : "";
        return `<div class="codex-item ${ok ? "be-unlocked" : ""}">
          <strong>${ok ? UI_ICONS.triangle : UI_ICONS.lockQ}<span>${ok ? be.stamp.replace(/\n/g, "") : "未觸發事故復盤"}</span></strong>
          <span>${ok ? be.title : "違規紅線事故案例"}</span>
          ${teaNote}
        </div>`;
      })
      .join("");

    const nmList = Array.isArray(viewCase.nearMissStamps) ? viewCase.nearMissStamps : [];
    const nmCards = nmList
      .map((nm) => {
        const ok = codex.nearMissIds.includes(nm.id);
        return `<div class="codex-item ${ok ? "nm-unlocked" : ""}">
          <strong>${ok ? UI_ICONS.check : UI_ICONS.lockQ}<span>${ok ? (nm.stampName || nm.title) : "尚未解鎖趣味 Near-Miss 印章"}</span></strong>
          <span>${ok ? nm.codexHint || nm.title : "在不觸發事故結局下出現特定幾近錯誤即可收集"}</span>
        </div>`;
      })
      .join("");

    const hiddenEp = viewCase.juniorEpilogue && viewCase.juniorEpilogue.codexHiddenTitle ? viewCase.juniorEpilogue : null;
    const hiddenBlock = hiddenEp
      ? `<div class="codex-group">
        <h4>隱藏跨卷彩蛋（${codex.hiddenUnlocked ? "1 / 1" : "0 / 1"}）</h4>
        <div class="codex-grid">
          <div class="codex-item ${codex.hiddenUnlocked ? "hidden-unlocked" : ""}">
            <strong>${codex.hiddenUnlocked ? UI_ICONS.check : UI_ICONS.lockQ}<span>${codex.hiddenUnlocked ? hiddenEp.codexHiddenTitle : "尚未解鎖隱藏跨卷彩蛋"}</span></strong>
            <span>${codex.hiddenUnlocked ? hiddenEp.badge || "已達成嚴格條件解鎖專屬結尾" : hiddenEp.codexHiddenHint || "達成完美通關與關鍵處置條件即可解鎖"}</span>
          </div>
        </div>
      </div>`
      : "";

    const detailBodyHtml = partCases.length
      ? `
      <div class="codex-group">
        <h4>${viewCase.title}｜累計完成：${codex.runs} 次｜${codex.clearedTiers.includes("emt") ? "已通關 警消(EMT)" : "未通關 警消(EMT)"} ／ ${codex.clearedTiers.includes("volunteer") ? "已通關 救護協勤" : "未通關 救護協勤"}</h4>
      </div>
      ${hiddenBlock}
      <div class="codex-group">
        <h4>可控突發事件收集（${codex.eventIds.length} / ${totalEvents}）</h4>
        ${replayBarHtml}
        <div class="codex-grid">${eventCards}</div>
      </div>
      ${
        nmList.length
          ? `<div class="codex-group">
        <h4>趣味 Near-Miss 印章收集（${codex.nearMissIds.filter((id) => nmList.some((x) => x.id === id)).length} / ${nmList.length}）</h4>
        <div class="codex-grid">${nmCards}</div>
      </div>`
          : ""
      }
      <div class="codex-group">
        <h4>事故結局（BE）復盤圖鑑（${codex.beIds.length} / ${totalBE}）</h4>
        <div class="codex-grid">${beCards}</div>
      </div>`
      : "";

    $("codex-content").innerHTML = `
      ${careerWallHtml}
      ${partSwitchHtml}
      <div class="codex-vol-tabs" role="tablist" aria-label="選擇檢視卷次圖鑑">${tabsHtml}</div>
      ${detailBodyHtml}
    `;

    $("codex-content").querySelectorAll("[data-stamp-case]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCodexModal(btn.dataset.stampCase);
      });
    });

    $("codex-content").querySelectorAll("[data-codex-part]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextPart = btn.dataset.codexPart;
        const firstInPart = CASES.find((c) => getPartForCaseId(c.id) === nextPart);
        renderCodexModal(firstInPart ? firstInPart.id : null, nextPart);
      });
    });

    $("codex-content").querySelectorAll(".codex-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCodexModal(btn.dataset.codexCase);
      });
    });

    $("codex-content").querySelectorAll("[data-replay-wheel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        launchClearedEventReplay(getCaseById(btn.dataset.replayWheel), null);
      });
    });

    $("codex-content").querySelectorAll("[data-replay-ev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        launchClearedEventReplay(getCaseById(btn.dataset.replayCase), btn.dataset.replayEv);
      });
    });

    const resetBtn = $("btn-reset-codex");
    if (resetBtn) {
      if (partCases.length > 0) {
        resetBtn.classList.remove("hidden");
        resetBtn.disabled = false;
        resetBtn.textContent = `清除${viewCase.volumeTag}圖鑑紀錄`;
      } else {
        resetBtn.classList.add("hidden");
        resetBtn.disabled = true;
      }
    }
  }

  // -------------------------------------------------------------------------
  // 事件監聽初始化
  // -------------------------------------------------------------------------
  function init() {
    $("brand-title").textContent = CFG.appTitle;
    if (window.STAGE_FX) window.STAGE_FX.init();

    // 恢復學員免密碼字級偏好與上次選用卷次
    const uiPrefs = loadUiPrefs();
    let largeTextOn = Boolean(uiPrefs.largeText);
    if (uiPrefs.activeCaseId) {
      selectActiveCase(uiPrefs.activeCaseId, false);
    } else {
      syncBrandSubtitles();
    }

    function syncFontSizeUI() {
      document.body.classList.toggle("large-text-mode", largeTextOn);
      const btn = $("btn-font-size");
      const lbl = $("font-size-label");
      if (btn) btn.classList.toggle("is-active-toggle", largeTextOn);
      if (lbl) lbl.textContent = largeTextOn ? "標準字" : "大字";
      if ($("m-font-size-state")) $("m-font-size-state").textContent = largeTextOn ? "目前：大字級" : "目前：標準字";
    }
    syncFontSizeUI();

    function toggleFontSize() {
      largeTextOn = !largeTextOn;
      syncFontSizeUI();
      saveUiPrefs({ largeText: largeTextOn });
      if (AUDIO) AUDIO.playSfx("select");
    }

    if ($("btn-font-size")) {
      $("btn-font-size").addEventListener("click", toggleFontSize);
    }

    // 手機單行 HUD 展開／收合切換
    if ($("btn-hud-expand") && $("hud-bar")) {
      $("btn-hud-expand").addEventListener("click", () => {
        const exp = $("hud-bar").classList.toggle("is-mobile-expanded");
        $("btn-hud-expand").setAttribute("aria-expanded", exp ? "true" : "false");
        if (AUDIO) AUDIO.playSfx("select");
      });
    }

    // 手機精簡選單抽屜按鈕串接
    if ($("btn-mobile-menu")) {
      $("btn-mobile-menu").addEventListener("click", () => {
        syncFontSizeUI();
        openModal("modal-mobile-menu");
      });
    }
    if ($("m-btn-font-size")) {
      $("m-btn-font-size").addEventListener("click", () => {
        toggleFontSize();
      });
    }
    if ($("m-btn-audio-settings")) {
      $("m-btn-audio-settings").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        if (AUDIO) syncAudioUI(AUDIO.getPrefs());
        openModal("modal-audio");
      });
    }
    if ($("m-btn-profiles")) {
      $("m-btn-profiles").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        renderProfilesModal();
        openModal("modal-profiles");
      });
    }
    if ($("m-btn-codex")) {
      $("m-btn-codex").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        renderCodexModal(activeCase.id);
        openModal("modal-codex");
      });
    }
    if ($("m-btn-home")) {
      $("m-btn-home").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        renderTitleScreen();
        showScreen("title");
      });
    }
    if ($("m-btn-instructor")) {
      $("m-btn-instructor").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        renderInstructorModal();
        openModal("modal-instructor");
        if (!instructor.unlocked) {
          setTimeout(() => $("input-inst-pin").focus(), 50);
        }
      });
    }

    // 恢復課堂教官階段解鎖狀態（僅限同分頁 session）
    try {
      if (sessionStorage.getItem(INST_SESSION_KEY) === "1") {
        instructor.unlocked = true;
        $("instructor-badge").classList.remove("hidden");
      }
    } catch (_) {}

    // 同步音效與精簡動畫 UI（預設靜音，並由 localStorage 記憶偏好）
    function syncAudioUI(p) {
      if (!p) return;
      const tBtn = $("btn-audio-toggle");
      if (p.muted) {
        tBtn.innerHTML = `${UI_ICONS.volumeOff}<span>靜音</span>`;
        tBtn.classList.remove("audio-on");
        tBtn.classList.add("audio-muted");
      } else {
        tBtn.innerHTML = `${UI_ICONS.volumeOn}<span>${p.classroomSfxOnly ? "僅音效" : "聲音開"}</span>`;
        tBtn.classList.remove("audio-muted");
        tBtn.classList.add("audio-on");
      }
      $("chk-audio-unmute").checked = !p.muted;
      $("chk-audio-sfx-only").checked = p.classroomSfxOnly;
      if ($("chk-wuxia-bgm")) $("chk-wuxia-bgm").checked = p.bgmStyle === "wuxia";
      if ($("chk-inst-sfx-only")) $("chk-inst-sfx-only").checked = p.classroomSfxOnly;
      $("chk-reduced-motion").checked = p.reducedMotion;
      $("range-bgm").value = String(Math.round(p.bgmVolume * 100));
      $("label-bgm-vol").textContent = Math.round(p.bgmVolume * 100) + "%";
      $("range-sfx").value = String(Math.round(p.sfxVolume * 100));
      $("label-sfx-vol").textContent = Math.round(p.sfxVolume * 100) + "%";
      if ($("range-voice") && $("label-voice-vol")) {
        const vPct = Math.round((typeof p.voiceVolume === "number" ? p.voiceVolume : 0.9) * 100);
        $("range-voice").value = String(vPct);
        $("label-voice-vol").textContent = vPct + "%";
      }
      if ($("btn-nt-voice-toggle") && $("nt-voice-toggle-lbl")) {
        const vOn = p.voiceEnabled !== false;
        $("nt-voice-toggle-lbl").textContent = vOn ? "旁白：開" : "旁白：關";
        $("btn-nt-voice-toggle").classList.toggle("is-voice-off", !vOn);
      }
    }

    if (AUDIO) {
      AUDIO.initReducedMotionClass();
      AUDIO.onChange(syncAudioUI);
      syncAudioUI(AUDIO.getPrefs());
    }

    // 頂部一鍵開關靜音＆音量面板
    $("btn-audio-toggle").addEventListener("click", () => {
      if (AUDIO) {
        AUDIO.toggleMute();
        if (!AUDIO.getPrefs().muted && $("mute-hint-toast")) {
          $("mute-hint-toast").classList.add("hidden");
        }
      }
    });
    $("btn-audio-settings").addEventListener("click", () => {
      if (AUDIO) syncAudioUI(AUDIO.getPrefs());
      openModal("modal-audio");
    });
    $("chk-audio-unmute").addEventListener("change", (e) => {
      if (!AUDIO) return;
      const wantMuted = !e.target.checked;
      if (AUDIO.getPrefs().muted !== wantMuted) AUDIO.toggleMute();
    });
    $("chk-audio-sfx-only").addEventListener("change", (e) => {
      if (AUDIO) AUDIO.setClassroomSfxOnly(e.target.checked);
    });
    if ($("chk-wuxia-bgm")) {
      $("chk-wuxia-bgm").addEventListener("change", (e) => {
        if (AUDIO) AUDIO.setBgmStyle(e.target.checked ? "wuxia" : "modern");
      });
    }
    $("chk-inst-sfx-only").addEventListener("change", (e) => {
      if (AUDIO) AUDIO.setClassroomSfxOnly(e.target.checked);
    });
    $("range-bgm").addEventListener("input", (e) => {
      if (AUDIO) AUDIO.setBgmVolume(Number(e.target.value) / 100);
    });
    $("range-sfx").addEventListener("input", (e) => {
      if (AUDIO) AUDIO.setSfxVolume(Number(e.target.value) / 100);
    });
    if ($("range-voice")) {
      $("range-voice").addEventListener("input", (e) => {
        if (AUDIO && typeof AUDIO.setVoiceVolume === "function") {
          AUDIO.setVoiceVolume(Number(e.target.value) / 100);
        }
      });
    }
    if ($("btn-nt-voice-toggle")) {
      $("btn-nt-voice-toggle").addEventListener("click", () => {
        if (!AUDIO || typeof AUDIO.isVoiceEnabled !== "function") return;
        const nextOn = !AUDIO.isVoiceEnabled();
        AUDIO.setVoiceEnabled(nextOn);
        if (nextOn && AUDIO.getPrefs().muted) {
          AUDIO.toggleMute();
        }
        const replayBtn = $("btn-nt-voice-replay");
        const replayLbl = $("nt-voice-replay-lbl");
        const vid = replayBtn ? replayBtn.dataset.voiceId : "";
        if (nextOn && vid && AUDIO.hasVoiceClip(vid)) {
          AUDIO.playVoiceClip(vid, (speaking) => {
            if (!replayBtn || replayBtn.dataset.voiceId !== vid) return;
            replayBtn.classList.toggle("is-speaking", Boolean(speaking));
            if (replayLbl) replayLbl.textContent = speaking ? "播報中" : "重聽";
          });
        }
      });
    }
    if ($("btn-nt-voice-replay")) {
      $("btn-nt-voice-replay").addEventListener("click", () => {
        if (!AUDIO || typeof AUDIO.playVoiceClip !== "function") return;
        const replayBtn = $("btn-nt-voice-replay");
        const replayLbl = $("nt-voice-replay-lbl");
        const vid = replayBtn.dataset.voiceId;
        if (!vid || !AUDIO.hasVoiceClip(vid)) return;
        if (AUDIO.getPrefs().muted) AUDIO.toggleMute();
        if (!AUDIO.isVoiceEnabled()) AUDIO.setVoiceEnabled(true);
        AUDIO.playVoiceClip(vid, (speaking) => {
          if (!replayBtn || replayBtn.dataset.voiceId !== vid) return;
          replayBtn.classList.toggle("is-speaking", Boolean(speaking));
          if (replayLbl) replayLbl.textContent = speaking ? "播報中" : "重聽";
        });
      });
    }
    $("btn-test-sfx").addEventListener("click", () => {
      if (!AUDIO) return;
      if (AUDIO.getPrefs().muted) AUDIO.toggleMute();
      AUDIO.playSfx("dispatch");
    });
    $("chk-reduced-motion").addEventListener("change", (e) => {
      if (AUDIO) AUDIO.setReducedMotion(e.target.checked);
    });

    // 全域點擊淡墨漣漪＋自動播放解鎖續播（桌面滑鼠與手機觸控皆觸發，精簡模式關閉）
    document.addEventListener("pointerdown", (e) => {
      if (AUDIO && typeof AUDIO.unlock === "function") {
        AUDIO.unlock();
      }
      if (typeof e.clientX === "number" && typeof e.clientY === "number") {
        spawnInkRipple(e.clientX, e.clientY);
      }
    });

    renderTitleScreen();
    showScreen("title");

    // 點擊對話框可立即補齊打字機文字
    if ($("dialogue-text")) {
      $("dialogue-text").addEventListener("click", () => {
        if (typewriterTimer) clearTypewriter(true);
      });
    }

    // 點擊靜音提醒氣泡可直接取消靜音並關閉提示
    if ($("mute-hint-toast")) {
      $("mute-hint-toast").addEventListener("click", () => {
        $("mute-hint-toast").classList.add("hidden");
        if (AUDIO && AUDIO.getPrefs().muted) {
          AUDIO.toggleMute();
        }
      });
    }

    // 電影感首頁主選單按鈕串接
    const openBacklog = () => {
      renderBacklogModal();
      openModal("modal-backlog");
    };
    if ($("btn-backlog")) $("btn-backlog").addEventListener("click", openBacklog);
    if ($("btn-dialogue-backlog")) $("btn-dialogue-backlog").addEventListener("click", openBacklog);
    if ($("m-btn-backlog")) {
      $("m-btn-backlog").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        openBacklog();
      });
    }
    if ($("m-btn-nighttalks")) {
      $("m-btn-nighttalks").addEventListener("click", () => {
        closeModal("modal-mobile-menu");
        renderNightTalksModal();
        openModal("modal-nighttalks");
      });
    }
    if ($("btn-nt-skip")) {
      $("btn-nt-skip").addEventListener("click", () => {
        closeModal("modal-nighttalk-player");
        activeNightTalk = null;
      });
    }

    function resumeFromSavedState(saved) {
      if (!saved || !saved.caseId) return false;
      const targetCase = CASES.find((c) => c.id === saved.caseId);
      if (!targetCase) return false;
      if (saved.nodeId !== "ending_evaluation" && (!targetCase.nodes || !targetCase.nodes[saved.nodeId])) {
        clearSavedGame(saved.caseId);
        renderTitleScreen();
        return false;
      }
      selectActiveCase(saved.caseId, true);
      state = saved;
      prevPpeSnapshot = Object.assign({}, state.ppe || {});
      sceneInspectStep = "inspect";
      o2SimState = null;
      actionSimState = null;
      triageSimState = null;
      tourniquetSimState = null;
      sequenceBenchState = null;
      drugManualSimState = null;
      formAuditState = null;
      pedsPatState = null;
      drivingHazardState = null;
      tactical25dState = null;
      breathingCalmState = null;
      crisisUrgedNodes = {};
      prevStressTier = getStressMeta(state.stats ? state.stats.stress : 0).tier;
      if (AUDIO) {
        AUDIO.unlock();
        AUDIO.playSfx("select");
      }
      if (state.activeBE && targetCase.badEndings && targetCase.badEndings[state.activeBE]) {
        triggerBadEnding(state.activeBE);
        return true;
      }
      state.activeBE = null;
      showScreen("play");
      renderCurrentNode();
      return true;
    }

    if ($("btn-title-resume")) {
      $("btn-title-resume").addEventListener("click", () => {
        const cid = $("btn-title-resume").dataset.caseId || activeCase.id;
        const saved = loadSavedGame(cid);
        if (!saved) return;
        resumeFromSavedState(saved);
      });
    }
    if ($("btn-title-volumes")) {
      $("btn-title-volumes").addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        autoPickLaunchPart();
        renderVolumeListInModal();
        renderLaunchModalContent();
        openModal("modal-launch");
      });
    }
    if ($("btn-title-nighttalks")) {
      $("btn-title-nighttalks").addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        renderNightTalksModal();
        openModal("modal-nighttalks");
      });
    }
    if ($("btn-title-codex")) {
      $("btn-title-codex").addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        renderCodexModal(activeCase.id);
        openModal("modal-codex");
      });
    }
    if ($("btn-title-profiles")) {
      $("btn-title-profiles").addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        renderProfilesModal();
        openModal("modal-profiles");
      });
    }
    if ($("btn-title-settings")) {
      $("btn-title-settings").addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        if (AUDIO) syncAudioUI(AUDIO.getPrefs());
        openModal("modal-audio");
      });
    }
    if ($("btn-title-drug-manual")) {
      $("btn-title-drug-manual").addEventListener("click", () => {
        if (AUDIO) AUDIO.playSfx("select");
        if (window.EMS_SIMS_V6_10 && window.EMS_SIMS_V6_10.renderDrugManualBrowser) {
          window.EMS_SIMS_V6_10.renderDrugManualBrowser($("dm-browser-mount"), "red", "red_4_ntg");
        }
        openModal("modal-drug-manual");
      });
    }
    if ($("btn-title-instructor")) {
      $("btn-title-instructor").addEventListener("click", () => {
        renderInstructorModal();
        openModal("modal-instructor");
        if (!instructor.unlocked) {
          setTimeout(() => $("input-inst-pin").focus(), 50);
        }
      });
    }

    // 開始新局（關閉出勤抽屜並自動記憶執勤代號）
    $("btn-start-game").addEventListener("click", () => {
      if ($("btn-start-game").disabled || getPlayableCasesInPart(activeLaunchPart).length === 0) return;
      const roleObj = activeCase.roles.find((r) => r.id === selectedTitleRoleId) || activeCase.roles[0];
      const nameVal = $("input-player-name").value;
      persistPlayerName(nameVal);
      closeModal("modal-launch");
      state = createInitialState(roleObj, nameVal);
      prevPpeSnapshot = {};
      sceneInspectStep = "inspect";
      o2SimState = null;
      actionSimState = null;
      triageSimState = null;
      tourniquetSimState = null;
      sequenceBenchState = null;
      drugManualSimState = null;
      formAuditState = null;
      pedsPatState = null;
      drivingHazardState = null;
      tactical25dState = null;
      breathingCalmState = null;
      crisisUrgedNodes = {};
      prevStressTier = "low";
      saveGameSnapshot();
      showScreen("play");
      if (AUDIO) {
        AUDIO.unlock();
        const startNodeObj = activeCase.nodes[state.nodeId];
        if (!startNodeObj || !startNodeObj.silentStart) {
          AUDIO.playSfx("dispatch");
        }
      }
      renderCurrentNode();
    });

    // 繼續上次進度（從出勤抽屜）
    $("btn-resume-game").addEventListener("click", () => {
      const saved = loadSavedGame(activeCase.id);
      if (!saved) return;
      closeModal("modal-launch");
      resumeFromSavedState(saved);
    });

    // 首頁頂部一鍵續玩按鈕
    const quickResumeBtn = $("btn-quick-resume");
    if (quickResumeBtn) {
      quickResumeBtn.addEventListener("click", () => {
        const cid = quickResumeBtn.dataset.caseId || activeCase.id;
        const saved = loadSavedGame(cid);
        if (!saved) return;
        resumeFromSavedState(saved);
      });
    }

    // 代號輸入自動記憶與 Enter 快速出勤
    const nameInput = $("input-player-name");
    if (nameInput) {
      nameInput.addEventListener("change", () => persistPlayerName(nameInput.value));
      nameInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          const startBtn = $("btn-start-game");
          if (startBtn && !startBtn.disabled) startBtn.click();
        }
      });
    }

    // 返回首頁
    $("btn-home").addEventListener("click", () => {
      renderTitleScreen();
      showScreen("title");
    });

    // 一鍵回溯
    $("btn-undo").addEventListener("click", rewindOneStep);
    $("btn-be-rewind").addEventListener("click", rewindOneStep);
    $("btn-be-finish").addEventListener("click", () => renderSummaryScreen(true));

    // 轉盤按鈕
    $("btn-spin-wheel").addEventListener("click", spinWheel);
    $("btn-enter-event").addEventListener("click", enterDrawnEvent);

    // 結算頁按鈕（社群分享／前往下一卷／返回首頁／文字戰報／教官表單）
    const goHomeFromSummary = () => {
      if (AUDIO) AUDIO.playSfx("select");
      renderTitleScreen();
      showScreen("title");
    };
    if ($("btn-summary-share-top")) $("btn-summary-share-top").addEventListener("click", openSocialShareModal);
    if ($("btn-open-share")) $("btn-open-share").addEventListener("click", openSocialShareModal);
    if ($("btn-summary-next-top")) {
      $("btn-summary-next-top").addEventListener("click", () => goToNextVolume($("btn-summary-next-top").dataset.nextCaseId));
    }
    if ($("btn-summary-next")) {
      $("btn-summary-next").addEventListener("click", () => goToNextVolume($("btn-summary-next").dataset.nextCaseId));
    }
    if ($("btn-summary-home-top")) $("btn-summary-home-top").addEventListener("click", goHomeFromSummary);
    $("btn-replay-home").addEventListener("click", goHomeFromSummary);
    $("btn-submit-gform").addEventListener("click", submitToGoogleForm);
    $("btn-copy-report").addEventListener("click", copyTextReport);
    $("btn-download-card").addEventListener("click", downloadResultCard);

    // 社群分享彈窗與乾淨全螢幕截圖海報
    if ($("btn-share-download")) $("btn-share-download").addEventListener("click", downloadResultCard);
    if ($("btn-share-native")) $("btn-share-native").addEventListener("click", triggerNativeShare);
    if ($("btn-share-poster")) $("btn-share-poster").addEventListener("click", openScreenshotPoster);
    if ($("btn-share-copy-post")) {
      $("btn-share-copy-post").addEventListener("click", () => {
        const txt = ($("share-post-text") && $("share-post-text").value) || "";
        copyPlainText(
          txt,
          () => showShareToast("已複製推薦文案與公開網址，可直接貼至 Facebook／LINE！"),
          () => showShareToast("無法自動複製，請手動全選上方文字框複製。")
        );
      });
    }
    if ($("modal-screenshot-poster")) {
      $("modal-screenshot-poster").addEventListener("click", closeScreenshotPoster);
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if ($("modal-screenshot-poster") && !$("modal-screenshot-poster").classList.contains("hidden")) {
          closeScreenshotPoster();
        } else if ($("modal-share") && !$("modal-share").classList.contains("hidden")) {
          closeModal("modal-share");
        }
      }
    });

    // 教官模式按鈕與解鎖
    $("btn-instructor").addEventListener("click", () => {
      renderInstructorModal();
      openModal("modal-instructor");
      if (!instructor.unlocked) {
        setTimeout(() => $("input-inst-pin").focus(), 50);
      }
    });

    const syncManualDetailsByInstructor = () => {
      if ($("be-manual-details")) $("be-manual-details").open = Boolean(instructor.unlocked);
      if ($("summary-manual-details")) $("summary-manual-details").open = Boolean(instructor.unlocked);
    };

    const tryUnlock = () => {
      const pin = $("input-inst-pin").value.trim();
      if (pin === String(CFG.instructorPin)) {
        instructor.unlocked = true;
        try {
          sessionStorage.setItem(INST_SESSION_KEY, "1");
        } catch (_) {}
        renderInstructorModal();
        syncManualDetailsByInstructor();
        if (!$("screen-title").classList.contains("hidden")) renderTitleScreen();
      } else {
        $("inst-pin-error").classList.remove("hidden");
      }
    };

    $("btn-unlock-inst").addEventListener("click", tryUnlock);
    $("input-inst-pin").addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlock();
    });

    $("btn-lock-inst").addEventListener("click", () => {
      instructor.unlocked = false;
      instructor.showHints = false;
      instructor.disableCrisisTimer = false;
      instructor.wheelLock = "random";
      try {
        sessionStorage.removeItem(INST_SESSION_KEY);
      } catch (_) {}
      renderInstructorModal();
      syncManualDetailsByInstructor();
      if (!$("screen-title").classList.contains("hidden")) renderTitleScreen();
      if (state && !$("screen-play").classList.contains("hidden")) {
        renderCurrentNode();
      }
    });

    $("chk-projector").addEventListener("change", (e) => {
      instructor.projectorMode = e.target.checked;
      document.body.classList.toggle("projector-mode", instructor.projectorMode);
    });

    $("chk-hints").addEventListener("change", (e) => {
      instructor.showHints = e.target.checked;
      if (state && !$("screen-play").classList.contains("hidden")) {
        renderCurrentNode();
      }
    });

    if ($("chk-disable-crisis-timer")) {
      $("chk-disable-crisis-timer").addEventListener("change", (e) => {
        instructor.disableCrisisTimer = e.target.checked;
        if (instructor.disableCrisisTimer) {
          stopCrisisTimer(false);
        } else if (state && !$("screen-play").classList.contains("hidden")) {
          startCrisisTimerIfNeeded(state.nodeId);
        }
      });
    }

    $("sel-wheel-lock").addEventListener("change", (e) => {
      instructor.wheelLock = e.target.value;
      if (state && state.nodeId === (activeCase.wheelNodeId || "node6_wheel")) {
        renderWheelOverlay();
      }
    });

    // 常駐執勤小隊人物誌按鈕
    if ($("btn-profiles")) {
      $("btn-profiles").addEventListener("click", () => {
        renderProfilesModal();
        openModal("modal-profiles");
      });
    }

    // 圖鑑按鈕
    $("btn-codex").addEventListener("click", () => {
      renderCodexModal(activeCase.id);
      openModal("modal-codex");
    });

    $("btn-reset-codex").addEventListener("click", () => {
      const partCases = CASES.filter((c) => getPartForCaseId(c.id) === codexViewPart);
      if (partCases.length === 0) return;
      const viewCase = partCases.find((c) => c.id === codexViewCaseId) || partCases[0];
      codexViewCaseId = viewCase.id;
      if ($("confirm-reset-msg")) {
        $("confirm-reset-msg").textContent = `確定要清除【${viewCase.volumeTag}《${viewCase.shortTitle}》】在本機累積的突發事件、事故復盤與 Near-Miss 印章紀錄嗎？清除後無法復原。`;
      }
      openModal("modal-confirm-reset");
    });

    if ($("btn-confirm-reset-ok")) {
      $("btn-confirm-reset-ok").addEventListener("click", () => {
        const partCases = CASES.filter((c) => getPartForCaseId(c.id) === codexViewPart);
        if (partCases.length === 0 || !codexViewCaseId) {
          closeModal("modal-confirm-reset");
          return;
        }
        clearCodexForCase(codexViewCaseId);
        closeModal("modal-confirm-reset");
        renderCodexModal(codexViewCaseId);
        if (!$("screen-title").classList.contains("hidden")) {
          renderTitleScreen();
        }
      });
    }

    // 關閉彈窗按鈕與遮罩點擊
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });
    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) {
          closeModal(bd.id);
        }
      });
    });

    // 鍵盤快捷鍵（課堂投影接鍵盤／簡報器友好：1~4 選選項、↑↓ 移動選項游標、Enter/Space 確認或繼續）
    document.addEventListener("keydown", (e) => {
      if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
      if ($("screen-play").classList.contains("hidden")) return;
      if ($("choices-container") && $("choices-container").classList.contains("hidden")) return;
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      const curNode = state && activeCase && activeCase.nodes ? activeCase.nodes[state.nodeId] : null;
      if (curNode && curNode.type === "triage_sim" && !state.pendingResponse) return;

      if (["1", "2", "3", "4"].includes(e.key)) {
        const btn = document.querySelector(`#choices-container .choice-btn[data-choice-index="${e.key}"]:not(:disabled)`);
        if (btn) btn.click();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        updateKbdFocus(kbdFocusIdx + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        updateKbdFocus(kbdFocusIdx <= 0 ? 99 : kbdFocusIdx - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        const focusedChoice = document.querySelector("#choices-container .choice-btn.is-kbd-focus:not(:disabled)");
        if (focusedChoice) {
          e.preventDefault();
          focusedChoice.click();
          return;
        }
        if (e.key === "Enter") {
          const cont = document.querySelector("#choices-container .continue-btn");
          if (cont) cont.click();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
