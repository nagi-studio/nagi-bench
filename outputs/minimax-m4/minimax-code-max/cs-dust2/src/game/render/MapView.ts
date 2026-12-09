import * as THREE from 'three';
import { BASE_Y, SITES, floorHeightOf } from '../map/dust2';
import type { BuiltMap } from '../map/MapBuilder';
import type { Material, SiteId } from '../types';
import { buildSurfaceLooks, siteDecalTexture } from './textures';
import type { SurfaceLook } from './textures';

interface Batch {
  pos: number[];
  nor: number[];
  uv: number[];
  col: number[];
  idx: number[];
}

type V3 = [number, number, number];

function pushQuad(b: Batch, v0: V3, v1: V3, v2: V3, v3: V3, n: V3, uv: number[], c: THREE.Color): void {
  const base = b.pos.length / 3;
  b.pos.push(v0[0], v0[1], v0[2], v1[0], v1[1], v1[2], v2[0], v2[1], v2[2], v3[0], v3[1], v3[2]);
  for (let i = 0; i < 4; i++) {
    b.nor.push(n[0], n[1], n[2]);
    b.col.push(c.r, c.g, c.b);
  }
  b.uv.push(uv[0], uv[1], uv[2], uv[3], uv[4], uv[5], uv[6], uv[7]);
  b.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

const FACE_UV: number[] = [0, 0, 1, 0, 1, 1, 0, 1];

/**
 * Turns the collision boxes into a handful of merged meshes (one per surface material)
 * and adds purely cosmetic detail: smooth ramp surfaces, wall base courses, windows and
 * bomb-site markings.
 */
export class MapView {
  readonly group = new THREE.Group();
  private readonly looks: Record<Material, SurfaceLook>;
  private readonly batches = new Map<Material, Batch>();
  private readonly color = new THREE.Color();

  constructor(private readonly map: BuiltMap) {
    this.looks = buildSurfaceLooks();
    for (const box of map.boxes) {
      if (!box.render) continue;
      this.addBox(box.minX, box.minY, box.minZ, box.maxX, box.maxY, box.maxZ, box.mat, box.sideMat, box.tint, box.minY <= BASE_Y + 1);
    }
    for (const f of map.floors) {
      if (f.ramp && !f.stairs) this.addSlope(f);
    }
    this.addWallDetail();
    this.addSiteMarkings();
    this.finish();
  }

  private batch(mat: Material): Batch {
    let b = this.batches.get(mat);
    if (!b) {
      b = { pos: [], nor: [], uv: [], col: [], idx: [] };
      this.batches.set(mat, b);
    }
    return b;
  }

  private addBox(
    minX: number,
    minY: number,
    minZ: number,
    maxX: number,
    maxY: number,
    maxZ: number,
    topMat: Material,
    sideMat: Material,
    tint: number,
    skipBottom: boolean,
  ): void {
    const c = this.color.set(tint);
    const side = this.batch(sideMat);
    const ss = this.looks[sideMat].scale;
    const sideUv = (a0: number, a1: number): number[] =>
      ss === 0 ? FACE_UV : [a0 / ss, minY / ss, a1 / ss, minY / ss, a1 / ss, maxY / ss, a0 / ss, maxY / ss];
    const uX = sideUv(maxZ, minZ);
    pushQuad(side, [maxX, minY, maxZ], [maxX, minY, minZ], [maxX, maxY, minZ], [maxX, maxY, maxZ], [1, 0, 0], uX, c);
    const uXn = sideUv(minZ, maxZ);
    pushQuad(side, [minX, minY, minZ], [minX, minY, maxZ], [minX, maxY, maxZ], [minX, maxY, minZ], [-1, 0, 0], uXn, c);
    const uZ = sideUv(minX, maxX);
    pushQuad(side, [minX, minY, maxZ], [maxX, minY, maxZ], [maxX, maxY, maxZ], [minX, maxY, maxZ], [0, 0, 1], uZ, c);
    const uZn = sideUv(maxX, minX);
    pushQuad(side, [maxX, minY, minZ], [minX, minY, minZ], [minX, maxY, minZ], [maxX, maxY, minZ], [0, 0, -1], uZn, c);

    const top = this.batch(topMat);
    const ts = this.looks[topMat].scale;
    const topUv: number[] =
      ts === 0 ? FACE_UV : [minX / ts, maxZ / ts, maxX / ts, maxZ / ts, maxX / ts, minZ / ts, minX / ts, minZ / ts];
    pushQuad(top, [minX, maxY, maxZ], [maxX, maxY, maxZ], [maxX, maxY, minZ], [minX, maxY, minZ], [0, 1, 0], topUv, c);
    if (!skipBottom) {
      const botUv: number[] =
        ts === 0 ? FACE_UV : [minX / ts, minZ / ts, maxX / ts, minZ / ts, maxX / ts, maxZ / ts, minX / ts, maxZ / ts];
      pushQuad(top, [minX, minY, minZ], [maxX, minY, minZ], [maxX, minY, maxZ], [minX, minY, maxZ], [0, -1, 0], botUv, c);
    }
  }

  /** Visual surface of a smooth ramp (collision is a staircase of invisible low steps). */
  private addSlope(f: BuiltMap['floors'][number]): void {
    const mat: Material = f.floorMat ?? 'sand';
    const b = this.batch(mat);
    const s = this.looks[mat].scale;
    const h00 = floorHeightOf(f, f.x1, f.z1);
    const h10 = floorHeightOf(f, f.x2, f.z1);
    const h01 = floorHeightOf(f, f.x1, f.z2);
    const h11 = floorHeightOf(f, f.x2, f.z2);
    // Winding: (x1,z2) → (x2,z2) → (x2,z1) → (x1,z1) faces up.
    const n = new THREE.Vector3(h01 - h11, f.x2 - f.x1, h00 - h01).normalize();
    pushQuad(
      b,
      [f.x1, h01, f.z2],
      [f.x2, h11, f.z2],
      [f.x2, h10, f.z1],
      [f.x1, h00, f.z1],
      [n.x, n.y, n.z],
      [f.x1 / s, f.z2 / s, f.x2 / s, f.z2 / s, f.x2 / s, f.z1 / s, f.x1 / s, f.z1 / s],
      this.color.set(f.tint ?? 0xffffff),
    );
  }

  /**
   * Box given in wall-face coordinates: `a0..a1` runs along the face, `out0..out1` is the
   * distance in front of the face (negative = inside the wall).
   */
  private addFaceBox(
    alongX: boolean,
    sign: number,
    fixed: number,
    a0: number,
    a1: number,
    y0: number,
    y1: number,
    out0: number,
    out1: number,
    mat: Material,
    tint: number,
    skipBottom: boolean,
  ): void {
    const lo = Math.min(fixed + sign * out0, fixed + sign * out1);
    const hi = Math.max(fixed + sign * out0, fixed + sign * out1);
    if (alongX) this.addBox(lo, y0, a0, hi, y1, a1, mat, mat, tint, skipBottom);
    else this.addBox(a0, y0, lo, a1, y1, hi, mat, mat, tint, skipBottom);
  }

  /** Point in world space from wall-face coordinates. */
  private static facePoint(alongX: boolean, sign: number, fixed: number, along: number, out: number): [number, number] {
    return alongX ? [fixed + sign * out, along] : [along, fixed + sign * out];
  }

  /**
   * A concrete base course along the foot of a wall. It is built as a ribbon that follows
   * the floor height, so it also runs up ramps and stops wherever the wall is not facing
   * walkable ground.
   */
  private addBaseCourse(alongX: boolean, sign: number, fixed: number, a0: number, a1: number): void {
    const b = this.batch('concrete');
    const c = this.color.set(0xe6dcc6);
    const s = this.looks.concrete.scale;
    const step = 0.5;
    const h = 0.45;
    const t = 0.03;
    const n = Math.max(1, Math.round((a1 - a0) / step));
    let run: [number, number][] = [];
    const flush = (): void => {
      for (let i = 0; i + 1 < run.length; i++) {
        const [s0, f0] = run[i];
        const [s1, f1] = run[i + 1];
        const [x0, z0] = MapView.facePoint(alongX, sign, fixed, s0, 0);
        const [x1, z1] = MapView.facePoint(alongX, sign, fixed, s1, 0);
        const [ox0, oz0] = MapView.facePoint(alongX, sign, fixed, s0, t);
        const [ox1, oz1] = MapView.facePoint(alongX, sign, fixed, s1, t);
        const nx = alongX ? sign : 0;
        const nz = alongX ? 0 : sign;
        // Front face, wound so that its normal points away from the wall.
        const front: [number, number, number][] = [
          [ox0, f0, oz0],
          [ox1, f1, oz1],
          [ox1, f1 + h, oz1],
          [ox0, f0 + h, oz0],
        ];
        // The winding of the ribbon depends on which way the face looks.
        const flip = alongX === sign > 0;
        const v: V3[] = flip ? [front[1], front[0], front[3], front[2]] : front;
        pushQuad(b, v[0], v[1], v[2], v[3], [nx, 0, nz], [s0 / s, f0 / s, s1 / s, f1 / s, s1 / s, (f1 + h) / s, s0 / s, (f0 + h) / s], c);
        // Top face.
        const top: [number, number, number][] = [
          [ox0, f0 + h, oz0],
          [ox1, f1 + h, oz1],
          [x1, f1 + h, z1],
          [x0, f0 + h, z0],
        ];
        const up: V3[] = flip ? [top[1], top[0], top[3], top[2]] : top;
        pushQuad(b, up[0], up[1], up[2], up[3], [0, 1, 0], [ox0 / s, oz0 / s, ox1 / s, oz1 / s, x1 / s, z1 / s, x0 / s, z0 / s], c);
      }
      run = [];
    };
    for (let i = 0; i <= n; i++) {
      const along = a0 + ((a1 - a0) * i) / n;
      const [px, pz] = MapView.facePoint(alongX, sign, fixed, along, 0.3);
      if (!this.map.floorAt(px, pz)) {
        flush();
        continue;
      }
      run.push([along, this.map.floorHeight(px, pz)]);
    }
    flush();
  }

  /** Base courses and windows on the wall faces that look onto walkable ground. */
  private addWallDetail(): void {
    const map = this.map;
    let seed = 12345;
    const rnd = (): number => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (const box of map.boxes) {
      if (box.kind !== 'wall') continue;
      // [axis the face is perpendicular to, sign, fixed coordinate, a0, a1]
      const faces: [boolean, number, number, number, number][] = [
        [true, 1, box.maxX, box.minZ, box.maxZ],
        [true, -1, box.minX, box.minZ, box.maxZ],
        [false, 1, box.maxZ, box.minX, box.maxX],
        [false, -1, box.minZ, box.minX, box.maxX],
      ];
      for (const [alongX, sign, fixed, a0, a1] of faces) {
        const len = a1 - a0;
        if (len < 2) continue;
        const mid = (a0 + a1) / 2;
        const [px, pz] = MapView.facePoint(alongX, sign, fixed, mid, 0.3);
        if (!map.floorAt(px, pz)) continue;
        const floor = map.floorHeight(px, pz);
        const room = box.maxY - floor;
        if (room < 3.4) continue;

        this.addBaseCourse(alongX, sign, fixed, a0, a1);

        // Windows high on the wall, only where there really is ground in front of them
        // (and never on the stone walls of the tunnels).
        if (len < 3.5 || room < 5.2 || box.sideMat === 'stone') continue;
        const count = Math.min(3, Math.floor(len / 4.5));
        for (let i = 0; i < count; i++) {
          if (rnd() < 0.35) continue;
          const w = 0.9 + rnd() * 0.5;
          const h = 1.1 + rnd() * 0.5;
          const c = a0 + ((i + 0.5) / count) * len + (rnd() - 0.5) * 0.8;
          if (c - w / 2 - 0.1 < a0 || c + w / 2 + 0.1 > a1) continue;
          const [wx, wz] = MapView.facePoint(alongX, sign, fixed, c, 0.3);
          const wf = map.floorAt(wx, wz);
          if (!wf) continue;
          const wy = map.floorHeight(wx, wz);
          if (box.maxY - wy < 5.2) continue;
          const y0 = wy + 3.3 + rnd() * 0.5;
          this.addFaceBox(alongX, sign, fixed, c - w / 2 - 0.08, c + w / 2 + 0.08, y0 - 0.08, y0 + h + 0.08, 0, 0.05, 'metal', 0x6b5236, false);
          this.addFaceBox(alongX, sign, fixed, c - w / 2, c + w / 2, y0, y0 + h, 0.05, 0.06, 'metal', 0x24303c, false);
        }
      }
    }
  }

  private addSiteMarkings(): void {
    const map = this.map;
    for (const id of ['A', 'B'] as SiteId[]) {
      const s = SITES[id];
      const cx = (s.x1 + s.x2) / 2;
      const cz = (s.z1 + s.z2) / 2;
      const y = map.floorHeight(cx, cz);
      const decal = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 5),
        new THREE.MeshBasicMaterial({
          map: siteDecalTexture(id),
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
          opacity: 0.85,
        }),
      );
      decal.rotation.x = -Math.PI / 2;
      decal.position.set(cx, y + 0.012, cz);
      decal.renderOrder = 1;
      this.group.add(decal);

      // Thin border around the plantable area.
      const border = new THREE.MeshBasicMaterial({
        color: 0xc0482e,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      const w = 0.1;
      const strip = (x: number, z: number, sx: number, sz: number): void => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), border);
        m.rotation.x = -Math.PI / 2;
        m.position.set(x, y + 0.01, z);
        m.renderOrder = 1;
        this.group.add(m);
      };
      strip(cx, s.z1, s.x2 - s.x1, w);
      strip(cx, s.z2, s.x2 - s.x1, w);
      strip(s.x1, cz, w, s.z2 - s.z1);
      strip(s.x2, cz, w, s.z2 - s.z1);
    }
  }

  private finish(): void {
    // Depth pre-pass. The whole map is a handful of merged meshes, so from eye level
    // every pixel has many walls and floors behind it and nothing is drawn front to back.
    // Laying down depth first (a trivial shader, no colour) lets the depth test reject
    // all of those hidden fragments before the lit shader ever runs.
    const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: 2 });
    for (const [mat, b] of this.batches) {
      if (!b.idx.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(b.nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(b.col, 3));
      g.setIndex(b.idx);
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, this.looks[mat].material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.name = `map:${mat}`;
      const pre = new THREE.Mesh(g, depthOnly);
      pre.renderOrder = -100;
      pre.name = 'map:depth';
      this.group.add(pre, mesh);
    }
  }
}
