import type { PhysicsEvent } from "../physics/clockPhysics";

// D Major Pentatonic (宫商角徵羽) for serene Northern Song atmosphere
const PENTATONIC = [
  146.83, 164.81, 185.0, 220.0, 246.94,
  293.66, 329.63, 369.99, 440.0, 493.88, 587.33,
];

// Gentle meditative phrase indices
const MELODY_SEQ = [0, 3, 5, 6, 8, 6, 5, 3, 2, 5, 6, 9, 8, 6, 5, 0];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private waterBedGain: GainNode | null = null;
  private enabled = true;
  private unlocked = false;
  private noiseBuffer: AudioBuffer | null = null;
  private nextNoteTime = 0;
  private noteIdx = 0;
  private lastDropSfx = 0;

  public unlock(): void {
    if (this.unlocked && this.ctx) {
      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Dynamics compressor guarantees zero clipping / popping!
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 6;
    comp.attack.value = 0.008;
    comp.release.value = 0.18;

    const master = ctx.createGain();
    master.gain.value = this.enabled ? 0.56 : 0.0;
    master.connect(comp);
    comp.connect(ctx.destination);
    this.masterGain = master;

    // Shared 2-second white/pink noise buffer
    const len = ctx.sampleRate * 2;
    const nb = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = nb.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.18) * 0.65));
    }
    this.noiseBuffer = nb;

    // Soft ambient flowing water cistern bed
    const bedSrc = ctx.createBufferSource();
    bedSrc.buffer = nb;
    bedSrc.loop = true;
    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = "bandpass";
    bedFilter.frequency.value = 620;
    bedFilter.Q.value = 0.85;
    const bedLfo = ctx.createOscillator();
    bedLfo.frequency.value = 0.22;
    const bedLfoGain = ctx.createGain();
    bedLfoGain.gain.value = 140;
    bedLfo.connect(bedLfoGain);
    bedLfoGain.connect(bedFilter.frequency);
    bedLfo.start();
    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.055;
    bedSrc.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(master);
    bedSrc.start();
    this.waterBedGain = bedGain;

    this.nextNoteTime = ctx.currentTime + 0.3;
    this.unlocked = true;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }
  }

  public setEnabled(on: boolean): void {
    this.enabled = on;
    if (this.masterGain && this.ctx) {
      const t = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(t);
      this.masterGain.gain.setTargetAtTime(on ? 0.56 : 0.0, t, 0.08);
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public tickAmbient(filmTime: number): void {
    if (!this.ctx || !this.masterGain || !this.enabled || this.ctx.state !== "running") return;
    if (this.ctx.currentTime >= this.nextNoteTime && filmTime < 36.0) {
      const freq = PENTATONIC[MELODY_SEQ[this.noteIdx % MELODY_SEQ.length]];
      this.noteIdx++;
      this.playGuzhengNote(freq, this.noteIdx % 4 === 1 ? 0.14 : 0.085);
      // Warm fifth drone pad every 8 notes
      if (this.noteIdx % 8 === 1) {
        this.playWarmPad(146.83, 5.2, 0.05);
        this.playWarmPad(220.0, 5.0, 0.032);
      }
      this.nextNoteTime = this.ctx.currentTime + (this.noteIdx % 4 === 0 ? 2.6 : 1.75);
    }
    if (this.waterBedGain) {
      this.waterBedGain.gain.value = 0.052;
    }
  }

  private playGuzhengNote(freq: number, amp: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, t);
    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2.002, t);
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(freq * 5.2, t);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.4, t + 1.8);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    const g2 = this.ctx.createGain();
    g2.gain.value = 0.25;
    osc.connect(filter);
    osc2.connect(g2);
    g2.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc2.start(t);
    osc.stop(t + 2.9);
    osc2.stop(t + 2.9);
  }

  private playWarmPad(freq: number, dur: number, amp: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 1.4);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + dur + 0.1);
  }

  public playEvents(events: PhysicsEvent[]): void {
    if (!this.ctx || !this.masterGain || !this.enabled || this.ctx.state !== "running") return;
    for (const ev of events) {
      switch (ev.kind) {
        case "drop_splash":
          this.playDrop(ev.intensity);
          break;
        case "lever_trip":
          this.playWoodKnock(122, 76, 0.24 * ev.intensity, 0.18);
          break;
        case "lever_reset":
          this.playWoodKnock(220, 148, 0.18 * ev.intensity, 0.12);
          break;
        case "gear_tick":
          this.playGearTick(ev.intensity);
          break;
        case "lock_catch":
          this.playLockCatch(ev.intensity);
          break;
        case "bell_strike":
          this.playBronzeBell(ev.intensity);
          break;
        case "drum_strike":
          this.playDrum(ev.intensity);
          break;
      }
    }
  }

  private playDrop(intensity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    if (now - this.lastDropSfx < 0.16) return;
    this.lastDropSfx = now;

    const base = 560 + Math.random() * 280;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.65, now + 0.055);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.055 * intensity, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  private playWoodKnock(f0: number, f1: number, amp: number, dur: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private playGearTick(intensity: number): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 420 + Math.random() * 140;
    f.Q.value = 4.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.18 * intensity, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    src.connect(f);
    f.connect(g);
    g.connect(this.masterGain);
    src.start(t);
    src.stop(t + 0.09);
  }

  private playLockCatch(intensity: number): void {
    // Signature dead-beat 天锁 latch clack-thud (wood body + brass ring!)
    this.playWoodKnock(178, 92, 0.34 * (0.65 + intensity * 0.35), 0.14);
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1240, t);
    osc.frequency.exponentialRampToValueAtTime(860, t + 0.09);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.11 * (0.6 + intensity * 0.4), t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  private playBronzeBell(intensity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const f0 = 261.63; // C4-ish warm Song temple bell
    const partials: Array<[number, number, number]> = [
      [1.0, 0.24, 3.8],
      [1.004, 0.16, 3.6], // shimmer beating pair
      [2.0, 0.13, 2.7],
      [2.40, 0.09, 2.1],
      [3.01, 0.07, 1.5],
      [4.18, 0.04, 1.0],
    ];
    for (const [ratio, gainVal, decay] of partials) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f0 * ratio, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainVal * intensity, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + decay + 0.1);
    }
  }

  private playDrum(intensity: number): void {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(126, t);
    osc.frequency.exponentialRampToValueAtTime(60, t + 0.22);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.42 * intensity, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.6);

    if (this.noiseBuffer) {
      const n = this.ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const f = this.ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 340;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.18 * intensity, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      n.connect(f);
      f.connect(ng);
      ng.connect(this.masterGain);
      n.start(t);
      n.stop(t + 0.12);
    }
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
