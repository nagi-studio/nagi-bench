// Every sound is synthesized at runtime. No samples, audio files, or network assets.
export class Soundscape {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
    this.started = false;
    this.lastTime = 0;
    this.lastNote = -1;
    this.lastChapter = -1;
    this.noiseBuffer = null;
  }

  async init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 16;
    compressor.ratio.value = 5;
    compressor.attack.value = .004;
    compressor.release.value = .22;
    this.master = this.ctx.createGain();
    this.master.gain.value = .0001;
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 256;
    this.master.connect(compressor).connect(this.analyser).connect(this.ctx.destination);

    const length = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let brown = 0;
    for (let i = 0; i < length; i++) {
      brown = (brown + (Math.random() * 2 - 1) * .025) / 1.025;
      data[i] = brown * 3.2;
    }

    this.startBed();
  }

  startBed() {
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const bedGain = ctx.createGain();
    bedGain.gain.value = .18;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 720;
    lowpass.Q.value = .4;
    bedGain.connect(lowpass).connect(this.master);

    for (const [frequency, detune, level] of [[73.416, -4, .18], [110, 3, .12], [146.832, 0, .055]]) {
      const oscillator = ctx.createOscillator();
      oscillator.type = frequency < 100 ? 'sine' : 'triangle';
      oscillator.frequency.value = frequency;
      oscillator.detune.value = detune;
      const gain = ctx.createGain();
      gain.gain.value = level;
      oscillator.connect(gain).connect(bedGain);
      oscillator.start(now);
    }

    const lfo = ctx.createOscillator();
    lfo.frequency.value = .075;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = .045;
    lfo.connect(lfoGain).connect(bedGain.gain);
    lfo.start(now);

    const water = ctx.createBufferSource();
    water.buffer = this.noiseBuffer;
    water.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 1350;
    waterFilter.Q.value = .55;
    const waterGain = ctx.createGain();
    waterGain.gain.value = .085;
    water.connect(waterFilter).connect(waterGain).connect(this.master);
    water.start(now);

    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = .36;
    const feedback = ctx.createGain();
    feedback.gain.value = .22;
    const wet = ctx.createGain();
    wet.gain.value = .2;
    delay.connect(feedback).connect(delay);
    delay.connect(wet).connect(this.master);
    this.delay = delay;
  }

  async setEnabled(enabled) {
    await this.init();
    if (!this.ctx) return false;
    this.enabled = enabled;
    if (enabled) await this.ctx.resume();
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(enabled ? .42 : .0001, now, .12);
    return enabled;
  }

  note(frequency, when, level = .1, duration = 2.1) {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const oscillator = ctx.createOscillator();
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(frequency, when);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, when);
    gain.gain.exponentialRampToValueAtTime(level, when + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, when + duration);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, when);
    filter.frequency.exponentialRampToValueAtTime(700, when + duration);
    oscillator.connect(filter).connect(gain);
    gain.connect(this.master);
    if (this.delay) gain.connect(this.delay);
    oscillator.start(when);
    oscillator.stop(when + duration + .05);
  }

  tick(when = this.ctx?.currentTime ?? 0, strength = 1) {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 2400;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.055 * strength, when);
    gain.gain.exponentialRampToValueAtTime(.0001, when + .045);
    source.connect(filter).connect(gain).connect(this.master);
    source.start(when, Math.random());
    source.stop(when + .05);
  }

  bell(when = this.ctx?.currentTime ?? 0) {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    for (const [ratio, level, decay] of [[1, .15, 2.6], [2.01, .07, 1.8], [2.74, .035, 1.2], [4.07, .018, .7]]) {
      const oscillator = ctx.createOscillator();
      oscillator.type = 'sine';
      oscillator.frequency.value = 523.25 * ratio;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(.0001, when);
      gain.gain.exponentialRampToValueAtTime(level, when + .006);
      gain.gain.exponentialRampToValueAtTime(.0001, when + decay);
      oscillator.connect(gain).connect(this.master);
      if (this.delay) gain.connect(this.delay);
      oscillator.start(when);
      oscillator.stop(when + decay + .05);
    }
  }

  drum(when = this.ctx?.currentTime ?? 0) {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const oscillator = ctx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(145, when);
    oscillator.frequency.exponentialRampToValueAtTime(52, when + .18);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.2, when);
    gain.gain.exponentialRampToValueAtTime(.0001, when + .32);
    oscillator.connect(gain).connect(this.master);
    oscillator.start(when);
    oscillator.stop(when + .34);

    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 850;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(.055, when);
    noiseGain.gain.exponentialRampToValueAtTime(.0001, when + .12);
    source.connect(filter).connect(noiseGain).connect(this.master);
    source.start(when, Math.random() * .8);
    source.stop(when + .14);
  }

  transition(when = this.ctx?.currentTime ?? 0) {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const source = ctx.createBufferSource();
    source.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, when);
    filter.frequency.exponentialRampToValueAtTime(1800, when + .55);
    filter.Q.value = .8;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, when);
    gain.gain.exponentialRampToValueAtTime(.035, when + .18);
    gain.gain.exponentialRampToValueAtTime(.0001, when + .62);
    source.connect(filter).connect(gain).connect(this.master);
    source.start(when, Math.random());
    source.stop(when + .65);
  }

  debug() {
    if (!this.ctx || !this.analyser) return { enabled: this.enabled, state: 'uninitialized' };
    const samples = new Float32Array(this.analyser.fftSize);
    this.analyser.getFloatTimeDomainData(samples);
    let sum = 0;
    let peak = 0;
    for (const value of samples) {
      sum += value * value;
      peak = Math.max(peak, Math.abs(value));
    }
    return {
      enabled: this.enabled,
      state: this.ctx.state,
      currentTime: this.ctx.currentTime,
      rms: Math.sqrt(sum / samples.length),
      peak,
      master: this.master.gain.value,
    };
  }

  update(time, chapter) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [146.832, 174.614, 196, 220, 261.626, 220, 196, 174.614];
    const noteIndex = Math.floor(time / 2.25);
    if (noteIndex !== this.lastNote) {
      this.lastNote = noteIndex;
      this.note(notes[mod(noteIndex, notes.length)], now + .02, noteIndex % 4 === 0 ? .095 : .065, 2.3);
    }
    if (chapter !== this.lastChapter) {
      this.lastChapter = chapter;
      if (chapter > 0) this.transition(now);
    }
    if (time > 29.2 && this.lastTime <= 29.2) {
      this.master.gain.setTargetAtTime(.12, now, .8);
    }
    this.lastTime = time;
  }
}

function mod(n, m) { return ((n % m) + m) % m; }
