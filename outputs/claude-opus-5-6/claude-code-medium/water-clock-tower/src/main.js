import * as THREE from 'three';
import { initPhysics, Machine, DT } from './physics.js';
import { View } from './view.js';
import { Sound } from './audio.js';
import { LITE } from './env.js';
import { DURATION, PREROLL, speedAt, screenAt, cameraAt, shellAt, LINES, ESC_LINES, ESC_T, badgeAt, hush, nearTick, CHAIN, chainAt, Escapement, TAGS, glowAt } from './director.js';
import { JACKS, XJ, ZJ, Y_SH } from './layout.js';
import './style.css';

const $ = (id) => document.getElementById(id);
const stage = $('stage'), cap = $('caption'), chain = $('chain'), title = $('title'), end = $('end');

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NoToneMapping;
stage.appendChild(renderer.domElement);
const cam = new THREE.PerspectiveCamera(36, 16 / 9, 0.3, 140);

const TICK = 1 / 120; // 影片节拍
let machine, view, esc, film = 0, acc = 0, rest = 0, rate = 1, frozen = false, playing = false, last = 0, quality = 1, tier = 0, ms = 0, since = 0, beat = 0, lag = 0, wanted = 0;
const sound = new Sound();

// —— 界面元素 ——
chain.innerHTML = CHAIN.map((c, i) => `${i ? '<i></i>' : ''}<span>${c}</span>`).join('');
const chainEls = [...chain.querySelectorAll('span')], chainArrows = [...chain.querySelectorAll('i')];
const tags = TAGS.map(([a, b, name, sub, anchor, off]) => {
  const el = document.createElement('div');
  el.className = 'tag';
  el.innerHTML = `<svg><line/><circle r="4"/></svg><p><b>${name}</b>${sub ? `<em>${sub}</em>` : ''}</p>`;
  $('tags').appendChild(el);
  return { a, b, anchor, off, el, line: el.querySelector('line'), dot: el.querySelector('circle'), p: el.querySelector('p') };
});

// 摇铃木人背后拨杆与拨牙相遇的位置
const J0 = JACKS[0], PEG_TIP = [XJ + J0.track * Math.sin(J0.psi), Y_SH - J0.tail + 0.02, ZJ + J0.track * Math.cos(J0.psi)];

function setTier(n) {
  tier = wanted = n; since = 0; ms = 0; quality = (LITE ? [1, 1, 0.8, 0.66] : [1, 0.8, 0.62, 0.5])[n];
  renderer.shadowMap.autoUpdate = n === 0; renderer.shadowMap.needsUpdate = true;
  if (n > 1 && view.sun.shadow.mapSize.x > 1024) { view.sun.shadow.map?.dispose(); view.sun.shadow.map = null; view.sun.shadow.mapSize.set(1024, 1024); }
  resize();
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2) * quality);
  renderer.setSize(w, h);
  cam.aspect = w / h;
  cam.setViewOffset(w, h, 0, h * 0.045, w, h); // 主体略上移,给字幕让位
  document.documentElement.style.setProperty('--u', `${Math.min(w / 1280, h / 640)}px`);
}
addEventListener('resize', () => { resize(); if (view) renderer.render(view.scene, cam); });

function reset() {
  machine?.dispose();
  machine = new Machine();
  while (machine.time < PREROLL) machine.step();
  if (view) view.bind(machine); else view = new View(machine);
  view.capture(); view.capture();
  esc = new Escapement();
  film = 0; acc = 0; rest = 0; rate = speedAt(0, 1);
  machine.log = [];
}

const v = new THREE.Vector3();
let lastCap = '';
function overlay(phase) {
  const t = film;
  let text = '';
  for (const [a, b, s] of LINES) if (b && t >= a && t < b) text = s;
  if (t >= ESC_T[0] && t < ESC_T[1]) text = ESC_LINES[phase] || '';
  if (text !== lastCap) {
    lastCap = text;
    cap.classList.toggle('on', !!text);
    if (text) cap.innerHTML = text;
  }
  title.classList.toggle('on', t > 0.3 && t < 2.9);
  const ci = chainAt(t);
  chain.classList.toggle('on', ci >= 0);
  chainEls.forEach((e, i) => { e.classList.toggle('done', i < ci); e.classList.toggle('now', i === ci || ci === 6); });
  chainArrows.forEach((e, i) => e.classList.toggle('done', i < ci));
  const bd = badgeAt(t);
  $('speed').classList.toggle('on', !!bd); if (bd) $('speed').textContent = bd;
  end.classList.toggle('on', t >= DURATION);
  $('bar').style.transform = `scaleX(${Math.min(1, t / DURATION)})`;
  const W = innerWidth, H = innerHeight, u = Math.min(W / 1280, H / 640);
  const cm = view.chainMid, fk = view.forkO.localToWorld(new THREE.Vector3(-0.04, -0.14, -0.3));
  const pt = { fork: [fk.x, fk.y, fk.z], chain: [cm.x, cm.y, cm.z], peg: PEG_TIP };
  for (const g of tags) {
    const on = t >= g.a && t < g.b;
    g.el.classList.toggle('on', on);
    if (!on) continue;
    v.set(...g.anchor({ pt })).project(cam);
    const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
    const px = Math.min(W - 50 * u, Math.max(50 * u, x + g.off[0] * u)), py = Math.min(H - 60 * u, Math.max(40 * u, y + g.off[1] * u));
    g.line.setAttribute('x1', x); g.line.setAttribute('y1', y); g.line.setAttribute('x2', px); g.line.setAttribute('y2', py);
    g.dot.setAttribute('cx', x); g.dot.setAttribute('cy', y);
    g.p.style.left = `${px}px`; g.p.style.top = `${py}px`;
  }
}

