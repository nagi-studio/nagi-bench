// 游戏实体定义（玩家与 AI 共用）。

import type { CharacterRig } from './character.ts';
import type { WeaponInstance } from './weapons.ts';
import type { Team, V3 } from './types.ts';

export interface Entity {
  id: number;
  name: string;
  team: Team;
  isPlayer: boolean;
  alive: boolean;

  pos: V3; // 脚部
  velY: number;
  yaw: number;
  pitch: number;
  grounded: boolean;
  /** 本帧水平速度（用于动画 / 脚步声 / 扩散） */
  speed: number;

  hp: number;
  armor: number;

  primary: WeaponInstance | null;
  secondary: WeaponInstance;
  melee: WeaponInstance;
  slot: 'primary' | 'secondary' | 'melee';

  kills: number;
  deaths: number;

  rig: CharacterRig;

  stepAcc: number;
  hasBomb: boolean;

  /** 通道动作（下包/拆包）进度秒数，-1 表示无 */
  plantT: number;
  defuseT: number;

  /** 武器切换后的抬枪时间 */
  drawT: number;
}

export function currentWeapon(e: Entity): WeaponInstance {
  if (e.slot === 'primary' && e.primary) return e.primary;
  if (e.slot === 'secondary') return e.secondary;
  return e.melee;
}

export function eyePos(e: Entity): V3 {
  return { x: e.pos.x, y: e.pos.y + 1.62, z: e.pos.z };
}
