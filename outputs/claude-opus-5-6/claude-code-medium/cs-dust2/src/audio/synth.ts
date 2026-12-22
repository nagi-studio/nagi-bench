import { clamp, type Vec3 } from '../sim/math';
import type { SoundProfile } from '../sim/weapons';

interface Out { node: AudioNode; t: number }

/** 纯 Web Audio 合成：噪声 + 振荡器 + 包络，按距离 / 方位做声像与低通 */
export class Synth {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private noiseBuf!: AudioBuffer;
  private listener = { x: 0, y: 0, z: 0, yaw: 0 };
  private volume = 0.7;
  private voices = 0;

  /** 必须在用户手势中调用 */
  unlock() {
    if (this.ctx) { void this.ctx.resume(); return; }
    const c = this.ctx = new AudioContext();
    this.master = c.createGain();
    this.master.gain.value = this.volume;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.002; comp.release.value = 0.16;
    this.master.connect(comp).connect(c.destination);
    this.noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }

  suspend() { void this.ctx?.suspend(); }
  resume() { void this.ctx?.resume(); }
  setVolume(v: number) { this.volume = v; if (this.ctx) this.master.gain.value = v; }
  setListener(p: Vec3, yaw: number) { this.listener.x = p.x; this.listener.y = p.y; this.listener.z = p.z; this.listener.yaw = yaw; }

  /** 建立一条输出通道；pos 为空表示自身（无空间化） */
  private out(pos: Vec3 | null, gain: number, reach = 60): Out | null {
    const c = this.ctx;
    if (!c || c.state !== 'running' || this.voices > 40) return null;
    const g = c.createGain();
    let v = gain;
    let last: AudioNode = g;
    if (pos) {
      const dx = pos.x - this.listener.x, dz = pos.z - this.listener.z, dy = pos.y - this.listener.y;
      const d = Math.hypot(dx, dy, dz);
      if (d > reach) return null;
      v *= Math.pow(1 - d / reach, 1.6);
      const s = Math.sin(this.listener.yaw), k = Math.cos(this.listener.yaw);
      const pan = c.createStereoPanner();
      pan.pan.value = clamp(((k * dx - s * dz) / Math.max(1, d)) * Math.min(1, d / 4), -0.85, 0.85);
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 16000 * Math.pow(1 - d / reach, 1.5) + 500;
      g.connect(lp).connect(pan); last = pan;
    }
    g.gain.value = v;
    last.connect(this.master);
    return { node: g, t: c.currentTime };
  }

  private noise(o: Out | null, at: number, dur: number, gain: number, type: BiquadFilterType, f0: number, f1 = f0, q = 0.8) {
    const c = this.ctx;
    if (!o || !c) return;
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = c.createBiquadFilter(), g = c.createGain(), t = o.t + at;
    f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    src.connect(f).connect(g).connect(o.node);
    src.start(t, Math.random() * 1.2, dur + 0.02);
    this.track(src);
  }

