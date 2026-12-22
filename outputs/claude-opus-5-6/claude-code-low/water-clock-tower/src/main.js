import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './style.css';
import * as S from './spec.js';
import { ClockSim } from './sim.js';
import { Director, cameraAt, shellHeight, CAPTIONS, CHAIN, FILM_END } from './director.js';
import { Machine } from './machine.js';
import { buildTower, buildEnvironment, cut } from './tower.js';
import { K } from './kit.js';
import { LITE, unify } from './quality.js';
import { Sound } from './audio.js';

const $ = (id) => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const fade = (t, a, b, i = 0.45, o = 0.45) => clamp((t - a) / i) * clamp((b - t) / o);

/* ---------- 渲染器 ---------- */
const renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: !LITE, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = LITE ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;
renderer.setClearColor(0xe9dcbc, 1);
let dpr = LITE ? 1 : Math.min(window.devicePixelRatio || 1, 2);
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, 1, 0.1, 600);
if (!LITE) { const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.42; }
const hemi = new THREE.HemisphereLight(0xe6f0ea, 0x8a6a44, LITE ? 2.05 : 0.95), sun = new THREE.DirectionalLight(0xffe2b0, 3.1), rim = new THREE.DirectionalLight(0x9fd0dc, 0.7);
sun.castShadow = true; sun.shadow.mapSize.setScalar(LITE ? 1024 : 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(hemi, sun, sun.target, rim, rim.target);
function resize() {
  renderer.setPixelRatio(dpr);
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

/* ---------- 标注 ---------- */
// at：世界坐标锚点（取自刚体位姿）；off：标签相对锚点的屏幕偏移（占画面高的比例）
const labels = [];
function label(html, at, off, on) {
  const el = document.createElement('div');
  el.className = 'label'; el.innerHTML = html; $('labels').append(el);
  const ns = 'http://www.w3.org/2000/svg', line = document.createElementNS(ns, 'line'), dot = document.createElementNS(ns, 'circle');
  dot.setAttribute('r', 4); $('lines').append(line, dot);
  labels.push({ el, line, dot, at, off, on, o: 0 });
}
let sim, director, machine, sound = null, film = 0, playing = false, last = 0;
const P = (name, x, y, z) => () => { const o = machine.pose[name]; return new THREE.Vector3(x, y, z).applyQuaternion(o.q).add(o.p); };
const W = (x, y, z) => () => new THREE.Vector3(x, y, z);
const span = (a, b) => (t) => t > a && t < b;
const mark = (k, d) => (t) => { const m = director.marks; return m[k] !== undefined && t > m[k] && t < (m.lock ?? 99) + d; };
label('平水壶<small>水位恒定</small>', W(3.1, 3.5, -0.4), [0.05, -0.2], span(6.0, 9.6));
label('受水壶<small>共 36 只</small>', () => new THREE.Vector3(1.78, 2.3, -0.16), [0.16, 0.16], span(7.2, 9.9));
label('<i>2</i>铁链拉动天衡', P('beam', 0.45, 0, -0.04), [-0.1, 0.13], mark('chain', 0.9));
label('<i>4</i>水轮转过一格', W(-0.3, 3.45, -0.35), [0.02, 0.17], mark('turn', 0.9));
label('地毂<small>轮轴上的齿轮</small>', W(0, 2.95, 1.15), [-0.2, -0.24], span(17.9, 19.7));
label('立轴<small>天柱</small>', W(0, 3.36, S.SHAFT.z), [0.24, 0.12], span(18.2, 20.6));
label('报时轮<small>昼夜机轮</small>', W(0.9, S.JACK.y, S.JACK.z + 0.3), [0.17, 0.2], span(19.9, 21.3));
label('木人手臂<small>与拨杆同轴</small>', P('arm_drum', 0, 0, S.JACK.z + 1.4), [0.2, -0.24], span(21.5, 23.7));
label('拨牙', () => { // 离击鼓拨杆最近的一枚
  let best = null, bd = 9; const q = machine.pose.jack.q;
  for (let i = 0; i < S.JACK.drumN; i++) { const a = (i / S.JACK.drumN) * Math.PI * 2, v = new THREE.Vector3(Math.sin(a) * S.JACK.drumR, S.JACK.pegY1, Math.cos(a) * S.JACK.drumR).applyQuaternion(q); v.z += S.JACK.z; const d = v.distanceTo(new THREE.Vector3(-0.15, S.JACK.pegY1, S.JACK.z + 1.1)); if (d < bd) { bd = d; best = v; } }
  return best;
}, [-0.28, 0.07], span(21.3, 23.2));
label('击鼓<small>到刻</small>', W(0.2, 4.3, 5.1), [0.2, 0.2], span(23.3, 25.2));
label('时辰牌<small>转到“午”</small>', W(0, 5.18, 4.4), [-0.26, -0.04], span(25.6, 27.3));
label('摇铃<small>时初</small>', P('handbell', 0, -0.12, 0), [-0.17, -0.16], span(24.0, 26.4));
label('敲钟<small>时正</small>', P('bell', 0.05, -0.25, 0.15), [0.12, -0.24], span(27.2, 28.9));
label('浑象<small>星球仪</small>', () => machine.globeC.clone(), [-0.34, 0.02], span(28.9, 30.9));
label('浑仪<small>观星仪</small>', () => machine.armilC.clone(), [0.32, 0.04], span(29.2, 31.0));

$('chain').innerHTML = CHAIN.map(([n], i) => (i ? '<em></em>' : '') + `<span>${n}</span>`).join('');
const chainEls = [...$('chain').children];

/* 讲到哪里，哪里亮：只改材质自发光 */
const mk = () => director.marks, lit = (a, b) => (t) => fade(t, a, b, 0.4, 0.6);
const after = (k) => (t) => (mk()[k] === undefined ? 0 : fade(t, mk()[k], (mk().lock ?? 99) + 0.5, 0.2, 0.7));
const GLOW = [
  [K.scoop, (t) => lit(7.2, 9.4)(t) * 0.5 + after('dip')(t) * 0.25], [K.fork, after('dip')], [K.chain, after('chain')], [K.beam, after('chain')], [K.hook, after('open')], [K.tips, after('turn')],
  [K.shaft, lit(18.2, 21)], [K.gear, (t) => lit(17.4, 20.2)(t) * 0.7], [K.jack, (t) => lit(20.4, 22.6)(t) * 0.6], [K.peg, (t) => lit(17.8, 23.6)(t) * 0.8], [K.tail, lit(21.9, 24.2)], [K.sky, (t) => lit(28.8, 31)(t) * 0.4],
];

/* ---------- 每帧 ---------- */
const v3 = new THREE.Vector3(), a3 = new THREE.Vector3();
function placeCamera(t) {
  const c = cameraAt(t), narrow = clamp(1.6 / camera.aspect, 1, 2.6); // 竖屏时退远
  a3.set(...c.target);
  camera.position.set(...c.pos).sub(a3).multiplyScalar(narrow).add(a3);
  camera.fov = c.fov;
  const sx = 0.2 * (1 - clamp((t - 3.6) / 2)) ** 2 * (t < 6 ? 1 : 0) * innerWidth; // 开场楼身偏右，左侧留给题名
  if (sx > 0.5) camera.setViewOffset(innerWidth, innerHeight, -sx, 0, innerWidth, innerHeight); else camera.clearViewOffset();
  camera.updateProjectionMatrix(); camera.lookAt(a3);
  // 主光跟随镜头方位，保证被讲解的一面总有立体的侧光
  const az = c.az + 0.85, r = clamp(c.dist * 0.95, 5.5, 21);
  sun.target.position.copy(a3); sun.position.set(a3.x + Math.sin(az) * 24, a3.y + 25, a3.z + Math.cos(az) * 24);
  const sc = sun.shadow.camera;
  if (Math.abs(sc.right - r) > 0.02) { sc.left = -r; sc.right = r; sc.top = r; sc.bottom = -r; sc.near = 1; sc.far = 80; sc.updateProjectionMatrix(); }
  sun.shadow.normalBias = 0.004 * r;
  rim.target.position.copy(a3); rim.position.set(a3.x - Math.sin(az) * 10, a3.y + 6, a3.z - Math.cos(az) * 10);
  return c;
}
function drawUI(t, dt) {
  const w = innerWidth, h = innerHeight;
  for (const l of labels) {
    l.o = clamp(l.o + (l.on(t) ? dt : -dt) / 0.3);
    const vis = l.o > 0.01;
    l.el.style.display = l.line.style.display = l.dot.style.display = vis ? '' : 'none';
    if (!vis) continue;
    v3.copy(l.at()).project(camera);
    const x = (v3.x * 0.5 + 0.5) * w, y = (0.5 - v3.y * 0.5) * h, bw = l.el.offsetWidth, bh = l.el.offsetHeight;
    const cx = clamp(x + l.off[0] * h, bw / 2 + 12, w - bw / 2 - 12), cy = clamp(y + l.off[1] * h, h * 0.12, h * 0.8);
    l.el.style.transform = `translate(${cx - bw / 2}px, ${cy - bh / 2}px)`;
    l.el.style.opacity = l.line.style.opacity = l.dot.style.opacity = l.o;
    const ex = clamp(x, cx - bw / 2, cx + bw / 2), ey = cy + (y > cy ? bh / 2 : -bh / 2);
    for (const [k, q] of [['x1', ex], ['y1', ey], ['x2', x], ['y2', y]]) l.line.setAttribute(k, q);
    l.dot.setAttribute('cx', x); l.dot.setAttribute('cy', y);
  }
  const title = fade(t, 0.35, 4.5, 0.8, 0.6);
  $('title').style.opacity = title; $('title').style.transform = `translateX(${(1 - clamp(t / 1.4)) * -14}px)`;
  let cap = CAPTIONS.find((c) => t > c.a && t < c.b);
  const lock = mk().lock;
  if (!cap && lock && t > lock + 0.55 && t < 17.3) cap = { a: lock + 0.55, b: 17.3, text: '立刻又被锁住——水流变成了一拍一拍的<b>“嗒、嗒”</b>' };
  if (!cap && t > 10.1 && t < (mk().dip ?? 12.5)) cap = { a: 10.1, b: mk().dip ?? 99, text: '水轮平时<b>被锁住</b>，等这一斗装满' };
  if (cap) { if ($('caption').dataset.k !== cap.text) { $('caption').innerHTML = cap.text; $('caption').dataset.k = cap.text; } $('caption').style.opacity = fade(t, cap.a, cap.b, 0.3, 0.3); } else $('caption').style.opacity = 0;
  const m = mk(), end = (m.lock ?? 99) + 0.9;
  $('insetA').classList.toggle('on', m.open !== undefined && t > m.open && t < end); $('insetB').classList.toggle('on', m.dip !== undefined && t > m.dip && t < end);
  $('slow').style.opacity = director.phase === 'slow' ? 1 : 0;
  $('chain').style.opacity = fade(t, 5.6, 31.4, 0.6);
  let now = -1; CHAIN.forEach(([, at], i) => { if (t > at) now = i; });
  chainEls.forEach((e, i) => { const n = i >> 1; e.className = i % 2 ? (n < now ? 'on' : '') : n === now && t < 31.4 ? 'on now' : n <= now ? 'on' : ''; });
  $('recap').style.opacity = clamp((t - 31.2) / 0.8);
  $('recap').classList.toggle('live', t > 31.6);
}
/* 擒纵特写插窗：同一场景、同一时刻，换近处的机位再画一遍 */
const insetCam = new THREE.PerspectiveCamera(24, 1, 0.1, 400);
const INSETS = [
  { el: $('insetA'), pos: () => [0.13, 4.47, -3.0], at: () => [0.13, 4.47, -0.3], fov: 13.5, far: 3.12 }, // 天关
  { el: $('insetB'), pos: () => [1.98, 2.62, -3.2], at: () => [2.02, 2.36, -0.2], fov: 16.5, far: 3.4 }, // 格叉
];
function drawInsets(t) {
  const m = mk(), o = fade(t, 11.15, (m.lock ?? 99) + 0.7, 0.4, 0.4);
  for (const n of INSETS) {
    n.el.style.opacity = o; n.el.style.transform = `scale(${0.9 + 0.1 * o})`;
    if (o < 0.25) continue;
    const b = n.el.getBoundingClientRect(), y = innerHeight - b.bottom;
    insetCam.fov = n.fov; insetCam.far = n.far; // 只看前景机构，略去背后杂物
    insetCam.aspect = b.width / b.height; insetCam.updateProjectionMatrix();
    insetCam.position.set(...n.pos()); insetCam.lookAt(...n.at());
    renderer.setScissorTest(true); renderer.setScissor(b.left, y, b.width, b.height); renderer.setViewport(b.left, y, b.width, b.height);
    const auto = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false;
    renderer.render(scene, insetCam);
    renderer.shadowMap.autoUpdate = auto;
  }
  renderer.setScissorTest(false); renderer.setViewport(0, 0, innerWidth, innerHeight);
}
let slowFrames = 0, frames = 0;
let shadowTick = 0;
function render(dt) {
  const alpha = director.advance(film, film > FILM_END ? 60 : 420);
  machine.update(alpha, dt * director.scale);
  cut.constant = shellHeight(film);
  const c = placeCamera(film);
  for (const [m, f] of GLOW) m.emissiveIntensity = clamp(f(film)) * (0.42 + 0.16 * Math.sin(film * 5.2));
  const events = director.takeEvents();
  if (sound && actx.state === 'running') {
    const near = clamp(1.25 - c.dist / 13, 0.1, 1), front = film > 21.5 && film < 28.4 ? 0.45 : 1;
    sound.setWater(clamp(near * near * (film < 10.5 ? 0.2 : film < 17 ? 0.11 : 0.045), 0.012, 0.2));
    sound.schedule(film);
    for (const e of events) if (film - e.film < 0.6) sound.hit(e, ['drum', 'bell', 'ring'].includes(e.type) ? (film > 21 && film < 30 ? 1 : 0.12) : near * front, director.scale);
  }
  if (LITE) { renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = dt === 0 || shadowTick++ % 3 === 0; }
  renderer.render(scene, camera);
  drawInsets(film);
  drawUI(film, dt);
}
function frame(now) {
  requestAnimationFrame(frame);
  if (!playing) return;
  const raw = (now - last) / 1000; last = now;
  const dt = clamp(raw, 0, 1); // 帧率再低，影片也按真实时间前进
  film += dt;
  if (film > FILM_END + 0.5) film = Math.max(FILM_END + 0.5, film);
  render(dt);
  // 画质自适应：持续掉帧时降低分辨率
  frames++;
  if (raw > 0.028) slowFrames++;
  if (frames >= 45 && !LITE) { if (slowFrames > 28 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.8); resize(); } frames = slowFrames = 0; }
}
document.addEventListener('visibilitychange', () => { last = performance.now(); });

/* ---------- 声音：浏览器要求先有一次点击 ---------- */
let actx = null;
function setupSound() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  actx = new AC();
  const sync = () => {
    const on = actx.state === 'running';
    $('sound').classList.toggle('show', !on);
    if (on && !sound) sound = new Sound(actx);
    if (on) sound.seek(film);
  };
  actx.onstatechange = sync;
  if (actx.state === 'running') sync(); else setTimeout(sync, 700);
}
const wake = (e) => {
  if (!actx || actx.state === 'running' || e.target === $('replay')) return;
  actx.resume().then(() => { if (film > 1.2) restart(); });
};
addEventListener('pointerdown', wake);
addEventListener('keydown', wake);
$('replay').addEventListener('click', () => { actx?.resume(); restart(); });

