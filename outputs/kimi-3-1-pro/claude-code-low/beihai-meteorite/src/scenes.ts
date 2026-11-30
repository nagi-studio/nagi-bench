import * as THREE from "three";
import { applyPose, float, idle, lerpPose, aim, voxelMaterial, voxelModel, voxelSphere } from "@agentbench/voxel-kit";
import { box, lightRig, makeFigure, makeMeteor, makePistol, starField, textPanel, vaporCloud, C } from "./art";

export type SceneName = "prologue" | "collector" | "workshop" | "basement" | "orbit";
interface SceneEntry { root: THREE.Group }
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => { const p = clamp(x); return p * p * (3 - 2 * p); };

export class FilmWorld {
  readonly entries = new Map<SceneName, SceneEntry>();
  readonly camera: THREE.PerspectiveCamera;
  private zhangHome = makeFigure("zhang");
  private collector = makeFigure("collector");
  private machinist = makeFigure("zhang");
  private shooter = makeFigure("suit");
  private basementShooter = makeFigure("zhang");
  private crowd: ReturnType<typeof makeFigure>[] = [];
  private meteors: THREE.Mesh[] = [];
  private spindle = new THREE.Group();
  private indoorPistol = makePistol();
  private spacePistol = makePistol();
  private earth: THREE.Mesh;
  private station = new THREE.Group();
  private airlock = new THREE.Group();
  private vapor: THREE.Group[] = [];
  private bullets = new THREE.Group();
  private stars = starField(1300, 700);
  private sun: THREE.Mesh;
  private targetMarker = textPanel("航 天 系 统 高 层 会 议\nHUANGHE STATION", 9, 2.4, "#c5d2d1", "#15252c", 25);
  private workshopBits = new THREE.Group();
  private basementTarget = new THREE.Group();
  private holeMeshes: THREE.Mesh[] = [];

  constructor(private scene: THREE.Scene) {
    this.camera = new THREE.PerspectiveCamera(43, 1, 0.04, 1600);
    this.scene.add(this.camera);
    this.buildPrologue(); this.buildCollector(); this.buildWorkshop(); this.buildBasement(); this.buildOrbit();
    this.earth = this.entries.get("orbit")!.root.getObjectByName("earth") as THREE.Mesh;
    this.sun = this.entries.get("orbit")!.root.getObjectByName("sun") as THREE.Mesh;
    for (const { root } of this.entries.values()) { root.visible = false; this.scene.add(root); }
  }

  activate(name: SceneName): void {
    for (const [key, entry] of this.entries) entry.root.visible = key === name;
  }

  private entry(name: SceneName): THREE.Group {
    const root = new THREE.Group(); root.name = `scene:${name}`; this.entries.set(name, { root }); return root;
  }

  private buildPrologue(): void {
    const root = this.entry("prologue"); root.add(starField(850, 240, 3));
    const meteor = makeMeteor(8, 0.13); meteor.position.set(2.7, 0, -1); root.add(meteor); this.meteors.push(meteor);
    const rim = new THREE.DirectionalLight(0xb9d9e5, 4); rim.position.set(-4, 3, 4); root.add(rim);
    root.add(new THREE.AmbientLight(0x253341, 0.5));
  }

