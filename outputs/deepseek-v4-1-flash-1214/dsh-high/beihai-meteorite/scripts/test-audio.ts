// Headless smoke test for the procedural Web Audio factories using a mock AudioContext.
import { soundCues, registerSoundFactories } from "../src/sounds";

let nonFinite = 0;
function check(v: number, what: string) {
  if (!Number.isFinite(v)) { nonFinite++; console.log("  non-finite", what, v); }
}
class Param {
  value = 0;
  setValueAtTime(v: number, t: number) { check(v, "setValueAtTime"); check(t, "time"); this.value = v; return this; }
  linearRampToValueAtTime(v: number, t: number) { check(v, "linearRamp"); check(t, "time"); this.value = v; return this; }
  exponentialRampToValueAtTime(v: number, t: number) { check(v, "expRamp"); check(t, "time"); if (v === 0) console.log("  ! exp ramp to 0"); this.value = v; return this; }
  cancelScheduledValues(t: number) { check(t, "cancel"); return this; }
  setTargetAtTime(v: number, t: number, c: number) { check(v, "target"); check(t, "time"); check(c, "tc"); return this; }
}
let nodeCount = 0;
class Node {
  id = ++nodeCount;
  gain = new Param(); frequency = new Param(); Q = new Param(); delayTime = new Param(); playbackRate = new Param(); detune = new Param();
  type = ""; buffer: any = null; loop = false; connections = 0; started = 0; stopped = 0;
  connect(d: any) { this.connections++; return d; }
  disconnect() {}
  start(t = 0) { this.started++; check(t, "start"); }
  stop(t = 0) { this.stopped++; check(t, "stop"); }
}
class MockAudioContext {
  currentTime = 0;
  sampleRate = 48000;
  destination = new Node();
  createGain() { return new Node(); }
  createOscillator() { return new Node(); }
  createBiquadFilter() { return new Node(); }
  createConvolver() { return new Node(); }
  createDelay() { return new Node(); }
  createBufferSource() { return new Node(); }
  createBuffer(ch: number, len: number, sr: number) {
    const data = Array.from({ length: ch }, () => new Float32Array(len));
    return { numberOfChannels: ch, length: len, sampleRate: sr, getChannelData: (i: number) => data[i] };
  }
  createDynamicsCompressor() { return new Node(); }
}
type Factory = (ctx: any) => any;
const registered = new Map<string, Factory>();
const bus: any = { define(name: string, fn: Factory) { registered.set(name, fn); } };
registerSoundFactories(bus);
console.log(`registered factories: ${registered.size}; cues: ${soundCues.length}`);
let fail = 0;
for (const cue of soundCues) {
  const fn = registered.get(cue.sound);
  if (!fn) { console.log("  ! missing factory", cue.sound); fail++; continue; }
  for (const mode of cue.sustain ? ["start", "mid"] : ["start"]) {
    const ac = new MockAudioContext();
    const offset = mode === "mid" ? (cue.end - cue.start) * 0.55 : 0;
    try {
      const h = fn({ audioContext: ac, output: new Node(), cue, offset });
      if (!h || typeof h.stop !== "function") { console.log(`  ! ${cue.id} returned no stop handle`); fail++; }
      else h.stop();
      const active = nodeCount;
      void active;
      if (nodeCount < 2) { console.log(`  ! ${cue.id} created almost no nodes`); fail++; }
    } catch (e) {
      console.log(`  ! ${cue.id} (${cue.sound}, ${mode}) threw:`, e);
      fail++;
    }
    break; // only one iteration needed for node check; test mid separately below
  }
  if (cue.sustain) {
    const ac = new MockAudioContext();
    const offset = (cue.end - cue.start) * 0.55;
    try {
      const h = fn({ audioContext: ac, output: new Node(), cue, offset });
      if (!h || typeof h.stop !== "function") { console.log(`  ! ${cue.id} mid returned no stop handle`); fail++; }
      else h.stop();
    } catch (e) {
      console.log(`  ! ${cue.id} (${cue.sound}, mid) threw:`, e);
      fail++;
    }
  }
}
console.log(`failures: ${fail}; non-finite params: ${nonFinite}; total mock nodes: ${nodeCount}`);
if (fail || nonFinite) process.exitCode = 1;
