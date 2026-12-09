import { computeDamage, rayHitCharacter } from '../combat/Damage';
import type { Character, WeaponInstance } from '../entities/Character';
import { SLOT_ORDER } from '../entities/Character';
import type { Game } from '../Game';
import { TAU, clamp, lerp } from '../math';
import type { HitZone, Slot, Vec3 } from '../types';
import type { WeaponDef } from './weapons';

const MAX_RANGE = 220;
const eye: Vec3 = { x: 0, y: 0, z: 0 };
const dir: Vec3 = { x: 0, y: 0, z: 0 };

/**
 * Per-character weapon handling: slot switching, fire timing, recoil, inaccuracy,
 * reloading, the AWP scope and hitscan bullet casting (with wall penetration).
 */
export class WeaponSystem {
  constructor(private readonly game: Game) {}

  /** Current inaccuracy cone in radians. Also drives the HUD crosshair gap. */
  spread(c: Character): number {
    const w = c.activeWeapon();
    if (!w) return 0;
    const s = w.def.spread;
    let base = lerp(s.stand, s.crouch, c.crouchAmount);
    if (w.def.scopeSpread && c.scopeLevel > 0) base = w.def.scopeSpread[c.scopeLevel - 1];
    const speed = Math.hypot(c.vel.x, c.vel.z);
    return base + s.move * Math.min(1, speed / 6.35) + c.inaccuracy + (c.onGround ? 0 : s.jump);
  }

  update(c: Character, dt: number, frozen: boolean): void {
    const g = this.game;
    const inp = c.input;
    const cur = c.activeWeapon();

    // ── Decay: fire inaccuracy, view kick, spray counter ──
    // Both build up while the trigger is held and only bleed off once the weapon has had
    // a moment to settle, so a spray climbs and spreads out instead of cancelling itself.
    if (cur) {
      const s = cur.def.spread;
      const since = g.time - c.lastShotTime;
      if (since > s.recovery * 0.35) c.inaccuracy = Math.max(0, c.inaccuracy - (dt / s.recovery) * s.max);
      if (since > cur.def.recoil.recovery * 0.35) {
        const k = Math.exp((-dt * 6) / cur.def.recoil.recovery);
        c.punchPitch *= k;
        c.punchYaw *= k;
        if (Math.abs(c.punchPitch) < 1e-4) c.punchPitch = 0;
        if (Math.abs(c.punchYaw) < 1e-4) c.punchYaw = 0;
      }
      if (since > s.recovery * 0.8) {
        c.sprayIndex = Math.max(0, c.sprayIndex - dt * 20);
      }
    } else {
      c.punchPitch *= Math.exp(-dt * 12);
      c.punchYaw *= Math.exp(-dt * 12);
    }
    if (c.fireCooldown > 0) c.fireCooldown -= dt;

    // ── Slot switching ──
    if (inp.switchSlot && inp.switchSlot !== c.activeSlot && c.hasSlot(inp.switchSlot)) {
      this.beginSwitch(c, inp.switchSlot);
    } else if (inp.switchNext !== 0) {
      const avail = SLOT_ORDER.filter((s) => c.hasSlot(s));
      const from = c.pendingSlot ?? c.activeSlot;
      const idx = avail.indexOf(from);
      if (avail.length > 1) this.beginSwitch(c, avail[(idx + inp.switchNext + avail.length) % avail.length]);
    }
    if (c.pendingSlot) {
      c.switchTimer -= dt;
      if (c.switchTimer <= 0) {
        c.activeSlot = c.pendingSlot;
        c.pendingSlot = null;
        const w = c.activeWeapon();
        g.events.push({ type: 'switch', id: c.id, slot: c.activeSlot, weapon: w ? w.def.id : 'c4' });
      }
    }

    const w = c.activeWeapon();
    if (!w) return; // holding the bomb
    const def = w.def;
    const busy = c.pendingSlot !== null || c.plantProgress > 0 || c.defusing;

    // ── Reload ──
    if (c.reloadTimer > 0) {
      c.reloadTimer -= dt;
      if (c.reloadTimer <= 0) {
        const take = Math.min(def.magSize - w.ammo, w.reserve);
        w.ammo += take;
        w.reserve -= take;
        c.reloadTimer = 0;
      }
    }
    if (frozen) return;

    // ── AWP scope ──
    if (def.scope) {
      if (c.scopeResume > 0 && c.fireCooldown <= 0.25 && c.reloadTimer <= 0 && !busy) {
        c.scopeLevel = c.scopeResume;
        c.scopeResume = 0;
        g.events.push({ type: 'scope', id: c.id, level: c.scopeLevel });
      }
      if (inp.fire2Pressed && !busy && c.reloadTimer <= 0) {
        if (c.scopeResume > 0) {
          c.scopeResume = 0;
        } else {
          c.scopeLevel = (c.scopeLevel + 1) % (def.scope.levels + 1);
          g.events.push({ type: 'scope', id: c.id, level: c.scopeLevel });
        }
      }
    }

    const ready = !busy && c.reloadTimer <= 0;
    if (inp.reloadPressed && ready && w.ammo < def.magSize && w.reserve > 0) this.startReload(c, w);

    // ── Knife ──
    if (def.kind === 'knife') {
      if (ready && c.fireCooldown <= 0) {
        if (inp.firePressed) this.knifeAttack(c, def, false);
        else if (inp.fire2Pressed) this.knifeAttack(c, def, true);
      }
      return;
    }

    // ── Guns ──
    if (ready && c.fireCooldown <= 0) {
      // Automatic weapons also honour the press edge, so a tap shorter than one tick is
      // never lost. Semi-automatic weapons need a fresh click for every round.
      const wants = def.automatic ? inp.fire || inp.firePressed : inp.firePressed;
      if (wants) {
        if (w.ammo > 0) this.fire(c, w);
        else if (inp.firePressed) g.events.push({ type: 'dryfire', id: c.id });
      }
    }
    if (w.ammo === 0 && w.reserve > 0 && c.reloadTimer <= 0 && !busy && c.fireCooldown <= 0) {
      this.startReload(c, w);
    }
  }

