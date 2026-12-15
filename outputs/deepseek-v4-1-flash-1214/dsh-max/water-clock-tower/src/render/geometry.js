/**
 * geometry.js — small geometry toolkit: merged batched primitives, gear
 * profiles and the curved Song-style roofs generated with plain math.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);

export function composeMatrix(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  _p.set(x, y, z);
  _e.set(rx, ry, rz, 'XYZ');
  _q.setFromEuler(_e);
  _s.set(sx, sy, sz);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

export function nonIndexed(geom) {
  return geom.index ? geom.toNonIndexed() : geom;
}

/** Collects many small geometries per material and merges them into one mesh each. */
export class GeoBatch {
  constructor() {
    this.buckets = new Map();
  }
  add(key, geom, matrix) {
    let g = nonIndexed(geom.clone());
    if (matrix) g.applyMatrix4(matrix);
    for (const name of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    }
    if (!g.attributes.uv) {
      const count = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    if (!this.buckets.has(key)) this.buckets.set(key, []);
    this.buckets.get(key).push(g);
    return this;
  }
  box(key, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.BoxGeometry(w, h, d), composeMatrix(x, y, z, rx, ry, rz));
  }
  cyl(key, rt, rb, h, seg, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.CylinderGeometry(rt, rb, h, seg), composeMatrix(x, y, z, rx, ry, rz));
  }
  sphere(key, r, x, y, z, ws = 16, hs = 12, sx = 1, sy = 1, sz = 1) {
    return this.add(key, new THREE.SphereGeometry(r, ws, hs), composeMatrix(x, y, z, 0, 0, 0, sx, sy, sz));
  }
  torus(key, R, tube, x, y, z, rx = 0, ry = 0, rz = 0, radialSeg = 8, tubularSeg = 40, arc = Math.PI * 2) {
    return this.add(key, new THREE.TorusGeometry(R, tube, radialSeg, tubularSeg, arc), composeMatrix(x, y, z, rx, ry, rz));
  }
  /** Attach merged meshes to a parent. materials maps key -> { material, castShadow, receiveShadow }. */
  build(parent, materials) {
    const meshes = [];
    for (const [key, list] of this.buckets) {
      if (!list.length) continue;
      const merged = mergeGeometries(list, false);
      list.forEach((g) => g.dispose());
      const info = materials[key] || materials.default;
      if (!info) { console.warn('GeoBatch: missing material for', key); continue; }
      const mesh = new THREE.Mesh(merged, info.material || info);
      mesh.castShadow = info.castShadow ?? true;
      mesh.receiveShadow = info.receiveShadow ?? true;
      if (info.renderOrder !== undefined) mesh.renderOrder = info.renderOrder;
      parent.add(mesh);
      meshes.push(mesh);
    }
    this.buckets.clear();
    return meshes;
  }
}

/**
 * Build a toothed gear around the Y axis, centred at the origin.
 * Geometry is merged & non-indexed so it can be reused in dynamic groups.
 */
export function makeGearGeometry({ radius = 0.35, thickness = 0.09, teeth = 14, toothDepth = 0.075, toothWidth = 0.055, hubRadius = 0.09, spokes = 0 } = {}) {
  const parts = [];
  const push = (geom, m) => { const g = nonIndexed(geom); if (m) g.applyMatrix4(m); parts.push(g); };
  const innerR = radius - toothDepth;
  // main disc (slightly recessed) + rim ring
  push(new THREE.CylinderGeometry(innerR * 0.82, innerR * 0.82, thickness * 0.62, 28), null);
  push(new THREE.CylinderGeometry(innerR, innerR, thickness, 28), null);
  // rim cutout effect: darker centre is done with materials; here add outer lip
  push(new THREE.TorusGeometry(innerR, thickness * 0.22, 6, 36), composeMatrix(0, thickness * 0.38, 0, Math.PI / 2, 0, 0));
  push(new THREE.TorusGeometry(innerR, thickness * 0.22, 6, 36), composeMatrix(0, -thickness * 0.38, 0, Math.PI / 2, 0, 0));
  // teeth
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const m = composeMatrix(Math.sin(a) * (innerR + toothDepth * 0.45), 0, Math.cos(a) * (innerR + toothDepth * 0.45), 0, a, 0, toothWidth / 0.06, 1, 1);
    push(new THREE.BoxGeometry(toothWidth, thickness, toothDepth), m);
  }
  // hub
  push(new THREE.CylinderGeometry(hubRadius * 1.35, hubRadius * 1.35, thickness * 1.25, 16), null);
  push(new THREE.CylinderGeometry(hubRadius, hubRadius, thickness * 1.7, 16), null);
  // decorative spokes if asked
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const len = innerR * 0.8;
    push(new THREE.BoxGeometry(0.045, thickness * 0.5, len), composeMatrix(Math.sin(a) * len * 0.5, 0, Math.cos(a) * len * 0.5, 0, a, 0));
  }
  return mergeGeometries(parts, false);
}

