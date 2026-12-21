import type { Cmd } from '../sim/types';
import type { Slot } from '../sim/weapons';

const GAME_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'KeyC', 'KeyR', 'KeyE', 'KeyG', 'KeyQ', 'KeyF', 'KeyB', 'Tab', 'Digit1', 'Digit2', 'Digit3']);

/**
 * 键鼠采集。连续量（WASD、鼠标位移）保存当前值；
 * 点按类动作锁存到至少一个模拟 tick 消费后才清除，低帧率下不会丢点射。
 */
export class Input {
  private down = new Set<string>();
  private latch = new Set<string>();
  private mouse = [false, false, false];
  private mouseLatch = [false, false, false];
  private slotReq: Slot | null = null;
  dx = 0;
  dy = 0;
  locked = false;
  /** 沙箱 iframe 等环境拿不到指针锁时，退化为普通鼠标移动 */
  fallback = false;
  active = false;
  onUnlock: () => void = () => {};
  onAction: (a: 'loadout' | 'takeover' | 'next' | 'prev' | 'lastSlot') => void = () => {};
  onScoreboard: (open: boolean) => void = () => {};

  constructor(private el: HTMLElement) {
    document.addEventListener('pointerlockchange', this.lockChange);
    window.addEventListener('keydown', this.keydown);
    window.addEventListener('keyup', this.keyup);
    window.addEventListener('mousedown', this.mousedown);
    window.addEventListener('mouseup', this.mouseup);
    window.addEventListener('mousemove', this.mousemove);
    window.addEventListener('wheel', this.wheel, { passive: true });
    window.addEventListener('blur', this.blur);
    el.addEventListener('contextmenu', this.ctx);
  }

  async lock() {
    if (this.locked) return;
    const failed = () => {
      this.fallback = true;
    };
    try {
      if (!this.el.requestPointerLock) return failed();
      await this.el.requestPointerLock();
    } catch {
      failed();
    }
  }
  unlock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }
  private get live() {
    return this.active && (this.locked || this.fallback);
  }

  private lockChange = () => {
    const was = this.locked;
    this.locked = document.pointerLockElement === this.el;
    if (this.locked) this.fallback = false;
    if (was && !this.locked) {
      this.clear();
      this.onUnlock();
    }
  };
  private ctx = (e: Event) => e.preventDefault();
  private keydown = (e: KeyboardEvent) => {
    if (!this.active) return;
    if (this.fallback && e.code === 'Escape') {
      this.clear();
      this.onUnlock();
      return;
    }
    if (GAME_KEYS.has(e.code)) e.preventDefault();
    if (e.repeat) return;
    this.down.add(e.code);
    this.latch.add(e.code);
    switch (e.code) {
      case 'Digit1': this.slotReq = 'primary'; break;
      case 'Digit2': this.slotReq = 'secondary'; break;
      case 'Digit3': this.slotReq = 'melee'; break;
      case 'KeyQ': this.onAction('lastSlot'); break;
      case 'KeyB': this.onAction('loadout'); break;
      case 'KeyF': this.onAction('takeover'); break;
      case 'Tab': this.onScoreboard(true); break;
      default: break;
    }
  };
  private keyup = (e: KeyboardEvent) => {
    this.down.delete(e.code);
    if (e.code === 'Tab') this.onScoreboard(false);
  };
  private mousedown = (e: MouseEvent) => {
    if (!this.live || e.button > 2) return;
    if (this.fallback && e.target !== this.el) return;
    this.mouse[e.button] = this.mouseLatch[e.button] = true;
    if (e.button === 0) this.onAction('next');
    if (e.button === 2) this.onAction('prev');
  };
  private mouseup = (e: MouseEvent) => {
    if (e.button <= 2) this.mouse[e.button] = false;
  };
  private mousemove = (e: MouseEvent) => {
    if (!this.live) return;
    // 个别浏览器在切换指针锁瞬间会报出巨大的跳变
    if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return;
    this.dx += e.movementX;
    this.dy += e.movementY;
  };
  private wheel = (e: WheelEvent) => {
    if (!this.live || Math.abs(e.deltaY) < 4) return;
    this.wheelDir = Math.sign(e.deltaY);
  };
  wheelDir = 0;
  private blur = () => {
    this.clear();
    this.onScoreboard(false);
  };

  setSlot(s: Slot) {
    this.slotReq = s;
  }
  clear() {
    this.down.clear();
    this.latch.clear();
    this.mouse = [false, false, false];
    this.mouseLatch = [false, false, false];
    this.dx = this.dy = 0;
    this.slotReq = null;
  }

  private held(c: string) {
    return this.down.has(c) || this.latch.has(c);
  }

  /** 填充一个 tick 的指令并清掉锁存 */
  sample(cmd: Cmd, enabled: boolean) {
    const on = enabled && this.live;
    cmd.f = on ? (this.down.has('KeyW') ? 1 : 0) - (this.down.has('KeyS') ? 1 : 0) : 0;
    cmd.s = on ? (this.down.has('KeyD') ? 1 : 0) - (this.down.has('KeyA') ? 1 : 0) : 0;
    cmd.jump = on && this.held('Space');
    cmd.walk = on && this.down.has('ShiftLeft');
    cmd.crouch = on && this.down.has('KeyC');
    cmd.reload = on && this.held('KeyR');
    cmd.use = on && this.down.has('KeyE');
    cmd.dropBomb = on && this.latch.has('KeyG');
    cmd.fire = on && (this.mouse[0] || this.mouseLatch[0]);
    cmd.alt = on && (this.mouse[2] || this.mouseLatch[2]);
    cmd.slot = on ? this.slotReq : null;
    this.slotReq = null;
    this.latch.clear();
    this.mouseLatch = [false, false, false];
  }

  dispose() {
    document.removeEventListener('pointerlockchange', this.lockChange);
    window.removeEventListener('keydown', this.keydown);
    window.removeEventListener('keyup', this.keyup);
    window.removeEventListener('mousedown', this.mousedown);
    window.removeEventListener('mouseup', this.mouseup);
    window.removeEventListener('mousemove', this.mousemove);
    window.removeEventListener('wheel', this.wheel);
    window.removeEventListener('blur', this.blur);
    this.el.removeEventListener('contextmenu', this.ctx);
    this.unlock();
  }
}
