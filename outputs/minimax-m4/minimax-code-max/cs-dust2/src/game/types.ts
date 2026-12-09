export type Team = 't' | 'ct';
export type HitZone = 'head' | 'chest' | 'stomach' | 'arms' | 'legs';
export type Slot = 'primary' | 'secondary' | 'melee' | 'c4';
export type WeaponId = 'ak47' | 'm4a4' | 'awp' | 'glock' | 'usp' | 'deagle' | 'knife';
export type RoundMode = 'pistol' | 'rifle';
export type Difficulty = 'easy' | 'normal' | 'hard';
export type Phase = 'freeze' | 'live' | 'over' | 'matchOver';
export type SiteId = 'A' | 'B';
export type AreaId = 'A' | 'B' | 'MID';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Rect {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
}

/** Surface material. Drives both the procedural look and bullet penetration. */
export type Material =
  | 'sand'
  | 'plaster'
  | 'stone'
  | 'concrete'
  | 'crate'
  | 'door'
  | 'container'
  | 'car'
  | 'metal';

export interface InputFrame {
  /** -1..1, +1 = forward. */
  forward: number;
  /** -1..1, +1 = right. */
  right: number;
  jump: boolean;
  crouch: boolean;
  walk: boolean;
  fire: boolean;
  firePressed: boolean;
  fire2Pressed: boolean;
  reloadPressed: boolean;
  use: boolean;
  usePressed: boolean;
  switchSlot: Slot | null;
  /** +1 / -1 to cycle through the available slots (mouse wheel). */
  switchNext: number;
}

export function emptyInput(): InputFrame {
  return {
    forward: 0,
    right: 0,
    jump: false,
    crouch: false,
    walk: false,
    fire: false,
    firePressed: false,
    fire2Pressed: false,
    reloadPressed: false,
    use: false,
    usePressed: false,
    switchSlot: null,
    switchNext: 0,
  };
}

export function clearEdges(i: InputFrame): void {
  i.firePressed = false;
  i.fire2Pressed = false;
  i.reloadPressed = false;
  i.usePressed = false;
  i.switchSlot = null;
  i.switchNext = 0;
}
