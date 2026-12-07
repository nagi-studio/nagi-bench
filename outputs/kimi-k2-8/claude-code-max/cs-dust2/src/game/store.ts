// 引擎 -> React HUD 的单向数据通道。
// 引擎每帧/事件驱动地写入快照，React 通过 useSyncExternalStore 订阅。

import type { Team } from '../game/types.ts';

export interface KillEvent {
  id: number;
  killer: string;
  victim: string;
  weapon: string;
  headshot: boolean;
  killerTeam: Team;
  victimTeam: Team;
  time: number;
}

export interface MiniDot {
  x: number;
  z: number;
  yaw: number;
  kind: 'self' | 'mate' | 'enemy' | 'bombCarried' | 'bombDropped' | 'bombPlanted';
}

export interface ScoreRow {
  name: string;
  team: Team;
  kills: number;
  deaths: number;
  hp: number;
  alive: boolean;
  isPlayer: boolean;
  hasBomb: boolean;
}

export interface Banner {
  title: string;
  sub: string;
  tone: 'ct' | 't' | 'neutral';
}

export interface HudState {
  phase: 'menu' | 'freeze' | 'live' | 'roundEnd' | 'matchEnd';
  playerTeam: Team;

  hp: number;
  armor: number;
  weaponName: string;
  weaponId: string;
  slot: string;
  mag: number;
  reserve: number;
  reloading: boolean;
  scoped: boolean;
  spreadPx: number;

  roundNumber: number;
  roundTime: number;
  ctScore: number;
  tScore: number;
  ctAlive: number;
  tAlive: number;
  isPistolRound: boolean;

  bombState: 'none' | 'carried' | 'dropped' | 'planted' | 'defused' | 'exploded';
  bombTimer: number;
  isCarrier: boolean;

  killfeed: KillEvent[];
  banner: Banner | null;
  hint: string;

  plantProgress: number; // 0..1，-1 表示无
  defuseProgress: number;

  dead: boolean;
  spectateName: string;
  canTakeover: boolean;

  hitCount: number; // 命中反馈计数（触发动画）
  killCount: number;
  damageCount: number; // 受伤反馈
  flashCount: number; // 爆炸白屏
  matchWinner: Team | null;

  showScoreboard: boolean;
  scoreboard: ScoreRow[];

  playerX: number;
  playerZ: number;
  playerYaw: number;
  miniDots: MiniDot[];
  pointerLocked: boolean;
}

export function initialHudState(): HudState {
  return {
    phase: 'menu',
    playerTeam: 'CT',
    hp: 100,
    armor: 0,
    weaponName: 'USP-S',
    weaponId: 'usp',
    slot: 'secondary',
    mag: 12,
    reserve: 48,
    reloading: false,
    scoped: false,
    spreadPx: 8,
    roundNumber: 1,
    roundTime: 0,
    ctScore: 0,
    tScore: 0,
    ctAlive: 5,
    tAlive: 5,
    isPistolRound: true,
    bombState: 'none',
    bombTimer: -1,
    isCarrier: false,
    killfeed: [],
    banner: null,
    hint: '',
    plantProgress: -1,
    defuseProgress: -1,
    dead: false,
    spectateName: '',
    canTakeover: false,
    hitCount: 0,
    killCount: 0,
    damageCount: 0,
    flashCount: 0,
    matchWinner: null,
    showScoreboard: false,
    scoreboard: [],
    playerX: 0,
    playerZ: 0,
    playerYaw: 0,
    miniDots: [],
    pointerLocked: false,
  };
}

type Listener = () => void;

class HudStore {
  private state: HudState = initialHudState();
  private listeners = new Set<Listener>();

  get = (): HudState => this.state;

  set(partial: Partial<HudState>): void {
    this.state = { ...this.state, ...partial };
    for (const l of this.listeners) l();
  }

  subscribe = (l: Listener): (() => void) => {
    this.listeners.add(l);
    return () => this.listeners.delete(l);
  };
}

export const hudStore = new HudStore();
