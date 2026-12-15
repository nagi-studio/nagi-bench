// All sound in this film is synthesized at runtime with the Web Audio API.
// No audio files, samples, or external assets are loaded.

const BEAT = 0.6;          // 100 BPM
const BAR = BEAT * 4;      // 2.4 s
const TOTAL = 30.6;
const MASTER_VOL = 1.28;

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

const CHORDS = {
  Dm: [38, 45, 50, 53, 57, 64],
  Bb: [34, 41, 46, 50, 53, 62],
  F: [41, 48, 53, 57, 60, 65],
  C: [36, 43, 48, 52, 55, 60],
  Gm: [43, 50, 55, 58, 62, 65],
};
const PROGRESSION = ['Dm', 'Dm', 'Dm', 'Bb', 'Bb', 'F', 'C', 'Dm', 'Bb', 'F', 'C', 'Dm', 'Dm'];

const MELODY = {
  0: [[2.0, 62, 0.5], [2.66, 69, 0.44]],
  1: [[0.0, 65, 0.55], [1.0, 64, 0.42], [2.0, 62, 0.5], [3.0, 57, 0.4]],
  2: [[0.0, 62, 0.6], [1.5, 69, 0.48], [2.5, 67, 0.42], [3.0, 65, 0.42]],
  3: [[0.0, 65, 0.55], [1.0, 62, 0.42], [2.0, 70, 0.48], [3.0, 69, 0.4]],
  4: [[0.0, 62, 0.55], [0.5, 65, 0.38], [1.5, 67, 0.48], [2.5, 69, 0.48], [3.5, 65, 0.36]],
  5: [[0.0, 69, 0.5], [1.0, 72, 0.46], [2.0, 70, 0.42], [3.0, 69, 0.42]],
  6: [[0.0, 67, 0.55], [0.5, 69, 0.38], [1.5, 72, 0.46], [2.5, 69, 0.42], [3.5, 67, 0.4]],
  7: [[0.0, 69, 0.52], [1.0, 65, 0.42], [1.5, 62, 0.42], [2.5, 64, 0.46], [3.0, 65, 0.42]],
  8: [[0.0, 65, 0.55], [1.0, 69, 0.42], [1.5, 70, 0.46], [2.5, 72, 0.5], [3.5, 69, 0.38]],
  9: [[0.0, 69, 0.5], [1.0, 67, 0.42], [2.0, 65, 0.42], [2.5, 64, 0.4], [3.5, 62, 0.42]],
  10: [[0.0, 67, 0.55], [0.5, 72, 0.4], [1.5, 69, 0.46], [2.5, 65, 0.42], [3.0, 67, 0.42], [3.5, 69, 0.38]],
  11: [[0.0, 74, 0.55], [0.5, 70, 0.38], [1.5, 69, 0.46], [2.5, 65, 0.42], [3.0, 62, 0.46], [3.5, 57, 0.38]],
  12: [[0.0, 62, 0.46], [1.0, 69, 0.38], [2.0, 74, 0.32]],
};

const SECTIONS = [
  // [time, kind, data]
  [0.18, 'bell', { freq: 146.8, vol: 0.36, dur: 4.4 }],
  [4.8, 'chime', { freq: 659.3, vol: 0.22, pan: -0.2 }],
  [9.6, 'chime', { freq: 587.3, vol: 0.22, pan: 0.15 }],
  [14.4, 'chime', { freq: 523.3, vol: 0.22, pan: -0.1 }],
  [19.2, 'chime', { freq: 783.99, vol: 0.22, pan: 0.2 }],
  [24.0, 'chime', { freq: 659.3, vol: 0.24, pan: 0.0 }],
  [26.4, 'chime', { freq: 880.0, vol: 0.18, pan: 0.25 }],
  [28.0, 'bell', { freq: 146.8, vol: 0.5, dur: 5.2 }],
  [29.2, 'chime', { freq: 880.0, vol: 0.2, pan: -0.2 }],
];

