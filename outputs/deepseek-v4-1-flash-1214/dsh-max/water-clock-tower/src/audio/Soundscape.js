/**
 * Soundscape.js — every sound in the film is synthesized at runtime through
 * the Web Audio API: plucked pentatonic phrases, warm pads, water ambience,
 * escapement ticks, splashes and the five puppet instruments. No audio files.
 */
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

const SCENE_BOUNDS = [0, 4.4, 9.4, 15.2, 20.4, 22.4, 26.4, 30.0];

// chord pads per narrative section (MIDI notes)
const PAD_CHORDS = [
  [50, 57, 62, 65, 64],   // 0 opening: D A D F E(add9)
  [53, 60, 65, 69, 67],   // 1 water: F C F A G
  [50, 57, 60, 65, 64],   // 2 escapement: D A C F E
  [48, 55, 60, 62, 67],   // 3 transmission: C G C D G
  [57, 64, 69, 72, 67],   // 4a cams: A E A C G
  [53, 60, 65, 69, 67],   // 4b report: F C F A G
  [50, 57, 62, 66, 69],   // 5 finale: D A D F# A (warm Picardy)
];
const DRONE_ROOT = [38, 41, 38, 36, 33, 41, 38]; // D2 F2 D2 C2 A1 F2 D2

/** Deterministic programme of guzheng-like plucks [filmTime, midi, velocity, pan]. */
const PLUCKS = [
  // opening
  [0.45, 62, 0.15, -0.15], [1.05, 69, 0.13, 0.1], [1.65, 65, 0.11, -0.05], [2.25, 67, 0.11, 0.18],
  [2.85, 69, 0.12, -0.1], [3.35, 74, 0.14, 0.05], [3.78, 72, 0.1, 0.2],
  // water
  [4.62, 65, 0.13, -0.15], [5.08, 72, 0.12, 0.15], [5.5, 69, 0.11, -0.05], [5.95, 72, 0.1, 0.2],
  [6.38, 77, 0.13, 0.05], [6.82, 74, 0.1, -0.2], [7.25, 72, 0.11, 0.1], [7.68, 69, 0.1, -0.1],
  [8.1, 67, 0.1, 0.18], [8.52, 69, 0.11, -0.05], [8.92, 72, 0.12, 0.08],
  // escapement — measured, tick-like motifs
  [9.7, 62, 0.13, -0.1], [10.25, 69, 0.1, 0.15], [10.85, 65, 0.11, -0.12], [11.4, 72, 0.1, 0.1],
  [11.95, 69, 0.1, 0.0], [12.45, 74, 0.12, 0.14], [12.95, 72, 0.1, -0.12], [13.45, 69, 0.1, 0.1],
  [13.9, 67, 0.09, -0.18], [14.35, 69, 0.1, 0.05], [14.75, 65, 0.11, 0.0],
  // transmission — rising sequence
  [15.42, 60, 0.12, -0.18], [15.76, 62, 0.1, 0.12], [16.1, 67, 0.11, -0.08], [16.44, 69, 0.1, 0.18],
  [16.78, 72, 0.11, -0.12], [17.12, 74, 0.12, 0.08], [17.46, 79, 0.13, 0.0], [17.82, 69, 0.09, 0.2],
  [18.16, 67, 0.1, -0.15], [18.5, 69, 0.09, 0.12], [18.84, 72, 0.1, -0.05], [19.18, 74, 0.11, 0.15],
  [19.52, 69, 0.1, -0.1], [19.85, 67, 0.1, 0.1], [20.1, 72, 0.11, 0.0],
  // cam cutaway — playful
  [20.62, 69, 0.12, -0.1], [20.95, 72, 0.1, 0.14], [21.28, 74, 0.11, 0.0], [21.62, 76, 0.12, 0.16],
  [21.95, 74, 0.1, -0.12], [22.24, 72, 0.1, 0.06],
  // reporting pavilion
  [22.55, 65, 0.13, -0.14], [22.88, 69, 0.11, 0.12], [23.22, 72, 0.1, -0.06], [23.56, 74, 0.12, 0.16],
  [23.9, 72, 0.1, -0.12], [24.24, 69, 0.1, 0.1], [24.58, 67, 0.1, -0.1], [24.92, 69, 0.11, 0.14],
  [25.26, 72, 0.11, -0.05], [25.6, 77, 0.13, 0.1], [25.94, 81, 0.12, -0.05], [26.2, 79, 0.1, 0.14],
  // finale — warm D major pentatonic resolution
  [26.56, 62, 0.13, -0.15], [26.92, 69, 0.12, 0.12], [27.28, 74, 0.12, -0.06], [27.64, 78, 0.14, 0.14],
  [28.0, 81, 0.13, -0.08], [28.38, 74, 0.1, 0.16], [28.72, 69, 0.09, -0.1], [29.08, 86, 0.1, 0.04],
  [29.42, 81, 0.08, -0.04], [29.7, 74, 0.07, 0.08],
];

