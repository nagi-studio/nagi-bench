/**
 * buildTower.js — procedural Song-dynasty tower, five-tier reporting
 * pavilion, roofs, terrace and the surrounding night-time world.
 * Built from primitives and merged into a handful of draw calls.
 */
import * as THREE from 'three';
import { GeoBatch, composeMatrix, buildHipRoof, buildSkirtRoof, eaveEdgePoints, tubeGeometry, ridgeCurve, makeLantern } from './geometry.js';

export const ARCH = {
  baseTop: 0.85,
  hall: { x: 6.0, z: 2.9, yTop: 6.12 },
  mid: { floorTop: 6.32, x: 4.2, z: 2.28, yTop: 9.30 },
  top: { floorTop: 9.50, x: 3.42, z: 1.88, yTop: 13.12 },
  ridgeY: 15.95,
  eaveY: 12.95,
};

export function buildTower(mats) {
  const group = new THREE.Group();
  const b = new GeoBatch();
  const M = {
    stone: { material: mats.stone }, stoneDark: { material: mats.stoneDark }, stoneWarm: { material: mats.stoneWarm },
    woodDark: { material: mats.woodDark }, woodRed: { material: mats.woodRed }, woodWarm: { material: mats.woodWarm },
    woodLight: { material: mats.woodLight }, redLacquer: { material: mats.redLacquer }, gold: { material: mats.gold },
    bronze: { material: mats.bronze }, bronzeGreen: { material: mats.bronzeGreen }, iron: { material: mats.iron },
    black: { material: mats.black, castShadow: false }, paper: { material: mats.paper, castShadow: false },
    redGate: { material: mats.redGate }, jade: { material: mats.jade },
  };
  const b2 = new THREE.Group();
  const deco = new Geos(mats, group);

  /* ------------------------------ terrace ------------------------------ */
  // stepped stone plinth
  b.box('stoneDark', 13.8, 0.35, 7.8, 0, 0.175, 0);
  b.box('stone', 13.3, 0.38, 7.3, 0, 0.54, 0);
  b.box('stoneWarm', 13.7, 0.14, 7.7, 0, 0.79, 0);
  // stone balustrade posts around terrace
  for (const x of [-6.5, -4.4, -2.2, 2.2, 4.4, 6.5]) {
    onBasePost(b, x, 3.62);
  }
  for (const sx of [-1, 1]) {
    for (const z of [-2.4, -0.8, 0.8, 2.4]) onBasePost(b, sx * 6.55, z);
    b.box('stone', 0.34, 0.10, 6.6, sx * 6.55, 1.38, 0.0);
    // front rail pieces either side of the stairs
    b.box('stone', 1.9, 0.11, 0.28, sx * 5.45, 1.38, 3.62);
    b.box('stone', 0.26, 0.62, 0.26, sx * 4.55, 1.14, 3.62);
    b.box('stone', 0.26, 0.62, 0.26, sx * 6.4, 1.14, 3.62);
  }
  // front steps (down to the plaza)
  for (let i = 0; i < 5; i++) {
    b.box(i % 2 ? 'stoneWarm' : 'stone', 4.7 + i * 0.22, 0.17, 0.5, 0, 0.775 - i * 0.16, 3.92 + i * 0.42);
  }
  // side cheek walls of the stair
  for (const sx of [-1, 1]) {
    b.box('stoneDark', 0.32, 0.82, 2.25, sx * 2.52, 0.42, 4.72, -0.29, 0, 0);
  }

  /* ------------------------------ lower hall ------------------------------ */
  const H = ARCH.hall, yF = 0.88;
  // floor
  b.box('woodWarm', 11.85, 0.10, 5.75, 0, yF, -0.02);
  b.box('stoneDark', 12.0, 0.1, 5.9, 0, 0.82, -0.02);
  // columns
  const hallCols = [[-5.65, 2.56], [5.65, 2.56], [-5.65, -2.6], [5.65, -2.6]];
  for (const [x, z] of hallCols) addColumn(b, x, z, yF, H.yTop - yF, mats);
  // back pilasters & wall
  for (const x of [-3.8, -1.9, 0, 1.9, 3.8]) {
    b.box('woodRed', 0.22, H.yTop - yF - 0.1, 0.26, x, (yF + H.yTop) / 2, -2.78);
    b.box('gold', 0.3, 0.09, 0.3, x, H.yTop - 0.45, -2.76);
    b.box('stoneDark', 0.42, 0.22, 0.42, x, yF + 0.11, -2.78);
  }
  b.box('woodDark', 11.3, H.yTop - yF - 0.05, 0.16, 0, (yF + H.yTop) / 2, -2.88);
  // wainscot rails
  for (const yy of [1.15, 3.25, 4.52, 5.86]) b.box('woodRed', 11.15, 0.15, 0.12, 0, yy, -2.77);
  // warm paper windows high on the back wall
  for (const x of [-4.65, -2.85, -0.5, 1.15]) {
    b.box('paper', 1.15, 0.78, 0.05, x, 5.18, -2.775);
    b.box('woodRed', 1.3, 0.07, 0.12, x, 5.60, -2.75);
    b.box('woodRed', 1.3, 0.07, 0.12, x, 4.76, -2.75);
    b.box('woodRed', 0.07, 0.86, 0.12, x - 0.63, 5.18, -2.75);
    b.box('woodRed', 0.07, 0.86, 0.12, x + 0.63, 5.18, -2.75);
  }
  // top beams around open cutaway
  for (const z of [2.56, -2.6]) b.box('woodRed', 11.6, 0.34, 0.26, 0, H.yTop - 0.12, z);
  for (const x of [-5.65, 5.65]) b.box('woodRed', 0.26, 0.34, 5.4, x, H.yTop - 0.12, 0);
  // ceiling = floor of the middle tier
  b.box('woodDark', 11.9, 0.20, 5.75, 0, H.yTop + 0.05, 0);
  for (const z of [-2.1, -1.1, -0.1, 0.95, 1.95]) b.box('woodRed', 11.6, 0.16, 0.2, 0, H.yTop - 0.12, z);
  // interior side bracket clusters
  for (const [x, z] of hallCols) bracketSet(b, x, H.yTop - 0.55, z, 1.0, x < 0 ? -1 : 1, z > 0 ? 1 : -1);
  // framing beam above the open front (with a bit of clearance for the cutaway)
  b.box('woodRed', 11.4, 0.22, 0.28, 0, 6.0, 2.56);
  for (const x of [-5.65, 5.65]) bracketSet(b, x, H.yTop - 0.55, 2.56, 1.05, x < 0 ? 1 : -1, 1);

  // glowing lattice windows on hall sides? (none, keep cutaway clean)
  // hanging lanterns (meshes for warm lights)
  const lanternPositions = [[-5.1, 5.28, 2.12], [5.22, 5.28, 2.14], [-3.7, 5.08, 1.7]];
  const lanterns = [];
  lanternPositions.forEach(([x, y, z], i) => {
    const lan = makeLantern(i === 2 ? 0.15 : 0.2, i === 2 ? 0.28 : 0.36);
    lan.position.set(x, y, z);
    group.add(lan); lanterns.push(lan);
    b.box('iron', 0.02, 0.72, 0.02, x, y + 0.66, z);
  });

  /* ------------------------------ plaque ------------------------------ */
  const plaqueMat = new THREE.MeshStandardMaterial({ map: mats.__plaque, emissiveMap: mats.__plaque, emissive: 0xffb45c, emissiveIntensity: 0.5, roughness: 0.6, metalness: 0.1 });
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(2.25, 0.56), plaqueMat);
  plaque.position.set(0, 5.86, 2.70);
  group.add(plaque);
  b.box('black', 2.42, 0.7, 0.08, 0, 5.86, 2.65);
  b.box('gold', 2.5, 0.05, 0.12, 0, 6.19, 2.68);
  b.box('gold', 2.5, 0.05, 0.12, 0, 5.53, 2.68);

  /* ------------------------------ middle tier ------------------------------ */
  const MID = ARCH.mid;
  // slab
  b.box('stoneDark', 9.1, 0.24, 5.05, 0, 6.18, 0);
  b.box('woodWarm', 8.75, 0.08, 4.65, 0, MID.floorTop - 0.02, 0.0);
  // carved front fascia
  b.box('woodRed', 9.15, 0.34, 0.2, 0, 6.23, 2.46);
  b.box('gold', 9.2, 0.055, 0.24, 0, 6.40, 2.47);
  b.box('gold', 9.2, 0.045, 0.24, 0, 6.08, 2.47);
  // pattern insets on fascia
  for (let i = -5; i <= 5; i++) b.box('gold', 0.28, 0.16, 0.03, i * 0.74, 6.23, 2.58);
  // columns
  const midCols = [[-4.05, 2.15], [4.05, 2.15], [-4.05, -2.18], [4.05, -2.18], [-2.15, 2.15], [2.32, 2.15], [-2.15, -2.18], [2.32, -2.18]];
  for (const [x, z] of midCols) addColumn(b, x, z, MID.floorTop, MID.yTop - MID.floorTop, mats, x === -4.05 || x === 4.05 ? 0.95 : 0.8);
  // back wall with lattice panels
  b.box('woodDark', 7.95, MID.yTop - MID.floorTop - 0.1, 0.15, 0, (MID.floorTop + MID.yTop) / 2, -2.2);
  for (const yy of [6.7, 8.85, 9.1]) b.box('woodRed', 8.0, 0.14, 0.2, 0, yy, -2.12);
  for (const x of [-2.95, 2.95]) {
    b.box('paper', 1.35, 1.25, 0.05, x, 7.9, -2.105);
    b.box('woodRed', 1.52, 0.08, 0.12, x, 8.56, -2.07);
    b.box('woodRed', 1.52, 0.08, 0.12, x, 7.24, -2.07);
    b.box('woodRed', 0.08, 1.4, 0.12, x - 0.74, 7.9, -2.07);
    b.box('woodRed', 0.08, 1.4, 0.12, x + 0.74, 7.9, -2.07);
  }
  // front railing wings
  for (const seg of [[-4.15, -2.55], [2.72, 4.15]]) {
    const cx = (seg[0] + seg[1]) / 2, w = seg[1] - seg[0];
    b.box('woodRed', w, 0.09, 0.13, cx, 6.88, 2.37);
    b.box('woodRed', w, 0.06, 0.10, cx, 6.50, 2.37);
    for (let k = 0; k <= 5; k++) b.box('woodDark', 0.065, 0.5, 0.065, seg[0] + (w * k) / 5, 6.63, 2.37);
    for (const px of [seg[0], seg[1]]) {
      b.box('woodRed', 0.11, 0.66, 0.11, px, 6.65, 2.37);
      b.sphere('gold', 0.075, px, 7.02, 2.37, 10, 8);
    }
  }
  // ceiling slab above globe
  b.box('woodDark', 8.55, 0.18, 4.7, 0, MID.yTop - 0.06, 0);
  for (const z of [2.15, -2.15]) b.box('woodRed', 8.9, 0.3, 0.24, 0, MID.yTop - 0.12, z);
  for (const x of [-4.05, 4.05]) b.box('woodRed', 0.24, 0.3, 4.7, x, MID.yTop - 0.12, 0);
  for (const [x, z] of midCols) if (Math.abs(x) > 3.5) bracketSet(b, x, MID.yTop - 0.5, z, 0.95, x < 0 ? -1 : 1, z > 0 ? 1 : -1);

  /* ------------------------------ top tier ------------------------------ */
  const TOP = ARCH.top;
  b.box('stoneDark', 7.9, 0.20, 4.25, 0, 9.32, 0);
  b.box('woodWarm', 7.7, 0.08, 4.05, 0, TOP.floorTop - 0.02, 0);
  b.box('woodRed', 7.9, 0.28, 0.20, 0, 9.42, 2.08);
  b.box('gold', 7.95, 0.05, 0.24, 0, 9.57, 2.09);
  const topCols = [[-3.30, 1.82], [3.30, 1.82], [-3.30, -1.82], [3.30, -1.82], [-1.55, 1.82], [1.58, 1.82], [-1.55, -1.82], [1.58, -1.82]];
  for (const [x, z] of topCols) addColumn(b, x, z, TOP.floorTop, TOP.yTop - TOP.floorTop - 0.1, mats, Math.abs(x) > 3 ? 0.92 : 0.78);
  // back wall of top pavilion (short) with lattice
  b.box('woodDark', 6.4, 2.1, 0.14, 0, 10.6, -1.88);
  b.box('paper', 2.2, 1.1, 0.05, 0, 10.65, -1.79);
  for (const yy of [10.03, 11.26]) b.box('woodRed', 2.42, 0.08, 0.12, 0, yy, -1.75);
  for (const xx of [-1.13, 0, 1.13]) b.box('woodRed', 0.075, 1.2, 0.12, xx, 10.65, -1.75);
  // low railing with open centre at the front
  for (const seg of [[-3.35, -2.05], [2.15, 3.35]]) {
    const cx = (seg[0] + seg[1]) / 2, w = seg[1] - seg[0];
    b.box('woodRed', w, 0.085, 0.12, cx, 9.93, 2.0);
    b.box('woodRed', w, 0.055, 0.09, cx, 9.68, 2.0);
    for (let k = 0; k <= 4; k++) b.box('woodDark', 0.06, 0.34, 0.06, seg[0] + (w * k) / 4, 9.78, 2.0);
    b.box('woodRed', 0.1, 0.52, 0.1, seg[1], 9.78, 2.0);
    b.sphere('gold', 0.065, seg[1], 10.06, 2.0, 10, 8);
  }
  for (const sx of [-1, 1]) {
    b.box('woodRed', 0.09, 0.085, 2.6, sx * 3.3, 9.93, 0.5);
    b.box('woodRed', 0.09, 0.055, 2.5, sx * 3.3, 9.68, 0.5);
  }
  // top perimeter beams for roof
  for (const z of [1.92, -1.92]) b.box('woodRed', 7.2, 0.30, 0.24, 0, TOP.yTop - 0.12, z);
  for (const x of [-3.38, 3.38]) b.box('woodRed', 0.24, 0.30, 4.0, x, TOP.yTop - 0.12, 0);
  for (const [x, z] of topCols) if (Math.abs(x) > 2.5) bracketSet(b, x, 12.86, z, 0.98, x < 0 ? -1 : 1, z > 0 ? 1 : -1);

  /* --------------------------- five-tier pavilion --------------------------- */
  buildPavilion(b, mats);

  /* ------------------------------ build batches ------------------------------ */
  b.build(group, M);
  if (b.__pavilionExtras) for (const m of b.__pavilionExtras) group.add(m);
  deco.build(group);

  /* ------------------------------ roofs ------------------------------ */
  const roofGroup = new THREE.Group();
  // lower skirt eave
  {
    const geo = buildSkirtRoof({ innerX: 5.95, innerZ: 2.85, outerX: 7.1, outerZ: 4.02, yInner: 6.30, drop: 0.46, cornerLift: 0.4, seg: 22, rows: 7 });
    const mesh = new THREE.Mesh(geo, mats.roof); mesh.castShadow = true; mesh.receiveShadow = true; roofGroup.add(mesh);
    const edge = eaveEdgePoints({ innerX: 5.95, innerZ: 2.85, outerX: 7.1, outerZ: 4.02, yInner: 6.30, drop: 0.46, cornerLift: 0.4, seg: 22 });
    const tube = new THREE.Mesh(tubeGeometry(edge, 0.06, 6, true, 150), mats.bronze); tube.castShadow = true; roofGroup.add(tube);
  }
  // middle skirt eave
  {
    const geo = buildSkirtRoof({ innerX: 4.22, innerZ: 2.3, outerX: 5.35, outerZ: 3.25, yInner: 9.38, drop: 0.44, cornerLift: 0.34, seg: 20, rows: 7 });
    const mesh = new THREE.Mesh(geo, mats.roof); mesh.castShadow = true; mesh.receiveShadow = true; roofGroup.add(mesh);
    const edge = eaveEdgePoints({ innerX: 4.22, innerZ: 2.3, outerX: 5.35, outerZ: 3.25, yInner: 9.38, drop: 0.44, cornerLift: 0.34, seg: 20 });
    const tube = new THREE.Mesh(tubeGeometry(edge, 0.055, 6, true, 140), mats.bronze); tube.castShadow = true; roofGroup.add(tube);
  }
  // grand hip roof
  {
    const geo = buildHipRoof({ ridgeHalf: 1.95, eaveHalfX: 4.95, eaveHalfZ: 3.78, ridgeY: ARCH.ridgeY, eaveY: ARCH.eaveY, cornerLift: 0.64, segX: 30, segV: 14 });
    const mesh = new THREE.Mesh(geo, mats.roof); mesh.castShadow = true; mesh.receiveShadow = true; roofGroup.add(mesh);
    // eave fascia tube following the front/back and hip edges
    const eavePts = [];
    const seg = 22, eX = 4.95, eZ = 3.78;
    const eaveYAt = (u) => ARCH.eaveY + 0.64 * Math.pow(Math.abs(u), 6);
    for (let i = 0; i <= seg; i++) { const u = (i / seg) * 2 - 1; eavePts.push(new THREE.Vector3(u * eX * (1 + 0.37 * 0.16 * Math.pow(Math.abs(u), 6)), eaveYAt(u), eZ)); }
    // right corner to back: sample the hip flare curve for visual unity
    const hipPts = [];
    for (let j = 0; j <= 8; j++) { const v = j / 8; hipPts.push([v, ARCH.ridgeY - (ARCH.ridgeY - ARCH.eaveY) * (1 - Math.pow(1 - v, 1.55)) + 0.64 * Math.pow(v, 4.2) + 0.06]); }
    // simple side eave edges (curved upward at corners)
    for (let i = 1; i <= seg; i++) { const u = 1 - (i / seg) * 2; eavePts.push(new THREE.Vector3(eX * (1 + 0.37 * 0.16), eaveYAt(u), u * eZ)); }
    for (let i = 1; i <= seg; i++) { const u = -(1 - (i / seg) * 2); eavePts.push(new THREE.Vector3(u * eX * (1 + 0.37 * 0.16 * Math.pow(Math.abs(u), 6)), eaveYAt(u), -eZ)); }
    for (let i = 1; i < seg; i++) { const u = (i / seg) * 2 - 1; eavePts.push(new THREE.Vector3(-eX * (1 + 0.37 * 0.16), eaveYAt(u), u * eZ)); }
    // Use a smooth closed curve through eave points (skip corner duplicates to avoid kinks)
    const eaveCurve = new THREE.CatmullRomCurve3(eavePts, true, 'centripetal', 0.5);
    const eaveTube = new THREE.Mesh(new THREE.TubeGeometry(eaveCurve, 220, 0.055, 6, true), mats.bronze);
    eaveTube.castShadow = true; roofGroup.add(eaveTube);
    // main ridge with upturned ends
    const ridgePts = ridgeCurve(2.12, ARCH.ridgeY + 0.1, 0, 0.42, 20);
    const ridge = new THREE.Mesh(tubeGeometry(ridgePts, 0.135, 8, false, 80), mats.roofUnder); ridge.castShadow = true; roofGroup.add(ridge);
    const ridgeCap = new THREE.Mesh(tubeGeometry(ridgeCurve(2.1, ARCH.ridgeY + 0.2, 0, 0.44, 20), 0.05, 6, false, 80), mats.gold); roofGroup.add(ridgeCap);
    // hip ridges
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const pts = [];
      for (let j = 0; j <= 16; j++) {
        const v = j / 16;
        const x = sx * (1.95 * (1 - v) + 4.95 * (1 + 0.37 * 0.16) * v);
        const z = sz * v * eZ;
        const y = ARCH.ridgeY - (ARCH.ridgeY - ARCH.eaveY) * (1 - Math.pow(1 - v, 1.55)) + 0.64 * Math.pow(v, 4.2) + 0.085;
        pts.push(new THREE.Vector3(x, y, z));
      }
      const hip = new THREE.Mesh(tubeGeometry(pts, 0.085, 6, false, 50), mats.roofUnder); hip.castShadow = true; roofGroup.add(hip);
      // little upturned tip ornament
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.55, 7), mats.gold);
      tip.position.set(sx * (4.95 * (1 + 0.37 * 0.16) + 0.1), ARCH.eaveY + 0.64 + 0.33, sz * (eZ + 0.05));
      tip.rotation.z = sx * -0.58; tip.rotation.x = sz * 0.3; roofGroup.add(tip);
    }
    // ridge end ornaments (chiwen-like curled horns)
    for (const sx of [-1, 1]) {
      const xBase = sx * 2.08, yBase = ARCH.ridgeY + 0.32;
      const horn = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.09, 8, 20, Math.PI * 1.25), mats.gold);
      horn.position.set(xBase, yBase + 0.12, 0);
      horn.rotation.set(0.0, 0.0, sx > 0 ? -0.55 : 0.55 + Math.PI * 0.75);
      horn.rotation.z = sx > 0 ? -0.55 : -2.6;
      roofGroup.add(horn);
      const fin = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.62, 8), mats.gold);
      fin.position.set(xBase + sx * 0.3, yBase + 0.45, 0); fin.rotation.z = sx * -0.35; roofGroup.add(fin);
    }
    // central jewel
    const jewelBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.26, 12), mats.gold);
    jewelBase.position.set(0, ARCH.ridgeY + 0.34, 0); roofGroup.add(jewelBase);
    const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.23, 16, 12), mats.gold);
    jewel.position.set(0, ARCH.ridgeY + 0.62, 0); jewel.scale.y = 1.15; roofGroup.add(jewel);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.5, 10), mats.gold);
    flame.position.set(0, ARCH.ridgeY + 1.05, 0); roofGroup.add(flame);
  }
  group.add(roofGroup);

  /* ------------------------------ pavilion cap ------------------------------ */
  {
    const cap = buildSkirtRoof({ innerX: 2.04, innerZ: 0.34, outerX: 2.62, outerZ: 0.76, yInner: 5.36, drop: 0.30, cornerLift: 0.20, seg: 14, rows: 5 });
    const capMesh = new THREE.Mesh(cap, mats.roof); capMesh.position.set(3.15, 0, 1.24); capMesh.castShadow = true; group.add(capMesh);
    // cap ridge ornaments
    for (const sx of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 6), mats.gold);
      c.position.set(3.15 + sx * 2.45, 5.25, 1.24); c.rotation.z = sx * -0.7; group.add(c);
    }
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mats.gold);
    orb.position.set(3.15, 5.48, 1.24); group.add(orb);
  }

  /* ------------------------------ nearby grounding ------------------------------ */
  // stone lanterns along the approach
  const stoneLampPos = [[-8.15, 0, 5.0], [8.15, 0, 5.0], [-9.2, 0, 1.6], [9.2, 0, 1.6]];
  for (const [x, y, z] of stoneLampPos) buildStoneLantern(b, x, y, z);
  // pine trees framing the tower, softened silhouettes
  const pines = [[-11.0, 0, 3.6, 7.2, 1.7], [11.6, 0, 2.2, 8.2, 1.9], [-12.4, 0, -2.8, 9.0, 2.0], [12.2, 0, -4.5, 9.4, 2.1], [-8.2, 0, -7.2, 7.6, 1.8]];
  for (const [x, y, z, h, r] of pines) buildPine(b, x, y, z, h, r);
  // low rocks around plaza
  for (const [x, z, s] of [[-6.8, 6.3, 0.7], [6.8, 6.6, 0.85], [9.9, 5.8, 0.6], [-9.6, 6.0, 0.55]]) {
    b.sphere('stoneDark', s, x, s * 0.36, z, 9, 7, 1.25, 0.72, 1.0);
  }

  // plaza paving (large discs)
  // built separately as a mesh with stone material & nice repeat
  const plazaMat = new THREE.MeshStandardMaterial({ map: mats.__textures.stone, color: 0x5a5d60, roughness: 0.94, metalness: 0.02 });
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(48, 48), plazaMat);
  plaza.rotation.x = -Math.PI / 2; plaza.position.y = -0.02; plaza.receiveShadow = true;
  group.add(plaza);
  // a slightly raised dark ring around the terrace foot
  const ring = new THREE.Mesh(new THREE.RingGeometry(8.2, 10.4, 64), new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.88, metalness: 0.05 }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.0; ring.receiveShadow = true; group.add(ring);
  // decorative inlaid gold circular line on plaza
  const inlay = new THREE.Mesh(new THREE.RingGeometry(10.2, 10.34, 96), new THREE.MeshBasicMaterial({ color: 0x8a6a35, transparent: true, opacity: 0.45 }));
  inlay.rotation.x = -Math.PI / 2; inlay.position.y = 0.012; group.add(inlay);

  // extra decorative batch (plaque etc.)
  const extra = new GeoBatch();
  extra.build(group, {});

  group.userData = { lanterns, stoneLampPos };
  return group;
}