  private buildCollector(): void {
    const root = this.entry("collector");
    root.add(box([14, 0.2, 12], 0x30281f, [0, -0.12, 1]));
    root.add(box([14, 5, 0.25], 0x3b3024, [0, 2.4, -3.7]));
    root.add(box([0.25, 5, 12], 0x2c271f, [-5, 2.4, 1]));
    for (let x = -3.8; x <= 3.8; x += 2.5) {
      const shelf = new THREE.Group(); shelf.position.set(x, 0, -3.2);
      shelf.add(box([2.15, 3.4, 0.55], 0x241c15, [0, 1.7, 0]));
      shelf.add(box([1.9, 3.05, 0.6], 0x171b1b, [0, 1.72, 0.06], { transparent: true, opacity: 0.85, roughness: 0.1 }));
      for (let j = 0; j < 3; j++) {
        shelf.add(box([2, 0.06, 0.65], 0x6b5941, [0, 0.55 + j, 0.12]));
        for (let k = 0; k < 3; k++) {
          const stone = makeMeteor(2 + ((j + k) % 2), 0.04); stone.scale.setScalar(0.8); stone.position.set(-0.62 + k * 0.62, 0.7 + j, 0.48); shelf.add(stone);
          const lamp = box([0.12, 0.08, 0.12], 0xf5d6a0, [-0.62 + k * 0.62, 1.03 + j, 0.34], { emissive: 0xf0ad57, emissiveIntensity: 2 }); shelf.add(lamp);
        }
      } root.add(shelf);
    }
    root.add(box([3.4, 0.18, 1.45], 0x72573a, [0, 0.83, 1.2]));
    root.add(box([0.18, 1.5, 1.2], 0x493724, [-1.4, 0.15, 1.2])); root.add(box([0.18, 1.5, 1.2], 0x493724, [1.4, 0.15, 1.2]));
    this.zhangHome.root.position.set(-0.85, 0, -0.2); this.zhangHome.root.rotation.y = 0.25;
    this.collector.root.position.set(0.85, 0, 2.35); this.collector.root.rotation.y = Math.PI + 0.3;
    root.add(this.zhangHome.root, this.collector.root);
    for (let i = 0; i < 3; i++) { const m = makeMeteor(3, 0.028); m.position.set(-0.45 + i * 0.45, 1.02, 1.05); root.add(m); this.meteors.push(m); }
    const tea = box([0.16, 0.18, 0.16], 0x9b8b69, [0.5, 1.03, 1.45]); root.add(tea);
    const lamp = new THREE.PointLight(0xffc77d, 18, 9, 2); lamp.position.set(-0.5, 2.8, 1.5); lamp.castShadow = true; root.add(lamp);
    const shade = box([0.8, 0.12, 0.8], 0x8c7047, [-0.5, 2.8, 1.5]); root.add(shade);
    lightRig(root, 0xe3c395, 1.15);
    const scroll = textPanel("尘 世 之 外", 2.1, 0.75, "#b9a57e", "#28241c", 43); scroll.position.set(0, 3.6, -3.52); root.add(scroll);
  }

  private buildWorkshop(): void {
    const root = this.entry("workshop");
    root.add(box([14, 0.2, 12], 0x293034, [0, -0.1, 0])); root.add(box([14, 5, 0.2], 0x3c474a, [0, 2.4, -3.5]));
    root.add(box([4, 2.8, 2.7], 0x46575a, [0.5, 1.35, -0.5])); root.add(box([3.3, 1.9, 0.08], 0x111a1e, [0.5, 1.65, 0.88]));
    root.add(box([3.25, 0.12, 1.7], 0x718085, [0.5, 0.78, 0.1], { metalness: 0.65, roughness: 0.35 }));
    const windowMat = { transparent: true, opacity: 0.28, metalness: 0.2, roughness: 0.1 };
    root.add(box([3.3, 1.7, 0.06], 0x89a7ac, [0.5, 1.65, 0.94], windowMat));
    this.spindle.position.set(0.5, 1.75, 0.3);
    this.spindle.add(box([0.35, 1.3, 0.35], 0x9aa4a3, [0, 0.35, 0], { metalness: 0.8, roughness: 0.25 }));
    this.spindle.add(box([0.1, 0.65, 0.1], 0xb4a67d, [0, -0.62, 0], { metalness: 0.9 })); root.add(this.spindle);
    const stock = makeMeteor(4, 0.09); stock.position.set(0.5, 1.03, 0.35); root.add(stock);
    this.machinist.root.position.set(-1.65, 0, 1.1); this.machinist.root.rotation.y = 2.65; root.add(this.machinist.root);
    const panel = textPanel("CNC / 07\n自动加工", 1.25, 0.65, "#8fbdba", "#152629", 42); panel.position.set(2.54, 1.85, 0.15); panel.rotation.y = -0.4; root.add(panel);
    for (let i = 0; i < 36; i++) {
      const bit = box([0.055, 0.055, 0.17], 0x77736a, [0, 0, 0], { metalness: 0.8, roughness: 0.4 });
      this.workshopBits.add(bit);
    } root.add(this.workshopBits);
    const cool = new THREE.PointLight(0xa4d6df, 16, 10, 2); cool.position.set(0, 4, 1); root.add(cool);
    lightRig(root, 0xaecbd1, 1.65);
    for (let i = 0; i < 5; i++) root.add(box([1.6, 0.06, 0.16], 0xd8e6df, [-4 + i * 2, 4.4, -0.5], { emissive: 0x9fbfc1, emissiveIntensity: 2 }));
  }

