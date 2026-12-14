import type { SoundCue, SoundFactory, WebAudioCueBus } from "@agentbench/cinematic-player";

type Audio = AudioContext;
type Source = AudioScheduledSourceNode;

function randomGenerator(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function noiseBuffer(ac: Audio, seconds: number, brown = false, seed = 1) {
  const length = Math.max(1, Math.floor(ac.sampleRate * seconds));
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  const random = randomGenerator(seed);
  let last = 0;
  for (let index = 0; index < length; index += 1) {
    const white = random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * white) / 1.02;
      data[index] = last * 3.5;
    } else {
      data[index] = white;
    }
  }
  return buffer;
}

function impulseBuffer(ac: Audio, seconds = 1.8, decay = 3.4, seed = 7) {
  const length = Math.floor(ac.sampleRate * seconds);
  const buffer = ac.createBuffer(2, length, ac.sampleRate);
  const random = randomGenerator(seed);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let index = 0; index < length; index += 1) {
      const time = index / ac.sampleRate;
      const early = index < ac.sampleRate * 0.018 ? 0.35 : 1;
      data[index] = (random() * 2 - 1) * Math.exp(-time * decay) * early;
    }
  }
  return buffer;
}

function remaining(cue: SoundCue, offset: number) {
  return Math.max(0.08, cue.end - cue.start - offset);
}

function scheduleTone(
  ac: Audio,
  output: AudioNode,
  sources: Source[],
  options: {
    when?: number;
    duration: number;
    frequency: number;
    endFrequency?: number;
    gain: number;
    type?: OscillatorType;
    attack?: number;
    detune?: number;
  },
) {
  const now = ac.currentTime + (options.when ?? 0);
  const oscillator = ac.createOscillator();
  const gain = ac.createGain();
  oscillator.type = options.type ?? "sine";
  oscillator.frequency.setValueAtTime(Math.max(1, options.frequency), now);
  if (options.endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, options.endFrequency), now + options.duration);
  }
  if (options.detune) oscillator.detune.value = options.detune;
  const attack = Math.min(options.attack ?? 0.008, options.duration * 0.45);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, options.gain), now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);
  oscillator.connect(gain).connect(output);
  oscillator.start(now);
  oscillator.stop(now + options.duration + 0.03);
  sources.push(oscillator);
}

function scheduleNoise(
  ac: Audio,
  output: AudioNode,
  sources: Source[],
  options: {
    when?: number;
    duration: number;
    gain: number;
    filter?: BiquadFilterType;
    frequency?: number;
    q?: number;
    brown?: boolean;
    seed?: number;
    attack?: number;
  },
) {
  const now = ac.currentTime + (options.when ?? 0);
  const source = ac.createBufferSource();
  source.buffer = noiseBuffer(ac, Math.max(0.08, options.duration), options.brown, options.seed ?? 1);
  const filter = ac.createBiquadFilter();
  filter.type = options.filter ?? "lowpass";
  filter.frequency.value = options.frequency ?? 1200;
  filter.Q.value = options.q ?? 0.7;
  const gain = ac.createGain();
  const attack = Math.min(options.attack ?? 0.006, options.duration * 0.5);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, options.gain), now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);
  source.connect(filter).connect(gain).connect(output);
  source.start(now);
  source.stop(now + options.duration + 0.03);
  sources.push(source);
}

