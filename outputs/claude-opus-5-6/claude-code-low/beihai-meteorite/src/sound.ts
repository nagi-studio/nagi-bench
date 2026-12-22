import type { SoundCue, WebAudioCueBus } from "@agentbench/cinematic-player";

/**
 * 声音设计：全部由 Web Audio 节点实时合成。
 * 物理规则：真空镜头里只有三种声音——航天服内部（呼吸、风扇、警报、无线电底噪）、
 * 经由身体接触传导的闷震（带 thud / creak），以及配乐性质的低音铺底。铆钉射出本身永远无声。
 */
type Ctx = BaseAudioContext;
type Params = Record<string, any>;
type Synth = (ac: Ctx, out: AudioNode, t0: number, dur: number, offset: number, p: Params) => void;

const noiseCache = new WeakMap<Ctx, AudioBuffer>();
function noiseBuf(ac: Ctx) {
  let b = noiseCache.get(ac);
  if (!b) {
    b = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate);
    const d = b.getChannelData(0);
    let s = 1234567;
    for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = (s / 0x3fffffff) - 1; }
    noiseCache.set(ac, b);
  }
  return b;
}
const irCache = new WeakMap<Ctx, Record<string, AudioBuffer>>();
/** 程序生成的脉冲响应：混凝土地下室有密集早期反射与长尾。 */
function impulse(ac: Ctx, kind: "concrete" | "hall") {
  const store = irCache.get(ac) ?? {};
  irCache.set(ac, store);
  if (store[kind]) return store[kind];
  const len = kind === "concrete" ? 2.4 : 4.5, b = ac.createBuffer(2, Math.floor(len * ac.sampleRate), ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    let lp = 0, s = 99 + ch * 77;
    for (let i = 0; i < d.length; i++) {
      const t = i / ac.sampleRate;
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      const n = s / 0x3fffffff - 1, a = 0.25 + 0.75 * Math.exp(-t * (kind === "concrete" ? 3 : 2));
      lp += (n - lp) * a;
      d[i] = lp * Math.exp(-t * (kind === "concrete" ? 3.1 : 1.5)) * 0.5;
    }
    if (kind === "concrete") for (let k = 1; k < 14; k++) {
      const at = Math.floor((0.006 * k + 0.0031 * ((k * 7 + ch * 3) % 5)) * ac.sampleRate);
      for (let j = 0; j < 40; j++) d[at + j] += (k % 2 ? 1 : -1) * (0.9 / Math.sqrt(k)) * (1 - j / 40);
    }
  }
  return (store[kind] = b);
}

const env = (ac: Ctx, out: AudioNode, t: number, a: number, peak: number, d: number) => {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  g.connect(out);
  return g;
};
const hold = (ac: Ctx, out: AudioNode, t0: number, dur: number, off: number, level: number, fin = 0.8, fout = 1) => {
  const g = ac.createGain(), left = Math.max(0.1, dur - off);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(level, t0 + Math.min(left * 0.5, off > 0 ? 0.25 : fin));
  g.gain.setValueAtTime(level, t0 + Math.max(left * 0.5, left - fout));
  g.gain.linearRampToValueAtTime(0, t0 + left);
  g.connect(out);
  return g;
};
const filt = (ac: Ctx, out: AudioNode, type: BiquadFilterType, f: number, q = 0.7) => {
  const b = ac.createBiquadFilter();
  b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(out);
  return b;
};
const osc = (ac: Ctx, out: AudioNode, type: OscillatorType, f: number, t: number, d: number) => {
  const o = ac.createOscillator();
  o.type = type; o.frequency.setValueAtTime(f, t); o.connect(out); o.start(t); o.stop(t + d);
  return o;
};
const noise = (ac: Ctx, out: AudioNode, t: number, d: number, rate = 1) => {
  const s = ac.createBufferSource();
  s.buffer = noiseBuf(ac); s.loop = true; s.playbackRate.value = rate; s.connect(out);
  s.start(t, (t * 0.37) % 2.5); s.stop(t + d);
  return s;
};
const gainNode = (ac: Ctx, out: AudioNode, v: number) => { const g = ac.createGain(); g.gain.value = v; g.connect(out); return g; };
const reverb = (ac: Ctx, out: AudioNode, kind: "concrete" | "hall", wet: number) => {
  const c = ac.createConvolver();
  c.buffer = impulse(ac, kind);
  c.connect(gainNode(ac, out, wet));
  return c;
};
/** 在持续音中按间隔调度重复事件，兼容从中间恢复。 */
const every = (dur: number, off: number, step: number, first: number, fn: (at: number, i: number) => void) => {
  for (let i = 0, t = first; t < dur; i++, t = first + i * step) if (t >= off) fn(t - off, i);
};

