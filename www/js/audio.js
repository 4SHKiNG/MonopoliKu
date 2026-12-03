const SoundEngine = (() => {
  let ctx = null;
  let sfxOn = true;
  let musicOn = true;
  let vibeOn = true;
  let bgmTimer = null;
  let bgmStep = 0;

  function initCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function playNote(freq, dur, type = 'sine', vol = 0.12, delay = 0, endFreq = null) {
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(vol, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function playNoise(dur, filterFreq, vol = 0.12, delay = 0) {
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, t);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(t);
    noise.stop(t + dur + 0.02);
  }

  // Musik Lobi Kasual Ceria (Gaya Marimba / Board Game)
  const MELODY = [
    523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 659.25,
    523.25, 0, 440.00, 523.25, 587.33, 0, 783.99, 0
  ];
  const BASS = [
    261.63, 0, 0, 0, 196.00, 0, 0, 0,
    220.00, 0, 0, 0, 196.00, 0, 246.94, 0
  ];

  function startBgm() {
    if (!musicOn || bgmTimer) return;
    initCtx();
    if (!ctx) return;
    bgmTimer = setInterval(() => {
      if (!musicOn || !ctx || ctx.state !== 'running') return;
      const m = MELODY[bgmStep % MELODY.length];
      const b = BASS[bgmStep % BASS.length];
      if (m) playNote(m, 0.19, 'triangle', 0.045, 0);
      if (b) playNote(b, 0.28, 'sine', 0.055, 0);
      bgmStep++;
    }, 215);
  }

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function vibe(ms) {
    if (vibeOn && navigator.vibrate) navigator.vibrate(ms);
  }

  return {
    unlock() {
      initCtx();
      if (musicOn) startBgm();
    },
    setConfig({ sfx, music, vibe: v }) {
      if (typeof sfx === 'boolean') sfxOn = sfx;
      if (typeof v === 'boolean') vibeOn = v;
      if (typeof music === 'boolean') {
        musicOn = music;
        if (musicOn) startBgm();
        else stopBgm();
      }
    },
    cardTap() {
      if (!sfxOn) return;
      initCtx();
      playNoise(0.06, 2200, 0.09);
      playNote(480, 0.09, 'sine', 0.16, 0, 860);
      playNote(720, 0.06, 'triangle', 0.08, 0.03, 980);
      vibe(14);
    },
    uiClick() {
      if (!sfxOn) return;
      initCtx();
      playNote(540, 0.065, 'sine', 0.14, 0, 760);
      vibe(10);
    },
    back() {
      if (!sfxOn) return;
      initCtx();
      playNote(520, 0.08, 'sine', 0.12, 0, 310);
      vibe(8);
    },
    vsImpact() {
      if (!sfxOn) return;
      initCtx();
      playNoise(0.28, 700, 0.22);
      playNote(180, 0.34, 'sawtooth', 0.15, 0, 58);
      playNote(523.25, 0.12, 'triangle', 0.15, 0.08);
      playNote(659.25, 0.12, 'triangle', 0.15, 0.16);
      playNote(1046.5, 0.32, 'triangle', 0.18, 0.24);
      vibe(35);
    },
    diceShake() {
      if (!sfxOn) return;
      initCtx();
      for (let i = 0; i < 4; i++) {
        playNoise(0.045, 1600 + i * 280, 0.12, i * 0.06);
        playNote(320 + i * 70, 0.04, 'triangle', 0.09, i * 0.06);
      }
      vibe(20);
    }
  };
})();
