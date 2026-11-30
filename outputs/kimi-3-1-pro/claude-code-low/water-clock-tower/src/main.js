import './style.css';
import { TowerScene } from './scene.js';
import { ClockworkPhysics } from './physics.js';
import { Soundscape } from './audio.js';

const app = document.querySelector('#app');
app.innerHTML = `
  <div id="stage"></div><div id="vignette"></div><div class="grain"></div>
  <header class="topbar">
    <div class="brand"><div class="seal">宋</div><div class="brand-copy">中国古代机械志<small>THE MACHINES OF ANCIENT CHINA</small></div></div>
    <div class="live"><i></i> REAL-TIME PHYSICS · 实时物理</div>
  </header>
  <div id="hint">演示节奏经过压缩 · 机械原理不变</div>
  <section id="title-card">
    <div class="kicker">北宋 · 苏颂 · 公元 1092 年</div>
    <h1>水运仪象台</h1>
    <div class="english">Su Song's Water-driven Astronomical Clock Tower</div>
    <div class="rule"></div><p>一座不用人上弦的钟<br>如何把流水，变成时间？</p>
  </section>
  <section id="chapter"><div class="num"></div><h2></h2><p></p></section>
  <aside id="flow">
    <div class="flow-item"><b>01</b>水力驱动</div><div class="flow-item"><b>02</b>擒纵定拍</div>
    <div class="flow-item"><b>03</b>齿轮传动</div><div class="flow-item"><b>04</b>自动报时</div>
  </aside>
  <div id="callouts"></div>
  <section id="end-card"><div class="small">九百年前的机械智慧</div><h3>水提供力，<br>擒纵规定时间。</h3><p> continuous power → precise time<br>连续的水力，由此成为等时的脉动。</p><div class="formula">水力 → 枢轮 → 擒纵 → 传动 → 报时</div></section>
  <footer class="bottom">
    <div class="timeline"><div class="track"></div><div id="progress"></div><div id="playhead"></div><div class="marks"><span>全台</span><span>水力</span><span>擒纵</span><span>传动</span><span>报时</span><span>原理</span></div></div>
    <div class="controls"><button class="control" id="sound" aria-label="开启声音">♪ 开启声音</button><button class="control" id="pause">暂停</button><button class="control" id="replay" aria-label="重新播放">↺</button></div>
  </footer>
  <div id="loading"><div class="loader">正在唤醒千年机芯<div class="line"></div></div></div>
`;

const chapters = [
  { start: 4, end: 10, n: '01 / WATER POWER', title: '水落，轮转', body: '上方<strong>平水壶保持水位恒定</strong>。水流注入枢轮左侧的受水斗，水的重力变成持续转矩。' },
  { start: 10, end: 17, n: '02 / ESCAPEMENT', title: '快转，被切成等时一格', body: '枢轮不能一路加速。<strong>天衡两端的枢杵交替卡住轮齿</strong>；受水斗到量，才放行一格，再立即锁住。' },
  { start: 17, end: 23, n: '03 / TRANSMISSION', title: '一格，传遍全台', body: '齿轮与立轴传递每一次转动，并按齿数<strong>改变转速与方向：时辰盘计时，顶层浑仪同步演示天象</strong>。' },
  { start: 23, end: 29, n: '04 / AUTOMATION', title: '转到时辰，自动报时', body: '时辰机构推动凸轮，到了设定位置便抬起木人手臂：<strong>击鼓、鸣钟，无需人看守</strong>。' }
];
const calloutSets = [
  { from: 4, to: 10, items: [
    { text: '平水壶 · 恒压供水', p: [-1.35, 6.75, .2], dx: -142, dy: -26 },
    { text: '枢轮 · 36 个受水斗', p: [-.8, 3.4, .4], dx: -155, dy: 46 },
    { text: '水流的重力 → 转矩', p: [-1.35, 5.0, .2], dx: -172, dy: -5 }
  ]},
  { from: 10, to: 17, items: [
    { text: '天衡 · 一擒一纵', p: [0, 5.85, .3], dx: 75, dy: -55 },
    { text: '每松开一次\n只转过一斗', p: [.7, 5.15, .2], dx: 92, dy: 20 }
  ]},
  { from: 17, to: 23, items: [
    { text: '齿轮组 · 改变转速与方向', p: [2.7, 3.9, .2], dx: 55, dy: 45 },
    { text: '立轴 · 向上传动', p: [1.25, 5.6, -.4], dx: 75, dy: -35 }
  ]},
  { from: 23, to: 29, items: [
    { text: '时辰盘 · 十二时辰', p: [0, 7.15, .1], dx: -155, dy: -35 },
    { text: '木人 · 到时报时', p: [1.8, 7.0, .7], dx: 70, dy: 28 },
    { text: '浑仪 · 同步运转', p: [0, 9.1, 0], dx: -120, dy: -25 }
  ]}
];

const scene = new TowerScene(document.querySelector('#stage'));
const physics = new ClockworkPhysics();
const sound = new Soundscape();
let elapsed = 0, last = performance.now(), paused = false, currentChapter = -1, currentSet = -1;
const chapterEl = document.querySelector('#chapter');
const titleEl = document.querySelector('#title-card');
const endEl = document.querySelector('#end-card');
const calloutsEl = document.querySelector('#callouts');
const flowEls = [...document.querySelectorAll('.flow-item')];
const marks = [...document.querySelectorAll('.marks span')];
const DURATION = 32;

