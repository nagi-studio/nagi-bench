import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import './style.css';
import { createWorld } from './world.js';
import { MechanismPhysics, FIXED_DT } from './physics.js';
import { AudioEngine } from './audio.js';
import {
  DURATION, STAGES, RAIL, CALLOUTS, INTRO, FINALE, getCamera, getStage, getCutZ,
} from './timeline.js';

const $ = (s) => document.querySelector(s);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (x, a = 0, b = 1) => {
  const u = clamp((x - a) / (b - a || 1e-6), 0, 1);
  return u * u * (3 - 2 * u);
};
const windowFade = (t, a, b, fi = 0.4, fo = 0.4) => Math.min(smooth(t, a, a + fi), 1 - smooth(t, b - fo, b));

function detectSoftwareFromContext(gl) {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const r = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
    return /SwiftShader|llvmpipe|Software|Basic Render/i.test(String(r));
  } catch { return false; }
}

// tiny helper so we only touch the DOM when a displayed value actually changes
function makeStyleWriter() {
  const cache = new WeakMap();
  return {
    set(el, prop, value) {
      let m = cache.get(el);
      if (!m) { m = {}; cache.set(el, m); }
      if (m[prop] === value) return false;
      m[prop] = value;
      if (prop.startsWith('--')) el.style.setProperty(prop, value);
      else el.style[prop] = value;
      return true;
    },
    cls(el, name, on) {
      const key = `class:${name}`;
      let m = cache.get(el);
      if (!m) { m = {}; cache.set(el, m); }
      if (m[key] === on) return false;
      m[key] = on;
      el.classList.toggle(name, on);
      return true;
    },
  };
}