/* ============================ helpers ============================ */

class Geos {
  constructor(mats, group) { this.mats = mats; this.group = group; }
  build(group) { /* placeholder: roofs and lanterns are created directly */ }
}

function onBasePost(b, x, z) {
  b.box('stone', 0.28, 0.72, 0.28, x, 1.08, z);
  b.box('stoneDark', 0.36, 0.09, 0.36, x, 1.48, z);
  b.sphere('stoneWarm', 0.12, x, 1.58, z, 10, 8);
}

function addColumn(b, x, z, y0, h, mats, scale = 1) {
  const r = 0.16 * scale;
  b.cyl('redLacquer', r * 0.9, r, h, 12, x, y0 + h / 2, z);
  b.cyl('stoneDark', r * 1.55, r * 1.85, 0.2, 12, x, y0 + 0.1, z);
  b.cyl('gold', r * 1.15, r * 1.15, 0.09, 12, x, y0 + h - 0.42, z);
  b.cyl('gold', r * 1.22, r * 1.22, 0.08, 12, x, y0 + h - 0.26, z);
  b.cyl('woodRed', r * 1.35, r * 1.35, 0.14, 12, x, y0 + h - 0.07, z);
}

function bracketSet(b, x, y, z, s = 1, dirX = 0, dirZ = 0) {
  // A compact stylised dougong cluster: three tiers of interlocking arms.
  b.box('woodRed', 0.34 * s, 0.11 * s, 0.34 * s, x, y, z);
  b.box('woodWarm', 0.86 * s, 0.09 * s, 0.15 * s, x + dirX * 0.1 * s, y + 0.11 * s, z);
  b.box('woodWarm', 0.16 * s, 0.09 * s, 0.86 * s, x, y + 0.11 * s, z + dirZ * 0.1 * s);
  b.box('woodRed', 0.26 * s, 0.10 * s, 0.26 * s, x + dirX * 0.27 * s, y + 0.21 * s, z + dirZ * 0.27 * s);
  b.box('gold', 0.2 * s, 0.06 * s, 0.2 * s, x + dirX * 0.25 * s, y + 0.28 * s, z + dirZ * 0.25 * s);
  b.box('bronzeGreen', 0.68 * s, 0.08 * s, 0.13 * s, x + dirX * 0.18 * s, y + 0.19 * s, z);
  b.box('bronzeGreen', 0.13 * s, 0.08 * s, 0.68 * s, x, y + 0.19 * s, z + dirZ * 0.18 * s);
}

