import type { SoundFactory } from "@agentbench/cinematic-player";
import {
  type Rig,
  createRig,
  fadeSustain,
  connectChain,
  scheduleTone,
  scheduleNoise,
  metalPing,
  scheduleParamCurve,
  route,
} from "./audioCore";
import { T } from "./timeline";

function continuousNoise(
  rig: Rig,
  type: "white" | "pink" | "brown",
  filterType: BiquadFilterType,
  freq: number,
  q: number,
  out: AudioNode,
): { src: AudioBufferSourceNode; filter: BiquadFilterNode; gain: GainNode } {
  const src = rig.noise(type);
  const filter = rig.filter(filterType, freq, q);
  const gain = rig.gain(1);
  src.connect(filter).connect(gain).connect(out);
  return { src, filter, gain };
}

function withLfo(rig: Rig, freq: number, depth: number, target: AudioParam): void {
  const o = rig.track(rig.ac.createOscillator());
  const g = rig.gain(depth);
  o.type = "sine";
  o.frequency.value = freq;
  o.connect(g).connect(target);
  o.start(rig.now);
}

function scheduleClockTicks(rig: Rig, out: AudioNode): void {
  const startK = Math.floor(rig.offset) - 1;
  const count = Math.ceil(rig.remaining) + 3;
  for (let k = startK; k < startK + count; k++) {
    const t = k - rig.offset;
    if (t < 0 || t > rig.remaining) continue;
    const tick = k % 2 === 0;
    scheduleNoise(rig, "bandpass", tick ? 2100 : 1750, 1400, 6, t, 0.018, 0.11, 0.001, out);
    scheduleTone(rig, "sine", tick ? 980 : 820, tick ? 900 : 760, t, 0.028, 0.055, 0.001, out);
  }
}

function makeBus(rig: Rig, level = 1): GainNode {
  return rig.gain(level);
}

