const MKAudio = (() => {
  let ctx = null;
  let bgmAudio = null;
  let cfg = { bgm: true, sfx: true, vibe: true };
  const sfxCache = {};

  function preloadFile(key, path) {
    const a = new Audio(path);
    a.preload = 'auto';
    a.addEventListener('canplaythrough', () => { sfxCache[key] = a; }, { once: true });
    a.addEventListener('error', () => { sfxCache[key] = null; }, { once: true });
  }

  function initFiles() {
    preloadFile('click', 'assets/audio/sfx-click.mp3');
    preloadFile('coin', 'assets/audio/sfx-coin.mp3');

    bgmAudio = new Audio('assets/audio/bgm-lobby.mp3');
    bgmAudio.loop = true;
    bgmAudio.volume = 0.42;
    bgmAudio.addEventListener('error', () => { bgmAudio = null; }, { once: true });
  }

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function synthTone(freq, endFreq, dur, vol = 0.14, delay = 0) {
    ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function playSfxFile(key) {
    if (sfxCache[key]) {
      const clone = sfxCache[key].cloneNode();
      clone.volume = 0.7;
      clone.play().catch(() => {});
      return true;
    }
    return false;
  }

  function vibrate(ms) {
    if (cfg.vibe && navigator.vibrate) navigator.vibrate(ms);
  }

  initFiles();

  return {
    applySettings(s) {
      cfg = { bgm: s.bgm, sfx: s.sfx, vibe: s.vibe };
      if (bgmAudio) {
        if (cfg.bgm) bgmAudio.play().catch(() => {});
        else bgmAudio.pause();
      }
    },
    unlock() {
      ensureCtx();
      if (bgmAudio && cfg.bgm && bgmAudio.paused) {
        bgmAudio.play().catch(() => {});
      }
    },
    click() {
      if (!cfg.sfx) return;
      if (!playSfxFile('click')) synthTone(520, 820, 0.07, 0.13);
      vibrate(10);
    },
    close() {
      if (!cfg.sfx) return;
      synthTone(480, 290, 0.075, 0.11);
      vibrate(8);
    },
    coin() {
      if (!cfg.sfx) return;
      if (!playSfxFile('coin')) {
        synthTone(880, 1175, 0.09, 0.14, 0);
        synthTone(1175, 1568, 0.14, 0.15, 0.07);
      }
      vibrate(20);
    }
  };
})();
