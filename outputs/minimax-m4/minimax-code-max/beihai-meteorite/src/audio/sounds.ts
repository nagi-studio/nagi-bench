import type { SoundFactory, SoundFactoryContext, SoundHandle, WebAudioCueBus } from "@agentbench/cinematic-player";
import type { Ctx } from "../stage/context";
import { Kit, TAU, chirp, seeded, type Points } from "./kit";

/**
 * Every sound in the film, synthesised with the Web Audio API at the moment its cue
 * starts. There are no audio files anywhere: noise, room responses, metal, glass,
 * breath and music are all built from oscillators, buffers and filters.
 *
 * Each factory is written in *cue time* and can pick up part-way through, so pausing
 * or seeking into a sound resumes it where the playhead is.
 */

const num = (v: unknown, fallback: number): number => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
const str = (v: unknown, fallback: string): string => (typeof v === "string" ? v : fallback);

/** A hinge: an irregular pulse train through two narrow resonances. */
function creak(k: Kit, dest: AudioNode, tau: number, dur: number, peak: number): void {
  const g = k.gain(0);
  const saw = k.osc("sawtooth", 40);
  // the pitch wanders and sinks as the leaf slows down
  k.line(saw.frequency, [[tau, 52 + k.rnd() * 14], [tau + dur * 0.5, 34 + k.rnd() * 10], [tau + dur, 22]], true);
  k.mod(k.loop(1.3, (u) => 0.75 + 0.5 * Math.sin(TAU * u * 7 + Math.sin(TAU * u * 3) * 2), k.rnd()), saw.frequency, 9);
  const sum = k.gain(1);
  saw.connect(k.filter("bandpass", 1150, 7)).connect(sum);
  saw.connect(k.filter("bandpass", 2600, 9)).connect(sum);
  sum.connect(g).connect(dest);
  k.run(saw, tau, tau + dur + 0.05);
  k.line(g.gain, [[tau, 0], [tau + dur * 0.2, peak], [tau + dur * 0.75, peak * 0.7], [tau + dur, 0]]);
}

/** One cricket: a pure tone cut into quick triple pulses. */
function cricket(k: Kit, dest: AudioNode, f: number, period: number, pan: number, level: number): void {
  const o = k.osc("sine", f);
  const g = k.gain(0);
  k.wire(o, g, k.pan(pan), dest);
  k.run(o, 0, k.len);
  k.mod(
    k.loop(
      period,
      (u) => {
        const t = u * period;
        const pulse = t % 0.0332;
        return t < 0.1 && pulse < 0.0166 ? Math.sin((Math.PI * pulse) / 0.0166) : 0;
      },
      k.rnd(),
    ),
    g.gain,
    level,
  );
}

// ---------------------------------------------------------------------------
// Feet and doors
// ---------------------------------------------------------------------------

const step: SoundFactory = (c) => {
  const k = new Kit(c);
  const surface = str(k.payload.surface, "stone");
  const v = 0.92 + k.rnd() * 0.16;
  if (surface === "wood") {
    const dest = k.mix("room", 0.22);
    k.burst(dest, 0, { colour: "pink", f: 420 * v, q: 1.2, decay: 0.028, peak: 1 });
    k.tone(dest, 0, { f: 150 * v, f1: 105, decay: 0.045, peak: 0.6 });
    k.burst(dest, 0.07, { colour: "pink", f: 700 * v, q: 1, decay: 0.02, peak: 0.3 });
  } else if (surface === "concrete") {
    const dest = k.mix("cellar", 0.3);
    k.burst(dest, 0, { f: 1100 * v, q: 0.8, decay: 0.012, peak: 0.9 });
    k.tone(dest, 0, { f: 88 * v, f1: 62, decay: 0.022, peak: 0.45 });
    k.burst(dest, 0.06, { f: 3000 * v, q: 0.9, decay: 0.02, peak: 0.12 });
  } else {
    const dest = k.mix("alley", 0.25);
    k.burst(dest, 0, { colour: "pink", f: 760 * v, q: 0.9, decay: 0.018, peak: 1 });
    k.tone(dest, 0, { f: 96 * v, f1: 70, decay: 0.03, peak: 0.5 });
    k.burst(dest, 0.08, { type: "highpass", f: 2600, q: 0.7, attack: 0.008, decay: 0.025, peak: 0.14 });
  }
  return k.handle();
};

const door: SoundFactory = (c) => {
  const k = new Kit(c);
  if (str(k.payload.kind, "wood") === "steel") {
    const dest = k.mix("cellar", 0.6);
    if (k.payload.open === true) {
      k.burst(dest, 0, { f: 1700, q: 1.5, decay: 0.006, peak: 0.6 });
      k.tone(dest, 0, { f: 170, decay: 0.03, peak: 0.4 });
      creak(k, dest, 0.08, Math.max(0.2, Math.min(0.75, k.len - 0.3)), 0.35);
    } else {
      k.tone(dest, 0, { f: 110, f1: 60, decay: 0.09, peak: 0.9 });
      k.burst(dest, 0, { f: 2400, q: 0.9, decay: 0.03, peak: 0.5 });
      k.partials(dest, 0, [[310, 0.5, 0.5], [742, 0.4, 0.4], [1180, 0.3, 0.3], [1890, 0.2, 0.2], [2630, 0.12, 0.15]]);
      k.burst(dest, 0.03, { f: 3400, q: 2, decay: 0.006, peak: 0.3 });
    }
  } else {
    // the courtyard gate: two heavy leaves meeting
    const dest = k.mix("alley", 0.4);
    k.tone(dest, 0, { f: 75, f1: 48, decay: 0.12, peak: 1 });
    k.burst(dest, 0, { colour: "pink", type: "lowpass", f: 500, q: 0.7, decay: 0.06, peak: 0.7 });
    k.burst(dest, 0.03, { f: 1800, q: 2, decay: 0.008, peak: 0.3 });
  }
  return k.handle();
};