/**
 * Curved hipped roof. Ridge runs along X. Returns a BufferGeometry whose
 * UVs run across the slope so the barrel-tile texture reads naturally.
 */
export function buildHipRoof({
  ridgeHalf = 1.9, eaveHalfX = 4.95, eaveHalfZ = 3.75, ridgeY = 15.9, eaveY = 12.9,
  cornerLift = 0.58, segX = 26, segV = 12, curve = 1.55, roundness = 0.37,
} = {}) {
  const positions = [], uvs = [], indices = [];
  const row = segX + 1;
  function addSurface(side) { // side: +1 front, -1 back
    const base = positions.length / 3;
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      const vv = Math.pow(v, 1.0);
      for (let i = 0; i <= segX; i++) {
        const u = (i / segX) * 2 - 1;
        const au = Math.abs(u);
        const corner = Math.pow(au, 6);
        const xR = u * ridgeHalf;
        const flareX = eaveHalfX * (1 + roundness * 0.16 * corner);
        const xE = u * flareX;
        const x = xR * (1 - vv) + xE * vv;
        const z = side * Math.pow(vv, 0.96) * eaveHalfZ * (1 + roundness * 0.18 * (1 - au * 0.2) * 0);
        const drop = 1 - Math.pow(1 - v, curve);
        let y = ridgeY - (ridgeY - eaveY) * drop + cornerLift * corner * Math.pow(v, 4.2);
        // slight downward flare at the very edge centre so the eave reads soft
        y -= 0.05 * Math.sin(v * Math.PI) * 0;
        positions.push(x, y, z);
        uvs.push(u * 0.5 + 0.5, v * 3.2);
      }
    }
    for (let j = 0; j < segV; j++) {
      for (let i = 0; i < segX; i++) {
        const a = base + j * row + i;
        const b = a + 1;
        const c = a + row;
        const d = c + 1;
        if (side > 0) indices.push(a, c, b, b, c, d);
        else indices.push(a, b, c, b, d, c);
      }
    }
  }
  addSurface(1); addSurface(-1);
  // hip ends (left/right triangular-ish flared skirts)
  for (const sx of [-1, 1]) {
    const base = positions.length / 3;
    const segZ = 16, segV2 = 10;
    for (let j = 0; j <= segV2; j++) {
      const v = j / segV2;
      for (let i = 0; i <= segZ; i++) {
        const u = (i / segZ) * 2 - 1;
        const au = Math.abs(u);
        const zR = u * 0.16; // ridge end is almost a point
        const zE = u * eaveHalfZ * 1.02;
        const z = zR * (1 - v) + zE * v;
        const corner = Math.pow(au, 6);
        const x = sx * ((ridgeHalf * 0.985 * (1 - v)) + (eaveHalfX * (1 + roundness * 0.16 * corner)) * v);
        const drop = 1 - Math.pow(1 - v, curve);
        const y = ridgeY - (ridgeY - eaveY) * drop + cornerLift * corner * Math.pow(v, 4.2) - 0.02;
        positions.push(x, y, z);
        uvs.push(u * 1.0 + 0.5, v * 2.8);
      }
    }
    const rowZ = segZ + 1;
    for (let j = 0; j < segV2; j++) {
      for (let i = 0; i < segZ; i++) {
        const a = base + j * rowZ + i, b = a + 1, c = a + rowZ, d = c + 1;
        if (sx > 0) indices.push(a, b, c, b, d, c);
        else indices.push(a, c, b, b, c, d);
      }
    }
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  const smooth = geom.toNonIndexed();
  smooth.computeVertexNormals();
  geom.dispose();
  return smooth;
}

/**
 * A flared eave "skirt" wrapped around a rectangular building footprint.
 * inner rect (innerX, innerZ) at yInner, projecting out to (outerX, outerZ)
 * with a curved drop and upturned corners.
 */
