import * as THREE from 'three';
import { MAP_ZONES, WORLD_BOXES } from './map';
import type { GameEngine } from './engine';
import type { Actor, GameEvent, WeaponId } from './types';
import { WEAPONS } from './weapons';

const MAT = {
  sand: new THREE.MeshStandardMaterial({ color: '#bda579', roughness: 1 }),
  wall: new THREE.MeshStandardMaterial({ color: '#c6ad7f', roughness: 0.96 }),
  wallDark: new THREE.MeshStandardMaterial({ color: '#9c825c', roughness: 1 }),
  wood: new THREE.MeshStandardMaterial({ color: '#89633b', roughness: 0.9 }),
  metal: new THREE.MeshStandardMaterial({ color: '#252a29', roughness: 0.5, metalness: 0.65 }),
  darkMetal: new THREE.MeshStandardMaterial({ color: '#111615', roughness: 0.4, metalness: 0.7 }),
};

function meshBox(w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function makeTextTexture(text: string, foreground: string, background = 'rgba(0,0,0,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = background; ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = foreground;
  ctx.font = '900 180px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 135);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createWeapon(id: WeaponId, firstPerson = false): THREE.Group {
  const g = new THREE.Group();
  const gunmetal = MAT.darkMetal;
  const polymer = new THREE.MeshStandardMaterial({ color: id === 'm4' ? '#303632' : '#242725', roughness: 0.72 });
  const wood = new THREE.MeshStandardMaterial({ color: '#80522e', roughness: 0.7 });
  const blade = new THREE.MeshStandardMaterial({ color: '#c5d0cf', roughness: 0.24, metalness: 0.9 });
  if (id === 'knife') {
    g.add(meshBox(0.075, 0.045, 0.48, blade, 0, 0, -0.2));
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.18, 4), blade);
    tip.rotation.x = -Math.PI / 2; tip.position.set(0, 0, -0.52); g.add(tip);
    g.add(meshBox(0.09, 0.075, 0.27, polymer, 0, 0, 0.18));
    g.add(meshBox(0.2, 0.035, 0.05, MAT.metal, 0, 0, 0.035));
  } else if (id === 'glock' || id === 'usp' || id === 'deagle') {
    const long = id === 'deagle' ? 0.44 : 0.34;
    g.add(meshBox(id === 'deagle' ? 0.12 : 0.105, 0.13, long, id === 'usp' ? MAT.metal : gunmetal, 0, 0.06, -0.12));
    const grip = meshBox(0.105, 0.27, 0.15, polymer, 0, -0.1, 0.015);
    grip.rotation.x = -0.18; g.add(grip);
    if (id === 'usp') {
      const suppressor = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.3, 12), gunmetal);
      suppressor.rotation.x = Math.PI / 2; suppressor.position.set(0, 0.065, -0.42); g.add(suppressor);
    }
    if (id === 'glock') g.add(meshBox(0.07, 0.035, 0.13, MAT.metal, 0, 0.14, -0.08));
  } else {
    const awp = id === 'awp';
    const ak = id === 'ak';
    const bodyMat = awp ? new THREE.MeshStandardMaterial({ color: '#344334', roughness: 0.7 }) : polymer;
    g.add(meshBox(0.14, 0.2, awp ? 0.72 : 0.62, bodyMat, 0, 0, -0.16));
    g.add(meshBox(0.13, 0.17, 0.44, ak ? wood : bodyMat, 0, -0.015, 0.34));
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(awp ? 0.032 : 0.025, awp ? 0.032 : 0.025, awp ? 0.95 : 0.65, 10), gunmetal);
    barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.035, awp ? -0.96 : -0.76); barrel.castShadow = true; g.add(barrel);
    g.add(meshBox(0.13, 0.12, awp ? 0.4 : 0.3, ak ? wood : bodyMat, 0, -0.005, -0.54));
    const mag = meshBox(0.11, awp ? 0.18 : 0.3, 0.17, ak ? wood : gunmetal, 0, -0.2, -0.1);
    mag.rotation.x = ak ? -0.3 : 0.06; g.add(mag);
    const grip = meshBox(0.1, 0.24, 0.13, polymer, 0, -0.16, 0.15); grip.rotation.x = -0.2; g.add(grip);
    if (awp) {
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.43, 12), gunmetal);
      scope.rotation.x = Math.PI / 2; scope.position.set(0, 0.19, -0.15); g.add(scope);
      g.add(meshBox(0.04, 0.11, 0.05, MAT.metal, 0, 0.105, -0.15));
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.055, 16), new THREE.MeshBasicMaterial({ color: '#6d8e86' }));
      lens.position.set(0, 0.19, 0.068); g.add(lens);
    } else {
      g.add(meshBox(0.08, 0.07, 0.3, gunmetal, 0, 0.14, -0.18));
      if (id === 'm4') g.add(meshBox(0.045, 0.12, 0.05, gunmetal, 0, 0.2, 0.04));
    }
  }
  if (firstPerson) {
    const sleeve = new THREE.MeshStandardMaterial({ color: '#596054', roughness: 0.95 });
    const glove = new THREE.MeshStandardMaterial({ color: '#252b27', roughness: 0.9 });
    const rightHand = meshBox(0.13, 0.14, 0.19, glove, 0.07, -0.13, 0.16);
    rightHand.rotation.x = -0.2; g.add(rightHand);
    const rightArm = meshBox(0.17, 0.17, 0.48, sleeve, 0.12, -0.23, 0.39);
    rightArm.rotation.x = -0.3; rightArm.rotation.y = -0.12; g.add(rightArm);
    if (id !== 'knife') {
      const leftHand = meshBox(0.14, 0.13, 0.2, glove, -0.06, -0.09, id === 'glock' || id === 'usp' || id === 'deagle' ? -0.12 : -0.48);
      g.add(leftHand);
      const leftArm = meshBox(0.17, 0.17, 0.48, sleeve, -0.18, -0.25, -0.24);
      leftArm.rotation.y = -0.5; leftArm.rotation.x = -0.25; g.add(leftArm);
    }
    g.traverse((obj) => { obj.castShadow = false; obj.receiveShadow = false; });
  }
  return g;
}

