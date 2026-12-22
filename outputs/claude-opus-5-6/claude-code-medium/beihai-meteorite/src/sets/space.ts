import * as THREE from "three";
import type { Pose } from "@agentbench/voxel-kit";
import { ACADEMICIAN, Actor, CHIEF_DESIGNER, COMMANDER, ZHANG, backpack, extraFace, gauntlet, magazine, photoCamera, pistol, scopeProp, spacesuit } from "../cast";
import { EarthSky, Puffs, glowCard } from "../fx";
import { Grid, boxMesh, chunked, glow, glyphMesh, hash, matte, metal, rod, shade } from "../vox";

/* --------------------------------------------------------- Yellow River wheel */

let wheelCache: { hull: THREE.BufferGeometry; lights: THREE.BufferGeometry } | null = null;
export function wheel(): THREE.Group {
  if (!wheelCache) {
    const n = 124, d = 14, c = n / 2;
    const hull = new Grid(n, n, d), lit = new Grid(n, n, d);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = x + 0.5 - c, dy = y + 0.5 - c, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
      const seg = Math.floor(((a + Math.PI) / (Math.PI * 2)) * 48);
      for (let z = 0; z < d; z++) {
        const zc = Math.abs(z + 0.5 - d / 2);
        if (r > 49 && r < 61 && zc < 6.6 - Math.max(0, r - 58) * 1.4 - Math.max(0, 51 - r)) {
          const panel = seg % 2 ? 0xaab2b6 : 0xc4c9ca;
          hull.set(x, y, z, shade(seg % 8 === 0 ? 0x596268 : r > 57 ? 0x7e888d : panel, 0.92 + hash(x, y, z) * 0.12));
          if (zc > 5.4 && (r > 52.4 && r < 53.8 || r > 55.2 && r < 56.4) && hash(x, y, 5) > 0.42) lit.set(x, y, z, hash(x, y) > 0.3 ? 0xffc070 : 0xbfe4ff);
        }
        for (let k = 0; k < 3; k++) {
          const b = (k * Math.PI) / 3 + 0.26, w = -dx * Math.sin(b) + dy * Math.cos(b);
          if (r < 50 && r > 9 && Math.abs(w) < 2.2 && zc < 2.4) hull.set(x, y, z, shade(Math.floor(r) % 7 === 0 ? 0x59636a : 0x9aa3a8, 0.95 + hash(x, y, z) * 0.08));
        }
        if (r < 11 && zc < 7) hull.set(x, y, z, shade(r > 9 ? 0x6a747a : 0xb8bfc2, 0.92 + hash(x, y, z) * 0.12));
        if (r < 5 && zc > 6) lit.set(x, y, z, 0xffb060);
        if (Math.abs(r - 30) < 1.1 && zc < 1.2) hull.set(x, y, z, 0x848e94);
      }
    }
    wheelCache = { hull: hull.geometry({ voxel: 1, ao: 0.4 }), lights: lit.geometry({ voxel: 1.02, ao: 0 }) };
  }
  const g = new THREE.Group();
  g.add(chunked(new THREE.Mesh(wheelCache.hull, matte()), 31), new THREE.Mesh(wheelCache.lights, new THREE.MeshBasicMaterial({ vertexColors: true })));
  // The elevator cable threads the hub and falls toward the planet.
  return g;
}

/* ---------------------------------------------------------------- open orbit */

const EARTH_DIR = new THREE.Vector3(0.1, -0.1, -1);
const SUN_SIDE = new THREE.Vector3(1, 0.3, 0);

export type SuitState = { visor: "gold" | "clear"; bareR: boolean };