function newSim() {
  sim?.world.free();
  sim = new ClockSim(RAPIER);
  director = new Director(sim);
  if (machine) machine.setSim(sim);
}
function restart() {
  newSim();
  film = 0; last = performance.now();
  for (const l of labels) l.o = 0;
  sound?.seek(0);
}

/* ---------- 启动 ---------- */
await0();
async function await0() {
  await RAPIER.init();
  await new Promise((r) => setTimeout(r, 30));
  newSim();
  machine = new Machine(scene, sim);
  buildTower(scene);
  buildEnvironment(scene);
  unify(scene);
  machine.update(1, 0);
  // 预编译着色器与首帧，避免开场卡顿
  if (!location.search) cut.constant = 6; if (!location.search) for (const t of [0, 13, 24]) { placeCamera(t); renderer.render(scene, camera); }
  setupSound();
  // 调试/抽帧接口：?t=秒 直接跳到某一时刻并停住
  const q = new URLSearchParams(location.search).get('t');
  if (q !== null) {
    $('loading').remove();
    window.__seek = (T) => { film = T; director.advance(T, 1e6); director.takeEvents(); for (const l of labels) l.o = l.on(T) ? 1 : 0; render(0); };
    window.__sound = Sound;
    window.__dbg = { renderer, scene, camera, sun };
    if (!location.search.includes('prof')) window.__seek(+q); else placeCamera(+q);
    window.__ready = true;
    return;
  }
  window.__film = (T) => { // 供自动检查读取 / 快进影片时刻
    if (T !== undefined) { director.advance(T, 1e6); director.takeEvents(); film = T; }
    return film;
  };
  $('loading').classList.add('gone');
  last = performance.now(); playing = true;
  requestAnimationFrame(frame);
}
