/**
 * Stage.js — renderer, lighting, camera choreography, post-processing and the
 * per-frame bridge between the Rapier simulation and Three.js.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createMaterials } from './materials.js';
import { makeGlowTexture } from './textures.js';
import { buildTower } from './buildTower.js';
import { buildMechanisms } from './mechanisms.js';
import {
  createSky, createStars, createMoon, createDistantCity, createMist, createFireflies, FlowPath,
} from './effects.js';
import { cameraAt, cutWipe } from '../timeline.js';

const smooth = (t, a, b) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const pulseWindow = (t, start, end, fadeIn = 0.35, fadeOut = 0.4) => {
  if (t <= start || t >= end) return 0;
  return Math.min(smooth(t, start, start + fadeIn), 1 - smooth(t, end - fadeOut, end));
};

export class Stage {
  constructor(canvas, mech) {
    this.canvas = canvas;
    this.mech = mech;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x08101e, 0.0062);
    this.camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 420);
    this.camera.position.set(8, 4, 28);

    this.glowTex = makeGlowTexture(64, 'rgba(255,255,255,1)', 'rgba(255,255,255,0.42)');
    this.mats = createMaterials();

    this._buildWorld();
    this._buildLights();
    this._buildFlows();
    this._buildComposer();

    this.camState = { pos: new THREE.Vector3(), target: new THREE.Vector3(), shake: 0 };
    this._lastT = 0;
    this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
  }

  _buildWorld() {
    const S = this.scene;
    S.add(createSky());
    this.stars = createStars();
    S.add(this.stars);
    this.moon = createMoon(new THREE.Vector3(-34, 35, -88));
    S.add(this.moon);
    S.add(createDistantCity());
    this.mist = createMist(this.glowTex);
    S.add(this.mist);
    this.fireflies = createFireflies(this.glowTex);
    S.add(this.fireflies.points);

    this.tower = buildTower(this.mats);
    S.add(this.tower);

    this.mech = this.mech;
    this.mechVisual = buildMechanisms(this.mech, this.mats, this.glowTex);
    S.add(this.mechVisual.root);

    // lantern halo sprites
    this.halos = [];
    const haloMat = new THREE.SpriteMaterial({ map: makeGlowTexture(96, 'rgba(255,214,150,0.95)', 'rgba(255,150,70,0.28)'), color: 0xffb066, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    for (const [x, y, z, s, op] of [
      [-5.1, 5.28, 2.3, 2.6, 0.55], [5.22, 5.28, 2.32, 2.6, 0.55], [-3.7, 5.08, 1.85, 1.9, 0.4],
      [-8.15, 1.45, 5.05, 1.8, 0.45], [8.15, 1.45, 5.05, 1.8, 0.45], [3.15, 4.95, 2.6, 2.4, 0.32],
      [0.15, 8.3, 2.6, 3.2, 0.18], [-1.47, 4.9, -0.72, 1.2, 0.25], [-3.42, 5.02, -1.45, 1.6, 0.22],
    ]) {
      const sp = new THREE.Sprite(haloMat.clone());
      sp.material.opacity = op;
      sp.position.set(x, y, z); sp.scale.set(s, s, 1);
      S.add(sp); this.halos.push(sp);
    }
  }

  _buildLights() {
    const S = this.scene;
    const hemi = new THREE.HemisphereLight(0x445a95, 0x1c110d, 0.9);
    S.add(hemi);

    // cool moonlight key with soft shadows
    const moonLight = new THREE.DirectionalLight(0xaec8ff, 2.35);
    moonLight.position.set(-11, 19, 13);
    moonLight.target.position.set(0, 5.2, 0);
    moonLight.castShadow = true;
    moonLight.shadow.mapSize.set(1536, 1536);
    moonLight.shadow.camera.left = -10.5; moonLight.shadow.camera.right = 10.5;
    moonLight.shadow.camera.top = 14; moonLight.shadow.camera.bottom = -4;
    moonLight.shadow.camera.near = 3; moonLight.shadow.camera.far = 46;
    moonLight.shadow.bias = -0.00045;
    moonLight.shadow.normalBias = 0.035;
    S.add(moonLight); S.add(moonLight.target);
    this.moonLight = moonLight;

    // warm hero fill, upper-left front
    const key = new THREE.DirectionalLight(0xffb86e, 1.25);
    key.position.set(-6, 9, 14);
    key.target.position.set(0, 4.4, 0);
    S.add(key); S.add(key.target);

    // rim light from the right/back to sculpt roofs and bronze
    const rim = new THREE.DirectionalLight(0x6f9eff, 0.9);
    rim.position.set(9, 13, -8);
    rim.target.position.set(0, 7, 0);
    S.add(rim); S.add(rim.target);

    // practical lanterns and spot accents
    const spotWheel = new THREE.SpotLight(0xffb268, 95, 24, Math.PI / 5.2, 0.65, 1.5);
    spotWheel.position.set(-3.2, 6.2, 8.2);
    spotWheel.target.position.set(-2.0, 3.65, 0);
    S.add(spotWheel); S.add(spotWheel.target);
    this.spotWheel = spotWheel;

    const spotPavilion = new THREE.SpotLight(0xffb56b, 70, 20, Math.PI / 5.4, 0.6, 1.5);
    spotPavilion.position.set(4.8, 5.7, 8.4);
    spotPavilion.target.position.set(3.15, 3.15, 1.4);
    S.add(spotPavilion); S.add(spotPavilion.target);

    const wheelGlow = new THREE.PointLight(0xff9e52, 22, 8.5, 2);
    wheelGlow.position.set(-1.9, 4.3, 1.7);
    S.add(wheelGlow);
    const poolGlow = new THREE.PointLight(0x62d8ff, 8, 5.5, 2);
    poolGlow.position.set(-4.3, 2.1, -0.2);
    S.add(poolGlow);
    const pavilionGlow = new THREE.PointLight(0xffab5c, 16, 8, 2);
    pavilionGlow.position.set(3.15, 3.2, 2.75);
    S.add(pavilionGlow);
    const globeGlow = new THREE.PointLight(0x8fc5ff, 16, 8, 2);
    globeGlow.position.set(0.2, 7.8, 2.7);
    S.add(globeGlow);
    const armGlow = new THREE.PointLight(0xffcf8a, 18, 9, 2);
    armGlow.position.set(0.2, 11.25, 2.7);
    S.add(armGlow);
    this.practicals = { wheelGlow, poolGlow, pavilionGlow, globeGlow, armGlow };
  }

  _buildFlows() {
    this.flows = {};
    const mk = (name, pts, opts) => {
      const f = new FlowPath({ points: pts, glowTex: this.glowTex, ...opts });
      this.flows[name] = f;
      this.scene.add(f.points);
    };
    // wheel → 天梯 → 天柱 → top
    mk('main', [
      new THREE.Vector3(-1.85, 3.08, -0.5), new THREE.Vector3(-1.0, 3.0, -0.88),
      new THREE.Vector3(0.15, 3.0, -1.1), new THREE.Vector3(0.15, 4.85, -1.1),
      new THREE.Vector3(0.15, 7.55, -1.1), new THREE.Vector3(0.15, 10.25, -1.1),
      new THREE.Vector3(0.15, 11.2, -0.55),
    ], { count: 70, color: 0x86e8ff, speed: 0.38 });
    mk('globe', [
      new THREE.Vector3(0.15, 7.55, -1.1), new THREE.Vector3(0.2, 7.2, -0.25), new THREE.Vector3(0.55, 7.55, 0.85),
    ], { count: 30, color: 0xffd28a, speed: 0.5 });
    mk('arm', [
      new THREE.Vector3(0.15, 10.25, -1.1), new THREE.Vector3(0.25, 11.1, -0.55), new THREE.Vector3(0.75, 11.55, 0.6),
    ], { count: 34, color: 0xffd28a, speed: 0.5 });
    mk('cam', [
      new THREE.Vector3(0.15, 4.85, -1.1), new THREE.Vector3(1.0, 4.92, -0.6),
      new THREE.Vector3(2.2, 5.05, 0.1), new THREE.Vector3(3.15, 5.12, 0.92),
    ], { count: 40, color: 0xffd28a, speed: 0.5 });
    mk('lift', [
      new THREE.Vector3(-2.2, 3.0, -0.92), new THREE.Vector3(-3.3, 2.95, -1.0), new THREE.Vector3(-4.6, 2.7, -1.05),
    ], { count: 22, color: 0x86e8ff, speed: 0.42 });
  }

  _buildComposer() {
    const size = new THREE.Vector2(window.innerWidth, window.innerHeight);
    this.composer = new EffectComposer(this.renderer);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(size.x, size.y);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(this.renderPass);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.52, 0.62, 0.78);
    this.composer.addPass(this.bloom);
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.composer) {
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(w, h);
      this.bloom.setSize(w, h);
    }
  }

  anchorPosition(name) {
    const A = this.mechVisual.anchors;
    if (name === 'driveMid') return this._driveMid || (this._driveMid = new THREE.Vector3(-1.0, 3.05, -0.86));
    if (A.dynamic && A.dynamic[name]) return A.dynamic[name]();
    return A[name] || null;
  }

  /** Update all visuals for film time t. `dt` is real time since last frame. */
  update(t, dt) {
    const dts = Math.min(0.1, Math.max(0.0, dt));
    // camera choreography (exempt from physics)
    const cam = cameraAt(t);
    const cs = this.camState;
    cs.pos.set(...cam.pos); cs.target.set(...cam.target);
    this.camera.position.copy(cs.pos);
    this.camera.lookAt(cs.target.x, cs.target.y, cs.target.z);
    if (Math.abs(this.camera.fov - cam.fov) > 0.01) {
      this.camera.fov = cam.fov; this.camera.updateProjectionMatrix();
    }

    // sync rigid bodies → meshes
    this.mechVisual.sync(dts, t);

    // atmosphere
    this.stars.userData.material.uniforms.uTime.value = t;
    this.fireflies.mat.uniforms.uTime.value = t;
    this.mist.userData.update(t);
    if (this.moon.userData.halo) {
      const o = 0.5 + 0.05 * Math.sin(t * 0.4);
      this.moon.userData.halo.material.opacity = o;
    }
    // lantern flicker
    const flick = 0.82 + 0.1 * Math.sin(t * 7.1) + 0.08 * Math.sin(t * 13.3 + 1.7);
    this.practicals.wheelGlow.intensity = 22 * (0.85 + 0.15 * flick);
    this.practicals.poolGlow.intensity = 8 * (0.8 + 0.2 * Math.sin(t * 2.2 + 0.5));

    // power-flow annotation (only during the transmission chapter and cam lead-in)
    const mainFade = pulseWindow(t, 15.25, 20.45, 0.35, 0.45);
    const branchFade = pulseWindow(t, 16.1, 20.45, 0.45, 0.45);
    const camFade = Math.max(pulseWindow(t, 15.6, 20.45, 0.5, 0.45) * 0.8, pulseWindow(t, 20.45, 22.2, 0.2, 0.45) * 0.9);
    const liftFade = pulseWindow(t, 4.55, 9.3, 0.4, 0.5) * 0.7;
    this.flows.main.update(dts, mainFade * 0.95);
    this.flows.globe.update(dts, branchFade * 0.9);
    this.flows.arm.update(dts, branchFade * 0.9);
    this.flows.cam.update(dts, camFade * 0.9);
    this.flows.lift.update(dts, liftFade);

    // lights subtly follow the coverage
    const powerMood = pulseWindow(t, 4.3, 9.6, 0.4, 0.5);
    this.spotWheel.intensity = 95 * (1 + 0.12 * powerMood);
  }

  render() {
    this.composer.render();
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
  }
}
