import { lerp } from '../math';
import type { HitZone } from '../types';
import type { Character } from '../entities/Character';
import type { WeaponDef } from '../weapons/weapons';

/**
 * Damage multiplier per hit zone, relative to a chest hit. The head uses the weapon's
 * own `headshotMult` (2.0 for every gun), so a headshot always does twice the body damage.
 */
export const ZONE_MULT: Record<HitZone, number> = {
  head: 1,
  chest: 1,
  stomach: 1.25,
  arms: 0.9,
  legs: 0.75,
};

export const ZONE_LABEL: Record<HitZone, string> = {
  head: '头部',
  chest: '胸部',
  stomach: '腹部',
  arms: '手臂',
  legs: '腿部',
};

interface Hitbox {
  zone: HitZone;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
}

/**
 * Hitboxes in character-local space: x = right, y = up from the feet, z = back.
 * The same numbers are used by the renderer to draw debug boxes.
 */
export const HITBOXES: Hitbox[] = [
  { zone: 'head', x0: -0.12, x1: 0.12, y0: 1.5, y1: 1.78, z0: -0.13, z1: 0.13 },
  { zone: 'chest', x0: -0.2, x1: 0.2, y0: 1.17, y1: 1.5, z0: -0.13, z1: 0.13 },
  { zone: 'stomach', x0: -0.19, x1: 0.19, y0: 0.8, y1: 1.17, z0: -0.12, z1: 0.12 },
  { zone: 'arms', x0: -0.32, x1: -0.2, y0: 0.92, y1: 1.5, z0: -0.11, z1: 0.11 },
  { zone: 'arms', x0: 0.2, x1: 0.32, y0: 0.92, y1: 1.5, z0: -0.11, z1: 0.11 },
  { zone: 'legs', x0: -0.19, x1: 0.19, y0: 0, y1: 0.8, z0: -0.11, z1: 0.11 },
];

const CROUCH_SCALE = 0.75;

export interface CharHit {
  t: number;
  zone: HitZone;
}

const scratch: CharHit = { t: 0, zone: 'chest' };

/**
 * Ray vs. the hitboxes of one character. Returns the nearest zone hit (shared object)
 * or null. `dir` must be normalised.
 */
export function rayHitCharacter(
  c: Character,
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  maxT: number,
): CharHit | null {
  // Cheap reject: closest approach of the ray to the body centre.
  const cx = c.pos.x - ox;
  const cy = c.pos.y + 0.9 - oy;
  const cz = c.pos.z - oz;
  const along = cx * dx + cy * dy + cz * dz;
  if (along < -1.2 || along > maxT + 1.2) return null;
  const px = cx - dx * along;
  const py = cy - dy * along;
  const pz = cz - dz * along;
  if (px * px + py * py + pz * pz > 1.44) return null;

  // Into character-local space.
  const s = Math.sin(c.yaw);
  const co = Math.cos(c.yaw);
  const rx = ox - c.pos.x;
  const ry = oy - c.pos.y;
  const rz = oz - c.pos.z;
  const lox = rx * co - rz * s;
  const loy = ry;
  const loz = rx * s + rz * co;
  const ldx = dx * co - dz * s;
  const ldy = dy;
  const ldz = dx * s + dz * co;
  const scale = lerp(1, CROUCH_SCALE, c.crouchAmount);

  let best = maxT;
  let zone: HitZone | null = null;
  for (let i = 0; i < HITBOXES.length; i++) {
    const b = HITBOXES[i];
    let tmin = 0;
    let tmax = best;
    // X slab
    if (Math.abs(ldx) < 1e-9) {
      if (lox < b.x0 || lox > b.x1) continue;
    } else {
      const inv = 1 / ldx;
      let t1 = (b.x0 - lox) * inv;
      let t2 = (b.x1 - lox) * inv;
      if (t1 > t2) {
        const t = t1;
        t1 = t2;
        t2 = t;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }
    // Y slab (scaled by crouch)
    const y0 = b.y0 * scale;
    const y1 = b.y1 * scale;
    if (Math.abs(ldy) < 1e-9) {
      if (loy < y0 || loy > y1) continue;
    } else {
      const inv = 1 / ldy;
      let t1 = (y0 - loy) * inv;
      let t2 = (y1 - loy) * inv;
      if (t1 > t2) {
        const t = t1;
        t1 = t2;
        t2 = t;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }
    // Z slab
    if (Math.abs(ldz) < 1e-9) {
      if (loz < b.z0 || loz > b.z1) continue;
    } else {
      const inv = 1 / ldz;
      let t1 = (b.z0 - loz) * inv;
      let t2 = (b.z1 - loz) * inv;
      if (t1 > t2) {
        const t = t1;
        t1 = t2;
        t2 = t;
      }
      if (t1 > tmin) tmin = t1;
      if (t2 < tmax) tmax = t2;
      if (tmin > tmax) continue;
    }
    if (tmin < best) {
      best = tmin;
      zone = b.zone;
    }
  }
  if (!zone) return null;
  scratch.t = best;
  scratch.zone = zone;
  return scratch;
}

const RANGE_UNIT = 12.7;

/** Damage after range falloff and hit-zone multiplier (before armour). */
export function computeDamage(def: WeaponDef, dist: number, zone: HitZone, base = def.damage): number {
  const falloff = Math.pow(def.rangeMod, dist / RANGE_UNIT);
  const zm = zone === 'head' ? def.headshotMult : ZONE_MULT[zone];
  return base * falloff * zm;
}
