import "./styles.css";
import { ClockPhysics } from "./physics.js";
import { ClockScene } from "./scene.js";
import { AudioEngine } from "./audio.js";

const DURATION = 30;
const FIXED_STEP = 1 / 60;

const SCENES = [
  {
    start: 0,
    end: 4.2,
    number: "00",
    kicker: "引子",
    title: "一座靠水运行的天文台",
    body: "北宋苏颂把水力、齿轮与星图，<br />装进同一座木塔。",
    chain: [],
    labels: []
  },
  {
    start: 4.2,
    end: 9.2,
    number: "01",
    kicker: "水力",
    title: "水落轮斗，重量成力",
    body: "高位水槽把水注入轮斗。<br />水斗增重，重力带动水轮。",
    chain: [0, 1],
    labels: [
      { text: "高位水槽", position: [-2.12, 5.12, 0.25], offset: [-92, -42] },
      { text: "水轮 · 水斗", position: [-1.9, 2.45, 0.72], offset: [-104, 42] }
    ]
  },
  {
    start: 9.2,
    end: 14.2,
    number: "02",
    kicker: "擒纵",
    title: "一擒一放，步进成速",
    body: "天衡机构轮流锁住、放开轮齿。<br />水流不断，转速却变得均匀。",
    chain: [1, 2],
    labels: [
      { text: "天衡 · 擒纵", position: [-1.25, 4.32, 0.82], offset: [110, -42] },
      { text: "逐齿放行", position: [-0.62, 3.42, 0.82], offset: [116, 48] }
    ]
  },
  {
    start: 14.2,
    end: 20,
    number: "03",
    kicker: "传动",
    title: "齿轮分速，层层向上",
    body: "主轮带动一组啮合齿轮。<br />不同齿数，把转动分成快慢支路。",
    chain: [2, 3],
    labels: [
      { text: "主轮齿轮", position: [-1.25, 2.68, 0.98], offset: [-104, 54] },
      { text: "分速齿轮组", position: [0.94, 3.68, 0.98], offset: [112, -34] }
    ]
  },
  {
    start: 20,
    end: 25.5,
    number: "04",
    kicker: "观天 · 报时",
    title: "上看星图，下报时辰",
    body: "一路驱动天体环模拟星天，<br />一路推动报时轮，让木人敲钟击鼓。",
    chain: [3, 4],
    labels: [
      { text: "天体环 · 星图", position: [-0.74, 8.22, 0.2], offset: [-126, -38] },
      { text: "报时轮", position: [0.98, 6.84, 1.28], offset: [116, -42] },
      { text: "报时木人", position: [1.02, 6.12, 1.5], offset: [118, 52] }
    ]
  },
  {
    start: 25.5,
    end: 30.1,
    number: "05",
    kicker: "总览",
    title: "以水为力，以械计时",
    body: "水 → 轮 → 擒纵 → 齿轮 → 观天 / 报时",
    chain: [0, 1, 2, 3, 4],
    labels: []
  }
];

const app = document.querySelector("#app");
const loading = document.querySelector("#loading");
const errorPanel = document.querySelector("#error");
const intro = document.querySelector("#intro");
const chapter = document.querySelector("#chapter");
const chapterNumber = document.querySelector("#chapter-number");
const chapterKicker = document.querySelector("#chapter-kicker");
const chapterTitle = document.querySelector("#chapter-title");
const chapterBody = document.querySelector("#chapter-body");
const finale = document.querySelector("#finale");
const timelineFill = document.querySelector("#timeline-fill");
const timelineNodes = [...document.querySelectorAll(".timeline-nodes span")];
const chainNodes = [...document.querySelectorAll(".chain-node")];
const timecode = document.querySelector("#timecode");
const soundToggle = document.querySelector("#sound-toggle");
const replayButton = document.querySelector("#replay");
const labelsRoot = document.querySelector("#labels");
const leadersRoot = document.querySelector("#leaders");

