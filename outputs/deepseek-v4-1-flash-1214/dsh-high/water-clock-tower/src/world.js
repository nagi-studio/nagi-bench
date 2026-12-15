import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  makeGlowTexture, makeSoftCloudTexture, makeRoofTexture, makeWoodTexture, makeStoneTexture,
  makeLatticeTexture, makeStarMapTexture, makePlaqueTexture, makeHudSealTexture,
} from './textures.js';
import { LAYOUT, TILT, STEP } from './physics.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Q = (x = 0, y = 0, z = 0) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'XYZ'));
const M = (px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(V(px, py, pz), Q(rx, ry, rz), V(sx, sy, sz));
const HALF_PI = Math.PI / 2;
const TAU = Math.PI * 2;

const _unitBox = new THREE.BoxGeometry(1, 1, 1);

class Batch {
  constructor() {
    this.map = new Map();
  }
  add(key, geo, matrix = null) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (matrix) g.applyMatrix4(matrix);
    // keep only position, normal, uv for safe merging
    for (const name of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    }
    if (!g.attributes.uv) {
      const n = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!this.map.has(key)) this.map.set(key, []);
    this.map.get(key).push(g);
    return this;
  }
  box(key, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.add(key, _unitBox, M(x, y, z, rx, ry, rz, w, h, d));
  }
  cyl(key, rt, rb, h, seg, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.CylinderGeometry(rt, rb, h, seg), M(x, y, z, rx, ry, rz));
  }
  cylBetween(key, a, b, radius, seg = 8) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir.clone().normalize());
    const mat = new THREE.Matrix4().compose(mid, quat, V(1, 1, 1));
    return this.add(key, new THREE.CylinderGeometry(radius, radius, len, seg), mat);
  }
  torus(key, R, tube, radial, tubular, x, y, z, rx = 0, ry = 0, rz = 0) {
    return this.add(key, new THREE.TorusGeometry(R, tube, radial, tubular), M(x, y, z, rx, ry, rz));
  }
  sphere(key, radius, x, y, z, sx = 1, sy = 1, sz = 1, seg = 20) {
    return this.add(key, new THREE.SphereGeometry(radius, seg, Math.max(8, Math.round(seg * 0.65))), M(x, y, z, 0, 0, 0, sx, sy, sz));
  }
  tube(key, points, radius, tubular = 20, radial = 6) {
    const curve = new THREE.CatmullRomCurve3(points);
    return this.add(key, new THREE.TubeGeometry(curve, tubular, radius, radial, false));
  }
  build(materials, opts = {}) {
    const group = new THREE.Group();
    for (const [key, list] of this.map.entries()) {
      if (!materials[key]) {
        console.warn('missing material', key);
        continue;
      }
      const merged = mergeGeometries(list, false);
      if (!merged) {
        console.warn('merge failed for', key);
        continue;
      }
      const mesh = new THREE.Mesh(merged, materials[key]);
      mesh.castShadow = opts.castShadow ?? true;
      mesh.receiveShadow = opts.receiveShadow ?? true;
      if (opts.renderOrder != null) mesh.renderOrder = opts.renderOrder;
      group.add(mesh);
    }
    return group;
  }
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

export function createMaterials() {
  const roofTex = makeRoofTexture();
  const woodTex = makeWoodTexture('#7a3a28', '#331611', 11);
  const woodDarkTex = makeWoodTexture('#3d2118', '#1c0d0a', 23);
  const stoneTex = makeStoneTexture();
  const latticeTex = makeLatticeTexture(5);
  const starGlobeTex = makeStarMapTexture('globe');
  const muralTex = makeStarMapTexture('mural');
  const glowTex = makeGlowTexture(128);
  const cloudTex = makeSoftCloudTexture(256);

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const mats = {
    // --- architecture (clipped for cutaway) ---
    roof: std({ map: roofTex, color: 0xcfeee8, roughness: 0.46, metalness: 0.32, side: THREE.DoubleSide }),
    roofWarm: std({ map: roofTex, color: 0xffe4bb, roughness: 0.5, metalness: 0.26, side: THREE.DoubleSide }),
    shade: std({ color: 0x120d0b, roughness: 0.95, metalness: 0.05 }),
    shellWood: std({ map: woodTex, color: 0xc4b0a2, roughness: 0.64, metalness: 0.1 }),
    shellWoodDark: std({ map: woodDarkTex, color: 0xb09c90, roughness: 0.72, metalness: 0.1 }),
    shellRed: std({ color: 0x913f30, roughness: 0.56, metalness: 0.12 }),
    shellVermilion: std({ color: 0xb65038, roughness: 0.52, metalness: 0.14 }),
    shellPlaster: std({ color: 0x9b7a5a, roughness: 0.9, metalness: 0.03 }),
    shellWallTeal: std({ color: 0x183c42, roughness: 0.86, metalness: 0.06 }),
    shellGold: std({ color: 0xc79a4a, roughness: 0.36, metalness: 0.82 }),
    shellStone: std({ map: stoneTex, color: 0xb9c7cc, roughness: 0.86, metalness: 0.06 }),
    shellStoneDark: std({ map: stoneTex, color: 0x70818b, roughness: 0.9, metalness: 0.05 }),
    shellWindow: std({
      map: latticeTex, emissiveMap: latticeTex, emissive: 0xffc27a, emissiveIntensity: 1.25,
      color: 0xffe9ca, roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide,
    }),
    shellDoorRed: std({ map: woodDarkTex, color: 0xc5927c, roughness: 0.58, metalness: 0.12 }),
    shellMural: std({
      map: muralTex, emissiveMap: muralTex, emissive: 0x8fc6df, emissiveIntensity: 0.55,
      color: 0xd8e6ea, roughness: 0.9, metalness: 0.02, side: THREE.DoubleSide,
    }),
    roofRidge: std({ color: 0xe2b25c, roughness: 0.3, metalness: 0.88 }),

    // --- mechanisms (never clipped) ---
    brass: std({ color: 0xc29244, roughness: 0.32, metalness: 0.86 }),
    brassBright: std({ color: 0xecbc63, roughness: 0.24, metalness: 0.9 }),
    brassDark: std({ color: 0x6d4a22, roughness: 0.46, metalness: 0.8 }),
    bronze: std({ color: 0x8c6a3d, roughness: 0.42, metalness: 0.78 }),
    iron: std({ color: 0x3e4852, roughness: 0.48, metalness: 0.72 }),
    steel: std({ color: 0x8d9aa5, roughness: 0.3, metalness: 0.88 }),
    woodWheel: std({ map: woodDarkTex, color: 0xa16a4c, roughness: 0.62, metalness: 0.12 }),
    woodLight: std({ map: woodTex, color: 0xe2b27a, roughness: 0.62, metalness: 0.08 }),
    darkWood: std({ map: woodDarkTex, color: 0x5b3b2b, roughness: 0.72, metalness: 0.08 }),
    doorRed: std({ map: woodTex, color: 0xc55a3e, roughness: 0.5, metalness: 0.16 }),
    doorGold: std({ color: 0xe0b058, roughness: 0.28, metalness: 0.9 }),
    robeRed: std({ color: 0xaa3a2c, roughness: 0.68, metalness: 0.05 }),
    robeJade: std({ color: 0x2d7468, roughness: 0.68, metalness: 0.06 }),
    robeGold: std({ color: 0xb9873a, roughness: 0.62, metalness: 0.14 }),
    robeBlue: std({ color: 0x2e4d77, roughness: 0.68, metalness: 0.06 }),
    skin: std({ color: 0xe0b88f, roughness: 0.75, metalness: 0.0 }),
    ink: std({ color: 0x171516, roughness: 0.8, metalness: 0.0 }),
    paper: std({ color: 0xf1e2c2, roughness: 0.86, metalness: 0.0 }),
    celadon: std({ color: 0x5c9f90, roughness: 0.32, metalness: 0.25 }),
    celadonDark: std({ color: 0x2d5856, roughness: 0.4, metalness: 0.25 }),
    pagodaTile: std({ map: roofTex, color: 0xd3f2e9, roughness: 0.42, metalness: 0.35, side: THREE.DoubleSide }),
    pagodaWood: std({ map: woodTex, color: 0xc2a08d, roughness: 0.58, metalness: 0.1 }),
    pagodaGold: std({ color: 0xe4b55b, roughness: 0.28, metalness: 0.9 }),
    water: new THREE.MeshPhysicalMaterial({
      color: 0x3ec7e8, emissive: 0x1b8fbf, emissiveIntensity: 0.95, roughness: 0.12, metalness: 0.0,
      transparent: true, opacity: 0.82, clearcoat: 0.6, clearcoatRoughness: 0.15,
    }),
    waterCore: std({ color: 0x9cf3ff, emissive: 0x66e1ff, emissiveIntensity: 2.0, roughness: 0.2, metalness: 0.0 }),
    globeStar: std({
      map: starGlobeTex, emissiveMap: starGlobeTex, emissive: 0x9bd6ff, emissiveIntensity: 0.75,
      color: 0xd4e6ee, roughness: 0.54, metalness: 0.22,
    }),
    globeRim: new THREE.MeshBasicMaterial({ color: 0x8ee7ff, transparent: true, opacity: 0.11, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false }),
    pearl: std({ color: 0xfff1ce, emissive: 0xffdf9a, emissiveIntensity: 1.7, roughness: 0.25, metalness: 0.1 }),
    lantern: std({ color: 0xff9b4d, emissive: 0xff7e30, emissiveIntensity: 1.55, roughness: 0.55, metalness: 0.0 }),
  };
  // apply crisp textures
  for (const [k, m] of Object.entries(mats)) m.userData.key = k;
  for (const k of ['roof', 'roofWarm', 'pagodaTile']) mats[k].map.anisotropy = 4;
  // shell materials that move through the cutaway plane
  const shellKeys = ['roof', 'roofWarm', 'shade', 'shellWood', 'shellWoodDark', 'shellRed', 'shellVermilion', 'shellPlaster',
    'shellWallTeal', 'shellGold', 'shellStone', 'shellStoneDark', 'shellWindow', 'shellDoorRed', 'shellMural', 'roofRidge'];
  const shellMaterials = shellKeys.map((k) => mats[k]);
  for (const m of shellMaterials) m.clippingPlanes = [];
  return { mats, shellMaterials, glowTex, cloudTex, starGlobeTex, muralTex, roofTex, woodTex, woodDarkTex, latticeTex };
}

/* ------------------------------------------------------------------ */
/* Procedural roofs                                                    */
/* ------------------------------------------------------------------ */

function addSkirtRoof(batch, { cx = 0, cz = 0, eaveY, outerW, outerD, innerW, innerD, rise, eaveLift, key = 'roof', uvU = 7, uvV = 3 }) {
  const topY = eaveY + rise;
  const segU = 10, segV = 4;
  const faces = [
    { s: 1, outer: (u) => [u * outerW / 2, outerD / 2], inner: (u) => [u * innerW / 2, innerD / 2] },
    { s: -1, outer: (u) => [u * outerW / 2, -outerD / 2], inner: (u) => [u * innerW / 2, -innerD / 2] },
    { s: 1, outer: (u) => [outerW / 2, u * outerD / 2], inner: (u) => [innerW / 2, u * innerD / 2] },
    { s: -1, outer: (u) => [-outerW / 2, u * outerD / 2], inner: (u) => [-innerW / 2, u * innerD / 2] },
  ];
  for (const f of faces) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segU; i++) {
        const u = -1 + (2 * i) / segU;
        const [ox, oz] = f.outer(u);
        const [ix, iz] = f.inner(u);
        const x = ox + (ix - ox) * v;
        const z = oz + (iz - oz) * v;
        const y = eaveY + rise * Math.pow(v, 1.32) + eaveLift * Math.pow(Math.abs(u), 4) * Math.pow(1 - v, 1.6);
        pos.push(cx + x, y, cz + z);
        uv.push((u * 0.5 + 0.5) * uvU, v * uvV);
      }
    }
    for (let j = 0; j < segV; j++) {
      for (let i = 0; i < segU; i++) {
        const a = j * (segU + 1) + i, b = a + 1, c = a + segU + 1, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    batch.add(key, g);
  }
  addEaveTrimAndHorns(batch, { cx, cz, eaveY, outerW, outerD, eaveLift });
}