const creakSound: SoundFactory = (c) => {
  const k = new Kit(c);
  const dur = num(k.payload.dur, 1.8);
  creak(k, k.mix("alley", 0.3), 0, dur, 1);
  return k.handle();
};

// ---------------------------------------------------------------------------
// Hands at work
// ---------------------------------------------------------------------------

/** A bullet's copper tip comes off. */
const tick: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.9 + k.rnd() * 0.2;
  const dest = k.mix("cellar", 0.12);
  k.burst(dest, 0, { f: 3800 * v, q: 2.5, decay: 0.0035, peak: 1 });
  k.tone(dest, 0, { f: 2900 * v, decay: 0.008, peak: 0.35 });
  k.tone(dest, 0, { f: 420, decay: 0.005, peak: 0.3 });
  return k.handle();
};

/** A dab of glue. */
const dab: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.9 + k.rnd() * 0.2;
  const dest = k.mix("cellar", 0.1);
  k.tone(dest, 0, { f: 520 * v, f1: 380, decay: 0.012, peak: 0.6 });
  k.burst(dest, 0, { colour: "pink", f: 1800, q: 1, decay: 0.01, peak: 0.5 });
  k.burst(dest, 0.005, { type: "highpass", f: 3200, q: 0.7, attack: 0.004, decay: 0.012, peak: 0.1 });
  return k.handle();
};

/** A round pressed into the magazine. */
const press: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.92 + k.rnd() * 0.16;
  const dest = k.mix("cellar", 0.12);
  k.burst(dest, 0, { f: 2400 * v, q: 2, decay: 0.004, peak: 1 });
  k.tone(dest, 0, { f: 260 * v, f1: 200, decay: 0.014, peak: 0.6 });
  k.tone(dest, 0.004, { f: 4100 * v, decay: 0.02, peak: 0.15 });
  return k.handle();
};

/** The magazine goes into the grip. */
const mag: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 0.15);
  k.burst(dest, 0, { f: 1900, q: 1.2, decay: 0.006, peak: 1 });
  k.tone(dest, 0, { f: 190, f1: 140, decay: 0.025, peak: 0.8 });
  k.partials(dest, 0, [[1700, 0.2, 0.05], [2600, 0.12, 0.035]]);
  return k.handle();
};

/** The slide: back, then home. */
const rack: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 0.15);
  for (const [tau, p] of [[0.02, 0.7], [0.2, 1]] as const) {
    k.burst(dest, tau, { f: 2100, q: 1.5, decay: 0.005, peak: p });
    k.tone(dest, tau, { f: 230, f1: 170, decay: 0.02, peak: 0.6 * p });
    k.partials(dest, tau, [[1500, 0.18 * p, 0.04], [2900, 0.1 * p, 0.03]]);
    k.burst(dest, tau + 0.01, { type: "highpass", f: 3500, q: 0.7, decay: 0.02, peak: 0.15 * p });
  }
  return k.handle();
};

/** A metal part or a tool set down. */
const clank: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.9 + k.rnd() * 0.25;
  const dest = k.mix(str(k.payload.room, "shop") === "cellar" ? "cellar" : "shop", 0.2);
  k.burst(dest, 0, { f: 2500, q: 1, decay: 0.003, peak: 0.8 });
  k.tone(dest, 0, { f: 160, decay: 0.03, peak: 0.5 });
  k.partials(dest, 0, [[523 * v, 0.5, 0.18], [1370 * v, 0.4, 0.12], [2210 * v, 0.3, 0.09], [3350 * v, 0.2, 0.06], [4890 * v, 0.12, 0.04]]);
  return k.handle();
};

/** A small bright ring: a cylinder dropped into the tray. */
const ping: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.9 + k.rnd() * 0.2;
  const dest = k.mix("shop", 0.15);
  k.burst(dest, 0, { f: 4200, q: 1.5, decay: 0.002, peak: 0.5 });
  k.partials(dest, 0, [[3100 * v, 1, 0.1], [5200 * v, 0.5, 0.06], [7400 * v, 0.25, 0.04]]);
  return k.handle();
};

/** Something light set down on wood. */
const tap: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 0.12);
  k.tone(dest, 0, { f: 300, f1: 240, decay: 0.015, peak: 0.7 });
  k.burst(dest, 0, { colour: "pink", f: 1500, q: 1, decay: 0.01, peak: 0.6 });
  return k.handle();
};

/** Porcelain on a tray. */
const clink: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.96 + k.rnd() * 0.08;
  const dest = k.mix("room", 0.2);
  k.partials(dest, 0, [[2637 * v, 1, 0.09], [4186 * v, 0.6, 0.06], [6272 * v, 0.35, 0.04], [7902 * v, 0.2, 0.03]]);
  k.tone(dest, 0, { f: 180, decay: 0.015, peak: 0.4 });
  return k.handle();
};

/** An iron meteorite on the table: dense, and it rings a little. */
const stone: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.9 + k.rnd() * 0.2;
  const dest = k.mix("room", 0.15);
  k.burst(dest, 0, { colour: "pink", f: 900 * v, q: 1, decay: 0.012, peak: 1 });
  k.tone(dest, 0, { f: 210 * v, f1: 150, decay: 0.03, peak: 0.8 });
  k.partials(dest, 0, [[3100 * v, 0.15, 0.04], [4700 * v, 0.1, 0.03]]);
  return k.handle();
};

