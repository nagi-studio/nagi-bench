import type { Game, GameEvent } from '../sim/game';
import { V3, clamp, dirFrom, dist3D } from '../sim/math';
import type { WeaponId } from '../sim/weapons';

interface Shot { gain: number; crack: number; body: number; bodyDur: number; thump: [number, number]; tail: number; metal?: number }
/** 每把枪一组合成参数：高频爆裂 / 中频主体 / 低频冲击 / 混响尾 / 金属泛音 */
const SHOTS: Partial<Record<WeaponId, Shot>> = {
  kr7: { gain: 0.95, crack: 2600, body: 950, bodyDur: 0.17, thump: [165, 42], tail: 0.5, metal: 640 },
  vx4: { gain: 0.72, crack: 4300, body: 1900, bodyDur: 0.1, thump: [230, 80], tail: 0.32, metal: 1450 },
  lr90: { gain: 1.35, crack: 1700, body: 520, bodyDur: 0.42, thump: [120, 26], tail: 1.1 },
  wren: { gain: 0.6, crack: 3600, body: 1500, bodyDur: 0.08, thump: [270, 110], tail: 0.22 },
  hush: { gain: 0.3, crack: 1500, body: 700, bodyDur: 0.07, thump: [190, 90], tail: 0.04, metal: 2100 },
  basilisk: { gain: 1, crack: 2200, body: 800, bodyDur: 0.2, thump: [185, 38], tail: 0.6, metal: 900 },
};

/** Web Audio 纯合成音效，带距离衰减、左右声像、遮挡低通 */
export class Sfx {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private verb!: ConvolverNode;
  private noise!: AudioBuffer;
  private off: () => void;
  private vol = 0.6;

  constructor(private game: Game) { this.off = game.on(e => this.handle(e)); }
  dispose() { this.off(); void this.ctx?.close(); this.ctx = null; }

