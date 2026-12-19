import { PHYSICS } from '../constants';
import type { Dust2MapData } from '../map/dust2Data';
import type { MapBox, PlantZone, Vec3 } from '../../types/game';
import {
  clamp,
  dist3D,
  normalizeVec3,
  raycastMapBox,
  raycastRamp,
  resolveCircleBoxXZ,
  sampleRampHeight,
  type RayHitResult,
} from '../math';

export interface MoveInput {
  wishX: number; // world XZ desired move direction
  wishZ: number;
  maxSpeed: number;
  jump: boolean;
  crouch: boolean;
}

export class WorldPhysics {
  private readonly map: Dust2MapData;
  private readonly movementBoxes: MapBox[];
  private readonly sightBoxes: MapBox[];
  private readonly bulletBoxes: MapBox[];

  constructor(map: Dust2MapData) {
    this.map = map;
    this.movementBoxes = map.boxes.filter((b) => b.blocksMovement !== false);
    this.sightBoxes = map.boxes.filter((b) => b.blocksSight !== false);
    this.bulletBoxes = map.boxes.filter((b) => b.blocksBullets !== false);
  }

  public getFloorHeight(x: number, z: number, currentFeetY: number): number {
    let bestY = -100;
    const stepLimit = currentFeetY + PHYSICS.MAX_STEP_HEIGHT;

    for (const box of this.movementBoxes) {
      if (box.yaw) continue; // slanted doors are walls, not floors
      if (x >= box.minX - 0.15 && x <= box.maxX + 0.15 && z >= box.minZ - 0.15 && z <= box.maxZ + 0.15) {
        if (box.maxY <= stepLimit && box.maxY > bestY) {
          bestY = box.maxY;
        }
      }
    }

    for (const r of this.map.ramps) {
      const ry = sampleRampHeight(r, x, z);
      if (ry !== null && ry <= stepLimit + 0.18 && ry > bestY) {
        bestY = ry;
      }
    }

    return bestY;
  }

  private getCeilingHeight(x: number, z: number, feetY: number): number {
    let ceilY = 1000;
    for (const box of this.movementBoxes) {
      if (box.yaw) continue;
      if (x >= box.minX && x <= box.maxX && z >= box.minZ && z <= box.maxZ) {
        if (box.minY > feetY + 0.3 && box.minY < ceilY) {
          ceilY = box.minY;
        }
      }
    }
    return ceilY;
  }

  public stepCharacter(
    pos: Vec3,
    vel: Vec3,
    grounded: boolean,
    input: MoveInput,
    dt: number
  ): { grounded: boolean } {
    const height = input.crouch ? PHYSICS.CROUCH_HEIGHT : PHYSICS.STAND_HEIGHT;
    const radius = PHYSICS.PLAYER_RADIUS;

    // 1. Horizontal acceleration / friction
    let vx = vel.x;
    let vz = vel.z;
    const wishLen = Math.hypot(input.wishX, input.wishZ);
    const wishDirX = wishLen > 1e-5 ? input.wishX / wishLen : 0;
    const wishDirZ = wishLen > 1e-5 ? input.wishZ / wishLen : 0;

    if (grounded) {
      const speed = Math.hypot(vx, vz);
      if (speed > 0.001) {
        const control = Math.max(speed, 1.5);
        const drop = control * 8.5 * dt;
        const newSpeed = Math.max(0, speed - drop) / speed;
        vx *= newSpeed;
        vz *= newSpeed;
      }
      if (wishLen > 1e-5) {
        const currentProj = vx * wishDirX + vz * wishDirZ;
        const addSpeed = input.maxSpeed - currentProj;
        if (addSpeed > 0) {
          const accelSpeed = Math.min(addSpeed, 11.5 * input.maxSpeed * dt);
          vx += wishDirX * accelSpeed;
          vz += wishDirZ * accelSpeed;
        }
      }
    } else {
      if (wishLen > 1e-5) {
        const currentProj = vx * wishDirX + vz * wishDirZ;
        const addSpeed = input.maxSpeed - currentProj;
        if (addSpeed > 0) {
          const accelSpeed = Math.min(addSpeed, PHYSICS.AIR_ACCEL * input.maxSpeed * dt);
          vx += wishDirX * accelSpeed;
          vz += wishDirZ * accelSpeed;
        }
      }
    }

    // 2. Jump & Gravity
    let vy = vel.y;
    let isGrounded = grounded;
    if (isGrounded && input.jump) {
      vy = PHYSICS.JUMP_SPEED;
      isGrounded = false;
    }
    if (!isGrounded) {
      vy -= PHYSICS.GRAVITY * dt;
    }

    // 3. Apply XZ motion & resolve collisions iteratively
    let nextX = pos.x + vx * dt;
    let nextZ = pos.z + vz * dt;
    let nextY = pos.y + vy * dt;

    // Resolve horizontal overlaps against boxes whose vertical range intersects character torso
    for (let iter = 0; iter < 3; iter++) {
      for (const box of this.movementBoxes) {
        // Ignore floor surfaces below step height, and ceilings above head
        if (box.maxY <= nextY + PHYSICS.MAX_STEP_HEIGHT) continue;
        if (box.minY >= nextY + height - 0.05) continue;

        const push = resolveCircleBoxXZ(nextX, nextZ, radius, box);
        if (push) {
          nextX += push.px;
          nextZ += push.pz;
          // Cancel velocity moving into the wall normal
          const pLen = Math.hypot(push.px, push.pz);
          if (pLen > 1e-6) {
            const nx = push.px / pLen;
            const nz = push.pz / pLen;
            const vn = vx * nx + vz * nz;
            if (vn < 0) {
              vx -= vn * nx;
              vz -= vn * nz;
            }
          }
        }
      }
    }

    // 4. Vertical floor & ramp snapping
    const floorY = this.getFloorHeight(nextX, nextZ, pos.y);
    if (nextY <= floorY) {
      nextY = floorY;
      vy = 0;
      isGrounded = true;
    } else if (isGrounded && vy <= 0 && nextY - floorY <= 0.36) {
      // Smooth downward ramp adherence
      nextY = floorY;
      vy = 0;
      isGrounded = true;
    } else {
      isGrounded = false;
    }

    // 5. Ceiling clamp
    const ceilY = this.getCeilingHeight(nextX, nextZ, nextY);
    if (nextY + height > ceilY) {
      nextY = Math.max(floorY, ceilY - height);
      if (vy > 0) vy = 0;
    }

    pos.x = clamp(nextX, this.map.bounds.minX + 0.5, this.map.bounds.maxX - 0.5);
    pos.y = nextY;
    pos.z = clamp(nextZ, this.map.bounds.minZ + 0.5, this.map.bounds.maxZ - 0.5);
    vel.x = vx;
    vel.y = vy;
    vel.z = vz;

    return { grounded: isGrounded };
  }