function buildScore() {
  const ev = [];
  const push = (time, kind, data = {}) => ev.push({ time, kind, ...data });

  // pad chords, one per bar, with a soft overlap
  PROGRESSION.forEach((name, bar) => {
    const t = bar * BAR;
    push(t, 'pad', { notes: CHORDS[name], dur: BAR + 1.1, vol: bar === 12 ? 0.8 : 0.72 });
    // sub bass on the downbeat and third beat
    push(t, 'bass', { midi: CHORDS[name][0] - 12, dur: 1.7, vol: 0.62 });
    push(t + 2 * BEAT, 'bass', { midi: CHORDS[name][0] - 12, dur: 1.2, vol: 0.38 });
  });

  // gentle frame drum pulse from stage 1 onward, building in stage 4/5
  for (let bar = 2; bar <= 12; bar++) {
    const t = bar * BAR;
    const lvl = bar < 4 ? 0.3 : bar < 8 ? 0.4 : bar < 11 ? 0.46 : 0.36;
    push(t + 0.02, 'drum', { vol: lvl, freq: 72 });
    push(t + 2 * BEAT, 'drum', { vol: lvl * 0.62, freq: 66 });
    if (bar >= 4) {
      push(t + 1.5 * BEAT, 'drum', { vol: lvl * 0.28, freq: 90 });
      push(t + 3.5 * BEAT, 'drum', { vol: lvl * 0.24, freq: 92 });
    }
  }
  // light shaker offbeats in the last half
  for (let bar = 4; bar <= 12; bar++) {
    for (let b = 0; b < 4; b++) {
      push(bar * BAR + b * BEAT + BEAT * 0.5, 'shaker', { vol: 0.12 + (bar >= 8 ? 0.05 : 0) });
    }
  }

  // plucked pentatonic melody
  Object.entries(MELODY).forEach(([barStr, notes]) => {
    const bar = Number(barStr);
    notes.forEach(([beat, note, vel]) => {
      push(bar * BAR + beat * BEAT, 'pluck', { midi: note, vel, pan: ((note % 7) - 3) * 0.07 });
    });
  });

  // bells, chimes, whooshes
  for (const [t, kind, data] of SECTIONS) push(t, kind, data);
  for (const t of [4.55, 9.35, 14.15, 18.95, 23.75, 27.78]) {
    push(t, 'whoosh', { dur: 1.25, vol: 0.16 });
  }
  // a few high water sparkles
  let s = 41;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let t = 1.0; t < 29.8; t += 0.85 + rnd() * 1.1) {
    push(t, 'sparkle', { freq: 1500 + rnd() * 2300, vol: 0.035 + rnd() * 0.04, pan: rnd() * 1.6 - 0.8 });
  }
  ev.sort((a, b) => a.time - b.time);
  return ev;
}

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.started = false;
    this.muted = false;
    this.events = buildScore();
    this.eventIdx = 0;
    this.t0 = 0;
    this.timer = null;
    this.active = [];
    this.ambience = [];
    this.pluckCache = new Map();
    this.bellCache = new Map();
    this.filmTimeNow = 0;
    this._boundTick = () => this._pump();
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC({ latencyHint: 'interactive' });
    this.ctx = ctx;
    // master chain
    this.master = ctx.createGain();
    this.master.gain.value = MASTER_VOL;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -15;
    this.comp.knee.value = 22;
    this.comp.ratio.value = 5;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.26;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 1024;
    this.master.connect(this.comp);
    this.comp.connect(this.analyser);
    this.comp.connect(ctx.destination);
    this.master.gain.value = this.muted ? 0 : MASTER_VOL;

    // reverb impulse (generated in JS)
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._makeImpulse(2.8, 2.3);
    this.reverbGain = ctx.createGain();
    this.reverbGain.gain.value = 0.34;
    this.reverb.connect(this.reverbGain);
    this.reverbGain.connect(this.master);

    // buses
    const mkBus = (gain, toReverb = 0) => {
      const g = ctx.createGain(); g.gain.value = gain; g.connect(this.master);
      if (toReverb > 0) { const r = ctx.createGain(); r.gain.value = toReverb; g.connect(r); r.connect(this.reverb); }
      return g;
    };
    this.bus = {
      pad: mkBus(0.6, 0.16),
      pluck: mkBus(0.62, 0.34),
      bell: mkBus(0.66, 0.4),
      perc: mkBus(0.55, 0.1),
      sfx: mkBus(0.62, 0.25),
      amb: mkBus(0.7, 0.08),
    };
    this.noiseBuf = this._makeNoise(2.5);
    this.noiseBufHi = this._makeNoise(1.2, true);
    this.ready = true;
  }

  _makeNoise(seconds, bright = false) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let b = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (bright) d[i] = w * 0.72;
      else { b = 0.985 * b + 0.035 * w; d[i] = b * 4.2 + w * 0.13; }
    }
    return buf;
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const noise = Math.random() * 2 - 1;
        last = last * 0.62 + noise * 0.38;
        const env = Math.pow(1 - t, decay) * (1 - Math.exp(-i / (ctx.sampleRate * 0.012)));
        d[i] = (noise * 0.35 + last * 0.65) * env * 0.62;
      }
    }
    return buf;
  }

  _pluckBuffer(note) {
    if (this.pluckCache.has(note)) return this.pluckCache.get(note);
    const ctx = this.ctx;
    const freq = midi(note);
    const dur = 1.9;
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, len, sr);
    const d = buf.getChannelData(0);
    const partials = [1, 2.003, 3.006, 4.01, 5.02, 6.03];
    const amps = [1, 0.46, 0.3, 0.17, 0.1, 0.055];
    const decays = [2.7, 3.6, 4.8, 6.2, 8.0, 10.0];
    for (let k = 0; k < partials.length; k++) {
      const f = freq * partials[k];
      if (f > sr * 0.46) continue;
      const amp = amps[k];
      const dec = decays[k];
      const ph = k * 0.8;
      for (let i = 0; i < len; i++) {
        const t = i / sr;
        // small pitch drop in the attack gives the string its "pluck"
        const glide = 1 + 0.004 * Math.exp(-t * 30);
        d[i] += Math.sin(2 * Math.PI * f * glide * t + ph) * amp * Math.exp(-dec * t);
      }
    }
    // short nail / plectrum noise
    for (let i = 0; i < Math.floor(sr * 0.018); i++) {
      d[i] += (Math.random() * 2 - 1) * 0.22 * Math.exp(-i / (sr * 0.004));
    }
    let peak = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
    const norm = 0.52 / (peak || 1);
    for (let i = 0; i < len; i++) d[i] *= norm;
    this.pluckCache.set(note, buf);
    return buf;
  }

  _bellBuffer(freq, dur = 4.0, bright = 1) {
    const key = `${freq.toFixed(1)}:${dur}:${bright}`;
    if (this.bellCache.has(key)) return this.bellCache.get(key);
    const ctx = this.ctx;
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * dur);
    const buf = ctx.createBuffer(2, len, sr);
    const ratios = [1, 2.0, 2.76, 4.07, 5.4, 6.8, 8.93, 11.2];
    const amps = [1, 0.62, 0.5, 0.32, 0.24, 0.15, 0.11, 0.06];
    const decs = [0.85, 1.25, 1.6, 2.2, 2.8, 3.6, 4.6, 6.2];
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let k = 0; k < ratios.length; k++) {
        const f = freq * ratios[k] * (1 + (ch ? 1 : -1) * 0.0009 * (k + 1));
        if (f > sr * 0.46) continue;
        const a = amps[k] * (k === 0 ? 1 : bright);
        const dec = decs[k] * 0.85;
        const ph = k * 1.31 + ch * 0.7;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          const atk = 1 - Math.exp(-t * 160);
          d[i] += Math.sin(2 * Math.PI * f * t + ph) * a * atk * Math.exp(-dec * t);
        }
      }
      for (let i = 0; i < Math.floor(sr * 0.03); i++) {
        d[i] += (Math.random() * 2 - 1) * 0.18 * Math.exp(-i / (sr * 0.007));
      }
    }
    let peak = 0;
    for (let ch = 0; ch < 2; ch++) for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(buf.getChannelData(ch)[i]));
    const norm = 0.66 / (peak || 1);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] *= norm;
    }
    this.bellCache.set(key, buf);
    return buf;
  }

  _track(src, nodes = []) {
    this.active.push({ src, nodes });
    if (this.active.length > 160) this.active.splice(0, 40);
    return src;
  }

  _env(gainNode, t, attack, hold, release, peak) {
    const g = gainNode.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(0.0001, t);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
    g.setValueAtTime(Math.max(0.0002, peak), t + attack + hold);
    g.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
  }

  _schedulePad(t, notes, dur, vol) {
    const ctx = this.ctx;
    const out = ctx.createGain();
    out.gain.value = 0.0001;
    out.connect(this.bus.pad);
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass'; filt.Q.value = 0.6;
    filt.frequency.setValueAtTime(420, t);
    filt.frequency.linearRampToValueAtTime(880, t + dur * 0.65);
    filt.frequency.linearRampToValueAtTime(520, t + dur + 0.9);
    filt.connect(out);
    const atk = 1.0, rel = 1.7;
    this._env(out, t, atk, Math.max(0.1, dur - atk), rel, 0.0001 + 0.055 * vol);
    for (let i = 0; i < notes.length; i++) {
      const f = midi(notes[i]);
      for (const [type, det, g] of [['triangle', -4, 0.55], ['sawtooth', 5, 0.16], ['sine', 0, 0.5]]) {
        const o = ctx.createOscillator();
        o.type = type; o.frequency.value = f; o.detune.value = det + (i - 2) * 1.5;
        const vg = ctx.createGain(); vg.gain.value = g * (i === 0 ? 1.25 : i < 4 ? 0.8 : 0.55);
        o.connect(vg); vg.connect(filt);
        o.start(t); o.stop(t + dur + rel + 0.1);
        this._track(o);
      }
    }
    // slow swell LFO
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11 + Math.random() * 0.05;
    const lg = ctx.createGain(); lg.gain.value = 0.008 * vol;
    lfo.connect(lg); lg.connect(out.gain);
    lfo.start(t); lfo.stop(t + dur + rel + 0.1);
    this._track(lfo);
  }

  _scheduleBass(t, note, dur, vol) {
    const ctx = this.ctx; const f = midi(note);
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 2.003;
    const g = ctx.createGain();
    const g2 = ctx.createGain(); g2.gain.value = 0.12;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.2 * vol, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.bus.pad);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    this._track(o); this._track(o2);
  }

  _schedulePluck(t, note, vel, pan = 0) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this._pluckBuffer(note);
    const g = ctx.createGain(); g.gain.value = 0.72 * vel;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan; src.connect(g); g.connect(p); p.connect(this.bus.pluck); }
    else { src.connect(g); g.connect(this.bus.pluck); }
    src.start(t); this._track(src);
  }

  _scheduleBell(t, freq, vol, dur = 4.0, pan = 0, bright = 1) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this._bellBuffer(freq, dur, bright);
    const g = ctx.createGain(); g.gain.value = 0.95 * vol;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan; src.connect(g); g.connect(p); p.connect(this.bus.bell); }
    else { src.connect(g); g.connect(this.bus.bell); }
    src.start(t); this._track(src);
  }

  _scheduleChime(t, freq, vol, pan = 0) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this._bellBuffer(freq, 2.6, 0.75);
    const g = ctx.createGain(); g.gain.value = 0.78 * vol;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan; src.connect(g); g.connect(p); p.connect(this.bus.bell); }
    else { src.connect(g); g.connect(this.bus.bell); }
    src.start(t); this._track(src);
  }

  _scheduleDrum(t, freq, vol) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(freq * 1.9, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.72, t + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.6 * vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
    o.connect(g); g.connect(this.bus.perc);
    o.start(t); o.stop(t + 0.4); this._track(o);
    // skin noise
    const n = ctx.createBufferSource(); n.buffer = this.noiseBuf;
    const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 480;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.16 * vol, t + 0.01);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    n.connect(nf); nf.connect(ng); ng.connect(this.bus.perc);
    n.start(t, Math.random() * 1.5, 0.25); this._track(n);
  }

  _scheduleShaker(t, vol) {
    const ctx = this.ctx;
    const n = ctx.createBufferSource(); n.buffer = this.noiseBufHi;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 5200 + Math.random() * 1800; f.Q.value = 1.1;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3 * vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    n.connect(f); f.connect(g); g.connect(this.bus.perc);
    n.start(t, Math.random() * 0.8, 0.12); this._track(n);
  }

  _scheduleSparkle(t, freq, vol, pan) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 1.505;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    const g2 = ctx.createGain(); g2.gain.value = 0.3;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    o.connect(g); o2.connect(g2); g2.connect(g);
    if (p) { p.pan.value = pan; g.connect(p); p.connect(this.bus.amb); } else g.connect(this.bus.amb);
    o.start(t); o2.start(t); o.stop(t + 0.35); o2.stop(t + 0.35);
    this._track(o); this._track(o2);
  }

  _scheduleWhoosh(t, dur, vol) {
    const ctx = this.ctx;
    const n = ctx.createBufferSource(); n.buffer = this.noiseBuf; n.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(260, t);
    f.frequency.exponentialRampToValueAtTime(1600, t + dur * 0.5);
    f.frequency.exponentialRampToValueAtTime(380, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.34 * vol, t + dur * 0.42);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f); f.connect(g); g.connect(this.bus.amb);
    n.start(t, 0.2); n.stop(t + dur + 0.05); this._track(n);
  }

  _startAmbience(t) {
    const ctx = this.ctx;
    // water flow: two looped filtered-noise layers with slow modulation
    const layers = [];
    const mk = (type, freq, q, gain, lfoRate, lfoDepth) => {
      const n = ctx.createBufferSource(); n.buffer = this.noiseBufHi; n.loop = true;
      const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
      const g = ctx.createGain(); g.gain.value = gain;
      const lfo = ctx.createOscillator(); lfo.frequency.value = lfoRate;
      const lg = ctx.createGain(); lg.gain.value = lfoDepth;
      lfo.connect(lg); lg.connect(g.gain);
      n.connect(f); f.connect(g); g.connect(this.bus.amb);
      n.start(t); lfo.start(t);
      layers.push(n, lfo);
    };
    mk('bandpass', 620, 0.55, 0.085, 0.17, 0.025);
    mk('highpass', 2000, 0.5, 0.018, 0.23, 0.007);
    const fade = ctx.createGain(); // overall fade-in
    fade.gain.value = 1;
    this.ambience = layers;
    this.ambFade = fade;
  }

  unlock(filmTime = 0) {
    this.init();
    if (!this.ctx) return;
    const startFn = () => {
      if (!this.started) this.start(filmTime);
      else if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    };
    if (this.ctx.state === 'suspended') startFn();
    else if (!this.started) this.start(filmTime);
  }

  start(filmTime = 0) {
    this.init();
    if (!this.ctx || this.started) return;
    const ctx = this.ctx;
    this.started = true;
    this.filmTimeNow = filmTime;
    this.t0 = ctx.currentTime - filmTime;
    this.eventIdx = 0;
    while (this.eventIdx < this.events.length && this.events[this.eventIdx].time < filmTime - 0.08) this.eventIdx++;
    this._startAmbience(ctx.currentTime + 0.02);
    if (!this.timer) this.timer = setInterval(this._boundTick, 60);
    this._pump();
  }

  _pump() {
    if (!this.ctx || !this.started || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const filmNow = now - this.t0;
    this.filmTimeNow = filmNow;
    const horizon = filmNow + 0.28;
    while (this.eventIdx < this.events.length && this.events[this.eventIdx].time <= horizon) {
      const e = this.events[this.eventIdx++];
      let when = this.t0 + e.time;
      if (when < now - 0.12) continue; // too late, skip
      when = Math.max(when, now + 0.008);
      try { this._playEvent(e, when); } catch (err) { /* keep film running even if a voice fails */ }
    }
  }

  _playEvent(e, when) {
    switch (e.kind) {
      case 'pad': this._schedulePad(when, e.notes, e.dur, e.vol); break;
      case 'bass': this._scheduleBass(when, e.midi, e.dur, e.vol); break;
      case 'pluck': this._schedulePluck(when, e.midi, e.vel, e.pan || 0); break;
      case 'bell': this._scheduleBell(when, e.freq, e.vol, e.dur || 4.0, e.pan || 0, 1); break;
      case 'chime': this._scheduleChime(when, e.freq, e.vol, e.pan || 0); break;
      case 'drum': this._scheduleDrum(when, e.freq, e.vol); break;
      case 'shaker': this._scheduleShaker(when, e.vol); break;
      case 'sparkle': this._scheduleSparkle(when, e.freq, e.vol, e.pan || 0); break;
      case 'whoosh': this._scheduleWhoosh(when, e.dur, e.vol); break;
    }
  }

  // ---- live mechanical SFX (called from the physics events) ----
  _readyForSfx() {
    return this.ready && this.ctx && this.ctx.state === 'running';
  }

  playTick(volume = 0.3) {
    if (!this._readyForSfx()) return;
    const ctx = this.ctx; const t = ctx.currentTime + 0.012;
    // wooden escapement "tok"
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(1450, t); o.frequency.exponentialRampToValueAtTime(760, t + 0.035);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.42 * volume, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    o.connect(g); g.connect(this.bus.sfx); o.start(t); o.stop(t + 0.09); this._track(o);
    const n = ctx.createBufferSource(); n.buffer = this.noiseBufHi;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 2350; nf.Q.value = 4;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(0.0001, t);
    ng.gain.exponentialRampToValueAtTime(0.22 * volume, t + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    n.connect(nf); nf.connect(ng); ng.connect(this.bus.sfx);
    n.start(t, 0.3 + Math.random() * 0.4, 0.06); this._track(n);
    // low wooden body
    const o2 = ctx.createOscillator(); o2.type = 'sine';
    o2.frequency.setValueAtTime(410, t); o2.frequency.exponentialRampToValueAtTime(250, t + 0.055);
    const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.16 * volume, t + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o2.connect(g2); g2.connect(this.bus.sfx); o2.start(t); o2.stop(t + 0.12); this._track(o2);
  }

  playManikin(tier, volume = 0.3) {
    if (!this._readyForSfx()) return;
    const ctx = this.ctx; const t = ctx.currentTime + 0.02;
    const pan = [-0.25, -0.12, 0.0, 0.08, 0.2][tier] ?? 0;
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan; p.connect(this.bus.sfx); }
    const out = p || this.bus.sfx;
    const drum = (f, v, dur) => {
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.1);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05); this._track(o);
    };
    const chime = (freq, v, delay = 0, dur = 2.2) => {
      const src = ctx.createBufferSource(); src.buffer = this._bellBuffer(freq, dur, 0.8);
      const g = ctx.createGain(); g.gain.value = v;
      src.connect(g); g.connect(out); src.start(t + delay); this._track(src);
    };
    if (tier === 0) { // drum
      drum(82, 0.72, 0.42); drum(120, 0.32, 0.18);
    } else if (tier === 1) { // small gong / gong-like crash
      chime(329.6, 0.62, 0, 3.0); chime(658.3, 0.22, 0, 2.2);
      const n = ctx.createBufferSource(); n.buffer = this.noiseBufHi;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2800; f.Q.value = 2.2;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.2, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      n.connect(f); f.connect(g); g.connect(out); n.start(t, 0.1, 0.4); this._track(n);
    } else if (tier === 2) { // light tablet / chime
      chime(783.99, 0.16, 0, 1.2); chime(1174.7, 0.07, 0.06, 1.0);
    } else if (tier === 3) { // hero tablet: bright two-note chime, "午时三刻"
      chime(880.0, 0.26, 0.0, 2.4); chime(1318.5, 0.14, 0.18, 2.0); chime(659.3, 0.1, 0.36, 2.6);
    } else { // large bronze bell
      chime(196.0, 0.62, 0.0, 4.2); chime(392.0, 0.22, 0.004, 3.2); chime(587.3, 0.1, 0.008, 2.4);
    }
  }

  playFinaleRiser() {
    // reserved for the final reveal (soft shimmer)
    if (!this._readyForSfx()) return;
    const ctx = this.ctx; const t = ctx.currentTime;
    this._scheduleWhoosh(t, 2.2, 0.14);
  }

  setMuted(m) {
    this.muted = m;
    if (!this.ctx) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(m ? 0 : MASTER_VOL, this.ctx.currentTime, 0.05);
  }

  setSuspended(s) {
    if (!this.ctx) return;
    if (s) this.ctx.suspend().catch(() => {});
    else this.ctx.resume().catch(() => {});
  }

  stop() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (!this.ctx) return;
    for (const a of this.active) { try { a.src.stop(); } catch (err) {} }
    this.active = [];
    for (const a of this.ambience) { try { a.stop(); } catch (err) {} }
    this.ambience = [];
    this.started = false;
  }

  restart(filmTime = 0) {
    this.stop();
    if (!this.ctx) this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.start(filmTime);
  }

  debugLevel() {
    if (!this.ready) return { state: 'noctx' };
    const arr = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(arr);
    let peak = 0, sum = 0;
    for (const v of arr) { peak = Math.max(peak, Math.abs(v)); sum += v * v; }
    return { state: this.ctx.state, started: this.started, muted: this.muted, peak, rms: Math.sqrt(sum / arr.length), film: this.ctx.currentTime - this.t0 };
  }
}
