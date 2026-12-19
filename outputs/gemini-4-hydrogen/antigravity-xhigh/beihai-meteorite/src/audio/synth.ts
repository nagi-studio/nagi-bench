import type { SoundFactoryContext, SoundHandle, WebAudioCueBus } from "@agentbench/cinematic-player";

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createNoiseBuffer(ac: AudioContext, seconds: number, seed = 42): AudioBuffer {
  const length = Math.max(1, Math.floor(ac.sampleRate * seconds));
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  const rng = createSeededRandom(seed);
  for (let i = 0; i < length; i++) {
    data[i] = rng() * 2 - 1;
  }
  return buffer;
}

function createConcreteImpulse(ac: AudioContext, seconds = 1.25): AudioBuffer {
  const length = Math.floor(ac.sampleRate * seconds);
  const buffer = ac.createBuffer(2, length, ac.sampleRate);
  const rng = createSeededRandom(901);
  const tapsMs = [7, 13, 21, 31, 44, 61];
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / ac.sampleRate;
      const decay = Math.exp(-t * 4.4);
      data[i] = (rng() * 2 - 1) * decay * 0.42;
    }
    for (const ms of tapsMs) {
      const idx = Math.floor(((ms + ch * 2.5) / 1000) * ac.sampleRate);
      if (idx < length) data[idx] += (rng() > 0.3 ? 0.55 : -0.45);
    }
  }
  return buffer;
}

function createBreathLoopBuffer(ac: AudioContext): AudioBuffer {
  const cycleSec = 4.2;
  const length = Math.floor(ac.sampleRate * cycleSec);
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  const rng = createSeededRandom(314);
  let lp1 = 0;
  let lp2 = 0;

  for (let i = 0; i < length; i++) {
    const t = i / ac.sampleRate;
    const white = rng() * 2 - 1;
    // Two-stage lowpass for soft air turbulence inside helmet
    lp1 += (white - lp1) * 0.08;
    lp2 += (lp1 - lp2) * 0.14;

    let env = 0;
    if (t < 1.55) {
      // Inhale
      env = Math.sin((t / 1.55) * Math.PI) * 0.42;
    } else if (t >= 1.95 && t < 3.75) {
      // Exhale
      env = Math.sin(((t - 1.95) / 1.8) * Math.PI) * 0.34;
    }
    // Ultra-quiet constant life-support circulation hum
    const fan = Math.sin(2 * Math.PI * 172 * t) * 0.025;
    data[i] = lp2 * env + fan;
  }
  return buffer;
}

function createCourtyardLoopBuffer(ac: AudioContext): AudioBuffer {
  const cycleSec = 4.0;
  const length = Math.floor(ac.sampleRate * cycleSec);
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  const rng = createSeededRandom(777);
  let room = 0;

  for (let i = 0; i < length; i++) {
    const t = i / ac.sampleRate;
    room += (rng() * 2 - 1 - room) * 0.015;
    let tick = 0;
    // Gentle antique wooden clock tick every 1.0s
    const beat = t % 1.0;
    if (beat < 0.014) {
      const pitch = Math.floor(t) % 2 === 0 ? 1150 : 880;
      tick = Math.sin(2 * Math.PI * pitch * beat) * Math.exp(-beat * 260) * 0.18;
    }
    data[i] = room * 0.18 + tick;
  }
  return buffer;
}

