/** 键鼠输入：持续状态 + 按下沿队列。沿事件只会被消费一次，不受渲染帧率影响。 */
export class Input {
  readonly down = new Set<string>();
  private edges: string[] = [];
  dx = 0;
  dy = 0;
  wheel = 0;
  enabled = false;
  /** 浏览器拒绝指针锁定时退化为直接读取鼠标位移 */
  fallback = false;
  onLockChange: (locked: boolean) => void = () => {};

  constructor(private el: HTMLElement) {
    addEventListener('keydown', this.onKey);
    addEventListener('keyup', this.onUp);
    addEventListener('blur', this.onBlur);
    addEventListener('mousemove', this.onMove);
    addEventListener('mousedown', this.onDown);
    addEventListener('mouseup', this.onMouseUp);
    addEventListener('wheel', this.onWheel, { passive: true });
    addEventListener('contextmenu', this.onMenu);
    document.addEventListener('pointerlockchange', this.onLock);
    document.addEventListener('pointerlockerror', this.onLockError);
  }

  get locked() { return document.pointerLockElement === this.el || this.fallback; }

  private retries = 0;
  private retryTimer = 0;
  /** 请求指针锁定。Esc 退出后约 1 秒内浏览器会拒绝再次锁定，因此先重试再退化。 */
  lock(first = true) {
    if (first) this.retries = 0;
    try {
      const r = this.el.requestPointerLock() as unknown as Promise<void> | undefined;
      r?.catch(() => this.onLockError());
    } catch { this.onLockError(); }
  }
  unlock() { this.fallback = false; if (document.pointerLockElement) document.exitPointerLock(); }

  private onLock = () => { if (!document.pointerLockElement) this.clear(); this.onLockChange(this.locked); };
  private onLockError = () => {
    // Promise 拒绝与 pointerlockerror 事件会同时到达，用定时器去重
    if (this.retryTimer || this.locked) return;
    if (this.retries++ < 5) {
      this.retryTimer = window.setTimeout(() => { this.retryTimer = 0; this.lock(false); }, 350);
      return;
    }
    this.fallback = true;
    this.onLockChange(true);
  };
  private onKey = (e: KeyboardEvent) => {
    if (!this.enabled) return;
    if (e.code === 'Escape' && this.fallback) { this.fallback = false; this.clear(); this.onLockChange(false); return; }
    if (this.locked && !e.metaKey && !e.ctrlKey) e.preventDefault();
    if (e.repeat || !this.locked) return;
    this.down.add(e.code); this.edges.push(e.code);
  };
  private onUp = (e: KeyboardEvent) => { this.down.delete(e.code); };
  private onBlur = () => this.clear();
  private onMove = (e: MouseEvent) => {
    if (!this.enabled || !this.locked) return;
    // 个别浏览器偶发的巨大跳变直接丢弃
    if (Math.abs(e.movementX) > 600 || Math.abs(e.movementY) > 600) return;
    this.dx += e.movementX; this.dy += e.movementY;
  };
  private onDown = (e: MouseEvent) => {
    if (!this.enabled || !this.locked) return;
    const k = 'Mouse' + e.button;
    this.down.add(k); this.edges.push(k);
  };
  private onMouseUp = (e: MouseEvent) => { this.down.delete('Mouse' + e.button); };
  private onWheel = (e: WheelEvent) => { if (this.enabled && this.locked) this.wheel += Math.sign(e.deltaY); };
  private onMenu = (e: Event) => { if (this.enabled) e.preventDefault(); };

  takeEdges(): string[] { const e = this.edges; this.edges = []; return e; }
  clear() { this.down.clear(); this.edges = []; this.dx = this.dy = this.wheel = 0; }

  dispose() {
    clearTimeout(this.retryTimer);
    removeEventListener('keydown', this.onKey);
    removeEventListener('keyup', this.onUp);
    removeEventListener('blur', this.onBlur);
    removeEventListener('mousemove', this.onMove);
    removeEventListener('mousedown', this.onDown);
    removeEventListener('mouseup', this.onMouseUp);
    removeEventListener('wheel', this.onWheel);
    removeEventListener('contextmenu', this.onMenu);
    document.removeEventListener('pointerlockchange', this.onLock);
    document.removeEventListener('pointerlockerror', this.onLockError);
    this.unlock();
  }
}
