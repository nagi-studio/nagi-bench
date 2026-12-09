import { PLAYER } from '../config';
import { lerp } from '../math';
import { emptyInput } from '../types';
import type { InputFrame, Slot, Team, Vec3, WeaponId } from '../types';
import { WEAPONS, makeWeapon } from '../weapons/weapons';
import type { WeaponDef } from '../weapons/weapons';

export interface WeaponInstance {
  def: WeaponDef;
  ammo: number;
  reserve: number;
}

export const SLOT_ORDER: Slot[] = ['primary', 'secondary', 'melee', 'c4'];

/**
 * One combatant. Holds both the physical body the collision solver moves and all the
 * weapon / round state. Rendering and audio only ever read from here.
 */
export class Character {
  // ── Body ──
  pos: Vec3 = { x: 0, y: 0, z: 0 };
  prevPos: Vec3 = { x: 0, y: 0, z: 0 };
  vel: Vec3 = { x: 0, y: 0, z: 0 };
  yaw = 0;
  pitch = 0;
  /** Values at the start of the current tick, for render interpolation. */
  prevYaw = 0;
  prevPitch = 0;
  /** Recoil offset added on top of the aim angles. */
  punchPitch = 0;
  punchYaw = 0;
  onGround = true;
  crouchAmount = 0;
  height: number = PLAYER.height;
  readonly halfWidth: number = PLAYER.halfWidth;

  // ── Vitals ──
  hp = 100;
  armor = 0;
  helmet = false;
  alive = true;
  kills = 0;
  deaths = 0;

  // ── Weapons ──
  primary: WeaponInstance | null = null;
  secondary: WeaponInstance | null = null;
  melee: WeaponInstance = makeWeapon('knife');
  hasBomb = false;
  activeSlot: Slot = 'secondary';
  pendingSlot: Slot | null = null;
  lastSlot: Slot = 'melee';
  switchTimer = 0;
  fireCooldown = 0;
  reloadTimer = 0;
  reloadDuration = 0;
  /** Number of consecutive shots in the current spray; drives the recoil pattern. */
  sprayIndex = 0;
  lastShotTime = -10;
  /** Accumulated per-shot inaccuracy. */
  inaccuracy = 0;
  scopeLevel = 0;
  scopeResume = 0;

  // ── Bomb interaction ──
  plantProgress = 0;
  defusing = false;

  /** Filled by the player input source or by the bot brain every tick. */
  input: InputFrame = emptyInput();
  /** True while a human is driving this character (own character or a taken-over bot). */
  controlledByPlayer = false;

  // ── Presentation helpers (written by the sim, read by the renderer) ──
  walkPhase = 0;
  stepDist = 0;
  deathTime = -1;
  /** Direction the killing shot came from, used to pick the fall direction. */
  deathFromX = 0;
  deathFromZ = 1;
  lastHurtTime = -10;
  lastHurtBy = -1;
  /** Simulation time until which the enemy team has this character spotted. */
  spottedUntil = -1;

  constructor(
    readonly id: number,
    public name: string,
    readonly team: Team,
    /** True for the character that belongs to the human player from the start. */
    readonly isPlayerSlot: boolean,
  ) {}

  eyeHeight(): number {
    return lerp(PLAYER.eyeHeight, PLAYER.crouchEyeHeight, this.crouchAmount);
  }

  eye(out: Vec3): Vec3 {
    out.x = this.pos.x;
    out.y = this.pos.y + this.eyeHeight();
    out.z = this.pos.z;
    return out;
  }

  weaponIn(slot: Slot): WeaponInstance | null {
    switch (slot) {
      case 'primary':
        return this.primary;
      case 'secondary':
        return this.secondary;
      case 'melee':
        return this.melee;
      default:
        return null;
    }
  }

  /** Currently held weapon, or null while holding the bomb. */
  activeWeapon(): WeaponInstance | null {
    return this.weaponIn(this.activeSlot);
  }

  hasSlot(slot: Slot): boolean {
    if (slot === 'c4') return this.hasBomb;
    return this.weaponIn(slot) !== null;
  }

  /** Top movement speed for the weapon in hand. */
  moveSpeed(): number {
    const w = this.activeWeapon();
    if (!w) return 6.1;
    if (w.def.scopedSpeed !== undefined && this.scopeLevel > 0) return w.def.scopedSpeed;
    return w.def.moveSpeed;
  }

  giveWeapon(id: WeaponId): WeaponInstance {
    return makeWeapon(id);
  }

  resetForRound(x: number, y: number, z: number, yaw: number): void {
    this.pos.x = this.prevPos.x = x;
    this.pos.y = this.prevPos.y = y;
    this.pos.z = this.prevPos.z = z;
    this.vel.x = this.vel.y = this.vel.z = 0;
    this.yaw = this.prevYaw = yaw;
    this.pitch = this.prevPitch = 0;
    this.punchPitch = this.punchYaw = 0;
    this.onGround = true;
    this.crouchAmount = 0;
    this.height = PLAYER.height;
    this.hp = 100;
    this.alive = true;
    this.hasBomb = false;
    this.activeSlot = 'secondary';
    this.pendingSlot = null;
    this.lastSlot = 'melee';
    this.switchTimer = 0;
    this.fireCooldown = 0;
    this.reloadTimer = 0;
    this.reloadDuration = 0;
    this.sprayIndex = 0;
    this.lastShotTime = -10;
    this.inaccuracy = 0;
    this.scopeLevel = 0;
    this.scopeResume = 0;
    this.plantProgress = 0;
    this.defusing = false;
    this.walkPhase = 0;
    this.stepDist = 0;
    this.deathTime = -1;
    this.lastHurtTime = -10;
    this.lastHurtBy = -1;
    this.spottedUntil = -1;
    this.input = emptyInput();
    this.melee = makeWeapon('knife');
  }

  /** Default slot to hold given the current inventory. */
  preferredSlot(): Slot {
    if (this.primary) return 'primary';
    if (this.secondary) return 'secondary';
    return 'melee';
  }
}

export function weaponName(w: WeaponInstance | null): string {
  return w ? w.def.name : 'C4';
}

export { WEAPONS };
