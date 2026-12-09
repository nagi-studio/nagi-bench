import * as THREE from "three";
import type { PerspectiveCamera } from "three";
import { voxelMaterial, voxelSphere } from "@agentbench/voxel-kit";
import type { QualityTier } from "../post";
import { DEG, clamp01, hash, lerp, v3, type V3 } from "../units";
import { VoxelGrid, glowMaterial, shade, speckle, fbm3, type Colour } from "../voxel";
import { Actor, LOOK_ZHANG, TARGET_LOOKS, delegateLook, outfitSuit } from "../figures";
import { makeBackpack, makeCameraProp, makeGlove, makeMagazine, makePistol, makeScope, type Pistol } from "../props";
import { Puffs } from "../fx";

/**
 * Orbit. Scene units are metres, but the 5 km stand-off is compressed to 560 m so the
 * wheel station, the thirty delegates and the lone gunman can share one frame.
 *
 * Staging geometry (seen from Zhang at the origin, looking down -Z):
 *   - the Sun sets on the Earth's limb about 50 degrees to his left;
 *   - the wheel station hangs ahead, its flat face turned towards him;
 *   - the delegates come out of a hatch on that face and line up in the low sun.
 */

// --- geometry of the staging --------------------------------------------------
const SUN_AZIMUTH = 50 * DEG;
const ALPHA = 13 * DEG; // Earth's angular radius from the staging point
const EARTH_R = 6000;
const EARTH_D = EARTH_R / Math.sin(ALPHA);
const SUN_DIST = 45000;
const SUN_R = 400;

const SUN0: V3 = v3.norm([-Math.sin(SUN_AZIMUTH), -0.12, -Math.cos(SUN_AZIMUTH)]);
const W_RAW: V3 = [0.75, -0.66, 0];
const W: V3 = v3.norm(v3.sub(W_RAW, v3.scale(SUN0, v3.dot(W_RAW, SUN0))));
const EARTH_DIR: V3 = v3.add(v3.scale(SUN0, Math.cos(ALPHA)), v3.scale(W, Math.sin(ALPHA)));

/** Unit vector towards the Sun. progress 0 = clear of the limb, ~0.38 = half set, ~0.47 = gone. */
export function sunDirection(progress: number, out = new THREE.Vector3()): THREE.Vector3 {
  // The Earth lies below and ahead of him; the Sun comes down onto its upper limb.
  const a = ALPHA + lerp(2.2, -3.6, progress) * DEG;
  return out.set(
    EARTH_DIR[0] * Math.cos(a) - W[0] * Math.sin(a),
    EARTH_DIR[1] * Math.cos(a) - W[1] * Math.sin(a),
    EARTH_DIR[2] * Math.cos(a) - W[2] * Math.sin(a),
  );
}

/** Fraction of the solar disc still above the limb. */
export function sunVisible(progress: number): number {
  return clamp01((lerp(2.2, -3.6, progress) + 0.51) / 1.02);
}

// Station frame: N = outward radial at the hatch, A = wheel axis (towards Zhang), Y = A x N.
const N: V3 = v3.norm(v3.add(SUN0, [0, 0, 0.8]));
const A: V3 = v3.norm(v3.sub([0, 0, 1], v3.scale(N, N[2])));
const Y: V3 = v3.cross(A, N);

const GROUP = new THREE.Vector3(0, 0, -560);
const HATCH_LOCAL = new THREE.Vector3(-81, 0, 10);
const GROUP_LOCAL = new THREE.Vector3(-81, 0, 38);
const STATION_POS = GROUP.clone().sub(new THREE.Vector3(...N).multiplyScalar(GROUP_LOCAL.x).add(new THREE.Vector3(...A).multiplyScalar(GROUP_LOCAL.z)));

/** The group faces along the wheel's axis: towards the photographer, Zhang and the camera, with the station behind them. */
export const FACING: V3 = v3.norm([A[0], 0, A[2]]);
const SIDE: V3 = v3.norm([FACING[2], 0, -FACING[0]]);

