/**
 * 活著返隊｜All Buddies Come Back Home! — 純原生 Web Audio API 現場氛圍與情境音效引擎
 * =========================================================================
 * 特性：
 * - 預設靜音（defaultMuted: true），遵循瀏覽器自動播放規範且避免值班室／教室突發爆音
 * - 零外檔、零版權風險、100% 離線可用；亦支援 config.js 開啟 assets/audio/ 自訂 MP3
 * - 預設模式「modern」：現代警消待命氛圍、無線電輕微底噪、高壓低頻心跳脈衝、119 雙音派遣鈴
 * - 彩蛋模式「wuxia」：保留原始武俠五聲音階 BGM（可於音量設定隨時切換並記憶）
 * - 完整支援 BGM / SFX 獨立音量、課堂「只留音效關 BGM」與「精簡動畫模式」
 */
(function () {
  "use strict";

  const AUDIO_STORAGE_KEY = "ems_hero_audio_v1";
  const CFG = (window.GAME_CONFIG && window.GAME_CONFIG.audio) || {
    defaultMuted: true,
    defaultBgmVolume: 0.35,
    defaultSfxVolume: 0.55,
    defaultBgmStyle: "modern",
    useCustomFiles: false,
    customFiles: {}
  };

  function clamp01(v) {
    return Math.max(0, Math.min(1, Number(v) || 0));
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          muted: typeof p.muted === "boolean" ? p.muted : CFG.defaultMuted,
          bgmVolume: typeof p.bgmVolume === "number" ? clamp01(p.bgmVolume) : CFG.defaultBgmVolume,
          sfxVolume: typeof p.sfxVolume === "number" ? clamp01(p.sfxVolume) : CFG.defaultSfxVolume,
          bgmStyle: p.bgmStyle === "wuxia" ? "wuxia" : "modern",
          classroomSfxOnly: Boolean(p.classroomSfxOnly),
          reducedMotion: Boolean(p.reducedMotion)
        };
      }
    } catch (_) {}
    return {
      muted: CFG.defaultMuted,
      bgmVolume: CFG.defaultBgmVolume,
      sfxVolume: CFG.defaultSfxVolume,
      bgmStyle: CFG.defaultBgmStyle === "wuxia" ? "wuxia" : "modern",
      classroomSfxOnly: false,
      reducedMotion: false
    };
  }

  let prefs = loadPrefs();
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let noiseBuffer = null;

  let currentTrack = "silence"; // 'station' | 'tension' | 'victory' | 'silence'
  let highStressFlag = false;
  let stressLevel = 20;
  let stressActive = false;
  let stressBpm = 0;
  let stressTier = "low";
  let stressTimer = null;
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

    // 預建 1 秒柔和白噪緩衝（用於無線電靜噪、扣具、蓋印聲）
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
  // 基礎聲音合成元件
  // -------------------------------------------------------------------------
  function playTone(freq, type, startTime, duration, vol, dest, attack) {
    if (!ctx || !dest) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    const atk = attack || 0.015;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + atk);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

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

  /**
   * 手機與筆電喇叭皆清楚可聽見的多層次「撲通—撲通」真實心跳合成
   * - 疊加 110–180Hz 胸腔中低頻悶擊泛音（突破手機小喇叭 <100Hz 物理衰減盲區）
   * - 輔以極短低通血脈衝刷感，不加刺耳高頻耳鳴
   */
  function playFilteredTrianglePunch(freqStart, freqEnd, cutoff, startTime, duration, vol, dest) {
    if (!ctx || !dest) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freqStart, startTime);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.025);
  }

  function playHeartbeatPair(startTime, vol, dest, bpm) {
    if (!ctx || !dest) return;
    const fast = (bpm || 96) >= 115;
    const dubDelay = fast ? 0.155 : 0.185;

    // 第一拍「撲」（S1）：低頻底鼓＋手機可聽胸腔中低頻泛音＋極微血脈衝刷
    playSoftDrum(96, 46, startTime, 0.19, vol * 0.85, dest);
    playFilteredTrianglePunch(172, 114, 380, startTime, 0.135, vol * 0.68, dest);
    playFilteredNoise(215, 1.8, startTime, 0.052, vol * 0.2, dest);

    // 第二拍「通」（S2）：收緊略高、乾淨俐落
    playSoftDrum(84, 42, startTime + dubDelay, 0.155, vol * 0.66, dest);
    playFilteredTrianglePunch(152, 104, 340, startTime + dubDelay, 0.11, vol * 0.52, dest);
    playFilteredNoise(240, 2.0, startTime + dubDelay, 0.038, vol * 0.14, dest);
  }

  function computeStressSpec(val) {
    const s = Math.max(0, Math.min(100, Number(val) || 0));
    if (s < 40) {
      return { tier: "low", shouldBeat: false, bpm: 0, intervalMs: 0, gain: 0 };
    }
    if (s < 70) {
      const r = (s - 40) / 29;
      const bpm = Math.round(88 + r * 18); // 88–106 BPM
      return {
        tier: "mid",
        shouldBeat: true,
        bpm: bpm,
        intervalMs: Math.round(60000 / bpm),
        gain: 0.26 + r * 0.14
      };
    }
    const r = Math.min(1, (s - 70) / 30);
    const bpm = Math.round(116 + r * 22); // 116–138 BPM
    return {
      tier: "high",
      shouldBeat: true,
      bpm: bpm,
      intervalMs: Math.round(60000 / bpm),
      gain: 0.46 + r * 0.16
    };
  }

  function stopStressHeartbeatLoop() {
    if (stressTimer) {
      clearTimeout(stressTimer);
      stressTimer = null;
    }
  }

  function syncStressHeartbeatLoop() {
    stopStressHeartbeatLoop();
    const spec = computeStressSpec(stressLevel);
    stressTier = spec.tier;
    stressBpm = stressActive && spec.shouldBeat ? spec.bpm : 0;

    if (!stressActive || !spec.shouldBeat || prefs.muted || prefs.sfxVolume <= 0.001) {
      return;
    }
    const c = ensureContext();
    if (!c) return;

    const scheduleBeat = () => {
      const curSpec = computeStressSpec(stressLevel);
      stressTier = curSpec.tier;
      if (!stressActive || !curSpec.shouldBeat || prefs.muted || prefs.sfxVolume <= 0.001 || !ctx || !sfxGain) {
        stressBpm = 0;
        stopStressHeartbeatLoop();
        return;
      }
      stressBpm = curSpec.bpm;
      const now = ctx.currentTime + 0.015;
      playHeartbeatPair(now, curSpec.gain, sfxGain, curSpec.bpm);
      stressTimer = setTimeout(scheduleBeat, curSpec.intervalMs);
    };

    scheduleBeat();
  }

  // -------------------------------------------------------------------------
  // 彩蛋模式：武俠五聲音階 BGM 旋律陣列
  // -------------------------------------------------------------------------
  const STATION_MELODY = [
    293.66, 0, 329.63, 440.0, 0, 369.99, 329.63, 0,
    293.66, 440.0, 493.88, 0, 587.33, 0, 440.0, 0,
    369.99, 0, 329.63, 293.66, 0, 440.0, 369.99, 0,
    329.63, 0, 293.66, 0, 220.0, 0, 293.66, 0
  ];
  const STATION_BASS = [146.83, 0, 0, 0, 110.0, 0, 0, 0];

  const TENSION_MELODY = [
    293.66, 0, 349.23, 0, 329.63, 0, 261.63, 0,
    293.66, 0, 0, 440.0, 392.0, 0, 349.23, 0,
    293.66, 0, 261.63, 0, 220.0, 0, 261.63, 0,
    293.66, 0, 349.23, 392.0, 440.0, 0, 0, 0
  ];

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

    if (CFG.useCustomFiles && CFG.customFiles && CFG.customFiles[trackName]) {
      const a = new Audio(CFG.customFiles[trackName]);
      a.loop = true;
      a.volume = clamp01(prefs.bgmVolume);
      a.muted = prefs.muted || prefs.classroomSfxOnly;
      customAudioEl = a;
      a.play().catch(() => {
        customAudioEl = null;
        startInternalPattern(trackName);
      });
      return;
    }

    startInternalPattern(trackName);
  }

  function startInternalPattern(trackName) {
    bgmStep = 0;

    // 彩蛋：武俠五聲音階模式
    if (prefs.bgmStyle === "wuxia") {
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
      return;
    }

    // 預設：現代警消環境氛圍（深夜待命柔和低鳴 / 現場低頻心跳脈衝 / 清晨交班暖和弦）
    const stepMs =
      trackName === "tension"
        ? highStressFlag
          ? 760
          : 1050
        : trackName === "victory"
          ? 1450
          : 1600;

    const modernTick = () => {
      if (!ctx || prefs.muted || prefs.classroomSfxOnly || currentTrack !== trackName) return;
      const now = ctx.currentTime + 0.02;

      if (trackName === "station") {
        // 深夜分隊待命：沉穩低頻環境暖音＋偶發極輕微無線電靜噪
        const baseFreq = bgmStep % 4 < 2 ? 110.0 : 130.81;
        playTone(baseFreq, "sine", now, 1.8, 0.06, bgmGain, 0.25);
        playTone(baseFreq * 1.5, "sine", now + 0.1, 1.6, 0.032, bgmGain, 0.3);
        if (bgmStep % 6 === 3) {
          playFilteredNoise(1850, 2.6, now + 0.4, 0.11, 0.024, bgmGain);
        }
      } else if (trackName === "tension") {
        // 現場警覺氛圍：沉靜低頻底音與偶發無線電靜噪（生理心跳改由獨立高壓引擎驅動，避免重複打架）
        if (bgmStep % 2 === 0) {
          playTone(highStressFlag ? 98.0 : 110.0, "triangle", now, 1.15, highStressFlag ? 0.055 : 0.038, bgmGain, 0.14);
        }
        if (bgmStep % 4 === 1) {
          playTone(highStressFlag ? 146.83 : 164.81, "sine", now + 0.15, 0.95, 0.028, bgmGain, 0.18);
        }
        if (bgmStep % 5 === 2) {
          playFilteredNoise(1500, 3.0, now + 0.32, 0.09, 0.024, bgmGain);
        }
      } else if (trackName === "victory") {
        // 08:00 清晨平安返隊：溫潤現代大調和弦墊音
        const chords = [
          [261.63, 329.63, 392.0],
          [293.66, 369.99, 440.0],
          [220.0, 261.63, 329.63],
          [196.0, 246.94, 293.66]
        ];
        const ch = chords[bgmStep % chords.length];
        ch.forEach((f, idx) => {
          playTone(f, "sine", now + idx * 0.04, 1.55, 0.052, bgmGain, 0.18);
        });
      }
      bgmStep += 1;
    };

    modernTick();
    bgmTimer = setInterval(modernTick, stepMs);
  }

  // -------------------------------------------------------------------------
  // 現代警消與情境互動音效（SFX）
  // -------------------------------------------------------------------------
  function playSfx(name) {
    if (prefs.muted || prefs.sfxVolume <= 0.001) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + 0.005;

    switch (name) {
      case "hover": {
        const t = performance.now();
        if (t - lastHoverAt < 65) return;
        lastHoverAt = t;
        playFilteredNoise(2100, 3.5, now, 0.035, 0.07, sfxGain);
        playTone(720, "sine", now, 0.055, 0.045, sfxGain, 0.006);
        break;
      }
      case "select": {
        playFilteredNoise(1400, 2.2, now, 0.045, 0.09, sfxGain);
        playTone(523.25, "triangle", now, 0.11, 0.14, sfxGain, 0.008);
        playTone(659.25, "sine", now + 0.04, 0.15, 0.12, sfxGain, 0.01);
        break;
      }
      case "dispatch": {
        // 現代 119 分隊派遣雙音警示鈴＋無線電開麥嘶聲
        playFilteredNoise(2200, 1.8, now, 0.07, 0.12, sfxGain);
        playTone(783.99, "triangle", now + 0.05, 0.24, 0.22, sfxGain, 0.008);
        playTone(1046.5, "triangle", now + 0.28, 0.36, 0.24, sfxGain, 0.008);
        playTone(783.99, "triangle", now + 0.68, 0.24, 0.18, sfxGain, 0.008);
        playTone(1046.5, "triangle", now + 0.91, 0.42, 0.2, sfxGain, 0.008);
        break;
      }
      case "radio": {
        // 無線電通話按鍵與靜噪嘶聲
        playTone(1350, "sine", now, 0.04, 0.12, sfxGain, 0.004);
        playFilteredNoise(2400, 2.0, now + 0.02, 0.12, 0.14, sfxGain);
        break;
      }
      case "heartbeat": {
        playHeartbeatPair(now, 0.48, sfxGain, 124);
        break;
      }
      case "crisisImpact": {
        // 危機瞬間低沉胸腔重擊＋短促悶氣切入（無持續刺耳耳鳴）
        playSoftDrum(118, 42, now, 0.36, 0.56, sfxGain);
        playFilteredTrianglePunch(196, 98, 420, now, 0.28, 0.42, sfxGain);
        playFilteredNoise(320, 1.4, now + 0.01, 0.14, 0.24, sfxGain);
        playHeartbeatPair(now + 0.18, 0.46, sfxGain, 130);
        break;
      }
      case "timerTick": {
        // 最後 5 秒高壓催促短促監測音
        playTone(940, "sine", now, 0.038, 0.11, sfxGain, 0.003);
        break;
      }
      case "coAlarm": {
        // 隨身氣體偵測器高頻急促三連蜂鳴警報（寫實但不拉長耳鳴）
        [0, 0.14, 0.28, 0.56, 0.7].forEach((offset) => {
          playTone(2850, "square", now + offset, 0.085, 0.16, sfxGain, 0.003);
        });
        break;
      }
      case "hazardFound": {
        // 進門前找碴鎖定提示音
        playTone(659.25, "sine", now, 0.12, 0.16, sfxGain, 0.006);
        playTone(987.77, "sine", now + 0.08, 0.22, 0.18, sfxGain, 0.008);
        break;
      }
      case "equip": {
        // 裝備扣具咔噠＋上升確認音
        playFilteredNoise(2600, 4.2, now, 0.045, 0.18, sfxGain);
        playSoftDrum(180, 95, now, 0.08, 0.18, sfxGain);
        playTone(587.33, "triangle", now + 0.05, 0.15, 0.14, sfxGain, 0.008);
        playTone(783.99, "sine", now + 0.12, 0.2, 0.15, sfxGain, 0.008);
        break;
      }
      case "statUp": {
        playTone(587.33, "sine", now, 0.15, 0.12, sfxGain, 0.008);
        playTone(783.99, "sine", now + 0.06, 0.2, 0.13, sfxGain, 0.008);
        break;
      }
      case "statDown": {
        playSoftDrum(145, 70, now, 0.22, 0.2, sfxGain);
        playTone(246.94, "triangle", now + 0.04, 0.22, 0.12, sfxGain, 0.01);
        break;
      }
      case "mapSpot": {
        playTone(880, "sine", now, 0.1, 0.12, sfxGain, 0.006);
        break;
      }
      case "wheelTick": {
        playFilteredNoise(1400, 3.5, now, 0.035, 0.16, sfxGain);
        playSoftDrum(240, 110, now, 0.045, 0.15, sfxGain);
        break;
      }
      case "wheelStop": {
        playSoftDrum(118, 46, now, 0.42, 0.32, sfxGain);
        playTone(440, "triangle", now + 0.02, 0.55, 0.18, sfxGain, 0.01);
        playTone(311.13, "sine", now + 0.05, 0.65, 0.16, sfxGain, 0.01);
        break;
      }
      case "beAlarm": {
        // 嚴肅沉重低鳴警鐘＋短促心跳衝擊
        playSoftDrum(96, 38, now, 0.85, 0.36, sfxGain);
        playTone(146.83, "triangle", now + 0.02, 1.15, 0.2, sfxGain, 0.015);
        playTone(155.56, "sine", now + 0.05, 1.05, 0.15, sfxGain, 0.015);
        break;
      }
      case "stamp": {
        // 朱紅方印蓋章重落聲
        playSoftDrum(140, 44, now, 0.28, 0.34, sfxGain);
        playFilteredNoise(650, 1.2, now, 0.09, 0.22, sfxGain);
        break;
      }
      case "detectorBoot": {
        // 隨身氣體偵測器開機自檢雙短鳴
        playTone(2350, "square", now, 0.065, 0.14, sfxGain, 0.004);
        playTone(2780, "square", now + 0.1, 0.08, 0.16, sfxGain, 0.004);
        break;
      }
      case "o2Valve": {
        // 氧氣鋼瓶按壓單向閥充飽儲氣袋氣流聲
        playFilteredNoise(2600, 1.4, now, 0.34, 0.18, sfxGain);
        playTone(620, "sine", now + 0.26, 0.09, 0.1, sfxGain, 0.005);
        break;
      }
      case "radioScan": {
        // 119 手持無線電掃頻短雜訊與頻道跳音
        playFilteredNoise(1850, 2.2, now, 0.065, 0.15, sfxGain);
        playTone(1040, "sine", now + 0.02, 0.035, 0.09, sfxGain, 0.003);
        break;
      }
      case "radioLock": {
        // 119 無線電鎖定突發警報雙音＋靜噪收尾
        playFilteredNoise(2100, 1.8, now, 0.1, 0.18, sfxGain);
        playTone(988, "triangle", now + 0.05, 0.12, 0.24, sfxGain, 0.005);
        playTone(1318, "triangle", now + 0.19, 0.22, 0.26, sfxGain, 0.005);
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
      if (!prefs.muted) {
        ensureContext();
        syncStressHeartbeatLoop();
      }
    },
    toggleMute: function () {
      prefs.muted = !prefs.muted;
      savePrefs();
      if (!prefs.muted) {
        ensureContext();
        applyGainValues();
        if (currentTrack !== "silence" && !prefs.classroomSfxOnly) {
          startSynthBgm(currentTrack);
        }
        syncStressHeartbeatLoop();
        playSfx("select");
      } else {
        applyGainValues();
        stopBgmLoop();
        stopStressHeartbeatLoop();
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
      syncStressHeartbeatLoop();
    },
    setBgmStyle: function (style) {
      const next = style === "wuxia" ? "wuxia" : "modern";
      if (prefs.bgmStyle === next) return;
      prefs.bgmStyle = next;
      savePrefs();
      if (!prefs.muted && !prefs.classroomSfxOnly && currentTrack !== "silence") {
        startSynthBgm(currentTrack);
      }
    },
    getBgmStyle: function () {
      return prefs.bgmStyle;
    },
    setStressLevel: function (val, isActivePlay) {
      const clamped = Math.max(0, Math.min(100, Number(val) || 0));
      const nextActive = Boolean(isActivePlay);
      const prevSpec = computeStressSpec(stressLevel);
      const nextSpec = computeStressSpec(clamped);
      const changed = clamped !== stressLevel || nextActive !== stressActive;
      stressLevel = clamped;
      stressActive = nextActive;
      highStressFlag = Boolean(nextActive && clamped >= 70);
      if (changed || (nextActive && nextSpec.shouldBeat && !stressTimer && !prefs.muted)) {
        if (!nextActive || !nextSpec.shouldBeat || prevSpec.tier !== nextSpec.tier || !stressTimer) {
          syncStressHeartbeatLoop();
        } else {
          stressBpm = nextSpec.bpm;
        }
      }
      if (prefs.bgmStyle === "modern" && currentTrack === "tension" && !prefs.muted && !prefs.classroomSfxOnly) {
        if (prevSpec.tier !== nextSpec.tier) startSynthBgm("tension");
      }
    },
    getStressState: function () {
      const spec = computeStressSpec(stressLevel);
      return {
        active: Boolean(stressActive && spec.shouldBeat),
        tier: spec.tier,
        bpm: stressActive && spec.shouldBeat ? spec.bpm : 0,
        stress: stressLevel
      };
    },
    setHighStress: function (flag) {
      const next = Boolean(flag);
      if (highStressFlag === next && stressActive === next) return;
      this.setStressLevel(next ? 80 : 20, next);
    },
    vibrateImpact: function (pattern) {
      if (prefs.reducedMotion) return;
      try {
        if (
          typeof navigator !== "undefined" &&
          typeof navigator.vibrate === "function" &&
          (!navigator.userActivation || navigator.userActivation.hasBeenActive)
        ) {
          navigator.vibrate(pattern || [40, 65, 30]);
        }
      } catch (_) {}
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
    playWheelSequence: function () {
      if (prefs.muted || prefs.sfxVolume <= 0.001) return;
      if (prefs.bgmStyle === "wuxia") {
        const offsets = [60, 140, 240, 360, 510, 690, 900, 1140, 1380];
        offsets.forEach((ms) => {
          setTimeout(() => {
            if (!prefs.muted) playSfx("wheelTick");
          }, ms);
        });
        setTimeout(() => {
          if (!prefs.muted) playSfx("wheelStop");
        }, 1520);
        return;
      }
      // 現代警消無線電掃頻＋鎖定警報音效（配合 1.55s R1 無線電掃頻動畫）
      const scanOffsets = [40, 210, 390, 580, 780, 1000, 1240];
      scanOffsets.forEach((ms) => {
        setTimeout(() => {
          if (!prefs.muted) playSfx("radioScan");
        }, ms);
      });
      setTimeout(() => {
        if (!prefs.muted) playSfx("radioLock");
      }, 1480);
    },
    initReducedMotionClass: function () {
      document.body.classList.toggle("reduced-motion", prefs.reducedMotion);
    }
  };
})();
