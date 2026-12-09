import type { InputFrame, Slot } from '../types';
import { emptyInput } from '../types';

/** Radians of view rotation per mouse count at sensitivity 1 (Source engine m_yaw). */
const MOUSE_RAD = (0.022 * Math.PI) / 180;

const SLOT_KEYS: Record<string, Slot> = {
  Digit1: 'primary',
  Digit2: 'secondary',
  Digit3: 'melee',
  Digit4: 'c4',
};

/** Keys the page must not act on while playing (scrolling, focus changes, quick find). */
const GAME_KEYS = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'Space',
  'Tab',
  'KeyC',
  'ControlLeft',
  'ShiftLeft',
  'KeyE',
  'KeyR',
  'KeyQ',
  'KeyB',
  'Digit1',
  'Digit2',
  'Digit3',
  'Digit4',
  'Digit5',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
]);

export interface InputHandlers {
  /** UI-level key press (buy menu, scoreboard, ...). Return true when the key was used. */
  onKey(code: string, down: boolean): boolean;
  onLockChange(locked: boolean): void;
}

export interface LookDelta {
  /** Radians to add to yaw (positive = turn left). */
  yaw: number;
  /** Radians to add to pitch (positive = look up). */
  pitch: number;
}

/**
 * Keyboard + mouse with pointer lock. Held state is sampled once per simulation tick;
 * "edge" actions (fire click, reload, slot switch) are latched until the next tick has
 * consumed them, so a quick tap between two ticks is never lost and never fires twice.
 */
export class Input {
  sensitivity = 2;
  locked = false;
  /** Gameplay input is only produced while this is on (pointer locked and match running). */
  enabled = false;

  private readonly keys = new Set<string>();
  private fire = false;
  private fireEdge = false;
  private fire2Edge = false;
  private reloadEdge = false;
  private useEdge = false;
  private slot: Slot | null = null;
  private lastWeapon = false;
  private wheel = 0;
  private dx = 0;
  private dy = 0;
  private skipMoves = 0;
  /** The raw-input attempt was refused and the plain request is on its way. */
  private retrying = false;
  private readonly abort = new AbortController();

  constructor(
    private readonly el: HTMLElement,
    private readonly handlers: InputHandlers,
  ) {
    const opts = { signal: this.abort.signal };
    window.addEventListener('keydown', (e) => this.onKeyDown(e), opts);
    window.addEventListener('keyup', (e) => this.onKeyUp(e), opts);
    window.addEventListener('blur', () => this.release(), opts);
    document.addEventListener('pointerlockchange', () => this.onLockChange(), opts);
    document.addEventListener(
      'pointerlockerror',
      () => {
        // A refusal of the raw-input attempt is expected while the plain retry is on its way.
        if (!this.retrying && document.pointerLockElement !== this.el) this.handlers.onLockChange(false);
      },
      opts,
    );
    document.addEventListener('mousemove', (e) => this.onMouseMove(e), opts);
    document.addEventListener('mousedown', (e) => this.onMouseDown(e), opts);
    document.addEventListener('mouseup', (e) => this.onMouseUp(e), opts);
    document.addEventListener('contextmenu', (e) => e.preventDefault(), opts);
    document.addEventListener('wheel', (e) => this.onWheel(e), { signal: this.abort.signal, passive: false });
  }

  /** Must be called from a user gesture. Prefers raw (unaccelerated) mouse input. */
  requestLock(): void {
    const el = this.el as HTMLElement & { requestPointerLock(options?: { unadjustedMovement?: boolean }): Promise<void> | void };
    if (document.pointerLockElement === this.el) {
      this.onLockChange();
      return;
    }
    const fail = (): void => {
      this.retrying = false;
      this.handlers.onLockChange(false);
    };
    const plain = (): void => {
      this.retrying = true;
      try {
        const q = el.requestPointerLock();
        if (q && typeof q.then === 'function') q.catch(fail);
        else this.retrying = false; // legacy API: a refusal arrives as a pointerlockerror event
      } catch {
        fail();
      }
    };
    try {
      const p = el.requestPointerLock({ unadjustedMovement: true });
      if (p && typeof p.then === 'function') p.catch(plain);
    } catch {
      plain();
    }
  }