function loopNoise(
  ac: Audio,
  output: AudioNode,
  sources: Source[],
  options: {
    duration: number;
    gain: number;
    filter?: BiquadFilterType;
    frequency: number;
    q?: number;
    brown?: boolean;
    offset?: number;
    seed?: number;
    attack?: number;
  },
) {
  const source = ac.createBufferSource();
  source.buffer = noiseBuffer(ac, 3, options.brown, options.seed ?? 1);
  source.loop = true;
  const filter = ac.createBiquadFilter();
  filter.type = options.filter ?? "lowpass";
  filter.frequency.value = options.frequency;
  filter.Q.value = options.q ?? 0.7;
  const gain = ac.createGain();
  const now = ac.currentTime;
  const attack = options.attack ?? 0.8;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, options.gain), now + Math.min(attack, options.duration * 0.25));
  gain.gain.setValueAtTime(Math.max(0.0002, options.gain), now + Math.max(attack, options.duration - 0.7));
  gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);
  source.connect(filter).connect(gain).connect(output);
  source.start(now, (options.offset ?? 0) % 3);
  source.stop(now + options.duration + 0.05);
  sources.push(source);
  return { source, gain, filter };
}

function handle(sources: Source[], extra?: () => void) {
  return {
    stop() {
      extra?.();
      for (const source of sources) {
        try { source.stop(); } catch { /* already stopped */ }
      }
    },
  };
}

const roomTone: SoundFactory = ({ audioContext: ac, output, cue, offset }) => {
  const sources: Source[] = [];
  const length = remaining(cue, offset);
  loopNoise(ac, output, sources, { duration: length, gain: 0.045, frequency: 620, brown: true, offset, seed: 8 });
  const clock = ac.createOscillator();
  const clockGain = ac.createGain();
  clock.type = "square";
  clock.frequency.value = 1650;
  clockGain.gain.value = 0.0001;
  clock.connect(clockGain).connect(output);
  clock.start();
  sources.push(clock);
  let beat = Math.ceil(offset);
  const tick = () => {
    const when = beat - offset;
    if (when >= length) return false;
    if (when >= 0) {
      clockGain.gain.cancelScheduledValues(ac.currentTime);
      clockGain.gain.setValueAtTime(0.018, ac.currentTime);
      clockGain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.025);
    }
    beat += 1;
    return beat - offset < length;
  };
  tick();
  const interval = window.setInterval(() => {
    if (!tick()) window.clearInterval(interval);
  }, 1000);
  return handle(sources, () => window.clearInterval(interval));
};

const teaClink: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleTone(ac, output, sources, { duration: 0.5, frequency: 1720, endFrequency: 1480, gain: 0.07, type: "sine" });
  scheduleTone(ac, output, sources, { duration: 0.3, frequency: 2630, gain: 0.025, type: "sine" });
  return handle(sources);
};

const stoneClink: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.11, gain: 0.08, filter: "bandpass", frequency: 1850, q: 2.4 });
  scheduleTone(ac, output, sources, { duration: 0.24, frequency: 740, endFrequency: 520, gain: 0.035, type: "triangle" });
  return handle(sources);
};

const microscopeClick: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.045, gain: 0.065, filter: "highpass", frequency: 2300 });
  scheduleTone(ac, output, sources, { duration: 0.12, frequency: 420, endFrequency: 290, gain: 0.025, type: "square" });
  return handle(sources);
};

const payment: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleTone(ac, output, sources, { when: 0.05, duration: 0.1, frequency: 880, gain: 0.045 });
  scheduleTone(ac, output, sources, { when: 0.22, duration: 0.16, frequency: 1320, gain: 0.04 });
  return handle(sources);
};

const machine: SoundFactory = ({ audioContext: ac, output, cue, offset }) => {
  const sources: Source[] = [];
  const length = remaining(cue, offset);
  loopNoise(ac, output, sources, { duration: length, gain: 0.12, frequency: 1500, q: 0.8, offset, seed: 18 });
  const motor = ac.createOscillator();
  const motorGain = ac.createGain();
  motor.type = "sawtooth";
  motor.frequency.value = 58;
  motorGain.gain.value = 0.035;
  motor.connect(motorGain).connect(output);
  motor.start();
  motor.stop(ac.currentTime + length);
  sources.push(motor);
  for (let time = Math.ceil(offset / 0.32) * 0.32; time < length; time += 0.32) {
    scheduleTone(ac, output, sources, {
      when: time - offset,
      duration: 0.08,
      frequency: 1250 + (time % 0.64) * 900,
      gain: 0.025,
      type: "square",
    });
  }
  return handle(sources);
};