  private beginSwitch(c: Character, slot: Slot): void {
    const w = c.weaponIn(slot);
    c.lastSlot = c.activeSlot;
    c.pendingSlot = slot;
    c.switchTimer = w ? w.def.drawTime : 0.6;
    c.reloadTimer = 0;
    c.scopeLevel = 0;
    c.scopeResume = 0;
    c.fireCooldown = Math.max(c.fireCooldown, 0.1);
  }

  private startReload(c: Character, w: WeaponInstance): void {
    c.reloadTimer = c.reloadDuration = w.def.reloadTime;
    c.scopeLevel = 0;
    c.scopeResume = 0;
    this.game.events.push({ type: 'reload', id: c.id, weapon: w.def.id, duration: w.def.reloadTime });
  }

  private fire(c: Character, w: WeaponInstance): void {
    const g = this.game;
    const def = w.def;
    const rng = g.rng;
    w.ammo--;
    c.fireCooldown = 60 / def.rpm;
    c.lastShotTime = g.time;

    // Direction = aim + recoil kick + random spread inside the inaccuracy cone.
    const spread = this.spread(c);
    const r = spread * (rng.next() + rng.next()) * 0.5;
    const theta = rng.next() * TAU;
    const pitch = c.pitch + c.punchPitch;
    const yaw = c.yaw + c.punchYaw + (r * Math.cos(theta)) / Math.max(0.2, Math.cos(pitch));
    const cp = Math.cos(pitch + r * Math.sin(theta));
    dir.x = -Math.sin(yaw) * cp;
    dir.y = Math.sin(pitch + r * Math.sin(theta));
    dir.z = -Math.cos(yaw) * cp;
    c.eye(eye);
    this.castBullet(c, def, eye, dir);

    // Recoil: a strong climb over the first shots, then mostly sideways sway.
    const rec = def.recoil;
    const i = c.sprayIndex;
    const ramp = i < rec.rampShots ? 1 - 0.55 * (i / rec.rampShots) : 0.3;
    const up = rec.vertical * ramp * (0.9 + rng.next() * 0.2);
    const phase = Math.max(0, i - rec.rampShots * 0.5);
    const side = Math.sin(phase * 0.6 + c.id * 1.7) > 0 ? 1 : -1;
    const sway = rec.horizontal * (0.35 + rng.next() * 0.65) * (i < 2 ? 0.3 : 1);
    c.punchPitch = Math.min(rec.maxPitch, c.punchPitch + up);
    c.punchYaw = clamp(c.punchYaw + side * sway + (rng.next() - 0.5) * rec.horizontal * 0.4, -rec.maxPitch * 0.6, rec.maxPitch * 0.6);

    c.sprayIndex += 1;
    c.inaccuracy = Math.min(def.spread.max, c.inaccuracy + def.spread.fire);

    if (def.scope && c.scopeLevel > 0) {
      // Bolt cycle: the scope drops and comes back when the rifle is ready again.
      c.scopeResume = c.scopeLevel;
      c.scopeLevel = 0;
      g.events.push({ type: 'scope', id: c.id, level: 0 });
    }
  }

