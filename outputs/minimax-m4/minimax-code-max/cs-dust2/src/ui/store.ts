import { useSyncExternalStore } from 'react';
import type { Quality } from '../game/render/Renderer';
import type { BombState } from '../game/round/RoundManager';
import type { Difficulty, Phase, RoundMode, SiteId, Slot, Team, WeaponId } from '../game/types';

/** Which full-screen layer is showing. The 3D view always runs behind it. */
export type Screen = 'menu' | 'playing' | 'paused' | 'matchOver';

export interface Settings {
  team: Team;
  mode: RoundMode;
  difficulty: Difficulty;
  /** Mouse sensitivity, Source-engine style (2 = 0.044° per count). */
  sensitivity: number;
  volume: number;
  quality: Quality;
}

export interface KillFeedEntry {
  id: number;
  killer: string;
  killerTeam: Team;
  victim: string;
  victimTeam: Team;
  weapon: string;
  headshot: boolean;
  wallbang: boolean;
  /** The local player is the killer, the victim, or neither. */
  mine: 'killer' | 'victim' | null;
}

export interface ScoreRow {
  id: number;
  name: string;
  team: Team;
  kills: number;
  deaths: number;
  alive: boolean;
  isPlayer: boolean;
}

export interface SlotInfo {
  slot: Slot;
  key: string;
  name: string;
  active: boolean;
}

export interface BuyOption {
  id: WeaponId;
  name: string;
  description: string;
  kind: string;
  damage: number;
  rpm: number;
  magSize: number;
  /** 0..1 bars */
  power: number;
  fireRate: number;
  control: number;
  owned: boolean;
}

export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  tone: 'neutral' | 't' | 'ct' | 'warn';
}

export interface HudState {
  screen: Screen;
  settings: Settings;
  /** True while the buy menu or scoreboard should be visible. */
  scoreboardOpen: boolean;
  buyOpen: boolean;
  canBuy: boolean;
  buyOptions: BuyOption[];
  lockHint: string;

  // The character whose eyes we are looking through (own, or the spectated mate).
  alive: boolean;
  hp: number;
  armor: number;
  helmet: boolean;
  weaponName: string;
  ammo: number;
  reserve: number;
  magSize: number;
  /** 0..1 while reloading, -1 otherwise. */
  reloading: number;
  slots: SlotInfo[];
  scoped: number;
  zone: string;

  phase: Phase;
  round: number;
  timeLeft: number;
  scoreT: number;
  scoreCT: number;
  aliveT: number;
  aliveCT: number;
  bombState: BombState;
  bombSite: SiteId | null;
  /** 0..1 while planting or defusing. */
  progress: number;
  progressKind: 'plant' | 'defuse' | null;
  hint: string;

  banner: Banner | null;
  feed: KillFeedEntry[];
  spectating: { name: string; index: number; count: number } | null;
  rows: ScoreRow[];
  matchWinner: Team | null;

  /** Counters: bump to replay the CSS animation. */
  hitSeq: number;
  hitHead: boolean;
  hitKill: boolean;
  hurtSeq: number;
  hurtAngle: number;
  fps: number;
}

const STORAGE_KEY = 'dust2-arena-settings-v1';

export const DEFAULT_SETTINGS: Settings = {
  team: 't',
  mode: 'pistol',
  difficulty: 'normal',
  sensitivity: 2,
  volume: 0.8,
  quality: 'medium',
};

export function loadSettings(): Settings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const s = { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<Settings>) };
    s.sensitivity = Math.min(6, Math.max(0.3, Number(s.sensitivity) || DEFAULT_SETTINGS.sensitivity));
    s.volume = Math.min(1, Math.max(0, Number(s.volume)));
    if (s.team !== 't' && s.team !== 'ct') s.team = DEFAULT_SETTINGS.team;
    if (s.mode !== 'pistol' && s.mode !== 'rifle') s.mode = DEFAULT_SETTINGS.mode;
    if (s.difficulty !== 'easy' && s.difficulty !== 'normal' && s.difficulty !== 'hard') s.difficulty = DEFAULT_SETTINGS.difficulty;
    if (s.quality !== 'low' && s.quality !== 'medium' && s.quality !== 'high') s.quality = DEFAULT_SETTINGS.quality;
    return s;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(s: Settings): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* storage unavailable (private mode) — settings just do not persist */
  }
}

function initialState(): HudState {
  return {
    screen: 'menu',
    settings: loadSettings(),
    scoreboardOpen: false,
    buyOpen: false,
    canBuy: false,
    buyOptions: [],
    lockHint: '',
    alive: true,
    hp: 100,
    armor: 0,
    helmet: false,
    weaponName: '',
    ammo: 0,
    reserve: 0,
    magSize: 0,
    reloading: -1,
    slots: [],
    scoped: 0,
    zone: '',
    phase: 'freeze',
    round: 0,
    timeLeft: 0,
    scoreT: 0,
    scoreCT: 0,
    aliveT: 5,
    aliveCT: 5,
    bombState: 'carried',
    bombSite: null,
    progress: 0,
    progressKind: null,
    hint: '',
    banner: null,
    feed: [],
    spectating: null,
    rows: [],
    matchWinner: null,
    hitSeq: 0,
    hitHead: false,
    hitKill: false,
    hurtSeq: 0,
    hurtAngle: 0,
    fps: 0,
  };
}

type Listener = () => void;

/**
 * Minimal external store. The controller pushes snapshots into it from the game loop and
 * React subscribes with `useSyncExternalStore`, so the HUD never polls and never touches
 * the simulation.
 */
export class HudStore {
  private state: HudState = initialState();
  private readonly listeners = new Set<Listener>();

  get = (): HudState => this.state;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  set(patch: Partial<HudState>): void {
    let changed = false;
    for (const key of Object.keys(patch) as (keyof HudState)[]) {
      if (patch[key] !== this.state[key]) {
        changed = true;
        break;
      }
    }
    if (!changed) return;
    this.state = { ...this.state, ...patch };
    for (const l of this.listeners) l();
  }
}

export const hud = new HudStore();

export function useHud(): HudState {
  return useSyncExternalStore(hud.subscribe, hud.get);
}
