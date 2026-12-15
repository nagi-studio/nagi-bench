/**
 * mechanisms.js — visual bodies for the physics mechanism.
 * Every moving group below is positioned and rotated exclusively by copying
 * the pose of its Rapier rigid body. Geometry is built in each body's local
 * frame; no animation curves touch these transforms.
 */
import * as THREE from 'three';
import { CFG, DEG } from '../sim/Mechanism.js';
import { GeoBatch, composeMatrix, makeGearGeometry, nonIndexed } from './geometry.js';
import { WaterParticles } from './effects.js';

const PI2 = Math.PI * 2;
const qZ = (a) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a);
const AX_Y = new THREE.Vector3(0, 1, 0);
const AX_X = new THREE.Vector3(1, 0, 0);
const AX_Z = new THREE.Vector3(0, 0, 1);
const UP = new THREE.Vector3(0, 1, 0);

function matMap(mats) {
  return {
    woodDark: { material: mats.woodDark }, woodRed: { material: mats.woodRed }, woodWarm: { material: mats.woodWarm },
    woodLight: { material: mats.woodLight }, wood: { material: mats.woodWarm },
    gold: { material: mats.gold }, brass: { material: mats.brass }, bronze: { material: mats.bronze },
    bronzeGreen: { material: mats.bronzeGreen }, iron: { material: mats.iron }, steel: { material: mats.iron },
    jade: { material: mats.jade }, black: { material: mats.black }, stoneDark: { material: mats.stoneDark },
    stone: { material: mats.stone }, redLacquer: { material: mats.redLacquer },
    water: { material: mats.waterSurface, castShadow: false, receiveShadow: false },
    waterGlow: { material: mats.waterGlow, castShadow: false, receiveShadow: false },
    porcelain: { material: mats.porcelain }, paper: { material: mats.paper, castShadow: false },
    drumBody: { material: mats.drumBody }, drumHead: { material: mats.drumHead },
  };
}

function beamMatrix(p1, p2, thick, depth) {
  const a = new THREE.Vector3(...p1), b = new THREE.Vector3(...p2);
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const dir = b.clone().sub(a);
  const len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(AX_Y, dir.normalize());
  return { matrix: new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)), len };
}
function addBeam(batch, key, p1, p2, thick, depth) {
  const { matrix, len } = beamMatrix(p1, p2, thick, depth);
  const geom = new THREE.BoxGeometry(thick, len, depth);
  batch.add(key, geom, matrix);
}

/** Sync a Three group to a Rapier rigid body. */
function syncBody(group, body) {
  const t = body.translation();
  const q = body.rotation();
  group.position.set(t.x, t.y, t.z);
  group.quaternion.set(q.x, q.y, q.z, q.w);
}

function tubeFromPoints(points, radius, seg = 8, tubular = 32, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed, 'centripetal', 0.5);
  return new THREE.TubeGeometry(curve, tubular, radius, seg, closed);
}