  private tone(o: Out | null, at: number, dur: number, gain: number, type: OscillatorType, f0: number, f1 = f0, attack = 0.001) {
    const c = this.ctx;
    if (!o || !c) return;
    const s = c.createOscillator(), g = c.createGain(), t = o.t + at;
    s.type = type;
    s.frequency.setValueAtTime(f0, t);
    s.frequency.exponentialRampToValueAtTime(Math.max(10, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(g).connect(o.node);
    s.start(t); s.stop(t + dur + 0.02);
    this.track(s);
  }

  private track(s: AudioScheduledSourceNode) { this.voices++; s.onended = () => { this.voices--; s.disconnect(); }; }

  shot(p: SoundProfile, pos: Vec3 | null) {
    switch (p) {
      case 'rifleHeavy': { // 低沉、带撞击感
        const o = this.out(pos, 0.85, 95);
        this.noise(o, 0, 0.05, 1, 'highpass', 1400); this.noise(o, 0, 0.26, 0.95, 'lowpass', 2600, 240);
        this.tone(o, 0, 0.17, 0.95, 'triangle', 165, 42); this.noise(o, 0.045, 0.05, 0.25, 'bandpass', 2300, 1500, 5);
        break;
      }
      case 'rifleLight': { // 更尖、更短
        const o = this.out(pos, 0.68, 90);
        this.noise(o, 0, 0.035, 1, 'highpass', 3200); this.noise(o, 0, 0.15, 0.8, 'bandpass', 2400, 700, 0.7);
        this.tone(o, 0, 0.09, 0.6, 'triangle', 260, 80); this.tone(o, 0.03, 0.05, 0.1, 'square', 1900, 1300);
        break;
      }
      case 'sniper': { // 巨响 + 长尾 + 栓动
        const o = this.out(pos, 1.25, 130);
        this.noise(o, 0, 0.07, 1, 'highpass', 900); this.noise(o, 0, 0.75, 1, 'lowpass', 3400, 110);
        this.tone(o, 0, 0.36, 1.1, 'sine', 125, 26); this.noise(o, 0.12, 0.9, 0.22, 'bandpass', 700, 200, 0.6);
        this.noise(o, 0.5, 0.05, 0.3, 'bandpass', 2600, 2000, 6); this.noise(o, 0.8, 0.06, 0.32, 'bandpass', 1700, 1300, 6);
        break;
      }
      case 'pistolSnap': {
        const o = this.out(pos, 0.55, 70);
        this.noise(o, 0, 0.09, 0.95, 'bandpass', 2900, 900, 0.8); this.tone(o, 0, 0.07, 0.6, 'square', 310, 100);
        break;
      }
      case 'pistolQuiet': {
        const o = this.out(pos, 0.42, 34);
        this.noise(o, 0, 0.1, 0.7, 'bandpass', 1100, 480, 1.4); this.tone(o, 0.012, 0.03, 0.2, 'triangle', 1500, 900);
        break;
      }
      case 'pistolHeavy': {
        const o = this.out(pos, 0.95, 90);
        this.noise(o, 0, 0.24, 0.95, 'lowpass', 3600, 280); this.tone(o, 0, 0.2, 0.9, 'triangle', 210, 48); this.tone(o, 0.05, 0.12, 0.09, 'sine', 2100, 1900);
        break;
      }
      case 'knife': this.noise(this.out(pos, 0.4, 18), 0, 0.16, 0.6, 'bandpass', 900, 3000, 1.6); break;
    }
  }

  reload(dur: number, pos: Vec3 | null) {
    const o = this.out(pos, 0.5, 20);
    const click = (at: number, f: number) => { this.noise(o, at, 0.045, 0.7, 'bandpass', f, f * 0.7, 4); this.tone(o, at, 0.03, 0.22, 'square', f * 0.35, f * 0.2); };
    click(dur * 0.16, 1700); click(dur * 0.2, 1100); click(dur * 0.6, 1300); click(dur * 0.64, 2100); click(dur * 0.85, 2600); click(dur * 0.92, 1800);
  }
  dry(pos: Vec3 | null) { this.noise(this.out(pos, 0.4, 12), 0, 0.03, 0.6, 'bandpass', 3200, 2400, 6); }
  draw() { const o = this.out(null, 0.28); this.noise(o, 0, 0.12, 0.4, 'bandpass', 800, 1800, 1.2); this.noise(o, 0.12, 0.04, 0.6, 'bandpass', 2300, 1800, 5); }
  scope(open: boolean) {
    const o = this.out(null, 0.4);
    this.tone(o, 0, 0.09, 0.25, 'sine', open ? 700 : 1300, open ? 1500 : 650); this.noise(o, 0.01, 0.05, 0.5, 'bandpass', open ? 3400 : 2300, 2600, 7);
  }
  step(pos: Vec3 | null, metal: boolean) {
    const o = this.out(pos, pos ? 0.55 : 0.2, 22);
    this.noise(o, 0, 0.075, 0.8, 'lowpass', metal ? 1300 : 750, 200); this.noise(o, 0.01, 0.05, 0.25, 'highpass', 2600);
    if (metal) this.tone(o, 0, 0.13, 0.16, 'triangle', 320 + Math.random() * 60, 240);
  }
  land(pos: Vec3 | null) { this.noise(this.out(pos, 0.5, 22), 0, 0.13, 0.9, 'lowpass', 620, 120); }
  hitMark(head: boolean) {
    const o = this.out(null, 0.42);
    if (head) { this.tone(o, 0, 0.17, 0.5, 'triangle', 1850, 1650); this.tone(o, 0, 0.11, 0.25, 'sine', 2780, 2500); }
    else this.noise(o, 0, 0.055, 0.8, 'bandpass', 1500, 700, 2.4);
  }
  hurt() { const o = this.out(null, 0.6); this.tone(o, 0, 0.13, 0.8, 'sine', 140, 60); this.noise(o, 0, 0.07, 0.4, 'lowpass', 900, 300); }
  kill() { const o = this.out(null, 0.34); this.tone(o, 0.03, 0.12, 0.5, 'triangle', 622); this.tone(o, 0.11, 0.24, 0.55, 'triangle', 932); }
  death(pos: Vec3) { const o = this.out(pos, 0.5, 26); this.noise(o, 0.25, 0.18, 0.9, 'lowpass', 420, 90); this.tone(o, 0, 0.2, 0.25, 'sawtooth', 190, 90); }
  plantStart(pos: Vec3) { const o = this.out(pos, 0.45, 30); for (let i = 0; i < 6; i++) this.tone(o, 0.35 + i * 0.42, 0.07, 0.3, 'square', [880, 1175, 990, 1320, 1047, 1568][i]); }
  planted(pos: Vec3) { const o = this.out(pos, 0.6, 80); this.tone(o, 0, 0.2, 0.5, 'square', 620, 610); this.tone(o, 0.24, 0.4, 0.5, 'square', 930, 920); }
  beep(pos: Vec3) { this.tone(this.out(pos, 0.5, 46), 0, 0.07, 0.6, 'square', 1480, 1470); }
  defuseStart(pos: Vec3) { const o = this.out(pos, 0.5, 26); for (let i = 0; i < 4; i++) this.noise(o, i * 0.16, 0.05, 0.6, 'bandpass', 2700 - i * 260, 1800, 6); }
  defused() { const o = this.out(null, 0.42); [523, 659, 880].forEach((f, i) => this.tone(o, i * 0.11, 0.3, 0.4, 'triangle', f)); }
  explode(pos: Vec3) {
    const o = this.out(pos, 2, 190);
    this.noise(o, 0, 0.12, 1, 'highpass', 700); this.noise(o, 0, 2.6, 1.2, 'lowpass', 1700, 45); this.tone(o, 0, 1.4, 1.4, 'sine', 88, 18); this.noise(o, 0.3, 2.2, 0.4, 'bandpass', 420, 110, 0.5);
  }
  pickup() { const o = this.out(null, 0.35); this.tone(o, 0, 0.09, 0.4, 'square', 740); this.tone(o, 0.09, 0.12, 0.4, 'square', 1110); }
  roundStart() { const o = this.out(null, 0.3); [220, 330, 294].forEach((f, i) => this.tone(o, i * 0.16, 0.42, 0.45, 'sawtooth', f, f * 0.995, 0.02)); }
  live() { this.tone(this.out(null, 0.32), 0, 0.42, 0.5, 'triangle', 587, 580, 0.01); }
  roundEnd(win: boolean) {
    const o = this.out(null, 0.34);
    (win ? [294, 440, 554, 740] : [330, 277, 233, 175]).forEach((f, i) => { this.tone(o, i * 0.15, 0.6, 0.42, 'triangle', f, f, 0.015); this.tone(o, i * 0.15, 0.5, 0.12, 'sawtooth', f / 2, f / 2, 0.02); });
  }
}