const SYNTHS: Record<string, Synth> = {
  /** 头盔内的呼吸：吸短、呼长，rate 为每分钟次数，end 可使其渐弱。 */
  breath(ac, out, t0, dur, off, p) {
    const period = 60 / (p.rate ?? 14), vol = p.vol ?? 0.3;
    every(dur, off, period, p.first ?? 0.3, (at, i) => {
      const k = p.fadeTo !== undefined ? 1 + (p.fadeTo - 1) * ((at + off) / dur) : 1, t = t0 + at, v = vol * k;
      const mk = (a: number, d: number, f1: number, f2: number, g: number, r: number) => {
        const e = env(ac, out, t + a, d * 0.45, g, d * 0.55), b = filt(ac, e, "bandpass", f1, 0.9), hp = filt(ac, b, "highpass", 260);
        b.frequency.setValueAtTime(f1, t + a);
        b.frequency.linearRampToValueAtTime(f2, t + a + d);
        noise(ac, hp, t + a, d + 0.05, r);
      };
      mk(0, period * 0.32, 900, 1650, v * 0.8, 1.1);
      mk(period * 0.4, period * 0.46, 760, 380, v, 0.85);
      if (p.ragged && i % 2) mk(period * 0.86, period * 0.1, 1200, 700, v * 0.5, 1);
    });
  },
  /** 航天服风扇与循环泵。 */
  suit(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.05), L = dur - off;
    osc(ac, gainNode(ac, g, 0.5), "sine", 118, t0, L);
    osc(ac, gainNode(ac, g, 0.22), "triangle", 236.6, t0, L);
    noise(ac, filt(ac, gainNode(ac, g, 0.7), "bandpass", 420, 0.6), t0, L, 0.6);
  },
  /** 低音铺底：情绪而非旋律。notes 为 Hz。 */
  pad(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.1, p.fin ?? 3, p.fout ?? 3), L = dur - off;
    const lp = filt(ac, g, "lowpass", p.cut ?? 420, 0.6);
    lp.connect(reverb(ac, g, "hall", 0.5));
    (p.notes as number[]).forEach((f, i) => {
      for (const d of [-0.22, 0.27]) osc(ac, gainNode(ac, lp, 0.32 / p.notes.length), i % 2 ? "triangle" : "sawtooth", f * (1 + d / 100), t0, L);
      const trem = gainNode(ac, lp, 0.16 / p.notes.length);
      osc(ac, trem, "sine", f * 2, t0, L);
      osc(ac, gainNode(ac, trem.gain as unknown as AudioNode, 0.08 / p.notes.length), "sine", 0.11 + i * 0.05, t0, L);
    });
  },
  /** 单音钟鸣，落在情节节点上。 */
  bell(ac, out, t0, _d, _o, p) {
    const r = reverb(ac, out, "hall", 0.5);
    [1, 2.01, 2.98, 4.2].forEach((m, i) => {
      const e = env(ac, out, t0, 0.006, (p.vol ?? 0.2) / (1 + i * 1.6), 3.4 / (1 + i * 0.6));
      e.connect(r);
      osc(ac, e, "sine", (p.f ?? 220) * m, t0, 4);
    });
  },
  /** 经手套 / 靴底传导的闷震。 */
  thud(ac, out, t0, _d, _o, p) {
    const v = p.vol ?? 0.6, f = p.f ?? 70, e = env(ac, out, t0, 0.004, v, p.len ?? 0.4);
    osc(ac, e, "sine", f * 1.9, t0, 1).frequency.exponentialRampToValueAtTime(f * 0.6, t0 + 0.16);
    noise(ac, filt(ac, env(ac, out, t0, 0.002, v * 0.5, 0.07), "lowpass", 320), t0, 0.2);
    osc(ac, env(ac, out, t0, 0.003, v * 0.11, 0.3), "sine", f * 7.3, t0, 0.5);
  },
  /** 船壳冷缩：粘滑摩擦的呻吟，只在手掌贴着金属时可闻。 */
  creak(ac, out, t0, dur, _o, p) {
    const lp = filt(ac, out, "lowpass", 760, 0.9), am = gainNode(ac, lp, 0), v = p.vol ?? 0.3, f = p.f ?? 62;
    am.gain.setValueAtTime(0, t0);
    am.gain.linearRampToValueAtTime(v, t0 + dur * 0.3);
    am.gain.linearRampToValueAtTime(0, t0 + dur * 0.96);
    const o = osc(ac, filt(ac, gainNode(ac, am, 2.2), "bandpass", f * 4.6, 5), "sawtooth", f, t0, dur);
    o.frequency.linearRampToValueAtTime(f * 1.32, t0 + dur * 0.4);
    o.frequency.linearRampToValueAtTime(f * 0.8, t0 + dur);
    const o2 = osc(ac, gainNode(ac, am, 0.35), "sawtooth", f / 2.02, t0, dur);
    osc(ac, gainNode(ac, o2.frequency as unknown as AudioNode, 9), "square", 13, t0, dur);
    for (let i = 0; i < 6; i++) osc(ac, env(ac, lp, t0 + dur * (0.2 + i * 0.12), 0.002, v * 0.35, 0.09), "triangle", f * (5 + (i * 7) % 4), t0 + dur * (0.2 + i * 0.12), 0.2);
  },
  /** 棘轮扳手，隔着手套传来的一串咔嗒。 */
  ratchet(ac, out, t0, dur, _o, p) {
    const lp = filt(ac, out, "lowpass", p.air ? 6000 : 900), n = p.n ?? 6;
    for (let i = 0; i < n; i++) {
      const t = t0 + (i / n) * dur * 0.8, e = env(ac, lp, t, 0.001, p.vol ?? 0.35, 0.045);
      osc(ac, e, "square", 310 + (i % 3) * 40, t, 0.08);
      noise(ac, e, t, 0.03, 1.4);
    }
  },
  hiss(ac, out, t0, dur, _o, p) {
    const g = env(ac, out, t0, 0.02, p.vol ?? 0.4, dur * 0.95), b = filt(ac, g, "bandpass", p.f ?? 2600, 0.7);
    b.frequency.setValueAtTime(p.f ?? 2600, t0);
    b.frequency.exponentialRampToValueAtTime((p.f ?? 2600) * 0.35, t0 + dur);
    noise(ac, b, t0, dur, 1.2);
  },
  /** 对讲机开合：短促的静噪尾音。 */
  radio(ac, out, t0, dur, _o, p) {
    const bp = filt(ac, out, "bandpass", 1800, 1.1), v = p.vol ?? 0.14;
    noise(ac, env(ac, bp, t0, 0.004, v, 0.07), t0, 0.1, 1.6);
    const g = hold(ac, bp, t0 + 0.05, dur - 0.12, 0, v * 0.16, 0.02, 0.02);
    noise(ac, g, t0 + 0.05, dur - 0.1, 1.3);
    noise(ac, env(ac, bp, t0 + dur - 0.1, 0.003, v * 0.8, 0.06), t0 + dur - 0.1, 0.09, 1.9);
  },
  /** 旧录音的磁带底噪与走带。 */
  tape(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.09, 0.05, 0.1), L = dur - off;
    noise(ac, filt(ac, g, "bandpass", 3200, 0.5), t0, L, 1);
    const w = gainNode(ac, g, 0.3);
    osc(ac, w, "sine", 100, t0, L);
    osc(ac, gainNode(ac, w.gain as unknown as AudioNode, 0.2), "sine", 1.4, t0, L);
  },
  beep(ac, out, t0, dur, _o, p) {
    const n = p.n ?? 1, step = dur / n;
    for (let i = 0; i < n; i++) {
      const g = hold(ac, out, t0 + i * step, Math.min(0.16, step * 0.6), 0, p.vol ?? 0.12, 0.008, 0.02);
      osc(ac, g, "sine", p.f ?? 1180, t0 + i * step, 0.2);
      osc(ac, gainNode(ac, g, 0.3), "sine", (p.f ?? 1180) * 2, t0 + i * step, 0.2);
    }
  },
  klaxon(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.16, 0.02, 0.6), bp = filt(ac, g, "lowpass", p.cut ?? 1700, 1);
    if (p.room) bp.connect(reverb(ac, g, "hall", 0.35));
    every(dur, off, 0.92, 0, (at) => {
      const e = hold(ac, bp, t0 + at, 0.62, 0, 0.6, 0.03, 0.08);
      const o = osc(ac, e, "sawtooth", 392, t0 + at, 0.64);
      o.frequency.linearRampToValueAtTime(523, t0 + at + 0.55);
      osc(ac, gainNode(ac, e, 0.5), "square", 196, t0 + at, 0.64);
    });
  },
  /** 室内底噪：日光灯哼声 + 通风。 */
  room(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, (p.vol ?? 0.06) * 2, 0.5, 0.6), L = dur - off;
    noise(ac, filt(ac, gainNode(ac, g, 0.9), "lowpass", p.cut ?? 380), t0, L, 0.7);
    if (p.hum) { osc(ac, gainNode(ac, g, 0.16 * p.hum), "sine", 100, t0, L); osc(ac, filt(ac, gainNode(ac, g, 0.05 * p.hum), "highpass", 400), "sawtooth", 100, t0, L); }
  },
  step(ac, out, t0, _d, _o, p) {
    const v = p.vol ?? 0.2;
    osc(ac, env(ac, out, t0, 0.003, v, 0.09), "sine", 95, t0, 0.2);
    noise(ac, filt(ac, env(ac, out, t0, 0.002, v * 0.7, 0.05), "bandpass", 1100, 0.8), t0, 0.1);
  },
  /** 车床主轴：转速爬升、齿轮啸叫。 */
  lathe(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.12, 0.6, 0.7), L = dur - off, r = off > 0 ? 1 : 0.35;
    for (const [type, f, v] of [["sawtooth", 58, 0.5], ["triangle", 174, 0.35], ["sine", 693, 0.07], ["sawtooth", 29, 0.4]] as const) {
      const o = osc(ac, filt(ac, gainNode(ac, g, v), "lowpass", 900), type, f * r, t0, L);
      o.frequency.exponentialRampToValueAtTime(f, t0 + 1.8);
    }
    noise(ac, filt(ac, gainNode(ac, g, 0.3), "lowpass", 700), t0, L, 0.8);
  },
  /** 刀尖切入：石头是干涩的磨，铁是啸叫。 */
  cut(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.16, 0.12, 0.25), L = dur - off, f = p.f ?? 2400;
    const b = filt(ac, g, "bandpass", f, p.q ?? 3), am = gainNode(ac, b, 0.7);
    noise(ac, am, t0, L, 1.5);
    osc(ac, gainNode(ac, am.gain as unknown as AudioNode, 0.45), "square", 11.6, t0, L);
    if (p.squeal) {
      const s = osc(ac, gainNode(ac, g, p.squeal), "sawtooth", f * 0.62, t0, L);
      osc(ac, gainNode(ac, s.frequency as unknown as AudioNode, 55), "sine", 23, t0, L);
    }
  },
  clink(ac, out, t0, _d, _o, p) {
    const f = p.f ?? 2600, v = p.vol ?? 0.16;
    [1, 1.52, 2.37].forEach((m, i) => osc(ac, env(ac, out, t0, 0.001, v / (i + 1), 0.24 / (i + 1)), "sine", f * m, t0, 0.5));
    noise(ac, filt(ac, env(ac, out, t0, 0.001, v * 0.6, 0.02), "highpass", 2500), t0, 0.05);
  },
  /** 枪械操作：退套筒、复位、弹匣入位。 */
  rack(ac, out, t0, _d, _o, p) {
    const rv = reverb(ac, out, "concrete", 0.16), v = p.vol ?? 0.3;
    const click = (t: number, f: number, k: number) => {
      const e = env(ac, out, t, 0.001, v * k, 0.05); e.connect(rv);
      noise(ac, filt(ac, e, "bandpass", f, 1.4), t, 0.08, 1.3);
      osc(ac, e, "square", f * 0.31, t, 0.05);
    };
    for (const [t, f, k] of (p.mag ? [[0, 1500, 0.8], [0.09, 900, 1.2]] : [[0, 2300, 0.7], [0.06, 1700, 0.6], [0.24, 1900, 0.9], [0.27, 1100, 1.3]]) as [number, number, number][]) click(t0 + t, f, k);
  },
  /** 室内枪声：爆震 + 低频冲击 + 混凝土早期反射与长尾，随后耳鸣。 */
  gun(ac, out, t0, _d, _o, p) {
    const v = p.vol ?? 0.62, dry = gainNode(ac, out, 0.75), wet = reverb(ac, out, "concrete", 0.5);
    const shot = ac.createWaveShaper(), curve = new Float32Array(257);
    for (let i = 0; i < 257; i++) curve[i] = Math.tanh(((i - 128) / 128) * 2.6);
    shot.curve = curve; shot.connect(dry); shot.connect(wet);
    noise(ac, filt(ac, env(ac, shot, t0, 0.0008, v * 1.5, 0.045), "highpass", 900), t0, 0.12, 1.9);
    noise(ac, filt(ac, env(ac, shot, t0, 0.001, v * 1.3, 0.19), "lowpass", 1500), t0, 0.35, 1);
    osc(ac, env(ac, shot, t0, 0.001, v * 1.2, 0.26), "sine", 165, t0, 0.4).frequency.exponentialRampToValueAtTime(42, t0 + 0.2);
    noise(ac, filt(ac, env(ac, out, t0 + 0.05, 0.03, v * 0.16, 1.9), "lowpass", 260), t0 + 0.05, 2.2, 0.5);
    osc(ac, env(ac, out, t0 + 0.12, 0.25, 0.02 * (p.ring ?? 1), 2.6), "sine", 4150, t0 + 0.12, 3);
  },
  /** 弹着：布、海绵、胶囊管路。 */
  impact(ac, out, t0, _d, _o, p) {
    const v = p.vol ?? 0.3, r = reverb(ac, out, "concrete", 0.2), e = env(ac, out, t0, 0.001, v, 0.09);
    e.connect(r);
    noise(ac, filt(ac, e, "bandpass", p.f ?? 700, 0.8), t0, 0.15, 1.1);
    if (p.shatter) for (let i = 0; i < 9; i++) noise(ac, filt(ac, env(ac, out, t0 + 0.03 + i * 0.037 * (1 + (i % 3) * 0.4), 0.001, v * 0.25, 0.025), "bandpass", 2400 + i * 330, 4), t0 + 0.03 + i * 0.037, 0.3, 1.4);
    if (p.tear) noise(ac, filt(ac, env(ac, out, t0 + 0.01, 0.03, v * 0.6, 0.22), "bandpass", 1700, 1.4), t0, 0.35, 1.5);
  },
  /** 喷射推进器：靴底与背包传来的低频震动。 */
  thruster(ac, out, t0, dur, off, p) {
    const g = hold(ac, out, t0, dur, off, p.vol ?? 0.16, 0.12, 0.4), L = dur - off;
    noise(ac, filt(ac, g, "lowpass", p.cut ?? 210, 1.2), t0, L, 0.8);
    osc(ac, gainNode(ac, g, 0.25), "triangle", 47, t0, L);
  },
  key(ac, out, t0, _d, _o, p) {
    const v = p.vol ?? 0.18;
    noise(ac, filt(ac, env(ac, out, t0, 0.001, v, 0.025), "bandpass", 1900, 1.2), t0, 0.06, 1.5);
    osc(ac, env(ac, out, t0, 0.002, v * 0.8, 0.05), "sine", 170, t0, 0.1);
  },
  heart(ac, out, t0, dur, off, p) {
    every(dur, off, p.step ?? 1, 0.1, (at) => {
      for (const [d, k] of [[0, 1], [0.23, 0.65]]) osc(ac, env(ac, out, t0 + at + d, 0.012, (p.vol ?? 0.35) * k, 0.17), "sine", 52, t0 + at + d, 0.3);
    });
  },
};

