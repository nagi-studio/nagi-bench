// 全部声音在运行时用 Web Audio 合成：拨弦（Karplus–Strong）、鼓、钟、铃、木石机括声、流水。
const N = (m) => 440 * 2 ** ((m - 69) / 12);

/* 配乐：D 宫五声，每拍 0.61 秒 —— 恰为水轮一格（约 1.22 秒）的一半 */
export const BEAT = 0.61;
const MEL = [ // [拍, 音高, 力度]
  [0, 62, 0.7], [1, 69, 0.55], [2, 74, 0.7], [3.5, 71, 0.4], [4, 69, 0.6], [6, 66, 0.5], [7, 64, 0.45],
  [8, 66, 0.65], [9, 69, 0.5], [10, 71, 0.6], [11.5, 69, 0.4], [12, 66, 0.55], [14, 64, 0.5],
  [16, 62, 0.65], [17, 64, 0.5], [18, 66, 0.55], [19, 69, 0.5], [20, 74, 0.7], [21.5, 76, 0.45], [22, 74, 0.5],
  [24, 71, 0.6], [26, 69, 0.5], [27, 66, 0.45], [28, 69, 0.6], [30, 64, 0.45], [31, 66, 0.4],
  [32, 62, 0.65], [33, 69, 0.5], [34, 71, 0.55], [35, 74, 0.6], [36, 76, 0.65], [37.5, 74, 0.45], [38, 71, 0.5], [39, 69, 0.45],
  [40, 71, 0.55], [42, 74, 0.6], [43, 76, 0.55], [44, 78, 0.7], [45.5, 76, 0.45], [46, 74, 0.55],
  [47, 76, 0.5], [48, 81, 0.75], [49, 78, 0.55], [50, 76, 0.55], [51, 74, 0.5], [52, 74, 0.7], [52.12, 69, 0.45], [52.24, 66, 0.4], [54, 62, 0.6],
];
const BASS = [[0, 38], [4, 45], [8, 38], [12, 43], [16, 38], [20, 45], [24, 43], [28, 45], [32, 38], [36, 40], [40, 43], [44, 45], [48, 38], [52, 38]];
const PAD = [[0, [50, 57, 62], 10], [8, [47, 54, 62], 9], [16, [50, 57, 66], 9], [24, [43, 55, 59], 9], [32, [50, 57, 64], 9], [40, [43, 55, 62], 9], [47.5, [50, 57, 66], 12]];