  private buildBasement(): void {
    const root = this.entry("basement");
    root.add(box([9, 0.15, 11], 0x2b2b29, [0, -0.08, 0])); root.add(box([9, 3.8, 0.2], 0x373733, [0, 1.85, -4]));
    root.add(box([0.2, 3.8, 11], 0x30312f, [-3.4, 1.85, 0])); root.add(box([0.2, 3.8, 11], 0x30312f, [3.4, 1.85, 0]));
    root.add(box([2.8, 0.15, 1.4], 0x5c4c38, [0, 0.88, 0.7]));
    this.basementShooter.root.position.set(0, 0, 2.1); this.basementShooter.root.rotation.y = Math.PI; root.add(this.basementShooter.root);
    this.basementShooter.anchors.handR.add(this.indoorPistol);
    this.basementTarget.position.set(0, 0, -2.8);
    this.basementTarget.add(box([1.25, 1.45, 0.38], 0xb7b4a7, [0, 1.3, 0]));
    this.basementTarget.add(box([0.85, 1.0, 0.42], 0x743b35, [0, 1.3, 0.04]));
    for (let i = 0; i < 4; i++) { const h = box([0.06, 0.06, 0.03], 0x171718, [-0.25 + (i % 2) * 0.45, 1.05 + Math.floor(i / 2) * 0.45, 0.28]); h.visible = false; this.holeMeshes.push(h); this.basementTarget.add(h); }
    root.add(this.basementTarget);
    for (let i = 0; i < 12; i++) {
      const round = new THREE.Mesh(voxelModel({ palette: { "#": 0x827259, M: 0x444b4c }, layers: [["M#"], ["M#"]], voxel: 0.04 }), voxelMaterial({ metalness: 0.7 }));
      round.position.set(-0.9 + (i % 6) * 0.32, 1.02, 0.4 + Math.floor(i / 6) * 0.35); root.add(round);
    }
    const bulb = new THREE.PointLight(0xffd69b, 12, 8, 2); bulb.position.set(0, 3.1, 0); bulb.castShadow = true; root.add(bulb);
    root.add(box([0.25, 0.22, 0.25], 0xf4d5a2, [0, 3.1, 0], { emissive: 0xffc677, emissiveIntensity: 3 }));
    root.add(new THREE.AmbientLight(0x46515b, 0.42));
  }

