import { useSyncExternalStore } from 'react';
import type { Team } from '../sim/actor';
import type { BombMode, Difficulty, EndReason, Mode, Phase } from '../sim/game';
import type { HitGroup, Slot, WeaponId } from '../sim/weapons';

/** 极简外部 store：引擎在 React 之外写入，组件按 selector 订阅，仅在所选值变化时重渲染 */
export function createStore<S extends object>(init: S) {
  let state = init;
  const subs = new Set<() => void>();
  const get = () => state;
  const set = (patch: Partial<S>) => {
    for (const k in patch) if (!Object.is(patch[k], state[k])) { // 有实质变化才通知
      state = { ...state, ...patch };
      subs.forEach(f => f());
      return;
    }
  };
  const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
  const use = <T,>(sel: (s: S) => T): T => useSyncExternalStore(subscribe, () => sel(state));
  return { get, set, use };
}

export interface FeedItem { id: number; killer: string; victim: string; kt: Team; vt: Team; weapon: string; head: boolean; mine: boolean; at: number }
export interface Banner { id: number; title: string; sub: string; tone: Team | 'info' }
export interface Row { id: number; name: string; team: Team; kills: number; deaths: number; alive: boolean; bomb: boolean; you: boolean }

export interface UIState {
  screen: 'menu' | 'game' | 'over';
  paused: boolean; showScore: boolean; showBuy: boolean;
  settings: { team: Team; mode: Mode; difficulty: Difficulty; pistolArmor: boolean; pistolHeavy: boolean; sens: number; volume: number; high: boolean };
  // —— 引擎 15Hz 发布的 HUD 快照（全部为原始值，便于浅比较）——
  phase: Phase; round: number; pistol: boolean; clock: number; scoreT: number; scoreCT: number; aliveT: number; aliveCT: number;
  hp: number; armor: number; helmet: boolean; team: Team; alive: boolean;
  weapon: WeaponId; mag: number; reserve: number; magMax: number; slot: Slot; primary: WeaponId | null; secondary: WeaponId | null;
  reload: number; scoped: boolean; zone: string; hasBomb: boolean; bombMode: BombMode; bombLeft: number;
  action: 'plant' | 'defuse' | null; actionT: number; hint: string; specName: string; takenOver: string; canTake: boolean;
  buyPrimary: WeaponId; buySecondary: WeaponId | null; canBuy: boolean;
  // —— 事件驱动 ——
  feed: FeedItem[]; banner: Banner | null; hit: { n: number; group: HitGroup; kill: boolean } | null; hurt: { n: number; angle: number } | null;
  rows: Row[]; endReason: EndReason | null; winner: Team | null; bodyTeam: Team;
}
export const ui = createStore<UIState>({
  screen: 'menu', paused: false, showScore: false, showBuy: false,
  settings: { team: 'T', mode: 'match', difficulty: 'normal', pistolArmor: false, pistolHeavy: false, sens: 1, volume: 0.6, high: true },
  phase: 'idle', round: 0, pistol: false, clock: 0, scoreT: 0, scoreCT: 0, aliveT: 5, aliveCT: 5,
  hp: 100, armor: 0, helmet: false, team: 'T', alive: true,
  weapon: 'wren', mag: 0, reserve: 0, magMax: 1, slot: 'secondary', primary: null, secondary: 'wren',
  reload: 0, scoped: false, zone: '', hasBomb: false, bombMode: 'carried', bombLeft: 0,
  action: null, actionT: 0, hint: '', specName: '', takenOver: '', canTake: false,
  buyPrimary: 'kr7', buySecondary: null, canBuy: false,
  feed: [], banner: null, hit: null, hurt: null, rows: [], endReason: null, winner: null, bodyTeam: 'T',
});
