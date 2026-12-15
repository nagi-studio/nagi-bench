/**
 * main.js — boot sequence and the real-time film loop.
 *
 * The wall clock drives the 30-second storyboard and camera. A fixed-step
 * Rapier world runs in lock-step with it (with catch-up on slow frames), so
 * the mechanisms visible at film time t really are the result of every
 * previous physics step. Physics events (wheel beats, puppet appearances)
 * trigger the matching instrument sounds.
 */
import { Mechanism, CFG, DEG } from './sim/Mechanism.js';
import { Stage } from './render/Stage.js';
import { Soundscape } from './audio/Soundscape.js';
import { UI } from './ui.js';
import { DURATION, CUTS, FLOOR_NAMES } from './timeline.js';

async function boot() {
  const loading = document.getElementById('loading');
  const canvas = document.getElementById('scene');

  // ---- physics world (async because Rapier initialises its WASM module) ----
  const mech = await Mechanism.create();

  // ---- three.js stage ----
  const stage = new Stage(canvas, mech);
  const audio = new Soundscape();
  let filmStart = performance.now();
  let lastFrame = filmStart;
  let physicsAcc = 0;
  let lastT = 0;
  let audioStarted = false;
  let lastReportFloor = 0;
  let reportInfo = { floor: 0, kind: CFG.report.types[0], ext: 0 };
  let autoAudioTried = false;

  const currentFilmTime = () => Math.min(DURATION, Math.max(0, (performance.now() - filmStart) / 1000));

  function computeReportInfo() {
    let best = 0, bestExt = -1;
    for (let i = 0; i < 5; i++) {
      const ext = mech.followers[i].translation().z - CFG.report.restZ;
      if (ext > bestExt) { bestExt = ext; best = i; }
    }
    if (bestExt > 0.1) lastReportFloor = best;
    reportInfo = { floor: lastReportFloor, kind: CFG.report.types[lastReportFloor], ext: bestExt };
    return reportInfo;
  }

  /* ------------------------------ audio glue ------------------------------ */
  async function unlockAudio() {
    if (audioStarted) {
      if (audio.ctx && audio.ctx.state === 'suspended') { try { await audio.ctx.resume(); } catch { /* ignore */ } }
      ui.setAudioState(audioStarted, audio.muted);
      return true;
    }
    const ok = await audio.start(currentFilmTime());
    if (ok) {
      audioStarted = true;
      ui.setAudioState(true, audio.muted);
      audio._bootTime();
    } else {
      ui.setAudioState(false, audio.muted);
    }
    return ok;
  }
  async function onToggleSound() {
    if (!audioStarted) { await unlockAudio(); return; }
    audio.setMuted(!audio.muted);
    ui.setAudioState(true, audio.muted);
  }
  function onReplay() {
    audio.dispose();
    window.location.reload();
  }

  window.addEventListener('pointerdown', () => { unlockAudio(); }, { passive: true });
  window.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter' || e.key === 'm') { e.preventDefault(); unlockAudio(); } });

  const ui = new UI({ stage, audio, onEnableAudio: unlockAudio, onToggleSound, onReplay });
  ui.setAudioState(false, false);

  /* ------------------------------ initial frame ------------------------------ */
  computeReportInfo();
  stage.update(0, 0);
  ui.update(0, reportInfo);
  stage.render();
  // remove the static loader immediately so film time 0 is the real opening frame
  if (loading) loading.remove();

  // try to start procedural audio right away (works in headless preview and
  // in browsers that permit autoplay; otherwise the first tap unlocks it)
  (async () => {
    autoAudioTried = true;
    const ok = await audio.start(0);
    if (ok && !audioStarted) {
      audioStarted = true;
      ui.setAudioState(true, audio.muted);
      audio._bootTime();
    }
  })();

  /* ------------------------------ main loop ------------------------------ */
  let frames = 0, fpsWindowStart = performance.now(), fpsValue = 0;
  function frame(now) {
    const rawDt = Math.min(0.9, Math.max(0, (now - lastFrame) / 1000));
    lastFrame = now;
    const t = Math.min(DURATION, Math.max(0, (now - filmStart) / 1000));

    // 1) fixed-step physics catch-up, with a safety cap so a slow frame can
    //    never spiral. 120 Hz keeps the latch / water contacts crisp.
    physicsAcc += rawDt;
    const maxAcc = 0.85;
    if (physicsAcc > maxAcc) physicsAcc = maxAcc;
    let steps = 0;
    const maxSteps = Math.ceil(maxAcc / CFG.substep) + 2;
    while (physicsAcc >= CFG.substep && steps < maxSteps) {
      mech.step(CFG.substep);
      physicsAcc -= CFG.substep;
      steps += 1;
    }
    if (physicsAcc >= CFG.substep) physicsAcc = 0; // drop tiny backlog

    // 2) collect real simulation events
    const events = mech.drainEvents();

    // 3) audio: schedule plucks ahead and sonify physics events at film time
    if (audioStarted) {
      // narratively important cuts get a soft gong / chime
      for (const c of CUTS) if (lastT < c && t >= c) audio.onCut(c);
      audio.update(t, events);
    }
    // keep HUD audio indicator in sync even if autoplay began late
    if (audioStarted && audio.ctx && audio.ctx.state === 'suspended') {
      audioStarted = false; ui.setAudioState(false, audio.muted);
    }

    // 4) visuals + overlays + render
    stage.update(t, rawDt);
    computeReportInfo();
    ui.update(t, reportInfo);
    stage.render();

    lastT = t;
    frames += 1;
    if (now - fpsWindowStart >= 1000) {
      fpsValue = frames * 1000 / (now - fpsWindowStart);
      frames = 0; fpsWindowStart = now;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // debug / automated inspection hook
  window.__film = {
    mech, stage, audio, ui,
    get time() { return currentFilmTime(); },
    get fps() { return fpsValue; },
    get audioStarted() { return audioStarted; },
    get ticks() { return mech.ticks; },
    get reportInfo() { return reportInfo; },
    restart() { filmStart = performance.now(); lastFrame = filmStart; lastT = 0; },
  };
}

boot().catch((err) => {
  console.error('[水运仪象台] boot failed:', err);
  const loading = document.getElementById('loading');
  if (loading) loading.innerHTML = `<div class="loader-text">启动失败：${String(err && err.message || err)}</div>`;
});
