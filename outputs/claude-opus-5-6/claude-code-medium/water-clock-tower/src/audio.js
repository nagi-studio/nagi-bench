// 声音:全部在运行时用 Web Audio 合成。撞击声由物理碰撞事件触发,配乐按片中时间编排。
const N = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Sound {
  constructor(ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ok = !!(ctx || AC);
    if (!this.ok) return;
    const c = (this.c = ctx || new AC());
    this.master = c.createGain(); this.master.gain.value = 0.95;
    const lim = c.createDynamicsCompressor();
    lim.threshold.value = -14; lim.knee.value = 10; lim.ratio.value = 8; lim.attack.value = 0.003; lim.release.value = 0.22;
    this.out = c.createGain(); this.out.gain.value = 0.8;
    this.master.connect(lim); lim.connect(this.out); this.out.connect(c.destination);
    this.music = c.createGain(); this.music.gain.value = 0.5; this.music.connect(this.master);
    this.fx = c.createGain(); this.fx.gain.value = 0.85; this.fx.connect(this.master);
    // 木楼混响
    const rv = c.createConvolver(); rv.buffer = this.impulse(2.4);
    this.rev = c.createGain(); this.rev.gain.value = 0.3; this.rev.connect(rv); rv.connect(this.master);
    this.noise = this.noiseBuf(2);
    this.plucks = new Map();
    this.last = {};
    this.muted = false;
    this.makeWater();
    this.score = buildScore();
  }
  get running() { return this.ok && this.c.state === 'running'; }
  resume() { return this.ok ? this.c.resume() : Promise.resolve(); }
  pause() { if (this.ok && this.c.state === 'running') this.c.suspend(); }
  setMuted(m) { this.muted = m; if (this.ok) this.out.gain.setTargetAtTime(m ? 0 : 0.8, this.c.currentTime, 0.05); }

  noiseBuf(sec) {
    const c = this.c, b = c.createBuffer(1, sec * c.sampleRate, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  impulse(sec) {
    const c = this.c, n = sec * c.sampleRate, b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch); let lp = 0;
      for (let i = 0; i < n; i++) { const t = i / n; lp += (Math.random() * 2 - 1 - lp) * (0.55 - 0.42 * t); d[i] = lp * Math.pow(1 - t, 3.2) * 0.5; }
    }
    return b;
  }
  // 拨弦(Karplus–Strong),古琴/筝的骨架
  pluckBuf(midi, dur = 3.2, bright = 0.5) {
    const key = midi + '|' + bright;
    if (this.plucks.has(key)) return this.plucks.get(key);
    const sr = this.c.sampleRate, n = Math.floor(sr * dur), b = this.c.createBuffer(1, n, sr), d = b.getChannelData(0);
    const f = N(midi), P = sr / f, len = Math.floor(P - 0.5), frac = P - 0.5 - len, line = new Float32Array(len + 1);
    let lp = 0;
    for (let i = 0; i <= len; i++) { lp += (Math.random() * 2 - 1 - lp) * bright; line[i] = lp; }
    const damp = Math.pow(0.001, 1 / (f * dur * 0.95));
    let k = 0, ap = 0, pk = 0, px = 0, py = 0;
    for (let i = 0; i < n; i++) {
      const j = (k + 1) % (len + 1), a = line[k] * (1 - frac) + line[j] * frac;
      const v = (a + ap) * 0.5 * damp; ap = a; line[k] = v; k = j;
      py = v - px + 0.995 * py; px = v; d[i] = py; pk = Math.max(pk, Math.abs(py));
    }
    const fade = Math.floor(sr * 0.08);
    for (let i = 0; i < n; i++) d[i] = (d[i] / pk) * 0.8 * Math.min(1, i / 40) * Math.min(1, (n - i) / fade);
    this.plucks.set(key, b);
    return b;
  }
  node(g, pan, dest, send) {
    const c = this.c, a = c.createGain(), p = c.createStereoPanner(); p.pan.value = pan; a.gain.value = g;
    a.connect(p); p.connect(dest);
    if (send) { const s = c.createGain(); s.gain.value = send; p.connect(s); s.connect(this.rev); }
    return a;
  }
  pluck(t, midi, v, pan = 0, bright = 0.45, dur = 3.2) {
    const s = this.c.createBufferSource(); s.buffer = this.pluckBuf(midi, dur, bright);
    s.connect(this.node(v, pan, this.music, 0.6)); s.start(t);
  }
  xiao(t, midi, dur, v) { // 箫:正弦 + 气声 + 颤音
    const c = this.c, f = N(midi), g = this.node(0, 0.15, this.music, 0.9);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.16); g.gain.setValueAtTime(v, t + Math.max(0.17, dur - 0.25)); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.15);
    const vib = c.createOscillator(), vg = c.createGain(); vib.frequency.value = 5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * 0.007, t + 0.6); vib.connect(vg);
    for (const [k, a] of [[1, 1], [2, 0.22], [3, 0.09]]) {
      const o = c.createOscillator(), og = c.createGain(); o.frequency.setValueAtTime(f * k * 0.985, t); o.frequency.linearRampToValueAtTime(f * k, t + 0.12); og.gain.value = a; vg.connect(o.frequency); o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.2);
    }
    const n = c.createBufferSource(), bp = c.createBiquadFilter(), ng = c.createGain(); n.buffer = this.noise; n.loop = true; bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 6; ng.gain.value = 0.25; n.connect(bp); bp.connect(ng); ng.connect(g); n.start(t); n.stop(t + dur + 0.2);
    vib.start(t); vib.stop(t + dur + 0.2);
  }
  pad(t, midi, dur, v) {
    const c = this.c, g = this.node(0, 0, this.music, 0.5), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(1.6, dur * 0.4)); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    for (const d of [-0.05, 0.05, 12]) { const o = c.createOscillator(); o.type = d === 12 ? 'sine' : 'triangle'; o.frequency.value = N(midi + d); o.connect(lp); o.start(t); o.stop(t + dur + 0.05); }
  }
  thump(t, v) { this.tone(t, 74, 42, 0.32, v, this.music, 0.3); }
  tone(t, f0, f1, dur, v, dest, send = 0.2, type = 'sine', pan = 0) {
    const c = this.c, o = c.createOscillator(), g = this.node(0, pan, dest, send); o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o.start(t); o.stop(t + dur + 0.02);
  }
  burst(t, freq, q, dur, v, send = 0.2, pan = 0, type = 'bandpass') {
    const c = this.c, n = c.createBufferSource(), f = c.createBiquadFilter(), g = this.node(0, pan, this.fx, send); n.buffer = this.noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f); f.connect(g); n.start(t, Math.random()); n.stop(t + dur + 0.02);
  }

  // —— 物理事件 → 声音 ——
  makeWater() {
    const c = this.c; this.waterG = c.createGain(); this.waterG.gain.value = 0;
    for (const [f, q, a] of [[520, 0.7, 0.5], [1500, 0.9, 0.34], [3400, 0.8, 0.12]]) {
      const n = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
      n.buffer = this.noise; n.loop = true; n.playbackRate.value = 0.8 + Math.random() * 0.4; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = a;
      l.frequency.value = 0.7 + Math.random() * 2.4; lg.gain.value = f * 0.25; l.connect(lg); lg.connect(b.frequency); l.start();
      n.connect(b); b.connect(g); g.connect(this.waterG); n.start(0, Math.random());
    }
    this.waterG.connect(this.fx);
  }
  water(level) { if (this.running) this.waterG.gain.setTargetAtTime(level, this.c.currentTime, 0.25); }
  hit(kind, v, near, when) {
    if (!this.running && when === undefined) return;
    const t = when ?? this.c.currentTime + 0.005, gap = { tick: 0.16, fork: 0.25, gu: 0.09, zhong: 0.2, ling: 0.3 }[kind];
    if (t - (this.last[kind] ?? -9) < gap) return;
    this.last[kind] = t;
    if (kind === 'tick') { // 木与铁相碰:"咔"
      const a = 0.12 + 0.5 * near;
      this.burst(t, 2300, 3, 0.05, a * 0.55, 0.25, -0.2); this.burst(t, 820, 5, 0.1, a * 0.9, 0.3, -0.2);
      this.tone(t, 235, 128, 0.16, a * 0.5, this.fx, 0.3, 'triangle', -0.2);
    } else if (kind === 'fork') this.tone(t, 170, 110, 0.12, 0.12 * near, this.fx, 0.2, 'triangle');
    else {
      const p = 0.3 + 0.7 * near, s = Math.min(1, 0.55 + v / 16);
      if (kind === 'gu') { this.tone(t, 168, 74, 0.6, 0.62 * p * s, this.fx, 0.4); this.tone(t, 260, 150, 0.16, 0.2 * p * s, this.fx, 0.2, 'triangle'); this.burst(t, 420, 1.2, 0.07, 0.3 * p * s, 0.3); }
      if (kind === 'zhong') for (const [r, a, d] of [[1, 0.3, 4.2], [1.19, 0.12, 3.2], [1.5, 0.1, 2.4], [2.0, 0.14, 2.2], [2.52, 0.08, 1.5], [2.98, 0.05, 1.0], [4.1, 0.03, 0.6]]) { const f = 293.7 * r; this.tone(t, f * 1.002, f, d, a * p * s, this.fx, 0.5, 'sine', 0.25); this.tone(t, f * 1.006, f * 1.005, d * 0.8, a * 0.35 * p * s, this.fx, 0.3, 'sine', 0.25); }
      if (kind === 'ling') for (let i = 0; i < 7; i++) { const q = t + i * 0.085, e = (1 - i * 0.1) * 0.085 * p; for (const [f, a] of [[2093, 1], [3142, 0.6], [4920, 0.35], [6720, 0.18]]) this.tone(q, f * (i % 2 ? 1.012 : 1), f, 0.42, e * a, this.fx, 0.35, 'sine', -0.25); }
    }
  }

  // —— 配乐:随片中时间前瞻排程 ——
  schedule(film, playing) {
    if (!this.running || !playing) return;
    const now = this.c.currentTime;
    while (this.score.i < this.score.length && this.score[this.score.i].t < film + 0.25) {
      const e = this.score[this.score.i++], at = now + (e.t - film);
      if (at < now - 0.12) { if (e.k !== 'pad' || e.t + e.d < film + 1) continue; this.pad(now, e.m, e.t + e.d - film, e.v); continue; }
      this.play(e, Math.max(at, now + 0.005));
    }
  }
  play(e, t) {
    if (e.k === 'pluck') this.pluck(t, e.m, e.v, e.p, e.b);
    else if (e.k === 'xiao') this.xiao(t, e.m, e.d, e.v);
    else if (e.k === 'pad') this.pad(t, e.m, e.d, e.v);
    else this.thump(t, e.v);
  }
  /** 预先算好拨弦采样,避免播放中卡顿 */
  warm() { if (this.ok) for (const e of this.score) if (e.k === 'pluck') this.pluckBuf(e.m, 3.2, e.b); }
  rewind() { if (this.ok) { this.score.i = 0; this.last = {}; } }
  // 重播时让正在响的长音尽快退场
  hush() { if (this.ok) { const g = this.music.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(0, t, 0.05); g.setTargetAtTime(0.5, t + 0.35, 0.05); } }
}

