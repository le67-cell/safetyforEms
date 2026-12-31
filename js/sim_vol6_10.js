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

  window.EMS_SIMS_V6_10 = {
    version: "3.4.0-m4",
    clearTimers: clearTimers,
    registerCleanup: registerCleanup,
    renderSequenceBenchSim: renderSequenceBenchSim,
    renderDrugManualSim: renderDrugManualSim,
    renderDrugManualBrowser: renderDrugManualBrowser,
    renderFormAuditSim: renderFormAuditSim
  };
})();
