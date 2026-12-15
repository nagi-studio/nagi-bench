import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  CRATES, MID_DOOR_OPENING, MID_DOOR_Z, WALL_HEIGHT, WORLD_LABELS, type CrateDef,
} from './mapData';
import { MapGrid, Navigator } from './mapGrid';
import { createTextures, type TexturePack } from './textures';
import type { Collider, FloorStyle } from './types';

// ---------------------------------------------------------------------------
// World: procedural Dust2 geometry, lighting, landmarks and atmosphere.
// ---------------------------------------------------------------------------
interface StyleConf {
  color: number;
  map: (t: TexturePack) => THREE.Texture;
  roughness: number;
  metalness: number;
}

const FLOOR_STYLES: Record<FloorStyle, StyleConf> = {
  sand: { color: 0xffffff, map: (t) => t.sand, roughness: 0.96, metalness: 0.0 },
  spawnT: { color: 0xf0d6b8, map: (t) => t.spawn, roughness: 0.95, metalness: 0.0 },
  spawnCT: { color: 0xc9d2da, map: (t) => t.spawn, roughness: 0.95, metalness: 0.0 },
  site: { color: 0xf4e3c6, map: (t) => t.site, roughness: 0.93, metalness: 0.0 },
  long: { color: 0xecd3ad, map: (t) => t.sand, roughness: 0.96, metalness: 0.0 },
  mid: { color: 0xd8d6cf, map: (t) => t.sand, roughness: 0.94, metalness: 0.0 },
  catwalk: { color: 0xf0e0c4, map: (t) => t.catwalk, roughness: 0.92, metalness: 0.0 },
  tunnel: { color: 0xbfb5a4, map: (t) => t.tunnel, roughness: 0.97, metalness: 0.0 },
  corridor: { color: 0xe6d2b5, map: (t) => t.spawn, roughness: 0.95, metalness: 0.0 },
};

function makeLabelTexture(text: string, sub: string | undefined, tone: 'site' | 'zone'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, 768, 256);
  const accent = tone === 'site' ? '#ff9a3c' : '#ffd27a';
  const accent2 = tone === 'site' ? '#ffcf7a' : '#f4e0b8';
  // backing plate
  ctx.fillStyle = 'rgba(18, 14, 10, 0.72)';
  const r = 26;
  const x = 70, y = 34, w = 628, h = 188;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.lineTo(x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.lineTo(x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.lineTo(x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.stroke();
  // side ticks
  ctx.fillStyle = accent;
  ctx.fillRect(x, y + 36, 10, 44);
  ctx.fillRect(x, y + h - 78, 10, 40);
  // text
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = accent2;
  ctx.font = '900 100px "Microsoft YaHei", "Noto Sans SC", "PingFang SC", Impact, sans-serif';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillText(text, 384, sub ? 105 : 128);
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  if (sub) {
    ctx.fillStyle = accent;
    ctx.font = '700 34px "Arial Narrow", "Bahnschrift", Arial, sans-serif';
    const spaced = sub.split('').join(' ');
    ctx.fillText(spaced, 384, 184);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function buildCrate(def: CrateDef, woodMat: THREE.Material, metalMat: THREE.Material, darkMetal: THREE.Material, shadowMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.position.set(def.x, 0, def.z);
  const w = def.sx * 2;
  const d = def.sz * 2;
  const primaryMat = def.style === 'metal' ? metalMat : woodMat;
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, def.h, d), primaryMat);
  body.position.y = def.h / 2;
  g.add(body);

  if (def.style === 'crateStack') {
    // second smaller crate stacked on top for a classic Dust2 silhouette
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.15, 1.7), woodMat);
    top.position.set(-0.7, def.h + 0.575, 0.1);
    top.rotation.y = 0.08;
    g.add(top);
    const top2 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 1.3), metalMat);
    top2.position.set(0.9, def.h + 0.45, -0.15);
    top2.rotation.y = -0.12;
    g.add(top2);
  } else {
    // metal corner brackets / wooden edge trims
    const trimMat = def.style === 'metal' ? darkMetal : new THREE.MeshLambertMaterial({ color: 0x5e4024 });
    const t = 0.09;
    for (const sy of [t / 2 + 0.01, def.h - t / 2 - 0.01]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, t + 0.04, d + 0.04), trimMat);
      band.position.y = sy;
      g.add(band);
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(t, def.h + 0.04, t), trimMat);
        post.position.set(sx * (w / 2 - t / 2 + 0.02), def.h / 2, sz * (d / 2 - t / 2 + 0.02));
        g.add(post);
      }
    }
    if (def.style === 'wood') {
      const sticker = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.5, w * 0.3), 0.31, 0.025), new THREE.MeshLambertMaterial({ color: 0xe6c896 }));
      sticker.position.set(0.25, def.h - 0.42, d / 2 + 0.016);
      g.add(sticker);
    }
  }

  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.9, d + 0.9), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  g.add(shadow);
  return g;
}