class CharacterVisual {
  group = new THREE.Group();
  leftLeg = new THREE.Group();
  rightLeg = new THREE.Group();
  leftArm = new THREE.Group();
  rightArm = new THREE.Group();
  gun: THREE.Group;
  gunId: WeaponId;
  muzzle: THREE.Mesh;
  muzzleUntil = 0;
  walkClock = Math.random() * 5;
  label: THREE.Sprite;

  constructor(public actor: Actor) {
    const ct = actor.team === 'CT';
    const cloth = new THREE.MeshStandardMaterial({ color: ct ? '#344b5c' : '#73694a', roughness: 0.94 });
    const clothDark = new THREE.MeshStandardMaterial({ color: ct ? '#1f303e' : '#4a4734', roughness: 0.96 });
    const armor = new THREE.MeshStandardMaterial({ color: ct ? '#23343d' : '#56523d', roughness: 0.85 });
    const skin = new THREE.MeshStandardMaterial({ color: ct ? '#b68c70' : '#a87854', roughness: 0.9 });
    const boot = new THREE.MeshStandardMaterial({ color: '#20231f', roughness: 1 });

    // Independent pelvis, torso, head, jointed arms and jointed legs: no capsule characters.
    this.group.add(meshBox(0.42, 0.23, 0.25, clothDark, 0, 0.86, 0));
    const torso = meshBox(0.55, 0.57, 0.3, cloth, 0, 1.23, 0);
    this.group.add(torso);
    this.group.add(meshBox(0.48, 0.4, 0.12, armor, 0, 1.26, -0.18));
    this.group.add(meshBox(0.15, 0.12, 0.08, clothDark, -0.15, 1.14, -0.26));
    this.group.add(meshBox(0.15, 0.12, 0.08, clothDark, 0.15, 1.14, -0.26));
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 9), skin);
    head.scale.set(0.88, 1.1, 0.9); head.position.set(0, 1.68, 0); head.castShadow = true; this.group.add(head);
    if (ct) {
      const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.215, 12, 7, 0, Math.PI * 2, 0, Math.PI * 0.55), clothDark);
      helmet.position.set(0, 1.72, 0); helmet.castShadow = true; this.group.add(helmet);
      this.group.add(meshBox(0.29, 0.07, 0.035, new THREE.MeshStandardMaterial({ color: '#8ba4a9', metalness: 0.5 }), 0, 1.7, -0.17));
    } else {
      this.group.add(meshBox(0.36, 0.1, 0.32, clothDark, 0, 1.79, 0));
      this.group.add(meshBox(0.32, 0.12, 0.08, new THREE.MeshStandardMaterial({ color: '#8a5036' }), 0, 1.57, -0.13));
    }

    const buildLeg = (leg: THREE.Group, x: number) => {
      leg.position.set(x, 0.83, 0);
      leg.add(meshBox(0.2, 0.43, 0.23, cloth, 0, -0.21, 0));
      leg.add(meshBox(0.17, 0.39, 0.19, clothDark, 0, -0.6, 0.015));
      leg.add(meshBox(0.19, 0.13, 0.31, boot, 0, -0.78, -0.055));
      this.group.add(leg);
    };
    buildLeg(this.leftLeg, -0.14); buildLeg(this.rightLeg, 0.14);

    const buildArm = (arm: THREE.Group, x: number) => {
      arm.position.set(x, 1.45, -0.02);
      const upper = meshBox(0.17, 0.35, 0.18, cloth, 0, -0.13, -0.07);
      upper.rotation.x = -0.48; arm.add(upper);
      const fore = meshBox(0.15, 0.16, 0.36, clothDark, x > 0 ? -0.07 : 0.07, -0.24, -0.26);
      fore.rotation.y = x > 0 ? -0.22 : 0.22; arm.add(fore);
      arm.add(meshBox(0.14, 0.13, 0.15, boot, x > 0 ? -0.11 : 0.11, -0.24, -0.45));
      this.group.add(arm);
    };
    buildArm(this.leftArm, -0.34); buildArm(this.rightArm, 0.34);

    this.gunId = actor.inventory[actor.equipped] ?? 'glock';
    this.gun = createWeapon(this.gunId);
    this.gun.scale.setScalar(0.85);
    this.gun.position.set(0.12, 1.26, -0.53);
    this.group.add(this.gun);
    this.muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffcf67' }));
    this.muzzle.position.set(0, 0.03, this.gunId === 'awp' ? -1.45 : this.gunId === 'knife' ? 0 : -1.05);
    this.muzzle.visible = false; this.gun.add(this.muzzle);

    const labelMat = new THREE.SpriteMaterial({ map: makeTextTexture(actor.name, ct ? '#85d8ff' : '#ffd18a'), transparent: true, depthTest: true });
    this.label = new THREE.Sprite(labelMat);
    this.label.scale.set(1.5, 0.75, 1); this.label.position.set(0, 2.12, 0);
    this.group.add(this.label);
  }

  update(actor: Actor, time: number, dt: number, isView: boolean, visibleEnemy: boolean) {
    this.actor = actor;
    this.group.visible = !isView;
    this.group.position.set(actor.position.x, actor.position.y, actor.position.z);
    this.group.rotation.y = actor.yaw;
    if (!actor.alive) {
      this.group.rotation.z = THREE.MathUtils.lerp(this.group.rotation.z, Math.PI * 0.47, Math.min(1, dt * 5));
      this.group.position.y += 0.22;
      this.label.visible = false;
      return;
    }
    this.group.rotation.z = 0;
    const speed = Math.hypot(actor.velocity.x, actor.velocity.z);
    this.walkClock += dt * speed * 2.2;
    const swing = Math.sin(this.walkClock) * Math.min(0.65, speed * 0.12);
    this.leftLeg.rotation.x = swing; this.rightLeg.rotation.x = -swing;
    this.leftArm.rotation.x = -swing * 0.08; this.rightArm.rotation.x = swing * 0.08;
    const id = actor.inventory[actor.equipped] ?? 'glock';
    if (id !== this.gunId) {
      this.group.remove(this.gun);
      this.gun = createWeapon(id); this.gunId = id;
      this.gun.scale.setScalar(0.85); this.gun.position.set(0.12, 1.26, -0.53);
      this.muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffcf67' }));
      this.muzzle.position.set(0, 0.03, id === 'awp' ? -1.45 : -1.05); this.muzzle.visible = false;
      this.gun.add(this.muzzle); this.group.add(this.gun);
    }
    this.muzzle.visible = time < this.muzzleUntil;
    this.label.visible = visibleEnemy || actor.team === 'T' && false;
  }

  flash(time: number) { this.muzzleUntil = time + 0.055; }

  dispose() {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) obj.geometry.dispose();
    });
    this.label.material.map?.dispose(); this.label.material.dispose();
  }
}