/** The lid of the tin. */
const tin: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 0.15);
  const hit = (tau: number, p: number): void => {
    k.burst(dest, tau, { f: 3000, q: 1, decay: 0.004, peak: 0.7 * p });
    k.tone(dest, tau, { f: 240, decay: 0.02, peak: 0.5 * p });
    k.partials(dest, tau, [[1250, 0.5 * p, 0.09], [2100, 0.45 * p, 0.07], [3400, 0.3 * p, 0.06], [5200, 0.2 * p, 0.05]]);
  };
  hit(0, 1);
  hit(0.13, 0.3);
  return k.handle();
};

/** Fragments crumbling in a palm. */
const grit: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 0.08);
  for (let i = 0; i < 11; i++) {
    k.burst(dest, 0.05 + k.rnd() * 0.95, { f: 4500 + k.rnd() * 3000, q: 3, decay: 0.002, peak: 0.3 + k.rnd() * 0.7 });
  }
  return k.handle();
};

/** A knife through raw beef. */
const cut: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 0.1);
  k.burst(dest, 0, { f: 2400, q: 0.8, attack: 0.06, decay: 0.09, peak: 0.7 });
  k.burst(dest, 0.02, { colour: "pink", type: "lowpass", f: 500, q: 0.7, attack: 0.08, decay: 0.1, peak: 0.6 });
  k.burst(dest, 0, { type: "highpass", f: 5000, q: 0.7, attack: 0.05, decay: 0.07, peak: 0.15 });
  return k.handle();
};

/** A brush over the lathe bed. */
const brush: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("shop", 0.12);
  k.burst(dest, 0, { f: 4200, q: 0.7, attack: 0.07, decay: 0.09, peak: 1 });
  k.burst(dest, 0.01, { colour: "pink", f: 1200, q: 0.8, attack: 0.07, decay: 0.08, peak: 0.4 });
  return k.handle();
};

/** Cloth, a sleeve, a pouch. */
const cloth: SoundFactory = (c) => {
  const k = new Kit(c);
  const dur = num(k.payload.dur, 0.6);
  const out = k.gain(0);
  const src = k.noise("pink");
  k.wire(src, k.filter("bandpass", 1400, 0.5), out, k.bus);
  k.run(src, 0, dur + 0.1, k.rnd() * 3);
  // two or three soft folds
  const folds = 2 + Math.floor(k.rnd() * 2);
  const pts: Array<[number, number]> = [[0, 0]];
  for (let i = 0; i < folds; i++) {
    const t = ((i + 0.5) / folds) * dur;
    pts.push([t - 0.07, 0.1], [t, 0.5 + k.rnd() * 0.5], [t + 0.09, 0.12]);
  }
  pts.push([dur, 0]);
  k.line(out.gain, pts);
  return k.handle();
};

/** The safe: four numbers on the dial, the handle, the door. */
const safe: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("room", 0.2);
  for (const tau of [0, 0.17, 0.35, 0.52, 0.7]) k.burst(dest, tau, { f: 2600, q: 3, decay: 0.004, peak: 0.4 });
  k.tone(dest, 0.82, { f: 140, f1: 90, decay: 0.05, peak: 0.9 });
  k.burst(dest, 0.82, { colour: "pink", type: "lowpass", f: 600, q: 0.7, decay: 0.04, peak: 0.6 });
  creak(k, dest, 0.9, 1.1, 0.22);
  return k.handle();
};

/** A contactor: the machine, or the lights. */
const relay: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("shop", 0.2);
  k.burst(dest, 0, { f: 3200, q: 1.5, decay: 0.003, peak: 1 });
  k.tone(dest, 0, { f: 120, decay: 0.03, peak: 0.6 });
  k.burst(dest, 0.004, { colour: "pink", type: "lowpass", f: 400, q: 0.7, decay: 0.02, peak: 0.4 });
  return k.handle();
};

/** Tea into a cup. */
const pour: SoundFactory = (c) => {
  const k = new Kit(c);
  const dur = num(k.payload.dur, 2.0);
  const out = k.gain(0);
  out.connect(k.mix("room", 0.15));
  // the stream; its resonance rises as the cup fills
  const stream = k.noise("white");
  const f = k.filter("bandpass", 520, 2.5);
  k.line(f.frequency, [[0, 520], [dur, 1500]], true);
  k.wire(stream, f, k.gain(0.9), out);
  k.run(stream, 0, dur + 0.1, k.rnd() * 3);
  const spray = k.noise("white");
  k.wire(spray, k.filter("highpass", 4000, 0.7), k.gain(0.1), out);
  k.run(spray, 0, dur + 0.1, k.rnd() * 3);
  for (let i = 0; i < 16; i++) {
    const fr = 700 + k.rnd() * 1500;
    k.tone(out, 0.1 + k.rnd() * (dur - 0.25), { f: fr, f1: fr * 1.5, glide: 0.02, attack: 0.003, decay: 0.012, peak: 0.25 + k.rnd() * 0.2 });
  }
  k.line(out.gain, [[0, 0], [0.15, 1], [dur - 0.25, 1], [dur, 0]]);
  return k.handle();
};