export function registerProceduralAudio<Context>(bus: WebAudioCueBus<Context>): void {
  let cachedNoise: AudioBuffer | undefined;
  let cachedConcreteIR: AudioBuffer | undefined;
  let cachedBreath: AudioBuffer | undefined;
  let cachedCourtyard: AudioBuffer | undefined;

  const ensureBuffers = (ac: AudioContext) => {
    cachedNoise ??= createNoiseBuffer(ac, 3.0, 42);
    cachedConcreteIR ??= createConcreteImpulse(ac, 1.3);
    cachedBreath ??= createBreathLoopBuffer(ac);
    cachedCourtyard ??= createCourtyardLoopBuffer(ac);
    return {
      noise: cachedNoise,
      concreteIR: cachedConcreteIR,
      breath: cachedBreath,
      courtyard: cachedCourtyard,
    };
  };

  // 1. Courtyard museum room tone + wooden clock
  bus.define("amb_courtyard", ({ audioContext: ac, output, offset }: SoundFactoryContext): SoundHandle => {
    const { courtyard } = ensureBuffers(ac);
    const src = ac.createBufferSource();
    src.buffer = courtyard;
    src.loop = true;

    const filter = ac.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1800;

    const gain = ac.createGain();
    const now = ac.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.75, now + 0.35);

    src.connect(filter).connect(gain).connect(output);
    src.start(now, offset % courtyard.duration);
    return { stop: () => { try { src.stop(); } catch {} } };
  });

  // 2. Tea pour
  bus.define("tea_pour", ({ audioContext: ac, output, offset, cue }: SoundFactoryContext): SoundHandle => {
    const remaining = Math.max(0.1, cue.end - cue.start - offset);
    const { noise } = ensureBuffers(ac);
    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 4.5;
    const now = ac.currentTime;
    bp.frequency.setValueAtTime(750 + offset * 280, now);
    bp.frequency.exponentialRampToValueAtTime(1950, now + remaining);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.45, now + 0.2);
    g.gain.setValueAtTime(0.45, now + Math.max(0.25, remaining - 0.3));
    g.gain.exponentialRampToValueAtTime(0.001, now + remaining);

    src.connect(bp).connect(g).connect(output);
    src.start(now, offset % noise.duration);
    src.stop(now + remaining + 0.05);
    return { stop: () => { try { src.stop(); } catch {} } };
  });

  // 3. CNC Lathe whir + sparks cutting iron meteorite
  bus.define("lathe_whir", ({ audioContext: ac, output, offset }: SoundFactoryContext): SoundHandle => {
    const { noise } = ensureBuffers(ac);
    const now = ac.currentTime;

    const motor = ac.createOscillator();
    motor.type = "sawtooth";
    motor.frequency.setValueAtTime(116, now);

    const motor2 = ac.createOscillator();
    motor2.type = "triangle";
    motor2.frequency.setValueAtTime(232, now);

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 440;

    const motorGain = ac.createGain();
    motorGain.gain.setValueAtTime(0.001, now);
    motorGain.gain.linearRampToValueAtTime(0.32, now + 0.25);

    const hiss = ac.createBufferSource();
    hiss.buffer = noise;
    hiss.loop = true;

    const sparkBp = ac.createBiquadFilter();
    sparkBp.type = "bandpass";
    sparkBp.frequency.value = 3400;
    sparkBp.Q.value = 1.8;

    const lfo = ac.createOscillator();
    lfo.frequency.value = 4.2;
    const lfoGain = ac.createGain();
    lfoGain.gain.value = 0.14;

    const sparkGain = ac.createGain();
    sparkGain.gain.value = 0.2;
    lfo.connect(lfoGain).connect(sparkGain.gain);

    motor.connect(lp);
    motor2.connect(lp);
    lp.connect(motorGain).connect(output);

    hiss.connect(sparkBp).connect(sparkGain).connect(output);

    motor.start(now);
    motor2.start(now);
    lfo.start(now);
    hiss.start(now, offset % noise.duration);

    return {
      stop: () => {
        try { motor.stop(); } catch {}
        try { motor2.stop(); } catch {}
        try { lfo.stop(); } catch {}
        try { hiss.stop(); } catch {}
      },
    };
  });

  // 4. Bristle brush sweeping iron dust clean
  bus.define("brush_sweep", ({ audioContext: ac, output, offset, cue }: SoundFactoryContext): SoundHandle => {
    const remaining = Math.max(0.1, cue.end - cue.start - offset);
    const { noise } = ensureBuffers(ac);
    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2600;
    bp.Q.value = 1.1;

    const now = ac.currentTime;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.45, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, now + remaining);

    src.connect(bp).connect(g).connect(output);
    src.start(now, offset % noise.duration);
    src.stop(now + remaining + 0.04);
    return { stop: () => { try { src.stop(); } catch {} } };
  });

  // 5. Damp basement electrical mains hum
  bus.define("basement_hum", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const o1 = ac.createOscillator();
    o1.type = "sine";
    o1.frequency.value = 50;
    const o2 = ac.createOscillator();
    o2.type = "triangle";
    o2.frequency.value = 100;

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 180;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.38, now + 0.2);

    o1.connect(lp);
    o2.connect(lp);
    lp.connect(g).connect(output);
    o1.start(now);
    o2.start(now);
    return {
      stop: () => {
        try { o1.stop(); } catch {}
        try { o2.stop(); } catch {}
      },
    };
  });

  // 6. Pliers gripping & pulling caseless bullet tip
  bus.define("pliers_pull", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1600, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.09);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.35, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(g).connect(output);
    osc.start(now);
    osc.stop(now + 0.16);
    return { stop: () => { try { osc.stop(); } catch {} } };
  });

  // 7. Loading 4 cartridges into magazine + solid lock clack
  bus.define("mag_load", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const oscs: OscillatorNode[] = [];
    const offsets = [0, 0.28, 0.56, 0.84, 1.35];
    offsets.forEach((dt, idx) => {
      const osc = ac.createOscillator();
      osc.type = "square";
      const isLock = idx === offsets.length - 1;
      osc.frequency.setValueAtTime(isLock ? 520 : 1280 + idx * 80, now + dt);
      osc.frequency.exponentialRampToValueAtTime(isLock ? 180 : 480, now + dt + 0.045);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.setValueAtTime(isLock ? 0.55 : 0.34, now + dt);
      g.gain.exponentialRampToValueAtTime(0.001, now + dt + (isLock ? 0.09 : 0.045));
      osc.connect(g).connect(output);
      osc.start(now + dt);
      osc.stop(now + dt + 0.1);
      oscs.push(osc);
    });
    return {
      stop: () => {
        for (const o of oscs) {
          try { o.stop(); } catch {}
        }
      },
    };
  });

  // 8. Deafening indoor basement 7.62mm pistol shot + concrete reverberation
  bus.define("basement_gunshot", ({ audioContext: ac, output, offset }: SoundFactoryContext): SoundHandle => {
    const { noise, concreteIR } = ensureBuffers(ac);
    const now = ac.currentTime;

    const dry = ac.createGain();
    dry.gain.value = 0.68;
    const wet = ac.createGain();
    wet.gain.value = 0.65;

    const convolver = ac.createConvolver();
    convolver.buffer = concreteIR;

    // Sharp transient crack
    const burst = ac.createBufferSource();
    burst.buffer = noise;
    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(2800, now);
    bp.frequency.exponentialRampToValueAtTime(220, now + 0.12);
    bp.Q.value = 0.7;

    const burstGain = ac.createGain();
    burstGain.gain.setValueAtTime(offset < 0.05 ? 0.9 : 0.001, now);
    burstGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    // Chest thump body
    const punch = ac.createOscillator();
    punch.type = "sine";
    punch.frequency.setValueAtTime(160, now);
    punch.frequency.exponentialRampToValueAtTime(38, now + 0.11);
    const punchGain = ac.createGain();
    punchGain.gain.setValueAtTime(offset < 0.05 ? 0.75 : 0.001, now);
    punchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    burst.connect(bp).connect(burstGain);
    punch.connect(punchGain);

    burstGain.connect(dry).connect(output);
    punchGain.connect(dry);

    burstGain.connect(convolver).connect(wet).connect(output);
    punchGain.connect(convolver);

    burst.start(now);
    burst.stop(now + 0.2);
    punch.start(now);
    punch.stop(now + 0.18);

    return {
      stop: () => {
        try { burst.stop(); } catch {}
        try { punch.stop(); } catch {}
      },
    };
  });

  // 9. Crushed meteorite gravel clinking into palm / stones onto table
  bus.define("gravel_pour", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const oscs: OscillatorNode[] = [];
    const rng = createSeededRandom(555);
    for (let i = 0; i < 11; i++) {
      const dt = i * 0.065 + rng() * 0.025;
      const osc = ac.createOscillator();
      osc.type = "triangle";
      const freq = 2400 + rng() * 2600;
      osc.frequency.setValueAtTime(freq, now + dt);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + dt + 0.035);
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.setValueAtTime(0.24, now + dt);
      g.gain.exponentialRampToValueAtTime(0.001, now + dt + 0.04);
      osc.connect(g).connect(output);
      osc.start(now + dt);
      osc.stop(now + dt + 0.045);
      oscs.push(osc);
    }
    return {
      stop: () => {
        for (const o of oscs) {
          try { o.stop(); } catch {}
        }
      },
    };
  });

  // 10. Base One airlock depressurization ramping down into vacuum silence
  bus.define("airlock_cycle", ({ audioContext: ac, output, offset, cue }: SoundFactoryContext): SoundHandle => {
    const remaining = Math.max(0.2, cue.end - cue.start - offset);
    const { noise } = ensureBuffers(ac);
    const now = ac.currentTime;

    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(Math.max(120, 3200 - offset * 850), now);
    lp.frequency.exponentialRampToValueAtTime(85, now + remaining);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.55, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + remaining);

    src.connect(lp).connect(g).connect(output);
    src.start(now, offset % noise.duration);
    src.stop(now + remaining + 0.05);
    return { stop: () => { try { src.stop(); } catch {} } };
  });

  // 11. Spacesuit internal helmet breathing & micro-fan hum
  bus.define("suit_breath", ({ audioContext: ac, output, offset }: SoundFactoryContext): SoundHandle => {
    const { breath } = ensureBuffers(ac);
    const src = ac.createBufferSource();
    src.buffer = breath;
    src.loop = true;

    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 390;
    bp.Q.value = 0.85;

    const now = ac.currentTime;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.85, now + 0.4);

    src.connect(bp).connect(g).connect(output);
    src.start(now, offset % breath.duration);
    return { stop: () => { try { src.stop(); } catch {} } };
  });

  // 12. EVA wrist bearing ring unlocking in suit
  bus.define("glove_unlock", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const ring = ac.createOscillator();
    ring.type = "triangle";
    ring.frequency.setValueAtTime(340, now);
    ring.frequency.exponentialRampToValueAtTime(140, now + 0.14);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    ring.connect(g).connect(output);
    ring.start(now);
    ring.stop(now + 0.2);
    return { stop: () => { try { ring.stop(); } catch {} } };
  });

  // 13. Magnetic lock / magazine swap / mechanical latch (bone-conducted)
  bus.define("mag_snap", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const click = ac.createOscillator();
    click.type = "square";
    click.frequency.setValueAtTime(840, now);
    click.frequency.exponentialRampToValueAtTime(190, now + 0.055);

    const thud = ac.createOscillator();
    thud.type = "sine";
    thud.frequency.setValueAtTime(135, now);
    thud.frequency.exponentialRampToValueAtTime(52, now + 0.09);

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1100;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.48, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    click.connect(lp);
    thud.connect(lp);
    lp.connect(g).connect(output);
    click.start(now);
    thud.start(now);
    click.stop(now + 0.12);
    thud.stop(now + 0.12);
    return {
      stop: () => {
        try { click.stop(); } catch {}
        try { thud.stop(); } catch {}
      },
    };
  });

  // 14. VACUUM GUNSHOT: Zero exterior crack, zero air propagation, ONLY suit-conducted bone thud!
  bus.define("vacuum_shot_internal", ({ audioContext: ac, output }: SoundFactoryContext): SoundHandle => {
    const now = ac.currentTime;
    const body = ac.createOscillator();
    body.type = "sine";
    body.frequency.setValueAtTime(82, now);
    body.frequency.exponentialRampToValueAtTime(28, now + 0.065);

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 175;

    const bodyGain = ac.createGain();
    bodyGain.gain.setValueAtTime(0.68, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    // Subtle dry striker click transmitted through hand bones
    const striker = ac.createOscillator();
    striker.type = "triangle";
    striker.frequency.setValueAtTime(1320, now);
    striker.frequency.exponentialRampToValueAtTime(600, now + 0.012);
    const strikerGain = ac.createGain();
    strikerGain.gain.setValueAtTime(0.11, now);
    strikerGain.gain.exponentialRampToValueAtTime(0.001, now + 0.016);

    body.connect(lp).connect(bodyGain).connect(output);
    striker.connect(strikerGain).connect(output);

    body.start(now);
    striker.start(now);
    body.stop(now + 0.095);
    striker.stop(now + 0.02);
    return {
      stop: () => {
        try { body.stop(); } catch {}
        try { striker.stop(); } catch {}
      },
    };
  });

  // 15. VHF Radio panic static burst & squelch
  bus.define("radio_panic", ({ audioContext: ac, output, offset, cue }: SoundFactoryContext): SoundHandle => {
    const remaining = Math.max(0.2, cue.end - cue.start - offset);
    const { noise } = ensureBuffers(ac);
    const now = ac.currentTime;

    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const bp = ac.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1450;
    bp.Q.value = 1.6;

    const squelch = ac.createOscillator();
    squelch.type = "sine";
    squelch.frequency.setValueAtTime(1650, now);
    const sqGain = ac.createGain();
    sqGain.gain.setValueAtTime(offset < 0.05 ? 0.18 : 0.0001, now);
    sqGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.22, now);
    g.gain.setValueAtTime(0.18, now + Math.max(0.05, remaining - 0.15));
    g.gain.exponentialRampToValueAtTime(0.001, now + remaining);

    src.connect(bp).connect(g).connect(output);
    squelch.connect(sqGain).connect(output);
    src.start(now, offset % noise.duration);
    src.stop(now + remaining + 0.05);
    squelch.start(now);
    squelch.stop(now + 0.09);

    return {
      stop: () => {
        try { src.stop(); } catch {}
        try { squelch.stop(); } catch {}
      },
    };
  });

  // 16. Cold-gas EVA suit thruster vibration inside suit frame
  bus.define("thruster_burn", ({ audioContext: ac, output, offset }: SoundFactoryContext): SoundHandle => {
    const { noise } = ensureBuffers(ac);
    const now = ac.currentTime;
    const src = ac.createBufferSource();
    src.buffer = noise;
    src.loop = true;

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 340;

    const whistle = ac.createOscillator();
    whistle.type = "sine";
    whistle.frequency.value = 610;
    const wg = ac.createGain();
    wg.gain.value = 0.04;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.45, now + 0.3);

    src.connect(lp).connect(g).connect(output);
    whistle.connect(wg).connect(g);
    src.start(now, offset % noise.duration);
    whistle.start(now);
    return {
      stop: () => {
        try { src.stop(); } catch {}
        try { whistle.stop(); } catch {}
      },
    };
  });

  // 17. Minimalist cinematic string/bell harmonic drone (C minor / Dorian)
  bus.define("score_drone", ({ audioContext: ac, output, offset, cue }: SoundFactoryContext): SoundHandle => {
    const remaining = Math.max(0.4, cue.end - cue.start - offset);
    const now = ac.currentTime;
    const freqs = [65.41, 98.0, 155.56, 261.63]; // C2, G2, Eb3, C4
    const oscs: OscillatorNode[] = [];

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(340, now);
    lp.frequency.linearRampToValueAtTime(680, now + Math.min(3.5, remaining * 0.5));

    const env = ac.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.35, now + Math.min(1.2, remaining * 0.35));
    env.gain.setValueAtTime(0.35, now + Math.max(0.2, remaining - 1.4));
    env.gain.exponentialRampToValueAtTime(0.001, now + remaining);

    lp.connect(env).connect(output);

    freqs.forEach((f, idx) => {
      const osc = ac.createOscillator();
      osc.type = idx < 2 ? "sawtooth" : "sine";
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4;
      const voiceGain = ac.createGain();
      voiceGain.gain.value = idx === 0 ? 0.35 : idx === 1 ? 0.25 : 0.14;
      osc.connect(voiceGain).connect(lp);
      osc.start(now);
      osc.stop(now + remaining + 0.05);
      oscs.push(osc);
    });

    return {
      stop: () => {
        for (const o of oscs) {
          try { o.stop(); } catch {}
        }
      },
    };
  });
}