interface Particle { mesh: THREE.Mesh; velocity: THREE.Vector3; life: number; }
interface Tracer { line: THREE.Line; life: number; }

export class WorldRenderer {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(74, 1, 0.035, 220);
  renderer: THREE.WebGLRenderer;
  characters = new Map<number, CharacterVisual>();
  bombMesh: THREE.Group;
  viewWeapon: THREE.Group | null = null;
  viewWeaponId: WeaponId | null = null;
  private particles: Particle[] = [];
  private tracers: Tracer[] = [];
  private bobClock = 0;
  private gunKick = 0;
  private explosionLight: THREE.PointLight;
  private resizeObserver: ResizeObserver;

  constructor(private container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);
    this.scene.background = new THREE.Color('#9fc0c5');
    this.scene.fog = new THREE.Fog('#b9b494', 55, 145);
    this.scene.add(this.camera);
    this.buildWorld();
    this.bombMesh = this.createBomb();
    this.scene.add(this.bombMesh);
    this.explosionLight = new THREE.PointLight('#ff7b28', 0, 38, 1.5);
    this.scene.add(this.explosionLight);
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();
  }

  private resize() {
    const w = Math.max(1, this.container.clientWidth);
    const h = Math.max(1, this.container.clientHeight);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  private buildWorld() {
    const hemi = new THREE.HemisphereLight('#d7eff3', '#6d5738', 2.15);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight('#fff0cf', 3.1);
    sun.position.set(-30, 52, 18); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -48; sun.shadow.camera.right = 48;
    sun.shadow.camera.top = 48; sun.shadow.camera.bottom = -48;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 120;
    sun.shadow.bias = -0.0002;
    this.scene.add(sun);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(76, 82), MAT.sand);
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; this.scene.add(ground);
    for (const zone of MAP_ZONES) {
      const mat = new THREE.MeshStandardMaterial({ color: zone.color, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1 });
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(zone.maxX - zone.minX, zone.maxZ - zone.minZ), mat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set((zone.minX + zone.maxX) / 2, 0.006, (zone.minZ + zone.maxZ) / 2);
      floor.receiveShadow = true; this.scene.add(floor);
    }
    for (const b of WORLD_BOXES) {
      const size = { x: b.max.x - b.min.x, y: b.max.y - b.min.y, z: b.max.z - b.min.z };
      let material: THREE.Material = b.kind === 'wall' ? MAT.wall : b.kind === 'door' ? MAT.wood : b.kind === 'trim' ? MAT.wallDark : MAT.wood;
      if (b.color) material = new THREE.MeshStandardMaterial({ color: b.color, roughness: b.kind === 'door' ? 0.85 : 1 });
      const m = meshBox(size.x, size.y, size.z, material, (b.min.x + b.max.x) / 2, b.min.y + size.y / 2, (b.min.z + b.max.z) / 2);
      this.scene.add(m);
      if (b.kind === 'wall') {
        const cap = meshBox(size.x + 0.12, 0.13, size.z + 0.12, MAT.wallDark, m.position.x, b.max.y + 0.03, m.position.z);
        this.scene.add(cap);
      } else if (b.kind === 'crate') {
        const slatMat = new THREE.MeshStandardMaterial({ color: '#62462d', roughness: 1 });
        for (const yy of [b.min.y + 0.12, b.max.y - 0.12]) {
          this.scene.add(meshBox(size.x + 0.04, 0.12, 0.1, slatMat, m.position.x, yy, b.min.z - 0.025));
          this.scene.add(meshBox(0.1, 0.12, size.z + 0.04, slatMat, b.min.x - 0.025, yy, m.position.z));
        }
        const diagonal = meshBox(0.11, Math.hypot(size.x, size.y) * 0.85, 0.07, slatMat, m.position.x, m.position.y, b.min.z - 0.04);
        diagonal.rotation.z = Math.atan2(size.x, size.y); this.scene.add(diagonal);
      } else if (b.kind === 'door') {
        for (let i = -1; i <= 1; i++) this.scene.add(meshBox(size.x + 0.04, 0.08, size.z * 0.85, MAT.metal, m.position.x - Math.sign(m.position.x) * 0.16, 1 + i * 0.75, m.position.z));
      }
    }
    // Site markings and directional signs are generated in memory, never loaded from assets.
    for (const [letter, x, z] of [['A', 25, -36], ['B', -26, -36]] as const) {
      const mat = new THREE.MeshBasicMaterial({ map: makeTextTexture(letter, 'rgba(132,52,35,0.72)'), transparent: true, depthWrite: false });
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), mat);
      mark.rotation.x = -Math.PI / 2; mark.position.set(x, 0.025, z); this.scene.add(mark);
    }
    const awpSign = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.4), new THREE.MeshBasicMaterial({ map: makeTextTexture('A →', '#724d31'), transparent: true }));
    awpSign.position.set(20.47, 2.4, 14); awpSign.rotation.y = -Math.PI / 2; this.scene.add(awpSign);
    // Small procedural stones break up flat ground without affecting navigation.
    const pebbleGeo = new THREE.DodecahedronGeometry(0.08, 0);
    const pebbleMat = new THREE.MeshStandardMaterial({ color: '#8d7b5c', roughness: 1 });
    const pebbles = new THREE.InstancedMesh(pebbleGeo, pebbleMat, 180);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 180; i++) {
      dummy.position.set((Math.random() - 0.5) * 70, 0.045, (Math.random() - 0.5) * 76);
      dummy.scale.set(0.5 + Math.random(), 0.25 + Math.random() * 0.4, 0.5 + Math.random());
      dummy.rotation.set(Math.random(), Math.random(), Math.random()); dummy.updateMatrix();
      pebbles.setMatrixAt(i, dummy.matrix);
    }
    pebbles.receiveShadow = true; this.scene.add(pebbles);
  }

  private createBomb() {
    const g = new THREE.Group();
    const body = meshBox(0.42, 0.16, 0.3, new THREE.MeshStandardMaterial({ color: '#333a31', roughness: 0.65 }), 0, 0.08, 0);
    g.add(body);
    for (let i = -1; i <= 1; i++) g.add(meshBox(0.07, 0.08, 0.22, new THREE.MeshStandardMaterial({ color: '#a78c54' }), i * 0.11, 0.17, 0));
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshBasicMaterial({ color: '#ff3e28' }));
    led.name = 'led'; led.position.set(0.16, 0.18, -0.08); g.add(led);
    return g;
  }

  handleEvent(event: GameEvent, engine: GameEngine) {
    if (event.type === 'shot' && event.actorId !== undefined) {
      const actor = engine.actors[event.actorId];
      this.characters.get(event.actorId)?.flash(engine.time);
      if (event.actorId === engine.viewActor.id) this.gunKick = Math.min(0.16, this.gunKick + (event.weapon === 'awp' ? 0.13 : 0.045));
      const origin = event.position!;
      const cp = Math.cos(actor.pitch);
      const dir = new THREE.Vector3(-Math.sin(actor.yaw) * cp, Math.sin(actor.pitch), -Math.cos(actor.yaw) * cp);
      const length = event.weapon === 'knife' ? 0.4 : 6;
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(origin.x, origin.y - 0.12, origin.z),
        new THREE.Vector3(origin.x + dir.x * length, origin.y + dir.y * length - 0.12, origin.z + dir.z * length),
      ]);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: WEAPONS[event.weapon!].tracer, transparent: true, opacity: 0.75 }));
      this.scene.add(line); this.tracers.push({ line, life: 0.065 });
    }
    if ((event.type === 'impact' || event.type === 'hit') && event.position) {
      const color = event.type === 'hit' ? '#b43b2d' : event.color ?? '#d8bd8c';
      for (let i = 0; i < (event.type === 'hit' ? 4 : 7); i++) this.spawnParticle(event.position, color, 0.18 + Math.random() * 0.18, 0.035);
    }
    if (event.type === 'explosion' && event.position) {
      this.explosionLight.position.set(event.position.x, 2, event.position.z);
      this.explosionLight.intensity = 80;
      for (let i = 0; i < 75; i++) this.spawnParticle(event.position, i % 3 ? '#d66b27' : '#332b24', 0.6 + Math.random() * 1.1, 0.08 + Math.random() * 0.13);
    }
  }

  private spawnParticle(position: { x: number; y: number; z: number }, color: string, life: number, size: number) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), new THREE.MeshBasicMaterial({ color }));
    m.position.set(position.x, position.y, position.z);
    this.scene.add(m);
    this.particles.push({ mesh: m, life, velocity: new THREE.Vector3((Math.random() - 0.5) * 4, Math.random() * 4, (Math.random() - 0.5) * 4) });
  }

  update(engine: GameEngine, dt: number) {
    const view = engine.viewActor;
    for (const actor of engine.actors) {
      let visual = this.characters.get(actor.id);
      if (!visual) { visual = new CharacterVisual(actor); this.characters.set(actor.id, visual); this.scene.add(visual.group); }
      visual.update(actor, engine.time, dt, actor.id === view.id, actor.team !== engine.playerTeam && engine.isVisibleToPlayer(actor));
    }
    const speed = Math.hypot(view.velocity.x, view.velocity.z);
    this.bobClock += dt * speed * 1.6;
    const bob = view.alive && view.grounded ? Math.sin(this.bobClock) * Math.min(0.025, speed * 0.004) : 0;
    this.camera.position.set(view.position.x, view.position.y + 1.59 + bob, view.position.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.set(view.pitch, view.yaw, view.alive ? 0 : 0.22);
    const targetFov = engine.scoped && view.id === engine.controlledId ? 24 : 74;
    this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 12));
    this.camera.updateProjectionMatrix();
    const weaponId = view.alive ? view.inventory[view.equipped] ?? null : null;
    if (weaponId !== this.viewWeaponId) {
      if (this.viewWeapon) this.camera.remove(this.viewWeapon);
      this.viewWeapon = weaponId ? createWeapon(weaponId, true) : null;
      this.viewWeaponId = weaponId;
      if (this.viewWeapon) {
        this.viewWeapon.scale.setScalar(weaponId === 'knife' ? 0.85 : 0.72);
        this.camera.add(this.viewWeapon);
      }
    }
    if (this.viewWeapon) {
      this.gunKick = Math.max(0, this.gunKick - dt * 0.65);
      const scoped = engine.scoped && view.id === engine.controlledId;
      this.viewWeapon.visible = !scoped;
      this.viewWeapon.position.set(0.29 + Math.sin(this.bobClock * 0.5) * speed * 0.002, -0.28 + Math.abs(Math.sin(this.bobClock)) * speed * 0.002, -0.56 + this.gunKick);
      this.viewWeapon.rotation.set(-this.gunKick * 1.4, -0.035, 0);
    }
    this.bombMesh.visible = engine.bomb.dropped || engine.bomb.planted;
    this.bombMesh.position.set(engine.bomb.position.x, engine.bomb.position.y, engine.bomb.position.z);
    const led = this.bombMesh.getObjectByName('led') as THREE.Mesh | undefined;
    if (led) led.visible = !engine.bomb.planted || Math.sin(engine.time * 12) > 0;
    this.explosionLight.intensity = Math.max(0, this.explosionLight.intensity - dt * 150);
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i]; p.life -= dt;
      p.velocity.y -= 9 * dt; p.mesh.position.addScaledVector(p.velocity, dt);
      p.mesh.scale.setScalar(Math.max(0.05, p.life * 2));
      if (p.life <= 0) { this.scene.remove(p.mesh); p.mesh.geometry.dispose(); (p.mesh.material as THREE.Material).dispose(); this.particles.splice(i, 1); }
    }
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i]; t.life -= dt;
      (t.line.material as THREE.LineBasicMaterial).opacity = Math.max(0, t.life / 0.065);
      if (t.life <= 0) { this.scene.remove(t.line); t.line.geometry.dispose(); (t.line.material as THREE.Material).dispose(); this.tracers.splice(i, 1); }
    }
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.resizeObserver.disconnect();
    for (const visual of this.characters.values()) visual.dispose();
    this.scene.traverse((obj) => { if (obj instanceof THREE.Mesh) obj.geometry.dispose(); });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
