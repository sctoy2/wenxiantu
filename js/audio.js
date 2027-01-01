// 轻量级 Web Audio API 像素复古音效合成器（零外部素材依赖）
const SFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(type, freqStart, freqEnd, duration, gainVal = 0.08, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function noise(duration, gainVal = 0.07, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const bufSize = Math.max(1, Math.floor(c.sampleRate * duration));
    const buf = c.createBuffer(1, bufSize, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const g = c.createGain();
    g.gain.setValueAtTime(gainVal, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    src.connect(g);
    g.connect(c.destination);
    src.start(now);
  }

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },
    slash() {
      tone('triangle', 520, 140, 0.08, 0.07);
      noise(0.05, 0.035);
    },
    heavySwing() {
      tone('sawtooth', 180, 55, 0.13, 0.09);
      noise(0.08, 0.05);
    },
    swordQi() {
      tone('sine', 960, 420, 0.09, 0.055);
      tone('triangle', 1240, 620, 0.07, 0.04, 0.01);
    },
    talismanCast() {
      tone('square', 640, 880, 0.07, 0.04);
    },
    thunder() {
      noise(0.18, 0.09);
      tone('sawtooth', 260, 45, 0.2, 0.08);
    },
    hit(isCrit = false) {
      if (isCrit) {
        tone('square', 780, 260, 0.09, 0.07);
        tone('triangle', 1120, 520, 0.08, 0.05, 0.02);
      } else {
        tone('square', 220, 90, 0.06, 0.05);
      }
    },
    playerHurt() {
      tone('sawtooth', 160, 65, 0.14, 0.1);
      noise(0.09, 0.05);
    },
    dodge() {
      tone('sine', 340, 680, 0.09, 0.05);
    },
    perfectDodge() {
      tone('sine', 880, 1320, 0.12, 0.09);
      tone('triangle', 1320, 1760, 0.14, 0.07, 0.04);
    },
    pickup() {
      tone('sine', 760, 1080, 0.055, 0.035);
    },
    levelUp() {
      tone('triangle', 440, 554, 0.12, 0.08, 0.0);
      tone('triangle', 554, 659, 0.12, 0.08, 0.09);
      tone('triangle', 659, 880, 0.22, 0.09, 0.18);
    },
    awaken() {
      noise(0.26, 0.08);
      tone('sawtooth', 220, 440, 0.24, 0.08, 0.0);
      tone('triangle', 440, 880, 0.28, 0.1, 0.12);
      tone('sine', 880, 1320, 0.35, 0.1, 0.26);
    },
    forge(success = true) {
      tone('square', 520, 320, 0.08, 0.08);
      if (success) {
        tone('triangle', 660, 990, 0.2, 0.09, 0.08);
      } else {
        tone('sawtooth', 190, 70, 0.22, 0.09, 0.08);
      }
    },
    ult() {
      noise(0.22, 0.09);
      tone('sawtooth', 320, 960, 0.25, 0.09);
      tone('triangle', 960, 240, 0.3, 0.08, 0.12);
    }
  };
})();
