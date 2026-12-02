const SoundEngine = (() => {
  let ctx = null;
  let sfxEnabled = true;
  let vibeEnabled = true;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  }

  function playTone({ freq = 520, endFreq = null, duration = 0.08, type = 'triangle', volume = 0.16, delay = 0 }) {
    if (!sfxEnabled) return;
    ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function vibrate(ms = 12) {
    if (vibeEnabled && navigator.vibrate) {
      navigator.vibrate(ms);
    }
  }

  return {
    setConfig(sfx, vibe) {
      sfxEnabled = sfx;
      vibeEnabled = vibe;
    },
    click() {
      playTone({ freq: 580, endFreq: 760, duration: 0.065, type: 'triangle', volume: 0.16 });
      vibrate(10);
    },
    pop() {
      playTone({ freq: 420, endFreq: 860, duration: 0.09, type: 'sine', volume: 0.18 });
      vibrate(14);
    },
    back() {
      playTone({ freq: 480, endFreq: 300, duration: 0.08, type: 'triangle', volume: 0.14 });
      vibrate(8);
    },
    confirm() {
      playTone({ freq: 523.25, duration: 0.09, type: 'triangle', volume: 0.18, delay: 0 });
      playTone({ freq: 659.25, duration: 0.09, type: 'triangle', volume: 0.18, delay: 0.07 });
      playTone({ freq: 783.99, duration: 0.16, type: 'triangle', volume: 0.2, delay: 0.14 });
      vibrate(22);
    },
    toggle(isOn) {
      playTone({ freq: isOn ? 460 : 620, endFreq: isOn ? 720 : 380, duration: 0.08, type: 'sine', volume: 0.14 });
      vibrate(10);
    }
  };
})();
