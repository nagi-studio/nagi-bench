// Binds the Rapier physics bodies to Three.js meshes and syncs transforms.
import * as THREE from 'three';
import { L } from '../sim/mechanism.js';

const WOOD = new THREE.MeshStandardMaterial({ color: 0x8a6134, roughness: 0.8 });
const WOOD_DARK = new THREE.MeshStandardMaterial({ color: 0x5a3d22, roughness: 0.85 });
const BRASS = new THREE.MeshStandardMaterial({ color: 0xc09a58, roughness: 0.3, metalness: 0.85 });
const BRASS_DARK = new THREE.MeshStandardMaterial({ color: 0x7d6236, roughness: 0.45, metalness: 0.8 });
const IRON = new THREE.MeshStandardMaterial({ color: 0x5c5f66, roughness: 0.5, metalness: 0.7 });
const COPPER = new THREE.MeshStandardMaterial({ color: 0x9a6a42, roughness: 0.4, metalness: 0.8 });
const FIGURE = new THREE.MeshStandardMaterial({ color: 0x8a5c9e, roughness: 0.8 });

function gearMesh({ teeth, r, depth, module = 0.055, mat = WOOD }) {
  const g = new THREE.Group();
  const rPin = module * 0.52;
  const root = r - rPin - 0.012;
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(root, root, depth, 28), mat);
  disk.rotation.x = Math.PI / 2;
  disk.castShadow = true; disk.receiveShadow = true;
  g.add(disk);
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, depth, 8);
  for (let k = 0; k < teeth; k++) {
    const a = k * Math.PI * 2 / teeth;
    const pin = new THREE.Mesh(pinGeo, mat);
    pin.rotation.x = Math.PI / 2;
    pin.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
    pin.castShadow = true;
    g.add(pin);
  }
  // hub
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, depth + 0.1, 10), IRON);
  hub.rotation.x = Math.PI / 2;
  g.add(hub);
  return g;
}

function camMesh({ lobes, lift, riseDeg = 80, dropDeg = 10, thickness = 0.07 }) {
  const g = new THREE.Group();
  const base = L.camBase;
  const disk = new THREE.Mesh(new THREE.CylinderGeometry(base, base, thickness, 24), IRON);
  disk.rotation.x = Math.PI / 2;
  disk.castShadow = true;
  g.add(disk);
  for (let i = 0; i < lobes; i++) {
    const a0 = i * Math.PI * 2 / lobes;
    const a1 = a0 + riseDeg * Math.PI / 180;
    const shape = new THREE.Shape();
    shape.moveTo(Math.cos(a0) * base * 0.9, Math.sin(a0) * base * 0.9);
    shape.lineTo(Math.cos(a1) * (base + lift), Math.sin(a1) * (base + lift));
    shape.lineTo(Math.cos(a1 + dropDeg * Math.PI / 180) * base * 0.9, Math.sin(a1 + dropDeg * Math.PI / 180) * base * 0.9);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
    geo.translate(0, 0, -thickness / 2);
    const lobe = new THREE.Mesh(geo, IRON);
    lobe.castShadow = true;
    g.add(lobe);
  }
  return g;
}

