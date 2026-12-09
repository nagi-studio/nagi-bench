import type { HitZone, Material, SiteId, Slot, Team, WeaponId } from './types';

export type RoundEndReason = 'elimination' | 'bomb' | 'time' | 'defuse';

/**
 * Everything the simulation reports to the outside world (renderer, audio, HUD).
 * The simulation never touches the DOM; consumers drain `Game.events` once per frame.
 */
export type GameEvent =
  | { type: 'shot'; shooter: number; weapon: WeaponId; ox: number; oy: number; oz: number; ex: number; ey: number; ez: number }
  | { type: 'impact'; x: number; y: number; z: number; nx: number; ny: number; nz: number; mat: Material }
  | { type: 'hit'; shooter: number; victim: number; zone: HitZone; damage: number; killed: boolean; x: number; y: number; z: number; wallbang: boolean }
  | { type: 'kill'; killer: number; victim: number; weapon: WeaponId | 'c4'; headshot: boolean; wallbang: boolean }
  | { type: 'footstep'; id: number; x: number; y: number; z: number; run: boolean }
  | { type: 'jump'; id: number }
  | { type: 'land'; id: number; speed: number }
  | { type: 'reload'; id: number; weapon: WeaponId; duration: number }
  | { type: 'dryfire'; id: number }
  | { type: 'switch'; id: number; slot: Slot; weapon: WeaponId | 'c4' }
  | { type: 'scope'; id: number; level: number }
  | { type: 'knife'; id: number; stab: boolean; hit: boolean }
  | { type: 'bombDrop'; x: number; y: number; z: number }
  | { type: 'bombPickup'; id: number }
  | { type: 'plantStart'; id: number }
  | { type: 'plantCancel'; id: number }
  | { type: 'planted'; id: number; site: SiteId; x: number; y: number; z: number }
  | { type: 'bombBeep'; x: number; y: number; z: number; urgency: number }
  | { type: 'defuseStart'; id: number }
  | { type: 'defuseCancel'; id: number }
  | { type: 'defused'; id: number }
  | { type: 'explosion'; x: number; y: number; z: number }
  | { type: 'roundStart'; round: number }
  | { type: 'roundLive' }
  | { type: 'roundEnd'; winner: Team; reason: RoundEndReason }
  | { type: 'matchEnd'; winner: Team }
  | { type: 'takeover'; id: number };