const pliers: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.05, gain: 0.11, filter: "bandpass", frequency: 2800, q: 3.2 });
  scheduleTone(ac, output, sources, { duration: 0.12, frequency: 620, endFrequency: 410, gain: 0.028, type: "triangle" });
  return handle(sources);
};

const glue: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.36, gain: 0.07, frequency: 480, brown: true, attack: 0.06 });
  scheduleTone(ac, output, sources, { duration: 0.22, frequency: 150, endFrequency: 90, gain: 0.03 });
  return handle(sources);
};

const cloth: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.8, gain: 0.06, filter: "bandpass", frequency: 1700, q: 0.6, attack: 0.12 });
  return handle(sources);
};

const loadPistol: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.05, gain: 0.1, filter: "highpass", frequency: 1800 });
  scheduleTone(ac, output, sources, { when: 0.09, duration: 0.11, frequency: 360, endFrequency: 220, gain: 0.05, type: "square" });
  return handle(sources);
};

const gunshot: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleTone(ac, output, sources, { duration: 0.42, frequency: 120, endFrequency: 34, gain: 0.52 });
  scheduleNoise(ac, output, sources, { duration: 0.22, gain: 0.46, filter: "lowpass", frequency: 2400 });
  const convolver = ac.createConvolver();
  convolver.buffer = impulseBuffer(ac, 1.8, 3.2, 22);
  const wet = ac.createGain();
  wet.gain.value = 0.52;
  convolver.connect(wet).connect(output);
  scheduleNoise(ac, convolver, sources, { duration: 0.28, gain: 0.34, filter: "lowpass", frequency: 1800, seed: 33 });
  for (const delay of [0.075, 0.14, 0.23]) {
    scheduleNoise(ac, output, sources, {
      when: delay,
      duration: 0.12,
      gain: 0.1 / (1 + delay * 5),
      filter: "lowpass",
      frequency: 950,
      seed: 40 + Math.floor(delay * 100),
    });
  }
  return handle(sources);
};

const fragments: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  for (let index = 0; index < 11; index += 1) {
    scheduleTone(ac, output, sources, {
      when: index * 0.035,
      duration: 0.08,
      frequency: 1100 + index * 117,
      gain: 0.018,
      type: "triangle",
    });
  }
  return handle(sources);
};

const hatch: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 1.2, gain: 0.14, filter: "bandpass", frequency: 950, q: 0.7, attack: 0.18 });
  scheduleTone(ac, output, sources, { when: 0.8, duration: 0.32, frequency: 92, endFrequency: 48, gain: 0.12 });
  return handle(sources);
};

const breathing: SoundFactory = ({ audioContext: ac, output, cue, offset }) => {
  const sources: Source[] = [];
  const length = remaining(cue, offset);
  const period = 3.4;
  for (let cycle = Math.floor(offset / period); cycle * period < offset + length; cycle += 1) {
    const local = cycle * period - offset;
    if (local + 1.35 < 0) continue;
    const when = Math.max(0, local);
    scheduleNoise(ac, output, sources, {
      when,
      duration: 0.7,
      gain: 0.045,
      filter: "bandpass",
      frequency: 520,
      q: 0.8,
      attack: 0.18,
      seed: cycle + 70,
    });
    scheduleNoise(ac, output, sources, {
      when: when + 0.82,
      duration: 0.58,
      gain: 0.032,
      filter: "lowpass",
      frequency: 760,
      attack: 0.16,
      seed: cycle + 140,
    });
  }
  return handle(sources);
};