  public raycastWorld(
    origin: Vec3,
    dir: Vec3,
    maxDist: number,
    mode: 'bullet' | 'sight' = 'bullet'
  ): (RayHitResult & { id: string }) | null {
    const nDir = normalizeVec3(dir);
    const list = mode === 'sight' ? this.sightBoxes : this.bulletBoxes;
    let closest: (RayHitResult & { id: string }) | null = null;
    let bestDist = maxDist;

    for (const box of list) {
      const hit = raycastMapBox(origin, nDir, bestDist, box);
      if (hit && hit.distance < bestDist) {
        bestDist = hit.distance;
        closest = { ...hit, id: box.id };
      }
    }

    for (const r of this.map.ramps) {
      const hit = raycastRamp(origin, nDir, bestDist, r);
      if (hit && hit.distance < bestDist) {
        bestDist = hit.distance;
        closest = { ...hit, id: r.id };
      }
    }

    return closest;
  }

  public hasLineOfSight(from: Vec3, to: Vec3): boolean {
    const d = dist3D(from, to);
    if (d < 0.05) return true;
    const dir = {
      x: (to.x - from.x) / d,
      y: (to.y - from.y) / d,
      z: (to.z - from.z) / d,
    };
    const hit = this.raycastWorld(from, dir, d - 0.12, 'sight');
    return hit === null;
  }

  public getPlantZoneAt(pos: Vec3): PlantZone | null {
    for (const zone of this.map.plantZones) {
      if (
        pos.x >= zone.minX &&
        pos.x <= zone.maxX &&
        pos.z >= zone.minZ &&
        pos.z <= zone.maxZ &&
        Math.abs(pos.y - zone.y) <= 1.2
      ) {
        return zone;
      }
    }
    return null;
  }

  public getAreaNameAt(x: number, z: number): string {
    let bestName = 'Dust2';
    let bestDist = Infinity;
    for (const label of this.map.areaLabels) {
      const d = Math.hypot(x - label.x, z - label.z);
      if (d < bestDist) {
        bestDist = d;
        bestName = `${label.name} (${label.cnName})`;
      }
    }
    return bestName;
  }

  public isInTunnel(x: number, z: number): boolean {
    const inUpper = x >= -40 && x <= -23 && z >= -14 && z <= 14;
    const inLower = x >= -24 && x <= -8 && z >= -3 && z <= 5;
    const inLongDoors = x >= 24 && x <= 36 && z >= 4 && z <= 14;
    return inUpper || inLower || inLongDoors;
  }
}