export class Sound {
  constructor(ctx) {
    this.ctx = ctx;
    const c = ctx, out = (this.master = c.createGain());
    out.gain.value = 0.82;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.22; comp.knee.value = 10;
    // 末级软限幅：无论叠加多少声部都不越过 ±0.9
    const clip = c.createWaveShaper(), cv = new Float32Array(2049);
    for (let i = 0; i < 2049; i++) { const x = (i / 1024 - 1) * 1.0; cv[i] = 0.88 * Math.tanh(x * 1.15); }
    clip.curve = cv; clip.oversample = '2x';
    out.connect(comp).connect(clip).connect(c.destination);
    this.rev = c.createConvolver(); this.rev.buffer = this.impulse(2.4);
    const rg = c.createGain(); rg.gain.value = 0.9; this.rev.connect(rg).connect(out);
    this.music = c.createGain(); this.music.gain.value = 0.5; this.music.connect(out);
    const ms = c.createGain(); ms.gain.value = 0.35; this.music.connect(ms).connect(this.rev);
    this.fx = c.createGain(); this.fx.gain.value = 0.9; this.fx.connect(out);
    const fs = c.createGain(); fs.gain.value = 0.28; this.fx.connect(fs).connect(this.rev);
    this.noise = this.makeNoise(2.5);
    this.plucks = new Map();
    this.idx = 0; this.cursor = -1;
    this.score = [
      ...MEL.map(([b, m, v]) => ({ t: 0.5 + b * BEAT, f: (w) => this.pluck(m, v, w) })),
      ...BASS.map(([b, m]) => ({ t: 0.5 + b * BEAT, f: (w) => this.pluck(m, 0.6, w) })),
      ...PAD.map(([b, ms2, d]) => ({ t: 0.5 + b * BEAT, f: (w) => this.pad(ms2, d * BEAT, w) })),
    ].sort((a, b) => a.t - b.t);
    this.water();
  }
  makeNoise(sec) {
    const b = this.ctx.createBuffer(1, sec * this.ctx.sampleRate, this.ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  impulse(sec) {
    const sr = this.ctx.sampleRate, b = this.ctx.createBuffer(2, sec * sr, sr);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0; for (let i = 0; i < d.length; i++) { const t = i / d.length; lp += ((Math.random() * 2 - 1) - lp) * (0.55 - 0.42 * t); d[i] = lp * (1 - t) ** 2.8 * 0.09; } }
    return b;
  }
  // 从影片时刻 t 重新开始排程
  seek(t) { this.idx = this.score.findIndex((n) => n.t >= t); if (this.idx < 0) this.idx = this.score.length; }
  schedule(t) { // 提前 0.25 秒把乐谱送入音频时钟
    while (this.idx < this.score.length && this.score[this.idx].t < t + 0.25) {
      const n = this.score[this.idx++], late = n.t - t;
      if (late > -0.35) n.f(this.ctx.currentTime + Math.max(0.005, late));
    }
  }
  env(node, w, a, peak, d, to = 0.0001) {
    node.gain.setValueAtTime(0.0001, w); node.gain.linearRampToValueAtTime(peak, w + a); node.gain.exponentialRampToValueAtTime(to, w + a + d);
  }
  /* 筝音：Karplus–Strong 离线算好每个音高的缓冲 */
  pluck(m, vel, w) {
    const c = this.ctx, sr = c.sampleRate;
    if (!this.plucks.has(m)) {
      const f = N(m), len = Math.floor(sr * (m < 50 ? 3.2 : 2.6)), b = c.createBuffer(1, len, sr), d = b.getChannelData(0), buf = new Float32Array(Math.floor(sr / f) + 1);
      let lp = 0; for (let i = 0; i < buf.length; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.55; buf[i] = lp; }
      const L = buf.length, damp = m < 50 ? 0.9975 : 0.9962; let k = 0, prev = 0, pk = 0;
      for (let i = 0; i < len; i++) {
        const a = buf[k], q = buf[(k + 1) % L], y = a;
        d[i] = y; const s = (a * 0.5 + q * 0.5) * damp; buf[k] = s + (prev - s) * 0.02; prev = s; k = (k + 1) % L; pk = Math.max(pk, Math.abs(y));
      }
      for (let i = 0; i < len; i++) d[i] = (d[i] / pk) * Math.min(1, i / 60) * Math.min(1, (len - i) / (sr * 0.3));
      this.plucks.set(m, { b, rate: (f * (L - 0.5)) / sr });
    }
    const { b, rate } = this.plucks.get(m), s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(), lp = c.createBiquadFilter();
    s.buffer = b; s.playbackRate.value = rate; g.gain.value = vel * 0.34; lp.type = 'lowpass'; lp.frequency.value = 2600 + vel * 2600; p.pan.value = m < 50 ? 0 : (m - 69) * 0.035;
    s.connect(lp).connect(g).connect(p).connect(this.music); s.start(w);
  }
  pad(ms, dur, w) {
    const c = this.ctx, g = c.createGain(), lp = c.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 780;
    g.gain.setValueAtTime(0, w); g.gain.linearRampToValueAtTime(0.06, w + 1.6); g.gain.setValueAtTime(0.06, w + dur * 0.7); g.gain.linearRampToValueAtTime(0, w + dur + 1.6);
    for (const m of ms) for (const det of [-4, 5]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = N(m); o.detune.value = det; o.connect(lp); o.start(w); o.stop(w + dur + 1.8); }
    lp.connect(g).connect(this.music);
  }
  /* 流水：带通噪声，音量随镜头远近变化 */
  water() {
    const c = this.ctx, mk = (f, q, v) => { const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; s.playbackRate.value = 0.9; const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = c.createGain(); g.gain.value = v; s.connect(b).connect(g).connect(this.wg); s.start(); return b; };
    this.wg = c.createGain(); this.wg.gain.value = 0; this.wg.connect(this.fx);
    mk(520, 0.7, 0.5); const b = mk(1500, 1.6, 0.32); mk(3400, 1.2, 0.1);
    const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 0.7; lg.gain.value = 420; l.connect(lg).connect(b.frequency); l.start();
  }
  setWater(v) { this.wg.gain.setTargetAtTime(v, this.ctx.currentTime, 0.25); }

  thud(w, f, d, v, pan = 0) { // 低频鼓体
    const c = this.ctx, o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan;
    o.frequency.setValueAtTime(f * 1.7, w); o.frequency.exponentialRampToValueAtTime(f, w + 0.06); this.env(g, w, 0.004, v, d); o.connect(g).connect(p).connect(this.fx); o.start(w); o.stop(w + d + 0.1);
  }
  tick(w, f, q, d, v, pan = 0) { // 木/石碰击
    const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan;
    s.buffer = this.noise; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; this.env(g, w, 0.001, v, d); s.connect(b).connect(g).connect(p).connect(this.fx); s.start(w, Math.random() * 2); s.stop(w + d + 0.05);
  }
  partials(w, f, list, v, pan = 0) { // 金属：非谐泛音叠加
    const c = this.ctx, p = c.createStereoPanner(); p.pan.value = pan; p.connect(this.fx);
    for (const [r, a, d] of list) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * r; o.detune.value = Math.random() * 6 - 3; this.env(g, w, 0.003, v * a, d); o.connect(g).connect(p); o.start(w); o.stop(w + d + 0.1); }
  }
  /* 由物理接触事件触发；slow：慢动作时音高随之降低；near：镜头与机关的亲近程度 */
  hit(e, near, slow) {
    const w = this.ctx.currentTime + 0.005, r = slow < 0.6 ? 0.72 : 1;
    if (e.type === 'lock') { this.tick(w, 950 * r, 5, 0.09, 0.85 * near); this.tick(w, 2300 * r, 8, 0.05, 0.4 * near); this.thud(w, 98 * r, 0.2, 0.42 * near); }
    else if (e.type === 'pawl') { this.tick(w, 2600 * r, 12, 0.045, 0.3 * near, -0.2); }
    else if (e.type === 'pin') { this.tick(w, 620 * r, 6, 0.06, 0.28 * near, 0.25); }
    else if (e.type === 'drum') { const v = Math.min(1, e.k / 1.9) * (0.35 + 0.65 * near); this.thud(w, 92, 0.55, 0.85 * v); this.thud(w, 146, 0.25, 0.3 * v); this.tick(w, 420, 1.2, 0.1, 0.45 * v); }
    else if (e.type === 'bell') { if (e.k > 0.9) this.partials(w, 261, [[0.5, 0.3, 4.2], [1, 0.34, 3.4], [1.19, 0.2, 2.6], [1.56, 0.13, 2.0], [2.0, 0.16, 1.7], [2.74, 0.08, 1.1], [3.76, 0.05, 0.7]], 0.62 * (0.3 + 0.7 * near), 0.2); }
    else if (e.type === 'ring') { this.partials(w, 1480, [[1, 0.2, 0.9], [1.51, 0.12, 0.6], [2.3, 0.1, 0.42], [3.1, 0.05, 0.25]], Math.min(0.5, 0.15 * e.k) * (0.25 + 0.75 * near), -0.3); }
  }
}
