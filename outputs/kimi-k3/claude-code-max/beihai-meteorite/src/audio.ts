import type { SoundFactory, WebAudioCueBus } from "@agentbench/cinematic-player";
import type { Ctx } from "./shots";

/** Shared helpers ----------------------------------------------------------- */

function noiseBuffer(ac: AudioContext, seconds: number, seed = 7): AudioBuffer {
  const len = Math.max(1, Math.floor(ac.sampleRate * seconds));
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  let s = seed >>> 0;
  for (let i = 0; i < len; i++) {
    s = (s * 1664525 + 1013904223) >>> 0;
    data[i] = ((s & 0xffff) / 0x8000 - 1) * 0.9;
  }
  return buf;
}

/** Synthesized impulse response for the basement's hard reflective walls. */
function impulse(ac: AudioContext, seconds: number, decay: number): AudioBuffer {
  const len = Math.max(1, Math.floor(ac.sampleRate * seconds));
  const buf = ac.createBuffer(2, len, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * 0.5;
    }
  }
  return buf;
}

function env(param: AudioParam, now: number, points: Array<[number, number]>): void {
  param.setValueAtTime(points[0]![1], now);
  for (const [dt, v] of points.slice(1)) {
    if (v <= 0.0001) param.exponentialRampToValueAtTime(Math.max(v, 0.0001), now + dt);
    else param.linearRampToValueAtTime(v, now + dt);
  }
}

interface Nodes { stop: () => void }

function loopNoise(ac: AudioContext, dest: AudioNode, seconds = 2, seed = 11): AudioBufferSourceNode {
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac, seconds, seed);
  src.loop = true;
  src.connect(dest);
  src.start();
  return src;
}

function stopAll(...nodes: Array<{ stop(): void } | undefined>): Nodes {
  return {
    stop() {
      for (const n of nodes) {
        try { n?.stop(); } catch { /* already stopped */ }
      }
    },
  };
}

/** Sustained ambience factory template: builds a looped graph, fades in, and
 * releases on stop(). One-shots instead schedule a fixed envelope. */
function sustained(
  ac: AudioContext,
  output: GainNode,
  fadeIn: number,
  fadeOut: number,
  build: (body: GainNode) => Nodes,
): Nodes {
  const body = ac.createGain();
  body.gain.value = 0;
  body.connect(output);
  const t = ac.currentTime;
  body.gain.linearRampToValueAtTime(1, t + fadeIn);
  const nodes = build(body);
  return {
    stop() {
      const tt = ac.currentTime;
      body.gain.cancelScheduledValues(tt);
      body.gain.setValueAtTime(Math.max(body.gain.value, 0.0001), tt);
      body.gain.exponentialRampToValueAtTime(0.0001, tt + fadeOut);
      setTimeout(() => { nodes.stop(); body.disconnect(); }, fadeOut * 1000 + 60);
    },
  };
}

