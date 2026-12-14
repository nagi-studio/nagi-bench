import './styles.css';
import * as THREE from 'three';
import { createScene } from './scene.js';
import { createPhysics } from './physics.js';
import { Soundscape } from './audio.js';
import { chapters, chapterAt, chineseTime, updateCamera, DURATION } from './timeline.js';

const $ = (selector) => document.querySelector(selector);
const canvas = $('#stage');
const loading = $('#loading');
const errorBox = $('#error');
const sound = new Soundscape();

function showError(error) {
  console.error(error);
  loading.classList.add('done');
  errorBox.hidden = false;
  errorBox.textContent = `无法启动 3D 场景：${error?.message ?? error}`;
}

async function boot() {
  const visuals = createScene();
  const physics = await createPhysics(visuals);
  const params = new URLSearchParams(location.search);
  const seekTime = Math.max(0, Number(params.get('t')) || 0);
  const paused = params.has('pause');
  if (seekTime > 0) {
    for (let i = 0; i < Math.round(seekTime * 60); i++) physics.step(1 / 60, i / 60);
    physics.events.length = 0;
  }
  const { camera, renderer, scene, anchors } = visuals;
  camera.lookAt(-.4, 6, 0);
  window.__VISUAL_DEBUG__ = () => ({
    camera: camera.position.toArray(),
    rotation: camera.rotation.toArray(),
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    geometries: renderer.info.memory.geometries,
    sceneChildren: scene.children.length,
    loadingOpacity: document.querySelector('#loading') ? getComputedStyle(document.querySelector('#loading')).opacity : 'removed',
    loadingDisplay: document.querySelector('#loading') ? getComputedStyle(document.querySelector('#loading')).display : 'removed',
    canvasRect: document.querySelector('#stage').getBoundingClientRect().toJSON(),
  });

  const labelNames = {
    wheel: ['01', '水轮 · 水力输入'],
    balance: ['02', '天衡 · 擒纵节拍'],
    gears: ['03', '轮系 · 齿数定速'],
    globe: ['04', '天球 · 星图随时间'],
    armillary: ['04', '浑象 · 天体运行'],
    report: ['05', '木人 · 到刻报时'],
  };
  const labels = new Map();
  for (const [name, [number, text]] of Object.entries(labelNames)) {
    const element = document.createElement('div');
    element.className = 'part-label';
    element.innerHTML = `<span class="pin"></span><span class="leader"></span><span class="tag"><b>${number}</b>${text}</span>`;
    $('#labels').appendChild(element);
    labels.set(name, element);
  }

  let activeChapter = -1;
  let chapterSwap = 0;
  function setChapter(index) {
    if (index === activeChapter) return;
    activeChapter = index;
    const chapter = chapters[index];
    const card = $('.chapter-card');
    card.classList.add('flash');
    chapterSwap = performance.now() + 150;
    window.setTimeout(() => {
      $('#chapterNumber').textContent = chapter.number;
      $('#chapterKicker').textContent = chapter.kicker;
      $('#chapterTitle').textContent = chapter.title;
      $('#chapterDeck').textContent = chapter.deck;
      $('#caption').textContent = chapter.caption;
      card.classList.remove('flash');
    }, 150);
    document.querySelectorAll('.chain-item').forEach((item, i) => {
      item.classList.toggle('active', i === chapter.step);
      item.classList.toggle('passed', i < chapter.step);
    });
  }

  function updateLabels(time, chapter) {
    const width = innerWidth;
    const height = innerHeight;
    for (const [name, element] of labels) {
      const visible = chapter.labels.includes(name);
      if (!visible) {
        element.classList.remove('visible');
        continue;
      }
      const point = anchors[name].clone().project(camera);
      const x = (point.x * .5 + .5) * width;
      const y = (-point.y * .5 + .5) * height;
      const onScreen = point.z > -1 && point.z < 1 && x > 20 && x < width - 190 && y > 95 && y < height - 130;
      element.classList.toggle('visible', onScreen);
      if (onScreen) {
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
      }
    }
  }

  function updateSoundButton() {
    const button = $('#soundToggle');
    button.classList.toggle('on', sound.enabled);
    $('#soundText').textContent = sound.enabled ? '声音开启' : '开启声音';
    button.setAttribute('aria-label', sound.enabled ? '关闭声音' : '开启声音');
  }

  async function toggleSound() {
    try {
      await sound.setEnabled(!sound.enabled);
      updateSoundButton();
    } catch (error) {
      console.warn('Audio could not start', error);
    }
  }
  $('#soundToggle').addEventListener('click', toggleSound);
  window.addEventListener('pointerdown', (event) => {
    if (!sound.enabled && !event.target.closest('#soundToggle')) toggleSound();
  }, { once: true });
  window.__AUDIO_DEBUG__ = () => sound.debug();
  window.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 'm') toggleSound();
  });

  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(document.body.classList.contains('headless') ? .5 : Math.min(devicePixelRatio, 1.65));
    renderer.setSize(innerWidth, innerHeight);
  });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    showError(new Error('WebGL 上下文丢失，请刷新页面重试。'));
  });

  renderer.compile(scene, camera);
  renderer.render(scene, camera);
  loading.classList.add('done');
  if (document.body.classList.contains('headless')) loading.remove();

  const start = performance.now() - seekTime * 1000;
  let previous = start;
  let lastTick = 0;
  let previousGate = .5;
  let frame = 0;
  let fps = 60;
  let fpsStart = start;
  let fpsFrames = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = paused ? 0 : Math.max(0, Math.min(.5, (now - previous) / 1000));
    previous = now;
    const time = paused ? seekTime : Math.min(DURATION + .35, (now - start) / 1000);
    const { chapter, index } = updateCamera(camera, time);
    setChapter(index);
    if (!paused) physics.step(dt, time);

    for (const event of physics.events.splice(0)) {
      if (event.type === 'bell') sound.bell();
      if (event.type === 'drum') sound.drum();
    }
    const debug = physics.debug();
    if ((previousGate > .28 && debug.gate <= .28 || previousGate < .28 && debug.gate >= .28) && time - lastTick > .16) {
      sound.tick(undefined, .8);
      lastTick = time;
    }
    previousGate = debug.gate;

    sound.update(time, index);
    $('#timelineFill').style.width = `${Math.min(100, time / DURATION * 100)}%`;
    $('#timeReadout').textContent = chineseTime(time);
    updateLabels(time, chapter);
    renderer.render(scene, camera);

    frame++;
    fpsFrames++;
    if (now - fpsStart > 1000) {
      fps = fpsFrames * 1000 / (now - fpsStart);
      fpsFrames = 0;
      fpsStart = now;
    }
    window.__CLOCK_DEBUG__ = { time, fps, chapter: index, ...debug };
  }
  requestAnimationFrame(animate);
}

boot().catch(showError);