export class World {
  readonly scene: THREE.Scene;
  readonly grid: MapGrid;
  readonly nav: Navigator;
  readonly textures: TexturePack;
  private dust: THREE.Points;
  private dustVel: Float32Array = new Float32Array(0);
  private dustTime = 0;

  get colliders(): Collider[] {
    return this.grid.colliders;
  }

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.grid = new MapGrid();
    this.nav = new Navigator(this.grid);
    this.textures = createTextures();

    this.setupAtmosphere();
    this.buildFloors();
    this.buildWalls();
    this.buildCrates();
    this.buildMidDoors();
    this.buildDetails();
    this.buildLabels();
    this.dust = this.buildDust();
  }

  private setupAtmosphere(): void {
    const scene = this.scene;
    // The renderer clears with alpha=0 so the CSS sky gradient behind the canvas
    // shows through above the roofless walls (cheaper than a giant sky dome).
    scene.background = null;
    scene.fog = new THREE.FogExp2(0xd6c2a0, 0.0048);

    const hemi = new THREE.HemisphereLight(0xd6e6ff, 0x9a7a52, 1.55);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xffe3b4, 2.7);
    sun.position.set(70, 110, 40);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9ab5d8, 0.45);
    fill.position.set(-60, 40, -50);
    scene.add(fill);

    // Warm lanterns in the covered tunnels and around the sites. Their light is
    // baked into floor/emissive tints instead of real-time point lights so the
    // scene stays fast even on integrated GPUs.
    const lamps: [number, number, number][] = [
      [48, 3.7, 26], [30, 3.7, 35], [8, 3.7, 35], [-11, 3.7, 35],
      [-15, 3.6, -26], [-41, 3.8, -35], [-41, 3.8, 35],
    ];
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xffb46a, transparent: true, opacity: 0.18, depthWrite: false });
    for (const [x, y, z] of lamps) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), lampMat);
      bulb.position.set(x, y, z);
      scene.add(bulb);
      const halo = new THREE.Mesh(new THREE.SphereGeometry(0.48, 8, 6), glowMat);
      halo.position.set(x, y, z);
      scene.add(halo);
    }
  }

  private buildFloors(): void {
    const byStyle = new Map<FloorStyle, { x: number; z: number }[]>();
    for (const c of this.grid.floorCells) {
      const cx = -58 + (c.ix + 0.5) * 2;
      const cz = -54 + (c.iz + 0.5) * 2;
      let arr = byStyle.get(c.style);
      if (!arr) {
        arr = [];
        byStyle.set(c.style, arr);
      }
      arr.push({ x: cx, z: cz });
    }
    const geo = new THREE.BoxGeometry(2, 0.14, 2);
    const m = new THREE.Matrix4();
    for (const [style, cells] of byStyle) {
      const conf = FLOOR_STYLES[style];
      const mat = new THREE.MeshLambertMaterial({ map: conf.map(this.textures), color: conf.color });
      const mesh = new THREE.InstancedMesh(geo, mat, cells.length);
      cells.forEach((c, i) => {
        m.makeTranslation(c.x, -0.07, c.z);
        mesh.setMatrixAt(i, m);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.frustumCulled = false;
      this.scene.add(mesh);
    }

    // dusty ground plane far below/around so gaps between walls never show through
    const base = new THREE.Mesh(
      new THREE.PlaneGeometry(360, 320),
      new THREE.MeshLambertMaterial({ color: 0x9d8866 }),
    );
    base.rotation.x = -Math.PI / 2;
    base.position.set(4, -0.16, 0);
    this.scene.add(base);
  }

  private buildWalls(): void {
    const wallMat = new THREE.MeshLambertMaterial({ map: this.textures.wall, color: 0xf2e4cc });
    const capMat = new THREE.MeshLambertMaterial({ color: 0x7f684e });
    const geo = new THREE.BoxGeometry(2, 1, 2);
    const capGeo = new THREE.BoxGeometry(2.16, 0.2, 2.16);
    const walls = new THREE.InstancedMesh(geo, wallMat, this.grid.wallCells.length);
    const caps = new THREE.InstancedMesh(capGeo, capMat, this.grid.wallCells.length);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const s = new THREE.Vector3();
    const p = new THREE.Vector3();
    this.grid.wallCells.forEach((c, i) => {
      const cx = -58 + (c.ix + 0.5) * 2;
      const cz = -54 + (c.iz + 0.5) * 2;
      const h = WALL_HEIGHT + ((c.ix + c.iz) % 2) * 0.45;
      p.set(cx, h / 2, cz);
      s.set(1, h, 1);
      m.compose(p, q, s);
      walls.setMatrixAt(i, m);
      p.set(cx, h + 0.1, cz);
      s.set(1, 1, 1);
      m.compose(p, q, s);
      caps.setMatrixAt(i, m);
    });
    walls.instanceMatrix.needsUpdate = true;
    caps.instanceMatrix.needsUpdate = true;
    walls.frustumCulled = false;
    caps.frustumCulled = false;
    this.scene.add(walls, caps);
  }

  private buildCrates(): void {
    // Every crate is exploded into per-material geometry buckets and merged into
    // a handful of draw calls (35+ crates would otherwise cost ~300 draw calls).
    const buckets = new Map<string, THREE.BufferGeometry[]>();
    const push = (key: string, geo: THREE.BufferGeometry, x: number, y: number, z: number, rotY = 0): void => {
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rotY, 0)),
        new THREE.Vector3(1, 1, 1),
      );
      geo.applyMatrix4(m);
      let arr = buckets.get(key);
      if (!arr) { arr = []; buckets.set(key, arr); }
      arr.push(geo);
    };

    for (const def of CRATES) {
      const w = def.sx * 2;
      const d = def.sz * 2;
      const primary = def.style === 'metal' ? 'metal' : 'wood';
      push(primary, new THREE.BoxGeometry(w, def.h, d), def.x, def.h / 2, def.z);
      if (def.style === 'crateStack') {
        push('wood', new THREE.BoxGeometry(1.7, 1.15, 1.7), def.x - 0.7, def.h + 0.575, def.z + 0.1, 0.08);
        push('metal', new THREE.BoxGeometry(1.3, 0.9, 1.3), def.x + 0.9, def.h + 0.45, def.z - 0.15, -0.12);
      } else {
        const trim = def.style === 'metal' ? 'trimMetal' : 'trimWood';
        const t = 0.09;
        push(trim, new THREE.BoxGeometry(w + 0.04, t + 0.04, d + 0.04), def.x, t / 2 + 0.01, def.z);
        push(trim, new THREE.BoxGeometry(w + 0.04, t + 0.04, d + 0.04), def.x, def.h - t / 2 - 0.01, def.z);
        for (const sx of [-1, 1]) {
          for (const sz of [-1, 1]) {
            push(trim, new THREE.BoxGeometry(t, def.h + 0.04, t),
              def.x + sx * (w / 2 - t / 2 + 0.02), def.h / 2, def.z + sz * (d / 2 - t / 2 + 0.02));
          }
        }
        if (def.style === 'wood') {
          push('sticker', new THREE.BoxGeometry(Math.min(0.5, w * 0.3), 0.31, 0.025), def.x + 0.25, def.h - 0.42, def.z + d / 2 + 0.016);
        }
      }
      const shadow = new THREE.PlaneGeometry(w + 0.9, d + 0.9);
      shadow.rotateX(-Math.PI / 2);
      push('shadow', shadow, def.x, 0.012, def.z);
    }

    const mats: Record<string, THREE.Material> = {
      wood: new THREE.MeshLambertMaterial({ map: this.textures.wood, color: 0xffffff }),
      metal: new THREE.MeshLambertMaterial({ map: this.textures.metal, color: 0xffffff }),
      trimWood: new THREE.MeshLambertMaterial({ color: 0x5e4024 }),
      trimMetal: new THREE.MeshLambertMaterial({ color: 0x3e4642 }),
      sticker: new THREE.MeshLambertMaterial({ color: 0xe6c896 }),
      shadow: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.28, depthWrite: false }),
    };
    for (const [key, geos] of buckets) {
      const merged = mergeGeometries(geos, false);
      if (!merged) continue;
      for (const g of geos) g.dispose();
      const mesh = new THREE.Mesh(merged, mats[key]);
      mesh.frustumCulled = false;
      this.scene.add(mesh);
    }
  }

  private buildMidDoors(): void {
    const g = new THREE.Group();
    // decorative frame + lintel (posts are also physical colliders in the grid)
    const frameMat = new THREE.MeshLambertMaterial({ map: this.textures.wallDark, color: 0xd9c1a0 });
    const beamMat = new THREE.MeshLambertMaterial({ map: this.textures.wood, color: 0x8a6a48 });
    const postW = 8 - MID_DOOR_OPENING; // 1.6
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(postW, 4.8, 0.8), frameMat);
      post.position.set(side * (MID_DOOR_OPENING + postW / 2), 2.4, MID_DOOR_Z);
      g.add(post);
      // pillar top cap
      const cap = new THREE.Mesh(new THREE.BoxGeometry(postW + 0.25, 0.28, 1.0), beamMat);
      cap.position.set(side * (MID_DOOR_OPENING + postW / 2), 4.94, MID_DOOR_Z);
      g.add(cap);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.95, 1.0), frameMat);
    lintel.position.set(0, 5.12, MID_DOOR_Z);
    g.add(lintel);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(17.2, 0.34, 1.35), beamMat);
    beam.position.set(0, 5.74, MID_DOOR_Z);
    g.add(beam);
    const plate = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.72, 0.16),
      new THREE.MeshLambertMaterial({ color: 0x1c1712 }),
    );
    plate.position.set(0, 4.5, MID_DOOR_Z - 0.56);
    g.add(plate);

    // twin door leaves swung open toward T side — completely passable in the middle
    const leafMat = new THREE.MeshLambertMaterial({ map: this.textures.wood, color: 0xb99c7b });
    const ironMat = new THREE.MeshLambertMaterial({ color: 0x2c2a27 });
    const leafW = 2.55;
    const leafH = 4.25;
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * MID_DOOR_OPENING, 0, MID_DOOR_Z);
      pivot.rotation.y = side * (Math.PI * 0.455); // ~82° open into +Z
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.12), leafMat);
      leaf.position.set(-side * leafW / 2, leafH / 2 + 0.04, 0);
      pivot.add(leaf);
      // iron bands & handle
      for (const y of [0.6, 2.1, 3.65]) {
        const band = new THREE.Mesh(new THREE.BoxGeometry(leafW + 0.02, 0.16, 0.16), ironMat);
        band.position.set(-side * leafW / 2, y, 0);
        pivot.add(band);
      }
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.2), ironMat);
      handle.position.set(-side * (leafW - 0.3), 2.0, 0.12);
      pivot.add(handle);
      g.add(pivot);
    }
    this.scene.add(g);
  }

  private buildDetails(): void {
    // Support beams across B tunnels give the space its covered, cavernous read.
    const beamMat = new THREE.MeshLambertMaterial({ map: this.textures.wood, color: 0x7d6348 });
    const addBeam = (x: number, z: number, w: number, d: number): void => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.32, d), beamMat);
      beam.position.set(x, 4.72, z);
      this.scene.add(beam);
      const beam2 = new THREE.Mesh(new THREE.BoxGeometry(w, 0.28, d), beamMat);
      beam2.position.set(x, 5.16, z);
      this.scene.add(beam2);
    };
    addBeam(48, 22, 17, 0.45);
    addBeam(48, 30.5, 17, 0.45);
    addBeam(48, 38.5, 17, 0.45);
    for (const x of [34, 22, 10, -2, -13]) addBeam(x, 35, 0.45, 15);
    // side timber posts inside tunnels (non-blocking, hugging the walls)
    const postMat = new THREE.MeshLambertMaterial({ map: this.textures.wood, color: 0x6f5941 });
    for (const z of [26, 34, 40]) {
      for (const x of [40.25, 55.75]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.8, 0.35), postMat);
        post.position.set(x, 2.4, z);
        this.scene.add(post);
      }
    }
    // catwalk iron railings along the exposed south edge (visual, hugging the wall)
    const railMat = new THREE.MeshLambertMaterial({ color: 0x3a3632 });
    for (let x = -21; x <= -8; x += 2) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.95, 0.1), railMat);
      r.position.set(x, 0.48, -22.35);
      if (x !== -21 && x !== -9 && x !== -8) this.scene.add(r);
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.09, 0.09), railMat);
    rail.position.set(-15, 0.96, -22.35);
    this.scene.add(rail);

    // Long A gate arch for landmark depth (purely decorative, clear opening)
    const archMat = new THREE.MeshLambertMaterial({ map: this.textures.wallDark, color: 0xcbb391 });
    for (const z of [-30.35, -45.65]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.9, 0.7), archMat);
      pier.position.set(27, 2.45, z + (z < -38 ? 0.35 : -0.35));
      this.scene.add(pier);
    }
    const arch = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.75, 16), archMat);
    arch.position.set(27, 5.0, -38);
    this.scene.add(arch);

    // Site floor decals
    const decalMat = (tex: THREE.Texture): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({
      map: tex, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4,
    });
    const decalA = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), decalMat(this.textures.siteDecalA));
    decalA.rotation.x = -Math.PI / 2;
    decalA.rotation.z = -0.22;
    decalA.position.set(-36.5, 0.018, -34.5);
    this.scene.add(decalA);
    const decalB = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), decalMat(this.textures.siteDecalB));
    decalB.rotation.x = -Math.PI / 2;
    decalB.rotation.z = 0.18;
    decalB.position.set(-38, 0.018, 36.5);
    this.scene.add(decalB);

    // T/CT spawn floor paint stripes for orientation
    const stripeMatT = new THREE.MeshBasicMaterial({ color: 0xff9a3c, transparent: true, opacity: 0.5, depthWrite: false });
    const stripeMatCT = new THREE.MeshBasicMaterial({ color: 0x58a6ff, transparent: true, opacity: 0.5, depthWrite: false });
    for (let i = 0; i < 3; i++) {
      const t = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 4.2), stripeMatT);
      t.rotation.x = -Math.PI / 2;
      t.position.set(46.5 + i * 1.2, 0.016, 1);
      this.scene.add(t);
      const c = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 4.2), stripeMatCT);
      c.rotation.x = -Math.PI / 2;
      c.position.set(-39.5 - i * 1.1, 0.016, 2);
      this.scene.add(c);
    }
  }

  private buildLabels(): void {
    for (const l of WORLD_LABELS) {
      const tex = makeLabelTexture(l.text, l.sub, l.tone ?? 'zone');
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.96 });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(l.x, l.y, l.z);
      sprite.scale.set(l.size, l.size * (256 / 768), 1);
      sprite.renderOrder = 5;
      this.scene.add(sprite);
    }
  }

  private buildDust(): THREE.Points {
    const count = 420;
    const pos = new Float32Array(count * 3);
    this.dustVel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = -55 + Math.random() * 118;
      pos[i * 3 + 1] = 0.4 + Math.random() * 8;
      pos[i * 3 + 2] = -50 + Math.random() * 98;
      this.dustVel[i * 3] = 0.08 + Math.random() * 0.15;
      this.dustVel[i * 3 + 1] = (Math.random() - 0.5) * 0.05;
      this.dustVel[i * 3 + 2] = (Math.random() - 0.5) * 0.12;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xffe6b8, size: 0.075, transparent: true, opacity: 0.38, depthWrite: false, sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    return points;
  }

  update(dt: number, _time: number): void {
    // gently drifting dust motes
    this.dustTime += dt;
    const attr = this.dust.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const n = arr.length / 3;
    for (let i = 0; i < n; i++) {
      arr[i * 3] += this.dustVel[i * 3] * dt;
      arr[i * 3 + 1] += this.dustVel[i * 3 + 1] * dt;
      arr[i * 3 + 2] += this.dustVel[i * 3 + 2] * dt;
      if (arr[i * 3] > 63) arr[i * 3] = -57;
      if (arr[i * 3 + 1] > 9) arr[i * 3 + 1] = 0.4;
      if (arr[i * 3 + 1] < 0.3) arr[i * 3 + 1] = 8.5;
      if (arr[i * 3 + 2] > 50) arr[i * 3 + 2] = -52;
      if (arr[i * 3 + 2] < -52) arr[i * 3 + 2] = 50;
    }
    attr.needsUpdate = true;
  }
}