const radio: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleNoise(ac, output, sources, { duration: 0.38, gain: 0.035, filter: "bandpass", frequency: 2200, q: 0.8 });
  scheduleTone(ac, output, sources, { duration: 0.08, frequency: 1180, gain: 0.025, type: "square" });
  scheduleTone(ac, output, sources, { when: 0.14, duration: 0.08, frequency: 1560, gain: 0.02, type: "square" });
  return handle(sources);
};

const visor: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleTone(ac, output, sources, { duration: 0.6, frequency: 310, endFrequency: 470, gain: 0.022, type: "sawtooth" });
  scheduleNoise(ac, output, sources, { duration: 0.4, gain: 0.022, filter: "highpass", frequency: 2600 });
  return handle(sources);
};

const magneticClick: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleTone(ac, output, sources, { duration: 0.09, frequency: 260, endFrequency: 160, gain: 0.065, type: "triangle" });
  scheduleNoise(ac, output, sources, { duration: 0.04, gain: 0.07, filter: "highpass", frequency: 3200 });
  return handle(sources);
};

const vacuumVolley: SoundFactory = ({ audioContext: ac, output, cue, offset }) => {
  const sources: Source[] = [];
  const spacing = 0.22;
  for (let index = 0; index < 10; index += 1) {
    const local = index * spacing - offset;
    if (local < 0 || local > remaining(cue, offset)) continue;
    scheduleTone(ac, output, sources, {
      when: local,
      duration: 0.16,
      frequency: 96,
      endFrequency: 48,
      gain: 0.11,
      type: "sine",
    });
    scheduleNoise(ac, output, sources, {
      when: local,
      duration: 0.065,
      gain: 0.035,
      filter: "lowpass",
      frequency: 720,
      seed: 100 + index,
    });
    scheduleTone(ac, output, sources, {
      when: local,
      duration: 0.04,
      frequency: 1380,
      endFrequency: 820,
      gain: 0.012,
      type: "triangle",
    });
  }
  return handle(sources);
};

const suitImpact: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  scheduleTone(ac, output, sources, { duration: 0.65, frequency: 74, endFrequency: 30, gain: 0.18 });
  scheduleNoise(ac, output, sources, { duration: 0.18, gain: 0.07, filter: "lowpass", frequency: 420, brown: true });
  return handle(sources);
};

const alarm: SoundFactory = ({ audioContext: ac, output, cue, offset }) => {
  const sources: Source[] = [];
  const length = remaining(cue, offset);
  for (let time = Math.max(0, Math.ceil(offset / 0.75) * 0.75 - offset); time < length; time += 0.75) {
    scheduleTone(ac, output, sources, {
      when: time,
      duration: 0.28,
      frequency: 720,
      endFrequency: 910,
      gain: 0.035,
      type: "square",
    });
  }
  return handle(sources);
};

const thruster: SoundFactory = ({ audioContext: ac, output, cue, offset }) => {
  const sources: Source[] = [];
  const length = remaining(cue, offset);
  loopNoise(ac, output, sources, {
    duration: length,
    gain: 0.1,
    frequency: 520,
    q: 0.6,
    brown: true,
    offset,
    attack: 0.35,
    seed: 61,
  });
  scheduleTone(ac, output, sources, { duration: length, frequency: 46, endFrequency: 62, gain: 0.025, attack: 0.4 });
  return handle(sources);
};

