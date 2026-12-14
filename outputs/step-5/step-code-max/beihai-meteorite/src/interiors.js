import * as THREE from 'three';
import { addBox, addVoxel, addInteriorLights, pointLight, material, makeMeteorite, panelTexture, hash } from './world.js';
import { makeZhang, makeCollector, makeFather, attachPistol, pose, idle } from './figures.js';
import { makeEarth } from './world.js';

function cabinet(parent, x, z, rotation = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = rotation;
  addBox(g, [2.0, 0.18, 0.7], [0, 0.15, 0], 0x2c2119);
  addBox(g, [2.0, 0.14, 0.7], [0, 3.35, 0], 0x2c2119);
  addBox(g, [0.12, 3.2, 0.7], [-0.94, 1.75, 0], 0x382b20);
  addBox(g, [0.12, 3.2, 0.7], [0.94, 1.75, 0], 0x382b20);
  addBox(g, [1.76, 3.0, 0.04], [0, 1.75, 0.33], 0x9bb3ae, { material: { transparent: true, opacity: 0.12, roughness: 0.1, metalness: 0.1 }, castShadow: false });
  for (let level = 0; level < 3; level++) {
    const y = 0.55 + level * 0.92;
    addBox(g, [1.8, 0.08, 0.58], [0, y - 0.20, 0], 0x493628);
    addBox(g, [1.55, 0.035, 0.18], [0, y - 0.13, 0.19], 0xffe0a1, { basic: true, castShadow: false });
    for (let r = 0; r < 3; r++) {
      const rock = makeMeteorite(0.18 + hash(level, r, x) * 0.15, level * 7 + r + x);
      rock.position.set(-0.55 + r * 0.55, y, 0.02);
      rock.rotation.set(hash(r, x) * 2, hash(r, level) * 2, hash(x, r) * 2);
      g.add(rock);
    }
    if (level === 1) {
      const light = new THREE.PointLight(0xffd49a, 0.85, 3.2, 2);
      light.position.set(0, y + 0.15, 0.32); g.add(light);
    }
  }
  parent.add(g);
  return g;
}

export function buildCollectionRoom() {
  const group = new THREE.Group();
  addInteriorLights(group, true);
  addBox(group, [12, 0.25, 9], [0, -0.15, 0], 0x3c2e23);
  addBox(group, [12, 4.8, 0.3], [0, 2.35, -4.35], 0x504334);
  addBox(group, [0.3, 4.8, 9], [-5.85, 2.35, 0], 0x42382d);
  addBox(group, [0.3, 4.8, 9], [5.85, 2.35, 0], 0x42382d);
  for (let x = -5; x <= 5; x += 1) addBox(group, [0.035, 0.02, 8.5], [x, 0, 0], 0x251d17, { castShadow: false });
  for (let z = -4; z <= 4; z += 1) addBox(group, [11.5, 0.02, 0.035], [0, 0, z], 0x251d17, { castShadow: false });
  cabinet(group, -3.8, -3.9);
  cabinet(group, -1.3, -3.9);
  cabinet(group, 1.2, -3.9);
  cabinet(group, 3.7, -3.9);
  cabinet(group, -5.35, -1.8, Math.PI / 2);
  cabinet(group, 5.35, -1.8, -Math.PI / 2);

  const desk = new THREE.Group(); desk.position.set(0, 0, -0.4);
  addBox(desk, [4.2, 0.22, 1.6], [0, 1.05, 0], 0x5a3c27);
  for (const x of [-1.75, 1.75]) for (const z of [-0.58, 0.58]) addBox(desk, [0.18, 1.05, 0.18], [x, 0.5, z], 0x38271c);
  addBox(desk, [2.8, 0.06, 0.8], [0, 1.2, -0.1], 0x233b38, { material: { roughness: 0.55 } });
  addBox(desk, [0.45, 0.12, 0.3], [0.6, 1.3, 0], 0x8f744c);
  addBox(desk, [0.1, 0.5, 0.1], [0.6, 1.55, 0], 0x3a3026, { rotation: [0, 0, -0.35] });
  addBox(desk, [0.4, 0.06, 0.06], [0.5, 1.77, 0], 0x2a2420, { rotation: [0, 0, -0.35] });
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.22, 8), material(0xd6c9a8));
  cup.position.set(-0.8, 1.3, 0.35); desk.add(cup);
  const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 8), material(0x5e3b20));
  tea.position.set(-0.8, 1.415, 0.35); desk.add(tea);
  group.add(desk);
  const dealRocks = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const rock = makeMeteorite(0.34 + i * 0.025, 51 + i);
    rock.position.set(-0.25 + i * 0.42, 1.25, 0.12 + (i % 2) * 0.12);
    rock.rotation.set(i * 0.4, i * 0.8, i * 0.25);
    dealRocks.add(rock);
  }
  dealRocks.visible = false;
  group.add(dealRocks);

  const safe = new THREE.Group(); safe.position.set(4.6, 0, -3.3);
  addBox(safe, [1.4, 1.7, 1.0], [0, 0.85, 0], 0x30383a, { material: { metalness: 0.55, roughness: 0.55 } });
  addBox(safe, [1.15, 1.45, 0.05], [0, 0.85, 0.53], 0x485357, { material: { metalness: 0.55 } });
  addBox(safe, [0.18, 0.18, 0.08], [0.35, 0.9, 0.59], 0xb29b67, { material: { metalness: 0.7 } });
  group.add(safe);
  pointLight(group, 0xffc982, 20, 8, [0, 3.8, 1.5]);

  const collector = makeCollector(); collector.root.position.set(-1.6, 0, -1.6); collector.root.rotation.y = 0.18;
  const zhang = makeZhang(); zhang.root.position.set(1.5, 0, 1.5); zhang.root.rotation.y = Math.PI - 0.25;
  group.add(collector.root, zhang.root);
  return { group, collector, zhang, desk, cup, dealRocks };
}

