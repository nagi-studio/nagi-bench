import {
  bell,
  biquad,
  chain,
  cueFade,
  env,
  gainNode,
  makeStopper,
  noiseBurst,
  noiseSource,
  pad,
  reverb,
  seeded,
  stereoPanner,
  tone,
  type AC,
  type CueFactory,
  type PadVoice,
} from "./kit";

function durOf(cue: { start: number; end: number }): number {
  return Math.max(0.1, cue.end - cue.start);
}

/** Bus with a dry path to the mix and a reverb send. */
function sendBus(ac: AC, mix: AudioNode, revKey: "small" | "room" | "basement" | "hall" | "cosmic", wet: number): GainNode {
  const bus = ac.createGain();
  bus.gain.value = 1;
  bus.connect(mix);
  const rv = reverb(ac, mix, revKey, wet);
  bus.connect(rv);
  return bus;
}

function windLayer(
  ac: AC,
  dest: AudioNode,
  t0: number,
  dur: number,
  kind: "white" | "brown",
  filterType: BiquadFilterType,
  freq: number,
  q: number,
  base: number,
  lfoRate: number,
  lfoDepth: number,
): AudioScheduledSourceNode[] {
  const src = noiseSource(ac, kind, true);
  const f = biquad(ac, filterType, freq, q);
  const g = ac.createGain();
  g.gain.value = base;
  chain(src, f, g, dest);
  const lfo = ac.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = lfoRate;
  const lg = ac.createGain();
  lg.gain.value = lfoDepth;
  lfo.connect(lg);
  lg.connect(g.gain);
  src.start(t0, 0);
  src.stop(t0 + dur + 0.3);
  lfo.start(t0);
  lfo.stop(t0 + dur + 0.3);
  return [src, lfo];
}

/* ————————————————————————————————————————————————————————————————
   Original score, synthesised from stacked oscillators, filtered noise
   and generated convolution tails. No samples, no borrowed melodies.
   ———————————————————————————————————————————————————————————————— */

