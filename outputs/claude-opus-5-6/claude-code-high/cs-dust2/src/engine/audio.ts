import type { V3 } from '../core/math';
import type { WeaponId } from '../sim/weapons';

interface GunVoice {
  /** 爆裂噪声：时长 / 低通起止 / 高通 */
  dur: number; lp0: number; lp1: number; hp: number; noise: number;
  /** 低频冲击：起止频率 / 时长 / 音量 */
  f0: number; f1: number; fd: number; thump: number;
  /** 尾音长度与混响量 */
  tail: number; wet: number;
  /** 机件声频率（0 = 无） */
  mech: number; gain: number;
}

const GUN: Record<Exclude<WeaponId, 'knife'>, GunVoice> = {
  ak47: { dur: 0.17, lp0: 5200, lp1: 700, hp: 90, noise: 1, f0: 190, f1: 46, fd: 0.13, thump: 1.1, tail: 0.32, wet: 0.35, mech: 1900, gain: 0.9 },
  m4a4: { dur: 0.115, lp0: 8800, lp1: 1500, hp: 260, noise: 0.9, f0: 260, f1: 78, fd: 0.075, thump: 0.65, tail: 0.2, wet: 0.28, mech: 3100, gain: 0.72 },
  awp: { dur: 0.42, lp0: 6800, lp1: 260, hp: 40, noise: 1.25, f0: 150, f1: 27, fd: 0.36, thump: 1.7, tail: 1.05, wet: 0.7, mech: 0, gain: 1.15 },
  glock: { dur: 0.085, lp0: 7200, lp1: 1700, hp: 420, noise: 0.8, f0: 330, f1: 120, fd: 0.05, thump: 0.5, tail: 0.12, wet: 0.2, mech: 3900, gain: 0.55 },
  usp: { dur: 0.075, lp0: 2300, lp1: 600, hp: 240, noise: 0.62, f0: 230, f1: 100, fd: 0.045, thump: 0.42, tail: 0.05, wet: 0.08, mech: 3400, gain: 0.42 },
  deagle: { dur: 0.2, lp0: 6000, lp1: 620, hp: 110, noise: 1.1, f0: 230, f1: 42, fd: 0.17, thump: 1.25, tail: 0.42, wet: 0.45, mech: 2400, gain: 0.92 },
};

