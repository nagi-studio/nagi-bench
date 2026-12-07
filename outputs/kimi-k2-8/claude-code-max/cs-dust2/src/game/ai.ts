// AI 状态机：目标驱动（推进/守点/捡包/下包/拆包） + 视野索敌 + 交战。
// 寻路用栅格 A*，视线用世界 AABB 遮挡判定，不卡墙（moveBody 解算 + 卡死重寻路）。

import { CFG } from './config.ts';
import { currentWeapon, eyePos } from './entity.ts';
import type { Entity } from './entity.ts';
import { findPath } from './map/navgrid.ts';
import type { NavPoint } from './map/navgrid.ts';
import { moveBody } from './physics.ts';
import type { Box } from './physics.ts';
import { segmentClear } from './physics.ts';
import { fireInterval } from './weapons.ts';
import type { Team, V3, Zone } from './types.ts';
import { angleDiff, clamp, dist2D, yawTo, zoneContains } from './types.ts';

export interface AIContext {
  entities: Entity[];
  boxes: Box[]; // 世界碰撞盒（墙 + 障碍）
  sites: { A: Zone; B: Zone };
  bomb: {
    carrier: Entity | null;
    dropped: V3 | null;
    planted: boolean;
    plantPos: V3 | null;
  };
  phase(): string;
  /** 开火（由 Game 做弹道 / 伤害 / 友军挡枪判断）。返回是否成功开火。 */
  botFire(bot: Entity, aim: V3): boolean;
  reload(e: Entity): void;
  plantBomb(e: Entity): void;
  defuseBomb(e: Entity): void;
  pickupBomb(e: Entity): void;
  footstep(e: Entity): void;
  now(): number;
}

type AIState = 'objective' | 'engage' | 'plant' | 'defuse' | 'pickup' | 'hold';

export class BotBrain {
  entity: Entity;
  private ctx: AIContext;

  /** 由 Game 在回合开始时分配 */
  siteChoice: 'A' | 'B' = 'A';
  waypoints: NavPoint[] = [];
  holdPos: NavPoint | null = null;
  holdYaw = 0;

  private state: AIState = 'objective';
  private path: NavPoint[] = [];
  private pathIdx = 0;
  private waypointIdx = 0;
  private repathT = 0;
  private thinkT = Math.random() * CFG.botThink;

  private target: Entity | null = null;
  private reactAt = 0;
  private lastSeenT = -99;
  private burstLeft = 0;
  private pauseT = 0;
  private strafeDir = 1;
  private strafeT = 0;
  private stuckT = 0;
  private lastX = 0;
  private lastZ = 0;
  private scanT = 0;
  private scanDir = 1;
  private skill: number;

  constructor(entity: Entity, ctx: AIContext) {
    this.entity = entity;
    this.ctx = ctx;
    this.skill = 0.75 + Math.random() * 0.55;
    this.lastX = entity.pos.x;
    this.lastZ = entity.pos.z;
  }

  /** 回合开始重置 */
  reset(waypoints: NavPoint[], holdPos: NavPoint | null, holdYaw: number, siteChoice: 'A' | 'B'): void {
    this.waypoints = waypoints;
    this.waypointIdx = 0;
    this.holdPos = holdPos;
    this.holdYaw = holdYaw;
    this.siteChoice = siteChoice;
    this.state = 'objective';
    this.path = [];
    this.pathIdx = 0;
    this.repathT = 0;
    this.target = null;
    this.burstLeft = 0;
    this.pauseT = 0;
    this.entity.plantT = -1;
    this.entity.defuseT = -1;
  }

  /** 炸弹已安放：全队转火点 */
  onBombPlanted(): void {
    if (this.state !== 'engage') {
      this.state = 'objective';
      this.path = [];
      this.repathT = 0;
      const bp = this.ctx.bomb.plantPos;
      if (bp) {
        if (this.entity.team === 'T') {
          // 守包：围绕炸弹随机站位
          const ang = Math.random() * Math.PI * 2;
          const r = 4 + Math.random() * 6;
          this.holdPos = { x: bp.x + Math.cos(ang) * r, z: bp.z + Math.sin(ang) * r };
          this.waypoints = [this.holdPos];
          this.waypointIdx = 0;
        } else {
          // 回防
          this.waypoints = [{ x: bp.x, z: bp.z }];
          this.waypointIdx = 0;
          this.holdPos = null;
        }
      }
    }
  }