const near = (kind, t = film) => nearTick(kind, t);

/** 推进一个固定的影片节拍。片长与物理步数的对应关系因此是确定的,与帧率无关 */
function advance(capture) {
  film += TICK;
  rate += (speedAt(film, esc.phase) - rate) * Math.min(1, TICK * 9);
  acc += TICK * rate;
  while (acc >= DT) {
    acc -= DT;
    if (capture && acc < DT) view.capture();
    machine.step();
    if (capture && acc < DT) view.capture();
    for (const h of machine.hits) {
      if (h.kind === 'fork') { sound.hit('fork', h.v, near('fork')); continue; }
      sound.hit(h.kind, h.v, near(h.kind)); view.flash(h.kind);
      machine.log.push([+film.toFixed(2), h.kind, +h.v.toFixed(1)]);
    }
    if (film > 5) { const p = esc.phase; if (esc.update(machine, film) !== p) machine.log.push([+film.toFixed(2), 'phase', esc.phase]); }
  }
}

/**
 * 软件渲染时一帧可能要画几百毫秒。此时等上一帧真正画完,才更新字幕、推进影片、提交下一帧:
 * 宁可整体放慢,也不让字幕和声音跑到画面前头。
 */
let fence = null, sent = 0, idleUntil = 0;
function stillDrawing(now) {
  const gl = renderer.getContext();
  if (fence) {
    if (gl.clientWaitSync(fence, 0, 0) === gl.TIMEOUT_EXPIRED) return true;
    gl.deleteSync(fence); fence = null; lag = now - sent; idleUntil = now + Math.min(120, lag * 0.25);
    overlay(esc.phase);
    if (frozen) frozen = 2;
  }
  return now < idleUntil || frozen === 2;
}
function draw(now) {
  if (wanted !== tier) setTier(wanted); // 改分辨率会清空画布,所以只在紧接着重画时才切换
  renderer.render(view.scene, cam);
  if (!LITE) { overlay(esc.phase); if (frozen) frozen = 2; return; }
  const gl = renderer.getContext();
  fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); sent = now;
}

function frame() {
  requestAnimationFrame(frame);
  if (frozen === 2) return;
  const now = performance.now(); // 不用 rAF 时间戳:渲染积压时它会落后,甚至早于上次计时
  if (LITE && stillDrawing(now)) return;
  // 影片时间跟随真实时间;偶尔掉帧时物理一次多算几步追上
  const real = Math.min(LITE ? 0.8 : 3, Math.max(0, (now - last) / 1000));
  last = now;
  if (playing && film < DURATION + 30) {
    rest += real;
    while (rest >= TICK) { rest -= TICK; advance(rest < TICK * 3); }
  }
  const t = film + rest;
  cameraAt(t, cam, innerWidth / innerHeight);
  view.setShell(shellAt(t));
  view.setGlow(glowAt(t, esc.phase), Math.min(real, 0.1), t);
  view.setScreen(screenAt(t));
  view.updateWaves(playing ? real : 0, cam);
  view.sync(Math.min(1, (acc + rest * rate) / DT), t);
  draw(now);
  sound.water(hush(t));
  sound.schedule(t, playing);
  // 自适应画质:真实显卡保持高清;帧时间过长(如软件渲染)时逐级降低分辨率与阴影刷新率,保证影片按时推进
  if (playing) {
    ms += ((LITE ? lag : real * 1000) - ms) * 0.2; since++;
    if (tier < 3 && since > 6 && ms > (LITE ? [0, 900, 1800] : [48, 90, 160])[tier]) wanted = tier + 1;
    if (tier) renderer.shadowMap.needsUpdate = ++beat % (tier + 2) === 0;
  }
}

function replay() { frozen = false; sound.hush(); sound.rewind(); reset(); playing = true; last = performance.now(); }

