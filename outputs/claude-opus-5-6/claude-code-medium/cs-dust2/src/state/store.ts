import { useSyncExternalStore } from 'react';
import type { BombStatus, Phase, Team, WinReason } from '../sim/types';
import type { Site } from '../sim/map';
import type { Slot, WeaponId } from '../sim/weapons';

export interface KillEntry {
  key: number;
  attacker: string; attackerTeam: Team;
  victim: string; victimTeam: Team;
  weapon: WeaponId | 'c4';
  headshot: boolean;
  mine: boolean;
}
export interface RosterEntry { id: number; name: string; team: Team; alive: boolean; hp: number; kills: number; deaths: number; me: boolean; bomb: boolean }

/** React 只订阅这一份低频快照；高频量（准星、小地图）走 frame 回调直写 DOM */
export interface HudState {
  phase: Phase;
  time: number;
  round: number;
  pistol: boolean;
  scoreAtk: number;
  scoreDef: number;
  myTeam: Team;
  alive: boolean;
  hp: number;
  armor: number;
  helmet: boolean;
  slot: Slot;
  weapon: WeaponId;
  ammo: number;
  reserve: number;
  reloading: boolean;
  slots: (WeaponId | null)[];
  scope: number;
  hasBomb: boolean;
  bomb: BombStatus;
  bombSite: Site | null;
  use: 'plant' | 'defuse' | null;
  prompt: string;
  zone: string;
  spectating: string;
  canTakeOver: boolean;
  /** 正在操控的队友名（接管后） */
  controlling: string;
  winner: Team | null;
  reason: WinReason | null;
  matchWinner: Team | 'draw' | null;
  roster: RosterEntry[];
  kills: KillEntry[];
  paused: boolean;
  buyOpen: boolean;
  scoreboard: boolean;
  notice: string;
}

export const initialHud: HudState = {
  phase: 'freeze', time: 0, round: 1, pistol: false, scoreAtk: 0, scoreDef: 0, myTeam: 'atk', alive: true,
  hp: 100, armor: 0, helmet: false, slot: 'secondary', weapon: 'minnow', ammo: 0, reserve: 0, reloading: false,
  slots: [null, null, null], scope: 0, hasBomb: false, bomb: 'carried', bombSite: null, use: null, prompt: '', zone: '',
  spectating: '', canTakeOver: false, controlling: '', winner: null, reason: null, matchWinner: null, roster: [], kills: [],
  paused: false, buyOpen: false, scoreboard: false, notice: '',
};

export class HudStore {
  private state = initialHud;
  private subs = new Set<() => void>();
  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  get = () => this.state;
  /** 仅在字段真正变化时产生新快照，避免无意义重渲染 */
  set(p: Partial<HudState>) {
    let changed = false;
    for (const k of Object.keys(p) as (keyof HudState)[]) {
      if (!Object.is(this.state[k], p[k])) { changed = true; break; }
    }
    if (!changed) return;
    this.state = { ...this.state, ...p };
    this.subs.forEach((f) => f());
  }
}

export function useHud<T>(store: HudStore, sel: (s: HudState) => T): T {
  return useSyncExternalStore(store.subscribe, () => sel(store.get()));
}

export interface Settings { sensitivity: number; volume: number; quality: 'high' | 'low'; fov: number }
const KEY = 'saltgate.settings';
export function loadSettings(): Settings {
  const d: Settings = { sensitivity: 1, volume: 0.7, quality: 'high', fov: 78 };
  try { return { ...d, ...(JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Settings> | null) }; } catch { return d; }
}
export function saveSettings(s: Settings) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* 隐私模式下忽略 */ } }
