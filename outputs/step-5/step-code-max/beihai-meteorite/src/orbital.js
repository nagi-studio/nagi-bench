import * as THREE from 'three';
import { addBox, addVoxel, makeEarth, makeMeteorite, makeSpaceStation, makeDebris, makeStars, pointLight, glowSprite, material, TAU, hash } from './world.js';
import { makeZhang, makeCrew, attachPistol, attachScope, pose, float, aim } from './figures.js';

export function buildOpening() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x314453, 0.65));
  const key = new THREE.DirectionalLight(0xffd6a0, 3.5); key.position.set(-4, 5, 4); group.add(key);
  const rim = new THREE.DirectionalLight(0x71a9c7, 2.0); rim.position.set(4, -1, -3); group.add(rim);
  const meteorite = makeMeteorite(2.2, 4); group.add(meteorite);
  const fragments = [];
  for (let i = 0; i < 26; i++) {
    const f = makeMeteorite(0.035 + hash(i, 4) * 0.11, i + 10);
    const a = hash(i, 1) * TAU; const r = 1.4 + hash(i, 2) * 2.5;
    f.position.set(Math.cos(a) * r, (hash(i, 3) - 0.5) * 3, Math.sin(a) * r);
    f.rotation.set(hash(i, 5) * TAU, hash(i, 6) * TAU, hash(i, 7) * TAU);
    group.add(f); fragments.push({ mesh: f, base: f.position.clone(), a, r });
  }
  const stars = makeStars(450, 45); group.add(stars);
  return { group, meteorite, fragments, stars };
}

export function buildAscent() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x263a4a, 0.7));
  const sun = new THREE.DirectionalLight(0xffd5a0, 2.6); sun.position.set(-10, 8, 12); group.add(sun);
  const earth = makeEarth(12); earth.position.set(-6, -18, -16); group.add(earth);
  const cable = addBox(group, [0.08, 75, 0.08], [6, -22, -14], 0x87999e, { material: { metalness: 0.7, roughness: 0.3 }, castShadow: false });
  const station = makeSpaceStation(); station.scale.setScalar(0.7); station.position.set(6, 5, -14); group.add(station);
  const zhang = makeZhang(true); zhang.root.position.set(0, 0, 0); group.add(zhang.root);
  const stars = makeStars(1200, 180); group.add(stars);
  return { group, earth, cable, station, zhang, stars };
}

export function buildOrbitWait() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x182a3b, 0.6));
  const sun = new THREE.DirectionalLight(0xffd1a0, 3.1); sun.position.set(-22, 7, -12); group.add(sun);
  const rim = new THREE.DirectionalLight(0x76a9c8, 1.2); rim.position.set(5, -2, 8); group.add(rim);
  const earth = makeEarth(15); earth.position.set(-16, -15, -34); earth.rotation.z = -0.28; group.add(earth);
  const sunGlow = glowSprite(0xffb45f, 12); sunGlow.position.set(-34, 3, -45); group.add(sunGlow);
  const station = makeSpaceStation(); station.position.set(20, 5, -38); station.scale.setScalar(0.75); group.add(station);
  const base = addBox(group, [1.1, 0.8, 1.1], [29, 2, -43], 0x6c7f85, { castShadow: false });
  const zhang = makeZhang(true); zhang.root.position.set(0, 0, 0); group.add(zhang.root);
  const stars = makeStars(1800, 220); group.add(stars);
  const debris = makeDebris(45, 70); debris.position.z = -20; group.add(debris);
  return { group, earth, sunGlow, station, base, zhang, stars, debris };
}

function arrangeCrew(group) {
  const crew = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 7; col++) {
      const index = row * 7 + col;
      const command = row === 0 && col >= 2 && col <= 4;
      const figure = makeCrew(index, command);
      figure.root.position.set((col - 3) * 1.25, row * 1.35 - 1.2, -row * 1.45);
      figure.root.rotation.set((row - 1) * 0.05, 0, (hash(index, 9) - 0.5) * 0.12);
      group.add(figure.root);
      crew.push({ figure, row, col, command, base: figure.root.position.clone() });
    }
  }
  return crew;
}