/** The phone: two notes, no voice. */
const chime: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("room", 0.15);
  for (const [tau, f] of [[0, 1318.5], [0.14, 1975.5]] as const) {
    k.tone(dest, tau, { f, attack: 0.004, decay: 0.22, peak: 0.8 });
    k.tone(dest, tau, { f: f * 2, attack: 0.004, decay: 0.1, peak: 0.15 });
  }
  return k.handle();
};

// ---------------------------------------------------------------------------
// Machines and rooms
// ---------------------------------------------------------------------------

/** The lathe: a motor, a spindle whine, and stone against a carbide edge. */
const spindle: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  // the motor stops `motor` seconds in; what is left of the cue is the shop's reverb dying away
  const motor = Math.min(num(k.payload.motor, k.len), k.len);
  k.line(out.gain, [[0, 0], [1.4, 1], [motor - 0.3, 1], [motor, 0]]);
  out.connect(k.mix("shop", 0.12));
  const voice = (type: OscillatorType, f: number, level: number, lowpass?: number): void => {
    const o = k.osc(type, f);
    k.line(o.frequency, [[0, f * 0.35], [1.5, f]], true);
    if (lowpass) k.wire(o, k.filter("lowpass", lowpass, 0.7), k.gain(level), out);
    else k.wire(o, k.gain(level), out);
    k.run(o, 0, k.len);
  };
  voice("sawtooth", 97, 0.4, 420);
  voice("sine", 194, 0.2);
  voice("sine", 1240, 0.1);
  voice("triangle", 2480, 0.035);
  // the cut only begins once the spindle is up to speed
  const feed = k.gain(0);
  k.line(feed.gain, [[0, 0], [1.2, 0], [1.9, 1]]);
  feed.connect(out);
  const chips = k.noise("white");
  const chatter = k.gain(0.45);
  k.wire(chips, k.filter("bandpass", 3200, 0.9), chatter, feed);
  k.run(chips, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(0.045, (u) => 0.5 + 0.5 * Math.sin(TAU * u)), chatter.gain, 0.3);
  const grind = k.noise("pink");
  k.wire(grind, k.filter("bandpass", 1400, 0.6), k.gain(0.35), feed);
  k.run(grind, 0, k.len, k.rnd() * 3);
  return k.handle();
};

/** The same machine losing its speed. Starts exactly where `spindle` ends. */
const spinDown: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  out.connect(k.mix("shop", 0.12));
  k.line(out.gain, [[0, 0], [0.25, 1], [1.6, 0.25], [k.len, 0]]);
  const voice = (type: OscillatorType, f: number, level: number, lowpass?: number): void => {
    const o = k.osc(type, f);
    k.line(o.frequency, [[0, f], [1.9, f * 0.1]], true);
    if (lowpass) k.wire(o, k.filter("lowpass", lowpass, 0.7), k.gain(level), out);
    else k.wire(o, k.gain(level), out);
    k.run(o, 0, k.len);
  };
  voice("sawtooth", 97, 0.4, 420);
  voice("sine", 194, 0.2);
  voice("sine", 1240, 0.1);
  voice("triangle", 2480, 0.035);
  const chips = k.noise("white");
  const chatter = k.gain(0.45);
  k.wire(chips, k.filter("bandpass", 3200, 0.9), chatter, out);
  k.run(chips, 0, 0.9, k.rnd() * 3);
  k.line(chatter.gain, [[0, 0.45], [0.6, 0]]);
  const grind = k.noise("pink");
  const g = k.gain(0.35);
  k.wire(grind, k.filter("bandpass", 1400, 0.6), g, out);
  k.run(grind, 0, 0.9, k.rnd() * 3);
  k.line(g.gain, [[0, 0.35], [0.6, 0]]);
  return k.handle();
};

/** The air of each place, with whatever lives in it. */
const roomTone: SoundFactory = (c) => {
  const k = new Kit(c);
  const kind = str(k.payload.kind, "alley");
  const out = k.gain(0);
  k.fade(out.gain, 0.8, 1.2);
  out.connect(k.bus);
  const bed = (colour: "brown" | "pink" | "white", type: BiquadFilterType, f: number, q: number, level: number, sway?: [number, number]): void => {
    const src = k.noise(colour);
    const g = k.gain(level);
    k.wire(src, k.filter(type, f, q), g, out);
    k.run(src, 0, k.len, k.rnd() * 3);
    if (sway) k.mod(k.loop(sway[0], (u) => 0.5 + 0.5 * Math.sin(TAU * u), k.rnd()), g.gain, level * sway[1]);
  };
  const hum = (f: number, level: number): void => {
    const o = k.osc("sine", f);
    k.wire(o, k.gain(level), out);
    k.run(o, 0, k.len);
  };
  const clock = (f: number, phase: number, decay: number, level: number): void => {
    const src = k.noise("white");
    const g = k.gain(0);
    k.wire(src, k.filter("bandpass", f, 6), g, out);
    k.run(src, 0, k.len, k.rnd() * 3);
    k.mod(k.loop(2, (u) => (u < 0.08 ? Math.exp((-u * 2) / decay) : 0), phase), g.gain, level);
  };
  if (kind === "alley") {
    bed("brown", "lowpass", 180, 0.7, 1.0); // the city, far off
    bed("pink", "bandpass", 500, 0.5, 0.35, [7.3, 0.6]); // a breeze over the roofs
    bed("white", "highpass", 3000, 0.7, 0.03, [5.1, 0.8]); // leaves
    if (k.payload.night === true) {
      cricket(k, out, 4300, 0.42, -0.5, 0.05);
      cricket(k, out, 3850, 0.61, 0.6, 0.04);
      cricket(k, out, 4750, 0.53, 0.1, 0.025);
    }
  } else if (kind === "room") {
    bed("brown", "lowpass", 140, 0.7, 0.9);
    bed("pink", "bandpass", 380, 0.5, 0.1);
    clock(2600, 0, 0.007, 0.5); // the wall clock, in the next room
    clock(1700, 0.5, 0.009, 0.5);
  } else if (kind === "shop") {
    bed("brown", "lowpass", 160, 0.7, 0.9);
    bed("pink", "bandpass", 320, 0.4, 0.25); // ventilation
    hum(100, 0.1);
    hum(200, 0.04);
  } else {
    bed("brown", "lowpass", 120, 0.7, 1.0);
    bed("pink", "bandpass", 300, 0.5, 0.12);
    hum(50, 0.08);
    hum(100, 0.03);
    // water somewhere in the dark; the last drops fall early enough to ring out
    const drips = k.loopBuffer(
      11.3,
      (data, sr) => {
        const rnd = seeded(77123);
        for (let i = 0; i < 5; i++) {
          const f = 1300 + rnd() * 900;
          chirp(data, sr, 0.6 + i * 2.1 + rnd() * 1.2, f, f * 1.5, 0.022, 0.5 + rnd() * 0.5);
        }
      },
      k.rnd(),
    );
    const dripGain = k.gain(0.5);
    k.line(dripGain.gain, [[0, 0.5], [k.len - 1.7, 0.5], [k.len - 1.5, 0]]);
    k.wire(drips, dripGain, k.mix("cellar", 0.5));
  }
  return k.handle();
};