  /** 浏览器要求在用户手势内启动 */
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') void this.ctx.resume(); return; }
    const c = new AudioContext();
    this.ctx = c;
    this.master = c.createGain(); this.master.gain.value = this.vol;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5;
    this.master.connect(comp).connect(c.destination);
    const fill = (n: number, ch: number, f: (t: number) => number) => {
      const b = c.createBuffer(ch, n, c.sampleRate);
      for (let k = 0; k < ch; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * f(i / n); }
      return b;
    };
    this.noise = fill(c.sampleRate * 2, 1, () => 1);
    this.verb = c.createConvolver(); this.verb.buffer = fill(Math.floor(c.sampleRate * 1.3), 2, t => (1 - t) ** 3.2);
    const wet = c.createGain(); wet.gain.value = 0.32; this.verb.connect(wet).connect(this.master);
  }
  setVolume(v: number) { this.vol = v; if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.02); }

  /** 空间化输出节点；太远返回 null */
  private out(p: V3 | null, gain: number, range = 45, send = 0): AudioNode | null {
    const c = this.ctx;
    if (!c || c.state !== 'running') return null;
    const g = c.createGain();
    if (p) {
      const v = this.game.view, e = v.eye(), d = dist3D(e, p);
      if (d > range * 1.8) return null;
      gain *= 1 / (1 + (d / (range * 0.28)) ** 1.6);
      if (d > 0.8) {
        const f = dirFrom(v.yaw, 0), pan = c.createStereoPanner(), lp = c.createBiquadFilter();
        pan.pan.value = clamp(((p.x - e.x) * -f.z + (p.z - e.z) * f.x) / d, -1, 1) * 0.85;
        lp.type = 'lowpass';
        const blocked = !this.game.world.los(e, { x: p.x, y: p.y + 1, z: p.z });
        lp.frequency.value = (blocked ? 1700 : 14000) / (1 + d * 0.025);
        g.connect(lp).connect(pan).connect(this.master);
        send += d * 0.006;
        if (send) { const s = c.createGain(); s.gain.value = send; pan.connect(s).connect(this.verb); }
        g.gain.value = gain * (blocked ? 0.7 : 1);
        return g;
      }
    }
    g.gain.value = gain; g.connect(this.master);
    if (send) { const s = c.createGain(); s.gain.value = send; g.connect(s).connect(this.verb); }
    return g;
  }
  private hiss(o: AudioNode | null, type: BiquadFilterType, freq: number, dur: number, gain: number, at = 0, q = 0.8, sweep = 0) {
    if (!o || !this.ctx) return;
    const c = this.ctx, t = c.currentTime + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweep) f.frequency.exponentialRampToValueAtTime(sweep, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f).connect(g).connect(o); s.start(t, Math.random() * 1.5, dur + 0.02);
  }
  private tone(o: AudioNode | null, type: OscillatorType, f0: number, f1: number, dur: number, gain: number, at = 0) {
    if (!o || !this.ctx) return;
    const c = this.ctx, t = c.currentTime + at, s = c.createOscillator(), g = c.createGain();
    s.type = type; s.frequency.setValueAtTime(f0, t); s.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(g).connect(o); s.start(t); s.stop(t + dur + 0.02);
  }
  private click(o: AudioNode | null, f: number, g: number, at = 0) { this.hiss(o, 'bandpass', f, 0.035, g, at, 4); this.tone(o, 'square', f * 0.5, f * 0.3, 0.02, g * 0.12, at); }

  private handle(e: GameEvent) {
    if (!this.ctx) return;
    const g = this.game, me = g.view.id, own = 'id' in e && e.id === me;
    const near = (p: V3) => (own ? null : p);
    switch (e.t) {
      case 'shot': {
        const s = SHOTS[e.weapon.id]!, o = this.out(near(e.from), s.gain * (own ? 0.7 : 1), 65, s.tail * 0.5), j = 0.94 + Math.random() * 0.12;
        this.hiss(o, 'highpass', s.crack * j, 0.045, 0.9);
        this.hiss(o, 'lowpass', s.body * j * 2.2, s.bodyDur, 0.95, 0, 0.7, s.body * 0.35);
        this.tone(o, 'sine', s.thump[0] * j, s.thump[1], s.bodyDur * 1.2, 0.95);
        if (s.metal) this.tone(o, 'triangle', s.metal * j, s.metal * 0.7, 0.05, 0.16, 0.012);
        if (e.weapon.scope) { const k = this.out(near(e.from), 0.4, 20); this.click(k, 1900, 0.6, 0.45); this.click(k, 1300, 0.7, 0.75); this.click(k, 2300, 0.6, 1.02); }
        break;
      }
      case 'swing': this.hiss(this.out(near(e.pos), 0.45, 16), 'bandpass', 700, 0.17, 0.8, 0, 1.6, 2600); break;
      case 'reload': {
        const o = this.out(near(e.pos), 0.5, 18), d = e.dur;
        this.click(o, 1500, 0.8, d * 0.2); this.hiss(o, 'bandpass', 900, 0.09, 0.3, d * 0.24); this.click(o, 1100, 1, d * 0.62); this.click(o, 700, 0.6, d * 0.64);
        this.click(o, 2300, 0.8, d * 0.75); this.click(o, 1700, 1, d * 0.84); break;
      }
      case 'draw': { const o = this.out(near(e.pos), 0.3, 12); this.hiss(o, 'bandpass', 1300, 0.12, 0.35); this.click(o, 1900, 0.7, 0.12); break; }
      case 'dry': this.click(this.out(near(e.pos), 0.4, 10), 2500, 0.8); break;
      case 'scope': if (own) { const o = this.out(null, 0.35); this.click(o, e.on ? 2700 : 1900, 0.6); this.tone(o, 'sine', e.on ? 700 : 1100, e.on ? 1500 : 600, 0.09, 0.14, 0.02); } break;
      case 'step': {
        const o = this.out(near(e.pos), (own ? 0.16 : 0.62) * e.loud, 20), h = Math.random();
        this.hiss(o, 'lowpass', 420 + h * 220, 0.085, 1); this.hiss(o, 'bandpass', 2300 + h * 900, 0.04, 0.16, 0.018); this.tone(o, 'sine', 95 + h * 20, 48, 0.07, 0.6); break;
      }
      case 'land': this.hiss(this.out(near(e.pos), 0.5, 20), 'lowpass', 360, 0.15, 1); break;
      case 'hit':
        if (e.by === me && e.id !== me) { // 命中反馈：爆头为清脆双音
          const o = this.out(null, 0.5);
          if (e.group === 'head') { this.tone(o, 'triangle', 1850, 1750, 0.16, 0.5); this.tone(o, 'sine', 2790, 2700, 0.2, 0.3); } else this.tone(o, 'triangle', 760, 520, 0.06, 0.4);
        } else if (own) { const o = this.out(null, 0.6); this.hiss(o, 'lowpass', 500, 0.12, 0.9); this.tone(o, 'sine', 140, 60, 0.12, 0.8); }
        else this.hiss(this.out(e.pos, 0.35, 16), 'lowpass', 900, 0.06, 0.9);
        break;
      case 'kill': if (e.by === me && e.id !== me) { const o = this.out(null, 0.34, 1, 0.3); [659, 988, 1319].forEach((f, i) => this.tone(o, 'triangle', f, f, 0.2, 0.5, i * 0.055)); } break;
      case 'plantStart': { const o = this.out(near(e.pos), 0.35, 16); for (let i = 0; i < 7; i++) this.tone(o, 'square', 1150 + (i % 3) * 170, 1150 + (i % 3) * 170, 0.06, 0.18, 0.35 + i * 0.37); break; }
      case 'defuseStart': { const o = this.out(near(e.pos), 0.5, 22); this.click(o, 900, 1); for (let i = 1; i < 6; i++) this.click(o, 1400 + i * 150, 0.5, i * 0.5); break; }
      case 'planted': { const o = this.out(null, 0.4, 1, 0.4); this.tone(o, 'sawtooth', 220, 218, 0.5, 0.2); this.tone(o, 'triangle', 440, 330, 0.8, 0.4, 0.12); break; }
      case 'beep': this.tone(this.out(e.pos, 0.55, 42, 0.1), 'square', 2050, 2050, 0.07, 0.3); break;
      case 'defused': { const o = this.out(null, 0.4, 1, 0.3); [523, 659, 784].forEach((f, i) => this.tone(o, 'sine', f, f, 0.3, 0.5, i * 0.09)); break; }
      case 'exploded': {
        const o = this.out(e.pos, 2.2, 160, 1.1);
        this.hiss(o, 'lowpass', 2600, 2.4, 1, 0, 0.5, 60); this.hiss(o, 'highpass', 1500, 0.2, 0.7); this.tone(o, 'sine', 95, 18, 1.9, 1); break;
      }
      case 'bombPick': case 'bombDrop': { const o = this.out(near(e.pos), 0.35, 14); this.click(o, 800, 0.9); this.hiss(o, 'lowpass', 600, 0.1, 0.6); break; }
      case 'live': { const o = this.out(null, 0.3, 1, 0.4); this.tone(o, 'triangle', 392, 392, 0.18, 0.5); this.tone(o, 'triangle', 587, 587, 0.35, 0.5, 0.15); break; }
      case 'end': { // 原创小动机：胜利上行 / 失败下行
        const o = this.out(null, 0.34, 1, 0.5), win = e.winner === g.body.team, n = win ? [294, 440, 554, 740] : [370, 311, 277, 185];
        n.forEach((f, i) => { this.tone(o, 'triangle', f, f, 0.5, 0.42, 0.25 + i * 0.16); this.tone(o, 'sine', f / 2, f / 2, 0.6, 0.35, 0.25 + i * 0.16); }); break;
      }
      case 'round': break;
    }
  }
}
