// ============================================================
// audio.js — Warm Offline Web Audio Piano Synthesizer
// Zero external audio files needed; auto-unlocks on iOS Safari.
// ============================================================

class PianoAudioEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.activeTimers = [];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(flag) {
    this.muted = !!flag;
    if (this.muted) this.stopAll();
  }

  stopAll() {
    this.activeTimers.forEach(t => clearTimeout(t));
    this.activeTimers = [];
  }

  midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // Synthesize a warm felt/electric-acoustic piano tone
  playNote(midi, { duration = 1.4, velocity = 0.5, delay = 0 } = {}) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const freq = this.midiToFreq(midi);

    const masterGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    // Warmer tone on higher notes, richer on low notes
    filter.frequency.setValueAtTime(Math.min(4200, freq * 6.5), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.9), now + duration * 0.75);

    // ADSR envelope mimicking piano hammer attack & natural decay
    const peak = Math.min(0.28, velocity * 0.34);
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(peak, now + 0.012);
    masterGain.gain.exponentialRampToValueAtTime(peak * 0.42, now + 0.22);
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    // Layer 1: Fundamental triangle (warm body)
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    // Layer 2: Soft sine 2nd harmonic (bell clarity)
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.22, now);
    g2.gain.exponentialRampToValueAtTime(0.02, now + duration * 0.5);

    // Layer 3: Gentle 3rd harmonic for acoustic shimmer
    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, now);
    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(0.07, now);
    g3.gain.exponentialRampToValueAtTime(0.005, now + duration * 0.3);

    osc1.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    osc3.connect(g3);
    g3.connect(filter);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    const stopAt = now + duration + 0.05;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  // Play a chord (block or rolled arpeggio)
  playChord(midis, { arp = false, duration = 1.65 } = {}) {
    if (this.muted || !midis || !midis.length) return;
    const sorted = [...midis].sort((a, b) => a - b);
    const vel = Math.max(0.28, 0.56 - sorted.length * 0.04);
    sorted.forEach((m, i) => {
      const delay = arp ? i * 0.095 : i * 0.018;
      this.playNote(m, { duration, velocity: vel, delay });
    });
  }

  // Play a scale sequentially
  playScale(midis, stepMs = 260) {
    if (this.muted || !midis || !midis.length) return;
    this.stopAll();
    midis.forEach((m, idx) => {
      const timer = setTimeout(() => {
        this.playNote(m, { duration: 0.75, velocity: 0.45 });
      }, idx * stepMs);
      this.activeTimers.push(timer);
    });
  }

  // Play a progression of chord MIDI arrays with optional per-step callback
  playProgression(chordMidisList, { stepMs = 950, onStep = null } = {}) {
    if (this.muted || !chordMidisList || !chordMidisList.length) return;
    this.stopAll();
    chordMidisList.forEach((midis, idx) => {
      const timer = setTimeout(() => {
        this.playChord(midis, { arp: false, duration: (stepMs / 1000) * 1.15 });
        if (onStep) onStep(idx);
      }, idx * stepMs);
      this.activeTimers.push(timer);
    });
    if (onStep) {
      const endTimer = setTimeout(() => onStep(-1), chordMidisList.length * stepMs + 150);
      this.activeTimers.push(endTimer);
    }
  }
}

export const audio = new PianoAudioEngine();