function drone(frequencies: number[], gain: number, noise = 0): SoundFactory {
  return ({ audioContext: ac, output, cue, offset }) => {
    const sources: Source[] = [];
    const length = remaining(cue, offset);
    frequencies.forEach((frequency, index) => {
      const oscillator = ac.createOscillator();
      const voice = ac.createGain();
      oscillator.type = index % 2 === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index % 2 === 0 ? -5 : 6;
      const now = ac.currentTime;
      const attack = Math.min(3.0, length * 0.25);
      voice.gain.setValueAtTime(0.0001, now);
      voice.gain.exponentialRampToValueAtTime(gain / frequencies.length, now + attack);
      voice.gain.setValueAtTime(gain / frequencies.length, now + Math.max(attack, length - 3.5));
      voice.gain.exponentialRampToValueAtTime(0.0001, now + length);
      oscillator.connect(voice).connect(output);
      oscillator.start(now);
      oscillator.stop(now + length + 0.05);
      sources.push(oscillator);
      const lfo = ac.createOscillator();
      const lfoGain = ac.createGain();
      lfo.frequency.value = 0.055 + index * 0.017;
      lfoGain.gain.value = gain * 0.18;
      lfo.connect(lfoGain).connect(voice.gain);
      lfo.start(now);
      lfo.stop(now + length + 0.05);
      sources.push(lfo);
    });
    if (noise > 0) {
      loopNoise(ac, output, sources, {
        duration: length,
        gain: noise,
        frequency: 340,
        brown: true,
        offset,
        attack: 2.5,
        seed: 88,
      });
    }
    return handle(sources);
  };
}

const piano: SoundFactory = ({ audioContext: ac, output }) => {
  const sources: Source[] = [];
  [1, 2.01, 3.98].forEach((partial, index) => {
    scheduleTone(ac, output, sources, {
      duration: 3.8 - index * 0.6,
      frequency: 220 * partial,
      gain: 0.045 / (index + 1),
      type: "sine",
      attack: 0.012,
    });
  });
  return handle(sources);
};

