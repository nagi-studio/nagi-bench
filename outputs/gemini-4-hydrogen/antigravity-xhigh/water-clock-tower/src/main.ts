import "./styles.css";
import * as THREE from "three";
import { ClockTowerPhysics, PhysicsEvents } from "./physics/ClockTowerPhysics";
import { TowerVisuals } from "./scene/TowerVisuals";
import { SoundEngine } from "./audio/SoundEngine";
import { FilmDirector } from "./director/FilmDirector";

async function bootstrap(): Promise<void> {
  const canvas = document.getElementById("scene-canvas") as HTMLCanvasElement;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);

  const physics = new ClockTowerPhysics();
  await physics.init();

  const visuals = new TowerVisuals(scene);
  const sound = new SoundEngine();
  const director = new FilmDirector();

  // Attempt immediate audio start (works under --autoplay-policy=no-user-gesture-required)
  // and also unlock cleanly on the first user gesture in normal browsers.
  void sound.tryStart();
  const unlockAudio = () => {
    void sound.tryStart().then((ok) => {
      if (ok) updateAudioBtn();
    });
  };
  window.addEventListener("pointerdown", unlockAudio, { once: true });
  window.addEventListener("keydown", unlockAudio, { once: true });

  const btnAudio = document.getElementById("btn-audio") as HTMLButtonElement;
  const btnPause = document.getElementById("btn-pause") as HTMLButtonElement;
  const btnReplay = document.getElementById("btn-replay") as HTMLButtonElement;

  let paused = false;

  const updateAudioBtn = () => {
    if (sound.isMuted()) {
      btnAudio.textContent = "🔇 静音";
    } else if (!sound.isRunning()) {
      btnAudio.textContent = "🔈 点此开声";
    } else {
      btnAudio.textContent = "🔊 声音开";
    }
  };
  updateAudioBtn();

  btnAudio.addEventListener("click", () => {
    if (!sound.isRunning() && !sound.isMuted()) {
      void sound.tryStart().then(updateAudioBtn);
    } else {
      sound.toggleMute();
      updateAudioBtn();
    }
  });

  btnPause.addEventListener("click", () => {
    paused = !paused;
    sound.setPaused(paused);
    btnPause.textContent = paused ? "▶ 继续" : "⏸ 暂停";
  });

  btnReplay.addEventListener("click", () => {
    physics.reset();
    sound.resetMusic();
    paused = false;
    sound.setPaused(false);
    btnPause.textContent = "⏸ 暂停";
    accumulator = 0;
  });

  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  let lastTime = performance.now();
  let accumulator = 0;
  const emptyEvents: PhysicsEvents = {
    waterBucketSplashes: 0,
    waterBasinSplashes: [],
    latchClicks: 0,
    pawlClicks: 0,
    bellStrikes: 0,
    drumStrikes: 0,
    newTicks: 0,
  };

  function tick(now: number): void {
    requestAnimationFrame(tick);

    // Allow up to 0.20s catch-up (12 substeps) so software WebGL (~8-15 FPS)
    // still runs physics & narrative at genuine 1:1 wall-clock time without desync!
    const rawDt = Math.min((now - lastTime) / 1000, 0.2);
    lastTime = now;

    let mergedEvents: PhysicsEvents = {
      waterBucketSplashes: 0,
      waterBasinSplashes: [],
      latchClicks: 0,
      pawlClicks: 0,
      bellStrikes: 0,
      drumStrikes: 0,
      newTicks: 0,
    };

    if (!paused) {
      accumulator += rawDt;
      let steps = 0;
      while (accumulator >= ClockTowerPhysics.FIXED_DT && steps < 12) {
        const ev = physics.stepFixed();
        mergedEvents.waterBucketSplashes += ev.waterBucketSplashes;
        if (ev.waterBasinSplashes.length > 0) {
          mergedEvents.waterBasinSplashes.push(...ev.waterBasinSplashes);
        }
        mergedEvents.latchClicks += ev.latchClicks;
        mergedEvents.pawlClicks += ev.pawlClicks;
        mergedEvents.bellStrikes += ev.bellStrikes;
        mergedEvents.drumStrikes += ev.drumStrikes;
        mergedEvents.newTicks += ev.newTicks;

        accumulator -= ClockTowerPhysics.FIXED_DT;
        steps++;
      }
    }

    const snap = physics.getSnapshot();
    const stage = director.update(snap.simTime, snap, camera, window.innerWidth, window.innerHeight);
    visuals.setActiveStage(stage);
    visuals.update(snap, paused ? emptyEvents : mergedEvents, paused ? 0 : rawDt);
    sound.update(snap.simTime, mergedEvents, paused);

    renderer.render(scene, camera);

    // Expose read-only inspection telemetry for debugging/verification
    (window as unknown as Record<string, unknown>).__TOWER_TELEMETRY__ = {
      simTime: snap.simTime,
      tickCount: snap.tickCount,
      wheelDeg: snap.wheelDeg,
      tianzhuDeg: snap.tianzhuDeg,
      globeDeg: snap.globeDeg,
      armillaryDeg: snap.armillaryDeg,
      dropletCount: snap.droplets.length,
    };
  }

  requestAnimationFrame(tick);
}

void bootstrap();
