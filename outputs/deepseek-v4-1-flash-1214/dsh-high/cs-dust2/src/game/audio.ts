import type { WeaponId } from './types';

// ---------------------------------------------------------------------------
// Procedural Web Audio synthesiser — zero audio assets.
// ---------------------------------------------------------------------------
type AudioCtxCtor = typeof AudioContext;

interface BurstOpts {
  duration: number;
  gain: number;
  filter?: BiquadFilterType;
  freq?: number;
  freqEnd?: number;
  q?: number;
  attack?: number;
  pan?: number;
  when?: number;
  playbackRate?: number;
}

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private volume = 0.55;

  /** Must be called from a user gesture. Safe to call repeatedly. */
  async init(): Promise<void> {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        try { await this.ctx.resume(); } catch { /* ignore */ }
      }
      return;
    }
    try {
      const Ctor: AudioCtxCtor | undefined =
        window.AudioContext || (window as unknown as { webkitAudioContext?: AudioCtxCtor }).webkitAudioContext;
      if (!Ctor) return;
      const ctx = new Ctor();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 7;
      comp.attack.value = 0.003;
      comp.release.value = 0.18;
      master.connect(comp);
      comp.connect(ctx.destination);
      this.master = master;

      // 2s of white noise shared by all noise-based effects
      const len = Math.floor(ctx.sampleRate * 2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
      // near-silent keep-alive so context unlocks on some browsers
      const keep = ctx.createGain();
      keep.gain.value = 0.0001;
      keep.connect(master);
      const osc = ctx.createOscillator();
      osc.frequency.value = 30;
      osc.connect(keep);
      osc.start();
    } catch (err) {
      console.warn('[audio] init failed', err);
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  destroy(): void {
    try { this.ctx?.close(); } catch { /* ignore */ }
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
  }

  private target(pan: number): AudioNode {
    const ctx = this.ctx!;
    if (!pan) return this.master!;
    try {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      p.connect(this.master!);
      return p;
    } catch {
      return this.master!;
    }
  }

  private tone(opts: {
    freq: number; endFreq?: number; type?: OscillatorType; duration: number; gain: number;
    when?: number; pan?: number; attack?: number; detune?: number;
  }): void {
    if (!this.ctx || !this.master || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + (opts.when ?? 0);
    const osc = ctx.createOscillator();
    osc.type = opts.type ?? 'sine';
    osc.frequency.setValueAtTime(Math.max(10, opts.freq), t0);
    if (opts.endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(10, opts.endFreq), t0 + opts.duration);
    }
    if (opts.detune) osc.detune.value = opts.detune;
    const g = ctx.createGain();
    const attack = opts.attack ?? 0.004;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(opts.gain, t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.duration);
    osc.connect(g);
    g.connect(this.target(opts.pan ?? 0));
    osc.start(t0);
    osc.stop(t0 + opts.duration + 0.03);
  }

  private burst(opts: BurstOpts): void {
    if (!this.ctx || !this.master || !this.noiseBuffer || this.muted) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + (opts.when ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    if (opts.playbackRate) src.playbackRate.value = opts.playbackRate;
    // random start offset keeps repeated sounds from phasing identically
    const offset = Math.random() * 1.5;
    let node: AudioNode = src;
    if (opts.filter) {
      const f = ctx.createBiquadFilter();
      f.type = opts.filter;
      f.frequency.setValueAtTime(Math.max(20, opts.freq ?? 1000), t0);
      if (opts.freqEnd !== undefined) {
        f.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), t0 + opts.duration);
      }
      f.Q.value = opts.q ?? 0.8;
      node.connect(f);
      node = f;
    }
    const g = ctx.createGain();
    const attack = opts.attack ?? 0.002;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, opts.gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.duration);
    node.connect(g);
    g.connect(this.target(opts.pan ?? 0));
    src.start(t0, offset);
    src.stop(t0 + opts.duration + 0.04);
  }

  // -------------------------------------------------------------------------
  // Weapons
  // -------------------------------------------------------------------------
  gunshot(id: WeaponId, volume = 1, pan = 0, delay = 0): void {
    if (!this.ctx || this.muted) return;
    const v = Math.max(0.05, Math.min(1.5, volume));
    const w = delay;
    switch (id) {
      case 'ak47':
        this.tone({ freq: 138, endFreq: 46, type: 'sine', duration: 0.19, gain: 0.85 * v, when: w, pan });
        this.burst({ duration: 0.13, gain: 0.78 * v, filter: 'bandpass', freq: 1500, freqEnd: 380, q: 0.7, when: w, pan });
        this.burst({ duration: 0.045, gain: 0.34 * v, filter: 'highpass', freq: 2800, when: w, pan });
        this.burst({ duration: 0.34, gain: 0.14 * v, filter: 'lowpass', freq: 700, freqEnd: 180, when: w + 0.025, pan });
        break;
      case 'm4a4':
        this.tone({ freq: 180, endFreq: 74, type: 'triangle', duration: 0.085, gain: 0.46 * v, when: w, pan });
        this.burst({ duration: 0.085, gain: 0.62 * v, filter: 'bandpass', freq: 2200, freqEnd: 780, q: 0.9, when: w, pan });
        this.burst({ duration: 0.03, gain: 0.3 * v, filter: 'highpass', freq: 3200, when: w, pan });
        this.burst({ duration: 0.2, gain: 0.11 * v, filter: 'lowpass', freq: 900, freqEnd: 260, when: w + 0.02, pan });
        break;
      case 'awp':
        this.tone({ freq: 104, endFreq: 28, type: 'sine', duration: 0.5, gain: 1.15 * v, when: w, pan });
        this.burst({ duration: 0.5, gain: 0.95 * v, filter: 'lowpass', freq: 2600, freqEnd: 150, q: 0.5, when: w, pan });
        this.burst({ duration: 0.05, gain: 0.45 * v, filter: 'highpass', freq: 3000, when: w, pan });
        this.burst({ duration: 0.75, gain: 0.22 * v, filter: 'lowpass', freq: 600, freqEnd: 90, when: w + 0.07, pan });
        this.tone({ freq: 72, endFreq: 32, type: 'sine', duration: 0.7, gain: 0.36 * v, when: w + 0.11, pan });
        break;
      case 'glock':
        this.tone({ freq: 230, endFreq: 105, type: 'square', duration: 0.06, gain: 0.2 * v, when: w, pan });
        this.burst({ duration: 0.07, gain: 0.5 * v, filter: 'bandpass', freq: 1900, freqEnd: 680, q: 0.8, when: w, pan });
        this.burst({ duration: 0.03, gain: 0.22 * v, filter: 'highpass', freq: 3000, when: w, pan });
        this.burst({ duration: 0.18, gain: 0.1 * v, filter: 'lowpass', freq: 1000, freqEnd: 300, when: w + 0.015, pan });
        break;
      case 'usp':
        this.tone({ freq: 160, endFreq: 72, type: 'sine', duration: 0.07, gain: 0.3 * v, when: w, pan });
        this.burst({ duration: 0.06, gain: 0.42 * v, filter: 'bandpass', freq: 1100, freqEnd: 380, q: 1.2, when: w, pan });
        this.burst({ duration: 0.025, gain: 0.16 * v, filter: 'highpass', freq: 2600, when: w, pan });
        this.burst({ duration: 0.16, gain: 0.08 * v, filter: 'lowpass', freq: 700, freqEnd: 250, when: w + 0.015, pan });
        break;
      case 'deagle':
        this.tone({ freq: 132, endFreq: 42, type: 'sine', duration: 0.24, gain: 0.82 * v, when: w, pan });
        this.burst({ duration: 0.16, gain: 0.74 * v, filter: 'bandpass', freq: 1300, freqEnd: 250, q: 0.6, when: w, pan });
        this.burst({ duration: 0.038, gain: 0.38 * v, filter: 'highpass', freq: 3000, when: w, pan });
        this.burst({ duration: 0.4, gain: 0.18 * v, filter: 'lowpass', freq: 620, freqEnd: 140, when: w + 0.03, pan });
        break;
      case 'knife':
        this.knifeSwing(volume, pan, delay);
        break;
    }
  }

  knifeSwing(volume = 1, pan = 0, delay = 0): void {
    this.burst({ duration: 0.18, gain: 0.2 * volume, filter: 'bandpass', freq: 700, freqEnd: 2600, q: 1.4, when: delay, pan, attack: 0.03 });
    this.tone({ freq: 900, endFreq: 1500, type: 'sine', duration: 0.1, gain: 0.04 * volume, when: delay + 0.01, pan });
  }

  dryFire(): void {
    this.burst({ duration: 0.03, gain: 0.16, filter: 'highpass', freq: 2200 });
    this.tone({ freq: 170, endFreq: 90, type: 'square', duration: 0.035, gain: 0.12 });
  }

  reload(id: WeaponId): void {
    if (!this.ctx || this.muted) return;
    const t = id === 'awp' ? 3.4 : id === 'ak47' ? 2.4 : id === 'm4a4' ? 2.2 : id === 'deagle' ? 2.15 : 1.75;
    // magazine release
    this.burst({ duration: 0.035, gain: 0.2, filter: 'bandpass', freq: 2600, q: 2, when: 0.05 });
    this.tone({ freq: 420, endFreq: 180, type: 'square', duration: 0.04, gain: 0.1, when: 0.06 });
    // magazine slide out
    this.burst({ duration: 0.16, gain: 0.14, filter: 'bandpass', freq: 1200, freqEnd: 500, q: 1.2, when: 0.18 });
    // fresh magazine in
    this.tone({ freq: 220, endFreq: 120, type: 'triangle', duration: 0.06, gain: 0.2, when: t * 0.62 });
    this.burst({ duration: 0.05, gain: 0.3, filter: 'bandpass', freq: 1900, q: 2, when: t * 0.62 });
    // bolt / slide
    this.burst({ duration: 0.06, gain: 0.26, filter: 'bandpass', freq: 2800, q: 2.5, when: t * 0.82 });
    this.tone({ freq: 300, endFreq: 160, type: 'square', duration: 0.05, gain: 0.12, when: t * 0.82 });
    // final lock
    this.burst({ duration: 0.05, gain: 0.3, filter: 'bandpass', freq: 2300, q: 3, when: t * 0.94 });
    this.tone({ freq: 190, endFreq: 110, type: 'triangle', duration: 0.06, gain: 0.17, when: t * 0.94 });
  }

  reloadDone(): void {
    this.tone({ freq: 900, endFreq: 1300, type: 'square', duration: 0.045, gain: 0.07 });
  }

  weaponSwitch(): void {
    this.burst({ duration: 0.09, gain: 0.14, filter: 'bandpass', freq: 800, freqEnd: 1500, q: 1.2, attack: 0.02 });
    this.tone({ freq: 250, endFreq: 160, type: 'triangle', duration: 0.05, gain: 0.1, when: 0.08 });
  }

  reloadEmpty(): void {
    this.burst({ duration: 0.04, gain: 0.16, filter: 'highpass', freq: 1800 });
  }

  // -------------------------------------------------------------------------
  // Movement / feedback
  // -------------------------------------------------------------------------
  footstep(volume = 0.4, pan = 0, variant = 0): void {
    const f = 480 + variant * 90;
    this.burst({ duration: 0.085, gain: 0.24 * volume, filter: 'bandpass', freq: f, freqEnd: f * 0.5, q: 0.9, pan, attack: 0.004 });
    this.tone({ freq: 82 + variant * 8, endFreq: 50, type: 'sine', duration: 0.06, gain: 0.14 * volume, pan });
  }

  land(): void {
    this.burst({ duration: 0.1, gain: 0.2, filter: 'lowpass', freq: 480, freqEnd: 160 });
    this.tone({ freq: 75, endFreq: 45, type: 'sine', duration: 0.09, gain: 0.2 });
  }

  jump(): void {
    this.burst({ duration: 0.06, gain: 0.09, filter: 'bandpass', freq: 600, q: 0.8 });
  }

  scope(zoomIn: boolean): void {
    if (zoomIn) {
      this.tone({ freq: 760, endFreq: 1250, type: 'sine', duration: 0.07, gain: 0.13 });
      this.burst({ duration: 0.14, gain: 0.09, filter: 'bandpass', freq: 1400, freqEnd: 3200, q: 1.5, attack: 0.02 });
      this.burst({ duration: 0.03, gain: 0.15, filter: 'bandpass', freq: 2400, q: 3, when: 0.03 });
    } else {
      this.tone({ freq: 1100, endFreq: 620, type: 'sine', duration: 0.07, gain: 0.11 });
      this.burst({ duration: 0.12, gain: 0.07, filter: 'bandpass', freq: 2600, freqEnd: 1100, q: 1.3, attack: 0.015 });
    }
  }

  hit(headshot: boolean): void {
    if (headshot) {
      this.tone({ freq: 1650, endFreq: 1280, type: 'triangle', duration: 0.055, gain: 0.24 });
      this.tone({ freq: 2460, endFreq: 2050, type: 'sine', duration: 0.07, gain: 0.16 });
    } else {
      this.tone({ freq: 720, endFreq: 540, type: 'triangle', duration: 0.04, gain: 0.2 });
    }
    this.burst({ duration: 0.025, gain: 0.18, filter: 'bandpass', freq: 3200, q: 2.5 });
  }

  killConfirm(): void {
    this.tone({ freq: 740, endFreq: 740, type: 'triangle', duration: 0.09, gain: 0.2, when: 0.01 });
    this.tone({ freq: 1110, endFreq: 1110, type: 'triangle', duration: 0.14, gain: 0.18, when: 0.075 });
    this.tone({ freq: 1480, endFreq: 1480, type: 'sine', duration: 0.18, gain: 0.1, when: 0.13 });
    this.burst({ duration: 0.035, gain: 0.12, filter: 'highpass', freq: 3600, when: 0.01 });
  }

  // -------------------------------------------------------------------------
  // C4
  // -------------------------------------------------------------------------
  c4Beep(urgent = false): void {
    const f = urgent ? 1880 : 1540;
    this.tone({ freq: f, endFreq: f, type: 'square', duration: urgent ? 0.075 : 0.06, gain: urgent ? 0.2 : 0.14 });
    this.tone({ freq: f * 2, type: 'sine', duration: 0.05, gain: 0.05 });
  }

  c4PlantLoop(progress = 0): void {
    const f = 760 + progress * 420;
    this.tone({ freq: f, endFreq: f * 1.12, type: 'square', duration: 0.055, gain: 0.1 });
    this.burst({ duration: 0.025, gain: 0.12, filter: 'highpass', freq: 2400, when: 0.01 });
  }

  c4Planted(): void {
    // iconic arming sequence
    [0, 0.14, 0.28, 0.42, 0.56, 0.7].forEach((t, i) => {
      const f = i < 3 ? 1320 : 1760;
      this.tone({ freq: f, type: 'square', duration: 0.09, gain: 0.16, when: t });
    });
    this.tone({ freq: 420, endFreq: 140, type: 'triangle', duration: 0.25, gain: 0.25, when: 0.85 });
    this.burst({ duration: 0.22, gain: 0.2, filter: 'lowpass', freq: 900, freqEnd: 200, when: 0.85 });
  }

  c4DefuseLoop(progress = 0): void {
    const f = 1050 + progress * 600;
    this.tone({ freq: f, endFreq: f * 0.92, type: 'sine', duration: 0.045, gain: 0.12 });
    this.burst({ duration: 0.03, gain: 0.11, filter: 'bandpass', freq: 2600, q: 2 });
  }

  c4Defused(): void {
    [0, 0.1, 0.2, 0.34].forEach((t, i) => {
      this.tone({ freq: 880 + i * 180, type: 'triangle', duration: 0.15, gain: 0.18, when: t });
    });
    this.tone({ freq: 520, endFreq: 1040, type: 'sine', duration: 0.45, gain: 0.13, when: 0.36 });
  }

  explosion(): void {
    if (!this.ctx || this.muted) return;
    this.tone({ freq: 92, endFreq: 22, type: 'sine', duration: 1.7, gain: 1.25, attack: 0.008 });
    this.burst({ duration: 1.9, gain: 1.15, filter: 'lowpass', freq: 2400, freqEnd: 55, q: 0.4, attack: 0.005 });
    this.burst({ duration: 0.12, gain: 0.6, filter: 'highpass', freq: 1600 });
    this.burst({ duration: 2.0, gain: 0.28, filter: 'lowpass', freq: 360, freqEnd: 70, when: 0.18 });
    this.tone({ freq: 58, endFreq: 26, type: 'sine', duration: 1.9, gain: 0.65, when: 0.25 });
  }

  // -------------------------------------------------------------------------
  // Round / UI stingers
  // -------------------------------------------------------------------------
  roundStart(): void {
    this.tone({ freq: 520, type: 'triangle', duration: 0.11, gain: 0.13, when: 0.02 });
    this.tone({ freq: 780, type: 'triangle', duration: 0.15, gain: 0.13, when: 0.13 });
    this.burst({ duration: 0.3, gain: 0.07, filter: 'bandpass', freq: 900, freqEnd: 1800, q: 0.8, when: 0.02, attack: 0.08 });
  }

  roundEnd(win: boolean): void {
    const notes = win ? [523, 659, 784, 1046] : [392, 330, 262, 196];
    notes.forEach((f, i) => {
      this.tone({ freq: f, type: 'triangle', duration: 0.36, gain: 0.18, when: i * 0.14 });
      this.tone({ freq: f / 2, type: 'sine', duration: 0.4, gain: 0.1, when: i * 0.14 });
    });
  }

  buyOpen(): void {
    this.tone({ freq: 620, endFreq: 880, type: 'triangle', duration: 0.08, gain: 0.09 });
  }

  choose(): void {
    this.tone({ freq: 880, endFreq: 1100, type: 'triangle', duration: 0.06, gain: 0.1 });
    this.burst({ duration: 0.025, gain: 0.08, filter: 'highpass', freq: 2600 });
  }
}