export const soundCues: SoundCue[] = [
  { id: "score-warm", kind: "sound", sound: "drone-warm", group: "score", gain: 0.36, sustain: true, start: 0, end: 81 },
  { id: "score-machine", kind: "sound", sound: "drone-machine", group: "score", gain: 0.3, sustain: true, start: 81, end: 152 },
  { id: "score-space", kind: "sound", sound: "drone-space", group: "score", gain: 0.4, sustain: true, start: 152, end: 225 },
  { id: "score-tension", kind: "sound", sound: "drone-tension", group: "score", gain: 0.3, sustain: true, start: 225, end: 271 },
  { id: "score-void", kind: "sound", sound: "drone-void", group: "score", gain: 0.38, sustain: true, start: 271, end: 300 },
  { id: "note-open", kind: "sound", sound: "piano", group: "score", gain: 0.65, sustain: false, start: 0.5, end: 4.8 },
  { id: "note-mars", kind: "sound", sound: "piano", group: "score", gain: 0.48, sustain: false, start: 48.2, end: 52.5 },
  { id: "note-respect", kind: "sound", sound: "piano", group: "score", gain: 0.52, sustain: false, start: 72.0, end: 76.0 },
  { id: "note-fragments", kind: "sound", sound: "piano", group: "score", gain: 0.4, sustain: false, start: 141.8, end: 146.0 },
  { id: "note-father", kind: "sound", sound: "piano", group: "score", gain: 0.45, sustain: false, start: 184.0, end: 188.5 },
  { id: "note-end", kind: "sound", sound: "piano", group: "score", gain: 0.6, sustain: false, start: 290.5, end: 297.0 },
  { id: "room-museum", kind: "sound", sound: "room-tone", group: "ambience", gain: 0.72, sustain: true, start: 7.5, end: 81 },
  { id: "footsteps-01", kind: "sound", sound: "cloth", group: "sfx", gain: 0.55, sustain: false, start: 8.4, end: 9.2 },
  { id: "footsteps-02", kind: "sound", sound: "cloth", group: "sfx", gain: 0.42, sustain: false, start: 9.2, end: 10.0 },
  { id: "tea-clink", kind: "sound", sound: "tea-clink", group: "sfx", gain: 0.75, sustain: false, start: 19.2, end: 19.8 },
  { id: "case-open", kind: "sound", sound: "stone-clink", group: "sfx", gain: 0.55, sustain: false, start: 31.8, end: 32.2 },
  { id: "microscope-focus", kind: "sound", sound: "microscope-click", group: "sfx", gain: 0.7, sustain: false, start: 46.5, end: 47.0 },
  { id: "mars-set", kind: "sound", sound: "stone-clink", group: "sfx", gain: 0.6, sustain: false, start: 48.1, end: 48.6 },
  { id: "iron-01", kind: "sound", sound: "stone-clink", group: "sfx", gain: 0.8, sustain: false, start: 57.0, end: 57.5 },
  { id: "iron-02", kind: "sound", sound: "stone-clink", group: "sfx", gain: 0.75, sustain: false, start: 59.0, end: 59.5 },
  { id: "iron-03", kind: "sound", sound: "stone-clink", group: "sfx", gain: 0.72, sustain: false, start: 61.0, end: 61.5 },
  { id: "payment-beep", kind: "sound", sound: "payment", group: "sfx", gain: 0.7, sustain: false, start: 67.4, end: 68.0 },
  { id: "machine-cut", kind: "sound", sound: "machine", group: "sfx", gain: 0.85, sustain: true, start: 89.0, end: 104.0 },
  { id: "room-basement", kind: "sound", sound: "drone-basement", group: "ambience", gain: 0.22, sustain: true, start: 104.0, end: 152.0 },
  { id: "pliers-01", kind: "sound", sound: "pliers", group: "sfx", gain: 0.65, sustain: false, start: 105.2, end: 105.6 },
  { id: "pliers-02", kind: "sound", sound: "pliers", group: "sfx", gain: 0.62, sustain: false, start: 107.0, end: 107.4 },
  { id: "pliers-03", kind: "sound", sound: "pliers", group: "sfx", gain: 0.6, sustain: false, start: 108.8, end: 109.2 },
  { id: "pliers-04", kind: "sound", sound: "pliers", group: "sfx", gain: 0.58, sustain: false, start: 110.6, end: 111.0 },
  { id: "glue-press", kind: "sound", sound: "glue", group: "sfx", gain: 0.7, sustain: false, start: 112.0, end: 112.8 },
  { id: "cloth-fold", kind: "sound", sound: "cloth", group: "sfx", gain: 0.7, sustain: false, start: 117.4, end: 118.3 },
  { id: "beef-set", kind: "sound", sound: "glue", group: "sfx", gain: 0.48, sustain: false, start: 120.5, end: 121.2 },
  { id: "pistol-load", kind: "sound", sound: "load-pistol", group: "sfx", gain: 0.8, sustain: false, start: 126.0, end: 126.5 },
  { id: "gunshot-basement", kind: "sound", sound: "gunshot", group: "sfx", gain: 0.88, sustain: false, start: 130.4, end: 133.0 },
  { id: "debris-fall", kind: "sound", sound: "fragments", group: "sfx", gain: 0.6, sustain: false, start: 131.1, end: 132.2 },
  { id: "locator-set", kind: "sound", sound: "magnetic-click", group: "sfx", gain: 0.55, sustain: false, start: 154.0, end: 154.5 },
  { id: "hatch-base", kind: "sound", sound: "hatch", group: "sfx", gain: 0.7, sustain: false, start: 157.0, end: 158.5 },
  { id: "thruster-launch", kind: "sound", sound: "thruster", group: "sfx", gain: 0.7, sustain: false, start: 164.0, end: 169.0 },
  { id: "suit-breathing", kind: "sound", sound: "breathing", group: "suit", gain: 0.9, sustain: true, start: 164.0, end: 290.0 },
  { id: "suit-hum", kind: "sound", sound: "drone-suit", group: "suit", gain: 0.16, sustain: true, start: 164.0, end: 290.0 },
  { id: "radio-photo", kind: "sound", sound: "radio", group: "radio", gain: 0.7, sustain: false, start: 195.6, end: 196.2 },
  { id: "hatch-station", kind: "sound", sound: "hatch", group: "sfx", gain: 0.72, sustain: false, start: 195.0, end: 196.8 },
  { id: "visors-clear", kind: "sound", sound: "visor", group: "sfx", gain: 0.5, sustain: false, start: 198.0, end: 198.8 },
  { id: "glove-seal", kind: "sound", sound: "magnetic-click", group: "suit", gain: 0.7, sustain: false, start: 213.8, end: 214.4 },
  { id: "scope-mount", kind: "sound", sound: "magnetic-click", group: "suit", gain: 0.85, sustain: false, start: 217.2, end: 217.8 },
  { id: "magazine-01", kind: "sound", sound: "load-pistol", group: "suit", gain: 0.72, sustain: false, start: 221.0, end: 221.5 },
  { id: "volley-01", kind: "sound", sound: "vacuum-volley", group: "suit", gain: 0.88, sustain: false, start: 229.0, end: 231.2 },
  { id: "magazine-02", kind: "sound", sound: "load-pistol", group: "suit", gain: 0.72, sustain: false, start: 233.0, end: 233.5 },
  { id: "volley-02", kind: "sound", sound: "vacuum-volley", group: "suit", gain: 0.88, sustain: false, start: 241.0, end: 243.2 },
  { id: "magazine-03", kind: "sound", sound: "load-pistol", group: "suit", gain: 0.72, sustain: false, start: 245.0, end: 245.5 },
  { id: "volley-03", kind: "sound", sound: "vacuum-volley", group: "suit", gain: 0.9, sustain: false, start: 253.0, end: 255.2 },
  { id: "impact-01", kind: "sound", sound: "suit-impact", group: "suit", gain: 0.75, sustain: false, start: 265.2, end: 266.0 },
  { id: "impact-02", kind: "sound", sound: "suit-impact", group: "suit", gain: 0.8, sustain: false, start: 265.6, end: 266.4 },
  { id: "impact-03", kind: "sound", sound: "suit-impact", group: "suit", gain: 0.85, sustain: false, start: 266.0, end: 266.8 },
  { id: "radio-panic", kind: "sound", sound: "radio", group: "radio", gain: 0.75, sustain: false, start: 271.8, end: 272.5 },
  { id: "alarm-station", kind: "sound", sound: "alarm", group: "radio", gain: 0.58, sustain: false, start: 272.0, end: 283.0 },
  { id: "thruster-escape", kind: "sound", sound: "thruster", group: "suit", gain: 0.82, sustain: false, start: 283.0, end: 290.0 },
];