export function registerScore(define: (name: string, factory: CueFactory) => void): void {
  /* ————— title: cold, huge, a single falling stone ————— */
  define("score-cosmos", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.8, 1.4);
    const bus = sendBus(ac, mix, "cosmic", 0.55);
    const voices: PadVoice[] = [
      { freq: 73.42, type: "sine", gain: 0.15, drift: 5 },
      { freq: 110.0, type: "triangle", gain: 0.075, drift: 7, pan: -0.2 },
      { freq: 146.83, type: "sine", gain: 0.055, drift: 6, pan: 0.25 },
      { freq: 174.61, type: "triangle", gain: 0.038, drift: 8, pan: -0.3 },
      { freq: 220.0, type: "sine", gain: 0.034, drift: 9, pan: 0.3 },
      { freq: 293.66, type: "sine", gain: 0.015, drift: 10 },
    ];
    const p = pad(ac, bus, voices, t0, 720, { lfoRate: 0.07, lfoDepth: 190, gain: 0.55 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    srcs.push(noiseBurst(ac, bus, { t: t0 + 0.5, dur: dur - 1.8, gain: 0.05, filterType: "bandpass", freq: 1700, q: 0.5, attack: 2.4, hold: 1.2, decay: 2.2 }));
    // deep sub swells
    srcs.push(tone(ac, bus, { t: t0 + 0.7, dur: 2.6, type: "sine", freq: 52, freqEnd: 34, gain: 0.26, attack: 0.5, hold: 0.2, decay: 1.8 }));
    srcs.push(tone(ac, bus, { t: t0 + 4.2, dur: 2.8, type: "sine", freq: 46, freqEnd: 30, gain: 0.22, attack: 0.8, hold: 0.2, decay: 1.8 }));
    return makeStopper(srcs);
  });

  /* ————— act I: the warm little world of the collector ————— */
  define("score-warm", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 2.4, 2.2);
    const bus = sendBus(ac, mix, "hall", 0.34);
    const voices: PadVoice[] = [
      { freq: 87.31, type: "triangle", gain: 0.1, drift: 5 },
      { freq: 130.81, type: "sine", gain: 0.072, drift: 6, pan: -0.18 },
      { freq: 174.61, type: "triangle", gain: 0.045, drift: 7, pan: 0.2 },
      { freq: 220.0, type: "sine", gain: 0.058, drift: 8, pan: -0.25 },
      { freq: 261.63, type: "sine", gain: 0.03, drift: 9, pan: 0.3 },
      { freq: 329.63, type: "sine", gain: 0.027, drift: 9, pan: -0.3 },
      { freq: 392.0, type: "triangle", gain: 0.018, drift: 12, pan: 0.12 },
    ];
    const p = pad(ac, bus, voices, t0, 980, { lfoRate: 0.045, lfoDepth: 230, gain: 0.5 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    // quiet air in the old house
    srcs.push(noiseBurst(ac, bus, { t: t0, dur, gain: 0.012, filterType: "lowpass", freq: 620, q: 0.4, attack: 2, hold: dur - 5, decay: 2 }));
    // sparse, original music-box motif
    const plucks = [523.25, 440.0, 349.23, 392.0, 659.25, 587.33, 523.25, 440.0, 349.23, 523.25, 587.33, 440.0, 392.0, 523.25, 659.25, 440.0];
    let t = 3.6;
    let i = 0;
    while (t < dur - 2.6) {
      const f = plucks[i % plucks.length];
      const osc = tone(ac, bus, { t: t0 + t, dur: 2.4, type: "sine", freq: f, gain: 0.034, attack: 0.006, hold: 0.02, decay: 1.9, pan: ((i % 3) - 1) * 0.22 });
      srcs.push(osc);
      tone(ac, bus, { t: t0 + t, dur: 1.5, type: "sine", freq: f * 2.005, gain: 0.009, attack: 0.004, hold: 0.01, decay: 1.2 });
      if (i % 4 === 2) {
        tone(ac, bus, { t: t0 + t + 0.32, dur: 2.0, type: "sine", freq: plucks[(i + 2) % plucks.length] / 2, gain: 0.02, attack: 0.006, hold: 0.02, decay: 1.4 });
      }
      t += 5.1 + (i % 3) * 0.35;
      i++;
    }
    return makeStopper(srcs);
  });

  /* ————— act II: dawn of the space age, and the abyss underneath ————— */
  define("score-dawn", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 2.6, 2.2);
    const bus = sendBus(ac, mix, "hall", 0.36);
    const voices: PadVoice[] = [
      { freq: 73.42, type: "triangle", gain: 0.115, drift: 5 },
      { freq: 110.0, type: "sine", gain: 0.085, drift: 6, pan: -0.2 },
      { freq: 146.83, type: "triangle", gain: 0.058, drift: 7, pan: 0.22 },
      { freq: 185.0, type: "sine", gain: 0.052, drift: 8, pan: -0.25 },
      { freq: 220.0, type: "sine", gain: 0.05, drift: 8, pan: 0.28 },
      { freq: 329.63, type: "sine", gain: 0.032, drift: 9, pan: -0.3 },
      { freq: 369.99, type: "triangle", gain: 0.026, drift: 10, pan: 0.3 },
      { freq: 440.0, type: "sine", gain: 0.018, drift: 11 },
    ];
    const p = pad(ac, bus, voices, t0, 1450, { lfoRate: 0.055, lfoDepth: 430, gain: 0.5 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    // bare fifth shimmer
    srcs.push(tone(ac, bus, { t: t0 + 6, dur: 30, type: "sine", freq: 880, gain: 0.012, attack: 8, hold: 10, decay: 12, pan: 0.35 }));
    srcs.push(tone(ac, bus, { t: t0 + 12, dur: 28, type: "sine", freq: 659.25, gain: 0.014, attack: 7, hold: 9, decay: 12, pan: -0.3 }));
    // soft pulse of industry
    for (let tt = 1.4; tt < dur - 2.4; tt += 1.5) {
      srcs.push(tone(ac, bus, { t: t0 + tt, dur: 0.9, type: "sine", freq: 73.42, gain: 0.065, attack: 0.045, hold: 0.08, decay: 0.65 }));
      srcs.push(noiseBurst(ac, bus, { t: t0 + tt, dur: 0.16, gain: 0.018, filterType: "lowpass", freq: 260, attack: 0.005, hold: 0.02, decay: 0.12 }));
    }
    // slow rising air
    srcs.push(noiseBurst(ac, bus, { t: t0 + 7, dur: 20, gain: 0.032, filterType: "bandpass", freq: 520, freqEnd: 2200, q: 0.7, attack: 7, hold: 4, decay: 8 }));
    return makeStopper(srcs);
  });

  /* ————— act III-A: lathe workshop, precision and patience ————— */
  define("score-craft", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.8, 1.8);
    const bus = sendBus(ac, mix, "room", 0.3);
    const voices: PadVoice[] = [
      { freq: 65.41, type: "sine", gain: 0.115, drift: 5 },
      { freq: 98.0, type: "triangle", gain: 0.065, drift: 6, pan: -0.2 },
      { freq: 116.54, type: "triangle", gain: 0.04, drift: 7, pan: 0.22 },
      { freq: 155.56, type: "sine", gain: 0.042, drift: 8, pan: -0.24 },
      { freq: 293.66, type: "sine", gain: 0.012, drift: 10, pan: 0.3 },
    ];
    const p = pad(ac, bus, voices, t0, 540, { lfoRate: 0.08, lfoDepth: 140, gain: 0.5 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    // slow measurement ticks
    const tickGain = gainNode(ac, 1, bus);
    let k = 0;
    for (let tt = 0.9; tt < dur - 1.8; tt += 1.15) {
      noiseBurst(ac, tickGain, { t: t0 + tt, dur: 0.05, gain: 0.03, filterType: "bandpass", freq: k % 2 ? 1900 : 2300, q: 4.5, attack: 0.004, hold: 0.005, decay: 0.035 });
      srcs.push(tone(ac, tickGain, { t: t0 + tt, dur: 0.14, type: "sine", freq: 112, gain: 0.02, attack: 0.005, hold: 0.01, decay: 0.1 }));
      k++;
    }
    srcs.push(noiseBurst(ac, bus, { t: t0, dur, gain: 0.012, filterType: "lowpass", freq: 500, q: 0.4, attack: 2, hold: dur - 5, decay: 2 }));
    return makeStopper(srcs);
  });

  /* ————— act III-B: basement, a held breath before the test ————— */
  define("score-basement", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.5, 1.5);
    const bus = sendBus(ac, mix, "basement", 0.38);
    const voices: PadVoice[] = [
      { freq: 36.71, type: "sine", gain: 0.13, drift: 4 },
      { freq: 73.42, type: "triangle", gain: 0.075, drift: 6, pan: -0.15 },
      { freq: 110.0, type: "sine", gain: 0.036, drift: 7, pan: 0.2 },
      { freq: 174.61, type: "sine", gain: 0.02, drift: 8, pan: -0.25 },
      { freq: 277.18, type: "sine", gain: 0.009, drift: 10, pan: 0.3 },
    ];
    const p = pad(ac, bus, voices, t0, 390, { lfoRate: 0.06, lfoDepth: 95, gain: 0.5 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    // slow, heavy pulse
    for (let tt = 1.2; tt < dur - 1.8; tt += 1.65) {
      srcs.push(tone(ac, bus, { t: t0 + tt, dur: 0.5, type: "sine", freq: 52, freqEnd: 40, gain: 0.12, attack: 0.03, hold: 0.03, decay: 0.35 }));
      srcs.push(tone(ac, bus, { t: t0 + tt + 0.17, dur: 0.45, type: "sine", freq: 46, freqEnd: 36, gain: 0.075, attack: 0.03, hold: 0.02, decay: 0.32 }));
    }
    srcs.push(noiseBurst(ac, bus, { t: t0, dur, gain: 0.025, filterType: "lowpass", freq: 240, q: 0.5, attack: 1.5, hold: dur - 4, decay: 1.8 }));
    return makeStopper(srcs);
  });

  /* ————— act IV: orbit, sunset, the long fall ————— */
  define("score-orbit", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 2.8, 2.6);
    const bus = sendBus(ac, mix, "cosmic", 0.58);
    const voices: PadVoice[] = [
      { freq: 73.42, type: "sine", gain: 0.115, drift: 5 },
      { freq: 110.0, type: "triangle", gain: 0.082, drift: 6, pan: -0.22 },
      { freq: 146.83, type: "sine", gain: 0.05, drift: 7, pan: 0.24 },
      { freq: 164.81, type: "triangle", gain: 0.04, drift: 8, pan: -0.26 },
      { freq: 185.0, type: "sine", gain: 0.034, drift: 9, pan: 0.26 },
      { freq: 220.0, type: "sine", gain: 0.046, drift: 8, pan: -0.3 },
      { freq: 329.63, type: "sine", gain: 0.03, drift: 10, pan: 0.32 },
      { freq: 369.99, type: "triangle", gain: 0.022, drift: 11, pan: -0.32 },
      { freq: 440.0, type: "sine", gain: 0.014, drift: 12, pan: 0.16 },
    ];
    const p = pad(ac, bus, voices, t0, 1500, { lfoRate: 0.035, lfoDepth: 520, gain: 0.48 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    // slow glassy exhalations
    srcs.push(tone(ac, bus, { t: t0 + 5, dur: 44, type: "sine", freq: 880, gain: 0.011, attack: 12, hold: 8, decay: 20, pan: 0.35 }));
    srcs.push(tone(ac, bus, { t: t0 + 30, dur: 42, type: "sine", freq: 1174.66, gain: 0.008, attack: 12, hold: 8, decay: 18, pan: -0.35 }));
    srcs.push(tone(ac, bus, { t: t0 + 52, dur: 36, type: "sine", freq: 659.25, gain: 0.012, attack: 10, hold: 8, decay: 15, pan: 0.25 }));
    // sub swells — vast, indifferent
    srcs.push(tone(ac, bus, { t: t0 + 2, dur: 52, type: "sine", freq: 36.71, gain: 0.18, attack: 12, hold: 14, decay: 22 }));
    srcs.push(tone(ac, bus, { t: t0 + 60, dur: 30, type: "sine", freq: 36.71, gain: 0.14, attack: 8, hold: 6, decay: 14 }));
    srcs.push(noiseBurst(ac, bus, { t: t0, dur, gain: 0.018, filterType: "bandpass", freq: 950, q: 0.45, attack: 3, hold: dur - 7, decay: 3 }));
    return makeStopper(srcs);
  });

  /* ————— impact swell: the moment the white vapour blooms ————— */
  define("score-impact-swell", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 0.25, 2.2);
    const bus = sendBus(ac, mix, "cosmic", 0.6);
    const voices: PadVoice[] = [
      { freq: 36.71, type: "sine", gain: 0.22 },
      { freq: 73.42, type: "triangle", gain: 0.1, pan: -0.2 },
      { freq: 110.0, type: "sine", gain: 0.06, pan: 0.2 },
      { freq: 155.56, type: "sine", gain: 0.04, pan: -0.25 },
      { freq: 233.08, type: "triangle", gain: 0.025, pan: 0.25 },
    ];
    const p = pad(ac, bus, voices, t0, 900, { lfoRate: 0.2, lfoDepth: 420, gain: 0.6 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    srcs.push(noiseBurst(ac, bus, { t: t0, dur: dur, gain: 0.085, filterType: "bandpass", freq: 260, freqEnd: 1500, q: 0.6, attack: 0.8, hold: 1.2, decay: 3.4 }));
    srcs.push(tone(ac, bus, { t: t0, dur: 2.2, type: "sine", freq: 58, freqEnd: 30, gain: 0.34, attack: 0.06, hold: 0.3, decay: 1.8 }));
    return makeStopper(srcs);
  });

  /* ————— coda: he can rest ————— */
  define("score-coda", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 2.4, 2.3);
    const bus = sendBus(ac, mix, "cosmic", 0.5);
    const voices: PadVoice[] = [
      { freq: 73.42, type: "sine", gain: 0.12, drift: 5 },
      { freq: 110.0, type: "triangle", gain: 0.085, drift: 6, pan: -0.2 },
      { freq: 146.83, type: "sine", gain: 0.05, drift: 7, pan: 0.22 },
      { freq: 185.0, type: "triangle", gain: 0.05, drift: 8, pan: -0.24 },
      { freq: 220.0, type: "sine", gain: 0.05, drift: 8, pan: 0.25 },
      { freq: 369.99, type: "sine", gain: 0.026, drift: 9, pan: -0.3 },
      { freq: 440.0, type: "sine", gain: 0.018, drift: 10, pan: 0.3 },
    ];
    const p = pad(ac, bus, voices, t0, 1300, { lfoRate: 0.07, lfoDepth: 260, gain: 0.5 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    const motif: Array<[number, number]> = [
      [0.9, 587.33],
      [2.5, 440.0],
      [4.1, 739.99],
      [5.9, 659.25],
      [7.8, 587.33],
      [9.8, 440.0],
    ];
    for (const [tt, f] of motif) {
      if (tt < dur - 2.5) {
        srcs.push(tone(ac, bus, { t: t0 + tt, dur: 3.2, type: "sine", freq: f, gain: 0.036, attack: 0.008, hold: 0.03, decay: 2.6, pan: Math.sin(tt) * 0.2 }));
        tone(ac, bus, { t: t0 + tt, dur: 2.0, type: "sine", freq: f * 2.004, gain: 0.009, attack: 0.005, hold: 0.02, decay: 1.5 });
      }
    }
    return makeStopper(srcs);
  });

  /* ————— credits ————— */
  define("score-credits", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.6, 1.6);
    const bus = sendBus(ac, mix, "hall", 0.42);
    const voices: PadVoice[] = [
      { freq: 87.31, type: "sine", gain: 0.11, drift: 5 },
      { freq: 130.81, type: "triangle", gain: 0.075, drift: 6, pan: -0.2 },
      { freq: 174.61, type: "sine", gain: 0.05, drift: 7, pan: 0.2 },
      { freq: 220.0, type: "sine", gain: 0.045, drift: 8, pan: -0.22 },
      { freq: 329.63, type: "sine", gain: 0.025, drift: 9, pan: 0.24 },
      { freq: 392.0, type: "triangle", gain: 0.018, drift: 10 },
    ];
    const p = pad(ac, bus, voices, t0, 1100, { lfoRate: 0.06, lfoDepth: 220, gain: 0.5 });
    const srcs: AudioScheduledSourceNode[] = [...p.oscs, ...p.lfos];
    const motif = [349.23, 440.0, 523.25, 659.25, 523.25];
    for (let i = 0; i < motif.length; i++) {
      const tt = 0.7 + i * 1.55;
      if (tt < dur - 1.9) {
        bell(ac, bus, t0 + tt, motif[i], 0.04, 1.8);
        srcs.push(tone(ac, bus, { t: t0 + tt, dur: 2.6, type: "sine", freq: motif[i], gain: 0.022, attack: 0.006, hold: 0.02, decay: 2.0 }));
      }
    }
    return makeStopper(srcs);
  });

  /* ————————————————————— ambiences ————————————————————— */

  define("amb-hutong", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.1, 1.1);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 310, 0.7, 0.075, 0.19, 0.032),
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 760, 0.6, 0.03, 0.13, 0.014),
      ...windLayer(ac, mix, t0, dur, "brown", "lowpass", 130, 0.5, 0.055, 0.11, 0.02),
    ];
    // distant city drone
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 61, gain: 0.02, attack: 1.2, hold: dur - 2.4, decay: 1 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 91.5, gain: 0.01, attack: 1.2, hold: dur - 2.4, decay: 1 }));
    // far wind chime from a courtyard eaves
    bell(ac, mix, t0 + 2.3, 1318.5, 0.028, 1.6);
    bell(ac, mix, t0 + 5.7, 1568.0, 0.022, 1.8);
    return makeStopper(srcs);
  });

  define("amb-collector", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.3, 1.1);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "brown", "lowpass", 165, 0.6, 0.05, 0.09, 0.015),
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 2800, 0.7, 0.0045, 0.07, 0.002),
    ];
    // refrigeration hum of the lit cabinets
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 50, gain: 0.014, attack: 1.5, hold: dur - 3, decay: 1 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 100, gain: 0.006, attack: 1.5, hold: dur - 3, decay: 1 }));
    // an old wall clock
    let k = 0;
    for (let tt = 0.8; tt < dur - 0.9; tt += 1.0) {
      noiseBurst(ac, mix, { t: t0 + tt, dur: 0.045, gain: 0.036, filterType: "bandpass", freq: k % 2 ? 1750 : 2250, q: 6, attack: 0.003, hold: 0.004, decay: 0.03 });
      srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.09, type: "sine", freq: k % 2 ? 580 : 720, gain: 0.012, attack: 0.003, hold: 0.005, decay: 0.06 }));
      k++;
    }
    // old timber settling
    for (const tt of [5.4, 16.2, 28.7, 39.4, 52.1, 63.8, 74.6, 80.1]) {
      if (tt < dur - 2) {
        srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.55, type: "sawtooth", freq: 92, freqEnd: 68, gain: 0.012, attack: 0.12, hold: 0.04, decay: 0.35, filter: { type: "bandpass", freq: 360, q: 5 } }));
      }
    }
    return makeStopper(srcs);
  });

  define("amb-briefing", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 0.7, 0.7);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "white", "lowpass", 420, 0.5, 0.03, 0.14, 0.01),
      ...windLayer(ac, mix, t0, dur, "brown", "lowpass", 140, 0.5, 0.045, 0.09, 0.012),
    ];
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 60, gain: 0.013, attack: 0.9, hold: dur - 2, decay: 0.8 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 220, gain: 0.007, attack: 1.0, hold: dur - 2.2, decay: 0.8 }));
    const rng = seeded(4411);
    for (let tt = 1.1; tt < dur - 1.4; tt += 1.8 + rng() * 1.4) {
      srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.09, type: "sine", freq: rng() < 0.5 ? 1760 : 2200, gain: 0.012, attack: 0.006, hold: 0.02, decay: 0.05 }));
    }
    return makeStopper(srcs);
  });

  define("amb-hall", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 0.8, 0.9);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 620, 0.55, 0.03, 0.17, 0.01),
      ...windLayer(ac, mix, t0, dur, "white", "highpass", 3200, 0.5, 0.007, 0.12, 0.003),
    ];
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 55, gain: 0.024, attack: 0.8, hold: dur - 1.8, decay: 0.8 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 110, gain: 0.01, attack: 0.8, hold: dur - 1.8, decay: 0.8 }));
    return makeStopper(srcs);
  });

  define("amb-workshop", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.2, 1.2);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "brown", "lowpass", 190, 0.5, 0.06, 0.08, 0.014),
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 900, 0.7, 0.012, 0.16, 0.005),
    ];
    // ballast hum
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 50, gain: 0.018, attack: 1.0, hold: dur - 2.2, decay: 1 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sawtooth", freq: 100, gain: 0.006, attack: 1.0, hold: dur - 2.2, decay: 1, filter: { type: "bandpass", freq: 2500, q: 4 } }));
    // lone fluorescent tube buzz
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sawtooth", freq: 120, gain: 0.0038, attack: 0.8, hold: dur - 2, decay: 0.9, filter: { type: "highpass", freq: 1800 } }));
    for (const tt of [7.2, 19.4]) {
      if (tt < dur - 2) srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.6, type: "sawtooth", freq: 84, freqEnd: 59, gain: 0.012, attack: 0.15, hold: 0.04, decay: 0.36, filter: { type: "bandpass", freq: 330, q: 5 } }));
    }
    return makeStopper(srcs);
  });

  define("amb-basement", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.1, 1.1);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "brown", "lowpass", 140, 0.6, 0.075, 0.07, 0.018),
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 1600, 0.6, 0.006, 0.11, 0.003),
    ];
    // bulb hum
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 50, gain: 0.016, attack: 1.0, hold: dur - 2.2, decay: 1 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 100, gain: 0.008, attack: 1.0, hold: dur - 2.2, decay: 1 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sawtooth", freq: 100, gain: 0.0045, attack: 1.0, hold: dur - 2.2, decay: 1, filter: { type: "bandpass", freq: 2700, q: 4 } }));
    // slow water drips
    for (const tt of [4.6, 13.1, 21.8, 31.2, 38.7, 47.5]) {
      if (tt < dur - 1.5) {
        srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.16, type: "sine", freq: 1900, freqEnd: 850, gain: 0.045, attack: 0.004, hold: 0.01, decay: 0.12 }));
        noiseBurst(ac, mix, { t: t0 + tt + 0.16, dur: 0.06, gain: 0.018, filterType: "bandpass", freq: 1300, q: 3 });
      }
    }
    for (const tt of [9.2, 27.8, 44.1]) {
      if (tt < dur - 2) srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.65, type: "sawtooth", freq: 88, freqEnd: 62, gain: 0.013, attack: 0.16, hold: 0.04, decay: 0.4, filter: { type: "bandpass", freq: 320, q: 5 } }));
    }
    return makeStopper(srcs);
  });

  /* ————— inside the suit: life support hum & breathing (diegetic, suit-conducted) ————— */
  define("amb-suit-hum", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.6, 2.0);
    const srcs: AudioScheduledSourceNode[] = [
      ...windLayer(ac, mix, t0, dur, "white", "bandpass", 700, 0.8, 0.02, 0.21, 0.007),
      ...windLayer(ac, mix, t0, dur, "brown", "lowpass", 160, 0.6, 0.04, 0.12, 0.01),
    ];
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 45, gain: 0.028, attack: 1.4, hold: dur - 3.6, decay: 2 }));
    srcs.push(tone(ac, mix, { t: t0, dur, type: "sine", freq: 90, gain: 0.011, attack: 1.4, hold: dur - 3.6, decay: 2 }));
    // circulation pump ticks
    for (let tt = 2.2; tt < dur - 2.5; tt += 2.35) {
      noiseBurst(ac, mix, { t: t0 + tt, dur: 0.08, gain: 0.018, filterType: "bandpass", freq: 1400, q: 5, attack: 0.004, hold: 0.008, decay: 0.06 });
      srcs.push(tone(ac, mix, { t: t0 + tt, dur: 0.12, type: "sine", freq: 340, gain: 0.008, attack: 0.004, hold: 0.01, decay: 0.09 }));
    }
    return makeStopper(srcs);
  });

  const scheduleBreath = (ac: AC, dest: AudioNode, t0: number, dur: number, period: number, strength: number, fadeOut = false): AudioScheduledSourceNode[] => {
    const srcs: AudioScheduledSourceNode[] = [];
    const rng = seeded(7719);
    let tt = 0.45;
    while (tt < dur - 2.2) {
      const inhale = noiseBurst(ac, dest, {
        t: t0 + tt,
        dur: 1.25,
        gain: 0.058 * strength,
        filterType: "bandpass",
        freq: 920 + rng() * 90,
        q: 0.85,
        attack: 0.68,
        hold: 0.1,
        decay: 0.38,
        offset: rng() * 1.2,
      });
      srcs.push(inhale);
      const exhale = noiseBurst(ac, dest, {
        t: t0 + tt + period * 0.44,
        dur: 1.55,
        gain: 0.044 * strength,
        filterType: "bandpass",
        freq: 460 + rng() * 70,
        q: 0.7,
        attack: 0.3,
        hold: 0.45,
        decay: 0.72,
        offset: rng() * 1.5,
      });
      srcs.push(exhale);
      tt += period + (rng() - 0.5) * 0.22;
    }
    // continuous quiet airflow inside the helmet
    srcs.push(noiseBurst(ac, dest, { t: t0, dur, gain: 0.008 * strength, filterType: "bandpass", freq: 1500, q: 0.6, attack: 0.8, hold: dur - 2.4, decay: 1.2 }));
    return srcs;
  };

  define("amb-suit-breath", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = ac.createGain();
    mix.gain.value = 1;
    mix.connect(output);
    const srcs = scheduleBreath(ac, mix, t0, dur, 4.35, 1.0);
    return makeStopper(srcs);
  });

  define("amb-suit-calm", ({ audioContext: ac, output, cue }) => {
    const dur = durOf(cue);
    const t0 = ac.currentTime + 0.03;
    const mix = cueFade(ac, output, t0, dur, 1.5, 2.2);
    const srcs = scheduleBreath(ac, mix, t0, dur, 5.6, 0.72);
    return makeStopper(srcs);
  });
}
