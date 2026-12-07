// 水运仪象台 — 30s physics-driven 3D explainer. Boot, loop, UI overlays.
import { createSim, DT, TUNE, L } from './sim/mechanism.js';
import { createScene } from './view/scene.js';
import { buildTower } from './view/tower.js';
import { buildMechanism } from './view/mechanism.js';
import { buildWater } from './view/water.js';
import { createAudio } from './audio.js';
import { createFilm } from './film.js';

const params = new URLSearchParams(location.search);
const seekTo = parseFloat(params.get('t') || '0');
const autoMute = params.get('mute') === '1';

const { renderer, scene, camera } = createScene(document.body);
const sim = await createSim();
const anchors = buildTower(scene);
const mech = buildMechanism(scene, sim);
const water = buildWater(scene, sim, mech.bucketMeshes);
const audio = createAudio();
const film = createFilm(camera);

// ---------- UI overlays ----------
const css = document.createElement('style');
css.textContent = `
  #subtitle{position:fixed;left:0;right:0;bottom:7vh;text-align:center;pointer-events:none;z-index:10}
  #subtitle .zh{font-family:"Songti SC","Noto Serif CJK SC",serif;font-size:clamp(20px,3.4vw,34px);color:#f0e2c0;text-shadow:0 2px 12px #000}
  #subtitle .en{font-family:Georgia,serif;font-size:clamp(11px,1.5vw,15px);color:#bfae8a;margin-top:6px;text-shadow:0 1px 8px #000}
  .card{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:20;
        background:radial-gradient(ellipse at 50% 40%, rgba(10,14,30,0.25), rgba(6,8,18,0.88));transition:opacity .9s}
  .card h1{font-family:"Songti SC","Noto Serif CJK SC",serif;font-weight:600;color:#e9d6a8;font-size:clamp(34px,6vw,66px);letter-spacing:.12em;margin:0;text-shadow:0 4px 24px #000}
  .card h2{font-family:Georgia,serif;color:#b9a578;font-weight:400;font-size:clamp(13px,2vw,19px);margin:14px 0 30px;letter-spacing:.05em}
  .card button{font-family:"Songti SC",serif;font-size:clamp(16px,2.2vw,22px);color:#1a120a;background:linear-gradient(#e9d6a8,#c9a86a);
        border:none;border-radius:4px;padding:12px 34px;cursor:pointer;letter-spacing:.2em;box-shadow:0 4px 18px rgba(0,0,0,.5)}
  .card button:hover{filter:brightness(1.1)}
  .card .seal{width:54px;height:54px;border:2px solid #b3402e;border-radius:6px;color:#b3402e;display:flex;align-items:center;justify-content:center;
        font-family:"Songti SC",serif;font-size:30px;margin-bottom:22px}
  #endCard{display:none}
  #hud{position:fixed;top:16px;right:16px;z-index:15;display:flex;gap:8px}
  #hud button{background:rgba(20,20,30,.55);color:#d8c9a0;border:1px solid #6a5a3a;border-radius:4px;padding:6px 12px;cursor:pointer;font-size:14px}
  #vignette{position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,.5))}
`;
document.head.appendChild(css);

const vignette = document.createElement('div'); vignette.id = 'vignette'; document.body.appendChild(vignette);

const titleCard = document.createElement('div');
titleCard.className = 'card';
titleCard.innerHTML = `<div class="seal">仪</div><h1>水运仪象台</h1>
  <h2>北宋 · 苏颂 —— 一座用水驱动的天文钟</h2><button id="playBtn">开 演</button>`;
document.body.appendChild(titleCard);

const endCard = document.createElement('div');
endCard.className = 'card'; endCard.id = 'endCard';
endCard.innerHTML = `<h1 style="font-size:clamp(26px,4vw,44px)">水运仪象台</h1>
  <h2>水轮 · 擒纵 · 齿轮 · 报时 —— 领先欧洲三百年的机械天文钟</h2><button id="replayBtn">再 看 一 遍</button>`;
document.body.appendChild(endCard);

const hud = document.createElement('div'); hud.id = 'hud';
hud.innerHTML = `<button id="muteBtn">🔊</button>`;
document.body.appendChild(hud);

// ---------- film state ----------
let filmState = 'title'; // title | playing | ended
let filmTime = 0;
let soundOn = !autoMute;

function startFilm(fromSeek = 0) {
  // reset sim
  audio.init();
  if (audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume();
  filmTime = 0;
  filmState = 'playing';
  titleCard.style.opacity = '0';
  titleCard.style.pointerEvents = 'none';
  endCard.style.display = 'none';
  setTimeout(() => { titleCard.style.display = 'none'; }, 900);
  if (fromSeek > 0) {
    // fast-forward the sim deterministically
    sim.setValve(true);
    while (sim.state.time < fromSeek) sim.step();
    filmTime = fromSeek;
  }
  audio.beginFilm(filmTime);
  audio.setMuted(!soundOn);
}

document.getElementById('playBtn').addEventListener('click', () => startFilm(seekTo));
document.getElementById('replayBtn').addEventListener('click', () => location.reload());
document.getElementById('muteBtn').addEventListener('click', (e) => {
  soundOn = !soundOn;
  audio.init();
  audio.setMuted(!soundOn);
  e.target.textContent = soundOn ? '🔊' : '🔇';
});
// any first gesture also unlocks audio while playing
window.addEventListener('pointerdown', () => {
  if (filmState === 'playing' && audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume();
}, { passive: true });

// if a seek/mute param is given, start automatically (for headless screenshots)
if (seekTo > 0 || autoMute) {
  startFilm(seekTo);
}

// ---------- main loop ----------
let last = performance.now();
let accumulator = 0;
const valveTime = 1.2;

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - last) / 1000;
  last = now;
  if (dt > 3) dt = 3;   // allow catch-up on very slow frames (keeps sim ~ wall time)
  if (dt <= 0) dt = 0.0001;

  if (filmState === 'playing') {
    filmTime += dt;
    accumulator += dt;
    // catch up the physics in fixed steps
    let n = 0;
    while (accumulator >= DT && n < 1200) {
      if (sim.state.time >= valveTime && !sim.state.valveOpen) sim.setValve(true);
      const evs = sim.step();
      for (const e of evs) {
        audio.onEvent(e);
        if (e.type === 'release') { /* could trigger a visual pulse */ }
      }
      audio.update(sim.state.time);
      accumulator -= DT;
      n++;
    }
    film.update(filmTime, camera);

    if (filmTime >= 30 && filmState === 'playing') {
      filmState = 'ended';
      endCard.style.display = 'flex';
    }
  } else if (filmState === 'title') {
    // slow orbit on the title card
    const t = now * 0.0001;
    camera.position.set(Math.sin(t) * 15, 7.5, Math.cos(t) * 15);
    camera.lookAt(0, 5.2, 0);
    // keep the sim paused (no valve)
    sim.step(); // idle
  } else {
    film.update(filmTime, camera);
    // mechanism keeps running gently in the background
    accumulator += dt;
    let n = 0;
    while (accumulator >= DT && n < 400) {
      sim.step();
      accumulator -= DT; n++;
    }
  }

  mech.sync();
  water.update(dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(frame);
