/**
 * 救護安全活俠傳 — 純原生 Web Audio API 武俠水墨配樂與情境音效引擎
 * =========================================================================
 * 特性：
 * - 預設靜音（defaultMuted: true），遵循瀏覽器自動播放規範且避免值班室／教室突發爆音
 * - 零外檔、零版權風險、100% 離線可用；亦支援 config.js 開啟 assets/audio/ 自訂 MP3
 * - 3 段武俠五聲音階柔和氛圍 BGM（station 深夜待命 / tension 四樓高壓 / victory 平安返隊 / silence 事故復盤）
 * - 9 種情境 SFX（hover, select, dispatch, equip, statUp, statDown, mapSpot, wheelTick, wheelStop, beAlarm, stamp）
 * - BGM / SFX 獨立音量、課堂「只留音效關 BGM」模式、localStorage 偏好持久化
 */
(function () {
  "use strict";

  const AUDIO_STORAGE_KEY = "ems_hero_audio_v1";
  const CFG = (window.GAME_CONFIG && window.GAME_CONFIG.audio) || {
    defaultMuted: true,
    defaultBgmVolume: 0.35,
    defaultSfxVolume: 0.55,
    useCustomFiles: false,
    customFiles: {}
  };

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          muted: typeof p.muted === "boolean" ? p.muted : CFG.defaultMuted,
          bgmVolume: typeof p.bgmVolume === "number" ? clamp01(p.bgmVolume) : CFG.defaultBgmVolume,
          sfxVolume: typeof p.sfxVolume === "number" ? clamp01(p.sfxVolume) : CFG.defaultSfxVolume,
          classroomSfxOnly: Boolean(p.classroomSfxOnly),
          reducedMotion: Boolean(p.reducedMotion)
        };
      }
    } catch (_) {}
    return {
      muted: CFG.defaultMuted,
      bgmVolume: CFG.defaultBgmVolume,
      sfxVolume: CFG.defaultSfxVolume,
      classroomSfxOnly: false,
      reducedMotion: false
    };
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, Number(v) || 0));
  }

  let prefs = loadPrefs();
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let noiseBuffer = null;

  let currentTrack = "silence"; // 'station' | 'tension' | 'victory' | 'silence'
  let bgmTimer = null;
  let bgmStep = 0;
  let customAudioEl = null;
  let lastHoverAt = 0;
  const listeners = [];

  function savePrefs() {
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {}
    listeners.forEach((fn) => {
      try {
        fn(Object.assign({}, prefs));
      } catch (_) {}
    });
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    bgmGain = ctx.createGain();
    sfxGain = ctx.createGain();

    bgmGain.connect(masterGain);
    sfxGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    // 預建 1 秒柔和白噪緩衝（用於宣紙輕擦、木魚、蓋印聲）
    const sampleRate = ctx.sampleRate;
    noiseBuffer = ctx.createBuffer(1, sampleRate, sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < sampleRate; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    applyGainValues();
    return ctx;
  }

  function applyGainValues() {
    if (ctx && masterGain && bgmGain && sfxGain) {
      const now = ctx.currentTime;
      const effectiveMaster = prefs.muted ? 0 : 1;
      const effectiveBgm = prefs.classroomSfxOnly ? 0 : prefs.bgmVolume;
      masterGain.gain.setTargetAtTime(effectiveMaster, now, 0.04);
      bgmGain.gain.setTargetAtTime(effectiveBgm, now, 0.08);
      sfxGain.gain.setTargetAtTime(prefs.sfxVolume, now, 0.03);
    }
    if (customAudioEl) {
      customAudioEl.muted = prefs.muted || prefs.classroomSfxOnly;
      customAudioEl.volume = clamp01(prefs.bgmVolume);
    }
  }

  // -------------------------------------------------------------------------
  // 基礎樂器合成（低通撥弦古箏＋柔和低音鼓＋宣紙噪點）
  // -------------------------------------------------------------------------
  function playPluck(freq, startTime, duration, vol, dest, brightness) {
    if (!ctx || !dest) return;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = "triangle";
    osc2.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(brightness || 1900, startTime);
    filter.frequency.exponentialRampToValueAtTime(420, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const g2 = ctx.createGain();
    g2.gain.value = 0.22;

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.03);
    osc2.stop(startTime + duration + 0.03);
  }

  function playSoftDrum(freqStart, freqEnd, startTime, duration, vol, dest) {
    if (!ctx || !dest) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freqStart, startTime);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function playFilteredNoise(centerFreq, q, startTime, duration, vol, dest) {
    if (!ctx || !dest || !noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(centerFreq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }

  // -------------------------------------------------------------------------
  // 3 段武俠五聲音階背景配樂排程器
  // -------------------------------------------------------------------------
  // D 大調五聲音階（宮商角徵羽）：D4, E4, F#4, A4, B4, D5, E5, F#5, A5
  const STATION_MELODY = [
    293.66, 0, 329.63, 440.0, 0, 369.99, 329.63, 0,
    293.66, 440.0, 493.88, 0, 587.33, 0, 440.0, 0,
    369.99, 0, 329.63, 293.66, 0, 440.0, 369.99, 0,
    329.63, 0, 293.66, 0, 220.0, 0, 293.66, 0
  ];
  const STATION_BASS = [146.83, 0, 0, 0, 110.0, 0, 0, 0];

  // D 小調懸疑五聲：D4, F4, G4, A4, C5, D5
  const TENSION_MELODY = [
    293.66, 0, 349.23, 0, 329.63, 0, 261.63, 0,
    293.66, 0, 0, 440.0, 392.0, 0, 349.23, 0,
    293.66, 0, 261.63, 0, 220.0, 0, 261.63, 0,
    293.66, 0, 349.23, 392.0, 440.0, 0, 0, 0
  ];

  // 平安返隊明亮大調五聲
  const VICTORY_MELODY = [
    293.66, 369.99, 440.0, 587.33, 0, 659.25, 587.33, 440.0,
    493.88, 587.33, 739.99, 0, 659.25, 587.33, 440.0, 0,
    369.99, 440.0, 587.33, 440.0, 329.63, 369.99, 440.0, 0,
    293.66, 0, 440.0, 587.33, 0, 0, 0, 0
  ];

  function stopBgmLoop() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
    if (customAudioEl) {
      try {
        customAudioEl.pause();
      } catch (_) {}
      customAudioEl = null;
    }
  }

  function startSynthBgm(trackName) {
    stopBgmLoop();
    if (trackName === "silence") return;
    if (prefs.muted || prefs.classroomSfxOnly) return;

    const c = ensureContext();
    if (!c) return;

    // 若教官在 config.js 啟用外部自訂 MP3 檔案槽
    if (CFG.useCustomFiles && CFG.customFiles && CFG.customFiles[trackName]) {
      const a = new Audio(CFG.customFiles[trackName]);
      a.loop = true;
      a.volume = clamp01(prefs.bgmVolume);
      a.muted = prefs.muted || prefs.classroomSfxOnly;
      customAudioEl = a;
      a.play().catch(() => {
        // 外部檔案不存在或載入失敗時，自動無縫降級為內建合成配樂
        customAudioEl = null;
        startInternalPattern(trackName);
      });
      return;
    }

    startInternalPattern(trackName);
  }

  function startInternalPattern(trackName) {
    bgmStep = 0;
    const stepMs = trackName === "tension" ? 420 : trackName === "victory" ? 390 : 480;

    const tick = () => {
      if (!ctx || prefs.muted || prefs.classroomSfxOnly || currentTrack !== trackName) return;
      const now = ctx.currentTime + 0.02;

      if (trackName === "station") {
        const note = STATION_MELODY[bgmStep % STATION_MELODY.length];
        const bass = STATION_BASS[bgmStep % STATION_BASS.length];
        if (note > 0) playPluck(note, now, 1.35, 0.14, bgmGain, 1650);
        if (bass > 0) playPluck(bass, now, 2.2, 0.12, bgmGain, 700);
      } else if (trackName === "tension") {
        const note = TENSION_MELODY[bgmStep % TENSION_MELODY.length];
        if (bgmStep % 4 === 0) playSoftDrum(78, 42, now, 0.34, 0.22, bgmGain);
        if (bgmStep % 8 === 6) playSoftDrum(96, 54, now, 0.22, 0.12, bgmGain);
        if (note > 0) playPluck(note, now, 1.05, 0.11, bgmGain, 1250);
      } else if (trackName === "victory") {
        const note = VICTORY_MELODY[bgmStep % VICTORY_MELODY.length];
        if (note > 0) playPluck(note, now, 1.5, 0.15, bgmGain, 2100);
        if (bgmStep % 8 === 0) playPluck(146.83, now, 2.4, 0.13, bgmGain, 850);
        if (bgmStep % 8 === 4) playPluck(220.0, now, 2.0, 0.1, bgmGain, 950);
      }
      bgmStep += 1;
    };

    tick();
    bgmTimer = setInterval(tick, stepMs);
  }

  // -------------------------------------------------------------------------
  // 9 種情境互動音效（SFX）
  // -------------------------------------------------------------------------
  function playSfx(name) {
    if (prefs.muted || prefs.sfxVolume <= 0.001) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + 0.005;

    switch (name) {
      case "hover": {
        const t = performance.now();
        if (t - lastHoverAt < 65) return; // 防快速滑過連發刺耳
        lastHoverAt = t;
        playFilteredNoise(1800, 3.2, now, 0.045, 0.09, sfxGain);
        playPluck(660, now, 0.09, 0.055, sfxGain, 1500);
        break;
      }
      case "select": {
        playFilteredNoise(1200, 2.0, now, 0.06, 0.12, sfxGain);
        playPluck(440, now, 0.18, 0.16, sfxGain, 2200);
        playPluck(587.33, now + 0.045, 0.24, 0.15, sfxGain, 2400);
        break;
      }
      case "dispatch": {
        // 現代分隊柔和雙音階派遣鈴（不尖銳）
        playPluck(587.33, now, 0.45, 0.22, sfxGain, 2800);
        playPluck(880.0, now + 0.18, 0.65, 0.24, sfxGain, 3000);
        playPluck(587.33, now + 0.46, 0.45, 0.18, sfxGain, 2600);
        playPluck(880.0, now + 0.64, 0.75, 0.2, sfxGain, 2800);
        break;
      }
      case "equip": {
        // 裝備扣具咔噠＋上升確認音
        playFilteredNoise(2400, 4.0, now, 0.05, 0.18, sfxGain);
        playSoftDrum(180, 95, now, 0.09, 0.18, sfxGain);
        playPluck(523.25, now + 0.06, 0.2, 0.16, sfxGain, 2400);
        playPluck(659.25, now + 0.13, 0.28, 0.17, sfxGain, 2600);
        break;
      }
      case "statUp": {
        playPluck(587.33, now, 0.22, 0.13, sfxGain, 2400);
        playPluck(739.99, now + 0.07, 0.28, 0.14, sfxGain, 2600);
        break;
      }
      case "statDown": {
        playSoftDrum(150, 72, now, 0.22, 0.2, sfxGain);
        playPluck(261.63, now + 0.04, 0.26, 0.12, sfxGain, 900);
        break;
      }
      case "mapSpot": {
        playPluck(784, now, 0.14, 0.13, sfxGain, 2200);
        break;
      }
      case "wheelTick": {
        // 水墨木質羅盤喀啦聲
        playFilteredNoise(1400, 3.5, now, 0.035, 0.16, sfxGain);
        playSoftDrum(240, 110, now, 0.045, 0.15, sfxGain);
        break;
      }
      case "wheelStop": {
        playSoftDrum(120, 48, now, 0.45, 0.32, sfxGain);
        playPluck(440, now + 0.02, 0.7, 0.2, sfxGain, 1800);
        playPluck(293.66, now + 0.05, 0.85, 0.18, sfxGain, 1400);
        break;
      }
      case "beAlarm": {
        // 嚴肅沉重低鳴警鐘（絕不輕浮）
        playSoftDrum(96, 38, now, 0.9, 0.36, sfxGain);
        playPluck(146.83, now + 0.02, 1.4, 0.22, sfxGain, 700);
        playPluck(155.56, now + 0.05, 1.3, 0.16, sfxGain, 620); // 微不協和警示感
        break;
      }
      case "stamp": {
        // 朱紅方印蓋章重落聲
        playSoftDrum(140, 44, now, 0.28, 0.34, sfxGain);
        playFilteredNoise(650, 1.2, now, 0.09, 0.22, sfxGain);
        break;
      }
      default:
        break;
    }
  }

  // -------------------------------------------------------------------------
  // 公開 API
  // -------------------------------------------------------------------------
  window.AUDIO_ENGINE = {
    getPrefs: function () {
      return Object.assign({}, prefs);
    },
    onChange: function (fn) {
      listeners.push(fn);
    },
    isReducedMotion: function () {
      const sysReduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      return prefs.reducedMotion || sysReduced;
    },
    unlock: function () {
      if (!prefs.muted) ensureContext();
    },
    toggleMute: function () {
      prefs.muted = !prefs.muted;
      savePrefs();
      if (!prefs.muted) {
        ensureContext();
        applyGainValues();
        if (currentTrack !== "silence") {
          startSynthBgm(currentTrack);
        }
        playSfx("select");
      } else {
        applyGainValues();
        stopBgmLoop();
      }
      return prefs.muted;
    },
    setBgmVolume: function (v) {
      prefs.bgmVolume = clamp01(v);
      savePrefs();
      applyGainValues();
    },
    setSfxVolume: function (v) {
      prefs.sfxVolume = clamp01(v);
      savePrefs();
      applyGainValues();
    },
    setClassroomSfxOnly: function (flag) {
      prefs.classroomSfxOnly = Boolean(flag);
      savePrefs();
      applyGainValues();
      if (prefs.classroomSfxOnly) {
        stopBgmLoop();
      } else if (!prefs.muted && currentTrack !== "silence") {
        startSynthBgm(currentTrack);
      }
    },
    setReducedMotion: function (flag) {
      prefs.reducedMotion = Boolean(flag);
      document.body.classList.toggle("reduced-motion", prefs.reducedMotion);
      savePrefs();
    },
    setTrack: function (trackName) {
      const valid = ["station", "tension", "victory", "silence"].includes(trackName) ? trackName : "silence";
      if (currentTrack === valid && (bgmTimer || customAudioEl || valid === "silence")) {
        return;
      }
      currentTrack = valid;
      if (valid === "silence") {
        stopBgmLoop();
      } else if (!prefs.muted && !prefs.classroomSfxOnly) {
        startSynthBgm(valid);
      }
    },
    getTrack: function () {
      return currentTrack;
    },
    playSfx: playSfx,
    /**
     * 伴隨 2.2s 水墨轉盤減速曲線觸發木質羅盤喀啦音
     */
    playWheelSequence: function () {
      if (prefs.muted || prefs.sfxVolume <= 0.001) return;
      // 模擬轉盤先快後慢 16 格喀啦聲，最後 2.2s 落定重鼓
      const offsets = [60, 125, 195, 270, 355, 450, 560, 685, 825, 985, 1165, 1365, 1590, 1840, 2060];
      offsets.forEach((ms) => {
        setTimeout(() => {
          if (!prefs.muted) playSfx("wheelTick");
        }, ms);
      });
      setTimeout(() => {
        if (!prefs.muted) playSfx("wheelStop");
      }, 2200);
    },
    initReducedMotionClass: function () {
      document.body.classList.toggle("reduced-motion", prefs.reducedMotion);
    }
  };
})();
