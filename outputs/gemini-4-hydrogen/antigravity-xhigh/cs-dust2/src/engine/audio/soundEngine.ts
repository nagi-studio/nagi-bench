import type { Vec3, WeaponId } from '../../types/game';
import { clamp, dist3D } from '../math';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      try {
        this.ctx = new AudioCtx();
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
        compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(8, this.ctx.currentTime);
        compressor.attack.setValueAtTime(0.002, this.ctx.currentTime);
        compressor.release.setValueAtTime(0.16, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.62, this.ctx.currentTime);

        this.masterGain.connect(compressor);
        compressor.connect(this.ctx.destination);
        this.noiseBuffer = this.buildNoiseBuffer(this.ctx);
      } catch {
        this.ctx = null;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  private buildNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private getOutputNode(
    sourcePos?: Vec3,
    listenerPos?: Vec3,
    listenerYaw?: number,
    maxDistance = 58
  ): { node: AudioNode; gainScale: number } | null {
    if (this.muted || !this.ctx || !this.masterGain || this.ctx.state !== 'running') {
      return null;
    }
    if (!sourcePos || !listenerPos || listenerYaw === undefined) {
      return { node: this.masterGain, gainScale: 1.0 };
    }
    const d = dist3D(sourcePos, listenerPos);
    if (d > maxDistance) return null;

    const gainScale = clamp(1 - Math.pow(d / maxDistance, 0.85), 0.04, 1.0);
    const dx = sourcePos.x - listenerPos.x;
    const dz = sourcePos.z - listenerPos.z;
    // Right vector for yaw where forward = (-sin(yaw), -cos(yaw))
    const rightX = Math.cos(listenerYaw);
    const rightZ = -Math.sin(listenerYaw);
    const panVal = d > 0.4 ? clamp((dx * rightX + dz * rightZ) / Math.max(1, d), -0.9, 0.9) : 0;

    if (typeof this.ctx.createStereoPanner === 'function') {
      const panner = this.ctx.createStereoPanner();
      panner.pan.setValueAtTime(panVal, this.ctx.currentTime);
      panner.connect(this.masterGain);
      return { node: panner, gainScale };
    }
    return { node: this.masterGain, gainScale };
  }

  private spawnNoiseBurst(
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
    const now = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.Q.setValueAtTime(q, now);
    filter.frequency.setValueAtTime(freqStart, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(Math.max(0.0005, gainPeak), now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(dest);
    src.start(now, Math.random() * 1.0, duration + 0.02);
  }

  private spawnTone(
    dest: AudioNode,
    type: OscillatorType,
    freqStart: number,
    freqEnd: number,
    gainPeak: number,
    duration: number,
    delay = 0
  ): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(Math.max(0.0005, gainPeak), now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playWeaponFire(
    weaponId: WeaponId,
    sourcePos?: Vec3,
    listenerPos?: Vec3,
    listenerYaw?: number
  ): void {
    const maxDist = weaponId === 'usp' ? 28 : weaponId === 'knife' ? 12 : weaponId === 'awp' ? 85 : 62;
    const out = this.getOutputNode(sourcePos, listenerPos, listenerYaw, maxDist);
    if (!out) return;
    const s = out.gainScale;

    switch (weaponId) {
      case 'ak47': {
        this.spawnTone(out.node, 'sawtooth', 120, 42, 0.52 * s, 0.11);
        this.spawnNoiseBurst(out.node, 0.65 * s, 0.15, 'bandpass', 1550, 380, 0.85);
        this.spawnNoiseBurst(out.node, 0.35 * s, 0.055, 'highpass', 2400, 1400, 1.2);
        break;
      }
      case 'm4a4': {
        this.spawnTone(out.node, 'triangle', 165, 58, 0.42 * s, 0.085);
        this.spawnNoiseBurst(out.node, 0.52 * s, 0.1, 'bandpass', 2200, 720, 1.1);
        this.spawnNoiseBurst(out.node, 0.25 * s, 0.04, 'highpass', 3200, 1900, 1.4);
        break;
      }
      case 'awp': {
        this.spawnTone(out.node, 'sine', 95, 26, 0.9 * s, 0.42);
        this.spawnTone(out.node, 'sawtooth', 180, 44, 0.45 * s, 0.22);
        this.spawnNoiseBurst(out.node, 0.85 * s, 0.46, 'lowpass', 2800, 260, 0.7);
        this.spawnNoiseBurst(out.node, 0.5 * s, 0.12, 'highpass', 2400, 900, 0.9);
        // Bolt cycle click-clack
        this.spawnNoiseBurst(out.node, 0.16 * s, 0.035, 'bandpass', 2600, 1600, 3.0, 0.44);
        this.spawnNoiseBurst(out.node, 0.18 * s, 0.04, 'bandpass', 1900, 1200, 3.2, 0.62);
        break;
      }
      case 'glock': {
        this.spawnTone(out.node, 'triangle', 180, 68, 0.32 * s, 0.065);
        this.spawnNoiseBurst(out.node, 0.36 * s, 0.075, 'bandpass', 1950, 700, 1.3);
        break;
      }
      case 'usp': {
        // Suppressed crisp thwip
        this.spawnTone(out.node, 'sine', 210, 88, 0.2 * s, 0.045);
        this.spawnNoiseBurst(out.node, 0.18 * s, 0.055, 'highpass', 2900, 1400, 1.8);
        break;
      }
      case 'deagle': {
        this.spawnTone(out.node, 'sawtooth', 135, 45, 0.58 * s, 0.16);
        this.spawnNoiseBurst(out.node, 0.65 * s, 0.19, 'bandpass', 1400, 340, 0.9);
        this.spawnTone(out.node, 'triangle', 920, 480, 0.14 * s, 0.08);
        break;
      }
      case 'knife': {
        this.spawnNoiseBurst(out.node, 0.24 * s, 0.12, 'bandpass', 750, 2200, 1.8);
        break;
      }
    }
  }

  public playReload(weaponId: WeaponId): void {
    const out = this.getOutputNode();
    if (!out) return;
    const isHeavy = weaponId === 'awp' || weaponId === 'ak47';
    // Stage 1: mag release click
    this.spawnNoiseBurst(out.node, 0.18, 0.045, 'bandpass', isHeavy ? 1400 : 1900, 900, 2.8, 0.05);
    this.spawnTone(out.node, 'square', 420, 260, 0.06, 0.035, 0.05);
    // Stage 2: mag insert + bolt rack
    const stage2 = weaponId === 'awp' ? 1.55 : isHeavy ? 1.25 : 0.95;
    this.spawnNoiseBurst(out.node, 0.22, 0.055, 'bandpass', 1600, 2400, 2.5, stage2);
    this.spawnTone(out.node, 'triangle', 520, 740, 0.07, 0.04, stage2);
  }

  public playFootstep(walking: boolean, inTunnel: boolean): void {
    const out = this.getOutputNode();
    if (!out) return;
    const gain = walking ? 0.045 : 0.13;
    const freq = inTunnel ? 480 : 760;
    this.spawnNoiseBurst(out.node, gain, 0.055, 'bandpass', freq, freq * 0.45, 1.4);
  }

  public playScope(): void {
    const out = this.getOutputNode();
    if (!out) return;
    this.spawnTone(out.node, 'sine', 2400, 1750, 0.14, 0.025);
    this.spawnTone(out.node, 'triangle', 1200, 900, 0.08, 0.03, 0.02);
  }

  public playHitFeedback(headshot: boolean): void {
    const out = this.getOutputNode();
    if (!out) return;
    if (headshot) {
      // Metallic helmet dink
      this.spawnTone(out.node, 'sine', 1680, 1280, 0.26, 0.11);
      this.spawnTone(out.node, 'triangle', 3120, 2400, 0.16, 0.08);
      this.spawnNoiseBurst(out.node, 0.18, 0.04, 'highpass', 3200, 2000, 1.6);
    } else {
      this.spawnTone(out.node, 'sine', 520, 240, 0.14, 0.045);
      this.spawnNoiseBurst(out.node, 0.12, 0.03, 'bandpass', 1500, 800, 1.5);
    }
  }

  public playKillChime(): void {
    const out = this.getOutputNode();
    if (!out) return;
    this.spawnTone(out.node, 'sine', 660, 880, 0.12, 0.09);
    this.spawnTone(out.node, 'sine', 990, 1320, 0.1, 0.12, 0.05);
  }

  public playC4PlantStep(): void {
    const out = this.getOutputNode();
    if (!out) return;
    const freqs = [540, 680, 820, 960];
    const f = freqs[Math.floor(Math.random() * freqs.length)];
    this.spawnTone(out.node, 'square', f, f, 0.08, 0.045);
  }

  public playC4Beep(urgency01: number, sourcePos?: Vec3, listenerPos?: Vec3, listenerYaw?: number): void {
    const out = this.getOutputNode(sourcePos, listenerPos, listenerYaw, 72);
    if (!out) return;
    const freq = 2250 + urgency01 * 550;
    this.spawnTone(out.node, 'sine', freq, freq, 0.24 * out.gainScale, 0.075);
  }

  public playC4DefuseStart(): void {
    const out = this.getOutputNode();
    if (!out) return;
    this.spawnTone(out.node, 'triangle', 760, 520, 0.12, 0.08);
    this.spawnNoiseBurst(out.node, 0.14, 0.04, 'highpass', 2400, 1800, 2.0);
  }

  public playC4Defused(): void {
    const out = this.getOutputNode();
    if (!out) return;
    this.spawnTone(out.node, 'sine', 523, 523, 0.18, 0.12, 0);
    this.spawnTone(out.node, 'sine', 659, 659, 0.18, 0.12, 0.1);
    this.spawnTone(out.node, 'sine', 784, 784, 0.22, 0.25, 0.2);
  }

  public playC4Explosion(sourcePos?: Vec3, listenerPos?: Vec3, listenerYaw?: number): void {
    const out = this.getOutputNode(sourcePos, listenerPos, listenerYaw, 130);
    if (!out) return;
    const s = Math.max(0.35, out.gainScale);
    this.spawnTone(out.node, 'sine', 85, 22, 0.95 * s, 1.45);
    this.spawnTone(out.node, 'sawtooth', 62, 18, 0.55 * s, 1.1);
    this.spawnNoiseBurst(out.node, 0.95 * s, 1.6, 'lowpass', 1800, 120, 0.65);
    this.spawnNoiseBurst(out.node, 0.55 * s, 0.45, 'bandpass', 900, 220, 0.8);
  }

  public playRoundEvent(type: 'start' | 'planted' | 'ct_win' | 't_win'): void {
    const out = this.getOutputNode();
    if (!out) return;
    if (type === 'start') {
      this.spawnTone(out.node, 'triangle', 440, 660, 0.14, 0.14);
    } else if (type === 'planted') {
      this.spawnTone(out.node, 'square', 680, 920, 0.15, 0.12, 0);
      this.spawnTone(out.node, 'square', 920, 1180, 0.15, 0.16, 0.13);
    } else if (type === 'ct_win') {
      this.spawnTone(out.node, 'triangle', 440, 440, 0.16, 0.14, 0);
      this.spawnTone(out.node, 'triangle', 554, 554, 0.16, 0.14, 0.12);
      this.spawnTone(out.node, 'triangle', 659, 659, 0.2, 0.3, 0.24);
    } else {
      this.spawnTone(out.node, 'sawtooth', 330, 330, 0.13, 0.14, 0);
      this.spawnTone(out.node, 'sawtooth', 392, 392, 0.13, 0.14, 0.12);
      this.spawnTone(out.node, 'sawtooth', 494, 494, 0.16, 0.3, 0.24);
    }
  }
}