const ROWS = [7, 10, 13];
const ROW_Y = [-1.6, 0.2, 2.0];
const ROW_BACK = [0, 1.8, 3.6];
const SPACING = 2.5;

export interface Delegate {
  actor: Actor;
  index: number;
  row: number;
  col: number;
  slot: THREE.Vector3;
  /** 0..2 for the three men in the front row, otherwise -1. */
  target: number;
  /** One of the five who are hit. */
  victim: boolean;
  seed: number;
  /** Visor state: false = gold, true = cracked and frosted. */
  cracked: boolean;
}

function isLand(x: number, y: number, z: number): { land: boolean; cloud: boolean; lat: number } {
  const len = Math.hypot(x, y, z) || 1;
  const nx = x / len, ny = y / len, nz = z / len;
  const land = fbm3(nx * 2.3 + 5.2, ny * 2.3 + 1.7, nz * 2.3 + 8.1, 5, 11) > 0.53;
  const cloud = fbm3(nx * 5.0 + 9.4, ny * 7.0 + 3.3, nz * 5.0 + 2.2, 4, 23) > 0.57;
  return { land, cloud, lat: Math.abs(ny) };
}

function earthColour(x: number, y: number, z: number, c: number): Colour {
  const dx = x + 0.5 - c, dy = y + 0.5 - c, dz = z + 0.5 - c;
  const { land, cloud, lat } = isLand(dx, dy, dz);
  const s = hash(x, y, z, 5);
  let colour: Colour;
  if (lat > 0.87) colour = 0xe6edf2;
  else if (land) {
    const dry = fbm3(dx * 0.07, dy * 0.07, dz * 0.07, 3, 41);
    colour = dry > 0.56 ? 0xa58d5e : dry > 0.47 ? 0x5d6b3c : 0x2f5f3b;
    if (lat > 0.7) colour = 0x7d8a78;
  } else colour = s > 0.93 ? 0x1a6a9c : 0x0c2f5c;
  if (cloud) colour = s > 0.5 ? 0xf1f4f7 : 0xd4dbe2;
  return shade(colour, 0.92 + s * 0.16);
}