export class Orbit {
  readonly scene = new THREE.Scene();
  readonly sky = new EarthSky(EARTH_DIR.clone(), SUN_SIDE.clone());
  readonly zhang = new Actor(ZHANG, spacesuit({ accent: "#3b5e8c", visor: "gold" }), 1.82, true);
  private readonly suits: Record<string, THREE.Texture> = {
    gold0: spacesuit({ accent: "#3b5e8c", visor: "gold" }), gold1: spacesuit({ accent: "#3b5e8c", visor: "gold", bareR: true }),
    clear0: spacesuit({ accent: "#3b5e8c", visor: "clear" }), clear1: spacesuit({ accent: "#3b5e8c", visor: "clear", bareR: true }),
  };
  readonly gun = pistol(true);
  readonly scopeL = scopeProp();
  readonly glove = gauntlet(0x3b5e8c);
  readonly mags = [0, 1, 2].map(() => magazine());
  readonly station = wheel();
  readonly base: THREE.Mesh;
  readonly sun = new THREE.DirectionalLight(0xffffff, 3);
  readonly fill = new THREE.DirectionalLight(0x7fa8d8, 0.35);
  readonly hemi = new THREE.HemisphereLight(0x223650, 0x05070a, 0.55);
  readonly flash = new THREE.PointLight(0xffa850, 0, 6, 1.3);
  readonly flashCard = glowCard(0xffb060, 1, 9);
  readonly puffs: Puffs;
  readonly frost: Puffs;
  readonly slugs: THREE.InstancedMesh;
  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x010206);
    s.add(this.sky.root);
    this.station.scale.setScalar(0.26);
    this.station.position.set(270, 26, -58);
    this.station.rotation.set(0.2, -1.0, 0.15);
    s.add(this.station);
    this.base = boxMesh(0.5, 0.35, 0.35, glow(0xd8e6f0, 0.9), -300, -20, -120);
    s.add(this.base);
    this.zhang.fig.anchors.back.add(backpack(0x3b5e8c));
    this.zhang.fig.anchors.handR.add(this.gun);
    this.zhang.fig.anchors.handL.add(this.scopeL);
    s.add(this.zhang.fig.root, this.glove, ...this.mags);
    const px = 0.05625;
    this.glove.scale.setScalar(px);
    this.mags.forEach((m) => m.scale.setScalar(px));
    this.puffs = new Puffs(420, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, depthWrite: false, emissive: 0x223044, emissiveIntensity: 0.3 }));
    this.frost = new Puffs(80, new THREE.MeshLambertMaterial({ color: 0xdff2ff, emissive: 0x446080, emissiveIntensity: 0.5 }));
    s.add(this.puffs.mesh, this.frost.mesh);
    const slug = rod(9, 17, 0.0058, (z, e) => ((z + (e ? 1 : 0)) % 5 === 0 ? 0xc9c4b8 : 0x8b8780));
    this.slugs = new THREE.InstancedMesh(slug, metal(0.35, 0.35), 30);
    this.slugs.frustumCulled = false;
    s.add(this.slugs, this.flash, this.flashCard);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera;
    sc.left = sc.bottom = -1.6; sc.right = sc.top = 1.6; sc.near = 1; sc.far = 20;
    this.sun.shadow.bias = -0.002;
    this.sun.shadow.normalBias = 0.015;
    this.fill.position.set(2, 1.5, 6);
    s.add(this.sun, this.sun.target, this.fill, this.hemi);
  }
  reset(elevation: number): void {
    this.sunset = elevation;
    this.zhang.hide();
    this.gun.visible = false;
    this.gun.getObjectByName("scope")!.visible = true;
    this.scopeL.visible = false;
    this.glove.visible = false;
    for (const m of this.mags) m.visible = false;
    this.slugs.visible = false;
    this.flash.intensity = 0;
    this.flashCard.visible = false;
    this.puffs.begin();
    this.frost.begin();
    this.sky.u.fade.value = 1;
    this.fill.intensity = 0.35;
    this.fill.color.setHex(0x9fbde4);
    this.fill.position.set(2, 1.5, 6);
    this.hemi.intensity = 0.55;
    this.station.visible = true;
    this.sky.earth.rotation.set(0.35, 2.1, 0.12);
  }
  private sunset = 3;
  suit(st: SuitState): void {
    this.zhang.wear(this.suits[st.visor + (st.bareR ? "1" : "0")]!);
  }
  /** Call once the camera is final: aligns sky cards and the sun light. */
  finish(camera: THREE.Camera, focus: THREE.Vector3): void {
    this.sky.set(this.sunset, camera);
    const k = THREE.MathUtils.smoothstep(this.sunset, -1.3, 1.6);
    this.sun.color.setHex(0xffe9d0).lerp(new THREE.Color(0xff9a5c), 1 - THREE.MathUtils.smoothstep(this.sunset, -0.6, 2.4));
    this.sun.intensity = 0.05 + 4.2 * k;
    this.sun.position.copy(this.sky.sunPos).normalize().multiplyScalar(8).add(focus);
    this.sun.target.position.copy(focus);
  }
}

/* -------------------------------------------------------- the portrait session */

export interface Crowd { actor: Actor; x: number; y: number; z: number; row: number; target: number }

export class Station {
  readonly scene = new THREE.Scene();
  readonly wheel = wheel();
  readonly sky: EarthSky;
  readonly crowd: Crowd[] = [];
  readonly targets: Crowd[] = [];
  readonly photographer = new Actor(extraFace(77), spacesuit({ accent: "#d0702c", visor: "gold" }), 1.76, false);
  readonly hatch = new THREE.Group();
  readonly door: THREE.Mesh;
  readonly lampRed = glow(0xff2a18, 2.4);
  readonly lampCard = glowCard(0xff3020, 1.6);
  readonly lampLight = new THREE.PointLight(0xff3020, 3, 5, 1.4);
  readonly sun = new THREE.DirectionalLight(0xff9a55, 3);
  readonly flood = new THREE.DirectionalLight(0xbfd6ff, 0.6);
  readonly hemi = new THREE.HemisphereLight(0x2c4260, 0x0a0c10, 0.6);
  readonly vapour: Puffs;
  readonly crystals: Puffs;
  readonly cable: THREE.Mesh;
  readonly firefly = glowCard(0xffc070, 5.5, 7);
  readonly cameraFlash = glowCard(0xffffff, 3, 12);
  private readonly suits = new Map<string, THREE.Texture>();
  readonly H = new THREE.Vector3(400, 0, 0);