/** A radio in a window across the yard: ident, time signal, and the rhythm of a newsreader. No voice is synthesised. */
const radio: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  k.fade(out.gain, 0.25, 0.6);
  const speaker = k.filter("bandpass", 1500, 0.55);
  k.wire(speaker, out, k.mix("alley", 0.5));
  const hiss = k.noise("white");
  k.wire(hiss, k.filter("bandpass", 2500, 0.5), k.gain(0.1), speaker);
  k.run(hiss, 0, k.len, k.rnd() * 3);
  // the announcer's cadence, carried by noise in syllable-sized bursts
  const cells = 800;
  const pattern = new Float32Array(cells + 1);
  const rnd = seeded(4242);
  for (let i = 0; i < cells; ) {
    const words = 3 + Math.floor(rnd() * 5);
    for (let w = 0; w < words && i < cells; w++) {
      const syllables = 1 + Math.floor(rnd() * 3);
      for (let s = 0; s < syllables && i < cells; s++) {
        const len = 9 + Math.floor(rnd() * 14);
        const amp = 0.35 + rnd() * 0.65;
        for (let j = 0; j < len && i < cells; j++, i++) pattern[i] = amp * Math.sin((Math.PI * (j + 0.5)) / len);
        i += 2 + Math.floor(rnd() * 5);
      }
      i += 5 + Math.floor(rnd() * 8);
    }
    i += 25 + Math.floor(rnd() * 35);
  }
  pattern[cells] = pattern[0]!;
  const cadence = k.loop(
    8,
    (u) => {
      const x = u * cells;
      const i = Math.floor(x);
      return pattern[i]! + (pattern[i + 1]! - pattern[i]!) * (x - i);
    },
    0,
  );
  const talk = k.gain(0);
  k.line(talk.gain, [[0, 0], [3.1, 0], [3.4, 1]]);
  talk.connect(speaker);
  const low = k.noise("pink");
  const lowGain = k.gain(0);
  k.wire(low, k.filter("bandpass", 1100, 1.2), lowGain, talk);
  k.run(low, 0, k.len, k.rnd() * 3);
  k.mod(cadence, lowGain.gain, 1.0);
  const high = k.noise("pink");
  const highGain = k.gain(0);
  k.wire(high, k.filter("bandpass", 2300, 2), highGain, talk);
  k.run(high, 0, k.len, k.rnd() * 3);
  k.mod(cadence, highGain.gain, 0.4);
  // the station ident, then the time signal
  [392, 523.25, 659.25, 783.99].forEach((f, i) => {
    k.tone(speaker, 0.2 + i * 0.36, { f, attack: 0.006, decay: 0.3, peak: 0.5 });
    k.tone(speaker, 0.2 + i * 0.36, { f: f * 3, attack: 0.004, decay: 0.1, peak: 0.1 });
  });
  for (let i = 0; i < 3; i++) k.tone(speaker, 2.1 + i * 0.45, { f: 1000, attack: 0.003, hold: 0.07, decay: 0.01, peak: 0.35 });
  return k.handle();
};

/** The old woman's palm-leaf fan: one soft stroke every time the animation turns. */
const fan: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  k.fade(out.gain, 0.3, 0.5);
  out.connect(k.bus);
  const period = Math.PI / 5.2;
  const phase = num(k.payload.phase, 0);
  const air = k.noise("pink");
  const airGain = k.gain(0);
  k.wire(air, k.filter("bandpass", 600, 0.7), airGain, out);
  k.run(air, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(period, (u) => Math.sin(Math.PI * u) ** 2, phase), airGain.gain, 0.8);
  const leaf = k.noise("white");
  const leafGain = k.gain(0);
  k.wire(leaf, k.filter("highpass", 2500, 0.7), leafGain, out);
  k.run(leaf, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(period, (u) => Math.sin(Math.PI * u) ** 4, phase), leafGain.gain, 0.12);
  return k.handle();
};