/** 全部音效由 Web Audio 振荡器 + 噪声实时合成，没有任何采样文件。 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private verb!: ConvolverNode;
  private noise!: AudioBuffer;
  private wind: GainNode | null = null;
  private vol = 0.7;
  private lx = 0;
  private ly = 0;
  private lz = 0;
  private lyaw = 0;
  private lastStep = new Map<number, number>();
  /** 测试用：已播放的音效计数 */
  readonly played: Record<string, number> = {};

  /** 必须在用户手势内调用 */
  unlock() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.vol;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.knee.value = 16;
    comp.ratio.value = 5;
    comp.attack.value = 0.002;
    comp.release.value = 0.16;
    this.master.connect(comp).connect(ctx.destination);
    const len = ctx.sampleRate * 2;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // 街巷混响：若干早期反射 + 指数衰减噪声
    const ir = ctx.createBuffer(2, ctx.sampleRate * 1.5, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const q = ir.getChannelData(c);
      for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.exp((-i / ctx.sampleRate) * 5) * 0.4;
      for (let k = 0; k < 7; k++) q[Math.floor((0.018 + 0.027 * k + 0.011 * c * k) * ctx.sampleRate)] += (k % 2 ? -1 : 1) * (0.9 - k * 0.1);
    }
    this.verb = ctx.createConvolver();
    this.verb.buffer = ir;
    const vg = ctx.createGain();
    vg.gain.value = 0.55;
    this.verb.connect(vg).connect(this.master);
    this.startWind();
  }

  setVolume(v: number) {
    this.vol = v;
    if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.03);
  }
  suspend(on: boolean) {
    if (this.wind && this.ctx) this.wind.gain.setTargetAtTime(on ? 0 : 0.035, this.ctx.currentTime, 0.3);
  }
  listener(p: V3, yaw: number) {
    this.lx = p.x;
    this.ly = p.y;
    this.lz = p.z;
    this.lyaw = yaw;
  }

  private startWind() {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 380;
    f.Q.value = 0.5;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lg = ctx.createGain();
    lg.gain.value = 180;
    lfo.connect(lg).connect(f.frequency);
    this.wind = ctx.createGain();
    this.wind.gain.value = 0;
    s.connect(f).connect(this.wind).connect(this.master);
    s.start();
    lfo.start();
  }

  /** 建立一条输出支路：pos 为空则是 2D 音；返回 null 表示太远可忽略 */
  private out(kind: string, gain: number, pos: V3 | null, ref: number, wet = 0): GainNode | null {
    const ctx = this.ctx;
    if (!ctx) return null;
    this.played[kind] = (this.played[kind] ?? 0) + 1;
    const g = ctx.createGain();
    if (!pos) {
      g.gain.value = gain;
      g.connect(this.master);
      if (wet) this.send(g, wet);
      return g;
    }
    const dx = pos.x - this.lx;
    const dz = pos.z - this.lz;
    const d = Math.hypot(dx, pos.y - this.ly, dz);
    const att = 1 / (1 + Math.pow(d / ref, 1.7));
    if (att * gain < 0.006) return null;
    g.gain.value = gain * att;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = Math.max(700, 17000 * Math.exp(-d / (ref * 2.2)));
    const pan = ctx.createStereoPanner();
    const right = dx * Math.cos(this.lyaw) - dz * Math.sin(this.lyaw);
    pan.pan.value = d < 0.5 ? 0 : Math.max(-0.85, Math.min(0.85, (right / d) * Math.min(1, d / 3)));
    g.connect(lp).connect(pan).connect(this.master);
    if (wet) this.send(lp, wet * (0.6 + Math.min(1, d / 30)));
    return g;
  }
  private send(n: AudioNode, amt: number) {
    const s = this.ctx!.createGain();
    s.gain.value = amt;
    n.connect(s).connect(this.verb);
  }

  private burst(o: AudioNode, t: number, dur: number, vol: number, type: BiquadFilterType, f0: number, f1 = f0, q = 0.7, attack = 0.001) {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(o);
    s.start(t, Math.random() * 1.4);
    s.stop(t + dur + 0.02);
  }
  private tone(o: AudioNode, t: number, dur: number, vol: number, type: OscillatorType, f0: number, f1 = f0, attack = 0.002) {
    const ctx = this.ctx!;
    const s = ctx.createOscillator();
    s.type = type;
    s.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) s.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0006, t + dur);
    s.connect(g).connect(o);
    s.start(t);
    s.stop(t + dur + 0.02);
  }
  /** 机件咔哒 */
  private click(o: AudioNode, t: number, f: number, vol: number, dur = 0.028) {
    this.burst(o, t, dur, vol, 'bandpass', f, f * 0.7, 3.5);
    this.tone(o, t, dur * 0.8, vol * 0.35, 'square', f * 0.5, f * 0.28);
  }
  private get now() {
    return this.ctx!.currentTime;
  }

  // ---------------------------------------------------------------- 武器
  shot(id: WeaponId, pos: V3 | null) {
    if (id === 'knife') return;
    const v = GUN[id];
    const o = this.out(`shot:${id}`, v.gain * (pos ? 1 : 0.72), pos, id === 'usp' ? 9 : id === 'awp' ? 34 : 22, v.wet);
    if (!o) return;
    const t = this.now;
    const j = 0.96 + Math.random() * 0.08;
    // 三层：爆裂 + 低频冲击 + 远散尾音
    this.burst(o, t, 0.012, v.noise * 0.9, 'highpass', 2600, 2600, 0.5, 0.0004);
    this.burst(o, t, v.dur, v.noise, 'lowpass', v.lp0 * j, v.lp1);
    if (v.hp > 200) this.burst(o, t, v.dur * 0.6, v.noise * 0.4, 'bandpass', v.hp * 9 * j, v.hp * 4, 0.9);
    this.tone(o, t, v.fd, v.thump, 'triangle', v.f0 * j, v.f1);
    this.burst(o, t + 0.015, v.tail, v.noise * 0.22, 'lowpass', 1500, 180, 0.4, 0.01);
    if (v.mech && !pos) this.click(o, t + 0.045, v.mech * j, 0.13);
    if (id === 'awp' && !pos) {
      // 拉栓
      this.click(o, t + 0.52, 1700, 0.32, 0.05);
      this.burst(o, t + 0.58, 0.12, 0.16, 'bandpass', 1300, 2500, 1.4, 0.03);
      this.click(o, t + 0.86, 2100, 0.36, 0.05);
      this.click(o, t + 0.98, 1300, 0.28, 0.05);
    }
  }
  dry() {
    const o = this.out('dry', 0.4, null, 1);
    if (o) this.click(o, this.now, 2600, 0.5);
  }
  reload(id: WeaponId, dur: number, pos: V3 | null) {
    const o = this.out('reload', pos ? 0.5 : 0.42, pos, 5);
    if (!o) return;
    const t = this.now;
    const f = id === 'ak47' ? 1250 : id === 'awp' ? 1000 : id === 'm4a4' ? 1900 : 2500;
    this.click(o, t + dur * 0.17, f, 0.5, 0.035);
    this.burst(o, t + dur * 0.2, 0.13, 0.18, 'bandpass', f * 1.6, f * 0.8, 1.2, 0.02);
    this.burst(o, t + dur * 0.55, 0.1, 0.16, 'bandpass', f * 0.8, f * 1.5, 1.2, 0.03);
    this.click(o, t + dur * 0.64, f * 0.75, 0.75, 0.045);
    this.tone(o, t + dur * 0.64, 0.06, 0.35, 'sine', 170, 90);
    this.click(o, t + dur * 0.79, f * 1.3, 0.5, 0.035);
    this.click(o, t + dur * 0.87, f * 0.95, 0.72, 0.05);
  }
  draw(id: WeaponId) {
    const o = this.out('draw', 0.3, null, 1);
    if (!o) return;
    const t = this.now;
    if (id === 'knife') {
      this.burst(o, t, 0.24, 0.4, 'bandpass', 3400, 7600, 5, 0.03);
      this.tone(o, t + 0.05, 0.3, 0.08, 'sine', 4200, 4600);
    } else {
      this.burst(o, t, 0.12, 0.35, 'bandpass', 900, 1700, 1, 0.03);
      this.click(o, t + 0.16, 2100, 0.45);
    }
  }
  scope(level: number) {
    const o = this.out('scope', 0.42, null, 1);
    if (!o) return;
    const t = this.now;
    const up = level > 0;
    this.burst(o, t, 0.1, 0.3, 'bandpass', up ? 1500 : 2900, up ? 3600 : 1400, 2.6, 0.02);
    this.click(o, t + 0.045, up ? 3300 + level * 500 : 2200, 0.5, 0.022);
    this.tone(o, t + 0.02, 0.09, 0.07, 'sine', up ? 900 : 1300, up ? 1400 : 850);
  }
  swing(hit: boolean, pos: V3 | null) {
    const o = this.out('knife', 0.5, pos, 5);
    if (!o) return;
    const t = this.now;
    this.burst(o, t, 0.17, 0.5, 'bandpass', 900, 3000, 1.5, 0.05);
    if (hit) {
      this.burst(o, t + 0.07, 0.12, 0.9, 'lowpass', 1500, 260);
      this.tone(o, t + 0.07, 0.1, 0.6, 'sine', 170, 60);
    }
  }

  // ---------------------------------------------------------------- 角色
  step(id: number, own: boolean, pos: V3, metal: boolean) {
    if (!this.ctx) return;
    if (this.now - (this.lastStep.get(id) ?? -1) < 0.12) return;
    this.lastStep.set(id, this.now);
    const o = this.out('step', own ? 0.16 : 0.75, own ? null : pos, 5.5);
    if (!o) return;
    const t = this.now;
    const j = 0.85 + Math.random() * 0.3;
    this.tone(o, t, 0.06, 0.55, 'sine', 125 * j, 55);
    this.burst(o, t, 0.055, 0.55, 'lowpass', (metal ? 2300 : 1250) * j, 330);
    // 盐粒沙沙声
    this.burst(o, t + 0.025, 0.07, 0.2, 'bandpass', 4300 * j, 2700, 1.2, 0.014);
  }
  jump(own: boolean, pos: V3) {
    const o = this.out('jump', own ? 0.2 : 0.5, own ? null : pos, 5);
    if (o) this.burst(o, this.now, 0.12, 0.5, 'bandpass', 600, 1300, 1, 0.03);
  }
  land(own: boolean, pos: V3) {
    const o = this.out('land', own ? 0.32 : 0.8, own ? null : pos, 6);
    if (!o) return;
    this.tone(o, this.now, 0.12, 0.9, 'sine', 120, 42);
    this.burst(o, this.now, 0.1, 0.6, 'lowpass', 1100, 240);
  }
  impact(pos: V3, metal: boolean) {
    const o = this.out('impact', 0.38, pos, 5);
    if (!o) return;
    const t = this.now;
    if (metal) {
      this.tone(o, t, 0.22, 0.25, 'triangle', 1900 + Math.random() * 900, 1500);
      this.burst(o, t, 0.05, 0.6, 'bandpass', 4200, 2600, 2);
    } else this.burst(o, t, 0.08, 0.8, 'bandpass', 1700, 520, 1);
  }

  // ---------------------------------------------------------------- 反馈
  hitmarker(head: boolean, armored: boolean) {
    const o = this.out(head ? 'hit:head' : 'hit', 0.5, null, 1);
    if (!o) return;
    const t = this.now;
    if (head) {
      this.tone(o, t, 0.16, 0.42, 'triangle', 1560, 1180);
      this.tone(o, t, 0.1, 0.22, 'sine', 3120, 2500);
      this.burst(o, t, 0.04, 0.5, 'highpass', 3000);
    } else {
      this.tone(o, t, 0.05, 0.4, 'square', armored ? 520 : 700, armored ? 330 : 420);
      this.burst(o, t, 0.03, 0.4, 'bandpass', 2400, 1500, 1.5);
    }
  }
  kill(head: boolean) {
    const o = this.out('kill', 0.34, null, 1, 0.1);
    if (!o) return;
    const t = this.now + 0.03;
    this.tone(o, t, 0.1, 0.42, 'triangle', 660);
    this.tone(o, t + 0.075, 0.22, 0.42, 'triangle', head ? 1320 : 990);
    if (head) this.tone(o, t + 0.075, 0.3, 0.13, 'sine', 2640);
  }
  hurt() {
    const o = this.out('hurt', 0.55, null, 1);
    if (!o) return;
    this.tone(o, this.now, 0.13, 0.8, 'sine', 160, 55);
    this.burst(o, this.now, 0.09, 0.6, 'lowpass', 900, 200);
  }
  ui() {
    const o = this.out('ui', 0.2, null, 1);
    if (o) this.tone(o, this.now, 0.05, 0.5, 'triangle', 880, 1040);
  }

  // ---------------------------------------------------------------- C4
  beep(pos: V3, urgency: number) {
    const o = this.out('c4:beep', 0.6, pos, 16, 0.12);
    if (!o) return;
    this.tone(o, this.now, 0.075, 0.5, 'square', 1850 + urgency * 500);
    this.tone(o, this.now, 0.075, 0.3, 'sine', 3700 + urgency * 1000);
  }
  plantKey(pos: V3 | null) {
    const o = this.out('c4:plant', 0.42, pos, 6);
    if (!o) return;
    this.tone(o, this.now, 0.07, 0.5, 'square', [1180, 1320, 1480, 990][Math.floor(Math.random() * 4)]);
    this.click(o, this.now, 2600, 0.3);
  }
  planted() {
    const o = this.out('c4:planted', 0.4, null, 1, 0.2);
    if (!o) return;
    const t = this.now;
    [0, 0.13, 0.26].forEach((d, i) => this.tone(o, t + d, 0.12, 0.4, 'square', [740, 740, 1110][i]));
    this.tone(o, t, 0.6, 0.45, 'sawtooth', 92, 88);
  }
  defuseStart(pos: V3 | null) {
    const o = this.out('c4:defuse', 0.5, pos, 7);
    if (!o) return;
    const t = this.now;
    [0, 0.14, 0.24, 0.42].forEach((d, i) => this.click(o, t + d, 1500 + i * 420, 0.5, 0.04));
    this.burst(o, t + 0.1, 0.3, 0.14, 'bandpass', 2100, 3300, 5, 0.05);
  }
  defused() {
    const o = this.out('c4:defused', 0.42, null, 1, 0.25);
    if (!o) return;
    const t = this.now;
    this.click(o, t, 2700, 0.8, 0.05);
    this.tone(o, t + 0.05, 0.6, 0.35, 'sine', 1500, 180);
    this.tone(o, t + 0.25, 0.5, 0.3, 'triangle', 523);
    this.tone(o, t + 0.36, 0.6, 0.3, 'triangle', 784);
  }
  explode(pos: V3) {
    const o = this.out('c4:explode', 2.1, pos, 45, 0.9);
    if (!o) return;
    const t = this.now;
    this.burst(o, t, 0.06, 1.3, 'highpass', 1400);
    this.burst(o, t, 1.9, 1.5, 'lowpass', 3600, 70, 0.6, 0.004);
    this.burst(o, t + 0.12, 2.8, 0.8, 'lowpass', 620, 45, 0.5, 0.12);
    this.tone(o, t, 1.6, 1.7, 'sine', 92, 19, 0.004);
    for (let i = 0; i < 9; i++) this.burst(o, t + 0.5 + Math.random() * 1.6, 0.09, 0.14, 'bandpass', 900 + Math.random() * 2600, 700, 2);
  }

  // ---------------------------------------------------------------- 回合提示：原创短动机
  roundStart() {
    const o = this.out('round:start', 0.24, null, 1, 0.3);
    if (!o) return;
    const t = this.now;
    this.tone(o, t, 0.5, 0.5, 'triangle', 196);
    this.tone(o, t + 0.16, 0.7, 0.42, 'triangle', 294);
    this.burst(o, t, 0.5, 0.25, 'lowpass', 500, 90, 0.5, 0.02);
  }
  roundEnd(won: boolean) {
    const o = this.out(won ? 'round:win' : 'round:lose', 0.28, null, 1, 0.4);
    if (!o) return;
    const t = this.now + 0.35;
    const seq = won ? [261.6, 349.2, 466.2, 523.3] : [311.1, 277.2, 207.7, 174.6];
    seq.forEach((f, i) => {
      this.tone(o, t + i * 0.17, i === 3 ? 1.3 : 0.35, 0.42, 'triangle', f, f, 0.012);
      this.tone(o, t + i * 0.17, i === 3 ? 1.3 : 0.35, 0.12, 'sawtooth', f / 2, f / 2, 0.02);
    });
  }

  dispose() {
    void this.ctx?.close();
    this.ctx = null;
  }
}
