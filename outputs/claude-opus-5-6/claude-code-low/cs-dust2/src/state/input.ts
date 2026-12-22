export interface InputHandlers {
  look(dx: number, dy: number): void;
  key(code: string): void;
  wheel(d: number): void;
  lock(on: boolean): void;
  active(): boolean;
}
const BLOCK = ['Tab', 'Space', 'ControlLeft', 'KeyS', 'KeyD', 'KeyE', 'KeyR', 'KeyF'];

/** 键鼠采集。只记录原始状态，由引擎在物理 tick 前读取 */
export class Input {
  readonly keys = new Set<string>();
  /** 上次 tick 以来按下过的键：保证比一帧还短的点按不会丢 */
  private taps = new Set<string>();
  private held = new Set<string>();
  locked = false;
  /** 指针锁定不可用（如受限 iframe）时退化为普通鼠标移动 */
  fallback = false;
  private ac = new AbortController();

  constructor(private canvas: HTMLCanvasElement, cb: InputHandlers) {
    const o = { signal: this.ac.signal };
    const down = (c: string) => { this.keys.add(c); this.taps.add(c); cb.key(c); };
    window.addEventListener('keydown', e => {
      if (!cb.active()) return;
      if (BLOCK.includes(e.code) || (e.ctrlKey && e.code === 'KeyW')) e.preventDefault();
      if (!e.repeat) down(e.code);
    }, o);
    window.addEventListener('keyup', e => { this.keys.delete(e.code); if (e.code === 'Tab') cb.key('-Tab'); }, o);
    window.addEventListener('blur', () => this.clear(), o);
    // Ctrl(下蹲)+W 无法被网页拦截，至少弹出离开确认
    window.addEventListener('beforeunload', e => { if (cb.active()) e.preventDefault(); }, o);
    document.addEventListener('mousemove', e => { if (cb.active() && (this.locked || this.fallback)) cb.look(e.movementX, e.movementY); }, o);
    window.addEventListener('mousedown', e => { if (cb.active() && (this.locked || this.fallback)) down(`Mouse${e.button}`); }, o);
    window.addEventListener('mouseup', e => { this.keys.delete(`Mouse${e.button}`); }, o);
    window.addEventListener('contextmenu', e => e.preventDefault(), o);
    window.addEventListener('wheel', e => { if (cb.active()) cb.wheel(Math.sign(e.deltaY)); }, { signal: this.ac.signal, passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === canvas;
      if (!this.locked) this.clear();
      cb.lock(this.locked);
    }, o);
  }
  /** 每个物理 tick 调用一次，冻结本 tick 的按键集合 */
  sample() {
    this.held = new Set([...this.keys, ...this.taps]);
    this.taps.clear();
  }
  on(...codes: string[]) { return codes.some(c => this.held.has(c)); }
  async lock() {
    try {
      await (this.canvas.requestPointerLock() as unknown as Promise<void> | undefined);
      this.fallback = false;
    } catch { this.fallback = true; }
  }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }
  clear() { this.keys.clear(); this.taps.clear(); }
  dispose() { this.ac.abort(); this.unlock(); }
}