/** Register every procedural sound on the cue bus. */
export function defineSounds(audio: WebAudioCueBus<Ctx>): void {
  // --- Title drone: two low sines beating under a slow-filtered noise bed.
  audio.define("drone", ({ audioContext: ac, output }) => sustained(ac, output, 1.2, 1.5, (body) => {
    const o1 = ac.createOscillator(); o1.type = "sine"; o1.frequency.value = 55;
    const o2 = ac.createOscillator(); o2.type = "sine"; o2.frequency.value = 55.7;
    const g1 = ac.createGain(); g1.gain.value = 0.16;
    const g2 = ac.createGain(); g2.gain.value = 0.12;
    o1.connect(g1).connect(body); o2.connect(g2).connect(body);
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 240;
    const ng = ac.createGain(); ng.gain.value = 0.05;
    const n = loopNoise(ac, lp, 2, 5); lp.connect(ng).connect(body);
    o1.start(); o2.start();
    return stopAll(o1, o2, n);
  }));

  // --- Hutong dusk: distant city rumble, a little wind, far-off life.
  audio.define("city", ({ audioContext: ac, output }) => sustained(ac, output, 0.8, 1.2, (body) => {
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 320; lp.Q.value = 0.6;
    const ng = ac.createGain(); ng.gain.value = 0.5;
    const n = loopNoise(ac, lp, 3, 21); lp.connect(ng).connect(body);
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 6;
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.11;
    const lfoG = ac.createGain(); lfoG.gain.value = 500;
    lfo.connect(lfoG).connect(bp.frequency);
    const wg = ac.createGain(); wg.gain.value = 0.06;
    const w = loopNoise(ac, bp, 2, 33); bp.connect(wg).connect(body);
    lfo.start();
    return stopAll(n, w, lfo);
  }));

  // --- Old house interior: still warm room tone.
  audio.define("room", ({ audioContext: ac, output }) => sustained(ac, output, 0.6, 0.9, (body) => {
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 200;
    const ng = ac.createGain(); ng.gain.value = 0.35;
    const n = loopNoise(ac, lp, 2, 43); lp.connect(ng).connect(body);
    const hum = ac.createOscillator(); hum.type = "sine"; hum.frequency.value = 118;
    const hg = ac.createGain(); hg.gain.value = 0.02;
    hum.connect(hg).connect(body); hum.start();
    return stopAll(n, hum);
  }));

  // --- Teacup set on wood.
  audio.define("clink", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const osc = ac.createOscillator(); osc.type = "sine"; osc.frequency.value = 2300;
    const g = ac.createGain();
    env(g.gain, t, [[0, 0.4], [0.02, 0.3], [0.18, 0.0001]]);
    osc.connect(g).connect(output);
    const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1800;
    const ng = ac.createGain(); env(ng.gain, t, [[0, 0.2], [0.05, 0.0001]]);
    const n = loopNoise(ac, hp, 0.2, 8); hp.connect(ng).connect(output);
    osc.start(t); osc.stop(t + 0.25);
    return stopAll(osc, n);
  });

  // --- Safe door: scrape, clunk, ring-off.
  audio.define("safe", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 700; bp.Q.value = 2.5;
    const ng = ac.createGain(); env(ng.gain, t, [[0, 0.25], [0.3, 0.06], [0.55, 0.0001]]);
    const n = loopNoise(ac, bp, 0.6, 9); bp.connect(ng).connect(output);
    const osc = ac.createOscillator(); osc.type = "square"; osc.frequency.value = 320;
    const g = ac.createGain(); env(g.gain, t + 0.3, [[0, 0.22], [0.03, 0.1], [0.25, 0.0001]]);
    osc.connect(g).connect(output); osc.start(t + 0.3); osc.stop(t + 0.75);
    return stopAll(n, osc);
  });

  // --- Phone payment beeps.
  audio.define("phone", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const osc = ac.createOscillator(); osc.type = "square"; osc.frequency.value = 1560;
    const g = ac.createGain();
    env(g.gain, t, [[0, 0.16], [0.1, 0.16], [0.12, 0.0001], [0.24, 0.16], [0.34, 0.16], [0.38, 0.0001]]);
    osc.connect(g).connect(output); osc.start(t); osc.stop(t + 0.5);
    return stopAll(osc);
  });

  // --- CNC lathe: servo whine with grinding contact, runs continuously.
  audio.define("cnc", ({ audioContext: ac, output }) => sustained(ac, output, 0.8, 1.0, (body) => {
    const saw = ac.createOscillator(); saw.type = "sawtooth"; saw.frequency.value = 380;
    const vib = ac.createOscillator(); vib.frequency.value = 2.3;
    const vibG = ac.createGain(); vibG.gain.value = 24;
    vib.connect(vibG).connect(saw.frequency);
    const sg = ac.createGain(); sg.gain.value = 0.07;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1400;
    saw.connect(lp).connect(sg).connect(body);
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2600; bp.Q.value = 1.8;
    const am = ac.createOscillator(); am.frequency.value = 7.1;
    const amG = ac.createGain(); amG.gain.value = 0.05;
    const ng = ac.createGain(); ng.gain.value = 0.06;
    am.connect(amG).connect(ng.gain);
    const n = loopNoise(ac, bp, 2, 61); bp.connect(ng).connect(body);
    saw.start(); vib.start(); am.start();
    return stopAll(saw, vib, am, n);
  }));

  // --- Cutting sparks: high crackle burst.
  audio.define("spark", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 3400;
    const g = ac.createGain();
    env(g.gain, t, [[0, 0.28], [0.06, 0.12], [0.12, 0.3], [0.2, 0.08], [0.42, 0.0001]]);
    const n = loopNoise(ac, hp, 0.5, 71); hp.connect(g).connect(output);
    return stopAll(n);
  });

  // --- Tool unscrewed and set down.
  audio.define("clank", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const o1 = ac.createOscillator(); o1.type = "square"; o1.frequency.value = 820;
    const o2 = ac.createOscillator(); o2.type = "square"; o2.frequency.value = 1237;
    const g = ac.createGain(); env(g.gain, t, [[0, 0.25], [0.05, 0.12], [0.4, 0.0001]]);
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200;
    o1.connect(lp); o2.connect(lp); lp.connect(g).connect(output);
    o1.start(t); o2.start(t); o1.stop(t + 0.5); o2.stop(t + 0.5);
    return stopAll(o1, o2);
  });

  // --- Heavy workshop door closing somewhere far away.
  audio.define("door", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const osc = ac.createOscillator(); osc.type = "sine"; osc.frequency.value = 68;
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.3);
    const g = ac.createGain(); env(g.gain, t, [[0, 0.5], [0.35, 0.0001]]);
    osc.connect(g).connect(output);
    const bp = ac.createBiquadFilter(); bp.type = "lowpass"; bp.frequency.value = 500;
    const ng = ac.createGain(); env(ng.gain, t, [[0, 0.2], [0.2, 0.0001]]);
    const n = loopNoise(ac, bp, 0.3, 17); bp.connect(ng).connect(output);
    osc.start(t); osc.stop(t + 0.45);
    return stopAll(osc, n);
  });

  // --- Basement: cold, dead, low room tone.
  audio.define("basement", ({ audioContext: ac, output }) => sustained(ac, output, 0.6, 0.9, (body) => {
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 130;
    const ng = ac.createGain(); ng.gain.value = 0.4;
    const n = loopNoise(ac, lp, 2, 77); lp.connect(ng).connect(body);
    return stopAll(n);
  }));

  // --- Pliers / assembly click.
  audio.define("click", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const osc = ac.createOscillator(); osc.type = "triangle"; osc.frequency.value = 2900;
    osc.frequency.exponentialRampToValueAtTime(1800, t + 0.06);
    const g = ac.createGain(); env(g.gain, t, [[0, 0.3], [0.08, 0.0001]]);
    osc.connect(g).connect(output);
    const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 2400;
    const ng = ac.createGain(); env(ng.gain, t, [[0, 0.18], [0.03, 0.0001]]);
    const n = loopNoise(ac, hp, 0.1, 27); hp.connect(ng).connect(output);
    osc.start(t); osc.stop(t + 0.12);
    return stopAll(osc, n);
  });

  // --- Indoor gunshot: violent transient plus long hard-wall reflections.
  audio.define("gunroom", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const conv = ac.createConvolver(); conv.buffer = impulse(ac, 1.4, 2.6);
    const wet = ac.createGain(); wet.gain.value = 0.5;
    conv.connect(wet).connect(output);
    const body = ac.createGain(); body.gain.value = 1;
    body.connect(output); body.connect(conv);
    // muzzle blast: broadband noise slammed down in 90 ms
    const g = ac.createGain(); env(g.gain, t, [[0, 1.0], [0.09, 0.05], [0.35, 0.0001]]);
    const n = loopNoise(ac, g, 0.4, 3); g.connect(body);
    // pressure thump
    const osc = ac.createOscillator(); osc.type = "sine"; osc.frequency.value = 95;
    osc.frequency.exponentialRampToValueAtTime(38, t + 0.18);
    const og = ac.createGain(); env(og.gain, t, [[0, 0.9], [0.2, 0.0001]]);
    osc.connect(og).connect(body);
    osc.start(t); osc.stop(t + 0.3);
    return stopAll(n, osc);
  });

  // --- Post-shot tinnitus, subjective and thin.
  audio.define("ring", ({ audioContext: ac, output }) => sustained(ac, output, 0.15, 2.6, (body) => {
    const osc = ac.createOscillator(); osc.type = "sine"; osc.frequency.value = 3550;
    const g = ac.createGain(); g.gain.value = 0.1;
    osc.connect(g).connect(body); osc.start();
    return stopAll(osc);
  }));

  // --- Knife working fragments out of beef: wet, low, slow.
  audio.define("scrape", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 480; bp.Q.value = 1.4;
    bp.frequency.exponentialRampToValueAtTime(220, t + 1.6);
    const g = ac.createGain(); env(g.gain, t, [[0, 0.001], [0.25, 0.3], [1.5, 0.12], [1.9, 0.0001]]);
    const n = loopNoise(ac, bp, 2, 91); bp.connect(g).connect(output);
    return stopAll(n);
  });

  // --- Earth-to-orbit transition riser ending in a deep release.
  audio.define("riser", ({ audioContext: ac, output }) => sustained(ac, output, 0.4, 0.6, (body) => {
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 240; bp.Q.value = 1.2;
    bp.frequency.exponentialRampToValueAtTime(3200, ac.currentTime + 3.6);
    const g = ac.createGain(); g.gain.value = 0.35;
    const n = loopNoise(ac, bp, 3, 101); bp.connect(g).connect(body);
    return stopAll(n);
  }));

  // --- Suit interior: rhythmic breath through band-passed noise over a faint
  //     life-support hum. Vacuum-safe: everything arrives via the helmet.
  audio.define("breath", ({ audioContext: ac, output }) => sustained(ac, output, 1.0, 1.2, (body) => {
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 620; bp.Q.value = 0.9;
    const breathLfo = ac.createOscillator(); breathLfo.type = "sine"; breathLfo.frequency.value = 0.27;
    const shape = ac.createGain(); shape.gain.value = 0.17;
    const depth = ac.createGain(); depth.gain.value = 0.15;
    breathLfo.connect(depth).connect(shape.gain);
    const n = loopNoise(ac, bp, 3, 111); bp.connect(shape).connect(body);
    const hum = ac.createOscillator(); hum.type = "sine"; hum.frequency.value = 108;
    const hg = ac.createGain(); hg.gain.value = 0.022;
    hum.connect(hg).connect(body);
    breathLfo.start(); hum.start();
    return stopAll(n, breathLfo, hum);
  }));

  // --- Radio squelch.
  audio.define("squelch", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1350; bp.Q.value = 3;
    const g = ac.createGain(); env(g.gain, t, [[0, 0.3], [0.18, 0.08], [0.3, 0.0001]]);
    const n = loopNoise(ac, bp, 0.4, 131); bp.connect(g).connect(output);
    const osc = ac.createOscillator(); osc.type = "square"; osc.frequency.value = 2100;
    const og = ac.createGain(); env(og.gain, t, [[0, 0.08], [0.05, 0.0001]]);
    osc.connect(og).connect(output); osc.start(t); osc.stop(t + 0.1);
    return stopAll(n, osc);
  });

  // --- Fabric: glove stripped off.
  audio.define("cloth", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 900;
    const g = ac.createGain(); env(g.gain, t, [[0, 0.28], [0.3, 0.1], [0.6, 0.0001]]);
    const n = loopNoise(ac, lp, 0.8, 141); lp.connect(g).connect(output);
    return stopAll(n);
  });

  // --- Work-pouch zipper.
  audio.define("zip", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2100; bp.Q.value = 1.6;
    const am = ac.createOscillator(); am.frequency.value = 24;
    const g = ac.createGain(); g.gain.value = 0;
    const depth = ac.createGain(); depth.gain.value = 0.2;
    am.connect(depth).connect(g.gain);
    env(g.gain, t, [[0, 0.0001], [0.1, 0.22], [0.55, 0.0001]]);
    const n = loopNoise(ac, bp, 0.7, 151); bp.connect(g).connect(output);
    am.start(t); am.stop(t + 0.7);
    return stopAll(n, am);
  });

  // --- Scope clamped onto the pistol's magnet rail.
  audio.define("metal", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const osc = ac.createOscillator(); osc.type = "triangle"; osc.frequency.value = 1900;
    osc.frequency.exponentialRampToValueAtTime(900, t + 0.1);
    const g = ac.createGain(); env(g.gain, t, [[0, 0.35], [0.12, 0.05], [0.35, 0.0001]]);
    osc.connect(g).connect(output);
    const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1500;
    const ng = ac.createGain(); env(ng.gain, t, [[0, 0.2], [0.05, 0.0001]]);
    const n = loopNoise(ac, hp, 0.2, 161); hp.connect(ng).connect(output);
    osc.start(t); osc.stop(t + 0.4);
    return stopAll(osc, n);
  });

  // --- Magazine out and in, felt through the suit.
  audio.define("mag", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const mk = (at: number, f: number, level: number) => {
      const osc = ac.createOscillator(); osc.type = "triangle"; osc.frequency.value = f;
      const g = ac.createGain(); env(g.gain, at, [[0, level], [0.07, 0.0001]]);
      osc.connect(g).connect(output); osc.start(at); osc.stop(at + 0.12);
      return osc;
    };
    const a = mk(t, 1500, 0.28);
    const b = mk(t + 0.28, 1100, 0.32);
    return stopAll(a, b);
  });

  // --- Gunshot conducted through the suit: a dull bone-deep knock, no air,
  //     no tail. The vacuum outside stays silent.
  audio.define("shotsuit", ({ audioContext: ac, output }) => {
    const t = ac.currentTime;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 240;
    const g = ac.createGain(); env(g.gain, t, [[0, 0.55], [0.07, 0.12], [0.22, 0.0001]]);
    const n = loopNoise(ac, lp, 0.3, 171); lp.connect(g).connect(output);
    const osc = ac.createOscillator(); osc.type = "sine"; osc.frequency.value = 52;
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.12);
    const og = ac.createGain(); env(og.gain, t, [[0, 0.5], [0.15, 0.0001]]);
    osc.connect(og).connect(output);
    osc.start(t); osc.stop(t + 0.2);
    return stopAll(n, osc);
  });

  // --- Heartbeat while the bullets are in flight.
  audio.define("heart", ({ audioContext: ac, output }) => sustained(ac, output, 0.8, 1.4, (body) => {
    const g = ac.createGain(); g.gain.value = 0;
    g.connect(body);
    const osc = ac.createOscillator(); osc.type = "sine"; osc.frequency.value = 58;
    osc.connect(g); osc.start();
    let beats: number[] = [];
    const schedule = () => {
      const t = ac.currentTime;
      for (const bt of beats) g.gain.cancelScheduledValues(bt);
      beats = [];
      let at = t;
      for (let i = 0; i < 24; i++) {
        g.gain.setValueAtTime(0.0001, at);
        g.gain.linearRampToValueAtTime(0.5, at + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
        g.gain.setValueAtTime(0.0001, at + 0.32);
        g.gain.linearRampToValueAtTime(0.32, at + 0.36);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 0.55);
        beats.push(at); at += 1.05;
      }
    };
    schedule();
    const iv = setInterval(schedule, 6000);
    osc.start();
    return {
      stop() {
        clearInterval(iv);
        try { osc.stop(); } catch { /* stopped */ }
      },
    };
  }));

  // --- His own thruster, heard only through the suit: a low, steady rumble.
  audio.define("motor", ({ audioContext: ac, output }) => sustained(ac, output, 1.2, 2.2, (body) => {
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 190;
    const g = ac.createGain(); g.gain.value = 0.5;
    const n = loopNoise(ac, lp, 2, 181); lp.connect(g).connect(body);
    const sub = ac.createOscillator(); sub.type = "sine"; sub.frequency.value = 42;
    const sg = ac.createGain(); sg.gain.value = 0.14;
    sub.connect(sg).connect(body);
    const wob = ac.createOscillator(); wob.frequency.value = 3.1;
    const wg = ac.createGain(); wg.gain.value = 0.1;
    wob.connect(wg).connect(g.gain);
    sub.start(); wob.start();
    return stopAll(n, sub, wob);
  }));
}
