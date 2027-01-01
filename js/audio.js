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
          voiceVolume: typeof p.voiceVolume === "number" ? clamp01(p.voiceVolume) : (typeof CFG.defaultVoiceVolume === "number" ? clamp01(CFG.defaultVoiceVolume) : 0.9),
          voiceEnabled: typeof p.voiceEnabled === "boolean" ? p.voiceEnabled : (CFG.defaultVoiceEnabled !== false),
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
      voiceVolume: typeof CFG.defaultVoiceVolume === "number" ? clamp01(CFG.defaultVoiceVolume) : 0.9,
      voiceEnabled: CFG.defaultVoiceEnabled !== false,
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

  let currentTrack = "silence"; // 'station' | 'tension' | 'victory' | 'nighttalk' | 'silence'
  let highStressFlag = false;
  let stressLevel = 20;
  let stressActive = false;
  let stressBpm = 0;
  let stressTier = "low";
  let stressTimer = null;
  let bgmSessionId = 0;
  let bgmTimer = null;
  let bgmSynthTrack = null;
  let bgmStep = 0;
  let customAudioEl = null;
  let customAudioTrack = null;
  let activeFadeInTimer = null;
  let pendingAutoplayRetry = false;
  const trackedBgmAudios = new Set();
  const fadingBgmEntries = new Map();
  let voiceAudioEl = null;
  let voiceSessionId = 0;
  let voiceDuckFactor = 1.0;
  let voiceActiveId = null;
  let voiceStateCb = null;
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

  function getTrackGain(trackName) {
    const gains = CFG && CFG.customTrackGains;
    const raw = gains && typeof gains[trackName] === "number" ? gains[trackName] : 1.0;
    return Math.max(0.3, Math.min(1.5, raw));
  }

  function getCustomTargetVolume(trackName) {
    return clamp01(prefs.bgmVolume * getTrackGain(trackName) * voiceDuckFactor);
  }

  function applyGainValues() {
    if (ctx && masterGain && bgmGain && sfxGain) {
      const now = ctx.currentTime;
      const effectiveMaster = prefs.muted ? 0 : 1;
      const effectiveBgm = prefs.classroomSfxOnly ? 0 : prefs.bgmVolume * voiceDuckFactor;
      masterGain.gain.setTargetAtTime(effectiveMaster, now, 0.04);
      bgmGain.gain.setTargetAtTime(effectiveBgm, now, 0.2);
      sfxGain.gain.setTargetAtTime(prefs.sfxVolume, now, 0.03);
    }
    if (customAudioEl && !customAudioEl.__bgmStopped) {
      customAudioEl.muted = prefs.muted || prefs.classroomSfxOnly;
      if (!activeFadeInTimer) {
        customAudioEl.volume = getCustomTargetVolume(customAudioTrack || currentTrack);
      }
    }
    if (voiceAudioEl) {
      voiceAudioEl.muted = prefs.muted || !prefs.voiceEnabled;
      voiceAudioEl.volume = clamp01(prefs.voiceVolume);
    }
  }

  function setVoiceDucking(ducked) {
    const next = ducked ? 0.62 : 1.0;
    if (Math.abs(voiceDuckFactor - next) < 0.001) return;
    voiceDuckFactor = next;
    applyGainValues();
  }

  function stopVoiceClip() {
    voiceSessionId += 1;
    const prevCb = voiceStateCb;
    voiceStateCb = null;
    voiceActiveId = null;
    if (voiceAudioEl) {
      const el = voiceAudioEl;
      voiceAudioEl = null;
      el.__voiceStopped = true;
      try {
        el.muted = true;
        el.pause();
        el.currentTime = 0;
      } catch (_) {}
    }
    setVoiceDucking(false);
    if (typeof prevCb === "function") {
      try { prevCb(false); } catch (_) {}
    }
  }

  function getVoiceClipPath(voiceId) {
    if (!voiceId || !CFG || !CFG.voiceClips) return "";
    return CFG.voiceClips[voiceId] || "";
  }

  function playVoiceClip(voiceId, onStateChange) {
    stopVoiceClip();
    const src = getVoiceClipPath(voiceId);
    if (!src || prefs.muted || !prefs.voiceEnabled || prefs.voiceVolume <= 0.001) {
      if (typeof onStateChange === "function") {
        try { onStateChange(false); } catch (_) {}
      }
      return false;
    }
    const myVoiceSession = voiceSessionId;
    const a = new Audio(src);
    a.volume = clamp01(prefs.voiceVolume);
    a.muted = false;
    voiceAudioEl = a;
    voiceActiveId = voiceId;
    voiceStateCb = typeof onStateChange === "function" ? onStateChange : null;
    setVoiceDucking(true);
    if (voiceStateCb) {
      try { voiceStateCb(true); } catch (_) {}
    }
    const finish = () => {
      if (voiceAudioEl !== a || myVoiceSession !== voiceSessionId) return;
      stopVoiceClip();
    };
    a.addEventListener("ended", finish, { once: true });
    a.addEventListener("error", finish, { once: true });
    const vp = a.play();
    if (vp && typeof vp.then === "function") {
      vp.then(() => {
        if (a.__voiceStopped || voiceAudioEl !== a || myVoiceSession !== voiceSessionId || prefs.muted || !prefs.voiceEnabled) {
          try {
            a.muted = true;
            a.pause();
            a.currentTime = 0;
          } catch (_) {}
        }
      }).catch(finish);
    }
    return true;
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

  function playWarmKeys(freq, startTime, duration, vol, dest) {
    if (!ctx || !dest) return;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const overtoneGain = ctx.createGain();

    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1650, startTime);
    filter.frequency.exponentialRampToValueAtTime(680, startTime + duration);

    overtoneGain.gain.value = 0.14;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(vol, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.42), startTime + duration * 0.52);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.04);
    osc2.stop(startTime + duration + 0.04);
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

  const NIGHTTALK_WUXIA_MELODY = [
    261.63, 0, 329.63, 392.0, 0, 440.0, 392.0, 0,
    329.63, 0, 293.66, 261.63, 0, 392.0, 329.63, 0,
    293.66, 0, 329.63, 440.0, 0, 523.25, 440.0, 0,
    392.0, 0, 329.63, 293.66, 261.63, 0, 0, 0
  ];

  function clearActiveFadeIn() {
    if (activeFadeInTimer) {
      clearInterval(activeFadeInTimer);
      activeFadeInTimer = null;
    }
  }

  function hardStopAudio(el) {
    if (!el) return;
    el.__bgmStopped = true;
    el.__bgmFadingOut = false;
    const fadeId = fadingBgmEntries.get(el);
    if (fadeId) {
      clearInterval(fadeId);
      fadingBgmEntries.delete(el);
    }
    if (customAudioEl === el) {
      customAudioEl = null;
      customAudioTrack = null;
      clearActiveFadeIn();
    }
    if (typeof el.__cleanupListeners === "function") {
      try { el.__cleanupListeners(); } catch (_) {}
      el.__cleanupListeners = null;
    }
    try {
      el.muted = true;
      el.volume = 0;
      el.pause();
      el.currentTime = 0;
    } catch (_) {}
    trackedBgmAudios.delete(el);
  }

  function stopAllFadingAudios() {
    Array.from(fadingBgmEntries.keys()).forEach((el) => hardStopAudio(el));
    fadingBgmEntries.clear();
  }

  function hardStopAllTrackedBgm() {
    clearActiveFadeIn();
    stopAllFadingAudios();
    Array.from(trackedBgmAudios).forEach((el) => hardStopAudio(el));
    trackedBgmAudios.clear();
    customAudioEl = null;
    customAudioTrack = null;
  }

  function fadeOutAndStopAudio(el) {
    if (!el) return;
    clearActiveFadeIn();
    const startVol = el.volume || 0;
    // 若尚未開播或音量極低，直接硬停釋放，不留孤兒計時器
    if (el.__bgmStopped || el.paused || startVol <= 0.015) {
      hardStopAudio(el);
      return;
    }
    el.__bgmFadingOut = true;
    let step = 0;
    const steps = 5;
    const tid = setInterval(() => {
      step += 1;
      if (el.__bgmStopped) {
        clearInterval(tid);
        fadingBgmEntries.delete(el);
        return;
      }
      try {
        el.volume = clamp01(startVol * (1 - step / steps));
        if (step >= steps) {
          clearInterval(tid);
          fadingBgmEntries.delete(el);
          hardStopAudio(el);
        }
      } catch (_) {
        clearInterval(tid);
        fadingBgmEntries.delete(el);
        hardStopAudio(el);
      }
    }, 36);
    fadingBgmEntries.set(el, tid);
  }

  function fadeInAudio(el, sessionId) {
    clearActiveFadeIn();
    if (!el || el.__bgmStopped || sessionId !== bgmSessionId || customAudioEl !== el) return;
    el.volume = 0.001;
    let step = 0;
    const steps = 8;
    activeFadeInTimer = setInterval(() => {
      step += 1;
      if (
        el.__bgmStopped ||
        sessionId !== bgmSessionId ||
        customAudioEl !== el ||
        prefs.muted ||
        prefs.classroomSfxOnly
      ) {
        clearActiveFadeIn();
        if (el.__bgmStopped || customAudioEl !== el) {
          hardStopAudio(el);
        }
        return;
      }
      try {
        const liveTarget = getCustomTargetVolume(customAudioTrack || currentTrack);
        el.volume = clamp01(liveTarget * (step / steps));
        if (step >= steps) clearActiveFadeIn();
      } catch (_) {
        clearActiveFadeIn();
      }
    }, 40);
  }

  function shouldUseCustomFile(trackName) {
    return Boolean(
      prefs.bgmStyle !== "wuxia" &&
      CFG.useCustomFiles &&
      CFG.customFiles &&
      CFG.customFiles[trackName]
    );
  }

  function stopBgmLoop(immediate) {
    bgmSessionId += 1;
    pendingAutoplayRetry = false;
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
      bgmSynthTrack = null;
    }
    clearActiveFadeIn();
    if (immediate) {
      hardStopAllTrackedBgm();
      return;
    }
    // 強制停掉所有仍在淡出中的更舊音軌，確保絕不因快速切軌留下永遠停不了的孤兒 Audio
    stopAllFadingAudios();
    const prevEl = customAudioEl;
    customAudioEl = null;
    customAudioTrack = null;
    Array.from(trackedBgmAudios).forEach((el) => {
      if (el !== prevEl) hardStopAudio(el);
    });
    if (prevEl) {
      fadeOutAndStopAudio(prevEl);
    }
  }

  function startSynthBgm(trackName) {
    stopBgmLoop(trackName === "silence");
    if (trackName === "silence") return;
    if (prefs.muted || prefs.classroomSfxOnly) return;

    const sessionId = bgmSessionId;

    if (shouldUseCustomFile(trackName)) {
      const a = new Audio(CFG.customFiles[trackName]);
      a.loop = true;
      a.preload = "auto";
      a.volume = 0;
      a.muted = prefs.muted || prefs.classroomSfxOnly;
      customAudioEl = a;
      customAudioTrack = trackName;
      trackedBgmAudios.add(a);

      let fellBack = false;
      const onMediaError = () => {
        if (fellBack || a.__bgmStopped || sessionId !== bgmSessionId || customAudioEl !== a) return;
        fellBack = true;
        hardStopAudio(a);
        if (currentTrack === trackName && !prefs.muted && !prefs.classroomSfxOnly) {
          const c = ensureContext();
          if (c) startInternalPattern(trackName, sessionId);
        }
      };
      a.addEventListener("error", onMediaError, { once: true });
      a.__cleanupListeners = () => {
        a.removeEventListener("error", onMediaError);
      };

      const playPromise = a.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (
              a.__bgmStopped ||
              sessionId !== bgmSessionId ||
              customAudioEl !== a ||
              prefs.muted ||
              prefs.classroomSfxOnly
            ) {
              hardStopAudio(a);
              return;
            }
            pendingAutoplayRetry = false;
            a.muted = false;
            fadeInAudio(a, sessionId);
          })
          .catch((err) => {
            if (a.__bgmStopped || sessionId !== bgmSessionId || customAudioEl !== a) {
              hardStopAudio(a);
              return;
            }
            const errName = err && err.name ? String(err.name) : "";
            if (errName === "NotAllowedError") {
              // 尚未取得使用者點擊授權：保留待重試旗標，下次點擊 unlock() 續播原音檔，不誤降級成合成器
              hardStopAudio(a);
              pendingAutoplayRetry = true;
              return;
            }
            if (errName === "AbortError") {
              hardStopAudio(a);
              return;
            }
            onMediaError();
          });
      } else {
        fadeInAudio(a, sessionId);
      }
      return;
    }

    const c = ensureContext();
    if (!c) return;
    startInternalPattern(trackName, sessionId);
  }

  function startInternalPattern(trackName, sessionId) {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
      bgmSynthTrack = null;
    }
    if (typeof sessionId === "number" && sessionId !== bgmSessionId) return;
    if (customAudioEl && !customAudioEl.__bgmStopped) return;
    bgmSynthTrack = trackName;
    bgmStep = 0;

    // 柔和淡入 BGM 增益，切換音軌無生硬切斷感
    if (ctx && bgmGain && !prefs.muted && !prefs.classroomSfxOnly) {
      const now = ctx.currentTime;
      bgmGain.gain.cancelScheduledValues(now);
      bgmGain.gain.setValueAtTime(Math.max(0.001, bgmGain.gain.value * 0.25), now);
      bgmGain.gain.linearRampToValueAtTime(prefs.bgmVolume * voiceDuckFactor, now + 0.32);
    }

    // 彩蛋：武俠五聲音階模式
    if (prefs.bgmStyle === "wuxia") {
      const stepMs =
        trackName === "tension"
          ? 420
          : trackName === "finale_dawn"
          ? 300
          : trackName === "victory"
          ? 390
          : trackName === "nighttalk"
          ? 520
          : 480;
      const tick = () => {
        if (
          !ctx ||
          prefs.muted ||
          prefs.classroomSfxOnly ||
          currentTrack !== trackName ||
          (typeof sessionId === "number" && sessionId !== bgmSessionId)
        ) {
          return;
        }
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
        } else if (trackName === "finale_dawn") {
        // 108 BPM 破曉終章歡快大調：明快刷弦＋清亮高音旋律＋輕盈刷鼓節奏
        const barIdx = Math.floor(bgmStep / 8) % FINALE_DAWN_CHORDS.length;
        const beatInBar = bgmStep % 8;
        const ch = FINALE_DAWN_CHORDS[barIdx];
        if (beatInBar === 0 || beatInBar === 4) {
          playWarmKeys(ch.root, now, 1.05, 0.06, bgmGain);
          ch.notes.forEach((f, idx) => {
            playPluck(f, now + idx * 0.025, 0.9, 0.045, bgmGain, 2600);
          });
        } else if (beatInBar === 2 || beatInBar === 6) {
          playPluck(ch.notes[1], now, 0.55, 0.036, bgmGain, 2400);
          playPluck(ch.notes[2], now + 0.02, 0.55, 0.034, bgmGain, 2400);
        }
        if (beatInBar === 0 || beatInBar === 4) {
          playSoftDrum(118, 62, now, 0.16, 0.085, bgmGain);
        } else if (beatInBar === 2 || beatInBar === 6) {
          playFilteredNoise(5400, 1.8, now, 0.06, 0.022, bgmGain);
        }
        const lead = FINALE_DAWN_LEAD[bgmStep % FINALE_DAWN_LEAD.length];
        if (lead > 0) {
          playPluck(lead, now + 0.015, 0.72, 0.072, bgmGain, 2900);
        }
      } else if (trackName === "victory") {
          const note = VICTORY_MELODY[bgmStep % VICTORY_MELODY.length];
          if (note > 0) playPluck(note, now, 1.5, 0.15, bgmGain, 2100);
          if (bgmStep % 8 === 0) playPluck(146.83, now, 2.4, 0.13, bgmGain, 850);
          if (bgmStep % 8 === 4) playPluck(220.0, now, 2.0, 0.1, bgmGain, 950);
        } else if (trackName === "nighttalk") {
          const note = NIGHTTALK_WUXIA_MELODY[bgmStep % NIGHTTALK_WUXIA_MELODY.length];
          if (note > 0) playPluck(note, now, 1.65, 0.12, bgmGain, 1550);
          if (bgmStep % 8 === 0) playWarmKeys(130.81, now, 2.5, 0.075, bgmGain);
        }
        bgmStep += 1;
      };
      tick();
      bgmTimer = setInterval(tick, stepMs);
      return;
    }

    // 預設：現代警消五軌配樂（station 沉穩待命 / tension 警覺現場 / victory 清晨溫暖返隊 / nighttalk 深夜豆漿暖聊 / finale_dawn 歡快破曉大調）
    const stepMs =
      trackName === "tension"
        ? highStressFlag
          ? 760
          : 1050
        : trackName === "finale_dawn"
        ? 278
        : trackName === "victory"
        ? 560
        : trackName === "nighttalk"
        ? 820
        : 1350;

    // finale_dawn：108 BPM 明亮歡快晨光大調（G - C - D - G 全正向大三和弦＋跳躍鋼琴吉他與輕快刷鼓）
    const FINALE_DAWN_CHORDS = [
      { root: 196.0, notes: [293.66, 392.0, 493.88, 587.33] }, // G
      { root: 261.63, notes: [329.63, 392.0, 523.25, 659.25] }, // C
      { root: 293.66, notes: [369.99, 440.0, 587.33, 739.99] }, // D
      { root: 196.0, notes: [293.66, 392.0, 493.88, 783.99] }  // G6/bright
    ];
    const FINALE_DAWN_LEAD = [
      587.33, 659.25, 783.99, 0, 783.99, 880.0, 783.99, 659.25,
      659.25, 783.99, 880.0, 0, 987.77, 880.0, 783.99, 0,
      739.99, 783.99, 880.0, 0, 739.99, 659.25, 587.33, 659.25,
      783.99, 0, 880.0, 987.77, 1174.66, 0, 987.77, 783.99
    ];

    // victory：明亮舒心 G 大調清晨返隊和弦＋輕快電鋼琴分解音
    const VICTORY_CHORDS = [
      { root: 196.0, notes: [293.66, 369.99, 493.88, 587.33] }, // Gmaj7
      { root: 146.83, notes: [293.66, 369.99, 440.0, 659.25] }, // Dadd9
      { root: 164.81, notes: [293.66, 392.0, 493.88, 587.33] }, // Em7
      { root: 130.81, notes: [261.63, 329.63, 392.0, 587.33] }  // Cadd9
    ];
    const VICTORY_LEAD = [
      587.33, 659.25, 739.99, 0, 659.25, 587.33, 493.88, 0,
      440.0, 493.88, 587.33, 0, 523.25, 587.33, 659.25, 0
    ];

    // nighttalk：溫馨療癒 F 大調深夜／清晨車庫豆漿電鋼琴＋柔和吉他撥弦
    const NIGHTTALK_CHORDS = [
      { root: 174.61, notes: [261.63, 329.63, 440.0] }, // Fmaj7
      { root: 130.81, notes: [246.94, 329.63, 392.0] }, // Cmaj7
      { root: 146.83, notes: [261.63, 329.63, 349.23] }, // Dm9
      { root: 116.54, notes: [220.0, 293.66, 349.23] }  // Bbmaj7
    ];
    const NIGHTTALK_LEAD = [
      523.25, 0, 587.33, 659.25, 0, 523.25, 440.0, 0,
      392.0, 0, 440.0, 523.25, 0, 440.0, 349.23, 0
    ];

    const modernTick = () => {
      if (
        !ctx ||
        prefs.muted ||
        prefs.classroomSfxOnly ||
        currentTrack !== trackName ||
        (typeof sessionId === "number" && sessionId !== bgmSessionId)
      ) {
        return;
      }
      const now = ctx.currentTime + 0.02;

      if (trackName === "station") {
        // 沉穩有溫度的分隊待命氛圍（Dadd9 / Cadd9 柔和暖墊音，不陰森）
        const stChords = [
          [146.83, 220.0, 329.63],
          [130.81, 196.0, 293.66],
          [146.83, 220.0, 369.99],
          [196.0, 246.94, 293.66]
        ];
        const ch = stChords[Math.floor(bgmStep / 2) % stChords.length];
        if (bgmStep % 2 === 0) {
          ch.forEach((f, idx) => playWarmKeys(f, now + idx * 0.06, 2.5, 0.045, bgmGain));
        } else {
          playPluck(ch[2] * 2, now + 0.1, 1.3, 0.04, bgmGain, 1300);
        }
        if (bgmStep % 8 === 5) {
          playFilteredNoise(1850, 2.6, now + 0.35, 0.09, 0.018, bgmGain);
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
      } else if (trackName === "finale_dawn") {
        // 108 BPM 破曉終章歡快大調：明快刷弦＋清亮高音旋律＋輕盈刷鼓節奏
        const barIdx = Math.floor(bgmStep / 8) % FINALE_DAWN_CHORDS.length;
        const beatInBar = bgmStep % 8;
        const ch = FINALE_DAWN_CHORDS[barIdx];
        if (beatInBar === 0 || beatInBar === 4) {
          playWarmKeys(ch.root, now, 1.05, 0.06, bgmGain);
          ch.notes.forEach((f, idx) => {
            playPluck(f, now + idx * 0.025, 0.9, 0.045, bgmGain, 2600);
          });
        } else if (beatInBar === 2 || beatInBar === 6) {
          playPluck(ch.notes[1], now, 0.55, 0.036, bgmGain, 2400);
          playPluck(ch.notes[2], now + 0.02, 0.55, 0.034, bgmGain, 2400);
        }
        if (beatInBar === 0 || beatInBar === 4) {
          playSoftDrum(118, 62, now, 0.16, 0.085, bgmGain);
        } else if (beatInBar === 2 || beatInBar === 6) {
          playFilteredNoise(5400, 1.8, now, 0.06, 0.022, bgmGain);
        }
        const lead = FINALE_DAWN_LEAD[bgmStep % FINALE_DAWN_LEAD.length];
        if (lead > 0) {
          playPluck(lead, now + 0.015, 0.72, 0.072, bgmGain, 2900);
        }
      } else if (trackName === "victory") {
        // 清晨平安返隊：明亮舒心 G 大調暖鍵盤＋柔和木吉他撥弦（徹底告別陰沉小調）
        const barIdx = Math.floor(bgmStep / 4) % VICTORY_CHORDS.length;
        const beatInBar = bgmStep % 4;
        const ch = VICTORY_CHORDS[barIdx];
        if (beatInBar === 0) {
          playWarmKeys(ch.root, now, 2.1, 0.068, bgmGain);
          ch.notes.forEach((f, idx) => {
            playWarmKeys(f, now + idx * 0.045, 1.85, 0.046, bgmGain);
          });
        } else if (beatInBar === 2) {
          playWarmKeys(ch.notes[1], now, 1.05, 0.034, bgmGain);
          playWarmKeys(ch.notes[2], now + 0.05, 1.05, 0.032, bgmGain);
        }
        const lead = VICTORY_LEAD[bgmStep % VICTORY_LEAD.length];
        if (lead > 0) {
          playPluck(lead, now + 0.03, 1.15, 0.072, bgmGain, 2100);
        }
      } else if (trackName === "nighttalk") {
        // 分隊夜話：溫暖療癒 F 大調 Lo-Fi 電鋼琴與溫潤撥弦，像捧著熱豆漿聊天
        const barIdx = Math.floor(bgmStep / 4) % NIGHTTALK_CHORDS.length;
        const beatInBar = bgmStep % 4;
        const ch = NIGHTTALK_CHORDS[barIdx];
        if (beatInBar === 0) {
          playWarmKeys(ch.root, now, 2.9, 0.062, bgmGain);
          ch.notes.forEach((f, idx) => {
            playWarmKeys(f, now + idx * 0.08, 2.6, 0.042, bgmGain);
          });
        } else if (beatInBar === 2) {
          playWarmKeys(ch.notes[2], now, 1.5, 0.03, bgmGain);
        }
        const lead = NIGHTTALK_LEAD[bgmStep % NIGHTTALK_LEAD.length];
        if (lead > 0) {
          playPluck(lead, now + 0.04, 1.6, 0.058, bgmGain, 1550);
        }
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
        if (pendingAutoplayRetry && !prefs.classroomSfxOnly && currentTrack !== "silence") {
          pendingAutoplayRetry = false;
          startSynthBgm(currentTrack);
        }
        if (stressActive && !stressTimer) {
          syncStressHeartbeatLoop();
        }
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
        stopBgmLoop(true);
        stopStressHeartbeatLoop();
        stopVoiceClip();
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
      const prevHighStress = highStressFlag;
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
      // 僅在純合成現代模式（未播放實體音檔）且跨越高壓 70 門檻時重調合成節拍；實體音檔絕不重啟以免打斷或疊軌
      if (
        prefs.bgmStyle === "modern" &&
        currentTrack === "tension" &&
        !prefs.muted &&
        !prefs.classroomSfxOnly &&
        !customAudioEl &&
        bgmTimer &&
        prevHighStress !== highStressFlag
      ) {
        startSynthBgm("tension");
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
        stopBgmLoop(true);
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
      const valid = ["station", "tension", "victory", "nighttalk", "finale_dawn", "silence"].includes(trackName) ? trackName : "silence";
      const useCustom = shouldUseCustomFile(valid);
      const isAlreadyPlayingThis =
        currentTrack === valid &&
        (valid === "silence"
          ? !bgmTimer && trackedBgmAudios.size === 0
          : useCustom
            ? Boolean(customAudioEl && customAudioTrack === valid && !customAudioEl.__bgmStopped && !bgmTimer)
            : Boolean(bgmTimer && bgmSynthTrack === valid && trackedBgmAudios.size === 0));
      if (isAlreadyPlayingThis) {
        return;
      }
      currentTrack = valid;
      if (valid === "silence") {
        stopBgmLoop(true);
      } else if (!prefs.muted && !prefs.classroomSfxOnly) {
        startSynthBgm(valid);
      } else {
        stopBgmLoop(true);
      }
    },
    getTrack: function () {
      return currentTrack;
    },
    getDebugState: function () {
      const playingAudios = [];
      trackedBgmAudios.forEach((el) => {
        if (!el.paused && !el.muted && !el.__bgmStopped) {
          playingAudios.push({
            src: el.src,
            volume: el.volume,
            fadingOut: Boolean(el.__bgmFadingOut)
          });
        }
      });
      return {
        currentTrack: currentTrack,
        bgmSessionId: bgmSessionId,
        trackedCount: trackedBgmAudios.size,
        fadingCount: fadingBgmEntries.size,
        playingCount: playingAudios.length,
        playingAudios: playingAudios,
        hasSynthTimer: Boolean(bgmTimer),
        synthTrack: bgmSynthTrack,
        customTrack: customAudioTrack,
        pendingAutoplayRetry: pendingAutoplayRetry,
        muted: prefs.muted,
        classroomSfxOnly: prefs.classroomSfxOnly,
        bgmStyle: prefs.bgmStyle
      };
    },
    hasVoiceClip: function (voiceId) {
      return Boolean(getVoiceClipPath(voiceId));
    },
    isVoiceEnabled: function () {
      return Boolean(prefs.voiceEnabled);
    },
    setVoiceEnabled: function (flag) {
      prefs.voiceEnabled = Boolean(flag);
      savePrefs();
      if (!prefs.voiceEnabled) {
        stopVoiceClip();
      }
    },
    setVoiceVolume: function (v) {
      prefs.voiceVolume = clamp01(v);
      savePrefs();
      applyGainValues();
    },
    playVoiceClip: playVoiceClip,
    stopVoiceClip: stopVoiceClip,
    isVoicePlaying: function () {
      return Boolean(voiceAudioEl && !voiceAudioEl.paused);
    },
    getVoiceDuckFactor: function () {
      return voiceDuckFactor;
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