function updateUI(t) {
  titleEl.style.opacity = t < 4 ? Math.min(1, (4 - t) / .8) : 0;
  titleEl.style.transform = `translateY(${t < 4 ? 0 : -12}px)`;
  const ci = chapters.findIndex(c => t >= c.start && t < c.end);
  if (ci !== currentChapter) {
    currentChapter = ci;
    chapterEl.classList.toggle('visible', ci >= 0);
    if (ci >= 0) {
      const c = chapters[ci]; chapterEl.querySelector('.num').textContent = c.n;
      chapterEl.querySelector('h2').textContent = c.title; chapterEl.querySelector('p').innerHTML = c.body;
    }
  }
  flowEls.forEach((e, i) => e.classList.toggle('active', i === ci));
  const activeMark = t < 4 ? 0 : t < 10 ? 1 : t < 17 ? 2 : t < 23 ? 3 : t < 29 ? 4 : 5;
  marks.forEach((e, i) => e.classList.toggle('active', i === activeMark));
  document.querySelector('#progress').style.width = `${Math.min(t / DURATION, 1) * 100}%`;
  document.querySelector('#playhead').style.left = `calc(${Math.min(t / DURATION, 1) * 100}% - 2px)`;
  endEl.classList.toggle('visible', t >= 29);
  const si = calloutSets.findIndex(s => t >= s.from && t < s.to);
  if (si !== currentSet) {
    currentSet = si; calloutsEl.innerHTML = '';
    if (si >= 0) for (const item of calloutSets[si].items) {
      const el = document.createElement('div'); el.className = 'callout';
      el.innerHTML = `<i class="dot"></i><i class="stem"></i><span class="tag">${item.text.replace('\n', '<br>')}</span>`;
      item.el = el; calloutsEl.appendChild(el);
    }
  }
  if (si >= 0) {
    for (const item of calloutSets[si].items) {
      const v = scene.camera ? item.projected || null : null;
      const p = item._v || (item._v = { x: 0 });
      const vec = new scene.camera.position.constructor(...item.p).project(scene.camera);
      const x = (vec.x * .5 + .5) * innerWidth, y = (-vec.y * .5 + .5) * innerHeight;
      item.el.style.transform = `translate(${x}px,${y}px)`;
      item.el.style.opacity = vec.z < 1 ? 1 : 0;
      const len = Math.hypot(item.dx, item.dy), a = Math.atan2(item.dy, item.dx);
      const stem = item.el.querySelector('.stem'); stem.style.width = `${len}px`; stem.style.transform = `rotate(${a}rad)`;
      const tag = item.el.querySelector('.tag'); tag.style.left = `${item.dx}px`; tag.style.top = `${item.dy}px`;
    }
  }
}

async function enableSound() {
  const button = document.querySelector('#sound');
  if (sound.enabled) {
    sound.enabled = false; sound.master.gain.setTargetAtTime(0, sound.ctx.currentTime, .04);
    button.textContent = '♪ 开启声音'; return;
  }
  try {
    await sound.enable(); sound.master.gain.setTargetAtTime(.38, sound.ctx.currentTime, .04);
    button.textContent = '♪ 声音已开';
  } catch { /* visual playback remains available */ }
}
document.querySelector('#sound').addEventListener('click', enableSound);
document.querySelector('#pause').addEventListener('click', () => {
  paused = !paused; document.querySelector('#pause').textContent = paused ? '继续' : '暂停'; last = performance.now();
});
document.querySelector('#replay').addEventListener('click', () => location.reload());
addEventListener('keydown', e => {
  if (e.key.toLowerCase() === 'm') enableSound();
  if (e.key.toLowerCase() === 'p' || e.code === 'Space') document.querySelector('#pause').click();
});
let bellTime = -1, lastRelease = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const realDt = Math.min((now - last) / 1000, 1);
  const dt = Math.min(realDt, .12); last = now;
  if (!paused) {
    elapsed = Math.min(elapsed + realDt, DURATION);
    physics.step(realDt);
    scene.sync(physics);
    scene.updateCamera(elapsed, dt);
    sound.update(elapsed, elapsed < DURATION);
    if (physics.releaseCount !== lastRelease) {
      lastRelease = physics.releaseCount;
      if (elapsed > 8) sound.tick(elapsed < 17 ? 1 : .45);
    }
    if (physics.struck && elapsed > 22 && bellTime !== physics.lastStrike) {
      bellTime = physics.lastStrike;
      if (physics.lastStrike % 2) sound.bell(true); else sound.drum();
      scene.bellFlash.intensity = 22;
    }
    scene.bellFlash.intensity *= Math.pow(.04, dt);
  }
  updateUI(elapsed);
  scene.render();
}

physics.init().then(() => {
  scene.sync(physics);
  document.querySelector('#loading').style.opacity = 0;
  setTimeout(() => document.querySelector('#loading').remove(), 750);
  last = performance.now(); requestAnimationFrame(frame);
  // A read-only hook makes physical motion and playback verifiable during local checks.
  window.__waterClock = { physics, scene, get time() { return elapsed; }, get paused() { return paused; } };
}).catch(err => {
  console.error(err);
  document.querySelector('#loading .loader').textContent = '无法启动 WebGL，请使用支持 3D 的浏览器';
});