  /** Hitscan ray with damage falloff and wall penetration. */
  private castBullet(shooter: Character, def: WeaponDef, o: Vec3, d: Vec3): void {
    const g = this.game;
    const world = g.world;
    let ox = o.x;
    let oy = o.y;
    let oz = o.z;
    let remaining = MAX_RANGE;
    let scale = 1;
    let wallbang = false;
    let ex = o.x;
    let ey = o.y;
    let ez = o.z;

    for (let pass = 0; pass < 3; pass++) {
      const wall = world.raycast(ox, oy, oz, d.x, d.y, d.z, remaining);
      const wallT = wall ? wall.t : remaining;

      let victim: Character | null = null;
      let bestT = wallT;
      let zone: HitZone = 'chest';
      for (const t of g.characters) {
        if (!t.alive || t === shooter || t.team === shooter.team) continue;
        const h = rayHitCharacter(t, ox, oy, oz, d.x, d.y, d.z, bestT);
        if (h && h.t < bestT) {
          bestT = h.t;
          victim = t;
          zone = h.zone;
        }
      }
      if (victim) {
        ex = ox + d.x * bestT;
        ey = oy + d.y * bestT;
        ez = oz + d.z * bestT;
        const dmg = computeDamage(def, MAX_RANGE - remaining + bestT, zone) * scale;
        g.damage(victim, shooter, dmg, zone, def.id, wallbang, ex, ey, ez);
        break;
      }
      if (!wall) {
        ex = ox + d.x * remaining;
        ey = oy + d.y * remaining;
        ez = oz + d.z * remaining;
        break;
      }
      ex = ox + d.x * wallT;
      ey = oy + d.y * wallT;
      ez = oz + d.z * wallT;
      g.events.push({ type: 'impact', x: ex, y: ey, z: ez, nx: wall.nx, ny: wall.ny, nz: wall.nz, mat: wall.box.mat });
      if (wall.box.pen > 0 && def.penetration > 0 && pass < 2) {
        scale *= wall.box.pen;
        wallbang = true;
        const adv = Math.max(wallT, wall.tExit) + 0.005;
        ox += d.x * adv;
        oy += d.y * adv;
        oz += d.z * adv;
        remaining -= adv;
        continue;
      }
      break;
    }
    g.events.push({ type: 'shot', shooter: shooter.id, weapon: def.id, ox: o.x, oy: o.y, oz: o.z, ex, ey, ez });
  }

  private knifeAttack(c: Character, def: WeaponDef, stab: boolean): void {
    const g = this.game;
    const k = def.knife;
    if (!k) return;
    c.fireCooldown = stab ? 1.0 : 0.45;
    c.eye(eye);
    const pitch = c.pitch + c.punchPitch;
    const cp = Math.cos(pitch);
    dir.x = -Math.sin(c.yaw) * cp;
    dir.y = Math.sin(pitch);
    dir.z = -Math.cos(c.yaw) * cp;
    const range = stab ? k.stabRange : k.range;
    const wall = g.world.raycast(eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, range);
    let bestT = wall ? wall.t : range;
    let victim: Character | null = null;
    let zone: HitZone = 'chest';
    for (const t of g.characters) {
      if (!t.alive || t === c || t.team === c.team) continue;
      const h = rayHitCharacter(t, eye.x, eye.y, eye.z, dir.x, dir.y, dir.z, bestT);
      if (h && h.t < bestT) {
        bestT = h.t;
        victim = t;
        zone = h.zone;
      }
    }
    g.events.push({ type: 'knife', id: c.id, stab, hit: victim !== null });
    if (!victim) return;
    // Backstab: attacker and victim face the same way.
    const behind = -Math.sin(c.yaw) * -Math.sin(victim.yaw) + -Math.cos(c.yaw) * -Math.cos(victim.yaw) > 0.5;
    const dmg = stab ? (behind ? k.stabBack : k.stab) : behind ? k.slashBack : k.slash;
    g.damage(victim, c, dmg, zone, 'knife', false, eye.x + dir.x * bestT, eye.y + dir.y * bestT, eye.z + dir.z * bestT);
  }
}
