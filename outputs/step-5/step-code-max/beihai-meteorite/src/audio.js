function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noiseBuffer(ac, seconds, seed = 1) {
  const length = Math.max(1, Math.floor(ac.sampleRate * seconds));
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  const random = rng(seed);
  for (let i = 0; i < length; i++) data[i] = random() * 2 - 1;
  return buffer;
}

function impulse(ac, seconds, decay, seed = 7) {
  const length = Math.floor(ac.sampleRate * seconds);
  const buffer = ac.createBuffer(2, length, ac.sampleRate);
  const random = rng(seed);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i++) {
      data[i] = (random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return buffer;
}

function oneShot(ac, output, options) {
  const { time = ac.currentTime, duration = 0.4, freq = 120, endFreq = 40, gain = 0.3, type = 'sine', noise = 0, filter = 900, attack = 0.003, reverb = 0, seed = 1 } = options;
  const nodes = [];
  const envelope = ac.createGain();
  envelope.gain.setValueAtTime(0.0001, time);
  envelope.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), time + attack);
  envelope.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  let tail = envelope;
  if (reverb > 0) {
    const convolver = ac.createConvolver();
    convolver.buffer = impulse(ac, Math.min(2.4, duration * 2.2), 2.6, seed);
    const wet = ac.createGain();
    wet.gain.value = reverb;
    envelope.connect(convolver).connect(wet).connect(output);
    tail = envelope;
  } else tail.connect(output);
  const osc = ac.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, time);
  osc.frequency.exponentialRampToValueAtTime(Math.max(10, endFreq), time + duration);
  osc.connect(tail);
  osc.start(time);
  osc.stop(time + duration + 0.03);
  nodes.push(osc);
  if (noise > 0) {
    const src = ac.createBufferSource();
    src.buffer = noiseBuffer(ac, duration + 0.02, seed);
    const bp = ac.createBiquadFilter();
    bp.type = 'lowpass';
    bp.frequency.setValueAtTime(filter, time);
    bp.frequency.exponentialRampToValueAtTime(Math.max(60, filter * 0.22), time + duration);
    const ng = ac.createGain();
    ng.gain.value = noise;
    src.connect(bp).connect(ng).connect(tail);
    src.start(time);
    src.stop(time + duration + 0.02);
    nodes.push(src);
  }
  return nodes;
}

function loopNoise(ac, output, options = {}) {
  const { gain = 0.1, filter = 500, type = 'lowpass', q = 0.7, seed = 3, lfo = 0 } = options;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac, 3, seed);
  src.loop = true;
  const biquad = ac.createBiquadFilter();
  biquad.type = type;
  biquad.frequency.value = filter;
  biquad.Q.value = q;
  const amp = ac.createGain();
  amp.gain.value = gain;
  src.connect(biquad).connect(amp).connect(output);
  src.start();
  const nodes = [src];
  if (lfo > 0) {
    const osc = ac.createOscillator();
    const depth = ac.createGain();
    osc.frequency.value = lfo;
    depth.gain.value = gain * 0.65;
    osc.connect(depth).connect(amp.gain);
    osc.start();
    nodes.push(osc);
  }
  return { stop: () => nodes.forEach((n) => { try { n.stop(); } catch {} }) };
}

