/**
 * 活著返隊｜All Buddies Come Back Home!
 * 跨卷 2.5D 活地圖與多角色精靈引擎（ARENA_25D）
 * =========================================================================
 * - 純靜態零相依，支援斜向可行走多邊形、柱腳／傷患橢圓繞行、60fps rAF 連續移動
 * - 支援多角色獨立 2.5D 精靈集（emt / gu / v10），含獨立地面線與 CPR Socket-to-Socket 掌根鎖定
 * - 未完成專屬繪製之精靈集自動無縫退避至指定基準集（零 404 報錯）
 */
(function () {
  "use strict";

  const ARENA_25D = (function () {
    let activeCleanupFn = null;
    const SVG_CHECK = `<svg class="inst-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    function clearTimers() {
      if (typeof activeCleanupFn === "function") {
        try {
          activeCleanupFn();
        } catch (_) {}
        activeCleanupFn = null;
      }
    }

    /**
     * 解析指定角色 2.5D 精靈集（支援獨立精靈表與獨立 cprHand 掌根錨點；若該集尚未就緒則自動退避至 fallbackSet / emt）
     */
    function resolveSpriteSet(setKey, spriteSets, legacyFallback) {
      const sets = spriteSets && typeof spriteSets === "object" ? spriteSets : {};
      const legacy = legacyFallback || {};

      function isSetUsable(s) {
        if (!s || typeof s !== "object") return false;
        if (s.sheetReady && s.sheet) return true;
        const rdy = s.ready || {};
        const fr = s.frames || {};
        return Object.keys(rdy).some((k) => Boolean(rdy[k] && fr[k]));
      }

      const requested = setKey && sets[setKey] ? sets[setKey] : null;
      if (requested && isSetUsable(requested)) {
        return {
          requestedSetKey: setKey,
          activeSetKey: setKey,
          isFallback: false,
          frames: requested.frames || {},
          ready: requested.ready || {},
          sheet: requested.sheet || "",
          sheetReady: Boolean(requested.sheetReady && requested.sheet),
          meta: requested.meta || {}
        };
      }

      const fbKey = (requested && requested.fallbackSet) || "emt";
      const fbSet = sets[fbKey];
      if (fbSet && isSetUsable(fbSet)) {
        return {
          requestedSetKey: setKey || fbKey,
          activeSetKey: fbKey,
          isFallback: Boolean(setKey && setKey !== fbKey),
          frames: fbSet.frames || {},
          ready: fbSet.ready || {},
          sheet: fbSet.sheet || "",
          sheetReady: Boolean(fbSet.sheetReady && fbSet.sheet),
          meta: fbSet.meta || {}
        };
      }

      return {
        requestedSetKey: setKey || "emt",
        activeSetKey: "emt",
        isFallback: Boolean(setKey && setKey !== "emt"),
        frames: legacy.sprites25d || {},
        ready: legacy.sprites25dReady || {},
        sheet: legacy.sprites25dSheet || "",
        sheetReady: Boolean(legacy.sprites25dSheetReady && legacy.sprites25dSheet),
        meta: legacy.sprites25dMeta || {}
      };
    }

    const spritePreloadCache = new Map();
    function preloadSpriteUrl(url) {
      if (!url || spritePreloadCache.has(url)) return;
      const im = new Image();
      im.src = url;
      spritePreloadCache.set(url, im);
    }

    /**
     * 跨卷通用 2.5D 活地圖幾何與避障引擎（Arena25D）
     * - 支援任意斜向透視可行走多邊形（Walkable Polygon）防穿牆／防踏車道
     * - 支援柱腳與傷患橢圓障礙物防穿人與自動繞行路徑規劃
     * - 供第五卷檢傷場與未來所有 2.5D 場景（搬擔架、巡檢走位、現場分流）統一複用
     */
    const Arena25D = {
      clamp(v, lo, hi) {
        return Math.max(lo, Math.min(hi, v));
      },

      depthScale(y, curve) {
        const c = curve || { minY: 22, maxY: 92, minScale: 0.74, maxScale: 1.05 };
        const t = this.clamp((y - c.minY) / Math.max(1, c.maxY - c.minY), 0, 1);
        return Number((c.minScale + t * (c.maxScale - c.minScale)).toFixed(3));
      },

      isPointInPolygon(x, y, poly) {
        if (!Array.isArray(poly) || poly.length < 3) return true;
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const xi = poly[i][0];
          const yi = poly[i][1];
          const xj = poly[j][0];
          const yj = poly[j][1];
          const intersect =
            yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi || 1e-9) + xi;
          if (intersect) inside = !inside;
        }
        return inside;
      },

      polygonCentroid(poly) {
        if (!Array.isArray(poly) || poly.length === 0) return { x: 50, y: 60 };
        let sx = 0;
        let sy = 0;
        for (let i = 0; i < poly.length; i++) {
          sx += poly[i][0];
          sy += poly[i][1];
        }
        return { x: sx / poly.length, y: sy / poly.length };
      },

      closestPointOnSegment(px, py, ax, ay, bx, by) {
        const dx = bx - ax;
        const dy = by - ay;
        const lenSq = dx * dx + dy * dy;
        if (lenSq < 1e-9) return { x: ax, y: ay };
        const t = this.clamp(((px - ax) * dx + (py - ay) * dy) / lenSq, 0, 1);
        return { x: ax + t * dx, y: ay + t * dy };
      },

      clampToWalkable(x, y, poly, fallbackBounds) {
        const b = fallbackBounds || { minX: 6, maxX: 94, minY: 20, maxY: 94 };
        if (!Array.isArray(poly) || poly.length < 3) {
          const cx = this.clamp(x, b.minX, b.maxX);
          const cy = this.clamp(y, b.minY, b.maxY);
          return { x: cx, y: cy, clamped: cx !== x || cy !== y };
        }
        if (this.isPointInPolygon(x, y, poly)) {
          return { x, y, clamped: false };
        }
        let bestX = poly[0][0];
        let bestY = poly[0][1];
        let bestDistSq = Infinity;
        for (let i = 0; i < poly.length; i++) {
          const a = poly[i];
          const p2 = poly[(i + 1) % poly.length];
          const pt = this.closestPointOnSegment(x, y, a[0], a[1], p2[0], p2[1]);
          const dSq = (pt.x - x) * (pt.x - x) + (pt.y - y) * (pt.y - y);
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestX = pt.x;
            bestY = pt.y;
          }
        }
        // 往多邊形重心微幅內縮 0.35%，確保落點嚴格位於合法地面內
        const cen = this.polygonCentroid(poly);
        const vx = cen.x - bestX;
        const vy = cen.y - bestY;
        const vLen = Math.hypot(vx, vy) || 1;
        return {
          x: bestX + (vx / vLen) * 0.35,
          y: bestY + (vy / vLen) * 0.35,
          clamped: true
        };
      },

      resolveObstacles(x, y, obstacles, ignoreId) {
        if (!Array.isArray(obstacles) || obstacles.length === 0) return { x, y, pushed: false };
        let rxOut = x;
        let ryOut = y;
        let pushed = false;
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < obstacles.length; i++) {
            const obs = obstacles[i];
            if (!obs || (ignoreId && obs.id === ignoreId)) continue;
            const dx = rxOut - obs.x;
            const dy = ryOut - obs.y;
            const nx = dx / Math.max(0.5, obs.rx);
            const ny = dy / Math.max(0.5, obs.ry);
            const norm = Math.hypot(nx, ny);
            if (norm < 1) {
              const pushNorm = norm > 1e-4 ? norm : 1;
              const ux = norm > 1e-4 ? nx / pushNorm : 0;
              const uy = norm > 1e-4 ? ny / pushNorm : 1;
              rxOut = obs.x + ux * obs.rx * 1.04;
              ryOut = obs.y + uy * obs.ry * 1.04;
              pushed = true;
            }
          }
        }
        return { x: rxOut, y: ryOut, pushed };
      },

      segmentHitsEllipse(ax, ay, bx, by, obs) {
        if (!obs) return false;
        const sx = (bx - ax) / Math.max(0.5, obs.rx);
        const sy = (by - ay) / Math.max(0.5, obs.ry);
        const ox = (ax - obs.x) / Math.max(0.5, obs.rx);
        const oy = (ay - obs.y) / Math.max(0.5, obs.ry);
        const lenSq = sx * sx + sy * sy;
        if (lenSq < 1e-6) return false;
        const t = this.clamp(-(ox * sx + oy * sy) / lenSq, 0.04, 0.96);
        const px = ox + t * sx;
        const py = oy + t * sy;
        return px * px + py * py < 0.88;
      },

      planPath(start, goal, poly, obstacles, ignoreId) {
        const clampedGoal = this.clampToWalkable(goal.x, goal.y, poly);
        let gx = clampedGoal.x;
        let gy = clampedGoal.y;
        const pushedGoal = this.resolveObstacles(gx, gy, obstacles, ignoreId);
        if (pushedGoal.pushed) {
          const reclamp = this.clampToWalkable(pushedGoal.x, pushedGoal.y, poly);
          gx = reclamp.x;
          gy = reclamp.y;
        }
        const safeGoal = { x: gx, y: gy };

        if (!Array.isArray(obstacles) || obstacles.length === 0) {
          return { waypoints: [safeGoal], goal: safeGoal, clamped: clampedGoal.clamped };
        }

        // 找出從起點往終點路徑上最先碰到的障礙物，產生單次側繞航點
        let blocker = null;
        let blockerDist = Infinity;
        for (let i = 0; i < obstacles.length; i++) {
          const obs = obstacles[i];
          if (!obs || (ignoreId && obs.id === ignoreId)) continue;
          if (this.segmentHitsEllipse(start.x, start.y, gx, gy, obs)) {
            const d = Math.hypot(obs.x - start.x, obs.y - start.y);
            if (d < blockerDist) {
              blockerDist = d;
              blocker = obs;
            }
          }
        }
        if (!blocker) {
          return { waypoints: [safeGoal], goal: safeGoal, clamped: clampedGoal.clamped };
        }

        const segDx = gx - start.x;
        const segDy = gy - start.y;
        const segLen = Math.hypot(segDx, segDy) || 1;
        const perpX = -segDy / segLen;
        const perpY = segDx / segLen;
        const padX = blocker.rx * 1.38;
        const padY = blocker.ry * 1.42;

        const candidates = [1, -1].map((sign) => {
          const rawX = blocker.x + perpX * padX * sign;
          const rawY = blocker.y + perpY * padY * sign;
          const cl = this.clampToWalkable(rawX, rawY, poly);
          const rs = this.resolveObstacles(cl.x, cl.y, obstacles, ignoreId);
          const finalPt = this.clampToWalkable(rs.x, rs.y, poly);
          const totalDist =
            Math.hypot(finalPt.x - start.x, finalPt.y - start.y) +
            Math.hypot(gx - finalPt.x, gy - finalPt.y);
          const penalty = cl.clamped ? 12 : 0;
          return { x: finalPt.x, y: finalPt.y, score: totalDist + penalty };
        });

        candidates.sort((a, b) => a.score - b.score);
        const bestMid = candidates[0];
        if (Math.hypot(bestMid.x - gx, bestMid.y - gy) < 3.5) {
          return { waypoints: [safeGoal], goal: safeGoal, clamped: clampedGoal.clamped };
        }
        return {
          waypoints: [{ x: bestMid.x, y: bestMid.y }, safeGoal],
          goal: safeGoal,
          clamped: clampedGoal.clamped
        };
      }
    };

    /**
     * 共用 2.5D 多動作救護員小精靈控制器（支援單張標準格 Sprite Sheet 零閃爍切換 ＋ 單幀預載退避）
     * - 統一使用 384×384 地面鎖定畫布（groundY=364），徹底根治切動作忽大忽小與腳滑
     * - 供第五卷檢傷場與未來所有 2.5D 場地（搬擔架、現場跑位、跪姿處置、CPR）統一沿用
     */
    function createSprite25DController(targetEl, sprites25d, readyMap, fallbackSrc, sheetOpts) {
      const sp = sprites25d || {};
      const rdy = readyMap || {};
      const sOpts = sheetOpts || {};
      const frameOrder =
        Array.isArray(sOpts.frameOrder) && sOpts.frameOrder.length > 0
          ? sOpts.frameOrder
          : ["idle", "run1", "run2", "kneel", "cpr1", "cpr2", "carry"];
      const frameIndexMap = {};
      frameOrder.forEach((k, idx) => {
        frameIndexMap[k] = idx;
      });

      const isSheetMode = Boolean(
        targetEl &&
          targetEl.classList.contains("t25-sheet-sprite") &&
          sOpts.sheetReady &&
          sOpts.sheetSrc
      );

      if (isSheetMode) {
        preloadSpriteUrl(sOpts.sheetSrc);
        targetEl.style.backgroundImage = `url("${sOpts.sheetSrc}")`;
        targetEl.style.backgroundSize = `${frameOrder.length * 100}% 100%`;
      } else {
        Object.keys(sp).forEach((k) => {
          if (rdy[k] && sp[k]) preloadSpriteUrl(sp[k]);
        });
      }

      let animTimer = null;
      let curAction = "";
      let frameToggle = 0;

      function getSrc(key) {
        return rdy[key] && sp[key] ? sp[key] : "";
      }

      function hasAnyCustom() {
        return Boolean(
          isSheetMode ||
            getSrc("idle") ||
            getSrc("run1") ||
            getSrc("kneel") ||
            getSrc("cpr1") ||
            getSrc("carry")
        );
      }

      function hasDualFrames(a, b) {
        return Boolean((isSheetMode && a in frameIndexMap && b in frameIndexMap) || (getSrc(a) && getSrc(b)));
      }

      function stopAnim() {
        if (animTimer) {
          clearInterval(animTimer);
          animTimer = null;
        }
      }

      function applyFrameKey(key) {
        if (!targetEl) return;
        if (isSheetMode) {
          const idx = typeof frameIndexMap[key] === "number" ? frameIndexMap[key] : 0;
          const denom = Math.max(1, frameOrder.length - 1);
          const pct = (idx / denom) * 100;
          targetEl.style.backgroundPosition = `${pct.toFixed(4)}% 0%`;
          targetEl.dataset.frameKey = key;
          return;
        }
        const src = getSrc(key) || getSrc("idle") || fallbackSrc;
        if (src && targetEl.getAttribute("src") !== src) {
          targetEl.setAttribute("src", src);
        }
      }

      function setAction(action) {
        const reduced = Boolean(window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion());
        if (curAction === action) {
          if (action !== "run" && action !== "cpr") return;
          if (animTimer || reduced) return;
        }
        curAction = action;
        stopAnim();
        frameToggle = 0;

        if (!targetEl) return;

        if (action === "run") {
          const hasDual = hasDualFrames("run1", "run2");
          applyFrameKey(hasDual || getSrc("run1") ? "run1" : "idle");
          if (!reduced && hasDual) {
            animTimer = setInterval(() => {
              frameToggle = frameToggle ? 0 : 1;
              applyFrameKey(frameToggle ? "run2" : "run1");
            }, 155);
          }
          return;
        }

        if (action === "cpr") {
          const hasDual = hasDualFrames("cpr1", "cpr2");
          applyFrameKey(hasDual || getSrc("cpr1") ? "cpr1" : "kneel");
          if (!reduced && hasDual) {
            // 110 BPM 高品質 CPR 壓胸節奏（半程 272ms ≈ 每分鐘 110 下）
            animTimer = setInterval(() => {
              frameToggle = frameToggle ? 0 : 1;
              applyFrameKey(frameToggle ? "cpr2" : "cpr1");
            }, 272);
          }
          return;
        }

        if (action === "kneel") {
          applyFrameKey("kneel");
          return;
        }

        if (action === "carry") {
          applyFrameKey("carry");
          return;
        }

        applyFrameKey("idle");
      }

      function destroy() {
        stopAnim();
      }

      return { setAction, destroy, hasAnyCustom, hasDualFrames, getSrc, isSheetMode };
    }

    /**
     * 機關 ⑥：多重傷病患 2.5D 立體移動檢傷場（Arena25D 活地圖驅動 — 卷五節點 3）
     * - 統一 384×384 地面基準線精靈＋單張 Sprite Sheet 零閃爍切換（絕無忽大忽小與壓胸腳滑）
     * - 斜向騎樓可行走多邊形（防穿鐵捲門、防踏積水車道）＋ 柱腳／傷患自動繞行
     * - 60fps requestAnimationFrame 連續移動（點擊導航＋長按 WASD／方向鍵平滑滑行）＋ 雨水接地漣漪與腳步微水花
     * - 嚴守零劇透：學員模式無問號提示、無亮框破題、隱藏分母、隨時可送出分級評量（OHCA 非紅 A 觸發 BE-2）
     */
    function renderTriageSim(stageEl, choicesEl, opts) {
      if (!stageEl || !choicesEl || !opts || !opts.config) return;
      clearTimers();

      const cfg = opts.config;
      const sim = opts.simState;
      const patients = Array.isArray(cfg.patients) ? cfg.patients : [];
      const tags = Array.isArray(cfg.tags) ? cfg.tags : [];
      const crowd = cfg.crowdHotspot || null;
      const sprites = opts.sprites || {};
      const arenaCfg = cfg.arena25d || {};
      const walkablePoly = Array.isArray(arenaCfg.walkablePolygon) ? arenaCfg.walkablePolygon : null;
      const staticPillars = Array.isArray(arenaCfg.pillars) ? arenaCfg.pillars : [];
      const depthCurve = arenaCfg.depthCurve || { minY: 22, maxY: 92, minScale: 0.74, maxScale: 1.05 };
      const puddleZone = arenaCfg.puddleZone || { minX: 46, maxX: 98, minY: 44, maxY: 98 };

      const tagMap = {};
      tags.forEach((t) => {
        tagMap[t.id] = t;
      });

      const isReduced = () => Boolean(window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion());
      const depthScaleStr = (y) => String(Arena25D.depthScale(y, depthCurve));

      // 初始化 2.5D 角色座標並確認落點位於合法可行走多邊形內
      const rawStartX = typeof sim.playerX === "number" ? sim.playerX : (cfg.playerStart && cfg.playerStart.x) || 18;
      const rawStartY = typeof sim.playerY === "number" ? sim.playerY : (cfg.playerStart && cfg.playerStart.y) || 86;
      const initClamped = Arena25D.clampToWalkable(rawStartX, rawStartY, walkablePoly);
      sim.playerX = initClamped.x;
      sim.playerY = initClamped.y;
      if (typeof sim.playerFacing !== "number") sim.playerFacing = 1; // 1: 朝右, -1: 朝左

      const seniorStart = cfg.seniorStart || { x: 24, y: 48 };
      const seniorCpr = cfg.seniorCprPos || { x: 41.2, y: 76.2, facing: -1 };
      const pt1Obj = patients.find((p) => p.id === "pt1_ohca") || patients[0] || null;
      const seniorCprFacing = typeof seniorCpr.facing === "number" ? seniorCpr.facing : -1;
      const getSeniorZ = (isCpr, sy) => {
        const baseZ = Math.round(sy * 10) + 1;
        if (isCpr && pt1Obj) return Math.max(baseZ, Math.round(pt1Obj.y * 10) + 4);
        return baseZ;
      };

      function getDynamicObstacles() {
        const list = staticPillars.slice();
        const assigned = sim.assigned || {};
        patients.forEach((pt) => {
          const isGreenWalk = Boolean(pt.greenWalkPos && assigned[pt.id] === "green");
          const px = isGreenWalk ? pt.greenWalkPos.x : pt.x;
          const py = isGreenWalk ? pt.greenWalkPos.y : pt.y;
          list.push({
            id: pt.id,
            x: px,
            y: py,
            rx: pt.pose === "lying" ? 8.2 : pt.id === "pt4_minor" ? 4.2 : 5.2,
            ry: pt.pose === "lying" ? 4.4 : pt.id === "pt4_minor" ? 3.2 : 3.8
          });
        });
        return list;
      }

      let prevRedA = Boolean(sim.assigned && sim.assigned.pt1_ohca === "red_a");
      let prevPt4Green = Boolean(sim.assigned && sim.assigned.pt4_minor === "green");
      let prevCrowdDir = Boolean(sim.crowdDirected);
      let crowdWalkTimer = null;
      let pt4WalkTimer = null;
      let clampedLastClick = false;

      // 連續移動狀態（由單一 requestAnimationFrame 迴圈驅動）
      const playerState = {
        path: [],
        arriveFacing: null,
        moving: false,
        splashCd: 0
      };
      const seniorState = {
        x: prevRedA ? seniorCpr.x : seniorStart.x,
        y: prevRedA ? seniorCpr.y : seniorStart.y,
        facing: prevRedA ? seniorCprFacing : 1,
        path: [],
        arriveAction: prevRedA ? "cpr" : "idle",
        arriveFacing: prevRedA ? seniorCprFacing : 1,
        moving: false,
        splashCd: 0
      };
      const keysDown = new Set();

      // 一次建立 2.5D 舞台 DOM，後續僅更新樣式與標籤以保有流暢 2.5D 移動與零閃爍
      const ptNodesHtml = patients
        .map((pt) => {
          const spSrc = sprites[pt.spriteKey] || `assets/characters/${pt.spriteKey}.png`;
          const isGreenWalk = Boolean(pt.greenWalkPos && sim.assigned && sim.assigned[pt.id] === "green");
          const px = isGreenWalk ? pt.greenWalkPos.x : pt.x;
          const py = isGreenWalk ? pt.greenWalkPos.y : pt.y;
          const wPct = pt.spriteWidth || 15;
          const isBreathing = pt.id !== "pt1_ohca";
          return `
            <button type="button"
              class="t25-entity t25-patient ${pt.pose === "lying" ? "is-lying" : ""} ${isBreathing ? "is-breathing" : ""}"
              id="t25-pt-${pt.id}"
              data-triage-pt="${pt.id}"
              style="left:${px}%; top:${py}%; width:${wPct}%; z-index:${Math.round(py * 10)};"
              aria-label="評估 ${pt.name}">
              <span class="t25-badge-slot" id="t25-badge-${pt.id}"></span>
              <span class="t25-sprite-wrap">
                <img class="t25-sprite-img" src="${spSrc}" alt="${pt.name}" draggable="false" />
              </span>
              <span class="t25-shadow ${pt.pose === "lying" ? "is-wide" : ""}" aria-hidden="true"></span>
            </button>
          `;
        })
        .join("");

      let crowdNodeHtml = "";
      if (crowd) {
        const crowdSrc = sprites[crowd.spriteKey] || `assets/characters/${crowd.spriteKey}.png`;
        const cx = sim.crowdDirected ? crowd.greenPos.x : crowd.x;
        const cy = sim.crowdDirected ? crowd.greenPos.y : crowd.y;
        crowdNodeHtml = `
          <button type="button"
            class="t25-entity t25-crowd ${sim.crowdDirected ? "is-crowd-done" : "is-pacing"}"
            id="t25-crowd"
            data-triage-crowd="${crowd.id}"
            style="left:${cx}%; top:${cy}%; width:${crowd.spriteWidth || 14}%; z-index:${Math.round(cy * 10)};"
            aria-label="${crowd.title}">
            <span class="t25-badge-slot" id="t25-badge-crowd"></span>
            <span class="t25-sprite-wrap">
              <img class="t25-sprite-img" src="${crowdSrc}" alt="${crowd.title}" draggable="false" />
            </span>
            <span class="t25-shadow is-wide" aria-hidden="true"></span>
          </button>
        `;
      }

      const seniorSrc = sprites.senior_serious || "assets/characters/senior_serious.png";
      const playerSrc = sprites.player_avatar || "assets/characters/player_avatar.png";
      const legacyEmt = {
        sprites25d: opts.sprites25d || {},
        sprites25dReady: opts.sprites25dReady || {},
        sprites25dSheet: opts.sprites25dSheet || "",
        sprites25dSheetReady: Boolean(opts.sprites25dSheetReady),
        sprites25dMeta: opts.sprites25dMeta || {}
      };
      const playerSet = resolveSpriteSet(cfg.playerSpriteSet || "emt", opts.spriteSets, legacyEmt);
      const seniorSet = resolveSpriteSet(cfg.seniorSpriteSet || "gu", opts.spriteSets, legacyEmt);

      const playerSpMap = playerSet.frames;
      const playerSpReady = playerSet.ready;
      const playerSpMeta = playerSet.meta || {};
      const usePlayerSheet = Boolean(playerSet.sheetReady && playerSet.sheet);
      const isPlayerNormalized = Boolean(playerSpMeta.normalized || usePlayerSheet);
      const useCustomPlayerSprite = Boolean(usePlayerSheet || (playerSpReady.idle && playerSpMap.idle));

      const seniorSpMap = seniorSet.frames;
      const seniorSpReady = seniorSet.ready;
      const seniorSpMeta = seniorSet.meta || {};
      const useSeniorSheet = Boolean(seniorSet.sheetReady && seniorSet.sheet);
      const isSeniorNormalized = Boolean(seniorSpMeta.normalized || useSeniorSheet);
      const useCustomSeniorSprite = Boolean(
        useSeniorSheet || (seniorSpReady.idle && seniorSpMap.idle) || (seniorSpReady.cpr1 && seniorSpMap.cpr1)
      );
      const hasDualCprFrames = Boolean(
        useSeniorSheet || (seniorSpReady.cpr1 && seniorSpReady.cpr2 && seniorSpMap.cpr1 && seniorSpMap.cpr2)
      );

      const seniorVisualHtml = useSeniorSheet
        ? `<span class="t25-sprite-wrap">
             <span class="t25-sheet-sprite" id="t25-senior-sprite" role="img" aria-label="老顧"></span>
           </span>`
        : `<span class="t25-sprite-wrap">
             <img class="t25-sprite-img ${useCustomSeniorSprite ? "t25-action-img" : ""}" id="t25-senior-sprite" src="${
               prevRedA
                 ? (seniorSpReady.cpr1 && seniorSpMap.cpr1) || seniorSrc
                 : (seniorSpReady.idle && seniorSpMap.idle) || seniorSrc
             }" alt="老顧" draggable="false" />
           </span>`;

      const playerBodyHtml = usePlayerSheet
        ? `<span class="t25-sprite-wrap t25-player-sprite-wrap">
             <span class="t25-sheet-sprite" id="t25-player-sprite" role="img" aria-label="${opts.playerName || "你"}"></span>
           </span>`
        : useCustomPlayerSprite
        ? `<span class="t25-sprite-wrap t25-player-sprite-wrap">
             <img class="t25-sprite-img t25-action-img" id="t25-player-sprite" src="${playerSpMap.idle}" alt="${opts.playerName || "你"}" draggable="false" />
           </span>`
        : `<span class="t25-player-body">
             <span class="t25-player-head">
               <img src="${playerSrc}" alt="" draggable="false" />
             </span>
             <span class="t25-player-vest">
               <span class="t25-vest-stripe"></span>
             </span>
             <span class="t25-player-legs"><i></i><i></i></span>
           </span>`;

      const playerNormClass = isPlayerNormalized ? "has-normalized-sprite" : "";
      const seniorNormClass = isSeniorNormalized ? "has-normalized-sprite" : "";

      stageEl.innerHTML = `
        <div class="photo-sim-wrap triage-sim-wrap t25-arena-wrap">
          <div class="photo-sim-bar" id="t25-top-bar">
            <span class="photo-sim-status" id="t25-status-title"></span>
            <button type="button" class="primary-btn photo-sim-cta" id="btn-triage-submit"></button>
          </div>
          <div class="photo-sim-frame triage-photo-frame t25-arena-frame" id="triage-photo-frame" tabindex="0" aria-label="2.5D 冷區檢傷移動舞台，點擊傷患或騎樓空地移動，桌機亦支援長按 WASD 與方向鍵平滑走動">
            <img class="photo-sim-img t25-bg-img" src="${opts.sceneSrc}" alt="${cfg.sceneAlt || "冷區遮雨騎樓 2.5D 傷患收集點"}" draggable="false" />
            <canvas class="t25-fx-canvas" id="t25-fx-canvas" aria-hidden="true"></canvas>
            <div class="t25-rain-layer" aria-hidden="true"></div>
            <div class="t25-green-zone-mark hidden" id="t25-green-zone-mark" aria-hidden="true">騎樓安全綠區</div>
            <div class="t25-walk-ripple hidden" id="t25-walk-ripple" aria-hidden="true"></div>

            <!-- 老顧（支援獨立 7 幀老顧精靈集 gu_sp_sheet.png；未產圖前無縫退避基準集並保留獨立掌根鎖定） -->
            <div class="t25-entity t25-npc t25-senior is-raf-driven ${prevRedA ? "is-cpr-active" : ""} ${prevRedA && seniorCprFacing < 0 ? "is-facing-left" : ""} ${useCustomSeniorSprite ? "has-custom-sprite" : ""} ${useCustomSeniorSprite ? seniorNormClass : ""} ${hasDualCprFrames ? "has-cpr-frames" : ""}" id="t25-senior" data-action="${prevRedA ? "cpr" : "idle"}" data-sprite-set="${seniorSet.activeSetKey}" data-sprite-requested="${seniorSet.requestedSetKey}"
              style="left:${seniorState.x}%; top:${seniorState.y}%; z-index:${getSeniorZ(prevRedA, seniorState.y)};" aria-hidden="true">
              <span class="t25-npc-tag ${prevRedA ? "is-cpr" : ""}" id="t25-senior-tag">${prevRedA ? "紅 A 壓胸" : "老顧"}</span>
              ${seniorVisualHtml}
              <span class="t25-shadow" aria-hidden="true"></span>
            </div>

            ${ptNodesHtml}
            ${crowdNodeHtml}

            <!-- 玩家主角趙安返（支援可行走多邊形、避障繞行、單膝跪地處置傷患） -->
            <div class="t25-entity t25-player is-raf-driven ${useCustomPlayerSprite ? "has-custom-sprite" : ""} ${useCustomPlayerSprite ? playerNormClass : ""}" id="t25-player" data-action="idle" data-sprite-set="${playerSet.activeSetKey}"
              style="left:${sim.playerX}%; top:${sim.playerY}%; z-index:${Math.round(sim.playerY * 10) + 5};" aria-hidden="true">
              <span class="t25-player-tag">${opts.playerName || "你"}</span>
              ${playerBodyHtml}
              <span class="t25-player-ring"></span>
              <span class="t25-shadow" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      `;

      const frameEl = stageEl.querySelector("#triage-photo-frame");
      const fxCanvas = stageEl.querySelector("#t25-fx-canvas");
      const playerEl = stageEl.querySelector("#t25-player");
      const seniorEl = stageEl.querySelector("#t25-senior");
      const seniorTagEl = stageEl.querySelector("#t25-senior-tag");
      const greenZoneMark = stageEl.querySelector("#t25-green-zone-mark");
      const walkRipple = stageEl.querySelector("#t25-walk-ripple");
      const topBarEl = stageEl.querySelector("#t25-top-bar");
      const statusTitleEl = stageEl.querySelector("#t25-status-title");
      const topSubmitBtn = stageEl.querySelector("#btn-triage-submit");

      const playerSheetCtrlOpts = {
        sheetSrc: playerSet.sheet || "",
        sheetReady: usePlayerSheet,
        frameOrder: playerSpMeta.frameOrder
      };
      const seniorSheetCtrlOpts = {
        sheetSrc: seniorSet.sheet || "",
        sheetReady: useSeniorSheet,
        frameOrder: seniorSpMeta.frameOrder
      };
      const playerSpriteCtrl = useCustomPlayerSprite
        ? createSprite25DController(stageEl.querySelector("#t25-player-sprite"), playerSpMap, playerSpReady, playerSpMap.idle, playerSheetCtrlOpts)
        : null;
      const seniorSpriteCtrl = useCustomSeniorSprite
        ? createSprite25DController(stageEl.querySelector("#t25-senior-sprite"), seniorSpMap, seniorSpReady, seniorSrc, seniorSheetCtrlOpts)
        : null;

      function setPlayerAction(act) {
        if (playerEl) playerEl.dataset.action = act;
        if (playerSpriteCtrl) playerSpriteCtrl.setAction(act);
      }

      function setSeniorAction(act) {
        if (seniorEl) seniorEl.dataset.action = act;
        if (seniorSpriteCtrl) seniorSpriteCtrl.setAction(act);
      }

      /**
       * Socket-to-Socket 動態反算：將 CPR 精靈掌根錨點（sp25dMeta.anchors.cprHand）
       * 精準鎖定至病患實景圖上的胸骨接觸點（pt1Obj.cprChestSocket），
       * 不受換圖、精靈寬高比例、瀏覽器差異或視窗縮放影響。
       */
      function computeCprAnchorPos() {
        const fallbackFacing =
          pt1Obj && typeof pt1Obj.cprFacing === "number" ? pt1Obj.cprFacing : seniorCprFacing;
        const fallback = { x: seniorCpr.x, y: seniorCpr.y, facing: fallbackFacing };
        if (!frameEl || !seniorEl || !pt1Obj || !pt1Obj.cprChestSocket) return fallback;
        const ptImg = stageEl.querySelector(`#t25-pt-${pt1Obj.id} .t25-sprite-img`);
        const srWrap = seniorEl.querySelector(".t25-sprite-wrap");
        if (!ptImg || !srWrap) return fallback;
        const frRect = frameEl.getBoundingClientRect();
        const ptRect = ptImg.getBoundingClientRect();
        const srRect = srWrap.getBoundingClientRect();
        if (frRect.width < 40 || frRect.height < 40 || ptRect.width < 12 || srRect.width < 12) {
          return fallback;
        }

        const sock = pt1Obj.cprChestSocket;
        const chestX = ((ptRect.left - frRect.left + ptRect.width * sock.u) / frRect.width) * 100;
        const chestY = ((ptRect.top - frRect.top + ptRect.height * sock.v) / frRect.height) * 100;

        const curScale = parseFloat(seniorEl.style.getPropertyValue("--depth-scale")) || Arena25D.depthScale(seniorState.y, depthCurve);
        const baseW = (srRect.width / Math.max(0.2, curScale) / frRect.width) * 100;
        const baseH = (srRect.height / Math.max(0.2, curScale) / frRect.height) * 100;

        const hand = (seniorSpMeta.anchors && seniorSpMeta.anchors.cprHand) || { u: 0.619, v: 0.8845 };
        const groundRatio =
          seniorSpMeta.frameSize && seniorSpMeta.groundY
            ? seniorSpMeta.groundY / seniorSpMeta.frameSize
            : 0.9479;
        const facing = fallbackFacing;
        const effHandU = facing < 0 ? 1 - hand.u : hand.u;
        const effHandV = hand.v;

        let sy = chestY;
        let sx = chestX;
        for (let it = 0; it < 3; it++) {
          const targetScale = Arena25D.depthScale(sy, depthCurve);
          const sw = baseW * targetScale;
          const sh = baseH * targetScale;
          sy = chestY - (effHandV - groundRatio) * sh;
          sx = chestX - (effHandU - 0.5) * sw;
        }
        return {
          x: Arena25D.clamp(sx, 8, 92),
          y: Arena25D.clamp(sy, 20, 95),
          facing,
          chestX,
          chestY
        };
      }

      function measureCprSocketErrorPx() {
        if (!frameEl || !seniorEl || !pt1Obj || !pt1Obj.cprChestSocket) return null;
        if (seniorEl.dataset.action !== "cpr") return null;
        const ptImg = stageEl.querySelector(`#t25-pt-${pt1Obj.id} .t25-sprite-img`);
        const srWrap = seniorEl.querySelector(".t25-sprite-wrap");
        if (!ptImg || !srWrap) return null;
        const ptRect = ptImg.getBoundingClientRect();
        const srRect = srWrap.getBoundingClientRect();
        if (ptRect.width < 12 || srRect.width < 12) return null;
        const sock = pt1Obj.cprChestSocket;
        const chestPxX = ptRect.left + ptRect.width * sock.u;
        const chestPxY = ptRect.top + ptRect.height * sock.v;
        const hand = (seniorSpMeta.anchors && seniorSpMeta.anchors.cprHand) || { u: 0.619, v: 0.8845 };
        const effHandU = seniorState.facing < 0 ? 1 - hand.u : hand.u;
        const handPxX = srRect.left + srRect.width * effHandU;
        const handPxY = srRect.top + srRect.height * hand.v;
        return Number(Math.hypot(handPxX - chestPxX, handPxY - chestPxY).toFixed(2));
      }

      function resyncSeniorCprLock() {
        if (!prevRedA || seniorState.moving) return;
        const locked = computeCprAnchorPos();
        seniorState.x = locked.x;
        seniorState.y = locked.y;
        seniorState.facing = locked.facing;
        applySeniorTransform(true);
      }

      function desiredPlayerRestAction() {
        const activePt = patients.find((p) => p.id === sim.selectedPtId);
        if (!activePt) return "idle";
        return activePt.assessAction || "kneel";
      }

      function applyPlayerTransform() {
        if (!playerEl) return;
        playerEl.style.left = `${sim.playerX.toFixed(2)}%`;
        playerEl.style.top = `${sim.playerY.toFixed(2)}%`;
        playerEl.style.zIndex = String(Math.round(sim.playerY * 10) + 5);
        playerEl.style.setProperty("--depth-scale", depthScaleStr(sim.playerY));
        playerEl.classList.toggle("is-facing-left", sim.playerFacing < 0);
        playerEl.classList.toggle("is-walking", playerState.moving);
      }

      function applySeniorTransform(isCprNow) {
        if (!seniorEl) return;
        seniorEl.style.left = `${seniorState.x.toFixed(2)}%`;
        seniorEl.style.top = `${seniorState.y.toFixed(2)}%`;
        seniorEl.style.zIndex = String(getSeniorZ(Boolean(isCprNow && !seniorState.moving), seniorState.y));
        seniorEl.style.setProperty("--depth-scale", depthScaleStr(seniorState.y));
        seniorEl.classList.toggle("is-facing-left", seniorState.facing < 0);
        seniorEl.classList.toggle("is-walking", seniorState.moving);
      }

      function showFloorRipple(x, y) {
        if (!walkRipple || isReduced()) return;
        walkRipple.style.left = `${x}%`;
        walkRipple.style.top = `${y}%`;
        walkRipple.classList.remove("hidden", "is-pop");
        void walkRipple.offsetWidth;
        walkRipple.classList.add("is-pop");
      }

      // 地面雨滴漣漪與腳步微水花 Canvas（與主迴圈共用 rAF，精簡動畫模式自動關閉）
      const fxCtx = fxCanvas ? fxCanvas.getContext("2d") : null;
      const fxRipples = [];
      const fxSplashes = [];
      let fxRainCooldown = 0;

      function resizeFxCanvas() {
        if (!fxCanvas || !frameEl) return;
        const rect = frameEl.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pw = Math.round(rect.width * dpr);
        const ph = Math.round(rect.height * dpr);
        if (fxCanvas.width !== pw || fxCanvas.height !== ph) {
          fxCanvas.width = pw;
          fxCanvas.height = ph;
        }
      }

      function spawnFootSplash(xPct, yPct) {
        if (isReduced() || fxSplashes.length > 26) return;
        for (let i = 0; i < 3; i++) {
          fxSplashes.push({
            x: xPct + (Math.random() - 0.5) * 1.4,
            y: yPct + (Math.random() - 0.5) * 0.6,
            vx: (Math.random() - 0.5) * 6.5,
            vy: -(4 + Math.random() * 5),
            age: 0,
            life: 0.28 + Math.random() * 0.14
          });
        }
      }

      function renderFxLayer(dt) {
        if (!fxCtx || !fxCanvas) return;
        if (isReduced()) {
          if (fxRipples.length || fxSplashes.length) {
            fxRipples.length = 0;
            fxSplashes.length = 0;
            fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
          }
          return;
        }
        resizeFxCanvas();
        const w = fxCanvas.width;
        const h = fxCanvas.height;
        if (w <= 0 || h <= 0) return;
        fxCtx.clearRect(0, 0, w, h);

        fxRainCooldown -= dt;
        if (fxRainCooldown <= 0 && fxRipples.length < 14) {
          fxRainCooldown = 0.2 + Math.random() * 0.24;
          fxRipples.push({
            x: puddleZone.minX + Math.random() * (puddleZone.maxX - puddleZone.minX),
            y: puddleZone.minY + Math.random() * (puddleZone.maxY - puddleZone.minY),
            age: 0,
            life: 0.65 + Math.random() * 0.35,
            maxR: 0.9 + Math.random() * 1.0
          });
        }

        for (let i = fxRipples.length - 1; i >= 0; i--) {
          const rp = fxRipples[i];
          rp.age += dt;
          if (rp.age >= rp.life) {
            fxRipples.splice(i, 1);
            continue;
          }
          const p = rp.age / rp.life;
          const alpha = (1 - p) * 0.34;
          const rx = (rp.maxR * (0.25 + p * 0.95) * w) / 100;
          const ry = rx * 0.42;
          fxCtx.beginPath();
          fxCtx.ellipse((rp.x / 100) * w, (rp.y / 100) * h, rx, ry, 0, 0, Math.PI * 2);
          fxCtx.strokeStyle = `rgba(210, 232, 248, ${alpha.toFixed(3)})`;
          fxCtx.lineWidth = Math.max(1, w * 0.0014);
          fxCtx.stroke();
        }

        for (let j = fxSplashes.length - 1; j >= 0; j--) {
          const spDot = fxSplashes[j];
          spDot.age += dt;
          if (spDot.age >= spDot.life) {
            fxSplashes.splice(j, 1);
            continue;
          }
          spDot.x += spDot.vx * dt;
          spDot.y += spDot.vy * dt;
          spDot.vy += 28 * dt;
          const alpha = (1 - spDot.age / spDot.life) * 0.65;
          fxCtx.fillStyle = `rgba(218, 238, 255, ${alpha.toFixed(3)})`;
          fxCtx.beginPath();
          fxCtx.arc((spDot.x / 100) * w, (spDot.y / 100) * h, Math.max(1.2, w * 0.0022), 0, Math.PI * 2);
          fxCtx.fill();
        }
      }

      function movePlayerTo(tx, ty, showRipple, arriveFacing, ignoreObsId) {
        const plan = Arena25D.planPath(
          { x: sim.playerX, y: sim.playerY },
          { x: tx, y: ty },
          walkablePoly,
          getDynamicObstacles(),
          ignoreObsId || null
        );
        clampedLastClick = plan.clamped;
        if (showRipple) showFloorRipple(plan.goal.x, plan.goal.y);

        const dist = Math.hypot(plan.goal.x - sim.playerX, plan.goal.y - sim.playerY);
        if (isReduced() || dist < 1.0) {
          sim.playerX = plan.goal.x;
          sim.playerY = plan.goal.y;
          if (typeof arriveFacing === "number" && arriveFacing !== 0) {
            sim.playerFacing = arriveFacing < 0 ? -1 : 1;
          } else if (Math.abs(plan.goal.x - sim.playerX) > 0.4) {
            sim.playerFacing = plan.goal.x < sim.playerX ? -1 : 1;
          }
          playerState.path = [];
          playerState.moving = false;
          playerState.arriveFacing = null;
          applyPlayerTransform();
          setPlayerAction(desiredPlayerRestAction());
          return;
        }

        playerState.path = plan.waypoints;
        playerState.arriveFacing = typeof arriveFacing === "number" && arriveFacing !== 0 ? arriveFacing : null;
        playerState.moving = true;
        setPlayerAction("run");
        applyPlayerTransform();
      }

      function dispatchSeniorTo(targetX, targetY, arriveAction, arriveFacing, ignoreObsId) {
        const plan = Arena25D.planPath(
          { x: seniorState.x, y: seniorState.y },
          { x: targetX, y: targetY },
          walkablePoly,
          getDynamicObstacles(),
          ignoreObsId || "pt1_ohca"
        );
        const dist = Math.hypot(plan.goal.x - seniorState.x, plan.goal.y - seniorState.y);
        if (isReduced() || dist < 1.0) {
          seniorState.x = targetX;
          seniorState.y = targetY;
          seniorState.facing = arriveFacing;
          seniorState.path = [];
          seniorState.moving = false;
          seniorState.arriveAction = arriveAction;
          seniorState.arriveFacing = arriveFacing;
          if (seniorEl) seniorEl.classList.toggle("is-cpr-active", arriveAction === "cpr");
          applySeniorTransform(arriveAction === "cpr");
          setSeniorAction(arriveAction);
          return;
        }
        // 終點精確落於目標（如胸骨旁 CPR 站位）
        const wps = plan.waypoints.slice();
        wps[wps.length - 1] = { x: targetX, y: targetY };
        seniorState.path = wps;
        seniorState.arriveAction = arriveAction;
        seniorState.arriveFacing = arriveFacing;
        seniorState.moving = true;
        if (seniorEl) seniorEl.classList.remove("is-cpr-active");
        setSeniorAction("run");
        applySeniorTransform(false);
      }

      // 主 rAF 連續移動與特效迴圈
      let rafId = null;
      let lastRafTs = 0;

      function stepArenaFrame(ts) {
        if (!stageEl.contains(frameEl)) {
          rafId = null;
          return;
        }
        const dt = lastRafTs ? Math.min(0.05, Math.max(0.004, (ts - lastRafTs) / 1000)) : 0.016;
        lastRafTs = ts;

        // 1. 玩家連續移動（優先讀鍵盤長按，否則跑點擊導航航點）
        let kdx = 0;
        let kdy = 0;
        if (keysDown.has("ArrowLeft") || keysDown.has("a") || keysDown.has("A")) kdx -= 1;
        if (keysDown.has("ArrowRight") || keysDown.has("d") || keysDown.has("D")) kdx += 1;
        if (keysDown.has("ArrowUp") || keysDown.has("w") || keysDown.has("W")) kdy -= 1;
        if (keysDown.has("ArrowDown") || keysDown.has("s") || keysDown.has("S")) kdy += 1;

        if (kdx !== 0 || kdy !== 0) {
          playerState.path = [];
          const len = Math.hypot(kdx, kdy) || 1;
          const speedX = 32;
          const speedY = 23;
          const candX = sim.playerX + (kdx / len) * speedX * dt;
          const candY = sim.playerY + (kdy / len) * speedY * dt;
          const obsPush = Arena25D.resolveObstacles(candX, candY, getDynamicObstacles(), null);
          const cl = Arena25D.clampToWalkable(obsPush.x, obsPush.y, walkablePoly);
          if (Math.abs(kdx) > 0.01) sim.playerFacing = kdx < 0 ? -1 : 1;
          sim.playerX = cl.x;
          sim.playerY = cl.y;
          playerState.moving = true;
          setPlayerAction("run");
          applyPlayerTransform();

          playerState.splashCd -= dt;
          if (playerState.splashCd <= 0) {
            playerState.splashCd = 0.14;
            spawnFootSplash(sim.playerX, sim.playerY);
          }

          // 鍵盤走近傷患自動展開評估卡（11.5% 內）
          let nearPt = null;
          let nearDist = 11.5;
          patients.forEach((pt) => {
            const isG = Boolean(pt.greenWalkPos && sim.assigned && sim.assigned[pt.id] === "green");
            const d = Math.hypot(
              sim.playerX - (isG ? pt.greenWalkPos.x : pt.x),
              sim.playerY - (isG ? pt.greenWalkPos.y : pt.y)
            );
            if (d < nearDist) {
              nearDist = d;
              nearPt = pt;
            }
          });
          if (nearPt && sim.selectedPtId !== nearPt.id) {
            sim.selectedPtId = nearPt.id;
            sim.obsKind = "ok";
            sim.obsNote = `${nearPt.name}：${nearPt.findings}`;
            syncSceneEntities();
            renderControls();
          }
        } else if (playerState.path.length > 0) {
          const wp = playerState.path[0];
          const dx = wp.x - sim.playerX;
          const dy = wp.y - sim.playerY;
          const dist = Math.hypot(dx, dy);
          const stepDist = 48 * dt;
          if (Math.abs(dx) > 0.25) sim.playerFacing = dx < 0 ? -1 : 1;
          if (dist <= stepDist) {
            sim.playerX = wp.x;
            sim.playerY = wp.y;
            playerState.path.shift();
          } else {
            sim.playerX += (dx / dist) * stepDist;
            sim.playerY += (dy / dist) * stepDist;
          }
          if (playerState.path.length === 0) {
            playerState.moving = false;
            if (playerState.arriveFacing !== null) {
              sim.playerFacing = playerState.arriveFacing < 0 ? -1 : 1;
              playerState.arriveFacing = null;
            }
            setPlayerAction(desiredPlayerRestAction());
          } else {
            playerState.moving = true;
            setPlayerAction("run");
            playerState.splashCd -= dt;
            if (playerState.splashCd <= 0) {
              playerState.splashCd = 0.13;
              spawnFootSplash(sim.playerX, sim.playerY);
            }
          }
          applyPlayerTransform();
        } else if (playerState.moving) {
          playerState.moving = false;
          setPlayerAction(desiredPlayerRestAction());
          applyPlayerTransform();
        }

        // 2. 老顧奔赴紅 A 壓胸平滑路徑
        if (seniorState.path.length > 0) {
          const swp = seniorState.path[0];
          const sdx = swp.x - seniorState.x;
          const sdy = swp.y - seniorState.y;
          const sdist = Math.hypot(sdx, sdy);
          const sStep = 50 * dt;
          if (Math.abs(sdx) > 0.25) seniorState.facing = sdx < 0 ? -1 : 1;
          if (sdist <= sStep) {
            seniorState.x = swp.x;
            seniorState.y = swp.y;
            seniorState.path.shift();
          } else {
            seniorState.x += (sdx / sdist) * sStep;
            seniorState.y += (sdy / sdist) * sStep;
          }
          if (seniorState.path.length === 0) {
            seniorState.moving = false;
            if (seniorState.arriveAction === "cpr") {
              const locked = computeCprAnchorPos();
              seniorState.x = locked.x;
              seniorState.y = locked.y;
              seniorState.facing = locked.facing;
            } else {
              seniorState.facing = seniorState.arriveFacing;
            }
            if (seniorEl) seniorEl.classList.toggle("is-cpr-active", seniorState.arriveAction === "cpr");
            setSeniorAction(seniorState.arriveAction);
            applySeniorTransform(seniorState.arriveAction === "cpr");
          } else {
            seniorState.moving = true;
            seniorState.splashCd -= dt;
            if (seniorState.splashCd <= 0) {
              seniorState.splashCd = 0.14;
              spawnFootSplash(seniorState.x, seniorState.y);
            }
            applySeniorTransform(false);
          }
        }

        // 3. 地面雨滴漣漪與腳步水花繪製
        renderFxLayer(dt);

        rafId = requestAnimationFrame(stepArenaFrame);
      }

      function syncSceneEntities() {
        const assigned = sim.assigned || {};
        const taggedCount = patients.filter((p) => Boolean(assigned[p.id])).length;
        const confirmZero = Boolean(sim.confirmZero && taggedCount === 0);

        // 頂欄標題（學員模式嚴格隱藏分母）
        if (statusTitleEl) {
          statusTitleEl.textContent = opts.showHints
            ? `${cfg.bannerTitle || "2.5D 現場移動檢傷"}（教官提示：已掛牌 ${taggedCount}/${patients.length}${sim.crowdDirected ? "・已導綠區" : "・未導路邊群眾"}）`
            : `${cfg.bannerTitle || "2.5D 現場移動檢傷"}（已掛牌 ${taggedCount} 位）`;
        }
        if (topBarEl) {
          topBarEl.classList.toggle(
            "is-complete",
            Boolean(opts.showHints && taggedCount === patients.length && sim.crowdDirected)
          );
        }
        const submitLabel = confirmZero
          ? "尚未為任何傷患掛牌，再點一次直接送出 →"
          : cfg.submitLabel || "確認檢傷與分流結果 →";
        if (topSubmitBtn) {
          topSubmitBtn.textContent = submitLabel;
          topSubmitBtn.classList.toggle("is-confirm-warn", confirmZero);
        }

        // 更新主角深度比例與非移動時的站立／單膝跪地處置姿態
        if (playerEl) {
          applyPlayerTransform();
          if (!playerState.moving && keysDown.size === 0) {
            setPlayerAction(desiredPlayerRestAction());
          }
        }

        // 同步各傷患狀態、浮動牌卡與 pt4 走往綠區動態
        patients.forEach((pt) => {
          const el = stageEl.querySelector(`#t25-pt-${pt.id}`);
          const badgeSlot = stageEl.querySelector(`#t25-badge-${pt.id}`);
          if (!el) return;
          const tagId = assigned[pt.id];
          const tagObj = tagId ? tagMap[tagId] : null;
          const isSel = sim.selectedPtId === pt.id;
          const isHint = Boolean(opts.showHints && !tagObj);

          el.classList.toggle("is-selected", isSel);
          el.classList.toggle("is-tagged", Boolean(tagObj));
          el.classList.toggle("is-inst-hint", isHint);

          if (badgeSlot) {
            badgeSlot.innerHTML = tagObj
              ? `<span class="triage-tag-pill t25-float-tag tone-${tagObj.tone}">${tagObj.shortLabel}</span>`
              : "";
          }

          if (pt.greenWalkPos) {
            const isGreenNow = tagId === "green";
            const tx = isGreenNow ? pt.greenWalkPos.x : pt.x;
            const ty = isGreenNow ? pt.greenWalkPos.y : pt.y;
            const dur = isReduced() ? 0 : 720;
            el.style.transitionDuration = `${dur}ms`;
            el.style.left = `${tx}%`;
            el.style.top = `${ty}%`;
            el.style.zIndex = String(Math.round(ty * 10));
            el.style.setProperty("--depth-scale", depthScaleStr(ty));
            if (isGreenNow !== prevPt4Green) {
              prevPt4Green = isGreenNow;
              el.classList.toggle("is-facing-left", isGreenNow);
              if (pt4WalkTimer) clearTimeout(pt4WalkTimer);
              if (dur > 0) {
                el.classList.add("is-walking");
                pt4WalkTimer = setTimeout(() => {
                  el.classList.remove("is-walking");
                  pt4WalkTimer = null;
                }, dur);
              }
            }
          } else {
            el.style.setProperty("--depth-scale", depthScaleStr(pt.y));
          }
        });

        // 同步路邊輕傷群眾：引導後實際轉身走向左側騎樓綠區
        if (crowd) {
          const crowdEl = stageEl.querySelector("#t25-crowd");
          const crowdBadge = stageEl.querySelector("#t25-badge-crowd");
          if (crowdEl) {
            const isCrowdSel = sim.selectedPtId === crowd.id;
            const isCrowdHint = Boolean(opts.showHints && !sim.crowdDirected);
            crowdEl.classList.toggle("is-selected", isCrowdSel);
            crowdEl.classList.toggle("is-crowd-done", Boolean(sim.crowdDirected));
            crowdEl.classList.toggle("is-pacing", !sim.crowdDirected);
            crowdEl.classList.toggle("is-inst-hint", isCrowdHint);
            const cx = sim.crowdDirected ? crowd.greenPos.x : crowd.x;
            const cy = sim.crowdDirected ? crowd.greenPos.y : crowd.y;
            const dur = isReduced() ? 0 : 880;
            crowdEl.style.transitionDuration = `${dur}ms`;
            crowdEl.style.left = `${cx}%`;
            crowdEl.style.top = `${cy}%`;
            crowdEl.style.zIndex = String(Math.round(cy * 10));
            crowdEl.style.setProperty("--depth-scale", depthScaleStr(cy));
            if (Boolean(sim.crowdDirected) !== prevCrowdDir) {
              prevCrowdDir = Boolean(sim.crowdDirected);
              crowdEl.classList.toggle("is-facing-left", prevCrowdDir);
              if (crowdWalkTimer) clearTimeout(crowdWalkTimer);
              if (dur > 0) {
                crowdEl.classList.add("is-walking");
                crowdWalkTimer = setTimeout(() => {
                  crowdEl.classList.remove("is-walking");
                  crowdWalkTimer = null;
                }, dur);
              }
            }
            if (crowdBadge) {
              crowdBadge.innerHTML = sim.crowdDirected
                ? `<span class="equip-done-pill t25-float-tag" aria-hidden="true">${SVG_CHECK}${crowd.doneTag || "已引導綠區"}</span>`
                : "";
            }
          }
        }

        // 同步老顧動態反應：只要傷患 1 標為紅 A，老顧即繞柱奔至胸骨 Socket 精準展開 110 BPM 壓胸復甦
        const isRedANow = Boolean(assigned.pt1_ohca === "red_a");
        if (seniorEl) {
          if (isRedANow !== prevRedA) {
            prevRedA = isRedANow;
            if (isRedANow) {
              const locked = computeCprAnchorPos();
              dispatchSeniorTo(locked.x, locked.y, "cpr", locked.facing, "pt1_ohca");
            } else {
              dispatchSeniorTo(seniorStart.x, seniorStart.y, "idle", 1, "pt1_ohca");
            }
          } else if (!seniorState.moving) {
            if (isRedANow) {
              const locked = computeCprAnchorPos();
              seniorState.x = locked.x;
              seniorState.y = locked.y;
              seniorState.facing = locked.facing;
            } else {
              seniorState.facing = 1;
            }
            seniorEl.classList.toggle("is-cpr-active", isRedANow);
            applySeniorTransform(isRedANow);
            setSeniorAction(isRedANow ? "cpr" : "idle");
          }
          if (seniorTagEl) {
            seniorTagEl.textContent = isRedANow ? "紅 A 壓胸" : "老顧";
            seniorTagEl.classList.toggle("is-cpr", isRedANow);
          }
        }

        // 左側騎樓安全綠區標誌僅在分流移動後才浮現（零事前破題）
        if (greenZoneMark) {
          const hasGreenMoved = Boolean(sim.crowdDirected || assigned.pt4_minor === "green");
          greenZoneMark.classList.toggle("hidden", !hasGreenMoved);
        }
      }

      function renderControls() {
        const assigned = sim.assigned || {};
        const taggedCount = patients.filter((p) => Boolean(assigned[p.id])).length;
        const activePt = patients.find((p) => p.id === sim.selectedPtId) || null;
        const confirmZero = Boolean(sim.confirmZero && taggedCount === 0);
        const submitLabel = confirmZero
          ? "尚未為任何傷患掛牌，再點一次直接送出 →"
          : cfg.submitLabel || "確認檢傷與分流結果 →";

        choicesEl.innerHTML = "";
        const panel = document.createElement("div");
        panel.className = "triage-control-panel";

        if (activePt) {
          const curTagId = assigned[activePt.id] || "";
          const pickerBtns = tags
            .map((t) => {
              const isPicked = curTagId === t.id;
              return `
                <button type="button"
                  class="triage-tag-btn tone-${t.tone} ${isPicked ? "is-active" : ""}"
                  data-pick-tag="${t.id}"
                  aria-pressed="${isPicked ? "true" : "false"}">
                  <span class="triage-dot tone-${t.tone}" aria-hidden="true"></span>
                  <span>${t.label}</span>
                </button>
              `;
            })
            .join("");

          panel.innerHTML = `
            <div class="triage-inspector-card">
              <div class="triage-inspector-head">
                <strong>${activePt.name}</strong>
                <span class="triage-inspector-state">${curTagId && tagMap[curTagId] ? `目前掛牌：${tagMap[curTagId].label}` : "尚未掛牌"}</span>
              </div>
              <p class="triage-findings-text">${activePt.findings}</p>
              ${opts.showHints && activePt.instructorHint ? `<div class="choice-hint">[教官提詞] ${activePt.instructorHint}</div>` : ""}
              <div class="triage-tag-picker" role="group" aria-label="為 ${activePt.name} 選擇檢傷牌">${pickerBtns}</div>
            </div>
            <div class="triage-footer-row">
              <span class="triage-progress-note">點擊場上其他人物走過去檢傷（桌機亦可按 WASD／方向鍵走動），或確認結果</span>
              <button type="button" class="primary-btn scene-footer-next ${confirmZero ? "is-confirm-warn" : ""}" id="btn-triage-footer-submit">${submitLabel}</button>
            </div>
          `;
        } else {
          panel.innerHTML = `
            <div class="scene-inspect-footer-row">
              <div class="scene-inspect-log is-${sim.obsKind || "neutral"}" id="triage-obs-strip" role="status" aria-live="polite">
                <span class="scene-log-tag">${sim.selectedPtId === (crowd && crowd.id) ? "分流管制" : "現場移動"}</span>
                <span class="scene-log-text">${sim.obsNote || cfg.defaultNote || ""}</span>
              </div>
              <button type="button" class="primary-btn scene-footer-next ${confirmZero ? "is-confirm-warn" : ""}" id="btn-triage-footer-submit">${submitLabel}</button>
            </div>
          `;
        }
        choicesEl.appendChild(panel);

        panel.querySelectorAll("[data-pick-tag]").forEach((tbtn) => {
          tbtn.addEventListener("click", () => {
            if (!activePt) return;
            sim.confirmZero = false;
            const pickedTag = tbtn.dataset.pickTag;
            sim.assigned[activePt.id] = pickedTag;
            if (activePt.id === "pt1_ohca" && pickedTag === "red_a") {
              sim.obsKind = "ok";
              sim.obsNote = "已將 1 號阿伯掛上「紅 A」！老顧立刻快步衝上前展開高品質壓胸復甦！";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statUp");
            } else if (activePt.id === "pt4_minor" && pickedTag === "green") {
              sim.obsKind = "ok";
              sim.obsNote = "已將 4 號輕傷年輕人掛上「綠」牌，他立刻依指示步行前往左側騎樓安全綠區候診！";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("equip");
            } else {
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("equip");
            }
            syncSceneEntities();
            renderControls();
          });
        });

        const botSub = panel.querySelector("#btn-triage-footer-submit");
        if (botSub) botSub.addEventListener("click", submitHandler);
      }

      function selectPatient(pt) {
        if (!pt) return;
        sim.confirmZero = false;
        sim.selectedPtId = pt.id;
        const isGreen = Boolean(pt.greenWalkPos && sim.assigned && sim.assigned[pt.id] === "green");
        const ptX = isGreen ? pt.greenWalkPos.x : pt.x;
        const standX = isGreen ? Arena25D.clamp(pt.greenWalkPos.x + 9, 12, 88) : pt.standX || pt.x - 10;
        const standY = isGreen ? Arena25D.clamp(pt.greenWalkPos.y + 3, 38, 88) : pt.standY || pt.y + 3;
        const arriveFacing = isGreen
          ? ptX >= standX ? 1 : -1
          : typeof pt.standFacing === "number"
          ? pt.standFacing
          : ptX >= standX
          ? 1
          : -1;
        movePlayerTo(standX, standY, false, arriveFacing, pt.id);
        sim.obsKind = "ok";
        sim.obsNote = `${pt.name}：${pt.findings}`;
        if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
        syncSceneEntities();
        renderControls();
      }

      function directCrowd() {
        if (!crowd) return;
        sim.confirmZero = false;
        sim.selectedPtId = crowd.id;
        const targetX = sim.crowdDirected ? crowd.greenPos.x : crowd.x;
        const standX = sim.crowdDirected ? Arena25D.clamp(crowd.greenPos.x + 10, 12, 88) : crowd.standX || crowd.x - 11;
        const standY = sim.crowdDirected ? Arena25D.clamp(crowd.greenPos.y + 3, 38, 88) : crowd.standY || crowd.y + 2;
        const arriveFacing = targetX >= standX ? 1 : -1;
        movePlayerTo(standX, standY, false, arriveFacing, null);
        if (!sim.crowdDirected) {
          sim.crowdDirected = true;
          sim.obsKind = "ok";
          sim.obsNote = crowd.actionNote || crowd.obsText;
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statUp");
        } else {
          sim.obsKind = "ok";
          sim.obsNote = "這群輕傷民眾已移往左側騎樓安全綠區坐好登記，不會湧向馬路攔車塞爆急診。";
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
        }
        syncSceneEntities();
        renderControls();
      }

      function submitHandler() {
        const assigned = sim.assigned || {};
        const taggedCount = patients.filter((p) => Boolean(assigned[p.id])).length;
        if (taggedCount === 0 && !opts.isInstructor && !sim.confirmZero) {
          sim.confirmZero = true;
          sim.selectedPtId = null;
          sim.obsKind = "warn";
          sim.obsNote = "你尚未為場上任何傷患掛上檢傷牌；若確定直接送出，請再點一次確認按鈕。";
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
          syncSceneEntities();
          renderControls();
          return;
        }
        sim.confirmZero = false;
        clearTimers();
        if (typeof opts.onSubmit === "function") {
          opts.onSubmit({
            assigned: Object.assign({}, sim.assigned),
            crowdDirected: Boolean(sim.crowdDirected)
          });
        }
      }

      if (topSubmitBtn) topSubmitBtn.addEventListener("click", submitHandler);

      // 點擊場上人物或空地走位
      if (frameEl) {
        frameEl.addEventListener("contextmenu", (e) => e.preventDefault());
        frameEl.addEventListener("click", (e) => {
          const ptBtn = e.target.closest("[data-triage-pt]");
          if (ptBtn) {
            e.stopPropagation();
            const pt = patients.find((x) => x.id === ptBtn.dataset.triagePt);
            selectPatient(pt);
            return;
          }
          const crBtn = e.target.closest("[data-triage-crowd]");
          if (crBtn) {
            e.stopPropagation();
            directCrowd();
            return;
          }
          const rect = frameEl.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const relX = ((e.clientX - rect.left) / rect.width) * 100;
            const relY = ((e.clientY - rect.top) / rect.height) * 100;
            movePlayerTo(relX, relY, true, null, null);
            sim.selectedPtId = null;
            sim.obsKind = "neutral";
            sim.obsNote = clampedLastClick
              ? "你停步於遮雨騎樓安全界線內（勿跨出緣石進入積水車道或撞牆）——點選防水墊上傷患或路邊人群即可檢傷與分流。"
              : cfg.missNote || "你跨步在騎樓收集點內巡走——直接點選場上每位傷患或路邊人群即可靠近檢傷與分流。";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            syncSceneEntities();
            renderControls();
          }
        });

        // 唯讀除錯介面（供自動化 E2E 驗證多邊形邊界、Sprite Sheet、零漂移尺寸與胸骨掌根誤差）
        frameEl.__arena25dDebug = () => ({
          playerX: Number(sim.playerX.toFixed(2)),
          playerY: Number(sim.playerY.toFixed(2)),
          playerAction: playerEl ? playerEl.dataset.action : "",
          playerMoving: playerState.moving,
          seniorX: Number(seniorState.x.toFixed(2)),
          seniorY: Number(seniorState.y.toFixed(2)),
          seniorAction: seniorEl ? seniorEl.dataset.action : "",
          seniorMoving: seniorState.moving,
          usingSheet: usePlayerSheet,
          usingSeniorSheet: useSeniorSheet,
          isNormalized: isPlayerNormalized,
          isSeniorNormalized: isSeniorNormalized,
          playerSpriteSet: playerSet.activeSetKey,
          seniorSpriteSet: seniorSet.activeSetKey,
          clampedLastClick: clampedLastClick,
          inPolygon: Arena25D.isPointInPolygon(sim.playerX, sim.playerY, walkablePoly),
          cprSocketErrorPx: measureCprSocketErrorPx()
        });
      }

      // 桌機鍵盤平滑連續走位支援（長按 WASD / 方向鍵 60fps 滑行＋Enter/Space 互動最近人物）
      const MOVE_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "w", "W", "a", "A", "s", "S", "d", "D"]);
      const onArenaKeyDown = (e) => {
        if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
        if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
        if (!stageEl.contains(frameEl)) return;

        const key = e.key;
        if (MOVE_KEYS.has(key)) {
          e.preventDefault();
          e.stopPropagation();
          if (isReduced()) {
            const step = 4.2;
            const dx = key === "ArrowLeft" || key === "a" || key === "A" ? -step : key === "ArrowRight" || key === "d" || key === "D" ? step : 0;
            const dy = key === "ArrowUp" || key === "w" || key === "W" ? -step : key === "ArrowDown" || key === "s" || key === "S" ? step : 0;
            movePlayerTo(sim.playerX + dx, sim.playerY + dy, false, dx !== 0 ? (dx < 0 ? -1 : 1) : null, null);
          } else {
            keysDown.add(key);
          }
          return;
        }
        if (key === "Enter" || key === " ") {
          let bestDist = 18;
          let bestTarget = null;
          patients.forEach((pt) => {
            const isG = Boolean(pt.greenWalkPos && sim.assigned && sim.assigned[pt.id] === "green");
            const tx = isG ? pt.greenWalkPos.x : pt.x;
            const ty = isG ? pt.greenWalkPos.y : pt.y;
            const d = Math.hypot(sim.playerX - tx, sim.playerY - ty);
            if (d < bestDist) {
              bestDist = d;
              bestTarget = { kind: "pt", item: pt };
            }
          });
          if (crowd) {
            const cx = sim.crowdDirected ? crowd.greenPos.x : crowd.x;
            const cy = sim.crowdDirected ? crowd.greenPos.y : crowd.y;
            const d = Math.hypot(sim.playerX - cx, sim.playerY - cy);
            if (d < bestDist) {
              bestDist = d;
              bestTarget = { kind: "crowd" };
            }
          }
          if (bestTarget) {
            e.preventDefault();
            e.stopPropagation();
            if (bestTarget.kind === "pt") selectPatient(bestTarget.item);
            else directCrowd();
          }
        }
      };

      const onArenaKeyUp = (e) => {
        keysDown.delete(e.key);
      };
      const onArenaBlur = () => {
        keysDown.clear();
      };

      const onArenaResize = () => {
        resyncSeniorCprLock();
      };
      const pt1ImgEl = pt1Obj ? stageEl.querySelector(`#t25-pt-${pt1Obj.id} .t25-sprite-img`) : null;
      if (pt1ImgEl) {
        pt1ImgEl.addEventListener("load", onArenaResize);
      }
      let arenaResizeObs = null;
      if (typeof ResizeObserver === "function" && frameEl) {
        arenaResizeObs = new ResizeObserver(() => resyncSeniorCprLock());
        arenaResizeObs.observe(frameEl);
      }
      window.addEventListener("resize", onArenaResize);

      document.addEventListener("keydown", onArenaKeyDown, true);
      document.addEventListener("keyup", onArenaKeyUp, true);
      window.addEventListener("blur", onArenaBlur);
      rafId = requestAnimationFrame(stepArenaFrame);

      activeCleanupFn = () => {
        document.removeEventListener("keydown", onArenaKeyDown, true);
        document.removeEventListener("keyup", onArenaKeyUp, true);
        window.removeEventListener("blur", onArenaBlur);
        window.removeEventListener("resize", onArenaResize);
        if (pt1ImgEl) pt1ImgEl.removeEventListener("load", onArenaResize);
        if (arenaResizeObs) arenaResizeObs.disconnect();
        keysDown.clear();
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        if (crowdWalkTimer) clearTimeout(crowdWalkTimer);
        if (pt4WalkTimer) clearTimeout(pt4WalkTimer);
        if (playerSpriteCtrl) playerSpriteCtrl.destroy();
        if (seniorSpriteCtrl) seniorSpriteCtrl.destroy();
      };

      syncSceneEntities();
      renderControls();
    }

    /**
     * 機關 ⑦：卷十跨機關 2.5D 戰術活地圖（renderTactical25DSim — 暖區滾動 T 字隊形 ／ 冷區接駁指揮點）
     * - 完整啟用三組實圖精靈集：emt（主角 7 幀）＋ gu（老顧 7 幀）＋ v10（快打前鋒／快打後衛／胸傷傷患／倒地露械）
     * - 警消線（warmzone_rolling_t）：3 前鋒＋1 後衛快打警戒員警動態跟隨構成滾動 T 字武力保護圈（pointer-events: none 防誤觸）
     * - 協勤線（coldzone_transfer）：嚴守無防彈裝備不入暖區紅線，於外圍冷區雨棚接駁點與老顧、警衛協作接手紅標傷患與單向後送
     * - 嚴守零劇透：學員模式無 `?` 標記、無紅綠破題、隱藏分母，隨時可送出並三級評量；所有計時器與監聽於離開節點自動清理
     */
    function renderTactical25DSim(stageEl, choicesEl, opts) {
      if (!stageEl || !choicesEl || !opts || !opts.config) return;
      clearTimers();

      const cfg = opts.config;
      const sim = opts.simState || {};
      const roleTier = opts.roleTier || "emt";
      const targets = Array.isArray(cfg.targets) ? cfg.targets : [];
      const arenaCfg = cfg.arena25d || {};
      const walkablePoly = Array.isArray(arenaCfg.walkablePolygon) ? arenaCfg.walkablePolygon : null;
      const staticPillars = Array.isArray(arenaCfg.pillars) ? arenaCfg.pillars : [];
      const depthCurve = arenaCfg.depthCurve || { minY: 24, maxY: 92, minScale: 0.72, maxScale: 1.04 };
      const mode = cfg.mode || "warmzone_rolling_t";
      const isWarm = mode === "warmzone_rolling_t";

      const isReduced = () => Boolean(window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion());
      const depthScaleStr = (y) => String(Arena25D.depthScale(y, depthCurve));

      if (!Array.isArray(sim.steps)) sim.steps = [];
      if (!sim.doneTargets) sim.doneTargets = {};
      if (!sim.actionOrders) sim.actionOrders = {};
      if (typeof sim.selectedTargetId === "undefined") sim.selectedTargetId = null;
      if (typeof sim.confirmZero !== "boolean") sim.confirmZero = false;
      if (typeof sim.obsKind !== "string") sim.obsKind = "neutral";
      if (typeof sim.obsNote !== "string") {
        sim.obsNote =
          (cfg.defaultNoteByRole && cfg.defaultNoteByRole[roleTier]) ||
          cfg.defaultNote ||
          "點擊場上目標或地面走位，依序完成現場處置。";
      }

      const startPos = cfg.playerStart || { x: 20, y: 74 };
      const initClamped = Arena25D.clampToWalkable(
        typeof sim.playerX === "number" ? sim.playerX : startPos.x,
        typeof sim.playerY === "number" ? sim.playerY : startPos.y,
        walkablePoly
      );
      sim.playerX = initClamped.x;
      sim.playerY = initClamped.y;
      if (typeof sim.playerFacing !== "number") sim.playerFacing = 1;

      const seniorInit = cfg.seniorStart || (isWarm ? { x: 14, y: 78 } : { x: 24, y: 40 });
      const seniorState = {
        x: typeof sim.seniorX === "number" ? sim.seniorX : seniorInit.x,
        y: typeof sim.seniorY === "number" ? sim.seniorY : seniorInit.y,
        facing: 1,
        action: "idle"
      };

      const rawSpriteSets = (opts.spriteSets && typeof opts.spriteSets === "object") ? opts.spriteSets : {};
      const legacyFallback = {
        sprites25d: opts.sprites25d || {},
        sprites25dReady: opts.sprites25dReady || {},
        sprites25dSheet: opts.sprites25dSheet || "",
        sprites25dSheetReady: Boolean(opts.sprites25dSheetReady),
        sprites25dMeta: opts.sprites25dMeta || {}
      };
      const playerSet = resolveSpriteSet(cfg.playerSpriteSet || "emt", rawSpriteSets, legacyFallback);
      const seniorSet = resolveSpriteSet(cfg.seniorSpriteSet || "gu", rawSpriteSets, legacyFallback);
      const v10Set = resolveSpriteSet("v10", rawSpriteSets, legacyFallback);

      const usePlayerSheet = Boolean(playerSet.sheetReady && playerSet.sheet);
      const useSeniorSheet = Boolean(seniorSet.sheetReady && seniorSet.sheet);
      const playerFallback = (opts.sprites && opts.sprites.playerFallback) || "assets/characters/player_avatar.png";
      const seniorFallback = (opts.sprites && opts.sprites.seniorFallback) || "assets/characters/senior_calm.png";

      function getV10FrameSrc(frameKey) {
        if (v10Set && v10Set.ready && v10Set.ready[frameKey] && v10Set.frames && v10Set.frames[frameKey]) {
          return v10Set.frames[frameKey];
        }
        return `assets/sprites/v10_sp_${frameKey}.png`;
      }

      // 預載 v10 精靈圖
      ["police_guard", "police_rear", "pt_chest", "pt_armed"].forEach((fk) => {
        preloadSpriteUrl(getV10FrameSrc(fk));
      });

      // 滾動 T 字警戒隊形（3 前鋒＋1 後衛）或冷區警戒員警初始位置
      const escortSlots = Array.isArray(cfg.escorts) && cfg.escorts.length > 0
        ? cfg.escorts.map((e, i) => ({
            id: e.id || `escort_${i}`,
            role: e.role || "lead",
            frameKey: e.frameKey || (e.role === "rear" ? "police_rear" : "police_guard"),
            dx: typeof e.dx === "number" ? e.dx : 0,
            dy: typeof e.dy === "number" ? e.dy : 0,
            fixedX: typeof e.fixedX === "number" ? e.fixedX : null,
            fixedY: typeof e.fixedY === "number" ? e.fixedY : null,
            facing: typeof e.facing === "number" ? e.facing : 1,
            x: typeof e.fixedX === "number" ? e.fixedX : sim.playerX + (e.dx || 0),
            y: typeof e.fixedY === "number" ? e.fixedY : sim.playerY + (e.dy || 0)
          }))
        : isWarm
        ? [
            {
              id: "srg_l1",
              role: "lead",
              frameKey: "police_guard",
              dx: 11,
              dy: -8,
              fixedX: null,
              fixedY: null,
              facing: 1,
              x: Arena25D.clamp(sim.playerX + 11, 5, 95),
              y: Arena25D.clamp(sim.playerY - 8, 24, 93)
            },
            {
              id: "srg_l2",
              role: "lead",
              frameKey: "police_guard",
              dx: 14,
              dy: 2,
              fixedX: null,
              fixedY: null,
              facing: 1,
              x: Arena25D.clamp(sim.playerX + 14, 5, 95),
              y: Arena25D.clamp(sim.playerY + 2, 24, 93)
            },
            {
              id: "srg_l3",
              role: "lead",
              frameKey: "police_guard",
              dx: 9,
              dy: 11,
              fixedX: null,
              fixedY: null,
              facing: 1,
              x: Arena25D.clamp(sim.playerX + 9, 5, 95),
              y: Arena25D.clamp(sim.playerY + 11, 24, 93)
            },
            {
              id: "srg_rear",
              role: "rear",
              frameKey: "police_rear",
              dx: -13,
              dy: 4,
              fixedX: null,
              fixedY: null,
              facing: -1,
              x: Arena25D.clamp(sim.playerX - 13, 5, 95),
              y: Arena25D.clamp(sim.playerY + 4, 24, 93)
            }
          ]
        : [
            { id: "cold_guard", role: "fixed", frameKey: "police_guard", fixedX: 16, fixedY: 36, facing: 1, x: 16, y: 36 }
          ];

      function escHtml(str) {
        return String(str == null ? "" : str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#39;");
      }

      function getOrderedActions(target) {
        const raw = Array.isArray(target.actions) ? target.actions : [];
        if (raw.length <= 1 || target.preserveActionOrder) return raw.slice();
        if (!Array.isArray(sim.actionOrders[target.id])) {
          const idxs = raw.map((_, i) => i);
          for (let i = idxs.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = idxs[i];
            idxs[i] = idxs[j];
            idxs[j] = tmp;
          }
          sim.actionOrders[target.id] = idxs;
        }
        return sim.actionOrders[target.id].map((i) => raw[i]).filter(Boolean);
      }

      function getCompletedStepKeys() {
        return new Set((sim.steps || []).map((s) => s.stepKey));
      }

      function buildObstacles() {
        const list = [];
        staticPillars.forEach((p, idx) => {
          list.push({ id: p.id || `pillar_${idx}`, x: p.x, y: p.y, rx: p.rx || 5, ry: p.ry || 4 });
        });
        targets.forEach((t) => {
          if (t.blockWalk !== false) {
            list.push({ id: t.id, x: t.x, y: t.y, rx: t.rx || 5.2, ry: t.ry || 4.0 });
          }
        });
        return list;
      }

      const howToText =
        (cfg.howToLineByRole && cfg.howToLineByRole[roleTier]) ||
        cfg.howToLine ||
        "點擊場上目標（或方向鍵／點擊地面移動）→ 選擇現場處置 → 完成後按右上送出";

      const targetHtml = targets
        .map((t) => {
          const isSprite = Boolean(t.v10Frame || t.imgSrc);
          const src = t.v10Frame ? getV10FrameSrc(t.v10Frame) : t.imgSrc || "";
          const scale = depthScaleStr(t.y);
          const z = Math.round(t.y * 10);
          if (isSprite) {
            return `
              <button type="button" class="t25-entity t25-tac-target" id="t25-tac-${escHtml(t.id)}" data-tac-target="${escHtml(t.id)}"
                style="left:${t.x}%;top:${t.y}%;--depth-scale:${scale};z-index:${z};"
                aria-label="${escHtml(t.title || t.shortTitle || t.id)}">
                <span class="t25-shadow" aria-hidden="true"></span>
                <img class="t25-sprite-img t25-tac-sprite" src="${escHtml(src)}" alt="" />
                <span class="t25-tac-tag" id="t25-tag-${escHtml(t.id)}">${escHtml(t.shortTitle || t.title)}</span>
              </button>
            `;
          }
          const bx = typeof t.boxX === "number" ? t.boxX : t.x - (t.w || 12) / 2;
          const by = typeof t.boxY === "number" ? t.boxY : t.y - (t.h || 14) / 2;
          const bw = t.w || 12;
          const bh = t.h || 14;
          return `
            <button type="button" class="t25-tac-zone" id="t25-tac-${escHtml(t.id)}" data-tac-target="${escHtml(t.id)}"
              style="left:${bx}%;top:${by}%;width:${bw}%;height:${bh}%;z-index:${Math.max(40, z - 20)};"
              aria-label="${escHtml(t.title || t.shortTitle || t.id)}">
              <span class="t25-tac-tag" id="t25-tag-${escHtml(t.id)}">${escHtml(t.shortTitle || t.title)}</span>
            </button>
          `;
        })
        .join("");

      const escortHtml = escortSlots
        .map((e) => {
          const src = getV10FrameSrc(e.frameKey);
          const scale = depthScaleStr(e.y);
          const isDynamic = typeof e.fixedX !== "number";
          return `
            <div class="t25-entity t25-tac-escort ${isDynamic ? "is-raf-driven" : ""} ${e.facing < 0 ? "is-facing-left" : ""}" id="t25-escort-${escHtml(e.id)}"
              style="left:${e.x.toFixed(2)}%;top:${e.y.toFixed(2)}%;--depth-scale:${scale};z-index:${Math.round(e.y * 10)};" aria-hidden="true">
              <span class="t25-shadow"></span>
              <img class="t25-sprite-img t25-tac-escort-img" src="${escHtml(src)}" alt="" />
            </div>
          `;
        })
        .join("");

      const playerMediaHtml = usePlayerSheet
        ? `<span class="t25-sprite-wrap t25-player-sprite-wrap"><span class="t25-sheet-sprite" id="t25-tac-player-img" role="img" aria-label="${escHtml(opts.playerName || "你")}"></span></span>`
        : `<span class="t25-sprite-wrap t25-player-sprite-wrap"><img class="t25-sprite-img t25-action-img" id="t25-tac-player-img" src="${escHtml(playerFallback)}" alt="" draggable="false" /></span>`;
      const seniorMediaHtml = useSeniorSheet
        ? `<span class="t25-sprite-wrap"><span class="t25-sheet-sprite" id="t25-tac-senior-img" role="img" aria-label="老顧"></span></span>`
        : `<span class="t25-sprite-wrap"><img class="t25-sprite-img t25-action-img" id="t25-tac-senior-img" src="${escHtml(seniorFallback)}" alt="" draggable="false" /></span>`;

      stageEl.innerHTML = `
        <div class="photo-sim-wrap triage-sim-wrap t25-arena-wrap t25-tac-bench">
          <div class="photo-sim-bar">
            <span class="photo-sim-status" id="t25-tac-progress">${escHtml(cfg.bannerTitle || "2.5D 跨機關戰術協作場")}（已處置 0 項）</span>
            <button type="button" class="primary-btn photo-sim-cta" id="btn-t25-tac-submit">${escHtml(cfg.submitBtnLabel || "完成現場處置 →")}</button>
          </div>
          <div class="seq-howto-line">${escHtml(howToText)}</div>

          <div class="photo-sim-frame triage-photo-frame t25-arena-frame" id="t25-tac-frame" tabindex="0">
            <img class="photo-sim-img t25-bg-img" src="${escHtml(opts.sceneSrc || "")}" alt="${escHtml(cfg.bannerTitle || "2.5D 跨機關戰術舞台")}" draggable="false" />
            ${
              isWarm
                ? `<div class="t25-tac-envelope" id="t25-tac-envelope" aria-hidden="true"></div>`
                : ""
            }
            ${targetHtml}
            ${escortHtml}
            <div class="t25-entity t25-npc t25-senior is-raf-driven has-custom-sprite ${useSeniorSheet ? "has-normalized-sprite" : ""}" id="t25-tac-senior"
              style="left:${seniorState.x}%;top:${seniorState.y}%;--depth-scale:${depthScaleStr(seniorState.y)};z-index:${Math.round(seniorState.y * 10) + 1};"
              aria-hidden="true">
              <span class="t25-npc-tag">老顧</span>
              ${seniorMediaHtml}
              <span class="t25-shadow" aria-hidden="true"></span>
            </div>
            <div class="t25-entity t25-player is-raf-driven has-custom-sprite ${usePlayerSheet ? "has-normalized-sprite" : ""}" id="t25-tac-player"
              style="left:${sim.playerX}%;top:${sim.playerY}%;--depth-scale:${depthScaleStr(sim.playerY)};z-index:${Math.round(sim.playerY * 10) + 2};"
              aria-hidden="true">
              <span class="t25-player-tag">${escHtml(opts.playerName || "你")}</span>
              ${playerMediaHtml}
              <span class="t25-player-ring"></span>
              <span class="t25-shadow" aria-hidden="true"></span>
            </div>
            <span class="t25-walk-ripple hidden" id="t25-tac-move-ring" aria-hidden="true"></span>
          </div>

          <div class="seq-obs-box" id="t25-tac-obs">${escHtml(sim.obsNote)}</div>
        </div>
      `;

      const frameEl = stageEl.querySelector("#t25-tac-frame");
      const playerEl = stageEl.querySelector("#t25-tac-player");
      const playerImgEl = stageEl.querySelector("#t25-tac-player-img");
      const seniorEl = stageEl.querySelector("#t25-tac-senior");
      const seniorImgEl = stageEl.querySelector("#t25-tac-senior-img");
      const envelopeEl = stageEl.querySelector("#t25-tac-envelope");
      const moveRingEl = stageEl.querySelector("#t25-tac-move-ring");

      const playerSpriteCtrl = createSprite25DController(
        playerImgEl,
        playerSet.frames,
        playerSet.ready,
        playerFallback,
        {
          sheetSrc: playerSet.sheet,
          sheetReady: usePlayerSheet,
          frameOrder: playerSet.meta && playerSet.meta.frameOrder
        }
      );
      const seniorSpriteCtrl = createSprite25DController(
        seniorImgEl,
        seniorSet.frames,
        seniorSet.ready,
        seniorFallback,
        {
          sheetSrc: seniorSet.sheet,
          sheetReady: useSeniorSheet,
          frameOrder: seniorSet.meta && seniorSet.meta.frameOrder
        }
      );
      playerSpriteCtrl.setAction("idle");
      seniorSpriteCtrl.setAction("idle");

      const playerState = {
        waypoints: [],
        moving: false,
        onArrive: null,
        lastClickClamped: false,
        action: "idle"
      };
      const keysDown = new Set();
      let rafId = null;
      let lastTs = 0;

      function setPlayerAction(act) {
        playerState.action = act;
        if (playerEl) playerEl.dataset.action = act;
        playerSpriteCtrl.setAction(act);
      }

      function applyPositionsToDom() {
        if (playerEl) {
          playerEl.style.left = `${sim.playerX.toFixed(2)}%`;
          playerEl.style.top = `${sim.playerY.toFixed(2)}%`;
          playerEl.style.setProperty("--depth-scale", depthScaleStr(sim.playerY));
          playerEl.style.zIndex = String(Math.round(sim.playerY * 10) + 2);
          playerEl.classList.toggle("is-facing-left", sim.playerFacing < 0);
        }
        if (seniorEl) {
          seniorEl.style.left = `${seniorState.x.toFixed(2)}%`;
          seniorEl.style.top = `${seniorState.y.toFixed(2)}%`;
          seniorEl.style.setProperty("--depth-scale", depthScaleStr(seniorState.y));
          seniorEl.style.zIndex = String(Math.round(seniorState.y * 10) + 1);
          seniorEl.classList.toggle("is-facing-left", seniorState.facing < 0);
        }
        if (envelopeEl) {
          envelopeEl.style.left = `${sim.playerX.toFixed(2)}%`;
          envelopeEl.style.top = `${sim.playerY.toFixed(2)}%`;
        }
        escortSlots.forEach((e) => {
          const el = stageEl.querySelector(`#t25-escort-${e.id}`);
          if (!el) return;
          el.style.left = `${e.x.toFixed(2)}%`;
          el.style.top = `${e.y.toFixed(2)}%`;
          el.style.setProperty("--depth-scale", depthScaleStr(e.y));
          el.style.zIndex = String(Math.round(e.y * 10));
          el.classList.toggle("is-facing-left", e.facing < 0);
        });
      }

      function movePlayerTo(tx, ty, showRing, ignoreId, onArrive) {
        const plan = Arena25D.planPath(
          { x: sim.playerX, y: sim.playerY },
          { x: tx, y: ty },
          walkablePoly,
          buildObstacles(),
          ignoreId
        );
        playerState.lastClickClamped = plan.clamped;
        if (showRing && moveRingEl) {
          moveRingEl.style.left = `${plan.goal.x.toFixed(2)}%`;
          moveRingEl.style.top = `${plan.goal.y.toFixed(2)}%`;
          moveRingEl.classList.remove("is-pop");
          void moveRingEl.offsetWidth;
          moveRingEl.classList.add("is-pop");
        }
        if (isReduced()) {
          sim.playerX = plan.goal.x;
          sim.playerY = plan.goal.y;
          playerState.waypoints = [];
          playerState.moving = false;
          if (isWarm) {
            const sg = Arena25D.clampToWalkable(sim.playerX - 7 * sim.playerFacing, sim.playerY + 3, walkablePoly);
            seniorState.x = sg.x;
            seniorState.y = sg.y;
            escortSlots.forEach((e) => {
              if (typeof e.fixedX === "number") return;
              e.x = Arena25D.clamp(sim.playerX + e.dx * sim.playerFacing, 5, 95);
              e.y = Arena25D.clamp(sim.playerY + e.dy, 24, 93);
              e.facing = e.role === "rear" ? -sim.playerFacing : sim.playerFacing;
            });
          }
          applyPositionsToDom();
          if (typeof onArrive === "function") onArrive();
          return;
        }
        playerState.waypoints = plan.waypoints.slice();
        playerState.moving = playerState.waypoints.length > 0;
        playerState.onArrive = typeof onArrive === "function" ? onArrive : null;
        if (playerState.moving) setPlayerAction("run");
      }

      function stepFrame(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000));
        lastTs = ts;

        // 鍵盤方向移動
        let kx = 0;
        let ky = 0;
        if (keysDown.has("ArrowLeft") || keysDown.has("a") || keysDown.has("A")) kx -= 1;
        if (keysDown.has("ArrowRight") || keysDown.has("d") || keysDown.has("D")) kx += 1;
        if (keysDown.has("ArrowUp") || keysDown.has("w") || keysDown.has("W")) ky -= 1;
        if (keysDown.has("ArrowDown") || keysDown.has("s") || keysDown.has("S")) ky += 1;

        if (kx !== 0 || ky !== 0) {
          playerState.waypoints = [];
          playerState.onArrive = null;
          playerState.moving = true;
          const klen = Math.hypot(kx, ky) || 1;
          const speed = 34;
          const nx = sim.playerX + (kx / klen) * speed * dt;
          const ny = sim.playerY + (ky / klen) * speed * dt;
          const clamped = Arena25D.clampToWalkable(nx, ny, walkablePoly);
          const pushed = Arena25D.resolveObstacles(clamped.x, clamped.y, buildObstacles(), null);
          const finalP = Arena25D.clampToWalkable(pushed.x, pushed.y, walkablePoly);
          if (kx !== 0) sim.playerFacing = kx < 0 ? -1 : 1;
          sim.playerX = finalP.x;
          sim.playerY = finalP.y;
          setPlayerAction("run");
        } else if (playerState.moving && playerState.waypoints.length > 0) {
          const wp = playerState.waypoints[0];
          const dx = wp.x - sim.playerX;
          const dy = wp.y - sim.playerY;
          const dist = Math.hypot(dx, dy);
          const speed = 42;
          if (Math.abs(dx) > 0.3) sim.playerFacing = dx < 0 ? -1 : 1;
          if (dist <= speed * dt + 0.35) {
            sim.playerX = wp.x;
            sim.playerY = wp.y;
            playerState.waypoints.shift();
            if (playerState.waypoints.length === 0) {
              playerState.moving = false;
              const cb = playerState.onArrive;
              playerState.onArrive = null;
              setPlayerAction("idle");
              if (typeof cb === "function") cb();
            }
          } else {
            sim.playerX += (dx / dist) * speed * dt;
            sim.playerY += (dy / dist) * speed * dt;
          }
        } else if (playerState.moving) {
          playerState.moving = false;
          setPlayerAction("idle");
        }

        // 老顧與滾動 T 字警戒隊形平滑跟隨
        if (isWarm) {
          const sgRaw = Arena25D.clampToWalkable(sim.playerX - 7.5 * sim.playerFacing, sim.playerY + 3.2, walkablePoly);
          const sdx = sgRaw.x - seniorState.x;
          const sdy = sgRaw.y - seniorState.y;
          const sdist = Math.hypot(sdx, sdy);
          if (sdist > 0.6) {
            const step = Math.min(sdist, 36 * dt);
            seniorState.x += (sdx / sdist) * step;
            seniorState.y += (sdy / sdist) * step;
            if (Math.abs(sdx) > 0.3) seniorState.facing = sdx < 0 ? -1 : 1;
            if (seniorState.action !== "run") {
              seniorState.action = "run";
              seniorSpriteCtrl.setAction("run");
            }
          } else if (seniorState.action !== "idle") {
            seniorState.action = "idle";
            seniorSpriteCtrl.setAction("idle");
          }

          escortSlots.forEach((e) => {
            if (typeof e.fixedX === "number") return;
            const gx = Arena25D.clamp(sim.playerX + e.dx * sim.playerFacing, 5, 95);
            const gy = Arena25D.clamp(sim.playerY + e.dy, 24, 93);
            const edx = gx - e.x;
            const edy = gy - e.y;
            const edist = Math.hypot(edx, edy);
            if (edist > 0.4) {
              const estep = Math.min(edist, 44 * dt);
              e.x += (edx / edist) * estep;
              e.y += (edy / edist) * estep;
            }
            e.facing = e.role === "rear" ? -sim.playerFacing : sim.playerFacing;
          });
        }

        sim.seniorX = seniorState.x;
        sim.seniorY = seniorState.y;
        applyPositionsToDom();
        rafId = requestAnimationFrame(stepFrame);
      }

      function syncUiState() {
        const doneKeys = getCompletedStepKeys();
        const progEl = stageEl.querySelector("#t25-tac-progress");
        const reqKeys = Array.isArray(cfg.requiredStepKeys) ? cfg.requiredStepKeys : [];
        if (progEl) {
          const title = cfg.bannerTitle || "2.5D 跨機關戰術協作場";
          if (opts.showHints && reqKeys.length > 0) {
            const hit = reqKeys.filter((k) => doneKeys.has(k)).length;
            progEl.textContent = `${title}（教官提示：關鍵 ${hit}/${reqKeys.length}）`;
          } else {
            progEl.textContent = `${title}（已處置 ${sim.steps.length} 項）`;
          }
        }
        const obsEl = stageEl.querySelector("#t25-tac-obs");
        if (obsEl) {
          obsEl.textContent = sim.obsNote;
          obsEl.className = `seq-obs-box ${sim.obsKind === "warn" ? "is-warn" : sim.obsKind === "ok" ? "is-ok" : ""}`;
        }
        const subBtn = stageEl.querySelector("#btn-t25-tac-submit");
        if (subBtn) {
          subBtn.textContent = sim.confirmZero
            ? "尚未處置任何目標，確定直接結束？→"
            : cfg.submitBtnLabel || "完成現場處置 →";
          subBtn.classList.toggle("is-confirm-zero", Boolean(sim.confirmZero));
        }

        targets.forEach((t) => {
          const btn = stageEl.querySelector(`#t25-tac-${t.id}`);
          const tag = stageEl.querySelector(`#t25-tag-${t.id}`);
          if (!btn) return;
          const isDone = Boolean(sim.doneTargets[t.id]);
          const isSel = sim.selectedTargetId === t.id;
          btn.classList.toggle("is-done", isDone);
          btn.classList.toggle("is-selected", isSel);
          btn.classList.toggle("is-inst-hint", Boolean(opts.showHints && t.isKeyTarget && !isDone));
          if (tag) {
            tag.innerHTML = isDone
              ? `${SVG_CHECK} ${escHtml(sim.doneTargets[t.id].doneTag || t.doneTag || "已處理")}`
              : escHtml(t.shortTitle || t.title);
          }
        });
      }

      function renderControls() {
        syncUiState();
        const activeTarget = targets.find((t) => t.id === sim.selectedTargetId) || null;
        if (!activeTarget) {
          choicesEl.innerHTML = `
            <div class="t25-tac-idle-card">
              <span>${escHtml(
                sim.steps.length === 0
                  ? (cfg.idlePrompt || "點擊畫面上的人員或物品開始評估處置；也可點擊地面或用方向鍵走位。")
                  : "可繼續點選場上其他目標，或按右上角按鈕完成本階段撤離／後送。"
              )}</span>
              ${
                sim.steps.length > 0
                  ? `<button type="button" class="ghost-btn seq-mini-btn" id="btn-t25-tac-undo">撤銷上項</button>`
                  : ""
              }
            </div>
          `;
          const undoBtn = choicesEl.querySelector("#btn-t25-tac-undo");
          if (undoBtn) {
            undoBtn.addEventListener("click", () => {
              const popped = sim.steps.pop();
              if (popped && popped.targetId) {
                delete sim.doneTargets[popped.targetId];
              }
              sim.confirmZero = false;
              sim.obsKind = "neutral";
              sim.obsNote = "已撤銷上一項操作，可重新檢視並選擇處置。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              renderControls();
            });
          }
          return;
        }

        const actions = getOrderedActions(activeTarget);
        const doneRec = sim.doneTargets[activeTarget.id];
        if (!actions.length) {
          choicesEl.innerHTML = `
            <div class="t25-tac-panel">
              <div class="t25-tac-panel-head">
                <strong>${escHtml(activeTarget.title || activeTarget.shortTitle)}</strong>
                <button type="button" class="ghost-btn seq-mini-btn" id="btn-t25-tac-close">收起</button>
              </div>
              <p class="t25-tac-panel-desc">${escHtml(activeTarget.observeNote || "確認完成，無異常。")}</p>
            </div>
          `;
          const closeBtn = choicesEl.querySelector("#btn-t25-tac-close");
          if (closeBtn) {
            closeBtn.addEventListener("click", () => {
              sim.selectedTargetId = null;
              setPlayerAction("idle");
              renderControls();
            });
          }
          return;
        }

        const actBtns = actions
          .map((act) => {
            const isPicked = Boolean(doneRec && doneRec.actionId === act.id);
            const hintHtml =
              opts.showHints && act.instructorHint
                ? `<div class="choice-hint">${escHtml(act.instructorHint)}</div>`
                : "";
            return `
              <button type="button" class="choice-btn t25-tac-act-btn ${isPicked ? "is-picked" : ""}" data-tac-act="${escHtml(act.id)}">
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
          <div class="t25-tac-panel">
            <div class="t25-tac-panel-head">
              <strong>${escHtml(activeTarget.title || activeTarget.shortTitle)}</strong>
              <button type="button" class="ghost-btn seq-mini-btn" id="btn-t25-tac-close">收起</button>
            </div>
            <p class="t25-tac-panel-desc">${escHtml(activeTarget.observeNote || "")}</p>
            <div class="t25-tac-act-list">${actBtns}</div>
          </div>
        `;

        const closeBtn = choicesEl.querySelector("#btn-t25-tac-close");
        if (closeBtn) {
          closeBtn.addEventListener("click", () => {
            sim.selectedTargetId = null;
            setPlayerAction("idle");
            renderControls();
          });
        }

        choicesEl.querySelectorAll("[data-tac-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const aid = btn.dataset.tacAct;
            const act = actions.find((x) => x.id === aid);
            if (!act) return;
            sim.confirmZero = false;

            if (act.isFatal && act.fatalBeId) {
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("danger");
              sim.steps.push({
                targetId: activeTarget.id,
                actionId: act.id,
                stepKey: act.stepKey || act.id,
                isFatal: true,
                fatalBeId: act.fatalBeId
              });
              if (typeof opts.onSubmit === "function") {
                opts.onSubmit({
                  steps: sim.steps.slice(),
                  stepKeys: sim.steps.map((s) => s.stepKey),
                  fatalBeId: act.fatalBeId
                });
              }
              return;
            }

            // 同目標替換舊動作（避免重複灌水）
            sim.steps = sim.steps.filter((s) => s.targetId !== activeTarget.id);
            sim.steps.push({
              targetId: activeTarget.id,
              actionId: act.id,
              stepKey: act.stepKey || act.id,
              isTrap: Boolean(act.isTrap),
              trapKey: act.trapKey || ""
            });
            sim.doneTargets[activeTarget.id] = {
              actionId: act.id,
              stepKey: act.stepKey || act.id,
              doneTag: act.doneTag || activeTarget.doneTag || "已處理"
            };
            sim.obsNote = act.feedback || "已記錄處置。";
            sim.obsKind = act.isTrap ? "warn" : "ok";
            sim.selectedTargetId = null;
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(act.isTrap ? "warn" : "select");

            if (act.retreatPos && typeof act.retreatPos.x === "number") {
              movePlayerTo(act.retreatPos.x, act.retreatPos.y, true, activeTarget.id, () => {
                setPlayerAction("idle");
              });
            } else {
              setPlayerAction("idle");
            }
            renderControls();
          });
        });
      }

      function selectTarget(target) {
        if (!target) return;
        sim.confirmZero = false;
        sim.selectedTargetId = target.id;
        sim.obsKind = "neutral";
        sim.obsNote = target.observeNote || `檢視「${target.title || target.shortTitle}」。`;
        if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");

        const standX = typeof target.standX === "number" ? target.standX : Math.max(10, target.x - 8);
        const standY = typeof target.standY === "number" ? target.standY : Math.min(88, target.y + 4);
        movePlayerTo(standX, standY, false, target.id, () => {
          sim.playerFacing = target.x >= sim.playerX ? 1 : -1;
          setPlayerAction(target.kneelOnInspect !== false ? "kneel" : "idle");
          applyPositionsToDom();
        });
        renderControls();
      }

      if (frameEl) {
        frameEl.addEventListener("click", (e) => {
          const tBtn = e.target.closest("[data-tac-target]");
          if (tBtn) {
            e.stopPropagation();
            const target = targets.find((x) => x.id === tBtn.dataset.tacTarget);
            selectTarget(target);
            return;
          }
          const rect = frameEl.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const relX = ((e.clientX - rect.left) / rect.width) * 100;
            const relY = ((e.clientY - rect.top) / rect.height) * 100;
            sim.selectedTargetId = null;
            sim.confirmZero = false;
            movePlayerTo(relX, relY, true, null, null);
            sim.obsKind = "neutral";
            sim.obsNote = playerState.lastClickClamped
              ? cfg.clampNote || "已停在安全警戒線內——請點選場上傷患或可疑物處置。"
              : cfg.walkNote || "隊形隨你平穩推進——點選場上目標進行處置。";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            renderControls();
          }
        });

        frameEl.__tactical25dDebug = () => ({
          mode,
          playerX: Number(sim.playerX.toFixed(2)),
          playerY: Number(sim.playerY.toFixed(2)),
          playerSpriteSet: playerSet.activeSetKey,
          seniorSpriteSet: seniorSet.activeSetKey,
          v10SpriteSet: v10Set.activeSetKey,
          escortCount: escortSlots.length,
          escorts: escortSlots.map((e) => ({
            id: e.id,
            fixed: typeof e.fixedX === "number",
            x: Number(e.x.toFixed(2)),
            y: Number(e.y.toFixed(2)),
            facing: e.facing
          })),
          inPolygon: Arena25D.isPointInPolygon(sim.playerX, sim.playerY, walkablePoly),
          stepKeys: sim.steps.map((s) => s.stepKey)
        });
      }

      const submitBtn = stageEl.querySelector("#btn-t25-tac-submit");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (sim.steps.length === 0 && !sim.confirmZero) {
            sim.confirmZero = true;
            sim.obsKind = "neutral";
            sim.obsNote = "你尚未處置場上任何目標；若確定直接送出，請再點一次右上角按鈕。";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            renderControls();
            return;
          }
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              steps: sim.steps.slice(),
              stepKeys: sim.steps.map((s) => s.stepKey)
            });
          }
        });
      }

      const MOVE_KEYS = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "w", "W", "a", "A", "s", "S", "d", "D"]);
      const onKeyDown = (e) => {
        if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
        if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
        if (!stageEl.contains(frameEl)) return;
        if (MOVE_KEYS.has(e.key)) {
          e.preventDefault();
          e.stopPropagation();
          keysDown.add(e.key);
        }
      };
      const onKeyUp = (e) => keysDown.delete(e.key);
      const onBlur = () => keysDown.clear();

      document.addEventListener("keydown", onKeyDown, true);
      document.addEventListener("keyup", onKeyUp, true);
      window.addEventListener("blur", onBlur);
      rafId = requestAnimationFrame(stepFrame);

      activeCleanupFn = () => {
        document.removeEventListener("keydown", onKeyDown, true);
        document.removeEventListener("keyup", onKeyUp, true);
        window.removeEventListener("blur", onBlur);
        keysDown.clear();
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        playerSpriteCtrl.destroy();
        seniorSpriteCtrl.destroy();
      };

      applyPositionsToDom();
      renderControls();
    }

    return {
      clearTimers,
      preloadSpriteUrl,
      resolveSpriteSet,
      Arena25D,
      createSprite25DController,
      renderTriageSim,
      renderTactical25DSim
    };
  })();

  window.ARENA_25D = ARENA_25D;
})();