export function buildSkirtRoof({
  innerX, innerZ, outerX, outerZ, yInner, drop = 0.45, cornerLift = 0.3, thickness = 0.075, seg = 16, rows = 6,
} = {}) {
  const positions = [], uvs = [], indices = [];
  function strip(side) {
    const base = positions.length / 3;
    const row = seg + 1;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows;
      for (let i = 0; i <= seg; i++) {
        const u = (i / seg) * 2 - 1;
        const corner = Math.pow(Math.abs(u), 6);
        const s = 1 + 0.045 * corner; // corners flare out too
        let x, z;
        if (side === 'front' || side === 'back') {
          x = u * (innerX + (outerX - innerX) * v) * (v > 0.5 ? s : 1);
          z = (side === 'front' ? 1 : -1) * (innerZ + (outerZ - innerZ) * v) * (v > 0.5 ? (1 + (s - 1) * 0.8) : 1);
        } else {
          z = u * (innerZ + (outerZ - innerZ) * v) * (v > 0.5 ? s : 1);
          x = (side === 'right' ? 1 : -1) * (innerX + (outerX - innerX) * v) * (v > 0.5 ? (1 + (s - 1) * 0.8) : 1);
        }
        const y = yInner - drop * (0.9 * Math.pow(v, 1.25) + 0.1 * v) + cornerLift * corner * Math.pow(v, 3.4);
        positions.push(x, y, z);
        uvs.push(u * 0.5 + 0.5, v * 2.2);
      }
    }
    for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) {
      const a = base + j * row + i, b = a + 1, c = a + row, d = c + 1;
      const flip = (side === 'front' || side === 'right');
      if (flip) indices.push(a, c, b, b, c, d); else indices.push(a, b, c, b, d, c);
    }
  }
  strip('front'); strip('back'); strip('left'); strip('right');
  const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  top.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  top.setIndex(indices);
  let geom = top.toNonIndexed();
  geom.computeVertexNormals();
  top.dispose();
  return geom;
}

/** Points along the outer eave edge (front/back high corners) for ridge tubes. */
export function eaveEdgePoints({ innerX, innerZ, outerX, outerZ, yInner, drop, cornerLift, seg = 18 }) {
  const pts = [];
  const pushEdge = (side) => {
    for (let i = 0; i <= seg; i++) {
      const u = (i / seg) * 2 - 1, corner = Math.pow(Math.abs(u), 6);
      const s = 1 + 0.045 * corner;
      let x, z;
      const v = 1;
      if (side === 'front' || side === 'back') {
        x = u * outerX * s; z = (side === 'front' ? 1 : -1) * outerZ * (1 + 0.036 * corner);
      } else {
        z = u * outerZ * s; x = (side === 'right' ? 1 : -1) * outerX * (1 + 0.036 * corner);
      }
      const y = yInner - drop + cornerLift * corner * 1.0;
      pts.push(new THREE.Vector3(x, y, z));
    }
  };
  pushEdge('front'); pushEdge('right'); pushEdge('back'); pushEdge('left');
  return pts;
}

/** A tube along a list of Vector3 points. */
export function tubeGeometry(points, radius = 0.05, radialSegments = 6, closed = false, tubularSegments = 64) {
  const curve = new THREE.CatmullRomCurve3(points, closed, 'centripetal', 0.5);
  return new THREE.TubeGeometry(curve, tubularSegments, radius, radialSegments, closed);
}

/** Rounded Chinese roof ridge curve with upturned ends. */
export function ridgeCurve(halfLen = 2.15, y = 16.05, z = 0, upturn = 0.36, steps = 16) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const u = (i / steps) * 2 - 1;
    const x = u * halfLen;
    const yy = y + upturn * Math.pow(Math.abs(u), 5) * (u === 0 ? 0 : 1);
    pts.push(new THREE.Vector3(x, yy, z));
  }
  return pts;
}

/** Build a small curved "paper lantern" sprite-ready mesh */
export function makeLantern(radius = 0.2, height = 0.34, color = 0xff7b3a) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xcc3b1d, emissive: color, emissiveIntensity: 2.2, roughness: 0.65, metalness: 0.05,
  });
  const body = new THREE.Mesh(new THREE.SphereGeometry(radius, 18, 12), mat);
  body.scale.set(1, height / (radius * 2) * 1.25, 1);
  g.add(body);
  const gold = new THREE.MeshStandardMaterial({ color: 0xe0b25c, roughness: 0.35, metalness: 0.85, emissive: 0x4a2a08, emissiveIntensity: 0.5 });
  const capT = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.42, radius * 0.52, radius * 0.22, 12), gold);
  capT.position.y = height * 0.56; g.add(capT);
  const capB = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.52, radius * 0.42, radius * 0.22, 12), gold);
  capB.position.y = -height * 0.56; g.add(capB);
  const tassel = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.09, radius * 0.16, height * 0.85, 6), new THREE.MeshStandardMaterial({ color: 0xa3311e, roughness: 0.9 }));
  tassel.position.y = -height * 1.05; g.add(tassel);
  // tiny warm ribs
  for (let i = 0; i < 6; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.98, radius * 0.025, 4, 24, Math.PI), new THREE.MeshBasicMaterial({ color: 0x3a170b, transparent: true, opacity: 0.5 }));
    rib.rotation.y = (i / 6) * Math.PI;
    rib.scale.y = height / (radius * 2) * 1.25;
    g.add(rib);
  }
  return g;
}
