import { SurfaceMaterial, Vec3, WeaponDef } from './types';

/**
 * Pure Web Audio API procedural sound synthesizer.
 * Zero external audio files. Includes distance attenuation and stereo panning.
 */
export class ProceduralAudio {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private masterGain: GainNode | null = null;
  public muted = false;

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.72;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx, 1.8);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.02);
    }
  }

  private createNoiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private makeSpatialChain(
    listenerPos?: Vec3,
    listenerYaw?: number,
    sourcePos?: Vec3,
    refDist = 8,
    maxDist = 85
  ): { node: AudioNode; gainScale: number } | null {
    if (!this.ctx || !this.masterGain || this.muted) return null;
    if (!listenerPos || listenerYaw === undefined || !sourcePos) {
      return { node: this.masterGain, gainScale: 1.0 };
    }

    const dx = sourcePos.x - listenerPos.x;
    const dy = sourcePos.y - listenerPos.y;
    const dz = sourcePos.z - listenerPos.z;
    const dist = Math.hypot(dx, dy, dz);
    if (dist > maxDist) return null;

    const gainScale = Math.min(1, refDist / Math.max(refDist, dist * 1.15));
    const rightX = Math.cos(listenerYaw);
    const rightZ = -Math.sin(listenerYaw);
    const panVal = dist > 0.1 ? Math.max(-0.95, Math.min(0.95, (dx * rightX + dz * rightZ) / dist)) : 0;

    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.value = panVal;
      panner.connect(this.masterGain);
      return { node: panner, gainScale };
    }
    return { node: this.masterGain, gainScale };
  }

  private noiseBurst(
    dest: AudioNode,
    gainPeak: number,
    duration: number,
    filterType: BiquadFilterType,
    freqStart: number,
    freqEnd: number,
    q = 1.0,
    delay = 0
  ): void {
    if (!this.ctx || !this.noiseBuffer) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + duration);
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, gainPeak), t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    src.start(t);
    src.stop(t + duration + 0.02);
  }

  private tone(
    dest: AudioNode,
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    gainPeak: number,
    duration: number,
    delay = 0
  ): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), t + duration);
    }

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, gainPeak), t + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  public playGunshot(
    soundType: WeaponDef['soundType'],
    isLocal: boolean,
    listenerPos?: Vec3,
    listenerYaw?: number,
    sourcePos?: Vec3
  ): void {
    if (!this.ctx || this.muted) return;
    const chain = isLocal
      ? this.makeSpatialChain()
      : this.makeSpatialChain(listenerPos, listenerYaw, sourcePos, 10, 100);
    if (!chain) return;

    const g = chain.gainScale * (isLocal ? 1.0 : 0.72);
    const out = chain.node;

    switch (soundType) {
      case 'ak47':
        // Punchy heavy low-mid thump + gritty mid crack + metallic bolt snap
        this.tone(out, 'triangle', 165, 42, 0.58 * g, 0.14);
        this.noiseBurst(out, 0.52 * g, 0.14, 'bandpass', 1400, 380, 0.75);
        this.noiseBurst(out, 0.34 * g, 0.24, 'lowpass', 2600, 260, 0.5, 0.01);
        this.tone(out, 'square', 820, 260, 0.09 * g, 0.04, 0.025);
        break;
      case 'm4a4':
        // Tighter, higher, crisper carbine snap
        this.tone(out, 'triangle', 220, 65, 0.36 * g, 0.1);
        this.noiseBurst(out, 0.42 * g, 0.1, 'bandpass', 2200, 680, 0.9);
        this.noiseBurst(out, 0.22 * g, 0.16, 'highpass', 1400, 900, 0.7, 0.008);
        break;
      case 'awp':
        // Iconic thunderous canyon boom + long tail + bolt cycle!
        this.tone(out, 'sawtooth', 120, 28, 0.72 * g, 0.38);
        this.noiseBurst(out, 0.72 * g, 0.32, 'bandpass', 1100, 180, 0.5);
        this.noiseBurst(out, 0.42 * g, 0.78, 'lowpass', 1800, 180, 0.4, 0.03);
        if (isLocal) {
          // Bolt cycle click-clack
          this.tone(out, 'square', 640, 420, 0.06, 0.045, 0.48);
          this.noiseBurst(out, 0.08, 0.06, 'bandpass', 2400, 1600, 2.0, 0.55);
          this.tone(out, 'square', 520, 740, 0.06, 0.045, 0.68);
        }
        break;
      case 'glock':
        // Crisp light polymer pop
        this.tone(out, 'triangle', 290, 95, 0.26 * g, 0.075);
        this.noiseBurst(out, 0.28 * g, 0.075, 'bandpass', 2600, 900, 1.1);
        break;
      case 'usp':
        // Suppressed muffled thwip-pff!
        this.tone(out, 'sine', 240, 90, 0.2 * g, 0.055);
        this.noiseBurst(out, 0.19 * g, 0.065, 'highpass', 2200, 3800, 1.3);
        break;
      case 'deagle':
        // Booming hand-cannon crack + ring!
        this.tone(out, 'sawtooth', 180, 48, 0.52 * g, 0.2);
        this.noiseBurst(out, 0.56 * g, 0.2, 'bandpass', 1650, 340, 0.65);
        this.tone(out, 'sine', 1350, 780, 0.08 * g, 0.12, 0.01);
        break;
      case 'knife':
        this.noiseBurst(out, 0.22 * g, 0.12, 'bandpass', 2600, 820, 1.8);
        break;
      default:
        break;
    }
  }

  public playReload(stage: 'start' | 'end', weaponId: string): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    if (stage === 'start') {
      this.tone(this.masterGain, 'square', 540, 320, 0.08, 0.045);
      this.noiseBurst(this.masterGain, 0.09, 0.06, 'bandpass', 1800, 900, 2.2, 0.05);
    } else {
      const pitch = weaponId === 'awp' ? 420 : 620;
      this.tone(this.masterGain, 'triangle', 180, 110, 0.14, 0.055);
      this.noiseBurst(this.masterGain, 0.12, 0.07, 'bandpass', 2100, 1200, 1.8, 0.08);
      this.tone(this.masterGain, 'square', pitch, pitch * 1.35, 0.085, 0.055, 0.14);
    }
  }

  public playScope(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    this.tone(this.masterGain, 'sine', 1400, 2200, 0.08, 0.04);
    this.noiseBurst(this.masterGain, 0.07, 0.035, 'highpass', 3000, 4200, 2.0, 0.015);
  }

  public playFootstep(
    surface: SurfaceMaterial,
    isLocal: boolean,
    listenerPos?: Vec3,
    listenerYaw?: number,
    sourcePos?: Vec3
  ): void {
    if (!this.ctx || this.muted) return;
    const chain = isLocal
      ? this.makeSpatialChain()
      : this.makeSpatialChain(listenerPos, listenerYaw, sourcePos, 4.5, 28);
    if (!chain) return;

    const g = chain.gainScale * (isLocal ? 0.14 : 0.16);
    if (surface === 'wood' || surface === 'crate') {
      this.tone(chain.node, 'triangle', 140, 75, g * 1.2, 0.065);
      this.noiseBurst(chain.node, g * 0.8, 0.06, 'bandpass', 620, 320, 1.6);
    } else if (surface === 'tunnel' || surface === 'stone') {
      this.noiseBurst(chain.node, g, 0.08, 'bandpass', 1200, 480, 1.2);
      this.tone(chain.node, 'sine', 110, 58, g * 0.7, 0.06);
    } else {
      // Sand / dirt crunch
      this.noiseBurst(chain.node, g * 1.15, 0.09, 'bandpass', 1500, 620, 0.85);
    }
  }

  public playHitFeedback(headshot: boolean): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    if (headshot) {
      // Unmistakable metallic "dink"!
      this.tone(this.masterGain, 'sine', 1680, 2480, 0.24, 0.09);
      this.tone(this.masterGain, 'triangle', 2920, 1980, 0.14, 0.14, 0.012);
    } else {
      this.tone(this.masterGain, 'triangle', 220, 95, 0.14, 0.055);
      this.noiseBurst(this.masterGain, 0.09, 0.04, 'bandpass', 900, 400, 1.4);
    }
  }

  public playKillChime(headshot: boolean): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const base = headshot ? 660 : 523.25;
    this.tone(this.masterGain, 'sine', base, base, 0.12, 0.11, 0.04);
    this.tone(this.masterGain, 'sine', base * 1.5, base * 1.5, 0.12, 0.16, 0.11);
  }

  public playBulletImpact(
    material: SurfaceMaterial,
    listenerPos: Vec3,
    listenerYaw: number,
    hitPos: Vec3
  ): void {
    const chain = this.makeSpatialChain(listenerPos, listenerYaw, hitPos, 5, 45);
    if (!chain) return;
    const g = chain.gainScale * 0.14;
    if (material === 'wood' || material === 'crate') {
      this.noiseBurst(chain.node, g * 1.1, 0.07, 'bandpass', 1000, 380, 1.5);
    } else if (material === 'metal') {
      this.tone(chain.node, 'sine', 2100 + Math.random() * 600, 1200, g * 0.65, 0.09);
    } else {
      this.noiseBurst(chain.node, g, 0.06, 'bandpass', 1800, 500, 1.1);
    }
  }

  public playBombBeep(
    urgency: number, // 0..1 (1 = imminent explosion)
    listenerPos: Vec3,
    listenerYaw: number,
    bombPos: Vec3
  ): void {
    const chain = this.makeSpatialChain(listenerPos, listenerYaw, bombPos, 9, 95);
    if (!chain) return;
    const freq = 2300 + urgency * 950;
    this.tone(chain.node, 'square', freq, freq * 0.99, 0.16 * chain.gainScale, 0.075);
  }

  public playPlantKeypad(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const f = 1400 + Math.random() * 520;
    this.tone(this.masterGain, 'sine', f, f, 0.1, 0.055);
  }

  public playBombPlanted(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    this.tone(this.masterGain, 'triangle', 440, 440, 0.14, 0.12, 0);
    this.tone(this.masterGain, 'triangle', 660, 660, 0.14, 0.12, 0.12);
    this.tone(this.masterGain, 'triangle', 880, 880, 0.16, 0.25, 0.24);
  }

  public playDefuseStart(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    this.tone(this.masterGain, 'square', 920, 1220, 0.1, 0.06);
    this.tone(this.masterGain, 'square', 1320, 1520, 0.09, 0.06, 0.07);
  }

  public playBombDefused(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    this.tone(this.masterGain, 'sine', 523.25, 523.25, 0.16, 0.16, 0);
    this.tone(this.masterGain, 'sine', 659.25, 659.25, 0.16, 0.18, 0.12);
    this.tone(this.masterGain, 'sine', 783.99, 783.99, 0.18, 0.35, 0.24);
  }

  public playBombExplosion(listenerPos: Vec3, listenerYaw: number, bombPos: Vec3): void {
    const chain = this.makeSpatialChain(listenerPos, listenerYaw, bombPos, 18, 160);
    const out = chain ? chain.node : this.masterGain;
    if (!out) return;
    const g = chain ? Math.max(0.45, chain.gainScale) : 1.0;
    this.tone(out, 'sawtooth', 95, 22, 0.85 * g, 1.45);
    this.noiseBurst(out, 0.92 * g, 1.65, 'lowpass', 950, 110, 0.45);
    this.noiseBurst(out, 0.58 * g, 0.95, 'bandpass', 420, 90, 0.7, 0.05);
    // Subtle high ring
    this.tone(out, 'sine', 3400, 3200, 0.05 * g, 1.2, 0.06);
  }

  public playRoundEnd(victory: boolean): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    if (victory) {
      this.tone(this.masterGain, 'triangle', 440, 440, 0.13, 0.18, 0);
      this.tone(this.masterGain, 'triangle', 554.37, 554.37, 0.13, 0.18, 0.14);
      this.tone(this.masterGain, 'triangle', 659.25, 659.25, 0.16, 0.45, 0.28);
    } else {
      this.tone(this.masterGain, 'triangle', 349.23, 329.63, 0.13, 0.22, 0);
      this.tone(this.masterGain, 'triangle', 293.66, 261.63, 0.15, 0.45, 0.22);
    }
  }

  public playPickup(): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    this.tone(this.masterGain, 'sine', 680, 1020, 0.09, 0.08);
  }
}