export function defineSoundLibrary(audio) {
  audio
    .define('roomTone', ({ audioContext: ac, output }) => {
      const a = loopNoise(ac, output, { gain: 0.055, filter: 420, seed: 13 });
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.frequency.value = 58;
      g.gain.value = 0.018;
      osc.connect(g).connect(output); osc.start();
      return { stop: () => { a.stop(); try { osc.stop(); } catch {} } };
    })
    .define('basement', ({ audioContext: ac, output }) => {
      const a = loopNoise(ac, output, { gain: 0.045, filter: 240, seed: 21 });
      const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'triangle'; osc.frequency.value = 43; g.gain.value = 0.035;
      osc.connect(g).connect(output); osc.start();
      return { stop: () => { a.stop(); try { osc.stop(); } catch {} } };
    })
    .define('machine', ({ audioContext: ac, output }) => {
      const a = loopNoise(ac, output, { gain: 0.12, filter: 1800, type: 'bandpass', q: 1.2, seed: 33 });
      const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'sawtooth'; osc.frequency.value = 116; g.gain.value = 0.022;
      osc.connect(g).connect(output); osc.start();
      return { stop: () => { a.stop(); try { osc.stop(); } catch {} } };
    })
    .define('suit', ({ audioContext: ac, output }) => {
      const a = loopNoise(ac, output, { gain: 0.065, filter: 620, seed: 41, lfo: 0.24 });
      const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'sine'; osc.frequency.value = 74; g.gain.value = 0.014;
      osc.connect(g).connect(output); osc.start();
      return { stop: () => { a.stop(); try { osc.stop(); } catch {} } };
    })
    .define('elevator', ({ audioContext: ac, output }) => {
      const a = loopNoise(ac, output, { gain: 0.08, filter: 180, seed: 51 });
      const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'triangle'; osc.frequency.setValueAtTime(38, ac.currentTime);
      osc.frequency.linearRampToValueAtTime(62, ac.currentTime + 17);
      g.gain.value = 0.04; osc.connect(g).connect(output); osc.start();
      return { stop: () => { a.stop(); try { osc.stop(); } catch {} } };
    })
    .define('escape', ({ audioContext: ac, output }) => loopNoise(ac, output, { gain: 0.13, filter: 1000, type: 'bandpass', q: 0.6, seed: 61 }))
    .define('lowDrone', ({ audioContext: ac, output }) => {
      const osc = ac.createOscillator(); const g = ac.createGain();
      osc.type = 'sine'; osc.frequency.value = 36; g.gain.value = 0.07;
      osc.connect(g).connect(output); osc.start();
      return { stop: () => { try { osc.stop(); } catch {} } };
    })
    .define('tea', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 0.6, freq: 1320, endFreq: 780, gain: 0.10, type: 'sine', reverb: 0.18, seed: 71 }))
    .define('glass', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.8, freq: 2100, endFreq: 1450, gain: 0.06, reverb: 0.3, seed: 72 });
      oneShot(ac, output, { duration: 0.5, freq: 3180, endFreq: 2500, gain: 0.035, reverb: 0.35, seed: 73 });
    })
    .define('stone', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 0.65, freq: 180, endFreq: 62, gain: 0.16, noise: 0.12, filter: 1100, reverb: 0.16, seed: 74 }))
    .define('machineStop', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.1, freq: 210, endFreq: 38, gain: 0.13, type: 'sawtooth', noise: 0.08, filter: 1300, seed: 75 }))
    .define('pliers', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.16, freq: 1850, endFreq: 620, gain: 0.08, type: 'square', reverb: 0.22, seed: 76 });
      oneShot(ac, output, { duration: 0.10, freq: 280, endFreq: 140, gain: 0.07, noise: 0.08, filter: 1800, seed: 77 });
    })
    .define('indoorGun', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.26, freq: 92, endFreq: 28, gain: 0.74, type: 'sine', noise: 0.72, filter: 7200, reverb: 0.78, seed: 81 });
      oneShot(ac, output, { duration: 0.48, freq: 240, endFreq: 54, gain: 0.22, type: 'sawtooth', noise: 0.5, filter: 3400, reverb: 0.9, seed: 82 });
    })
    .define('shell', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 0.75, freq: 1750, endFreq: 640, gain: 0.08, type: 'triangle', reverb: 0.45, seed: 83 }))
    .define('fabric', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.6, freq: 400, endFreq: 100, gain: 0.08, noise: 0.15, filter: 1600, seed: 84 }))
    .define('latch', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.2, freq: 760, endFreq: 310, gain: 0.12, type: 'square', reverb: 0.2, seed: 85 });
      oneShot(ac, output, { duration: 0.32, freq: 105, endFreq: 70, gain: 0.15, noise: 0.12, filter: 900, seed: 86 });
    })
    .define('radio', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.24, freq: 1180, endFreq: 920, gain: 0.035, type: 'sine', seed: 87 });
      oneShot(ac, output, { duration: 0.24, freq: 920, endFreq: 1180, gain: 0.03, type: 'sine', seed: 88 });
    })
    .define('hatch', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.6, freq: 150, endFreq: 46, gain: 0.18, noise: 0.20, filter: 700, reverb: 0.12, seed: 89 }))
    .define('thruster', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.8, freq: 130, endFreq: 52, gain: 0.13, noise: 0.25, filter: 1100, seed: 90 }))
    .define('glove', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.0, freq: 620, endFreq: 180, gain: 0.07, noise: 0.18, filter: 2100, seed: 91 }))
    .define('scope', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.18, freq: 1550, endFreq: 900, gain: 0.08, type: 'square', reverb: 0.1, seed: 92 });
      oneShot(ac, output, { duration: 0.4, freq: 96, endFreq: 72, gain: 0.09, noise: 0.1, filter: 800, seed: 93 });
    })
    .define('magazine', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 0.38, freq: 640, endFreq: 190, gain: 0.10, type: 'square', noise: 0.12, filter: 2400, seed: 94 }))
    .define('vacuumShot', ({ audioContext: ac, output }) => {
      oneShot(ac, output, { duration: 0.30, freq: 78, endFreq: 42, gain: 0.22, type: 'sine', noise: 0.05, filter: 380, seed: 95 });
      oneShot(ac, output, { duration: 0.11, freq: 1300, endFreq: 540, gain: 0.035, type: 'triangle', seed: 96 });
    })
    .define('vacuumBurst', ({ audioContext: ac, output }) => {
      const nodes = [];
      for (let i = 0; i < 10; i++) {
        nodes.push(...oneShot(ac, output, { time: ac.currentTime + i * 0.075, duration: 0.22, freq: 74, endFreq: 40, gain: 0.085, type: 'sine', noise: 0.025, filter: 360, seed: 110 + i }));
      }
      return { stop: () => nodes.forEach((n) => { try { n.stop(); } catch {} }) };
    })
    .define('whoosh', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 11.5, freq: 170, endFreq: 440, gain: 0.065, noise: 0.20, filter: 1300, attack: 2.4, seed: 97 }))
    .define('impactMetal', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.2, freq: 116, endFreq: 34, gain: 0.22, noise: 0.18, filter: 1400, reverb: 0.16, seed: 98 }))
    .define('impactSuit', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 1.3, freq: 64, endFreq: 28, gain: 0.26, noise: 0.12, filter: 440, seed: 99 }))
    .define('depressurize', ({ audioContext: ac, output }) => oneShot(ac, output, { duration: 4.0, freq: 900, endFreq: 120, gain: 0.12, noise: 0.42, filter: 3200, attack: 0.08, seed: 100 }))
    .define('alarm', ({ audioContext: ac, output }) => {
      const nodes = [];
      for (let i = 0; i < 5; i++) {
        nodes.push(...oneShot(ac, output, { time: ac.currentTime + i * 1.8, duration: 0.42, freq: 720, endFreq: 580, gain: 0.035, type: 'square', reverb: 0.18, seed: 101 + i }));
      }
      return { stop: () => nodes.forEach((n) => { try { n.stop(); } catch {} }) };
    });
}