  /** 受击警觉：转身反击攻击者 */
  onDamaged(attacker: Entity | null): void {
    if (!attacker || !attacker.alive || attacker.team === this.entity.team) return;
    this.target = attacker;
    this.lastSeenT = this.ctx.now();
    this.reactAt = this.ctx.now() + 0.15 + Math.random() * 0.25;
    // 立即大致转向
    this.entity.yaw = yawTo(this.entity.pos.x, this.entity.pos.z, attacker.pos.x, attacker.pos.z);
    if (this.state !== 'plant' && this.state !== 'defuse') this.state = 'engage';
  }

  update(dt: number): void {
    const e = this.entity;
    if (!e.alive) return;
    if (this.ctx.phase() !== 'live' && this.ctx.phase() !== 'freeze') {
      // 回合结束站立
      e.speed = 0;
      return;
    }

    this.thinkT -= dt;
    if (this.thinkT <= 0) {
      this.thinkT = CFG.botThink * (0.8 + Math.random() * 0.5);
      this.think();
    }

    if (this.ctx.phase() === 'freeze') {
      e.speed = 0;
      this.updateRig(dt);
      return;
    }

    this.act(dt);
    this.updateRig(dt);
  }

  // ------------------------------------------------------------------ 感知
  private visibleEnemy(): Entity | null {
    const e = this.entity;
    const eye = eyePos(e);
    let best: Entity | null = null;
    let bestDist = CFG.visionRange;
    for (const other of this.ctx.entities) {
      if (!other.alive || other.team === e.team) continue;
      const d = dist2D(e.pos.x, e.pos.z, other.pos.x, other.pos.z);
      if (d > bestDist) continue;
      // 视野角
      const angTo = yawTo(e.pos.x, e.pos.z, other.pos.x, other.pos.z);
      if (Math.abs(angleDiff(angTo, e.yaw)) > CFG.visionFov / 2 && d > 2.5) continue;
      // 视线遮挡（眼 -> 胸）
      const chest = { x: other.pos.x, y: other.pos.y + 1.25, z: other.pos.z };
      if (!segmentClear(eye, chest, this.ctx.boxes)) continue;
      best = other;
      bestDist = d;
    }
    return best;
  }

  // ------------------------------------------------------------------ 决策
  private think(): void {
    const e = this.entity;
    const ctx = this.ctx;
    const now = ctx.now();

    // 1. 索敌
    const seen = this.visibleEnemy();
    if (seen) {
      if (this.target !== seen) {
        this.reactAt = now + (0.32 + Math.random() * 0.38) / this.skill;
        this.target = seen;
      }
      this.lastSeenT = now;
    } else if (this.target && now - this.lastSeenT > CFG.botMemory) {
      this.target = null;
    }
    if (this.target && !this.target.alive) this.target = null;

    // 2. 通道动作中：受到威胁则中止
    if (e.plantT >= 0 && (seen || e.hp < 30)) {
      e.plantT = -1;
    }
    if (e.defuseT >= 0 && seen) {
      e.defuseT = -1;
    }

    // 3. 状态选择
    if (e.plantT >= 0) {
      this.state = 'plant';
      return;
    }
    if (e.defuseT >= 0) {
      this.state = 'defuse';
      return;
    }

    // CT：炸弹已安放 -> 最近的 CT 去拆包
    if (e.team === 'CT' && ctx.bomb.planted && ctx.bomb.plantPos) {
      const bp = ctx.bomb.plantPos;
      const d = dist2D(e.pos.x, e.pos.z, bp.x, bp.z);
      if (d < CFG.defuseRadius && !seen) {
        e.defuseT = 0;
        this.state = 'defuse';
        return;
      }
      // 最近的存活 CT 负责拆包，其余掩护
      const mates = ctx.entities
        .filter((m) => m.alive && m.team === 'CT')
        .sort((a, b) => dist2D(a.pos.x, a.pos.z, bp.x, bp.z) - dist2D(b.pos.x, b.pos.z, bp.x, bp.z));
      if (mates[0] === e) {
        this.setObjective(bp.x, bp.z);
      }
    }

    // T：捡掉落的包
    if (e.team === 'T' && !ctx.bomb.carrier && !ctx.bomb.planted && ctx.bomb.dropped) {
      const bd = ctx.bomb.dropped;
      const d = dist2D(e.pos.x, e.pos.z, bd.x, bd.z);
      if (d < CFG.pickupRadius) {
        ctx.pickupBomb(e);
      } else {
        const mates = ctx.entities
          .filter((m) => m.alive && m.team === 'T')
          .sort((a, b) => dist2D(a.pos.x, a.pos.z, bd.x, bd.z) - dist2D(b.pos.x, b.pos.z, bd.x, bd.z));
        if (mates[0] === e) {
          this.state = 'pickup';
          this.setObjective(bd.x, bd.z);
          return;
        }
      }
    }

    // T 携带者：到点下包
    if (e.team === 'T' && e.hasBomb && !ctx.bomb.planted) {
      const site = e.hasBomb ? (this.siteChoice === 'A' ? ctx.sites.A : ctx.sites.B) : null;
      if (site && zoneContains(site, e.pos.x, e.pos.z) && !seen) {
        e.plantT = 0;
        this.state = 'plant';
        return;
      }
    }

    if (this.target) {
      this.state = 'engage';
      return;
    }

    // 到达最终路径点 -> 守点
    if (this.waypointIdx >= this.waypoints.length) {
      this.state = 'hold';
      return;
    }
    this.state = 'objective';
  }

