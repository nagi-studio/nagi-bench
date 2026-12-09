import type { WeaponId } from '../types';

/** World position, or null for the listener's own (non-spatial) sounds. */
export type Pos = { x: number; y: number; z: number } | null;

type Filter = 'lowpass' | 'highpass' | 'bandpass';

interface GunSound {
  /** Main noise burst: filter, [start Hz, end Hz, seconds, gain], Q. */
  bodyType: Filter;
  body: [number, number, number, number];
  bodyQ: number;
  /** Sharp transient on top: [Hz, seconds, gain]. */
  crackType: Filter;
  crack: [number, number, number] | null;
  /** Low sine thump: [start Hz, end Hz, seconds, gain]. */
  thump: [number, number, number, number];
  /** Distant rumble / room tail: [Hz, seconds, gain]. */
  tail: [number, number, number];
  /** How long the voice stays alive. */
  life: number;
}

/**
 * Every gun is a different recipe, so an AK barks, an M4 cracks, the AWP booms and the
 * suppressed USP only hisses.
 */
const GUNS: Record<WeaponId, GunSound> = {
  ak47: {
    bodyType: 'lowpass',
    body: [2400, 500, 0.2, 0.95],
    bodyQ: 0.7,
    crackType: 'bandpass',
    crack: [1100, 0.1, 0.5],
    thump: [150, 45, 0.15, 0.9],
    tail: [480, 0.55, 0.2],
    life: 0.7,
  },
  m4a4: {
    bodyType: 'lowpass',
    body: [3400, 1300, 0.12, 0.7],
    bodyQ: 0.7,
    crackType: 'bandpass',
    crack: [2500, 0.09, 0.75],
    thump: [210, 90, 0.08, 0.5],
    tail: [800, 0.38, 0.13],
    life: 0.5,
  },
  awp: {
    bodyType: 'lowpass',
    body: [1500, 260, 0.55, 1.0],
    bodyQ: 0.6,
    crackType: 'highpass',
    crack: [2800, 0.035, 0.7],
    thump: [95, 26, 0.5, 1.0],
    tail: [330, 1.4, 0.4],
    life: 2.6,
  },
  glock: {
    bodyType: 'bandpass',
    body: [1900, 1700, 0.07, 0.6],
    bodyQ: 1.0,
    crackType: 'highpass',
    crack: [4500, 0.01, 0.25],
    thump: [260, 120, 0.05, 0.4],
    tail: [900, 0.2, 0.06],
    life: 0.3,
  },
  usp: {
    bodyType: 'bandpass',
    body: [3200, 2600, 0.09, 0.42],
    bodyQ: 0.6,
    crackType: 'bandpass',
    crack: [2200, 0.02, 0.3],
    thump: [300, 180, 0.05, 0.2],
    tail: [1200, 0.18, 0.05],
    life: 0.35,
  },
  deagle: {
    bodyType: 'lowpass',
    body: [2700, 480, 0.24, 0.95],
    bodyQ: 0.7,
    crackType: 'highpass',
    crack: [3400, 0.022, 0.45],
    thump: [130, 42, 0.19, 0.95],
    tail: [450, 0.6, 0.22],
    life: 0.8,
  },
  knife: {
    bodyType: 'bandpass',
    body: [1000, 1000, 0.01, 0],
    bodyQ: 1,
    crackType: 'bandpass',
    crack: null,
    thump: [100, 100, 0.01, 0],
    tail: [500, 0.01, 0],
    life: 0.1,
  },
};

const MAX_VOICES = 56;

