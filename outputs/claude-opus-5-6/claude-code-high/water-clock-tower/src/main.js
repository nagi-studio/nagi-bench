import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import RAPIER from '@dimforge/rapier3d-compat';
import { createSim, DT } from './sim.js';
import { buildMachine } from './view/machine.js';
import { buildTower, buildScenery } from './view/tower.js';
import { useLiteMaterials } from './view/kit.js';
import { createPost } from './view/post.js';
import { Sound } from './audio.js';
import { DURATION, SLOW, SIM0, simTime, speedAt, cameraAt, cutAt, pavAt, sunAt, fadeAt, focusAt, waterNear, CAPS, TAGS, STEPS, NODES } from './film.js';

const $ = (s) => document.querySelector(s);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ramp = (t, a, b, f = 0.3) => clamp((t - a) / f) * clamp((b - t) / f);

const LITE = { msaa: 0, shadow: 1024, ao: 0, dof: 0, soft: 0, pr: 1, every: 3, pre: 1, lambert: 1 };

async function boot() {
  await RAPIER.init();
  const canvas = $('#stage');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  // 画质档位：软件渲染（无 GPU）时关掉昂贵的屏幕效果，保证影片仍能跟上时钟
  const Q = { msaa: 4, shadow: 2048, ao: 1, dof: 1, soft: 1, pr: 1, every: 1, pre: 0, lambert: 0 };
  {
    const gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name)) Object.assign(Q, LITE);
    const q = new URLSearchParams(location.search).get('q');     // 自检用：?q=full 强制高画质
    if (q === 'full') Object.assign(Q, { msaa: 4, shadow: 2048, ao: 1, dof: 1, soft: 1, pr: 1, every: 1, pre: 0, lambert: 0 });
    else if (q) { try { Object.assign(Q, JSON.parse(q)); } catch { /* 忽略 */ } }
  }
  renderer.shadowMap.enabled = Q.shadow > 0;
  renderer.shadowMap.type = Q.soft ? THREE.PCFSoftShadowMap : THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;   // 由合成通道统一转换
  renderer.autoClear = false;

  if (Q.lambert) useLiteMaterials();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 16 / 9, 0.3, 90);

  // 环境光：一间程序化的“绢色天光”小摄影棚
  {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 d;void main(){float y=normalize(d).y;vec3 c=mix(vec3(.34,.25,.16),vec3(.95,.90,.80),smoothstep(-.35,.5,y));gl_FragColor=vec4(c,1.);}' })));
    const panel = (x, y, z, w, h, c, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    panel(10, 9, 6, 8, 5, '#fff2d8', 5); panel(-12, 6, -4, 6, 7, '#dfeaf2', 3); panel(3, 8, -12, 9, 3, '#fff0d0', 4);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(s, 0.03).texture;
  }
  const hemi = new THREE.HemisphereLight('#fff3dc', '#a88a62', Q.lambert ? 1.75 : 0.85);
  const sun = new THREE.DirectionalLight('#ffe6bd', 3.1);
  sun.castShadow = true;
  sun.shadow.mapSize.set(Q.shadow || 16, Q.shadow || 16);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9.5, bottom: -9.5, near: 1, far: 44 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.022;
  const fill = new THREE.DirectionalLight('#cfe2ea', 0.7);
  scene.add(hemi, sun, sun.target, fill, fill.target);
  sun.target.position.set(0, 5.4, 0);

  let sim = createSim(RAPIER);
  buildScenery(scene, renderer);
  const tower = buildTower(scene);
  const machine = buildMachine(scene, sim);
  const post = createPost(renderer, camera, sim.balls.length, Q);
  const sound = new Sound();

  // —— 画质自适应：只调像素密度 ——
  let pr = Math.min(window.devicePixelRatio || 1, 2) * Q.pr;
  const resize = () => {
    const w = innerWidth, h = innerHeight;
    renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
    camera.aspect = w / h; post.setSize(w, h, pr);
  };
  addEventListener('resize', resize); resize();

  // —— 字幕与名牌 ——
  const capEl = $('#cap'), capP = $('#cap p'), capN = $('#cap small'), title = $('#title'), chain = $('#chain');
  chain.innerHTML = NODES.map((n) => `<li>${n}</li>`).join('');
  const nodes = [...chain.children];
  const tagEls = TAGS.map((t) => {
    const e = document.createElement('div'); e.className = 'tag';
    e.innerHTML = `<i></i><span>${t.t}${t.s ? `<em>${t.s}</em>` : ''}</span>`;
    $('#tags').append(e);
    return { ...t, e, line: e.firstChild, box: e.lastChild, v: new THREE.Vector3() };
  });

  // —— 影片状态 ——
  let F = 0, evIdx = 0, phase = 0, phaseT = 0, shownCap = null, last = 0, ended = false, lastNow = -1;
  let manual = false, slow = 0, veil = 0;
  let nDraw = 0;
  const hud = $('#hud');
  const g = {};     // 高亮的平滑值
  const orbit = new OrbitControls(camera, canvas);
  orbit.enabled = false; orbit.enableDamping = true; orbit.minDistance = 3; orbit.maxDistance = 22; orbit.maxPolarAngle = 1.62; orbit.enablePan = false;

  function reset() {
    sim.dispose(); sim = createSim(RAPIER);
    for (let i = 0; i < Math.round(SIM0 / DT); i++) sim.step();
    F = 0; evIdx = sim.events.length; phase = 0; ended = false; orbit.enabled = false; lastNow = -1;
    tower.water.reset(); sound.restart();
    $('#end').classList.remove('on');
  }

  function advance(dF) {
    F += dF;
    const target = simTime(F), n = Math.floor(target / DT);
    while (sim.st.steps < n) sim.step();
    // 物理事件 -> 声音 / 慢镜头阶段
    const near = waterNear(F), sp = speedAt(F);
    for (; evIdx < sim.events.length; evIdx++) sound.event(sim.events[evIdx], F, sp);
    sound.update(F, dF, near, sim, sp);
    return clamp(target / DT - n);
  }

  function updatePhase() {
    // 慢镜头里的三步字幕由真实的物理状态触发：格叉下沉 → 枢轮起步 → 天关锁止
    if (F < SLOW[0]) { phase = 0; return; }
    const s = sim.st, was = phase;
    if (phase === 0 && s.forkA > 0.006) phase = 1;
    else if (phase === 1 && s.wheelW < -0.10) phase = 2;
    else if (phase === 2 && sim.events.some((e) => e.type === 'lock' && e.t > simTime(SLOW[0]))) phase = 3;
    if (phase !== was) phaseT = F;
  }

  function glows(dt) {
    const f = focusAt(F), s = sim.st, k = 1 - Math.exp(-dt * 9);
    const w = (b) => { const a = sim.B[b].angvel(); return Math.hypot(a.x, a.y, a.z); };
    const aim = {
      scoop: f.scoop * (0.35 + 0.65 * clamp(s.forkA / 0.05)),
      fork: f.lever * clamp(s.forkA / 0.05), rod: f.lever * clamp(-s.beamA / 0.03), beam: f.lever * clamp(-s.beamA / 0.03) * 0.8, gate: f.lever * clamp(-s.beamA / 0.03 + 0.12),
      wheel: f.wheel * clamp(-s.wheelW / 0.22) * 0.55,
      gear: f.gear * (0.15 + clamp(-s.wheelW / 0.2)), lantern: f.gear * (0.15 + clamp(w('shaft') / 0.35)), shaft: f.gear * (0.1 + 0.7 * clamp(w('shaft') / 0.35)), pinion: f.gear * (0.15 + clamp(w('day') / 0.25)),
      pins: f.pins * 0.9, tails: f.pins * 0.55,
      arms: f.pins * clamp(Math.max(w('arm_bell'), w('arm_drum'), w('arm_chime')) / 1.2) * 0.35,
      bevel: f.sky * 0.7, globe: 0, arm: 0, day: 0, bells: 0, pawl: 0,
    };
    for (const n in aim) { g[n] = (g[n] ?? 0) + (aim[n] - (g[n] ?? 0)) * k; machine.glow[n]?.set(g[n]); }
  }

  function overlay() {
    title.style.opacity = ramp(F, 0.35, 2.35, 0.5);
    title.style.visibility = F < 2.4 ? 'visible' : 'hidden';
    let cap = null;
    for (const c of CAPS) if (F >= c.a && (F <= c.b || c.hold) && (c.phase === undefined || c.phase === phase)) cap = c;
    if (cap !== shownCap) { shownCap = cap; if (cap) { capP.innerHTML = cap.t; capN.textContent = cap.n ?? ''; } }
    const co = cap ? clamp((F - (cap.phase !== undefined ? phaseT : cap.a)) / 0.2 + 0.2) * (cap.hold ? 1 : clamp((cap.b - F) / 0.2)) : 0;
    capEl.style.opacity = co;
    const vt = cap ? 1 : F > 4.2 ? 0.8 : 0;
    veil = manual ? vt : veil + (vt - veil) * 0.2;
    hud.style.setProperty('--veil', veil.toFixed(3));
    chain.style.opacity = clamp((F - 4.4) / 0.5);
    let now = -1; for (const [t, i] of STEPS) if (F >= t) now = i;
    if (now !== lastNow) { lastNow = now; nodes.forEach((n, i) => { n.classList.toggle('on', i <= now); n.classList.toggle('now', i === now); }); }
    if (F >= 27.5 && lastNow !== 99) { lastNow = 99; nodes.forEach((n) => { n.classList.add('on', 'now'); }); }
    const W = innerWidth, H = innerHeight;
    for (const t of tagEls) {
      const o = ramp(F, t.a, t.b, 0.25);
      if (o <= 0) { t.e.style.display = 'none'; continue; }
      t.v.set(...t.at).project(camera);
      const x = (t.v.x * 0.5 + 0.5) * W, y = (-t.v.y * 0.5 + 0.5) * H, dx = t.d[0] * H, dy = t.d[1] * H;
      t.e.style.display = 'block'; t.e.style.opacity = o;
      t.e.style.transform = `translate(${x}px,${y}px)`;
      t.line.style.width = Math.hypot(dx, dy) * clamp(o * 1.2) + 'px'; t.line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
      t.box.style.left = dx + 'px'; t.box.style.top = dy + 'px';
    }
  }

  const aspectShift = () => (camera.aspect > 1.2 ? 1 : 0);
  const pos = new THREE.Vector3(), tgt = new THREE.Vector3();
  function draw(alpha, dt) {
    updatePhase();
    glows(dt);
    machine.sync(sim, alpha, g.scoop ?? 0);
    tower.setCut(cutAt(F), pavAt(F));
    tower.water.update(sim.st.t, sim.st);
    if (!ended) {
      const c = cameraAt(F);
      pos.set(c[0], c[1], c[2]); tgt.set(c[3], c[4], c[5]);
      const portrait = clamp(1.45 / camera.aspect, 1, 2.6);
      pos.sub(tgt).multiplyScalar(portrait).add(tgt);
      camera.position.copy(pos); camera.fov = c[6]; camera.lookAt(tgt); 
      const sh = aspectShift() * c[8];
      camera.setViewOffset(innerWidth, innerHeight, sh * innerWidth, 0, innerWidth, innerHeight);
      camera.updateProjectionMatrix();
      post.u.uDof.value = c[7] * Q.dof; post.u.uHaze.value = c[9];
    } else { orbit.update(); post.u.uDof.value = 0; post.u.uHaze.value = 0; }
    camera.updateMatrixWorld();
    post.u.uFocus.value = camera.position.distanceTo(tgt);
    const az = ended ? Math.atan2(camera.position.x, camera.position.z) + 0.55 : sunAt(F);
    sun.position.set(Math.sin(az) * 15, 5.4 + 11.5, Math.cos(az) * 15);
    fill.position.set(-Math.sin(az) * 10, 9, Math.cos(az - 1.2) * 10);
    post.u.uFade.value = fadeAt(F); post.u.uT.value = F;
    post.sync(sim, alpha);
    renderer.shadowMap.autoUpdate = false;
    if (nDraw++ % Q.every === 0 || manual) renderer.shadowMap.needsUpdate = true;
    post.render(scene);
    overlay();
  }

  function finish() {
    if (ended) return;
    ended = true;
    orbit.target.copy(tgt); orbit.enabled = true; orbit.update();
    $('#end').classList.add('on');
  }

  // —— 主循环：影片时钟跟随真实时间，慢机器上也不掉队 ——
  function frame(now) {
    if (manual) return;
    requestAnimationFrame(frame);
    const real = last ? (now - last) / 1000 : 0; last = now;
    const dt = Math.min(real, 1);
    const alpha = advance(dt);
    draw(alpha, dt);
    if (F >= DURATION) finish();
    if (real > 0.034 && real < 0.5) slow++; else slow = Math.max(0, slow - 2);
    if (slow > 40 && pr > 1) { pr = Math.max(1, pr * 0.75); slow = 0; resize(); }
  }
  document.addEventListener('visibilitychange', () => { last = 0; document.hidden ? sound.suspend() : sound.resume(); });

  reset();
  draw(advance(0), 0);
  $('#load').classList.add('off');

  // —— 声音：浏览器若拦截自动播放，则提示点一下，并从头有声播放 ——
  const btn = $('#sound');
  const start = async () => {
    if (sound.running) return;
    if (await sound.unlock()) { btn.classList.remove('on'); if (F > 1) reset(); last = 0; }
  };
  sound.tryAuto().then((ok) => { if (!ok) btn.classList.add('on'); });
  btn.addEventListener('click', start);
  addEventListener('keydown', (e) => { if (!sound.running && (e.key === ' ' || e.key === 'Enter')) start(); });
  canvas.addEventListener('click', () => { if (!sound.running) start(); });
  $('#replay').addEventListener('click', () => { reset(); last = 0; });

  // 供自检脚本逐帧取景：window.__film.seek(秒)
  window.__film = {
    finishGL() { const gl = renderer.getContext(); const px = new Uint8Array(4); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); return px[0]; },
    get t() { return F; }, get audioState() { return sound.ctx ? sound.ctx.state : 'none'; }, get sim() { return sim; }, DURATION, simTime,
    // 离线渲染整条音轨，检查峰值与响度
    async renderAudio(sec = 34) {
      manual = true; reset();
      const sr = 44100, ctx = new OfflineAudioContext(2, sr * sec, sr), snd = new Sound(ctx);
      let k = evIdx;
      for (let i = 0; i < sec * 30; i++) {
        F = i / 30; const n = Math.floor(simTime(F) / DT);
        while (sim.st.steps < n) sim.step();
        snd.fixed = F;
        for (; k < sim.events.length; k++) snd.event(sim.events[k], F, speedAt(F));
        snd.update(F, 1 / 30, waterNear(F), sim, speedAt(F));
      }
      return ctx.startRendering();
    },
    seek(t, fps = 30) {
      manual = true;
      if (t < F) reset();
      let a = 0; const d = 1 / fps;
      while (F < t - 1e-6) { a = advance(Math.min(d, t - F)); updatePhase(); glows(d); machine.sync(sim, a, 0); }
      draw(a, d); if (F >= DURATION) finish();
      return F;
    },
  };
  requestAnimationFrame(frame);
}

boot().catch((e) => {
  console.error(e);
  $('#load').textContent = '这台设备未能启动 3D 画面（需要 WebGL 2）。请换用新版 Chrome、Edge、Firefox 或 Safari 打开。';
});