const cues: SoundCue[] = [];
const S = (sound: string, start: number, len: number, p: Params = {}, sustain = false, group = "sfx") =>
  cues.push({ id: `s${String(cues.length + 1).padStart(3, "0")}-${sound}`, kind: "sound", sound, group, sustain, gain: 1, start, end: Math.min(342, start + len), payload: p });
const A = (sound: string, start: number, end: number, p: Params = {}) => S(sound, start, end - start, p, true, sound === "pad" ? "score" : "ambience");

// 序幕：头盔里的一个下午
A("pad", 0, 26, { notes: [55, 82.4, 110], vol: 0.13, cut: 340 });
A("suit", 0, 34, { vol: 0.07 });
A("breath", 0.2, 23.4, { rate: 15, vol: 0.2 });
S("radio", 2.9, 4, {}); S("radio", 9.5, 2.8, {}); S("radio", 28.5, 1.6, {}); S("radio", 31.3, 2.4, {});
for (const t of [10.6, 13.4, 15.3, 17.4]) S("ratchet", t, 0.9, { n: 6, vol: 0.3 });
S("creak", 18.4, 2.4, { f: 58, vol: 0.32 }); S("creak", 21.2, 2, { f: 71, vol: 0.4 });
S("thud", 23.6, 1, { f: 58, vol: 0.95, len: 0.7 });
S("hiss", 23.66, 4, { vol: 0.28, f: 2000 });
S("breath", 24.3, 3.6, { rate: 34, vol: 0.2, fadeTo: 0.1, first: 0.05 });
S("bell", 35, 5, { f: 98, vol: 0.3 });
// 证物室
A("room", 40.6, 71, { vol: 0.075, hum: 1 });
S("clink", 49.4, 0.6, { f: 1900, vol: 0.07 });
for (const t of [66.4, 67.1, 67.8, 68.6, 69.3]) S("step", t, 0.3, { vol: 0.13 });
A("pad", 50, 74, { notes: [73.4, 110, 146.8], vol: 0.055, cut: 300 });
// 车床
A("room", 71, 101, { vol: 0.05, cut: 240 });
S("rack", 71.6, 0.6, { vol: 0.13 });
A("lathe", 72.2, 93.2, { vol: 0.17 });
A("cut", 78.6, 82, { f: 1500, q: 1.3, vol: 0.2 });
A("cut", 82.9, 87.7, { f: 2700, q: 4, vol: 0.17, squeal: 0.018 });
A("cut", 88.6, 92.4, { f: 3300, q: 5, vol: 0.17, squeal: 0.03 });
S("clink", 95.2, 0.7, { f: 2300, vol: 0.1 }); S("clink", 98.9, 0.7, { f: 3100, vol: 0.16 });
// 地下室
A("room", 101, 150, { vol: 0.05, cut: 210, hum: 0.6 });
S("step", 102, 0.3, { vol: 0.16 }); S("step", 102.7, 0.3, { vol: 0.14 });
S("rack", 111, 0.5, { mag: true, vol: 0.34 }); S("rack", 113.2, 0.8, { vol: 0.36 });
S("breath", 115.8, 1.6, { rate: 40, vol: 0.12, first: 0.1 });
S("gun", 117.6, 3.6, { ring: 1.2 }); S("impact", 117.62, 0.9, { shatter: true, vol: 0.3 }); S("clink", 118.5, 0.6, { f: 3400, vol: 0.1 });
S("gun", 127.2, 3, { ring: 1 }); S("impact", 127.22, 0.6, { tear: true, vol: 0.34 }); S("clink", 128.1, 0.6, { f: 3300, vol: 0.09 });
A("heart", 132.7, 136.9, { step: 0.95, vol: 0.3 });
S("gun", 137, 4.6, { ring: 1.8, vol: 0.7 }); S("impact", 137.02, 0.5, { f: 480, vol: 0.3 }); S("clink", 138, 0.6, { f: 3400, vol: 0.1 });
A("pad", 139.4, 152, { notes: [55, 77.8, 110], vol: 0.13, cut: 380, fin: 2, fout: 2 });
S("bell", 144.6, 5, { f: 146.8, vol: 0.11 });
// 船坞
A("suit", 150, 194, { vol: 0.07 });
A("breath", 150.4, 170.8, { rate: 14, vol: 0.17 });
A("pad", 150, 178, { notes: [65.4, 98, 130.8, 164.8], vol: 0.11, cut: 620 });
S("radio", 152.3, 5.4, { vol: 0.11 });
A("thruster", 150.3, 154.2, { vol: 0.2 }); S("thruster", 158, 1.8, { vol: 0.16 });
for (const t of [162, 163.6, 165.2, 166.8, 169.2]) S("thud", t, 0.5, { f: 82, vol: 0.2, len: 0.16 });
S("bell", 170.6, 4.4, { f: 98, vol: 0.16 });
A("breath", 173.4, 187, { rate: 19, vol: 0.17 });
S("thud", 177.6, 0.6, { f: 90, vol: 0.3, len: 0.2 });
S("creak", 178, 2.2, { f: 54, vol: 0.42 }); S("creak", 180.4, 1.9, { f: 67, vol: 0.44 }); S("creak", 182.6, 2, { f: 49, vol: 0.46 }); S("creak", 184.6, 2.2, { f: 74, vol: 0.5 });
S("radio", 188.1, 3.6, { vol: 0.12 });
A("breath", 187.2, 194, { rate: 22, vol: 0.16 });
// 对峙：总控室有空气，她那边没有
A("room", 194, 204.5, { vol: 0.08, cut: 460, hum: 0.5 }); A("room", 210.4, 221.8, { vol: 0.08, cut: 460, hum: 0.5 });
S("radio", 194.9, 5.2, {}); S("radio", 217.9, 3, {});
A("suit", 204.5, 210.4, { vol: 0.07 }); A("breath", 204.6, 210.4, { rate: 26, vol: 0.18 });
A("pad", 196, 228, { notes: [51.9, 77.8, 103.8], vol: 0.13, cut: 320 });
A("suit", 221.8, 231, { vol: 0.07 }); A("breath", 221.9, 226.8, { rate: 24, vol: 0.18, first: 0.1 });
S("thud", 226.7, 0.5, { f: 120, vol: 0.4, len: 0.12 });
A("klaxon", 227, 231, { vol: 0.1, cut: 900 });
A("klaxon", 231, 240, { vol: 0.055, cut: 620 });
S("radio", 231.9, 2.6, { vol: 0.16 }); S("radio", 234.9, 3.8, { vol: 0.12 });
A("thruster", 231, 240, { vol: 0.13 });
A("pad", 230.6, 246, { notes: [58.3, 87.3, 116.5, 123.5], vol: 0.15, cut: 700, fin: 0.6, fout: 1.6 });
// 日落：静默。只剩呼吸和心跳
A("suit", 240, 289, { vol: 0.05 });
A("breath", 240, 254.2, { rate: 25, vol: 0.2 });
A("heart", 245.4, 254.4, { step: 0.8, vol: 0.36 });
S("creak", 243.2, 2.4, { f: 45, vol: 0.46 });
S("thud", 250.9, 0.5, { f: 88, vol: 0.4, len: 0.2 }); S("thruster", 251, 2.4, { vol: 0.24 });
S("thud", 254.5, 1.2, { f: 52, vol: 1, len: 0.8 });
S("hiss", 254.56, 7, { vol: 0.32, f: 2300 });
A("beep", 256, 262, { n: 9, vol: 0.09 });
S("breath", 255.2, 6.8, { rate: 38, vol: 0.24, ragged: true, first: 0.05 });
// 录音
A("room", 262, 271, { vol: 0.06, cut: 300 });
A("tape", 262.6, 271, { vol: 0.1 });
A("klaxon", 262, 271, { vol: 0.03, cut: 420, room: true });
A("beep", 271, 281, { n: 15, vol: 0.055 });
A("breath", 271.1, 284, { rate: 30, vol: 0.17, fadeTo: 0.3, ragged: true });
A("heart", 271, 281, { step: 1.15, vol: 0.32 });
S("thud", 280.2, 0.8, { f: 74, vol: 0.55, len: 0.3 }); S("thud", 282.9, 0.6, { f: 95, vol: 0.42, len: 0.2 });
S("breath", 283.4, 5.4, { rate: 21, vol: 0.2, first: 0.3 });
A("pad", 270, 309, { notes: [65.4, 98, 130.8], vol: 0.11, cut: 460, fin: 5, fout: 5 });
// 报告
A("room", 289, 306, { vol: 0.06, cut: 340, hum: 0.4 });
for (let i = 0; i < 6; i++) S("key", 296.6 + i * 0.2, 0.15, { vol: 0.13 });
for (let i = 0; i < 7; i++) S("key", 298.2 + i * 0.2, 0.15, { vol: 0.16 });
for (let i = 0; i < 5; i++) S("key", 300.7 + i * 0.56, 0.2, { vol: 0.24 });
// 尾声
A("suit", 305.6, 326, { vol: 0.06 });
A("breath", 306, 327, { rate: 13, vol: 0.17, fadeTo: 0.4 });
S("ratchet", 308.4, 0.9, { n: 6, vol: 0.3 }); S("ratchet", 310, 0.9, { n: 6, vol: 0.3 }); S("ratchet", 314.4, 1, { n: 6, vol: 0.34 });
S("thud", 316.2, 0.8, { f: 84, vol: 0.36, len: 0.3 });
A("pad", 308, 341.5, { notes: [65.4, 98, 130.8, 164.8, 196], vol: 0.15, cut: 900, fin: 6, fout: 6 });
S("bell", 317.6, 6, { f: 196, vol: 0.12 }); S("bell", 322.6, 6, { f: 261.6, vol: 0.1 }); S("bell", 332.6, 6, { f: 130.8, vol: 0.18 });

export const soundCues = cues;

export function registerSounds(bus: WebAudioCueBus<any>) {
  for (const [name, synth] of Object.entries(SYNTHS)) {
    bus.define(name, ({ audioContext, output, cue, offset }) => {
      // 经过独立的淡出节点，暂停或跳转时不爆音
      const g = audioContext.createGain();
      g.connect(output);
      synth(audioContext, g, audioContext.currentTime + 0.005, cue.end - cue.start, offset, (cue.payload ?? {}) as Params);
      return { stop: () => g.disconnect() };
    });
  }
}
/** 离线混音检查：把全片声音渲染成一条缓冲，用于检测峰值与响度。 */
export async function mixdown(from: number, to: number) {
  const ac = new OfflineAudioContext(1, Math.ceil((to - from) * 22050), 22050);
  for (const c of cues) if (c.start >= from && c.start < to) {
    const g = ac.createGain();
    g.gain.value = 1;
    g.gain.setValueAtTime(1, c.end - from);
    g.gain.linearRampToValueAtTime(0, c.end - from + 0.01);
    g.connect(ac.destination);
    SYNTHS[c.sound](ac, g, c.start - from, c.end - c.start, 0, (c.payload ?? {}) as Params);
  }
  return ac.startRendering();
}
