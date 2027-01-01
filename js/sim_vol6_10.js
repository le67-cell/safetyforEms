/**
 * 活著返隊｜All Buddies Come Back Home!
 * 進階終章篇（卷六～卷十）專用互動模組掛載區
 * =========================================================================
 * - 純靜態零相依（相容 file:// 與 GitHub Pages，禁止 type="module" / fetch）
 * - M1 實裝：
 *   1. renderSequenceBenchSim（卷六：無編號劇透之實體作業台順序操作——防護具脫除、後艙清消、針扎緊急沖洗通報）
 * - 後續 M2–M5 陸續掛載：
 *   2. renderDrugManualSim（卷七／卷八）
 *   3. renderFormAuditSim（卷九）
 *   4. renderDrivingHazardSim / renderBreathingCalmOverlay（卷十）
 */
(function () {
  "use strict";

  let activeCleanupFn = null;

  function clearTimers() {
    if (typeof activeCleanupFn === "function") {
      try {
        activeCleanupFn();
      } catch (_) {}
      activeCleanupFn = null;
    }
  }

  function registerCleanup(fn) {
    clearTimers();
    activeCleanupFn = typeof fn === "function" ? fn : null;
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function playSfx(name) {
    if (window.AUDIO_ENGINE && typeof window.AUDIO_ENGINE.playSfx === "function") {
      window.AUDIO_ENGINE.playSfx(name);
    }
  }

  /**
   * 依 session 固定種子執行 Fisher-Yates 洗牌，讓每個物件的操作選項順序不固定但同幕穩定不亂跳
   */
  function getOrderedActions(hotspot, simState) {
    const raw = Array.isArray(hotspot.actions) ? hotspot.actions : [];
    if (raw.length <= 1 || hotspot.preserveActionOrder) return raw.slice();
    if (!simState._actionOrders) simState._actionOrders = {};
    if (!Array.isArray(simState._actionOrders[hotspot.id])) {
      const idxs = raw.map((_, i) => i);
      for (let i = idxs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = idxs[i];
        idxs[i] = idxs[j];
        idxs[j] = tmp;
      }
      simState._actionOrders[hotspot.id] = idxs;
    }
    return simState._actionOrders[hotspot.id].map((i) => raw[i]).filter(Boolean);
  }

  /**
   * 實景無編號順序作業台（renderSequenceBenchSim）
   * - 零劇透鐵律：畫面無 `?`、無發光提示、無紅綠破題底色；學員模式隱藏應執行總項數分母；
   *   所有主要可見實體物件皆可點擊檢視；全程開放送出鍵（0 項時採中性二次確認，絕不透露答案數）。
   * - 教官模式開啟「顯示提詞」時，才顯示關鍵項次進度與提詞說明。
   */
  function renderSequenceBenchSim(stageEl, choicesEl, opts) {
    clearTimers();
    if (!stageEl || !choicesEl || !opts || !opts.config) return;

    const cfg = opts.config;
    const simState = opts.simState || {
      steps: [],
      activeHotspotId: null,
      obsNote: "",
      obsKind: "neutral",
      confirmZero: false
    };
    const roleTier = opts.roleTier || "emt";
    const isChecklist = cfg.mode === "checklist";
    const hotspots = Array.isArray(cfg.hotspots) ? cfg.hotspots : [];
    const reqStepKeys = Array.isArray(cfg.requiredStepKeys) ? cfg.requiredStepKeys : [];
    const SVG_CHECK = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    function pickRoleText(obj, field, fallback) {
      if (!obj) return fallback || "";
      const byRole = obj[field + "ByRole"];
      if (byRole && byRole[roleTier]) return byRole[roleTier];
      return obj[field] || fallback || "";
    }

    function getCompletedStepKeys() {
      return new Set((simState.steps || []).map((s) => s.stepKey));
    }

    function hasAllRequiredDone() {
      if (!reqStepKeys.length) return false;
      const done = getCompletedStepKeys();
      return reqStepKeys.every((k) => done.has(k));
    }

    function render(scrollToCard) {
      const steps = Array.isArray(simState.steps) ? simState.steps : [];
      const doneKeys = getCompletedStepKeys();
      const doneHotspotIds = new Set(steps.map((s) => s.hotspotId));
      const doneGroups = new Set(steps.map((s) => s.sharedGroup).filter(Boolean));
      const reqDoneCount = reqStepKeys.filter((k) => doneKeys.has(k)).length;
      const useAfterImg = Boolean(opts.afterSceneSrc && hasAllRequiredDone() && !steps.some((s) => s.isFatal));
      const activeSrc = useAfterImg ? opts.afterSceneSrc : opts.sceneSrc;

      const countWord = isChecklist ? `已處理 ${steps.length} 項` : `已記錄 ${steps.length} 項處置`;
      const barTitle = opts.showHints
        ? `${cfg.bannerTitle || "實景處置作業台"}（教官提示：關鍵項目 ${reqDoneCount}/${reqStepKeys.length}）`
        : `${cfg.bannerTitle || "實景處置作業台"}（${countWord}）`;

      const howToText =
        pickRoleText(cfg, "howToLine", "") ||
        (isChecklist
          ? "操作方式：點擊圖片上的部位或器材 → 從下方選處置（不限順序）→ 完成後按右上送出"
          : "操作方式：依你判斷的正確順序點擊圖片中器材 → 下方選步驟 → 完成後按右上送出");

      const ctaLabel = simState.confirmZero
        ? "尚未記錄任何處置，再點一次直接送出 →"
        : cfg.submitBtnLabel || "確認並完成處置 →";

      const hitsHtml = hotspots
        .map((hs) => {
          const isSelected = simState.activeHotspotId === hs.id;
          const isDone = doneHotspotIds.has(hs.id) || Boolean(hs.sharedGroup && doneGroups.has(hs.sharedGroup));
          const isHintTarget = Boolean(opts.showHints && hs.isKeyObject && !isDone);
          const pillPosCls = hs.pillPos ? ` pill-${hs.pillPos}` : "";
          const badge = isDone
            ? `<span class="seq-done-pill${pillPosCls}" aria-hidden="true">${SVG_CHECK}${escHtml(hs.doneTag || "已處理")}</span>`
            : `<span class="seq-hover-tip${pillPosCls}" aria-hidden="true">${escHtml(hs.shortTitle || hs.title)}</span>`;
          return `
            <button type="button"
              class="seq-hit ${isSelected ? "is-selected" : ""} ${isDone ? "is-done" : ""}${isHintTarget ? " is-inst-hint" : ""}${pillPosCls}"
              data-seq-hotspot="${escHtml(hs.id)}"
              style="left:${hs.x}%; top:${hs.y}%; width:${hs.w}%; height:${hs.h}%;"
              title="${escHtml(hs.title)}"
              aria-label="${escHtml(hs.title)}">
              ${badge}
            </button>
          `;
        })
        .join("");

      stageEl.innerHTML = `
        <div class="seq-bench-wrap${isChecklist ? " is-checklist-mode" : ""}">
          <div class="seq-bench-bar">
            <span class="seq-bench-title">${escHtml(barTitle)}</span>
            <button type="button" class="primary-btn seq-submit-btn ${simState.confirmZero ? "is-confirm-zero" : ""}" id="btn-seq-submit">
              ${escHtml(ctaLabel)}
            </button>
          </div>
          <div class="seq-howto-line">${escHtml(howToText)}</div>
          <div class="photo-sim-frame seq-bench-frame" id="seq-photo-frame">
            <img class="photo-sim-img" id="seq-photo-img" src="${escHtml(activeSrc)}" alt="${escHtml(cfg.sceneAlt || "實景作業台")}" draggable="false" />
            <div class="seq-hit-layer">${hitsHtml}</div>
          </div>
        </div>
      `;

      // 下方控制區：觀察紀錄條 ＋ 選中物件操作卡片 ＋ 已執行作業流程列
      const activeHs = hotspots.find((h) => h.id === simState.activeHotspotId) || null;
      const obsNote =
        simState.obsNote ||
        pickRoleText(cfg, "defaultNote", "直接點擊畫面上各項實體器材或位置檢視細節，並依你判斷的正確順序執行處置。");

      let actionCardHtml = "";
      if (activeHs) {
        const hsDesc = pickRoleText(activeHs, "observeNote", activeHs.observeNote || "");
        const actions = getOrderedActions(activeHs, simState);
        if (actions.length > 0) {
          const actBtnsHtml = actions
            .map((act) => {
              const alreadyPicked = steps.some((s) => s.actionId === act.id || (act.stepKey && s.stepKey === act.stepKey));
              const hintHtml =
                opts.showHints && act.instructorHint
                  ? `<div class="choice-hint">[教官提詞] ${escHtml(act.instructorHint)}</div>`
                  : "";
              return `
                <button type="button"
                  class="choice-btn seq-action-btn ${alreadyPicked ? "is-picked" : ""}"
                  data-seq-action="${escHtml(act.id)}"
                  ${alreadyPicked ? "disabled" : ""}>
                  <span class="choice-cursor" aria-hidden="true">▸</span>
                  <div class="choice-main">
                    <span>${escHtml(pickRoleText(act, "label", act.label))}</span>
                    ${alreadyPicked ? `<span class="choice-tag tag-done">已完成</span>` : ""}
                  </div>
                  ${hintHtml}
                </button>
              `;
            })
            .join("");

          actionCardHtml = `
            <div class="seq-action-card" id="seq-action-card">
              <div class="seq-action-head">
                <strong class="seq-action-title">${escHtml(activeHs.title)}</strong>
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-seq-close-hs">收起</button>
              </div>
              ${hsDesc ? `<p class="seq-action-desc">${escHtml(hsDesc)}</p>` : ""}
              <div class="seq-action-list">${actBtnsHtml}</div>
            </div>
          `;
        } else {
          actionCardHtml = `
            <div class="seq-action-card is-observe-only" id="seq-action-card">
              <div class="seq-action-head">
                <strong class="seq-action-title">${escHtml(activeHs.title)}</strong>
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-seq-close-hs">收起</button>
              </div>
              <p class="seq-action-desc">${escHtml(hsDesc)}</p>
            </div>
          `;
        }
      }

      const queueTitle = isChecklist
        ? cfg.queueLabel || "已處理項目（不限先後順序）"
        : cfg.queueLabel || "目前執行順序";

      const queueChipsHtml =
        steps.length === 0
          ? `<span class="seq-queue-empty">${escHtml(
              isChecklist
                ? "尚未處理任何項目（直接點擊上方圖片中的部位或器材即可操作）"
                : "尚未記錄處置步驟（點擊上方實景物件檢視並選擇操作）"
            )}</span>`
          : isChecklist
          ? steps
              .map(
                (st) =>
                  `<span class="seq-step-chip is-check-chip">${SVG_CHECK}${escHtml(st.shortLabel || st.label)}</span>`
              )
              .join("")
          : steps
              .map(
                (st, idx) =>
                  `<span class="seq-step-chip"><em>${idx + 1}</em>${escHtml(st.shortLabel || st.label)}</span>`
              )
              .join(`<span class="seq-step-arrow" aria-hidden="true">→</span>`);

      choicesEl.innerHTML = `
        <div class="seq-panel-stack">
          <div class="seq-obs-strip is-${escHtml(simState.obsKind || "neutral")}" id="seq-obs-strip">
            ${escHtml(obsNote)}
          </div>
          ${actionCardHtml}
          <div class="seq-queue-box">
            <div class="seq-queue-head">
              <span class="seq-queue-label">${escHtml(queueTitle)}</span>
              <div class="seq-queue-ctrls">
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-seq-undo" ${steps.length === 0 ? "disabled" : ""}>${isChecklist ? "撤銷上項" : "退回一步"}</button>
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-seq-reset" ${steps.length === 0 ? "disabled" : ""}>${isChecklist ? "清空" : "重排"}</button>
              </div>
            </div>
            <div class="seq-queue-chips" id="seq-queue-chips">${queueChipsHtml}</div>
          </div>
        </div>
      `;

      // 綁定熱區點擊
      stageEl.querySelectorAll(".seq-hit").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const hsId = btn.dataset.seqHotspot;
          const hs = hotspots.find((h) => h.id === hsId);
          if (!hs) return;
          simState.confirmZero = false;
          simState.activeHotspotId = hs.id;
          simState.obsNote = `${hs.title}：${pickRoleText(hs, "observeNote", hs.observeNote || "請從下方選擇要執行的操作。")}`;
          simState.obsKind = "neutral";
          playSfx(Array.isArray(hs.actions) && hs.actions.length > 0 ? "select" : "hover");
          render(true);
        });
      });

      // 點擊圖面空白處（中性寫實回饋）
      const frameEl = stageEl.querySelector("#seq-photo-frame");
      if (frameEl) {
        frameEl.addEventListener("click", () => {
          simState.confirmZero = false;
          simState.activeHotspotId = null;
          simState.obsNote = cfg.missNote || "此處沒有需要操作或調整的器材，請檢視推車、車廂或水槽周邊物件。";
          simState.obsKind = "neutral";
          playSfx("hover");
          render();
        });
      }

      // 綁定收起物件卡片
      const closeBtn = choicesEl.querySelector("#btn-seq-close-hs");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          playSfx("hover");
          simState.activeHotspotId = null;
          render();
        });
      }

      // 綁定操作選擇（零劇透：一律中性收錄並顯示寫實動作敘述，不於中途破題對錯）
      choicesEl.querySelectorAll(".seq-action-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!activeHs) return;
          const actId = btn.dataset.seqAction;
          const act = (activeHs.actions || []).find((a) => a.id === actId);
          if (!act) return;
          simState.confirmZero = false;
          if (!Array.isArray(simState.steps)) simState.steps = [];
          if (simState.steps.some((s) => s.actionId === act.id)) return;

          // 若同一物件或雙向聯動群組（sharedGroup）互斥，先替換舊選項
          if (activeHs.exclusiveAction || activeHs.sharedGroup) {
            simState.steps = simState.steps.filter((s) => {
              if (s.hotspotId === activeHs.id) return false;
              if (activeHs.sharedGroup && s.sharedGroup === activeHs.sharedGroup) return false;
              return true;
            });
          }

          simState.steps.push({
            hotspotId: activeHs.id,
            sharedGroup: activeHs.sharedGroup || null,
            actionId: act.id,
            stepKey: act.stepKey || act.id,
            label: pickRoleText(act, "label", act.label),
            shortLabel: act.shortLabel || pickRoleText(act, "label", act.label),
            isFatal: Boolean(act.isFatal),
            fatalBeId: act.fatalBeId || null,
            isTrap: Boolean(act.isTrap),
            trapKey: act.trapKey || null
          });
          simState.obsNote = pickRoleText(act, "feedback", `已完成：${act.shortLabel || act.label}。`);
          simState.obsKind = "done";
          simState.activeHotspotId = null;
          playSfx("select");
          render(false);
        });
      });

      // 退回一步
      const undoBtn = choicesEl.querySelector("#btn-seq-undo");
      if (undoBtn) {
        undoBtn.addEventListener("click", () => {
          if (!Array.isArray(simState.steps) || simState.steps.length === 0) return;
          simState.confirmZero = false;
          const removed = simState.steps.pop();
          simState.obsNote = isChecklist
            ? `已撤銷「${removed.shortLabel || removed.label}」，可重新點擊上方部位或器材處置。`
            : `已退回「${removed.shortLabel || removed.label}」，可重新點擊實景物件調整順序。`;
          simState.obsKind = "neutral";
          playSfx("hover");
          render();
        });
      }

      // 全部重排
      const resetBtn = choicesEl.querySelector("#btn-seq-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          if (!Array.isArray(simState.steps) || simState.steps.length === 0) return;
          simState.confirmZero = false;
          simState.steps = [];
          simState.activeHotspotId = null;
          simState.obsNote = isChecklist
            ? "已清空已處理項目，請重新點擊圖片中的部位或器材進行處置。"
            : "已清空作業順序，請重新點擊畫面中的實體器材依序處置。";
          simState.obsKind = "neutral";
          playSfx("hover");
          render();
        });
      }

      // 送出（0 項時中性二次確認防誤觸，絕不劇透應做幾項）
      const submitBtn = stageEl.querySelector("#btn-seq-submit");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          const curSteps = Array.isArray(simState.steps) ? simState.steps : [];
          if (curSteps.length === 0 && !opts.isInstructor && !simState.confirmZero) {
            simState.confirmZero = true;
            simState.obsNote = "目前尚未記錄任何操作步驟；若確定直接結束本項作業，請再點一次上方確認鍵。";
            simState.obsKind = "neutral";
            playSfx("hover");
            render();
            return;
          }
          simState.confirmZero = false;
          playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              steps: curSteps.slice(),
              stepKeys: curSteps.map((s) => s.stepKey)
            });
          }
        });
      }

      if (scrollToCard) {
        const cardEl = choicesEl.querySelector("#seq-action-card");
        if (cardEl && typeof cardEl.scrollIntoView === "function") {
          cardEl.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
        }
      }
    }

    registerCleanup(() => {});
    render();
  }

  /**
   * 建構四色頁籤＋正反 8 步驟《分隊隨身藥物使用手冊》共用內頁 HTML
   * （供實戰核對台 renderDrugManualSim 與課後常駐查閱彈窗 renderDrugManualBrowser 共用）
   */
  function buildDrugBookHtml(bookState, opts) {
    const data = window.DRUG_MANUAL_DATA;
    if (!data) return "<p>藥物手冊資料庫未載入。</p>";
    const tabs = data.tabs || [];
    const activeTab = tabs.find((t) => t.id === bookState.tabId) || tabs[0];
    const tabDrugs = data.getDrugsByTab(activeTab.id);
    let activeDrug = tabDrugs.find((d) => d.id === bookState.drugId);
    if (!activeDrug && tabDrugs.length) {
      activeDrug = tabDrugs[0];
      bookState.drugId = activeDrug.id;
    }
    if (!activeDrug) return "";

    const flippedSet = new Set(bookState.flippedDrugIds || []);
    const isBack = bookState.side === "back";
    const tabColor = activeTab.color || "#b73832";
    const showHints = Boolean(opts && opts.showHints);
    const hintDrugId = opts && opts.hintDrugId;

    const tabsHtml = tabs
      .map(
        (t) => `
        <button type="button"
          class="dm-color-tab ${t.id === activeTab.id ? "is-active" : ""}"
          data-dm-tab="${escHtml(t.id)}"
          style="--tab-color:${escHtml(t.color)};">
          ${escHtml(t.label)}
        </button>`
      )
      .join("");

    const pillsHtml = tabDrugs
      .map((d) => {
        const isAct = d.id === activeDrug.id;
        const isFlipped = flippedSet.has(d.id);
        const hintMark = showHints && hintDrugId && d.id === hintDrugId ? " ★" : "";
        const baseEn = String(d.name || "").split("（")[0];
        const pillText = d.shortZh ? `${d.num}-${baseEn} ${d.shortZh}` : `${d.num}-${d.name}`;
        return `
          <button type="button"
            class="dm-drug-pill ${isAct ? "is-active" : ""} ${isFlipped ? "is-flipped" : ""}"
            data-dm-drug="${escHtml(d.id)}"
            style="--tab-color:${escHtml(tabColor)};">
            ${escHtml(pillText)}${hintMark}
          </button>`;
      })
      .join("");

    const roles = activeDrug.roles || {};
    const lampsHtml = `
      <div class="dm-role-lamps" aria-label="可用身分權限燈號">
        <span class="dm-lamp ${roles.t2 ? "is-on" : ""}" title="中級救護技術員">T2</span>
        <span class="dm-lamp ${roles.tp ? "is-on" : ""}" title="高級救護技術員">TP</span>
        <span class="dm-lamp ${roles.tps ? "is-on" : ""}" title="進階高級救護技術員">TPS</span>
      </div>
    `;

    let bodyHtml = "";
    if (!isBack) {
      const contraItems = (activeDrug.contraindications || [])
        .map((c) => `<li>${escHtml(c)}</li>`)
        .join("");
      bodyHtml = `
        <div class="dm-front-mid">
          <div class="dm-svg-box">${data.getContainerSvg(activeDrug.containerKind)}</div>
          <div class="dm-meta-col">
            <div><span class="dm-step-tag">2 外觀</span>${escHtml(activeDrug.appearance)}</div>
            <div><span class="dm-step-tag">規格</span>${escHtml(activeDrug.strength)}</div>
            <div><span class="dm-step-tag">目的</span>${escHtml(activeDrug.purpose)}</div>
          </div>
        </div>
        <div class="dm-contra-box">
          <div class="dm-contra-title"><span class="dm-step-tag">3 禁忌症</span>遇下列情況不得給藥（務必詢問病患與家屬）</div>
          <ul class="dm-list">${contraItems}</ul>
        </div>
        <div class="dm-role-note"><span class="dm-step-tag">1 權責</span>${escHtml(activeDrug.roleNote || "")}</div>
      `;
    } else {
      const precItems = (activeDrug.precautions || [])
        .map((p) => `<li>${escHtml(p)}</li>`)
        .join("");
      bodyHtml = `
        <div class="dm-back-grid">
          <div class="dm-back-sec">
            <span class="dm-step-tag">5 使用時機</span>${escHtml(activeDrug.timing)}
          </div>
          <div class="dm-back-sec">
            <span class="dm-step-tag">6 再確認禁忌</span>${escHtml(activeDrug.recheckContra)}
          </div>
          <div class="dm-back-sec is-dosage">
            <span class="dm-step-tag">7 給藥方式</span><strong>${escHtml(activeDrug.dosage)}</strong>
          </div>
          <div class="dm-back-sec">
            <span class="dm-step-tag">8 注意事項</span>
            <ul class="dm-list">${precItems}</ul>
          </div>
        </div>
      `;
    }

    const flipBtnText = isBack
      ? "↺ 翻回正面（步驟 1–4 外觀與禁忌）"
      : "4 確認無禁忌・翻至背面（步驟 5–8 劑量與注意）↻";
    const nudgeFlipCls = !isBack && opts && opts.nudgeFlip ? " is-nudge-flip" : "";

    return `
      <div class="dm-color-tabs" role="tablist" aria-label="藥物分類頁籤">${tabsHtml}</div>
      <div class="dm-drug-strip" role="tablist" aria-label="本分類藥品清單">${pillsHtml}</div>
      <div class="dm-card ${isBack ? "is-back" : "is-front"}" style="--tab-color:${escHtml(tabColor)};" data-drug-id="${escHtml(activeDrug.id)}" data-side="${isBack ? "back" : "front"}">
        <div class="dm-card-head">
          <div class="dm-drug-heading">
            <span class="dm-drug-name">${escHtml(activeDrug.num)}-${escHtml(activeDrug.name)}</span>
            <span class="dm-drug-sub"><span>${escHtml(activeDrug.zhName)}</span><span class="dm-side-pill">${isBack ? "背面｜步驟 5–8 核對給藥" : "正面｜步驟 1–4 確認藥物"}</span></span>
          </div>
          ${lampsHtml}
        </div>
        ${bodyHtml}
        <div class="dm-card-foot">
          <span class="dm-disclaimer">${escHtml(data.disclaimer)}</span>
          <button type="button" class="dm-flip-btn ${isBack ? "is-back-state" : ""}${nudgeFlipCls}" id="btn-dm-flip" style="--tab-color:${escHtml(tabColor)};">
            ${escHtml(flipBtnText)}
          </button>
        </div>
      </div>
    `;
  }

  /**
   * 實機《分隊隨身藥物使用手冊》雙重核對台（renderDrugManualSim）
   * - 左側現場實景全物件可點觀察（零 `?`、零紅綠破題）＋ 右側全 18 藥四色正反 8 步驟翻頁手冊
   * - 支援卷七（攔截錯藥並改建議正確藥物且須實際翻背面 5–8 步）與卷八（藍・創傷頁籤攔停禁忌止痛針）
   */
  function renderDrugManualSim(stageEl, choicesEl, opts) {
    clearTimers();
    if (!stageEl || !choicesEl || !opts || !opts.config || !window.DRUG_MANUAL_DATA) return;

    const cfg = opts.config;
    const data = window.DRUG_MANUAL_DATA;
    const roleTier = opts.roleTier || "emt";
    const simState = opts.simState || {
      tabId: cfg.initialTabId || "green",
      drugId: cfg.initialDrugId || "green_3_salbutamol",
      side: "front",
      mobPane: "scene",
      inspectedIds: [],
      flippedDrugIds: [],
      lastClueId: null,
      obsNote: "",
      obsKind: "neutral",
      confirmApprove: false,
      confirmUnflipped: false,
      confirmHoldUnflipped: false,
      guideNote: "",
      guideKind: "info",
      wrongSwapAttempts: 0
    };

    if (!Array.isArray(simState.inspectedIds)) simState.inspectedIds = [];
    if (!Array.isArray(simState.flippedDrugIds)) simState.flippedDrugIds = [];
    if (typeof simState.wrongSwapAttempts !== "number") simState.wrongSwapAttempts = 0;

    const hotspots = Array.isArray(cfg.hotspots) ? cfg.hotspots : [];
    const proposedDrugId = cfg.proposedDrugId || cfg.initialDrugId || "";

    function pickRoleText(obj, field, fallback) {
      if (!obj) return fallback || "";
      const byRole = obj[field + "ByRole"];
      if (byRole && byRole[roleTier]) return byRole[roleTier];
      return obj[field] || fallback || "";
    }

    function clearPendingConfirms() {
      simState.confirmApprove = false;
      simState.confirmUnflipped = false;
      simState.confirmHoldUnflipped = false;
    }

    function render() {
      const curDrug = data.getDrugById(simState.drugId) || data.drugs[0];
      const curFlipped = simState.flippedDrugIds.includes(curDrug.id);
      const isOnProposed = Boolean(proposedDrugId && curDrug.id === proposedDrugId);
      const checkedSet = new Set(simState.inspectedIds);
      const curTabObj = (data.tabs || []).find((t) => t.id === (curDrug.tab || simState.tabId));
      const curTabShort = curTabObj ? curTabObj.label.charAt(0) : "";
      const curShortName = curDrug.shortZh ? `${curTabShort}${curDrug.num}-${curDrug.shortZh}` : `${curDrug.num}-${curDrug.name}`;
      const curDisplayName = curDrug.shortZh
        ? `${curTabShort}${curDrug.num}-${curDrug.name.split("（")[0]}（${curDrug.shortZh}）`
        : `${curDrug.num}-${curDrug.name}（${curDrug.zhName}）`;

      const hitsHtml = hotspots
        .map((hs) => {
          const isChecked = checkedSet.has(hs.id);
          const isLast = simState.lastClueId === hs.id;
          const hintCls = opts.showHints && hs.isKeyClue && !isChecked ? " is-inst-hint" : "";
          const badge = isChecked
            ? `<span class="dm-hit-badge" aria-hidden="true">${escHtml(hs.doneTag || "已查")}</span>`
            : `<span class="dm-hover-tip" aria-hidden="true">${escHtml(hs.shortTitle || hs.title)}</span>`;
          return `
            <button type="button"
              class="dm-scene-hit ${isChecked ? "is-checked" : ""} ${isLast ? "is-last" : ""}${hintCls}"
              data-dm-clue="${escHtml(hs.id)}"
              style="left:${hs.x}%; top:${hs.y}%; width:${hs.w}%; height:${hs.h}%;"
              title="${escHtml(hs.title)}"
              aria-label="${escHtml(hs.title)}">
              ${badge}
            </button>
          `;
        })
        .join("");

      const obsText =
        simState.obsNote ||
        pickRoleText(
          cfg,
          "defaultNote",
          "先點擊畫面中的病人表徵、監視器、藥袋與器材觀察完整徵象，再翻閱右側藥物手冊核對禁忌與劑量。"
        );

      const bookHtml = buildDrugBookHtml(simState, {
        showHints: opts.showHints,
        hintDrugId: cfg.recommendedDrugId,
        nudgeFlip: Boolean((simState.confirmUnflipped || simState.confirmHoldUnflipped) && !curFlipped)
      });

      const titleBar = opts.showHints
        ? `${cfg.bannerTitle || "藥物手冊雙重核對台"}（教官提示：已翻背面 ${simState.flippedDrugIds.length} 藥・已察 ${simState.inspectedIds.length} 線索）`
        : `${cfg.bannerTitle || "藥物手冊雙重核對台"}`;

      const step1Done = simState.inspectedIds.length >= 1;
      const step2Done = cfg.hideSwapBtn ? true : !isOnProposed;
      const step3Done = curFlipped;
      const step1Text = cfg.hideSwapBtn
        ? `① 點左圖查徵象與紀錄（${simState.inspectedIds.length}）`
        : `① 點左圖查徵象與藥袋（${simState.inspectedIds.length}）`;
      const step2Text = cfg.hideSwapBtn
        ? `② 看右冊【${curShortName}】禁忌`
        : isOnProposed
        ? `② 翻右冊核對／切換對症藥`
        : `② 已切換：${curShortName}`;
      const step3Text = step3Done
        ? `③ 背面 5–8 步已翻 ✓`
        : `③ 點右下角翻看背面 5–8 步`;

      const dmHowTo =
        pickRoleText(cfg, "howToLine", "") ||
        (cfg.hideSwapBtn
          ? "操作方式：先點左側圖片查病人徵象與點檢板 → 右側看完正反兩面禁忌 → 點最下方決定放行或喊停"
          : "操作方式：先點左側圖片查徵象與藥袋 → 右側點色籤切換藥品並點右下翻背面 → 點最下方喊停換藥");

      stageEl.innerHTML = `
        <div class="dm-sim-wrap">
          <div class="dm-top-bar">
            <span class="dm-top-title">${escHtml(titleBar)}</span>
            ${cfg.proposedLabel ? `<span class="dm-current-proposed">目前準備：${escHtml(cfg.proposedLabel)}</span>` : ""}
          </div>
          <div class="dm-howto-line">${escHtml(dmHowTo)}</div>
          <div class="dm-step-strip" aria-label="核對操作進度">
            <span class="dm-step-pill ${step1Done ? "is-done" : ""}">${escHtml(step1Text)}</span>
            <span class="dm-step-pill ${step2Done ? "is-done" : ""}">${escHtml(step2Text)}</span>
            <span class="dm-step-pill ${step3Done ? "is-done" : ""}">${escHtml(step3Text)}</span>
          </div>
          <div class="dm-mobile-tabs" role="tablist" aria-label="手機核對視角切換">
            <button type="button" class="dm-mob-tab-btn ${simState.mobPane === "scene" ? "is-active" : ""}" data-dm-mob="scene">
              現場實景（${simState.inspectedIds.length}）
            </button>
            <button type="button" class="dm-mob-tab-btn ${simState.mobPane === "book" ? "is-active" : ""}" data-dm-mob="book">
              手冊：${escHtml(curShortName)}
            </button>
          </div>
          <div class="dm-grid" data-mob-pane="${escHtml(simState.mobPane || "scene")}">
            <div class="dm-scene-pane">
              <div class="dm-photo-frame" id="dm-photo-frame">
                <img class="photo-sim-img" src="${escHtml(opts.sceneSrc)}" alt="${escHtml(cfg.sceneAlt || "現場給藥核對實景")}" draggable="false" />
                <div class="dm-hit-layer">${hitsHtml}</div>
              </div>
              <div class="dm-obs-box ${simState.obsKind === "clue" ? "is-clue" : ""}" id="dm-obs-box">
                ${escHtml(obsText)}
              </div>
            </div>
            <div class="dm-book-pane" id="dm-book-pane">
              ${bookHtml}
            </div>
          </div>
        </div>
      `;

      // 下方核定行動條（消除「喊停原藥卻改建議原藥」矛盾；未翻背面採中性二次確認）
      const approveLabel = simState.confirmApprove
        ? `再次確認：確定不喊停，直接放行「${cfg.proposedLabel || "原準備藥物"}」？→`
        : pickRoleText(cfg, "approveBtnLabel", `核對沒問題，放行「${cfg.proposedLabel || "目前藥物"}」→`);

      let interveneLabel = "";
      let interveneExtraCls = "";
      if (isOnProposed) {
        interveneLabel = pickRoleText(
          cfg,
          "needSwitchBtnLabel",
          "已發現原藥禁忌！請先於上方藥物手冊切換要改建議的藥物 →"
        );
        interveneExtraCls = " is-guide-mode";
      } else if (simState.confirmUnflipped && !curFlipped) {
        interveneLabel = `目前僅看正面（步驟 1–4），確定不翻背面就直接建議「${curDisplayName}」？→`;
        interveneExtraCls = " is-confirm-warn";
      } else {
        interveneLabel = pickRoleText(
          cfg,
          "interveneBtnLabel",
          `喊停原藥！依手冊改建議「${curDisplayName}」→`
        ).replace(/\{\{drugName\}\}/g, curDisplayName);
      }

      const defaultStatus = cfg.allowHoldOnly
        ? `目前手冊停留於【${curDisplayName}】${curFlipped ? "（已完成背面 5–8 步核對）" : "（目前在正面 1–4 步）"}。核對完即可決定放行或喊停。`
        : isOnProposed
        ? `目前手冊仍停在老顧原準備的【${curDisplayName}】。若察覺此藥不適合，請先在上方四色頁籤切換到正確替代藥並翻背面 5–8 步核對。`
        : curFlipped
        ? `已切換至【${curDisplayName}】並完成背面步驟 5–8 核對，可直接按下右側按鈕向老顧提出換藥建議。`
        : `已切換至【${curDisplayName}】（目前在正面步驟 1–4）；建議先點手冊右下角「翻至背面」核對劑量與效期再送出。`;

      const guideBannerHtml = simState.guideNote
        ? `<div class="dm-guide-banner ${simState.guideKind === "warn" ? "is-warn" : "is-info"}" id="dm-guide-banner">${escHtml(simState.guideNote)}</div>`
        : "";

      choicesEl.innerHTML = `
        <div class="dm-decision-bar">
          ${guideBannerHtml}
          <div class="dm-decision-status" id="dm-decision-status">${escHtml(defaultStatus)}</div>
          <div class="dm-decision-btns">
            <button type="button" class="dm-act-btn is-approve" id="btn-dm-approve">${escHtml(approveLabel)}</button>
            ${
              cfg.allowHoldOnly
                ? `<button type="button" class="dm-act-btn is-hold-only${simState.confirmHoldUnflipped ? " is-confirm-warn" : ""}" id="btn-dm-hold-only">${escHtml(
                    simState.confirmHoldUnflipped
                      ? "目前尚未翻看背面（步驟 5–8），再點一次仍直接喊停 →"
                      : pickRoleText(cfg, "holdOnlyBtnLabel", "依手冊禁忌喊停本次給藥（不施打）→")
                  )}</button>`
                : ""
            }
            ${
              cfg.hideSwapBtn
                ? ""
                : `<button type="button" class="dm-act-btn is-intervene${interveneExtraCls}" id="btn-dm-intervene">${escHtml(interveneLabel)}</button>`
            }
          </div>
        </div>
      `;

      // 手機雙頁籤切換
      stageEl.querySelectorAll("[data-dm-mob]").forEach((btn) => {
        btn.addEventListener("click", () => {
          simState.mobPane = btn.dataset.dmMob;
          clearPendingConfirms();
          playSfx("hover");
          render();
        });
      });

      // 現場實景物件觀察
      stageEl.querySelectorAll("[data-dm-clue]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cid = btn.dataset.dmClue;
          const hs = hotspots.find((h) => h.id === cid);
          if (!hs) return;
          clearPendingConfirms();
          simState.lastClueId = cid;
          if (!simState.inspectedIds.includes(cid)) {
            simState.inspectedIds.push(cid);
          }
          simState.obsNote = `${hs.title}：${pickRoleText(hs, "note", hs.note || "")}`;
          simState.obsKind = hs.isKeyClue ? "clue" : "neutral";
          playSfx(hs.isKeyClue ? "select" : "hover");
          // 點擊畫面中的藥物手冊本體時，手機端自動切去手冊分頁
          if (hs.opensBookOnMobile) {
            simState.mobPane = "book";
          }
          render();
        });
      });

      const photoFrame = stageEl.querySelector("#dm-photo-frame");
      if (photoFrame) {
        photoFrame.addEventListener("click", () => {
          clearPendingConfirms();
          simState.obsNote = cfg.missNote || "此處沒有異常線索，試著查看長輩面容呼吸、監視器讀數、下肢、藥袋或急救包上的器材。";
          simState.obsKind = "neutral";
          playSfx("hover");
          render();
        });
      }

      // 四色頁籤切換
      stageEl.querySelectorAll("[data-dm-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextTab = btn.dataset.dmTab;
          if (simState.tabId === nextTab) return;
          simState.tabId = nextTab;
          const list = data.getDrugsByTab(nextTab);
          simState.drugId = list.length ? list[0].id : simState.drugId;
          simState.side = "front";
          clearPendingConfirms();
          simState.guideNote = "";
          playSfx("hover");
          render();
        });
      });

      // 同頁籤藥品膠囊切換
      stageEl.querySelectorAll("[data-dm-drug]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const nextId = btn.dataset.dmDrug;
          if (simState.drugId === nextId) return;
          simState.drugId = nextId;
          simState.side = "front";
          clearPendingConfirms();
          simState.guideNote = "";
          playSfx("select");
          render();
        });
      });

      // 步驟 4：正反翻頁（記錄已翻閱背面 5–8 步）
      const flipBtn = stageEl.querySelector("#btn-dm-flip");
      if (flipBtn) {
        flipBtn.addEventListener("click", () => {
          clearPendingConfirms();
          if (simState.side === "front") {
            simState.side = "back";
            if (!simState.flippedDrugIds.includes(curDrug.id)) {
              simState.flippedDrugIds.push(curDrug.id);
            }
            simState.guideNote = "";
          } else {
            simState.side = "front";
          }
          playSfx("select");
          render();
        });
      }

      // 行動 1：放行現行藥物（採中性二次確認防誤觸，不劇透對錯）
      const approveBtn = choicesEl.querySelector("#btn-dm-approve");
      if (approveBtn) {
        approveBtn.addEventListener("click", () => {
          if (!simState.confirmApprove && !opts.isInstructor) {
            simState.confirmApprove = true;
            simState.confirmUnflipped = false;
            playSfx("hover");
            render();
            return;
          }
          clearPendingConfirms();
          playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              decision: "approve_proposed",
              selectedDrugId: curDrug.id,
              flippedBack: curFlipped,
              flippedDrugIds: simState.flippedDrugIds.slice(),
              inspectedIds: simState.inspectedIds.slice(),
              wrongSwapAttempts: simState.wrongSwapAttempts
            });
          }
        });
      }

      // 行動 2（選用）：單純依禁忌喊停不施打（卷八藍籤用；若設 requireBackFlipForHold 且未翻背，給一次中性二次確認防誤觸）
      const holdOnlyBtn = choicesEl.querySelector("#btn-dm-hold-only");
      if (holdOnlyBtn) {
        holdOnlyBtn.addEventListener("click", () => {
          const targetDrugId = cfg.proposedDrugId || curDrug.id;
          const targetFlipped = simState.flippedDrugIds.includes(targetDrugId);
          if (cfg.requireBackFlipForHold && !targetFlipped && !opts.isInstructor && !simState.confirmHoldUnflipped) {
            simState.confirmApprove = false;
            simState.confirmUnflipped = false;
            simState.confirmHoldUnflipped = true;
            simState.mobPane = "book";
            simState.guideKind = "warn";
            simState.guideNote =
              "提醒：你目前只看過正面（步驟 1–4），尚未點擊手冊右下角「翻至背面」核對使用時機與注意事項（步驟 5–8）。建議先翻背面完整核對，或再按一次送出鍵直接喊停。";
            playSfx("hover");
            render();
            return;
          }
          clearPendingConfirms();
          playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              decision: "hold_only",
              selectedDrugId: curDrug.id,
              flippedBack: curFlipped,
              flippedDrugIds: simState.flippedDrugIds.slice(),
              inspectedIds: simState.inspectedIds.slice(),
              wrongSwapAttempts: simState.wrongSwapAttempts
            });
          }
        });
      }

      // 行動 3：喊停原藥並建議改用目前手冊停留之藥物
      const interveneBtn = choicesEl.querySelector("#btn-dm-intervene");
      if (interveneBtn) {
        interveneBtn.addEventListener("click", () => {
          // 防呆 1：手冊還停在原準備藥時，絕不當場判 BE，改明確引導先於上方切換替代藥物
          if (isOnProposed) {
            clearPendingConfirms();
            simState.mobPane = "book";
            simState.guideKind = "info";
            simState.guideNote = pickRoleText(
              cfg,
              "needSwitchGuide",
              "你已察覺原本準備的藥物有禁忌！請先點選上方【紅／藍／黑／綠】四色頁籤找出對應本案病況的正確藥物，並點卡片右下角「翻至背面」核對步驟 5–8，再按下喊停換藥。"
            );
            playSfx("hover");
            render();
            return;
          }

          // 防呆 2（選項一）：若選定替代藥明顯不對症或具禁忌，當場由老顧提醒臨床原因並留在現場重翻（記一次誤判）
          if (typeof cfg.checkWrongSwap === "function") {
            const wrongReason = cfg.checkWrongSwap(
              {
                selectedDrugId: curDrug.id,
                flippedBack: curFlipped,
                inspectedIds: simState.inspectedIds.slice()
              },
              roleTier
            );
            if (wrongReason) {
              clearPendingConfirms();
              simState.wrongSwapAttempts += 1;
              simState.mobPane = "book";
              simState.guideKind = "warn";
              simState.guideNote = wrongReason;
              playSfx("warn");
              render();
              return;
            }
          }

          // 防呆 3：選定替代藥但尚未翻至背面（步驟 5–8）時，採中性二次確認防誤觸，再按一次才依規則評量（保留 BE-2）
          if (!curFlipped && !simState.confirmUnflipped) {
            simState.confirmApprove = false;
            simState.confirmUnflipped = true;
            simState.mobPane = "book";
            simState.guideKind = "warn";
            simState.guideNote =
              "提醒：你目前只看了正面（步驟 1–4），尚未點擊卡片右下角「翻至背面」核對劑量、上限與效期（步驟 5–8）。建議先翻背面核對，或再按一次送出鍵略過背面直接建議。";
            playSfx("hover");
            render();
            return;
          }

          clearPendingConfirms();
          playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              decision: "swap_drug",
              selectedDrugId: curDrug.id,
              flippedBack: curFlipped,
              flippedDrugIds: simState.flippedDrugIds.slice(),
              inspectedIds: simState.inspectedIds.slice(),
              wrongSwapAttempts: simState.wrongSwapAttempts
            });
          }
        });
      }
    }

    registerCleanup(() => {});
    render();
  }

  /**
   * 課後常駐《分隊隨身藥物使用手冊》唯讀查閱器（通關卷七或教官模式下開放）
   */
  function renderDrugManualBrowser(containerEl, initialTabId, initialDrugId) {
    if (!containerEl || !window.DRUG_MANUAL_DATA) return;
    const data = window.DRUG_MANUAL_DATA;
    const bState = {
      tabId: initialTabId || "red",
      drugId: initialDrugId || "red_4_ntg",
      side: "front",
      flippedDrugIds: []
    };

    function renderBook() {
      containerEl.innerHTML = `<div class="dm-book-pane">${buildDrugBookHtml(bState, { showHints: false })}</div>`;
      containerEl.querySelectorAll("[data-dm-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          bState.tabId = btn.dataset.dmTab;
          const list = data.getDrugsByTab(bState.tabId);
          bState.drugId = list.length ? list[0].id : bState.drugId;
          bState.side = "front";
          playSfx("hover");
          renderBook();
        });
      });
      containerEl.querySelectorAll("[data-dm-drug]").forEach((btn) => {
        btn.addEventListener("click", () => {
          bState.drugId = btn.dataset.dmDrug;
          bState.side = "front";
          playSfx("select");
          renderBook();
        });
      });
      const flipBtn = containerEl.querySelector("#btn-dm-flip");
      if (flipBtn) {
        flipBtn.addEventListener("click", () => {
          if (bState.side === "front") {
            bState.side = "back";
            if (!bState.flippedDrugIds.includes(bState.drugId)) {
              bState.flippedDrugIds.push(bState.drugId);
            }
          } else {
            bState.side = "front";
          }
          playSfx("select");
          renderBook();
        });
      }
    }

    renderBook();
  }

  /**
   * 電子救護紀錄表公文書防呆審核台（renderFormAuditSim｜卷九專用）
   * - 零劇透鐵律：隱藏待查疑點總數分母，所有欄位（正常與待補正）皆可點擊檢視並回傳寫實內容；
   *   決策按鈕每局 Fisher-Yates 隨機洗牌；高風險竄改原簽章欄動作具中性二次確認防誤觸。
   */
  function renderFormAuditSim(stageEl, choicesEl, opts) {
    clearTimers();
    if (!stageEl || !choicesEl || !opts || !opts.config) return;

    const cfg = opts.config;
    const roleTier = opts.roleTier || "emt";
    const simState = opts.simState || {
      inspectedIds: [],
      activeFieldId: null,
      obsNote: "",
      obsKind: "neutral",
      pendingConfirmId: null,
      _decisionOrder: null
    };
    if (!Array.isArray(simState.inspectedIds)) simState.inspectedIds = [];

    const fields = Array.isArray(cfg.fields) ? cfg.fields : [];
    const rawDecisions =
      (cfg.decisionsByRole && cfg.decisionsByRole[roleTier]) || cfg.decisions || [];
    const SVG_CHECK = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const SVG_LOCK = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;

    function pickRoleText(obj, field, fallback) {
      if (!obj) return fallback || "";
      const byRole = obj[field + "ByRole"];
      if (byRole && byRole[roleTier]) return byRole[roleTier];
      return obj[field] || fallback || "";
    }

    function getOrderedDecisions() {
      if (rawDecisions.length <= 1) return rawDecisions.slice();
      if (!Array.isArray(simState._decisionOrder) || simState._decisionOrder.length !== rawDecisions.length) {
        const idxs = rawDecisions.map((_, i) => i);
        for (let i = idxs.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = idxs[i];
          idxs[i] = idxs[j];
          idxs[j] = tmp;
        }
        simState._decisionOrder = idxs;
      }
      return simState._decisionOrder.map((i) => rawDecisions[i]).filter(Boolean);
    }

    function render(scrollObs) {
      const checkedSet = new Set(simState.inspectedIds);
      const keyFields = fields.filter((f) => f.isKeyIssue);
      const keyChecked = keyFields.filter((f) => checkedSet.has(f.id)).length;

      const titleBar = opts.showHints
        ? `${cfg.bannerTitle || "電子救護紀錄表公文書審核台"}（教官提示：關鍵疑點 ${keyChecked}/${keyFields.length}）`
        : `${cfg.bannerTitle || "電子救護紀錄表公文書審核台"}（已檢視 ${simState.inspectedIds.length} 欄）`;

      const howToText =
        pickRoleText(cfg, "howToLine", "") ||
        "操作方式：逐欄點開檢視昨晚已簽章的電子紀錄內容（不限順序）→ 確認問題後，於下方選擇合法處理方式";

      const fieldsHtml = fields
        .map((f) => {
          const isChecked = checkedSet.has(f.id);
          const isActive = simState.activeFieldId === f.id;
          const hintMark = opts.showHints && f.isKeyIssue && !isChecked ? " ★" : "";
          const badge = isChecked
            ? `<span class="fa-field-badge is-checked">${SVG_CHECK}已檢視</span>`
            : `<span class="fa-field-badge">點擊查核</span>`;
          return `
            <button type="button"
              class="fa-field-card ${isActive ? "is-active" : ""} ${isChecked ? "is-checked" : ""}${opts.showHints && f.isKeyIssue ? " is-inst-hint" : ""}"
              data-fa-field="${escHtml(f.id)}">
              <div class="fa-field-head">
                <span class="fa-field-title">${escHtml(f.label)}${hintMark}</span>
                ${badge}
              </div>
              <div class="fa-field-val">${escHtml(f.value)}</div>
            </button>
          `;
        })
        .join("");

      const obsText =
        simState.obsNote ||
        pickRoleText(
          cfg,
          "defaultNote",
          "請逐欄點擊平板上的電子救護紀錄欄位核對內容，再從下方決定正確的法定處理程序。"
        );

      const bgStyle = opts.sceneSrc ? `style="--fa-bg:url('${escHtml(opts.sceneSrc)}');"` : "";

      stageEl.innerHTML = `
        <div class="fa-sim-wrap" ${bgStyle}>
          <div class="fa-top-bar">
            <span class="fa-top-title">${escHtml(titleBar)}</span>
            <span class="fa-lock-pill">${SVG_LOCK}${escHtml(cfg.docStatusLabel || "院端醫護已簽章鎖定・法定公文書")}</span>
          </div>
          <div class="fa-howto-line">${escHtml(howToText)}</div>
          <div class="fa-tablet-shell">
            <div class="fa-doc-meta">
              <span>${escHtml(cfg.docNoLabel || "表單編號：ePCR-0921-2115")}</span>
              <span>${escHtml(cfg.docSignerLabel || "急診接手簽章：值班檢傷護理師・21:58 已鎖定")}</span>
            </div>
            <div class="fa-fields-grid">${fieldsHtml}</div>
            <div class="fa-obs-box is-${escHtml(simState.obsKind || "neutral")}" id="fa-obs-box">
              ${escHtml(obsText)}
            </div>
          </div>
        </div>
      `;

      const orderedDecisions = getOrderedDecisions();
      const decHtml = orderedDecisions
        .map((dec, idx) => {
          const isPending = simState.pendingConfirmId === dec.id;
          const labelText = isPending
            ? dec.confirmText || `再次確認：確定執行「${dec.label}」？→`
            : pickRoleText(dec, "label", dec.label);
          const hintHtml =
            opts.showHints && dec.instructorHint
              ? `<div class="choice-hint">[教官提詞] ${escHtml(dec.instructorHint)}</div>`
              : "";
          return `
            <button type="button"
              class="choice-btn fa-decision-btn${isPending ? " is-confirm-warn" : ""}"
              data-fa-decision="${escHtml(dec.id)}">
              <span class="choice-num">${idx + 1}</span>
              <div class="choice-main">
                <span>${escHtml(labelText)}</span>
              </div>
              ${hintHtml}
            </button>
          `;
        })
        .join("");

      choicesEl.innerHTML = `
        <div class="fa-decision-stack">
          <div class="fa-decision-head">${escHtml(cfg.decisionPrompt || "查核完紀錄內容後，選擇處置方式：")}</div>
          <div class="fa-decision-list">${decHtml}</div>
        </div>
      `;

      stageEl.querySelectorAll("[data-fa-field]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const fid = btn.dataset.faField;
          const f = fields.find((x) => x.id === fid);
          if (!f) return;
          simState.pendingConfirmId = null;
          simState.activeFieldId = f.id;
          if (!simState.inspectedIds.includes(f.id)) {
            simState.inspectedIds.push(f.id);
          }
          simState.obsNote = `${f.label}：${pickRoleText(f, "auditNote", f.auditNote || "")}`;
          simState.obsKind = f.isKeyIssue ? "clue" : "neutral";
          playSfx(f.isKeyIssue ? "select" : "hover");
          render(true);
        });
      });

      choicesEl.querySelectorAll("[data-fa-decision]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const did = btn.dataset.faDecision;
          const dec = rawDecisions.find((x) => x.id === did);
          if (!dec) return;
          if (dec.confirmGuard && !opts.isInstructor && simState.pendingConfirmId !== dec.id) {
            simState.pendingConfirmId = dec.id;
            simState.obsNote =
              dec.confirmObs ||
              "此電子救護紀錄表已經急診醫護簽章鎖定；若確定執行此操作，請再點一次該選項送出。";
            simState.obsKind = "neutral";
            playSfx("hover");
            render(false);
            return;
          }
          simState.pendingConfirmId = null;
          playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              decisionId: dec.id,
              decisionKey: dec.decisionKey || dec.id,
              inspectedIds: simState.inspectedIds.slice()
            });
          }
        });
      });

      if (scrollObs) {
        const obsEl = stageEl.querySelector("#fa-obs-box");
        if (obsEl && typeof obsEl.scrollIntoView === "function") {
          obsEl.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
        }
      }
    }

    registerCleanup(() => {});
    render(false);
  }

  /**
   * 台灣左駕副駕駛防禦駕駛協防實景台（renderDrivingHazardSim — 卷十幕一）
   * - 零劇透鐵律：畫面無 `?` 黃圈與紅綠破題色；所有車內外可見實體物件皆可點擊（懸浮物件名標籤）；
   *   學員模式隱藏應協防總數分母，全程開放送出鍵並依實際執行項目三級評量；致命失誤直接觸發 BE-1。
   */
  function renderDrivingHazardSim(stageEl, choicesEl, opts) {
    clearTimers();
    if (!stageEl || !choicesEl || !opts || !opts.config) return;

    const cfg = opts.config;
    const roleTier = opts.roleTier || "emt";
    const hotspots = Array.isArray(cfg.hotspots) ? cfg.hotspots : [];
    const reqKeys = Array.isArray(cfg.requiredStepKeys) ? cfg.requiredStepKeys : [];
    const simState = opts.simState || {
      steps: [],
      activeHotspotId: null,
      obsNote: "",
      obsKind: "neutral",
      confirmZero: false,
      _actionOrders: {}
    };
    if (!Array.isArray(simState.steps)) simState.steps = [];

    const SVG_CHECK = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    function pickRoleText(obj, field, fallback) {
      if (!obj) return fallback || "";
      const byRole = obj[field + "ByRole"];
      if (byRole && byRole[roleTier]) return byRole[roleTier];
      return obj[field] || fallback || "";
    }

    function getCompletedKeys() {
      return new Set(simState.steps.map((s) => s.stepKey));
    }

    function render(scrollToPanel) {
      const doneKeys = getCompletedKeys();
      const countText =
        opts.showHints && reqKeys.length > 0
          ? `（教官提示：關鍵項目 ${reqKeys.filter((k) => doneKeys.has(k)).length}/${reqKeys.length}）`
          : `（已協防 ${simState.steps.length} 項）`;

      const hsHtml = hotspots
        .map((hs) => {
          const rec = simState.steps.find((s) => s.hotspotId === hs.id);
          const isDone = Boolean(rec);
          const isActive = simState.activeHotspotId === hs.id;
          const hintCls = opts.showHints && hs.isKeyObject && !isDone ? " is-inst-hint" : "";
          const pillPosCls = hs.pillPos ? ` pill-${hs.pillPos}` : "";
          const badge = isDone
            ? `<span class="seq-done-pill${pillPosCls}" aria-hidden="true">${SVG_CHECK}${escHtml(rec.doneTag || hs.doneTag || "已協防")}</span>`
            : `<span class="seq-hover-tip${pillPosCls}" aria-hidden="true">${escHtml(hs.shortTitle || hs.title)}</span>`;
          return `
            <button type="button"
              class="seq-hit ${isDone ? "is-done" : ""} ${isActive ? "is-selected" : ""}${hintCls}${pillPosCls}"
              style="left:${hs.x}%;top:${hs.y}%;width:${hs.w}%;height:${hs.h}%;"
              data-drv-hotspot="${escHtml(hs.id)}"
              title="${escHtml(hs.title || hs.shortTitle)}"
              aria-label="${escHtml(hs.title || hs.shortTitle)}">
              ${badge}
            </button>
          `;
        })
        .join("");

      const defaultNote = pickRoleText(
        cfg,
        "defaultNote",
        "點擊前艙車內外各處（左右 A 柱盲點、中控平板無線電、反光夾板、駕駛與車窗）完成同車防禦協防。"
      );
      const howToText = pickRoleText(
        cfg,
        "howToLine",
        "操作方式：點擊畫面上各路況與器材（不限先後順序）→ 下方選副駕協防動作 → 完成後按右上送出"
      );

      stageEl.innerHTML = `
        <div class="seq-bench-wrap is-checklist-mode drv-bench">
          <div class="seq-bench-bar">
            <span class="seq-bench-title">${escHtml((cfg.bannerTitle || "副駕駛座同車責任制・防禦駕駛實景台") + countText)}</span>
            <button type="button" class="primary-btn seq-submit-btn ${simState.confirmZero ? "is-confirm-zero" : ""}" id="btn-drv-submit">
              ${escHtml(simState.confirmZero ? "尚未執行任何協防，確定直接通過路口？→" : cfg.submitBtnLabel || "完成路口協防 →")}
            </button>
          </div>
          <div class="seq-howto-line">${escHtml(howToText)}</div>

          <div class="photo-sim-frame seq-bench-frame" id="drv-scene-frame">
            <img class="photo-sim-img" src="${escHtml(opts.sceneSrc || "")}" alt="${escHtml(cfg.sceneAlt || "台灣左駕救護車副駕駛視角")}" draggable="false" />
            <div class="drv-hud-badge" aria-hidden="true">台灣左駕・副駕駛視角｜深夜市區紅燈路口</div>
            <div class="seq-hit-layer">${hsHtml}</div>
          </div>
        </div>
      `;

      const activeHs = hotspots.find((h) => h.id === simState.activeHotspotId) || null;
      const obsHtml = `<div class="seq-obs-box ${simState.obsKind === "warn" ? "is-warn" : simState.obsKind === "ok" ? "is-ok" : ""}" id="drv-obs-box">${escHtml(simState.obsNote || defaultNote)}</div>`;
      if (activeHs) {
        const actions = getOrderedActions(activeHs, simState);
        const pickedRec = simState.steps.find((s) => s.hotspotId === activeHs.id);
        if (!actions.length) {
          choicesEl.innerHTML = `
            ${obsHtml}
            <div class="seq-action-card">
              <div class="seq-action-head">
                <strong>${escHtml(activeHs.title)}</strong>
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-drv-close">收起</button>
              </div>
              <p class="seq-action-desc">${escHtml(pickRoleText(activeHs, "observeNote", activeHs.observeNote || ""))}</p>
            </div>
          `;
        } else {
          const actHtml = actions
            .map((act) => {
              const isPicked = Boolean(pickedRec && pickedRec.actionId === act.id);
              const hintHtml =
                opts.showHints && act.instructorHint
                  ? `<div class="choice-hint">${escHtml(act.instructorHint)}</div>`
                  : "";
              return `
                <button type="button" class="choice-btn seq-action-btn ${isPicked ? "is-picked" : ""}" data-drv-action="${escHtml(act.id)}">
                  <div class="choice-main">
                    <span class="choice-bullet" aria-hidden="true">${isPicked ? "✓" : "▸"}</span>
                    <span>${escHtml(act.label)}</span>
                  </div>
                  ${hintHtml}
                </button>
              `;
            })
            .join("");
          choicesEl.innerHTML = `
            ${obsHtml}
            <div class="seq-action-card">
              <div class="seq-action-head">
                <strong>${escHtml(activeHs.title)}</strong>
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-drv-close">收起</button>
              </div>
              <p class="seq-action-desc">${escHtml(pickRoleText(activeHs, "observeNote", activeHs.observeNote || ""))}</p>
              <div class="seq-action-list">${actHtml}</div>
            </div>
          `;
        }
      } else {
        const chipsHtml = simState.steps
          .map((s) => `<span class="seq-step-chip">${SVG_CHECK} ${escHtml(s.shortLabel || s.doneTag || s.stepKey)}</span>`)
          .join("");
        choicesEl.innerHTML = `
          ${obsHtml}
          <div class="seq-summary-bar">
            <div class="seq-steps-strip">
              ${chipsHtml || `<span class="seq-empty-tip">尚未點選車內外路況物件——直接點擊上方畫面即可檢視並協防。</span>`}
            </div>
            <div class="seq-summary-tools">
              <button type="button" class="ghost-btn seq-mini-btn" id="btn-drv-undo" ${simState.steps.length === 0 ? "disabled" : ""}>撤銷上項</button>
              <button type="button" class="ghost-btn seq-mini-btn" id="btn-drv-reset" ${simState.steps.length === 0 ? "disabled" : ""}>清空</button>
            </div>
          </div>
        `;
      }

      const sceneFrame = stageEl.querySelector("#drv-scene-frame");
      if (sceneFrame) {
        sceneFrame.addEventListener("click", (e) => {
          const hsBtn = e.target.closest("[data-drv-hotspot]");
          if (hsBtn) {
            e.stopPropagation();
            const hs = hotspots.find((x) => x.id === hsBtn.dataset.drvHotspot);
            if (!hs) return;
            simState.confirmZero = false;
            simState.activeHotspotId = hs.id;
            simState.obsKind = "neutral";
            simState.obsNote = pickRoleText(hs, "observeNote", hs.observeNote || `檢視「${hs.title}」。`);
            playSfx("hover");
            render(true);
            return;
          }
          simState.activeHotspotId = null;
          simState.obsKind = "neutral";
          simState.obsNote = cfg.missNote || "試著點擊左右 A 柱盲點、路口右側機車、中控無線電平板、前檔下方夾板或駕駛座方向。";
          render(false);
        });
      }

      const closeBtn = choicesEl.querySelector("#btn-drv-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", () => {
          simState.activeHotspotId = null;
          render(false);
        });
      }

      choicesEl.querySelectorAll("[data-drv-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!activeHs) return;
          const act = (activeHs.actions || []).find((a) => a.id === btn.dataset.drvAction);
          if (!act) return;
          simState.confirmZero = false;
          if (act.isFatal && act.fatalBeId) {
            playSfx("danger");
            simState.steps.push({
              hotspotId: activeHs.id,
              actionId: act.id,
              stepKey: act.stepKey || act.id,
              isFatal: true,
              fatalBeId: act.fatalBeId
            });
            if (typeof opts.onSubmit === "function") {
              opts.onSubmit({
                steps: simState.steps.slice(),
                stepKeys: simState.steps.map((s) => s.stepKey),
                fatalBeId: act.fatalBeId
              });
            }
            return;
          }
          simState.steps = simState.steps.filter((s) => s.hotspotId !== activeHs.id);
          simState.steps.push({
            hotspotId: activeHs.id,
            actionId: act.id,
            stepKey: act.stepKey || act.id,
            shortLabel: act.shortLabel || act.label,
            doneTag: act.doneTag || activeHs.doneTag || "已協防",
            isTrap: Boolean(act.isTrap),
            trapKey: act.trapKey || ""
          });
          simState.obsNote = act.feedback || "已執行協防動作。";
          simState.obsKind = act.isTrap ? "warn" : "ok";
          simState.activeHotspotId = null;
          playSfx(act.isTrap ? "warn" : "select");
          render(false);
        });
      });

      const undoBtn = choicesEl.querySelector("#btn-drv-undo");
      if (undoBtn) {
        undoBtn.addEventListener("click", () => {
          simState.steps.pop();
          simState.confirmZero = false;
          simState.obsKind = "neutral";
          simState.obsNote = "已撤銷上一項協防紀錄。";
          playSfx("hover");
          render(false);
        });
      }

      const resetBtn = choicesEl.querySelector("#btn-drv-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          simState.steps = [];
          simState.confirmZero = false;
          simState.obsKind = "neutral";
          simState.obsNote = defaultNote;
          playSfx("hover");
          render(false);
        });
      }

      const subBtn = stageEl.querySelector("#btn-drv-submit");
      if (subBtn) {
        subBtn.addEventListener("click", () => {
          if (simState.steps.length === 0 && !simState.confirmZero) {
            simState.confirmZero = true;
            simState.obsKind = "neutral";
            simState.obsNote = "你尚未在副駕駛座執行任何路況協防；若確定直接通過路口，請再點一次右上角按鈕。";
            playSfx("hover");
            render(false);
            return;
          }
          playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              steps: simState.steps.slice(),
              stepKeys: simState.steps.map((s) => s.stepKey)
            });
          }
        });
      }

      if (scrollToPanel) {
        const panel = choicesEl.querySelector(".seq-action-card");
        if (panel && typeof panel.scrollIntoView === "function") {
          panel.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
        }
      }
    }

    registerCleanup(() => {});
    render(false);
  }

  /**
   * 4-4-4-4 戰術呼吸陪伴與「心理的止血帶」REACT 引導台（renderBreathingCalmOverlay — 卷十幕三）
   * - 必做 1 完整輪 16 秒（吸 4 秒 → 閉 4 秒 → 吐 4 秒 → 閉 4 秒），完成後可選「再陪一輪」或「開始陪伴對話」
   * - 支援「精簡動畫模式」（關閉縮放動畫改以文字讀秒與靜態條呈現）
   * - 完成呼吸後銜接 2 步口語化 REACT 對話（先接住情緒不說教，再保密連結 EAP／1925 與邀請石頭學長）
   */
  function renderBreathingCalmOverlay(stageEl, choicesEl, opts) {
    clearTimers();
    if (!stageEl || !choicesEl || !opts || !opts.config) return;

    const cfg = opts.config;
    const roleTier = opts.roleTier || "emt";
    const simState = opts.simState || {
      phase: "ready", // "ready" | "breathing" | "calm_ready" | "react_step1" | "react_step2"
      completedRounds: 0,
      breathStepIdx: 0,
      breathSecLeft: 4,
      pickedStep1: null,
      pickedStep2: null,
      obsNote: "",
      _choiceOrders: {}
    };

    const BREATH_PHASES = [
      { key: "inhale", label: "慢慢吸氣", sub: "跟著老顧一起用鼻子深吸四秒", sec: 4 },
      { key: "hold1", label: "輕輕閉氣", sub: "讓緊繃的肩膀先停下來四秒", sec: 4 },
      { key: "exhale", label: "緩緩吐氣", sub: "把這兩晚的壓迫慢慢吐出來四秒", sec: 4 },
      { key: "hold2", label: "安靜停頓", sub: "手離冷水，感受地面與屋裡微光四秒", sec: 4 }
    ];

    let breathTimer = null;

    function stopBreathTimer() {
      if (breathTimer) {
        clearInterval(breathTimer);
        breathTimer = null;
      }
    }

    function pickRoleText(obj, field, fallback) {
      if (!obj) return fallback || "";
      const byRole = obj[field + "ByRole"];
      if (byRole && byRole[roleTier]) return byRole[roleTier];
      return obj[field] || fallback || "";
    }

    function getShuffledOptions(key, rawList) {
      const list = Array.isArray(rawList) ? rawList : [];
      if (list.length <= 1) return list.slice();
      if (!simState._choiceOrders) simState._choiceOrders = {};
      if (!Array.isArray(simState._choiceOrders[key])) {
        const idxs = list.map((_, i) => i);
        for (let i = idxs.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = idxs[i];
          idxs[i] = idxs[j];
          idxs[j] = tmp;
        }
        simState._choiceOrders[key] = idxs;
      }
      return simState._choiceOrders[key].map((i) => list[i]).filter(Boolean);
    }

    function startBreathingRound() {
      stopBreathTimer();
      simState.phase = "breathing";
      simState.breathStepIdx = 0;
      simState.breathSecLeft = BREATH_PHASES[0].sec;
      simState.obsNote = "你遞上溫水、關掉冰冷的水龍頭，放慢語速陪老顧跟著四秒節奏呼吸……";
      playSfx("hover");
      render();

      const tickMs = Number(cfg.tickMs) > 0 ? Number(cfg.tickMs) : 1000;
      breathTimer = setInterval(() => {
        if (simState.phase !== "breathing") {
          stopBreathTimer();
          return;
        }
        simState.breathSecLeft -= 1;
        if (simState.breathSecLeft <= 0) {
          simState.breathStepIdx += 1;
          if (simState.breathStepIdx >= BREATH_PHASES.length) {
            stopBreathTimer();
            simState.completedRounds += 1;
            simState.phase = "calm_ready";
            simState.obsNote =
              simState.completedRounds === 1
                ? "一輪四四四四呼吸走完，老顧緊攥著袖口的手慢慢鬆開，眼眶雖還泛紅，但呼吸終於穩了下來。"
                : `陪著老顧又完成第 ${simState.completedRounds} 輪呼吸，清洗區裡只剩平緩吐納與窗外漸亮的破曉天光。`;
            playSfx("select");
            render();
            return;
          }
          simState.breathSecLeft = BREATH_PHASES[simState.breathStepIdx].sec;
          playSfx("hover");
        }
        render();
      }, tickMs);
    }

    function render() {
      const reduced = Boolean(window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion());
      const curB = BREATH_PHASES[Math.min(simState.breathStepIdx || 0, BREATH_PHASES.length - 1)];
      const totalSecs = 16;
      const elapsed =
        simState.phase === "breathing"
          ? simState.breathStepIdx * 4 + (4 - simState.breathSecLeft)
          : simState.completedRounds > 0
          ? totalSecs
          : 0;
      const pct = Math.max(0, Math.min(100, Math.round((elapsed / totalSecs) * 100)));

      let ringClass = "is-idle";
      let ringMain = "4-4-4-4";
      let ringSub = "先降溫・陪老顧穩住呼吸";
      if (simState.phase === "breathing") {
        ringClass = `is-${curB.key}`;
        ringMain = `${curB.label}・${simState.breathSecLeft}`;
        ringSub = curB.sub;
      } else if (simState.phase === "calm_ready") {
        ringClass = "is-calm";
        ringMain = `已完成 ${simState.completedRounds} 輪`;
        ringSub = "老顧的呼吸漸穩，願意聽你開口了";
      } else if (simState.phase === "react_step1" || simState.phase === "react_step2") {
        ringClass = "is-calm";
        ringMain = simState.phase === "react_step1" ? "陪伴傾聽" : "連結資源";
        ringSub = simState.phase === "react_step1" ? "先接住情緒，不說教、不急著檢討" : "替兄弟綁上心理的止血帶";
      }

      const portraitSrc = opts.portraitSrc || "";
      stageEl.innerHTML = `
        <div class="bco-shell ${reduced ? "is-reduced" : ""}">
          <div class="bco-banner">
            <strong>${escHtml(cfg.bannerTitle || "破曉清洗區・心理急救與 4-4-4-4 戰術呼吸")}</strong>
            <span class="bco-round-pill">${
              simState.completedRounds > 0 ? `呼吸已完成 ${simState.completedRounds} 輪` : "4-4-4-4 呼吸引導"
            }</span>
          </div>

          <div class="bco-stage-frame" style="background-image:url('${escHtml(opts.sceneSrc || "")}');">
            <div class="bco-scrim"></div>
            ${
              portraitSrc
                ? `<img class="bco-senior-portrait" src="${escHtml(portraitSrc)}" alt="卸下防備的老顧" />`
                : ""
            }
            <div class="bco-ring-wrap">
              <div class="bco-ring ${ringClass}" aria-live="polite">
                <span class="bco-ring-main">${escHtml(ringMain)}</span>
                <span class="bco-ring-sub">${escHtml(ringSub)}</span>
              </div>
              <div class="bco-progress-track" aria-hidden="true">
                <div class="bco-progress-fill" style="width:${pct}%;"></div>
              </div>
              <div class="bco-phase-dots" aria-hidden="true">
                ${BREATH_PHASES.map(
                  (bp, idx) =>
                    `<span class="bco-dot ${
                      simState.phase === "breathing" && idx === simState.breathStepIdx
                        ? "is-now"
                        : simState.completedRounds > 0 || (simState.phase === "breathing" && idx < simState.breathStepIdx)
                        ? "is-done"
                        : ""
                    }">${escHtml(bp.label.slice(2))} 4s</span>`
                ).join("")}
              </div>
            </div>
          </div>

          <div class="bco-obs-box" id="bco-obs-box">
            ${escHtml(
              simState.obsNote ||
                pickRoleText(
                  cfg,
                  "defaultNote",
                  "先遞上溫水、替老顧關掉水龍頭，陪他把呼吸拉回四秒吸、四秒閉、四秒吐、四秒閉的節奏。"
                )
            )}
          </div>
        </div>
      `;

      if (simState.phase === "ready") {
        choicesEl.innerHTML = `
          <div class="bco-controls">
            <button type="button" class="primary-btn bco-start-btn" id="btn-bco-start">
              遞上溫水・開始陪老顧做 4-4-4-4 呼吸（16 秒）
            </button>
            ${
              opts.isInstructor
                ? `<button type="button" class="ghost-btn seq-mini-btn" id="btn-bco-inst-skip">教官課堂示範：快速完成 1 輪</button>`
                : ""
            }
          </div>
        `;
        choicesEl.querySelector("#btn-bco-start").addEventListener("click", startBreathingRound);
        const skipBtn = choicesEl.querySelector("#btn-bco-inst-skip");
        if (skipBtn) {
          skipBtn.addEventListener("click", () => {
            stopBreathTimer();
            simState.completedRounds = Math.max(1, simState.completedRounds + 1);
            simState.phase = "calm_ready";
            simState.obsNote = "（教官示範快轉）已完成一輪 4-4-4-4 戰術呼吸，老顧呼吸漸趨平穩。";
            render();
          });
        }
        return;
      }

      if (simState.phase === "breathing") {
        choicesEl.innerHTML = `
          <div class="bco-controls">
            <div class="bco-breathing-tip">安靜陪老顧跟著節拍呼吸，不催促、不檢討……（剩餘約 ${Math.max(
              1,
              (3 - simState.breathStepIdx) * 4 + simState.breathSecLeft
            )} 秒）</div>
            ${
              opts.isInstructor
                ? `<button type="button" class="ghost-btn seq-mini-btn" id="btn-bco-inst-skip">教官課堂示範：直接完成本輪</button>`
                : ""
            }
          </div>
        `;
        const skipBtn = choicesEl.querySelector("#btn-bco-inst-skip");
        if (skipBtn) {
          skipBtn.addEventListener("click", () => {
            stopBreathTimer();
            simState.completedRounds = Math.max(1, simState.completedRounds + 1);
            simState.phase = "calm_ready";
            simState.obsNote = "（教官示範快轉）已完成一輪 4-4-4-4 戰術呼吸，老顧呼吸漸趨平穩。";
            render();
          });
        }
        return;
      }

      if (simState.phase === "calm_ready") {
        choicesEl.innerHTML = `
          <div class="bco-controls is-row">
            <button type="button" class="primary-btn" id="btn-bco-proceed">穩住節奏・開始陪老顧對話 →</button>
            <button type="button" class="ghost-btn" id="btn-bco-again">再陪老顧呼吸一輪（16 秒）</button>
          </div>
        `;
        choicesEl.querySelector("#btn-bco-proceed").addEventListener("click", () => {
          simState.phase = "react_step1";
          simState.obsNote =
            cfg.step1Prompt ||
            "老顧沙啞低頭說：「昨晚看著那個一聲不哭的孩子，我又想起剛下分隊時那位半夜車禍沒回來的學長，還有十年前石頭替我扛的那根鋼梁……我是不是根本撐不住了？」";
          playSfx("select");
          render();
        });
        choicesEl.querySelector("#btn-bco-again").addEventListener("click", startBreathingRound);
        return;
      }

      const isStep1 = simState.phase === "react_step1";
      const stepKey = isStep1 ? "step1" : "step2";
      const rawOpts = isStep1
        ? (cfg.step1ChoicesByRole && cfg.step1ChoicesByRole[roleTier]) || cfg.step1Choices || []
        : (cfg.step2ChoicesByRole && cfg.step2ChoicesByRole[roleTier]) || cfg.step2Choices || [];
      const ordered = getShuffledOptions(stepKey, rawOpts);
      const headText = isStep1
        ? cfg.step1Heading || "老顧難得卸下防備吐露心結，此刻你先怎麼回應他？"
        : cfg.step2Heading || "老顧紅著眼眶點頭沒再強撐，接下來你怎麼替他接上「心理的止血帶」？";

      choicesEl.innerHTML = `
        <div class="bco-react-box">
          <div class="bco-react-head">${escHtml(headText)}</div>
          <div class="bco-react-list">
            ${ordered
              .map((opt) => {
                const hintHtml =
                  opts.showHints && opt.instructorHint
                    ? `<div class="choice-hint">${escHtml(opt.instructorHint)}</div>`
                    : "";
                return `
                  <button type="button" class="choice-btn" data-bco-opt="${escHtml(opt.id)}">
                    <div class="choice-main">
                      <span class="choice-bullet" aria-hidden="true">▸</span>
                      <span>${escHtml(opt.label)}</span>
                    </div>
                    ${hintHtml}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;

      choicesEl.querySelectorAll("[data-bco-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const opt = rawOpts.find((x) => x.id === btn.dataset.bcoOpt);
          if (!opt) return;
          if (opt.isFatal && opt.fatalBeId) {
            playSfx("danger");
            if (typeof opts.onSubmit === "function") {
              opts.onSubmit({
                completedRounds: simState.completedRounds,
                step1Key: isStep1 ? opt.choiceKey || opt.id : simState.pickedStep1,
                step2Key: isStep1 ? null : opt.choiceKey || opt.id,
                fatalBeId: opt.fatalBeId
              });
            }
            return;
          }
          if (isStep1) {
            simState.pickedStep1 = opt.choiceKey || opt.id;
            simState.phase = "react_step2";
            simState.obsNote = opt.feedback || "老顧眼眶一熱，終於點頭承認自己這陣子晚上幾乎睡不著。";
            playSfx(opt.isTrap ? "warn" : "select");
            render();
            return;
          }
          simState.pickedStep2 = opt.choiceKey || opt.id;
          playSfx(opt.isTrap ? "warn" : "select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              completedRounds: simState.completedRounds,
              step1Key: simState.pickedStep1,
              step2Key: simState.pickedStep2
            });
          }
        });
      });
    }

    registerCleanup(stopBreathTimer);
    render();
  }

  /**
   * 卷九專用：30–60 秒不接觸《小兒評估三角（PAT）》＋表 9-3 初步臆斷互動台
   * -------------------------------------------------------------------------
   * - 嚴格依循《參考教科書》p.295–296：
   *   1. 實景熱區僅提供純客觀五感不接觸觀察（不出現「異常／休克／兒虐」等破題字眼，亦不在 PAT 階段動手壓指甲）。
   *   2. 由學員親自操作互動式 PAT 三角（A 外觀／B 呼吸作功／C 皮膚循環）逐邊判定「正常／異常」，
   *      並獨立決定是否註記與家屬說詞不符之客觀痕跡。
   *   3. 整合三角判讀結果，從洗牌後 4 項表 9-3 初步臆斷擇一送出。
   *   4. 附柔和 60 秒節奏參考計時條（超時僅提醒不判死，教官關計時或送出即自動停止）。
   */
  function renderPedsPatSim(stageEl, choicesEl, opts) {
    clearTimers();
    if (!stageEl || !choicesEl || !opts || !opts.config) return;

    const cfg = opts.config;
    const roleTier = opts.roleTier || "emt";
    const hotspots = Array.isArray(cfg.hotspots) ? cfg.hotspots : [];
    const diagnoses = Array.isArray(cfg.diagnoses) ? cfg.diagnoses : [];
    const timerSecLimit = Number(cfg.timerLimitSec) || 60;
    const SVG_CHECK = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const SVG_CLOCK = `<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>`;

    const simState = opts.simState || {
      inspectedIds: [],
      activeHotspotId: null,
      obsNote: "",
      pat: { A: null, B: null, C: null },
      discrepancyFlag: false,
      selectedDiagId: null,
      confirmIncomplete: false,
      elapsedSec: 0,
      overTime: false,
      _diagOrder: null
    };
    if (!simState.pat) simState.pat = { A: null, B: null, C: null };
    if (!Array.isArray(simState.inspectedIds)) simState.inspectedIds = [];

    // 依每局隨機洗牌表 9-3 初步臆斷順序，避免位置猜題
    if (!Array.isArray(simState._diagOrder) || simState._diagOrder.length !== diagnoses.length) {
      const idxs = diagnoses.map((_, i) => i);
      for (let i = idxs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = idxs[i];
        idxs[i] = idxs[j];
        idxs[j] = t;
      }
      simState._diagOrder = idxs;
    }

    function pickRoleText(obj, field, fallback) {
      if (!obj) return fallback || "";
      const byRole = obj[field + "ByRole"];
      if (byRole && byRole[roleTier]) return byRole[roleTier];
      return obj[field] || fallback || "";
    }

    let patTimerId = null;
    function stopPatTimer() {
      if (patTimerId) {
        clearInterval(patTimerId);
        patTimerId = null;
      }
    }

    function updateTimerDom() {
      const pill = stageEl.querySelector("#pat-timer-pill");
      const bar = stageEl.querySelector("#pat-timer-fill");
      const sec = Math.max(0, Math.floor(simState.elapsedSec || 0));
      const over = sec > timerSecLimit;
      if (over) simState.overTime = true;
      if (pill) {
        pill.classList.toggle("is-over", over);
        pill.innerHTML = `${SVG_CLOCK}<span>${
          opts.disableTimer
            ? "課堂討論模式（計時暫停）"
            : over
            ? `已逾 ${timerSecLimit} 秒（${sec}s｜建議 30–60 秒，仍可續答）`
            : `不接觸觀察參考計時 ${sec} / ${timerSecLimit} 秒`
        }</span>`;
      }
      if (bar) {
        const pct = opts.disableTimer ? 0 : Math.min(100, Math.round((sec / timerSecLimit) * 100));
        bar.style.width = `${pct}%`;
        bar.classList.toggle("is-over", over);
      }
    }

    function startPatTimer() {
      stopPatTimer();
      if (opts.disableTimer) return;
      patTimerId = setInterval(() => {
        simState.elapsedSec = (simState.elapsedSec || 0) + 1;
        updateTimerDom();
      }, 1000);
    }

    function sideColor(val) {
      if (val === "normal") return "#5fd1a4";
      if (val === "abnormal") return "#f2a54a";
      return "rgba(217, 198, 165, 0.36)";
    }

    function sideLabel(val) {
      if (val === "normal") return "正常";
      if (val === "abnormal") return "異常";
      return "未判";
    }

    function buildPatSvg() {
      const cA = sideColor(simState.pat.A);
      const cB = sideColor(simState.pat.B);
      const cC = sideColor(simState.pat.C);
      return `
        <svg class="pat-tri-svg" viewBox="0 0 220 168" role="img" aria-label="小兒評估三角互動示意圖">
          <polygon points="110,20 170,128 50,128" fill="rgba(20, 27, 38, 0.62)" stroke="none"></polygon>
          <line x1="110" y1="20" x2="50" y2="128" stroke="${cA}" stroke-width="5.5" stroke-linecap="round"></line>
          <line x1="110" y1="20" x2="170" y2="128" stroke="${cB}" stroke-width="5.5" stroke-linecap="round"></line>
          <line x1="50" y1="128" x2="170" y2="128" stroke="${cC}" stroke-width="5.5" stroke-linecap="round"></line>
          <circle cx="110" cy="20" r="4.2" fill="#efe3cc"></circle>
          <circle cx="50" cy="128" r="4.2" fill="#efe3cc"></circle>
          <circle cx="170" cy="128" r="4.2" fill="#efe3cc"></circle>
          <text x="110" y="92" text-anchor="middle" fill="#f3e6cc" font-size="13" font-weight="800">PAT</text>
          <text x="110" y="109" text-anchor="middle" fill="#c7baa2" font-size="10.5">30–60 秒</text>
          <text x="34" y="66" text-anchor="middle" fill="${cA}" font-size="12" font-weight="700">A 外觀</text>
          <text x="34" y="82" text-anchor="middle" fill="#e6dcc8" font-size="10.5">(${sideLabel(simState.pat.A)})</text>
          <text x="186" y="66" text-anchor="middle" fill="${cB}" font-size="12" font-weight="700">B 呼吸</text>
          <text x="186" y="82" text-anchor="middle" fill="#e6dcc8" font-size="10.5">(${sideLabel(simState.pat.B)})</text>
          <text x="110" y="150" text-anchor="middle" fill="${cC}" font-size="12" font-weight="700">C 皮膚循環 (${sideLabel(simState.pat.C)})</text>
        </svg>
      `;
    }

    function render() {
      const inspectedSet = new Set(simState.inspectedIds || []);
      const countText = opts.showHints
        ? `教官預覽：已檢視 ${inspectedSet.size}/${hotspots.length} 處`
        : `已不接觸檢視 ${inspectedSet.size} 處`;

      const howToText = pickRoleText(
        cfg,
        "howToLine",
        "操作方式：① 點擊畫面中幼童與現場各處進行不接觸觀察 → ② 在下方逐邊判定 A／B／C「正常／異常」與客觀疑點 → ③ 選定初步臆斷送出"
      );

      const hitsHtml = hotspots
        .map((hs) => {
          const isIns = inspectedSet.has(hs.id);
          const isSel = simState.activeHotspotId === hs.id;
          const showInst = Boolean(opts.showHints && hs.isKeyObject);
          const pillPosClass = hs.pillPos === "bottom" ? " pill-bottom" : hs.pillPos === "above" ? " pill-above" : "";
          const cls =
            "seq-hit" +
            (isSel ? " is-selected" : "") +
            (isIns ? " is-done" : "") +
            (showInst ? " is-inst-hint" : "") +
            pillPosClass;
          return `<button type="button" class="${cls}" data-pat-hs="${escHtml(hs.id)}"
            style="left:${hs.x}%;top:${hs.y}%;width:${hs.w}%;height:${hs.h}%;"
            aria-label="${escHtml(hs.title)}">
            ${
              isIns
                ? `<span class="seq-done-pill${pillPosClass}">${SVG_CHECK}${escHtml(hs.shortTitle || "已觀察")}</span>`
                : `<span class="seq-hover-tip">${escHtml(hs.shortTitle || hs.title)}</span>`
            }
          </button>`;
        })
        .join("");

      stageEl.innerHTML = `
        <div class="seq-bench-wrap pat-sim-wrap">
          <div class="seq-bench-bar pat-top-bar">
            <span class="seq-bench-title">${escHtml(cfg.bannerTitle || "小兒 30–60 秒不接觸實景觀察與三角判讀")}</span>
            <div class="pat-top-meta">
              <span id="pat-timer-pill" class="pat-timer-pill${simState.overTime ? " is-over" : ""}"></span>
              <span class="pat-count-pill">${escHtml(countText)}</span>
            </div>
          </div>
          <div class="pat-timer-track" aria-hidden="true">
            <div id="pat-timer-fill" class="pat-timer-fill${simState.overTime ? " is-over" : ""}"></div>
          </div>
          <div class="seq-howto-line pat-howto-line">${escHtml(howToText)}</div>
          <div class="seq-bench-frame" id="pat-bench-frame">
            <img class="photo-sim-img" src="${escHtml(opts.sceneSrc || "")}" alt="${escHtml(cfg.sceneAlt || "小兒實景觀察畫面")}" />
            <div class="seq-hit-layer">${hitsHtml}</div>
          </div>
        </div>
      `;

      updateTimerDom();

      const activeHs = hotspots.find((h) => h.id === simState.activeHotspotId);
      const obsText =
        simState.obsNote ||
        pickRoleText(
          cfg,
          "defaultNote",
          "請先不接觸靠近，點擊畫面中幼童臉部神情、口鼻胸腹呼吸、臉頰與四肢膚色、肩袖緣與周遭物品逐一觀察。"
        );

      const patRows = [
        {
          key: "A",
          name: "A・整體外觀",
          cue: "肌張力、互動反應、眼神焦距、哭聲"
        },
        {
          key: "B",
          name: "B・呼吸作功",
          cue: "異常姿勢、鼻翼煽動、胸肋凹陷、呼吸雜音"
        },
        {
          key: "C",
          name: "C・皮膚循環",
          cue: "臉部與嘴唇蒼白／發紺、四肢大理石網狀花紋"
        }
      ];

      const patRowsHtml = patRows
        .map((r) => {
          const val = simState.pat[r.key];
          return `
            <div class="pat-side-row">
              <div class="pat-side-info">
                <strong class="pat-side-name">${escHtml(r.name)}</strong>
                <span class="pat-side-cue">${escHtml(r.cue)}</span>
              </div>
              <div class="pat-toggle-group" role="group" aria-label="${escHtml(r.name)}判讀">
                <button type="button" class="pat-toggle-btn is-norm${val === "normal" ? " is-active" : ""}" data-pat-side="${r.key}" data-pat-val="normal">正常</button>
                <button type="button" class="pat-toggle-btn is-abn${val === "abnormal" ? " is-active" : ""}" data-pat-side="${r.key}" data-pat-val="abnormal">異常</button>
              </div>
            </div>
          `;
        })
        .join("");

      const orderedDiags = simState._diagOrder.map((i) => diagnoses[i]).filter(Boolean);
      const diagBtnsHtml = orderedDiags
        .map((d) => {
          const isPicked = simState.selectedDiagId === d.id;
          return `
            <button type="button" class="choice-btn pat-diag-btn${isPicked ? " is-picked" : ""}" data-pat-diag="${escHtml(d.id)}" aria-pressed="${isPicked ? "true" : "false"}">
              <span class="pat-diag-radio" aria-hidden="true">${isPicked ? SVG_CHECK : ""}</span>
              <span class="pat-diag-text">${escHtml(d.label)}${
                opts.showHints && d.instructorHint
                  ? `<span class="choice-hint">${escHtml(d.instructorHint)}</span>`
                  : ""
              }</span>
            </button>
          `;
        })
        .join("");

      const isBlankSubmit =
        !simState.selectedDiagId && !simState.pat.A && !simState.pat.B && !simState.pat.C;
      const submitLabel = simState.confirmIncomplete
        ? "確定未判讀直接結束評估？再按一次確認送出"
        : pickRoleText(cfg, "submitBtnLabel", "完成 30–60 秒小兒三角判讀並回報 →");

      choicesEl.innerHTML = `
        <div class="seq-panel-stack pat-panel-stack">
          <div class="seq-obs-strip pat-obs-strip${activeHs ? " is-done" : ""}" id="pat-obs-strip">
            ${activeHs ? `<strong>【${escHtml(activeHs.title)}】</strong>` : ""}${escHtml(obsText)}
          </div>

          <div class="pat-work-card">
            <div class="pat-work-head">
              <strong>第一步：依上方不接觸觀察，親手標註小兒評估三角</strong>
              ${
                opts.showHints && cfg.instructorSummaryHint
                  ? `<span class="pat-inst-pill">${escHtml(cfg.instructorSummaryHint)}</span>`
                  : ""
              }
            </div>
            <div class="pat-work-grid">
              <div class="pat-svg-col">${buildPatSvg()}</div>
              <div class="pat-rows-col">
                ${patRowsHtml}
                <button type="button" id="btn-pat-discrepancy" class="pat-flag-btn${simState.discrepancyFlag ? " is-checked" : ""}" aria-pressed="${simState.discrepancyFlag ? "true" : "false"}">
                  <span class="pat-flag-box" aria-hidden="true">${simState.discrepancyFlag ? SVG_CHECK : ""}</span>
                  <span>${escHtml(cfg.discrepancyLabel || "另註記現場客觀疑點：衣袖不同時期痕跡與單次矮凳跌落說詞不符")}</span>
                </button>
              </div>
            </div>
          </div>

          <div class="pat-diag-card">
            <div class="pat-diag-head">
              <strong>第二步：綜合三角結果，選定初步臆斷與處置方向</strong>
            </div>
            <div class="pat-diag-grid">${diagBtnsHtml}</div>
            <div class="pat-submit-row">
              <button type="button" id="btn-pat-submit" class="primary-btn pat-submit-btn${simState.confirmIncomplete ? " is-confirm-zero" : ""}">
                ${escHtml(submitLabel)}
              </button>
            </div>
          </div>
        </div>
      `;

      const frame = stageEl.querySelector("#pat-bench-frame");
      if (frame) {
        frame.addEventListener("click", (ev) => {
          if (ev.target.closest("[data-pat-hs]")) return;
          playSfx("tap");
          simState.activeHotspotId = null;
          simState.obsNote =
            cfg.missNote ||
            "此處沒有臨床線索，請點擊畫面中幼童神情雙臂、口鼻胸腹、臉頰與四肢膚色、肩袖緣或茶几矮凳觀察。";
          render();
        });
      }

      stageEl.querySelectorAll("[data-pat-hs]").forEach((btn) => {
        btn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const hs = hotspots.find((h) => h.id === btn.dataset.patHs);
          if (!hs) return;
          playSfx("select");
          simState.activeHotspotId = hs.id;
          if (!simState.inspectedIds.includes(hs.id)) {
            simState.inspectedIds.push(hs.id);
          }
          simState.obsNote = pickRoleText(hs, "observeNote", hs.observeNote || "");
          simState.confirmIncomplete = false;
          render();
        });
      });

      choicesEl.querySelectorAll("[data-pat-side]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const side = btn.dataset.patSide;
          const val = btn.dataset.patVal;
          if (!side || (val !== "normal" && val !== "abnormal")) return;
          playSfx("select");
          simState.pat[side] = simState.pat[side] === val ? null : val;
          simState.confirmIncomplete = false;
          render();
        });
      });

      const flagBtn = choicesEl.querySelector("#btn-pat-discrepancy");
      if (flagBtn) {
        flagBtn.addEventListener("click", () => {
          playSfx("select");
          simState.discrepancyFlag = !simState.discrepancyFlag;
          simState.confirmIncomplete = false;
          render();
        });
      }

      choicesEl.querySelectorAll("[data-pat-diag]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const did = btn.dataset.patDiag;
          if (!did) return;
          playSfx("select");
          simState.selectedDiagId = did;
          simState.confirmIncomplete = false;
          render();
        });
      });

      const submitBtn = choicesEl.querySelector("#btn-pat-submit");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (isBlankSubmit && !simState.confirmIncomplete) {
            playSfx("warn");
            simState.confirmIncomplete = true;
            simState.obsNote =
              "目前尚未標註小兒評估三角或選定初步臆斷。若確定直接回報收隊，請再按一次下方送出鍵。";
            render();
            return;
          }
          stopPatTimer();
          playSfx("confirm");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              patA: simState.pat.A,
              patB: simState.pat.B,
              patC: simState.pat.C,
              discrepancyFlag: Boolean(simState.discrepancyFlag),
              selectedDiagId: simState.selectedDiagId,
              inspectedIds: simState.inspectedIds.slice(),
              elapsedSec: Math.floor(simState.elapsedSec || 0),
              overTime: Boolean(simState.overTime)
            });
          }
        });
      }
    }

    registerCleanup(stopPatTimer);
    startPatTimer();
    render();
  }

  window.EMS_SIMS_V6_10 = {
    version: "3.6.0-polish",
    clearTimers: clearTimers,
    registerCleanup: registerCleanup,
    renderSequenceBenchSim: renderSequenceBenchSim,
    renderDrugManualSim: renderDrugManualSim,
    renderDrugManualBrowser: renderDrugManualBrowser,
    renderFormAuditSim: renderFormAuditSim,
    renderDrivingHazardSim: renderDrivingHazardSim,
    renderBreathingCalmOverlay: renderBreathingCalmOverlay,
    renderPedsPatSim: renderPedsPatSim
  };
})();