async function unlock() {
  if (!sound.ok || sound.running) return;
  await sound.resume();
  if (!sound.running) return;
  $('hint').classList.remove('on');
  if (film < 5 && film > 0.8) replay();
}

function gpuIdle() {
  const gl = renderer.getContext(), f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  return new Promise((ok) => { const poll = () => (gl.clientWaitSync(f, 0, 0) === gl.TIMEOUT_EXPIRED ? setTimeout(poll, 30) : ok(gl.deleteSync(f))); setTimeout(poll, 0); });
}

async function start() {
  const mk = (window.__marks = {}), M = (n) => (mk[n] = Math.round(performance.now()));
  M('start'); resize();
  sound.warm?.(); M('warm');
  await initPhysics(); M('rapier');
  if (document.fonts?.ready) await document.fonts.ready;
  reset(); M('scene');
  // 预编译着色器,避免开场卡顿
  // 用极小画面把几个关键镜头各画一遍,开演后就不会因为首次编译而顿住
  renderer.setPixelRatio(0.2);
  for (const t of LITE ? [0] : [28, 9, 20, 0]) { view.setShell(shellAt(t)); view.setScreen(screenAt(t)); view.flash('gu'); view.updateWaves(0.4, cam); cameraAt(t, cam, innerWidth / innerHeight); view.sync(1, t); renderer.render(view.scene, cam); }
  view.updateWaves(9, cam);
  resize(); if (LITE) setTier(1);
  renderer.render(view.scene, cam);
  await gpuIdle();
  M('rendered'); document.body.classList.add('ready');
  if (sound.ok) sound.resume().catch(() => {});
  setTimeout(() => { if (sound.ok && !sound.running) $('hint').classList.add('on'); }, 500);
  playing = true; last = performance.now();
  if (location.hash === '#still') { playing = false; frozen = 2; }
  requestAnimationFrame(frame);
}

for (const e of ['pointerdown', 'keydown']) addEventListener(e, unlock);
$('again').addEventListener('click', () => { sound.resume?.(); replay(); });
$('mute').addEventListener('click', () => { sound.setMuted(!sound.muted); $('mute').classList.toggle('off', sound.muted); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { playing = false; sound.pause(); } else { playing = true; last = performance.now(); sound.resume?.(); }
});
// 自检接口:跳到指定时刻(物理照常逐步计算)
window.__film = {
  get t() { return film; }, get audio() { return sound.ok ? sound.c.state : 'none'; }, get settled() { return frozen === 2; }, get machine() { return machine; },
  bench() {
    const g = renderer.getContext(), px = new Uint8Array(4), T = {}, run = (n, f) => { const t = performance.now(); f(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); T[n] = Math.round(performance.now() - t); };
    const draw = () => renderer.render(view.scene, cam);
    run('first', draw); run('full', draw);
    T.tris = renderer.info.render.triangles; T.lines = renderer.info.render.lines; T.calls = renderer.info.render.calls;
    renderer.shadowMap.autoUpdate = false; run('noShadowPass', draw); renderer.shadowMap.autoUpdate = true;
    run('sim1s', () => { for (let i = 0; i < 240; i++) machine.step(); });
    T.programs = renderer.info.programs.map((p) => p.name + ':' + p.cacheKey.length + ':' + p.usedTimes);
    return { ...T, marks: window.__marks };
  },
  /** 离线渲染整条音轨,用来检查峰值与响度 */
  async mixdown() {
    const off = new OfflineAudioContext(2, 44100 * (DURATION + 1), 44100), s = new Sound(off);
    for (const e of s.score) s.play(e, e.t);
    for (const [t, k, v] of machine.log) if (k !== 'phase') s.hit(k, v, near(k, t) * 1, t);
    for (let t = 0; t < DURATION; t += 0.25) s.waterG.gain.setTargetAtTime(hush(t), t, 0.25);
    const b = await off.startRendering(), L = b.getChannelData(0), R = b.getChannelData(1), out = [];
    for (let i = 0; i < DURATION; i++) { let p = 0, q = 0; for (let j = i * 44100; j < (i + 1) * 44100; j++) { p = Math.max(p, Math.abs(L[j]), Math.abs(R[j])); q += L[j] * L[j]; } out.push([i, +p.toFixed(2), +(20 * Math.log10(Math.sqrt(q / 44100))).toFixed(1)]); }
    return out;
  },
  seek(t) {
    if (t < film) reset();
    playing = false; rest = 0;
    while (film < t) advance(true);
    view.setGlow(glowAt(film, esc.phase), 1, film); frozen = 1;
  },
};

start().catch((e) => { console.error(e); $('loading').querySelector('p').textContent = '无法启动 WebGL 或物理引擎:' + e.message; });