/** A watering can: water on soil and leaves, bright and never quite even. */
const sprinkle: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  k.fade(out.gain, 0.4, 0.6);
  out.connect(k.bus);
  const cells = 300;
  const pattern = new Float32Array(cells + 1);
  const rnd = seeded(99);
  let v = 0.5;
  for (let i = 0; i < cells; i++) {
    v = Math.min(1, Math.max(0.25, v + (rnd() - 0.5) * 0.5));
    pattern[i] = v;
  }
  pattern[cells] = pattern[0]!;
  const src = k.noise("white");
  const g = k.gain(0.5);
  k.wire(src, k.filter("bandpass", 6000, 0.6), g, out);
  k.run(src, 0, k.len, k.rnd() * 3);
  k.mod(
    k.loop(
      3.1,
      (u) => {
        const x = u * cells;
        const i = Math.floor(x);
        return pattern[i]! + (pattern[i + 1]! - pattern[i]!) * (x - i);
      },
      k.rnd(),
    ),
    g.gain,
    0.5,
  );
  const drops = k.loopBuffer(
    4.7,
    (data, sr) => {
      const r = seeded(31337);
      for (let i = 0; i < 26; i++) {
        const f = 1800 + r() * 3200;
        chirp(data, sr, r() * 4.5, f, f * 0.7, 0.004, 0.3 + r() * 0.7);
      }
    },
    k.rnd(),
  );
  k.wire(drops, k.gain(0.5), out);
  return k.handle();
};

/** A bicycle bell, somewhere down the lane. */
const bell: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("alley", 0.35);
  for (const [tau, p] of [[0, 1], [0.21, 0.8]] as const) {
    k.partials(dest, tau, [[2093, 0.6 * p, 0.35], [3136, 0.5 * p, 0.25], [4230, 0.3 * p, 0.15], [5274, 0.2 * p, 0.1]]);
    k.burst(dest, tau, { f: 4000, q: 1, decay: 0.003, peak: 0.4 * p });
  }
  return k.handle();
};

/** Sparrows in the eaves. */
const sparrow: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("alley", 0.3);
  const n = 3 + Math.floor(k.rnd() * 3);
  let tau = 0;
  for (let i = 0; i < n; i++) {
    const f = 3200 + k.rnd() * 1400;
    k.tone(dest, tau, { f, f1: f * (1.35 + k.rnd() * 0.3), glide: 0.04, attack: 0.008, decay: 0.018, peak: 0.5 + k.rnd() * 0.5 });
    tau += 0.07 + k.rnd() * 0.09;
  }
  return k.handle();
};

// ---------------------------------------------------------------------------
// The cellar: four shots
// ---------------------------------------------------------------------------

/** A pistol in a concrete room: the crack, the report, the boom, and the walls answering. */
const gunshot: SoundFactory = (c) => {
  const k = new Kit(c);
  const dest = k.mix("cellar", 1.2);
  k.burst(dest, 0, { type: "highpass", f: 900, q: 0.7, attack: 0.0003, decay: 0.006, peak: 1 });
  k.burst(dest, 0, { type: "lowpass", f: 7000, f1: 900, sweep: 0.12, q: 0.7, attack: 0.001, decay: 0.038, peak: 0.9 });
  k.tone(dest, 0, { f: 130, f1: 38, glide: 0.09, attack: 0.002, decay: 0.16, peak: 0.9 });
  k.burst(dest, 0.052, { colour: "pink", f: 1100, q: 0.8, decay: 0.022, peak: 0.3 });
  k.burst(dest, 0.097, { colour: "pink", f: 800, q: 0.8, decay: 0.03, peak: 0.2 });
  return k.handle();
};

/** After the shots: the ear's own ringing. */
const ring: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  out.connect(k.bus);
  k.line(out.gain, [[0, 0], [0.6, 1], [1.8, 0.8], [k.len, 0]]);
  for (const [f, level] of [[4300, 1], [4317, 0.7], [6450, 0.3]] as const) {
    const o = k.osc("sine", f);
    k.wire(o, k.gain(level), out);
    k.run(o, 0, k.len);
  }
  return k.handle();
};

// ---------------------------------------------------------------------------
// The suit
// ---------------------------------------------------------------------------

/**
 * A shot in vacuum. Nothing travels to the camera: what is heard is the recoil coming
 * back through the hand, the arm and the helmet. No room, no tail.
 */
const spaceShot: SoundFactory = (c) => {
  const k = new Kit(c);
  const v = 0.94 + k.rnd() * 0.12;
  k.tone(k.bus, 0, { f: 62 * v, f1: 36, glide: 0.08, attack: 0.004, decay: 0.07, peak: 0.8 });
  k.burst(k.bus, 0, { colour: "brown", type: "lowpass", f: 480, q: 0.7, attack: 0.003, decay: 0.045, peak: 1.6 });
  k.tone(k.bus, 0, { f: 150 * v, f1: 95, glide: 0.05, attack: 0.003, decay: 0.05, peak: 0.6 });
  k.burst(k.bus, 0, { f: 950, q: 1.2, attack: 0.001, decay: 0.012, peak: 0.25 });
  k.tone(k.bus, 0, { f: 310, attack: 0.008, decay: 0.12, peak: 0.15 });
  return k.handle();
};

