// ============================================================================
// audio.js — all music & SFX synthesized at runtime with the Web Audio API.
// No audio files. A master compressor keeps levels safe.
// ============================================================================

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.started = false;
    this._nextNoteSim = 2.0;   // next melody time, in sim seconds
    this._noteIdx = 0;
    this._simOffset = 0;       // ctx.currentTime - simTime at last schedule
  }

  // must be called from a user gesture OR when autoplay is allowed
  start() {
    if (this.ctx) { this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;

    // master chain: gentle bus -> compressor (anti-clip) -> destination
    this.master = ctx.createGain();
    this.master.gain.value = 0.85;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16;
    this.comp.knee.value = 12;
    this.comp.ratio.value = 5;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.28;
    this.master.connect(this.comp);
    this.comp.connect(ctx.destination);

    this.musicBus = ctx.createGain(); this.musicBus.gain.value = 0.5;
    this.sfxBus = ctx.createGain(); this.sfxBus.gain.value = 0.9;
    this.ambBus = ctx.createGain(); this.ambBus.gain.value = 0.4;
    for (const b of [this.musicBus, this.sfxBus, this.ambBus]) b.connect(this.master);

    // music echo
    this.delay = ctx.createDelay(1.0);
    this.delay.delayTime.value = 0.27;
    const fb = ctx.createGain(); fb.gain.value = 0.24;
    const wet = ctx.createGain(); wet.gain.value = 0.22;
    this.musicBus.connect(this.delay);
    this.delay.connect(fb); fb.connect(this.delay);
    this.delay.connect(wet); wet.connect(this.master);

    this._startAmbient();
    this.started = true;
  }

  get suspended() { return !this.ctx || this.ctx.state !== 'running'; }

  // ---------------------------------------------------------------- ambient
  _startAmbient() {
    const ctx = this.ctx;
    // looping filtered noise = distant water
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.03 * w) / 1.03;      // brown-ish
      d[i] = last * 2.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 640; bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.value = 0.14;
    // slow wobble on the filter = babbling
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.37;
    const lfoG = ctx.createGain(); lfoG.gain.value = 190;
    lfo.connect(lfoG); lfoG.connect(bp.frequency);
    src.connect(bp); bp.connect(g); g.connect(this.ambBus);
    src.start(); lfo.start();
    // faint high trickle
    const src2 = ctx.createBufferSource(); src2.buffer = buf; src2.loop = true; src2.playbackRate.value = 1.7;
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2400;
    const g2 = ctx.createGain(); g2.gain.value = 0.02;
    src2.connect(hp); hp.connect(g2); g2.connect(this.ambBus);
    src2.start();
  }

  // ---------------------------------------------------------------- helpers
  _env(t0, a, d, peak = 1) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0001), t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
    return g;
  }
  _osc(type, freq, t0, dur) {
    const o = this.ctx.createOscillator();
    o.type = type; o.frequency.setValueAtTime(freq, t0);
    o.start(t0); o.stop(t0 + dur + 0.05);
    return o;
  }
  _noiseBurst(t0, dur) {
    const ctx = this.ctx;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const s = ctx.createBufferSource(); s.buffer = buf;
    s.start(t0);
    return s;
  }

  // ---------------------------------------------------------------- SFX
  // wooden clack of the escapement catch
  clack(strength = 1) {
    if (!this.started) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const v = Math.min(1, 0.45 + strength * 0.5);
    const n = this._noiseBurst(t, 0.045);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1350; bp.Q.value = 1.4;
    const ng = this._env(t, 0.002, 0.05, 0.5 * v);
    n.connect(bp); bp.connect(ng); ng.connect(this.sfxBus);
    const o = this._osc('sine', 165, t, 0.12);
    o.frequency.exponentialRampToValueAtTime(88, t + 0.1);
    const og = this._env(t, 0.003, 0.11, 0.5 * v);
    o.connect(og); og.connect(this.sfxBus);
  }

  // the great bell
  bell() {
    if (!this.started) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const f0 = 196;
    const partials = [[1, 0.55, 4.2], [2.09, 0.33, 3.1], [3.44, 0.20, 2.2], [5.24, 0.11, 1.5], [6.9, 0.05, 1.0]];
    for (const [ratio, amp, dur] of partials) {
      const o = this._osc('sine', f0 * ratio, t, dur);
      o.detune.setValueAtTime((Math.random() - 0.5) * 6, t);
      const g = this._env(t, 0.004, dur, amp * 0.55);
      o.connect(g); g.connect(this.sfxBus);
    }
    const n = this._noiseBurst(t, 0.03);
    const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
    const ng = this._env(t, 0.001, 0.03, 0.18);
    n.connect(hp); hp.connect(ng); ng.connect(this.sfxBus);
  }

  // droplet plip (very soft, throttled by caller)
  plip() {
    if (!this.started) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = this._osc('sine', 760, t, 0.07);
    o.frequency.exponentialRampToValueAtTime(430, t + 0.06);
    const g = this._env(t, 0.002, 0.065, 0.05);
    o.connect(g); g.connect(this.sfxBus);
  }

  // jack carriage knock / slide
  knock(out = true) {
    if (!this.started) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const n = this._noiseBurst(t, 0.04);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
    bp.frequency.value = out ? 900 : 620; bp.Q.value = 1.2;
    const g = this._env(t, 0.002, 0.06, 0.16);
    n.connect(bp); bp.connect(g); g.connect(this.sfxBus);
    const o = this._osc('triangle', out ? 240 : 180, t, 0.08);
    const og = this._env(t, 0.003, 0.08, 0.1);
    o.connect(og); og.connect(this.sfxBus);
  }

  // ---------------------------------------------------------------- music
  // gentle pentatonic pluck melody + drone; scheduled against sim time
  updateMusic(simTime) {
    if (!this.started || this.ctx.state !== 'running') return;
    const ctx = this.ctx;
    const audioNow = ctx.currentTime;
    // schedule ahead 0.35 s
    while (this._nextNoteSim < simTime + 0.35) {
      const whenAudio = audioNow + Math.max(0.01, this._nextNoteSim - simTime);
      this._playNote(this._noteIdx, whenAudio);
      const beat = 0.545;                      // ~110 bpm eighth grid
      this._nextNoteSim += beat;
      this._noteIdx++;
    }
  }

  _playNote(i, t) {
    // D 宫 pentatonic: D E F# A B
    const scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33];
    // hand-written gentle phrase (deterministic), indexes into scale; -1 = rest
    const phrase = [
      0, -1, 2, -1, 3, 2, -1, 1,
      2, -1, 3, -1, 5, -1, 3, -1,
      4, -1, 3, 2, 1, -1, 2, -1,
      0, -1, 1, 2, 3, -1, -1, -1,
    ];
    const n = phrase[i % phrase.length];
    if (n >= 0 && i % 2 === 0 || (n >= 0 && (i * 7) % 5 > 1)) {
      const f = scale[n];
      this._pluck(f, t, 0.16);
      if (i % 16 === 8) this._pluck(f * 2, t, 0.05);   // sparkle octave
    }
    // low drone every 8 eighths
    if (i % 16 === 0) this._drone(146.83, t, 4.2);      // D3
    if (i % 16 === 8) this._drone(220.0, t, 4.0);       // A3
  }

  _pluck(freq, t, vel) {
    const ctx = this.ctx;
    const o1 = this._osc('triangle', freq, t, 0.9);
    const o2 = this._osc('sine', freq * 2.001, t, 0.5);
    const g = this._env(t, 0.004, 0.75, vel);
    const g2 = this._env(t, 0.002, 0.3, vel * 0.25);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2100;
    o1.connect(g); o2.connect(g2);
    g.connect(lp); g2.connect(lp);
    lp.connect(this.musicBus);
  }

  _drone(freq, t, dur) {
    const ctx = this.ctx;
    const o1 = this._osc('sine', freq, t, dur);
    const o2 = this._osc('sine', freq * 1.005, t, dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.055, t + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.0001, t + dur);
    o1.connect(g); o2.connect(g);
    g.connect(this.musicBus);
  }
}
