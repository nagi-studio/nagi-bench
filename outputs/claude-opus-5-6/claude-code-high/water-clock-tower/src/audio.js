// 全部声音在运行时用 Web Audio 合成：拨弦（Karplus–Strong）、箫、低音持续音、水声、木击、鼓、钟、铃。
// 机械音效由物理碰撞事件触发；配乐的小节线对齐“天关锁止”的时刻——音乐跟着这台钟的节拍走。
const D = 146.832; // D3
const st = (n) => D * Math.pow(2, n / 12);
const BAR = 2.05;
const LOCKS = [-0.45, 1.60, 3.56, 5.67, 7.66, 9.73, 11.80, 13.97, 16.03, 18.14, 20.16, 22.27, 24.20, 26.23, 28.25, 30.30, 32.35, 34.4]; // 第 -1 小节起
const at = (bar, beat = 0) => {
  const x = Math.max(0, bar + beat / 4 + 1), i = Math.min(LOCKS.length - 2, Math.floor(x));
  return LOCKS[i] + (LOCKS[i + 1] - LOCKS[i]) * (x - i);
};

// —— 谱 ——  [影片时间, 声部, 半音(相对 D3), 力度, 时值]
function score() {
  const N = [];
  const pl = (b, bt, n, v = 0.5) => N.push([at(b, bt), 'pluck', n, v, 0]);
  const fl = (b, bt, n, d, v = 0.5) => N.push([at(b, bt), 'xiao', n, v, d]);
  const pad = (b, ns, d = 2, v = 0.5) => ns.forEach((n) => N.push([at(b), 'pad', n, v, d * BAR]));
  // 开场：散板
  N.push([0.35, 'pluck', 0, 0.55, 0], [0.52, 'pluck', 7, 0.5, 0], [0.68, 'pluck', 12, 0.55, 0], [0.84, 'pluck', 16, 0.5, 0]);
  pad(-0.7, [-12, -5, 0], 1.9, 0.5);
  pl(0, 0, 19, 0.55); pl(0, 1.5, 21, 0.4); pl(0, 2, 19, 0.5); pl(0, 3, 16, 0.45);
  pl(1, 0, 14, 0.5); pl(1, 1, 12, 0.4); pl(1, 2, 7, 0.45); pl(1, 3, 9, 0.4);
  // 水：高音区滴落
  pad(1, [-12, -5, 4], 2, 0.45); pad(3, [-15, -3, 4], 1, 0.45);
  [[24, 19, 21, 16], [19, 16, 21, 24], [21, 16, 19, 14], [16, 12, 14, 19]].forEach((r, i) => r.forEach((n, j) => pl(2 + (i >> 1), (i % 2) * 2 + j * 0.5, n, j ? 0.24 : 0.36)));
  pl(2, 0, 0, 0.4); pl(3, 0, -3, 0.4);
  // 慢镜头：抽空，只留长音与低脉冲
  pad(4, [-15, -3, 2], 1, 0.6); pad(5, [-17, -5, 2], 1, 0.6);
  pl(4, 0, 9, 0.35); pl(4, 2, 14, 0.32); pl(5, 0, 7, 0.35); pl(5, 2, 12, 0.32); pl(5, 3, 14, 0.36);
  for (const b of [4, 4.5, 5, 5.5]) N.push([at(b), 'pulse', 0, 0.5, 0]);
  // 齿轮：跑动的分解和弦
  const run = (b, r, v = 0.4) => r.forEach((n, j) => pl(b, j * 0.5, n, j % 4 ? v * 0.7 : v));
  pad(6, [-12, 0, 7], 1, 0.4); pad(7, [-7, -3, 5], 1, 0.4);
  run(6, [0, 7, 12, 16, 12, 7, 12, 19]); run(7, [-7, 5, 9, 12, 9, 5, 9, 14]);
  // 木人：箫主旋律
  pad(8, [-12, 0, 7], 1, 0.4); pad(9, [-15, -3, 4], 1, 0.4); pad(10, [-17, -5, 2], 1, 0.4);
  run(8, [0, 7, 12, 7, 0, 7, 12, 7], 0.3); run(9, [-3, 4, 9, 4, -3, 4, 9, 4], 0.3); run(10, [-5, 2, 7, 2, -5, 2, 7, 9], 0.3);
  fl(8, 0, 19, 1.0, 0.5); fl(8, 2, 21, 0.45, 0.42); fl(8, 3, 24, 0.5, 0.48);
  fl(9, 0, 21, 0.95, 0.5); fl(9, 2, 19, 0.45, 0.42); fl(9, 3, 16, 0.5, 0.44);
  fl(10, 0, 14, 0.7, 0.46); fl(10, 1.5, 16, 0.25, 0.4); fl(10, 2, 19, 0.95, 0.5);
  // 上天：一路上行
  pad(11, [-7, 5, 12], 1, 0.5); pad(12, [-5, 7, 14], 1, 0.52);
  run(11, [5, 9, 12, 17, 21, 24, 21, 24], 0.34); run(12, [7, 14, 19, 21, 26, 24, 26, 31], 0.36);
  fl(11, 0, 24, 1.8, 0.4); fl(12, 0, 26, 1.8, 0.42);
  // 收束
  pad(13, [-12, 0, 7, 16], 1, 0.55); pad(14, [-24, -12, 0, 7, 16], 1.0, 0.55);
  run(13, [0, 7, 12, 16, 7, 14, 19, 21], 0.38);
  fl(13, 0, 28, 0.9, 0.5); fl(13, 2, 26, 0.45, 0.45); fl(13, 3, 21, 0.5, 0.46); fl(14, 0, 24, 1.9, 0.5);
  [0, 7, 12, 16, 19, 24].forEach((n, i) => N.push([at(14) + i * 0.055, 'pluck', n, 0.5, 0]));
  return N.sort((a, b) => a[0] - b[0]);
}