export function buildMechanism(scene, sim) {
  const bind = []; // {body, group}
  const root = new THREE.Group();
  scene.add(root);

  const link = (body, group) => {
    group.position.copy(body.translation());
    root.add(group);
    bind.push({ body, group });
    return group;
  };

  // ---- water wheel ----
  const wheel = new THREE.Group();
  {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.05, 10, 40), WOOD);
    rim.castShadow = true; wheel.add(rim);
    const rim2 = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.05, 10, 40), WOOD);
    rim2.position.z = 0.34; rim2.castShadow = true; wheel.add(rim2);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 14), WOOD_DARK);
    hub.rotation.x = Math.PI / 2; wheel.add(hub);
    // spokes
    for (let i = 0; i < 8; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.16, 6), WOOD);
      sp.position.z = 0.17;
      const a = i * Math.PI / 4;
      sp.position.x = Math.cos(a) * 0.58; sp.position.y = Math.sin(a) * 0.58;
      sp.rotation.z = a + Math.PI / 2;
      wheel.add(sp);
    }
    // buckets (open boxes)
    const bw = 0.30, bh = 0.26, bd = 0.5;
    const bucketGroup = new THREE.Group();
    for (let i = 0; i < L.buckets; i++) {
      const a = (90 + L.bucketPhaseDeg + i * 360 / L.buckets) * Math.PI / 180;
      const bg = new THREE.Group();
      const wall = new THREE.MeshStandardMaterial({ color: 0x93683a, roughness: 0.8, side: THREE.DoubleSide });
      const mk = (w, h, d, x, y, z) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wall);
        m.position.set(x, y, z); m.castShadow = true; bg.add(m);
      };
      mk(bw, 0.03, bd, 0, -bh / 2, 0);          // bottom
      mk(bw, bh, 0.03, 0, 0, -bd / 2);          // back
      mk(bw, bh, 0.03, 0, 0, bd / 2);           // front
      mk(0.03, bh, bd, -bw / 2, 0, 0);          // left
      mk(0.03, bh, bd, bw / 2, 0, 0);           // right
      // water surface inside (rises with fill)
      const ws = new THREE.Mesh(new THREE.PlaneGeometry(bw - 0.05, bd - 0.05),
        new THREE.MeshStandardMaterial({ color: 0x3f7fae, roughness: 0.15, transparent: true, opacity: 0.85 }));
      ws.rotation.x = -Math.PI / 2;
      ws.position.y = -bh / 2 + 0.02;
      ws.userData.isWater = true;
      bg.add(ws);
      bg.position.set(Math.cos(a) * L.bucketR, Math.sin(a) * L.bucketR, 0);
      bg.rotation.z = a - Math.PI / 2;
      bucketGroup.add(bg);
    }
    wheel.add(bucketGroup);
    wheel.userData.buckets = bucketGroup.children;
    // pin disk + pins (escapement ring, front)
    const pinDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.98, 0.04, 32), WOOD_DARK);
    pinDisk.rotation.x = Math.PI / 2; pinDisk.position.z = 0.30; wheel.add(pinDisk);
    const pinGeo = new THREE.CylinderGeometry(0.05, 0.05, L.pinLen, 8);
    for (let i = 0; i < L.buckets; i++) {
      const pa = (90 + L.pinPhaseDeg + i * 360 / L.buckets) * Math.PI / 180;
      const pin = new THREE.Mesh(pinGeo, BRASS);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(Math.cos(pa) * L.pinR, Math.sin(pa) * L.pinR, L.pinZ);
      pin.castShadow = true;
      wheel.add(pin);
    }
  }
  const wheelG = link(sim.bodies.wheel, wheel);

  // ---- escapement anchor (天衡) ----
  const anchor = new THREE.Group();
  {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.084, 0.1), WOOD_DARK);
    beam.position.set(0.03, 0, 0); beam.castShadow = true; anchor.add(beam);
    const bob = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 0.13), BRASS);
    bob.position.set(0.35, -0.03, 0); bob.castShadow = true; anchor.add(bob);
    // finger (matches the physics polygon)
    const shape = new THREE.Shape();
    shape.moveTo(0.085, -0.03); shape.lineTo(0.185, -0.03); shape.lineTo(0.185, -0.575); shape.lineTo(0.115, -0.575); shape.lineTo(0.085, -0.470);
    shape.closePath();
    const fg = new THREE.ExtrudeGeometry(shape, { depth: 0.09, bevelEnabled: false });
    fg.translate(0, 0, -0.045);
    const finger = new THREE.Mesh(fg, WOOD_DARK);
    finger.castShadow = true; anchor.add(finger);
    const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 10), IRON);
    pivot.rotation.x = Math.PI / 2; anchor.add(pivot);
  }
  link(sim.bodies.anchor, anchor);

  // ---- gears on shafts ----
  const mkShaft = (len, r = 0.05) => {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), IRON);
    s.rotation.x = Math.PI / 2;
    return s;
  };

  // S1: G1a + G1w + prism
  const s1 = new THREE.Group();
  s1.add(gearMesh({ teeth: L.g1a.teeth, r: L.g1a.r, depth: 0.16, mat: WOOD }));
  s1.children[0].position.z = L.g1a.z;
  const g1w = gearMesh({ teeth: L.g1w.teeth, r: L.g1w.r, depth: L.g1w.depth, mat: BRASS_DARK });
  g1w.position.z = L.g1w.z; s1.add(g1w);
  const shaft1 = mkShaft(2.2, 0.05); shaft1.position.z = 0.05; s1.add(shaft1);
  link(sim.bodies.s1, s1);

  // prism (时辰鼓) - 12-gon drum, hour characters on a canvas strip, rotates with S1
  const prism = new THREE.Group();
  {
    const chars = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#e8d9b0'; g.fillRect(0, 0, 1024, 128);
    g.font = 'bold 76px "AR PL UMing CN","AR PL UMing TW MBE","Noto Serif CJK SC","Songti SC",serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      g.fillStyle = i % 2 ? '#e0cfa4' : '#e8d9b0';
      g.fillRect(i * 85.3, 0, 85.4, 128);
      g.lineWidth = 4; g.strokeStyle = '#2a1806';
      g.strokeText(chars[i], i * 85.3 + 42.6, 70);
      g.fillStyle = '#3a2410';
      g.fillText(chars[i], i * 85.3 + 42.6, 70);
      g.strokeStyle = '#7a5a2a'; g.lineWidth = 3;
      g.strokeRect(i * 85.3 + 2, 4, 81.4, 120);
    }
    const tex = new THREE.CanvasTexture(c);
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(L.prism.r, L.prism.r, L.prism.len, 12, 1, false),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 })
    );
    body.rotation.x = Math.PI / 2;      // axis along Z (matches S1)
    body.rotation.y = Math.PI / 12;
    body.castShadow = true;
    body.position.z = L.prism.z;        // local offset on S1's shaft
    prism.add(body);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, L.prism.len + 0.2, 8), IRON);
    cap.rotation.x = Math.PI / 2; cap.position.z = L.prism.z; prism.add(cap);
    link(sim.bodies.s1, prism);
  }

  // S7: G7a + P7
  const s7 = new THREE.Group();
  const g7a = gearMesh({ teeth: L.g7a.teeth, r: L.g7a.r, depth: 0.14, module: 0.04, mat: BRASS_DARK });
  g7a.position.z = L.g7a.z; s7.add(g7a);
  const p7 = gearMesh({ teeth: L.p7.teeth, r: L.p7.r, depth: 0.14, module: 0.04, mat: BRASS });
  p7.position.z = L.p7.z; s7.add(p7);
  const shaft7 = mkShaft(0.4, 0.045); shaft7.position.z = -0.81; s7.add(shaft7);
  link(sim.bodies.s7, s7);

  // S2: crown + shaft + globe + armillary
  const s2 = new THREE.Group();
  {
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.09, 24), BRASS_DARK);
    disk.position.y = 0.10; disk.castShadow = true; s2.add(disk);
    const pegGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.38, 8);
    for (let k = 0; k < L.crown.pegs; k++) {
      const a = k * Math.PI * 2 / L.crown.pegs;
      const peg = new THREE.Mesh(pegGeo, BRASS);
      peg.position.set(Math.cos(a) * L.crown.r, -0.13, Math.sin(a) * L.crown.r);
      s2.add(peg);
    }
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 5.4, 10), IRON);
    shaft.position.y = 2.6; s2.add(shaft);
    // globe (浑象) with painted stars
    const gc = document.createElement('canvas'); gc.width = 512; gc.height = 256;
    const gg = gc.getContext('2d');
    gg.fillStyle = '#1b2340'; gg.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 260; i++) {
      gg.fillStyle = `rgba(255,244,214,${0.4 + Math.random() * 0.6})`;
      gg.beginPath(); gg.arc(Math.random() * 512, Math.random() * 256, Math.random() * 1.6 + 0.4, 0, 7); gg.fill();
    }
    gg.strokeStyle = 'rgba(160,180,230,0.3)';
    for (let i = 0; i < 6; i++) { gg.beginPath(); gg.moveTo(0, i * 43); gg.lineTo(512, i * 43); gg.stroke(); }
    const gtex = new THREE.CanvasTexture(gc);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 18), new THREE.MeshStandardMaterial({ map: gtex, roughness: 0.7 }));
    globe.position.y = 4.1; globe.castShadow = true; s2.add(globe);
    // armillary sphere
    const arm = new THREE.Group();
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.03, 8, 40), BRASS);
    arm.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.025, 8, 40), BRASS);
    ring2.rotation.x = Math.PI / 2; ring2.rotation.z = 0.4; arm.add(ring2);
    const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.022, 8, 40), BRASS);
    ring3.rotation.y = Math.PI / 2; ring3.rotation.x = 0.5; arm.add(ring3);
    const axis = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 8), BRASS);
    axis.rotation.z = 0.41; arm.add(axis);
    arm.position.y = 5.4;
    s2.add(arm);
  }
  link(sim.bodies.s2, s2);

  // S4
  const s4 = new THREE.Group();
  const g4a = gearMesh({ teeth: L.g4a.teeth, r: L.g4a.r, depth: 0.14, mat: BRASS_DARK });
  g4a.position.z = L.g4a.z; s4.add(g4a);
  const g4b = gearMesh({ teeth: L.g4b.teeth, r: L.g4b.r, depth: 0.14, mat: WOOD });
  g4b.position.z = L.g4b.z; s4.add(g4b);
  const shaft4 = mkShaft(0.5, 0.05); shaft4.position.z = -0.85; s4.add(shaft4);
  link(sim.bodies.s4, s4);

  // S3: G3 + cams
  const s3 = new THREE.Group();
  const g3 = gearMesh({ teeth: L.g3.teeth, r: L.g3.r, depth: 0.14, mat: BRASS_DARK });
  g3.position.z = L.g3.z; s3.add(g3);
  const shaft3 = mkShaft(2.1, 0.045); shaft3.position.z = -0.05; s3.add(shaft3);
  const camM = camMesh({ lobes: 4, lift: 0.15 });
  camM.position.z = 0.15; s3.add(camM);
  const camB = camMesh({ lobes: 4, lift: 0.15 });
  camB.position.z = 0.75; s3.add(camB);
  const camC = camMesh({ lobes: 4, lift: 0.15 });
  camC.position.z = 0.90; s3.add(camC);
  link(sim.bodies.s3, s3);

  // drum follower rod + hammer
  const rodDrum = new THREE.Group();
  {
    const len = (L.hammerDrumPivot.y - 0.055) - (L.s3.y + L.camBase + 0.05);
    const bottomY = L.s3.y + L.camBase + 0.05;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, len, 8), WOOD_DARK);
    bar.position.y = bottomY + len / 2; rodDrum.add(bar);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.036, 0.12), IRON);
    pad.position.y = bottomY; rodDrum.add(pad);
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.1), IRON);
    top.position.y = L.hammerDrumPivot.y - 0.055; rodDrum.add(top);
  }
  link(sim.bodies.rodDrum, rodDrum);

  const hammerDrum = new THREE.Group();
  {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.06), WOOD_DARK);
    arm.position.set(-0.30, 0, 0); arm.castShadow = true; hammerDrum.add(arm);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.72, 8), WOOD_DARK);
    stem.position.set(0, -0.36, 0); hammerDrum.add(stem);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, 0.11), IRON);
    head.position.set(0.01, -0.75, 0); head.castShadow = true; hammerDrum.add(head);
    const pivot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 8), BRASS);
    pivot.rotation.x = Math.PI / 2; hammerDrum.add(pivot);
  }
  link(sim.bodies.hammerDrum, hammerDrum);

  // drum (static, axis X)
  const drum = new THREE.Group();
  {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.4, 20), new THREE.MeshStandardMaterial({ color: 0xa0442f, roughness: 0.6 }));
    body.rotation.z = Math.PI / 2; body.castShadow = true; drum.add(body);
    const headF = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.03, 20), new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.9 }));
    headF.rotation.z = Math.PI / 2; headF.position.x = -0.2; drum.add(headF);
    for (const dx of [-0.18, 0.18]) {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.02, 6, 24), BRASS_DARK);
      hoop.rotation.y = Math.PI / 2; hoop.position.x = dx; drum.add(hoop);
    }
  }
  link(sim.bodies.frame, drum);
  // place the static drum mesh at the drum location
  drum.position.set(L.drum.x, L.drum.y, L.drum.z);

  // bell (visual, hangs and can be nudged)
  const bellG = new THREE.Group();
  {
    const prof = [[0.02, 0.05], [0.13, 0.02], [0.19, -0.1], [0.22, -0.24], [0.225, -0.33], [0.18, -0.37], [0.04, -0.37]];
    const pts = prof.map(([r, y]) => new THREE.Vector2(r, y));
    const bell = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), new THREE.MeshStandardMaterial({ color: 0xb08a4f, roughness: 0.3, metalness: 0.9 }));
    bell.castShadow = true; bellG.add(bell);
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.08, 0.08), WOOD_DARK);
    yoke.position.y = 0.1; bellG.add(yoke);
  }
  link(sim.bodies.bell, bellG);
  bellG.position.set(L.bellPivot.x, L.bellPivot.y, L.bellPivot.z);

  // drummer figure (木人) - parented near the drum, bobbing is from physics of hammer; body decorative
  const figure = new THREE.Group();
  {
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 0.5, 10), FIGURE);
    robe.position.y = 0.25; robe.castShadow = true; figure.add(robe);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd8b58e, roughness: 0.8 }));
    head.position.y = 0.58; figure.add(head);
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.11, 0.1, 8), new THREE.MeshStandardMaterial({ color: 0x222222 }));
    hat.position.y = 0.68; figure.add(hat);
  }
  figure.position.set(1.55, 5.2, 0.15);
  root.add(figure);

  // store wheel buckets water meshes for FX
  const bucketMeshes = wheel.userData.buckets;

  function sync() {
    for (const { body, group, extraRot } of bind) {
      const t = body.translation();
      group.position.set(t.x, t.y, t.z);
      const q = body.rotation();
      group.quaternion.set(q.x, q.y, q.z, q.w);
    }
  }

  return { root, sync, wheelG, bucketMeshes, drum, bellG, prism };
}