function buildPavilion(b, mats) {
  const xL = 0.93, xR = 5.37, zF = 1.62, zB = 0.86, zC = 1.24;
  const xc = 3.15;
  const ys = [1.17, 1.97, 2.77, 3.57, 4.37, 5.17];
  const floors = [1.58, 2.38, 3.18, 3.98, 4.78];
  const doorHalf = 0.36;
  const doorTop = 0.64; // above floor boundary
  // plinth
  b.box('stoneDark', 4.62, 0.3, 0.88, xc, 1.02, zC);
  b.box('woodRed', 4.52, 0.12, 0.82, xc, 1.2, zC);
  for (const x of [xL - 0.04, xR + 0.04]) {
    b.box('woodRed', 0.13, 4.15, 0.13, x, 3.2, zF);
    b.box('woodDark', 0.13, 4.15, 0.13, x, 3.2, zB);
    b.box('gold', 0.18, 0.08, 0.18, x, 5.21, zF);
    b.box('stoneDark', 0.24, 0.2, 0.24, x, 1.28, zF);
  }
  // back wall & interiors
  b.box('woodDark', 4.32, 4.0, 0.08, xc, 3.17, zB + 0.02);
  for (let i = 0; i < 5; i++) {
    const y0 = ys[i], y1 = ys[i + 1], yc = floors[i];
    // floor plate & boundary beams
    b.box('woodWarm', 4.34, 0.055, 0.74, xc, y0 + 0.02, zC);
    b.box('woodDark', 4.62, 0.075, 0.88, xc, y0, zC + 0.01);
    b.box('gold', 4.64, 0.028, 0.06, xc, y0 - 0.035, zF + 0.035);
    b.box('woodRed', 4.42, 0.035, 0.06, xc, y0 + 0.07, zF + 0.005);
    // dark interior backplane so the doorway reads as depth
    b.box('black', 0.82, doorTop, 0.04, xc, y0 + doorTop / 2, zB + 0.12);
    // front facade: left panel, right panel, lintel
    const doorL = xc - doorHalf, doorR = xc + doorHalf;
    const leftW = doorL - xL, rightW = xR - doorR;
    b.box('woodRed', leftW, 0.78, 0.075, xL + leftW / 2, y0 + 0.405, zF);
    b.box('woodRed', rightW, 0.78, 0.075, doorR + rightW / 2, y0 + 0.405, zF);
    b.box('woodRed', doorHalf * 2 + 0.02, 0.15, 0.075, xc, y1 - 0.075, zF);
    // lattice windows on the wings
    for (const [w, cxw] of [[leftW, xL + leftW / 2], [rightW, doorR + rightW / 2]]) {
      const ww = Math.min(1.25, w - 0.32);
      b.box('paper', ww, 0.5, 0.055, cxw, yc + 0.02, zF + 0.01);
      b.box('woodDark', ww + 0.14, 0.055, 0.10, cxw, yc + 0.295, zF + 0.03);
      b.box('woodDark', ww + 0.14, 0.055, 0.10, cxw, yc - 0.255, zF + 0.03);
      b.box('woodDark', 0.055, 0.6, 0.10, cxw - ww / 2 - 0.035, yc + 0.02, zF + 0.03);
      b.box('woodDark', 0.055, 0.6, 0.10, cxw + ww / 2 + 0.035, yc + 0.02, zF + 0.03);
    }
    // door frame with an arched crown
    b.box('woodDark', 0.075, doorTop, 0.13, doorL - 0.02, y0 + doorTop / 2, zF + 0.025);
    b.box('woodDark', 0.075, doorTop, 0.13, doorR + 0.02, y0 + doorTop / 2, zF + 0.025);
    b.box('woodDark', doorHalf * 2 + 0.12, 0.07, 0.14, xc, y0 + doorTop + 0.035, zF + 0.03);
    b.box('gold', 0.035, doorTop - 0.03, 0.03, doorL - 0.065, y0 + doorTop / 2, zF + 0.09);
    b.box('gold', 0.035, doorTop - 0.03, 0.03, doorR + 0.065, y0 + doorTop / 2, zF + 0.09);
    // little arch ring segments
    const arch = new THREE.TorusGeometry(0.19, 0.035, 6, 16, Math.PI);
    b.add('gold', arch, composeMatrix(xc, y0 + doorTop - 0.01, zF + 0.06, 0, 0, 0));
    // numeral medallion on the lintel
    const numMat = new THREE.MeshBasicMaterial({ map: mats.__numerals[4 - i], transparent: true, toneMapped: true });
    const med = new THREE.Mesh(new THREE.CircleGeometry(0.115, 24), numMat);
    med.position.set(xc, y1 - 0.075, zF + 0.045);
    b.__meds = b.__meds || []; b.__meds.push(med);
  }
  // little vertical dividers between wings
  for (const x of [xL + 0.8, xR - 0.8]) b.box('woodDark', 0.055, 3.95, 0.09, x, 3.18, zF + 0.03);
  // top cornice
  b.box('woodDark', 4.7, 0.11, 0.95, xc, 5.2, zC);
  b.box('gold', 4.64, 0.035, 0.07, xc, 5.26, zF + 0.05);

  // place the medallions globally (they use custom materials, so they live outside the merged batch)
  if (b.__meds) {
    // will be added by caller through buildPavilion hook (stored on b)
    b.__pavilionExtras = b.__meds;
  }
}