function addHipRoof(batch, { cx = 0, cz = 0, eaveY, outerW, outerD, ridgeLen, rise, eaveLift, key = 'roof', uvU = 8, uvV = 3.4, finial = true }) {
  const topY = eaveY + rise;
  const segU = 10, segV = 5;
  // front and back: outer rectangle -> ridge line
  for (const s of [1, -1]) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segU; i++) {
        const u = -1 + (2 * i) / segU;
        const ox = u * outerW / 2, oz = s * outerD / 2;
        const ix = u * ridgeLen / 2, iz = 0;
        const x = ox + (ix - ox) * v;
        const z = oz + (iz - oz) * v;
        const y = eaveY + rise * Math.pow(v, 1.32) + eaveLift * Math.pow(Math.abs(u), 4) * Math.pow(1 - v, 1.5);
        pos.push(cx + x, y, cz + z);
        uv.push((u * 0.5 + 0.5) * uvU, v * uvV);
      }
    }
    for (let j = 0; j < segV; j++) for (let i = 0; i < segU; i++) {
      const a = j * (segU + 1) + i, b = a + 1, c = a + segU + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    batch.add(key, g);
  }
  // left/right hip triangles
  for (const s of [1, -1]) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segU; i++) {
        const u = -1 + (2 * i) / segU;
        const ox = s * outerW / 2, oz = u * outerD / 2;
        const ix = s * ridgeLen / 2, iz = 0;
        const x = ox + (ix - ox) * v;
        const z = oz + (iz - oz) * v;
        const y = eaveY + rise * Math.pow(v, 1.32) + eaveLift * Math.pow(Math.abs(u), 4) * Math.pow(1 - v, 1.5);
        pos.push(cx + x, y, cz + z);
        uv.push((u * 0.5 + 0.5) * uvU * 0.8, v * uvV);
      }
    }
    for (let j = 0; j < segV; j++) for (let i = 0; i < segU; i++) {
      const a = j * (segU + 1) + i, b = a + 1, c = a + segU + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    batch.add(key, g);
  }
  // ridge beam + curled ornaments
  batch.box('roofRidge', ridgeLen + 0.5, 0.16, 0.2, cx, topY + 0.08, cz);
  batch.box('roofRidge', ridgeLen + 0.9, 0.07, 0.3, cx, topY + 0.0, cz);
  for (const s of [-1, 1]) {
    const x0 = cx + s * (ridgeLen / 2 + 0.08);
    batch.tube('roofRidge', [
      V(x0, topY + 0.06, cz), V(x0 + s * 0.22, topY + 0.18, cz), V(x0 + s * 0.3, topY + 0.45, cz),
      V(x0 + s * 0.14, topY + 0.68, cz), V(x0 - s * 0.04, topY + 0.62, cz),
    ], 0.075, 18, 7);
    batch.sphere('roofRidge', 0.11, x0 + s * 0.15, topY + 0.7, cz, 1, 1, 1, 12);
  }
  if (finial) {
    const fy = topY + 0.12;
    batch.cyl('roofRidge', 0.22, 0.32, 0.16, 12, cx, fy + 0.05, cz);
    batch.cyl('roofRidge', 0.08, 0.16, 0.42, 12, cx, fy + 0.32, cz);
    batch.sphere('roofRidge', 0.17, cx, fy + 0.58, cz, 1, 0.9, 1, 16);
    batch.cyl('roofRidge', 0.015, 0.055, 0.55, 8, cx, fy + 0.98, cz);
    batch.sphere('pearl', 0.075, cx, fy + 1.28, cz, 1, 1, 1, 14);
  }
  addEaveTrimAndHorns(batch, { cx, cz, eaveY, outerW, outerD, eaveLift });
}

function addEaveTrimAndHorns(batch, { cx, cz, eaveY, outerW, outerD, eaveLift }) {
  const hw = outerW / 2, hd = outerD / 2;
  const yAt = (u) => eaveY + eaveLift * Math.pow(Math.abs(u), 4) + 0.02;
  const N = 10;
  for (const s of [-1, 1]) {
    for (let i = 0; i < N; i++) {
      const u0 = -1 + (2 * i) / N, u1 = -1 + (2 * (i + 1)) / N;
      batch.cylBetween('roofRidge', V(cx + u0 * hw, yAt(u0), cz + s * hd), V(cx + u1 * hw, yAt(u1), cz + s * hd), 0.036, 6);
      batch.cylBetween('roofRidge', V(cx + s * hw, yAt(u0), cz + u0 * hd), V(cx + s * hw, yAt(u1), cz + u1 * hd), 0.036, 6);
    }
  }
  // upturned horns at four corners
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x0 = cx + sx * hw, z0 = cz + sz * hd;
    batch.tube('roofRidge', [
      V(x0 - sx * 0.45, eaveY + eaveLift * 0.55, z0 - sz * 0.06),
      V(x0 - sx * 0.14, eaveY + eaveLift * 0.96, z0),
      V(x0 + sx * 0.16, eaveY + eaveLift + 0.12, z0 + sz * 0.05),
      V(x0 + sx * 0.3, eaveY + eaveLift + 0.36, z0 + sz * 0.16),
    ], 0.052, 14, 6);
  }
}

/* ------------------------------------------------------------------ */
/* Environment: sky, stars, moon, pool, lights                         */
/* ------------------------------------------------------------------ */

