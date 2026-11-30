import type { SoundCue } from "@agentbench/cinematic-player";
import { WebAudioCueBus } from "@agentbench/cinematic-player";

const cue = (id: string, sound: string, start: number, end: number, gain = 0.5, sustain = false, group = "sfx"): SoundCue => ({ id, kind: "sound", sound, start, end, gain, sustain, group });

export const soundCues: SoundCue[] = [
  cue("amb-space-open", "spaceDrone", 0, 12, 0.28, true, "ambience"),
  cue("amb-home", "room", 12, 55, 0.24, true, "ambience"),
  cue("tea-cup", "clink", 20.0, 21.0, 0.24),
  cue("meteor-touch", "metalTick", 38.7, 39.3, 0.18),
  cue("amb-cnc", "cnc", 55, 99, 0.25, true, "machinery"),
  cue("servo-1", "servo", 57, 60, 0.3), cue("servo-2", "servo", 76, 79, 0.22),
  cue("collect-bits", "metalRain", 91, 96, 0.16),
  cue("amb-basement", "basement", 99, 132, 0.23, true, "ambience"),
  cue("load-1", "gunClick", 103, 103.4, 0.42), cue("load-2", "gunClick", 105, 105.4, 0.38), cue("load-3", "gunClick", 107, 107.4, 0.4),
  ...[110, 111.2, 112.4, 113.6].map((t, i) => cue(`indoor-shot-${i}`, "indoorGun", t, t + 2.4, 0.62)),
  cue("orbit-broadcast", "radioOpen", 138.6, 139.2, 0.24),
  cue("amb-orbit", "spaceDrone", 132, 342, 0.18, true, "ambience"),
  cue("amb-suit", "breath", 154, 328, 0.32, true, "suit"),
  cue("radio-1", "radioOpen", 198.6, 199.1, 0.2), cue("radio-2", "radioOpen", 206.6, 207.1, 0.2),
  cue("radio-3", "radioOpen", 240.6, 241.1, 0.2),
  cue("glove-release", "suitLatch", 224, 224.6, 0.25), cue("scope-magnet", "gunClick", 247.5, 248, 0.19),
  ...Array.from({ length: 30 }, (_, i) => cue(`vacuum-shot-${i}`, "suitThud", 254 + i * 0.5, 254 + i * 0.5 + 0.18, 0.28, false, "suit")),
  cue("vapor-hit-1", "suitImpact", 280, 281.2, 0.32, false, "suit"),
  cue("vapor-hit-2", "suitImpact", 280.55, 281.8, 0.26, false, "suit"),
  cue("radio-panic", "radioChaos", 285.7, 299, 0.24, true, "suit"),
  cue("return-thrust", "thruster", 310, 328, 0.26, true, "suit"),
  cue("end-tone", "endDrone", 328, 342, 0.26, true, "ambience"),
];

const buffers = new WeakMap<AudioContext, AudioBuffer>();
function noise(ac: AudioContext): AudioBuffer {
  const cached = buffers.get(ac); if (cached) return cached;
  const buffer = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) { const white = Math.random() * 2 - 1; last = last * 0.82 + white * 0.18; data[i] = white * 0.55 + last * 0.45; }
  buffers.set(ac, buffer); return buffer;
}
function stopAll(nodes: AudioScheduledSourceNode[]): void { for (const n of nodes) { try { n.stop(); } catch { /* already stopped */ } } }
function noiseSource(ac: AudioContext, output: AudioNode, offset: number, duration: number, loop = false): AudioBufferSourceNode {
  const n = ac.createBufferSource(); n.buffer = noise(ac); n.loop = loop; n.connect(output); n.start(ac.currentTime, loop ? offset % 2 : 0, loop ? undefined : Math.max(0.01, duration)); return n;
}
function oscillator(ac: AudioContext, output: AudioNode, type: OscillatorType, frequency: number, duration: number): OscillatorNode {
  const o = ac.createOscillator(); o.type = type; o.frequency.value = frequency; o.connect(output); o.start(); o.stop(ac.currentTime + Math.max(0.02, duration)); return o;
}
function impulse(ac: AudioContext): AudioBuffer {
  const length = Math.floor(ac.sampleRate * 1.4); const ir = ac.createBuffer(2, length, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 3.4) * (i < 90 ? 0 : 0.55); }
  return ir;
}