export function buildPhoto() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x1b2d3d, 0.6));
  const sun = new THREE.DirectionalLight(0xffc38d, 3.2); sun.position.set(-18, 8, -15); group.add(sun);
  const fill = new THREE.DirectionalLight(0x8fc5e0, 1.0); fill.position.set(8, 2, 12); group.add(fill);
  const station = makeSpaceStation(); station.scale.setScalar(1.7); station.position.set(0, 2, -12); station.rotation.x = 0.18; group.add(station);
  const crew = arrangeCrew(group);
  const zhang = makeZhang(true); zhang.root.position.set(1.0, -3.5, 13); zhang.root.rotation.y = Math.PI; group.add(zhang.root);
  const earth = makeEarth(18); earth.position.set(-28, -23, -52); group.add(earth);
  const stars = makeStars(1800, 220); group.add(stars);
  const sunGlow = glowSprite(0xffad5b, 16); sunGlow.position.set(-42, 4, -60); group.add(sunGlow);
  const jets = [];
  for (let i = 0; i < 21; i++) {
    const sprite = glowSprite(0xccecff, 0.9 + hash(i, 2));
    sprite.material.opacity = 0;
    group.add(sprite); jets.push(sprite);
  }
  return { group, station, crew, zhang, earth, stars, sunGlow, jets };
}

export function buildWeaponShot() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x172836, 0.55));
  const sun = new THREE.DirectionalLight(0xffc893, 2.8); sun.position.set(-8, 4, 6); group.add(sun);
  const rim = new THREE.DirectionalLight(0x7db6d3, 1.5); rim.position.set(5, -2, -5); group.add(rim);
  const zhang = makeZhang(true); zhang.root.position.set(0, 0, 0); zhang.root.rotation.y = Math.PI; group.add(zhang.root);
  const pistol = attachPistol(zhang, 1.25);
  const scope = attachScope(zhang, 1.3); scope.visible = false;
  const station = makeSpaceStation(); station.position.set(0, 2, -16); station.scale.setScalar(0.55); group.add(station);
  const earth = makeEarth(17); earth.position.set(-22, -20, -48); group.add(earth);
  const stars = makeStars(1200, 180); group.add(stars);
  const flashes = [];
  for (let i = 0; i < 3; i++) {
    const flash = glowSprite(0xffd27b, 2.4); flash.visible = false; group.add(flash); flashes.push(flash);
  }
  const tracers = [];
  for (let i = 0; i < 30; i++) {
    const line = addBox(group, [0.025, 0.025, 1.4], [0, 0, -4], 0xffdca0, { basic: true, castShadow: false });
    line.visible = false; tracers.push(line);
  }
  return { group, zhang, pistol, scope, station, earth, stars, flashes, tracers };
}

export function buildBulletFlight() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x1b2a36, 0.55));
  const sun = new THREE.DirectionalLight(0xffc58b, 3.6); sun.position.set(-5, 4, 3); group.add(sun);
  const bullets = [];
  for (let i = 0; i < 7; i++) {
    const bullet = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.9, 8), material(0x5f625c, { metalness: 0.8, roughness: 0.3 }));
    body.rotation.x = Math.PI / 2; bullet.add(body);
    const tip = makeMeteorite(0.24, i + 30); tip.position.z = 0.55; bullet.add(tip);
    bullet.position.set((i - 3) * 1.5, (hash(i, 2) - 0.5) * 2.5, 0);
    group.add(bullet); bullets.push(bullet);
  }
  const earth = makeEarth(20); earth.position.set(-25, -26, -65); group.add(earth);
  const station = makeSpaceStation(); station.position.set(0, 2, -24); station.scale.setScalar(0.7); group.add(station);
  const stars = makeStars(1800, 200); group.add(stars);
  const streaks = [];
  for (let i = 0; i < 45; i++) {
    const s = addBox(group, [0.015, 0.015, 2 + hash(i, 3) * 6], [(hash(i, 1) - 0.5) * 35, (hash(i, 2) - 0.5) * 20, -5 - hash(i, 4) * 30], 0x65859a, { basic: true, castShadow: false });
    s.material = new THREE.MeshBasicMaterial({ color: 0x65859a, transparent: true, opacity: 0.18 });
    streaks.push(s);
  }
  return { group, bullets, earth, station, stars, streaks };
}

