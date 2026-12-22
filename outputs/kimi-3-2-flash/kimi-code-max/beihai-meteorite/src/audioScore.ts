import type { SoundFactory } from "@agentbench/cinematic-player";
import {
  type Rig,
  createRig,
  fadeSustain,
  scheduleTone,
  scheduleNoise,
  feltNote,
  glassBell,
  padChord,
  midi,
  route,
} from "./audioCore";

function blockScheduler(
  rig: Rig,
  blockLen: number,
  fn: (blockIndex: number, blockStartRel: number) => void,
): void {
  const first = Math.max(0, Math.floor(rig.offset / blockLen) - 1);
  const last = Math.ceil((rig.offset + rig.remaining) / blockLen) + 1;
  for (let k = first; k <= last; k++) {
    const t0 = k * blockLen - rig.offset;
    if (t0 < -blockLen || t0 > rig.remaining) continue;
    fn(k, t0);
  }
}

export const scoreFactories: Record<string, SoundFactory> = {
  space_stillness: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 1.5, 1.5);
    scheduleTone(rig, "sine", 36.7, 36.7, 0, rig.remaining + 0.2, 0.16, 1.5, out);
    scheduleTone(rig, "sine", 55, 55, 0, rig.remaining + 0.2, 0.09, 1.8, out);
    scheduleTone(rig, "sine", 110.3, 110.1, 0, rig.remaining + 0.2, 0.03, 2.0, out);
    return rig.handle();
  },

  score_prologue: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 1.8, 1.6);
    // deep cosmic drone + sparse glass harmonics
    scheduleTone(rig, "sine", 36.7, 36.7, 0, rig.remaining + 0.3, 0.18, 2.0, out);
    scheduleTone(rig, "triangle", 55, 55, 0, rig.remaining + 0.3, 0.05, 2.2, out);
    padChord(rig, [midi(50), midi(57)], 0.4, 9.5, 0.045, 520, out, 3.0);
    const notes = [midi(74), midi(69), midi(76), midi(72), midi(69)];
    blockScheduler(rig, 2.7, (k, t0) => {
      glassBell(rig, notes[k % notes.length]!, t0 + 0.4, 5.5, 0.075, out, 2.41);
    });
    return rig.handle();
  },

  score_warm: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.4, 2.0);
    route(rig, out, 0, 0.35, 0); // add subtle room warmth around already-connected out
    // Low warm pad blocks (D minor add9 -> Bb maj9 -> F maj7 -> C add9)
    const chords = [
      [midi(50), midi(57), midi(64)],
      [midi(46), midi(53), midi(60)],
      [midi(53), midi(57), midi(65)],
      [midi(48), midi(55), midi(62)],
    ];
    const melodies = [
      [62, 65, 69, 64, 62],
      [65, 62, 60, 57, 53],
      [69, 65, 64, 60, 57],
      [67, 64, 62, 60, 55],
    ];
    const blockLen = 9.6;
    blockScheduler(rig, blockLen, (k, t0) => {
      padChord(rig, chords[k % chords.length]!, Math.max(0, t0), blockLen + 0.8, 0.028, 620, out, 2.4);
      const mel = melodies[k % melodies.length]!;
      const offsets = [0.6, 2.3, 4.1, 6.0, 7.6];
      for (let i = 0; i < mel.length; i++) {
        const tt = t0 + offsets[i]!;
        if (tt >= 0) feltNote(rig, midi(mel[i]!), tt, 3.6, 0.095 - i * 0.006, out);
      }
      // low bass root
      feltNote(rig, midi(38 + [0, -4, 3, -2][k % 4]!), Math.max(0, t0 + 0.5), 5.0, 0.085, out);
    });
    return rig.handle();
  },

  score_curious: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 1.4, 2.0);
    const scale = [50, 53, 57, 60, 64, 65, 67, 69]; // D minor colors
    const pattern = [0, 2, 4, 3, 1, 4, 5, 3];
    blockScheduler(rig, 8.0, (k, t0) => {
      padChord(rig, [midi(38), midi(45)], Math.max(0, t0), 8.6, 0.022, 380, out, 2.5);
      for (let i = 0; i < 4; i++) {
        const tt = t0 + 0.4 + i * 1.85 + ((k + i) % 2) * 0.25;
        const idx = pattern[(k * 3 + i) % pattern.length]!;
        const note = scale[(idx + (k % 2)) % scale.length]!;
        if (tt >= 0) feltNote(rig, midi(note), tt, 2.1, 0.068, out);
      }
      // subtle heartbeat-like low pulse emerging during iron/price section (second half of cue)
      if (ctx.cue.start + k * 8.0 > 106) {
        for (let p = 0; p < 8; p++) {
          const tt = t0 + p * 1.0;
          if (tt >= 0) scheduleTone(rig, "sine", 68, 40, tt, 0.22, 0.06, 0.02, out);
        }
      }
    });
    return rig.handle();
  },

  score_office: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.8, 1.2, 1.4);
    padChord(rig, [midi(38), midi(45), midi(50)], 0, Math.min(rig.remaining + rig.offset, rig.remaining) + 0.5, 0.045, 460, out, 1.8);
    scheduleTone(rig, "sine", midi(39), midi(39), 0, rig.remaining, 0.018, 2.5, out); // tense Eb minor-second color
    feltNote(rig, midi(62), Math.max(0, 2.2 - rig.offset), 3.5, 0.07, out);
    feltNote(rig, midi(60), Math.max(0, 7.5 - rig.offset), 4.0, 0.06, out);
    return rig.handle();
  },

  score_orbit_rise: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.95, 0.7, 1.2);
    // open fifths/fourths majestic swell for elevator and shipyard
    padChord(rig, [midi(38), midi(45), midi(52), midi(57)], 0, rig.remaining + 1.0, 0.07, 1250, out, 2.2);
    padChord(rig, [midi(62), midi(69), midi(74)], 0.8, rig.remaining, 0.045, 1800, out, 2.0);
    glassBell(rig, midi(74), Math.max(0, 0.8 - rig.offset), 4.5, 0.08, out, 2.0);
    glassBell(rig, midi(81), Math.max(0, 2.8 - rig.offset), 4.0, 0.06, out, 2.0);
    return rig.handle();
  },

  score_void: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.8, 1.8);
    scheduleTone(rig, "sine", 36.7, 36.7, 0, rig.remaining + 0.3, 0.15, 2.0, out);
    scheduleTone(rig, "sine", 55, 55, 0, rig.remaining + 0.3, 0.07, 2.5, out);
    padChord(rig, [midi(50), midi(57)], 0, Math.max(6, rig.remaining + rig.offset - rig.offset), 0.018, 420, out, 3.5);
    const notes = [midi(81), midi(76), midi(74), midi(79), midi(69), midi(74)];
    blockScheduler(rig, 6.2, (k, t0) => {
      const tt = t0 + 0.7 + (k % 3) * 0.9;
      if (tt >= 0) glassBell(rig, notes[k % notes.length]!, tt, 6.5, 0.055, out, 3.01);
      if (k % 2 === 0) glassBell(rig, notes[(k + 2) % notes.length]! * 0.5, Math.max(0, t0 + 3.6), 7.0, 0.04, out, 2.01);
    });
    return rig.handle();
  },

  score_ring: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.95, 1.6, 1.6);
    // Luminous D major add9 bloom: beauty of sunset ring before violence
    padChord(rig, [midi(38), midi(45), midi(54), midi(61)], 0, rig.remaining + 1.2, 0.06, 1500, out, 2.2);
    padChord(rig, [midi(57), midi(62), midi(66), midi(73)], Math.max(0, 0.8 - rig.offset), rig.remaining, 0.035, 2100, out, 2.6);
    const bells = [midi(74), midi(78), midi(81), midi(85), midi(78), midi(76)];
    blockScheduler(rig, 2.3, (k, t0) => {
      if (t0 >= 0) glassBell(rig, bells[k % bells.length]!, t0 + 0.3, 5.0, 0.055, out, 2.0);
    });
    return rig.handle();
  },

  score_dread: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.85, 1.4, 1.0);
    // low beating minor-second cluster and slow sub throb; hard fade ends well before gunshots
    padChord(rig, [midi(38), midi(39), midi(45)], 0, rig.remaining + 1.2, 0.04, 300, out, 2.0);
    scheduleTone(rig, "sine", 36.7, 40.0, 0, rig.remaining, 0.12, 2.0, out);
    blockScheduler(rig, 3.2, (_k, t0) => {
      if (t0 >= 0) {
        scheduleTone(rig, "sine", 62, 38, t0, 0.6, 0.12, 0.04, out);
        scheduleTone(rig, "sine", 58, 36, t0 + 1.6, 0.6, 0.09, 0.04, out);
      }
    });
    return rig.handle();
  },

  score_flight_riser: (ctx) => {
    const rig = createRig(ctx);
    // pressure builds during 10s flight, then drops to pure vacuum silence just before first impact
    const g = rig.gain(0.0001);
    route(rig, g, 1, 0, 0);
    const p = Math.min(1, Math.max(0, rig.offset / Math.max(0.1, rig.offset + rig.remaining)));
    const peakAtStart = Math.pow(p, 2.2) * 0.32;
    g.gain.setValueAtTime(Math.max(0.0001, peakAtStart), rig.now);
    g.gain.exponentialRampToValueAtTime(0.34, rig.now + Math.max(0.02, rig.remaining - 0.18));
    g.gain.exponentialRampToValueAtTime(0.0001, rig.now + rig.remaining);
    const o1 = rig.osc("sine", 40 + p * 14);
    o1.frequency.linearRampToValueAtTime(58, rig.now + rig.remaining);
    const o2 = rig.osc("triangle", 60 + p * 18);
    const o2g = rig.gain(0.22);
    o2.frequency.linearRampToValueAtTime(86, rig.now + rig.remaining);
    o1.connect(g);
    o2.connect(o2g).connect(g);
    const n = rig.noise("pink");
    const bp = rig.filter("bandpass", 260 + p * 900, 2.5);
    const ng = rig.gain(0.5);
    n.connect(bp).connect(ng).connect(g);
    bp.frequency.setValueAtTime(260 + p * 900, rig.now);
    bp.frequency.exponentialRampToValueAtTime(1450, rig.now + Math.max(0.02, rig.remaining - 0.15));
    return rig.handle();
  },

  score_end: (ctx) => {
    const rig = createRig(ctx);
    const out = fadeSustain(rig, 0.9, 2.2, 3.0);
    padChord(rig, [midi(38), midi(45), midi(50)], 0, rig.remaining + 1.5, 0.045, 640, out, 3.0);
    // slow descending pentatonic-ish resolution: D5 A4 F4 E4 D4
    const notes = [74, 69, 65, 64, 62, 57, 62];
    blockScheduler(rig, 4.6, (k, t0) => {
      const tt = t0 + 0.6;
      if (tt >= -0.2) {
        const n = notes[k % notes.length]!;
        feltNote(rig, midi(n), Math.max(0, tt), 5.0, 0.085, out);
        glassBell(rig, midi(n + 12), Math.max(0, tt + 0.02), 5.5, 0.03, out, 2.0);
      }
    });
    return rig.handle();
  },
};