  suit(accent: string, visor: "gold" | "clear" | "cracked"): THREE.Texture {
    const k = accent + visor;
    let t = this.suits.get(k);
    if (!t) this.suits.set(k, (t = spacesuit({ accent, visor })));
    return t;
  }

  constructor() {
    const s = this.scene;
    s.background = new THREE.Color(0x010206);
    // Same sky as Zhang's, turned: the group faces him, Earth on its right hand.
    this.sky = new EarthSky(new THREE.Vector3(-1, -0.1, -0.42), new THREE.Vector3(-0.3, 0.32, -1), 400, 0.27);
    s.add(this.sky.root);
    this.wheel.scale.setScalar(1.15);
    this.wheel.position.set(16, 34, -190);
    this.wheel.rotation.set(-0.12, 0.34, 0);
    s.add(this.wheel);
    this.cable = boxMesh(1.1, 900, 1.1, glow(0x9fc4e8, 0.35));
    this.cable.position.set(16, 34, -190);
    this.cable.rotation.z = Math.PI / 2 - 0.1;
    s.add(this.cable);
    // --- crowd: three rows hanging in space like bleachers
    const rows = [[7, -0.95, 0.75, 1.22], [9, 0.3, 0, 1.2], [10, 1.5, -0.8, 1.2]] as const;
    let id = 0;
    rows.forEach(([n, y, z, gap], row) => {
      for (let i = 0; i < n; i++) {
        const mid = row === 0 ? i - 3 : 9;
        const target = Math.abs(mid) <= 1 ? mid + 1 : -1;
        const face = target === 0 ? CHIEF_DESIGNER : target === 1 ? COMMANDER : target === 2 ? ACADEMICIAN : extraFace(id);
        const accent = target >= 0 ? "#b23a2e" : ["#b23a2e", "#4f7f6a", "#c08a3a"][id % 3]!;
        const actor = new Actor(face, this.suit(accent, "gold"), target === 2 ? 1.64 : 1.68 + hash(id, 8) * 0.14, false, row === 0);
        const pack = backpack(0xb23a2e);
        pack.castShadow = false;
        actor.fig.anchors.back.add(pack);
        const c: Crowd = { actor, x: (i - (n - 1) / 2) * gap + (hash(id, 5) - 0.5) * 0.1, y: y + (hash(id, 6) - 0.5) * 0.14, z, row, target };
        (c as Crowd & { accent: string }).accent = accent;
        this.crowd.push(c);
        if (target >= 0) this.targets[target] = c;
        s.add(actor.fig.root);
        id++;
      }
    });
    this.photographer.fig.anchors.back.add(backpack(0xd0702c));
    const pc = photoCamera();
    pc.position.set(2, 0, 2.6);
    this.photographer.fig.anchors.handR.add(pc);
    s.add(this.photographer.fig.root);
    // --- hatch in a curved metal wall
    const n = 190, HY = 108, cy = 52, hg = new Grid(n, HY, 22);
    for (let x = 0; x < n; x++) for (let y = 0; y < HY; y++) {
      const depth = Math.round(15 - Math.pow((x - n / 2) / 27, 2));
      const d = Math.hypot(x + 0.5 - n / 2, y + 0.5 - cy);
      for (let z = 0; z < Math.max(1, depth); z++) {
        if (d < 13) continue;
        hg.set(x, y, z, shade(y % 16 === 0 || x % 16 === 0 ? 0x4d575d : 0x98a2a8, 0.9 + hash(x >> 3, y >> 3) * 0.14 + hash(x, y, z) * 0.05));
      }
      if (d >= 13 && d < 16.5) for (let z = 10; z < 18; z++) hg.set(x, y, z, Math.floor(((Math.atan2(y - cy, x - n / 2) + Math.PI) / Math.PI) * 14) % 2 ? 0xd9a033 : 0x25292d);
      if (d < 13) for (let z = 0; z < 2; z++) hg.set(x, y, z, 0x5d4a30);
    }
    hg.box(117, 56, 12, 8, 14, 5, 0x2b3237);
    const hm = hg.mesh({ voxel: 0.1, ao: 0.45 });
    hm.castShadow = false;
    this.hatch.add(chunked(hm, 3));
    const dg = new Grid(27, 27, 3);
    for (let x = 0; x < 27; x++) for (let y = 0; y < 27; y++) { const d = Math.hypot(x - 13, y - 13); if (d < 13.4) dg.box(x, y, 0, 1, 1, d > 10.5 || Math.abs(x - 13) < 1.5 || Math.abs(y - 13) < 1.5 ? 3 : 2, d < 3.5 ? 0xb5482a : d > 10.5 ? 0x7f8a90 : 0xaeb6ba, 0.05); }
    this.door = dg.mesh({ voxel: 0.1, ao: 0.4 });
    this.hatch.add(this.door);
    const lm = boxMesh(0.34, 0.34, 0.12, this.lampRed, 2.6, 1.2, 0.64);
    this.lampCard.position.set(2.6, 1.2, 0.76);
    this.lampLight.position.set(2.6, 1.2, 1.35);
    const sign = glyphMesh("station", 0.03, matte({ vertexColors: false, color: 0xa8321f }));
    sign.position.set(0.05, 1.9, 0.44);
    this.hatch.add(lm, this.lampCard, this.lampLight, sign);
    this.hatch.position.copy(this.H);
    s.add(this.hatch);
    this.vapour = new Puffs(900, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.36, depthWrite: false, emissive: 0x2a3440, emissiveIntensity: 0.4 }));
    this.crystals = new Puffs(260, new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x200404, emissiveIntensity: 0.5 }));
    s.add(this.vapour.mesh, this.crystals.mesh, this.firefly, this.cameraFlash);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera;
    sc.left = sc.bottom = -7; sc.right = sc.top = 7; sc.near = 1; sc.far = 60;
    this.sun.shadow.bias = -0.002;
    this.sun.shadow.normalBias = 0.03;
    this.flood.position.set(3, 3, 14);
    s.add(this.sun, this.sun.target, this.flood, this.flood.target, this.hemi);
  }
  private elevation = 0;
  reset(elevation: number): void {
    this.elevation = elevation;
    this.hatch.visible = false;
    this.lampLight.intensity = 0;
    this.photographer.hide();
    this.vapour.begin();
    this.crystals.begin();
    this.firefly.visible = false;
    this.cameraFlash.visible = false;
    this.wheel.visible = true;
    this.cable.visible = true;
    this.flood.intensity = 0.75;
    this.flood.position.set(3, 3, 14);
    this.flood.target.position.set(0, 0, 0);
    this.hemi.intensity = 0.6;
  }
  accentOf(c: Crowd): string {
    return (c as Crowd & { accent: string }).accent;
  }
  visor(c: Crowd, v: "gold" | "clear" | "cracked"): void {
    c.actor.wear(this.suit(this.accentOf(c), v));
  }
  hang(i: number, t: number): Pose {
    const w = (k: number, sp: number) => Math.sin(t * sp + hash(i, k) * 9);
    return {
      hips: [w(1, 0.5) * 0.05, w(2, 0.37) * 0.07, w(3, 0.41) * 0.05],
      neck: [w(4, 0.5) * 0.05, w(5, 0.33) * 0.1, 0],
      armR: [-0.16 + w(6, 0.6) * 0.09, 0, 0.2 + w(7, 0.5) * 0.06],
      armL: [-0.16 + w(8, 0.55) * 0.09, 0, -0.2 + w(9, 0.52) * 0.06],
      legR: [-0.2 + w(10, 0.5) * 0.08, 0, 0.05], legL: [0.08 + w(11, 0.47) * 0.08, 0, -0.05],
    };
  }
  /** Settle everyone into the portrait at time t. `loose` widens the drift. */
  line(t: number, loose = 0): void {
    this.crowd.forEach((c, i) => {
      const k = 0.03 + loose * 0.3;
      c.actor.put(c.x + Math.sin(t * 0.4 + i * 2.1) * k, c.y - 0.9 + Math.sin(t * 0.33 + i * 1.3) * k, c.z + Math.cos(t * 0.29 + i) * k, Math.sin(i * 7.7) * 0.05 * (1 + loose * 5), this.hang(i, t));
    });
  }
  finish(camera: THREE.Camera, focus: THREE.Vector3): void {
    this.sky.set(this.elevation, camera);
    const k = THREE.MathUtils.smoothstep(this.elevation, -1.4, 1.2);
    this.sun.color.setHex(0xffd2a0).lerp(new THREE.Color(0xff8240), 1 - THREE.MathUtils.smoothstep(this.elevation, -0.8, 1.6));
    this.sun.intensity = 0.1 + 4.4 * k;
    // Raked a little forward of truth so the light lands on faces, not only on backs.
    this.sun.position.set(-1, 0.22, 0.42).normalize().multiplyScalar(24).add(focus);
    this.sun.target.position.copy(focus);
  }
}