export function buildImpact() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x233543, 0.7));
  const sun = new THREE.DirectionalLight(0xffc08a, 3.4); sun.position.set(-10, 7, 5); group.add(sun);
  const fill = new THREE.DirectionalLight(0x8dc8e1, 1.2); fill.position.set(5, -2, 8); group.add(fill);
  const station = makeSpaceStation(); station.position.set(0, 2, -10); station.scale.setScalar(1.5); group.add(station);
  const crew = arrangeCrew(group);
  const jets = [];
  for (let i = 0; i < crew.length; i++) {
    const sprite = glowSprite(i % 3 === 0 ? 0xffd0a0 : 0xc8efff, 1.0 + hash(i, 4) * 1.4);
    sprite.material.opacity = 0; group.add(sprite); jets.push(sprite);
  }
  const gas = [];
  for (let i = 0; i < 55; i++) {
    const sprite = glowSprite(i % 5 === 0 ? 0xe6b2a1 : 0xd6f2f4, 0.3 + hash(i, 3) * 1.1);
    sprite.material.opacity = 0; group.add(sprite); gas.push(sprite);
  }
  const cracks = [];
  for (let i = 0; i < 5; i++) {
    const target = crew[[2, 3, 4, 8, 12][i]].figure;
    for (let j = 0; j < 5; j++) {
      const line = addBox(target.root, [0.018, 0.15 + hash(i, j) * 0.2, 0.015], [(hash(i, j) - 0.5) * 0.35, 1.52 + (hash(j, i) - 0.5) * 0.2, 0.28], 0xe8f4f1, { basic: true, castShadow: false, rotation: [0, 0, (hash(i, j) - 0.5) * 1.4] });
      line.visible = false; cracks.push(line);
    }
  }
  const blood = [];
  for (let i = 0; i < 5; i++) {
    const target = crew[[2, 3, 4, 8, 12][i]].figure;
    for (let j = 0; j < 7; j++) {
      const crystal = addBox(target.root, [0.035, 0.035, 0.035], [(hash(i, j) - 0.5) * 0.32, 1.52 + (hash(j, i) - 0.5) * 0.2, 0.30], 0x8f2d2b, { basic: true, castShadow: false });
      crystal.visible = false; blood.push(crystal);
    }
  }
  const stars = makeStars(1200, 190); group.add(stars);
  return { group, station, crew, jets, gas, cracks, blood, stars };
}

export function buildReturn() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x172a3a, 0.65));
  const sun = new THREE.DirectionalLight(0xffc694, 2.8); sun.position.set(-12, 4, 5); group.add(sun);
  const rim = new THREE.DirectionalLight(0x7aaeca, 1.4); rim.position.set(6, -3, -4); group.add(rim);
  const zhang = makeZhang(true); zhang.root.position.set(0, 0, 0); zhang.root.rotation.set(0.1, -0.7, -0.15); group.add(zhang.root);
  const earth = makeEarth(19); earth.position.set(-17, -19, -45); earth.rotation.z = -0.3; group.add(earth);
  const station = makeSpaceStation(); station.position.set(14, 5, -32); station.scale.setScalar(0.22); group.add(station);
  const stars = makeStars(1800, 210); group.add(stars);
  const jet = glowSprite(0xbdefff, 1.5); jet.position.set(0.5, -0.8, 0.6); group.add(jet);
  return { group, zhang, earth, station, stars, jet };
}

export function buildCoda() {
  const group = new THREE.Group();
  group.add(new THREE.AmbientLight(0x233848, 0.75));
  const sun = new THREE.DirectionalLight(0xffc58d, 3.4); sun.position.set(-8, 4, 5); group.add(sun);
  const rim = new THREE.DirectionalLight(0x76aeca, 2.0); rim.position.set(6, -2, -5); group.add(rim);
  const earth = makeEarth(21); earth.position.set(-4, -16, -35); earth.rotation.z = -0.18; group.add(earth);
  const meteorite = makeMeteorite(1.7, 42); meteorite.position.set(2, 1.8, 0); group.add(meteorite);
  const stars = makeStars(1600, 220); group.add(stars);
  return { group, earth, meteorite, stars };
}