function radialTexture(draw: (ctx: CanvasRenderingContext2D, size: number) => void, size = 256): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeStars(): THREE.Points {
  const count = 2600;
  const positions = new Float32Array(count * 3);
  const colours = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // uniform on the sphere, with a denser band for the galaxy
    const u = hash(i, 1) * 2 - 1;
    const t = hash(i, 2) * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    let x = r * Math.cos(t), y = u, z = r * Math.sin(t);
    if (hash(i, 3) < 0.45) {
      y *= 0.22;
      const l = Math.hypot(x, y, z);
      x /= l; y /= l; z /= l;
    }
    positions[i * 3] = x * 60000;
    positions[i * 3 + 1] = y * 60000;
    positions[i * 3 + 2] = z * 60000;
    const b = 0.1 + Math.pow(hash(i, 4), 7) * 2.4;
    const tint = hash(i, 5);
    colours[i * 3] = b * (tint > 0.8 ? 1 : 0.82);
    colours[i * 3 + 1] = b * 0.88;
    colours[i * 3 + 2] = b * (tint < 0.25 ? 1 : 0.86);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colours, 3));
  const material = new THREE.PointsMaterial({
    size: 2.2,
    sizeAttenuation: false,
    vertexColors: true,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  points.renderOrder = -100;
  return points;
}

export class SpaceSet {
  readonly group = new THREE.Group();
  readonly sunLight = new THREE.DirectionalLight(0xfff0dc, 4.2);
  readonly fillLight = new THREE.DirectionalLight(0xc4d2ec, 1.5);
  readonly hemi = new THREE.HemisphereLight(0x7c96c8, 0x10141c, 0.36);
  readonly flood = new THREE.PointLight(0xdbe6ff, 24, 0, 1.2);
  readonly flash = new THREE.PointLight(0xffffff, 0, 0, 1.3);
  readonly muzzleLight = new THREE.PointLight(0xffc27a, 0, 40, 1.5);
  readonly sunDir = new THREE.Vector3();
  readonly sunMesh: THREE.Mesh;
  readonly flare: THREE.Sprite;
  readonly halo: THREE.Mesh;
  readonly stars = makeStars();
  readonly earth: THREE.Mesh;
  readonly station = new THREE.Group();
  readonly hatch = new THREE.Group();
  readonly hatchDoor: THREE.Mesh;
  readonly hatchLamp: THREE.MeshBasicMaterial;
  readonly hatchPoint = new THREE.Vector3();
  readonly groupCentre = GROUP.clone();
  readonly facing = new THREE.Vector3(...FACING);
  readonly axis = new THREE.Vector3(...A);
  readonly delegates: Delegate[] = [];
  readonly photographer: Actor;
  readonly cameraProp: THREE.Group;
  readonly zhang: Actor;
  readonly pistol: Pistol;
  readonly scope: THREE.Mesh;
  readonly glove: THREE.Mesh;
  readonly magazines: THREE.Mesh[] = [];
  readonly muzzleFlash: THREE.Mesh;
  readonly puffs = new Puffs(1600, new THREE.MeshBasicMaterial({ toneMapped: true }));
  sunProgress = 0;

  constructor(tier: QualityTier) {
    const g = this.group;
    g.name = "set:space";
    // The planet is one merged block mesh; a software rasteriser gets a coarser one.
    const EARTH_RV = tier.name === "software" ? 40 : 64;
    const EARTH_VOX = EARTH_R / EARTH_RV;

    // --- sky -----------------------------------------------------------------
    g.add(this.stars);
    const sunGeometry = voxelSphere(5, 0xfff0d2, { voxel: SUN_R / 5 });
    this.sunMesh = new THREE.Mesh(sunGeometry, glowMaterial(36));
    this.sunMesh.frustumCulled = false;
    g.add(this.sunMesh);

    const flareTexture = radialTexture((ctx, size) => {
      const h = size / 2;
      const grad = ctx.createRadialGradient(h, h, 0, h, h, h);
      grad.addColorStop(0, "rgba(255,244,224,1)");
      grad.addColorStop(0.05, "rgba(255,214,160,0.85)");
      grad.addColorStop(0.16, "rgba(255,150,70,0.32)");
      grad.addColorStop(0.45, "rgba(255,110,50,0.08)");
      grad.addColorStop(1, "rgba(255,90,40,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.13;
        const long = i % 3 === 0 ? 1 : 0.55;
        const ray = ctx.createLinearGradient(h, h, h + Math.cos(a) * h * long, h + Math.sin(a) * h * long);
        ray.addColorStop(0, "rgba(255,220,170,0.5)");
        ray.addColorStop(1, "rgba(255,160,90,0)");
        ctx.strokeStyle = ray;
        ctx.lineWidth = i % 3 === 0 ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(h, h);
        ctx.lineTo(h + Math.cos(a) * h * long, h + Math.sin(a) * h * long);
        ctx.stroke();
      }
      const streak = ctx.createLinearGradient(0, h, size, h);
      streak.addColorStop(0, "rgba(255,150,80,0)");
      streak.addColorStop(0.5, "rgba(255,205,150,0.55)");
      streak.addColorStop(1, "rgba(255,150,80,0)");
      ctx.fillStyle = streak;
      ctx.fillRect(0, h - 2, size, 4);
    });
    this.flare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: flareTexture,
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
        transparent: true,
      }),
    );
    this.flare.scale.setScalar(4400);
    this.flare.renderOrder = 50;
    g.add(this.flare);

    // --- Earth ---------------------------------------------------------------
    const earthGeometry = voxelSphere(EARTH_RV, (x, y, z, d) => (d > 1 ? null : earthColour(x, y, z, EARTH_RV)), { voxel: EARTH_VOX });
    this.earth = new THREE.Mesh(earthGeometry, new THREE.MeshLambertMaterial({ vertexColors: true }));
    this.earth.position.set(EARTH_DIR[0] * EARTH_D, EARTH_DIR[1] * EARTH_D, EARTH_DIR[2] * EARTH_D);
    this.earth.frustumCulled = false;
    g.add(this.earth);

    // City lights: tiny cubes clustered on land, only on the hemisphere that faces the staging point.
    const cityCount = 1200;
    const cityLights = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), cityCount);
    const matrix = new THREE.Matrix4();
    const quat = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const scl = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const tint = new THREE.Color();
    const UP = new THREE.Vector3(0, 1, 0);
    let placed = 0;
    for (let i = 0; placed < cityCount && i < cityCount * 60; i++) {
      const u = hash(i, 71) * 2 - 1;
      const t = hash(i, 72) * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      normal.set(r * Math.cos(t), u, r * Math.sin(t));
      if (normal.x * EARTH_DIR[0] + normal.y * EARTH_DIR[1] + normal.z * EARTH_DIR[2] > -0.1) continue;
      const land = isLand(normal.x, normal.y, normal.z);
      if (!land.land || land.cloud) continue;
      if (fbm3(normal.x * 7 + 3.3, normal.y * 7 + 1.1, normal.z * 7 + 8.8, 2, 77) < 0.5) continue;
      const size = 16 + hash(i, 74) * 26;
      pos.copy(normal).multiplyScalar(EARTH_R + 100);
      quat.setFromUnitVectors(UP, normal);
      scl.set(size, size * 0.4, size);
      matrix.compose(pos, quat, scl);
      cityLights.setMatrixAt(placed, matrix);
      tint.setHex(hash(i, 73) > 0.3 ? 0xffbe72 : 0xffe0aa).multiplyScalar(0.7 + Math.pow(hash(i, 75), 3) * 2.2);
      cityLights.setColorAt(placed, tint);
      placed++;
    }
    cityLights.count = placed;
    cityLights.instanceMatrix.needsUpdate = true;
    if (cityLights.instanceColor) cityLights.instanceColor.needsUpdate = true;
    cityLights.position.copy(this.earth.position);
    cityLights.frustumCulled = false;
    g.add(cityLights);

    const haloTexture = radialTexture((ctx, size) => {
      const h = size / 2;
      const grad = ctx.createRadialGradient(h, h, h * 0.76, h, h, h);
      grad.addColorStop(0, "rgba(0,0,0,0)");
      grad.addColorStop(0.2, "rgba(120,180,255,0.95)");
      grad.addColorStop(0.3, "rgba(70,140,255,0.4)");
      grad.addColorStop(0.55, "rgba(40,90,210,0.12)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    });
    this.halo = new THREE.Mesh(
      new THREE.PlaneGeometry(EARTH_R * 2.5, EARTH_R * 2.5),
      new THREE.MeshBasicMaterial({
        map: haloTexture,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.5,
      }),
    );
    this.halo.position.copy(this.earth.position);
    this.halo.renderOrder = -50;
    g.add(this.halo);

    // --- lights --------------------------------------------------------------
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(tier.shadowSize, tier.shadowSize);
    this.sunLight.shadow.bias = -0.0004;
    this.sunLight.shadow.normalBias = 0.03;
    g.add(this.sunLight, this.sunLight.target);
    this.fillLight.position.set(0.6, 0.3, 0.75).multiplyScalar(100);
    g.add(this.fillLight, this.hemi, this.flash, this.muzzleLight);

    // --- station -------------------------------------------------------------
    this.buildStation();
    g.add(this.station);
    this.station.updateMatrixWorld(true);
    this.hatchPoint.copy(HATCH_LOCAL).applyMatrix4(this.station.matrixWorld);
    this.hatchDoor = this.hatch.getObjectByName("door") as THREE.Mesh;
    this.hatchLamp = (this.hatch.getObjectByName("lamp") as THREE.Mesh).material as THREE.MeshBasicMaterial;
    this.flood.position.copy(this.hatchPoint).addScaledVector(this.axis, 7);
    g.add(this.flood);

    // --- cast ----------------------------------------------------------------
    let index = 0;
    for (let row = 0; row < ROWS.length; row++) {
      const count = ROWS[row]!;
      for (let col = 0; col < count; col++) {
        const target = row === 0 && col >= 2 && col <= 4 ? col - 2 : -1;
        const victim = target >= 0 || (row === 0 && col === 5) || (row === 1 && col === 4);
        const look = target >= 0 ? TARGET_LOOKS[target]! : delegateLook(index + 40);
        const actor = new Actor({
          look,
          faces: {
            shock: { eyes: look.eyes === "glasses" ? "glasses" : "wide", browStyle: "raised", mouth: "shout" },
            calm: { mouth: "neutral" },
          },
          outfit: outfitSuit(),
          heightM: 1.68 + hash(index, 9) * 0.14,
          visor: true,
          hand: "#aab2ba",
          under: "#dfe3e7",
        });
        actor.figure.anchors.back.add(makeBackpack());
        const slot = GROUP.clone()
          .addScaledVector(new THREE.Vector3(...SIDE), (col - (count - 1) / 2) * SPACING + (hash(index, 1) - 0.5) * 0.5)
          .add(new THREE.Vector3(0, ROW_Y[row]! + (hash(index, 2) - 0.5) * 0.5, 0))
          .addScaledVector(new THREE.Vector3(...FACING), -ROW_BACK[row]! + (hash(index, 3) - 0.5) * 0.5);
        this.delegates.push({ actor, index, row, col, slot, target, victim, seed: index, cracked: false });
        g.add(actor.root);
        index++;
      }
    }

    this.photographer = new Actor({
      look: delegateLook(3),
      outfit: outfitSuit({ band: "#e0a020" }),
      heightM: 1.74,
      visor: true,
      hand: "#aab2ba",
      under: "#dfe3e7",
    });
    this.photographer.figure.anchors.back.add(makeBackpack(0xe0a020));
    this.cameraProp = makeCameraProp();
    this.cameraProp.position.set(0, 0.2 * 1.8 / 32, 1.6 * 1.8 / 32);
    this.photographer.figure.anchors.handR.add(this.cameraProp);
    g.add(this.photographer.root);

    this.zhang = new Actor({
      look: LOOK_ZHANG,
      faces: {
        think: { browStyle: "stern" },
        soft: { browStyle: "soft", mouth: "neutral" },
      },
      outfit: outfitSuit({ band: "#c0392b" }),
      extraOutfits: { bare: outfitSuit({ band: "#c0392b", bare: true }) },
      heightM: 1.82,
      visor: true,
      hand: "#c4ced8",
      under: "#dfe3e7",
    });
    this.zhang.figure.anchors.back.add(makeBackpack(0xc0392b));
    this.pistol = makePistol();
    this.zhang.figure.anchors.handR.add(this.pistol.group);
    this.scope = makeScope();
    this.zhang.figure.anchors.handL.add(this.scope);
    this.glove = makeGlove();
    g.add(this.glove);
    for (let i = 0; i < 2; i++) {
      const mag = makeMagazine();
      mag.position.set(0.4 * (i ? 1 : -1) * 1.8 / 32, 0, 0);
      this.zhang.figure.anchors.hipL.add(mag);
      this.magazines.push(mag);
    }
    this.muzzleFlash = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.24), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6, 3) }));
    this.pistol.muzzle.add(this.muzzleFlash);
    g.add(this.zhang.root);
    g.add(this.puffs.mesh);

    this.setSun(0);
    this.focusShadow(new THREE.Vector3(), 8);
  }

  private buildStation(): void {
    const NX = 112, NY = 112, NZ = 40, cx = 56, cy = 56, cz = 20;
    const hull = new VoxelGrid(NX, NY, NZ);
    const lit = new VoxelGrid(NX, NY, NZ);
    const hullBase = 0xb3b9c0;
    for (let y = 0; y < NY; y++) {
      for (let x = 0; x < NX; x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
        const r = Math.hypot(dx, dy);
        const ring = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2)) * 96);
        for (let z = 0; z < NZ; z++) {
          const dz = z + 0.5 - cz;
          const adz = Math.abs(dz);
          let colour: Colour | null = null;
          let light: Colour | null = null;
          if (r >= 37 && r <= 44 && adz <= 5) {
            // rim: a ring of habitat
            const outer = r > 43.4;
            colour = speckle(outer ? 0x9da4ab : hullBase, x, y, z, 0.07, 3);
            if (ring % 6 === 0) colour = shade(colour, 0.82);
            if (adz > 4.4 && !outer && adz < 4.6) {
              // window belt on both flat faces
              if (ring % 4 === 1 && hash(x, y, z, 8) > 0.22) light = hash(x, y, z, 9) > 0.25 ? 0xffd58a : 0xbfe0ff;
            }
            if (outer && adz < 1.2 && ring % 6 === 2) light = 0xffd58a;
          } else if (r <= 6 && adz <= 8) {
            colour = speckle(r > 5.4 ? 0x8f969d : 0xa9afb6, x, y, z, 0.06, 4);
            if (adz > 7.4 && r < 4) colour = 0x5d646b;
          } else if (r <= 3 && dz > 8 && dz <= 11) {
            colour = 0x6b7279; // docking collar
          } else if (r <= 0.8 && dz > 11 && dz <= 17) {
            colour = 0x8f969d; // antenna mast
          } else if (r > 6 && r < 37 && adz <= 1.6) {
            // six spokes
            const a = ((Math.atan2(dy, dx) + Math.PI) % (Math.PI / 3)) - Math.PI / 6;
            if (r * Math.sin(Math.abs(a)) <= 1.7 && r * Math.cos(a) > 0) {
              colour = speckle(0xa4aab1, x, y, z, 0.06, 5);
              if (adz > 0.9 && Math.floor(r) % 5 === 0) light = 0xffd58a;
            }
          } else if (dz < -8.6 && dz > -10.6 && Math.abs(dx) <= 27 && Math.abs(dy) >= 9 && Math.abs(dy) <= 14) {
            // solar wings behind the hub
            const grid = Math.abs(Math.round(dx)) % 4 === 0 || Math.abs(Math.round(dy)) % 3 === 0;
            colour = grid ? 0x3b5c98 : 0x17264a;
          } else if (dz < -8.6 && dz > -10.6 && Math.abs(dx) <= 1.6 && Math.abs(dy) < 9) {
            colour = 0x7c838a;
          }
          if (light !== null) {
            lit.set(x, y, z, light);
          } else if (colour !== null) {
            hull.set(x, y, z, colour);
          }
        }
      }
    }
    // hatch well on the +Z face
    hull.carve(13, 53, 24, 17, 58, 24);
    hull.box(13, 53, 23, 17, 58, 23, 0x1b1f24);
    lit.box(13, 53, 22, 17, 58, 22, 0xffe1a8);
    lit.box(13, 53, 23, 13, 58, 23, 0x8fb7ff);
    lit.box(17, 53, 23, 17, 58, 23, 0x8fb7ff);

    const hullMesh = hull.mesh(2, new THREE.MeshLambertMaterial({ vertexColors: true }), "center");
    hullMesh.frustumCulled = false;
    this.station.add(hullMesh);
    const litMesh = new THREE.Mesh(lit.geometry(2, "center"), glowMaterial(2.0));
    litMesh.frustumCulled = false;
    this.station.add(litMesh);

    // hatch assembly, one-metre voxels
    this.hatch.position.set(HATCH_LOCAL.x, HATCH_LOCAL.y, HATCH_LOCAL.z + 0.3);
    const frame = new VoxelGrid(15, 15, 1);
    const door = new VoxelGrid(15, 15, 1);
    for (let y = 0; y < 15; y++) {
      for (let x = 0; x < 15; x++) {
        const d = Math.hypot(x - 7, y - 7);
        if (d <= 7.3 && d > 5.6) frame.set(x, y, 0, (x + y) % 4 < 2 ? 0xd6a21e : 0x3a3f45);
        else if (d <= 5.6) door.set(x, y, 0, speckle(d > 4.4 ? 0x6f7780 : 0x8d959d, x, y, 0, 0.05, 2));
      }
    }
    door.box(6, 4, 0, 8, 10, 0, 0x4c535a);
    door.box(4, 6, 0, 10, 8, 0, 0x4c535a);
    const frameMesh = frame.mesh(1, voxelMaterial({ roughness: 0.7, metalness: 0.2 }), "center");
    this.hatch.add(frameMesh);
    const doorMesh = door.mesh(1, voxelMaterial({ roughness: 0.6, metalness: 0.3 }), "center");
    doorMesh.name = "door";
    this.hatch.add(doorMesh);
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 0.3, 0.2) }));
    lamp.name = "lamp";
    lamp.position.set(0, 8.6, 0.4);
    this.hatch.add(lamp);
    for (const sx of [-9, 9]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.5, 3.0) }));
      bar.scale.set(1.2, 5, 1.2);
      bar.position.set(sx, 0, 0.5);
      this.hatch.add(bar);
    }
    this.station.add(this.hatch);
    this.station.position.copy(STATION_POS);
    this.station.quaternion.setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(new THREE.Vector3(...N), new THREE.Vector3(...Y), new THREE.Vector3(...A)),
    );
  }

  /** Set the time of day. 0 = full sun, ~0.47 and beyond = the Sun is behind the Earth. */
  setSun(progress: number): void {
    this.sunProgress = progress;
    sunDirection(progress, this.sunDir);
    const visible = sunVisible(progress);
    this.sunMesh.position.copy(this.sunDir).multiplyScalar(SUN_DIST);
    this.flare.position.copy(this.sunMesh.position);
    (this.flare.material as THREE.SpriteMaterial).opacity = 0.8 * Math.pow(visible, 0.8);
    const warm = new THREE.Color(0xff3a14).lerp(new THREE.Color(0xfff0dc), Math.pow(visible, 0.8));
    this.sunLight.color.copy(warm);
    this.sunLight.intensity = 4.2 * Math.pow(visible, 0.6);
    (this.halo.material as THREE.MeshBasicMaterial).opacity = 0.14 + 0.3 * visible;
  }

  /** Centre the sun's shadow frustum on whatever the current shot is looking at. */
  focusShadow(centre: THREE.Vector3, radius: number): void {
    const light = this.sunLight;
    light.target.position.copy(centre);
    light.position.copy(centre).addScaledVector(this.sunDir, radius * 3);
    const camera = light.shadow.camera;
    camera.left = -radius;
    camera.right = radius;
    camera.top = radius;
    camera.bottom = -radius;
    camera.near = 0.5;
    camera.far = radius * 6;
    camera.updateProjectionMatrix();
    light.target.updateMatrixWorld();
  }

  /** 0 = sealed, 1 = slid open. */
  setHatch(open: number): void {
    this.hatchDoor.position.y = open * 12;
  }

  /** false = red (still pressurised), true = green (airlock evacuated). */
  setLamp(green: boolean): void {
    this.hatchLamp.color.setRGB(green ? 0.3 : 6, green ? 6 : 0.3, green ? 1.2 : 0.2);
  }

  /** Per-frame housekeeping that depends on the camera. */
  update(camera: PerspectiveCamera): void {
    this.halo.quaternion.copy(camera.quaternion);
    this.stars.position.copy(camera.position);
  }
}

export const SPACE_GEOMETRY = { SUN_DIST, SUN_R, EARTH_R, EARTH_D, EARTH_DIR, ALPHA, N, A, Y, FACING };
