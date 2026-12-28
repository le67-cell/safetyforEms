/**
 * 活著返隊｜All Buddies Come Back Home!
 * 2.5D 立體景深大氣特效引擎（STAGE_FX）＋ 實機救護儀器微互動模組（EMS_INSTRUMENTS）
 * =========================================================================
 * 純靜態零相依（HTML5 Canvas + SVG + Pointer 2.5D 視差），支援桌機 16:9 投影與手機 390x664 單指觸控。
 */
(function () {
  "use strict";

  // =========================================================================
  // 1. STAGE_FX：2.5D 雙層反方向視差景深 ＋ Canvas 實景大氣粒子與警燈光暈
  // =========================================================================
  const STAGE_FX = (function () {
    let canvas = null;
    let ctx = null;
    let stageWrap = null;
    let rafId = null;
    let particles = [];
    let currentMood = "station"; // "winter" | "rain" | "night" | "station" | "er"
    let alarmPulse = false;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let bound = false;
    let lastTs = 0;

    function isReduced() {
      return Boolean(window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion());
    }

    function resize() {
      if (!canvas || !stageWrap) return;
      const rect = stageWrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      seedParticles(w, h);
    }

    function seedParticles(w, h) {
      particles = [];
      if (currentMood === "rain") {
        // 雙層立體雨絲（遠景細雨＋前景斜落大雨滴）
        for (let i = 0; i < 68; i++) {
          const near = i < 24;
          particles.push({
            kind: "rain",
            x: Math.random() * (w + 120) - 60,
            y: Math.random() * h,
            len: near ? 18 + Math.random() * 14 : 9 + Math.random() * 8,
            vy: near ? 9.5 + Math.random() * 4 : 5.2 + Math.random() * 2.5,
            vx: near ? -2.2 : -1.2,
            alpha: near ? 0.34 + Math.random() * 0.2 : 0.14 + Math.random() * 0.14,
            lw: near ? 1.5 : 0.9
          });
        }
      } else if (currentMood === "winter") {
        // 寒流冷霧水氣與微光浮塵（營造 11°C 寒夜空間厚度）
        for (let i = 0; i < 34; i++) {
          const isMist = i < 10;
          particles.push({
            kind: isMist ? "mist" : "dust",
            x: Math.random() * w,
            y: Math.random() * h,
            r: isMist ? 45 + Math.random() * 55 : 1.1 + Math.random() * 2.1,
            vx: isMist ? 0.16 + Math.random() * 0.18 : (Math.random() - 0.5) * 0.28,
            vy: isMist ? -0.05 + Math.random() * 0.1 : -0.18 - Math.random() * 0.25,
            alpha: isMist ? 0.055 + Math.random() * 0.045 : 0.16 + Math.random() * 0.22,
            phase: Math.random() * Math.PI * 2
          });
        }
      } else {
        // 深夜分隊／公寓微塵與微光景深粒子
        for (let i = 0; i < 22; i++) {
          particles.push({
            kind: "dust",
            x: Math.random() * w,
            y: Math.random() * h,
            r: 1.0 + Math.random() * 1.9,
            vx: (Math.random() - 0.5) * 0.22,
            vy: -0.14 - Math.random() * 0.2,
            alpha: 0.12 + Math.random() * 0.18,
            phase: Math.random() * Math.PI * 2
          });
        }
      }
    }

    function drawFrame(ts) {
      rafId = requestAnimationFrame(drawFrame);
      if (!canvas || !ctx || !stageWrap) return;
      const playScreen = document.getElementById("screen-play");
      if (!playScreen || playScreen.classList.contains("hidden")) return;

      const dt = Math.min(48, ts - (lastTs || ts));
      lastTs = ts;
      const t = ts * 0.001;

      if (isReduced()) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stageWrap.style.setProperty("--px", "0");
        stageWrap.style.setProperty("--py", "0");
        return;
      }

      // 自然呼吸式微幅鏡頭漂移＋游標 2.5D 視差平滑插值
      const idleX = Math.sin(t * 0.45) * 0.24;
      const idleY = Math.cos(t * 0.35) * 0.16;
      const goalX = targetX !== 0 ? targetX : idleX;
      const goalY = targetY !== 0 ? targetY : idleY;
      pointerX += (goalX - pointerX) * 0.06;
      pointerY += (goalY - pointerY) * 0.06;
      stageWrap.style.setProperty("--px", pointerX.toFixed(4));
      stageWrap.style.setProperty("--py", pointerY.toFixed(4));

      const rect = stageWrap.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      ctx.clearRect(0, 0, w, h);

      // 1) 環境體積光暈層（紅藍警燈掃光／寒夜冷光／CO 警報紅閃）
      if (currentMood === "rain") {
        const redAlpha = 0.08 + 0.09 * Math.max(0, Math.sin(t * 6.5));
        const blueAlpha = 0.08 + 0.09 * Math.max(0, Math.sin(t * 6.5 + Math.PI));
        const gRed = ctx.createRadialGradient(w * 0.16, h * 0.2, 8, w * 0.16, h * 0.2, w * 0.46);
        gRed.addColorStop(0, `rgba(235, 58, 52, ${redAlpha.toFixed(3)})`);
        gRed.addColorStop(1, "rgba(235, 58, 52, 0)");
        ctx.fillStyle = gRed;
        ctx.fillRect(0, 0, w, h);

        const gBlue = ctx.createRadialGradient(w * 0.84, h * 0.22, 8, w * 0.84, h * 0.22, w * 0.46);
        gBlue.addColorStop(0, `rgba(54, 146, 255, ${blueAlpha.toFixed(3)})`);
        gBlue.addColorStop(1, "rgba(54, 146, 255, 0)");
        ctx.fillStyle = gBlue;
        ctx.fillRect(0, 0, w, h);
      } else if (currentMood === "winter") {
        // 窗邊微弱寒光束
        const gCold = ctx.createLinearGradient(w * 0.55, 0, w * 0.35, h);
        gCold.addColorStop(0, "rgba(155, 205, 240, 0.08)");
        gCold.addColorStop(0.6, "rgba(120, 175, 220, 0.025)");
        gCold.addColorStop(1, "rgba(10, 16, 24, 0)");
        ctx.fillStyle = gCold;
        ctx.fillRect(0, 0, w, h);
      }

      if (alarmPulse) {
        const pulse = Math.pow(0.5 + 0.5 * Math.sin(t * 8.2), 2);
        const gAlarm = ctx.createRadialGradient(w * 0.78, h * 0.28, 10, w * 0.78, h * 0.28, w * 0.58);
        gAlarm.addColorStop(0, `rgba(255, 52, 46, ${(0.22 * pulse).toFixed(3)})`);
        gAlarm.addColorStop(1, "rgba(255, 52, 46, 0)");
        ctx.fillStyle = gAlarm;
        ctx.fillRect(0, 0, w, h);
      }

      // 2) 中景立體大氣粒子（跟著反方向輕微視差）
      const shiftX = -pointerX * 6;
      const shiftY = -pointerY * 4;
      const step = dt / 16.67;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.kind === "rain") {
          p.x += p.vx * step;
          p.y += p.vy * step;
          if (p.y > h + 20) {
            p.y = -20;
            p.x = Math.random() * (w + 120) - 40;
          }
          ctx.strokeStyle = `rgba(210, 232, 255, ${p.alpha})`;
          ctx.lineWidth = p.lw;
          ctx.beginPath();
          ctx.moveTo(p.x + shiftX, p.y + shiftY);
          ctx.lineTo(p.x + shiftX + p.vx * 2.4, p.y + shiftY + p.len);
          ctx.stroke();
        } else if (p.kind === "mist") {
          p.x += p.vx * step;
          p.y += p.vy * step;
          if (p.x - p.r > w) p.x = -p.r;
          if (p.y + p.r < 0) p.y = h + p.r;
          const gm = ctx.createRadialGradient(p.x + shiftX, p.y + shiftY, 2, p.x + shiftX, p.y + shiftY, p.r);
          gm.addColorStop(0, `rgba(195, 222, 244, ${p.alpha})`);
          gm.addColorStop(1, "rgba(195, 222, 244, 0)");
          ctx.fillStyle = gm;
          ctx.beginPath();
          ctx.arc(p.x + shiftX, p.y + shiftY, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          p.x += (p.vx + Math.sin(t + p.phase) * 0.12) * step;
          p.y += p.vy * step;
          if (p.y < -8) {
            p.y = h + 8;
            p.x = Math.random() * w;
          }
          if (p.x < -8) p.x = w + 8;
          if (p.x > w + 8) p.x = -8;
          const twinkle = 0.65 + 0.35 * Math.sin(t * 1.9 + p.phase);
          ctx.fillStyle =
            currentMood === "winter"
              ? `rgba(204, 229, 250, ${(p.alpha * twinkle).toFixed(3)})`
              : `rgba(245, 226, 190, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x + shiftX, p.y + shiftY, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function init() {
      stageWrap = document.getElementById("stage-wrap");
      canvas = document.getElementById("stage-fx-canvas");
      if (!stageWrap || !canvas) return;
      ctx = canvas.getContext("2d");
      resize();

      if (!bound) {
        bound = true;
        window.addEventListener("resize", resize);
        stageWrap.addEventListener("pointermove", (e) => {
          if (e.pointerType === "touch") return;
          const rect = stageWrap.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        });
        stageWrap.addEventListener("pointerleave", () => {
          targetX = 0;
          targetY = 0;
        });
      }

      if (!rafId) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    function setMood(caseId, sceneKey, isAlarm) {
      let mood = "night";
      if (
        (caseId === "case03_rainy_road" || caseId === "case05_market_mci") &&
        sceneKey !== "station_night" &&
        sceneKey !== "c3_er_ambulance_bay" &&
        sceneKey !== "c4_er_triage_counter"
      ) {
        mood = "rain";
      } else if (caseId === "case04_winter_co" && sceneKey !== "c4_er_triage_counter") {
        mood = "winter";
      } else if (sceneKey === "c4_er_triage_counter" || sceneKey === "c3_er_ambulance_bay") {
        mood = "er";
      } else if (sceneKey === "station_night") {
        mood = "station";
      }
      const changed = mood !== currentMood;
      currentMood = mood;
      alarmPulse = Boolean(isAlarm);
      if (stageWrap) {
        stageWrap.dataset.mood = currentMood;
        stageWrap.classList.toggle("is-alarm-pulse", alarmPulse);
      }
      if (changed) resize();
    }

    return { init, resize, setMood };
  })();

  // =========================================================================
  // 2. EMS_INSTRUMENTS：卷四三大「零劇透・全實景連貫動作」互動模組
  // =========================================================================
  const EMS_INSTRUMENTS = (function () {
    let coRampTimer = null;
    let bootTimer = null;

    const SVG_CHECK = `<svg class="inst-svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    function clearTimers() {
      if (coRampTimer) {
        clearInterval(coRampTimer);
        coRampTimer = null;
      }
      if (bootTimer) {
        clearTimeout(bootTimer);
        bootTimer = null;
      }
    }

    /**
     * 機關 ①A：節點 1「隨身氣體偵測器」雙步驟全實景操作（零按鈕閃光標示、零劇透！）
     * 步驟 1（c4_act_detector_pov.jpg）：全機 5 處實體部位皆可點擊觀察；
     *   比照真實單鍵式偵測器——短按防誤觸不開機、長按 ~0.9s 開機自檢 → 停在 FAS? 新鮮空氣歸零確認 → 短按確認歸零 CO 0 ppm（待機短按可切頁檢視 35/100 門檻與 PEAK）。
     * 步驟 2（c4_act_detector_wear.jpg）：全實景救護員全身圖，點擊「胸前領口／腰間皮帶／腳邊急救包低處」決定佩戴位置（結合 CO 比重 0.967 實務考點）。
     */
    function renderDetectorPrepCheck(overlayEl, opts) {
      clearTimers();
      if (!overlayEl) return;
      overlayEl.classList.remove("hidden");

      const sceneSrc = opts.sceneSrc || "assets/scenes/c4_act_detector_pov.jpg";
      const wearSrc = opts.wearSceneSrc || "assets/scenes/c4_act_detector_wear.jpg";
      const leadText =
        opts.roleTier === "volunteer"
          ? "老顧遞來備用隨身氣體偵測器：「這顆你先檢查看看機況，確認完再決定掛在身上哪裡。」"
          : "發車前先親手檢查這顆隨身氣體偵測器各部位與機況，再決定要佩戴在哪個位置。";

      const det = {
        step: "device", // "device" | "wear"
        powerState: "off", // "off" | "booting" | "fas" | "zeroing" | "ready"
        infoPage: 0, // 0: CO 0 ppm | 1: LO/HI alarm | 2: PEAK
        obsNote: "點擊儀器機身各部位（燈罩、螢幕、上方感測口、按鍵、發聲孔）檢視並操作。",
        obsKind: "neutral", // "neutral" | "ok" | "warn"
        lastPart: null,
        wearPos: null, // "chest" | "waist" | "floor"
        confirmSkip: false
      };

      let holdTimer = null;
      let holdTriggered = false;
      let isHolding = false;

      function cancelHold() {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        isHolding = false;
      }

      function renderStep() {
        cancelHold();
        if (det.step === "device") {
          let lcdClass = "is-off";
          let stText = "";
          let batText = "";
          let mainText = "";
          let subText = "";
          let frameClass = "";

          if (det.powerState === "booting") {
            lcdClass = "is-booting";
            frameClass = "is-flashing";
            stText = "TEST";
            mainText = "888";
            subText = "SELF";
          } else if (det.powerState === "fas") {
            lcdClass = "is-booting";
            frameClass = "is-fas";
            stText = "AIR";
            batText = "98%";
            mainText = "FAS?";
            subText = "ZERO";
          } else if (det.powerState === "zeroing") {
            lcdClass = "is-booting";
            frameClass = "is-fas";
            stText = "CAL";
            batText = "98%";
            mainText = "000";
            subText = "WAIT";
          } else if (det.powerState === "ready") {
            lcdClass = "is-ok";
            frameClass = "is-ready";
            batText = "98%";
            if (det.infoPage === 1) {
              stText = "ALM";
              mainText = "35";
              subText = "HI 100";
            } else if (det.infoPage === 2) {
              stText = "PEAK";
              mainText = "0";
              subText = "ppm";
            } else {
              stText = "CO";
              mainText = "0";
              subText = "ppm OK";
            }
          }

          const readyToWear = det.powerState === "ready";
          const hintClass = opts.showHints && !readyToWear ? " is-inst-hint" : "";
          const toWearLabel = readyToWear
            ? "下一步：選擇佩戴位置 →"
            : det.confirmSkip
            ? "尚未完成開機歸零，再點一次直接佩戴 →"
            : "前往選擇佩戴位置 →";

          overlayEl.innerHTML = `
            <div class="photo-sim-wrap det-pov-wrap" role="dialog" aria-label="隨身氣體偵測器實機檢查">
              <div class="photo-sim-bar ${readyToWear ? "is-complete" : ""}">
                <span class="photo-sim-status">${readyToWear ? "機況與新鮮空氣歸零完成（CO 0 ppm・電量 98%）" : leadText}</span>
                <button type="button" class="primary-btn photo-sim-cta ${det.confirmSkip ? "is-confirm-warn" : ""}" id="btn-det-to-wear">${toWearLabel}</button>
              </div>
              <div class="photo-sim-frame det-pov-frame ${frameClass}" id="det-pov-frame">
                <img class="photo-sim-img" src="${sceneSrc}" alt="第一人稱手持無廠牌隨身氣體偵測器" draggable="false" />
                <span class="det-pov-led det-pov-led-l" aria-hidden="true"></span>
                <span class="det-pov-led det-pov-led-r" aria-hidden="true"></span>
                <div class="det-pov-lcd ${lcdClass}" id="det-pov-lcd" aria-live="polite">
                  <div class="det-pov-lcd-top">
                    <span id="det-pov-st">${stText}</span>
                    <span id="det-pov-bat">${batText}</span>
                  </div>
                  <div class="det-pov-lcd-main" id="det-pov-val">${mainText}</div>
                  <div class="det-pov-lcd-sub" id="det-pov-sub">${subText}</div>
                </div>
                <button type="button" class="det-part-hit det-hit-led-l ${det.lastPart === "led" ? "is-last-hit" : ""}" data-det-part="led" aria-label="頂部左側警示燈罩"></button>
                <button type="button" class="det-part-hit det-hit-led-r ${det.lastPart === "led" ? "is-last-hit" : ""}" data-det-part="led" aria-label="頂部右側警示燈罩"></button>
                <button type="button" class="det-part-hit det-hit-sensor ${det.lastPart === "sensor" ? "is-last-hit" : ""}" data-det-part="sensor" aria-label="機身上緣進氣感測口"></button>
                <button type="button" class="det-part-hit det-hit-lcd ${det.lastPart === "lcd" ? "is-last-hit" : ""}" data-det-part="lcd" aria-label="正面液晶螢幕"></button>
                <button type="button" class="det-part-hit det-hit-buzzer ${det.lastPart === "buzzer" ? "is-last-hit" : ""}" data-det-part="buzzer" aria-label="右下蜂鳴器發聲孔"></button>
                <button type="button" class="det-part-hit det-pov-pwr-hit ${det.lastPart === "power" ? "is-last-hit" : ""}${hintClass}" id="btn-det-power" data-det-part="power" aria-label="機身中央實體按鍵"></button>
              </div>
              <div class="det-obs-strip is-${det.obsKind}" id="det-obs-strip" role="status" aria-live="polite">
                <span class="scene-log-tag">${readyToWear ? "待機正常" : "儀器檢視"}</span>
                <span class="scene-log-text">${det.obsNote}</span>
              </div>
            </div>
          `;

          const frame = overlayEl.querySelector("#det-pov-frame");
          const pwrBtn = overlayEl.querySelector("#btn-det-power");
          const toWearBtn = overlayEl.querySelector("#btn-det-to-wear");

          if (frame) {
            frame.addEventListener("contextmenu", (e) => e.preventDefault());
            frame.addEventListener("click", (e) => {
              const hit = e.target.closest("[data-det-part]");
              det.confirmSkip = false;
              if (!hit) {
                det.lastPart = null;
                det.obsKind = "neutral";
                det.obsNote = "黃黑防摔橡膠外殼與背面金屬鱷魚夾結構完好；點看看正面各實體部件。";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                renderStep();
                return;
              }
              const part = hit.dataset.detPart;
              if (part === "power") return; // 由專屬 pointerdown/up 處理長短按邏輯
              det.lastPart = part;
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              if (part === "led") {
                det.obsKind = "neutral";
                det.obsNote =
                  det.powerState === "off"
                    ? "頂部左右高亮度警示燈罩：目前未通電，開機自檢與觸發警報時會同步閃爍紅光。"
                    : "頂部警示燈罩透明無裂痕，確保佩戴於視線餘光可見處才能第一時間察覺閃燈。";
              } else if (part === "sensor") {
                det.obsKind = "neutral";
                det.obsNote = "螢幕上緣進氣感測口（附防塵透氣膜）：空氣由此擴散進感測元件，佩戴時務必朝外且不可被外套或手套遮蓋。";
              } else if (part === "lcd") {
                det.obsKind = det.powerState === "ready" ? "ok" : "neutral";
                det.obsNote =
                  det.powerState === "off"
                    ? "正面液晶螢幕目前完全漆黑未通電，看不到電量與氣體讀數。"
                    : det.powerState === "fas"
                    ? "螢幕停在「FAS?」，等待你在車庫新鮮空氣下確認歸零基準（Fresh Air Setup）。"
                    : "螢幕清晰顯示電量 98% 與 CO 即時監測值，待機時可短按機身鍵檢視警報門檻與峰值。";
              } else if (part === "buzzer") {
                det.obsKind = "neutral";
                det.obsNote = "右下高分貝蜂鳴器發聲孔：表面乾燥無異物堵塞，出勤進屋絕不可貼膠帶或按靜音。";
              }
              renderStep();
            });
          }

          if (pwrBtn) {
            const triggerLongPress = () => {
              holdTriggered = true;
              isHolding = false;
              pwrBtn.classList.remove("is-holding");
              det.lastPart = "power";
              if (det.powerState === "off") {
                det.powerState = "booting";
                det.obsKind = "neutral";
                det.obsNote = "「嗶——！」長按開機成功！頂部紅燈閃爍、蜂鳴與螢幕全段自檢中…";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("detectorBoot");
                renderStep();
                const ms = window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion() ? 220 : 620;
                bootTimer = setTimeout(() => {
                  det.powerState = "fas";
                  det.obsKind = "neutral";
                  det.obsNote = "自檢完成，螢幕顯示「FAS?」（車庫清新空氣歸零確認）。請再點按一次按鍵執行歸零。";
                  renderStep();
                }, ms);
              } else if (det.powerState === "ready") {
                det.obsKind = "warn";
                det.obsNote = "長按鍵會啟動 3-2-1 關機倒數！剛測好歸零別不小心關機了，請點右上角選擇佩戴位置。";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statDown");
                renderStep();
              }
            };

            const triggerShortPress = () => {
              det.lastPart = "power";
              if (det.powerState === "off") {
                det.obsKind = "warn";
                det.obsNote = "短按了一下沒開機——隨身偵測器通常有防誤觸設計，試著「按住」機身按鍵約 1 秒不放看看。";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                renderStep();
              } else if (det.powerState === "fas") {
                det.powerState = "zeroing";
                det.obsKind = "neutral";
                det.obsNote = "在車庫新鮮空氣中執行感測器歸零校準（ZERO CAL）…";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
                renderStep();
                const ms = window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion() ? 200 : 520;
                bootTimer = setTimeout(() => {
                  det.powerState = "ready";
                  det.infoPage = 0;
                  det.obsKind = "ok";
                  det.obsNote = "歸零通過（CO 0 ppm・電量 98%）！可短按檢視 35/100 ppm 警報門檻與峰值，或直接前往選擇佩戴位置。";
                  if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hazardFound");
                  renderStep();
                }, ms);
              } else if (det.powerState === "ready") {
                det.infoPage = (det.infoPage + 1) % 3;
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                if (det.infoPage === 1) {
                  det.obsKind = "ok";
                  det.obsNote = "檢視警報設定：CO 低報 35 ppm、高報 100 ppm，設定正常無改動。";
                } else if (det.infoPage === 2) {
                  det.obsKind = "ok";
                  det.obsNote = "檢視歷史峰值紀錄（PEAK）：目前為 0 ppm，已清零就緒。";
                } else {
                  det.obsKind = "ok";
                  det.obsNote = "返回即時監測畫面（CO 0 ppm・電量 98%），點右上角決定佩戴位置。";
                }
                renderStep();
              }
            };

            pwrBtn.addEventListener("contextmenu", (e) => e.preventDefault());
            pwrBtn.addEventListener("pointerdown", (e) => {
              if (det.powerState === "booting" || det.powerState === "zeroing") return;
              if (e.pointerType === "mouse" && e.button !== 0) return;
              e.preventDefault();
              if (pwrBtn.setPointerCapture && e.pointerId !== undefined) {
                try { pwrBtn.setPointerCapture(e.pointerId); } catch (_) {}
              }
              det.confirmSkip = false;
              cancelHold();
              holdTriggered = false;
              isHolding = true;
              pwrBtn.classList.add("is-holding");
              const holdMs = window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion() ? 450 : 880;
              holdTimer = setTimeout(triggerLongPress, holdMs);
            });

            const onRelease = (e) => {
              if (!isHolding) return;
              e.preventDefault();
              pwrBtn.classList.remove("is-holding");
              cancelHold();
              if (!holdTriggered) {
                triggerShortPress();
              }
            };

            pwrBtn.addEventListener("pointerup", onRelease);
            pwrBtn.addEventListener("pointercancel", () => {
              pwrBtn.classList.remove("is-holding");
              cancelHold();
            });
            pwrBtn.addEventListener("pointerleave", () => {
              if (isHolding) {
                pwrBtn.classList.remove("is-holding");
                cancelHold();
              }
            });
            // 鍵盤操作備援：Enter / Space 依當下狀態觸發對應合理操作
            pwrBtn.addEventListener("keydown", (e) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              if (det.powerState === "off") triggerLongPress();
              else triggerShortPress();
            });
          }

          if (toWearBtn) {
            toWearBtn.addEventListener("click", () => {
              if (det.powerState !== "ready" && !det.confirmSkip) {
                det.confirmSkip = true;
                det.obsKind = "warn";
                det.obsNote =
                  "你尚未完成隨身氣體偵測器的開機與新鮮空氣歸零確認；若確定現在直接帶去佩戴，請再點一次右上角按鈕。";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                renderStep();
                return;
              }
              clearTimers();
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
              det.confirmSkip = false;
              det.step = "wear";
              det.obsKind = "neutral";
              det.obsNote = "想好氣體擴散特性與操作動線：點擊救護員身上或腳邊想要配掛的位置（胸前領口／腰間皮帶／腳邊急救包低處）。";
              renderStep();
            });
          }
          return;
        }

        // =====================================================================
        // 步驟 2：全實景救護員全身圖（c4_act_detector_wear.jpg）— 選擇偵測器佩戴位置！
        // =====================================================================
        const wearMeta = {
          chest: {
            label: "胸前領口／反光背心前襟",
            pinX: 50.1,
            pinY: 39.8,
            previewNote: "已預覽夾在胸前領口／背心前襟（感測口朝外），確認後將以此位置上勤。"
          },
          waist: {
            label: "腰間黑色勤務皮帶",
            pinX: 50.2,
            pinY: 55.2,
            previewNote: "已預覽夾在腰間勤務皮帶側邊，確認後將以此位置上勤。"
          },
          floor: {
            label: "腳邊急救包低處（靠近地面）",
            pinX: 58.6,
            pinY: 85.0,
            previewNote: "已預覽掛在腳邊地上急救包側邊低處，確認後將以此位置上勤。"
          }
        };

        const pickedMeta = det.wearPos ? wearMeta[det.wearPos] : null;
        const miniDetSvg = `<svg class="wear-mini-det" viewBox="0 0 28 36" aria-hidden="true"><rect x="3" y="2" width="22" height="32" rx="6" fill="#eab326" stroke="#14181e" stroke-width="2.4"/><rect x="7" y="7" width="14" height="11" rx="2" fill="#102b1f" stroke="#1a1f26" stroke-width="1.4"/><circle cx="14" cy="24" r="3.4" fill="#1e242c" stroke="#e2524a" stroke-width="1.4"/></svg>`;

        overlayEl.innerHTML = `
          <div class="photo-sim-wrap det-wear-wrap" role="dialog" aria-label="選擇隨身氣體偵測器佩戴位置">
            <div class="photo-sim-bar">
              <span class="photo-sim-status">步驟 2 / 2：請點擊畫面決定這顆氣體偵測器要掛在哪裡</span>
              <div class="photo-sim-navs">
                <button type="button" class="ghost-btn spatial-back-btn" id="btn-wear-back">← 回看偵測器</button>
                <button type="button" class="primary-btn photo-sim-cta" id="btn-wear-confirm" ${det.wearPos ? "" : "disabled"}>確認佩戴此位置 →</button>
              </div>
            </div>
            <div class="photo-sim-frame det-wear-frame" id="det-wear-frame">
              <img class="photo-sim-img" src="${wearSrc}" alt="深夜消防分隊車庫內的現代台灣救護員全身實景" draggable="false" />
              <button type="button" class="wear-zone-hit wear-hit-chest ${det.wearPos === "chest" ? "is-picked" : ""}" data-wear-pos="chest" aria-label="胸前領口／背心前襟"></button>
              <button type="button" class="wear-zone-hit wear-hit-waist ${det.wearPos === "waist" ? "is-picked" : ""}" data-wear-pos="waist" aria-label="腰間勤務皮帶"></button>
              <button type="button" class="wear-zone-hit wear-hit-floor ${det.wearPos === "floor" ? "is-picked" : ""}" data-wear-pos="floor" aria-label="腳邊急救包低處"></button>
              ${
                pickedMeta
                  ? `<div class="wear-clipped-marker" style="left:${pickedMeta.pinX}%; top:${pickedMeta.pinY}%;" aria-hidden="true">${miniDetSvg}</div>`
                  : ""
              }
            </div>
            <div class="wear-bottom-dock">
              <div class="cabin-gear-strip" role="radiogroup" aria-label="佩戴位置選擇">
                <button type="button" class="cabin-gear-chip ${det.wearPos === "chest" ? "is-on" : ""}" data-wear-pos="chest">胸前領口</button>
                <button type="button" class="cabin-gear-chip ${det.wearPos === "waist" ? "is-on" : ""}" data-wear-pos="waist">腰間皮帶</button>
                <button type="button" class="cabin-gear-chip ${det.wearPos === "floor" ? "is-on" : ""}" data-wear-pos="floor">腳邊急救包低處</button>
              </div>
              <div class="det-obs-strip is-${det.obsKind}" id="det-obs-strip" role="status" aria-live="polite">
                <span class="scene-log-tag">佩戴位置</span>
                <span class="scene-log-text">${det.obsNote}</span>
              </div>
            </div>
          </div>
        `;

        const wearFrame = overlayEl.querySelector("#det-wear-frame");
        if (wearFrame) {
          wearFrame.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-wear-pos]");
            if (!btn) {
              det.obsKind = "neutral";
              det.obsNote = "這處不適合配掛隨身儀器，請點擊救護員胸前、腰間或腳邊急救包位置。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              renderStep();
            }
          });
        }

        overlayEl.querySelectorAll("[data-wear-pos]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const pos = btn.dataset.wearPos;
            det.wearPos = pos;
            det.obsKind = "neutral";
            det.obsNote = (wearMeta[pos] && wearMeta[pos].previewNote) || "";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("equip");
            renderStep();
          });
        });

        const backBtn = overlayEl.querySelector("#btn-wear-back");
        if (backBtn) {
          backBtn.addEventListener("click", () => {
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            det.step = "device";
            det.confirmSkip = false;
            det.obsKind = det.powerState === "ready" ? "ok" : "neutral";
            det.obsNote =
              det.powerState === "ready"
                ? "機況與歸零皆正常（CO 0 ppm・電量 98%），確認無誤後點右上角返回選擇佩戴位置。"
                : "返回隨身氣體偵測器實機檢查畫面，可繼續檢查機身與操作實體按鍵。";
            renderStep();
          });
        }

        const confirmBtn = overlayEl.querySelector("#btn-wear-confirm");
        if (confirmBtn) {
          confirmBtn.addEventListener("click", () => {
            if (!det.wearPos) return;
            clearTimers();
            const chosenPos = det.wearPos;
            const finalPowerState = det.powerState;
            const wasReady = det.powerState === "ready";
            overlayEl.classList.add("hidden");
            overlayEl.innerHTML = "";
            if (typeof opts.onComplete === "function") {
              opts.onComplete({
                wearPos: chosenPos,
                powerState: finalPowerState,
                readyToWear: wasReady
              });
            }
          });
        }
      }

      renderStep();
    }

    /**
     * 機關 ①B：節點 2 入屋後頂部中央浮出「隨身氣體偵測器」即時 0 → 115 ppm 狂飆爆閃視窗
     */
    function mountLiveCoDetector(dockEl, targetPpm) {
      clearTimers();
      if (!dockEl) return;
      const peak = targetPpm || 115;
      dockEl.classList.remove("hidden");
      dockEl.innerHTML = `
        <div class="live-det-widget is-alarm" id="live-det-widget" role="status" aria-live="polite">
          <div class="live-det-top">
            <span class="live-det-led"></span>
            <span class="live-det-tag">隨身氣體偵測器</span>
            <span class="live-det-led"></span>
          </div>
          <div class="live-det-lcd">
            <div class="live-det-row">
              <span class="live-det-gas">CO</span>
              <span class="live-det-alarm-pill" id="live-det-pill">偵測上升</span>
            </div>
            <div class="live-det-val"><b id="live-det-num">0</b><span>ppm</span></div>
          </div>
        </div>
      `;

      const numEl = dockEl.querySelector("#live-det-num");
      const pillEl = dockEl.querySelector("#live-det-pill");
      const steps = [12, 34, 62, 89, 108, peak];
      let idx = 0;

      if (window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion()) {
        numEl.textContent = String(peak);
        pillEl.textContent = "HIGH ALARM";
        pillEl.classList.add("is-critical");
        return;
      }

      coRampTimer = setInterval(() => {
        if (!numEl || !dockEl || dockEl.classList.contains("hidden")) {
          clearTimers();
          return;
        }
        const val = steps[Math.min(idx, steps.length - 1)];
        numEl.textContent = String(val);
        if (val >= 35) {
          pillEl.textContent = val >= 100 ? "HIGH ALARM" : "LOW ALARM";
          pillEl.classList.toggle("is-critical", val >= 100);
        }
        idx += 1;
        if (idx >= steps.length) {
          clearInterval(coRampTimer);
          coRampTimer = null;
        }
      }, 240);
    }

    function unmountLiveCoDetector(dockEl) {
      clearTimers();
      if (!dockEl) return;
      dockEl.classList.add("hidden");
      dockEl.innerHTML = "";
    }

    /**
     * 機關 ②：節點 4「零 ? 標點全物件可點實景巡檢 → 手繪 2.5D 立體建築剖面決策」
     */
    function renderSceneInspectAndDecide(stageEl, choicesEl, opts) {
      if (!stageEl || !choicesEl) return;
      const cfg = opts.node.sceneInspect || {};
      const objects = cfg.objects || [];
      const foundIds = opts.foundIds || [];
      const reqCount = cfg.requiredCount || 2;
      const inspectDone = foundIds.length >= reqCount;
      const showStep2 = Boolean(opts.step === "decide");

      // =====================================================================
      // 步驟 1：全實景無標點物件巡檢（隱藏異常總數分母、全程開放進入配置，送出時分級評量）
      // =====================================================================
      if (!showStep2) {
        const inspectPrompt =
          cfg.inspectPrompt || "現場實景巡檢：點擊畫面中各處物件檢視環境與潛在風險";
        const ctaDoneLabel = cfg.ctaInspectDone || "結束巡檢・進入立體格局 →";
        const sceneAltText = cfg.sceneAlt || "現場實景環境巡檢畫面";
        const confirmZero = Boolean(opts.confirmZeroInspect);

        const barStatus = opts.showHints
          ? `${inspectPrompt}（教官提示：已鎖定 ${foundIds.length}/${reqCount}）`
          : `${inspectPrompt}（已標記 ${foundIds.length} 處）`;
        const ctaLabel = confirmZero
          ? "尚未檢視現場物件，再點一次直接進入配置 →"
          : ctaDoneLabel;

        const zonesHtml = objects
          .map((obj) => {
            const found = obj.isAnomaly && foundIds.includes(obj.id);
            const isLast = opts.lastObjId === obj.id;
            const hintClass = opts.showHints && obj.isAnomaly && !found ? " is-inst-hint" : "";
            return `
              <button type="button"
                class="scene-obj-zone ${found ? "is-found" : ""} ${isLast ? "is-last-hit" : ""}${hintClass}"
                data-obj-id="${obj.id}"
                style="left:${obj.x}%; top:${obj.y}%; width:${obj.w}%; height:${obj.h}%;"
                aria-label="檢查 ${obj.title}">
              </button>
            `;
          })
          .join("");

        const foundPinsHtml = objects
          .filter((o) => o.isAnomaly && foundIds.includes(o.id))
          .map((o, idx) => {
            return `
              <div class="scene-found-marker" style="left:${o.pinX}%; top:${o.pinY}%;" aria-hidden="true">
                <span class="scene-found-dot">${SVG_CHECK}</span>
                <span class="scene-found-lbl">異常 ${idx + 1}</span>
              </div>
            `;
          })
          .join("");

        stageEl.innerHTML = `
          <div class="photo-sim-wrap scene-inspect-wrap">
            <div class="photo-sim-bar ${opts.showHints && inspectDone ? "is-complete" : ""}">
              <span class="photo-sim-status">${barStatus}</span>
              <button type="button" class="primary-btn photo-sim-cta ${confirmZero ? "is-confirm-warn" : ""}" id="btn-inspect-to-decide">${ctaLabel}</button>
            </div>
            <div class="photo-sim-frame scene-photo-frame" id="scene-photo-frame">
              <img class="photo-sim-img" src="${opts.sceneSrc}" alt="${sceneAltText}" />
              ${zonesHtml}
              ${foundPinsHtml}
            </div>
          </div>
        `;

        const frame = stageEl.querySelector("#scene-photo-frame");
        if (frame) {
          frame.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-obj-id]");
            if (btn) {
              const targetObj = objects.find((o) => o.id === btn.dataset.objId) || null;
              if (typeof opts.onInspectObject === "function") opts.onInspectObject(targetObj);
            } else {
              if (typeof opts.onInspectObject === "function") opts.onInspectObject(null);
            }
          });
        }

        const nextBtn = stageEl.querySelector("#btn-inspect-to-decide");
        if (nextBtn) {
          nextBtn.addEventListener("click", () => {
            if (typeof opts.onGoDecide === "function") opts.onGoDecide();
          });
        }

        // 下方對話欄：顯示剛才點擊該物件的寫實觀察紀錄（全程附推進鍵方便手機單手操作）
        choicesEl.innerHTML = "";
        const logRow = document.createElement("div");
        logRow.className = "scene-inspect-footer-row";
        logRow.innerHTML = `
          <div class="scene-inspect-log is-${opts.lastNoteKind || "neutral"}" id="scene-inspect-log" role="status" aria-live="polite">
            <span class="scene-log-tag">${opts.lastNoteKind === "anomaly" ? "異常鎖定" : confirmZero ? "操作提醒" : "現場觀察"}</span>
            <span class="scene-log-text">${opts.lastNote || ""}</span>
          </div>
          <button type="button" class="primary-btn scene-footer-next ${confirmZero ? "is-confirm-warn" : ""}" id="btn-inspect-footer-next">${ctaLabel}</button>
        `;
        choicesEl.appendChild(logRow);
        const footNext = logRow.querySelector("#btn-inspect-footer-next");
        if (footNext) {
          footNext.addEventListener("click", () => {
            if (typeof opts.onGoDecide === "function") opts.onGoDecide();
          });
        }
        return;
      }

      // =====================================================================
      // 步驟 2：手繪 2.5D 立體建築／道路剖面決策（無文字標註、無紅綠破題色、A/B/C 隨機洗牌同步）
      // =====================================================================
      const choices = opts.orderedChoices || [];
      const selectedGid = opts.selectedGeomId;
      const zonesMap = cfg.cutawayZones || {};
      const letters = ["A", "B", "C", "D"];
      const decidePrompt =
        cfg.decidePrompt || "2.5D 立體格局：點圖中區域預覽位置，並由下方決定團隊處置";
      const backLabel = cfg.backLabel || "← 回看現場實景";
      const cutawayAlt = cfg.cutawayAlt || "2.5D 立體空間剖面配置圖";

      const SVG_AMBULANCE =
        '<svg viewBox="0 0 42 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M34 8l7-2.8v9.6L34 12V8z" fill="rgba(255,232,140,0.48)" stroke="none"/>' +
        '<rect x="2" y="3" width="21" height="14" rx="2.2" fill="rgba(244,237,224,0.96)" stroke="#1b1b1d"/>' +
        '<rect x="2.2" y="4.2" width="2.2" height="11.6" rx="0.6" fill="#c8372d" stroke="none"/>' +
        '<path d="M23 5h6.5l4.2 3.5V15a2 2 0 0 1-2 2H23V5z" fill="rgba(244,237,224,0.96)" stroke="#1b1b1d"/>' +
        '<path d="M25.5 7.2h3.4l2.5 2.1v2.2h-5.9V7.2z" fill="#2c3e50" stroke="none"/>' +
        '<rect x="4.5" y="10.2" width="17.5" height="2.4" fill="#d43f35" stroke="none"/>' +
        '<path d="M12.5 6.2v4.6M10.2 8.5h4.6" stroke="#c8372d" stroke-width="2"/>' +
        '<rect x="20" y="1.4" width="3.5" height="2" rx="0.8" fill="#d43f35" stroke="none"/>' +
        '<circle cx="33.4" cy="11.8" r="1.4" fill="#ffe066" stroke="none"/>' +
        '</svg>';
      const cutawayZonesHtml = choices
        .map((ch, idx) => {
          const z = zonesMap[ch.geomId];
          if (!z) return "";
          const letter = letters[idx] || String(idx + 1);
          const active = selectedGid === ch.geomId;
          const activeMarker =
            active && z.pinIcon === "ambulance"
              ? `<span class="cutaway-amb-badge" style="transform:rotate(${z.angle || 0}deg);" aria-hidden="true">${SVG_AMBULANCE}</span>`
              : active
              ? `<img class="cutaway-pin-avatar" src="assets/characters/player_avatar.png" alt="目前預覽位置" />`
              : "";
          return `
            <button type="button"
              class="cutaway-zone-hit ${active ? "is-selected" : ""}"
              data-geom-id="${ch.geomId}"
              style="left:${z.x}%; top:${z.y}%; width:${z.w}%; height:${z.h}%;"
              aria-label="預覽位置 ${letter}：${z.zoneTitle}">
              <span class="cutaway-zone-pin">
                <span class="cutaway-pin-key">${letter}</span>
                ${activeMarker}
              </span>
            </button>
          `;
        })
        .join("");

      stageEl.innerHTML = `
        <div class="photo-sim-wrap cutaway-decide-wrap">
          <div class="photo-sim-bar">
            <span class="photo-sim-status">${decidePrompt}</span>
            <button type="button" class="ghost-btn spatial-back-btn" id="btn-back-inspect">${backLabel}</button>
          </div>
          <div class="photo-sim-frame cutaway-frame" id="cutaway-frame">
            <img class="photo-sim-img" src="${opts.cutawaySrc}" alt="${cutawayAlt}" />
            ${cutawayZonesHtml}
          </div>
        </div>
      `;

      const backBtn = stageEl.querySelector("#btn-back-inspect");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          if (typeof opts.onBackInspect === "function") opts.onBackInspect();
        });
      }

      stageEl.querySelectorAll(".cutaway-zone-hit").forEach((btn) => {
        btn.addEventListener("click", () => {
          const gid = btn.dataset.geomId;
          if (typeof opts.onSelectZone === "function") opts.onSelectZone(gid);
        });
      });

      // 下方選項區：3 張洗牌同步之精煉決策卡（點即執行，懸停與立體剖面頭像雙向連動）
      choicesEl.innerHTML = "";
      const list = document.createElement("div");
      list.className = "cutaway-choices-list";
      choices.forEach((ch, idx) => {
        const letter = letters[idx] || String(idx + 1);
        const z = zonesMap[ch.geomId] || { zoneTitle: `區域 ${letter}` };
        const active = selectedGid === ch.geomId;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn cutaway-choice-btn" + (active ? " is-highlighted" : "");
        btn.dataset.geomId = ch.geomId;
        btn.dataset.choiceIndex = String(idx + 1);
        btn.innerHTML = `
          <span class="choice-cursor" aria-hidden="true">▸</span>
          <div class="choice-main">
            <span class="choice-key">${letter}</span>
            <span class="cutaway-choice-body"><em class="cutaway-zone-tag">${z.zoneTitle}</em>${ch.label}</span>
          </div>
          ${opts.showHints && ch.instructorHint ? `<div class="choice-hint">[教官提詞] ${ch.instructorHint}</div>` : ""}
        `;
        btn.addEventListener("mouseenter", () => {
          if (selectedGid !== ch.geomId && typeof opts.onSelectZone === "function") {
            opts.onSelectZone(ch.geomId);
          }
        });
        btn.addEventListener("click", () => {
          if (typeof opts.onConfirmChoice === "function") opts.onConfirmChoice(ch);
        });
        list.appendChild(btn);
      });
      choicesEl.appendChild(list);
    }

    /**
     * 機關 ③：節點 5「救護車後艙 5 連貫實景動作分解圖」實體器材點選操作
     * - 動作圖 1 (workbench)：右側長椅看向左前方阿嬤、監視器、壁面流量計、前座急救包、上方毛毯櫃、右側雨窗與前艙駕駛背影
     * - 動作圖 2 (flowmeter)：藍手套轉動壁掛流量計側邊黑色圓形旋鈕（即時浮球動畫）
     * - 動作圖 3 (prime_valve)：第一人稱雙手舉起非再吸入面罩（零劇透按鈕！需主動點中央白色單向閥先充飽儲氣袋）
     * - 送出後依操作切出 動作圖 4 (bag_collapse) / 動作圖 5 (perfect_warm) / BE-4 (c4_be4_spo2_trap)
     */
    function renderOxygenSim(stageEl, choicesEl, opts) {
      if (!stageEl || !choicesEl) return;
      const sim = opts.simState;
      const cfg = opts.node.oxygenSim || {};
      const assets = opts.assets || {};
      const flows = [0, 2, 6, 10, 15];
      // 對應動作圖 2 垂直透明玻璃管內浮球位置（top% 由下至上：0L=37.5% → 15L=19.2%）
      const flowTopMap = { 0: 37.5, 2: 33.4, 6: 29.0, 10: 24.0, 15: 19.2 };
      const ballTop = flowTopMap[sim.flow] !== undefined ? flowTopMap[sim.flow] : 37.5;

      const deviceName = sim.device === "nrm" ? "非再吸入面罩" : sim.device === "nasal" ? "一般鼻導管" : "未選取";
      const canSubmit = Boolean(sim.device) && !sim.locked;

      let sceneImgSrc = assets.workbench;
      let sceneAlt = "台灣 119 救護車後艙第一人稱視角";
      let viewBanner = "救護車後艙實景：點擊監視器、壁面流量計、前座急救包、上方毛毯櫃或側窗操作";
      let innerHtml = "";

      if (sim.view === "flowmeter") {
        sceneImgSrc = assets.flowmeter;
        sceneAlt = "藍手套轉開救護車壁掛氧氣流量計側邊旋鈕";
        viewBanner = `壁掛氧氣流量計特寫（目前流量：${sim.flow} L/min）— 點側邊黑色旋鈕或選取刻度`;
        innerHtml = `
          <div class="fm-ball-track" aria-hidden="true">
            <span class="fm-float-ball" style="top:${ballTop}%;"></span>
          </div>
          <button type="button" class="cabin-hit fm-knob-hit" id="hit-fm-knob" title="點擊旋轉壁面流量開關" aria-label="旋轉氧氣流量計側邊旋鈕"></button>
          <div class="fm-dial-dock" role="group" aria-label="氧氣流量刻度">
            <div class="fm-dial-readout"><b>${sim.flow}</b><span>L/min</span></div>
            <div class="fm-dial-btns">
              ${flows
                .map(
                  (f) =>
                    `<button type="button" class="fm-step-btn ${sim.flow === f ? "is-selected" : ""}" data-o2-flow="${f}">${f}L</button>`
                )
                .join("")}
            </div>
          </div>
        `;
      } else if (sim.view === "prime_valve") {
        sceneImgSrc = assets.primeValve;
        sceneAlt = "雙手戴藍手套舉起非再吸入氧氣面罩特寫";
        viewBanner = `手持非再吸入面罩（壁面供氧：${sim.flow} L/min）— 點擊面罩各部位檢視或調整`;
        const bagStateClass = sim.bagPrimed
          ? sim.flow >= 10
            ? "is-inflated"
            : "is-half"
          : "is-unprimed";
        innerHtml = `
          <div class="nrm-bag-veil ${bagStateClass}" aria-hidden="true"></div>
          <button type="button" class="cabin-hit nrm-nose-hit" data-nrm-part="nose" aria-label="檢查鼻樑壓條" title="鼻樑壓條"></button>
          <button type="button" class="cabin-hit nrm-valve-hit" data-nrm-part="valve" aria-label="面罩中央白色單向閥" title="面罩內側白色單向閥"></button>
          <button type="button" class="cabin-hit nrm-bag-hit" data-nrm-part="bag" aria-label="面罩下方透明儲氣袋" title="透明儲氣袋"></button>
          <button type="button" class="cabin-hit nrm-wallfm-hit" data-nrm-part="wall_fm" aria-label="調整後方壁掛氧氣流量計" title="前往壁掛氧氣流量計"></button>
        `;
      } else {
        // 動作圖 1：救護車後艙完整朝前艙視角
        const monPop =
          sim.activePopover === "monitor"
            ? `
          <div class="cabin-popover cabin-pop-monitor" role="dialog" aria-label="攜帶式生理監視器讀數">
            <div class="cabin-pop-head">
              <span>攜帶式生理監視器</span>
              <button type="button" class="cabin-pop-close" data-close-pop="1" aria-label="關閉">×</button>
            </div>
            <div class="spo2-readouts">
              <div class="spo2-big"><em>%SpO₂</em><strong>99</strong></div>
              <div class="spo2-pr"><em>PR bpm</em><b>92</b></div>
            </div>
            <svg class="spo2-pleth-svg" viewBox="0 0 180 30" preserveAspectRatio="none" aria-hidden="true">
              <polyline class="spo2-pleth-line" points="0,22 14,22 22,6 28,24 34,17 42,22 60,22 68,6 74,24 80,17 88,22 106,22 114,6 120,24 126,17 134,22 152,22 160,6 166,24 172,17 180,22" />
            </svg>
          </div>`
            : "";

        const bagPop =
          sim.activePopover === "bag"
            ? `
          <div class="cabin-popover cabin-pop-bag" role="dialog" aria-label="挑選急救包內給氧耗材">
            <div class="cabin-pop-head">
              <span>急救包・給氧耗材</span>
              <button type="button" class="cabin-pop-close" data-close-pop="1" aria-label="關閉">×</button>
            </div>
            <div class="cabin-pop-opts">
              <button type="button" class="cabin-pick-btn ${sim.device === "nasal" ? "is-selected" : ""}" data-o2-dev="nasal">
                <strong>一般細鼻導管</strong>
                <span>掛耳式雙鼻孔軟管</span>
              </button>
              <button type="button" class="cabin-pick-btn ${sim.device === "nrm" ? "is-selected" : ""}" data-o2-dev="nrm">
                <strong>非再吸入氧氣面罩</strong>
                <span>透明面罩附下方儲氣袋</span>
              </button>
            </div>
          </div>`
            : "";

        const winPop =
          sim.activePopover === "window"
            ? `
          <div class="cabin-popover cabin-pop-window" role="dialog" aria-label="後艙車窗與寒流空調狀態">
            <div class="cabin-pop-head">
              <span>車外寒流 11°C 降雨</span>
              <button type="button" class="cabin-pop-close" data-close-pop="1" aria-label="關閉">×</button>
            </div>
            <div class="cabin-pop-opts">
              <button type="button" class="cabin-pick-btn ${sim.windowClosed ? "is-selected" : ""}" data-o2-win="closed">
                <strong>維持車窗緊閉・空調切外氣循環</strong>
                <span>後艙車窗保持關閉並導入車外氣流</span>
              </button>
              <button type="button" class="cabin-pick-btn ${!sim.windowClosed ? "is-selected" : ""}" data-o2-win="open">
                <strong>拉開後艙車窗直接通風</strong>
                <span>打開側窗以自然風加速車內換氣</span>
              </button>
            </div>
          </div>`
            : "";

        innerHtml = `
          <div class="wb-mon-screen-glow" aria-hidden="true"><span>99</span></div>
          <button type="button" class="cabin-hit wb-hit-cabinet ${sim.blanketOn ? "is-active-gear" : ""}" data-wb-target="blanket" aria-label="上方器材櫃折疊毛毯" title="上方器材櫃（保暖毛毯）"></button>
          <button type="button" class="cabin-hit wb-hit-flowmeter ${sim.flow > 0 ? "is-active-gear" : ""}" data-wb-target="flowmeter" aria-label="左側壁面氧氣流量計" title="左側壁面氧氣流量計"></button>
          <button type="button" class="cabin-hit wb-hit-monitor" data-wb-target="monitor" aria-label="左側檯面攜帶式生理監視器" title="攜帶式生理監視器"></button>
          <button type="button" class="cabin-hit wb-hit-grandma" data-wb-target="grandma" aria-label="查看擔架床上的阿嬤" title="擔架床上的阿嬤"></button>
          <button type="button" class="cabin-hit wb-hit-jumpbag ${sim.device ? "is-active-gear" : ""}" data-wb-target="bag" aria-label="前座藍紅急救包給氧器材" title="前座急救包（選擇給氧器材）"></button>
          <button type="button" class="cabin-hit wb-hit-window" data-wb-target="window" aria-label="右側雨夜後艙車窗" title="右側後艙車窗"></button>
          ${monPop}${bagPop}${winPop}
        `;
      }

      const topNavBtns =
        sim.view === "workbench"
          ? ""
          : `
            <div class="photo-sim-navs">
              ${
                sim.view === "flowmeter" && sim.device === "nrm"
                  ? `<button type="button" class="ghost-btn spatial-back-btn" data-nav-view="prime_valve">檢視手中面罩 →</button>`
                  : sim.view === "prime_valve"
                  ? `<button type="button" class="ghost-btn spatial-back-btn" data-nav-view="flowmeter">調整壁面流量計 →</button>`
                  : ""
              }
              <button type="button" class="ghost-btn spatial-back-btn" data-nav-view="workbench">← 回到後艙視角</button>
            </div>
          `;

      stageEl.innerHTML = `
        <div class="photo-sim-wrap cabin-sim-wrap">
          <div class="photo-sim-bar">
            <span class="photo-sim-status">${viewBanner}</span>
            ${topNavBtns}
          </div>
          <div class="photo-sim-frame cabin-photo-frame is-view-${sim.view}" id="cabin-photo-frame">
            <img class="photo-sim-img" src="${sceneImgSrc}" alt="${sceneAlt}" />
            ${innerHtml}
          </div>
        </div>
      `;

      // 下方控制條：純實體器材名稱切換（零劇透動作文字！）＋即時觀察句＋確認處置鍵
      choicesEl.innerHTML = "";
      const dock = document.createElement("div");
      dock.className = "cabin-action-dock";
      dock.innerHTML = `
        <div class="cabin-gear-strip" role="toolbar" aria-label="救護車後艙實體器材">
          <button type="button" class="cabin-gear-chip ${sim.view === "workbench" && sim.activePopover === "monitor" ? "is-on" : ""}" data-chip="monitor">監視器 99%</button>
          <button type="button" class="cabin-gear-chip ${sim.view === "flowmeter" ? "is-on" : ""} ${sim.flow > 0 ? "is-set" : ""}" data-chip="flowmeter">壁面流量計 (${sim.flow}L)</button>
          <button type="button" class="cabin-gear-chip ${sim.activePopover === "bag" ? "is-on" : ""} ${sim.device ? "is-set" : ""}" data-chip="bag">急救包 (${deviceName})</button>
          ${
            sim.device === "nrm"
              ? `<button type="button" class="cabin-gear-chip ${sim.view === "prime_valve" ? "is-on" : ""} ${sim.bagPrimed ? "is-set" : ""}" data-chip="prime_valve">手中面罩${sim.bagPrimed ? SVG_CHECK : ""}</button>`
              : ""
          }
          <button type="button" class="cabin-gear-chip ${sim.blanketOn ? "is-set" : ""}" data-chip="blanket">毛毯${sim.blanketOn ? " (已備)" : ""}</button>
          <button type="button" class="cabin-gear-chip ${sim.activePopover === "window" ? "is-on" : ""} ${!sim.windowClosed ? "is-warn" : ""}" data-chip="window">側窗 (${sim.windowClosed ? "關" : "開"})</button>
        </div>
        <div class="cabin-submit-bar">
          <div class="cabin-status-note" id="cabin-status-note" role="status" aria-live="polite">${sim.statusNote || ""}</div>
          <button type="button" class="primary-btn o2-confirm-btn" id="btn-o2-submit" ${canSubmit ? "" : "disabled"}>
            替阿嬤戴上・確認處置 →
          </button>
        </div>
        ${opts.showHints && cfg.instructorHint ? `<div class="choice-hint o2-inst-hint">[教官提詞] ${cfg.instructorHint}</div>` : ""}
      `;
      choicesEl.appendChild(dock);

      const rerender = () => renderOxygenSim(stageEl, choicesEl, opts);

      // 共用動作派發（無論直接點實景圖上的實體器材，或點下方器材標籤，走完全相同邏輯）
      function triggerCabinItem(key) {
        if (sim.locked) return;
        if (key === "flowmeter") {
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
          sim.view = "flowmeter";
          sim.activePopover = null;
          sim.statusNote = `已切至左側壁掛氧氣流量計（目前 ${sim.flow} L/min），點擊側邊黑色旋鈕或選刻度調整流量。`;
          rerender();
        } else if (key === "prime_valve") {
          if (sim.device !== "nrm") return;
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
          sim.view = "prime_valve";
          sim.activePopover = null;
          sim.statusNote = `雙手舉起非再吸入氧氣面罩（目前壁面流量 ${sim.flow} L/min），點擊面罩各部位檢視或準備。`;
          rerender();
        } else if (key === "monitor") {
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
          sim.view = "workbench";
          sim.activePopover = sim.activePopover === "monitor" ? null : "monitor";
          sim.statusNote = "攜帶式生理監視器顯示綠色 SpO₂ 99%、心跳 92 bpm，波形規律。";
          rerender();
        } else if (key === "bag") {
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
          sim.view = "workbench";
          sim.activePopover = sim.activePopover === "bag" ? null : "bag";
          sim.statusNote = "打開前座急救包，挑選要給阿嬤使用的給氧耗材。";
          rerender();
        } else if (key === "blanket") {
          sim.view = "workbench";
          sim.activePopover = null;
          sim.blanketOn = !sim.blanketOn;
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(sim.blanketOn ? "equip" : "hover");
          sim.statusNote = sim.blanketOn
            ? "已從上方器材櫃抽出深藍灰保暖毛毯，待會一併幫阿嬤從胸口蓋到腳部禦寒。"
            : "已將保暖毛毯放回上方器材櫃。";
          rerender();
        } else if (key === "window") {
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
          sim.view = "workbench";
          sim.activePopover = sim.activePopover === "window" ? null : "window";
          sim.statusNote = "查看後艙雨夜側窗與寒流 11°C 空調循環設定。";
          rerender();
        } else if (key === "grandma") {
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
          if (sim.device === "nrm") {
            sim.view = "prime_valve";
            sim.activePopover = null;
            sim.statusNote = "準備幫阿嬤戴上面罩前，先低頭確認手中的非再吸入面罩。";
          } else {
            sim.activePopover = null;
            sim.statusNote = "阿嬤躺在擔架床上頭朝前艙，嘴唇略乾、神色虛弱，外頭寒流 11 度有點畏寒。";
          }
          rerender();
        }
      }

      // 1) 綁定動作圖 1 實景熱區與彈窗
      stageEl.querySelectorAll("[data-wb-target]").forEach((el) => {
        el.addEventListener("click", () => triggerCabinItem(el.dataset.wbTarget));
      });
      stageEl.querySelectorAll("[data-close-pop]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          sim.activePopover = null;
          rerender();
        });
      });
      stageEl.querySelectorAll("[data-o2-dev]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const chosenDev = btn.dataset.o2Dev;
          sim.device = chosenDev;
          sim.activePopover = null;
          if (chosenDev === "nasal") {
            sim.bagPrimed = false;
            if (sim.flow === 0) sim.flow = 2;
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
            sim.statusNote = `已從急救包取出「一般細鼻導管」（目前壁面流量 ${sim.flow} L/min）。`;
          } else {
            // 選非再吸入面罩後自然切入手持面罩視角（動作圖 3），由學員自主檢視面罩與單向閥！
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("equip");
            sim.view = "prime_valve";
            sim.statusNote = `已取出「非再吸入氧氣面罩」（目前壁面流量 ${sim.flow} L/min），戴上前記得確認面罩各處狀態。`;
          }
          rerender();
        });
      });
      stageEl.querySelectorAll("[data-o2-win]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const mode = btn.dataset.o2Win;
          sim.windowClosed = mode === "closed";
          sim.hvacFreshAir = sim.windowClosed;
          sim.activePopover = null;
          if (sim.windowClosed) {
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
            sim.statusNote = "維持後艙車窗緊閉、空調切換外氣循環，擋住車外 11°C 寒雨。";
          } else {
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statDown");
            sim.statusNote = "拉開車窗後 11°C 寒風細雨直接灌進後艙，阿嬤冷得發抖！（純居家 CO 毒源在屋內而非病人衣物上）";
          }
          rerender();
        });
      });

      // 2) 綁定動作圖 2 流量計旋鈕與刻度
      const knobHit = stageEl.querySelector("#hit-fm-knob");
      if (knobHit) {
        knobHit.addEventListener("click", () => {
          const curIdx = flows.indexOf(sim.flow);
          sim.flow = flows[(curIdx + 1) % flows.length];
          if (sim.flow === 0) sim.bagPrimed = false;
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(sim.flow > 0 ? "o2Valve" : "hover");
          sim.statusNote = `轉動側邊黑色旋鈕，壁面浮球升至 ${sim.flow} L/min。`;
          rerender();
        });
      }
      stageEl.querySelectorAll("[data-o2-flow]").forEach((btn) => {
        btn.addEventListener("click", () => {
          sim.flow = Number(btn.dataset.o2Flow);
          if (sim.flow === 0) sim.bagPrimed = false;
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(sim.flow > 0 ? "o2Valve" : "hover");
          sim.statusNote = `已將壁面氧氣流量計調至 ${sim.flow} L/min。`;
          rerender();
        });
      });

      // 3) 綁定動作圖 3 手持面罩各實體部位
      stageEl.querySelectorAll("[data-nrm-part]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const part = btn.dataset.nrmPart;
          if (part === "wall_fm") {
            triggerCabinItem("flowmeter");
            return;
          }
          if (part === "nose") {
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            sim.statusNote = "鼻樑壓條完整無鬆脫，待會戴上可貼合阿嬤鼻樑。";
            rerender();
            return;
          }
          if (part === "valve" || part === "bag") {
            if (sim.flow <= 0) {
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              sim.statusNote = "你手指按向面罩內側白色單向閥，但沒聽到出氣聲——儲氣袋仍是空的（壁面氧氣流量目前為 0 L/min）。";
              rerender();
              return;
            }
            sim.bagPrimed = true;
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("o2Valve");
            sim.statusNote =
              sim.flow >= 10
                ? `「嘶——」按壓面罩中央白色單向閥，純氧迅速湧入，下方透明儲氣袋已飽滿鼓起！（${sim.flow} L/min）`
                : `「嘶…」按壓中央白色單向閥，但流量僅 ${sim.flow} L/min，儲氣袋只鬆軟鼓起一半。`;
            rerender();
          }
        });
      });

      // 4) 頂部視角返回／切換與下方器材快速標籤
      stageEl.querySelectorAll("[data-nav-view]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetView = btn.dataset.navView;
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
          sim.view = targetView;
          sim.activePopover = null;
          rerender();
        });
      });
      dock.querySelectorAll("[data-chip]").forEach((btn) => {
        btn.addEventListener("click", () => triggerCabinItem(btn.dataset.chip));
      });

      // 5) 最終確認送出 → 直接切出 BE-4 / 動作圖 4 (吸扁) / 動作圖 5 (飽滿保暖)
      const submitBtn = dock.querySelector("#btn-o2-submit");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (!canSubmit) return;
          const meta = { windowClosed: sim.windowClosed, blanketOn: sim.blanketOn, flow: sim.flow };
          if (sim.device === "nasal" || sim.flow <= 2) {
            if (typeof opts.onSubmitResult === "function") opts.onSubmitResult("be_spo2", meta);
            return;
          }
          if (sim.flow < 10 || !sim.bagPrimed) {
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statDown");
            if (typeof opts.onSubmitResult === "function") opts.onSubmitResult("low_flow_trap", meta);
            return;
          }
          if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statUp");
          if (typeof opts.onSubmitResult === "function") opts.onSubmitResult("perfect", meta);
        });
      }
    }

    /**
     * 機關 ④：通用實景裝備工作台實測（卷一 #65、卷二 #67、卷三 #73）
     * - 零劇透、無發光紅圈；圖面全部實體物件皆可點擊檢視／實測
     * - 支援三種實體操作模式：click（單擊檢視／開關）、hold（長按測試防誤觸／拉測）、two_step（先發現異常再修正實測）
     * - 支援觸發後硬體光效（手電筒光束、LED 指揮棒亮燈、爆閃燈閃爍、無線電綠燈）
     */
    function renderEquipmentCheckSim(overlayEl, opts) {
      if (!overlayEl || !opts || !opts.config) return;
      clearTimers();
      overlayEl.classList.remove("hidden");

      const cfg = opts.config;
      const items = Array.isArray(cfg.items) ? cfg.items : [];
      const reqItems = items.filter((it) => it.required);
      const reqTotal = reqItems.length;
      const roleTier = opts.roleTier || "emt";
      const checkedIds = new Set();
      const step1Ids = new Set();
      let lastItemId = null;
      let obsNote =
        (cfg.defaultNoteByRole && cfg.defaultNoteByRole[roleTier]) ||
        cfg.defaultNote ||
        "直接點擊畫面中各件實體裝備檢視與實測，確認無缺損與電量正常。";
      let obsKind = "neutral"; // "neutral" | "ok" | "warn"

      let holdTimer = null;
      let holdTriggered = false;
      let holdingId = null;
      let confirmZero = false;

      function cancelHold() {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        holdingId = null;
      }

      function pickNote(item, field, fallback) {
        const byRole = item[field + "ByRole"];
        if (byRole && byRole[roleTier]) return byRole[roleTier];
        return item[field] || fallback || "";
      }

      function render() {
        cancelHold();
        const reqDone = reqItems.filter((it) => checkedIds.has(it.id)).length;
        const allDone = reqDone >= reqTotal;

        const hitsHtml = items
          .map((it) => {
            const isChecked = checkedIds.has(it.id);
            const isStep1 = !isChecked && step1Ids.has(it.id);
            const isLast = lastItemId === it.id;
            const hintCls = opts.showHints && it.required && !isChecked ? " is-inst-hint" : "";
            const fxCls = isChecked && it.glowEffect ? ` has-fx-${it.glowEffect}` : "";
            const badgeHtml = isChecked
              ? `<span class="equip-done-pill" aria-hidden="true">${SVG_CHECK}${it.doneTag || "已測"}</span>`
              : isStep1
              ? `<span class="equip-warn-pill" aria-hidden="true">發現異常</span>`
              : "";
            return `
              <button type="button"
                class="equip-hit ${isChecked ? "is-checked" : ""} ${isStep1 ? "is-step1" : ""} ${isLast ? "is-last-hit" : ""}${hintCls}${fxCls}"
                data-equip-id="${it.id}"
                style="left:${it.x}%; top:${it.y}%; width:${it.w}%; height:${it.h}%;"
                aria-label="${it.title}">
                ${badgeHtml}
              </button>
            `;
          })
          .join("");

        const barTitle = opts.showHints
          ? `${cfg.bannerTitle || "發車前裝備實物檢核"}（教官提示：已確認 ${reqDone}/${reqTotal}）`
          : `${cfg.bannerTitle || "發車前裝備實物檢核"}（已檢核 ${checkedIds.size} 項）`;
        const ctaLabel = confirmZero
          ? "尚未實測任何裝備，再點一次直接出發 →"
          : cfg.completeBtnLabel || "完成裝備實測 →";

        overlayEl.innerHTML = `
          <div class="photo-sim-wrap det-pov-wrap equip-check-wrap">
            <div class="photo-sim-bar ${opts.showHints && allDone ? "is-complete" : ""}">
              <span class="photo-sim-status">${barTitle}</span>
              <button type="button" class="primary-btn photo-sim-cta ${confirmZero ? "is-confirm-warn" : ""}" id="btn-equip-complete">${ctaLabel}</button>
            </div>
            <div class="photo-sim-frame equip-photo-frame" id="equip-photo-frame">
              <img class="photo-sim-img" src="${opts.sceneSrc}" alt="${cfg.sceneAlt || "裝備實測工作台"}" draggable="false" />
              ${hitsHtml}
            </div>
            <div class="det-obs-strip is-${obsKind}" id="equip-obs-strip" role="status" aria-live="polite">
              <span class="scene-log-tag">${obsKind === "warn" ? "操作提醒" : obsKind === "ok" ? "實測紀錄" : "裝備檢視"}</span>
              <span class="scene-log-text">${obsNote}</span>
            </div>
          </div>
        `;

        const frame = overlayEl.querySelector("#equip-photo-frame");
        if (frame) {
          frame.addEventListener("contextmenu", (e) => e.preventDefault());
          frame.addEventListener("click", (e) => {
            if (!e.target.closest("[data-equip-id]")) {
              lastItemId = null;
              obsKind = "neutral";
              obsNote = cfg.missNote || "點選檯面或器材各部位，確認配件完整並實際通電／拉測過。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              render();
            }
          });
        }

        overlayEl.querySelectorAll("[data-equip-id]").forEach((btn) => {
          const item = items.find((x) => x.id === btn.dataset.equipId);
          if (!item) return;

          if (item.pressMode === "hold") {
            const onDown = (e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              e.preventDefault();
              e.stopPropagation();
              if (btn.setPointerCapture && e.pointerId !== undefined) {
                try { btn.setPointerCapture(e.pointerId); } catch (_) {}
              }
              confirmZero = false;
              if (checkedIds.has(item.id)) {
                lastItemId = item.id;
                obsKind = "ok";
                obsNote = pickNote(item, "note", `${item.title}已完成實測。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                render();
                return;
              }
              cancelHold();
              holdTriggered = false;
              holdingId = item.id;
              btn.classList.add("is-holding");
              const holdMs =
                window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion() ? 320 : item.holdMs || 620;
              holdTimer = setTimeout(() => {
                holdTimer = null;
                holdTriggered = true;
                holdingId = null;
                checkedIds.add(item.id);
                lastItemId = item.id;
                obsKind = "ok";
                obsNote = pickNote(item, "note", `${item.title}實測正常。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(item.sfx || "detectorBoot");
                render();
              }, holdMs);
            };
            const onUp = (e) => {
              if (holdingId !== item.id && !holdTriggered) return;
              e.preventDefault();
              e.stopPropagation();
              btn.classList.remove("is-holding");
              if (holdTimer) {
                clearTimeout(holdTimer);
                holdTimer = null;
              }
              const wasHolding = holdingId === item.id;
              holdingId = null;
              if (wasHolding && !holdTriggered) {
                lastItemId = item.id;
                obsKind = "warn";
                obsNote =
                  pickNote(item, "shortPressNote") ||
                  `只輕碰一下還測不出實際作動——請按住「${item.title}」約 0.6 秒實測！`;
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                render();
              }
            };
            btn.addEventListener("pointerdown", onDown);
            btn.addEventListener("pointerup", onUp);
            btn.addEventListener("pointercancel", () => {
              btn.classList.remove("is-holding");
              cancelHold();
            });
            btn.addEventListener("click", (e) => e.stopPropagation());
          } else {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              confirmZero = false;
              lastItemId = item.id;
              if (!item.required) {
                obsKind = "neutral";
                obsNote = pickNote(item, "note", `${item.title}狀態正常。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                render();
                return;
              }
              if (item.pressMode === "two_step" && !checkedIds.has(item.id) && !step1Ids.has(item.id)) {
                step1Ids.add(item.id);
                obsKind = "warn";
                obsNote =
                  pickNote(item, "step1Note") ||
                  `發現異常！請再點一次「${item.title}」現場排除並拉測確認。`;
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hazardFound");
                render();
                return;
              }
              checkedIds.add(item.id);
              obsKind = "ok";
              obsNote = pickNote(item, "note", `${item.title}確認正常。`);
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(item.sfx || "equip");
              render();
            });
          }
        });

        const doneBtn = overlayEl.querySelector("#btn-equip-complete");
        if (doneBtn) {
          doneBtn.addEventListener("click", () => {
            if (checkedIds.size === 0 && !opts.isInstructor && !confirmZero) {
              confirmZero = true;
              obsKind = "warn";
              obsNote = "你尚未在檯面上點測任何裝備；若確定不測試直接發車，請再點一次右上角按鈕。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              render();
              return;
            }
            const missingRequired = reqItems.filter((it) => !checkedIds.has(it.id));
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(missingRequired.length === 0 ? "statUp" : "select");
            clearTimers();
            overlayEl.classList.add("hidden");
            overlayEl.innerHTML = "";
            if (typeof opts.onComplete === "function") {
              opts.onComplete({
                checkedIds: Array.from(checkedIds),
                reqTotal: reqTotal,
                reqDone: reqDone,
                missingItems: missingRequired.map((it) => ({ id: it.id, title: it.title })),
                allDone: missingRequired.length === 0 || Boolean(opts.isInstructor && checkedIds.size === 0)
              });
            }
          });
        }
      }

      render();
    }

    /**
     * 機關 ⑤：實景操作連貫切換／空間落點佈設模擬器（卷二節點 3 #68→#69、卷二節點 5 #71→#72、卷三節點 3 #74）
     * - mode = "before_after"：全物件可點實作處置，全項到位即時無縫切換至動作後實景；隨時可送出並依實際缺漏分級判定（含 Near-Miss / BE）
     * - mode = "spatial_place"：全路面與路緣可點，點選落點即放上中性交通錐標記並可隨時送出判定
     */
    function renderActionSceneSim(stageEl, choicesEl, opts) {
      if (!stageEl || !choicesEl || !opts || !opts.config) return;
      const cfg = opts.config;
      const sim = opts.simState;
      const roleTier = opts.roleTier || "emt";
      const SVG_CONE =
        '<svg viewBox="0 0 28 30" fill="none" aria-hidden="true">' +
        '<path d="M5 26h18l-1.5 2.5H6.5L5 26z" fill="#e05a2b" stroke="#1b1815" stroke-width="1.5"/>' +
        '<path d="M12 3h4l5 23H7l5-23z" fill="#e8642c" stroke="#1b1815" stroke-width="1.5"/>' +
        '<path d="M10.4 10.5h7.2l1 4.2H9.4l1-4.2z" fill="#f7f4ec"/>' +
        '<path d="M8.8 18h10.4l.8 3.6H8l.8-3.6z" fill="#f7f4ec"/>' +
        '</svg>';

      let holdTimer = null;
      let holdTriggered = false;
      let holdingKey = null;

      function cancelHold() {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
        holdingKey = null;
      }

      function pickNote(obj, field, fallback) {
        const byRole = obj[field + "ByRole"];
        if (byRole && byRole[roleTier]) return byRole[roleTier];
        return obj[field] || fallback || "";
      }

      function rerender() {
        cancelHold();
        if (cfg.mode === "spatial_place") {
          const zones = Array.isArray(cfg.zones) ? cfg.zones : [];
          const pickedZone = zones.find((z) => z.placeId && z.placeId === sim.selectedPlaceId) || null;
          const canSubmit = Boolean(pickedZone);

          const zonesHtml = zones
            .map((z) => {
              const isSelected = Boolean(z.placeId && sim.selectedPlaceId === z.placeId);
              const isLast = sim.lastId === z.id;
              const hintCls = opts.showHints && z.isBest && !isSelected ? " is-inst-hint" : "";
              return `
                <button type="button"
                  class="equip-hit ${isSelected ? "is-place-selected" : ""} ${isLast ? "is-last-hit" : ""}${hintCls}"
                  data-act-id="${z.id}"
                  style="left:${z.x}%; top:${z.y}%; width:${z.w}%; height:${z.h}%;"
                  aria-label="${z.title}">
                </button>
              `;
            })
            .join("");

          let conePinHtml = "";
          if (pickedZone) {
            if (Array.isArray(pickedZone.coneTaper) && pickedZone.coneTaper.length >= 2) {
              const pts = pickedZone.coneTaper;
              const polyPts = pts.map((p) => `${p.x},${p.y}`).join(" ");
              const conesHtml = pts
                .map(
                  (p, i) => `
                  <div class="cone-taper-item" style="left:${p.x}%; top:${p.y}%; transform:translate(-50%,-88%) scale(${p.scale || 1}); z-index:${10 + i};" aria-hidden="true">
                    ${SVG_CONE}
                  </div>`
                )
                .join("");
              const labelAnchor = pts[0];
              conePinHtml = `
                <svg class="cone-taper-guide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <polyline points="${polyPts}" fill="none" stroke="rgba(255,180,76,0.72)" stroke-width="0.65" stroke-dasharray="1.8 1.4" />
                </svg>
                ${conesHtml}
                <div class="cone-taper-badge" style="left:${labelAnchor.x}%; top:${Math.max(8, labelAnchor.y - 8)}%;" aria-hidden="true">漸變段佈錐預覽</div>
              `;
            } else {
              conePinHtml = `<div class="cone-place-pin" style="left:${pickedZone.pinX}%; top:${pickedZone.pinY}%;" aria-hidden="true">${SVG_CONE}<span>預覽佈錐</span></div>`;
            }
          }

          stageEl.innerHTML = `
            <div class="photo-sim-wrap action-sim-wrap">
              <div class="photo-sim-bar ${canSubmit ? "is-complete" : ""}">
                <span class="photo-sim-status">${
                  pickedZone
                    ? `已選取佈錐位置：${pickedZone.shortLabel || pickedZone.title}`
                    : cfg.bannerTitle || "直接點擊畫面中的路面、路緣白線或遠方彎道口，決定佈錐位置"
                }</span>
                <button type="button" class="primary-btn photo-sim-cta" id="btn-action-submit" ${canSubmit ? "" : "disabled"}>${
                  cfg.submitLabel || "依此位置佈設交通錐 →"
                }</button>
              </div>
              <div class="photo-sim-frame action-photo-frame" id="action-photo-frame">
                <img class="photo-sim-img" src="${opts.sceneSrc}" alt="${cfg.sceneAlt || "雨夜道路實景"}" draggable="false" />
                ${zonesHtml}
                ${conePinHtml}
              </div>
            </div>
          `;

          const frame = stageEl.querySelector("#action-photo-frame");
          if (frame) {
            frame.addEventListener("contextmenu", (e) => e.preventDefault());
            frame.addEventListener("click", (e) => {
              if (!e.target.closest("[data-act-id]")) {
                sim.lastId = null;
                sim.obsKind = "neutral";
                sim.obsNote = cfg.missNote || "點擊左側外側白線沿線各段距離或行車道，評估行進路線與漸變段佈錐落點。";
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                rerender();
              }
            });
          }

          stageEl.querySelectorAll("[data-act-id]").forEach((btn) => {
            const z = zones.find((x) => x.id === btn.dataset.actId);
            if (!z) return;
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              sim.lastId = z.id;
              if (z.placeId) {
                sim.selectedPlaceId = z.placeId;
                sim.obsKind = "ok";
                sim.obsNote = pickNote(z, "note", `預覽將交通錐佈設於「${z.title}」。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("mapSpot");
              } else {
                sim.obsKind = "neutral";
                sim.obsNote = pickNote(z, "note", `${z.title}。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              }
              rerender();
            });
          });

          choicesEl.innerHTML = "";
          const foot = document.createElement("div");
          foot.className = "scene-inspect-footer-row";
          foot.innerHTML = `
            <div class="scene-inspect-log is-${sim.obsKind || "neutral"}" id="action-obs-strip" role="status" aria-live="polite">
              <span class="scene-log-tag">${pickedZone ? "佈設預覽" : "路況觀察"}</span>
              <span class="scene-log-text">${sim.obsNote || cfg.defaultNote || ""}</span>
            </div>
            <button type="button" class="primary-btn scene-footer-next" id="btn-action-footer-submit" ${canSubmit ? "" : "disabled"}>${
              cfg.submitLabel || "依此位置佈設交通錐 →"
            }</button>
          `;
          choicesEl.appendChild(foot);

          const submitHandler = () => {
            if (!pickedZone) return;
            if (typeof opts.onSubmit === "function") {
              opts.onSubmit({ mode: "spatial_place", placeId: pickedZone.placeId });
            }
          };
          const topSub = stageEl.querySelector("#btn-action-submit");
          const botSub = foot.querySelector("#btn-action-footer-submit");
          if (topSub) topSub.addEventListener("click", submitHandler);
          if (botSub) botSub.addEventListener("click", submitHandler);
          return;
        }

        // === mode === "before_after" ===
        const zones = Array.isArray(cfg.zones) ? cfg.zones : [];
        const reqTaskIds = Array.isArray(cfg.requiredTaskIds) ? cfg.requiredTaskIds : [];
        const doneSet = new Set(sim.doneTasks || []);
        const allDone = reqTaskIds.length > 0 && reqTaskIds.every((id) => doneSet.has(id));
        const imgSrc = allDone && opts.afterSceneSrc ? opts.afterSceneSrc : opts.beforeSceneSrc;

        const zonesHtml = zones
          .map((z) => {
            const taskKey = z.taskId || z.id;
            const isDone = Boolean(z.isTask && doneSet.has(taskKey));
            const isLast = sim.lastId === z.id;
            const hintCls = opts.showHints && z.isTask && !isDone && !z.isAlias ? " is-inst-hint" : "";
            const showBadge = isDone && !z.isAlias;
            return `
              <button type="button"
                class="equip-hit ${isDone ? "is-checked" : ""} ${isLast ? "is-last-hit" : ""}${hintCls}"
                data-act-id="${z.id}"
                style="left:${z.x}%; top:${z.y}%; width:${z.w}%; height:${z.h}%;"
                aria-label="${z.title}">
                ${showBadge ? `<span class="equip-done-pill" aria-hidden="true">${SVG_CHECK}${z.doneTag || "已完成"}</span>` : ""}
              </button>
            `;
          })
          .join("");

        const confirmZeroAct = Boolean(sim.confirmZero && doneSet.size === 0);
        const submitBtnText = confirmZeroAct
          ? "尚未處置任何部位，再點一次直接送出 →"
          : cfg.submitLabel || "完成處置，推進下一步 →";

        const bannerText = allDone
          ? cfg.doneBanner || "全部安全處置均已落實，確認畫面狀態後推進下一步"
          : `${cfg.bannerTitle || "直接點擊畫面中各部位進行實作處置"}（已執行 ${doneSet.size} 項）`;

        stageEl.innerHTML = `
          <div class="photo-sim-wrap action-sim-wrap">
            <div class="photo-sim-bar ${allDone ? "is-complete" : ""}">
              <span class="photo-sim-status">${bannerText}</span>
              <button type="button" class="primary-btn photo-sim-cta ${confirmZeroAct ? "is-confirm-warn" : ""}" id="btn-action-submit">${submitBtnText}</button>
            </div>
            <div class="photo-sim-frame action-photo-frame ${allDone ? "is-after-state" : ""}" id="action-photo-frame">
              <img class="photo-sim-img" src="${imgSrc}" alt="${allDone ? cfg.afterAlt || cfg.sceneAlt : cfg.sceneAlt || "現場實景操作"}" draggable="false" />
              ${zonesHtml}
            </div>
          </div>
        `;

        const frame = stageEl.querySelector("#action-photo-frame");
        if (frame) {
          frame.addEventListener("contextmenu", (e) => e.preventDefault());
          frame.addEventListener("click", (e) => {
            if (!e.target.closest("[data-act-id]")) {
              sim.lastId = null;
              sim.obsKind = "neutral";
              sim.obsNote = cfg.missNote || "點選畫面中病人、器材或周圍空間進行處置與檢查。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              rerender();
            }
          });
        }

        const completeTask = (z) => {
          sim.confirmZero = false;
          const taskKey = z.taskId || z.id;
          const wasAllDone = reqTaskIds.every((id) => doneSet.has(id));
          if (!sim.doneTasks.includes(taskKey)) {
            sim.doneTasks.push(taskKey);
            doneSet.add(taskKey);
          }
          sim.lastId = z.id;
          sim.obsKind = "ok";
          const nowAllDone = reqTaskIds.every((id) => doneSet.has(id));
          if (!wasAllDone && nowAllDone) {
            sim.obsNote =
              pickNote(cfg, "allDoneNote") ||
              pickNote(z, "note", `${z.title}已完成，畫面切換為完整固定狀態！`);
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statUp");
          } else {
            sim.obsNote = pickNote(z, "note", `${z.title}已完成。`);
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx(z.sfx || "equip");
          }
          rerender();
        };

        stageEl.querySelectorAll("[data-act-id]").forEach((btn) => {
          const z = zones.find((x) => x.id === btn.dataset.actId);
          if (!z) return;
          const taskKey = z.taskId || z.id;

          if (z.isTask && z.pressMode === "hold") {
            const onDown = (e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              e.preventDefault();
              e.stopPropagation();
              if (btn.setPointerCapture && e.pointerId !== undefined) {
                try { btn.setPointerCapture(e.pointerId); } catch (_) {}
              }
              sim.confirmZero = false;
              if (doneSet.has(taskKey)) {
                sim.lastId = z.id;
                sim.obsKind = "ok";
                sim.obsNote = pickNote(z, "note", `${z.title}已完成實測。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                rerender();
                return;
              }
              cancelHold();
              holdTriggered = false;
              holdingKey = z.id;
              btn.classList.add("is-holding");
              const holdMs =
                window.AUDIO_ENGINE && window.AUDIO_ENGINE.isReducedMotion() ? 320 : z.holdMs || 620;
              holdTimer = setTimeout(() => {
                holdTimer = null;
                holdTriggered = true;
                holdingKey = null;
                completeTask(z);
              }, holdMs);
            };
            const onUp = (e) => {
              if (holdingKey !== z.id && !holdTriggered) return;
              e.preventDefault();
              e.stopPropagation();
              btn.classList.remove("is-holding");
              if (holdTimer) {
                clearTimeout(holdTimer);
                holdTimer = null;
              }
              const wasHolding = holdingKey === z.id;
              holdingKey = null;
              if (wasHolding && !holdTriggered) {
                sim.lastId = z.id;
                sim.obsKind = "warn";
                sim.obsNote =
                  pickNote(z, "shortPressNote") ||
                  `只輕碰確認不夠穩妥——請按住「${z.title}」約 0.6 秒實際推拉測試！`;
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                rerender();
              }
            };
            btn.addEventListener("pointerdown", onDown);
            btn.addEventListener("pointerup", onUp);
            btn.addEventListener("pointercancel", () => {
              btn.classList.remove("is-holding");
              cancelHold();
            });
            btn.addEventListener("click", (e) => e.stopPropagation());
          } else {
            btn.addEventListener("click", (e) => {
              e.stopPropagation();
              if (!z.isTask) {
                sim.lastId = z.id;
                sim.obsKind = "neutral";
                sim.obsNote = pickNote(z, "note", `${z.title}。`);
                if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
                rerender();
                return;
              }
              completeTask(z);
            });
          }
        });

        choicesEl.innerHTML = "";
        const foot = document.createElement("div");
        foot.className = "scene-inspect-footer-row";
        foot.innerHTML = `
          <div class="scene-inspect-log is-${sim.obsKind || "neutral"}" id="action-obs-strip" role="status" aria-live="polite">
            <span class="scene-log-tag">${allDone ? "固定就位" : sim.obsKind === "warn" ? "操作提醒" : "實景處置"}</span>
            <span class="scene-log-text">${sim.obsNote || (cfg.defaultNoteByRole && cfg.defaultNoteByRole[roleTier]) || cfg.defaultNote || ""}</span>
          </div>
          <button type="button" class="primary-btn scene-footer-next ${confirmZeroAct ? "is-confirm-warn" : ""}" id="btn-action-footer-submit">${submitBtnText}</button>
        `;
        choicesEl.appendChild(foot);

        const submitHandler = () => {
          if (doneSet.size === 0 && !sim.confirmZero) {
            sim.confirmZero = true;
            sim.obsKind = "warn";
            sim.obsNote = "你尚未對畫面中任何部位進行固定或處置；若確定直接進入下一步，請再點一次送出按鈕。";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            rerender();
            return;
          }
          sim.confirmZero = false;
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({ mode: "before_after", doneTasks: sim.doneTasks.slice() });
          }
        };
        const topSub = stageEl.querySelector("#btn-action-submit");
        const botSub = foot.querySelector("#btn-action-footer-submit");
        if (topSub) topSub.addEventListener("click", submitHandler);
        if (botSub) botSub.addEventListener("click", submitHandler);
      }

      rerender();
    }

    /**
     * 機關 ⑥：多重傷病患實景檢傷分類盤（卷五節點 3 — 零劇透、藏分母、不卡死、含輕傷分流與紅 A 判別）
     * - 點擊畫面上每位傷患查閱客觀呼吸／循環／意識／外觀徵象，並由下方五組傷票鈕自由掛牌（紅 A／紅 B／黃／綠／黑）
     * - 點擊右緣準備攔車的輕傷民眾可執行口令引導至綠區（次級漏項於高默契時由林芝薇補位）
     */
    function renderTriageSim(stageEl, choicesEl, opts) {
      if (!stageEl || !choicesEl || !opts || !opts.config) return;
      const cfg = opts.config;
      const sim = opts.simState;
      const patients = Array.isArray(cfg.patients) ? cfg.patients : [];
      const tags = Array.isArray(cfg.tags) ? cfg.tags : [];
      const crowd = cfg.crowdHotspot || null;
      const tagMap = {};
      tags.forEach((t) => {
        tagMap[t.id] = t;
      });

      function rerender() {
        const assigned = sim.assigned || {};
        const taggedCount = patients.filter((p) => Boolean(assigned[p.id])).length;
        const activePt = patients.find((p) => p.id === sim.selectedPtId) || null;
        const confirmZero = Boolean(sim.confirmZero && taggedCount === 0);

        const barTitle = opts.showHints
          ? `${cfg.bannerTitle || "多重傷病患實景檢傷"}（教官提示：已掛牌 ${taggedCount}/${patients.length}${sim.crowdDirected ? "・已導綠區" : "・未導路邊群眾"}）`
          : `${cfg.bannerTitle || "多重傷病患實景檢傷"}（已掛牌 ${taggedCount} 位）`;

        const submitLabel = confirmZero
          ? "尚未為任何傷患掛牌，再點一次直接送出 →"
          : cfg.submitLabel || "確認檢傷與分流結果 →";

        const ptHitsHtml = patients
          .map((pt) => {
            const tagId = assigned[pt.id];
            const tagObj = tagId ? tagMap[tagId] : null;
            const isSel = sim.selectedPtId === pt.id;
            const hintCls = opts.showHints && !tagObj ? " is-inst-hint" : "";
            const badgeHtml = tagObj
              ? `<span class="triage-tag-pill tone-${tagObj.tone}">${tagObj.shortLabel}</span>`
              : "";
            return `
              <button type="button"
                class="triage-pt-hit ${isSel ? "is-selected" : ""} ${tagObj ? "is-tagged" : ""}${hintCls}"
                data-triage-pt="${pt.id}"
                style="left:${pt.x}%; top:${pt.y}%; width:${pt.w}%; height:${pt.h}%;"
                aria-label="評估 ${pt.name}">
                ${badgeHtml}
              </button>
            `;
          })
          .join("");

        let crowdHitHtml = "";
        if (crowd) {
          const isCrowdSel = sim.selectedPtId === crowd.id;
          const crowdHintCls = opts.showHints && !sim.crowdDirected ? " is-inst-hint" : "";
          crowdHitHtml = `
            <button type="button"
              class="triage-pt-hit triage-crowd-hit ${isCrowdSel ? "is-selected" : ""} ${sim.crowdDirected ? "is-crowd-done" : ""}${crowdHintCls}"
              data-triage-crowd="${crowd.id}"
              style="left:${crowd.x}%; top:${crowd.y}%; width:${crowd.w}%; height:${crowd.h}%;"
              aria-label="${crowd.title}">
              ${sim.crowdDirected ? `<span class="equip-done-pill" aria-hidden="true">${SVG_CHECK}${crowd.doneTag || "已引導"}</span>` : ""}
            </button>
          `;
        }

        stageEl.innerHTML = `
          <div class="photo-sim-wrap triage-sim-wrap">
            <div class="photo-sim-bar ${opts.showHints && taggedCount === patients.length && sim.crowdDirected ? "is-complete" : ""}">
              <span class="photo-sim-status">${barTitle}</span>
              <button type="button" class="primary-btn photo-sim-cta ${confirmZero ? "is-confirm-warn" : ""}" id="btn-triage-submit">${submitLabel}</button>
            </div>
            <div class="photo-sim-frame triage-photo-frame" id="triage-photo-frame">
              <img class="photo-sim-img" src="${opts.sceneSrc}" alt="${cfg.sceneAlt || "冷區傷患收集點實景"}" draggable="false" />
              ${ptHitsHtml}
              ${crowdHitHtml}
            </div>
          </div>
        `;

        const frame = stageEl.querySelector("#triage-photo-frame");
        if (frame) {
          frame.addEventListener("click", (e) => {
            if (!e.target.closest("[data-triage-pt]") && !e.target.closest("[data-triage-crowd]")) {
              sim.selectedPtId = null;
              sim.obsKind = "neutral";
              sim.obsNote = cfg.missNote || "點選騎樓墊上傷患或路邊人群檢視生命徵象並掛牌。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
              rerender();
            }
          });
        }

        stageEl.querySelectorAll("[data-triage-pt]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            sim.confirmZero = false;
            sim.selectedPtId = btn.dataset.triagePt;
            const pt = patients.find((x) => x.id === sim.selectedPtId);
            sim.obsKind = "ok";
            sim.obsNote = pt ? `${pt.name}：${pt.findings}` : "";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("select");
            rerender();
          });
        });

        const crowdBtn = stageEl.querySelector("[data-triage-crowd]");
        if (crowdBtn && crowd) {
          crowdBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            sim.confirmZero = false;
            sim.selectedPtId = crowd.id;
            if (!sim.crowdDirected) {
              sim.crowdDirected = true;
              sim.obsKind = "ok";
              sim.obsNote = crowd.actionNote || crowd.obsText;
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("statUp");
            } else {
              sim.obsKind = "ok";
              sim.obsNote = "路邊這群可自行行走的輕傷民眾已統一引導至騎樓內側綠區登記候診。";
              if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            }
            rerender();
          });
        }

        // 下方操作區：當前選中傷患之生命徵象與五色傷票掛牌器＋底欄送出鍵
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
              <span class="triage-progress-note">點選畫面其他傷患繼續評估，或直接確認結果</span>
              <button type="button" class="primary-btn scene-footer-next ${confirmZero ? "is-confirm-warn" : ""}" id="btn-triage-footer-submit">${submitLabel}</button>
            </div>
          `;
        } else {
          panel.innerHTML = `
            <div class="scene-inspect-footer-row">
              <div class="scene-inspect-log is-${sim.obsKind || "neutral"}" id="triage-obs-strip" role="status" aria-live="polite">
                <span class="scene-log-tag">${sim.selectedPtId === (crowd && crowd.id) ? "分流管制" : "檢傷觀察"}</span>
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
            sim.assigned[activePt.id] = tbtn.dataset.pickTag;
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("equip");
            rerender();
          });
        });

        const submitHandler = () => {
          if (taggedCount === 0 && !opts.isInstructor && !sim.confirmZero) {
            sim.confirmZero = true;
            sim.selectedPtId = null;
            sim.obsKind = "warn";
            sim.obsNote = "你尚未為畫面中任何傷患掛上檢傷牌；若確定直接送出，請再點一次確認按鈕。";
            if (window.AUDIO_ENGINE) window.AUDIO_ENGINE.playSfx("hover");
            rerender();
            return;
          }
          sim.confirmZero = false;
          if (typeof opts.onSubmit === "function") {
            opts.onSubmit({
              assigned: Object.assign({}, sim.assigned),
              crowdDirected: Boolean(sim.crowdDirected)
            });
          }
        };
        const topSub = stageEl.querySelector("#btn-triage-submit");
        const botSub = panel.querySelector("#btn-triage-footer-submit");
        if (topSub) topSub.addEventListener("click", submitHandler);
        if (botSub) botSub.addEventListener("click", submitHandler);
      }

      rerender();
    }

    return {
      clearTimers,
      renderDetectorPrepCheck,
      mountLiveCoDetector,
      unmountLiveCoDetector,
      renderSceneInspectAndDecide,
      renderOxygenSim,
      renderEquipmentCheckSim,
      renderActionSceneSim,
      renderTriageSim
    };
  })();

  window.STAGE_FX = STAGE_FX;
  window.EMS_INSTRUMENTS = EMS_INSTRUMENTS;
})();
