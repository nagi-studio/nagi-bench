import * as THREE from 'three';
import type { Actor, Collider, Door, MapRegion } from './types';

interface BoxOptions {
  material?: THREE.Material;
  collidable?: boolean;
  shootable?: boolean;
  baseY?: number;
  kind?: Collider['kind'];
  radar?: boolean;
}

export interface RadarWall {
  x: number;
  z: number;
  width: number;
  depth: number;
}

export const MAP_REGIONS: Record<string, MapRegion> = {
  tSpawn: { name: 'tSpawn', label: 'T 出生点', x: 0, z: 44, radius: 9 },
  ctSpawn: { name: 'ctSpawn', label: 'CT 出生点', x: 0, z: -44, radius: 9 },
  aLong: { name: 'aLong', label: 'A 大', x: 31, z: 1, radius: 14 },
  aSite: { name: 'aSite', label: 'A 点', x: 37, z: -35, radius: 8 },
  mid: { name: 'mid', label: '中门', x: 0, z: -4, radius: 7 },
  midDoors: { name: 'midDoors', label: '中门门体', x: 0, z: -27, radius: 5 },
  catwalk: { name: 'catwalk', label: '猫道', x: 12.5, z: -13, radius: 6 },
  bTunnels: { name: 'bTunnels', label: 'B 洞', x: -38, z: 24, radius: 13 },
  bSite: { name: 'bSite', label: 'B 点', x: -37, z: -17, radius: 8 },
};