export function registerAudio<T>(audio: WebAudioCueBus<T>): void {
  audio.define("spaceDrone", ({ audioContext: ac, output }) => {
    const filter = ac.createBiquadFilter(); filter.type = "lowpass"; filter.frequency.value = 160; filter.connect(output);
    const g = ac.createGain(); g.gain.value = 0.16; g.connect(filter);
    const a = oscillator(ac, g, "sine", 43, 360); const b = oscillator(ac, g, "sine", 64.5, 360);
    return { stop: () => stopAll([a, b]) };
  });
  audio.define("endDrone", ({ audioContext: ac, output }) => {
    const g = ac.createGain(); const now = ac.currentTime; g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.2, now + 2); g.gain.linearRampToValueAtTime(0.0001, now + 14); g.connect(output);
    const nodes = [oscillator(ac, g, "sine", 55, 14), oscillator(ac, g, "sine", 82.5, 14), oscillator(ac, g, "sine", 110.3, 14)]; return { stop: () => stopAll(nodes) };
  });
  audio.define("room", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 240; const g = ac.createGain(); g.gain.value = 0.09; f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 1, true); return { stop: () => stopAll([n]) };
  });
  audio.define("basement", ({ audioContext: ac, output }) => {
    const g = ac.createGain(); g.gain.value = 0.07; g.connect(output); const n = noiseSource(ac, g, 0, 1, true); const o = oscillator(ac, g, "sine", 59, 360); return { stop: () => stopAll([n, o]) };
  });
  audio.define("clink", ({ audioContext: ac, output }) => {
    const g = ac.createGain(); const now = ac.currentTime; g.gain.setValueAtTime(0.22, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55); g.connect(output); const nodes = [oscillator(ac, g, "sine", 1750, 0.6), oscillator(ac, g, "sine", 2470, 0.6)]; return { stop: () => stopAll(nodes) };
  });
  audio.define("metalTick", ({ audioContext: ac, output }) => {
    const g = ac.createGain(); g.gain.setValueAtTime(0.25, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.22); g.connect(output); const o = oscillator(ac, g, "square", 730, 0.25); return { stop: () => stopAll([o]) };
  });
  audio.define("cnc", ({ audioContext: ac, output, offset }) => {
    const now = ac.currentTime; const g = ac.createGain(); g.gain.value = 0.12; const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 820; f.Q.value = 0.8; f.connect(g).connect(output);
    const n = noiseSource(ac, f, offset, 1, true); const o = oscillator(ac, g, "sawtooth", 118, 360); const o2 = oscillator(ac, g, "square", 237, 360);
    return { stop: () => { g.gain.setTargetAtTime(0.0001, now, 0.03); stopAll([n, o, o2]); } };
  });
  audio.define("servo", ({ audioContext: ac, output }) => {
    const g = ac.createGain(); g.gain.value = 0.08; g.connect(output); const o = ac.createOscillator(); o.type = "square"; o.frequency.setValueAtTime(150, ac.currentTime); o.frequency.exponentialRampToValueAtTime(520, ac.currentTime + 1.5); o.connect(g); o.start(); o.stop(ac.currentTime + 2); return { stop: () => stopAll([o]) };
  });
  audio.define("metalRain", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 1400; const g = ac.createGain(); g.gain.value = 0.09; f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 4.5); return { stop: () => stopAll([n]) };
  });
  audio.define("gunClick", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 900; const g = ac.createGain(); const now = ac.currentTime; g.gain.setValueAtTime(0.32, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09); f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 0.1); return { stop: () => stopAll([n]) };
  });
  audio.define("indoorGun", ({ audioContext: ac, output, offset }) => {
    if (offset > 0.2) return;
    const now = ac.currentTime; const dry = ac.createGain(); const wet = ac.createGain(); dry.gain.value = 0.55; wet.gain.value = 0.34;
    const verb = ac.createConvolver(); verb.buffer = impulse(ac); dry.connect(output); verb.connect(wet).connect(output);
    const g = ac.createGain(); g.gain.setValueAtTime(0.8, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22); g.connect(dry); g.connect(verb);
    const n = noiseSource(ac, g, 0, 0.24); const o = ac.createOscillator(); o.frequency.setValueAtTime(130, now); o.frequency.exponentialRampToValueAtTime(38, now + 0.18); o.connect(g); o.start(); o.stop(now + 0.25);
    return { stop: () => stopAll([n, o]) };
  });
  audio.define("radioOpen", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1900; f.Q.value = 1.8; const g = ac.createGain(); const now = ac.currentTime; g.gain.setValueAtTime(0.12, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.2); f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 0.22); return { stop: () => stopAll([n]) };
  });
  audio.define("breath", ({ audioContext: ac, output, offset }) => {
    const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 640; f.Q.value = 0.7;
    const g = ac.createGain(); g.gain.value = 0.055; const lfo = ac.createOscillator(); lfo.frequency.value = 0.23; const depth = ac.createGain(); depth.gain.value = 0.04; lfo.connect(depth).connect(g.gain); lfo.start(ac.currentTime - offset); f.connect(g).connect(output);
    const n = noiseSource(ac, f, offset, 1, true); return { stop: () => stopAll([n, lfo]) };
  });
  audio.define("suitLatch", ({ audioContext: ac, output }) => {
    const g = ac.createGain(); const now = ac.currentTime; g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3); g.connect(output); const o = oscillator(ac, g, "triangle", 170, 0.32); return { stop: () => stopAll([o]) };
  });
  audio.define("suitThud", ({ audioContext: ac, output }) => {
    const now = ac.currentTime; const g = ac.createGain(); g.gain.setValueAtTime(0.36, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12); const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 230; g.connect(f).connect(output);
    const n = noiseSource(ac, g, 0, 0.13); const o = ac.createOscillator(); o.frequency.setValueAtTime(92, now); o.frequency.exponentialRampToValueAtTime(42, now + 0.1); o.connect(g); o.start(); o.stop(now + 0.13); return { stop: () => stopAll([n, o]) };
  });
  audio.define("suitImpact", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1100; f.Q.value = 0.5; const g = ac.createGain(); const now = ac.currentTime; g.gain.setValueAtTime(0.13, now); g.gain.exponentialRampToValueAtTime(0.0001, now + 0.8); f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 0.85); return { stop: () => stopAll([n]) };
  });
  audio.define("radioChaos", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1600; f.Q.value = 1.3; const g = ac.createGain(); g.gain.value = 0.055; f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 1, true); return { stop: () => stopAll([n]) };
  });
  audio.define("thruster", ({ audioContext: ac, output }) => {
    const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 310; const g = ac.createGain(); g.gain.value = 0.085; f.connect(g).connect(output); const n = noiseSource(ac, f, 0, 1, true); return { stop: () => stopAll([n]) };
  });
}