// D 宫五声:D E F# A B。开片悠远,擒纵段屏息,节拍段渐密,收束回主题
function buildScore() {
  const s = [], B = 0.75;
  const pl = (t, m, v = 0.3, p = 0, b = 0.45) => s.push({ k: 'pluck', t, m, v, p, b });
  const xi = (t, m, d, v = 0.12) => s.push({ k: 'xiao', t, m, d, v });
  const pd = (t, m, d, v = 0.09) => s.push({ k: 'pad', t, m, d, v });
  const dr = (t, v = 0.3) => s.push({ k: 'thump', t, v });
  // 0–4.5 引子
  pd(0, 38, 5.2, 0.1); pd(0, 45, 5.2, 0.06);
  pl(0.15, 38, 0.42); pl(0.4, 50, 0.3, -0.2); pl(0.65, 57, 0.28, 0.2);
  xi(0.75, 69, 1.4); xi(2.25, 71, 0.7); xi(3.0, 74, 1.3);
  [[1.5, 62], [2.25, 66], [3.0, 57], [3.375, 62], [3.75, 69], [4.125, 64]].forEach(([t, m], i) => pl(t, m, 0.2, i % 2 ? 0.3 : -0.3));
  // 4.5–7.5 流水:轻快的分解和弦
  pd(4.5, 43, 3.4, 0.08);
  [62, 66, 69, 74, 71, 69, 66, 64].forEach((m, i) => pl(4.5 + i * B / 2, m, 0.17 + 0.03 * (i % 4 === 0), Math.sin(i) * 0.4, 0.6));
  pl(4.5, 43, 0.34); pl(6.0, 45, 0.3);
  // 7.5–15.375 屏息:把听觉让给水声与"咔"
  pd(7.5, 35, 8, 0.11); pd(8.5, 42, 6.8, 0.05);
  [[7.5, 47], [9.0, 54], [9.75, 59], [11.25, 57], [12.375, 62], [12.75, 66], [14.25, 47], [15.0, 54]].forEach(([t, m], i) => pl(t, m, 0.24, i % 2 ? 0.25 : -0.25, 0.35));
  // 15.375–22.125 节拍渐密,跟着力往上走
  const t0 = 15.375;
  pd(t0, 38, 3.4, 0.09); pd(t0 + 3, 43, 4.2, 0.09);
  for (let i = 0; i < 18; i++) {
    const t = t0 + i * B / 2;
    if (i % 2 === 0) dr(t, i % 4 === 0 ? 0.34 : 0.18);
    pl(t, [62, 69, 66, 69, 62, 71, 66, 69, 67, 71, 74, 71, 67, 74, 76, 74, 71, 69][i], 0.17, i % 2 ? 0.35 : -0.35, 0.6);
    if (i % 4 === 0) pl(t, [38, 35, 43, 43, 45][i / 4], 0.36);
  }
  xi(t0 + 1.5, 74, 1.3, 0.1); xi(t0 + 3, 71, 0.7, 0.1); xi(t0 + 3.75, 74, 0.7, 0.1); xi(t0 + 4.5, 76, 0.7, 0.1); xi(t0 + 5.25, 78, 1.4, 0.11);
  // 22.125–30.375 木人:留出空间给铃、鼓、钟
  pd(22.125, 38, 8.4, 0.08);
  [[22.125, 50], [22.875, 57], [23.625, 62], [24.75, 54], [25.5, 57], [26.625, 59], [27.375, 50], [28.125, 57], [28.875, 62], [29.625, 64]].forEach(([t, m], i) => pl(t, m, 0.18, i % 2 ? 0.3 : -0.3, 0.4));
  // 30.375–35 收束
  const e = 30.375;
  pd(e, 43, 1.8, 0.1); pd(e + 1.5, 38, 6, 0.12); pd(e + 1.5, 45, 6, 0.07);
  xi(e, 78, 0.72, 0.13); xi(e + 0.75, 76, 0.72, 0.13); xi(e + 1.5, 74, 2.6, 0.14);
  [[0, 43], [0.375, 59], [0.75, 62], [1.125, 67], [1.5, 38], [1.7, 50], [1.9, 57], [2.1, 62], [2.3, 66], [2.5, 69], [2.7, 74]].forEach(([t, m], i) => pl(e + t, m, i === 4 ? 0.4 : 0.24, i % 2 ? 0.25 : -0.25));
  dr(e + 1.5, 0.4); pl(34.2, 50, 0.22, 0.1);
  s.sort((a, b) => a.t - b.t);
  s.i = 0;
  return s;
}