async function boot() {
  const FLAGS = new URLSearchParams(location.search);
  const likelyHeadless = navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent || '');
  await RAPIER.init();

  // ---------- renderer / scene ----------
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !likelyHeadless,
      powerPreference: 'high-performance',
      alpha: false,
      stencil: false,
      preserveDrawingBuffer: likelyHeadless,
    });
  } catch (err) {
    $('#fallback').hidden = false;
    return;
  }
  const isSoftware = likelyHeadless || detectSoftwareFromContext(renderer.getContext());
  const softPR = FLAGS.has('res') ? Number(FLAGS.get('res')) : 0.75;
  renderer.setPixelRatio(isSoftware ? softPR : Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  const useShadows = !isSoftware || FLAGS.has('shadows');
  renderer.shadowMap.enabled = useShadows;
  renderer.shadowMap.type = isSoftware ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  if (FLAGS.has('noshadow')) renderer.shadowMap.enabled = false;
  $('#scene').appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 180);
  const world = createWorld(scene, renderer);
  if (isSoftware) {
    // softwarerasterised path: same palette, but no shadow pass and slightly calmer warm lights
    world.lights.moon.castShadow = false;
    world.lights.hemi.intensity = 1.05;
    world.lights.moon.intensity = 2.4;
    world.lights.rim.intensity = 1.3;
    world.lights.warmFront.intensity = 1.15;
    world.lights.warmLights.forEach((l) => { l.intensity *= 0.86; });
  }
  world.setCut(getCutZ(0));

  const physics = new MechanismPhysics(RAPIER);
  const audio = new AudioEngine();
  audio.init();

  // ---------- UI construction ----------
  const railNodesEl = $('#rail-nodes');
  const railNodes = RAIL.map((r) => {
    const el = document.createElement('div');
    el.className = 'rail-node';
    el.innerHTML = `<div class="rn-dot">${r.num}</div><div class="rn-label">${r.label}</div>`;
    railNodesEl.appendChild(el);
    return el;
  });
  const progressTicks = $('#progress-ticks');
  for (const st of STAGES.slice(1)) {
    const i = document.createElement('i');
    i.style.left = `${(st.start / DURATION) * 100}%`;
    progressTicks.appendChild(i);
  }
  const coWrap = $('#callout-labels');
  const coSvg = $('#callout-svg');
  const NS = 'http://www.w3.org/2000/svg';
  const coEls = {};
  for (const c of CALLOUTS) {
    const el = document.createElement('div');
    el.className = 'callout' + (c.accent ? ' accent' : '');
    el.innerHTML = `<div class="c-label">${c.label}</div><div class="c-sub">${c.sub}</div>`;
    coWrap.appendChild(el);
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('class', 'leader' + (c.accent ? ' accent' : ''));
    const ring = document.createElementNS(NS, 'circle');
    ring.setAttribute('class', 'dot-ring' + (c.accent ? ' accent' : ''));
    ring.setAttribute('r', '7');
    const core = document.createElementNS(NS, 'circle');
    core.setAttribute('class', 'dot-core' + (c.accent ? ' accent' : ''));
    core.setAttribute('r', '2.6');
    coSvg.appendChild(line); coSvg.appendChild(ring); coSvg.appendChild(core);
    coEls[c.id] = { el, line, ring, core, def: c, vis: false, last: null };
  }

  // static text
  $('#intro-overline').textContent = INTRO.overline;
  $('#intro-title').textContent = INTRO.title;
  $('#intro-subtitle').textContent = INTRO.subtitle;
  $('#intro-small').textContent = INTRO.small;
  $('#intro-question').textContent = INTRO.question;
  $('#intro-credit').textContent = INTRO.credit;
  const chainEl = $('#finale-chain');
  FINALE.chain.forEach((s, i) => {
    if (i > 0) {
      const ar = document.createElement('span'); ar.className = 'fc-arrow'; ar.textContent = '→'; chainEl.appendChild(ar);
    }
    const it = document.createElement('span');
    it.className = 'fc-item' + (i === FINALE.chain.length - 1 ? ' last' : '');
    it.textContent = s; chainEl.appendChild(it);
  });
  $('#finale-title').textContent = FINALE.title;
  $('#finale-sub').textContent = FINALE.sub;
  $('#finale-foot').textContent = FINALE.foot;

  // ---------- element handles / state ----------
  let filmTime = 0;
  let playing = true;
  let uiDirty = true;
  let lastNow = performance.now();
  let sinceRender = 0;
  let lastRenderAt = -1e9;
  let lastStageId = '__init__';
  let lastRailIdx = -2;
  let lastHintShow = null;
  let lastMuteState = null;
  let calloutVisibleCount = 0;

  const introEl = $('#intro');
  const introTitle = $('#intro-title');
  const introSealRow = $('.intro-seal-row');
  const introSubRow = $('.intro-sub-row');
  const introQuestion = $('#intro-question');
  const introCredit = $('#intro-credit');
  const lowerEl = $('#lower');
  const finaleEl = $('#finale');
  const finaleInner = $('.finale-inner');
  const finaleItems = Array.from(chainEl.children);
  const masthead = $('#masthead');
  const railEl = $('#rail');
  const hintEl = $('#sound-hint');
  const fillEl = $('#progress-fill');
  const btnPause = $('#btn-pause');
  const btnSound = $('#btn-sound');
  const btnReplay = $('#btn-replay');
  const W = makeStyleWriter();
  const nf = (x) => x.toFixed(3);

  // ---------- audio / transport ----------
  function startAudioIfAllowed() {
    if (!audio.ctx) return false;
    if (!audio.started && audio.ctx.state === 'running') {
      audio.start(filmTime);
      return true;
    }
    return false;
  }
  function unlockAudio() {
    audio.unlock(filmTime);
    uiDirty = true;
  }
  function setPlaying(p) {
    if (playing === p) return;
    playing = p;
    lastNow = performance.now();
    sinceRender = 0;
    btnPause.classList.toggle('paused', !playing);
    btnPause.setAttribute('aria-label', playing ? '暂停' : '继续播放');
    if (!playing) audio.setSuspended(true);
    else if (isSoftware && audio.ctx && audio.started) {
      // software mode may have slowed the picture clock while paused; resync the score
      audio.restart(filmTime);
      audio.setSuspended(false);
    } else {
      audio.unlock(filmTime);
      audio.setSuspended(false);
      if (audio.ctx && audio.ctx.state === 'running' && !audio.started) audio.start(filmTime);
    }
    uiDirty = true;
  }
  function seek(target) {
    const t = clamp(target, 0, DURATION);
    physics.reset();
    world.resetVisuals();
    const steps = Math.round(t / FIXED_DT);
    for (let i = 0; i < steps; i++) physics._fixedStep(FIXED_DT);
    physics.acc = 0;
    physics.events = [];
    filmTime = t;
    lastNow = performance.now();
    lastStageId = '__init__';
    lastRailIdx = -2;
    uiDirty = true;
    if (audio.ctx && audio.started) {
      const wasPaused = !playing;
      audio.restart(t);
      if (wasPaused) audio.setSuspended(true);
    }
  }
  function replay() {
    seek(0);
    if (!playing) setPlaying(true);
    else audio.unlock(0);
    try { btnReplay.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-360deg)' }], { duration: 550, easing: 'cubic-bezier(.2,.7,.2,1)' }); } catch (e) {}
  }
  audio.debugHooks = null;

  // ---------- callouts ----------
  const tmpV = new THREE.Vector3();
  function updateCallouts(t) {
    const w = window.innerWidth, h = window.innerHeight;
    let visibleCount = 0;
    for (const c of CALLOUTS) {
      const o = coEls[c.id];
      const op = windowFade(t, c.show[0], c.show[1], 0.42, 0.38);
      if (op <= 0.004) {
        if (o.vis) {
          W.set(o.el, 'opacity', '0');
          W.set(o.line, 'opacity', '0');
          W.set(o.ring, 'opacity', '0');
          W.set(o.core, 'opacity', '0');
          o.vis = false; o.last = null;
        }
        continue;
      }
      tmpV.copy(world.cameraAnchors[c.anchor]).project(camera);
      if (tmpV.z > 1 || tmpV.z < -1) {
        if (o.vis) {
          W.set(o.el, 'opacity', '0');
          W.set(o.line, 'opacity', '0');
          W.set(o.ring, 'opacity', '0');
          W.set(o.core, 'opacity', '0');
          o.vis = false; o.last = null;
        }
        continue;
      }
      visibleCount++;
      const x = (tmpV.x * 0.5 + 0.5) * w;
      const y = (-tmpV.y * 0.5 + 0.5) * h;
      const lw = o.el.offsetWidth || 176;
      const lh = o.el.offsetHeight || 54;
      const topSafe = w < 640 ? 108 : 178;
      const lx = clamp(x + c.dx, lw / 2 + 22, w - lw / 2 - 22);
      const ly = clamp(y + c.dy, lh / 2 + topSafe, h - lh / 2 - 148);
      const rightSide = lx >= x;
      const ex = rightSide ? lx - lw / 2 : lx + lw / 2;
      const pulse = 0.9 + 0.15 * Math.sin(t * 4 + x * 0.01);
      const L = o.last;
      if (!o.vis || !L || Math.abs(L.op - op) > 0.004 || Math.abs(L.x - x) > 0.25 || Math.abs(L.y - y) > 0.25 ||
          Math.abs(L.lx - lx) > 0.3 || Math.abs(L.ly - ly) > 0.3 || Math.abs(L.pulse - pulse) > 0.03) {
        W.set(o.el, 'transform', `translate3d(${nf(lx)}px, ${nf(ly)}px, 0) translate(-50%, -50%)`);
        W.set(o.el, 'opacity', nf(op));
        W.set(o.line, 'x1', nf(x)); W.set(o.line, 'y1', nf(y));
        W.set(o.line, 'x2', nf(ex)); W.set(o.line, 'y2', nf(ly));
        W.set(o.line, 'opacity', nf(op));
        W.set(o.ring, 'cx', nf(x)); W.set(o.ring, 'cy', nf(y)); W.set(o.ring, 'r', nf(7 * pulse)); W.set(o.ring, 'opacity', nf(op));
        W.set(o.core, 'cx', nf(x)); W.set(o.core, 'cy', nf(y)); W.set(o.core, 'opacity', nf(op));
        o.last = { op, x, y, lx, ly, pulse };
      }
      o.vis = true;
    }
    calloutVisibleCount = visibleCount;
  }

  // ---------- timeline UI ----------
  function updateUI(t) {
    const stage = getStage(t);
    const introOut = 1 - smooth(t, 3.25, 4.15);
    const finIn = smooth(t, 27.75, 28.75);

    // intro
    {
      const titleIn = smooth(t, 0.0, 0.7);
      const titleOut = smooth(t, 3.0, 4.15);
      W.set(introTitle, 'opacity', nf(introOut));
      W.set(introTitle, 'transform', `translate3d(0, ${((1 - titleIn) * 20 - titleOut * 14).toFixed(2)}px, 0)`);
      W.set(introSealRow, 'opacity', nf(smooth(t, 0.0, 0.35) * introOut));
      W.set(introSubRow, 'opacity', nf(smooth(t, 0.05, 0.55) * introOut));
      W.set(introQuestion, 'opacity', nf(smooth(t, 0.3, 0.95) * introOut));
      W.set(introQuestion, 'transform', `translate3d(0, ${((1 - smooth(t, 0.3, 0.95)) * 14).toFixed(2)}px, 0)`);
      W.set(introCredit, 'opacity', nf(smooth(t, 0.1, 0.7) * introOut * 0.9));
      const vis = t < 4.25 ? 'visible' : 'hidden';
      W.set(introEl, 'visibility', vis);
    }

    // masthead & rail
    const chrome = smooth(t, 4.0, 5.1) * (1 - smooth(t, 27.35, 28.05));
    W.set(masthead, 'opacity', nf(chrome));
    W.set(masthead, 'transform', `translate3d(0, ${((1 - smooth(t, 4.0, 5.1)) * -8).toFixed(2)}px, 0)`);
    W.set(railEl, 'opacity', nf(chrome));
    let activeRail = -1;
    if (t >= 4.8 && t < 28.0) {
      const order = ['water', 'escape', 'gears', 'three', 'report'];
      activeRail = Math.max(0, order.indexOf(stage.id));
    }
    if (activeRail !== lastRailIdx) {
      railNodes.forEach((el, i) => {
        el.classList.toggle('active', i === activeRail);
        el.classList.toggle('done', activeRail >= 0 && i < activeRail);
      });
      lastRailIdx = activeRail;
    }

    // lower third
    if (stage.id !== 'intro' && stage.id !== 'finale') {
      const a = windowFade(t, stage.start - 0.1, stage.end, 0.3, 0.32);
      if (stage.id !== lastStageId) {
        $('#lower-num').textContent = stage.num;
        $('#lower-kicker').textContent = stage.kicker;
        $('#lower-title').textContent = stage.title;
        $('#lower-body').textContent = stage.body;
        lastStageId = stage.id;
      }
      W.set(lowerEl, 'opacity', nf(a));
      W.set(lowerEl, 'transform', `translate3d(0, ${((1 - a) * 22).toFixed(2)}px, 0)`);
      W.set(lowerEl, 'visibility', a > 0.002 ? 'visible' : 'hidden');
    } else {
      W.set(lowerEl, 'opacity', '0');
      W.set(lowerEl, 'visibility', 'hidden');
    }

    // finale
    {
      W.set(finaleEl, 'opacity', nf(finIn));
      W.set(finaleEl, 'visibility', finIn > 0.002 ? 'visible' : 'hidden');
      W.set(finaleInner, 'transform', `translate3d(0, ${((1 - smooth(t, 27.8, 29.3)) * 24 + 8).toFixed(2)}px, 0)`);
      finaleItems.forEach((it, i) => {
        W.set(it, 'opacity', nf(smooth(t, 28.0 + i * 0.11, 28.55 + i * 0.11)));
      });
    }

    // progress
    W.set(fillEl, 'width', `${(clamp(t / DURATION, 0, 1) * 100).toFixed(2)}%`);

    // sound hint / mute state
    const ctx = audio.ctx;
    const hintShow = !audio.started && (!ctx || ctx.state !== 'running') && t > 0.5 && t < DURATION;
    if (hintShow !== lastHintShow) {
      hintEl.classList.toggle('show', hintShow);
      lastHintShow = hintShow;
    }
    const muted = audio.muted || (ctx && ctx.state === 'suspended' && !audio.started);
    if (muted !== lastMuteState) {
      btnSound.classList.toggle('muted', !!muted);
      lastMuteState = muted;
    }
  }

  // ---------- interaction ----------
  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest && e.target.closest('button')) return;
    unlockAudio();
  }, { capture: true });
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (e.repeat) return;
      unlockAudio();
      setPlaying(!playing);
    } else if (e.key === 'r' || e.key === 'R') {
      replay();
    } else if (e.key === 'm' || e.key === 'M') {
      toggleMute();
    } else {
      unlockAudio();
    }
  });
  function toggleMute() {
    audio.init();
    audio.unlock(filmTime);
    audio.setMuted(!audio.muted);
    btnSound.classList.toggle('muted', audio.muted);
    uiDirty = true;
  }
  btnSound.addEventListener('click', (e) => { e.stopPropagation(); toggleMute(); });
  btnPause.addEventListener('click', (e) => { e.stopPropagation(); unlockAudio(); setPlaying(!playing); });
  btnReplay.addEventListener('click', (e) => { e.stopPropagation(); replay(); });
  hintEl.addEventListener('click', (e) => { e.stopPropagation(); unlockAudio(); });
  const progressEl = $('#progress');
  progressEl.style.pointerEvents = 'auto';
  progressEl.style.cursor = 'pointer';
  progressEl.title = '点击跳到对应时间';
  progressEl.addEventListener('click', (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * DURATION);
    unlockAudio();
  });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    uiDirty = true;
    lastRenderAt = -1e9;
  });

  // ---------- frame loop ----------
  let fpsSmooth = 60;
  let rafId = 0;
  function frame(now) {
    rafId = requestAnimationFrame(frame);
    const realRaw = Math.max(0.0001, (now - lastNow) / 1000);
    lastNow = now;
    if (playing) {
      // In software-rendered / headless browsers, screenshot capture can stall rAF
      // for many seconds. Cap how far the film can jump in one frame so captures
      // stay spread across the story instead of collapsing onto the final card.
      const step = isSoftware
        ? Math.min(realRaw, 0.65, 0.42 * Math.sqrt(realRaw))
        : Math.min(realRaw, 0.45);
      filmTime = Math.min(DURATION, filmTime + step);
      sinceRender += step;
    }

    // Software WebGL: drive logic + rendering at a calmer cadence so the command
    // queue stays short (headless screenshots and integrated GPUs stay responsive).
    const minFrame = isSoftware && !FLAGS.has('fullrate') ? 74 : 0;
    if (!uiDirty && now - lastRenderAt < minFrame) return;
    const dtSim = playing ? Math.min(1.2, sinceRender) : 0;
    sinceRender = 0;
    lastRenderAt = now;

    // First rendered frame: start the Web Audio score in sync with the picture.
    if (!audio.started) startAudioIfAllowed();

    let events = [];
    if (playing) events = physics.step(dtSim);
    const snap = physics.snapshot();

    // live mechanical SFX driven by physics events
    if (playing && filmTime < DURATION - 0.02) {
      let hadTick = false;
      for (const ev of events) if (ev.type === 'tick') hadTick = true;
      if (hadTick) {
        const tickVol = filmTime < 4.8 ? 0.11 : filmTime < 9.6 ? 0.26 : filmTime < 14.4 ? 0.35 : filmTime < 19.2 ? 0.25 : filmTime < 24.0 ? 0.2 : filmTime < 28.0 ? 0.24 : 0.16;
        audio.playTick(tickVol);
      }
      for (const ev of events) {
        if (ev.type === 'manikin') {
          if (filmTime < 18.9) continue;
          const vol = filmTime < 24.0 ? 0.15 : filmTime < 28.0 ? 0.32 : 0.2;
          audio.playManikin(ev.tier, vol);
        }
      }
    }

    const cam = getCamera(filmTime);
    camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
    camera.lookAt(cam.tgt[0], cam.tgt[1], cam.tgt[2]);
    if (Math.abs(camera.fov - cam.fov) > 0.001) {
      camera.fov = cam.fov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();

    world.setCut(getCutZ(filmTime));
    world.update(snap, dtSim, filmTime, events);
    updateCallouts(filmTime);
    updateUI(filmTime);
    uiDirty = false;

    renderer.render(scene, camera);
    if (realRaw > 0) fpsSmooth = fpsSmooth * 0.92 + (1 / realRaw) * 0.08;
  }

  // debug / self-check hooks (development and automated screenshots)
  window.__film = {
    get time() { return filmTime; },
    get playing() { return playing; },
    get fps() { return fpsSmooth; },
    DURATION, seek, replay, setPlaying,
    physics, world, audio, camera, scene, renderer, isSoftware, cameraFor: getCamera,
    debug() {
      const s = physics.snapshot();
      return {
        t: +filmTime.toFixed(2), fps: +fpsSmooth.toFixed(1), step: s.stepIndex, state: s.escState, fill: +s.fill.toFixed(2),
        torque: +s.torque.toFixed(1), camAngle: +s.camAngle.toFixed(3), wheelPhi: +s.wheelPhi.toFixed(3),
        followers: s.followers.map((f) => +f.travel.toFixed(2)), audio: audio.debugLevel(), software: isSoftware,
      };
    },
  };

  requestAnimationFrame((t) => { lastNow = t; rafId = requestAnimationFrame(frame); });
}

boot().catch((err) => {
  console.error(err);
  const fb = document.getElementById('fallback');
  if (fb) {
    fb.hidden = false;
    fb.querySelector('p').textContent = '启动失败：' + (err?.message || err);
  }
});
