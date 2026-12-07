// Water FX: spout stream into the filling bucket, per-bucket water levels, and
// spill streams at the dump zone. Visual only; all motion derives from sim state.
import * as THREE from 'three';
import { L } from '../sim/mechanism.js';

export function buildWater(scene, sim, bucketMeshes) {
  const g = new THREE.Group();
  scene.add(g);
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x5aa7d8, roughness: 0.08, transparent: true, opacity: 0.85, emissive: 0x1a3a55, emissiveIntensity: 0.6 });

  // per-bucket water level planes (inside each bucket group)
  const levels = [];
  for (const bg of bucketMeshes) {
    const ws = bg.children.find((c) => c.userData.isWater);
    if (ws) { ws.material = waterMat; levels.push({ bg, ws }); }
  }

  // spout stream (stretches from spout to the fill bucket)
  const stream = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1, 8, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x6fc0ff }));
  stream.visible = false;
  g.add(stream);
  // stream particles
  const dropN = 40;
  const dropPos = new Float32Array(dropN * 3);
  const dropGeo = new THREE.BufferGeometry();
  dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPos, 3));
  const drops = new THREE.Points(dropGeo, new THREE.PointsMaterial({ color: 0x7ab8e0, size: 0.06, transparent: true, opacity: 0.8 }));
  drops.visible = false;
  g.add(drops);
  const dropVel = new Float32Array(dropN);

  // spill streams at the dump zone (a short pour from each dumping bucket)
  const spills = [];
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1, 6, 1, true), waterMat);
    s.visible = false; g.add(s);
    spills.push(s);
  }

  // tank overflow trickle (from the tank's side, constant)
  const overflow = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.7, 6, 1, true), waterMat);
  overflow.position.set(-1.95, 4.72, 0.45);
  overflow.visible = false;
  g.add(overflow);

  const spoutTip = new THREE.Vector3(0.47, 4.74, 0.1); // end of the spout channel

  function update(dt) {
    const st = sim.state;
    // bucket water levels
    for (let i = 0; i < levels.length; i++) {
      const lvl = st.water[i] / L.bucketCap;
      const ws = levels[i].ws;
      ws.visible = lvl > 0.02;
      ws.scale.set(1, 1, Math.max(0.05, lvl));
      ws.position.y = -0.13 + 0.12 * lvl;
      ws.material.opacity = 0.55 + 0.4 * lvl;
    }

    const up = new THREE.Vector3(0, 1, 0);
    const dir = new THREE.Vector3();

    // tank overflow trickle (constant while the valve is open)
    overflow.visible = st.valveOpen;
    if (st.valveOpen) {
      overflow.scale.y = 0.5 + Math.sin(performance.now() * 0.01) * 0.06;
    }

    // spout stream to fill bucket
    const fi = st.fillIndex;
    if (st.valveOpen && fi >= 0 && st.water[fi] < L.bucketCap) {
      const bw = sim.bucketWorld(fi);
      stream.visible = true;
      const target = new THREE.Vector3(bw.x, bw.y + 0.05, 0.1);
      dir.subVectors(target, spoutTip);
      const len = dir.length();
      stream.position.copy(spoutTip).addScaledVector(dir, 0.5);
      stream.scale.set(1, len, 1);
      stream.quaternion.setFromUnitVectors(up, dir.clone().normalize());
      // particles
      drops.visible = true;
      for (let i = 0; i < dropN; i++) {
        const t = (i / dropN + performance.now() * 0.0012) % 1;
        dropPos[i * 3] = spoutTip.x + (target.x - spoutTip.x) * t + (Math.random() - 0.5) * 0.03;
        dropPos[i * 3 + 1] = spoutTip.y + (target.y - spoutTip.y) * t;
        dropPos[i * 3 + 2] = spoutTip.z + (target.z - spoutTip.z) * t + (Math.random() - 0.5) * 0.03;
      }
      dropGeo.attributes.position.needsUpdate = true;
    } else {
      stream.visible = false; drops.visible = false;
    }

    // spill streams from dumping buckets
    let si = 0;
    for (const bi of st.dumping) {
      if (si >= spills.length) break;
      const bw = sim.bucketWorld(bi);
      const s = spills[si++];
      s.visible = true;
      const top = new THREE.Vector3(bw.x + 0.1, bw.y - 0.02, 0.15);
      const bot = new THREE.Vector3(0.78, 4.05, 0.12); // drain chute
      dir.subVectors(bot, top);
      s.position.copy(top).addScaledVector(dir, 0.5);
      s.scale.set(1, dir.length(), 1);
      s.quaternion.setFromUnitVectors(up, dir.clone().normalize());
    }
    for (; si < spills.length; si++) spills[si].visible = false;
  }

  return { update };
}
