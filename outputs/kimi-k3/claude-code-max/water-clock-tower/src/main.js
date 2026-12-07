// ============================================================================
// main.js — bootstrap & main loop.
// Film clock == physics sim time (physics accumulator drives everything), so
// the picture can never desync from the machine. On a slow renderer the film
// simply plays slower, never skips machine states.
// ============================================================================
import { initPhysics } from './physics.js';
import { buildScene } from './scene.js';
import { Film, FILM_DURATION } from './film.js';
import { AudioEngine } from './audio.js';

const params = new URLSearchParams(location.search);
const FF = parseFloat(params.get('ff') || '0');       // fast-forward seconds before first frame
const HEADLESS = navigator.webdriver === true;
const LOG = params.get('log') === '1' || HEADLESS;    // headless QA runs always log
const MAX_STEPS = HEADLESS ? 90 : 30;                 // catch-up budget per frame

const DT = 1 / 60;

async function boot() {
  const machine = await initPhysics(params.get('log') === '2');
  const app = document.getElementById('app');
  const { scene, camera, renderer, sync, waterAnims, anchors } = buildScene(app, { lowQ: HEADLESS });
  const film = new Film(camera, anchors);
  const audio = new AudioEngine();

  // ---- logging for headless verification ---------------------------------
  if (LOG) {
    machine.on('clack', (e) => console.log(`[sim] clack t=${e.t.toFixed(2)} ${e.pawl}`));
    machine.on('bell', (e) => console.log(`[sim] BELL  t=${e.t.toFixed(2)}`));
    machine.on('peg', (e) => console.log(`[sim] peg   t=${e.t.toFixed(2)} ${e.which}`));
    setInterval(() => {
      const w = machine.bodies.wheel.rotation();
      const ang = (2 * Math.atan2(w.z, w.w) * 180 / Math.PI);
      const wv = machine.bodies.wheel.angvel().z;
      const p0 = machine.bodies.pawls[0].rotation();
      const p1 = machine.bodies.pawls[1].rotation();
      const pa = (q) => (2 * Math.atan2(q.z, q.w) * 180 / Math.PI).toFixed(1);
      // estimate drops held in scoops (annulus band above hub height)
      let inCups = 0;
      for (const d of machine.drops) {
        const p = d.body.translation();
        const r = Math.hypot(p.x, p.y - 3.0);
        if (r > 1.3 && r < 2.05 && p.y > 3.2) inCups++;
      }
      console.log(`[sim] t=${machine.simTime.toFixed(1)} wheel=${ang.toFixed(1)}° ω=${wv.toFixed(2)} pawl=${pa(p0)}/${pa(p1)} drops=${machine.drops.length} inCups=${inCups}`);
    }, 2000);
  }

  // ---- audio hookup -------------------------------------------------------
  const badge = document.getElementById('sound-badge');
  audio.start();
  const tryResume = () => {
    audio.start();
    if (audio.ctx && audio.ctx.state === 'running') {
      badge.classList.remove('show');
    }
  };
  window.addEventListener('pointerdown', tryResume);
  window.addEventListener('keydown', tryResume);
  setTimeout(() => { if (audio.suspended) badge.classList.add('show'); }, 800);

  // ---- fast forward (deterministic state for testing) ---------------------
  if (FF > 0) {
    const n = Math.floor(FF * 60);
    for (let i = 0; i < n; i++) machine.step();
  }

  machine.on('clack', (e) => audio.clack(0.8));
  machine.on('bell', () => audio.bell());
  machine.on('plip', () => audio.plip());
  machine.on('peg', (e) => audio.knock(e.which === 'pegJ'));

  // ---- replay -------------------------------------------------------------
  document.getElementById('replay').addEventListener('click', () => location.reload());

  // ---- debug camera override: ?cam=x,y,z,lx,ly,lz --------------------------
  const camParam = params.get('cam');
  if (camParam) {
    const v = camParam.split(',').map(Number);
    if (v.length === 6 && v.every(Number.isFinite)) {
      film.update = () => {
        camera.position.set(v[0], v[1], v[2]);
        camera.lookAt(v[3], v[4], v[5]);
      };
      document.getElementById('ui').style.display = 'none';
    }
  }

  // ---- resize -------------------------------------------------------------
  const onResize = () => {
    const w = app.clientWidth, h = app.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);
  onResize();

  document.getElementById('loading').classList.add('hide');

  // ---- main loop ----------------------------------------------------------
  let last = performance.now();
  let acc = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dtWall = Math.min((now - last) / 1000, 0.6);
    last = now;
    acc += dtWall;
    let n = 0;
    while (acc >= DT && n < MAX_STEPS) { machine.step(); acc -= DT; n++; }
    if (n >= MAX_STEPS) acc = 0;
    sync(machine);
    for (const f of waterAnims) f(dtWall);
    film.update(machine.simTime);
    audio.updateMusic(machine.simTime);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  window.__sim = machine; // debug handle
  window.__audio = audio;
}

boot().catch((e) => {
  console.error(e);
  const el = document.getElementById('loading');
  if (el) el.textContent = '加载失败：' + e.message;
});
