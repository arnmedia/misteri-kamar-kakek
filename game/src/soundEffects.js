let audioCtx = null;

function ensureAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(ctx, freq, duration, type, gainValue, delay = 0, endFreq = null) {
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(state, kind) {
  if (!state.ui.soundEnabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  try {
    switch (kind) {
      case 'step':
        tone(ctx, 130, 0.07, 'triangle', 0.04, 0, 72);
        break;
      case 'click':
      case 'inspect':
        tone(ctx, 480, 0.06, 'sine', 0.045, 0, 360);
        break;
      case 'talk':
        tone(ctx, 290, 0.08, 'triangle', 0.04, 0, 330);
        tone(ctx, 340, 0.07, 'triangle', 0.035, 0.07, 300);
        break;
      case 'rustle':
        tone(ctx, 220, 0.14, 'sawtooth', 0.025, 0, 140);
        break;
      case 'locked':
        tone(ctx, 140, 0.09, 'square', 0.04, 0, 105);
        tone(ctx, 115, 0.09, 'square', 0.035, 0.09, 90);
        break;
      case 'pickup':
        tone(ctx, 523, 0.1, 'sine', 0.06, 0, 659);
        tone(ctx, 784, 0.16, 'sine', 0.06, 0.08, 880);
        break;
      case 'clock':
        tone(ctx, 392, 0.35, 'triangle', 0.08, 0, 392);
        tone(ctx, 523.25, 0.45, 'triangle', 0.08, 0.18, 523.25);
        tone(ctx, 659.25, 0.55, 'sine', 0.07, 0.36, 659.25);
        break;
      case 'hinge':
        tone(ctx, 196, 0.24, 'sawtooth', 0.035, 0, 268);
        break;
      case 'unlock':
        tone(ctx, 440, 0.11, 'triangle', 0.06, 0, 587);
        tone(ctx, 698, 0.22, 'sine', 0.065, 0.1, 880);
        break;
      case 'secret':
        tone(ctx, 523.25, 0.14, 'sine', 0.06, 0);
        tone(ctx, 659.25, 0.14, 'sine', 0.06, 0.1);
        tone(ctx, 783.99, 0.18, 'sine', 0.065, 0.2);
        tone(ctx, 1046.5, 0.34, 'triangle', 0.07, 0.3);
        break;
      case 'seal':
        tone(ctx, 260, 0.12, 'triangle', 0.06, 0, 140);
        tone(ctx, 587, 0.22, 'sine', 0.05, 0.1, 740);
        break;
      case 'ending':
        tone(ctx, 392, 0.3, 'sine', 0.055, 0);
        tone(ctx, 493.88, 0.3, 'sine', 0.055, 0.14);
        tone(ctx, 587.33, 0.35, 'sine', 0.06, 0.28);
        tone(ctx, 783.99, 0.65, 'triangle', 0.07, 0.42);
        break;
    }
  } catch {
    // Ignore audio context scheduling errors in headless environments.
  }
}