export function buildWorkshop() {
  const group = new THREE.Group();
  addInteriorLights(group, false);
  addBox(group, [11, 0.25, 8], [0, -0.15, 0], 0x30383a);
  addBox(group, [11, 4.5, 0.3], [0, 2.2, -3.9], 0x384348);
  addBox(group, [0.3, 4.5, 8], [-5.4, 2.2, 0], 0x303b40);
  for (let i = 0; i < 5; i++) addBox(group, [0.05, 0.02, 7.5], [-4 + i * 2, 0, 0], 0x171e21, { castShadow: false });
  const machine = new THREE.Group(); machine.position.set(-0.5, 0, -0.8);
  addBox(machine, [4.4, 1.0, 2.5], [0, 0.5, 0], 0x46575d, { material: { metalness: 0.4, roughness: 0.55 } });
  addBox(machine, [3.8, 1.7, 1.5], [0, 1.65, -0.35], 0x697a7e, { material: { metalness: 0.4, roughness: 0.5 } });
  addBox(machine, [2.8, 0.9, 0.08], [0, 1.8, 0.44], 0x18262c, { material: { map: panelTexture('#16262d', '#7aa5ae', 'CNC / 036'), roughness: 0.45 } });
  addBox(machine, [3.6, 0.22, 1.9], [0, 1.05, 0], 0x222c30, { material: { metalness: 0.55 } });
  const spindle = addBox(machine, [0.24, 0.55, 0.24], [0, 1.35, 0.2], 0xb6c3c1, { material: { metalness: 0.8, roughness: 0.3 } });
  const bit = addBox(machine, [0.08, 0.42, 0.08], [0, 0.96, 0.2], 0xd0b36d, { material: { metalness: 0.8, roughness: 0.25 } });
  const stock = makeMeteorite(0.35, 7); stock.position.set(0, 1.2, 0.52); stock.rotation.z = Math.PI / 2; machine.add(stock);
  group.add(machine);

  const tray = new THREE.Group(); tray.position.set(2.5, 1.05, 1.6);
  addBox(tray, [2.3, 0.12, 1.4], [0, 0, 0], 0x222a2c, { material: { metalness: 0.45 } });
  for (let i = 0; i < 36; i++) {
    const piece = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 6), material(i % 4 === 0 ? 0x6d6659 : 0x3a3f3e, { metalness: 0.65, roughness: 0.48 }));
    piece.rotation.z = Math.PI / 2;
    piece.position.set(-0.9 + (i % 9) * 0.22, 0.11, -0.42 + Math.floor(i / 9) * 0.28);
    tray.add(piece);
  }
  group.add(tray);
  const zhang = makeZhang(); zhang.root.position.set(3.4, 0, 0.2); zhang.root.rotation.y = -Math.PI / 2;
  group.add(zhang.root);
  pointLight(group, 0xa9d8e4, 16, 8, [-1, 3.8, 1]);
  return { group, machine, spindle, bit, stock, tray, zhang };
}

