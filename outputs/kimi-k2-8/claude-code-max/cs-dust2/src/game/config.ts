import type { HitPart } from './types.ts';

export const CFG = {
  // 物理
  gravity: 14,
  jumpVel: 5.2,
  stepHeight: 0.55,
  radius: 0.35,
  height: 1.8,
  eyeHeight: 1.62,
  walkSpeed: 4.6,
  shiftMult: 0.52,
  airControl: 0.3,

  // 回合
  freezeTime: 3,
  roundTime: 100,
  bombTime: 35,
  plantTime: 3.2,
  defuseTime: 6,
  winRounds: 6,
  roundEndTime: 5,
  pickupRadius: 1.4,
  defuseRadius: 2.0,

  // AI
  botThink: 0.12,
  visionRange: 48,
  visionFov: Math.PI * 0.72, // ~130 度
  botMemory: 2.5,

  // 相机
  fov: 75,
  awpFov: 16,
  mouseSens: 0.0022,
  scopeSensMult: 0.35,

  armorMult: 0.72, // 有甲时的伤害系数
};

/** 本地空间 hitbox（脚部为原点，面朝 -z），与角色模型尺寸一致 */
export const HITBOXES: { part: HitPart; min: [number, number, number]; max: [number, number, number] }[] = [
  { part: 'head', min: [-0.16, 1.5, -0.16], max: [0.16, 1.82, 0.16] },
  { part: 'chest', min: [-0.27, 1.06, -0.18], max: [0.27, 1.5, 0.18] },
  { part: 'stomach', min: [-0.25, 0.76, -0.17], max: [0.25, 1.06, 0.17] },
  { part: 'armL', min: [-0.46, 0.95, -0.3], max: [-0.24, 1.5, 0.16] },
  { part: 'armR', min: [0.24, 0.95, -0.3], max: [0.46, 1.5, 0.16] },
  { part: 'legL', min: [-0.26, 0, -0.16], max: [-0.02, 0.76, 0.16] },
  { part: 'legR', min: [0.02, 0, -0.16], max: [0.26, 0.76, 0.16] },
];

/** 伤害倍率：爆头 = 身体(胸部) 2 倍 */
export const PART_MULT: Record<HitPart, number> = {
  head: 2.0,
  chest: 1.0,
  stomach: 1.1,
  armL: 0.8,
  armR: 0.8,
  legL: 0.7,
  legR: 0.7,
};

/** 护甲覆盖的部位（腿部无护甲） */
export const ARMORED_PARTS: Record<HitPart, boolean> = {
  head: true,
  chest: true,
  stomach: true,
  armL: true,
  armR: true,
  legL: false,
  legR: false,
};

export const T_NAMES = ['Viper', 'Rex', 'Havoc', 'Ghost', 'Blade'];
export const CT_NAMES = ['Steel', 'Frost', 'Iron', 'Wolf', 'Ace'];
