/**
 * Toxic Zone - Sound & Feedback (Web Audio API)
 * Lightweight synthesized sound effects with Safari compatibility.
 */

export function createAudioFeedback() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let ctx = null;
  let lastHazardTick = 0;

  function ensureContext() {
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', gainValue = 0.08, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(gainValue, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  return {
    playLevelComplete() {
      playTone(523.25, 0.14, 'triangle', 0.09, 0);
      playTone(659.25, 0.2, 'triangle', 0.09, 0.1);
    },

    playWin() {
      playTone(523.25, 0.14, 'triangle', 0.09, 0);
      playTone(659.25, 0.14, 'triangle', 0.09, 0.11);
      playTone(783.99, 0.28, 'triangle', 0.1, 0.22);
    },

    playLose() {
      playTone(260, 0.18, 'sawtooth', 0.07, 0);
      playTone(170, 0.3, 'sawtooth', 0.07, 0.15);
    },

    playHazardTick(timestampMs) {
      if (timestampMs - lastHazardTick < 450) return;
      lastHazardTick = timestampMs;
      playTone(190, 0.07, 'square', 0.03, 0);
    },
  };
}
