// Procedural Song-style tower: stone base, timber columns, cutaway front so the
// mechanism is visible, curved hip roofs. All geometry generated at runtime.
import * as THREE from 'three';

const WOOD = new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.8, metalness: 0.05 });
const WOOD_DARK = new THREE.MeshStandardMaterial({ color: 0x4e3520, roughness: 0.85 });
const RED = new THREE.MeshStandardMaterial({ color: 0x9e3527, roughness: 0.75 });
const PLASTER = new THREE.MeshStandardMaterial({ color: 0xcbb89a, roughness: 0.95 });
const TILE = new THREE.MeshStandardMaterial({ color: 0x3c4a5c, roughness: 0.7, metalness: 0.15 });
const TILE_DARK = new THREE.MeshStandardMaterial({ color: 0x2c3844, roughness: 0.75 });
const BRASS = new THREE.MeshStandardMaterial({ color: 0xb08a4f, roughness: 0.35, metalness: 0.85 });

function box(w, h, d, mat, x, y, z, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = cast; m.receiveShadow = true;
  return m;
}

// curved hip roof: a profile swept with rising eave corners
function hipRoof(w, d, h, mat) {
  const g = new THREE.Group();
  const seg = 10;
  const shape = new THREE.Shape();
  // concave slope profile
  shape.moveTo(-w / 2, 0);
  shape.quadraticCurveTo(-w * 0.16, h * 0.82, 0, h);
  shape.quadraticCurveTo(w * 0.16, h * 0.82, w / 2, 0);
  shape.lineTo(w / 2 - 0.05, -0.02);
  shape.quadraticCurveTo(0, h - 0.16, -w / 2 + 0.05, -0.02);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: seg });
  geo.translate(0, 0, -d / 2);
  // taper the depth toward the ridge and lift eave corners (warp)
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const t = Math.min(1, Math.abs(z) / (d / 2));
    pos.setX(i, x * (1 - 0.28 * t * t));
    pos.setY(i, y + 0.22 * t * t * (h / 0.9));
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  g.add(m);
  // ridge beam
  const ridge = box(0.16, 0.14, d * 0.62, TILE_DARK, 0, h + 0.02, 0);
  g.add(ridge);
  return g;
}

function bracketSet(parent, x, y, z) {
  // simplified dougong: 3 stacked shrinking blocks
  for (let i = 0; i < 3; i++) {
    const s = 0.34 - i * 0.09;
    parent.add(box(s, 0.06, s, WOOD_DARK, x, y + i * 0.09, z));
  }
}