function createLabelElements() {
  for (const scene of SCENES) {
    for (const label of scene.labels) {
      const element = document.createElement("div");
      element.className = "scene-label";
      const badge = document.createElement("b");
      badge.textContent = String(scene.labels.indexOf(label) + 1).padStart(2, "0");
      const text = document.createElement("span");
      text.textContent = label.text;
      element.append(badge, text);
      labelsRoot.append(element);

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("r", "2.4");
      leadersRoot.append(line, circle);
      label.element = element;
      label.line = line;
      label.circle = circle;
    }
  }
}

function sceneAt(time) {
  for (let index = 0; index < SCENES.length; index += 1) {
    if (time >= SCENES[index].start && time < SCENES[index].end) return index;
  }
  return SCENES.length - 1;
}

function updateSceneCopy(index) {
  const scene = SCENES[index];
  intro.classList.toggle("visible", index === 0);
  chapter.classList.toggle("visible", index > 0 && index < 5);
  finale.classList.toggle("visible", index === 5);
  chapterNumber.textContent = scene.number;
  chapterKicker.textContent = scene.kicker;
  chapterTitle.textContent = scene.title;
  chapterBody.innerHTML = scene.body;

  timelineNodes.forEach((node, nodeIndex) => {
    node.classList.toggle("active", nodeIndex === index);
  });

  chainNodes.forEach((node, nodeIndex) => {
    node.classList.toggle("active", scene.chain.includes(nodeIndex) && scene.chain[scene.chain.length - 1] === nodeIndex);
    node.classList.toggle("passed", scene.chain.includes(nodeIndex) && scene.chain[scene.chain.length - 1] !== nodeIndex);
  });
}

function updateLabels(scene, clockScene) {
  for (const label of scene.labels) {
    const point = clockScene.project(label.position);
    const x = Math.max(90, Math.min(window.innerWidth - 90, point.x + label.offset[0]));
    const y = Math.max(92, Math.min(window.innerHeight - 118, point.y + label.offset[1]));
    const visible = point.visible && point.x > -40 && point.x < window.innerWidth + 40;
    label.element.style.left = `${x}px`;
    label.element.style.top = `${y}px`;
    label.element.classList.toggle("visible", visible);
    label.line.setAttribute("x1", point.x.toFixed(1));
    label.line.setAttribute("y1", point.y.toFixed(1));
    label.line.setAttribute("x2", x.toFixed(1));
    label.line.setAttribute("y2", y.toFixed(1));
    label.circle.setAttribute("cx", point.x.toFixed(1));
    label.circle.setAttribute("cy", point.y.toFixed(1));
    label.line.style.opacity = visible ? "1" : "0";
    label.circle.style.opacity = visible ? "1" : "0";
  }

  for (const otherScene of SCENES) {
    if (otherScene === scene) continue;
    for (const label of otherScene.labels) {
      label.element.classList.remove("visible");
      label.line.style.opacity = "0";
      label.circle.style.opacity = "0";
    }
  }
}

function formatTime(time) {
  return `00:${String(Math.min(30, Math.floor(time))).padStart(2, "0")}`;
}