/** Breath inside a helmet: in through the demand valve, out through the exhaust. */
const breath: SoundFactory = (c) => {
  const k = new Kit(c);
  const period = num(k.payload.period, 4.4);
  const out = k.gain(0);
  k.fade(out.gain, 1.2, 1.0);
  const shell = k.filter("peaking", 900, 1.6);
  shell.gain.value = 5;
  k.wire(shell, k.filter("lowpass", 3200, 0.7), out, k.bus);
  const inSrc = k.noise("white");
  const inGain = k.gain(0);
  k.wire(inSrc, k.filter("bandpass", 1500, 1.1), inGain, shell);
  k.run(inSrc, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(period, (u) => (u < 0.42 ? Math.sin((Math.PI * u) / 0.42) ** 2 : 0)), inGain.gain, 0.5);
  const outSrc = k.noise("pink");
  const outGain = k.gain(0);
  k.wire(outSrc, k.filter("bandpass", 620, 0.8), outGain, shell);
  k.run(outSrc, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(period, (u) => (u > 0.5 && u < 0.92 ? Math.sin((Math.PI * (u - 0.5)) / 0.42) ** 1.5 : 0)), outGain.gain, 0.9);
  const valve = k.noise("white");
  const valveGain = k.gain(0);
  k.wire(valve, k.filter("highpass", 3000, 0.7), valveGain, shell);
  k.run(valve, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(period, (u) => (u < 0.012 ? 1 - u / 0.012 : 0)), valveGain.gain, 0.12);
  return k.handle();
};

/** The suit's radio: an open channel, and the two tones that bracket a transmission. No voice. */
const comm: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  k.fade(out.gain, 0.05, 0.1);
  const band = k.filter("bandpass", 2000, 0.6);
  k.wire(band, out, k.bus);
  const hiss = k.noise("white");
  const hissGain = k.gain(0.16);
  k.wire(hiss, k.filter("highpass", 900, 0.7), hissGain, band);
  k.run(hiss, 0, k.len, k.rnd() * 3);
  k.mod(k.loop(0.37, (u) => Math.sin(TAU * u * 3), k.rnd()), hissGain.gain, 0.08);
  k.tone(band, 0.3, { f: 2525, attack: 0.004, hold: 0.22, decay: 0.01, peak: 0.5 });
  k.tone(band, k.len - 0.62, { f: 2475, attack: 0.004, hold: 0.22, decay: 0.01, peak: 0.5 });
  k.burst(band, k.len - 0.32, { f: 1800, q: 0.7, attack: 0.002, hold: 0.12, decay: 0.02, peak: 0.35 });
  return k.handle();
};

/** Two soft tones from the suit's computer. */
const beep: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.filter("lowpass", 3000, 0.7);
  out.connect(k.bus);
  k.tone(out, 0, { f: 1320, attack: 0.004, hold: 0.05, decay: 0.02, peak: 0.6 });
  k.tone(out, 0.11, { f: 1760, attack: 0.004, hold: 0.08, decay: 0.03, peak: 0.6 });
  return k.handle();
};

/** The wrist ring unlocking: felt through the suit, so it arrives dull. */
const glove: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.filter("lowpass", 2200, 0.7);
  out.connect(k.bus);
  k.burst(out, 0, { f: 1400, q: 2, decay: 0.006, peak: 1 });
  k.partials(out, 0, [[880, 0.4, 0.07], [1320, 0.25, 0.05]]);
  k.burst(out, 0.03, { colour: "pink", f: 900, q: 0.6, attack: 0.05, decay: 0.09, peak: 0.3 });
  return k.handle();
};

/** The scope's magnet meeting the pistol. */
const snap: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.filter("lowpass", 3000, 0.7);
  out.connect(k.bus);
  k.burst(out, 0, { f: 2200, q: 1.5, decay: 0.004, peak: 1 });
  k.tone(out, 0, { f: 300, f1: 220, decay: 0.015, peak: 0.7 });
  k.partials(out, 0, [[1900, 0.25, 0.06], [3300, 0.15, 0.04]]);
  return k.handle();
};

/** A magazine change, rehearsed until it takes two-thirds of a second. */
const reload: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.filter("lowpass", 2400, 0.7);
  out.connect(k.bus);
  k.burst(out, 0.02, { f: 2600, q: 2, decay: 0.004, peak: 0.6 });
  k.burst(out, 0.04, { f: 1800, q: 0.8, attack: 0.02, decay: 0.03, peak: 0.25 });
  k.burst(out, 0.36, { f: 1900, q: 1.2, decay: 0.006, peak: 1 });
  k.tone(out, 0.36, { f: 190, f1: 140, decay: 0.025, peak: 0.8 });
  k.burst(out, 0.57, { f: 2100, q: 1.5, decay: 0.005, peak: 0.8 });
  k.tone(out, 0.57, { f: 230, f1: 170, decay: 0.02, peak: 0.5 });
  return k.handle();
};

/** The suit's thruster, heard through the suit. */
const thrust: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  k.fade(out.gain, 0.3, 3.0);
  out.connect(k.bus);
  const rumble = k.noise("brown");
  k.wire(rumble, k.filter("lowpass", 260, 0.7), k.gain(1.6), out);
  k.run(rumble, 0, k.len, k.rnd() * 3);
  const hiss = k.noise("white");
  k.wire(hiss, k.filter("bandpass", 900, 0.6), k.filter("lowpass", 1400, 0.7), k.gain(0.25), out);
  k.run(hiss, 0, k.len, k.rnd() * 3);
  k.tone(out, 0, { f: 70, f1: 45, glide: 0.1, attack: 0.01, decay: 0.08, peak: 0.5 });
  return k.handle();
};

// ---------------------------------------------------------------------------
// Music and the body's own sounds
// ---------------------------------------------------------------------------