  private setObjective(x: number, z: number): void {
    const last = this.waypoints[this.waypoints.length - 1];
    if (last && dist2D(last.x, last.z, x, z) < 2 && this.state !== 'pickup') return;
    this.waypoints = [{ x, z }];
    this.waypointIdx = 0;
    this.path = [];
    this.repathT = 0;
  }

  // ------------------------------------------------------------------ 行动
  private act(dt: number): void {
    const e = this.entity;
    const ctx = this.ctx;
    const now = ctx.now();

    let wishX = 0;
    let wishZ = 0;
    let speed = CFG.walkSpeed * currentWeapon(e).def.moveSpeed;
    let moving = false;

    if (this.state === 'plant' && e.plantT >= 0) {
      e.plantT += dt;
      if (e.plantT >= CFG.plantTime) {
        ctx.plantBomb(e);
        e.plantT = -1;
        this.state = 'hold';
      }
    } else if (this.state === 'defuse' && e.defuseT >= 0) {
      e.defuseT += dt;
      if (e.defuseT >= CFG.defuseTime) {
        ctx.defuseBomb(e);
        e.defuseT = -1;
      }
    } else if (this.state === 'engage' && this.target) {
      // 面向目标
      const t = this.target;
      const wantYaw = yawTo(e.pos.x, e.pos.z, t.pos.x, t.pos.z);
      const dy = angleDiff(wantYaw, e.yaw);
      e.yaw += clamp(dy, -10 * dt, 10 * dt);
      // 俯仰
      const d = dist2D(e.pos.x, e.pos.z, t.pos.x, t.pos.z);
      e.pitch = clamp(Math.atan2(t.pos.y + 1.25 - (e.pos.y + 1.62), d), -0.7, 0.7);

      // 走位：小幅横移 + 距离控制
      this.strafeT -= dt;
      if (this.strafeT <= 0) {
        this.strafeT = 0.5 + Math.random() * 0.8;
        this.strafeDir = Math.random() < 0.5 ? -1 : 1;
      }
      const fx = -Math.sin(e.yaw);
      const fz = -Math.cos(e.yaw);
      const px = -fz * this.strafeDir;
      const pz = fx * this.strafeDir;
      wishX = px;
      wishZ = pz;
      if (d < 5) {
        wishX -= fx * 0.8;
        wishZ -= fz * 0.8;
      } else if (d > 30) {
        wishX += fx * 0.6;
        wishZ += fz * 0.6;
      }
      speed *= 0.55;
      moving = true;

      // 开火
      const w = currentWeapon(e);
      if (w.reloading > 0) {
        // 换弹中
      } else if (w.mag <= 0) {
        ctx.reload(e);
      } else if (Math.abs(dy) < 0.14 && now >= this.reactAt) {
        if (this.pauseT > 0) {
          this.pauseT -= dt;
        } else if (w.cooldown <= 0) {
          // 瞄准点：胸口 + 技术误差
          const err = (0.35 + d * 0.02) / this.skill;
          const aim = {
            x: t.pos.x + (Math.random() - 0.5) * err,
            y: t.pos.y + 1.05 + Math.random() * 0.45,
            z: t.pos.z + (Math.random() - 0.5) * err,
          };
          const fired = ctx.botFire(e, aim);
          if (fired) {
            this.burstLeft--;
            if (this.burstLeft <= 0) {
              this.burstLeft = w.def.auto ? 3 + Math.floor(Math.random() * 5) : 1;
              this.pauseT = w.def.auto ? 0.35 + Math.random() * 0.45 : 0.15;
            }
          } else {
            this.pauseT = 0.25; // 队友挡枪等
          }
        }
      }
    } else if (this.state === 'objective' || this.state === 'pickup') {
      // 沿路径推进
      const wp = this.waypoints[this.waypointIdx];
      if (wp) {
        this.repathT -= dt;
        if (this.path.length === 0 || this.repathT <= 0) {
          const p = findPath(e.pos.x, e.pos.z, wp.x, wp.z);
          this.path = p ?? [];
          this.pathIdx = 0;
          this.repathT = 5 + Math.random() * 3;
        }
        let node = this.path[this.pathIdx];
        while (node && dist2D(e.pos.x, e.pos.z, node.x, node.z) < 0.7) {
          this.pathIdx++;
          node = this.path[this.pathIdx];
        }
        if (!node) {
          // 路径走完 / 无路：直接朝路径点
          if (dist2D(e.pos.x, e.pos.z, wp.x, wp.z) < 1.2) {
            this.waypointIdx++;
            this.path = [];
          } else if (this.path.length === 0) {
            wishX = wp.x - e.pos.x;
            wishZ = wp.z - e.pos.z;
            moving = true;
          }
        } else {
          wishX = node.x - e.pos.x;
          wishZ = node.z - e.pos.z;
          moving = true;
        }
        // 接近最终目标减速（静步摸点）
        const final = this.waypoints[this.waypoints.length - 1];
        if (final && dist2D(e.pos.x, e.pos.z, final.x, final.z) < 14) speed *= 0.62;

        if (moving) {
          const wantYaw = Math.atan2(-wishX, -wishZ);
          const dy = angleDiff(wantYaw, e.yaw);
          e.yaw += clamp(dy, -7 * dt, 7 * dt);
          e.pitch *= 1 - Math.min(1, 5 * dt);
        }
      } else {
        this.waypointIdx++;
      }
    } else if (this.state === 'hold') {
      // 守点：面向指定方向，左右扫视
      const hp = this.holdPos;
      if (hp && dist2D(e.pos.x, e.pos.z, hp.x, hp.z) > 1.6) {
        this.setObjective(hp.x, hp.z);
        this.state = 'objective';
      } else {
        this.scanT -= dt;
        if (this.scanT <= 0) {
          this.scanT = 1.2 + Math.random() * 2;
          this.scanDir = Math.random() < 0.5 ? -1 : 1;
        }
        e.yaw += this.scanDir * 0.55 * dt;
        const dh = angleDiff(this.holdYaw, e.yaw);
        if (Math.abs(dh) > 1.2) e.yaw += clamp(dh, -1.2 * dt, 1.2 * dt);
      }
    }

    // 移动解算
    const wl = Math.hypot(wishX, wishZ);
    if (wl > 1e-4 && moving) {
      wishX /= wl;
      wishZ /= wl;
      const st = { pos: e.pos, vy: e.velY, grounded: e.grounded };
      moveBody(st, wishX * speed, wishZ * speed, dt, this.ctx.boxes);
      e.velY = st.vy;
      e.grounded = st.grounded;
      e.speed = speed;
      // 脚步声
      e.stepAcc += speed * dt;
      if (e.stepAcc > 2.4 && e.grounded) {
        e.stepAcc = 0;
        this.ctx.footstep(e);
      }
    } else {
      const st = { pos: e.pos, vy: e.velY, grounded: e.grounded };
      moveBody(st, 0, 0, dt, this.ctx.boxes);
      e.velY = st.vy;
      e.grounded = st.grounded;
      e.speed = 0;
    }

    // 卡死检测
    if (moving) {
      this.stuckT += dt;
      if (this.stuckT > 1.2) {
        const moved = dist2D(e.pos.x, e.pos.z, this.lastX, this.lastZ);
        if (moved < 0.35) {
          this.path = [];
          this.repathT = 0;
          // 抖动一下脱困
          e.yaw += (Math.random() - 0.5) * 1.5;
        }
        this.stuckT = 0;
        this.lastX = e.pos.x;
        this.lastZ = e.pos.z;
      }
    } else {
      this.stuckT = 0;
      this.lastX = e.pos.x;
      this.lastZ = e.pos.z;
    }
  }

  private updateRig(dt: number): void {
    const e = this.entity;
    e.rig.group.position.set(e.pos.x, e.pos.y, e.pos.z);
    e.rig.group.rotation.y = e.yaw;
    e.rig.setWeapon(currentWeapon(e).def.id);
    e.rig.bombProp.visible = e.hasBomb;
    e.rig.animate(dt, e.speed, e.alive, e.pitch);
  }
}