export function buildMechanisms(mech, mats, glowTex) {
  const root = new THREE.Group();
  const M = matMap(mats);
  const dynamic = {};       // name -> THREE.Group
  const staticBatch = new GeoBatch();
  const anchors = {};

  /* ============================== 枢轮 wheel ============================== */
  {
    const W = CFG.wheel;
    const g = new THREE.Group();
    const b = new GeoBatch();
    // twin rim rings
    for (const z of [-0.17, 0.17]) {
      b.add('woodDark', new THREE.TorusGeometry(W.rimRadius, 0.075, 9, 80), composeMatrix(0, 0, z));
      b.add('brass', new THREE.TorusGeometry(W.rimRadius + 0.085, 0.026, 6, 80), composeMatrix(0, 0, z));
    }
    // inner bronze band
    b.add('bronze', new THREE.TorusGeometry(W.rimRadius - 0.12, 0.035, 6, 80), composeMatrix(0, 0, 0));
    // hub
    b.add('woodDark', new THREE.CylinderGeometry(0.26, 0.26, 0.5, 24), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    b.add('brass', new THREE.CylinderGeometry(0.16, 0.16, 0.56, 20), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    b.add('gold', new THREE.TorusGeometry(0.2, 0.035, 8, 28), composeMatrix(0, 0, 0.27));
    b.add('gold', new THREE.TorusGeometry(0.2, 0.035, 8, 28), composeMatrix(0, 0, -0.27));
    // spokes + buckets (36 each)
    const bucketR = W.bucketRadius - 0.04;
    const delta = 15 * DEG; // bucket opening is tilted 15° forward of radial
    for (let j = 0; j < W.bucketCount; j++) {
      const a = j * W.stepAngle;
      const ca = Math.cos(a), sa = Math.sin(a);
      // spoke: box long axis Y rotated so +Y points radially outward
      b.add('woodDark', new THREE.BoxGeometry(0.052, 1.09, 0.06), composeMatrix(ca * 0.8, sa * 0.8, 0, 0, 0, a - Math.PI / 2));
      // small diagonal brace
      if (j % 2 === 0) {
        b.add('woodWarm', new THREE.BoxGeometry(0.035, 0.42, 0.045), composeMatrix(ca * 0.5, sa * 0.5, 0.17, 0, 0, a - Math.PI / 2 + 0.35));
      }
      // bucket cup: local frame +Y = opening normal
      const gamma = a + delta;
      const qz = gamma - Math.PI / 2;
      const bx = Math.cos(a) * bucketR, by = Math.sin(a) * bucketR;
      const at = (lx, ly, lz) => {
        const rx = lx * Math.cos(qz) - ly * Math.sin(qz);
        const ry = lx * Math.sin(qz) + ly * Math.cos(qz);
        return composeMatrix(bx + rx, by + ry, lz, 0, 0, qz);
      };
      // floor and four low walls
      b.add('woodWarm', new THREE.BoxGeometry(0.2, 0.022, 0.2), at(0, -0.07, 0));
      b.add('woodWarm', new THREE.BoxGeometry(0.02, 0.14, 0.2), at(-0.095, -0.005, 0));
      b.add('woodWarm', new THREE.BoxGeometry(0.02, 0.14, 0.2), at(0.095, -0.005, 0));
      b.add('woodWarm', new THREE.BoxGeometry(0.2, 0.14, 0.02), at(0, -0.005, 0.095));
      b.add('woodWarm', new THREE.BoxGeometry(0.2, 0.14, 0.02), at(0, -0.005, -0.095));
      // outer bronze lip
      b.add('brass', new THREE.BoxGeometry(0.21, 0.022, 0.025), at(0, 0.065, 0.1));
      b.add('brass', new THREE.BoxGeometry(0.21, 0.022, 0.025), at(0, 0.065, -0.1));
      // ring teeth / pegs along the axle
      const pa = a;
      b.add('brass', new THREE.CylinderGeometry(W.pegSize * 0.94, W.pegSize * 0.94, 0.36, 10),
        composeMatrix(Math.cos(pa) * W.pegRadius, Math.sin(pa) * W.pegRadius, 0, Math.PI / 2, 0, 0));
    }
    // bevel drive gear on the back of the axle (local z=-0.62 -> world z=-0.87)
    const gGeo = makeGearGeometry({ radius: 0.30, thickness: 0.10, teeth: 16, toothDepth: 0.075, toothWidth: 0.052, hubRadius: 0.085 });
    b.add('brass', gGeo, composeMatrix(0, 0, -0.62, Math.PI / 2, 0, 0));
    b.add('iron', new THREE.CylinderGeometry(0.07, 0.07, 0.78, 12), composeMatrix(0, 0, -0.5, Math.PI / 2, 0, 0));
    b.build(g, M);
    // water inside buckets (instanced, children of the wheel group)
    const waterGeo = new THREE.BoxGeometry(0.152, 0.03, 0.152);
    const waterMat = new THREE.MeshStandardMaterial({ color: 0x1b8fbb, emissive: 0x58dcff, emissiveIntensity: 2.6, roughness: 0.18, metalness: 0.25 });
    const waterMesh = new THREE.InstancedMesh(waterGeo, waterMat, W.bucketCount);
    waterMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    waterMesh.frustumCulled = false;
    g.add(waterMesh);
    g.userData.waterMesh = waterMesh;
    g.position.set(...W.center);
    root.add(g);
    dynamic.wheel = g;
  }

  /* ============================== 天衡 lever ============================== */
  {
    const L = CFG.lever;
    const g = new THREE.Group();
    const b = new GeoBatch();
    // main beam (pivot boss to counterweight)
    b.add('woodRed', new THREE.BoxGeometry(1.62, 0.085, 0.11), composeMatrix(0.63, 0.015, 0));
    b.add('gold', new THREE.BoxGeometry(0.055, 0.105, 0.13), composeMatrix(0.35, 0.015, 0));
    b.add('gold', new THREE.BoxGeometry(0.055, 0.105, 0.13), composeMatrix(0.95, 0.015, 0));
    // pivot boss
    b.add('brass', new THREE.CylinderGeometry(0.1, 0.1, 0.2, 18), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    b.add('gold', new THREE.CylinderGeometry(0.055, 0.055, 0.25, 14), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    // 天关 hook arm (cast iron) from pivot to the hook roller
    addBeam(b, 'iron', [0.02, -0.05, 0], [L.hookLocal[0], L.hookLocal[1], 0], 0.075, 0.085);
    b.add('brass', new THREE.BoxGeometry(0.13, 0.09, 0.11), composeMatrix(L.hookLocal[0], L.hookLocal[1], 0, 0, 0, -0.6));
    b.add('gold', new THREE.SphereGeometry(L.hookRadius, 16, 12), composeMatrix(L.hookLocal[0], L.hookLocal[1], 0));
    // 天权 counterweight: a heavy banded block
    b.add('iron', new THREE.CylinderGeometry(0.175, 0.175, 0.24, 18), composeMatrix(L.counterweightLocal[0], 0.015, 0, Math.PI / 2, 0, 0));
    b.add('iron', new THREE.BoxGeometry(0.25, 0.28, 0.2), composeMatrix(L.counterweightLocal[0], 0.015, 0));
    b.add('gold', new THREE.TorusGeometry(0.165, 0.026, 6, 26), composeMatrix(L.counterweightLocal[0], 0.015, 0.125));
    b.add('gold', new THREE.TorusGeometry(0.165, 0.026, 6, 26), composeMatrix(L.counterweightLocal[0], 0.015, -0.125));
    b.add('brass', new THREE.CylinderGeometry(0.055, 0.055, 0.36, 10), composeMatrix(L.counterweightLocal[0], 0.18, 0));
    // crank pin for the connecting rod
    const cl = [-L.crankRadius * Math.cos(Math.PI - L.crankAngle) * -1, 0, 0];
    const crankLocal = [L.crankRadius * Math.cos(L.crankAngle), L.crankRadius * Math.sin(L.crankAngle), 0];
    b.add('iron', new THREE.BoxGeometry(0.08, 0.42, 0.075), composeMatrix(crankLocal[0] * 0.55, crankLocal[1] * 0.55, 0, 0, 0, L.crankAngle - Math.PI / 2));
    b.add('brass', new THREE.CylinderGeometry(0.056, 0.056, 0.2, 14), composeMatrix(crankLocal[0], crankLocal[1], 0, Math.PI / 2, 0, 0));
    b.build(g, M);
    g.position.set(...L.pivot);
    root.add(g);
    dynamic.lever = g;
  }

  /* ============================== 天锁 latch blade ============================== */
  {
    const LT = CFG.latch;
    const g = new THREE.Group();
    const b = new GeoBatch();
    const pinB = LT.pinYRetracted - LT.travel;
    const cy = (LT.bladeTopEngaged + LT.bladeBottomEngaged) / 2 - pinB;
    const hh = (LT.bladeTopEngaged - LT.bladeBottomEngaged) / 2;
    b.add('iron', new THREE.BoxGeometry(0.07, hh * 2, 0.14), composeMatrix(0, cy, 0));
    b.add('brass', new THREE.BoxGeometry(0.085, 0.09, 0.155), composeMatrix(0, cy + hh - 0.15, 0));
    b.add('gold', new THREE.BoxGeometry(0.078, 0.16, 0.15), composeMatrix(0, cy - hh + 0.22, 0));
    b.add('gold', new THREE.BoxGeometry(0.09, 0.045, 0.165), composeMatrix(0, cy - hh + 0.022, 0));
    // top eye + pin
    b.add('brass', new THREE.CylinderGeometry(0.065, 0.065, 0.2, 16), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    b.add('gold', new THREE.TorusGeometry(0.085, 0.022, 6, 20), composeMatrix(0, 0.02, 0));
    b.build(g, M);
    g.position.set(LT.x, LT.pinYRetracted, LT.z);
    root.add(g);
    dynamic.latch = g;
  }

  /* ============================== connecting rod ============================== */
  {
    const LT = CFG.latch, L = CFG.lever;
    const g = new THREE.Group();
    const b = new GeoBatch();
    const len = mech.latchRodLen;
    b.add('bronze', new THREE.CylinderGeometry(0.027, 0.027, len - 0.04, 10), composeMatrix(0, 0, 0, 0, 0, Math.PI / 2));
    b.add('gold', new THREE.CylinderGeometry(0.036, 0.036, 0.06, 10), composeMatrix(-len / 2 + 0.12, 0, 0, 0, 0, Math.PI / 2));
    b.add('gold', new THREE.CylinderGeometry(0.036, 0.036, 0.06, 10), composeMatrix(len / 2 - 0.12, 0, 0, 0, 0, Math.PI / 2));
    b.add('brass', new THREE.SphereGeometry(0.05, 12, 8), composeMatrix(-len / 2, 0, 0));
    b.add('brass', new THREE.SphereGeometry(0.05, 12, 8), composeMatrix(len / 2, 0, 0));
    b.build(g, M);
    g.position.set((mech._bodies ? 0 : 0), 0, 0); // pose is supplied by physics every frame
    root.add(g);
    dynamic.rod = g;
  }

  /* ============================== 天梯 drive shaft ============================== */
  {
    const D = CFG.drive;
    const g = new THREE.Group();
    const b = new GeoBatch();
    const len = 2.30;
    b.add('woodRed', new THREE.CylinderGeometry(0.06, 0.06, len, 14), composeMatrix(len / 2, 0, 0, 0, 0, Math.PI / 2));
    b.add('brass', new THREE.CylinderGeometry(0.09, 0.09, 0.16, 14), composeMatrix(0.35, 0, 0, 0, 0, Math.PI / 2));
    b.add('brass', new THREE.CylinderGeometry(0.09, 0.09, 0.16, 14), composeMatrix(1.15, 0, 0, 0, 0, Math.PI / 2));
    b.add('brass', new THREE.CylinderGeometry(0.09, 0.09, 0.16, 14), composeMatrix(1.85, 0, 0, 0, 0, Math.PI / 2));
    const gL = makeGearGeometry({ radius: 0.31, thickness: 0.1, teeth: 16, toothDepth: 0.075, toothWidth: 0.052, hubRadius: 0.085 });
    const gR = makeGearGeometry({ radius: 0.30, thickness: 0.1, teeth: 16, toothDepth: 0.075, toothWidth: 0.052, hubRadius: 0.08 });
    b.add('brass', gL, composeMatrix(0.10, 0, 0, 0, 0, Math.PI / 2));
    b.add('brass', gR, composeMatrix(2.20, 0, 0, 0, 0, Math.PI / 2));
    b.build(g, M);
    g.position.set(D.x0, D.y, D.z);
    root.add(g);
    dynamic.drive = g;
  }

  /* ============================== 天柱 main shaft ============================== */
  {
    const S = CFG.shaft;
    const g = new THREE.Group();
    const b = new GeoBatch();
    // local origin is at world y=3.0
    const yBot = -1.62, yTop = 8.3;
    b.add('woodRed', new THREE.CylinderGeometry(0.075, 0.085, yTop - yBot, 14), composeMatrix(0, (yTop + yBot) / 2, 0));
    b.add('brass', new THREE.CylinderGeometry(0.11, 0.11, 0.26, 14), composeMatrix(0, yBot + 0.25, 0));
    b.add('gold', new THREE.SphereGeometry(0.13, 14, 10), composeMatrix(0, yTop + 0.12, 0));
    // gears at floor, cam branch, globe branch, armillary branch
    const gearSpecs = [
      [0.0, 0.30, 16, 'brass'], [1.85, 0.34, 18, 'brass'], [4.55, 0.34, 18, 'bronzeGreen'], [7.25, 0.34, 18, 'brass'],
      [2.8, 0.16, 10, 'bronze'], [5.75, 0.16, 10, 'bronze'], [8.1, 0.16, 10, 'bronze'],
    ];
    for (const [y, r, teeth, key] of gearSpecs) {
      b.add(key, makeGearGeometry({ radius: r, thickness: 0.10, teeth, toothDepth: r * 0.2, toothWidth: r * 0.18, hubRadius: 0.1, spokes: teeth > 14 ? 5 : 0 }), composeMatrix(0, y, 0));
      b.add('gold', new THREE.TorusGeometry(r * 0.55, 0.015, 5, 22), composeMatrix(0, y + 0.058, 0, Math.PI / 2, 0, 0));
    }
    b.build(g, M);
    g.position.set(S.x, 3.0, S.z);
    root.add(g);
    dynamic.shaft = g;
  }

  /* ============================== 河车 lift wheel ============================== */
  {
    const LW = CFG.lift;
    const g = new THREE.Group();
    const b = new GeoBatch();
    for (const z of [-0.15, 0.15]) {
      b.add('woodDark', new THREE.TorusGeometry(1.04, 0.06, 8, 56), composeMatrix(0, 0, z));
      b.add('brass', new THREE.TorusGeometry(1.1, 0.022, 6, 56), composeMatrix(0, 0, z));
    }
    b.add('woodDark', new THREE.CylinderGeometry(0.2, 0.2, 0.4, 18), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    b.add('brass', new THREE.CylinderGeometry(0.12, 0.12, 0.44, 16), composeMatrix(0, 0, 0, Math.PI / 2, 0, 0));
    for (let j = 0; j < 12; j++) {
      const a = (j / 12) * PI2;
      b.add('woodDark', new THREE.BoxGeometry(0.055, 0.86, 0.055), composeMatrix(Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0, 0, 0, a - Math.PI / 2));
      const gamma = a + 32 * DEG;
      const qz = gamma - Math.PI / 2;
      const bx = Math.cos(a) * 1.0, by = Math.sin(a) * 1.0;
      const at = (lx, ly, lz) => {
        const rx = lx * Math.cos(qz) - ly * Math.sin(qz);
        const ry = lx * Math.sin(qz) + ly * Math.cos(qz);
        return composeMatrix(bx + rx, by + ry, lz, 0, 0, qz);
      };
      b.add('woodWarm', new THREE.BoxGeometry(0.24, 0.025, 0.26), at(0, -0.075, 0));
      b.add('woodWarm', new THREE.BoxGeometry(0.025, 0.16, 0.26), at(-0.115, -0.005, 0));
      b.add('woodWarm', new THREE.BoxGeometry(0.025, 0.16, 0.26), at(0.115, -0.005, 0));
      b.add('woodWarm', new THREE.BoxGeometry(0.24, 0.16, 0.025), at(0, -0.005, 0.125));
      b.add('woodWarm', new THREE.BoxGeometry(0.24, 0.16, 0.025), at(0, -0.005, -0.125));
      b.add('brass', new THREE.BoxGeometry(0.25, 0.03, 0.035), at(0, 0.08, 0.13));
    }
    b.build(g, M);
    g.position.set(...LW.center);
    root.add(g);
    dynamic.lift = g;
  }

  /* ============================== 浑象 celestial globe ============================== */
  {
    const G = CFG.globe;
    const anchorPos = new THREE.Vector3(...G.center);
    const polar = new THREE.Vector3(...mech.polarAxis);
    const g = new THREE.Group();
    // star sphere
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(G.radius, 48, 32), mats.starGlobe);
    sphere.castShadow = true; sphere.receiveShadow = false;
    g.add(sphere);
    // thin meridians / equator ring that rotate with the globe
    const qAlign = new THREE.Quaternion().setFromUnitVectors(AX_Z, polar);
    const eqRing = new THREE.Mesh(new THREE.TorusGeometry(G.radius + 0.035, 0.028, 8, 80), mats.gold);
    eqRing.quaternion.copy(qAlign); g.add(eqRing);
    // polar axis rod (non-rotating shaft look-alike, rotates with globe)
    const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.9, 10), mats.woodRed);
    axis.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(AX_Y, polar)); g.add(axis);
    // drive gear at the southern end of the polar axis
    const sEnd = polar.clone().multiplyScalar(-1.16);
    const gear = new THREE.Mesh(makeGearGeometry({ radius: 0.3, thickness: 0.095, teeth: 16, toothDepth: 0.075, toothWidth: 0.05, hubRadius: 0.08 }),
      new THREE.MeshStandardMaterial({ color: 0xc69448, roughness: 0.36, metalness: 0.86, emissive: 0x2a1704, emissiveIntensity: 0.25 }));
    gear.position.copy(sEnd);
    gear.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(AX_Y, polar));
    g.add(gear);
    g.position.copy(anchorPos);
    root.add(g);
    dynamic.globe = g;

    // static meridian ring + horizon ring + cradle
    const st = new GeoBatch();
    const cx = G.center[0], cy = G.center[1], cz = G.center[2];
    // vertical meridian ring, slightly in front of the globe? Build as a large ring in XY plane around the globe (z=cz-0.04)
    st.add('bronze', new THREE.TorusGeometry(1.32, 0.05, 10, 96), composeMatrix(cx, cy, cz - 0.06));
    st.add('gold', new THREE.TorusGeometry(1.37, 0.018, 6, 96), composeMatrix(cx, cy, cz - 0.06));
    // horizontal horizon ring at the lower edge
    st.add('bronze', new THREE.TorusGeometry(1.45, 0.055, 10, 96), composeMatrix(cx, cy - 0.98, cz, Math.PI / 2, 0, 0));
    // degree tick marks on horizon ring
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * PI2;
      st.add('gold', new THREE.BoxGeometry(0.028, 0.03, 0.12), composeMatrix(cx + Math.cos(a) * 1.45, cy - 0.92, cz + Math.sin(a) * 1.45, 0, -a, 0));
    }
    // curved cradle legs from floor to horizon ring
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const foot = [cx + sx * 0.95, 6.36, cz + sz * 0.72];
      const knee = [cx + sx * 1.12, 6.72, cz + sz * 0.90];
      const top = [cx + sx * 1.03, cy - 0.99, cz + sz * 0.78];
      const geom = tubeFromPoints([foot, knee, top], 0.055, 7, 16);
      st.add('woodDark', geom, null);
      st.sphere('gold', 0.085, ...foot, 10, 8);
    }
    st.build(root, M);
  }

  /* ============================== 浑仪 armillary sphere ============================== */
  {
    const A = CFG.armillary;
    const cx = A.center[0], cy = A.center[1], cz = A.center[2];
    const polar = new THREE.Vector3(...mech.polarAxis);
    const g = new THREE.Group();
    // orientation helper: torus normal +Z -> target normal
    const ringMesh = (R, tube, normal, mat, radial = 10, tubular = 96) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(R, tube, radial, tubular), mat);
      m.quaternion.setFromUnitVectors(AX_Z, normal.clone().normalize());
      return m;
    };
    // equatorial ring (normal = polar)
    g.add(ringMesh(1.2, 0.042, polar, mats.brass));
    // ecliptic ring: tilted 23.5° from the equator
    const eclNormal = polar.clone().applyAxisAngle(AX_X, 23.5 * DEG);
    g.add(ringMesh(1.16, 0.036, eclNormal, mats.gold));
    // inner colure ring containing the polar axis (normal = polar × X)
    const colNormal = new THREE.Vector3().crossVectors(polar, AX_X).normalize();
    g.add(ringMesh(1.27, 0.034, colNormal, mats.bronze));
    // second colure perpendicular
    const colNormal2 = new THREE.Vector3().crossVectors(polar, colNormal).normalize();
    g.add(ringMesh(1.25, 0.03, colNormal2, mats.bronze));
    // sighting tube (望筒) along local X
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 2.5, 18, 1, true), mats.bronze);
    tube.rotation.z = Math.PI / 2; g.add(tube);
    for (const sx of [-1.25, 1.25]) {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.018, 6, 20), mats.gold);
      rim.position.x = sx; rim.rotation.y = Math.PI / 2; g.add(rim);
    }
    for (const sx of [-0.6, 0.6]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.015, 6, 20), mats.gold);
      band.position.x = sx; band.rotation.y = Math.PI / 2; g.add(band);
    }
    // inner support ring for the tube
    g.add(ringMesh(0.52, 0.026, colNormal, mats.gold, 8, 48));
    // polar axis rod + south gear
    const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 3.0, 10), mats.gold);
    axis.quaternion.setFromUnitVectors(AX_Y, polar); g.add(axis);
    g.position.set(cx, cy, cz);
    root.add(g);
    dynamic.arm = g;

    // static outer rings (六合仪): horizon + meridian, plus dragon-foot pedestal
    const st = new GeoBatch();
    st.add('bronze', new THREE.TorusGeometry(1.58, 0.055, 12, 110), composeMatrix(cx, cy - 0.18, cz, Math.PI / 2, 0, 0));
    st.add('gold', new THREE.TorusGeometry(1.63, 0.02, 6, 110), composeMatrix(cx, cy - 0.18, cz, Math.PI / 2, 0, 0));
    // meridian ring in the YZ plane (normal X)
    st.add('bronze', new THREE.TorusGeometry(1.62, 0.055, 12, 110), composeMatrix(cx, cy, cz, 0, Math.PI / 2, 0));
    st.add('gold', new THREE.TorusGeometry(1.67, 0.019, 6, 110), composeMatrix(cx, cy, cz, 0, Math.PI / 2, 0));
    // horizon degree ticks
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * PI2;
      st.add('gold', new THREE.BoxGeometry(0.03, 0.035, 0.13), composeMatrix(cx + Math.cos(a) * 1.58, cy - 0.12, cz + Math.sin(a) * 1.58, 0, -a, 0));
    }
    // engraved double ring on horizon
    st.add('gold', new THREE.TorusGeometry(1.45, 0.022, 6, 96), composeMatrix(cx, cy - 0.125, cz, Math.PI / 2, 0, 0));
    // stepped octagonal pedestal
    st.add('stoneDark', new THREE.CylinderGeometry(0.95, 1.08, 0.22, 8), composeMatrix(cx, 9.63, cz));
    st.add('stoneWarm', new THREE.CylinderGeometry(0.72, 0.88, 0.2, 12), composeMatrix(cx, 9.84, cz));
    st.add('bronze', new THREE.CylinderGeometry(0.5, 0.62, 0.16, 16), composeMatrix(cx, 10.02, cz));
    // four dragon-like curved feet lifting the horizon ring
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const pts = [
        [cx + sx * 0.55, 10.02, cz + sz * 0.5],
        [cx + sx * 0.85, 10.15, cz + sz * 0.8],
        [cx + sx * 1.22, 10.52, cz + sz * 1.12],
        [cx + sx * 1.06, cy - 0.2, cz + sz * 0.95],
      ];
      st.add('bronze', tubeFromPoints(pts, 0.075, 8, 22), null);
      st.sphere('gold', 0.11, ...pts[0], 10, 8);
      st.sphere('gold', 0.1, cx + sx * 1.06, cy - 0.2, cz + sz * 0.95, 10, 8);
    }
    st.build(root, M);
  }

  /* ============================== 报时凸轮轴 camshaft ============================== */
  {
    const RP = CFG.report;
    const g = new THREE.Group();
    const b = new GeoBatch();
    // vertical shaft
    b.add('bronze', new THREE.CylinderGeometry(0.055, 0.055, 4.1, 14), composeMatrix(0, 0.02, 0, 0, 0, 0));
    b.add('gold', new THREE.SphereGeometry(0.085, 12, 8), composeMatrix(0, 1.98, 0));
    b.add('gold', new THREE.SphereGeometry(0.085, 12, 8), composeMatrix(0, -1.96, 0));
    // small drive gear at the bottom (local y = floorsY[0]-pivotY - 0.2 = -1.85)
    b.add('brass', makeGearGeometry({ radius: 0.3, thickness: 0.1, teeth: 18, toothDepth: 0.06, toothWidth: 0.055, hubRadius: 0.08, spokes: 5 }), composeMatrix(0, -1.9, 0));
    // five cam discs with a single narrow lobe each
    RP.floorsY.forEach((y, i) => {
      const ly = y - RP.pivotY;
      // dark iron cam wheel
      b.add('iron', new THREE.CylinderGeometry(RP.baseRadius, RP.baseRadius, 0.28, 28), composeMatrix(0, ly, 0));
      b.add('gold', new THREE.TorusGeometry(RP.baseRadius + 0.012, 0.018, 6, 30), composeMatrix(0, ly + 0.13, 0, Math.PI / 2, 0, 0));
      b.add('gold', new THREE.TorusGeometry(RP.baseRadius + 0.012, 0.018, 6, 30), composeMatrix(0, ly - 0.13, 0, Math.PI / 2, 0, 0));
      // lobe fin (petal) built from a Shape extruded along local Z, then oriented so
      // shape X -> radial direction, shape Y -> tangent, shape Z -> axle (+Y)
      const shape = new THREE.Shape();
      const prof = [[0.065, 0.068], [0.18, 0.061], [0.29, 0.045], [0.38, 0.026], [0.44, 0.004]];
      shape.moveTo(prof[0][0], -prof[0][1]);
      for (let k = 1; k < prof.length; k++) shape.lineTo(prof[k][0], -prof[k][1]);
      shape.lineTo(prof[prof.length - 1][0], prof[prof.length - 1][1]);
      for (let k = prof.length - 1; k >= 0; k--) shape.lineTo(prof[k][0], prof[k][1]);
      shape.closePath();
      const finGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.25, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 4 });
      finGeo.translate(0, 0, -0.125);
      const lambda = -i * 72 * DEG;
      const d = new THREE.Vector3(Math.sin(lambda), 0, Math.cos(lambda));
      const t = new THREE.Vector3(Math.cos(lambda), 0, -Math.sin(lambda));
      const basis = new THREE.Matrix4().makeBasis(d, t, AX_Y);
      basis.setPosition(0, ly, 0);
      b.add('brass', finGeo, basis);
      // rivet/bolt at lobe root
      b.add('gold', new THREE.CylinderGeometry(0.035, 0.035, 0.29, 10), composeMatrix(Math.sin(lambda) * 0.12, ly, Math.cos(lambda) * 0.12));
    });
    b.build(g, M);
    g.position.set(RP.x, RP.pivotY, RP.z);
    root.add(g);
    dynamic.cam = g;
  }

  /* ============================== 木人 followers + arms ============================== */
  dynamic.followers = [];
  dynamic.arms = [];
  const RP = CFG.report;
  const instrumentKinds = RP.types;
  for (let i = 0; i < 5; i++) {
    const y = RP.floorsY[i], initExt = RP.initialExt[i] ?? 0;
    const zInit = RP.restZ + initExt;
    const kind = instrumentKinds[i];
    const robeMat = i % 2 === 0 ? mats.robeRed : mats.robeTeal;
    const fg = new THREE.Group();
    // torso / robe
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.165, 0.34, 12, 1), robeMat);
    robe.position.y = -0.11; robe.castShadow = true; fg.add(robe);
    const collar = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.13, 12, 1, true), mats.robeGold);
    collar.position.y = 0.075; collar.rotation.x = Math.PI; collar.castShadow = true; fg.add(collar);
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.02, 6, 20), mats.gold);
    belt.position.y = -0.08; belt.rotation.x = Math.PI / 2; fg.add(belt);
    // collar V & sash
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.26, 0.02), mats.robeGold);
    sash.position.set(0.03, -0.08, 0.137); sash.rotation.z = 0.22; fg.add(sash);
    // head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.093, 18, 14), mats.skin);
    head.position.set(0, 0.145, 0.012); head.scale.set(1, 1.04, 0.96); head.castShadow = true; fg.add(head);
    // hair cap & topknot
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.097, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mats.hair);
    hair.position.set(0, 0.158, 0.0); hair.rotation.x = -0.1; fg.add(hair);
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), mats.hair);
    knot.position.set(0, 0.25, -0.005); fg.add(knot);
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.15, 6), mats.gold);
    pin.position.set(0, 0.25, -0.005); pin.rotation.z = Math.PI / 2; fg.add(pin);
    // tiny painted eyes & moustache
    for (const ex of [-0.033, 0.033]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), mats.black);
      eye.position.set(ex, 0.158, 0.1); eye.scale.z = 0.5; fg.add(eye);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.008, 0.01), mats.hair);
      brow.position.set(ex, 0.183, 0.098); brow.rotation.z = ex > 0 ? -0.18 : 0.18; fg.add(brow);
    }
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.009, 0.012), mats.robeRed);
    mouth.position.set(0, 0.104, 0.1); fg.add(mouth);
    // static other arm (viewer's right)
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.25, 8), robeMat);
    armL.position.set(0.17, -0.02, 0.02); armL.rotation.z = -0.22; armL.castShadow = true; fg.add(armL);
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), mats.skin);
    handL.position.set(0.2, -0.145, 0.035); fg.add(handL);
    // follower block + push rod on the back (visible from the cutaway side)
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.3, 0.075), mats.iron);
    plate.position.set(0, -0.01, -0.225); plate.castShadow = true; fg.add(plate);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.25, 8), mats.brass);
    rod.rotation.x = Math.PI / 2; rod.position.set(-0.08, -0.03, -0.385); fg.add(rod);
    // instrument mounted on the figure
    if (kind === 'drum') {
      const drum = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.13, 20), mats.drumBody);
      body.rotation.x = Math.PI / 2; drum.add(body);
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.102, 0.102, 0.012, 20), mats.drumHead);
      head.rotation.x = Math.PI / 2; head.position.z = 0.066; drum.add(head);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 6, 22), mats.gold);
      rim.position.z = 0.07; drum.add(rim);
      // studs
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * PI2;
        const stud = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), mats.gold);
        stud.position.set(Math.cos(a) * 0.105, Math.sin(a) * 0.105, 0.072); drum.add(stud);
      }
      drum.position.set(0.06, -0.085, 0.185); drum.rotation.y = -0.08;
      fg.add(drum);
      // drum strap
      const strap = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 5, 20, Math.PI), mats.robeGold);
      strap.position.set(0.06, 0.035, 0.185); fg.add(strap);
    }
    fg.position.set(RP.x, y, zInit);
    root.add(fg);
    dynamic.followers.push(fg);

    // ---- waving arm (physical child of carriage via hinge, drawn in world) ----
    const ag = new THREE.Group();
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.04, 0.23, 10), robeMat);
    sleeve.position.y = -0.115; sleeve.castShadow = true; ag.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 10), mats.robeGold);
    cuff.position.y = -0.22; ag.add(cuff);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.046, 12, 9), mats.skin);
    hand.position.y = -0.255; ag.add(hand);
    if (kind === 'bell') {
      // hand bell: handle + flared brass bell + clapper
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.12, 8), mats.woodRed);
      handle.position.set(0.0, -0.33, 0.035); ag.add(handle);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.085, 0.11, 16, 1, true), mats.gold);
      bell.position.set(0, -0.43, 0.035); ag.add(bell);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.014, 6, 20), mats.brass);
      rim.position.set(0, -0.485, 0.035); rim.rotation.x = Math.PI / 2; ag.add(rim);
      const clap = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), mats.iron);
      clap.position.set(0, -0.465, 0.035); ag.add(clap);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), mats.gold);
      top.position.set(0, -0.372, 0.035); ag.add(top);
    } else {
      // mallet (drum / chime)
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.26, 8), mats.woodLight);
      stick.position.set(0.05, -0.36, 0.06); stick.rotation.z = -0.48; stick.rotation.x = 0.25; ag.add(stick);
      const headM = new THREE.Mesh(new THREE.SphereGeometry(kind === 'chime' ? 0.052 : 0.04, 12, 9), kind === 'chime' ? mats.brass : mats.drumBody);
      headM.position.set(0.112, -0.465, 0.095); ag.add(headM);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.025, 8), mats.gold);
      band.position.set(0.075, -0.40, 0.075); band.rotation.z = -0.48; band.rotation.x = 0.25; ag.add(band);
    }
    ag.position.set(RP.x - 0.20, y + 0.10, zInit + 0.05);
    root.add(ag);
    dynamic.arms.push(ag);
  }

  // static hanging bronze bell used by the "chime" monkey (floor 2)
  {
    const y = RP.floorsY[2];
    const bell = new THREE.Group();
    const profile = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const r = 0.035 + 0.085 * Math.pow(t, 1.7) + 0.012 * Math.sin(t * Math.PI);
      profile.push(new THREE.Vector2(r, 0.13 - t * 0.24));
    }
    const lathe = new THREE.Mesh(new THREE.LatheGeometry(profile, 24), mats.gold);
    lathe.castShadow = true; bell.add(lathe);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.128, 0.016, 6, 24), mats.brass);
    rim.rotation.x = Math.PI / 2; rim.position.y = -0.11; bell.add(rim);
    const clap = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), mats.iron);
    clap.position.y = -0.1; bell.add(clap);
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.015, 6, 16), mats.bronze);
    crown.position.y = 0.16; bell.add(crown);
    bell.position.set(RP.x + 0.43, y + 0.12, 1.61);
    root.add(bell);
    anchors.chimeBell = new THREE.Vector3(RP.x + 0.43, y + 0.02, 1.65);
  }

  /* ============================== static supports, tanks & plumbing ============================== */
  const S = new GeoBatch();
  // --- 枢轮 timber A-frame trestles (front & back) ---
  for (const z of [0.16, -0.94]) {
    const cx = CFG.wheel.center[0], cy = CFG.wheel.center[1];
    for (const sx of [-1, 1]) {
      addBeam(S, 'woodDark', [cx + sx * 0.78, 0.93, z], [cx + sx * 0.1, cy - 0.12, z], 0.13, 0.16);
      addBeam(S, 'woodWarm', [cx + sx * 0.35, 1.5, z + (z > 0 ? 0.02 : -0.02)], [cx + sx * 0.1, cy - 0.4, z], 0.075, 0.1);
      S.box('stoneDark', 0.34, 0.16, 0.28, cx + sx * 0.82, 0.96, z);
    }
    S.box('woodRed', 1.75, 0.13, 0.17, cx, 1.52, z);
    S.add('brass', new THREE.CylinderGeometry(0.17, 0.17, 0.26, 18), composeMatrix(cx, cy, z, Math.PI / 2, 0, 0));
    S.add('gold', new THREE.TorusGeometry(0.17, 0.028, 6, 22), composeMatrix(cx, cy, z + 0.135));
  }
  // --- hanger for 天衡 pivot ---
  {
    const L = CFG.lever;
    S.box('woodDark', 0.18, 1.08, 0.2, L.pivot[0], 5.58, L.pivot[2] - 0.24);
    addBeam(S, 'woodRed', [L.pivot[0], 6.05, L.pivot[2] - 0.14], [L.pivot[0] + 0.3, 6.05, L.pivot[2] - 0.14], 0.14, 0.18);
    addBeam(S, 'woodRed', [L.pivot[0], 6.05, L.pivot[2] - 0.14], [L.pivot[0] - 0.3, 6.05, L.pivot[2] - 0.14], 0.14, 0.18);
    S.add('brass', new THREE.CylinderGeometry(0.1, 0.1, 0.28, 14), composeMatrix(L.pivot[0], L.pivot[1], L.pivot[2] - 0.19, Math.PI / 2, 0, 0));
  }
  // --- guide bracket for 天锁 blade ---
  {
    const LT = CFG.latch;
    S.box('woodDark', 0.15, 0.75, 0.16, LT.x, 5.66, LT.z - 0.34);
    S.add('brass', new THREE.CylinderGeometry(0.14, 0.14, 0.2, 16), composeMatrix(LT.x, LT.y ?? 5.56, LT.z - 0.19, Math.PI / 2, 0, 0));
    S.box('woodRed', 0.52, 0.12, 0.16, LT.x, 6.02, LT.z - 0.34);
    // twin polished guide rails
    S.box('gold', 0.025, 0.82, 0.03, LT.x - 0.06, 5.63, LT.z - 0.09);
    S.box('gold', 0.025, 0.82, 0.03, LT.x + 0.06, 5.63, LT.z - 0.09);
  }
  // --- 天梯 shaft pillow blocks / hangers ---
  for (const x of [-2.12, 0.15]) {
    S.box('woodDark', 0.22, 0.95, 0.2, x, 5.62, CFG.drive.z - 0.12);
    S.add('brass', new THREE.CylinderGeometry(0.13, 0.13, 0.24, 16), composeMatrix(x, CFG.drive.y, CFG.drive.z - 0.12, 0, 0, Math.PI / 2));
  }
  // --- 天柱 supports: bottom pedestal, collars on back wall, upper crossbars ---
  {
    const sx = CFG.shaft.x, sz = CFG.shaft.z;
    S.add('stoneDark', new THREE.CylinderGeometry(0.32, 0.42, 0.3, 10), composeMatrix(sx, 1.04, sz));
    S.add('bronze', new THREE.CylinderGeometry(0.2, 0.25, 0.22, 14), composeMatrix(sx, 1.3, sz));
    for (const y of [3.0, 5.45, 6.55, 9.05, 10.9]) {
      S.add('bronze', new THREE.TorusGeometry(0.12, 0.045, 8, 24), composeMatrix(sx, y + 0.05, sz, Math.PI / 2, 0, 0));
      // arm to back wall
      S.box('woodDark', 0.14, 0.14, 1.8, sx, y, (sz + -2.75) / 2 - 0.02);
    }
  }
  // --- pool under 河车 ---
  {
    const c = CFG.lift.center;
    S.box('stoneDark', 2.1, 0.42, 1.5, -4.95, 1.06, -1.05);
    S.box('woodWarm', 1.94, 0.06, 1.34, -4.95, 1.29, -1.05);
    S.box('waterGlow', 1.72, 0.03, 1.12, -4.95, 1.325, -1.05);
    S.box('stoneDark', 2.3, 0.14, 1.7, -4.95, 0.94, -1.05);
  }
  // --- 天池 upper tank (suspended) ---
  {
    const tx = -3.42, ty = 4.74, tz = -1.45;
    S.box('woodDark', 1.02, 0.5, 0.88, tx, ty, tz);
    for (const dx of [-0.4, 0, 0.4]) S.box('bronzeGreen', 0.055, 0.54, 0.92, tx + dx, ty, tz);
    for (const dz of [-0.34, 0.34]) S.box('brass', 1.06, 0.06, 0.06, tx, ty + 0.18, tz + dz);
    S.box('brass', 1.1, 0.07, 0.96, tx, ty + 0.27, tz);
    S.box('brass', 1.1, 0.07, 0.96, tx, ty - 0.27, tz);
    S.box('waterGlow', 0.82, 0.035, 0.68, tx, ty + 0.31, tz);
    S.box('water', 0.86, 0.045, 0.72, tx, ty + 0.285, tz);
    for (const dx of [-0.36, 0.36]) for (const dz of [-0.3, 0.3]) {
      S.box('iron', 0.035, 1.05, 0.035, tx + dx, 5.48, tz + dz);
    }
    S.box('woodDark', 1.0, 0.1, 0.12, tx, 6.0, tz);
    anchors.tianchi = new THREE.Vector3(tx, ty + 0.36, tz);
  }
  // --- sloped trough from 河车 to 天池 ---
  {
    addBeam(S, 'woodDark', [-4.28, 3.7, -1.08], [-3.82, 4.62, -1.45], 0.36, 0.1);
    addBeam(S, 'bronze', [-4.28, 3.75, -1.02], [-3.82, 4.67, -1.39], 0.08, 0.3);
    addBeam(S, 'waterGlow', [-4.25, 3.79, -1.08], [-3.9, 4.54, -1.39], 0.035, 0.19);
    // support strut
    addBeam(S, 'woodDark', [-4.2, 3.6, -1.12], [-4.2, 5.9, -1.25], 0.07, 0.08);
  }
  // --- 平水壶 constant-level pot + connecting pipe + spout ---
  let potAnchor;
  {
    const px = -1.47, py = 4.72, pz = -0.74;
    // pipe from 天池 to the pot
    const pipe = tubeFromPoints([[-2.92, 4.66, -1.32], [-2.5, 4.6, -1.15], [-2.05, 4.7, -0.92], [-1.72, 4.84, -0.76]], 0.075, 12, 28);
    S.add('bronzeGreen', pipe, null);
    for (const t of [0.18, 0.5, 0.82]) {
      const p = pipe.getAttribute('position') ? null : null;
    }
    S.add('bronzeGreen', new THREE.TorusGeometry(0.082, 0.022, 6, 16), composeMatrix(-2.42, 4.61, -1.12, 0.9, 0.5, 0.3));
    S.add('bronzeGreen', new THREE.TorusGeometry(0.082, 0.022, 6, 16), composeMatrix(-1.88, 4.79, -0.82, 0.9, 0.4, 0.4));
    // hanging rod
    S.box('iron', 0.035, 1.25, 0.035, px, 5.56, pz - 0.05);
    S.add('brass', new THREE.TorusGeometry(0.09, 0.025, 6, 18), composeMatrix(px, 5.0, pz));
    // pot lathe profile
    const prof = [];
    for (let k = 0; k <= 12; k++) {
      const t = k / 12;
      const r = 0.15 + 0.13 * Math.sin(t * Math.PI) + 0.045 * t;
      prof.push(new THREE.Vector2(r, -0.22 + t * 0.46));
    }
    const pot = new THREE.LatheGeometry(prof, 24);
    S.add('bronzeGreen', pot, composeMatrix(px, py, pz));
    S.add('gold', new THREE.TorusGeometry(0.21, 0.028, 8, 28), composeMatrix(px, py + 0.24, pz, Math.PI / 2, 0, 0));
    S.add('gold', new THREE.TorusGeometry(0.175, 0.024, 8, 28), composeMatrix(px, py - 0.2, pz, Math.PI / 2, 0, 0));
    S.add('waterGlow', new THREE.CylinderGeometry(0.16, 0.16, 0.02, 20), composeMatrix(px, py + 0.2, pz));
    // curved spout
    const spout = tubeFromPoints([[px + 0.1, py - 0.06, pz + 0.1], [px + 0.22, py - 0.05, pz + 0.24], [px + 0.3, py - 0.16, pz + 0.34], [px + 0.31, py - 0.28, pz + 0.42], [px + 0.3, py - 0.38, pz + 0.45]], 0.052, 10, 24);
    S.add('bronzeGreen', spout, null);
    S.add('gold', new THREE.TorusGeometry(0.058, 0.018, 6, 16), composeMatrix(px + 0.28, py - 0.2, pz + 0.37, 0.7, 0.4, 0.2));
    potAnchor = new THREE.Vector3(px, py + 0.08, pz + 0.1);
    anchors.pingshui = potAnchor;
  }
  // --- floor return channel (water spills from the buckets and flows back to the pool) ---
  {
    addBeam(S, 'stoneDark', [-0.95, 0.94, 0.18], [-3.8, 0.94, -0.72], 0.46, 0.045);
    addBeam(S, 'waterGlow', [-0.98, 0.975, 0.17], [-3.8, 0.975, -0.72], 0.2, 0.022);
  }
  // --- camera-side support for the pavilion camshaft ---
  {
    const RP = CFG.report;
    S.add('brass', new THREE.CylinderGeometry(0.15, 0.15, 0.18, 18), composeMatrix(RP.x, 1.17, RP.z));
    S.add('brass', new THREE.CylinderGeometry(0.14, 0.14, 0.16, 18), composeMatrix(RP.x, 5.17, RP.z));
    // support rail to backwall of pavilion
    S.box('woodDark', 0.12, 0.12, 0.5, RP.x, 1.2, RP.z - 0.2);
  }
  S.build(root, M);

  /* ============================== anchors ============================== */
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  anchors.wheel = v3(...CFG.wheel.center);
  anchors.lift = v3(...CFG.lift.center);
  anchors.spoutTip = v3(-1.17, 4.34, -0.29);
  anchors.wheelTop = v3(CFG.wheel.center[0], CFG.wheel.center[1] + 1.5, CFG.wheel.center[2]);
  anchors.tianzhu = v3(CFG.shaft.x, 8.0, CFG.shaft.z);
  anchors.tianzhuGear = v3(CFG.shaft.x, 9.8, CFG.shaft.z);
  anchors.globe = v3(CFG.globe.center[0] + 1.1, CFG.globe.center[1], CFG.globe.center[2] + 0.2);
  anchors.armillary = v3(CFG.armillary.center[0] + 1.35, CFG.armillary.center[1] + 0.6, CFG.armillary.center[2]);
  anchors.cam = v3(CFG.report.x - 0.1, CFG.report.pivotY + 0.1, CFG.report.z);
  anchors.camLow = v3(CFG.report.x, 1.75, CFG.report.z);
  anchors.pavilionCenter = v3(CFG.report.x, 3.2, 1.6);
  anchors.pavilionTop = v3(CFG.report.x, 5.45, 1.24);
  anchors.pavilionSide = v3(CFG.report.x, 3.1, 1.24);
  // dynamic anchors (computed each frame in update)
  const dynamicAnchorDefs = {
    tianguan: () => {
      const t = mech.lever.translation(), q = mech.lever.rotation();
      const local = new THREE.Vector3(0.35, -0.36, 0.06).applyQuaternion(new THREE.Quaternion(q.x, q.y, q.z, q.w));
      return new THREE.Vector3(t.x + local.x, t.y + local.y, t.z + local.z);
    },
    tianheng: () => {
      const t = mech.lever.translation(), q = mech.lever.rotation();
      const local = new THREE.Vector3(1.28, 0.05, 0.1).applyQuaternion(new THREE.Quaternion(q.x, q.y, q.z, q.w));
      return new THREE.Vector3(t.x + local.x, t.y + local.y, t.z + local.z);
    },
    tiansuo: () => {
      const t = mech.latch.translation();
      return new THREE.Vector3(t.x, t.y - 1.02, t.z + 0.08);
    },
    bucket: () => {
      const j = mech.bucketUnderSpout >= 0 ? mech.bucketUnderSpout : 5;
      const p = mech._bucketLocal ? mech._bucketLocal(j) : { x: 1.0, y: 1.0, z: 0 };
      const c = mech.wheel.translation(), q = mech.wheel.rotation();
      const rel = new THREE.Vector3(p.x, p.y, p.z).applyQuaternion(new THREE.Quaternion(q.x, q.y, q.z, q.w));
      return new THREE.Vector3(c.x + rel.x, c.y + rel.y, c.z + rel.z + 0.25);
    },
    activePuppet: () => {
      let best = 0, bestZ = -1;
      for (let i = 0; i < 5; i++) {
        const z = mech.followers[i].translation().z;
        if (z > bestZ) { bestZ = z; best = i; }
      }
      // world position in front of the active floor
      return new THREE.Vector3(CFG.report.x, CFG.report.floorsY[best], 1.72);
    },
    camLobe: () => {
      const RP = CFG.report;
      let best = 0, bestZ = 999;
      for (let i = 0; i < 5; i++) {
        const z = mech.followers[i].translation().z;
        if (z > bestZ) { bestZ = z; best = i; }
      }
      return new THREE.Vector3(RP.x - 0.05, RP.floorsY[best], RP.z + 0.05);
    },
  };
  anchors.dynamic = dynamicAnchorDefs;

  /* ============================== water VFX ============================== */
  const water = new WaterParticles({ max: 380, glowTex });
  root.add(water.points);
  const tmpObj = new THREE.Object3D();
  let prevUnder = mech.bucketUnderSpout;
  let emitCarry = 0, liftCarry = 0, dumpCooldown = 0;
  const spoutV = new THREE.Vector3(-1.17, 4.34, -0.28);
  const liftTopV = new THREE.Vector3(-4.22, 3.82, -1.08);

  function updateWaterVFX(dt, time) {
    // continuous spout stream (deterministic emission rate, frame-rate independent)
    emitCarry += dt * 520;
    let n = Math.min(14, Math.floor(emitCarry));
    emitCarry -= n;
    for (let k = 0; k < n; k++) {
      const jx = (Math.random() - 0.5) * 0.035, jz = (Math.random() - 0.5) * 0.035;
      water.emit(spoutV.x + jx, spoutV.y + (Math.random() - 0.5) * 0.02, spoutV.z + jz,
        (Math.random() - 0.5) * 0.08, -0.55 - Math.random() * 0.25, (Math.random() - 0.5) * 0.05,
        0.34 + Math.random() * 0.08, 0.75 + Math.random() * 0.35);
    }
    // lift wheel splashing into the trough
    liftCarry += dt * 46;
    let ln = Math.min(4, Math.floor(liftCarry));
    liftCarry -= ln;
    for (let k = 0; k < ln; k++) {
      water.emit(liftTopV.x + (Math.random() - 0.5) * 0.22, liftTopV.y + (Math.random() - 0.5) * 0.08, liftTopV.z + (Math.random() - 0.5) * 0.18,
        0.2 + Math.random() * 0.2, -0.1 + Math.random() * 0.3, -0.25 - Math.random() * 0.2, 0.5 + Math.random() * 0.2, 0.55 + Math.random() * 0.25);
    }
    // dump burst when the spout bucket gets swapped (one per wheel beat)
    dumpCooldown -= dt;
    const under = mech.bucketUnderSpout;
    if (under !== prevUnder && under >= 0 && prevUnder >= 0 && dumpCooldown <= 0) {
      const j = prevUnder;
      const c = mech.wheel.translation(), q = mech.wheel.rotation();
      const rel = new THREE.Vector3(Math.cos(j * CFG.wheel.stepAngle) * 1.47, Math.sin(j * CFG.wheel.stepAngle) * 1.47, 0).applyQuaternion(new THREE.Quaternion(q.x, q.y, q.z, q.w));
      for (let k = 0; k < 16; k++) {
        water.emit(c.x + rel.x, c.y + rel.y, c.z + rel.z + (Math.random() - 0.5) * 0.12,
          (Math.random() - 0.3) * 0.5, 0.15 + Math.random() * 0.5, 0.25 * Math.random(), 0.55 + Math.random() * 0.25, 0.7 + Math.random() * 0.3);
      }
      dumpCooldown = 0.35;
    }
    prevUnder = under;
    // keep particles inside a reasonable region & advance
    water.update(dt);
  }

  /* ============================== per-frame sync ============================== */
  const qTmp = new THREE.Quaternion();
  function sync(dt, time) {
    const B = {
      wheel: mech.wheel, lever: mech.lever, latch: mech.latch, rod: mech.rod,
      drive: mech.drive, shaft: mech.shaft, lift: mech.lift, globe: mech.globe,
      arm: mech.arm, cam: mech.cam,
    };
    for (const k of Object.keys(B)) syncBody(dynamic[k], B[k]);
    for (let i = 0; i < 5; i++) {
      syncBody(dynamic.followers[i], mech.followers[i]);
      syncBody(dynamic.arms[i], mech.arms[i]);
    }
    // bucket water instances
    const wm = dynamic.wheel.userData.waterMesh;
    const W = CFG.wheel;
    const delta = 15 * DEG;
    for (let j = 0; j < W.bucketCount; j++) {
      const f = mech.buckets[j].fill;
      if (f < 0.02) {
        tmpObj.scale.set(0.0001, 0.0001, 0.0001);
      } else {
        const a = j * W.stepAngle;
        const gamma = a + delta;
        const qz = gamma - Math.PI / 2;
        const r = (W.bucketRadius - 0.04) + 0.0;
        const bx = Math.cos(a) * r, by = Math.sin(a) * r;
        // inside cup: local (0, -0.07 + water depth, 0)
        const cupY = -0.062 + 0.08 * f;
        const rx = -cupY * Math.sin(qz), ry = cupY * Math.cos(qz);
        tmpObj.position.set(bx + rx, by + ry, 0);
        tmpObj.quaternion.setFromAxisAngle(AX_Z, qz);
        tmpObj.scale.set(0.86 + 0.14 * f, 0.5 + 0.5 * f, 0.86 + 0.14 * f);
      }
      tmpObj.updateMatrix();
      wm.setMatrixAt(j, tmpObj.matrix);
    }
    wm.instanceMatrix.needsUpdate = true;
    updateWaterVFX(dt, time);
  }

  return { root, dynamic, anchors, sync, water };
}
