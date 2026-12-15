import type { WeaponId } from '../types';
import { clamp } from '../math';

interface SpatialPos {
  x: number;
  z: number;
}

interface Bus {
  dest: AudioNode;
  mul: number;
}

type NoiseFilter = 'lowpass' | 'highpass' | 'bandpass';

/**
 * Fully procedural Web Audio sound engine. No audio assets are loaded.
 * All gunshots, footsteps, UI cues and C4 sounds are synthesized from noise bursts,
 * oscillators, filters and gain envelopes at runtime.
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private volume = 0.8;
  private muted = false;
  private enabled = true;
  private listenerX = 0;
  private listenerZ = 0;
  private listenerYaw = 0;
  private ambientSource: AudioBufferSourceNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientLfo: OscillatorNode | null = null;

  get ready(): boolean {
    return this.ctx !== null && this.master !== null;
  }

  /** Low-fx / automated test mode can disable the audio graph (headless browsers lack an audio device). */
  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stopAmbient();
    }
  }

  init(): void {
    if (!this.enabled) return;
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      const ACtor: typeof AudioContext =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!ACtor) return;
      const ctx = new ACtor();
      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 7;
      comp.attack.value = 0.003;
      comp.release.value = 0.24;
      master.connect(comp);
      comp.connect(ctx.destination);
      this.ctx = ctx;
      this.master = master;
      this.compressor = comp;

      // 2.2 seconds of noise shared by all synthesized layers
      const len = Math.floor(ctx.sampleRate * 2.2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
      if (ctx.state === 'suspended') void ctx.resume();
    } catch {
      this.ctx = null;
      this.master = null;
    }
  }

  setListener(x: number, z: number, yaw: number): void {
    this.listenerX = x;
    this.listenerZ = z;
    this.listenerYaw = yaw;
  }

  setVolume(v: number): void {
    this.volume = clamp(v, 0, 1);
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.025);
    }
  }

  private get now(): number {
    return this.ctx ? this.ctx.currentTime + 0.004 : 0;
  }

  private makeBus(local: boolean, pos?: SpatialPos, maxDist = 52, minGain = 0): Bus | null {
    if (!this.ctx || !this.master) return null;
    if (local || !pos) return { dest: this.master, mul: 1 };
    const dx = pos.x - this.listenerX;
    const dz = pos.z - this.listenerZ;
    const dist = Math.hypot(dx, dz);
    if (dist > maxDist && minGain <= 0) return null;
    let gain = Math.pow(1 - Math.min(1, dist / maxDist), 1.35);
    gain = Math.max(gain, minGain);
    if (gain <= 0.002) return null;
    const rx = Math.cos(this.listenerYaw);
    const rz = -Math.sin(this.listenerYaw);
    const pan = dist > 0.4 ? clamp(((dx * rx + dz * rz) / dist) * 0.82, -0.82, 0.82) : 0;
    let dest: AudioNode = this.master;
    if (typeof this.ctx.createStereoPanner === 'function') {
      const p = this.ctx.createStereoPanner();
      p.pan.value = pan;
      p.connect(this.master);
      dest = p;
    }
    return { dest, mul: gain };
  }

  private noiseLayer(
    dest: AudioNode,
    t: number,
    dur: number,
    gain: number,
    type: NoiseFilter,
    freqStart: number,
    freqEnd: number,
    q = 0.9,
    attack = 0.002,
  ): void {
    if (!this.ctx || !this.noiseBuffer || gain <= 0.0005) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filt = this.ctx.createBiquadFilter();
    filt.type = type;
    filt.Q.value = q;
    filt.frequency.setValueAtTime(Math.max(30, freqStart), t);
    filt.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t + dur);
    const g = this.ctx.createGain();
    const end = Math.max(0.0001, gain);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(end, t + Math.min(attack, dur * 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(dest);
    src.start(t, Math.random() * 1.2);
    src.stop(t + dur + 0.03);
  }

  private toneLayer(
    dest: AudioNode,
    t: number,
    dur: number,
    gain: number,
    type: OscillatorType,
    freqStart: number,
    freqEnd?: number,
    attack = 0.002,
  ): void {
    if (!this.ctx || gain <= 0.0005) return;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freqStart), t);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), t + Math.min(attack, dur * 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  private click(dest: AudioNode, t: number, gain: number, freq = 1600, type: OscillatorType = 'square'): void {
    this.toneLayer(dest, t, 0.02, gain, type, freq, freq * 0.55, 0.001);
    this.noiseLayer(dest, t, 0.025, gain * 0.7, 'bandpass', freq * 1.4, freq * 0.8, 1.3, 0.001);
  }

  // ---------------------------------------------------------------------------
  // Weapons
  // ---------------------------------------------------------------------------

  playGunshot(id: WeaponId, pos?: SpatialPos, local = false): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 60);
    if (!bus) return;
    const d = bus.dest;
    const m = bus.mul * (local ? 0.92 : 0.95);
    const t = this.now;
    switch (id) {
      case 'ak47':
        this.noiseLayer(d, t, 0.24, 0.85 * m, 'lowpass', 2200, 300, 0.9, 0.0015);
        this.noiseLayer(d, t, 0.12, 0.42 * m, 'bandpass', 1100, 280, 0.8, 0.001);
        this.toneLayer(d, t, 0.17, 0.72 * m, 'triangle', 155, 48, 0.002);
        this.click(d, t, 0.24 * m, 1050);
        this.noiseLayer(d, t + 0.015, 0.48, 0.14 * m, 'lowpass', 650, 180, 0.7, 0.03);
        break;
      case 'm4a4':
        this.noiseLayer(d, t, 0.115, 0.62 * m, 'bandpass', 2500, 820, 0.85, 0.001);
        this.noiseLayer(d, t, 0.055, 0.22 * m, 'highpass', 3200, 1700, 0.8, 0.001);
        this.toneLayer(d, t, 0.085, 0.38 * m, 'triangle', 225, 86, 0.002);
        this.click(d, t, 0.18 * m, 1700);
        this.noiseLayer(d, t + 0.01, 0.24, 0.075 * m, 'lowpass', 700, 220, 0.7, 0.02);
        break;
      case 'awp':
        this.noiseLayer(d, t, 0.5, 0.95 * m, 'lowpass', 3400, 150, 0.9, 0.0015);
        this.toneLayer(d, t, 0.46, 0.95 * m, 'triangle', 96, 28, 0.002);
        this.click(d, t, 0.3 * m, 1500);
        this.noiseLayer(d, t + 0.02, 0.95, 0.18 * m, 'lowpass', 950, 140, 0.6, 0.03);
        // canyon echo
        this.noiseLayer(d, t + 0.17, 0.65, 0.1 * m, 'lowpass', 600, 110, 0.6, 0.04);
        this.toneLayer(d, t + 0.02, 0.6, 0.4 * m, 'sine', 62, 26, 0.02);
        break;
      case 'glock':
        this.noiseLayer(d, t, 0.085, 0.48 * m, 'bandpass', 2000, 780, 0.9, 0.001);
        this.toneLayer(d, t, 0.065, 0.29 * m, 'triangle', 340, 128, 0.002);
        this.click(d, t, 0.17 * m, 1900);
        break;
      case 'usp':
        // Suppressed "thwip"
        this.noiseLayer(d, t, 0.07, 0.25 * m, 'bandpass', 1150, 420, 1.1, 0.002);
        this.noiseLayer(d, t, 0.03, 0.11 * m, 'highpass', 2600, 1800, 0.7, 0.001);
        this.toneLayer(d, t, 0.055, 0.24 * m, 'triangle', 175, 72, 0.002);
        this.click(d, t, 0.08 * m, 1300);
        break;
      case 'deagle':
        this.noiseLayer(d, t, 0.19, 0.8 * m, 'bandpass', 2300, 430, 0.85, 0.001);
        this.toneLayer(d, t, 0.15, 0.66 * m, 'triangle', 192, 50, 0.002);
        this.click(d, t, 0.24 * m, 1250);
        this.noiseLayer(d, t + 0.01, 0.32, 0.12 * m, 'lowpass', 800, 180, 0.7, 0.02);
        break;
      case 'knife':
        break;
    }
  }

  playKnifeSwing(heavy: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.noiseLayer(this.master, t, heavy ? 0.24 : 0.17, heavy ? 0.28 : 0.2, 'bandpass', heavy ? 520 : 850, heavy ? 2600 : 3200, 1.4, 0.03);
    this.toneLayer(this.master, t + 0.02, 0.08, 0.05, 'sine', heavy ? 380 : 520, 220, 0.02);
  }

  playKnifeHit(heavy: boolean, pos?: SpatialPos, local = true): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos);
    if (!bus) return;
    const t = this.now;
    this.noiseLayer(bus.dest, t, 0.09, (heavy ? 0.45 : 0.32) * bus.mul, 'lowpass', 750, 190, 0.8, 0.001);
    this.toneLayer(bus.dest, t, 0.1, (heavy ? 0.5 : 0.36) * bus.mul, 'triangle', 150, 54, 0.002);
  }

  playDryFire(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.click(this.master, t, 0.16, 950);
    this.toneLayer(this.master, t, 0.03, 0.09, 'square', 220, 160, 0.001);
  }

  playReload(id: WeaponId, duration: number): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t0 = this.now;
    const d = this.master;
    const heavy = id === 'awp' ? 0.8 : id === 'ak47' ? 1.0 : 0.85;
    const pitch = id === 'glock' || id === 'usp' || id === 'deagle' ? 1.25 : 1.0;
    // 1) magazine release
    this.click(d, t0 + duration * 0.05, 0.2, 1150 * pitch);
    this.noiseLayer(d, t0 + duration * 0.09, 0.11, 0.12, 'bandpass', 1600, 650, 1.0, 0.01);
    // 2) draw new mag
    this.noiseLayer(d, t0 + duration * 0.3, 0.16, 0.1, 'bandpass', 900, 1500, 0.9, 0.03);
    // 3) mag inserted — solid clack
    this.click(d, t0 + duration * 0.58, 0.3 * heavy, 820 * pitch);
    this.toneLayer(d, t0 + duration * 0.58, 0.07, 0.26 * heavy, 'triangle', 190, 85, 0.002);
    // 4) bolt / slide rack
    this.click(d, t0 + duration * 0.82, 0.26, 1500 * pitch);
    this.noiseLayer(d, t0 + duration * 0.84, 0.08, 0.16, 'bandpass', 2800, 1300, 1.4, 0.004);
    this.click(d, t0 + duration * 0.9, 0.2, 1100 * pitch);
  }

  playEquip(withSound = true): void {
    if (!this.ctx || !this.master || this.muted || !withSound) return;
    const t = this.now;
    this.noiseLayer(this.master, t, 0.13, 0.11, 'bandpass', 850, 1600, 0.9, 0.02);
    this.click(this.master, t + 0.09, 0.14, 1300);
  }

  playFootstep(pos: SpatialPos | undefined, local: boolean, walk: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 26);
    if (!bus) return;
    const t = this.now;
    const gain = (local ? (walk ? 0.1 : 0.23) : walk ? 0.11 : 0.25) * bus.mul * (local ? 1 : 1.45);
    const pitch = 0.9 + Math.random() * 0.22;
    this.noiseLayer(bus.dest, t, 0.085, gain, 'bandpass', 560 * pitch, 260 * pitch, 0.9, 0.003);
    this.noiseLayer(bus.dest, t + 0.012, 0.045, gain * 0.35, 'highpass', 1800, 1100, 0.7, 0.002);
    this.toneLayer(bus.dest, t, 0.06, gain * 0.9, 'sine', 105 * pitch, 58, 0.003);
  }

  playScope(on: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.click(this.master, t, 0.13, 1350, 'triangle');
    if (on) {
      this.toneLayer(this.master, t, 0.08, 0.08, 'sine', 720, 440, 0.004);
      this.noiseLayer(this.master, t + 0.01, 0.06, 0.05, 'bandpass', 2400, 1600, 2.0, 0.01);
    } else {
      this.toneLayer(this.master, t, 0.07, 0.075, 'sine', 440, 700, 0.004);
    }
  }

  // ---------------------------------------------------------------------------
  // Hit feedback / UI
  // ---------------------------------------------------------------------------

  playHitMarker(kind: 'hit' | 'head' | 'kill'): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    if (kind === 'hit') {
      this.toneLayer(this.master, t, 0.045, 0.16, 'triangle', 1150, 920, 0.002);
      this.noiseLayer(this.master, t, 0.04, 0.09, 'bandpass', 750, 350, 1.0, 0.002);
    } else if (kind === 'head') {
      this.toneLayer(this.master, t, 0.05, 0.2, 'triangle', 1500, 1280, 0.002);
      this.toneLayer(this.master, t, 0.03, 0.08, 'square', 2350, 2100, 0.002);
      this.noiseLayer(this.master, t, 0.05, 0.1, 'bandpass', 700, 300, 1.0, 0.002);
    } else {
      this.playKillNotification();
    }
  }

  playKillNotification(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.toneLayer(this.master, t, 0.11, 0.17, 'triangle', 880, 880, 0.004);
    this.toneLayer(this.master, t + 0.075, 0.16, 0.19, 'triangle', 1320, 1320, 0.004);
    this.toneLayer(this.master, t + 0.155, 0.2, 0.1, 'sine', 1760, 1760, 0.004);
  }

  playHurt(amount: number): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    const k = clamp(amount, 0.2, 1);
    this.noiseLayer(this.master, t, 0.16, 0.34 * k, 'lowpass', 780, 190, 0.8, 0.002);
    this.toneLayer(this.master, t, 0.15, 0.36 * k, 'sine', 135, 52, 0.002);
  }

  playImpact(pos?: SpatialPos, local = false, flesh = false): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 24);
    if (!bus) return;
    const t = this.now;
    if (flesh) {
      this.noiseLayer(bus.dest, t, 0.06, 0.24 * bus.mul, 'bandpass', 720, 260, 1.0, 0.002);
      this.toneLayer(bus.dest, t, 0.05, 0.16 * bus.mul, 'triangle', 170, 80, 0.002);
    } else {
      this.noiseLayer(bus.dest, t, 0.065, 0.14 * bus.mul, 'bandpass', 1600, 500, 1.1, 0.002);
    }
  }

  // ---------------------------------------------------------------------------
  // C4
  // ---------------------------------------------------------------------------

  playC4Pickup(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.click(this.master, t, 0.14, 950);
    this.toneLayer(this.master, t + 0.04, 0.08, 0.1, 'triangle', 700, 980, 0.003);
  }

  playC4PlantTick(pos: SpatialPos | undefined, local: boolean, progress = 0): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 38);
    if (!bus) return;
    const t = this.now;
    this.toneLayer(bus.dest, t, 0.06, 0.11 * bus.mul, 'square', 1050 + progress * 380, 1050 + progress * 380, 0.002);
  }

  playC4Planted(pos: SpatialPos | undefined, local: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 55);
    if (!bus) return;
    const t = this.now;
    this.toneLayer(bus.dest, t, 0.09, 0.17 * bus.mul, 'square', 1250, 1250, 0.002);
    this.toneLayer(bus.dest, t + 0.12, 0.09, 0.17 * bus.mul, 'square', 1650, 1650, 0.002);
    this.noiseLayer(bus.dest, t, 0.2, 0.13 * bus.mul, 'bandpass', 900, 400, 0.9, 0.004);
  }

  playC4Beep(pos: SpatialPos | undefined, local: boolean, urgent = false): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 44);
    if (!bus) return;
    const t = this.now;
    const freq = urgent ? 2450 : 1900;
    this.toneLayer(bus.dest, t, urgent ? 0.075 : 0.085, 0.2 * bus.mul, 'sine', freq, freq, 0.002);
    this.toneLayer(bus.dest, t, 0.035, 0.06 * bus.mul, 'square', freq * 0.5, freq * 0.5, 0.002);
  }

  playC4DefuseTick(pos: SpatialPos | undefined, local: boolean, progress = 0): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 38);
    if (!bus) return;
    const t = this.now;
    this.click(bus.dest, t, 0.1 * bus.mul, 1700 + progress * 900, 'triangle');
    this.noiseLayer(bus.dest, t, 0.05, 0.07 * bus.mul, 'bandpass', 3000, 1700, 1.4, 0.004);
  }

  playC4Defused(pos: SpatialPos | undefined, local: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 55, 0.3);
    if (!bus) return;
    const t = this.now;
    this.toneLayer(bus.dest, t, 0.12, 0.16 * bus.mul, 'triangle', 660, 660, 0.004);
    this.toneLayer(bus.dest, t + 0.11, 0.12, 0.16 * bus.mul, 'triangle', 880, 880, 0.004);
    this.toneLayer(bus.dest, t + 0.22, 0.24, 0.2 * bus.mul, 'triangle', 1320, 1320, 0.004);
    this.noiseLayer(bus.dest, t, 0.3, 0.1 * bus.mul, 'bandpass', 1400, 500, 0.8, 0.01);
  }

  playC4Explosion(pos: SpatialPos | undefined, local: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const bus = this.makeBus(local, pos, 130, 0.42);
    if (!bus) return;
    const d = bus.dest;
    const m = Math.max(0.55, bus.mul);
    const t = this.now;
    this.toneLayer(d, t, 1.15, 1.15 * m, 'sine', 92, 24, 0.004);
    this.toneLayer(d, t, 0.55, 0.72 * m, 'triangle', 150, 38, 0.003);
    this.noiseLayer(d, t, 0.2, 1.0 * m, 'highpass', 3800, 1200, 0.7, 0.0015);
    this.noiseLayer(d, t, 1.35, 0.95 * m, 'lowpass', 2400, 70, 0.8, 0.003);
    this.noiseLayer(d, t + 0.04, 1.7, 0.35 * m, 'lowpass', 900, 90, 0.7, 0.03);
    this.noiseLayer(d, t + 0.22, 1.2, 0.18 * m, 'bandpass', 500, 140, 0.8, 0.05);
    this.click(d, t, 0.35 * m, 1100);
  }

  // ---------------------------------------------------------------------------
  // Match flow / ambient
  // ---------------------------------------------------------------------------

  playRoundStart(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.toneLayer(this.master, t, 0.14, 0.12, 'triangle', 620, 620, 0.005);
    this.toneLayer(this.master, t + 0.13, 0.24, 0.14, 'triangle', 930, 930, 0.005);
  }

  playRoundEnd(win: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const dest = this.master;
    const t = this.now;
    const notes = win ? [523.25, 659.25, 783.99, 1046.5] : [392.0, 349.23, 293.66, 220.0];
    notes.forEach((f, i) => {
      this.toneLayer(dest, t + i * 0.13, 0.3, 0.13, win ? 'triangle' : 'sine', f, f, 0.012);
      this.toneLayer(dest, t + i * 0.13, 0.18, 0.05, 'sine', f * 2, f * 2, 0.01);
    });
  }

  playFreezeBeep(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.now;
    this.toneLayer(this.master, t, 0.08, 0.09, 'sine', 880, 880, 0.004);
  }

  startAmbient(): void {
    if (!this.ctx || !this.master || !this.noiseBuffer || this.ambientSource) return;
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const filt = this.ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.value = 340;
      filt.Q.value = 0.4;
      const g = this.ctx.createGain();
      g.gain.value = 0.035;
      const lfo = this.ctx.createOscillator();
      lfo.frequency.value = 0.13;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 0.016;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      src.connect(filt);
      filt.connect(g);
      g.connect(this.master);
      src.start();
      lfo.start();
      this.ambientSource = src;
      this.ambientGain = g;
      this.ambientLfo = lfo;
    } catch {
      // ignore ambient failures
    }
  }

  stopAmbient(): void {
    if (this.ambientSource) {
      try {
        this.ambientSource.stop();
      } catch {
        // ignore
      }
      this.ambientSource = null;
      this.ambientGain = null;
    }
    if (this.ambientLfo) {
      try {
        this.ambientLfo.stop();
      } catch {
        // ignore
      }
      this.ambientLfo = null;
    }
  }
}