function seededRandom(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function createSandTexture(base: string, seed: number, floor = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d')!;
  const random = seededRandom(seed);
  context.fillStyle = base;
  context.fillRect(0, 0, 256, 256);

  for (let index = 0; index < 4200; index += 1) {
    const alpha = 0.025 + random() * 0.075;
    context.fillStyle = random() > 0.48 ? `rgba(255,244,211,${alpha})` : `rgba(67,47,27,${alpha})`;
    const size = 0.5 + random() * 2.2;
    context.fillRect(random() * 256, random() * 256, size, size);
  }

  context.strokeStyle = 'rgba(70,50,31,0.12)';
  context.lineWidth = 1;
  const tile = floor ? 64 : 128;
  for (let position = 0; position <= 256; position += tile) {
    context.beginPath();
    context.moveTo(position, 0);
    context.lineTo(position, 256);
    context.stroke();
    context.beginPath();
    context.moveTo(0, position);
    context.lineTo(256, position);
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createLabelTexture(text: string, color = '#f4dfad', background = 'rgba(28,24,18,0.55)'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d')!;
  context.fillStyle = background;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = color;
  context.lineWidth = 4;
  context.strokeRect(5, 5, canvas.width - 10, canvas.height - 10);
  context.fillStyle = color;
  context.font = 'bold 54px Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText(text, 256, 67);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export class DustWorld {
  readonly group = new THREE.Group();
  readonly colliders: Collider[] = [];
  readonly shootables: THREE.Object3D[] = [];
  readonly radarWalls: RadarWall[] = [];
  readonly doors: Door[] = [];

  private readonly sandMaterial: THREE.MeshStandardMaterial;
  private readonly lightSandMaterial: THREE.MeshStandardMaterial;
  private readonly darkSandMaterial: THREE.MeshStandardMaterial;
  private readonly floorMaterial: THREE.MeshStandardMaterial;
  private readonly crateMaterial: THREE.MeshStandardMaterial;
  private readonly metalMaterial: THREE.MeshStandardMaterial;
  private readonly ctMaterial: THREE.MeshStandardMaterial;
  private readonly tMaterial: THREE.MeshStandardMaterial;
  private readonly random = seededRandom(24721);

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
    this.group.name = 'Dust2 Procedural Map';

    const wallTexture = createSandTexture('#b89a68', 101);
    wallTexture.repeat.set(2, 2);
    const floorTexture = createSandTexture('#a98d60', 202, true);
    floorTexture.repeat.set(28, 28);

    this.sandMaterial = new THREE.MeshStandardMaterial({ map: wallTexture, roughness: 0.96, color: 0xe0c28d });
    this.lightSandMaterial = new THREE.MeshStandardMaterial({ map: wallTexture, roughness: 0.95, color: 0xf0d6a2 });
    this.darkSandMaterial = new THREE.MeshStandardMaterial({ map: wallTexture, roughness: 1, color: 0x8c714b });
    this.floorMaterial = new THREE.MeshStandardMaterial({ map: floorTexture, roughness: 1, color: 0xc2a474 });
    this.crateMaterial = new THREE.MeshStandardMaterial({ color: 0x81603a, roughness: 0.9 });
    this.metalMaterial = new THREE.MeshStandardMaterial({ color: 0x4d5656, roughness: 0.62, metalness: 0.35 });
    this.ctMaterial = new THREE.MeshStandardMaterial({ color: 0x315b78, roughness: 0.82 });
    this.tMaterial = new THREE.MeshStandardMaterial({ color: 0x8f4b35, roughness: 0.88 });

    this.buildGround();
    this.buildPerimeter();
    this.buildMid();
    this.buildLongA();
    this.buildASite();
    this.buildB();
    this.buildCatwalk();
    this.buildCover();
    this.buildDecorations();
    this.buildLabels();
  }

  private addBox(
    x: number,
    z: number,
    width: number,
    depth: number,
    height: number,
    options: BoxOptions = {},
  ): THREE.Mesh {
    const baseY = options.baseY ?? 0;
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const mesh = new THREE.Mesh(geometry, options.material ?? this.sandMaterial);
    mesh.position.set(x, baseY + height / 2, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);

    if (options.shootable !== false) {
      mesh.userData.worldSolid = true;
      this.shootables.push(mesh);
    }

    if (options.collidable !== false) {
      const collider: Collider = {
        minX: x - width / 2,
        maxX: x + width / 2,
        minY: baseY,
        maxY: baseY + height,
        minZ: z - depth / 2,
        maxZ: z + depth / 2,
        enabled: true,
        kind: options.kind ?? 'wall',
      };
      mesh.userData.collider = collider;
      this.colliders.push(collider);
    }

    if (options.radar !== false && options.collidable !== false) {
      this.radarWalls.push({ x, z, width, depth });
    }
    return mesh;
  }

  private wall(x: number, z: number, width: number, depth: number, height = 4.6): THREE.Mesh {
    return this.addBox(x, z, width, depth, height, { material: this.sandMaterial });
  }

  private trim(x: number, z: number, width: number, depth: number): void {
    this.addBox(x, z, width + 0.12, depth + 0.12, 0.22, {
      material: this.lightSandMaterial,
      collidable: false,
      shootable: false,
      baseY: 4.45,
      radar: false,
    });
  }

  private buildGround(): void {
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(104, 108), this.floorMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    ground.userData.worldSolid = true;
    this.group.add(ground);
    this.shootables.push(ground);

    const longFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 52),
      new THREE.MeshStandardMaterial({ color: 0xb39360, roughness: 1, transparent: true, opacity: 0.52 }),
    );
    longFloor.rotation.x = -Math.PI / 2;
    longFloor.position.set(31, 0.012, -8);
    longFloor.receiveShadow = true;
    this.group.add(longFloor);

    const midFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 82),
      new THREE.MeshStandardMaterial({ color: 0x927b58, roughness: 1, transparent: true, opacity: 0.34 }),
    );
    midFloor.rotation.x = -Math.PI / 2;
    midFloor.position.set(0, 0.014, 0);
    this.group.add(midFloor);
  }

  private buildPerimeter(): void {
    this.wall(0, -52.5, 102, 1.5, 7.5);
    this.wall(0, 52.5, 102, 1.5, 7.5);
    this.wall(-50.5, 0, 1.5, 104, 7.5);
    this.wall(50.5, 0, 1.5, 104, 7.5);

    for (let x = -44; x <= 44; x += 11) {
      this.addBox(x, -51.68, 1.1, 0.28, 6.5, {
        material: this.darkSandMaterial,
        collidable: false,
        shootable: false,
        radar: false,
      });
    }
  }

  private buildMid(): void {
    this.wall(-7, -27, 1, 24);
    this.wall(-7, 2, 1, 18);
    this.wall(-7, 30, 1, 24);
    this.wall(7, -27.5, 1, 23);
    this.wall(7, 1, 1, 22);
    this.wall(7, 30, 1, 24);
    this.buildMidDoors();

    this.wall(-10.5, -36.5, 7, 1, 3.8);
    this.wall(10.5, -36.5, 7, 1, 3.8);
    this.wall(-10.5, -39.5, 7, 1, 3.8);
    this.wall(10.5, -39.5, 7, 1, 3.8);
    this.addBox(-10.5, -36.5, 7, 1, 0.18, {
      material: this.ctMaterial,
      collidable: false,
      shootable: false,
      baseY: 3.62,
      radar: false,
    });
    this.addBox(10.5, -36.5, 7, 1, 0.18, {
      material: this.ctMaterial,
      collidable: false,
      shootable: false,
      baseY: 3.62,
      radar: false,
    });
  }

  private buildMidDoors(): void {
    const z = -27;
    const doorMaterial = new THREE.MeshStandardMaterial({ color: 0x56717a, roughness: 0.68, metalness: 0.32 });
    const panelGeometry = new THREE.BoxGeometry(3.35, 3.9, 0.34);
    const left = new THREE.Mesh(panelGeometry, doorMaterial);
    const right = new THREE.Mesh(panelGeometry, doorMaterial);
    left.position.set(-1.72, 1.95, z);
    right.position.set(1.72, 1.95, z);
    left.castShadow = true;
    right.castShadow = true;
    left.userData.worldSolid = true;
    right.userData.worldSolid = true;
    this.group.add(left, right);
    this.shootables.push(left, right);

    const collider: Collider = {
      minX: -3.5,
      maxX: 3.5,
      minY: 0,
      maxY: 3.9,
      minZ: z - 0.2,
      maxZ: z + 0.2,
      enabled: true,
      kind: 'door',
    };
    this.colliders.push(collider);

    this.wall(-7.55, z, 1.1, 1.2, 4.8);
    this.wall(7.55, z, 1.1, 1.2, 4.8);
    this.addBox(0, z, 15.4, 1.1, 0.75, {
      material: this.lightSandMaterial,
      collidable: false,
      shootable: false,
      baseY: 4.0,
      radar: false,
    });

    this.doors.push({
      left,
      right,
      collider,
      baseLeftX: -1.72,
      baseRightX: 1.72,
      openness: 0,
      target: 0,
    });
  }

  private buildLongA(): void {
    this.wall(18, -25.5, 1, 17);
    this.wall(18, 0.5, 1, 19);
    this.wall(21.5, 18, 7, 1);
    this.wall(39, 18, 10, 1);
    this.wall(47, 18, 6, 1);
    this.wall(24, 30, 1, 24);
    this.wall(35, 30, 1, 24);
    this.wall(47.5, -8, 1, 52);

    this.addBox(30, 17.9, 10, 0.22, 0.18, {
      material: this.tMaterial,
      collidable: false,
      shootable: false,
      baseY: 4.4,
      radar: false,
    });
  }

  private buildASite(): void {
    this.wall(24, -46, 1, 8);
    this.wall(24, -26.5, 1, 17);
    this.wall(29.5, -18, 11, 1);
    this.wall(46.5, -18, 7, 1);
    this.wall(15.5, -34, 17, 1);
    this.wall(15.5, -43, 17, 1);

    this.addBox(38.5, -35, 10, 8, 0.035, {
      material: new THREE.MeshStandardMaterial({ color: 0xb85a32, transparent: true, opacity: 0.25, roughness: 1 }),
      collidable: false,
      shootable: false,
      radar: false,
    });

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.2, 3.45, 48),
      new THREE.MeshBasicMaterial({ color: 0xeaa14e, transparent: true, opacity: 0.58, side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(37, 0.045, -35);
    this.group.add(ring);
  }

  private buildB(): void {
    this.wall(-32, 29, 1, 26);
    this.wall(-46.5, 16, 7, 1);
    this.wall(-33.5, 16, 3, 1);
    this.wall(-44, 6, 1, 20);
    this.wall(-34, 6, 1, 20);
    this.wall(-45, -4, 6, 1);
    this.wall(-29, -4, 10, 1);
    this.wall(-24, -23, 1, 18);
    this.wall(-24, -6, 1, 4);
    this.wall(-15.5, -15, 17, 1);
    this.wall(-15.5, -7, 17, 1);
    this.wall(-43, -38.5, 1, 13);
    this.wall(-33, -38.5, 1, 13);
    this.wall(-45, -32, 6, 1);
    this.wall(-29, -32, 10, 1);

    this.addBox(-37, -17, 11, 10, 0.035, {
      material: new THREE.MeshStandardMaterial({ color: 0xb85a32, transparent: true, opacity: 0.25, roughness: 1 }),
      collidable: false,
      shootable: false,
      radar: false,
    });

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.2, 3.45, 48),
      new THREE.MeshBasicMaterial({ color: 0xeaa14e, transparent: true, opacity: 0.58, side: THREE.DoubleSide }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(-37, 0.045, -17);
    this.group.add(ring);
  }

  private buildCatwalk(): void {
    const catwalkMaterial = new THREE.MeshStandardMaterial({ color: 0x756b59, roughness: 0.92 });
    this.addBox(12.5, -13, 11, 5, 0.08, {
      material: catwalkMaterial,
      collidable: false,
      shootable: false,
      radar: false,
    });
    this.addBox(12.5, -15.6, 11, 0.18, 0.9, {
      material: this.metalMaterial,
      collidable: false,
      shootable: false,
      radar: false,
    });
    this.addBox(12.5, -10.4, 11, 0.18, 0.9, {
      material: this.metalMaterial,
      collidable: false,
      shootable: false,
      radar: false,
    });
    for (let x = 7.5; x <= 18; x += 2.5) {
      this.addBox(x, -15.6, 0.14, 0.14, 1.15, {
        material: this.metalMaterial,
        collidable: false,
        shootable: false,
        radar: false,
      });
      this.addBox(x, -10.4, 0.14, 0.14, 1.15, {
        material: this.metalMaterial,
        collidable: false,
        shootable: false,
        radar: false,
      });
    }
  }

  private crate(x: number, z: number, size = 2.2, height = 1.45, baseY = 0): void {
    const box = this.addBox(x, z, size, size, height, {
      material: this.crateMaterial,
      baseY,
      kind: 'crate',
    });
    const edgeMaterial = new THREE.MeshStandardMaterial({ color: 0x4f3c28, roughness: 0.86 });
    const edge = 0.11;
    for (const offset of [-1, 1]) {
      this.addBox(x + offset * (size / 2 - edge / 2), z, edge, size + 0.03, height + 0.03, {
        material: edgeMaterial,
        collidable: false,
        shootable: false,
        baseY,
        radar: false,
      });
      this.addBox(x, z + offset * (size / 2 - edge / 2), size + 0.03, edge, height + 0.03, {
        material: edgeMaterial,
        collidable: false,
        shootable: false,
        baseY,
        radar: false,
      });
    }
    box.rotation.y = 0;
  }

  private buildCover(): void {
    this.crate(43, -43, 2.8, 2.2);
    this.crate(30.5, -28.5, 2.3, 1.5);
    this.crate(41.5, -25, 2.1, 1.35);
    this.crate(27, 4, 2.2, 1.45);
    this.crate(39, 5, 2.6, 1.6);
    this.crate(-44.5, -24, 2.6, 1.8);
    this.crate(-29.5, -10.5, 2.2, 1.45);
    this.crate(-39.5, -27, 2.1, 1.35);
    this.crate(3.8, 30, 2.1, 1.4);
    this.crate(-3.8, 5, 2.1, 1.4);
    this.crate(-38.5, 31, 2.4, 1.55);
    this.crate(-9, -45, 2.2, 1.35);
    this.crate(9, -45, 2.2, 1.35);
  }

  private buildDecorations(): void {
    const archMaterial = this.darkSandMaterial;
    for (const [x, z] of [
      [-38, 9],
      [31, -10],
      [0, 19],
    ]) {
      this.addBox(x - 4, z, 1.1, 1.3, 5.2, {
        material: archMaterial,
        collidable: false,
        shootable: false,
        radar: false,
      });
      this.addBox(x + 4, z, 1.1, 1.3, 5.2, {
        material: archMaterial,
        collidable: false,
        shootable: false,
        radar: false,
      });
      this.addBox(x, z, 9, 1.3, 0.9, {
        material: archMaterial,
        collidable: false,
        shootable: false,
        baseY: 4.75,
        radar: false,
      });
    }

    for (let index = 0; index < 18; index += 1) {
      const side = index % 2 === 0 ? -1 : 1;
      const x = side * (44 + this.random() * 3);
      const z = -42 + this.random() * 84;
      const height = 0.6 + this.random() * 0.8;
      const stone = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.25 + this.random() * 0.32, 0),
        new THREE.MeshStandardMaterial({ color: 0x806c50, roughness: 1 }),
      );
      stone.position.set(x, height / 2, z);
      stone.scale.y = height * 1.7;
      stone.castShadow = true;
      this.group.add(stone);
    }

    const poleMaterial = new THREE.MeshStandardMaterial({ color: 0x444b49, metalness: 0.5, roughness: 0.5 });
    for (const [x, z] of [
      [46, -47],
      [26, -20],
      [-26, -5],
      [-47, 14],
    ]) {
      this.addBox(x, z, 0.18, 0.18, 5.8, {
        material: poleMaterial,
        collidable: false,
        shootable: false,
        radar: false,
      });
      const lamp = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.18, 0.45),
        new THREE.MeshStandardMaterial({ color: 0xffd28a, emissive: 0xffb347, emissiveIntensity: 1.4 }),
      );
      lamp.position.set(x, 5.7, z);
      this.group.add(lamp);
    }
  }

  private floorLabel(text: string, x: number, z: number, width: number, color?: string): void {
    const texture = createLabelTexture(text, color);
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(width, width / 4),
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, opacity: 0.82 }),
    );
    label.rotation.x = -Math.PI / 2;
    label.position.set(x, 0.055, z);
    this.group.add(label);
  }

  private buildLabels(): void {
    this.floorLabel('T SPAWN', 0, 46, 8, '#e7a184');
    this.floorLabel('CT SPAWN', 0, -46, 8, '#9fc6e2');
    this.floorLabel('A LONG', 31, 7, 8);
    this.floorLabel('A SITE', 37, -38, 6, '#f0b068');
    this.floorLabel('MID', 0, 10, 5);
    this.floorLabel('MID DOORS', 0, -22, 7);
    this.floorLabel('CATWALK', 12.5, -13, 5);
    this.floorLabel('B TUNNELS', -38, 24, 8);
    this.floorLabel('B SITE', -37, -20, 6, '#f0b068');
  }

  updateDoors(actors: Actor[], delta: number): void {
    for (const door of this.doors) {
      const centerZ = (door.collider.minZ + door.collider.maxZ) / 2;
      const shouldOpen = actors.some(
        (actor) => actor.alive && Math.abs(actor.position.z - centerZ) < 4.8 && Math.abs(actor.position.x) < 8.5,
      );
      door.target = shouldOpen ? 1 : 0;
      const speed = shouldOpen ? 4.8 : 2.8;
      if (door.openness < door.target) {
        door.openness = Math.min(door.target, door.openness + delta * speed);
      } else if (door.openness > door.target) {
        door.openness = Math.max(door.target, door.openness - delta * speed);
      }
      door.left.position.x = door.baseLeftX - door.openness * 3.7;
      door.right.position.x = door.baseRightX + door.openness * 3.7;
      door.collider.enabled = door.openness < 0.72;
    }
  }

  segmentBlocked(start: THREE.Vector3, end: THREE.Vector3): boolean {
    const direction = end.clone().sub(start);
    for (const collider of this.colliders) {
      if (!collider.enabled) continue;
      if (this.segmentIntersectsBox(start, direction, collider)) return true;
    }
    return false;
  }

  private segmentIntersectsBox(start: THREE.Vector3, direction: THREE.Vector3, box: Collider): boolean {
    let tMin = 0;
    let tMax = 1;
    const axes: Array<[number, number, number, number]> = [
      [start.x, direction.x, box.minX, box.maxX],
      [start.y, direction.y, box.minY, box.maxY],
      [start.z, direction.z, box.minZ, box.maxZ],
    ];

    for (const [origin, delta, min, max] of axes) {
      if (Math.abs(delta) < 0.00001) {
        if (origin < min || origin > max) return false;
      } else {
        let near = (min - origin) / delta;
        let far = (max - origin) / delta;
        if (near > far) [near, far] = [far, near];
        tMin = Math.max(tMin, near);
        tMax = Math.min(tMax, far);
        if (tMin > tMax) return false;
      }
    }
    return tMax > 0.001 && tMin < 0.999;
  }
}
