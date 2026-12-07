// Web Audio 程序化合成音效：无外部音频文件。
// 所有声音由噪声缓冲、振荡器、滤波器与包络实时合成。

import type { V3 } from './types.ts';
import { clamp } from './types.ts';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private listener = { x: 0, y: 0, z: 0, yaw: 0 };
  enabled = true;

  /** 必须在用户手势后调用 */
  ensure(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    try {
      this.ctx = new AudioContext();
    } catch {
      this.enabled = false;
      return;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    // 轻压限，防止爆音
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 6;
    this.master.connect(comp);
    comp.connect(this.ctx.destination);

    const len = this.ctx.sampleRate * 1.2;
    this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }

  setListener(x: number, y: number, z: number, yaw: number): void {
    this.listener.x = x;
    this.listener.y = y;
    this.listener.z = z;
    this.listener.yaw = yaw;
  }

  /** 距离衰减 + 简单声像。返回 null 表示太远不用播。 */
  private spatial(pos: V3 | undefined, self: boolean): { gain: GainNode; out: AudioNode } | null {
    if (!this.ctx || !this.master) return null;
    const g = this.ctx.createGain();
    if (!pos || self) {
      g.connect(this.master);
      return { gain: g, out: g };
    }
    const dx = pos.x - this.listener.x;
    const dy = pos.y - this.listener.y;
    const dz = pos.z - this.listener.z;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d > 70) return null;
    const vol = 1 / (1 + d * d * 0.004);
    g.gain.value = vol;
    // 相对朝向的声像
    const ang = Math.atan2(-dx, -dz) - this.listener.yaw;
    let rel = ang;
    while (rel > Math.PI) rel -= Math.PI * 2;
    while (rel < -Math.PI) rel += Math.PI * 2;
    const pan = this.ctx.createStereoPanner();
    pan.pan.value = clamp(-Math.sin(rel), -1, 1) * 0.8;
    g.connect(pan);
    pan.connect(this.master);
    return { gain: g, out: g };
  }

  private noise(t0: number, dur: number, filterType: BiquadFilterType, freq: number, freqEnd: number, peak: number, out: AudioNode, q = 1): void {
    if (!this.ctx || !this.noiseBuf) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    src.playbackRate.value = 0.9 + Math.random() * 0.2;
    const f = this.ctx.createBiquadFilter();
    f.type = filterType;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t0);
    f.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(peak, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(out);
    src.start(t0, Math.random() * 0.5);
    src.stop(t0 + dur + 0.05);
  }

  private tone(t0: number, dur: number, type: OscillatorType, freq: number, freqEnd: number, peak: number, out: AudioNode): void {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(peak, t0);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    o.connect(g);
    g.connect(out);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  /** 武器开火。不同武器音色区分明显。 */
  shot(weaponId: string, pos?: V3, self = false): void {
    if (!this.enabled) return;
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(pos, self);
    if (!sp) return;
    const t = this.ctx.currentTime;
    const out = sp.out;
    switch (weaponId) {
      case 'ak47':
        sp.gain.gain.value *= 1.0;
        this.noise(t, 0.16, 'lowpass', 1100, 180, 1.1, out);
        this.noise(t, 0.05, 'highpass', 2500, 4000, 0.5, out);
        this.tone(t, 0.14, 'triangle', 160, 60, 0.9, out);
        break;
      case 'm4a4':
        sp.gain.gain.value *= 0.85;
        this.noise(t, 0.11, 'bandpass', 1600, 500, 0.9, out, 0.8);
        this.noise(t, 0.04, 'highpass', 3000, 5000, 0.45, out);
        this.tone(t, 0.09, 'triangle', 220, 90, 0.55, out);
        break;
      case 'awp':
        sp.gain.gain.value *= 1.35;
        this.noise(t, 0.5, 'lowpass', 700, 70, 1.3, out);
        this.noise(t, 0.08, 'highpass', 1800, 3000, 0.6, out);
        this.tone(t, 0.5, 'sine', 110, 38, 1.2, out);
        // 回声尾音
        this.noise(t + 0.16, 0.4, 'lowpass', 400, 60, 0.35, out);
        break;
      case 'glock':
        sp.gain.gain.value *= 0.6;
        this.noise(t, 0.07, 'bandpass', 2100, 900, 0.8, out, 1.2);
        this.tone(t, 0.06, 'square', 300, 140, 0.25, out);
        break;
      case 'usp':
        sp.gain.gain.value *= 0.55;
        this.noise(t, 0.09, 'bandpass', 1000, 400, 0.8, out, 1.4);
        this.tone(t, 0.07, 'triangle', 190, 90, 0.35, out);
        break;
      case 'deagle':
        sp.gain.gain.value *= 0.95;
        this.noise(t, 0.14, 'bandpass', 800, 250, 1.0, out, 0.9);
        this.noise(t, 0.03, 'highpass', 3500, 5000, 0.6, out);
        this.tone(t, 0.12, 'sawtooth', 140, 55, 0.5, out);
        break;
      default:
        this.noise(t, 0.08, 'bandpass', 1500, 600, 0.7, out);
    }
  }

  dryFire(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    this.tone(this.ctx.currentTime, 0.03, 'square', 1200, 800, 0.15, sp.out);
  }

  reload(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    const t = this.ctx.currentTime;
    this.noise(t, 0.05, 'bandpass', 1800, 1200, 0.3, sp.out, 2);
    this.noise(t + 0.35, 0.05, 'bandpass', 1200, 800, 0.3, sp.out, 2);
    this.noise(t + 0.9, 0.06, 'bandpass', 2200, 1500, 0.35, sp.out, 2);
  }

  footstep(pos: V3 | undefined, self: boolean, run: boolean): void {
    if (!this.enabled) return;
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(pos, self);
    if (!sp) return;
    sp.gain.gain.value *= self ? 0.16 : 0.5;
    const t = this.ctx.currentTime;
    this.noise(t, 0.05, 'lowpass', run ? 500 : 350, 120, 0.8, sp.out);
  }

  scope(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    this.tone(this.ctx.currentTime, 0.09, 'sine', 350, 900, 0.25, sp.out);
  }

  knife(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    this.noise(this.ctx.currentTime, 0.12, 'bandpass', 2600, 900, 0.25, sp.out, 2.5);
  }

  hitmarker(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    this.tone(this.ctx.currentTime, 0.04, 'square', 2200, 1800, 0.18, sp.out);
  }

  killConfirm(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    const t = this.ctx.currentTime;
    this.tone(t, 0.08, 'sine', 880, 880, 0.22, sp.out);
    this.tone(t + 0.08, 0.14, 'sine', 1320, 1320, 0.22, sp.out);
  }

  hurt(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    this.noise(this.ctx.currentTime, 0.12, 'lowpass', 600, 150, 0.5, sp.out);
  }

  c4Beep(pos: V3 | undefined, urgent: number): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(pos, false);
    if (!sp) return;
    sp.gain.gain.value *= 0.5 + urgent * 0.5;
    this.tone(this.ctx.currentTime, 0.05, 'square', 1050, 1050, 0.25, sp.out);
  }

  c4Plant(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) this.tone(t + i * 0.22, 0.06, 'square', 900, 900, 0.2, sp.out);
  }

  c4DefuseTick(): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    this.noise(this.ctx.currentTime, 0.03, 'highpass', 2500, 3500, 0.2, sp.out);
  }

  explosion(pos: V3): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(pos, false);
    if (!sp) return;
    sp.gain.gain.value *= 2.2;
    const t = this.ctx.currentTime;
    this.noise(t, 1.4, 'lowpass', 300, 40, 1.6, sp.out);
    this.tone(t, 1.1, 'sine', 70, 25, 1.4, sp.out);
    this.noise(t + 0.25, 0.9, 'lowpass', 180, 50, 0.7, sp.out);
  }

  roundEnd(win: boolean): void {
    this.ensure();
    if (!this.ctx) return;
    const sp = this.spatial(undefined, true);
    if (!sp) return;
    const t = this.ctx.currentTime;
    if (win) {
      this.tone(t, 0.12, 'sine', 523, 523, 0.25, sp.out);
      this.tone(t + 0.13, 0.12, 'sine', 659, 659, 0.25, sp.out);
      this.tone(t + 0.26, 0.25, 'sine', 784, 784, 0.28, sp.out);
    } else {
      this.tone(t, 0.15, 'sine', 392, 392, 0.22, sp.out);
      this.tone(t + 0.16, 0.3, 'sine', 311, 311, 0.22, sp.out);
    }
  }
}
