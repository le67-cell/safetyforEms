/**
 * 活著返隊｜All Buddies Come Back Home!
 * 分卷存檔、圖鑑持久化與全十卷生涯統計模組（GAME_STORAGE）
 * =========================================================================
 * - 100% 沿用既有 localStorage 鍵名（向下相容 v1/v2 舊存檔零流失）
 * - 根層加性擴充 meta.schemaVer = 3
 * - 內建 QuotaExceededError 安全寫入與自動瘦身退避（永不拋出未捕獲例外）
 */
(function () {
  "use strict";

  const KEYS = {
    LEGACY_SAVE: "ems_hero_save_v1",
    SAVE_V2: "ems_hero_saves_v2",
    LEGACY_CODEX: "ems_hero_codex_v1",
    CODEX_V2: "ems_hero_codex_v2",
    NIGHT_TALK: "ems_hero_nighttalks_v1",
    UI_PREFS: "ems_hero_ui_v1",
    PLAYER_NAME: "ems_hero_player_name_v1",
    INST_SESSION: "ems_hero_inst_unlocked"
  };

  const SCHEMA_VER = 3;

  function isPlainObject(val) {
    return Boolean(val && typeof val === "object" && !Array.isArray(val));
  }

  function safeJsonStringify(val) {
    try {
      return JSON.stringify(val);
    } catch (_) {
      return null;
    }
  }

  function isQuotaError(err) {
    if (!err) return false;
    const name = String(err.name || "");
    const code = Number(err.code || 0);
    const msg = String(err.message || "");
    return (
      name === "QuotaExceededError" ||
      name === "NS_ERROR_DOM_QUOTA_REACHED" ||
      code === 22 ||
      code === 1014 ||
      /quota/i.test(name) ||
      /quota/i.test(msg)
    );
  }

  function pruneSavesForSpace(keepCaseId) {
    try {
      localStorage.removeItem(KEYS.LEGACY_SAVE);
    } catch (_) {}
    try {
      const raw = localStorage.getItem(KEYS.SAVE_V2);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!isPlainObject(parsed)) return;
      const compact = {};
      Object.keys(parsed).forEach((cid) => {
        const entry = parsed[cid];
        if (!isPlainObject(entry)) return;
        compact[cid] = Object.assign({}, entry, {
          history: cid === keepCaseId && Array.isArray(entry.history) ? entry.history.slice(-2) : [],
          backlog: cid === keepCaseId && Array.isArray(entry.backlog) ? entry.backlog.slice(-8) : []
        });
      });
      const str = safeJsonStringify(compact);
      if (typeof str === "string") {
        localStorage.setItem(KEYS.SAVE_V2, str);
      }
    } catch (_) {}
  }

  function safeSetItem(key, valueStr, slimRetryFn) {
    if (typeof valueStr !== "string") {
      return { ok: false, quotaExceeded: false };
    }
    try {
      localStorage.setItem(key, valueStr);
      return { ok: true, quotaExceeded: false };
    } catch (err) {
      if (isQuotaError(err)) {
        const retries = Array.isArray(slimRetryFn)
          ? slimRetryFn
          : typeof slimRetryFn === "function"
            ? [slimRetryFn]
            : [];
        for (let i = 0; i < retries.length; i++) {
          const fn = retries[i];
          if (typeof fn !== "function") continue;
          try {
            const slimmer = fn();
            if (typeof slimmer === "string") {
              localStorage.setItem(key, slimmer);
              return { ok: true, quotaExceeded: true, trimmed: true };
            }
          } catch (retryErr) {
            if (!isQuotaError(retryErr)) {
              return { ok: false, quotaExceeded: true };
            }
          }
        }
      }
      return { ok: false, quotaExceeded: isQuotaError(err) };
    }
  }

  function sanitizeStringArray(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = new Set();
    const out = [];
    arr.forEach((x) => {
      if (typeof x === "string" && x && !seen.has(x)) {
        seen.add(x);
        out.push(x);
      }
    });
    return out;
  }

  function normalizeCodexEntry(parsed) {
    if (!isPlainObject(parsed)) {
      return {
        beIds: [],
        eventIds: [],
        nearMissIds: [],
        clearedTiers: [],
        hiddenUnlocked: false,
        runs: 0
      };
    }
    const rawRuns = Number(parsed.runs);
    return {
      beIds: sanitizeStringArray(parsed.beIds),
      eventIds: sanitizeStringArray(parsed.eventIds),
      nearMissIds: sanitizeStringArray(parsed.nearMissIds),
      clearedTiers: sanitizeStringArray(parsed.clearedTiers),
      hiddenUnlocked: Boolean(parsed.hiddenUnlocked),
      runs: Number.isFinite(rawRuns) && rawRuns > 0 ? Math.floor(rawRuns) : 0
    };
  }

  function normalizeSavedState(parsed, expectedCaseId) {
    if (!isPlainObject(parsed)) return null;
    if (expectedCaseId && parsed.caseId !== expectedCaseId) return null;
    if (parsed.isEnded || typeof parsed.nodeId !== "string" || !parsed.nodeId) return null;
    if (!isPlainObject(parsed.stats)) return null;

    const clampStat = (v, fallback) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(0, Math.min(100, n)) : fallback;
    };
    const safeStats = {
      safety: clampStat(parsed.stats.safety, 60),
      control: clampStat(parsed.stats.control, 50),
      team: clampStat(parsed.stats.team, 60),
      stress: clampStat(parsed.stats.stress, 20)
    };
    const roleTier = parsed.roleTier === "volunteer" ? "volunteer" : "emt";
    const safeHistory = Array.isArray(parsed.history)
      ? parsed.history.filter((h) => isPlainObject(h) && typeof h.nodeId === "string" && isPlainObject(h.stats))
      : [];

    return Object.assign({}, parsed, {
      playerName: typeof parsed.playerName === "string" && parsed.playerName.trim() ? parsed.playerName.trim() : "趙安返",
      roleId: typeof parsed.roleId === "string" && parsed.roleId ? parsed.roleId : roleTier,
      roleTier: roleTier,
      roleLabel: typeof parsed.roleLabel === "string" && parsed.roleLabel ? parsed.roleLabel : (roleTier === "volunteer" ? "救護協勤" : "警消（EMT）"),
      stats: safeStats,
      ppe: isPlainObject(parsed.ppe) ? parsed.ppe : {},
      ppeNotes: isPlainObject(parsed.ppeNotes) ? parsed.ppeNotes : {},
      prepDoneIds: sanitizeStringArray(parsed.prepDoneIds),
      flags: isPlainObject(parsed.flags) ? parsed.flags : {},
      competenciesHit: sanitizeStringArray(parsed.competenciesHit),
      mistakes: sanitizeStringArray(parsed.mistakes),
      beEncountered: sanitizeStringArray(parsed.beEncountered),
      hazardsFound: sanitizeStringArray(parsed.hazardsFound),
      hazardBonusAwarded: Boolean(parsed.hazardBonusAwarded),
      rewindCount: Number.isFinite(Number(parsed.rewindCount)) && Number(parsed.rewindCount) >= 0 ? Math.floor(Number(parsed.rewindCount)) : 0,
      drawnEventId: typeof parsed.drawnEventId === "string" ? parsed.drawnEventId : null,
      selectedTacticalSpot: typeof parsed.selectedTacticalSpot === "string" ? parsed.selectedTacticalSpot : null,
      isbarPickedIds: sanitizeStringArray(parsed.isbarPickedIds),
      choiceOrders: isPlainObject(parsed.choiceOrders) ? parsed.choiceOrders : {},
      pendingResponse: isPlainObject(parsed.pendingResponse) ? parsed.pendingResponse : null,
      activeBE: typeof parsed.activeBE === "string" ? parsed.activeBE : null,
      isEnded: false,
      backlog: Array.isArray(parsed.backlog) ? parsed.backlog.filter((b) => isPlainObject(b) && typeof b.text === "string") : [],
      history: safeHistory
    });
  }

  function loadAllCodex(defaultFirstCaseId) {
    const store = {
      meta: { schemaVer: SCHEMA_VER },
      byCase: {}
    };
    const c1Id = defaultFirstCaseId || "case01_violence_apt";
    try {
      const rawV2 = localStorage.getItem(KEYS.CODEX_V2);
      if (rawV2) {
        const parsedV2 = JSON.parse(rawV2);
        if (isPlainObject(parsedV2)) {
          if (isPlainObject(parsedV2.byCase)) {
            Object.keys(parsedV2.byCase).forEach((cid) => {
              const entry = parsedV2.byCase[cid];
              if (isPlainObject(entry)) {
                store.byCase[cid] = normalizeCodexEntry(entry);
              }
            });
          }
          if (isPlainObject(parsedV2.meta)) {
            store.meta = Object.assign({}, parsedV2.meta, { schemaVer: SCHEMA_VER });
          }
        }
      }
    } catch (_) {}

    // 向下相容：若第一卷尚未搬移，將舊版 v1 圖鑑自動無縫匯入第一卷
    try {
      if (!store.byCase[c1Id]) {
        const legacyRaw = localStorage.getItem(KEYS.LEGACY_CODEX);
        if (legacyRaw) {
          const legacyParsed = JSON.parse(legacyRaw);
          if (isPlainObject(legacyParsed)) {
            store.byCase[c1Id] = normalizeCodexEntry(legacyParsed);
            store.meta.updatedAt = Date.now();
            const serialized = safeJsonStringify(store);
            safeSetItem(KEYS.CODEX_V2, serialized, () => {
              pruneSavesForSpace(c1Id);
              return safeJsonStringify(store);
            });
          }
        }
      }
    } catch (_) {}
    return store;
  }

  function loadCodex(caseId, defaultFirstCaseId) {
    const store = loadAllCodex(defaultFirstCaseId);
    return normalizeCodexEntry(caseId ? store.byCase[caseId] : null);
  }

  function saveCodex(codex, caseId, defaultFirstCaseId) {
    if (!caseId) return { ok: false, quotaExceeded: false };
    const store = loadAllCodex(defaultFirstCaseId);
    store.meta = Object.assign({}, store.meta, {
      schemaVer: SCHEMA_VER,
      updatedAt: Date.now()
    });
    store.byCase[caseId] = normalizeCodexEntry(codex);
    const serialized = safeJsonStringify(store);
    return safeSetItem(KEYS.CODEX_V2, serialized, () => {
      // QuotaExceededError 退避：先裁剪存檔歷程與舊鍵騰出空間，確保圖鑑進度不流失
      pruneSavesForSpace(caseId);
      try {
        localStorage.removeItem(KEYS.LEGACY_CODEX);
      } catch (_) {}
      return safeJsonStringify(store);
    });
  }

  function clearCodexForCase(caseId, defaultFirstCaseId) {
    if (!caseId) return;
    const store = loadAllCodex(defaultFirstCaseId);
    delete store.byCase[caseId];
    store.meta = Object.assign({}, store.meta, {
      schemaVer: SCHEMA_VER,
      updatedAt: Date.now()
    });
    safeSetItem(KEYS.CODEX_V2, safeJsonStringify(store));
    if (defaultFirstCaseId && caseId === defaultFirstCaseId) {
      try {
        localStorage.removeItem(KEYS.LEGACY_CODEX);
      } catch (_) {}
    }
  }

  function loadAllSaves(defaultFirstCaseId) {
    const map = {};
    const c1Id = defaultFirstCaseId || "case01_violence_apt";
    try {
      const rawV2 = localStorage.getItem(KEYS.SAVE_V2);
      if (rawV2) {
        const parsedV2 = JSON.parse(rawV2);
        if (isPlainObject(parsedV2)) {
          Object.keys(parsedV2).forEach((cid) => {
            if (isPlainObject(parsedV2[cid])) {
              map[cid] = parsedV2[cid];
            }
          });
        }
      }
    } catch (_) {}

    try {
      if (!map[c1Id]) {
        const legacyRaw = localStorage.getItem(KEYS.LEGACY_SAVE);
        if (legacyRaw) {
          const legacyParsed = JSON.parse(legacyRaw);
          if (
            isPlainObject(legacyParsed) &&
            legacyParsed.caseId === c1Id &&
            !legacyParsed.isEnded &&
            legacyParsed.nodeId
          ) {
            map[c1Id] = legacyParsed;
          }
        }
      }
    } catch (_) {}
    return map;
  }

  function saveGameSnapshot(stateObj, defaultFirstCaseId) {
    if (!isPlainObject(stateObj) || !stateObj.caseId) return { ok: false, quotaExceeded: false };
    const map = loadAllSaves(defaultFirstCaseId);
    const slim = Object.assign({}, stateObj, {
      history: Array.isArray(stateObj.history) ? stateObj.history.slice(-12) : []
    });
    map[stateObj.caseId] = slim;
    const primaryPayload = safeJsonStringify(map);
    const buildCompactAll = () => {
      try {
        localStorage.removeItem(KEYS.LEGACY_SAVE);
      } catch (_) {}
      const compactMap = {};
      Object.keys(map).forEach((cid) => {
        const entry = map[cid];
        if (!isPlainObject(entry)) return;
        compactMap[cid] = Object.assign({}, entry, {
          history: cid === stateObj.caseId && Array.isArray(entry.history) ? entry.history.slice(-3) : [],
          backlog: cid === stateObj.caseId && Array.isArray(entry.backlog) ? entry.backlog.slice(-12) : []
        });
      });
      return safeJsonStringify(compactMap);
    };
    const buildActiveOnlyMinimal = () => {
      const minimalOnly = {};
      minimalOnly[stateObj.caseId] = Object.assign({}, slim, {
        history: [],
        backlog: []
      });
      return safeJsonStringify(minimalOnly);
    };
    if (typeof primaryPayload !== "string") {
      // 原始快照序列化失敗時仍嘗試精簡重試（丟棄 history / backlog 以保核心節點與旗標，並附帶 Quota 清理重試）
      const fallbackStr = buildActiveOnlyMinimal();
      return safeSetItem(KEYS.SAVE_V2, fallbackStr, () => {
        try {
          localStorage.removeItem(KEYS.LEGACY_SAVE);
        } catch (_) {}
        return fallbackStr;
      });
    }
    return safeSetItem(KEYS.SAVE_V2, primaryPayload, [buildCompactAll, buildActiveOnlyMinimal]);
  }

  function loadSavedGame(caseId, defaultFirstCaseId) {
    if (!caseId) return null;
    const map = loadAllSaves(defaultFirstCaseId);
    return normalizeSavedState(map[caseId], caseId);
  }

  function clearSavedGame(caseId, defaultFirstCaseId) {
    if (!caseId) return;
    const map = loadAllSaves(defaultFirstCaseId);
    delete map[caseId];
    safeSetItem(KEYS.SAVE_V2, safeJsonStringify(map));
    if (defaultFirstCaseId && caseId === defaultFirstCaseId) {
      try {
        localStorage.removeItem(KEYS.LEGACY_SAVE);
      } catch (_) {}
    }
  }

  function loadNightTalkStore() {
    try {
      const raw = localStorage.getItem(KEYS.NIGHT_TALK);
      if (!raw) return { readIds: [], storyChoices: {} };
      const parsed = JSON.parse(raw);
      if (!isPlainObject(parsed)) return { readIds: [], storyChoices: {} };
      return {
        readIds: Array.isArray(parsed.readIds)
          ? parsed.readIds.filter((x) => typeof x === "string" && x)
          : [],
        storyChoices: isPlainObject(parsed.storyChoices) ? parsed.storyChoices : {}
      };
    } catch (_) {
      return { readIds: [], storyChoices: {} };
    }
  }

  function loadNightTalkReadIds() {
    return loadNightTalkStore().readIds;
  }

  function markNightTalkRead(ntId) {
    if (!ntId) return;
    const store = loadNightTalkStore();
    if (!store.readIds.includes(ntId)) {
      store.readIds.push(ntId);
      const serialized = safeJsonStringify({
        meta: { schemaVer: SCHEMA_VER },
        readIds: store.readIds,
        storyChoices: store.storyChoices
      });
      safeSetItem(KEYS.NIGHT_TALK, serialized, () => {
        pruneSavesForSpace("");
        return serialized;
      });
    }
  }

  function loadStoryChoices() {
    return Object.assign({}, loadNightTalkStore().storyChoices);
  }

  function saveStoryChoice(key, value) {
    if (!key || typeof key !== "string") return { ok: false };
    const store = loadNightTalkStore();
    store.storyChoices[key] = value;
    const serialized = safeJsonStringify({
      meta: { schemaVer: SCHEMA_VER },
      readIds: store.readIds,
      storyChoices: store.storyChoices
    });
    return safeSetItem(KEYS.NIGHT_TALK, serialized, () => {
      pruneSavesForSpace("");
      return serialized;
    });
  }

  function loadUiPrefs() {
    try {
      const raw = localStorage.getItem(KEYS.UI_PREFS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (isPlainObject(parsed)) return parsed;
      }
    } catch (_) {}
    return {};
  }

  function saveUiPrefs(patch) {
    const next = Object.assign(loadUiPrefs(), isPlainObject(patch) ? patch : {});
    const serialized = safeJsonStringify(next);
    return safeSetItem(KEYS.UI_PREFS, serialized, () => {
      pruneSavesForSpace("");
      return serialized;
    });
  }

  function loadPlayerName() {
    try {
      const savedName = localStorage.getItem(KEYS.PLAYER_NAME);
      return savedName && savedName.trim() ? savedName.trim() : "";
    } catch (_) {
      return "";
    }
  }

  function savePlayerName(val) {
    const clean = (val || "").trim();
    if (!clean) return { ok: false };
    return safeSetItem(KEYS.PLAYER_NAME, clean);
  }

  /**
   * 彙整全十卷生涯印章牆統計（相容目前卷一～五與未來卷六～十陸續上線）
   */
  function getSeriesCareerSummary(catalog, loadedCases) {
    const loadedMap = {};
    (loadedCases || []).forEach((c) => {
      if (c && c.id) loadedMap[c.id] = c;
    });
    const defaultFirst = (loadedCases && loadedCases[0] && loadedCases[0].id) || "case01_violence_apt";
    const store = loadAllCodex(defaultFirst);
    const list = Array.isArray(catalog) && catalog.length
      ? catalog
      : (loadedCases || []).map((c, idx) => ({
          num: idx + 1,
          part: idx < 5 ? "part1" : "part2",
          id: c.id,
          volumeTag: c.volumeTag,
          shortTitle: c.shortTitle,
          title: c.title,
          themeBadge: c.themeBadge
        }));

    let clearedCount = 0;
    let playableCount = 0;
    let hiddenCount = 0;
    const items = list.map((meta) => {
      const loaded = loadedMap[meta.id] || null;
      const cx = normalizeCodexEntry(store.byCase[meta.id]);
      const cleared = cx.clearedTiers.length > 0;
      if (loaded) playableCount += 1;
      if (cleared) clearedCount += 1;
      if (cx.hiddenUnlocked) hiddenCount += 1;
      return {
        num: meta.num,
        part: meta.part || (meta.num <= 5 ? "part1" : "part2"),
        id: meta.id,
        volumeTag: (loaded && loaded.volumeTag) || meta.volumeTag,
        shortTitle: (loaded && loaded.shortTitle) || meta.shortTitle,
        title: (loaded && loaded.title) || meta.title,
        themeBadge: (loaded && loaded.themeBadge) || meta.themeBadge,
        isPlayable: Boolean(loaded),
        cleared: cleared,
        emtCleared: cx.clearedTiers.includes("emt"),
        volCleared: cx.clearedTiers.includes("volunteer"),
        hiddenUnlocked: cx.hiddenUnlocked,
        runs: cx.runs
      };
    });

    const totalVolumes = items.length;
    return {
      schemaVer: SCHEMA_VER,
      totalVolumes: totalVolumes,
      playableCount: playableCount,
      clearedCount: clearedCount,
      hiddenCount: hiddenCount,
      allCleared: totalVolumes > 0 && clearedCount >= totalVolumes,
      items: items
    };
  }

  window.GAME_STORAGE = {
    KEYS: KEYS,
    SCHEMA_VER: SCHEMA_VER,
    safeSetItem: safeSetItem,
    normalizeCodexEntry: normalizeCodexEntry,
    loadAllCodex: loadAllCodex,
    loadCodex: loadCodex,
    saveCodex: saveCodex,
    clearCodexForCase: clearCodexForCase,
    loadAllSaves: loadAllSaves,
    saveGameSnapshot: saveGameSnapshot,
    loadSavedGame: loadSavedGame,
    clearSavedGame: clearSavedGame,
    loadNightTalkReadIds: loadNightTalkReadIds,
    markNightTalkRead: markNightTalkRead,
    loadStoryChoices: loadStoryChoices,
    saveStoryChoice: saveStoryChoice,
    loadUiPrefs: loadUiPrefs,
    saveUiPrefs: saveUiPrefs,
    loadPlayerName: loadPlayerName,
    savePlayerName: savePlayerName,
    getSeriesCareerSummary: getSeriesCareerSummary
  };
})();
