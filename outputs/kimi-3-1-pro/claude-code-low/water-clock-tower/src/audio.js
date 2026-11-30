export class Soundscape {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.nextNote = 0;
    this.noteIndex = 0;
    this.lastTick = -1;
    this.lastBell = -1;
  }
  async enable() {
    if (!this.ctx) this.init();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.enabled = true;
  }
  init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC();
    const c = this.ctx;
    this.master = c.createGain();
    this.master.gain.value = 0.38;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -15; comp.knee.value = 18; comp.ratio.value = 4;
    comp.attack.value = .01; comp.release.value = .25;
    this.master.connect(comp).connect(c.destination);
    this.reverb = c.createConvolver();
    const ir = c.createBuffer(2, c.sampleRate * 2.4, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.3) * .45;
    }
    this.reverb.buffer = ir;
    const wet = c.createGain(); wet.gain.value = .18;
    this.reverb.connect(wet).connect(this.master);
    this.ambience();
  }
  ambience() {
    const c = this.ctx;
    const len = c.sampleRate * 3;
    const buffer = c.createBuffer(1, len, c.sampleRate);
    const d = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = last * .985 + (Math.random() * 2 - 1) * .015; d[i] = last; }
    const src = c.createBufferSource(); src.buffer = buffer; src.loop = true;
    const filter = c.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = 1100; filter.Q.value = .35;
    const gain = c.createGain(); gain.gain.value = .18;
    src.connect(filter).connect(gain).connect(this.master); src.start();
    [55, 82.41].forEach((f, i) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = f; g.gain.value = i ? .012 : .019;
      o.connect(g).connect(this.master); o.start();
    });
  }
  tone(freq, at, duration, volume = .05, type = 'sine', pan = 0) {
    if (!this.ctx) return;
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    const p = c.createStereoPanner(); p.pan.value = pan;
    o.type = type; o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(.0001, at);
    g.gain.exponentialRampToValueAtTime(volume, at + .025);
    g.gain.exponentialRampToValueAtTime(.0001, at + duration);
    o.connect(g).connect(p); p.connect(this.master); p.connect(this.reverb);
    o.start(at); o.stop(at + duration + .05);
  }
  tick(strength = 1) {
    if (!this.enabled) return;
    const c = this.ctx, now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(1250, now); o.frequency.exponentialRampToValueAtTime(260, now + .055);
    f.type = 'highpass'; f.frequency.value = 300;
    g.gain.setValueAtTime(.055 * strength, now); g.gain.exponentialRampToValueAtTime(.0001, now + .08);
    o.connect(f).connect(g).connect(this.master); o.start(); o.stop(now + .1);
  }
  bell(big = false) {
    if (!this.enabled) return;
    const now = this.ctx.currentTime;
    const base = big ? 196 : 293.66;
    [1, 2.01, 2.74, 4.08, 5.4].forEach((r, i) => this.tone(base * r, now, big ? 3.2 : 2.2, .075 / (1 + i * .8), 'sine', .25));
  }
  drum() {
    if (!this.enabled) return;
    const c = this.ctx, now = c.currentTime;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(128, now); o.frequency.exponentialRampToValueAtTime(52, now + .32);
    g.gain.setValueAtTime(.13, now); g.gain.exponentialRampToValueAtTime(.0001, now + .55);
    o.connect(g).connect(this.master); g.connect(this.reverb); o.start(now); o.stop(now + .6);
    const buffer = c.createBuffer(1, c.sampleRate * .12, c.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
    const noise = c.createBufferSource(), filter = c.createBiquadFilter(), ng = c.createGain();
    noise.buffer = buffer; filter.type = 'lowpass'; filter.frequency.value = 650; ng.gain.value = .07;
    noise.connect(filter).connect(ng).connect(this.master); noise.start(now);
  }
  update(time, active = true) {
    if (!this.enabled || !active) return;
    const c = this.ctx;
    if (c.currentTime > this.nextNote) {
      const scale = [220, 246.94, 293.66, 329.63, 392, 440];
      const seq = [0, 2, 4, 1, 3, 5, 2, 0];
      const f = scale[seq[this.noteIndex++ % seq.length]];
      this.tone(f, c.currentTime + .03, 2.8, .025, 'sine', (this.noteIndex % 3 - 1) * .25);
      this.tone(f * 2, c.currentTime + .05, 1.5, .007, 'triangle');
      this.nextNote = c.currentTime + (time < 5 ? 1.8 : 2.4);
    }
  }
  reset() { this.lastTick = -1; this.lastBell = -1; }
}