async function boot() {
  createLabelElements();

  try {
    const [physics, clockScene] = await Promise.all([ClockPhysics.create(), Promise.resolve(new ClockScene(app))]);
    const audio = new AudioEngine();
    await audio.start().catch(() => {});

    const requestedParameter = Number(new URLSearchParams(window.location.search).get("t") || 0);
    const requestedTime = Number.isFinite(requestedParameter)
      ? Math.max(0, Math.min(DURATION, requestedParameter))
      : 0;
    const initialSteps = Math.floor(requestedTime / FIXED_STEP);
    for (let step = 0; step < initialSteps; step += 1) physics.step(FIXED_STEP);

    let startTime = performance.now();
    let previousTime = startTime;
    let accumulator = 0;
    let currentScene = -1;
    let frameCounter = 0;
    let fps = 60;
    let fpsWindowStart = startTime;
    let firstFrame = true;

    window.__clockDebug = {
      get ready() {
        return true;
      },
      get state() {
        return {
          ...physics.getDebugState(),
          scene: currentScene,
          fps,
          render: clockScene.getRenderInfo()
        };
      },
      get audio() {
        return {
          state: audio.context?.state ?? "none",
          running: audio.running,
          enabled: audio.enabled
        };
      }
    };

    currentScene = sceneAt(requestedTime);
    updateSceneCopy(currentScene);

    const handlePhysicsEvents = (events) => {
      for (const event of events) {
        if (event.type === "tick") audio.tick();
        if (event.type === "strike") {
          if (event.bell) audio.bell();
          else audio.drum();
        }
      }
    };

    const frame = (now) => {
      const elapsed = Math.max(0, Number.isFinite(now) ? (now - startTime) / 1000 : 0);
      const filmTime = Math.min(DURATION, elapsed);
      const delta = Math.min(3, Math.max(0, (now - previousTime) / 1000));
      previousTime = now;

      if (filmTime < DURATION) {
        accumulator += delta;
        let steps = 0;
        while (accumulator >= FIXED_STEP && steps < 180) {
          handlePhysicsEvents(physics.step(FIXED_STEP));
          accumulator -= FIXED_STEP;
          steps += 1;
        }
      } else {
        accumulator = 0;
      }

      const sceneIndex = sceneAt(filmTime);
      if (sceneIndex !== currentScene) {
        currentScene = sceneIndex;
        updateSceneCopy(sceneIndex);
        if (sceneIndex > 0) audio.whoosh();
      }

      clockScene.sync(physics, filmTime, sceneIndex);
      clockScene.updateCamera(filmTime);
      updateLabels(SCENES[sceneIndex], clockScene);
      timelineFill.style.width = `${(filmTime / DURATION) * 100}%`;
      timecode.textContent = `${formatTime(filmTime)} / 00:30`;
      replayButton.classList.toggle("visible", filmTime > 28.4);
      audio.update(filmTime, sceneIndex);
      clockScene.render();

      frameCounter += 1;
      if (now - fpsWindowStart > 1000) {
        fps = (frameCounter * 1000) / (now - fpsWindowStart);
        frameCounter = 0;
        fpsWindowStart = now;
      }

      if (firstFrame) {
        firstFrame = false;
        loading.classList.add("done");
        if (!audio.running) soundToggle.textContent = "声音 · 点击";
      }

      requestAnimationFrame(frame);
    };

    soundToggle.addEventListener("click", async () => {
      if (!audio.running) {
        await audio.setEnabled(true);
        soundToggle.textContent = "声音 · 开";
        return;
      }
      const nextEnabled = soundToggle.textContent.includes("关");
      await audio.setEnabled(nextEnabled);
      soundToggle.textContent = nextEnabled ? "声音 · 开" : "声音 · 关";
    });

    document.addEventListener(
      "pointerdown",
      async (event) => {
        if (event.target.closest("#sound-toggle")) return;
        await audio.start().catch(() => {});
        if (audio.running && soundToggle.textContent.includes("点击")) {
          soundToggle.textContent = "声音 · 开";
        }
      },
      { once: true }
    );

    replayButton.addEventListener("click", () => window.location.reload());
    window.addEventListener("resize", () => clockScene.resize());

    clockScene.sync(physics, requestedTime, currentScene);
    clockScene.updateCamera(requestedTime);
    updateLabels(SCENES[currentScene], clockScene);
    timelineFill.style.width = `${(requestedTime / DURATION) * 100}%`;
    timecode.textContent = `${formatTime(requestedTime)} / 00:30`;
    clockScene.render();
    loading.classList.add("done");
    await new Promise((resolve) => requestAnimationFrame(resolve));
    startTime = performance.now() - requestedTime * 1000;
    previousTime = startTime;
    requestAnimationFrame(frame);
  } catch (error) {
    console.error(error);
    loading.classList.add("done");
    errorPanel.hidden = false;
    errorPanel.textContent = `无法启动 3D 场景：${error.message}`;
  }
}

await boot();