function buildEnvironment(group, mats, glowTex, cloudTex) {
  // sky dome with shader
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      topColor: { value: new THREE.Color('#040912') },
      midColor: { value: new THREE.Color('#0a1b2c') },
      botColor: { value: new THREE.Color('#142228') },
      glowColor: { value: new THREE.Color('#c7a26a') },
      moonDir: { value: new THREE.Vector3(-0.3, 0.26, -0.92).normalize() },
    },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 topColor, midColor, botColor, glowColor, moonDir; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(botColor, midColor, smoothstep(-0.18, 0.22, h));
        col = mix(col, topColor, smoothstep(0.18, 0.85, h));
        float md = max(dot(d, normalize(moonDir)), 0.0);
        col += glowColor * pow(md, 14.0) * 0.35;
        col += vec3(0.16,0.3,0.38) * pow(max(dot(normalize(vec3(d.x,0.0,d.z)), normalize(vec3(0.30,0.0,-0.95))),0.0), 7.0) * 0.3;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  if (!new URLSearchParams(location.search).has('nosky')) {
  skyMat.userData.key = 'sky';
  const sky = new THREE.Mesh(new THREE.SphereGeometry(78, 48, 24), skyMat);
  sky.position.set(0, 0, -8);
  sky.renderOrder = -10;
  group.add(sky);
  }

  // stars
  const starGeo = new THREE.BufferGeometry();
  const count = 1100;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  let seed = 9137;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < count; i++) {
    const az = (rnd() - 0.5) * Math.PI * 1.8; // around -z
    const el = Math.asin(-0.05 + rnd() * 1.05);
    const r = 64 + rnd() * 4;
    const x = Math.sin(az) * Math.cos(el) * r;
    const y = Math.sin(el) * r + 2;
    const z = -Math.cos(az) * Math.cos(el) * r - 10;
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    const warm = rnd();
    const b = 0.45 + rnd() * 0.55;
    if (warm > 0.82) { col[i * 3] = 1.0 * b; col[i * 3 + 1] = 0.82 * b; col[i * 3 + 2] = 0.58 * b; }
    else { col[i * 3] = 0.68 * b; col[i * 3 + 1] = 0.86 * b; col[i * 3 + 2] = 1.0 * b; }
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.82, map: glowTex, transparent: true, opacity: 0.95, depthWrite: false,
    blending: THREE.AdditiveBlending, vertexColors: true, sizeAttenuation: true, fog: false,
  });
  starMat.userData.key = 'points';
  const stars = new THREE.Points(starGeo, starMat);
  stars.renderOrder = -8;
  group.add(stars);

  // bright stars as sprites
  const bright = [
    [-18, 16, -38, 1.8, '#d7ecff'], [-7, 22, -42, 2.0, '#ffe6bd'], [14, 17, -44, 1.7, '#c6e4ff'],
    [24, 9, -34, 1.6, '#ffe2b8'], [-27, 9, -30, 1.5, '#ffe7c0'], [4, 28, -46, 1.5, '#d3e9ff'],
  ];
  for (const [x, y, z, s, c] of bright) {
    const sm = new THREE.SpriteMaterial({ map: glowTex, color: c, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); sm.userData.key = 'sprite';
    const sp = new THREE.Sprite(sm);
    sp.position.set(x, y, z); sp.scale.setScalar(s);
    group.add(sp);
  }

  // moon
  const moonCanvas = document.createElement('canvas');
  moonCanvas.width = moonCanvas.height = 512;
  const mc = moonCanvas.getContext('2d');
  mc.fillStyle = '#f4e5c6'; mc.fillRect(0, 0, 512, 512);
  let ms = 77;
  const mr = () => { ms = (ms * 1664525 + 1013904223) >>> 0; return ms / 4294967296; };
  for (let i = 0; i < 38; i++) {
    const x = 80 + mr() * 352, y = 80 + mr() * 352, rad = 12 + mr() * 46;
    const g = mc.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, 'rgba(168,160,142,0.22)'); g.addColorStop(1, 'rgba(168,160,142,0)');
    mc.fillStyle = g; mc.beginPath(); mc.arc(x, y, rad, 0, TAU); mc.fill();
  }
  const moonTex = new THREE.CanvasTexture(moonCanvas); moonTex.colorSpace = THREE.SRGBColorSpace;
  const moonPos = new THREE.Vector3(-9.8, 5.4, -30);
  const moon = new THREE.Mesh(new THREE.CircleGeometry(2.7, 64), new THREE.MeshBasicMaterial({ map: moonTex, color: 0xfff0d2, transparent: true, opacity: 0.94, fog: false, depthWrite: false }));
  moon.position.copy(moonPos); moon.lookAt(0, 0, 14); group.add(moon);
  for (const [s, o] of [[16, 0.16], [26, 0.08], [40, 0.035]]) {
    const hm = new THREE.SpriteMaterial({ map: glowTex, color: '#ffe7bc', transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); hm.userData.key = 'sprite';
    const halo = new THREE.Sprite(hm);
    halo.position.copy(moonPos).add(new THREE.Vector3(0.4, 0.2, 0.5)); halo.scale.setScalar(s); group.add(halo);
  }
  // large celestial instrument rings across the sky
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xd6ad66, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const ringGroup = new THREE.Group();
  ringGroup.position.set(-2.2, 3.6, -24);
  ringGroup.rotation.set(0.45, -0.25, 0.38);
  for (const [r, t, rx, ry, rz] of [[9.5, 0.028, 0, 0, 0], [9.5, 0.026, 1.18, 0.2, 0], [8.2, 0.02, 0.55, 0.9, 0.3]]) {
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 160), ringMat);
    m.rotation.set(rx, ry, rz); ringGroup.add(m);
  }
  // tick marks on main ring (merged into one mesh)
  {
    const tickSrc = new THREE.BoxGeometry(0.04, 0.4, 0.04);
    const parts = [];
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * TAU;
      const g = tickSrc.clone();
      g.applyMatrix4(M(Math.cos(a) * 9.5, Math.sin(a) * 9.5, 0, 0, 0, a));
      parts.push(g.toNonIndexed());
    }
    const mergedTicks = mergeGeometries(parts, false);
    ringGroup.add(new THREE.Mesh(mergedTicks, ringMat));
  }
  group.add(ringGroup);

  // ground pool with procedural ripples
  const poolMat = new THREE.ShaderMaterial({
    fog: false,
    uniforms: { uTime: { value: 0 }, uDeep: { value: new THREE.Color('#04101a') }, uShallow: { value: new THREE.Color('#0c2b3a') }, uGlow: { value: new THREE.Color('#2b6f80') } },
    vertexShader: `varying vec2 vUv; varying vec3 vWorld; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.0); vWorld=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `
      uniform float uTime; uniform vec3 uDeep, uShallow, uGlow; varying vec2 vUv; varying vec3 vWorld;
      void main(){
        vec2 c = vUv - 0.5; float d = length(c) * 2.0; float ang = atan(c.y, c.x);
        float r1 = sin(d*42.0 - uTime*0.8 + sin(ang*5.0)*0.4);
        float r2 = sin(d*83.0 + uTime*0.5 + cos(ang*7.0)*0.5);
        float ripple = smoothstep(0.72, 1.0, r1*0.6+r2*0.4);
        vec3 col = mix(uShallow, uDeep, smoothstep(0.0, 0.82, d));
        col += uGlow * ripple * 0.22 * smoothstep(0.12, 0.6, d);
        col += vec3(0.85,0.72,0.5) * smoothstep(0.06, 0.0, abs(c.x + 0.16 + sin(d*8.0+uTime*0.35)*0.015)) * smoothstep(0.85, 0.15, d) * 0.2;
        float fade = smoothstep(1.0, 0.68, d);
        gl_FragColor = vec4(col, fade);
      }`,
    transparent: true, depthWrite: false,
  });
  if (!new URLSearchParams(location.search).has('nosky')) {
  poolMat.userData.key = 'pool';
  const pool = new THREE.Mesh(new THREE.CircleGeometry(34, 96), poolMat);
  pool.rotation.x = -HALF_PI; pool.position.y = -6.56; pool.renderOrder = -2;
  group.add(pool);
  }

  // drifting mist planes
  const mists = [];
  for (let i = 0; i < 5; i++) {
    const sm = new THREE.SpriteMaterial({ map: cloudTex, color: '#7ea5b5', transparent: true, opacity: 0.13, depthWrite: false, fog: true }); sm.userData.key = 'sprite';
    const sp = new THREE.Sprite(sm);
    sp.position.set(-12 + i * 6.5, -6.0 + (i % 2) * 0.4, -4 + (i % 3) * 3);
    sp.scale.set(14, 4.4, 1);
    group.add(sp); mists.push(sp);
  }
  return { poolMat, mists, ringGroup, stars };
}

function buildLights(group) {
  const hemi = new THREE.HemisphereLight(0x8fb2d6, 0x231915, 1.0);
  group.add(hemi);
  const moon = new THREE.DirectionalLight(0xa9c9ff, 2.35);
  moon.position.set(-9, 14, 9);
  moon.target.position.set(0, 0, 0);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  moon.shadow.camera.left = -10; moon.shadow.camera.right = 10;
  moon.shadow.camera.top = 11; moon.shadow.camera.bottom = -9;
  moon.shadow.camera.near = 1; moon.shadow.camera.far = 40;
  moon.shadow.bias = -0.0007;
  moon.shadow.normalBias = 0.035;
  group.add(moon, moon.target);
  const rim = new THREE.DirectionalLight(0x66d2d1, 1.25);
  rim.position.set(7, 5, -8);
  group.add(rim);
  // cool reflected moonlight from the front keeps the red timber from turning monochrome
  const warmFront = new THREE.DirectionalLight(0x9dbcff, 1.15);
  warmFront.position.set(6, 4, 11);
  group.add(warmFront);
  const warmLights = [
    [-0.9, -3.3, 1.9, 0xffc48a, 46, 9],
    [0.4, 0.5, 2.1, 0xffc895, 42, 8.5],
    [0.4, 4.25, 1.9, 0xffce9b, 38, 8],
    [2.15, -3.9, 2.0, 0xffb77d, 30, 6],
  ].map(([x, y, z, c, i, d]) => {
    const l = new THREE.PointLight(c, i, d, 1.8);
    l.position.set(x, y, z);
    group.add(l);
    return l;
  });
  return { hemi, moon, rim, warmFront, warmLights };
}

/* ------------------------------------------------------------------ */
/* Tower shell (architecture)                                          */
/* ------------------------------------------------------------------ */

const FLOOR_B = -5.65, FLOOR_M = -1.65, FLOOR_T = 2.55, EAVE_T = 5.98;

function plaqueMesh(w, h, texture, { emissive = 0x000000, intensity = 0 } = {}) {
  const mat = new THREE.MeshStandardMaterial({
    map: texture, roughness: 0.7, metalness: 0.15, color: 0xffffff,
    emissive: new THREE.Color(emissive), emissiveMap: intensity ? texture : null, emissiveIntensity: intensity,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

function buildFacadeAndFrame(shell, mats) {
  const hw = 3.08, hd = 2.42;
  // inner floors & slabs
  shell.box('shellWoodDark', 6.5, 0.24, 5.25, 0, FLOOR_B - 0.13, -0.02);
  shell.box('shellWood', 6.5, 0.24, 5.25, 0, FLOOR_M - 0.12, -0.02);
  shell.box('shellWood', 6.5, 0.26, 5.25, 0, FLOOR_T - 0.13, -0.02);
  // floor trim fascia
  for (const [y, mat] of [[FLOOR_M - 0.04, 'shellGold'], [FLOOR_T - 0.04, 'shellGold']]) {
    shell.box(mat, 6.7, 0.07, 0.13, 0, y, 2.62);
    shell.box(mat, 6.7, 0.07, 0.13, 0, y, -2.66);
    shell.box(mat, 0.13, 0.07, 5.3, 3.35, y, 0);
    shell.box(mat, 0.13, 0.07, 5.3, -3.35, y, 0);
  }

  // structural columns (red lacquer) at corners/sides
  const colH = 4.1;
  const cols = [
    [-3.0, -2.36], [3.0, -2.36], [-3.0, 0.0], [3.0, 0.0], [-3.0, 2.36], [3.0, 2.36],
  ];
  for (const [x, z] of cols) {
    shell.cyl('shellRed', 0.125, 0.155, 7.68, 12, x, -1.82, z);
    shell.box('shellGold', 0.42, 0.12, 0.42, x, FLOOR_M - 0.03, z);
    shell.box('shellGold', 0.42, 0.12, 0.42, x, FLOOR_T - 0.03, z);
    shell.cyl('shellGold', 0.19, 0.19, 0.1, 12, x, FLOOR_B + 0.1, z);
  }
  // top pavilion columns (higher, slightly inset)
  const topCols = [
    [-2.55, -2.05], [2.55, -2.05], [-2.55, 0.0], [2.55, 0.0], [-2.55, 2.05], [2.55, 2.05],
  ];
  for (const [x, z] of topCols) {
    shell.cyl('shellRed', 0.13, 0.15, 5.02, 12, x, FLOOR_T + 1.82, z);
    shell.box('shellGold', 0.44, 0.13, 0.44, x, FLOOR_T + 0.06, z);
    shell.box('shellGold', 0.46, 0.13, 0.46, x, EAVE_T - 0.1, z);
  }
  // mid hall columns near front corners
  for (const x of [-1.8, 1.8]) {
    shell.cyl('shellRed', 0.105, 0.115, 3.9, 10, x, FLOOR_M + 1.95, 2.3);
    shell.cyl('shellGold', 0.16, 0.16, 0.09, 10, x, FLOOR_M + 0.04, 2.3);
  }

  // ---- rear walls ----
  // bottom rear: dark timber with lattice windows and golden rail
  shell.box('shellWoodDark', 6.2, 3.95, 0.14, 0, -3.76, -2.48);
  for (const x of [-1.92, 1.92]) {
    shell.box('shellWood', 1.1, 1.58, 0.08, x, -3.55, -2.39);
    shell.box('shellWindow', 0.86, 1.32, 0.04, x, -3.55, -2.34);
  }
  shell.box('shellGold', 6.1, 0.09, 0.1, 0, -2.0, -2.37);
  shell.box('shellRed', 6.1, 0.16, 0.12, 0, -4.5, -2.38);
  // middle rear: deep teal, star-chart mural behind the celestial globe
  shell.box('shellWallTeal', 6.2, 3.95, 0.14, 0, 0.3, -2.48);
  shell.box('shellGold', 6.15, 0.1, 0.11, 0, 2.18, -2.37);
  shell.box('shellGold', 6.15, 0.08, 0.11, 0, -1.58, -2.37);
  // top rear: dark timber with warm lattice panels
  shell.box('shellWoodDark', 5.4, 3.45, 0.14, 0, 4.26, -2.22);
  for (const x of [-1.85, 1.85]) {
    shell.box('shellWood', 1.22, 1.95, 0.08, x, 4.25, -2.13);
    shell.box('shellWindow', 0.96, 1.66, 0.04, x, 4.25, -2.08);
  }
  shell.box('shellGold', 5.3, 0.09, 0.1, 0, 5.72, -2.1);
  // horizontal beams along rear and side walls
  for (const [y, h] of [[FLOOR_M + 0.02, 0.18], [FLOOR_T + 0.02, 0.18], [EAVE_T - 0.22, 0.2]]) {
    shell.box('shellRed', 6.3, h, 0.2, 0, y, -2.34);
    shell.box('shellRed', 0.2, h, 4.95, -3.06, y, 0);
    shell.box('shellRed', 0.2, h, 4.95, 3.06, y, 0);
  }

  // ---- side walls with lattice windows ----
  for (const sx of [-1, 1]) {
    // bottom hall side
    shell.box('shellWoodDark', 0.14, 3.95, 4.85, sx * 3.08, -3.76, 0);
    for (const z of [-1.4, 0.55]) {
      shell.box('shellWindow', 0.04, 1.32, 0.95, sx * 2.99, -3.45, z);
    }
    // middle hall side
    shell.box('shellWallTeal', 0.14, 3.95, 4.85, sx * 3.08, 0.3, 0);
    for (const z of [-1.35, 0.6]) {
      shell.box('shellWindow', 0.04, 1.25, 0.92, sx * 2.99, 0.6, z);
    }
    // top hall sides low panels
    shell.box('shellWoodDark', 0.12, 0.8, 4.2, sx * 2.58, FLOOR_T + 0.4, 0);
    // side balconies (attractive in exterior hero view; clipped in cutaway)
    shell.box('shellWood', 0.5, 0.14, 4.9, sx * 3.45, FLOOR_M - 0.03, 0);
    shell.box('shellWood', 0.5, 0.14, 4.3, sx * 2.95, FLOOR_T - 0.03, 0);
    for (let i = 0; i < 6; i++) {
      const z = -2.25 + i * 0.9;
      shell.box('shellRed', 0.05, 0.72, 0.05, sx * 3.66, FLOOR_M + 0.34, z);
      shell.box('shellRed', 0.05, 0.72, 0.05, sx * 3.14, FLOOR_T + 0.34, z);
    }
    shell.box('shellGold', 0.07, 0.07, 4.7, sx * 3.66, FLOOR_M + 0.7, 0);
    shell.box('shellGold', 0.07, 0.07, 4.1, sx * 3.14, FLOOR_T + 0.7, 0);
    shell.box('shellRed', 0.06, 0.48, 4.7, sx * 3.66, FLOOR_M + 0.38, 0);
    shell.box('shellRed', 0.06, 0.48, 4.1, sx * 3.14, FLOOR_T + 0.38, 0);
  }

  // ---- front facades (visible in the intact hero shot, removed by the cutaway) ----
  // bottom hall wall plane sits slightly behind its timber frame and glowing windows
  shell.box('shellWoodDark', 6.2, 3.95, 0.12, 0, -3.76, 2.42);
  shell.box('shellRed', 6.25, 0.17, 0.2, 0, -1.95, 2.5);
  shell.box('shellRed', 6.25, 0.2, 0.2, 0, -5.56, 2.5);
  for (const x of [-2.95, -1.28, 1.28, 2.95]) shell.box('shellRed', 0.2, 3.8, 0.2, x, -3.74, 2.5);
  for (const x of [-2.12, 2.12]) {
    shell.box('shellWood', 1.1, 1.56, 0.07, x, -3.35, 2.5);
    shell.box('shellWindow', 0.86, 1.3, 0.04, x, -3.35, 2.545);
    shell.box('shellRed', 0.09, 1.5, 0.05, x, -3.35, 2.575);
    shell.box('shellWood', 1.16, 0.09, 0.08, x, -3.35, 2.57);
    shell.box('shellWood', 1.16, 0.07, 0.08, x, -4.12, 2.57);
    shell.box('shellWood', 1.16, 0.07, 0.08, x, -2.58, 2.57);
  }
  // central gate: two red doors with gold studs
  for (const sx of [-1, 1]) {
    shell.box('shellDoorRed', 0.61, 2.04, 0.08, sx * 0.32, -4.5, 2.515);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      shell.sphere('shellGold', 0.033, sx * 0.32 + (c - 1) * 0.16, -5.28 + r * 0.5, 2.565, 1, 1, 0.55, 8);
    }
    shell.sphere('shellGold', 0.05, sx * 0.08, -4.5, 2.575, 1, 1, 0.6, 10);
  }
  shell.box('shellRed', 1.62, 0.24, 0.26, 0, -3.37, 2.52);
  shell.box('shellGold', 1.48, 0.1, 0.14, 0, -3.49, 2.56);
  shell.box('shellRed', 0.2, 2.18, 0.24, -0.69, -4.5, 2.53);
  shell.box('shellRed', 0.2, 2.18, 0.24, 0.69, -4.5, 2.53);
  // balcony ring at mid floor (front)
  shell.box('shellWood', 6.9, 0.14, 0.5, 0, FLOOR_M - 0.04, 2.72);
  for (let i = 0; i < 11; i++) {
    const x = -3.2 + i * 0.64;
    shell.box('shellRed', 0.06, 0.74, 0.06, x, FLOOR_M + 0.36, 2.93);
  }
  shell.box('shellRed', 6.6, 0.55, 0.05, 0, FLOOR_M + 0.38, 2.93);
  shell.box('shellGold', 6.65, 0.07, 0.08, 0, FLOOR_M + 0.74, 2.93);
  // middle hall front
  shell.box('shellWoodDark', 6.2, 3.95, 0.12, 0, 0.3, 2.42);
  shell.box('shellRed', 6.25, 0.17, 0.2, 0, -1.52, 2.5);
  shell.box('shellRed', 6.25, 0.17, 0.2, 0, 2.1, 2.5);
  for (const x of [-2.95, -1.35, 1.35, 2.95]) shell.box('shellRed', 0.2, 3.8, 0.2, x, 0.3, 2.5);
  for (const x of [-2.15, 2.15]) {
    shell.box('shellWood', 1.1, 1.56, 0.07, x, 0.55, 2.5);
    shell.box('shellWindow', 0.86, 1.3, 0.04, x, 0.55, 2.545);
    shell.box('shellRed', 0.09, 1.5, 0.05, x, 0.55, 2.575);
    shell.box('shellWood', 1.16, 0.09, 0.08, x, 0.55, 2.57);
    shell.box('shellWood', 1.16, 0.07, 0.08, x, -0.22, 2.57);
    shell.box('shellWood', 1.16, 0.07, 0.08, x, 1.32, 2.57);
  }
  for (const sx of [-1, 1]) {
    shell.box('shellDoorRed', 0.6, 2.08, 0.08, sx * 0.31, 0.25, 2.515);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      shell.sphere('shellGold', 0.031, sx * 0.31 + (c - 1) * 0.16, -0.56 + r * 0.52, 2.565, 1, 1, 0.55, 8);
    }
    shell.sphere('shellGold', 0.048, sx * 0.08, 0.25, 2.575, 1, 1, 0.6, 10);
  }
  shell.box('shellRed', 1.6, 0.22, 0.24, 0, 1.48, 2.52);
  shell.box('shellGold', 1.46, 0.09, 0.13, 0, 1.37, 2.56);
  // top hall front railing (appears above cut line only in hero)
  for (let i = 0; i < 9; i++) {
    const x = -2.4 + i * 0.6;
    shell.box('shellRed', 0.06, 0.72, 0.06, x, FLOOR_T + 0.36, 2.0);
  }
  shell.box('shellGold', 5.1, 0.08, 0.09, 0, FLOOR_T + 0.73, 2.0);
  shell.box('shellRed', 5.1, 0.5, 0.06, 0, FLOOR_T + 0.38, 2.0);

  // ---- bracket sets (斗拱) under eaves ----
  const bracket = (x, y, z, alongX = true) => {
    const dims = alongX ? [0.42, 0.1, 0.3] : [0.3, 0.1, 0.42];
    shell.box('shellVermilion', dims[0], dims[1], dims[2], x, y, z);
    shell.box('shellGold', dims[0] * 0.74, 0.1, dims[2] * 0.8, x, y + 0.12, z);
    shell.box('shellVermilion', dims[0] * 0.5, 0.1, dims[2] * 1.2, x, y + 0.24, z);
  };
  for (const [y, z, hw2] of [[-2.24, 2.62, 3.1], [-2.24, -2.58, 3.1], [2.0, 2.62, 3.1], [2.0, -2.58, 3.1], [5.82, 2.12, 2.55], [5.82, -2.2, 2.55]]) {
    for (let x = -hw2; x <= hw2 + 0.01; x += 0.7) bracket(x, y, z, true);
  }
  for (const [y, x, hd2] of [[-2.24, 3.28, 2.15], [-2.24, -3.28, 2.15], [2.0, 3.28, 2.15], [2.0, -3.28, 2.15], [5.82, 2.66, 2.0], [5.82, -2.66, 2.0]]) {
    for (let z = -hd2; z <= hd2 + 0.01; z += 0.72) bracket(x, y, z, false);
  }
}

function buildTowerShell(mats) {
  const shell = new Batch();
  buildFacadeAndFrame(shell, mats);

  // skirt roofs / eaves
  addSkirtRoof(shell, { eaveY: -2.04, outerW: 8.5, outerD: 7.4, innerW: 6.25, innerD: 5.0, rise: 0.72, eaveLift: 0.56, key: 'roofWarm', uvU: 8, uvV: 2.6 });
  addSkirtRoof(shell, { eaveY: 2.02, outerW: 8.45, outerD: 7.4, innerW: 6.25, innerD: 5.0, rise: 0.72, eaveLift: 0.58, key: 'roofWarm', uvU: 8, uvV: 2.6 });
  addHipRoof(shell, { eaveY: EAVE_T, outerW: 8.6, outerD: 7.5, ridgeLen: 2.9, rise: 2.35, eaveLift: 0.68, key: 'roof', uvU: 9, uvV: 3.6, finial: true });
  // small ridge ornaments at the ends of the skirt roofs' top corners are omitted (hidden by walls)

  // base terrace & stair
  shell.box('shellStoneDark', 8.9, 0.36, 7.6, 0, -5.86, 0);
  shell.box('shellStone', 8.5, 0.26, 7.2, 0, -5.72, 0);
  for (let i = 0; i < 4; i++) {
    shell.box('shellStone', 4.2 + i * 0.3, 0.16, 0.62, 0, -5.88 - i * 0.115, 4.0 + i * 0.5);
  }
  // stone plinths under columns
  for (const [x, z] of [[-3.0, -2.36], [3.0, -2.36], [-3.0, 2.36], [3.0, 2.36]]) {
    shell.box('shellStoneDark', 0.66, 0.26, 0.66, x, -5.5, z);
  }
  const group = shell.build(mats, { castShadow: true, receiveShadow: true });
  return group;
}

/* ------------------------------------------------------------------ */
/* Mechanism visual builders                                           */
/* ------------------------------------------------------------------ */

function gearGeometry({ radius, teeth, thickness = 0.11, holes = 6, holeR = null, hubR = null }) {
  const pitch = (Math.PI * 2) / teeth;
  const tipR = radius * 1.07;
  const rootR = radius * 0.935;
  const shape = new THREE.Shape();
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * pitch;
    const seq = [
      [a - pitch * 0.5, rootR],
      [a - pitch * 0.34, rootR],
      [a - pitch * 0.22, tipR],
      [a + pitch * 0.22, tipR],
      [a + pitch * 0.34, rootR],
      [a + pitch * 0.5, rootR],
    ];
    for (const [ang, r] of seq) pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
  }
  pts.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
  shape.closePath();
  const bore = new THREE.Path();
  bore.absarc(0, 0, Math.max(0.045, radius * 0.15), 0, TAU, true);
  shape.holes.push(bore);
  if (holes > 0) {
    const hr = holeR ?? radius * 0.17;
    const ringR = radius * 0.52;
    for (let i = 0; i < holes; i++) {
      const a = (i / holes) * TAU + pitch * 0.3;
      const p = new THREE.Path();
      p.absarc(Math.cos(a) * ringR, Math.sin(a) * ringR, hr, 0, TAU, true);
      shape.holes.push(p);
    }
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: true, bevelSize: Math.min(0.012, thickness * 0.11),
    bevelThickness: Math.min(0.012, thickness * 0.11), bevelSegments: 1, curveSegments: 5, steps: 1,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

function addGear(batch, matKey, { radius, teeth, thickness, z, x = 0, y = 0, rotation = 0, holes = 6, holeR, hubR, hub = true, spokes = 0 }) {
  const geo = gearGeometry({ radius, teeth, thickness, holes, holeR });
  batch.add(matKey, geo, M(x, y, z, 0, 0, rotation));
  // dark recessed web for visual depth: slightly thinner dark disc behind tooth ring
  const web = new THREE.RingGeometry(radius * 0.27, radius * 0.86, 48);
  // We avoid flat dark discs here to keep gears open and airy.
  if (hub) {
    batch.cyl('brassDark', radius * 0.25, radius * 0.27, thickness + 0.07, 20, x, y, z, HALF_PI, 0, 0);
    batch.cyl('brassBright', radius * 0.13, radius * 0.15, thickness + 0.13, 16, x, y, z, HALF_PI, 0, 0);
  }
  if (spokes > 0) {
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * TAU + rotation;
      batch.box('brassDark', radius * 0.56, radius * 0.085, thickness * 0.72, x + Math.cos(a) * radius * 0.55, y + Math.sin(a) * radius * 0.55, z, 0, 0, a);
    }
  }
}

function buildWaterSource(mats) {
  const g = new THREE.Group();
  const b = new Batch();
  const tx = -5.0, ty = -3.62, tz = 0.08;
  // timber stand under the reservoir
  b.box('darkWood', 1.46, 0.5, 1.26, tx, -4.78, tz);
  b.box('brassDark', 1.56, 0.08, 1.36, tx, -4.51, tz);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('darkWood', 0.12, 1.55, 0.12, tx + sx * 0.64, ty - 0.05, tz + sz * 0.52);
  // celadon reservoir "天池"
  b.box('celadon', 1.28, 1.5, 1.08, tx, ty, tz);
  b.box('celadonDark', 1.4, 0.12, 1.2, tx, ty - 0.76, tz);
  b.box('celadonDark', 1.4, 0.12, 1.2, tx, ty + 0.76, tz);
  for (const yy of [ty - 0.42, ty + 0.42]) {
    b.box('brass', 1.34, 0.075, 1.14, tx, yy, tz);
    b.box('brass', 1.34, 0.04, 1.14, tx, yy + 0.12, tz);
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('brassDark', 0.075, 1.52, 0.075, tx + sx * 0.64, ty, tz + sz * 0.54);
  // water surface inside the open top
  b.box('waterCore', 1.1, 0.035, 0.9, tx, ty + 0.73, tz);
  b.box('water', 1.14, 0.08, 0.94, tx, ty + 0.69, tz);
  // small glazed regulator jar "平水壶" perched beside the reservoir
  const jx = -4.16, jy = -2.56, jz = 0.4;
  b.cyl('brassDark', 0.34, 0.38, 0.08, 24, jx, jy - 0.32, jz);
  b.add('celadon', new THREE.CylinderGeometry(0.25, 0.3, 0.52, 24), M(jx, jy - 0.04, jz));
  b.cyl('celadonDark', 0.3, 0.3, 0.07, 24, jx, jy + 0.2, jz);
  b.torus('brass', 0.29, 0.025, 8, 32, jx, jy + 0.23, jz, HALF_PI, 0, 0);
  b.cyl('waterCore', 0.23, 0.23, 0.03, 24, jx, jy + 0.21, jz);
  // short feed pipe from reservoir top into the regulator jar
  b.tube('brassDark', [
    V(tx + 0.5, ty + 0.68, tz + 0.25), V(tx + 0.78, ty + 0.96, tz + 0.3), V(jx - 0.25, jy + 0.42, jz),
    V(jx - 0.08, jy + 0.38, jz),
  ], 0.06, 20, 8);
  // delivery pipe from the regulator to the spout above the wheel
  b.tube('celadon', [
    V(jx + 0.1, jy + 0.16, jz - 0.16), V(jx + 0.42, jy + 0.26, 0.2), V(-3.55, -2.22, 0.17),
    V(-2.85, -2.18, 0.16), V(-2.18, -2.24, 0.17), V(-1.62, -2.31, 0.2), V(-1.42, -2.36, 0.4), V(-1.36, -2.42, 0.58),
  ], 0.082, 48, 10);
  // brass collars along the pipe
  for (const [x, y, z] of [[-3.52, -2.22, 0.17], [-2.86, -2.18, 0.16], [-2.18, -2.24, 0.17], [-1.62, -2.31, 0.2]]) {
    b.cyl('brass', 0.105, 0.105, 0.075, 14, x, y, z + 0.08, 0, 0, HALF_PI);
  }
  // hanging brackets from the ceiling beam
  for (const x of [-3.5, -2.6, -1.7]) {
    b.cyl('brassDark', 0.022, 0.022, 0.32, 8, x, -1.98, 0.25);
    b.torus('brass', 0.115, 0.022, 6, 20, x, -2.16, 0.24, 0, 0, 0);
  }
  // dragon-mouth spout at the end of the pipe
  b.cyl('brass', 0.085, 0.11, 0.18, 16, -1.36, -2.36, 0.58);
  b.torus('brassBright', 0.1, 0.024, 8, 24, -1.36, -2.46, 0.58, HALF_PI, 0, 0);
  b.sphere('brassBright', 0.105, -1.36, -2.27, 0.58, 1, 1, 1, 14);
  for (const sx of [-1, 1]) b.sphere('brassBright', 0.032, -1.36 + sx * 0.06, -2.43, 0.63, 1, 1, 1, 8);
  // celadon splash bowl / overflow basin under the spout side
  b.cyl('celadonDark', 0.46, 0.38, 0.16, 20, -1.9, -5.55, 0.35);
  b.cyl('waterCore', 0.4, 0.4, 0.03, 20, -1.9, -5.47, 0.35);
  const batchGroup = b.build(mats);
  g.add(batchGroup);
  // label plaque on the reservoir front
  const tex = makePlaqueTexture('天池 · 平水壶', { width: 512, height: 156, bg: '#081725', bg2: '#103244', fg: '#f4dcab', border: '#d2a552', fontSize: 64, weight: 700 });
  const pm = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.25, emissive: 0x2a2116, emissiveIntensity: 0.5, emissiveMap: tex });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.3), pm);
  plaque.position.set(tx, ty + 0.02, tz + 0.565);
  g.add(plaque);
  return g;
}

function buildPowerWheel(mats) {
  const L = LAYOUT;
  const batch = new Batch();
  const R = L.wheel.r;
  const spokeMat = 'woodWheel';
  // hub
  batch.cyl('brassDark', 0.24, 0.27, 0.5, 24, 0, 0, 0, HALF_PI, 0, 0);
  batch.cyl('brassBright', 0.15, 0.17, 0.58, 20, 0, 0, 0, HALF_PI, 0, 0);
  // main rim
  batch.torus('woodWheel', R - 0.06, 0.065, 12, 72, 0, 0, 0);
  batch.torus('brass', R - 0.002, 0.026, 8, 84, 0, 0, 0.19);
  batch.torus('brass', R - 0.002, 0.026, 8, 84, 0, 0, -0.19);
  batch.torus('brassDark', R - 0.30, 0.04, 10, 64, 0, 0, 0);
  // 36 spokes (two per bucket)
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU;
    const r0 = 0.22, r1 = R - 0.04;
    const mid = (r0 + r1) / 2;
    batch.cylBetween(spokeMat, V(Math.cos(a) * r0, Math.sin(a) * r0, 0), V(Math.cos(a) * r1, Math.sin(a) * r1, 0), 0.019, 5);
    if (i % 3 === 0) {
      batch.cyl('brassDark', 0.036, 0.036, 0.06, 8, Math.cos(a) * (R - 0.1), Math.sin(a) * (R - 0.1), 0, 0, 0, a);
    }
  }
  // 36 scoops, opening toward CCW tangent so that water entering near the top-right
  // rides on the descending right side and tips out lower down.
  for (let i = 0; i < 36; i++) {
    const th = L.wheel.bucketPhase + i * STEP;
    const c = Math.cos(th), s = Math.sin(th);
    const place = (r, t, wR, wT, wZ, key, zoff = 0) => {
      const x = r * c - t * s, y = r * s + t * c;
      batch.box(key, wR, wT, wZ, x, y, zoff, 0, 0, th);
    };
    // radial: inner 1.06..outer 1.36 ; tangential: back -0.14 .. open +0.16 ; z +/-0.21
    place(1.21, -0.13, 0.34, 0.04, 0.42, 'woodWheel', 0); // back
    place(1.37, 0.0, 0.04, 0.30, 0.42, 'woodLight', 0); // outer lip
    place(1.07, 0.0, 0.035, 0.30, 0.42, 'woodWheel', 0); // inner wall
    // the +z face is left open so the viewer can see water gathering inside each scoop
    place(1.22, 0.158, 0.335, 0.03, 0.045, 'brassBright', 0.214); // bucket divider lip
    place(1.22, 0.01, 0.33, 0.30, 0.035, 'woodWheel', -0.20); // side -z
    place(1.395, 0.0, 0.022, 0.33, 0.44, 'brass', 0); // brass band
  }
  // 36 brass teeth/lugs around the front rim for the anchor/latch
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * TAU + 0.03;
    const r = 1.49;
    batch.box('brassBright', 0.13, 0.075, 0.16, Math.cos(a) * r, Math.sin(a) * r, 0.35, 0, 0, a);
    batch.box('brassDark', 0.045, 0.11, 0.19, Math.cos(a) * (r + 0.005), Math.sin(a) * (r + 0.005), 0.35, 0, 0, a);
  }
  // drive gear G1 on the same axle (rigid with wheel)
  addGear(batch, 'brass', { radius: L.spur.r1, teeth: L.spur.teeth1, thickness: 0.12, z: 0.52, holes: 0, hub: true });
  // axle
  batch.cyl('steel', 0.075, 0.075, 1.0, 14, 0, 0, 0.42, HALF_PI, 0, 0);
  batch.cyl('brassDark', 0.13, 0.13, 0.1, 16, 0, 0, 0.92, HALF_PI, 0, 0);
  // water boxes in each bucket (visual fill level; transforms follow the wheel body)
  const group = batch.build(mats);
  const waterMat = mats.water.clone();
  waterMat.userData.key = 'water';
  const waterBoxes = [];
  for (let i = 0; i < 36; i++) {
    const th = L.wheel.bucketPhase + i * STEP;
    const c = Math.cos(th), s = Math.sin(th);
    const r = 1.215, t = 0.015;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.255, 0.235, 0.35), waterMat);
    m.position.set(r * c - t * s, r * s + t * c, 0.0);
    m.rotation.z = th;
    m.visible = false;
    m.renderOrder = 2;
    group.add(m);
    waterBoxes.push(m);
  }
  group.userData.waterBoxes = waterBoxes;
  group.position.set(L.wheel.x, L.wheel.y, 0);
  return group;
}

function buildGearCluster(mats) {
  const L = LAYOUT;
  const gears = {};
  // gearA body: compound pinion G2 (z=.52) + gear G3 (z=.84)
  {
    const b = new Batch();
    addGear(b, 'brassBright', { radius: L.spur.r2, teeth: L.spur.teeth2, thickness: 0.125, z: 0.52, holes: 0, hub: true });
    addGear(b, 'brass', { radius: L.spur.r3, teeth: L.spur.teeth3, thickness: 0.12, z: 0.84, holes: 5, holeR: 0.085, hub: true, spokes: 4 });
    b.cyl('steel', 0.055, 0.055, 1.0, 12, 0, 0, 0.46, HALF_PI, 0, 0);
    b.cyl('brassDark', 0.1, 0.1, 0.08, 14, 0, 0, 0.98, HALF_PI, 0, 0);
    const g = b.build(mats);
    g.position.set(L.gearA.x, L.gearA.y, 0);
    gears.gearA = g;
  }
  // central "天轮" G4
  {
    const b = new Batch();
    addGear(b, 'brassBright', { radius: L.spur.r4, teeth: L.spur.teeth4, thickness: 0.14, z: 0.84, holes: 8, holeR: 0.105, hub: true, spokes: 8 });
    // decorative crown ring & inner layered ring
    b.torus('brassDark', 0.37, 0.035, 8, 60, 0, 0, 0.92);
    b.torus('brassBright', 0.79, 0.025, 8, 72, 0, 0, 0.925);
    b.cyl('steel', 0.07, 0.07, 0.98, 14, 0, 0, 0.5, HALF_PI, 0, 0);
    b.cyl('brassBright', 0.14, 0.17, 0.14, 18, 0, 0, 0.99, HALF_PI, 0, 0);
    // little emblem at hub (eight-point star gear)
    addGear(b, 'brass', { radius: 0.22, teeth: 12, thickness: 0.06, z: 1.07, holes: 0, hub: false });
    const g = b.build(mats);
    g.position.set(L.central.x, L.central.y, 0);
    gears.central = g;
  }
  return gears;
}

function buildLatch(mats) {
  const batch = new Batch();
  const E = { x: LAYOUT.wheel.x, y: -2.24, z: 0.44 };
  // beam: left stop arm, right counterweight arm, pivot
  batch.box('brass', 1.16, 0.1, 0.09, 0.02, 0.02, 0, 0, 0, 0);
  batch.box('darkWood', 1.0, 0.055, 0.12, 0.0, 0.02, 0);
  batch.cyl('brassBright', 0.13, 0.13, 0.15, 18, 0, 0.02, 0, HALF_PI, 0, 0);
  batch.cyl('brassBright', 0.055, 0.055, 0.2, 12, 0, 0.02, 0, HALF_PI, 0, 0);
  // left latch finger (hangs down toward wheel teeth)
  batch.cylBetween('brassBright', V(-0.42, 0.0, 0), V(-0.42, -0.44, 0), 0.045, 8);
  batch.box('brassBright', 0.16, 0.09, 0.14, -0.42, -0.45, 0, 0, 0, 0.12);
  batch.sphere('steel', 0.065, -0.45, -0.49, 0, 1, 1, 1, 12);
  // ornate hook / celestial balance top
  batch.tube('brassBright', [V(-0.2, 0.08, 0), V(-0.15, 0.3, 0), V(0.0, 0.42, 0), V(0.15, 0.3, 0), V(0.2, 0.08, 0)], 0.03, 16, 6);
  // counterweight arm ("天权")
  batch.cylBetween('brass', V(0.48, 0.0, 0), V(0.64, -0.25, 0), 0.035, 8);
  batch.sphere('bronze', 0.17, 0.68, -0.34, 0, 1, 1.15, 1, 18);
  batch.cyl('brassBright', 0.065, 0.065, 0.06, 12, 0.68, -0.15, 0, HALF_PI, 0, 0);
  // decorative little weights on short right arm
  batch.cylBetween('brassDark', V(0.35, 0.0, 0), V(0.36, 0.26, 0), 0.025, 6);
  batch.sphere('brass', 0.075, 0.36, 0.3, 0, 1, 1, 1, 12);
  const group = batch.build(mats);
  group.position.set(E.x, E.y, E.z);
  return group;
}

function buildTransmissionShaft(mats) {
  const L = LAYOUT;
  const b = new Batch();
  // local z maps to world +Y (TILT.shaft). Build the shaft along local z.
  b.cyl('brassDark', 0.07, 0.08, 8.8, 16, 0, 0, 0, HALF_PI, 0, 0);
  b.cyl('brass', 0.045, 0.045, 9.0, 12, 0, 0, 0, HALF_PI, 0, 0);
  // decorative collars and small crown wheels at each power take-off height
  const heights = [-4.05, 0.56, 4.12];
  for (const wy of heights) {
    const lz = wy - L.shaft.y;
    b.cyl('brassBright', 0.15, 0.15, 0.11, 18, 0, 0, lz, HALF_PI, 0, 0);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      b.box('brassBright', 0.08, 0.12, 0.12, Math.cos(a) * 0.22, Math.sin(a) * 0.22, lz, 0, 0, a);
    }
    b.torus('brassDark', 0.26, 0.022, 6, 36, 0, 0, lz);
  }
  for (let k = -3; k <= 4; k++) {
    b.torus('brass', 0.085, 0.02, 6, 24, 0, 0, k * 0.95);
  }
  b.cyl('brassBright', 0.12, 0.12, 0.1, 16, 0, 0, 4.36, HALF_PI, 0, 0);
  const group = b.build(mats);
  group.position.set(L.shaft.x, L.shaft.y, L.shaft.z);
  group.quaternion.set(TILT.shaft.x, TILT.shaft.y, TILT.shaft.z, TILT.shaft.w);
  return group;
}

function buildArmillary(mats) {
  const L = LAYOUT;
  const center = new THREE.Group();
  center.position.set(L.armillary.x, L.armillary.y, L.armillary.z);

  // --- static frame: base, horizon ring, meridian ring, dragon-ish supports ---
  const sb = new Batch();
  // pedestal base sits on the top floor
  const baseWorldY = FLOOR_T;
  const baseL = baseWorldY - L.armillary.y;
  sb.cyl('brassDark', 0.85, 0.98, 0.18, 32, 0, baseL + 0.09, 0);
  sb.cyl('brass', 0.62, 0.78, 0.14, 32, 0, baseL + 0.25, 0);
  sb.torus('brassBright', 0.86, 0.035, 8, 64, 0, 0, baseL + 0.19, HALF_PI, 0, 0);
  // central ornate pedestal column
  sb.cyl('brassDark', 0.22, 0.34, 0.9, 16, 0, baseL + 0.62, 0);
  for (let i = 0; i < 3; i++) {
    const a = i * TAU / 3 + 0.4;
    sb.torus('brass', 0.3, 0.025, 6, 32, 0, baseL + 0.38 + i * 0.2, 0, HALF_PI, 0, 0);
  }
  // horizon ring (lies horizontal, world XZ) and outer meridian ring (vertical XY)
  sb.torus('brassDark', 1.43, 0.05, 10, 84, 0, -0.1, 0, HALF_PI, 0, 0);
  sb.torus('brass', 1.43, 0.018, 6, 84, 0, -0.04, 0, HALF_PI, 0, 0);
  sb.torus('brassDark', 1.33, 0.036, 8, 84, 0, 0, 0, 0, 0, 0);
  sb.torus('brass', 1.33, 0.013, 6, 84, 0, 0.07, 0, 0, 0, 0);
  // tilted outer ecliptic-style support ring fixed to the frame
  sb.torus('brass', 1.26, 0.026, 8, 84, 0, 0, 0, 0.42, 0.0, 0.2);
  // curved dragon-like supports from base to horizon ring
  for (const a of [0.55, 2.2, 3.7, 5.35]) {
    const c = Math.cos(a), s = Math.sin(a);
    sb.tube('brassDark', [
      V(c * 0.55, baseL + 0.22, s * 0.55),
      V(c * 0.9, baseL + 0.62, s * 0.9),
      V(c * 1.22, baseL + 0.95, s * 1.22),
      V(c * 1.43, -0.12, s * 1.43),
    ], 0.055, 16, 7);
    sb.sphere('brassBright', 0.085, c * 1.43, -0.07, s * 1.43, 1, 1, 1, 12);
  }
  // degree ticks on horizon ring
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * TAU;
    const r = 1.47;
    sb.box('brassBright', i % 4 === 0 ? 0.16 : 0.08, 0.028, 0.04, Math.cos(a) * r, -0.045, Math.sin(a) * r, 0, -a, 0);
  }
  center.add(sb.build(mats));

  // --- rotating armillary body (Rapier-driven, local z is the polar axis) ---
  const b = new Batch();
  // main equatorial ring with 28 lunar-mansion studs
  b.torus('brassBright', 0.99, 0.058, 12, 96, 0, 0, 0);
  b.torus('brassDark', 0.99, 0.076, 8, 72, 0, 0, 0.0);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * TAU;
    b.sphere(i % 7 === 0 ? 'pearl' : 'brassBright', i % 7 === 0 ? 0.052 : 0.028, Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0.07, 1, 1, 1, 10);
    if (i % 7 === 0) b.cylBetween('woodLight', V(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0.07), V(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0.07), 0.018, 5);
  }
  // ecliptic ring, tilted 23.5 degrees relative to equator, also carried by the body
  const ecl = new THREE.TorusGeometry(1.05, 0.032, 8, 96);
  b.add('brass', ecl, M(0, 0, 0.07, 0.410, 0, 0));
  b.add('brass', new THREE.TorusGeometry(1.07, 0.013, 6, 96), M(0, 0, 0.11, 0.410, 0, 0));
  // fixed inner meridian/colure ring perpendicular to equator
  b.torus('brass', 0.86, 0.03, 8, 84, 0, 0, 0.02, HALF_PI, 0, 0);
  // four游 ring tilted
  b.add('brassDark', new THREE.TorusGeometry(0.8, 0.025, 8, 84), M(0, 0, 0.02, 0.7, 0.3, 0.15));
  // sighting tube (窥管) through the centre
  b.cyl('brassBright', 0.06, 0.06, 1.65, 16, 0, 0, 0.02, HALF_PI, 0, 0.38);
  b.cyl('brassDark', 0.075, 0.075, 0.09, 16, 0.82, 0.34, 0.05, 0, 0, 0.38 + HALF_PI);
  b.cyl('brassDark', 0.075, 0.075, 0.09, 16, -0.82, -0.34, 0.05, 0, 0, 0.38 + HALF_PI);
  // pearl star riding the ecliptic
  b.sphere('pearl', 0.085, 0.74, 0.72, 0.16, 1, 1, 1, 16);
  b.cylBetween('brassBright', V(0, 0, 0.12), V(0.74, 0.72, 0.16), 0.015, 5);
  // central hub
  b.cyl('brassBright', 0.11, 0.11, 0.3, 18, 0, 0, 0.0, HALF_PI, 0, 0);
  b.sphere('brassDark', 0.15, 0, 0, 0, 1, 1, 1, 18);
  const moving = b.build(mats);
  moving.quaternion.set(TILT.armillary.x, TILT.armillary.y, TILT.armillary.z, TILT.armillary.w);
  center.add(moving);

  // glow sprite at the pearl / centre
  return { group: center, moving };
}

function buildGlobe(mats, glowTex) {
  const L = LAYOUT;
  const center = new THREE.Group();
  center.position.set(L.globe.x, L.globe.y, L.globe.z);

  // --- static stand, horizon ring, tilted meridian cradle ---
  const sb = new Batch();
  const baseL = FLOOR_M - L.globe.y;
  sb.cyl('brassDark', 0.82, 0.96, 0.2, 32, 0, baseL + 0.1, 0);
  sb.cyl('brass', 0.56, 0.74, 0.16, 28, 0, baseL + 0.28, 0);
  sb.torus('brassBright', 0.82, 0.032, 8, 64, 0, 0, baseL + 0.21, HALF_PI, 0, 0);
  // four-legged bronze cradle (云龙柱 simplified as curved tubes)
  for (const a of [0.65, 2.2, 3.8, 5.3]) {
    const c = Math.cos(a), s = Math.sin(a);
    sb.tube('brassDark', [
      V(c * 0.48, baseL + 0.28, s * 0.48),
      V(c * 0.86, baseL + 0.6, s * 0.86),
      V(c * 1.08, baseL + 1.0, s * 1.08),
      V(c * 1.06, -0.14, s * 1.06),
    ], 0.055, 16, 7);
    sb.sphere('brassBright', 0.085, c * 1.06, -0.1, s * 1.06, 1, 1, 1, 12);
  }
  // horizon ring
  sb.torus('brassDark', 1.12, 0.052, 10, 84, 0, -0.16, 0, HALF_PI, 0, 0);
  sb.torus('brass', 1.12, 0.02, 6, 84, 0, -0.1, 0, HALF_PI, 0, 0);
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * TAU;
    sb.box('brassBright', i % 5 === 0 ? 0.15 : 0.07, 0.028, 0.04, Math.cos(a) * 1.16, -0.1, Math.sin(a) * 1.16, 0, -a, 0);
  }
  // outer meridian ring aligned with the polar axis (static)
  const mer = new THREE.TorusGeometry(1.07, 0.038, 8, 96);
  const merQ = new THREE.Quaternion(TILT.globe.x, TILT.globe.y, TILT.globe.z, TILT.globe.w);
  const merM = new THREE.Matrix4().compose(V(0, 0, 0), merQ, V(1, 1, 1));
  sb.add('brass', new THREE.TorusGeometry(1.07, 0.04, 8, 96), merM);
  // half-ring cradle behind globe: another tilted ring
  sb.add('brassDark', new THREE.TorusGeometry(1.13, 0.03, 8, 96), new THREE.Matrix4().compose(V(0, 0, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.35, 0.25, 0)), V(1, 1, 1)));
  center.add(sb.build(mats));

  // --- rotating star globe (poles along local z after geometry rotation) ---
  const b = new Batch();
  const sphereGeo = new THREE.SphereGeometry(L.globe.r, 56, 36);
  sphereGeo.rotateX(HALF_PI); // poles along local Z, texture rotated consistently
  b.add('globeStar', sphereGeo, M(0, 0, 0, 0, 0, 0));
  // brass equator in the sphere's own equatorial plane (local XY)
  b.torus('brassBright', L.globe.r + 0.012, 0.018, 8, 100, 0, 0, 0);
  b.torus('brass', 0.25, 0.02, 6, 40, 0, 0, L.globe.r + 0.022, 0, 0, 0);
  for (let i = 0; i < 4; i++) {
    const a = i * TAU / 4 + 0.4;
    b.sphere('brassBright', 0.05, Math.cos(a) * (L.globe.r + 0.02), Math.sin(a) * (L.globe.r + 0.02), 0, 1, 1, 1, 10);
  }
  // polar caps/axle
  b.cyl('brassBright', 0.055, 0.055, 2.3, 12, 0, 0, 0, HALF_PI, 0, 0);
  b.sphere('brassDark', 0.09, 0, 0, L.globe.r + 0.05, 1, 1, 1, 12);
  b.sphere('brassDark', 0.09, 0, 0, -L.globe.r - 0.05, 1, 1, 1, 12);
  const moving = b.build(mats);
  moving.quaternion.set(TILT.globe.x, TILT.globe.y, TILT.globe.z, TILT.globe.w);
  // soft glow shell
  const halo = new THREE.Mesh(new THREE.SphereGeometry(L.globe.r * 1.04, 32, 20), mats.globeRim);
  moving.add(halo);
  center.add(moving);
  return { group: center, moving };
}

function addMiniRoof(batch, { cx, cz, eaveY, outerW, outerD, innerW, innerD, rise, eaveLift, key = 'pagodaTile' }) {
  const segU = 8, segV = 2;
  const faces = [
    (u) => [u * outerW / 2, outerD / 2, u * innerW / 2, innerD / 2],
    (u) => [u * outerW / 2, -outerD / 2, u * innerW / 2, -innerD / 2],
    (u) => [outerW / 2, u * outerD / 2, innerW / 2, u * innerD / 2],
    (u) => [-outerW / 2, u * outerD / 2, -innerW / 2, u * innerD / 2],
  ];
  for (const f of faces) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= segV; j++) {
      const v = j / segV;
      for (let i = 0; i <= segU; i++) {
        const u = -1 + (2 * i) / segU;
        const [ox, oz, ix, iz] = f(u);
        const x = ox + (ix - ox) * v, z = oz + (iz - oz) * v;
        const y = eaveY + rise * Math.pow(v, 1.25) + eaveLift * Math.pow(Math.abs(u), 4) * Math.pow(1 - v, 1.4);
        pos.push(cx + x, y, cz + z);
        uv.push((u * 0.5 + 0.5) * 3.5, v * 1.4);
      }
    }
    for (let j = 0; j < segV; j++) for (let i = 0; i < segU; i++) {
      const a = j * (segU + 1) + i, b = a + 1, c = a + segU + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    batch.add(key, g);
  }
  // gold eave trim and four curled corners
  const hw = outerW / 2, hd = outerD / 2;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const u0 = -1 + (2 * i) / 6, u1 = -1 + (2 * (i + 1)) / 6;
      const ya = eaveY + eaveLift * Math.pow(Math.abs(u0), 4) + 0.01;
      const yb = eaveY + eaveLift * Math.pow(Math.abs(u1), 4) + 0.01;
      batch.cylBetween('pagodaGold', V(cx + u0 * hw, ya, cz + s * hd), V(cx + u1 * hw, yb, cz + s * hd), 0.022, 5);
      batch.cylBetween('pagodaGold', V(cx + s * hw, ya, cz + u0 * hd), V(cx + s * hw, yb, cz + u1 * hd), 0.022, 5);
    }
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const x0 = cx + sx * hw, z0 = cz + sz * hd;
    batch.tube('pagodaGold', [
      V(x0 - sx * 0.24, eaveY + eaveLift * 0.5, z0),
      V(x0, eaveY + eaveLift + 0.02, z0),
      V(x0 + sx * 0.11, eaveY + eaveLift + 0.17, z0 + sz * 0.06),
    ], 0.03, 8, 5);
  }
}

function buildPagodaStatic(mats) {
  const P = LAYOUT.pagoda;
  const b = new Batch();
  const hw = P.width / 2, hd = P.depth / 2;
  // stepped base
  b.box('pagodaWood', 1.72, 0.16, 1.3, P.x, P.baseY - 0.08, 0.02);
  b.box('pagodaGold', 1.6, 0.05, 1.22, P.x, P.baseY + 0.0, 0.02);
  for (let i = 0; i < 5; i++) {
    const y0 = P.baseY + i * P.tierH;
    const yc = y0 + P.tierH / 2;
    // back and side walls of the tier
    b.box('pagodaWood', P.width, P.tierH - 0.08, 0.07, P.x, yc, -hd + 0.04);
    b.box('pagodaWood', 0.07, P.tierH - 0.08, P.depth, P.x - hw + 0.04, yc, 0.0);
    b.box('pagodaWood', 0.07, P.tierH - 0.08, P.depth, P.x + hw - 0.04, yc, 0.0);
    // dark interior recess
    b.box('shade', 0.58, P.tierH - 0.12, 0.04, P.x, yc, 0.30);
    // facade left/right and lintel around door opening
    b.box('pagodaWood', hw - 0.31, P.tierH - 0.1, 0.08, P.x - (hw + 0.31) / 2, yc, P.frontZ - 0.02);
    b.box('pagodaWood', hw - 0.31, P.tierH - 0.1, 0.08, P.x + (hw + 0.31) / 2, yc, P.frontZ - 0.02);
    b.box('pagodaWood', 0.62, 0.13, 0.1, P.x, y0 + P.tierH - 0.09, P.frontZ - 0.02);
    // vermilion corner posts and golden door frame
    for (const sx of [-1, 1]) {
      b.box('pagodaWood', 0.075, P.tierH - 0.04, 0.1, P.x + sx * (hw - 0.02), yc, P.frontZ - 0.02);
      b.box('pagodaGold', 0.035, P.tierH - 0.2, 0.105, P.x + sx * 0.285, yc, P.frontZ + 0.005);
    }
    // gold arch / lintel detail
    b.box('pagodaGold', 0.66, 0.045, 0.11, P.x, y0 + P.tierH - 0.155, P.frontZ + 0.01);
    b.box('pagodaGold', 0.1, 0.07, 0.115, P.x, y0 + P.tierH - 0.105, P.frontZ + 0.015);
    // lattice side windows (small dark/gold panels)
    b.box('doorGold', 0.02, 0.3, 0.26, P.x - hw - 0.005, yc + 0.02, 0.06);
    b.box('doorGold', 0.02, 0.3, 0.26, P.x + hw + 0.005, yc + 0.02, 0.06);
    // floor band
    b.box('pagodaGold', P.width + 0.06, 0.04, P.depth + 0.06, P.x, y0 + 0.045, 0.0);
    // eave roof for every tier
    addMiniRoof(b, {
      cx: P.x, cz: 0.0, eaveY: y0 + P.tierH - 0.16,
      outerW: P.width + (i === 4 ? 0.62 : 0.5), outerD: P.depth + (i === 4 ? 0.56 : 0.46),
      innerW: P.width - 0.02, innerD: P.depth - 0.02, rise: i === 4 ? 0.3 : 0.17, eaveLift: 0.13,
    });
  }
  // top cap & finial
  const topY = P.baseY + 5 * P.tierH;
  b.cyl('pagodaGold', 0.1, 0.2, 0.18, 12, P.x, topY + 0.18, 0.0);
  b.cyl('pagodaGold', 0.02, 0.07, 0.42, 8, P.x, topY + 0.48, 0.0);
  b.sphere('pearl', 0.07, P.x, topY + 0.7, 0.0, 1, 1, 1, 12);
  const group = b.build(mats);
  return group;
}

function buildFollower(mats, tier) {
  const b = new Batch();
  // push rod runs behind the figure through the pagoda back
  b.cylBetween('brassDark', V(0, 0, -0.36), V(0, 0, 0.02), 0.024, 7);
  b.cyl('brass', 0.04, 0.04, 0.06, 10, 0, 0, -0.08, HALF_PI, 0, 0);
  // manikin local origin = tier centre; z positive toward the viewer
  const z = 0.12;
  const skin = 'skin';
  // layered robe
  const robeMat = ['robeRed', 'robeGold', 'robeBlue', 'robeJade', 'robeRed'][tier];
  b.cyl(robeMat, 0.06, 0.105, 0.26, 14, 0, -0.03, z);
  b.cyl(robeMat, 0.075, 0.06, 0.08, 14, 0, 0.13, z);
  // belt / sash
  b.torus('doorGold', 0.092, 0.014, 6, 24, 0, 0.03, z, HALF_PI, 0, 0);
  // shoulders and sleeves
  b.sphere(robeMat, 0.075, -0.085, 0.11, z, 1.15, 0.9, 0.9, 12);
  b.sphere(robeMat, 0.075, 0.085, 0.11, z, 1.15, 0.9, 0.9, 12);
  // head + neck
  b.cyl(skin, 0.035, 0.04, 0.04, 10, 0, 0.2, z);
  b.sphere(skin, 0.064, 0, 0.26, z, 0.95, 1.02, 0.95, 16);
  // black official cap (幞头) with two wings
  b.cyl('ink', 0.066, 0.07, 0.055, 14, 0, 0.305, z);
  b.sphere('ink', 0.06, 0, 0.335, z, 1, 0.55, 1, 12);
  b.box('ink', 0.2, 0.018, 0.022, 0, 0.3, z - 0.04);
  // eyes
  b.sphere('ink', 0.009, -0.024, 0.268, z + 0.055, 1, 1.2, 0.6, 6);
  b.sphere('ink', 0.009, 0.024, 0.268, z + 0.055, 1, 1.2, 0.6, 6);
  // arms & props
  let hasPlaque = false;
  if (tier === 3) {
    // hero: holding a large tablet "午时三刻"
    hasPlaque = true;
    b.cylBetween(robeMat, V(-0.085, 0.11, z), V(-0.11, 0.02, z + 0.12), 0.032, 8);
    b.cylBetween(robeMat, V(0.085, 0.11, z), V(0.11, 0.02, z + 0.12), 0.032, 8);
    b.sphere(skin, 0.03, -0.11, 0.015, z + 0.13, 1, 1, 1, 8);
    b.sphere(skin, 0.03, 0.11, 0.015, z + 0.13, 1, 1, 1, 8);
    b.box('doorGold', 0.47, 0.4, 0.02, 0, 0.085, z + 0.135);
    b.box('darkWood', 0.43, 0.36, 0.024, 0, 0.085, z + 0.14);
  } else if (tier === 2) {
    // holds plaque "报刻"
    hasPlaque = true;
    b.cylBetween(robeMat, V(-0.085, 0.11, z), V(-0.11, 0.02, z + 0.12), 0.032, 8);
    b.cylBetween(robeMat, V(0.085, 0.11, z), V(0.11, 0.02, z + 0.12), 0.032, 8);
    b.sphere(skin, 0.03, -0.11, 0.015, z + 0.13, 1, 1, 1, 8);
    b.sphere(skin, 0.03, 0.11, 0.015, z + 0.13, 1, 1, 1, 8);
    b.box('doorGold', 0.36, 0.315, 0.02, 0, 0.075, z + 0.132);
    b.box('darkWood', 0.33, 0.285, 0.024, 0, 0.075, z + 0.138);
  } else if (tier === 4) {
    // bell-ringer: holds a small bronze bell with a mallet
    b.cylBetween(robeMat, V(-0.085, 0.11, z), V(-0.1, -0.02, z + 0.1), 0.032, 8);
    b.cylBetween(robeMat, V(0.085, 0.11, z), V(0.13, 0.2, z + 0.08), 0.032, 8);
    b.sphere(skin, 0.03, 0.135, 0.215, z + 0.09, 1, 1, 1, 8);
    b.cylBetween('woodLight', V(0.135, 0.21, z + 0.09), V(0.21, 0.31, z + 0.13), 0.014, 6);
    b.sphere('brassBright', 0.035, 0.225, 0.325, z + 0.14, 1, 1, 1, 10);
    // small bell in front
    b.cyl('brassBright', 0.05, 0.09, 0.14, 16, 0, -0.07, z + 0.19);
    b.sphere('brassBright', 0.05, 0, 0.0, z + 0.19, 1, 0.6, 1, 12);
    b.cyl('ink', 0.022, 0.03, 0.03, 8, 0, -0.155, z + 0.19);
  } else if (tier === 1) {
    // gong beater with a mallet
    b.cylBetween(robeMat, V(-0.085, 0.11, z), V(-0.11, 0.01, z + 0.09), 0.032, 8);
    b.cylBetween(robeMat, V(0.085, 0.11, z), V(0.15, 0.22, z + 0.07), 0.032, 8);
    b.sphere(skin, 0.03, 0.155, 0.235, z + 0.08, 1, 1, 1, 8);
    b.cylBetween('woodLight', V(0.155, 0.23, z + 0.08), V(0.08, 0.34, z + 0.16), 0.014, 6);
    b.sphere('brassBright', 0.04, 0.07, 0.35, z + 0.17, 1, 1, 1, 10);
    b.cyl('brass', 0.11, 0.11, 0.026, 22, 0, 0.0, z + 0.185, HALF_PI, 0, 0);
    b.sphere('brassBright', 0.03, 0, 0, z + 0.205, 1, 1, 1, 10);
  } else {
    // drum beater
    b.cylBetween(robeMat, V(-0.085, 0.11, z), V(-0.13, 0.02, z + 0.09), 0.032, 8);
    b.cylBetween(robeMat, V(0.085, 0.11, z), V(0.15, 0.22, z + 0.07), 0.032, 8);
    b.sphere(skin, 0.03, 0.155, 0.235, z + 0.08, 1, 1, 1, 8);
    b.cylBetween('woodLight', V(0.155, 0.23, z + 0.08), V(0.07, 0.33, z + 0.16), 0.014, 6);
    b.sphere('robeRed', 0.04, 0.06, 0.34, z + 0.17, 1, 1, 1, 10);
    // small red drum in front
    b.cyl('robeRed', 0.105, 0.105, 0.08, 20, 0, -0.02, z + 0.18, HALF_PI, 0, 0);
    b.cyl('paper', 0.102, 0.102, 0.012, 20, 0, -0.02, z + 0.223, HALF_PI, 0, 0);
    b.cyl('doorGold', 0.108, 0.108, 0.02, 20, 0, -0.02, z + 0.18, HALF_PI, 0, 0);
  }
  const group = b.build(mats);
  group.userData.hasPlaque = hasPlaque;
  group.userData.tier = tier;
  group.userData.robeMat = robeMat;
  return group;
}

function buildPlaqueMesh(text, variant) {
  const tex = variant === 'hero'
    ? makePlaqueTexture(['午时', '三刻'], { width: 440, height: 360, bg: '#08182a', bg2: '#0f3a4e', fg: '#ffe9bb', border: '#e6b964', fontSize: 118, weight: 800 })
    : makePlaqueTexture(text, { width: 320, height: 280, bg: '#0c1c2b', fg: '#f2d59c', fontSize: 74 });
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: false, toneMapped: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(variant === 'hero' ? 0.43 : 0.32, variant === 'hero' ? 0.355 : 0.27), mat);
  return mesh;
}

function buildDoor(mats, side) {
  const P = LAYOUT.pagoda;
  const w = 0.245, h = 0.43;
  const b = new Batch();
  // leaf hangs from hinge at origin, extending toward door centre
  const cx = -side * w / 2;
  b.box('doorRed', w, h, 0.028, cx, 0, 0);
  // raised panels
  b.box('doorRed', w * 0.72, h * 0.34, 0.034, cx, h * 0.2, 0);
  b.box('doorRed', w * 0.72, h * 0.34, 0.034, cx, -h * 0.2, 0);
  // subtle gold nails, edge straps and a ring handle
  for (const yy of [h * 0.38, 0, -h * 0.38]) {
    for (const xx of [cx - w * 0.3, cx, cx + w * 0.3]) b.sphere('doorGold', 0.0105, xx, yy, 0.02, 1, 1, 0.6, 8);
  }
  b.box('doorGold', w + 0.005, 0.024, 0.034, cx, h * 0.44, 0.002);
  b.box('doorGold', w + 0.005, 0.024, 0.032, cx, -h * 0.44, 0.002);
  b.box('doorGold', 0.024, h * 0.82, 0.032, cx, 0, 0.002);
  b.box('doorGold', 0.018, h * 0.34, 0.034, cx - side * w * 0.3, -0.02, 0.03);
  return b.build(mats);
}

/* ------------------------------------------------------------------ */
/* Water particles (visual water only; never drives body transforms)   */
/* ------------------------------------------------------------------ */

class WaterFX {
  constructor(scene, glowTex) {
    this.count = 320;
    this.pos = new Float32Array(this.count * 3).fill(-999);
    this.vel = new Float32Array(this.count * 3);
    this.age = new Float32Array(this.count).fill(999);
    this.life = new Float32Array(this.count).fill(1);
    this.kind = new Uint8Array(this.count);
    this.cursor = 0;
    this.spawnAcc = 0;
    this.dummy = new THREE.Object3D();
    this.geometry = new THREE.IcosahedronGeometry(1, 1);
    this.material = new THREE.MeshBasicMaterial({
      color: 0x7fe8ff, transparent: true, opacity: 0.88, blending: THREE.AdditiveBlending,
      depthWrite: false, toneMapped: false, fog: false,
    });
    this.material.userData.key = 'waterfx';
    this.mesh = new THREE.InstancedMesh(this.geometry, this.material, this.count);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.visible = true;
    scene.add(this.mesh);
    this._hideAll();
  }
  _hideAll() {
    this.dummy.position.set(0, -999, 0);
    this.dummy.scale.setScalar(0.00001);
    this.dummy.updateMatrix();
    for (let i = 0; i < this.count; i++) this.mesh.setMatrixAt(i, this.dummy.matrix);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  _emit(x, y, z, vx, vy, vz, life, kind = 0) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.count;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.age[i] = 0; this.life[i] = life; this.kind[i] = kind;
  }
  reset() { this.age.fill(999); this.pos.fill(-999); this.vel.fill(0); this.cursor = 0; this.spawnAcc = 0; this._hideAll(); }
  stream(dt, rate = 150) {
    this.spawnAcc += dt * rate;
    while (this.spawnAcc > 1) {
      this.spawnAcc -= 1;
      this._emit(
        -1.36 + (Math.random() - 0.5) * 0.055, -2.47 + Math.random() * 0.025, 0.58 + (Math.random() - 0.5) * 0.06,
        0.16 + (Math.random() - 0.5) * 0.2, -0.35 - Math.random() * 0.3, 0.015 + (Math.random() - 0.5) * 0.06,
        0.56 + Math.random() * 0.14, 0,
      );
    }
  }
  burst(x, y, z, n = 12, power = 1) {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * TAU;
      const sp = (0.35 + Math.random() * 0.95) * power;
      this._emit(x + (Math.random() - 0.5) * 0.24, y + (Math.random() - 0.5) * 0.18, z + (Math.random() - 0.5) * 0.26,
        Math.cos(a) * sp * 0.55, 0.25 + Math.random() * 0.75, Math.sin(a) * sp * 0.55 + 0.3,
        0.5 + Math.random() * 0.35, 1);
    }
  }
  update(dt) {
    const d = this.dummy;
    for (let i = 0; i < this.count; i++) {
      if (this.age[i] >= this.life[i] || this.pos[i * 3 + 1] < -5.35) {
        d.position.set(0, -999, 0); d.scale.setScalar(0.00001); d.updateMatrix();
        this.mesh.setMatrixAt(i, d.matrix);
        continue;
      }
      this.age[i] += dt;
      const k = this.kind[i];
      this.vel[i * 3 + 1] -= (k === 0 ? 7.2 : 8.4) * dt;
      this.vel[i * 3] *= 1 - 0.4 * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      const t = this.age[i] / this.life[i];
      const fade = Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.5) * (1 - t * t);
      const rad = (k === 0 ? 0.037 : 0.05) * (0.55 + 0.7 * fade) * (k === 0 ? 0.9 + 0.3 * Math.sin(i * 2.7) : 1);
      d.position.set(this.pos[i * 3], this.pos[i * 3 + 1], this.pos[i * 3 + 2]);
      d.scale.set(rad, rad * (k === 0 ? 1.7 : 1.0), rad);
      d.rotation.set(i * 0.7, i * 1.1, 0);
      d.updateMatrix();
      this.mesh.setMatrixAt(i, d.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ------------------------------------------------------------------ */
/* Assemble world                                                      */
/* ------------------------------------------------------------------ */

export function createWorld(scene, renderer) {
  const FLAGS = new URLSearchParams(location.search);
  const t0 = performance.now();
  const info = createMaterials();
  const { mats, glowTex, cloudTex } = info;
  scene.fog = new THREE.FogExp2(0x07111b, 0.0065);
  renderer.localClippingEnabled = true;

  const root = new THREE.Group();
  scene.add(root);
  const env = buildEnvironment(root, mats, glowTex, cloudTex);
  const lights = buildLights(root);

  // Cutaway plane: keep everything with z <= constant. It sweeps in from the front during the intro.
  const cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 12);
  for (const m of info.shellMaterials) {
    m.clippingPlanes = FLAGS.has('noclip') ? [] : [cutPlane];
    m.clipShadows = !FLAGS.has('noclip');
  }

  const shell = buildTowerShell(mats);
  // golden star-chart mural on the middle-hall rear wall, behind the celestial globe
  {
    const muralB = new Batch();
    const muralGeo = new THREE.CircleGeometry(1.82, 72);
    muralB.add('shellMural', muralGeo, M(0.38, 0.56, -2.4));
    muralB.torus('roofRidge', 1.86, 0.045, 8, 96, 0.38, 0.56, -2.38);
    muralB.torus('roofRidge', 1.66, 0.018, 6, 96, 0.38, 0.56, -2.39);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * TAU;
      const long = i % 6 === 0;
      muralB.box('roofRidge', long ? 0.24 : 0.12, 0.025, 0.02, 0.38 + Math.cos(a) * 1.77, 0.56 + Math.sin(a) * 1.77, -2.375, 0, 0, a);
    }
    root.add(muralB.build(mats, { castShadow: false, receiveShadow: false }));
  }
  root.add(shell);

  // facade name plaque (follows cutaway)
  const facadePlaqueTex = makePlaqueTexture('水运仪象台', { width: 640, height: 200, bg: '#081625', bg2: '#0f2a3c', fg: '#f6dfad', border: '#d2a552', fontSize: 104, weight: 700 });
  const facadePlaqueMat = new THREE.MeshStandardMaterial({
    map: facadePlaqueTex, roughness: 0.5, metalness: 0.25, emissive: 0x6b522c, emissiveIntensity: 0.34,
    emissiveMap: facadePlaqueTex,
  });
  facadePlaqueMat.clippingPlanes = [cutPlane];
  facadePlaqueMat.clipShadows = true;
  const facadePlaque = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 0.54), facadePlaqueMat);
  facadePlaque.position.set(0, -2.9, 2.64);
  root.add(facadePlaque);
  // thin gold frame around the plaque (flat backing plate peeking out as a border)
  const frameMesh = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.68, 0.03), mats.shellGold);
  frameMesh.position.set(0, -2.9, 2.615);
  root.add(frameMesh);

  // interior warm lanterns & glows
  const glowSprites = [];
  const addGlow = (parent, x, y, z, color, scale, opacity = 0.7) => {
    const gm = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }); gm.userData.key = 'sprite';
    const sp = new THREE.Sprite(gm);
    sp.position.set(x, y, z); sp.scale.setScalar(scale); parent.add(sp); glowSprites.push({ sp, base: opacity });
    return sp;
  };
  // hanging lantern bodies (non-mechanical decor)
  const lanterns = [];
  const deco = new Batch();
  for (const [x, y, z] of [[2.62, -2.25, 0.3], [-2.66, 2.0, 0.22], [2.64, 2.0, 0.25], [-2.2, 5.65, 0.1], [2.2, 5.65, 0.1]]) {
    deco.cyl('brassDark', 0.012, 0.012, 0.42, 6, x, y + 0.36, z);
    deco.cyl('brass', 0.09, 0.13, 0.07, 12, x, y + 0.14, z);
    deco.sphere('lantern', 0.11, x, y, z, 0.84, 1.14, 0.84, 14);
    deco.cyl('brass', 0.11, 0.08, 0.055, 12, x, y - 0.15, z);
    deco.cyl('robeRed', 0.022, 0.035, 0.18, 6, x, y - 0.26, z);
    lanterns.push({ x, y, z });
  }
  root.add(deco.build(mats, { castShadow: false, receiveShadow: false }));
  for (const l of lanterns) addGlow(root, l.x, l.y, l.z + 0.08, '#ff9a4a', 0.9, 0.42);

  // ---- water source: celadon reservoir, constant-level jar and feed pipe ----
  const waterSource = buildWaterSource(mats);
  root.add(waterSource);

  // ---- mechanisms ----
  const wheelVis = buildPowerWheel(mats);
  const gearVis = buildGearCluster(mats);
  const latchVis = buildLatch(mats);
  const shaftVis = buildTransmissionShaft(mats);
  const armillary = buildArmillary(mats);
  const globe = buildGlobe(mats, glowTex);
  const pagodaStatic = buildPagodaStatic(mats);
  for (const g of [wheelVis, gearVis.gearA, gearVis.central, latchVis, shaftVis, armillary.group, globe.group, pagodaStatic]) root.add(g);

  // static support brackets for escapement pivot and gear axles
  const support = new Batch();
  const P = LAYOUT.pagoda;
  support.box('darkWood', 0.22, 0.16, 0.7, LAYOUT.wheel.x, -2.13, 0.32);
  support.box('brassDark', 0.3, 0.08, 0.42, LAYOUT.wheel.x, -2.165, 0.44);
  support.cyl('darkWood', 0.09, 0.11, 0.3, 10, LAYOUT.wheel.x, -1.99, 0.1);
  support.box('darkWood', 6.0, 0.09, 0.12, 0, -1.84, -0.25); // ceiling beam carrying the latch / axles
  support.box('brassDark', 0.16, 0.14, 0.55, LAYOUT.gearA.x, -4.05, 0.35);
  support.cyl('brassDark', 0.11, 0.11, 0.6, 12, LAYOUT.gearA.x, -4.05, 0.38, HALF_PI, 0, 0);
  support.box('brassDark', 0.2, 0.14, 0.55, LAYOUT.central.x, -4.05, 0.3);
  support.cyl('brassDark', 0.12, 0.12, 0.5, 12, LAYOUT.central.x, -4.05, 0.25, HALF_PI, 0, 0);
  // support rails for pagoda camshaft
  support.box('darkWood', 0.16, 3.7, 0.16, P.x, -4.03, -0.72);
  support.box('brassDark', 0.2, 0.08, 0.2, P.x, -5.7, -0.58);
  support.box('brassDark', 0.2, 0.08, 0.2, P.x, -2.36, -0.58);
  // vertical shaft mounting brackets at floor levels
  for (const yy of [-3.2, -1.1, 2.75]) {
    support.box('brassDark', 0.28, 0.06, 0.28, LAYOUT.shaft.x, yy, LAYOUT.shaft.z);
  }
  root.add(support.build(mats, { castShadow: true, receiveShadow: true }));

  // camshaft visual body (local z maps to world +Y)
  const camB = new Batch();
  camB.cyl('steel', 0.05, 0.05, 3.5, 12, 0, 0, 0, HALF_PI, 0, 0);
  for (let i = 0; i < 5; i++) {
    const ty = P.baseY + (i + 0.5) * P.tierH;
    const lz = ty - (-4.02);
    camB.cyl('brassDark', 0.11, 0.11, 0.055, 18, 0, 0, lz, HALF_PI, 0, 0);
    const ph = i * (TAU / 5) + 0.5;
    camB.sphere('brassBright', 0.085, Math.cos(ph) * 0.15, Math.sin(ph) * 0.15, lz, 1, 1, 0.72, 12);
    camB.box('brassBright', 0.08, 0.24, 0.06, Math.cos(ph) * 0.09, Math.sin(ph) * 0.09, lz, 0, 0, ph - HALF_PI);
  }
  camB.cyl('brass', 0.16, 0.16, 0.08, 18, 0, 0, -1.82, HALF_PI, 0, 0);
  for (let i = 0; i < 18; i++) { const a = i * TAU / 18; camB.box('brass', 0.06, 0.1, 0.09, Math.cos(a) * 0.21, Math.sin(a) * 0.21, -1.82, 0, 0, a); }
  const camVis = camB.build(mats);
  camVis.position.set(P.x, -4.02, -0.58);
  camVis.quaternion.set(TILT.camshaft.x, TILT.camshaft.y, TILT.camshaft.z, TILT.camshaft.w);
  root.add(camVis);

  // pagoda vertical name board
  const pSignTex = makePlaqueTexture('五层木阁', { vertical: true, width: 112, height: 512, bg: '#3a160f', bg2: '#240c08', fg: '#f5d794', border: '#d8a853', fontSize: 90 });
  const pSignMat = new THREE.MeshStandardMaterial({ map: pSignTex, roughness: 0.55, metalness: 0.2, emissive: 0x3a230f, emissiveIntensity: 0.35, emissiveMap: pSignTex });
  const pSign = new THREE.Mesh(new THREE.PlaneGeometry(0.165, 0.78), pSignMat);
  pSign.position.set(P.x - 0.53, -3.95, P.frontZ + 0.07);
  root.add(pSign);
  addGlow(root, P.x - 0.53, -3.95, P.frontZ + 0.12, '#ffb060', 0.36, 0.22);

  // five manikins + ten doors
  const followerGroups = [];
  const tierGlows = [];
  const plaqueTexts = ['击鼓', '鸣锣', '报刻', 'hero', '敲钟'];
  for (let i = 0; i < 5; i++) {
    const fg = buildFollower(mats, i);
    if (i === 2) {
      const pm = buildPlaqueMesh('报刻', 'normal');
      pm.position.set(0, 0.075, 0.12 + 0.172);
      fg.add(pm);
    } else if (i === 3) {
      const pm = buildPlaqueMesh('hero', 'hero');
      pm.position.set(0, 0.085, 0.12 + 0.172);
      fg.add(pm);
    }
    root.add(fg);
    followerGroups.push(fg);
    const ty = P.baseY + (i + 0.5) * P.tierH;
    tierGlows.push(addGlow(root, P.x, ty + 0.02, P.frontZ - 0.06, '#ff9f52', 0.62, 0.2));
  }
  const doorGroups = [];
  for (let i = 0; i < 5; i++) {
    for (const side of [-1, 1]) {
      const dg = buildDoor(mats, side);
      root.add(dg);
      doorGroups.push({ tier: i, side, group: dg });
    }
  }

  // glow sprites for the instruments
  const armGlow = addGlow(armillary.moving, 0.74, 0.72, 0.16, '#ffe7b0', 0.7, 0.85);
  const armCoreGlow = addGlow(armillary.group, 0, 0, 0.2, '#9ad9ff', 2.4, 0.22);
  const globeGlow = addGlow(globe.group, 0.3, 0.25, 1.2, '#7ec9ff', 3.2, 0.15);
  const gearGlow = addGlow(root, LAYOUT.central.x, LAYOUT.central.y + 0.15, 1.15, '#ffbe6a', 1.8, 0.14);
  const spoutGlow = addGlow(root, -1.36, -2.3, 0.64, '#74dfff', 0.72, 0.5);
  const wheelCoreGlow = addGlow(root, LAYOUT.wheel.x, LAYOUT.wheel.y, 0.5, '#ffad63', 2.6, 0.12);

  // water particles
  const water = new WaterFX(scene, glowTex);

  // subtle blueprint/callout anchor coordinates
  const anchors = {
    spout: V(-1.36, -2.36, 0.7),
    tank: V(-4.96, -3.3, 0.66),
    wheel: V(-2.42, -4.3, 0.42),
    teeth: V(-1.38, -2.82, 0.42),
    escort: V(-2.12, -2.24, 0.5),
    gearDrive: V(-1.95, -4.03, 0.98),
    gearMid: V(-1.07, -4.07, 1.1),
    gearMain: V(0.38, -4.0, 1.18),
    gearGroup: V(-0.6, -3.3, 1.0),
    shaft: V(0.38, -1.25, -0.38),
    globe: V(0.38, 0.56, 1.14),
    armillary: V(0.38, 4.12, 1.08),
    pagoda: V(2.18, -3.38, 0.95),
    pagodaHero: V(2.18, -3.42, 0.88),
    pagodaBase: V(2.18, -5.38, 0.86),
    pagodaTop: V(2.18, -2.25, 0.82),
  };

  const tmpV = new THREE.Vector3();
  const bodyNames = ['wheel', 'gearA', 'central', 'shaft', 'camshaft', 'latch'];

  function syncGroupToBody(group, body) {
    const t = body.translation();
    const q = body.rotation();
    group.position.set(t.x, t.y, t.z);
    group.quaternion.set(q.x, q.y, q.z, q.w);
  }

  let lastActiveBucket = -1;
  let lastStep = -1;
  let cutValue = 12;
  let simTime = 0;

  function resetVisuals() {
    water.reset();
    lastActiveBucket = -1;
    lastStep = -1;
    armGlow.material.opacity = 0.85;
  }

  function setCut(z) {
    cutValue = z;
    cutPlane.constant = z;
    // exterior-only facade plaque & frame: clip when cutaway is active
    const hidden = z < 2.0;
    facadePlaque.visible = !hidden;
    frameMesh.visible = !hidden;
  }

  function update(snap, dt, t, events) {
    simTime += dt;
    // sync all rigid-body-driven groups (no transform is ever authored in JS)
    syncGroupToBody(wheelVis, snap.bodies.wheel);
    syncGroupToBody(gearVis.gearA, snap.bodies.gearA);
    syncGroupToBody(gearVis.central, snap.bodies.central);
    syncGroupToBody(latchVis, snap.bodies.latch);
    syncGroupToBody(shaftVis, snap.bodies.shaft);
    syncGroupToBody(camVis, snap.bodies.camshaft);
    armillary.moving.quaternion.copy(snap.bodies.armillary.rotation());
    globe.moving.quaternion.copy(snap.bodies.globe.rotation());
    for (let i = 0; i < 5; i++) {
      const fb = snap.followers[i]?.body;
      if (fb) {
        const tr = fb.translation();
        followerGroups[i].position.set(tr.x, tr.y, tr.z);
      } else {
        const f = snap.followers[i];
        followerGroups[i].position.set(P.x, f.y, f.z0 + f.travel);
      }
      // warm doorway glow responds to how far the manikin has stepped out
      const f = snap.followers[i];
      const g = tierGlows[i];
      const op = 0.16 + Math.min(1, Math.max(0, f.travel / 0.4)) * 0.62;
      g.material.opacity = op;
      g.scale.setScalar(0.56 + Math.min(1, f.travel / 0.5) * 0.42);
    }
    if (snap.doors) {
      for (let i = 0; i < doorGroups.length; i++) {
        const db = snap.doors[i]?.body;
        if (db) syncGroupToBody(doorGroups[i].group, db);
      }
    }

    // water fill box in the single scoop currently under the spout
    const boxes = wheelVis.userData.waterBoxes;
    const active = snap.activeBucket;
    for (let i = 0; i < 36; i++) {
      const on = i === active && snap.fill > 0.025 && snap.escState !== 'catch';
      boxes[i].visible = on;
      if (on) {
        boxes[i].scale.y = 0.35 + 0.65 * snap.fill;
        boxes[i].material.opacity = 0.55 + 0.35 * snap.fill;
      }
    }
    if (lastActiveBucket !== active && lastActiveBucket >= 0) {
      // a full scoop just left the spout: splash some droplets from the bucket mouth
      const th = LAYOUT.wheel.bucketPhase;
      water.burst(LAYOUT.wheel.x + LAYOUT.wheel.r * Math.cos(th) - 0.08, LAYOUT.wheel.y + LAYOUT.wheel.r * Math.sin(th) - 0.06, 0.42, 12, 1);
    }
    lastActiveBucket = active;
    // a brisk main stream from the celadon spout
    water.stream(dt, 105);
    water.update(dt);

    // animated env / glow pulses (decorative only)
    env.poolMat.uniforms.uTime.value = t;
    for (let i = 0; i < env.mists.length; i++) {
      const m = env.mists[i];
      m.position.x += Math.sin(t * 0.08 + i * 1.7) * dt * 0.12;
    }
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.1);
    spoutGlow.material.opacity = 0.46 + 0.12 * pulse;
    armGlow.material.opacity = 0.72 + 0.18 * pulse;
    armCoreGlow.material.opacity = 0.2 + 0.05 * pulse;
    globeGlow.material.opacity = 0.13 + 0.04 * Math.sin(t * 1.3 + 1.0);
    gearGlow.material.opacity = 0.11 + 0.05 * pulse;
    wheelCoreGlow.material.opacity = 0.1 + 0.04 * pulse;
  }

  const only = FLAGS.get('only');
  if (only) {
    const allow = new Set(only.split(','));
    root.traverse((o) => {
      if (o.isMesh || o.isPoints || o.isSprite) {
        const k = o.material && o.material.userData && o.material.userData.key;
        if (!k || !allow.has(k)) o.visible = false;
      }
    });
  }
  return {
    info, env, lights, root, shell, wheelVis, gearVis, latchVis, shaftVis, armillary, globe, pagodaStatic,
    followerGroups, doorGroups, cameraAnchors: anchors, armGlow, armCoreGlow, glowSprites,
    cutPlane, setCut, update, resetVisuals, water,
  };
}
