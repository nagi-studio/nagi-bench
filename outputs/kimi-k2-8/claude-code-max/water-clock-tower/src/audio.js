// All-synthesized audio: no audio files. Water, drum, bell, ticks, and a
// sparse pentatonic score (Karplus-Strong plucks + drone) via Web Audio API.
export function createAudio() {
  let ctx = null;
  let master, comp, started = false;
  let waterGain, droneGain;
  const state = { muted: false, musicOn: true };

  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.55;
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 8;
    comp.attack.value = 0.003; comp.release.value = 0.2;
    master.connect(comp); comp.connect(ctx.destination);

    // water bed: looped filtered noise
    const noise = makeNoise(2.0);
    const src = ctx.createBufferSource();
    src.buffer = noise; src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 950; bp.Q.value = 1.2;
    waterGain = ctx.createGain(); waterGain.gain.value = 0.0;
    src.connect(bp); bp.connect(waterGain); waterGain.connect(master);
    src.start();
    // slow burble LFO on the filter
    const lfo = ctx.createOscillator(); lfo.frequency.value = 2.7;
    const lfoG = ctx.createGain(); lfoG.gain.value = 250;
    lfo.connect(lfoG); lfoG.connect(bp.frequency); lfo.start();

    // low drone (two detuned sines through a lowpass)
    droneGain = ctx.createGain(); droneGain.gain.value = 0.0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
    for (const f of [72, 72.7, 108.2]) {
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const g = ctx.createGain(); g.gain.value = f > 100 ? 0.25 : 0.5;
      o.connect(g); g.connect(lp); o.start();
    }
    lp.connect(droneGain); droneGain.connect(master);

    started = true;
  }

  function makeNoise(sec) {
    const buf = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function env(g, t0, a, peak, dec) {
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0008, t0 + a + dec);
  }

  function drum(force = 1) {
    if (!ctx || state.muted) return;
    const t0 = ctx.currentTime;
    const f0 = 150 + Math.min(force, 30) * 2;
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(f0, t0);
    o.frequency.exponentialRampToValueAtTime(58, t0 + 0.16);
    const g = ctx.createGain();
    env(g, t0, 0.003, Math.min(0.6, 0.24 * force), 0.22);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + 0.3);
    // skin noise
    const n = ctx.createBufferSource(); n.buffer = makeNoise(0.08);
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 700; nf.Q.value = 0.8;
    const ng = ctx.createGain(); env(ng, t0, 0.002, Math.min(0.35, 0.12 * force), 0.06);
    n.connect(nf); nf.connect(ng); ng.connect(master);
    n.start(t0);
  }

  function bell(force = 1) {
    if (!ctx || state.muted) return;
    const t0 = ctx.currentTime;
    const base = 233;
    const partials = [[1, 1, 3.6], [2.02, 0.55, 2.6], [2.74, 0.42, 2.0], [3.76, 0.28, 1.4], [5.43, 0.18, 0.9]];
    const amp = Math.min(0.5, 0.2 * force);
    for (const [ratio, g0, dec] of partials) {
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.value = base * ratio;
      const g = ctx.createGain();
      env(g, t0, 0.002, amp * g0, dec);
      o.connect(g); g.connect(master);
      o.start(t0); o.stop(t0 + dec + 0.1);
    }
    const n = ctx.createBufferSource(); n.buffer = makeNoise(0.03);
    const ng = ctx.createGain(); env(ng, t0, 0.001, amp * 0.5, 0.03);
    n.connect(ng); ng.connect(master); n.start(t0);
  }

  function clack(v = 1) {
    if (!ctx || state.muted) return;
    const t0 = ctx.currentTime;
    const n = ctx.createBufferSource(); n.buffer = makeNoise(0.05);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 1.5;
    const g = ctx.createGain(); env(g, t0, 0.002, Math.min(0.4, 0.18 * v), 0.07);
    n.connect(f); f.connect(g); g.connect(master); n.start(t0);
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(90, t0); o.frequency.exponentialRampToValueAtTime(48, t0 + 0.09);
    const og = ctx.createGain(); env(og, t0, 0.002, Math.min(0.4, 0.16 * v), 0.11);
    o.connect(og); og.connect(master); o.start(t0); o.stop(t0 + 0.16);
  }

  function pluck(freq, vol = 0.24, dur = 2.2) {
    if (!ctx || state.muted || !state.musicOn) return;
    const sr = ctx.sampleRate;
    const N = Math.round(sr / freq);
    const buf = ctx.createBuffer(1, sr * dur, sr);
    const d = buf.getChannelData(0);
    for (let i = 0; i < N; i++) d[i] = Math.random() * 2 - 1;
    for (let i = N; i < d.length; i++) d[i] = 0.996 * 0.5 * (d[i - N] + d[i - N + 1]);
    const s = ctx.createBufferSource(); s.buffer = buf;
    const g = ctx.createGain(); g.gain.value = vol;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3600;
    s.connect(lp); lp.connect(g); g.connect(master);
    s.start();
  }

  // D pentatonic (宫): D F# A B C# across octaves
  const SCALE = [293.66, 369.99, 440, 493.88, 554.37, 587.33, 739.99, 880];
  const score = [
    [0.5, 0, 0.20], [2.6, 2, 0.18], [4.9, 1, 0.16], [7.4, 3, 0.18],
    [9.8, 4, 0.20], [12.4, 2, 0.16], [14.8, 0, 0.18], [17.2, 3, 0.18],
    [19.7, 1, 0.16], [22.2, 4, 0.20], [24.7, 5, 0.18], [27.0, 2, 0.16],
  ];
  let scoreIdx = 0;

  return {
    init,
    get started() { return started; },
    state,
    setMuted(m) { state.muted = m; if (master) master.gain.value = m ? 0 : 0.55; },
    beginFilm(t0) {
      if (!ctx) return;
      waterGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2.5);
      droneGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 4);
      scoreIdx = 0;
    },
    onEvent(e) {
      if (!ctx) return;
      // the escapement release drives the drum jack every beat (报时)
      if (e.type === 'release') { drum(1.2); clack(0.7); }
      if (e.type === 'drum' || e.type === 'drumHit') { drum(e.force ?? 1); }
      if (e.type === 'bell' || e.type === 'bellHit') { bell(e.force ?? 1); }
      if (e.type === 'tick') { clack(0.22); }
    },
    update(simTime) {
      if (!ctx) return;
      // schedule score notes
      while (scoreIdx < score.length && simTime >= score[scoreIdx][0]) {
        const [, deg, vol] = score[scoreIdx];
        pluck(SCALE[deg % SCALE.length], vol);
        scoreIdx++;
      }
    },
  };
}