/** A low sustained tone under the orbit: the void, and the suit's machinery. */
const drone: SoundFactory = (c) => {
  const k = new Kit(c);
  const root = num(k.payload.root, 55);
  const out = k.gain(0);
  k.fade(out.gain, num(k.payload.attack, 3), num(k.payload.release, 4));
  const trem = k.gain(1);
  k.wire(out, trem, k.bus);
  k.mod(k.loop(11.3, (u) => Math.sin(TAU * u), k.rnd()), trem.gain, 0.16);
  const voice = (type: OscillatorType, f: number, level: number): void => {
    const o = k.osc(type, f);
    k.wire(o, k.gain(level), out);
    k.run(o, 0, k.len);
  };
  voice("sine", root, 0.5);
  voice("sine", root * 1.007, 0.5);
  voice("triangle", root * 1.498, 0.2);
  voice("sine", root * 2.005, 0.14);
  const sub = k.osc("sawtooth", root / 2);
  k.wire(sub, k.filter("lowpass", 140, 0.7), k.gain(0.3), out);
  k.run(sub, 0, k.len);
  const air = k.noise("brown");
  k.wire(air, k.filter("bandpass", 220, 0.6), k.gain(0.5), out);
  k.run(air, 0, k.len, k.rnd() * 3);
  return k.handle();
};

const CHORDS: Record<string, ReadonlyArray<number>> = {
  // A minor, added ninth: the title, and the question it leaves open
  title: [110, 164.81, 220, 246.94, 261.63, 329.63],
  // F major, added ninth: the warmth of ordinary lives
  warm: [87.31, 130.81, 220, 329.63, 392],
  // F major seventh: what he can live with
  end: [87.31, 130.81, 164.81, 220, 261.63, 349.23],
};

/** A slow chord: one voice per note, each breathing at its own rate. */
const pad: SoundFactory = (c) => {
  const k = new Kit(c);
  const notes = CHORDS[str(k.payload.chord, "title")] ?? CHORDS.title!;
  const out = k.gain(0);
  k.fade(out.gain, num(k.payload.attack, 1.8), num(k.payload.release, 2.6));
  const body = k.filter("lowpass", 1500, 0.6);
  k.wire(body, out, k.bus);
  notes.forEach((f, i) => {
    const level = 0.5 / (1 + i * 0.3);
    const v = k.gain(level);
    for (const det of [-1, 1]) {
      const o = k.osc(i < 2 ? "triangle" : "sine", f * (1 + det * 0.0014 * (1 + i * 0.25)));
      o.connect(v);
      k.run(o, 0, k.len);
    }
    k.mod(k.loop(5.5 + i * 1.3, (u) => Math.sin(TAU * u), k.rnd()), v.gain, level * 0.22);
    k.wire(v, k.pan((i % 2 === 0 ? -1 : 1) * (0.12 + 0.1 * i)), body);
  });
  return k.handle();
};

/** A heart, somewhere in the dark of a long sleep. */
const heartbeat: SoundFactory = (c) => {
  const k = new Kit(c);
  const beat = (tau: number, f: number, level: number): void => {
    k.tone(k.bus, tau, { f, f1: f * 0.72, glide: 0.07, attack: 0.008, decay: 0.06, peak: level });
    k.tone(k.bus, tau, { f: f * 2.1, f1: f * 1.5, glide: 0.05, attack: 0.006, decay: 0.04, peak: level * 0.5 });
    k.burst(k.bus, tau, { colour: "brown", type: "lowpass", f: 320, q: 0.7, attack: 0.006, decay: 0.04, peak: level * 1.2 });
  };
  beat(0, 58, 1);
  beat(0.27, 72, 0.7);
  return k.handle();
};

/** A swell from below, for the two moments the film does not hear. */
const whoomp: SoundFactory = (c) => {
  const k = new Kit(c);
  const out = k.gain(0);
  out.connect(k.bus);
  const a = k.osc("sine", 44);
  k.line(a.frequency, [[0, 40], [1.2, 48]], true);
  k.wire(a, k.gain(1), out);
  for (const [f, level] of [[66.4, 0.5], [132.8, 0.25]] as const) {
    const o = k.osc("sine", f);
    k.wire(o, k.gain(level), out);
    k.run(o, 0, k.len);
  }
  k.run(a, 0, k.len);
  const air = k.noise("brown");
  k.wire(air, k.filter("lowpass", 160, 0.7), k.gain(1.2), out);
  k.run(air, 0, k.len, k.rnd() * 3);
  const swell: Points = [[0, 0], [0.6, 1], [k.len, 0]];
  k.line(out.gain, swell);
  return k.handle();
};

export const SOUNDS: Record<string, SoundFactory> = {
  step,
  door,
  creak: creakSound,
  tick,
  dab,
  press,
  mag,
  rack,
  clank,
  ping,
  tap,
  clink,
  stone,
  tin,
  grit,
  cut,
  brush,
  cloth,
  safe,
  relay,
  pour,
  chime,
  spindle,
  spinDown,
  roomTone,
  radio,
  fan,
  sprinkle,
  bell,
  sparrow,
  gunshot,
  ring,
  spaceShot,
  breath,
  comm,
  beep,
  glove,
  snap,
  reload,
  thrust,
  drone,
  pad,
  heartbeat,
  whoomp,
};

/** Register one procedural factory per sound name used in sound-cues.ts. */
export function registerSounds(audio: WebAudioCueBus<Ctx>): void {
  for (const [name, factory] of Object.entries(SOUNDS)) audio.define(name, factory);
}