export function installSoundFactories<Context>(audio: WebAudioCueBus<Context>) {
  audio
    .define("room-tone", roomTone)
    .define("tea-clink", teaClink)
    .define("stone-clink", stoneClink)
    .define("microscope-click", microscopeClick)
    .define("payment", payment)
    .define("machine", machine)
    .define("pliers", pliers)
    .define("glue", glue)
    .define("cloth", cloth)
    .define("load-pistol", loadPistol)
    .define("gunshot", gunshot)
    .define("fragments", fragments)
    .define("hatch", hatch)
    .define("breathing", breathing)
    .define("radio", radio)
    .define("visor", visor)
    .define("magnetic-click", magneticClick)
    .define("vacuum-volley", vacuumVolley)
    .define("suit-impact", suitImpact)
    .define("alarm", alarm)
    .define("thruster", thruster)
    .define("piano", piano)
    .define("drone-warm", drone([55, 82.41, 110], 0.12, 0.012))
    .define("drone-machine", drone([48, 72, 96.2], 0.13, 0.02))
    .define("drone-space", drone([43.65, 65.41, 87.31], 0.14, 0.018))
    .define("drone-tension", drone([46.25, 69.3, 92.5], 0.12, 0.026))
    .define("drone-void", drone([41.2, 61.74, 82.41], 0.13, 0.012))
    .define("drone-basement", drone([36.71, 55], 0.08, 0.022))
    .define("drone-suit", drone([58, 116.3], 0.04, 0.01));
  return audio;
}