const SCENE_FOR = (t) => {
  for (let i = SCENE_BOUNDS.length - 2; i >= 0; i--) if (t >= SCENE_BOUNDS[i]) return i;
  return 0;
};

export class Soundscape {
  constructor() {
    this.ctx = null;
    this.started = false;
    this.muted = false;
    this.masterVolume = 0.82;
    this.startOffset = 0;
    this.lastPluckIdx = 0;
    this.padScene = -1;
    this.padVoices = null;
    this.voices = [];
    this.ambience = null;
    this._timer = null;
  }

  _ensureContext() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC({ latencyHint: 'playback' });
    this.ctx = ctx;
    // master chain with a gentle safety compressor
    this.master = ctx.createGain();
    this.master.gain.value = this.muted ? 0 : this.masterVolume;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16; this.comp.knee.value = 22; this.comp.ratio.value = 4;
    this.comp.attack.value = 0.006; this.comp.release.value = 0.24;
    this.master.connect(this.comp).connect(ctx.destination);
    // buses
    this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0.9; this.musicBus.connect(this.master);
    this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = 1.0; this.sfxBus.connect(this.master);
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this._makeImpulse(2.3, 2.6);
    this.reverbGain = ctx.createGain(); this.reverbGain.gain.value = 0.34;
    this.reverb.connect(this.reverbGain).connect(this.master);
    // noise buffer (2s white noise)
    this.noiseBuffer = this._makeNoise(2.0);
    return ctx;
  }

  _makeNoise(seconds) {
    const ctx = this.ctx, len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let s = 1234567;
    for (let i = 0; i < len; i++) {
      s = (s * 1664525 + 1013904223) >>> 0;
      d[i] = (s / 2147483648 - 1) * 0.8;
    }
    return buf;
  }

  _makeImpulse(seconds, decay) {
    const ctx = this.ctx, len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    let s = 98765;
    const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 2147483648 - 1; };
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, decay);
        lp = lp * 0.55 + rand() * 0.45;
        d[i] = lp * env * (i < 400 ? i / 400 : 1) * 0.7;
      }
    }
    return buf;
  }

  _pan(node, pan) {
    if (this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner(); p.pan.value = pan; node.connect(p); return p;
    }
    return node;
  }

  _noiseSource(playbackRate = 1, loop = false) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer; src.loop = loop; src.playbackRate.value = playbackRate;
    return src;
  }

  /* ------------------------------ start / stop ------------------------------ */

  async start(filmTime = 0) {
    const ctx = this._ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') { try { await ctx.resume(); } catch { /* waiting for gesture */ } }
    if (ctx.state !== 'running') return false;
    if (this.started) return true;
    this.started = true;
    this.startOffset = ctx.currentTime - filmTime;
    const scene = SCENE_FOR(filmTime);
    this.padScene = -1;
    this._setPad(scene, 0.05);
    this.lastPluckIdx = PLUCKS.findIndex(([t]) => t > filmTime + 0.02);
    if (this.lastPluckIdx < 0) this.lastPluckIdx = PLUCKS.length;
    this._startAmbience(filmTime);
    return true;
  }

  resume() { return this.start(0); }

  setMuted(m) {
    this.muted = m;
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.linearRampToValueAtTime(m ? 0 : this.masterVolume, now + 0.15);
    }
  }

  _startAmbience(filmTime) {
    const ctx = this.ctx;
    // looping filtered noise = gentle stream / hall air
    const src = this._noiseSource(1, true);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = 0.55;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2100; lp.Q.value = 0.4;
    const g = ctx.createGain(); g.gain.value = 0.0;
    src.connect(bp).connect(lp).connect(g);
    g.connect(this.master);
    const rev = ctx.createGain(); rev.gain.value = 0.15; g.connect(rev).connect(this.reverb);
    // slow LFO on filter frequency to make the water breathe
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.21;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 170;
    lfo.connect(lfoGain).connect(bp.frequency);
    src.start(ctx.currentTime); lfo.start(ctx.currentTime);
    const now = ctx.currentTime;
    g.gain.linearRampToValueAtTime(0.075, now + 2.2);
    this.ambience = { src, lfo, g, bp };
  }

  /* ------------------------------ pads ------------------------------ */

  _setPad(scene, gain = 0.055) {
    const ctx = this.ctx;
    if (scene === this.padScene) return;
    const now = ctx.currentTime;
    // fade out old pad
    if (this.padVoices) {
      const old = this.padVoices;
      old.gain.gain.cancelScheduledValues(now);
      old.gain.gain.setValueAtTime(old.gain.gain.value, now);
      old.gain.gain.linearRampToValueAtTime(0, now + 1.6);
      old.nodes.forEach((n) => { try { n.stop(now + 1.8); } catch { /* already stopped */ } });
      setTimeout(() => { try { old.gain.disconnect(); } catch { /* ignore */ } }, 2400);
    }
    const chords = PAD_CHORDS[scene] || PAD_CHORDS[0];
    const out = ctx.createGain(); out.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 1250; filter.Q.value = 0.35;
    filter.connect(out); out.connect(this.musicBus);
    const send = ctx.createGain(); send.gain.value = 0.4; out.connect(send).connect(this.reverb);
    const nodes = [];
    chords.forEach((m, i) => {
      const f = mtof(m);
      const osc = ctx.createOscillator(); osc.type = i < 2 ? 'sine' : 'triangle'; osc.frequency.value = f;
      osc.detune.value = (i % 2 ? 1 : -1) * (2 + i * 1.5);
      const g = ctx.createGain(); g.gain.value = 0.16 - i * 0.018;
      osc.connect(g).connect(filter);
      // subtle slow amplitude breathing per voice
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09 + i * 0.037;
      const lg = ctx.createGain(); lg.gain.value = 0.035;
      lfo.connect(lg).connect(g.gain);
      osc.start(now); lfo.start(now);
      nodes.push(osc, lfo);
    });
    // low drone
    const root = mtof(DRONE_ROOT[scene]);
    for (const [mult, vol, type] of [[1, 0.3, 'sine'], [0.5, 0.22, 'sine'], [2, 0.07, 'triangle']]) {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = root * mult;
      const g = ctx.createGain(); g.gain.value = vol;
      o.connect(g).connect(out); o.start(now); nodes.push(o);
    }
    out.gain.linearRampToValueAtTime(gain, now + 1.8);
    this.padScene = scene;
    this.padVoices = { gain: out, nodes, scene };
  }

  /* ------------------------------ instruments ------------------------------ */

  playPluck(filmTime, midi, vel, pan = 0) {
    const ctx = this.ctx;
    const t = this._ctxTime(filmTime);
    const f = mtof(midi);
    const dur = 2.4 - Math.min(1.0, (midi - 50) * 0.02);
    const amp = 0.52 * vel;
    // body oscillator
    const o1 = ctx.createOscillator(); o1.type = 'triangle'; o1.frequency.value = f;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2.003;
    const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = f * 0.999; o3.detune.value = 3;
    const g2 = ctx.createGain(); g2.gain.value = 0.28;
    const g3 = ctx.createGain(); g3.gain.value = 0.35;
    const ampGain = ctx.createGain();
    ampGain.gain.setValueAtTime(0.0001, t);
    ampGain.gain.linearRampToValueAtTime(amp, t + 0.008);
    ampGain.gain.exponentialRampToValueAtTime(amp * 0.32, t + 0.18);
    ampGain.gain.exponentialRampToValueAtTime(0.0006, t + dur);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3300; lp.Q.value = 0.5;
    o1.connect(lp); o2.connect(g2).connect(lp); o3.connect(g3).connect(lp);
    lp.connect(ampGain);
    const p = this._pan(ampGain, pan);
    p.connect(this.musicBus);
    const send = ctx.createGain(); send.gain.value = 0.55; p.connect(send).connect(this.reverb);
    o1.start(t); o2.start(t); o3.start(t);
    o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05); o3.stop(t + dur + 0.05);
    // pick / nail transient
    const n = this._noiseSource(1);
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 2600 + (midi - 60) * 30; nf.Q.value = 1.1;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(amp * 0.45, t);
    ng.gain.exponentialRampToValueAtTime(0.0005, t + 0.035);
    n.connect(nf).connect(ng).connect(this.musicBus);
    n.start(t); n.stop(t + 0.06);
  }

  _ctxTime(filmTime) {
    return Math.max(this.ctx.currentTime + 0.005, this.startOffset + filmTime);
  }

  /* ------------------------------ SFX ------------------------------ */

  playTick(filmTime, vol = 0.1, pan = -0.12) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx, t = this._ctxTime(filmTime);
    // wooden clack
    for (const [f0, f1, dur, gain, type] of [[780, 460, 0.055, vol, 'triangle'], [1450, 900, 0.035, vol * 0.4, 'sine']]) {
      const o = ctx.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0004, t + dur);
      const p = this._pan(g, 0); o.connect(g); g.connect(p); p.connect(this.sfxBus); o.start(t); o.stop(t + dur + 0.02);
      o.connect(g);
    }
    // tiny latch click noise
    const n = this._noiseSource(1.4);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2300; bp.Q.value = 1.8;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(vol * 0.55, t); ng.gain.exponentialRampToValueAtTime(0.0004, t + 0.03);
    n.connect(bp).connect(ng); const pn = this._pan(ng, pan); pn.connect(this.sfxBus);
    n.start(t); n.stop(t + 0.05);
  }

  playSplash(filmTime, vol = 0.05) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx, t = this._ctxTime(filmTime);
    const n = this._noiseSource(1.0 + Math.random() * 0.25);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(1500, t); bp.frequency.exponentialRampToValueAtTime(650, t + 0.22); bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.28);
    n.connect(bp).connect(g); const p = this._pan(g, -0.3); p.connect(this.sfxBus);
    const send = ctx.createGain(); send.gain.value = 0.25; p.connect(send).connect(this.reverb);
    n.start(t); n.stop(t + 0.32);
  }

  playDrum(filmTime, vol = 0.34, pan = 0.08) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx, t = this._ctxTime(filmTime);
    // tight membrane thump with pitch drop
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(146, t); o.frequency.exponentialRampToValueAtTime(56, t + 0.16);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.44);
    o.connect(g); const p = this._pan(g, pan); p.connect(this.sfxBus);
    const send = ctx.createGain(); send.gain.value = 0.22; p.connect(send).connect(this.reverb);
    o.start(t); o.stop(t + 0.5);
    // skin / stick noise
    const n = this._noiseSource(0.9);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 760; bp.Q.value = 0.8;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(vol * 0.4, t); ng.gain.exponentialRampToValueAtTime(0.0005, t + 0.07);
    n.connect(bp).connect(ng).connect(p); n.start(t); n.stop(t + 0.1);
  }

  playBell(filmTime, vol = 0.26, pan = 0.16) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const strikes = [[0, 0.85], [0.17, 0.62], [0.34, 0.48]];
    for (const [dt, k] of strikes) {
      const t = this._ctxTime(filmTime + dt);
      const base = 1120;
      const partials = [[1, 1, 0.75], [2.02, 0.48, 0.6], [2.74, 0.34, 0.5], [3.58, 0.2, 0.4], [4.4, 0.12, 0.3]];
      partials.forEach(([r, a, d], idx) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = base * r * (1 + (idx % 2 ? 0.002 : -0.001));
        const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol * a * k, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0004, t + d * 0.95);
        o.connect(g); const p = this._pan(g, pan); p.connect(this.sfxBus);
        const send = ctx.createGain(); send.gain.value = 0.5; p.connect(send).connect(this.reverb);
        o.start(t); o.stop(t + d + 0.05);
      });
      // clapper
      const n = this._noiseSource(1.6);
      const bp = ctx.createBiquadFilter(); bp.type = 'highpass'; bp.frequency.value = 3800;
      const ng = ctx.createGain(); ng.gain.setValueAtTime(vol * 0.25 * k, t); ng.gain.exponentialRampToValueAtTime(0.0004, t + 0.03);
      n.connect(bp).connect(ng); const pn = this._pan(ng, pan); pn.connect(this.sfxBus);
      n.start(t); n.stop(t + 0.05);
    }
  }

  playChime(filmTime, vol = 0.3, pan = -0.08) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx, t = this._ctxTime(filmTime);
    const base = 278;
    const partials = [[0.5, 0.26, 2.4], [1, 1.0, 2.0], [1.21, 0.42, 1.7], [1.57, 0.33, 1.3], [2.02, 0.24, 1.05], [2.52, 0.17, 0.8], [3.04, 0.1, 0.6]];
    partials.forEach(([r, a, d], idx) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = base * r * (1 + (idx - 2) * 0.0015);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * a, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0004, t + d);
      o.connect(g); const p = this._pan(g, pan); p.connect(this.sfxBus);
      const send = ctx.createGain(); send.gain.value = 0.5; p.connect(send).connect(this.reverb);
      o.start(t); o.stop(t + d + 0.05);
    });
    const n = this._noiseSource(0.8);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 1.2;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(vol * 0.3, t); ng.gain.exponentialRampToValueAtTime(0.0004, t + 0.05);
    n.connect(bp).connect(ng); const pn = this._pan(ng, pan); pn.connect(this.sfxBus);
    n.start(t); n.stop(t + 0.08);
  }

  playGong(filmTime, vol = 0.18) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx, t = this._ctxTime(filmTime);
    const base = 148;
    const partials = [[1, 1, 4.4], [1.52, 0.52, 3.4], [2.04, 0.42, 2.9], [2.65, 0.3, 2.2], [3.34, 0.2, 1.6], [4.2, 0.13, 1.1]];
    partials.forEach(([r, a, d], idx) => {
      const o = ctx.createOscillator(); o.type = idx < 2 ? 'sine' : 'triangle'; o.frequency.value = base * r;
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol * a, t + 0.04 + idx * 0.01);
      g.gain.exponentialRampToValueAtTime(0.0004, t + d);
      o.connect(g); const p = this._pan(g, -0.22); p.connect(this.sfxBus);
      const send = ctx.createGain(); send.gain.value = 0.65; p.connect(send).connect(this.reverb);
      o.start(t); o.stop(t + d + 0.1);
    });
  }

  /* ------------------------------ per-frame scheduler ------------------------------ */

  _bootTime() {
    // tiny soft opening gong when audio is available right at the start
    if (this.startOffset + 0.12 > this.ctx.currentTime - 0.05 && this.startOffset >= 0) {
      this.playGong(0.15, 0.08);
    }
  }

  /** Called every frame with the current film time and physics events. */
  update(filmTime, physicsEvents) {
    if (!this.started || !this.ctx) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    const nowFilm = ctx.currentTime - this.startOffset;
    // pads follow the narrative section
    const scene = SCENE_FOR(Math.max(0, nowFilm));
    if (scene !== this.padScene) this._setPad(scene, scene === 6 ? 0.062 : 0.055);
    // schedule plucks in the look-ahead window (uses wall-clock audio time)
    const horizon = nowFilm + 0.22;
    while (this.lastPluckIdx < PLUCKS.length && PLUCKS[this.lastPluckIdx][0] <= horizon) {
      const [t, midi, vel, pan] = PLUCKS[this.lastPluckIdx];
      if (t >= nowFilm - 0.06) this.playPluck(t, midi, vel, pan);
      this.lastPluckIdx++;
    }
    // water ambience follows the water chapter a little
    if (this.ambience) {
      const target = 0.05 + 0.045 * Math.max(0, 1 - Math.abs(filmTime - 9.0) / 5.5);
      this.ambience.g.gain.setTargetAtTime(target, ctx.currentTime, 0.8);
    }
    // physics events (ticks, puppet appearances) → sound
    for (const ev of physicsEvents || []) {
      if (ev.type === 'tick') {
        const vol = filmTime < 9.5 ? 0.085 : filmTime < 20.3 ? 0.12 : 0.065;
        this.playTick(filmTime + 0.01, vol);
        if (filmTime > 9.3 && filmTime < 15.3) this.playSplash(filmTime + 0.03, 0.035);
      } else if (ev.type === 'puppetOut') {
        let vol = 0;
        if (filmTime >= 19.8 && filmTime < 22.4) vol = 0.32;
        else if (filmTime >= 22.4 && filmTime < 26.4) vol = 0.38;
        else if (filmTime >= 26.4) vol = 0.24;
        else vol = 0.0;
        if (vol <= 0) continue;
        const pan = [-0.28, -0.14, 0.0, 0.14, 0.28][ev.floor] ?? 0;
        const v = vol * (0.85 + 0.15 * Math.min(1, Math.max(0, 1 - Math.abs(filmTime - 23.2) / 6)));
        if (ev.kind === 'drum') this.playDrum(filmTime + 0.02, v, pan);
        else if (ev.kind === 'bell') this.playBell(filmTime + 0.02, v * 0.78, pan);
        else this.playChime(filmTime + 0.02, v * 0.9, pan);
      }
    }
  }

  /** Extra musical punctuation on section boundaries (called from main). */
  onCut(filmTime) {
    if (!this.started || !this.ctx || this.ctx.state !== 'running') return;
    if (filmTime < 0.3) return;
    if (filmTime > 11 && filmTime < 20) this.playGong(filmTime, 0.07);
    else this.playChime(filmTime, 0.05, 0.0);
  }

  dispose() {
    if (this._timer) clearInterval(this._timer);
    if (!this.ctx) return;
    const ctx = this.ctx;
    try {
      if (this.padVoices) this.padVoices.nodes.forEach((n) => { try { n.stop(); } catch { /* ignore */ } });
      if (this.ambience) { try { this.ambience.src.stop(); this.ambience.lfo.stop(); } catch { /* ignore */ } }
      this.master.gain.cancelScheduledValues(ctx.currentTime);
      this.master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(() => { try { ctx.close(); } catch { /* ignore */ } }, 350);
    } catch { /* ignore */ }
    this.started = false; this.ctx = null; this.padVoices = null; this.ambience = null;
  }
}

export default Soundscape;