function buildStoneLantern(b, x, y, z) {
  b.box('stoneDark', 0.6, 0.18, 0.6, x, y + 0.09, z);
  b.cyl('stone', 0.14, 0.19, 0.95, 8, x, y + 0.65, z);
  b.box('stoneWarm', 0.46, 0.1, 0.46, x, y + 1.18, z);
  b.box('stoneDark', 0.3, 0.34, 0.3, x, y + 1.4, z);
  b.box('paper', 0.36, 0.26, 0.36, x, y + 1.4, z);
  b.box('stoneWarm', 0.62, 0.1, 0.62, x, y + 1.63, z);
  b.sphere('stoneDark', 0.13, x, y + 1.78, z, 10, 8, 1, 0.8, 1);
  b.cyl('stoneWarm', 0.06, 0.17, 0.26, 8, x, y + 1.98, z);
  b.cyl('stone', 0.08, 0.08, 0.28, 8, x, y + 2.2, z);
}

function buildPine(b, x, y, z, h, r) {
  b.cyl('treeTrunk', 0.11 + h * 0.012, 0.22 + h * 0.015, h * 0.62, 7, x, y + h * 0.31, z);
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    const cy = y + h * (0.34 + 0.14 * i);
    const cr = r * (1.0 - t * 0.62);
    b.add('pine', new THREE.ConeGeometry(cr, h * 0.32, 7, 1, true), composeMatrix(x + (i % 2 ? 0.12 : -0.08), cy, z + (i % 2 ? -0.08 : 0.1), 0, i * 0.7, 0));
  }
  b.add('pine', new THREE.ConeGeometry(r * 0.28, h * 0.2, 6), composeMatrix(x, y + h * 0.96, z, 0, 0.4, 0));
}