export function buildBasement() {
  const group = new THREE.Group();
  addInteriorLights(group, false);
  addBox(group, [7.5, 0.25, 6.5], [0, -0.15, 0], 0x282b29);
  addBox(group, [7.5, 4.0, 0.35], [0, 2, -3.1], 0x353632);
  addBox(group, [0.35, 4.0, 6.5], [-3.6, 2, 0], 0x2e302d);
  addBox(group, [0.35, 4.0, 6.5], [3.6, 2, 0], 0x2e302d);
  const table = new THREE.Group(); table.position.set(0, 0, 0.1);
  addBox(table, [4.3, 0.20, 1.8], [0, 1.0, 0], 0x544332);
  for (const x of [-1.8, 1.8]) for (const z of [-0.65, 0.65]) addBox(table, [0.18, 1.0, 0.18], [x, 0.5, z], 0x352a22);
  addBox(table, [1.8, 0.035, 0.9], [-0.65, 1.13, 0], 0x263c3c);
  for (let i = 0; i < 12; i++) {
    const round = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.22, 8), material(0xb39154, { metalness: 0.7, roughness: 0.4 }));
    round.rotation.z = Math.PI / 2; round.position.set(-1.35 + (i % 6) * 0.18, 1.18, -0.2 + Math.floor(i / 6) * 0.35); table.add(round);
  }
  addBox(table, [0.55, 0.08, 0.18], [0.9, 1.17, 0.28], 0x6a7371, { rotation: [0, 0.4, 0], material: { metalness: 0.8 } });
  group.add(table);
  const bag = new THREE.Group(); bag.position.set(0, 1.15, -1.6);
  addBox(bag, [1.4, 1.15, 0.35], [0, 0, 0], 0xb8b3a0, { material: { roughness: 1 } });
  for (let i = 0; i < 5; i++) addBox(bag, [0.055, 0.055, 0.03], [-0.45 + i * 0.22, 0.1 + (i % 2) * 0.12, 0.19], 0x282925, { basic: true, castShadow: false });
  group.add(bag);
  const beef = addBox(group, [1.1, 0.55, 0.55], [0, 1.42, -0.5], 0x7e2e2b, { material: { roughness: 0.68 } });
  const zhang = makeZhang(); zhang.root.position.set(2.1, 0, 1.65); zhang.root.rotation.y = Math.PI - 0.45;
  attachPistol(zhang, 1.15);
  group.add(zhang.root);
  pointLight(group, 0xffc783, 22, 7, [0, 3.4, 0.4]);
  const smoke = [];
  for (let i = 0; i < 18; i++) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xb9b3a4, transparent: true, opacity: 0, depthWrite: false }));
    sprite.scale.setScalar(0.3 + hash(i, 1) * 0.5); group.add(sprite); smoke.push(sprite);
  }
  return { group, table, bag, beef, zhang, smoke };
}

export function buildSuitRoom() {
  const group = new THREE.Group();
  addInteriorLights(group, false);
  addBox(group, [9, 0.25, 7], [0, -0.15, 0], 0x2d373b);
  addBox(group, [9, 4.3, 0.35], [0, 2.1, -3.35], 0x39464b);
  addBox(group, [0.35, 4.3, 7], [-4.35, 2.1, 0], 0x303d43);
  for (let i = 0; i < 3; i++) {
    addBox(group, [1.2, 2.8, 0.9], [-2.8 + i * 1.5, 1.4, -2.85], 0x59696d, { material: { metalness: 0.3 } });
    addBox(group, [0.9, 0.08, 0.05], [-2.8 + i * 1.5, 2.25, -2.37], 0x9fb2b3, { basic: true, castShadow: false });
  }
  const hatch = new THREE.Group(); hatch.position.set(2.5, 0, -3.05);
  addBox(hatch, [2.4, 3.4, 0.35], [0, 1.7, 0], 0x59696e, { material: { metalness: 0.5, roughness: 0.45 } });
  addBox(hatch, [1.9, 2.9, 0.08], [0, 1.7, 0.22], 0x26343b, { material: { metalness: 0.4 } });
  addBox(hatch, [0.14, 2.7, 0.05], [0, 1.7, 0.28], 0x9ba9a7);
  group.add(hatch);
  const zhang = makeZhang(true); zhang.root.position.set(0.5, 0, 0.4); zhang.root.rotation.y = 0.3;
  const father = makeFather(); father.root.position.set(-2.2, 0, 1.0); father.root.rotation.y = 0.65;
  father.root.visible = false;
  group.add(zhang.root, father.root);
  pointLight(group, 0x91c6d8, 18, 8, [1.5, 3.5, 1.4]);
  return { group, hatch, zhang, father };
}

export function buildMemory() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x24323b, 0.5));
  const father = makeFather(); father.root.position.set(-1.5, 0, -2); father.root.rotation.y = 0.28; group.add(father.root);
  const zhang = makeZhang(true); zhang.root.position.set(2.0, 0, 0.5); zhang.root.rotation.y = -0.8; group.add(zhang.root);
  const earth = makeEarth(7);
  earth.position.set(0, -8, -9);
  earth.traverse((node) => {
    if (node.isMesh) node.material = new THREE.MeshBasicMaterial({ color: 0x27495c, wireframe: true, transparent: true, opacity: 0.16 });
  });
  group.add(earth);
  pointLight(group, 0x9bb9c8, 12, 14, [-3, 4, 2]);
  return { group, father, zhang };
}