/**
 * All sound is synthesised with the Web Audio API: filtered noise bursts and swept
 * oscillators, optionally positioned with a PannerNode. Nothing is loaded from disk.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  private volume = 0.8;
  private voices = 0;
  private lx = 0;
  private ly = 0;
  private lz = 0;
  private lastRemoteShot = -1;
  private plantBus: GainNode | null = null;
  private defuse: { bus: GainNode; stop: () => void } | null = null;
  private ambient: { gain: GainNode; stop: () => void } | null = null;

  /** Create / resume the audio context. Must be called from a user gesture. */
  unlock(): void {
    if (!this.ctx) {
      const Ctor: typeof AudioContext | undefined =
        window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      try {
        const ctx = new Ctor();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -16;
        comp.knee.value = 12;
        comp.ratio.value = 6;
        comp.attack.value = 0.003;
        comp.release.value = 0.18;
        this.master = ctx.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(comp).connect(ctx.destination);
        const len = Math.floor(ctx.sampleRate * 2);
        this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = this.noise.getChannelData(0);
        for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
        this.ctx = ctx;
      } catch {
        this.ctx = null;
        return;
      }
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => undefined);
  }

  get ready(): boolean {
    return this.ctx !== null && this.ctx.state === 'running';
  }

  setVolume(v: number): void {
    this.volume = v;
    if (this.ctx && this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.03);
  }

  suspend(): void {
    if (this.ctx && this.ctx.state === 'running') void this.ctx.suspend().catch(() => undefined);
  }

  resume(): void {
    if (this.ctx && this.ctx.state === 'suspended') void this.ctx.resume().catch(() => undefined);
  }

  /** Move the listener with the camera. */
  updateListener(px: number, py: number, pz: number, fx: number, fy: number, fz: number): void {
    this.lx = px;
    this.ly = py;
    this.lz = pz;
    const l = this.ctx?.listener;
    if (!l) return;
    if (l.positionX) {
      l.positionX.value = px;
      l.positionY.value = py;
      l.positionZ.value = pz;
      l.forwardX.value = fx;
      l.forwardY.value = fy;
      l.forwardZ.value = fz;
      l.upX.value = 0;
      l.upY.value = 1;
      l.upZ.value = 0;
    } else {
      l.setPosition(px, py, pz);
      l.setOrientation(fx, fy, fz, 0, 1, 0);
    }
  }

  // ── Building blocks ─────────────────────────────────────────────────────────

  /** A gain (optionally spatialised) feeding the master bus; auto-disconnects after `life`. */
  private bus(pos: Pos, level: number, ref: number, rolloff: number, life: number): GainNode | null {
    const ctx = this.ctx;
    if (!ctx || !this.master || ctx.state !== 'running') return null;
    if (this.voices >= MAX_VOICES) return null;
    const g = ctx.createGain();
    g.gain.value = level;
    let tail: AudioNode = g;
    if (pos) {
      const d = Math.hypot(pos.x - this.lx, pos.y - this.ly, pos.z - this.lz);
      const att = d <= ref ? 1 : ref / (ref + rolloff * (d - ref));
      if (att * level < 0.005) return null;
      const p = ctx.createPanner();
      p.panningModel = 'HRTF';
      p.distanceModel = 'inverse';
      p.refDistance = ref;
      p.rolloffFactor = rolloff;
      p.maxDistance = 10000;
      if (p.positionX) {
        p.positionX.value = pos.x;
        p.positionY.value = pos.y;
        p.positionZ.value = pos.z;
      } else {
        p.setPosition(pos.x, pos.y, pos.z);
      }
      g.connect(p).connect(this.master);
      tail = p;
    } else {
      g.connect(this.master);
    }
    this.voices++;
    window.setTimeout(() => {
      try {
        tail.disconnect();
      } catch {
        /* already gone */
      }
      this.voices--;
    }, life * 1000 + 400);
    return g;
  }

  /** Filtered noise burst with an exponential decay. */
  private burst(dest: AudioNode, t: number, dur: number, type: Filter, f0: number, f1: number, q: number, gain: number, attack = 0.001): void {
    const ctx = this.ctx;
    if (!ctx || !this.noise || gain <= 0) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(Math.max(20, f0), t);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(dest);
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.03);
  }

  /** Oscillator with a pitch sweep and an exponential decay. */
  private tone(dest: AudioNode, t: number, dur: number, type: OscillatorType, f0: number, f1: number, gain: number, attack = 0.002): void {
    const ctx = this.ctx;
    if (!ctx || gain <= 0) return;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(10, f0), t);
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur * 0.85);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(dest);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  /** Metallic "clack" used for bolts, magazines and slides. */
  private clack(dest: AudioNode, t: number, freq: number, gain: number): void {
    this.burst(dest, t, 0.03, 'bandpass', freq, freq, 3, gain);
    this.burst(dest, t + 0.002, 0.018, 'highpass', freq * 1.9, freq * 1.9, 0.7, gain * 0.5);
  }

  // ── Weapons ─────────────────────────────────────────────────────────────────

  shot(weapon: WeaponId, pos: Pos): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const s = GUNS[weapon];
    const own = pos === null;
    if (!own) {
      // A full 5v5 firefight would otherwise spawn hundreds of voices per second.
      if (ctx.currentTime - this.lastRemoteShot < 0.022) return;
      this.lastRemoteShot = ctx.currentTime;
    }
    const dist = pos ? Math.hypot(pos.x - this.lx, pos.y - this.ly, pos.z - this.lz) : 0;
    const bus = this.bus(pos, own ? 0.8 : 1, 6, 1, s.life);
    if (!bus) return;
    const t = ctx.currentTime + 0.002 + (own ? 0 : Math.min(0.2, dist / 343));
    let out: AudioNode = bus;
    if (!own && dist > 12) {
      // Air absorption: distant shots lose their highs.
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = Math.max(1500, 18000 * Math.exp(-dist / 36));
      lp.connect(bus);
      out = lp;
    }
    const k = 0.96 + Math.random() * 0.08;
    this.burst(out, t, s.body[2], s.bodyType, s.body[0] * k, s.body[1] * k, s.bodyQ, s.body[3]);
    if (s.crack) this.burst(out, t, s.crack[1], s.crackType, s.crack[0] * k, s.crack[0] * k, 0.8, s.crack[2]);
    this.tone(out, t, s.thump[2], 'triangle', s.thump[0] * k, s.thump[1] * k, s.thump[3]);
    this.burst(out, t + 0.01, s.tail[1], 'lowpass', s.tail[0], s.tail[0] * 0.6, 0.7, s.tail[2], 0.01);
    if (weapon === 'awp') {
      // Rolling echo and the bolt being cycled.
      this.burst(out, t + 0.17, 0.5, 'lowpass', 700, 220, 0.7, 0.3, 0.02);
      this.clack(bus, t + 0.45, 1500, 0.3);
      this.clack(bus, t + 0.86, 1900, 0.36);
    }
  }

  reload(weapon: WeaponId, duration: number, pos: Pos): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const bus = this.bus(pos, pos ? 0.55 : 0.45, 2, 1.4, duration + 0.3);
    if (!bus) return;
    const t = ctx.currentTime + 0.01;
    const long = weapon === 'ak47' || weapon === 'm4a4' || weapon === 'awp';
    const f = long ? 1 : 1.35;
    // Magazine out.
    this.clack(bus, t + duration * 0.16, 1500 * f, 0.45);
    this.tone(bus, t + duration * 0.16, 0.05, 'triangle', 190 * f, 120 * f, 0.25);
    // Magazine in.
    this.clack(bus, t + duration * 0.5, 2300 * f, 0.5);
    this.clack(bus, t + duration * 0.5 + 0.06, 1300 * f, 0.45);
    this.tone(bus, t + duration * 0.5 + 0.02, 0.05, 'triangle', 230 * f, 150 * f, 0.22);
    // Charging handle / slide.
    this.clack(bus, t + duration * 0.8, 3100 * f, 0.45);
    this.clack(bus, t + duration * 0.8 + 0.09, 1900 * f, 0.55);
    if (weapon === 'awp') this.clack(bus, t + duration * 0.8 + 0.24, 2400, 0.4);
  }

  dryfire(pos: Pos): void {
    const bus = this.bus(pos, 0.7, 1.5, 1.5, 0.2);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.burst(bus, t, 0.04, 'bandpass', 2600, 2600, 4, 0.5);
    this.tone(bus, t, 0.02, 'square', 1200, 900, 0.08);
  }

  switchWeapon(pos: Pos): void {
    const bus = this.bus(pos, 0.5, 1.5, 1.5, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.burst(bus, t, 0.14, 'lowpass', 1400, 700, 0.7, 0.5, 0.01);
    this.clack(bus, t + 0.07, 2400, 0.3);
  }

  knife(stab: boolean, hit: boolean, pos: Pos): void {
    const bus = this.bus(pos, 0.8, 2, 1.3, 0.4);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.burst(bus, t, stab ? 0.32 : 0.25, 'bandpass', stab ? 400 : 520, stab ? 1100 : 1600, 1.2, 0.7, 0.02);
    if (hit) {
      this.burst(bus, t + 0.03, 0.07, 'lowpass', 520, 260, 0.8, 0.8);
      this.burst(bus, t + 0.03, 0.05, 'highpass', 3200, 3200, 0.7, 0.3);
    }
  }

  /** AWP scope: a short rising "zip" when zooming in, falling when zooming out. */
  scope(level: number, own: boolean): void {
    if (!own) return;
    const bus = this.bus(null, 1, 1, 1, 0.4);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    if (level > 0) {
      this.burst(bus, t, 0.22, 'bandpass', 700 + level * 200, 2000 + level * 900, 1.4, 0.9, 0.01);
      this.clack(bus, t + 0.02, 2800, 0.4);
    } else {
      this.burst(bus, t, 0.2, 'bandpass', 2200, 600, 1.4, 0.7, 0.005);
    }
  }

  // ── Movement ────────────────────────────────────────────────────────────────

  footstep(pos: Pos, run: boolean, enemy: boolean): void {
    const ctx = this.ctx;
    if (!ctx) return;
    if (pos) {
      const d = Math.hypot(pos.x - this.lx, pos.y - this.ly, pos.z - this.lz);
      if (d > (run ? 27 : 12)) return;
    }
    const level = (run ? 1 : 0.3) * (pos === null ? 0.6 : enemy ? 1 : 0.35);
    const bus = this.bus(pos, level, 4, 1, 0.3);
    if (!bus) return;
    const t = ctx.currentTime + 0.001;
    const k = 0.85 + Math.random() * 0.3;
    // Heel thud plus the grit of sand under the sole.
    this.burst(bus, t, 0.16, 'lowpass', 820 * k, 340 * k, 0.8, 1.0);
    this.burst(bus, t + 0.004, 0.09, 'bandpass', 2600 * k, 2000 * k, 0.9, 0.4);
  }

  jump(pos: Pos): void {
    const bus = this.bus(pos, pos ? 0.5 : 0.4, 1.5, 1.8, 0.2);
    if (!bus) return;
    this.burst(bus, this.ctx!.currentTime + 0.001, 0.12, 'lowpass', 700, 380, 0.8, 0.6, 0.006);
  }

  land(pos: Pos, speed: number): void {
    const bus = this.bus(pos, pos ? 0.5 : 0.45, 1.5, 1.8, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    const g = Math.min(1, speed / 9);
    this.burst(bus, t, 0.1, 'lowpass', 420, 180, 0.8, 0.9 * g);
    this.tone(bus, t, 0.11, 'sine', 110, 50, 0.6 * g);
  }

  // ── Feedback ────────────────────────────────────────────────────────────────

  /** The player's bullet connected. Headshots "dink", body shots thud. */
  hitmarker(headshot: boolean): void {
    const bus = this.bus(null, 0.9, 1, 1, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    if (headshot) {
      this.tone(bus, t, 0.12, 'sine', 2100, 1900, 0.5);
      this.tone(bus, t, 0.09, 'triangle', 3150, 3000, 0.22);
      this.burst(bus, t, 0.012, 'highpass', 5000, 5000, 0.7, 0.3);
    } else {
      this.tone(bus, t, 0.06, 'sine', 950, 620, 0.42);
      this.burst(bus, t, 0.014, 'highpass', 4500, 4500, 0.7, 0.22);
    }
  }

  /** The player was hit. */
  hurt(): void {
    const bus = this.bus(null, 0.7, 1, 1, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.burst(bus, t, 0.13, 'lowpass', 320, 140, 0.8, 0.9);
    this.tone(bus, t, 0.12, 'sine', 95, 60, 0.55);
  }

  /** The player got a kill. */
  kill(): void {
    const bus = this.bus(null, 0.55, 1, 1, 0.5);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.tone(bus, t, 0.1, 'triangle', 880, 880, 0.35);
    this.tone(bus, t + 0.09, 0.2, 'triangle', 1320, 1320, 0.38);
    this.tone(bus, t + 0.09, 0.16, 'sine', 2640, 2640, 0.08);
  }

  // ── C4 ──────────────────────────────────────────────────────────────────────

  bombDrop(pos: Pos): void {
    const bus = this.bus(pos, 0.5, 2, 1.3, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.tone(bus, t, 0.09, 'triangle', 140, 90, 0.5);
    this.burst(bus, t, 0.05, 'lowpass', 700, 400, 0.8, 0.4);
  }

  bombPickup(pos: Pos): void {
    const bus = this.bus(pos, 0.8, 2, 1.3, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.clack(bus, t, 1800, 0.35);
    this.tone(bus, t + 0.02, 0.07, 'sine', 600, 900, 0.14);
  }

  /** Keypad beeps while the charge is being armed. */
  plantStart(pos: Pos, duration: number): void {
    this.plantCancel();
    const bus = this.bus(pos, 0.5, 2.5, 1.2, duration + 0.6);
    if (!bus) return;
    this.plantBus = bus;
    const t = this.ctx!.currentTime + 0.02;
    const n = Math.max(3, Math.floor((duration - 0.3) / 0.4));
    for (let i = 0; i < n; i++) this.tone(bus, t + i * 0.4, 0.07, 'square', 1850 + (i % 3) * 90, 1850 + (i % 3) * 90, 0.16);
  }

  plantCancel(): void {
    if (this.plantBus) {
      try {
        this.plantBus.disconnect();
      } catch {
        /* already gone */
      }
      this.plantBus = null;
    }
  }

  planted(pos: Pos): void {
    this.plantCancel();
    const bus = this.bus(pos, 0.7, 8, 1, 0.6);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.tone(bus, t, 0.1, 'square', 1250, 1250, 0.2);
    this.tone(bus, t + 0.12, 0.2, 'square', 1700, 1700, 0.22);
  }

  bombBeep(pos: Pos, urgency: number): void {
    const bus = this.bus(pos, 0.9, 5, 1, 0.3);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    const f = 2700 + 700 * urgency;
    this.tone(bus, t, 0.075, 'sine', f, f, 0.5, 0.003);
    this.tone(bus, t, 0.06, 'sine', f * 0.5, f * 0.5, 0.2, 0.003);
  }

  /** Defuse kit ratchet: noise chopped by a square LFO. */
  defuseStart(pos: Pos, duration: number): void {
    this.defuseCancel();
    const ctx = this.ctx;
    const bus = this.bus(pos, 0.4, 2.5, 1.2, duration + 0.6);
    if (!ctx || !bus || !this.noise) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2100;
    bp.Q.value = 2.2;
    const g = ctx.createGain();
    g.gain.value = 0.28;
    const lfo = ctx.createOscillator();
    lfo.type = 'square';
    lfo.frequency.value = 9;
    const depth = ctx.createGain();
    depth.gain.value = 0.28;
    lfo.connect(depth).connect(g.gain);
    src.connect(bp).connect(g).connect(bus);
    src.start();
    lfo.start();
    this.defuse = { bus, stop: () => { src.stop(); lfo.stop(); } };
  }

  defuseCancel(): void {
    if (!this.defuse) return;
    try {
      this.defuse.stop();
      this.defuse.bus.disconnect();
    } catch {
      /* already stopped */
    }
    this.defuse = null;
  }

  defused(): void {
    this.defuseCancel();
    const bus = this.bus(null, 0.55, 1, 1, 0.8);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.tone(bus, t, 0.12, 'triangle', 660, 660, 0.3);
    this.tone(bus, t + 0.11, 0.12, 'triangle', 880, 880, 0.3);
    this.tone(bus, t + 0.22, 0.3, 'triangle', 1320, 1320, 0.34);
  }

  explosion(pos: Pos): void {
    const bus = this.bus(pos, 1.4, 22, 0.9, 3.4);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.burst(bus, t, 0.07, 'highpass', 2500, 2500, 0.7, 0.9);
    this.burst(bus, t, 2.4, 'lowpass', 2200, 90, 0.6, 1.2, 0.004);
    this.tone(bus, t, 1.7, 'sine', 75, 20, 1.2, 0.004);
    this.burst(bus, t + 0.15, 2.8, 'lowpass', 160, 60, 0.7, 0.8, 0.05);
    for (let i = 0; i < 14; i++) {
      const f = 400 + Math.random() * 1200;
      this.burst(bus, t + 0.1 + Math.random() * 1.5, 0.05, 'bandpass', f, f, 1.5, 0.25);
    }
  }

  // ── Round flow and UI ───────────────────────────────────────────────────────

  roundLive(): void {
    const bus = this.bus(null, 0.4, 1, 1, 0.4);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.001;
    this.tone(bus, t, 0.08, 'square', 880, 880, 0.2);
    this.tone(bus, t + 0.09, 0.16, 'square', 1175, 1175, 0.22);
  }

  roundEnd(won: boolean): void {
    const bus = this.bus(null, 0.5, 1, 1, 1.2);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.25;
    const notes = won ? [523, 659, 784, 1047] : [392, 330, 262];
    const step = won ? 0.11 : 0.15;
    notes.forEach((f, i) => this.tone(bus, t + i * step, i === notes.length - 1 ? 0.4 : 0.16, 'triangle', f, f, 0.3));
  }

  matchEnd(won: boolean): void {
    const bus = this.bus(null, 0.55, 1, 1, 2);
    if (!bus) return;
    const t = this.ctx!.currentTime + 0.25;
    const notes = won ? [523, 659, 784, 1047, 1319, 1568] : [392, 349, 311, 262, 233, 196];
    notes.forEach((f, i) => this.tone(bus, t + i * 0.14, i === notes.length - 1 ? 0.8 : 0.2, 'triangle', f, f, 0.3));
  }

  ui(): void {
    const bus = this.bus(null, 0.6, 1, 1, 0.15);
    if (!bus) return;
    this.tone(bus, this.ctx!.currentTime + 0.001, 0.05, 'sine', 700, 900, 0.25);
  }

  /** Quiet desert wind under everything. */
  startAmbient(): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.noise || this.ambient) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    const gain = ctx.createGain();
    gain.gain.value = 0.045;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.11;
    const depth = ctx.createGain();
    depth.gain.value = 0.02;
    lfo.connect(depth).connect(gain.gain);
    src.connect(lp).connect(gain).connect(this.master);
    src.start();
    lfo.start();
    this.ambient = { gain, stop: () => { src.stop(); lfo.stop(); } };
  }

  stopAmbient(): void {
    if (!this.ambient) return;
    try {
      this.ambient.stop();
      this.ambient.gain.disconnect();
    } catch {
      /* already stopped */
    }
    this.ambient = null;
  }

  /** Silence the looping / scheduled sounds when a match is torn down. */
  stopAll(): void {
    this.plantCancel();
    this.defuseCancel();
    this.stopAmbient();
  }
}