export function buildTower(scene) {
  const t = new THREE.Group();
  const F = {}; // named anchors for labels

  // ---------- floor 1: wheel room (y .5 - 5.2) ----------
  const y0 = 0.5, y1 = 5.2;
  // corner columns
  const cx = 2.5, cz = 2.1;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, y1 - y0, 10), RED);
    col.position.set(sx * cx, (y0 + y1) / 2, sz * cz);
    col.castShadow = true; col.receiveShadow = true;
    t.add(col);
    bracketSet(t, sx * cx, y1 - 0.42, sz * cz);
  }
  // intermediate front columns (flanking the cutaway opening)
  for (const sx of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, y1 - y0, 8), RED);
    col.position.set(sx * 0.9, (y0 + y1) / 2, cz);
    col.castShadow = true;
    t.add(col);
  }
  // beams
  t.add(box(cx * 2 + 0.3, 0.22, 0.24, WOOD, 0, y1 - 0.1, cz));
  t.add(box(cx * 2 + 0.3, 0.22, 0.24, WOOD, 0, y1 - 0.1, -cz));
  t.add(box(0.24, 0.22, cz * 2, WOOD, cx, y1 - 0.1, 0));
  t.add(box(0.24, 0.22, cz * 2, WOOD, -cx, y1 - 0.1, 0));
  // back + side walls (plaster with timber frame), front open
  t.add(box(cx * 2, y1 - y0 - 0.4, 0.16, PLASTER, 0, (y0 + y1) / 2 - 0.1, -cz));
  t.add(box(0.16, y1 - y0 - 0.4, cz * 2, PLASTER, -cx, (y0 + y1) / 2 - 0.1, 0));
  t.add(box(0.16, y1 - y0 - 0.4, cz * 2, PLASTER, cx, (y0 + y1) / 2 - 0.1, 0));
  // low front parapet (below the cutaway opening)
  t.add(box(cx * 2, 0.5, 0.14, WOOD, 0, y0 + 0.25, cz));
  // floor slab (planks)
  t.add(box(cx * 2, 0.14, cz * 2, WOOD_DARK, 0, y1, 0));
  // name plaque
  F.plaque = new THREE.Vector3(0, y1 - 0.5, cz + 0.02);

  // ---------- floor 2: jack room (y 5.2 - 7.4), smaller ----------
  const y2 = 7.4;
  const c2x = 2.0, c2z = 1.75;
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, y2 - y1, 10), RED);
    col.position.set(sx * c2x, (y1 + y2) / 2, sz * c2z);
    col.castShadow = true;
    t.add(col);
    bracketSet(t, sx * c2x, y2 - 0.4, sz * c2z);
  }
  t.add(box(c2x * 2, 0.2, 0.22, WOOD, 0, y2 - 0.08, c2z));
  t.add(box(c2x * 2, 0.2, 0.22, WOOD, 0, y2 - 0.08, -c2z));
  t.add(box(0.22, 0.2, c2z * 2, WOOD, c2x, y2 - 0.08, 0));
  t.add(box(0.22, 0.2, c2z * 2, WOOD, -c2x, y2 - 0.08, 0));
  t.add(box(c2x * 2, y2 - y1 - 0.4, 0.15, PLASTER, 0, (y1 + y2) / 2 - 0.1, -c2z));
  t.add(box(0.15, y2 - y1 - 0.4, c2z * 2, PLASTER, -c2x, (y1 + y2) / 2 - 0.1, 0));
  t.add(box(0.15, y2 - y1 - 0.4, c2z * 2, PLASTER, c2x, (y1 + y2) / 2 - 0.1, 0));
  t.add(box(c2x * 2, 0.5, 0.13, WOOD, 0, y1 + 0.25, c2z));
  // railings on floor-2 front balcony
  for (let i = -3; i <= 3; i++) t.add(box(0.05, 0.4, 0.05, WOOD, i * 0.55, y1 + 0.7, c2z + 0.02));
  t.add(box(c2x * 2, 0.06, 0.06, WOOD, 0, y1 + 0.9, c2z + 0.02));

  // ---------- roof 1 (over floor 2, at y2) ----------
  const roof1 = hipRoof(5.6, 5.0, 1.15, TILE);
  roof1.position.set(0, y2 + 0.05, 0);
  t.add(roof1);

  // ---------- roof platform (平坐) with exposed armillary mast above ----------
  const y3 = 9.2;
  // posts around the platform
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, y3 - y2, 8), RED);
    col.position.set(sx * 1.5, (y2 + y3) / 2, sz * 1.3);
    col.castShadow = true;
    t.add(col);
  }
  // platform floor
  t.add(box(4.4, 0.12, 3.8, WOOD_DARK, 0, y2 + 0.3, 0));
  // railings
  for (let i = -4; i <= 4; i++) t.add(box(0.05, 0.36, 0.05, WOOD, i * 0.5, y2 + 0.62, 1.78));
  t.add(box(4.4, 0.05, 0.05, WOOD, 0, y2 + 0.8, 1.78));
  // small central canopy roof on four corner posts (frames the armillary, open center)
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.4, 8), RED);
    col.position.set(sx * 1.7, y3 + 0.7, sz * 1.45);
    col.castShadow = true;
    t.add(col);
  }
  const canopy = hipRoof(4.9, 4.2, 0.95, TILE);
  canopy.position.set(0, y3 + 1.45, 0);
  t.add(canopy);

  // ---------- water tank (平水壶) on floor 1, upper-left ----------
  const tank = new THREE.Group();
  const tankBody = box(1.15, 0.6, 0.7, new THREE.MeshStandardMaterial({ color: 0x6e5a3a, roughness: 0.5, metalness: 0.6 }), 0, 0, 0);
  tank.add(tankBody);
  const tankWater = box(1.05, 0.06, 0.6, new THREE.MeshStandardMaterial({ color: 0x3f7fae, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.9 }), 0, 0.22, 0);
  tank.add(tankWater);
  // spout channel to the fill point
  const chan = box(1.9, 0.1, 0.14, WOOD_DARK, 0.9, -0.18, 0);
  tank.add(chan);
  const spout = box(0.12, 0.16, 0.12, WOOD_DARK, 1.82, -0.28, 0);
  tank.add(spout);
  tank.position.set(-1.35, 5.05, 0.1);
  t.add(tank);
  F.tank = new THREE.Vector3(-1.35, 5.35, 0.1);
  F.spout = new THREE.Vector3(0.47, 4.72, 0.1);

  // drain chute under the dump zone
  const chute = box(0.5, 0.06, 0.5, WOOD_DARK, 0.78, 3.95, 0.1);
  chute.rotation.z = -0.5;
  t.add(chute);

  // floor labels (small plaques) - drawn on canvas
  function label(text, x, y, z, w = 0.9) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 80;
    const g = c.getContext('2d');
    g.fillStyle = '#2b1d12'; g.fillRect(0, 0, 256, 80);
    g.strokeStyle = '#8a6a3a'; g.lineWidth = 5; g.strokeRect(5, 5, 246, 70);
    g.fillStyle = '#e8cf9a'; g.font = '40px "AR PL UMing CN","AR PL UMing TW MBE","Noto Serif CJK SC","Songti SC",serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 128, 44);
    const tex = new THREE.CanvasTexture(c);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.31), new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
    m.position.set(x, y, z);
    return m;
  }
  const lab1 = label('枢轮室', 0, 4.95, 2.12, 1.1);
  t.add(lab1);
  const lab2 = label('报时层', 0, 7.28, 1.78, 1.0);
  t.add(lab2);

  // red lanterns
  for (const [lx, ly] of [[-2.2, 4.7], [2.2, 4.7]]) {
    const lg = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshStandardMaterial({ color: 0xd8402a, roughness: 0.5, emissive: 0x551505, emissiveIntensity: 0.7 }));
    body.scale.y = 0.85;
    lg.add(body);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.06, 8), WOOD_DARK);
    cap.position.y = 0.2; lg.add(cap);
    lg.position.set(lx, ly, 1.9);
    t.add(lg);
  }

  scene.add(t);
  return F;
}