export class Sound {
  constructor(ctx = null) {
    this.score = score(); this.ptr = 0; this.last = {}; this.running = false; this.ready = false; this.voices = new Set();
    if (ctx) { this.ctx = ctx; this.build(); this.running = true; }
  }
  now() { return this.fixed ?? this.ctx.currentTime; }
  make() {
    if (this.ctx) return;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    this.ctx = new C({ latencyHint: 'interactive' });
    this.build();
  }
  async tryAuto() {
    try {
      this.make(); if (!this.ctx) return true;
      await Promise.race([this.ctx.resume(), new Promise((r) => setTimeout(r, 250))]);
      this.running = this.ctx.state === 'running';
    } catch { this.running = false; }
    return this.running;
  }
  async unlock() {
    this.make(); if (!this.ctx) return false;
    await this.ctx.resume(); this.running = this.ctx.state === 'running';
    return this.running;
  }
  suspend() { if (this.running) this.ctx.suspend(); }
  resume() { if (this.running) this.ctx.resume(); }

  build() {
    const c = this.ctx, sr = c.sampleRate;
    const gain = (v, to) => { const g = c.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
    // 总线：压缩 → 限幅 → 软削顶，任何情况下峰值都低于满刻度
    const clip = c.createWaveShaper(), curve = new Float32Array(4097);
    for (let i = 0; i < 4097; i++) { const x = (i / 2048 - 1) * 1.5; curve[i] = 0.84 * Math.tanh(x / 0.84 * 0.98); }
    clip.curve = curve; clip.oversample = '2x';
    const pre = gain(1 / 1.5, clip); clip.connect(c.destination);
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -5; lim.ratio.value = 20; lim.knee.value = 2; lim.attack.value = 0.002; lim.release.value = 0.12; lim.connect(pre);
    const cmp = c.createDynamicsCompressor(); cmp.threshold.value = -18; cmp.ratio.value = 2.5; cmp.knee.value = 12; cmp.attack.value = 0.012; cmp.release.value = 0.25; cmp.connect(lim);
    this.master = gain(0.9, cmp);
    this.music = gain(0.62, this.master); this.fx = gain(0.95, this.master);
    // 混响：衰减噪声脉冲
    const len = Math.floor(sr * 2.4), ir = c.createBuffer(2, len, sr);
    let s = 99; const R = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 2147483648 - 1; };
    this.R = R;
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); let lp = 0; for (let i = 0; i < len; i++) { const t = i / sr; const k = 0.25 + 0.6 * Math.exp(-t * 2.2); lp += (R() - lp) * k; d[i] = lp * Math.exp(-t * 2.7) * Math.min(1, t * 90); } }
    const rv = c.createConvolver(); rv.buffer = ir; rv.connect(gain(0.55, this.master));
    this.mSend = gain(0.36, rv); this.fSend = gain(0.26, rv);
    this.music.connect(this.mSend); this.fx.connect(this.fSend);
    // 噪声
    const nb = c.createBuffer(1, sr * 3, sr), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = R(); this.noise = nb;
    // 水：带通噪声流 + 随机水滴颗粒
    const wb = c.createBuffer(2, sr * 5, sr);
    for (let ch = 0; ch < 2; ch++) {
      const d = wb.getChannelData(ch); let a = 0, b = 0;
      for (let i = 0; i < d.length; i++) { const n = R(); a += (n - a) * 0.22; b += (a - b) * 0.035; d[i] = (a - b) * 0.32; }
      for (let k = 0; k < 420; k++) {                       // 气泡：上滑的短正弦
        const p = Math.floor((R() * 0.5 + 0.5) * (d.length - 5000)), f = 420 + (R() * 0.5 + 0.5) ** 2 * 1700, v = 0.02 + (R() * 0.5 + 0.5) ** 3 * 0.17, dur = 0.015 + (R() * 0.5 + 0.5) * 0.05, L = Math.floor(dur * sr);
        let ph = 0; for (let i = 0; i < L; i++) { const u = i / L; ph += (2 * Math.PI * f * (1 + u * 0.35)) / sr; d[p + i] += Math.sin(ph) * v * Math.exp(-u * 4.5) * Math.min(1, u * 14); }
      }
      const X = Math.floor(sr * 0.05); for (let i = 0; i < X; i++) { const u = i / X; d[i] = d[i] * u + d[d.length - X + i] * (1 - u); }
    }
    this.water = c.createBufferSource(); this.water.buffer = wb; this.water.loop = true; this.water.loopEnd = 4.95;
    this.wLp = c.createBiquadFilter(); this.wLp.type = 'lowpass'; this.wLp.frequency.value = 5200;
    this.wG = gain(0, this.fx); this.water.connect(this.wLp).connect(this.wG); this.water.start();
    // 拨弦采样按需生成
    this.ks = new Map();
    this.ready = true;
  }
  string(n) {
    if (this.ks.has(n)) return this.ks.get(n);
    const c = this.ctx, sr = c.sampleRate, f = st(n), P = sr / f, Li = Math.floor(P - 0.5), fr = P - 0.5 - Li, len = Math.floor(sr * 2.6), b = c.createBuffer(1, len, sr), d = b.getChannelData(0);
    const line = new Float32Array(Li + 1); let lp = 0;
    for (let i = 0; i <= Li; i++) { lp += (this.R() - lp) * 0.55; line[i] = lp; }
    const pk = Math.floor(Li * 0.17), src = line.slice(); for (let i = 0; i <= Li; i++) line[i] = src[i] - src[(i + pk) % (Li + 1)];
    const dec = Math.pow(0.001, 1 / (f * (n > 14 ? 1.8 : 2.8))); let p = 0, prev = 0;
    for (let i = 0; i < len; i++) { const q = (p + 1) % (Li + 1), x = line[p] * (1 - fr) + line[q] * fr; d[i] = x; line[p] = dec * (0.5 * x + 0.5 * prev); prev = x; p = q; }
    let m = 0; for (let i = 0; i < len; i++) m = Math.max(m, Math.abs(d[i])); const F = sr * 0.3; for (let i = 0; i < len; i++) d[i] *= (0.8 / m) * Math.min(1, (len - i) / F) * Math.min(1, i / 40);
    this.ks.set(n, b); return b;
  }
  keep(node, stop) { this.voices.add(node); node.onended = () => this.voices.delete(node); node.stop(stop); }
  env(t, a, peak, d, to, end = 0.0001) { const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(end, t + a + d); g.connect(to); return g; }
  osc(type, f, t, dur, to) { const o = this.ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(to); o.start(t); this.keep(o, t + dur); return o; }
  burst(t, dur, to, off = 0) { const s = this.ctx.createBufferSource(); s.buffer = this.noise; s.connect(to); s.start(t, off + (this.R() * 0.5 + 0.5) * 2); this.keep(s, t + dur); return s; }
  filt(type, f, q, to) { const b = this.ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }

  // —— 乐器 ——
  play(v, n, t, vel, dur) {
    const c = this.ctx, M = this.music;
    if (v === 'pluck') {
      const s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner(); s.buffer = this.string(n); g.gain.value = vel * 0.62; p.pan.value = Math.max(-0.5, Math.min(0.5, (n - 10) / 34));
      s.connect(this.filt('lowpass', 1500 + vel * 6500, 0.3, g)); g.connect(p).connect(M); s.start(t); this.keep(s, t + 2.6);
    } else if (v === 'xiao') {
      const f = st(n), g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * 0.20, t + 0.09); g.gain.setValueAtTime(vel * 0.20, t + Math.max(0.1, dur - 0.08)); g.gain.linearRampToValueAtTime(0, t + dur + 0.22); g.connect(M);
      const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5.1; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.006, t + 0.45); vib.connect(vg); vib.start(t); this.keep(vib, t + dur + 0.25);
      for (const [k, a, ty] of [[1, 0.9, 'sine'], [2, 0.20, 'sine'], [3, 0.08, 'sine']]) { const h = c.createGain(); h.gain.value = a; h.connect(g); const o = this.osc(ty, f * k, t, dur + 0.25, h); if (k === 1) { o.frequency.setValueAtTime(f * 0.982, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.07); } vg.connect(o.frequency); }
      const ng = c.createGain(); ng.gain.value = 0.35; ng.connect(g); this.burst(t, dur + 0.2, this.filt('bandpass', f * 2, 3, ng));
    } else if (v === 'pad') {
      const f = st(n), g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * 0.10, t + Math.min(0.7, dur * 0.35)); g.gain.setValueAtTime(vel * 0.10, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur + 0.6);
      const lp = this.filt('lowpass', 520 + n * 14, 0.4, g); g.connect(M);
      for (const dt of [-4, 4]) { const o = this.osc('sawtooth', f, t, dur + 0.65, lp); o.detune.value = dt; }
      const sg = c.createGain(); sg.gain.value = 0.8; sg.connect(g); this.osc('sine', f, t, dur + 0.65, sg);
    } else if (v === 'pulse') {
      const g = this.env(t, 0.012, vel * 0.5, 0.42, M); const o = this.osc('sine', 74, t, 0.5, g); o.frequency.exponentialRampToValueAtTime(46, t + 0.25);
    }
  }
  modal(t, modes, vel, to) { for (const [f, a, d] of modes) this.osc('sine', f, t, d + 0.02, this.env(t, 0.0015, a * vel, d, to)); }

  // —— 机械音效：由物理事件触发 ——
  event(e, F, sp) {
    if (!this.running || !this.ready) return;
    const t = this.now() + 0.012, X = this.fx, r = 0.72 + 0.28 * sp, far = F < 4 ? 0.35 : F > 17 ? 0.42 : 1;
    if (e.type === 'lock') {
      const v = far * (F > 8.4 && F < 12.2 ? 0.70 : 0.48);
      this.modal(t, [[392 * r, 0.30, 0.12], [655 * r, 0.22, 0.09], [1130 * r, 0.12, 0.05], [168 * r, 0.42, 0.16], [2310 * r, 0.045, 0.22]], v, X);
      this.burst(t, 0.05, this.filt('bandpass', 1700 * r, 1.2, this.env(t, 0.001, 0.34 * v, 0.04, X)));
      this.modal(t + 0.062 / sp, [[720 * r, 0.12, 0.06], [1260 * r, 0.07, 0.04]], v, X);     // 右天锁落下的轻响
    } else if (e.type === 'go') {
      const v = far * 0.5;
      this.modal(t, [[255 * r, 0.20, 0.10], [840 * r, 0.09, 0.05]], v, X);
      const n = 6; for (let i = 0; i < n; i++) this.modal(t + (0.12 + i * 0.11 - i * i * 0.004) / sp, [[(980 + (i % 2) * 130) * r, 0.05, 0.035], [430 * r, 0.05, 0.05]], v, X);
      this.burst(t, 0.7 / sp, this.filt('bandpass', 210, 2.2, this.env(t, 0.15 / sp, 0.16 * v, 0.55 / sp, X)));           // 木轴吱呀
    } else if (e.type === 'drum') {
      const g = this.env(t, 0.002, 0.78, 0.62, X), o = this.osc('sine', 168, t, 0.7, g); o.frequency.exponentialRampToValueAtTime(76, t + 0.10); o.frequency.exponentialRampToValueAtTime(62, t + 0.6);
      this.modal(t, [[205, 0.26, 0.22], [312, 0.13, 0.13]], 1, X);
      this.burst(t, 0.09, this.filt('lowpass', 1500, 0.5, this.env(t, 0.001, 0.36, 0.07, X)));
    } else if (e.type === 'bell') {
      const f = 587.3; this.modal(t, [[f * 0.5, 0.10, 3.2], [f, 0.20, 2.6], [f * 1.19, 0.12, 2.1], [f * 1.51, 0.07, 1.6], [f * 2.01, 0.10, 1.4], [f * 2.74, 0.055, 0.9], [f * 3.76, 0.035, 0.5]], 0.85, X);
      this.modal(t, [[f * 1.004, 0.07, 2.4]], 0.85, X); this.burst(t, 0.03, this.filt('highpass', 2500, 0.5, this.env(t, 0.001, 0.12, 0.02, X)));
    } else if (e.type === 'chime') {
      for (let i = 0; i < 5; i++) { const tt = t + i * 0.105 + (i % 2) * 0.018, v = 0.62 * Math.pow(0.76, i); this.modal(tt, [[2349, 0.10, 0.55], [2349 * 1.007, 0.06, 0.5], [3840, 0.07, 0.36], [5230, 0.035, 0.2]], v, X); }
    }
  }
  update(F, dF, near, sim, sp) {
    if (!this.running || !this.ready) return;
    const t = this.now(), look = Math.max(0.22, dF * 1.6);
    this.wG.gain.setTargetAtTime(near * 0.62, t, 0.12);
    this.wLp.frequency.setTargetAtTime(900 + 5200 * near * (0.35 + 0.65 * sp), t, 0.12);
    this.water.playbackRate.setTargetAtTime(0.62 + 0.38 * sp, t, 0.08);
    for (; this.ptr < this.score.length && this.score[this.ptr][0] < F + look; this.ptr++) {
      const [ft, v, n, vel, dur] = this.score[this.ptr];
      if (ft < F - 0.12) continue;
      this.play(v, n, t + Math.max(0.005, ft - F), vel, dur);
    }
  }
  restart() {
    this.ptr = 0;
    for (const v of this.voices) { try { v.onended = null; v.stop(); } catch { /* 已停止 */ } }
    this.voices.clear();
  }
}
