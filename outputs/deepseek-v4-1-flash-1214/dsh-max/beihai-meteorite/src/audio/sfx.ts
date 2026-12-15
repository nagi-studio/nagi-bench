import {
  bell,
  biquad,
  chain,
  cueSeed,
  env,
  gainNode,
  makeStopper,
  noiseBurst,
  noiseSource,
  paramGain,
  reverb,
  seeded,
  stereoPanner,
  tone,
  type AC,
  type CueFactory,
} from "./kit";

function durOf(cue: { start: number; end: number }): number {
  return Math.max(0.08, cue.end - cue.start);
}

/** dry + reverb send bus */
function fxBus(ac: AC, output: AudioNode, revKey: "small" | "room" | "basement" | "hall" | "cosmic", wet: number): GainNode {
  const mix = ac.createGain();
  mix.gain.value = 1;
  mix.connect(output);
  const bus = ac.createGain();
  bus.connect(mix);
  bus.connect(reverb(ac, mix, revKey, wet));
  return bus;
}

function loopNoise(ac: AC, dest: AudioNode, kind: "white" | "brown", type: BiquadFilterType, freq: number, q: number, value: number): { src: AudioBufferSourceNode; filter: BiquadFilterNode; gain: GainNode } {
  const src = noiseSource(ac, kind, true);
  const filter = biquad(ac, type, freq, q);
  const gain = gainNode(ac, value, dest);
  chain(src, filter, gain);
  return { src, filter, gain };
}