  private buildOrbit(): void {
    const root = this.entry("orbit"); root.add(this.stars);
    const earthGeo = voxelSphere(34, (x, y, z) => {
      const lat = Math.abs(y - 34) / 34;
      const n = Math.sin(x * 0.47 + z * 0.19) + Math.sin(z * 0.36 - y * 0.21) + Math.sin((x + y + z) * 0.13);
      if (lat > 0.86) return 0xc3d8d8;
      if (n > 1.05) return (x + z) % 4 === 0 ? 0x7b8c68 : 0x526e59;
      if (n < -1.35 && y % 3 === 0) return 0x8aa8ac;
      return (x * 7 + z * 3) % 5 === 0 ? 0x245d7b : 0x17445f;
    }, { voxel: 1.75 });
    const earth = new THREE.Mesh(earthGeo, voxelMaterial({ roughness: 0.94, metalness: 0 })); earth.name = "earth"; earth.position.set(0, -72, -82); root.add(earth);
    const sun = new THREE.Mesh(voxelSphere(5, 0xffe5ad, { voxel: 2.2 }), voxelMaterial({ emissive: 0xffad43, emissiveIntensity: 4 })); sun.name = "sun"; sun.position.set(58, -18, -135); root.add(sun);
    const sunLight = new THREE.DirectionalLight(0xffc482, 3.8); sunLight.position.set(70, 10, 20); root.add(sunLight);
    const fill = new THREE.DirectionalLight(0x5a8fc4, 1.6); fill.position.set(-20, -50, 30); root.add(fill); root.add(new THREE.AmbientLight(0x142133, 0.65));
    this.station.position.set(0, 12, -145);
    this.station.add(box([12, 12, 18], 0x77858a, [0, 0, 0], { metalness: 0.72, roughness: 0.4 }));
    for (let i = 0; i < 36; i++) {
      const a = i / 36 * Math.PI * 2; const r = 34;
      const segment = box([6.4, 4, 5], i % 3 === 0 ? 0x8e9999 : 0x586970, [Math.cos(a) * r, Math.sin(a) * r, 0], { metalness: 0.55, roughness: 0.5 }); segment.rotation.z = a + Math.PI / 2; this.station.add(segment);
      if (i % 6 === 0) { const spoke = box([29, 1.4, 1.4], 0x596a70, [Math.cos(a) * 15, Math.sin(a) * 15, 0], { metalness: 0.65 }); spoke.rotation.z = a; this.station.add(spoke); }
    }
    for (let y = -18; y <= 18; y += 12) this.station.add(box([2.5, 2.5, 50], 0x6e7f83, [0, y, 0], { metalness: 0.65 }));
    this.airlock.position.set(0, 0, 10); this.airlock.add(box([7, 7, 1], 0x24333b, [0, 0, 0])); this.airlock.add(box([5.5, 5.5, 1.2], 0x10191f, [0, 0, 0.3]));
    this.station.add(this.airlock);
    this.targetMarker.position.set(-9, 6, 10); this.station.add(this.targetMarker); root.add(this.station);
    // 太空电梯与远处船坞骨架，强化“脐带”的意象。
    root.add(box([1.3, 240, 1.3], 0x546d77, [0, -100, -145], { emissive: 0x15242a, emissiveIntensity: 0.5 }));
    const dock = new THREE.Group(); dock.position.set(-100, 32, -230);
    for (let x = -20; x <= 20; x += 10) for (let y = -10; y <= 10; y += 10) dock.add(box([1, 1, 70], 0x43565d, [x, y, 0]));
    for (let z = -35; z <= 35; z += 10) { dock.add(box([42, 1, 1], 0x43565d, [0, -10, z])); dock.add(box([42, 1, 1], 0x43565d, [0, 10, z])); }
    root.add(dock);
    this.shooter.root.position.set(0, 0, 0); this.shooter.root.rotation.y = Math.PI; this.shooter.anchors.handR.add(this.spacePistol); root.add(this.shooter.root);
    for (let i = 0; i < 30; i++) {
      const f = makeFigure(i === 4 || i === 5 || i === 6 ? "expert" : "crowd", i); root.add(f.root); this.crowd.push(f);
      const cloud = vaporCloud(); cloud.visible = false; root.add(cloud); this.vapor.push(cloud);
    }
    for (let i = 0; i < 30; i++) {
      const bullet = box([0.035, 0.035, 0.32], 0x87837a, [0, 0, 0], { emissive: 0x2b241b, emissiveIntensity: 0.5 }); this.bullets.add(bullet);
    } root.add(this.bullets);
  }

