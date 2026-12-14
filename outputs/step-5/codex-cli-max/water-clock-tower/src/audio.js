export class AudioEngine {
  constructor() {
    this.context = null;
    this.master = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.reverb = null;
    this.waterGain = null;
    this.nextNoteAt = 0;
    this.noteIndex = 0;
    this.enabled = true;
    this.running = false;
  }

  async start() {
    if (!this.context) this.createGraph();
    if (this.context.state === "suspended") {
      try {
        await this.context.resume();
      } catch {
        this.running = false;
        return;
      }
    }
    this.running = this.context.state === "running";
    if (this.running && this.nextNoteAt === 0) {
      this.nextNoteAt = this.context.currentTime + 0.15;
    }
  }

  createGraph() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.context = new AudioContextClass();
    const context = this.context;

    this.master = context.createGain();
    this.master.gain.value = this.enabled ? 0.34 : 0;

    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -20;
    compressor.knee.value = 18;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.28;

    this.master.connect(compressor);
    compressor.connect(context.destination);

    this.musicBus = context.createGain();
    this.musicBus.gain.value = 0.68;
    this.musicBus.connect(this.master);

    this.sfxBus = context.createGain();
    this.sfxBus.gain.value = 0.74;
    this.sfxBus.connect(this.master);

    this.reverb = context.createConvolver();
    this.reverb.buffer = this.createImpulseResponse(2.8, 2.6);
    const reverbGain = context.createGain();
    reverbGain.gain.value = 0.24;
    this.reverb.connect(reverbGain);
    reverbGain.connect(this.master);
    this.musicBus.connect(this.reverb);
    this.sfxBus.connect(this.reverb);

    this.createDrone();
    this.createWaterNoise();
  }

  createImpulseResponse(duration, decay) {
    const context = this.context;
    const length = Math.floor(context.sampleRate * duration);
    const buffer = context.createBuffer(2, length, context.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = buffer.getChannelData(channel);
      for (let index = 0; index < length; index += 1) {
        const envelope = Math.pow(1 - index / length, decay);
        data[index] = (Math.random() * 2 - 1) * envelope;
      }
    }
    return buffer;
  }

  createNoiseBuffer(duration = 2) {
    const context = this.context;
    const length = Math.floor(context.sampleRate * duration);
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    let previous = 0;
    for (let index = 0; index < length; index += 1) {
      const white = Math.random() * 2 - 1;
      previous = previous * 0.82 + white * 0.18;
      data[index] = previous;
    }
    return buffer;
  }

  createDrone() {
    const context = this.context;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 420;
    filter.Q.value = 0.6;
    filter.connect(this.musicBus);

    for (const [frequency, gainValue, detune] of [
      [73.42, 0.022, -4],
      [110, 0.014, 3],
      [146.83, 0.008, 0]
    ]) {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = detune;
      const gain = context.createGain();
      gain.gain.value = gainValue;
      oscillator.connect(gain);
      gain.connect(filter);
      oscillator.start();
    }

    const lfo = context.createOscillator();
    lfo.frequency.value = 0.055;
    const lfoGain = context.createGain();
    lfoGain.gain.value = 90;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();
  }

  createWaterNoise() {
    const context = this.context;
    const source = context.createBufferSource();
    source.buffer = this.createNoiseBuffer(3);
    source.loop = true;

    const lowpass = context.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 1450;
    lowpass.Q.value = 0.5;

    const highpass = context.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.value = 180;

    this.waterGain = context.createGain();
    this.waterGain.gain.value = 0.018;

    source.connect(lowpass);
    lowpass.connect(highpass);
    highpass.connect(this.waterGain);
    this.waterGain.connect(this.sfxBus);
    source.start();
  }

  pluck(frequency, when, gainValue = 0.055, duration = 2.2) {
    const context = this.context;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2600, when);
    filter.frequency.exponentialRampToValueAtTime(620, when + duration);
    filter.Q.value = 0.7;

    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(gainValue, when + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration);

    const panner = context.createStereoPanner();
    panner.pan.value = Math.sin(frequency) * 0.42;

    filter.connect(envelope);
    envelope.connect(panner);
    panner.connect(this.musicBus);

    for (const [type, ratio, level] of [
      ["triangle", 1, 1],
      ["sine", 2.01, 0.24]
    ]) {
      const oscillator = context.createOscillator();
      oscillator.type = type;
      oscillator.frequency.value = frequency * ratio;
      const partialGain = context.createGain();
      partialGain.gain.value = level;
      oscillator.connect(partialGain);
      partialGain.connect(filter);
      oscillator.start(when);
      oscillator.stop(when + duration + 0.05);
    }
  }

  scheduleMusic() {
    if (!this.running || !this.context) return;
    const pentatonic = [146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 392];
    const patterns = [
      [0, 3, 5, 2, 4, 1, 3, 6],
      [0, 2, 4, 3, 5, 4, 2, 1],
      [2, 4, 5, 3, 1, 4, 6, 3],
      [0, 4, 2, 5, 3, 6, 4, 1]
    ];
    const pattern = patterns[Math.floor(this.noteIndex / 8) % patterns.length];
    const note = pentatonic[pattern[this.noteIndex % 8]];
    const now = this.context.currentTime;

    while (this.nextNoteAt < now + 0.25) {
      const gain = this.noteIndex % 4 === 0 ? 0.062 : 0.043;
      this.pluck(note, this.nextNoteAt, gain, 2.4);
      if (this.noteIndex % 8 === 0) this.pluck(note / 2, this.nextNoteAt, 0.034, 3.4);
      this.nextNoteAt += this.noteIndex % 4 === 0 ? 1.45 : 0.92;
      this.noteIndex += 1;
    }
  }

  update(time, sceneIndex) {
    if (!this.context || !this.waterGain) return;
    const now = this.context.currentTime;
    const waterTarget = sceneIndex === 1 ? 0.075 : sceneIndex === 2 ? 0.042 : 0.022;
    this.waterGain.gain.setTargetAtTime(waterTarget, now, 0.35);
    this.scheduleMusic();
  }

  tick() {
    if (!this.running) return;
    const context = this.context;
    const when = context.currentTime;
    const oscillator = context.createOscillator();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(920, when);
    oscillator.frequency.exponentialRampToValueAtTime(420, when + 0.028);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.018, when + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.045);
    oscillator.connect(gain);
    gain.connect(this.sfxBus);
    oscillator.start(when);
    oscillator.stop(when + 0.05);
  }

  bell() {
    if (!this.running) return;
    const context = this.context;
    const when = context.currentTime;
    for (const [ratio, gainValue, decay] of [
      [1, 0.1, 2.8],
      [2.01, 0.052, 2.1],
      [3.02, 0.024, 1.5],
      [4.18, 0.012, 1.1]
    ]) {
      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = 523.25 * ratio;
      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(gainValue, when + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + decay);
      oscillator.connect(gain);
      gain.connect(this.sfxBus);
      oscillator.start(when);
      oscillator.stop(when + decay + 0.05);
    }
  }

  drum() {
    if (!this.running) return;
    const context = this.context;
    const when = context.currentTime;
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(145, when);
    oscillator.frequency.exponentialRampToValueAtTime(58, when + 0.22);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.16, when + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.34);
    oscillator.connect(gain);
    gain.connect(this.sfxBus);
    oscillator.start(when);
    oscillator.stop(when + 0.36);

    const noise = context.createBufferSource();
    noise.buffer = this.createNoiseBuffer(0.18);
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 900;
    const noiseGain = context.createGain();
    noiseGain.gain.setValueAtTime(0.05, when);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.14);
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.sfxBus);
    noise.start(when);
  }

  whoosh() {
    if (!this.running) return;
    const context = this.context;
    const when = context.currentTime;
    const noise = context.createBufferSource();
    noise.buffer = this.createNoiseBuffer(0.7);
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(280, when);
    filter.frequency.exponentialRampToValueAtTime(1500, when + 0.32);
    filter.frequency.exponentialRampToValueAtTime(420, when + 0.65);
    filter.Q.value = 0.7;
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.025, when + 0.18);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 0.68);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxBus);
    noise.start(when);
  }

  async setEnabled(enabled) {
    this.enabled = enabled;
    if (!this.context) {
      if (enabled) await this.start();
      return;
    }
    this.master.gain.setTargetAtTime(enabled ? 0.34 : 0, this.context.currentTime, 0.08);
    if (enabled) await this.start();
  }
}
