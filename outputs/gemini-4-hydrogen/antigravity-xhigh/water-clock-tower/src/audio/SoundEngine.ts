import { PhysicsEvents } from "../physics/ClockTowerPhysics";

const PENTATONIC = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];
const MELODY_PATTERN = [0, 2, 3, 5, 4, 3, 2, 1, 0, 3, 5, 6, 5, 4, 3, 2, 4, 5, 7, 6, 5, 3, 4, 2];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private waterGain: GainNode | null = null;
  private muted = false;
  private started = false;
  private nextNoteIndex = 0;
  private nextNoteSimTime = 0.25;

  public async tryStart(): Promise<boolean> {
    if (typeof window === "undefined") return false;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -14;
      this.compressor.knee.value = 12;
      this.compressor.ratio.value = 8;
      this.compressor.attack.value = 0.004;
      this.compressor.release.value = 0.16;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.42;

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.setupWaterBed();
      this.started = true;
    }

    if (this.ctx.state === "suspended") {
      try {
        await this.ctx.resume();
      } catch {
        return false;
      }
    }
    return this.ctx.state === "running";
  }

  public isRunning(): boolean {
    return !!this.ctx && this.ctx.state === "running";
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.42, this.ctx.currentTime, 0.03);
    }
    if (!this.muted) {
      void this.tryStart();
    }
    return this.muted;
  }

  public setPaused(paused: boolean): void {
    if (!this.waterGain || !this.ctx) return;
    this.waterGain.gain.setTargetAtTime(paused ? 0.0 : 0.055, this.ctx.currentTime, 0.08);
  }

  public resetMusic(): void {
    this.nextNoteIndex = 0;
    this.nextNoteSimTime = 0.25;
  }

  private setupWaterBed(): void {
    if (!this.ctx || !this.compressor) return;
    const len = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 3.0;
    }
    // Crossfade tail for seamless loop
    for (let i = 0; i < 400; i++) {
      const k = i / 400;
      data[i] = data[i] * k + data[len - 400 + i] * (1 - k);
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 720;
    band.Q.value = 0.9;

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1700;

    this.waterGain = this.ctx.createGain();
    this.waterGain.gain.value = 0.055;

    src.connect(band);
    band.connect(lp);
    lp.connect(this.waterGain);
    this.waterGain.connect(this.compressor);
    src.start();
  }

  public update(simTime: number, events: PhysicsEvents, paused: boolean): void {
    if (!this.started || !this.ctx || this.ctx.state !== "running" || this.muted || paused) return;

    // Gentle Song-style pentatonic guzheng/chime score synced to film progression
    if (simTime >= this.nextNoteSimTime) {
      const noteIdx = MELODY_PATTERN[this.nextNoteIndex % MELODY_PATTERN.length];
      const freq = PENTATONIC[noteIdx];
      this.playPluckedString(freq, 0.055);
      // Occasional soft octave/fifth harmony
      if (this.nextNoteIndex % 4 === 0) {
        this.playPluckedString(PENTATONIC[Math.max(0, noteIdx - 2)] * 0.5, 0.038);
      }
      this.nextNoteIndex++;
      this.nextNoteSimTime = simTime + (this.nextNoteIndex % 3 === 0 ? 1.35 : 0.95);
    }

    // Physics-driven SFX
    if (events.waterBucketSplashes > 0) {
      this.playWaterPlink(0.035);
    }
    if (events.waterBasinSplashes.length > 0) {
      this.playWaterPlink(0.028, 420);
    }
    if (events.latchClicks > 0) {
      this.playWoodClack(0.11);
    } else if (events.pawlClicks > 0) {
      this.playWoodClack(0.06, 360);
    }
    if (events.bellStrikes > 0) {
      this.playBronzeBell();
    }
    if (events.drumStrikes > 0) {
      this.playDrumBeat();
    }
  }

  private playPluckedString(freq: number, level: number): void {
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(freq * 4.5, now);
    lp.frequency.exponentialRampToValueAtTime(freq * 1.4, now + 1.2);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(level, now + 0.015);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 1.75);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(level * 0.25, now + 0.01);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    osc1.connect(lp);
    lp.connect(g1);
    g1.connect(this.compressor);

    osc2.connect(g2);
    g2.connect(this.compressor);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.8);
    osc2.stop(now + 0.8);
  }

  private playWaterPlink(level: number, baseFreq = 560): void {
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const f0 = baseFreq + Math.random() * 180;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f0, now);
    osc.frequency.exponentialRampToValueAtTime(f0 * 1.65, now + 0.055);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  private playWoodClack(level: number, pitch = 280): void {
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.48, now + 0.045);

    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 620;
    bp.Q.value = 2.4;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(level, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(bp);
    bp.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  private playBronzeBell(): void {
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;
    const base = 329.63; // E4 Song bronze bell tone
    const partials: Array<[number, number, number]> = [
      [1.0, 0.14, 2.5],
      [2.0, 0.075, 1.8],
      [2.756, 0.045, 1.2],
      [3.88, 0.025, 0.75],
      [5.404, 0.015, 0.4],
    ];

    for (const [ratio, amp, dur] of partials) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(base * ratio, now);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(amp, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(g);
      g.connect(this.compressor);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    }
  }

  private playDrumBeat(): void {
    if (!this.ctx || !this.compressor) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(56, now + 0.18);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    osc.connect(g);
    g.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.36);
  }
}
