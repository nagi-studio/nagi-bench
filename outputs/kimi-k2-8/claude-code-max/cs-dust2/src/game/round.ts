// 回合状态机：冻结时间 -> 进行 -> 结算 -> 下一回合 / 比赛结束。
// 遵循 CS 规则：
//  - CT 全灭 => T 立即获胜（无论是否下包）
//  - T 全灭且未下包 => CT 胜；已下包则回合继续直到爆炸或拆除
//  - 时间耗尽未下包 => CT 胜
//  - C4 爆炸 => T 胜；被拆除 => CT 胜

import { CFG } from './config.ts';
import type { Team } from './types.ts';
import { otherTeam } from './types.ts';

export type RoundPhase = 'freeze' | 'live' | 'roundEnd' | 'matchEnd';
export type RoundEndReason = 'elimination' | 'bomb_exploded' | 'bomb_defused' | 'time_expired';

export interface RoundEvents {
  onLive(): void;
  onRoundEnd(winner: Team, reason: RoundEndReason): void;
  onNextRound(): void;
  onMatchEnd(winner: Team): void;
}

export class RoundManager {
  phase: RoundPhase = 'freeze';
  roundNumber = 1;
  ctScore = 0;
  tScore = 0;
  timeLeft = CFG.freezeTime;
  bombTimer = -1; // >=0 表示已下包倒计时
  matchWinner: Team | null = null;
  lastWinner: Team | null = null;
  lastReason: RoundEndReason | null = null;

  private events: RoundEvents;
  private endTimer = 0;

  constructor(events: RoundEvents) {
    this.events = events;
  }

  get isPistolRound(): boolean {
    return this.roundNumber === 1;
  }

  get bombPlanted(): boolean {
    return this.bombTimer >= 0;
  }

  startMatch(): void {
    this.roundNumber = 1;
    this.ctScore = 0;
    this.tScore = 0;
    this.matchWinner = null;
    this.startRound();
  }

  startRound(): void {
    this.phase = 'freeze';
    this.timeLeft = CFG.freezeTime;
    this.bombTimer = -1;
    this.lastWinner = null;
    this.lastReason = null;
  }

  bombPlantedNow(): void {
    this.bombTimer = CFG.bombTime;
  }

  bombDefused(): void {
    if (this.phase !== 'live') return;
    this.endRound('CT', 'bomb_defused');
  }

  bombExploded(): void {
    if (this.phase !== 'live') return;
    this.endRound('T', 'bomb_exploded');
  }

  /** 某阵营被全灭 */
  teamEliminated(dead: Team): void {
    if (this.phase !== 'live' && this.phase !== 'freeze') return;
    if (dead === 'CT') {
      this.endRound('T', 'elimination');
    } else {
      // T 全灭：已下包则回合继续（等爆炸或拆除）
      if (!this.bombPlanted) this.endRound('CT', 'elimination');
    }
  }

  private endRound(winner: Team, reason: RoundEndReason): void {
    if (this.phase === 'roundEnd' || this.phase === 'matchEnd') return;
    this.lastWinner = winner;
    this.lastReason = reason;
    if (winner === 'CT') this.ctScore++;
    else this.tScore++;
    // 先落相位再回调，防止回调内的连锁事件二次结算
    if (this.ctScore >= CFG.winRounds || this.tScore >= CFG.winRounds) {
      this.phase = 'matchEnd';
      this.matchWinner = winner;
      this.events.onRoundEnd(winner, reason);
      this.events.onMatchEnd(winner);
    } else {
      this.phase = 'roundEnd';
      this.endTimer = CFG.roundEndTime;
      this.events.onRoundEnd(winner, reason);
    }
  }

  update(dt: number): void {
    if (this.phase === 'freeze') {
      this.timeLeft -= dt;
      if (this.timeLeft <= 0) {
        this.phase = 'live';
        this.timeLeft = CFG.roundTime;
        this.events.onLive();
      }
    } else if (this.phase === 'live') {
      if (this.bombPlanted) {
        this.bombTimer -= dt;
        if (this.bombTimer <= 0) {
          this.bombTimer = 0;
          this.bombExploded();
          return;
        }
      } else {
        this.timeLeft -= dt;
        if (this.timeLeft <= 0) {
          this.timeLeft = 0;
          this.endRound('CT', 'time_expired');
        }
      }
    } else if (this.phase === 'roundEnd') {
      this.endTimer -= dt;
      if (this.endTimer <= 0) {
        this.roundNumber++;
        this.startRound();
        this.events.onNextRound();
      }
    }
  }
}
