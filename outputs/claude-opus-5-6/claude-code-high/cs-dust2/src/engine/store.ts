import { useSyncExternalStore } from 'react';
import type { SiteId } from '../map/level';
import type { BombMode, MatchConfig, Phase, Team, WinReason } from '../sim/types';
import type { Slot, WeaponId } from '../sim/weapons';

export type Screen = 'loading' | 'menu' | 'game' | 'paused' | 'matchEnd';

export interface PlayerRow {
  id: number;
  name: string;
  team: Team;
  alive: boolean;
  hp: number;
  kills: number;
  deaths: number;
  assists: number;
  bomb: boolean;
  you: boolean;
}
export interface Hud {
  phase: Phase;
  roundNo: number;
  pistol: boolean;
  clock: number;
  bombClock: boolean;
  score: Record<Team, number>;
  roundsToWin: number;
  players: PlayerRow[];
  team: Team;
  /** 当前视角角色 */
  view: { id: number; name: string; alive: boolean; hp: number; armor: number; helmet: boolean; kit: boolean };
  weapon: { id: WeaponId; name: string; slot: Slot; ammo: number; mag: number; reserve: number; reloading: number };
  slots: { slot: Slot; id: WeaponId }[];
  scope: number;
  spectating: boolean;
  canTakeOver: boolean;
  hasBomb: boolean;
  bombMode: BombMode;
  bombSite: SiteId | null;
  progress: { kind: 'plant' | 'defuse'; value: number; total: number } | null;
  prompt: string | null;
  zone: string;
  canLoadout: boolean;
}
export interface Feed {
  key: number;
  attacker: string | null;
  attackerTeam: Team;
  assist: string | null;
  victim: string;
  victimTeam: Team;
  weapon: WeaponId | 'c4';
  head: boolean;
  mine: boolean;
}
export interface Banner {
  key: number;
  title: string;
  sub: string;
  tone: 'T' | 'CT' | 'neutral';
}
export interface HitFx {
  key: number;
  kind: 'hit' | 'head' | 'kill';
}
export interface HurtFx {
  key: number;
  /** 攻击来源相对视线的角度 (rad，顺时针) */
  angle: number;
  amount: number;
}
export interface Settings {
  sens: number;
  volume: number;
  quality: 'high' | 'low';
}
export interface UIState {
  screen: Screen;
  error: string | null;
  config: Omit<MatchConfig, 'seed'>;
  settings: Settings;
  hud: Hud | null;
  feed: Feed[];
  radio: { key: number; who: string; text: string }[];
  banner: Banner | null;
  hit: HitFx | null;
  hurt: HurtFx[];
  scoreboard: boolean;
  loadout: boolean;
  matchWinner: Team | null;
}

export type { WinReason };

const SAVE = 'saltline.v1';
const load = (): Partial<Pick<UIState, 'config' | 'settings'>> => {
  try {
    return JSON.parse(localStorage.getItem(SAVE) ?? '{}');
  } catch {
    return {};
  }
};
const saved = load();

let state: UIState = {
  screen: 'loading',
  error: null,
  config: { playerTeam: 'T', mode: 'standard', difficulty: 'normal', pistolArmor: false, roundsToWin: 8, ...saved.config },
  settings: { sens: 1, volume: 0.7, quality: 'high', ...saved.settings },
  hud: null,
  feed: [],
  radio: [],
  banner: null,
  hit: null,
  hurt: [],
  scoreboard: false,
  loadout: false,
  matchWinner: null,
};
const subs = new Set<() => void>();

/**
 * React 与引擎之间唯一的桥。引擎以 ~15Hz 写入 HUD 快照、事件即时写入；
 * 逐帧变化的量（准星间距、小地图）不进 store，由组件直接读引擎。
 */
export const store = {
  get: () => state,
  set(p: Partial<UIState>) {
    state = { ...state, ...p };
    if (p.config || p.settings) {
      try {
        localStorage.setItem(SAVE, JSON.stringify({ config: state.config, settings: state.settings }));
      } catch {
        /* 隐私模式下忽略 */
      }
    }
    subs.forEach((f) => f());
  },
  subscribe(f: () => void) {
    subs.add(f);
    return () => {
      subs.delete(f);
    };
  },
};

/** selector 需返回 state 中已有的引用或原始值，避免无谓重渲染 */
export function useUI<T>(sel: (s: UIState) => T): T {
  return useSyncExternalStore(store.subscribe, () => sel(state));
}
