import { SynthAudio } from './audio';
import { GameEngine } from './engine';
import { WorldRenderer } from './renderer';
import type { GameSnapshot, Team, WeaponId } from './types';

export class Game {
  engine: GameEngine;
  renderer: WorldRenderer;
  audio = new SynthAudio();
  paused = true;
  onSnapshot: ((snapshot: GameSnapshot) => void) | null = null;
  onFeedback: ((kind: 'hit' | 'kill' | 'headshot') => void) | null = null;
  private frame = 0;
  private previousTime = performance.now();
  private accumulator = 0;
  private disposed = false;
  private keys = new Set<string>();

  constructor(private container: HTMLElement, team: Team, pistolRound: boolean) {
    this.engine = new GameEngine(team, pistolRound);
    this.renderer = new WorldRenderer(container);
    this.engine.onSnapshot = (snapshot) => this.emit(snapshot);
    this.bind();
    this.emit(this.engine.getSnapshot());
    this.frame = requestAnimationFrame(this.loop);
  }

  private emit(snapshot: GameSnapshot) { this.onSnapshot?.({ ...snapshot, paused: this.paused }); }

  private bind() {
    window.addEventListener('keydown', this.keyDown);
    window.addEventListener('keyup', this.keyUp);
    window.addEventListener('mousemove', this.mouseMove);
    window.addEventListener('mousedown', this.mouseDown);
    window.addEventListener('mouseup', this.mouseUp);
    window.addEventListener('blur', this.blur);
    document.addEventListener('pointerlockchange', this.pointerLock);
    this.renderer.domElement.addEventListener('click', this.requestLock);
    this.renderer.domElement.addEventListener('contextmenu', this.contextMenu);
    this.renderer.domElement.addEventListener('wheel', this.wheel, { passive: false });
  }

  private keyDown = (event: KeyboardEvent) => {
    if (['Space', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown'].includes(event.code)) event.preventDefault();
    if (event.repeat && !['KeyW', 'KeyA', 'KeyS', 'KeyD'].includes(event.code)) return;
    this.keys.add(event.code);
    const input = this.engine.input;
    if (event.code === 'KeyW') input.forward = true;
    if (event.code === 'KeyS') input.back = true;
    if (event.code === 'KeyA') input.left = true;
    if (event.code === 'KeyD') input.right = true;
    if (event.code === 'Space') input.jump = true;
    if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') input.walk = true;
    if (event.code === 'KeyR') this.engine.reload();
    if (event.code === 'KeyB') this.engine.toggleBuy();
    if (event.code === 'KeyQ' && !this.engine.controlled.alive) this.engine.cycleSpectate();
    if (event.code === 'KeyE') {
      if (this.engine.controlled.alive) input.interact = true;
      else this.engine.takeover();
    }
    if (this.engine.buyOpen && this.engine.phase === 'freeze') {
      const primary: WeaponId = this.engine.playerTeam === 'T' ? 'ak' : 'm4';
      if (event.code === 'Digit1') this.engine.buy(primary);
      if (event.code === 'Digit2') this.engine.buy('awp');
      if (event.code === 'Digit3') this.engine.buy('deagle');
      if (event.code === 'Digit4') this.engine.buy('armor');
    } else {
      if (event.code === 'Digit1') this.engine.switchSlot('primary');
      if (event.code === 'Digit2') this.engine.switchSlot('secondary');
      if (event.code === 'Digit3') this.engine.switchSlot('melee');
    }
  };

  private keyUp = (event: KeyboardEvent) => {
    this.keys.delete(event.code);
    const input = this.engine.input;
    if (event.code === 'KeyW') input.forward = false;
    if (event.code === 'KeyS') input.back = false;
    if (event.code === 'KeyA') input.left = false;
    if (event.code === 'KeyD') input.right = false;
    if (event.code === 'ShiftLeft' || event.code === 'ShiftRight') input.walk = false;
    if (event.code === 'KeyE') input.interact = false;
  };

  private mouseMove = (event: MouseEvent) => {
    if (document.pointerLockElement === this.renderer.domElement && !this.paused) this.engine.rotate(event.movementX, event.movementY);
  };
  private mouseDown = (event: MouseEvent) => {
    if (document.pointerLockElement !== this.renderer.domElement) return;
    if (event.button === 0) this.engine.input.fire = true;
    if (event.button === 2) this.engine.input.altFire = true;
  };
  private mouseUp = (event: MouseEvent) => {
    if (event.button === 0) this.engine.input.fire = false;
    if (event.button === 2) this.engine.input.altFire = false;
  };
  private wheel = (event: WheelEvent) => {
    event.preventDefault();
    if (!this.paused) this.engine.cycleWeapon(event.deltaY > 0 ? 1 : -1);
  };
  private contextMenu = (event: Event) => event.preventDefault();
  private requestLock = () => {
    this.audio.resume();
    void this.renderer.domElement.requestPointerLock();
  };
  private pointerLock = () => {
    this.paused = document.pointerLockElement !== this.renderer.domElement;
    if (this.paused) this.clearInput();
    this.audio.resume();
    this.emit(this.engine.getSnapshot());
  };
  private blur = () => this.clearInput();
  private clearInput() {
    this.keys.clear();
    Object.assign(this.engine.input, { forward: false, back: false, left: false, right: false, jump: false, fire: false, altFire: false, interact: false, walk: false });
  }

  requestPlay() { this.requestLock(); }
  refresh() { this.emit(this.engine.getSnapshot()); }

  private loop = (now: number) => {
    if (this.disposed) return;
    const elapsed = Math.min(0.1, (now - this.previousTime) / 1000);
    this.previousTime = now;
    if (!this.paused) {
      this.accumulator += elapsed;
      const step = 1 / 60;
      let iterations = 0;
      while (this.accumulator >= step && iterations++ < 7) {
        this.engine.update(step);
        this.accumulator -= step;
      }
    }
    for (const event of this.engine.drainEvents()) {
      this.renderer.handleEvent(event, this.engine);
      const distance = event.position ? Math.hypot(event.position.x - this.engine.viewActor.position.x, event.position.z - this.engine.viewActor.position.z) : 0;
      const local = event.actorId === this.engine.viewActor.id;
      if (event.type === 'hit' || event.type === 'kill') {
        if (local) {
          this.audio.play(event, 0, true);
          this.onFeedback?.(event.type === 'kill' ? 'kill' : event.headshot ? 'headshot' : 'hit');
        }
      } else this.audio.play(event, distance, local);
    }
    this.renderer.update(this.engine, elapsed || 1 / 60);
    this.frame = requestAnimationFrame(this.loop);
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    if (document.pointerLockElement === this.renderer.domElement) document.exitPointerLock();
    window.removeEventListener('keydown', this.keyDown);
    window.removeEventListener('keyup', this.keyUp);
    window.removeEventListener('mousemove', this.mouseMove);
    window.removeEventListener('mousedown', this.mouseDown);
    window.removeEventListener('mouseup', this.mouseUp);
    window.removeEventListener('blur', this.blur);
    document.removeEventListener('pointerlockchange', this.pointerLock);
    this.renderer.domElement.removeEventListener('click', this.requestLock);
    this.renderer.domElement.removeEventListener('contextmenu', this.contextMenu);
    this.renderer.domElement.removeEventListener('wheel', this.wheel);
    this.clearInput();
    this.audio.dispose();
    this.renderer.dispose();
  }
}
