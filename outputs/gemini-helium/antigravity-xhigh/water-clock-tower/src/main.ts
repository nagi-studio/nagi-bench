import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { FILM_DURATION, MAX_FRAME_DT, PHYSICS_DT, SHICHEN_NAMES } from "./config";
import { ClockPhysics } from "./physics/clockPhysics";
import { createProceduralTextures } from "./render/textures";
import { buildTowerScene } from "./render/towerBuilder";
import { SoundEngine } from "./audio/soundEngine";
import { STORY_BEATS, easeInOutCubic, getBeatAt } from "./story/timeline";
import "./styles.css";

function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

async function boot() {
  const canvas = document.getElementById("scene") as HTMLCanvasElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1f2d3e, 0.014);

  // Subtle procedural PBR IBL via RoomEnvironment (zero external HDR assets!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;

  // Atmospheric Northern Song Dawn Lighting
  const hemi = new THREE.HemisphereLight(0x9bc0e8, 0x3f3428, 0.78);
  scene.add(hemi);

  const sunKey = new THREE.DirectionalLight(0xffdfaf, 2.55);
  sunKey.position.set(13, 18, 12);
  sunKey.castShadow = true;
  sunKey.shadow.mapSize.set(1024, 1024);
  sunKey.shadow.camera.near = 2;
  sunKey.shadow.camera.far = 48;
  sunKey.shadow.camera.left = -12;
  sunKey.shadow.camera.right = 12;
  sunKey.shadow.camera.top = 18;
  sunKey.shadow.camera.bottom = -4;
  sunKey.shadow.bias = -0.0008;
  scene.add(sunKey);

  // Cool indigo rim light for dramatic silhouette separation against sky
  const rimLight = new THREE.DirectionalLight(0x7fb4f0, 0.95);
  rimLight.position.set(-12, 12, -10);
  scene.add(rimLight);

  // Warm interior lantern fill lighting gears, puppets & bronze bell
  const lowerGlow = new THREE.PointLight(0xffb562, 10, 14, 1.5);
  lowerGlow.position.set(0.4, 4.3, 1.4);
  scene.add(lowerGlow);
  const gearGlow = new THREE.PointLight(0xffd082, 13, 11, 1.4);
  gearGlow.position.set(0.3, 2.7, -1.6);
  scene.add(gearGlow);
  const pavGlow = new THREE.PointLight(0xffbe68, 14, 12, 1.4);
  pavGlow.position.set(-0.6, 8.9, -0.4);
  scene.add(pavGlow);
  const globeGlow = new THREE.PointLight(0xffcb82, 8.5, 9, 1.5);
  globeGlow.position.set(0.2, 12.1, -0.6);
  scene.add(globeGlow);

  // Also expose deterministic read-only clock telemetry for visual inspection tools
  (window as unknown as { __CLOCK_STATE__?: () => unknown }).__CLOCK_STATE__ = () => ({
    filmTime: Number(filmTime.toFixed(2)),
    ...((physics && { cycles: physics.getCycleHistory().length }) || {}),
  });

  // Camera & OrbitControls (used after film ends or when user toggles free view)
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.15, 160);
  camera.position.set(...STORY_BEATS[0].camFrom);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(...STORY_BEATS[0].lookFrom);
  controls.enabled = false;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 2.6;
  controls.maxDistance = 30;

  // Build procedural textures & Song tower scene
  const textures = createProceduralTextures();
  const tower = buildTowerScene(scene, textures);

  // Initialize real-time Rapier3D physics engine & Web Audio procedural synth
  let physics = await ClockPhysics.create();
  const sound = new SoundEngine();

  // DOM References
  const labelHost = document.getElementById("part-labels")!;
  const captionStep = document.getElementById("caption-step")!;
  const captionMain = document.getElementById("caption-main")!;
  const captionDetail = document.getElementById("caption-detail")!;
  const progressFill = document.getElementById("progress-fill")!;
  const progressTicks = document.getElementById("progress-ticks")!;
  const timeReadout = document.getElementById("time-readout")!;
  const beatReadout = document.getElementById("beat-readout")!;
  const cycleReadout = document.getElementById("cycle-readout")!;
  const btnAudio = document.getElementById("btn-audio")!;
  const audioLabel = document.getElementById("audio-label")!;
  const btnReplay = document.getElementById("btn-replay")!;
  const btnFree = document.getElementById("btn-free")!;

  // Add beat tick marks along timeline
  for (const b of STORY_BEATS) {
    if (b.start <= 0) continue;
    const tick = document.createElement("div");
    tick.className = "prog-tick";
    tick.style.left = `${(b.start / FILM_DURATION) * 100}%`;
    progressTicks.appendChild(tick);
  }

  // Unlock Web Audio on first user interaction (and try immediate unlock for autoplay-enabled environments)
  const unlockAudio = () => sound.unlock();
  window.addEventListener("pointerdown", unlockAudio, { once: true });
  window.addEventListener("keydown", unlockAudio, { once: true });
  sound.unlock();

  let freeMode = false;
  btnAudio.addEventListener("click", () => {
    sound.unlock();
    const next = !sound.isEnabled();
    sound.setEnabled(next);
    audioLabel.textContent = next ? "声音开" : "已静音";
    btnAudio.classList.toggle("active", !next);
  });

  btnFree.addEventListener("click", () => {
    sound.unlock();
    freeMode = !freeMode;
    controls.enabled = freeMode;
    btnFree.classList.toggle("active", freeMode);
    btnFree.textContent = freeMode ? "返回导览" : "自由视角";
    if (!freeMode) {
      // Smoothly return to current beat
      const { beat, localT } = getBeatAt(Math.min(filmTime, FILM_DURATION));
      const e = easeInOutCubic(localT);
      camera.position.set(
        THREE.MathUtils.lerp(beat.camFrom[0], beat.camTo[0], e),
        THREE.MathUtils.lerp(beat.camFrom[1], beat.camTo[1], e),
        THREE.MathUtils.lerp(beat.camFrom[2], beat.camTo[2], e)
      );
      controls.target.set(
        THREE.MathUtils.lerp(beat.lookFrom[0], beat.lookTo[0], e),
        THREE.MathUtils.lerp(beat.lookFrom[1], beat.lookTo[1], e),
        THREE.MathUtils.lerp(beat.lookFrom[2], beat.lookTo[2], e)
      );
    }
  });

  // State
  let filmTime = 0;
  let accumulator = 0;
  let lastBeatId = "";
  let labelEls: Array<{ el: HTMLDivElement; pos: THREE.Vector3 }> = [];
  const projVec = new THREE.Vector3();
  const camTargetPos = new THREE.Vector3(...STORY_BEATS[0].camFrom);
  const camTargetLook = new THREE.Vector3(...STORY_BEATS[0].lookFrom);
  const currentLook = new THREE.Vector3(...STORY_BEATS[0].lookFrom);

  const rebuildLabels = (beatId: string) => {
    labelHost.innerHTML = "";
    labelEls = [];
    const beat = STORY_BEATS.find((b) => b.id === beatId);
    if (!beat) return;
    for (const ld of beat.labels) {
      const el = document.createElement("div");
      el.className = "part-pill";
      el.textContent = ld.text;
      labelHost.appendChild(el);
      labelEls.push({ el, pos: new THREE.Vector3(...ld.world) });
    }
  };

  btnReplay.addEventListener("click", async () => {
    sound.unlock();
    const oldPhys = physics;
    physics = await ClockPhysics.create();
    oldPhys.dispose();
    filmTime = 0;
    accumulator = 0;
    lastBeatId = "";
    freeMode = false;
    controls.enabled = false;
    btnFree.classList.remove("active");
    btnFree.textContent = "自由视角";
    camera.position.set(...STORY_BEATS[0].camFrom);
    currentLook.set(...STORY_BEATS[0].lookFrom);
    controls.target.copy(currentLook);
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Fixed-step simulation loop (deterministic across fast GPUs & slow software WebGL!)
  let prevNow = performance.now();
  let running = true;

  const frame = (now: number) => {
    if (!running) return;
    requestAnimationFrame(frame);

    const rawDt = Math.max(0, (now - prevNow) / 1000);
    prevNow = now;
    const clampedDt = Math.min(rawDt, MAX_FRAME_DT);

    filmTime += clampedDt;
    accumulator += clampedDt;

    // Step Rapier3D strictly at fixed dt = 1/120s
    let substeps = 0;
    while (accumulator >= PHYSICS_DT && substeps < 36) {
      physics.step(PHYSICS_DT);
      accumulator -= PHYSICS_DT;
      substeps++;
    }

    const snap = physics.getSnapshot();
    tower.update(snap, clampedDt);

    // Trigger authentic physics-driven audio & visual sound ripples
    sound.playEvents(snap.events);
    sound.tickAmbient(filmTime);
    for (const ev of snap.events) {
      if (ev.kind === "bell_strike") {
        tower.spawnRipple(ev.position.x, ev.position.y, ev.position.z, 0xf7cf72, 1.15);
      } else if (ev.kind === "drum_strike") {
        tower.spawnRipple(ev.position.x, ev.position.y, ev.position.z, 0xe06d4d, 1.05);
      } else if (ev.kind === "lock_catch") {
        tower.spawnRipple(ev.position.x, ev.position.y, ev.position.z + 0.45, 0xffe096, 0.72);
      }
    }

    // Update camera & storytelling beats
    const { beat, localT } = getBeatAt(Math.min(filmTime, FILM_DURATION));
    if (beat.id !== lastBeatId) {
      lastBeatId = beat.id;
      captionStep.textContent = beat.stepTag;
      captionMain.textContent = beat.captionMain;
      captionDetail.textContent = beat.captionDetail;
      beatReadout.textContent = beat.label;
      rebuildLabels(beat.id);
    }

    // Gentle breathing highlight pulse on the currently-explained mechanical component
    const pulse = 0.55 + 0.45 * Math.sin(filmTime * 3.8);
    if (!freeMode && filmTime <= FILM_DURATION + 2.0) {
      tower.setHighlight(beat.highlight, pulse);
    } else {
      tower.setHighlight(null, 0);
    }

    if (!freeMode) {
      const e = easeInOutCubic(localT);
      camTargetPos.set(
        THREE.MathUtils.lerp(beat.camFrom[0], beat.camTo[0], e),
        THREE.MathUtils.lerp(beat.camFrom[1], beat.camTo[1], e),
        THREE.MathUtils.lerp(beat.camFrom[2], beat.camTo[2], e)
      );
      camTargetLook.set(
        THREE.MathUtils.lerp(beat.lookFrom[0], beat.lookTo[0], e),
        THREE.MathUtils.lerp(beat.lookFrom[1], beat.lookTo[1], e),
        THREE.MathUtils.lerp(beat.lookFrom[2], beat.lookTo[2], e)
      );
      // After film ends, do a serene slow orbit around the living clock tower!
      if (filmTime > FILM_DURATION) {
        const extra = filmTime - FILM_DURATION;
        const baseR = Math.hypot(beat.camTo[0] - beat.lookTo[0], beat.camTo[2] - beat.lookTo[2]);
        const baseA = Math.atan2(beat.camTo[0] - beat.lookTo[0], beat.camTo[2] - beat.lookTo[2]);
        const a = baseA + extra * 0.08;
        camTargetPos.set(beat.lookTo[0] + Math.sin(a) * baseR, beat.camTo[1], beat.lookTo[2] + Math.cos(a) * baseR);
      }
      // Smooth glide between cuts (snappy enough that screenshots at exact seconds hit exact frame)
      const camLerp = 1 - Math.exp(-clampedDt * 4.5);
      camera.position.lerp(camTargetPos, camLerp);
      currentLook.lerp(camTargetLook, camLerp);
      camera.lookAt(currentLook);
      if (beat.fov && Math.abs(camera.fov - beat.fov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, beat.fov, camLerp);
        camera.updateProjectionMatrix();
      }
    } else {
      controls.update();
    }

    // Update timeline & cycle readout
    const pct = Math.min(100, (filmTime / FILM_DURATION) * 100);
    progressFill.style.width = `${pct.toFixed(2)}%`;
    timeReadout.textContent = `${fmtTime(Math.min(filmTime, FILM_DURATION))} / ${fmtTime(FILM_DURATION)}`;
    const shichen = SHICHEN_NAMES[snap.activeShichen % SHICHEN_NAMES.length];
    cycleReadout.textContent = `第 ${snap.cycleCount} 刻 · ${shichen}时`;

    // Render scene
    renderer.render(scene, camera);

    // Project 3D part labels into screen coordinates (clamped cleanly above subtitle bar!)
    const w = window.innerWidth;
    const h = window.innerHeight;
    const labelFade = freeMode
      ? 0
      : Math.min(1, localT * 9.0) * (filmTime > FILM_DURATION ? 0.35 : Math.min(1, (1 - localT) * 7.5 + 0.15));
    for (const item of labelEls) {
      projVec.copy(item.pos).project(camera);
      const px = (projVec.x * 0.5 + 0.5) * w;
      const py = (-projVec.y * 0.5 + 0.5) * h;
      const clampedY = Math.min(py, h - 180);
      const clampedX = Math.max(88, Math.min(w - 88, px));
      const visible = projVec.z > -1 && projVec.z < 1 && projVec.x > -0.98 && projVec.x < 0.98 && projVec.y > -0.92 && projVec.y < 0.94;
      if (visible && labelFade > 0.04) {
        item.el.style.left = `${clampedX}px`;
        item.el.style.top = `${Math.max(92, clampedY)}px`;
        item.el.style.opacity = String(Math.min(0.95, labelFade));
      } else {
        item.el.style.opacity = "0";
      }
    }
  };

  requestAnimationFrame(frame);

  window.addEventListener("beforeunload", () => {
    running = false;
    sound.dispose();
    tower.dispose();
    textures.dispose();
    physics.dispose();
    pmrem.dispose();
    renderer.dispose();
  });
}

boot().catch((err) => {
  console.error("Failed to boot Su Song Water Clock Tower:", err);
});