export const sfxFactories: Record<string, SoundFactory> = {
  door_knock: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.72);
    route(rig, bus, 1, 0.45, 0);
    const knockAt = (t: number, pitch: number): void => {
      scheduleNoise(rig, "bandpass", pitch * 2.4, pitch * 1.4, 4, t, 0.06, 0.9, 0.001, bus);
      scheduleTone(rig, "sine", pitch, pitch * 0.6, t, 0.12, 0.85, 0.002, bus);
      scheduleTone(rig, "triangle", pitch * 2.1, pitch * 1.6, t, 0.05, 0.25, 0.001, bus);
    };
    knockAt(0, 165);
    knockAt(Math.max(0.05, T.knocks[1]! - T.knocks[0]!), 158);
    return rig.handle();
  },

  wood_door: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.8);
    route(rig, bus, 1, 0.35, 0);
    metalPing(rig, 1450, 0.02, 0.08, 0.25, [1, 1.7, 2.4], bus);
    scheduleNoise(rig, "bandpass", 1200, 700, 3, 0.05, 0.12, 0.3, 0.005, bus);
    const o = rig.osc("sawtooth", 82);
    const mod = rig.osc("sine", 7.3);
    const modG = rig.gain(18);
    mod.connect(modG).connect(o.frequency);
    const f = rig.filter("bandpass", 540, 7);
    const g = rig.gain(0.0001);
    o.frequency.setValueAtTime(76, rig.now + 0.15);
    o.frequency.linearRampToValueAtTime(118, rig.now + 0.8);
    o.frequency.linearRampToValueAtTime(91, rig.now + 1.4);
    o.frequency.linearRampToValueAtTime(104, rig.now + 1.95);
    g.gain.setValueAtTime(0.0001, rig.now);
    g.gain.linearRampToValueAtTime(0.085, rig.now + 0.28);
    g.gain.linearRampToValueAtTime(0.04, rig.now + 1.1);
    g.gain.linearRampToValueAtTime(0.07, rig.now + 1.6);
    g.gain.exponentialRampToValueAtTime(0.0001, rig.now + 2.15);
    connectChain(o, f, g, bus);
    return rig.handle();
  },

  tea_pour: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.75);
    route(rig, bus, 1, 0.25, 0);
    const n = continuousNoise(rig, "white", "bandpass", 750, 2.2, bus);
    const endP = Math.max(0.2, rig.remaining - 0.35);
    n.gain.gain.setValueAtTime(0.0001, rig.now);
    n.gain.gain.linearRampToValueAtTime(0.22, rig.now + Math.min(0.35, endP * 0.4));
    n.gain.gain.setValueAtTime(0.2, rig.now + endP);
    n.gain.gain.exponentialRampToValueAtTime(0.0001, rig.now + endP + 0.25);
    n.filter.frequency.setValueAtTime(680, rig.now);
    n.filter.frequency.exponentialRampToValueAtTime(1350, rig.now + endP + 0.2);
    withLfo(rig, 11.5, 180, n.filter.frequency);
    for (let i = 0; i < 14; i++) {
      const absT = T.teaPourStart + 0.12 + i * 0.16 + ((i * 37) % 5) * 0.015;
      const t = absT - (ctx.cue.start + rig.offset);
      if (t > 0 && t < endP) {
        scheduleTone(rig, "sine", 420 + ((i * 131) % 380), 900 + ((i * 73) % 500), t, 0.05, 0.07, 0.003, bus);
      }
    }
    const clinkT = T.teaPourEnd - (ctx.cue.start + rig.offset);
    if (clinkT > 0) metalPing(rig, 2280, clinkT, 0.32, 0.22, [1, 1.63, 2.29, 3.11], bus);
    return rig.handle();
  },

  safe_dial: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0.28, 0);
    for (const c of [0.15, 0.52, 0.86, 1.18, 1.62, 1.95, 2.22]) {
      const t = c - rig.offset;
      if (t >= -0.02) {
        metalPing(rig, 2100 + ((c * 300) % 500), Math.max(0, t), 0.05, 0.28, [1, 1.8, 2.9], bus);
        scheduleNoise(rig, "highpass", 3200, 3200, 1, Math.max(0, t), 0.015, 0.18, 0.001, bus);
      }
    }
    const boltT = Math.max(0, ctx.cue.end - ctx.cue.start - rig.offset - 0.22);
    scheduleTone(rig, "sine", 115, 52, boltT, 0.28, 0.8, 0.003, bus);
    scheduleNoise(rig, "lowpass", 1400, 300, 1.5, boltT, 0.2, 0.55, 0.002, bus);
    metalPing(rig, 430, boltT, 0.4, 0.3, [1, 1.42, 2.37, 3.1], bus);
    return rig.handle();
  },

  safe_hinge: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0.4, 0);
    scheduleTone(rig, "sine", 90, 48, 0, 0.35, 0.7, 0.003, bus);
    const n = continuousNoise(rig, "pink", "bandpass", 900, 5, bus);
    n.gain.gain.setValueAtTime(0.0001, rig.now);
    n.gain.gain.linearRampToValueAtTime(0.1, rig.now + 0.2);
    n.gain.gain.exponentialRampToValueAtTime(0.0001, rig.now + Math.min(1.35, rig.remaining));
    withLfo(rig, 6.5, 120, n.filter.frequency);
    metalPing(rig, 320, Math.max(0, 1.25 - rig.offset), 0.25, 0.18, [1, 2.1, 3.4], bus);
    return rig.handle();
  },

  cup_clink: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.8);
    route(rig, bus, 1, 0.3, 0);
    metalPing(rig, 2350, 0.01, 0.35, 0.28, [1, 1.62, 2.28, 3.2], bus);
    metalPing(rig, 1760, 0.11, 0.28, 0.18, [1, 1.65, 2.4], bus);
    return rig.handle();
  },

  switch_clunk: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 1);
    route(rig, bus, 1, 0, 0.5);
    scheduleNoise(rig, "bandpass", 1600, 700, 2, 0.02, 0.05, 0.55, 0.001, bus);
    scheduleTone(rig, "sine", 140, 70, 0.02, 0.09, 0.4, 0.001, bus);
    return rig.handle();
  },

  hutong_wind: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 1.2, 1.4);
    const n = continuousNoise(rig, "pink", "lowpass", 420, 0.7, out);
    withLfo(rig, 0.13, 210, n.filter.frequency);
    const whistle = continuousNoise(rig, "pink", "bandpass", 880, 11, out);
    whistle.gain.gain.value = 0.12;
    withLfo(rig, 0.19, 140, whistle.filter.frequency);
    continuousNoise(rig, "brown", "lowpass", 90, 0.6, out).gain.gain.value = 0.5;
    return rig.handle();
  },

  room_tone_warm: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.0, 1.5);
    continuousNoise(rig, "pink", "lowpass", 240, 0.6, out).gain.gain.value = 0.09;
    scheduleClockTicks(rig, out);
    scheduleTone(rig, "sine", 60, 60, 0, rig.remaining + 0.2, 0.008, 1.0, out);
    return rig.handle();
  },

  office_room: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.7, 0.8, 1.0);
    continuousNoise(rig, "pink", "lowpass", 320, 0.6, out).gain.gain.value = 0.08;
    scheduleTone(rig, "sine", 100, 100, 0, rig.remaining + 0.2, 0.014, 0.4, out);
    scheduleTone(rig, "sine", 200, 200, 0, rig.remaining + 0.2, 0.006, 0.4, out);
    return rig.handle();
  },

  workshop_hall: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.0, 1.5);
    continuousNoise(rig, "brown", "lowpass", 180, 0.7, out).gain.gain.value = 0.32;
    continuousNoise(rig, "pink", "bandpass", 720, 1.2, out).gain.gain.value = 0.045;
    scheduleTone(rig, "sine", 60, 60, 0, rig.remaining + 0.2, 0.03, 0.5, out);
    return rig.handle();
  },

  lathe_run: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.65, 1.4, 0.45);
    const motor = rig.osc("sawtooth", 96);
    const lp = rig.filter("lowpass", 780, 1.4);
    const mg = rig.gain(0.16);
    scheduleParamCurve(
      motor.frequency,
      96,
      [
        [ctx.cue.start, 48],
        [ctx.cue.start + 1.2, 96],
        [T.workshopWideEnd, 104],
        [T.workshopTrayStart, 112],
        [T.workshopCleanStart, 96],
      ],
      rig,
    );
    withLfo(rig, 5.2, 1.5, motor.frequency);
    connectChain(motor, lp, mg, out);
    scheduleTone(rig, "sine", 384, 392, 0, rig.remaining + 0.1, 0.04, 1.0, out);
    scheduleTone(rig, "sawtooth", 612, 604, 0, rig.remaining + 0.1, 0.012, 1.0, out);
    continuousNoise(rig, "white", "bandpass", 2600, 3, out).gain.gain.value = 0.035;
    return rig.handle();
  },

  cnc_cut_loop: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 0.35, 0.35);
    const cut = continuousNoise(rig, "white", "bandpass", 2100, 3.2, out);
    cut.gain.gain.value = 0.26;
    withLfo(rig, 23, 900, cut.filter.frequency);
    continuousNoise(rig, "brown", "lowpass", 300, 1.2, out).gain.gain.value = 0.45;
    const grind = rig.osc("sawtooth", 137);
    withLfo(rig, 31, 18, grind.frequency);
    const gf = rig.filter("bandpass", 640, 4);
    const gg = rig.gain(0.09);
    connectChain(grind, gf, gg, out);
    return rig.handle();
  },

  cnc_power: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0, 0.5);
    scheduleNoise(rig, "lowpass", 1800, 250, 1, 0, 0.16, 0.7, 0.001, bus);
    scheduleTone(rig, "sine", 120, 55, 0, 0.22, 0.65, 0.002, bus);
    const whine = rig.filter("lowpass", 1100, 2);
    whine.connect(bus);
    scheduleTone(rig, "sawtooth", 140, 480, 0.25, 1.1, 0.08, 0.2, whine);
    scheduleNoise(rig, "highpass", 1800, 3200, 1, 1.42, 0.35, 0.32, 0.03, bus);
    metalPing(rig, 520, 1.66, 0.35, 0.4, [1, 1.49, 2.33, 3.2], bus);
    scheduleTone(rig, "sine", 180, 90, 1.66, 0.2, 0.4, 0.002, bus);
    return rig.handle();
  },

  cnc_36_ticks: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0, 0.55);
    for (let i = 0; i < T.trayDrops.length; i++) {
      const t = T.trayDrops[i]! - (ctx.cue.start + rig.offset);
      if (t < 0 || t > rig.remaining) continue;
      const pitch = 2950 + (i % 6) * 65 + (i % 3) * 30;
      metalPing(rig, pitch, t, 0.075, 0.3, [1, 1.58, 2.43], bus);
      scheduleNoise(rig, "highpass", 4200, 4200, 1, t, 0.012, 0.16, 0.001, bus);
    }
    return rig.handle();
  },

  swarf_sweep: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0, 0.45);
    for (let s = 0; s < 5; s++) {
      const t = s * 0.56 - rig.offset;
      if (t < -0.3) continue;
      const st = Math.max(0, t);
      scheduleNoise(rig, "bandpass", 3600, 2400, 1.6, st, 0.42, 0.32, 0.08, bus);
      for (let k = 0; k < 7; k++) {
        const pt = st + 0.22 + k * 0.032;
        if (pt < rig.remaining) metalPing(rig, 3200 + ((k * 613 + s * 911) % 2400), pt, 0.025, 0.07, [1, 1.7], bus);
      }
    }
    metalPing(rig, 1180, Math.max(0, rig.remaining - 0.4), 0.28, 0.22, [1, 1.52, 2.31], bus);
    return rig.handle();
  },

  ratchet_tool: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0, 0.5);
    for (let i = 0; i < 6; i++) {
      const t = 0.12 + i * 0.24 - rig.offset;
      if (t >= 0) {
        scheduleNoise(rig, "bandpass", 2900, 2100, 4, t, 0.035, 0.3, 0.001, bus);
        metalPing(rig, 1650, t, 0.035, 0.12, [1, 2.1], bus);
      }
    }
    metalPing(rig, 860, Math.max(0, 1.75 - rig.offset), 0.32, 0.3, [1, 1.48, 2.2], bus);
    scheduleNoise(rig, "bandpass", 1200, 700, 2, Math.max(0, 1.95 - rig.offset), 0.22, 0.22, 0.03, bus);
    return rig.handle();
  },

  basement_room: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.2, 1.4);
    const wet = rig.gain(1);
    route(rig, wet, 0, 1.1, 0);
    continuousNoise(rig, "brown", "lowpass", 140, 0.6, out).gain.gain.value = 0.22;
    scheduleTone(rig, "sine", 50, 50, 0, rig.remaining + 0.2, 0.022, 0.8, out);
    scheduleTone(rig, "sine", 100, 100, 0, rig.remaining + 0.2, 0.01, 0.8, out);
    const period = 2.65;
    const firstK = Math.max(0, Math.floor(rig.offset / period) - 1);
    for (let k = firstK; k < firstK + 90; k++) {
      const t = k * period + 0.6 - rig.offset;
      if (t < 0) continue;
      if (t > rig.remaining) break;
      scheduleTone(rig, "sine", 1250 + (k % 3) * 90, 680, t, 0.075, 0.055, 0.002, wet);
      scheduleTone(rig, "sine", 2100, 1400, t + 0.22, 0.05, 0.025, 0.002, wet);
    }
    return rig.handle();
  },

  pliers_pull: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0.32, 0);
    metalPing(rig, 2480, 0.01, 0.04, 0.22, [1, 1.8], bus);
    scheduleNoise(rig, "bandpass", 1700, 1100, 5, 0.04, 0.14, 0.16, 0.03, bus);
    scheduleTone(rig, "sine", 920, 260, 0.19, 0.05, 0.32, 0.001, bus);
    metalPing(rig, 1750, 0.43, 0.06, 0.2, [1, 1.55, 2.3], bus);
    return rig.handle();
  },

  glue_press: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.8);
    route(rig, bus, 1, 0.28, 0);
    const pressT = 0.65 - rig.offset;
    if (rig.offset < 0.35) {
      scheduleNoise(rig, "lowpass", 620, 280, 3, Math.max(0, 0.06 - rig.offset), 0.3, 0.22, 0.04, bus, "pink");
      scheduleTone(rig, "sine", 320, 180, Math.max(0, 0.08 - rig.offset), 0.22, 0.08, 0.02, bus);
    }
    if (pressT >= -0.02) {
      metalPing(rig, 1960, Math.max(0, pressT), 0.06, 0.24, [1, 1.62, 2.5], bus);
      scheduleTone(rig, "sine", 260, 140, Math.max(0, pressT), 0.06, 0.2, 0.001, bus);
    }
    return rig.handle();
  },

  mag_load_click: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 1);
    route(rig, bus, 1, 0.3, 0);
    metalPing(rig, 2600, 0.005, 0.06, 0.35, [1, 1.47, 2.21, 3.1], bus);
    scheduleTone(rig, "sine", 480, 220, 0.005, 0.05, 0.32, 0.001, bus);
    metalPing(rig, 1380, 0.035, 0.08, 0.2, [1, 1.9], bus);
    return rig.handle();
  },

  mag_in: (ctx) => {
    const rig = createRig(ctx);
    const isSpace = ctx.cue.group === "suit";
    const bus = rig.filter("lowpass", isSpace ? 1250 : 8000, 0.8);
    route(rig, bus, 1, isSpace ? 0 : 0.25, 0);
    scheduleTone(rig, "sine", 210, 95, 0.01, 0.09, 0.5, 0.001, bus);
    scheduleNoise(rig, "bandpass", 1800, 900, 2.5, 0.01, 0.06, 0.38, 0.001, bus);
    metalPing(rig, 1950, 0.05, 0.09, 0.3, [1, 1.58, 2.4], bus);
    return rig.handle();
  },

  mag_out: (ctx) => {
    const rig = createRig(ctx);
    const bus = rig.filter("lowpass", 1400, 0.8);
    route(rig, bus, 1, 0, 0);
    metalPing(rig, 2200, 0.01, 0.04, 0.24, [1, 1.7], bus);
    scheduleNoise(rig, "bandpass", 1500, 700, 2, 0.04, 0.16, 0.25, 0.01, bus);
    scheduleTone(rig, "sine", 170, 110, 0.05, 0.12, 0.18, 0.005, bus);
    return rig.handle();
  },

  slide_rack: (ctx) => {
    const rig = createRig(ctx);
    const isSpace = ctx.cue.group === "suit";
    const bus = rig.filter("lowpass", isSpace ? 1800 : 6500, 0.7);
    route(rig, bus, 1, isSpace ? 0 : 0.25, 0);
    scheduleNoise(rig, "bandpass", 2600, 1400, 1.8, 0.01, 0.12, 0.42, 0.01, bus);
    metalPing(rig, 1820, 0.11, 0.12, 0.4, [1, 1.43, 2.17, 3.05], bus);
    scheduleTone(rig, "sine", 190, 95, 0.11, 0.1, 0.36, 0.001, bus);
    return rig.handle();
  },

  basement_gunshot: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.95);
    route(rig, bus, 1, 1.45, 0.38);

    // Stable slapback delay network (all feedback passes through DelayNode)
    const slapSend = rig.gain(0.65);
    bus.connect(slapSend);
    const d1 = rig.addNode(rig.ac.createDelay(1));
    d1.delayTime.value = 0.033;
    const damp = rig.filter("lowpass", 3200, 0.7);
    const fb = rig.gain(0.38);
    d1.connect(damp);
    damp.connect(fb).connect(d1);
    route(rig, damp, 0.4, 0.8, 0);

    scheduleNoise(rig, "highpass", 2200, 900, 0.8, 0, 0.028, 1.4, 0.0005, bus);
    scheduleNoise(rig, "lowpass", 6200, 320, 0.9, 0, 0.42, 1.2, 0.001, bus);
    scheduleNoise(rig, "bandpass", 950, 180, 1.1, 0, 0.65, 0.7, 0.004, bus, "pink");
    scheduleTone(rig, "sine", 148, 36, 0, 0.46, 0.95, 0.002, bus);
    scheduleTone(rig, "triangle", 92, 34, 0.01, 0.6, 0.32, 0.003, bus);

    scheduleTone(rig, "sine", 120, 60, 0.042, 0.09, 0.32, 0.002, bus);
    scheduleNoise(rig, "lowpass", 900, 300, 1.2, 0.042, 0.07, 0.22, 0.002, bus);
    return rig.handle();
  },

  tinnitus: (ctx) => {
    const rig = createRig(ctx);
    const g = rig.gain(0.0001);
    route(rig, g, 1, 0, 0);
    g.gain.setValueAtTime(0.09, rig.now);
    g.gain.linearRampToValueAtTime(0.05, rig.now + Math.min(1.2, rig.remaining * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, rig.now + rig.remaining);
    const o1 = rig.osc("sine", 3620);
    const o2 = rig.osc("sine", 5410);
    const g2 = rig.gain(0.28);
    o1.connect(g);
    o2.connect(g2).connect(g);
    return rig.handle();
  },

  cloth_open: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.85);
    route(rig, bus, 1, 0.35, 0);
    scheduleNoise(rig, "bandpass", 1900, 950, 1.1, 0.02, 0.55, 0.35, 0.06, bus, "pink");
    scheduleNoise(rig, "bandpass", 2600, 1500, 1.4, 0.5, 0.45, 0.26, 0.05, bus, "white");
    metalPing(rig, 1450, 0.08, 0.06, 0.12, [1, 1.8], bus);
    return rig.handle();
  },

  knife_cut: (ctx) => {
    const rig = createRig(ctx);
    const bus = makeBus(rig, 0.75);
    route(rig, bus, 1, 0.25, 0);
    scheduleNoise(rig, "bandpass", 1200, 420, 1.6, 0.05, 0.5, 0.28, 0.05, bus, "pink");
    scheduleNoise(rig, "highpass", 3400, 2600, 1, 0.06, 0.2, 0.06, 0.02, bus);
    metalPing(rig, 3100, 0.02, 0.12, 0.12, [1, 1.5], bus);
    return rig.handle();
  },

  locator_bed: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 0.4, 0.6);
    continuousNoise(rig, "pink", "lowpass", 380, 0.7, out).gain.gain.value = 0.12;
    const firstK = Math.floor(rig.offset);
    for (let k = firstK - 1; k < firstK + Math.ceil(rig.remaining) + 3; k++) {
      const absT = T.spaceLocatorStart + k;
      const t = absT - (ctx.cue.start + rig.offset);
      if (t < 0 || t > rig.remaining) continue;
      scheduleTone(rig, "sine", 1760, 1720, t, 0.11, 0.12, 0.004, out);
      scheduleTone(rig, "sine", 880, 880, t, 0.14, 0.05, 0.004, out);
    }
    return rig.handle();
  },

  suit_life: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 0.8, 1.2);
    continuousNoise(rig, "brown", "lowpass", 220, 0.8, out).gain.gain.value = 0.26;
    scheduleTone(rig, "sine", 185, 185, 0, rig.remaining + 0.2, 0.016, 1.0, out);

    const src = rig.noise("pink");
    const bp = rig.filter("bandpass", 680, 1.6);
    const vca = rig.gain(0.1);
    const breathBus = rig.gain(0.16);
    connectChain(src, bp, vca, breathBus, out);

    const lfo = rig.osc("sine", 0.22);
    const vcaMod = rig.gain(0.08);
    const bpMod = rig.gain(280);
    lfo.connect(vcaMod).connect(vca.gain);
    lfo.connect(bpMod).connect(bp.frequency);
    scheduleParamCurve(
      lfo.frequency,
      0.22,
      [
        [T.spaceStart, 0.22],
        [T.spaceLocatorStart, 0.19],
        [T.spaceSolitudeStart, 0.17],
        [T.spaceScopeStart, 0.3],
        [T.spaceGloveStart, 0.36],
        [T.spaceMountStart, 0.44],
        [T.spaceBurst1Start - 1.4, 0.08],
        [T.spaceLastShot, 0.08],
        [T.spaceLastShot + 0.4, 0.38],
        [T.spaceImpactStart, 0.44],
        [T.spacePanicStart, 0.5],
        [T.spaceHatchClose, 0.2],
        [T.thrustStart, 0.17],
      ],
      rig,
    );
    scheduleParamCurve(
      vcaMod.gain,
      0.08,
      [
        [T.spaceStart, 0.08],
        [T.spaceBurst1Start - 1.4, 0.008],
        [T.spaceLastShot, 0.008],
        [T.spaceLastShot + 0.4, 0.11],
        [T.spaceHatchClose, 0.075],
      ],
      rig,
    );
    return rig.handle();
  },

  space_shot_thud: (ctx) => {
    // Vacuum: NO external gunshot. Only suit-transmitted recoil and mechanism vibration inside helmet.
    const rig = createRig(ctx);
    const bus = rig.filter("lowpass", 420, 0.9);
    route(rig, bus, 1, 0, 0);
    scheduleTone(rig, "sine", 96, 42, 0, 0.11, 0.85, 0.0015, bus);
    scheduleNoise(rig, "lowpass", 320, 120, 1.2, 0, 0.07, 0.55, 0.001, bus, "brown");
    metalPing(rig, 620, 0.012, 0.055, 0.18, [1, 1.67], bus);
    scheduleNoise(rig, "bandpass", 850, 500, 2, 0.015, 0.035, 0.16, 0.001, bus);
    return rig.handle();
  },

  slide_lock: (ctx) => {
    const rig = createRig(ctx);
    const bus = rig.filter("lowpass", 900, 1);
    route(rig, bus, 1, 0, 0);
    metalPing(rig, 540, 0.005, 0.08, 0.25, [1, 1.6], bus);
    scheduleTone(rig, "sine", 110, 60, 0.005, 0.08, 0.35, 0.001, bus);
    return rig.handle();
  },

  magnetic_snap: (ctx) => {
    const rig = createRig(ctx);
    const bus = rig.filter("lowpass", 1600, 0.9);
    route(rig, bus, 1, 0, 0);
    scheduleNoise(rig, "bandpass", 2600, 1400, 2, 0, 0.03, 0.3, 0.002, bus);
    scheduleTone(rig, "sine", 165, 62, 0.01, 0.16, 0.7, 0.001, bus);
    metalPing(rig, 710, 0.012, 0.22, 0.3, [1, 1.53, 2.41], bus);
    return rig.handle();
  },

  glove_seal: (ctx) => {
    const rig = createRig(ctx);
    const bus = rig.filter("lowpass", 1800, 0.8);
    route(rig, bus, 1, 0, 0);
    for (let i = 0; i < 3; i++) metalPing(rig, 1100, i * 0.09, 0.04, 0.16, [1, 1.6], bus);
    scheduleNoise(rig, "bandpass", 900, 500, 1.2, 0.28, 0.42, 0.22, 0.05, bus, "pink");
    return rig.handle();
  },

  suit_heartbeat: (ctx) => {
    const rig = createRig(ctx);
    const bus = rig.filter("lowpass", 160, 0.9);
    route(rig, bus, 1, 0, 0);
    const durTotal = ctx.cue.end - ctx.cue.start;
    const rateKeys: Array<[number, number]> = [
      [0, 0.62],
      [durTotal * 0.22, 0.78],
      [durTotal * 0.5, 1.05],
      [durTotal * 0.76, 1.15],
      [durTotal * 0.9, 0.85],
      [durTotal, 0.65],
    ];
    const ampKeys: Array<[number, number]> = [
      [0, 0.09],
      [durTotal * 0.22, 0.15],
      [durTotal * 0.5, 0.26],
      [durTotal * 0.76, 0.3],
      [durTotal * 0.9, 0.18],
      [durTotal, 0.0],
    ];
    const evalKey = (r: number, keys: Array<[number, number]>): number => {
      for (let i = 1; i < keys.length; i++) {
        const a = keys[i - 1]!, b = keys[i]!;
        if (r <= b[0]) {
          const u = Math.max(0, Math.min(1, (r - a[0]) / Math.max(0.001, b[0] - a[0])));
          return a[1] + (b[1] - a[1]) * u;
        }
      }
      return keys[keys.length - 1]![1];
    };
    let beatTime = 0;
    while (beatTime < durTotal) {
      const t = beatTime - rig.offset;
      if (t >= -0.05 && t < rig.remaining) {
        const amp = evalKey(beatTime, ampKeys);
        const ts = Math.max(0, t);
        scheduleTone(rig, "sine", 62, 34, ts, 0.13, amp, 0.006, bus);
        scheduleTone(rig, "sine", 56, 30, ts + 0.17, 0.11, amp * 0.65, 0.006, bus);
      }
      beatTime += 1 / Math.max(0.25, evalKey(beatTime, rateKeys));
    }
    return rig.handle();
  },

  breath_intake: (ctx) => {
    const rig = createRig(ctx);
    scheduleNoise(rig, "bandpass", 520, 1150, 1.8, 0, 0.48, 0.22, 0.12, rig.dry, "pink");
    return rig.handle();
  },

  radio_ptt: (ctx) => {
    const rig = createRig(ctx);
    scheduleNoise(rig, "bandpass", 1850, 1500, 2.2, 0.01, 0.18, 0.42, 0.003, rig.dry);
    scheduleTone(rig, "sine", 1480, 1480, 0.01, 0.055, 0.11, 0.002, rig.dry);
    metalPing(rig, 2900, 0.005, 0.02, 0.14, [1, 1.6], rig.dry);
    return rig.handle();
  },

  airlock_telemetry: (ctx) => {
    const rig = createRig(ctx);
    scheduleTone(rig, "sine", 1320, 1320, 0.02, 0.12, 0.16, 0.004, rig.dry);
    scheduleTone(rig, "sine", 1760, 1760, 0.18, 0.18, 0.16, 0.004, rig.dry);
    scheduleNoise(rig, "bandpass", 2200, 1800, 2, 0.0, 0.45, 0.09, 0.01, rig.dry);
    return rig.handle();
  },

  station_alarm_radio: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.55, 0.25, 0.6);
    const bp = rig.filter("bandpass", 1400, 1.5);
    bp.connect(out);
    const o = rig.track(rig.ac.createOscillator());
    o.type = "square";
    const oscGain = rig.gain(0.08);
    o.connect(oscGain).connect(bp);
    const startIdx = Math.floor(rig.offset / 0.42);
    const maxIdx = Math.ceil((rig.offset + rig.remaining) / 0.42);
    o.frequency.setValueAtTime(startIdx % 2 === 0 ? 640 : 880, rig.now);
    for (let k = startIdx + 1; k <= maxIdx; k++) {
      const tt = rig.now + (k * 0.42 - rig.offset);
      if (tt > rig.now) o.frequency.setValueAtTime(k % 2 === 0 ? 640 : 880, tt);
    }
    o.start(rig.now);
    o.stop(rig.now + rig.remaining + 0.05);
    const hiss = continuousNoise(rig, "white", "bandpass", 2100, 1.2, out);
    hiss.gain.gain.value = 0.06;
    withLfo(rig, 7.7, 0.05, hiss.gain.gain);
    return rig.handle();
  },

  suit_thruster: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.2, 1.8);
    continuousNoise(rig, "brown", "lowpass", 190, 1.1, out).gain.gain.value = 0.65;
    const o = rig.osc("sawtooth", 46);
    const lp = rig.filter("lowpass", 150, 1.5);
    const g = rig.gain(0.12);
    connectChain(o, lp, g, out);
    o.frequency.setValueAtTime(36, rig.now);
    o.frequency.linearRampToValueAtTime(52, rig.now + Math.min(8, rig.remaining));
    return rig.handle();
  },
};
