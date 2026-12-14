import { defineSoundLibrary } from '../src/audio.js';
import { soundCues } from '../src/cues.js';

class Param {
  constructor(value = 0) { this.value = value; }
  setValueAtTime(value) { this.value = value; return this; }
  exponentialRampToValueAtTime(value) { this.value = value; return this; }
  linearRampToValueAtTime(value) { this.value = value; return this; }
  setTargetAtTime(value) { this.value = value; return this; }
}
class Node {
  constructor() { this.gain = new Param(1); this.frequency = new Param(440); this.Q = new Param(1); }
  connect(target) { return target; }
  disconnect() {}
  start() {}
  stop() {}
}
class MockAudioContext {
  constructor() { this.currentTime = 12; this.sampleRate = 48000; this.destination = new Node(); }
  createGain() { return new Node(); }
  createOscillator() { return new Node(); }
  createBufferSource() { return new Node(); }
  createBiquadFilter() { return new Node(); }
  createConvolver() { return new Node(); }
  createBuffer(channels, length, sampleRate) {
    const data = Array.from({ length: channels }, () => new Float32Array(length));
    return { length, sampleRate, getChannelData: (channel) => data[channel] };
  }
}

const factories = new Map();
const audio = { define: (name, factory) => { factories.set(name, factory); return audio; } };
defineSoundLibrary(audio);
const ac = new MockAudioContext();
for (const cue of soundCues) {
  const factory = factories.get(cue.sound);
  if (!factory) throw new Error(`No factory for ${cue.sound}`);
  const output = ac.createGain();
  const handle = factory({ audioContext: ac, output, cue, offset: 0 });
  handle?.stop?.();
}
console.log(`Audio factories exercised: ${factories.size}; cues covered: ${new Set(soundCues.map((c) => c.sound)).size}`);