  exitLock(): void {
    if (document.pointerLockElement === this.el) document.exitPointerLock();
  }

  /** Forget everything that is held or latched (focus loss, pause, death). */
  release(): void {
    this.keys.clear();
    this.fire = false;
    this.fireEdge = this.fire2Edge = this.reloadEdge = this.useEdge = false;
    this.slot = null;
    this.lastWeapon = false;
    this.wheel = 0;
    this.dx = this.dy = 0;
  }

  /**
   * Fill a frame with the current input. Call once per simulation tick.
   * @param previousSlot the character's previously held slot, for the "last weapon" key
   */
  sample(out: InputFrame, previousSlot: Slot | null): void {
    if (!this.enabled) {
      Object.assign(out, emptyInput());
      return;
    }
    const k = this.keys;
    out.forward = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    out.right = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    out.jump = k.has('Space');
    out.crouch = k.has('ControlLeft') || k.has('KeyC');
    out.walk = k.has('ShiftLeft');
    out.use = k.has('KeyE');
    out.fire = this.fire;
    out.firePressed = this.fireEdge;
    out.fire2Pressed = this.fire2Edge;
    out.reloadPressed = this.reloadEdge;
    out.usePressed = this.useEdge;
    out.switchSlot = this.slot ?? (this.lastWeapon ? previousSlot : null);
    out.switchNext = this.wheel;
  }

  /** Clear the latched edges after a tick has consumed them. */
  endTick(): void {
    this.fireEdge = this.fire2Edge = this.reloadEdge = this.useEdge = false;
    this.slot = null;
    this.lastWeapon = false;
    this.wheel = 0;
  }

  /** Mouse movement accumulated since the last call, converted to radians. */
  consumeLook(out: LookDelta): void {
    const k = MOUSE_RAD * this.sensitivity;
    out.yaw = -this.dx * k;
    out.pitch = -this.dy * k;
    this.dx = this.dy = 0;
  }

  dispose(): void {
    this.abort.abort();
  }

  private onLockChange(): void {
    this.retrying = false;
    this.locked = document.pointerLockElement === this.el;
    if (this.locked) {
      // The first movement event after locking can carry a bogus jump.
      this.skipMoves = 1;
      this.dx = this.dy = 0;
    } else {
      this.release();
    }
    this.handlers.onLockChange(this.locked);
  }

  private onKeyDown(e: KeyboardEvent): void {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    const used = this.handlers.onKey(e.code, true);
    if (used || (this.enabled && GAME_KEYS.has(e.code))) e.preventDefault();
    // A key the UI consumed (buy menu, scoreboard, pause) is not gameplay input.
    if (used || !this.enabled || e.repeat) return;
    this.keys.add(e.code);
    if (e.code === 'KeyR') this.reloadEdge = true;
    else if (e.code === 'KeyE') this.useEdge = true;
    else if (e.code === 'KeyQ') this.lastWeapon = true;
    else if (SLOT_KEYS[e.code]) this.slot = SLOT_KEYS[e.code];
  }

  private onKeyUp(e: KeyboardEvent): void {
    this.handlers.onKey(e.code, false);
    this.keys.delete(e.code);
  }

  private onMouseDown(e: MouseEvent): void {
    if (!this.enabled) return;
    if (e.button === 0) {
      this.fire = true;
      this.fireEdge = true;
    } else if (e.button === 2) {
      this.fire2Edge = true;
    }
  }

  private onMouseUp(e: MouseEvent): void {
    if (e.button === 0) this.fire = false;
  }

  private onMouseMove(e: MouseEvent): void {
    if (!this.locked || !this.enabled) return;
    if (this.skipMoves > 0) {
      this.skipMoves--;
      return;
    }
    // Browsers occasionally report a huge bogus delta while the pointer is locked.
    this.dx += Math.max(-600, Math.min(600, e.movementX));
    this.dy += Math.max(-600, Math.min(600, e.movementY));
  }

  private onWheel(e: WheelEvent): void {
    if (!this.enabled) return;
    e.preventDefault();
    if (e.deltaY !== 0) this.wheel = e.deltaY > 0 ? 1 : -1;
  }
}