  private setCamera(position: THREE.Vector3, target: THREE.Vector3, fov = 43): void {
    this.camera.position.copy(position); this.camera.lookAt(target);
    if (this.camera.fov !== fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
  }

  update(shot: string, t: number, local: number): void {
    this.station.rotation.z = t * 0.003;
    this.sun.position.y = -18 - Math.max(0, t - 154) * 0.42;
    this.spacePistol.visible = t >= 236;
    if (["scope-targets", "prep-glove", "prep-gun", "shooting", "flight", "aftermath", "return"].includes(shot)) {
      this.shooter.root.visible = true;
      this.shooter.root.position.set(0, 0, 0);
      this.shooter.root.rotation.set(0, Math.PI, 0);
      this.station.rotation.z = t * 0.003;
      this.crowd.forEach((f, i) => {
        const row = Math.floor(i / 10), col = i % 10;
        f.root.visible = true; f.root.rotation.set(0, 0, 0);
        f.root.position.set((col - 4.5) * 1.25, 8 + (1 - row) * 1.35, -88);
        this.vapor[i]!.visible = false;
      });
      this.bullets.visible = false;
    }
    switch (shot) {
      case "cold-meteor": {
        const m = this.meteors[0]!; m.rotation.set(t * 0.08, t * 0.16, t * 0.04); m.position.x = 2.7 - local * 0.055;
        this.setCamera(v3(0, 0.2, 7.5), v3(1.7, 0, -1), 39); break;
      }
      case "collector-wide": {
        applyPose(this.zhangHome, idle(t)); applyPose(this.collector, { ...idle(t), armR: [-0.65 + Math.sin(t) * 0.08, 0, 0.15] });
        this.setCamera(v3(4.4, 2.35, 5.8), v3(0, 1.15, 0.8), 46); break;
      }
      case "collector-tea":
        this.setCamera(v3(-2.9, 1.65, 3.5), v3(0.25, 1.35, 1.25), 38); break;
      case "collector-stones": {
        applyPose(this.collector, { ...idle(t), neck: [0.18, -0.15, 0], armR: [-1.0, 0.1, 0.15] });
        this.setCamera(v3(2.8, 1.65, 2.8), v3(0, 1.02, 1.05), 34); break;
      }
      case "collector-price":
        this.setCamera(v3(-1.9, 1.62, 2.55), v3(-0.82, 1.42, -0.05), 35); break;
      case "cnc-wide": {
        applyPose(this.machinist, { ...idle(t), armR: [-0.9, 0, 0.1], neck: [0.18, 0.2, 0] });
        this.spindle.rotation.y = t * 22; this.spindle.position.y = 1.75 - Math.sin(local * 0.5) * 0.12;
        this.setCamera(v3(5, 2.7, 5.5), v3(0.2, 1.25, 0), 44); break;
      }
      case "cnc-macro": {
        this.spindle.rotation.y = t * 26;
        this.workshopBits.children.forEach((b, i) => { const p = (local * 0.65 + i / 36) % 1; b.position.set(0.5 + Math.sin(i * 2.4) * p * 0.7, 1.12 - p * 0.8, 0.35 + Math.cos(i * 2.4) * p * 0.6); b.scale.setScalar(1 - p * 0.7); });
        this.setCamera(v3(1.9, 1.55, 2.3), v3(0.5, 1.05, 0.3), 35); break;
      }
      case "cnc-parts": {
        this.workshopBits.children.forEach((b, i) => { b.position.set(-1.15 + (i % 9) * 0.27, 0.98, 0.8 + Math.floor(i / 9) * 0.25); b.rotation.set(0, 0, Math.PI / 2); });
        this.setCamera(v3(0.15, 3.7, 3.6), v3(0, 0.95, 1.1), 36); break;
      }
      case "basement-load":
        this.holeMeshes.forEach((h) => h.visible = false);
        applyPose(this.basementShooter, { ...idle(t), armR: [-0.75, 0, 0.05], armL: [-1.05, 0, -0.2], neck: [0.25, 0, 0] });
        this.setCamera(v3(2.65, 1.5, 2.2), v3(0, 1.0, 0.75), 38); break;
      case "basement-test": {
        const fireTimes = [110, 111.2, 112.4, 113.6];
        const dt = Math.min(...fireTimes.map((x) => Math.abs(t - x)));
        applyPose(this.basementShooter, { ...aim(0, 0), armR: [-Math.PI / 2 + (dt < 0.13 ? 0.14 : 0), 0, 0.09], armL: [-0.5, 0, -0.2] });
        (this.indoorPistol.getObjectByName("muzzle-flash") as THREE.Mesh).visible = dt < 0.075;
        this.holeMeshes.forEach((h, i) => h.visible = t > fireTimes[i]! + 0.08);
        this.setCamera(v3(2.5, 1.65, 1.4), v3(0, 1.25, -0.8), 42); break;
      }
      case "basement-after": {
        (this.indoorPistol.getObjectByName("muzzle-flash") as THREE.Mesh).visible = false;
        applyPose(this.basementShooter, { ...idle(t), armR: [-0.6, 0, 0.1], neck: [0.24, 0, 0] });
        this.setCamera(v3(1.45, 1.45, -1.25), v3(0, 1.25, -2.75), 34); break;
      }
      case "orbit-establish":
        this.shooter.root.visible = false; this.crowd.forEach((f) => f.root.visible = false); this.bullets.visible = false;
        this.station.rotation.z = t * 0.003;
        this.setCamera(v3(90 - local * 1.5, 45, 75 - local * 1.4), v3(0, -5, -110), 46); break;
      case "orbit-wait": {
        this.shooter.root.visible = true; this.crowd.forEach((f) => f.root.visible = false); this.bullets.visible = false;
        this.station.rotation.z = t * 0.003;
        applyPose(this.shooter, float(t)); this.shooter.root.position.set(Math.sin(t * 0.2) * 0.08, Math.sin(t * 0.3) * 0.12, 0);
        this.sun.position.y = -18 - (t - 154) * 0.42;
        this.setCamera(v3(5.5 - local * 0.05, 2.4, 8.5), v3(0, 0.9, -4), 40); break;
      }
      case "orbit-earth":
        this.setCamera(v3(-3, 2.2, 4.2), v3(0, 1.2, 0), 32); break;
      case "airlock": {
        this.crowd.forEach((f, i) => {
          f.root.visible = true; const row = Math.floor(i / 10), col = i % 10;
          f.root.rotation.set(0, 0, 0);
          const p = smooth(local / 17); const tx = (col - 4.5) * 1.25; const ty = 8 + (1 - row) * 1.35;
          f.root.position.set(tx * p, 12 + (ty - 12) * p, -133 + p * 45 + Math.sin(t * 0.3 + i) * 0.04);
          applyPose(f, lerpPose(float(t + i), { armR: [-0.2, 0, 0.12], armL: [-0.2, 0, -0.12], legR: [-0.1, 0, 0], legL: [0.1, 0, 0] }, p));
        });
        this.setCamera(v3(18, 13, -87), v3(0, 9, -118), 42); break;
      }
      case "scope-targets": {
        this.setCamera(v3(0.8, 9.6, -72), v3(0, 9, -88), 24); break;
      }
      case "prep-glove": {
        applyPose(this.shooter, { ...float(t), armR: [-1.0, 0, 0.2], armL: [-1.2, 0, -0.3] });
        this.setCamera(v3(1.25, 1.6, 2.0), v3(0, 1.3, 0), 34); break;
      }
      case "prep-gun": {
        applyPose(this.shooter, { ...float(t), armR: [-1.25, 0, 0.12], armL: [-1.1, 0, -0.35] });
        this.spacePistol.visible = true;
        this.setCamera(v3(-1.4, 1.45, 1.7), v3(0, 1.35, 0), 31); break;
      }
      case "shooting": {
        const index = Math.floor((t - 254) / 0.5); const phase = ((t - 254) % 0.5 + 0.5) % 0.5;
        const firing = index >= 0 && index < 30 && phase < 0.065;
        (this.spacePistol.getObjectByName("muzzle-flash") as THREE.Mesh).visible = firing;
        applyPose(this.shooter, { ...aim(0, 0), armR: [-Math.PI / 2 + (phase < 0.15 ? 0.09 * (1 - phase / 0.15) : 0), 0, 0.09], armL: [-1.25, 0, -0.2], legR: [-0.4, 0, 0.1], legL: [-0.2, 0, -0.1] });
        this.shooter.root.position.z = phase < 0.2 ? phase * 0.08 : 0.016;
        this.setCamera(v3(1.4, 1.6, 2.4), v3(0, 1.4, -4), 37); break;
      }
      case "flight": {
        (this.spacePistol.getObjectByName("muzzle-flash") as THREE.Mesh).visible = false; this.bullets.visible = true;
        this.bullets.children.forEach((b, i) => {
          const flight = ((t - 270) + i * 0.035) / 10; const p = clamp(flight);
          b.position.set((i % 3 - 1) * 1.25 * p, 9 + (Math.floor(i / 3) % 3 - 1) * 0.2 * p, -88 + p * 4);
          b.visible = i < 12;
        });
        this.setCamera(v3(5, 10, -76), v3(0, 9, -88), 31); break;
      }
      case "impact": {
        this.bullets.visible = false;
        const hit = [4, 5, 6, 14, 15];
        this.crowd.forEach((f, i) => {
          f.root.visible = true;
          f.root.rotation.set(0, 0, 0);
          const row = Math.floor(i / 10), col = i % 10;
          f.root.position.set((col - 4.5) * 1.25, 8 + (1 - row) * 1.35, -88);
          applyPose(f, { ...float(t + i), armR: [-0.2, 0, 0.12], armL: [-0.2, 0, -0.12] });
          this.vapor[i]!.visible = false;
          const isHit = hit.includes(i); const since = t - (280 + hit.indexOf(i) * 0.55);
          if (isHit && since > 0) {
            f.root.rotation.z = Math.sin(since * 0.7 + i) * 0.2 + since * 0.035;
            f.root.position.y += 0; // absolute crowd positions are restored by the next airlock update
            this.vapor[i]!.visible = true; this.vapor[i]!.position.copy(f.root.position).add(v3(0, 1.1, 0.2));
            this.vapor[i]!.children.forEach((p, j) => { const q = clamp(since * 0.8 - j * 0.025); p.position.set(Math.sin(j * 4.1) * q * 1.6, Math.cos(j * 2.3) * q, q * (0.6 + j * 0.05)); p.scale.setScalar(0.5 + q); });
          }
          if (t > 292) { const retreat = smooth((t - 292) / 12); f.root.position.z = -88 - retreat * 45; f.root.position.x *= 1; }
        });
        this.setCamera(v3(8, 11, -72), v3(0, 9, -88), 34); break;
      }
      case "aftermath": {
        this.vapor.forEach((c) => c.visible = false);
        applyPose(this.shooter, float(t)); this.shooter.root.rotation.y = Math.PI - smooth((t - 310) / 10) * 1.4;
        this.setCamera(v3(-3.4, 2.0, 4.8), v3(0, 1.1, 0), 36); break;
      }
      case "return": {
        applyPose(this.shooter, float(t)); this.shooter.root.position.z = -local * 0.12; this.shooter.root.position.y = local * 0.035;
        this.setCamera(v3(6 + local * 0.12, 2.5, 7), v3(0, 0.8, -1), 40); break;
      }
      case "epilogue":
        this.shooter.root.visible = false; this.crowd.forEach((f) => f.root.visible = false); this.vapor.forEach((c) => c.visible = false);
        this.setCamera(v3(28 - local * 0.8, 5, 35 - local * 0.5), v3(0, -42, -85), 43); break;
    }
  }
}