export function registerSfx(define: (name: string, factory: CueFactory) => void): void {
  /* ————————————————————— act I — hutong / collector ————————————————————— */

  define("meteor-whoosh", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "cosmic", 0.34);
    const n = loopNoise(ac, bus, "white", "bandpass", 1900, 0.9, 0.0001);
    env(n.gain.gain, t, 0.11, 0.7, 0.4, 1.9);
    n.filter.frequency.setValueAtTime(2400, t);
    n.filter.frequency.exponentialRampToValueAtTime(360, t + 2.7);
    n.src.start(t);
    n.src.stop(t + 3.3);
    tone(ac, bus, { t: t + 0.2, dur: 2.7, type: "sine", freq: 72, freqEnd: 38, gain: 0.18, attack: 0.8, hold: 0.2, decay: 1.6 });
    tone(ac, bus, { t: t + 0.4, dur: 2.2, type: "sine", freq: 1760, freqEnd: 880, gain: 0.018, attack: 0.4, hold: 0.2, decay: 1.5 });
    return makeStopper([n.src]);
  });

  define("steps-snow", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    for (let i = 0; i < 4; i++) {
      const tt = t + i * 0.98;
      const pan = -0.3 + i * 0.18;
      noiseBurst(ac, output, { t: tt, dur: 0.24, gain: 0.22, filterType: "bandpass", freq: 1350 + i * 60, freqEnd: 620, q: 0.85, attack: 0.02, hold: 0.03, decay: 0.18, pan });
      noiseBurst(ac, output, { t: tt + 0.075, dur: 0.13, gain: 0.08, filterType: "highpass", freq: 2200, q: 0.6, attack: 0.012, hold: 0.02, decay: 0.09, pan });
      noiseBurst(ac, output, { t: tt, dur: 0.18, gain: 0.1, kind: "brown", filterType: "lowpass", freq: 230, q: 0.6, attack: 0.02, hold: 0.02, decay: 0.14, pan });
    }
  });

  define("wind-gust", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 320, 0.7, 0.0001);
    env(n.gain.gain, t, 0.15, 0.8, 0.5, 1.4);
    n.filter.frequency.setValueAtTime(280, t);
    n.filter.frequency.exponentialRampToValueAtTime(760, t + 1.2);
    n.filter.frequency.exponentialRampToValueAtTime(340, t + 2.7);
    n.src.start(t);
    n.src.stop(t + 2.9);
    return makeStopper([n.src]);
  });

  define("door-creak", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "small", 0.2);
    const osc = ac.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(72, t);
    osc.frequency.linearRampToValueAtTime(118, t + 0.45);
    osc.frequency.linearRampToValueAtTime(84, t + 0.95);
    const bp = biquad(ac, "bandpass", 560, 6);
    const g = ac.createGain();
    env(g.gain, t, 0.14, 0.15, 0.45, 0.35);
    const am = ac.createOscillator();
    am.frequency.value = 23;
    const ag = paramGain(ac, 0.04, g.gain);
    am.connect(ag);
    chain(osc, bp, g, bus);
    osc.start(t); osc.stop(t + 1.1);
    am.start(t); am.stop(t + 1.1);
    noiseBurst(ac, bus, { t: t + 0.05, dur: 0.9, gain: 0.025, filterType: "bandpass", freq: 850, q: 1.5, attack: 0.15, hold: 0.35, decay: 0.35 });
    noiseBurst(ac, bus, { t: t + 0.98, dur: 0.1, gain: 0.11, filterType: "bandpass", freq: 1500, q: 2, attack: 0.004, hold: 0.01, decay: 0.07 });
    tone(ac, bus, { t: t + 0.98, dur: 0.16, type: "sine", freq: 160, gain: 0.09, attack: 0.004, hold: 0.01, decay: 0.12 });
    return makeStopper([osc, am]);
  });

  define("chair-creak", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const osc = ac.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(165, t);
    osc.frequency.exponentialRampToValueAtTime(92, t + 0.45);
    const bp = biquad(ac, "bandpass", 520, 7);
    const g = ac.createGain();
    env(g.gain, t, 0.075, 0.14, 0.1, 0.3);
    chain(osc, bp, g, output);
    osc.start(t); osc.stop(t + 0.7);
    noiseBurst(ac, output, { t: t + 0.03, dur: 0.12, gain: 0.08, filterType: "lowpass", freq: 240, attack: 0.02, hold: 0.02, decay: 0.08 });
    return makeStopper([osc]);
  });

  define("pour", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 1100, 2.2, 0.0001);
    env(n.gain.gain, t, 0.085, 0.18, 1.05, 0.4);
    n.filter.frequency.setValueAtTime(950, t);
    n.filter.frequency.linearRampToValueAtTime(1550, t + 1.5);
    n.src.start(t); n.src.stop(t + 1.9);
    const rng = seeded(5511);
    for (let i = 0; i < 8; i++) {
      const tt = t + 0.2 + i * 0.2 + rng() * 0.05;
      tone(ac, output, { t: tt, dur: 0.16, type: "sine", freq: 520 + rng() * 160, freqEnd: 860 + rng() * 220, gain: 0.025 + rng() * 0.015, attack: 0.01, hold: 0.03, decay: 0.1, pan: (rng() - 0.5) * 0.4 });
    }
    return makeStopper([n.src]);
  });

  define("ceramic-clink", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "small", 0.22);
    tone(ac, bus, { t, dur: 0.32, type: "sine", freq: 2360, gain: 0.075, attack: 0.003, hold: 0.01, decay: 0.26 });
    tone(ac, bus, { t, dur: 0.24, type: "sine", freq: 3410, gain: 0.035, attack: 0.002, hold: 0.008, decay: 0.2 });
    tone(ac, bus, { t, dur: 0.14, type: "sine", freq: 4720, gain: 0.018, attack: 0.002, hold: 0.005, decay: 0.11 });
    noiseBurst(ac, bus, { t, dur: 0.04, gain: 0.06, filterType: "highpass", freq: 3000, attack: 0.002, hold: 0.005, decay: 0.03 });
  });

  define("footsteps-wood", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const rng = seeded(9901);
    for (let i = 0; i < 8; i++) {
      const tt = t + 0.15 + i * 1.14 + rng() * 0.06;
      const pan = i % 2 ? 0.24 : -0.2;
      noiseBurst(ac, output, { t: tt, dur: 0.16, gain: 0.12, kind: "brown", filterType: "lowpass", freq: 250, q: 0.7, attack: 0.008, hold: 0.015, decay: 0.12, pan });
      tone(ac, output, { t: tt, dur: 0.18, type: "sine", freq: 94 + rng() * 12, freqEnd: 62, gain: 0.065, attack: 0.006, hold: 0.01, decay: 0.14, pan });
      noiseBurst(ac, output, { t: tt + 0.03, dur: 0.1, gain: 0.022, filterType: "bandpass", freq: 1250, q: 4, attack: 0.004, hold: 0.01, decay: 0.07, pan });
    }
  });

  define("cabinet-slide", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "small", 0.16);
    const n = loopNoise(ac, bus, "white", "bandpass", 1900, 2.2, 0.0001);
    env(n.gain.gain, t, 0.055, 0.08, 0.42, 0.22);
    n.filter.frequency.setValueAtTime(2100, t);
    n.filter.frequency.linearRampToValueAtTime(1250, t + 0.7);
    n.src.start(t); n.src.stop(t + 0.85);
    for (let i = 0; i < 5; i++) {
      noiseBurst(ac, bus, { t: t + 0.1 + i * 0.13, dur: 0.035, gain: 0.03, filterType: "bandpass", freq: 2600, q: 3, attack: 0.004, hold: 0.004, decay: 0.025 });
    }
    noiseBurst(ac, bus, { t: t + 0.64, dur: 0.09, gain: 0.085, kind: "brown", filterType: "lowpass", freq: 300, attack: 0.004, hold: 0.01, decay: 0.07 });
    tone(ac, bus, { t: t + 0.64, dur: 0.16, type: "sine", freq: 150, gain: 0.07, attack: 0.004, hold: 0.01, decay: 0.12 });
    return makeStopper([n.src]);
  });

  define("micro-adjust", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "small", 0.12);
    for (let i = 0; i < 4; i++) {
      const tt = t + i * 0.16;
      noiseBurst(ac, bus, { t: tt, dur: 0.035, gain: 0.05, filterType: "bandpass", freq: 3100 + i * 140, q: 5, attack: 0.003, hold: 0.004, decay: 0.026 });
      tone(ac, bus, { t: tt, dur: 0.07, type: "sine", freq: 820 + i * 70, gain: 0.022, attack: 0.003, hold: 0.005, decay: 0.05 });
    }
  });

  define("meteor-set", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "small", 0.2);
    tone(ac, bus, { t, dur: 0.3, type: "sine", freq: 112, freqEnd: 52, gain: 0.3, attack: 0.004, hold: 0.015, decay: 0.24 });
    noiseBurst(ac, bus, { t, dur: 0.14, gain: 0.18, kind: "brown", filterType: "lowpass", freq: 430, q: 0.8, attack: 0.004, hold: 0.01, decay: 0.11 });
    noiseBurst(ac, bus, { t: t + 0.01, dur: 0.1, gain: 0.04, filterType: "bandpass", freq: 1900, q: 1.2, attack: 0.004, hold: 0.01, decay: 0.07 });
    tone(ac, bus, { t: t + 0.03, dur: 0.09, type: "sine", freq: 1720, gain: 0.02, attack: 0.003, hold: 0.005, decay: 0.07 });
  });

  define("phone-beep", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    tone(ac, output, { t, dur: 0.09, type: "sine", freq: 1320, gain: 0.05, attack: 0.005, hold: 0.04, decay: 0.04 });
    tone(ac, output, { t: t + 0.15, dur: 0.12, type: "sine", freq: 1760, gain: 0.055, attack: 0.005, hold: 0.055, decay: 0.05 });
    noiseBurst(ac, output, { t, dur: 0.02, gain: 0.018, filterType: "highpass", freq: 2500, attack: 0.002, hold: 0.004, decay: 0.012 });
  });

  define("pouch-slide", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    noiseBurst(ac, output, { t, dur: 0.5, gain: 0.055, filterType: "bandpass", freq: 680, q: 0.8, attack: 0.09, hold: 0.14, decay: 0.24 });
    noiseBurst(ac, output, { t: t + 0.3, dur: 0.14, gain: 0.08, kind: "brown", filterType: "lowpass", freq: 230, attack: 0.015, hold: 0.02, decay: 0.1 });
  });

  define("transition-boom", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "hall", 0.3);
    tone(ac, bus, { t, dur: 1.6, type: "sine", freq: 64, freqEnd: 30, gain: 0.42, attack: 0.02, hold: 0.08, decay: 1.45 });
    const n = loopNoise(ac, bus, "brown", "lowpass", 190, 0.6, 0.0001);
    env(n.gain.gain, t, 0.22, 0.03, 0.1, 1.25);
    n.src.start(t); n.src.stop(t + 1.5);
    noiseBurst(ac, bus, { t, dur: 0.9, gain: 0.05, filterType: "bandpass", freq: 900, freqEnd: 220, q: 0.8, attack: 0.02, hold: 0.1, decay: 0.72 });
    return makeStopper([n.src]);
  });

  /* ————————————————————— act II — space elevator / briefing / hall ————————————————————— */

  define("elevator-cable", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.setValueAtTime(0.0001, t);
    mix.gain.linearRampToValueAtTime(1, t + 1.4);
    mix.gain.setValueAtTime(1, t + dur - 1.6);
    mix.gain.linearRampToValueAtTime(0.0001, t + dur - 0.1);
    mix.connect(output);
    const o1 = tone(ac, mix, { t, dur, type: "triangle", freq: 55, gain: 0.055, attack: 1.5, hold: dur - 3.2, decay: 1.5, filter: { type: "lowpass", freq: 250, q: 0.8 } });
    const o2 = tone(ac, mix, { t, dur, type: "sine", freq: 110, gain: 0.028, attack: 1.5, hold: dur - 3.2, decay: 1.5 });
    const n = loopNoise(ac, mix, "brown", "bandpass", 210, 1.0, 0.0001);
    env(n.gain.gain, t, 0.07, 1.5, dur - 3.0, 1.4);
    n.src.start(t); n.src.stop(t + dur + 0.1);
    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.24;
    const lg = paramGain(ac, 0.03, mix.gain);
    lfo.connect(lg);
    lfo.start(t); lfo.stop(t + dur + 0.1);
    return makeStopper([o1, o2, n.src, lfo]);
  });

  define("chime-soft", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "hall", 0.3);
    bell(ac, bus, t, 880, 0.045, 1.8);
    bell(ac, bus, t + 0.32, 1320, 0.034, 2.0);
  });

  define("welding", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "hall", 0.16);
    const n = loopNoise(ac, bus, "white", "highpass", 1900, 0.7, 0.0001);
    n.src.start(t); n.src.stop(t + dur + 0.1);
    const base = ac.createGain();
    base.gain.setValueAtTime(0.0001, t);
    base.gain.linearRampToValueAtTime(0.08, t + 0.03);
    base.gain.setValueAtTime(0.08, t + Math.max(0.05, dur - 0.12));
    base.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    chain(n.filter, base);
    base.connect(bus);
    const lfo = ac.createOscillator();
    lfo.type = "square";
    lfo.frequency.value = 43 + (cueSeed({ cue } as never) % 17);
    const lg = paramGain(ac, 0.055, base.gain);
    lfo.connect(lg);
    lfo.start(t); lfo.stop(t + dur + 0.05);
    const buzz = ac.createOscillator();
    buzz.type = "sawtooth";
    buzz.frequency.value = 120;
    const bf = biquad(ac, "bandpass", 2200, 4);
    const bg = ac.createGain();
    env(bg.gain, t, 0.02, 0.03, Math.max(0.02, dur - 0.16), 0.1);
    chain(buzz, bf, bg, bus);
    buzz.start(t); buzz.stop(t + dur + 0.08);
    return makeStopper([n.src, lfo, buzz]);
  });

  define("holo-on", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.3);
    tone(ac, bus, { t, dur: 0.8, type: "sine", freq: 180, freqEnd: 720, gain: 0.06, attack: 0.08, hold: 0.25, decay: 0.4 });
    tone(ac, bus, { t, dur: 0.7, type: "triangle", freq: 360, freqEnd: 1440, gain: 0.022, attack: 0.08, hold: 0.2, decay: 0.35 });
    const n = loopNoise(ac, bus, "white", "bandpass", 600, 1.2, 0.0001);
    env(n.gain.gain, t, 0.045, 0.2, 0.3, 0.3);
    n.filter.frequency.setValueAtTime(600, t);
    n.filter.frequency.exponentialRampToValueAtTime(2400, t + 0.7);
    n.src.start(t); n.src.stop(t + 0.9);
    noiseBurst(ac, bus, { t: t + 0.75, dur: 0.08, gain: 0.035, filterType: "bandpass", freq: 2800, q: 4, attack: 0.004, hold: 0.008, decay: 0.06 });
    return makeStopper([n.src]);
  });

  define("boot-march", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const rng = seeded(8123);
    for (let i = 0; i < 9; i++) {
      const tt = t + 0.3 + i * 0.86 + (i % 2 ? 0.01 : 0);
      const pan = i % 2 ? 0.28 : -0.22;
      noiseBurst(ac, output, { t: tt, dur: 0.2, gain: 0.17, kind: "brown", filterType: "lowpass", freq: 300, q: 0.7, attack: 0.006, hold: 0.02, decay: 0.15, pan });
      tone(ac, output, { t: tt, dur: 0.22, type: "sine", freq: 76 + rng() * 6, freqEnd: 50, gain: 0.14, attack: 0.005, hold: 0.015, decay: 0.17, pan });
      noiseBurst(ac, output, { t: tt + 0.015, dur: 0.05, gain: 0.035, filterType: "bandpass", freq: 1300, q: 2.5, attack: 0.003, hold: 0.008, decay: 0.04, pan });
    }
  });

  define("footsteps-hall", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    for (let i = 0; i < 7; i++) {
      const tt = t + 0.25 + i * 0.82;
      const pan = -0.3 + i * 0.08;
      noiseBurst(ac, output, { t: tt, dur: 0.13, gain: 0.085, kind: "brown", filterType: "lowpass", freq: 320, attack: 0.008, hold: 0.015, decay: 0.1, pan });
      noiseBurst(ac, output, { t: tt + 0.02, dur: 0.06, gain: 0.035, filterType: "bandpass", freq: 1700, q: 2, attack: 0.004, hold: 0.01, decay: 0.04, pan });
      tone(ac, output, { t: tt, dur: 0.14, type: "sine", freq: 104, gain: 0.035, attack: 0.006, hold: 0.01, decay: 0.1, pan });
    }
  });

  define("radio-beep", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "small", 0.1);
    tone(ac, bus, { t, dur: 0.08, type: "sine", freq: 1240, gain: 0.05, attack: 0.005, hold: 0.035, decay: 0.035 });
    tone(ac, bus, { t: t + 0.12, dur: 0.11, type: "sine", freq: 1560, gain: 0.05, attack: 0.005, hold: 0.05, decay: 0.04 });
    noiseBurst(ac, bus, { t, dur: 0.02, gain: 0.028, filterType: "bandpass", freq: 2200, q: 2, attack: 0.002, hold: 0.004, decay: 0.012 });
  });

  /* ————————————————————— act III-A — workshop ————————————————————— */

  define("door-metal", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.22);
    const n = loopNoise(ac, bus, "brown", "lowpass", 280, 0.7, 0.0001);
    env(n.gain.gain, t, 0.12, 0.08, 0.36, 0.28);
    n.src.start(t); n.src.stop(t + 0.9);
    const s = loopNoise(ac, bus, "white", "bandpass", 760, 2.2, 0.0001);
    env(s.gain.gain, t + 0.04, 0.035, 0.08, 0.3, 0.22);
    s.src.start(t + 0.02); s.src.stop(t + 0.8);
    noiseBurst(ac, bus, { t: t + 0.62, dur: 0.13, gain: 0.16, kind: "brown", filterType: "lowpass", freq: 230, attack: 0.004, hold: 0.015, decay: 0.1 });
    tone(ac, bus, { t: t + 0.62, dur: 0.25, type: "sine", freq: 88, freqEnd: 58, gain: 0.14, attack: 0.005, hold: 0.02, decay: 0.2 });
    tone(ac, bus, { t: t + 0.62, dur: 0.2, type: "triangle", freq: 540, gain: 0.028, attack: 0.004, hold: 0.01, decay: 0.16 });
    return makeStopper([n.src, s.src]);
  });

  define("cnc-start", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.16);
    const motor = ac.createOscillator();
    motor.type = "sawtooth";
    motor.frequency.setValueAtTime(24, t);
    motor.frequency.exponentialRampToValueAtTime(104, t + 2.1);
    const lp = biquad(ac, "lowpass", 300, 0.9);
    lp.frequency.setValueAtTime(220, t);
    lp.frequency.exponentialRampToValueAtTime(760, t + 2.0);
    const mg = ac.createGain();
    env(mg.gain, t, 0.085, 0.35, 1.7, 0.4);
    chain(motor, lp, mg, bus);
    motor.start(t); motor.stop(t + 2.6);
    const whine = ac.createOscillator();
    whine.type = "triangle";
    whine.frequency.setValueAtTime(48, t);
    whine.frequency.exponentialRampToValueAtTime(208, t + 2.1);
    const wg = ac.createGain();
    env(wg.gain, t, 0.022, 0.5, 1.5, 0.4);
    chain(whine, wg, bus);
    whine.start(t); whine.stop(t + 2.55);
    const n = loopNoise(ac, bus, "white", "bandpass", 900, 1.5, 0.0001);
    env(n.gain.gain, t, 0.03, 0.7, 1.2, 0.5);
    n.filter.frequency.setValueAtTime(700, t);
    n.filter.frequency.exponentialRampToValueAtTime(2500, t + 2.0);
    n.src.start(t); n.src.stop(t + 2.6);
    noiseBurst(ac, bus, { t: t + 2.05, dur: 0.14, gain: 0.06, filterType: "bandpass", freq: 1400, q: 2, attack: 0.006, hold: 0.02, decay: 0.11 });
    return makeStopper([motor, whine, n.src]);
  });

  define("cnc-cut", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.2);
    const srcs: AudioScheduledSourceNode[] = [];
    // spindle motor body
    const motor = ac.createOscillator();
    motor.type = "sawtooth";
    motor.frequency.value = 100;
    const mlp = biquad(ac, "lowpass", 520, 0.85);
    const mg = ac.createGain();
    env(mg.gain, t, 0.05, 0.3, dur - 0.85, 0.5);
    chain(motor, mlp, mg, bus);
    motor.start(t); motor.stop(t + dur + 0.1);
    srcs.push(motor);
    const hum = ac.createOscillator();
    hum.type = "triangle";
    hum.frequency.value = 200;
    const mg2 = ac.createGain();
    env(mg2.gain, t, 0.022, 0.3, dur - 0.85, 0.5);
    chain(hum, mg2, bus);
    hum.start(t); hum.stop(t + dur + 0.1);
    srcs.push(hum);

    // high-speed spindle whine
    const whine = ac.createOscillator();
    whine.type = "triangle";
    whine.frequency.value = 612;
    const whine2 = ac.createOscillator();
    whine2.type = "sine";
    whine2.frequency.value = 1224;
    const wg = ac.createGain();
    env(wg.gain, t, 0.008, 0.3, dur - 0.85, 0.5);
    chain(whine, wg);
    chain(whine2, gainNode(ac, 0.4, wg));
    wg.connect(bus);
    whine.start(t); whine.stop(t + dur + 0.1);
    whine2.start(t); whine2.stop(t + dur + 0.1);
    srcs.push(whine, whine2);

    // stone grinding: broadband grit with chatter modulation
    const grind = noiseSource(ac, "white", true);
    const bp1 = biquad(ac, "bandpass", 2450, 1.9);
    const bp2 = biquad(ac, "bandpass", 5200, 2.6);
    const gg = ac.createGain();
    env(gg.gain, t, 0.12, 0.32, dur - 0.88, 0.5);
    chain(grind, bp1, bp2, gg, bus);
    grind.start(t); grind.stop(t + dur + 0.1);
    srcs.push(grind);
    const lfoA = ac.createOscillator();
    lfoA.type = "sawtooth";
    lfoA.frequency.value = 17.3;
    chain(lfoA, paramGain(ac, 0.04, gg.gain));
    lfoA.start(t); lfoA.stop(t + dur + 0.1);
    srcs.push(lfoA);
    const lfoB = ac.createOscillator();
    lfoB.type = "sine";
    lfoB.frequency.value = 61.0;
    chain(lfoB, paramGain(ac, 0.022, gg.gain));
    lfoB.start(t); lfoB.stop(t + dur + 0.1);
    srcs.push(lfoB);

    // second lower grind layer, giving the stone some weight
    const grind2 = noiseSource(ac, "white", true);
    const gbp = biquad(ac, "bandpass", 1250, 3.0);
    const gg2 = ac.createGain();
    env(gg2.gain, t, 0.055, 0.4, dur - 0.95, 0.5);
    chain(grind2, gbp, gg2, bus);
    grind2.start(t); grind2.stop(t + dur + 0.1);
    srcs.push(grind2);
    const lfoC = ac.createOscillator();
    lfoC.type = "triangle";
    lfoC.frequency.value = 9.1;
    chain(lfoC, paramGain(ac, 0.022, gg2.gain));
    lfoC.start(t); lfoC.stop(t + dur + 0.1);
    srcs.push(lfoC);

    // rumble of the bed
    const rum = loopNoise(ac, bus, "brown", "lowpass", 130, 0.7, 0.0001);
    env(rum.gain.gain, t, 0.06, 0.3, dur - 0.85, 0.5);
    rum.src.start(t); rum.src.stop(t + dur + 0.1);
    srcs.push(rum.src);

    return makeStopper(srcs);
  });

  define("servo", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.1);
    tone(ac, bus, { t, dur: 0.5, type: "sawtooth", freq: 210, freqEnd: 420, gain: 0.032, attack: 0.03, hold: 0.2, decay: 0.2, filter: { type: "bandpass", freq: 780, q: 3 } });
    tone(ac, bus, { t, dur: 0.45, type: "triangle", freq: 105, freqEnd: 210, gain: 0.028, attack: 0.03, hold: 0.2, decay: 0.18 });
    noiseBurst(ac, bus, { t: t + 0.42, dur: 0.06, gain: 0.045, filterType: "bandpass", freq: 1900, q: 3, attack: 0.004, hold: 0.008, decay: 0.045 });
  });

  define("cnc-stop", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.18);
    const motor = ac.createOscillator();
    motor.type = "sawtooth";
    motor.frequency.setValueAtTime(102, t);
    motor.frequency.exponentialRampToValueAtTime(16, t + 2.0);
    const lp = biquad(ac, "lowpass", 620, 0.8);
    lp.frequency.setValueAtTime(600, t);
    lp.frequency.exponentialRampToValueAtTime(170, t + 2.0);
    const g = ac.createGain();
    env(g.gain, t, 0.075, 0.08, 0.35, 1.6);
    chain(motor, lp, g, bus);
    motor.start(t); motor.stop(t + 2.4);
    const n = loopNoise(ac, bus, "white", "bandpass", 2200, 1.2, 0.0001);
    env(n.gain.gain, t, 0.04, 0.1, 0.2, 1.3);
    n.filter.frequency.setValueAtTime(2400, t);
    n.filter.frequency.exponentialRampToValueAtTime(420, t + 1.8);
    n.src.start(t); n.src.stop(t + 2.2);
    return makeStopper([motor, n.src]);
  });

  define("chips", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const rng = seeded(4307);
    for (let i = 0; i < 22; i++) {
      const tt = t + 0.05 + i * 0.048 + rng() * 0.03;
      const f = 2400 + rng() * 2600;
      const pan = (rng() - 0.5) * 0.7;
      tone(ac, output, { t: tt, dur: 0.07, type: "sine", freq: f, gain: 0.018 + rng() * 0.02, attack: 0.002, hold: 0.004, decay: 0.05, pan });
      noiseBurst(ac, output, { t: tt, dur: 0.03, gain: 0.016 + rng() * 0.012, filterType: "bandpass", freq: 3600 + rng() * 1800, q: 4, attack: 0.002, hold: 0.003, decay: 0.022, pan });
    }
  });

  define("metal-clack", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "room", 0.24);
    noiseBurst(ac, bus, { t, dur: 0.03, gain: 0.16, filterType: "highpass", freq: 1800, q: 0.7, attack: 0.002, hold: 0.004, decay: 0.022 });
    tone(ac, bus, { t, dur: 0.24, type: "sine", freq: 1680, gain: 0.07, attack: 0.002, hold: 0.008, decay: 0.2 });
    tone(ac, bus, { t, dur: 0.18, type: "sine", freq: 2510, gain: 0.035, attack: 0.002, hold: 0.006, decay: 0.15 });
    tone(ac, bus, { t, dur: 0.12, type: "sine", freq: 3870, gain: 0.015, attack: 0.002, hold: 0.004, decay: 0.1 });
    tone(ac, bus, { t: t + 0.01, dur: 0.2, type: "sine", freq: 128, freqEnd: 84, gain: 0.12, attack: 0.003, hold: 0.01, decay: 0.16 });
    noiseBurst(ac, bus, { t: t + 0.09, dur: 0.05, gain: 0.04, filterType: "bandpass", freq: 2900, q: 3, attack: 0.003, hold: 0.006, decay: 0.035 });
  });

  /* ————————————————————— act III-B — basement assembly ————————————————————— */

  define("steps-stairs", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "basement", 0.22);
    const rng = seeded(2251);
    for (let i = 0; i < 5; i++) {
      const tt = t + 0.15 + i * 0.56 + rng() * 0.04;
      const pan = i % 2 ? 0.2 : -0.16;
      noiseBurst(ac, bus, { t: tt, dur: 0.2, gain: 0.12, kind: "brown", filterType: "lowpass", freq: 240, attack: 0.008, hold: 0.02, decay: 0.15, pan });
      tone(ac, bus, { t: tt, dur: 0.22, type: "sine", freq: 88 + rng() * 12, freqEnd: 56, gain: 0.09, attack: 0.006, hold: 0.015, decay: 0.17, pan });
      tone(ac, bus, { t: tt + 0.04, dur: 0.24, type: "sawtooth", freq: 132, freqEnd: 98, gain: 0.014, attack: 0.06, hold: 0.03, decay: 0.13, filter: { type: "bandpass", freq: 480, q: 6 }, pan });
    }
  });

  define("bullet-work", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const rng = seeded(cueSeed({ cue } as never));
    const panBase = (rng() - 0.5) * 0.35;
    let tt = 0.04;
    let n = 0;
    while (tt < dur - 0.1) {
      const kind = Math.floor(rng() * 4);
      const pan = panBase + (rng() - 0.5) * 0.3;
      if (kind === 0) {
        // pliers snapping a bullet head free
        noiseBurst(ac, output, { t: t + tt, dur: 0.03, gain: 0.075, filterType: "bandpass", freq: 2300, q: 3, attack: 0.002, hold: 0.004, decay: 0.022, pan });
        tone(ac, output, { t: t + tt, dur: 0.09, type: "sine", freq: 940, gain: 0.045, attack: 0.002, hold: 0.006, decay: 0.075, pan });
        tone(ac, output, { t: t + tt, dur: 0.16, type: "sine", freq: 250, freqEnd: 180, gain: 0.03, attack: 0.002, hold: 0.008, decay: 0.13, pan });
      } else if (kind === 1) {
        // tiny pop of a caseless projectile
        tone(ac, output, { t: t + tt, dur: 0.08, type: "sine", freq: 520, freqEnd: 230, gain: 0.06, attack: 0.002, hold: 0.004, decay: 0.065, pan });
        noiseBurst(ac, output, { t: t + tt, dur: 0.035, gain: 0.035, filterType: "bandpass", freq: 1500, q: 1.5, attack: 0.002, hold: 0.004, decay: 0.025, pan });
      } else if (kind === 2) {
        // a bead of glue
        noiseBurst(ac, output, { t: t + tt, dur: 0.12, gain: 0.018, filterType: "bandpass", freq: 3400, q: 2.5, attack: 0.03, hold: 0.03, decay: 0.05, pan });
      } else {
        // meteorite segment clicking home
        tone(ac, output, { t: t + tt, dur: 0.12, type: "sine", freq: 2900 + rng() * 700, gain: 0.04, attack: 0.002, hold: 0.005, decay: 0.09, pan });
        noiseBurst(ac, output, { t: t + tt, dur: 0.025, gain: 0.045, filterType: "highpass", freq: 2600, q: 0.8, attack: 0.002, hold: 0.003, decay: 0.018, pan });
      }
      tt += 0.085 + rng() * 0.11;
      n++;
      if (n > 24) break;
    }
  });

  define("mag-load", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "basement", 0.14);
    const n = loopNoise(ac, bus, "white", "bandpass", 1500, 2.0, 0.0001);
    env(n.gain.gain, t, 0.055, 0.03, 0.12, 0.12);
    n.filter.frequency.setValueAtTime(1900, t);
    n.filter.frequency.linearRampToValueAtTime(1050, t + 0.26);
    n.src.start(t); n.src.stop(t + 0.36);
    noiseBurst(ac, bus, { t: t + 0.25, dur: 0.045, gain: 0.11, filterType: "bandpass", freq: 1900, q: 3, attack: 0.002, hold: 0.006, decay: 0.032 });
    tone(ac, bus, { t: t + 0.25, dur: 0.12, type: "sine", freq: 1380, gain: 0.04, attack: 0.002, hold: 0.005, decay: 0.1 });
    tone(ac, bus, { t: t + 0.25, dur: 0.14, type: "sine", freq: 190, freqEnd: 130, gain: 0.06, attack: 0.003, hold: 0.01, decay: 0.11 });
    tone(ac, bus, { t: t + 0.05, dur: 0.26, type: "triangle", freq: 860, freqEnd: 1160, gain: 0.018, attack: 0.04, hold: 0.08, decay: 0.12 });
    return makeStopper([n.src]);
  });

  define("slide-rack", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "basement", 0.18);
    for (let i = 0; i < 2; i++) {
      const tt = t + i * 0.16;
      noiseBurst(ac, bus, { t: tt, dur: 0.035, gain: 0.12, filterType: "bandpass", freq: i ? 1700 : 2300, q: 2.2, attack: 0.002, hold: 0.006, decay: 0.025 });
      tone(ac, bus, { t: tt, dur: 0.2, type: "sine", freq: i ? 740 : 980, gain: 0.05, attack: 0.002, hold: 0.008, decay: 0.17 });
      tone(ac, bus, { t: tt, dur: 0.16, type: "sine", freq: i ? 125 : 160, freqEnd: 88, gain: 0.075, attack: 0.003, hold: 0.012, decay: 0.13 });
    }
    noiseBurst(ac, bus, { t: t + 0.05, dur: 0.26, gain: 0.025, filterType: "bandpass", freq: 2100, q: 2.4, attack: 0.02, hold: 0.1, decay: 0.12 });
  });

  define("cloth-rustle", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 680, 0.75, 0.0001);
    env(n.gain.gain, t, 0.06, Math.min(0.12, dur * 0.25), Math.max(0.02, dur * 0.45), Math.min(0.28, dur * 0.35));
    const lfo = ac.createOscillator();
    lfo.frequency.value = 8.3;
    chain(lfo, paramGain(ac, 0.02, n.gain.gain));
    n.src.start(t); n.src.stop(t + dur + 0.05);
    lfo.start(t); lfo.stop(t + dur + 0.05);
    noiseBurst(ac, output, { t: t + 0.05, dur: dur * 0.8, gain: 0.016, filterType: "bandpass", freq: 1850, q: 1.2, attack: 0.08, hold: dur * 0.4, decay: 0.2 });
    return makeStopper([n.src, lfo]);
  });

  define("gunshot-basement", ({ audioContext: ac, output, cue }) => {
    const t = ac.currentTime + 0.02;
    const dur = durOf(cue);
    const mix = ac.createGain();
    mix.gain.value = 0.82;
    mix.connect(output);
    const bus = ac.createGain();
    bus.connect(mix);
    const rv = reverb(ac, mix, "basement", 0.62);
    bus.connect(rv);

    // crack + muzzle blast
    noiseBurst(ac, bus, { t, dur: 0.085, gain: 0.42, kind: "white", filterType: "highpass", freq: 820, q: 0.6, attack: 0.002, hold: 0.006, decay: 0.075 });
    noiseBurst(ac, bus, { t, dur: 0.24, gain: 0.4, kind: "white", filterType: "lowpass", freq: 1300, q: 0.7, attack: 0.002, hold: 0.02, decay: 0.21 });
    noiseBurst(ac, bus, { t, dur: 0.55, gain: 0.52, kind: "brown", filterType: "lowpass", freq: 270, q: 0.6, attack: 0.003, hold: 0.035, decay: 0.46 });
    tone(ac, bus, { t, dur: 0.5, type: "sine", freq: 155, freqEnd: 38, gain: 0.55, attack: 0.003, hold: 0.02, decay: 0.42 });

    // saturation grit via waveshaper
    const shaper = ac.createWaveShaper();
    const curve = new Float32Array(257);
    for (let i = 0; i < 257; i++) {
      const x = (i / 128) - 1;
      curve[i] = Math.tanh(x * 2.6) * 0.72;
    }
    shaper.curve = curve;
    const sg = ac.createGain();
    sg.gain.value = 0.25;
    shaper.connect(sg);
    sg.connect(bus);
    noiseBurst(ac, shaper, { t, dur: 0.16, gain: 0.5, kind: "white", filterType: "lowpass", freq: 600, q: 0.8, attack: 0.002, hold: 0.015, decay: 0.14 });

    // hard early reflections off the basement walls
    const slap = (dt: number, gain: number, freq: number) => {
      noiseBurst(ac, bus, { t: t + dt, dur: 0.12, gain, kind: "white", filterType: "bandpass", freq, q: 1.1, attack: 0.004, hold: 0.02, decay: 0.09 });
      tone(ac, bus, { t: t + dt, dur: 0.16, type: "sine", freq: 96, freqEnd: 60, gain: gain * 0.8, attack: 0.004, hold: 0.015, decay: 0.13 });
    };
    slap(0.052, 0.12, 480);
    slap(0.103, 0.075, 420);
    slap(0.168, 0.045, 380);
    slap(0.241, 0.028, 350);

    // grit / dust shaken loose
    const rng = seeded(cueSeed({ cue } as never));
    for (let i = 0; i < 8; i++) {
      const tt = t + 0.18 + rng() * 0.8;
      noiseBurst(ac, bus, { t: tt, dur: 0.045, gain: 0.018 + rng() * 0.02, filterType: "bandpass", freq: 2100 + rng() * 1800, q: 3, attack: 0.003, hold: 0.006, decay: 0.032, pan: (rng() - 0.5) * 0.8 });
    }
    // a faint high tinnitus in the shooter's ears
    tone(ac, mix, { t: t + 0.14, dur: Math.max(0.5, dur - 0.25), type: "sine", freq: 3980, gain: 0.012, attack: 0.18, hold: dur - 1.0, decay: 0.6, pan: 0.2 });
  });

  define("ear-ring", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 1;
    mix.connect(output);
    tone(ac, mix, { t, dur, type: "sine", freq: 3970, gain: 0.034, attack: 0.25, hold: dur - 1.7, decay: 1.25, pan: 0.18 });
    tone(ac, mix, { t, dur, type: "sine", freq: 4210, gain: 0.016, attack: 0.35, hold: dur - 1.9, decay: 1.25, pan: -0.2 });
    tone(ac, mix, { t, dur, type: "sine", freq: 7930, gain: 0.006, attack: 0.4, hold: dur - 2.0, decay: 1.2 });
  });

  define("smoke-settle", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = fxBus(ac, output, "basement", 0.2);
    noiseBurst(ac, mix, { t, dur, gain: 0.035, filterType: "lowpass", freq: 700, q: 0.5, attack: 0.3, hold: dur - 1.0, decay: 0.6 });
    const rng = seeded(6621);
    for (let i = 0; i < 9; i++) {
      noiseBurst(ac, mix, { t: t + 0.2 + rng() * (dur - 0.8), dur: 0.05, gain: 0.012 + rng() * 0.01, filterType: "bandpass", freq: 1700 + rng() * 1600, q: 4, attack: 0.003, hold: 0.006, decay: 0.036, pan: (rng() - 0.5) * 0.6 });
    }
  });

  define("knife-slice", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "basement", 0.14);
    const n = loopNoise(ac, bus, "white", "bandpass", 1600, 1.3, 0.0001);
    env(n.gain.gain, t, 0.065, 0.1, 0.35, 0.55);
    n.filter.frequency.setValueAtTime(1700, t);
    n.filter.frequency.exponentialRampToValueAtTime(520, t + 1.0);
    n.src.start(t); n.src.stop(t + 1.15);
    noiseBurst(ac, bus, { t: t + 0.9, dur: 0.1, gain: 0.045, kind: "brown", filterType: "lowpass", freq: 280, attack: 0.02, hold: 0.01, decay: 0.06 });
    return makeStopper([n.src]);
  });

  define("fragments-clink", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "basement", 0.2);
    const rng = seeded(7119);
    for (let i = 0; i < 13; i++) {
      const tt = t + 0.05 + rng() * 1.0;
      const f = 2500 + rng() * 2000;
      tone(ac, bus, { t: tt, dur: 0.1, type: "sine", freq: f, gain: 0.02 + rng() * 0.02, attack: 0.002, hold: 0.004, decay: 0.08, pan: (rng() - 0.5) * 0.6 });
      noiseBurst(ac, bus, { t: tt, dur: 0.03, gain: 0.02 + rng() * 0.015, filterType: "bandpass", freq: f * 1.4, q: 4, attack: 0.002, hold: 0.003, decay: 0.022, pan: (rng() - 0.5) * 0.6 });
    }
    noiseBurst(ac, bus, { t: t + 0.1, dur: 0.5, gain: 0.02, filterType: "bandpass", freq: 900, q: 0.8, attack: 0.1, hold: 0.15, decay: 0.25 });
  });

  define("switch", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const bus = fxBus(ac, output, "basement", 0.25);
    noiseBurst(ac, bus, { t, dur: 0.025, gain: 0.12, filterType: "highpass", freq: 2400, attack: 0.002, hold: 0.004, decay: 0.018 });
    tone(ac, bus, { t, dur: 0.07, type: "sine", freq: 920, gain: 0.045, attack: 0.002, hold: 0.005, decay: 0.055 });
    tone(ac, bus, { t: t + 0.012, dur: 0.12, type: "sine", freq: 130, freqEnd: 82, gain: 0.06, attack: 0.003, hold: 0.008, decay: 0.09 });
    noiseBurst(ac, bus, { t: t + 0.04, dur: 0.08, gain: 0.03, filterType: "bandpass", freq: 1500, q: 3, attack: 0.004, hold: 0.01, decay: 0.06 });
  });

  /* ————————————————————— act IV — space, suit-internal only ————————————————————— */

  define("thruster-internal", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 1;
    mix.connect(output);
    // suit-conducted rumble of the jet, heavily muffled
    const n = loopNoise(ac, mix, "brown", "lowpass", 230, 0.8, 0.0001);
    env(n.gain.gain, t, 0.17, 0.35, Math.max(0.05, dur - 1.25), 0.7);
    n.src.start(t); n.src.stop(t + dur + 0.1);
    const air = loopNoise(ac, mix, "white", "bandpass", 820, 0.9, 0.0001);
    env(air.gain.gain, t, 0.024, 0.3, Math.max(0.05, dur - 1.3), 0.8);
    air.filter.frequency.setValueAtTime(720, t);
    air.filter.frequency.linearRampToValueAtTime(1100, t + dur * 0.6);
    air.src.start(t); air.src.stop(t + dur + 0.1);
    tone(ac, mix, { t, dur, type: "triangle", freq: 52, gain: 0.04, attack: 0.3, hold: Math.max(0.05, dur - 1.2), decay: 0.7 });
    return makeStopper([n.src, air.src]);
  });

  define("thruster-ghost", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 520, 0.65, 0.0001);
    env(n.gain.gain, t, 0.075, Math.min(0.6, dur * 0.4), Math.max(0.05, dur * 0.3), Math.min(0.8, dur * 0.35));
    n.filter.frequency.setValueAtTime(420, t);
    n.filter.frequency.linearRampToValueAtTime(760, t + dur * 0.6);
    n.src.start(t); n.src.stop(t + dur + 0.05);
    tone(ac, output, { t, dur, type: "sine", freq: 58, gain: 0.035, attack: 0.3, hold: Math.max(0.05, dur * 0.35), decay: dur * 0.3 });
    return makeStopper([n.src]);
  });

  define("radio-chatter", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 0.9;
    const radioLp = biquad(ac, "lowpass", 2500, 0.8);
    const outG = gainNode(ac, 0.55, output);
    chain(mix, radioLp, outG);
    // squelch opening
    noiseBurst(ac, mix, { t, dur: 0.035, gain: 0.07, filterType: "bandpass", freq: 1900, q: 2.5, attack: 0.002, hold: 0.008, decay: 0.025 });
    const rng = seeded(cueSeed({ cue } as never) + 3);
    let tt = 0.08;
    while (tt < dur - 0.25) {
      const len = 0.07 + rng() * 0.11;
      const base = 260 + rng() * 320;
      const formant = 620 + rng() * 1100;
      const o = ac.createOscillator();
      o.type = rng() < 0.5 ? "sawtooth" : "square";
      o.frequency.setValueAtTime(base, t + tt);
      o.frequency.linearRampToValueAtTime(base * (0.82 + rng() * 0.4), t + tt + len);
      const bp = biquad(ac, "bandpass", formant, 5.5);
      const g = ac.createGain();
      env(g.gain, t + tt, 0.035 + rng() * 0.025, 0.012, len * 0.45, len * 0.5);
      chain(o, bp, g, mix);
      o.start(t + tt); o.stop(t + tt + len + 0.06);
      noiseBurst(ac, mix, { t: t + tt, dur: len, gain: 0.022, filterType: "bandpass", freq: formant * 0.9, q: 1.8, attack: 0.01, hold: len * 0.4, decay: len * 0.5 });
      tt += len + 0.025 + rng() * 0.09;
    }
    noiseBurst(ac, mix, { t: t + dur - 0.12, dur: 0.1, gain: 0.045, filterType: "bandpass", freq: 1700, q: 2.2, attack: 0.004, hold: 0.02, decay: 0.07 });
  });

  define("gear-click", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    noiseBurst(ac, output, { t, dur: 0.035, gain: 0.07, filterType: "bandpass", freq: 1900, q: 3, attack: 0.002, hold: 0.006, decay: 0.025 });
    tone(ac, output, { t, dur: 0.16, type: "triangle", freq: 460, freqEnd: 690, gain: 0.03, attack: 0.02, hold: 0.05, decay: 0.08 });
    tone(ac, output, { t, dur: 0.12, type: "sine", freq: 140, gain: 0.035, attack: 0.004, hold: 0.01, decay: 0.09 });
    noiseBurst(ac, output, { t: t + 0.03, dur: 0.32, gain: 0.02, filterType: "bandpass", freq: 720, q: 0.8, attack: 0.06, hold: 0.12, decay: 0.13 });
  });

  define("lock-beep", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    tone(ac, output, { t, dur: 0.07, type: "sine", freq: 1568, gain: 0.05, attack: 0.004, hold: 0.035, decay: 0.03 });
    tone(ac, output, { t: t + 0.095, dur: 0.07, type: "sine", freq: 1568, gain: 0.04, attack: 0.004, hold: 0.035, decay: 0.03 });
  });

  define("glove-unseal", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 1;
    mix.connect(output);
    // wrist ring twisting
    const fr = loopNoise(ac, mix, "white", "bandpass", 1300, 2.2, 0.0001);
    env(fr.gain.gain, t, 0.045, 0.05, 0.14, 0.16);
    fr.filter.frequency.setValueAtTime(1250, t);
    fr.filter.frequency.linearRampToValueAtTime(1750, t + 0.3);
    fr.src.start(t); fr.src.stop(t + 0.42);
    // tiny pressure equalisation hiss (suit-internal)
    noiseBurst(ac, mix, { t: t + 0.29, dur: 0.42, gain: 0.05, filterType: "highpass", freq: 2100, q: 0.7, attack: 0.015, hold: 0.08, decay: 0.32 });
    noiseBurst(ac, mix, { t: t + 0.3, dur: 0.035, gain: 0.09, filterType: "bandpass", freq: 1700, q: 3, attack: 0.002, hold: 0.006, decay: 0.025 });
    tone(ac, mix, { t: t + 0.3, dur: 0.15, type: "sine", freq: 115, freqEnd: 76, gain: 0.09, attack: 0.003, hold: 0.01, decay: 0.12 });
  });

  define("velcro-soft", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 1350, 0.9, 0.0001);
    env(n.gain.gain, t, 0.035, 0.04, 0.12, 0.18);
    n.filter.frequency.setValueAtTime(1500, t);
    n.filter.frequency.linearRampToValueAtTime(720, t + 0.32);
    n.src.start(t); n.src.stop(t + 0.38);
    return makeStopper([n.src]);
  });

  define("weapon-draw", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    // pouch flap
    noiseBurst(ac, output, { t, dur: 0.3, gain: 0.045, filterType: "bandpass", freq: 880, q: 0.8, attack: 0.06, hold: 0.1, decay: 0.14 });
    // steel sliding free (suit-conducted)
    noiseBurst(ac, output, { t: t + 0.16, dur: 0.2, gain: 0.05, filterType: "bandpass", freq: 2300, q: 2.2, attack: 0.03, hold: 0.06, decay: 0.1 });
    noiseBurst(ac, output, { t: t + 0.3, dur: 0.035, gain: 0.1, filterType: "bandpass", freq: 1800, q: 2.5, attack: 0.002, hold: 0.006, decay: 0.025 });
    tone(ac, output, { t: t + 0.3, dur: 0.18, type: "sine", freq: 1360, gain: 0.045, attack: 0.002, hold: 0.008, decay: 0.15 });
    tone(ac, output, { t: t + 0.3, dur: 0.14, type: "sine", freq: 150, freqEnd: 96, gain: 0.06, attack: 0.003, hold: 0.008, decay: 0.11 });
  });

  define("scope-magnet", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    noiseBurst(ac, output, { t, dur: 0.025, gain: 0.11, filterType: "highpass", freq: 2200, attack: 0.002, hold: 0.004, decay: 0.018 });
    tone(ac, output, { t, dur: 0.14, type: "sine", freq: 155, freqEnd: 88, gain: 0.12, attack: 0.003, hold: 0.01, decay: 0.11 });
    tone(ac, output, { t: t + 0.01, dur: 0.16, type: "sine", freq: 2680, gain: 0.035, attack: 0.002, hold: 0.006, decay: 0.13 });
    tone(ac, output, { t: t + 0.08, dur: 0.28, type: "sine", freq: 176, freqEnd: 208, gain: 0.018, attack: 0.05, hold: 0.1, decay: 0.12 });
  });

  define("suit-rustle", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 720, 0.75, 0.0001);
    env(n.gain.gain, t, 0.03, 0.15, Math.max(0.03, dur - 0.65), 0.28);
    const lfo = ac.createOscillator();
    lfo.frequency.value = 10.7;
    chain(lfo, paramGain(ac, 0.01, n.gain.gain));
    n.src.start(t); n.src.stop(t + dur + 0.05);
    lfo.start(t); lfo.stop(t + dur + 0.05);
    return makeStopper([n.src, lfo]);
  });

  /* one shot inside a suit, in vacuum: never a gunshot — only a muffled thump conducted through the body */
  define("suit-shot", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    tone(ac, output, { t, dur: 0.17, type: "sine", freq: 78, freqEnd: 43, gain: 0.52, attack: 0.002, hold: 0.014, decay: 0.15 });
    noiseBurst(ac, output, { t, dur: 0.12, gain: 0.19, filterType: "lowpass", freq: 330, q: 0.7, attack: 0.002, hold: 0.015, decay: 0.1 });
    noiseBurst(ac, output, { t, dur: 0.02, gain: 0.045, filterType: "bandpass", freq: 980, q: 3, attack: 0.002, hold: 0.004, decay: 0.014 });
    tone(ac, output, { t: t + 0.012, dur: 0.14, type: "sine", freq: 184, freqEnd: 132, gain: 0.055, attack: 0.003, hold: 0.01, decay: 0.12 });
  });

  define("mag-swap", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    noiseBurst(ac, output, { t, dur: 0.03, gain: 0.07, filterType: "bandpass", freq: 1500, q: 2.5, attack: 0.002, hold: 0.005, decay: 0.022 });
    noiseBurst(ac, output, { t: t + 0.06, dur: 0.24, gain: 0.04, filterType: "bandpass", freq: 980, q: 1.6, attack: 0.03, hold: 0.08, decay: 0.12 });
    noiseBurst(ac, output, { t: t + 0.31, dur: 0.035, gain: 0.085, filterType: "bandpass", freq: 1750, q: 2.5, attack: 0.002, hold: 0.006, decay: 0.025 });
    tone(ac, output, { t: t + 0.31, dur: 0.14, type: "sine", freq: 142, freqEnd: 92, gain: 0.07, attack: 0.003, hold: 0.008, decay: 0.11 });
  });

  define("heartbeat", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 1;
    const lp = biquad(ac, "lowpass", 210, 0.7);
    chain(mix, lp, output);
    let tt = 0.35;
    let i = 0;
    while (tt < dur - 0.55) {
      const interval = 0.86 - (tt / dur) * 0.14;
      const amp = 0.26 + (tt / dur) * 0.12;
      tone(ac, mix, { t: t + tt, dur: 0.18, type: "sine", freq: 58, freqEnd: 42, gain: amp, attack: 0.008, hold: 0.02, decay: 0.14 });
      noiseBurst(ac, mix, { t: t + tt, dur: 0.1, gain: amp * 0.22, filterType: "lowpass", freq: 130, attack: 0.006, hold: 0.015, decay: 0.075 });
      tone(ac, mix, { t: t + tt + 0.17, dur: 0.14, type: "sine", freq: 49, freqEnd: 37, gain: amp * 0.62, attack: 0.006, hold: 0.015, decay: 0.11 });
      tt += interval;
      i++;
      if (i > 20) break;
    }
  });

  define("breath-hold", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const n = loopNoise(ac, output, "white", "bandpass", 640, 0.75, 0.0001);
    env(n.gain.gain, t, 0.026, 0.9, Math.max(0.1, dur - 2.2), 1.1);
    n.src.start(t); n.src.stop(t + dur + 0.05);
    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.42;
    chain(lfo, paramGain(ac, 0.007, n.gain.gain));
    lfo.start(t); lfo.stop(t + dur + 0.05);
    return makeStopper([n.src, lfo]);
  });

  define("impact-thud", ({ audioContext: ac, output }) => {
    const t = ac.currentTime + 0.02;
    tone(ac, output, { t, dur: 0.36, type: "sine", freq: 66, freqEnd: 34, gain: 0.34, attack: 0.004, hold: 0.02, decay: 0.3 });
    noiseBurst(ac, output, { t, dur: 0.18, gain: 0.11, filterType: "lowpass", freq: 290, q: 0.7, attack: 0.004, hold: 0.02, decay: 0.15 });
    tone(ac, output, { t: t + 0.04, dur: 0.16, type: "sine", freq: 132, freqEnd: 96, gain: 0.045, attack: 0.005, hold: 0.01, decay: 0.13 });
  });

  define("radio-alarm", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 0.8;
    const lp = biquad(ac, "lowpass", 2600, 0.8);
    chain(mix, lp, output);
    const out = mix;
    for (let i = 0; i < 7; i++) {
      const tt = t + 0.15 + i * 0.62;
      if (tt > t + dur - 0.4) break;
      tone(ac, out, { t: tt, dur: 0.26, type: "square", freq: i % 2 ? 784 : 988, gain: 0.028, attack: 0.008, hold: 0.16, decay: 0.06, filter: { type: "bandpass", freq: 1400, q: 1.2 } });
      noiseBurst(ac, out, { t: tt + 0.3, dur: 0.18, gain: 0.028, filterType: "bandpass", freq: 1500, q: 1.2, attack: 0.01, hold: 0.06, decay: 0.1 });
    }
    const n = loopNoise(ac, out, "white", "bandpass", 1700, 0.8, 0.0001);
    env(n.gain.gain, t, 0.03, 0.2, Math.max(0.1, dur - 1.0), 0.6);
    n.src.start(t); n.src.stop(t + dur + 0.05);
    return makeStopper([n.src]);
  });

  define("radio-static", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 0.85;
    const lp = biquad(ac, "lowpass", 2300, 0.8);
    const hp = biquad(ac, "highpass", 380, 0.7);
    chain(mix, hp, lp, output);
    const n = loopNoise(ac, mix, "white", "bandpass", 1500, 0.7, 0.0001);
    const c = new Float32Array(64);
    const rng = seeded(cueSeed({ cue } as never) + 9);
    c[0] = 0.0001;
    for (let i = 1; i < 64; i++) {
      const u = i / 63;
      const envl = Math.sin(Math.PI * Math.min(1, u * 1.4)) * (0.45 + 0.55 * Math.abs(Math.sin(u * 23 + 1)));
      c[i] = Math.max(0.0001, 0.05 * envl * (0.5 + rng() * 0.7));
    }
    n.gain.gain.setValueAtTime(c[0], t);
    n.gain.gain.setValueCurveAtTime(c, t + 0.02, Math.max(0.1, dur - 0.08));
    n.src.start(t); n.src.stop(t + dur + 0.05);
    noiseBurst(ac, mix, { t, dur: 0.03, gain: 0.08, filterType: "bandpass", freq: 1900, q: 2.5, attack: 0.002, hold: 0.006, decay: 0.022 });
    noiseBurst(ac, mix, { t: t + dur - 0.14, dur: 0.12, gain: 0.05, filterType: "bandpass", freq: 1600, q: 2, attack: 0.004, hold: 0.03, decay: 0.08 });
    for (let i = 0; i < 6; i++) {
      noiseBurst(ac, mix, { t: t + 0.15 + rng() * (dur - 0.5), dur: 0.03, gain: 0.03 + rng() * 0.02, filterType: "bandpass", freq: 1300 + rng() * 1200, q: 3, attack: 0.002, hold: 0.004, decay: 0.02 });
    }
    return makeStopper([n.src]);
  });

  define("ice-chimes", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t = ac.currentTime + 0.02;
    const mix = ac.createGain();
    mix.gain.value = 0.8;
    mix.connect(output);
    const bus = ac.createGain();
    bus.connect(mix);
    bus.connect(reverb(ac, mix, "cosmic", 0.6));
    const rng = seeded(9091);
    const notes = [1568, 1760, 2093, 2349.32, 2637.02, 3135.96, 3520, 4186.01];
    let tt = 0.2;
    for (let i = 0; i < 20; i++) {
      const f = notes[Math.floor(rng() * notes.length)];
      tone(ac, bus, { t: t + tt, dur: 2.4, type: "sine", freq: f * (0.995 + rng() * 0.01), gain: 0.013 + rng() * 0.012, attack: 0.01, hold: 0.02, decay: 2.1, pan: (rng() - 0.5) * 1.2 });
      tone(ac, bus, { t: t + tt, dur: 1.2, type: "sine", freq: f * 2.01, gain: 0.004, attack: 0.005, hold: 0.01, decay: 1.0, pan: (rng() - 0.5) * 1.2 });
      tt += 0.18 + rng() * 0.34;
      if (tt > dur - 1.6) break;
    }
    noiseBurst(ac, bus, { t, dur: dur - 0.5, gain: 0.012, filterType: "highpass", freq: 5200, q: 0.7, attack: 1.0, hold: dur - 3, decay: 1.2 });
  });
}
