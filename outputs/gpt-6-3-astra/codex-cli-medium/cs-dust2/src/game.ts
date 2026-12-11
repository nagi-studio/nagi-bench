import { arms, load, Sound } from "./arms";
import { sites, Point, solid, wall, ray, route, dist, clear } from "./map";
export type Team = "T" | "CT";
export type Settings = {
  side: Team;
  pistol: boolean;
  primary: number;
  eagle: boolean;
  carry?: boolean;
};
const names = [
  "Rook",
  "Atlas",
  "Flint",
  "Nova",
  "Ash",
  "Wolf",
  "Zero",
  "Iris",
  "Dune",
  "Hawk",
];
export class Actor {
  y = 0;
  vy = 0;
  pitch = 0;
  yaw = 0;
  hp = 100;
  armor = 100;
  slot = 0;
  guns: (ReturnType<typeof load> | null)[] = [];
  cool = 0;
  heat = 0;
  reload = 0;
  flash = 0;
  progress = 0;
  walk = 0;
  moving = false;
  step = 0;
  path: Point[] = [];
  plan = 0;
  aim = -1;
  reaction = 0;
  state = "patrol";
  patrol = 0;
  get gun() {
    return this.guns[this.slot]!;
  }
  get name() {
    return names[this.id];
  }
  constructor(
    public id: number,
    public team: Team,
    public x: number,
    public z: number,
    pistol: boolean,
    primary: number,
    eagle: boolean,
  ) {
    this.yaw = team === "T" ? 0 : Math.PI;
    this.slot = pistol ? 1 : 0;
    this.armor = pistol ? 0 : 100;
    this.guns = [
      pistol ? null : load(primary),
      load(eagle && !pistol ? 5 : team === "T" ? 3 : 4),
      load(6),
    ];
  }
}
const parts = [
  // local X, Y, width, height, depth, multiplier
  [0, 1.65, 0.35, 0.38, 0.37, 2],
  [0, 1.28, 0.54, 0.38, 0.37, 1],
  [0, 0.94, 0.49, 0.3, 0.36, 0.88],
  ...[-1, 1].flatMap((s) => [
    [s * 0.34, 1.23, 0.16, 0.46, 0.35, 0.72],
    [s * 0.14, 0.4, 0.24, 0.8, 0.31, 0.65],
  ]),
];
export class Game {
  actors: Actor[] = [];
  me!: Actor;
  keys = new Set<string>();
  firing = false;
  scope = false;
  sound = new Sound();
  time = 0;
  clock = 110;
  round = 1;
  score = { T: 0, CT: 0 };
  reason = "";
  pause = 0;
  winner: Team = "T";
  feed: { a: Actor; b: Actor; id: number; t: number; head: boolean }[] = [];
  hit = 0;
  hurt = 0;
  kill = 0;
  lift = 0;
  beep = 0;
  target = sites[0];
  carrier: Actor | null = null;
  bomb = { x: 0, z: 0 };
  planted = false;
  effects: { a: number[]; b: number[]; life: number }[] = [];
  constructor(public options: Settings) {
    this.reset();
  }
  reset() {
    const { side, primary, pistol, eagle } = this.options;
    this.actors = [];
    this.scope = false;
    this.planted = false;
    this.clock = 110;
    this.reason = "";
    this.pause = 0;
    this.feed = [];
    this.lift = 0;
    this.effects = [];
    this.target = sites[(this.round - 1) % 2];
    for (let i = 0; i < 10; i++) {
      let j = i % 5,
        team: Team = i < 5 ? "T" : "CT",
        me = side === team && !j;
      let a = new Actor(
        i,
        team,
        [0, -2.94, 3.25, -6, 6][j],
        (team === "T" ? 1 : -1) * [26, 21.8, 22.4, 25, 25][j],
        pistol && this.round === 1,
        me ? primary : j === 4 ? 2 : i < 5 ? 0 : 1,
        me && eagle,
      );
      if (me) this.me = a;
      this.actors.push(a);
    }
    this.carrier =
      side === "T" && this.options.carry
        ? this.me
        : this.actors[this.round % 2 ? 2 : 1];
    this.bomb = { x: this.carrier.x, z: this.carrier.z };
  }
  switch(slot: number) {
    const p = this.me;
    if (!p.guns[slot] || p.slot === slot) return;
    p.slot = slot;
    p.cool = 0.23;
    p.reload = 0;
    p.heat = 0;
    this.scope = false;
    this.sound.play("scope");
  }
  take() {
    if (this.me.hp || this.reason) return;
    const a = this.actors.find((a) => a.team === this.me.team && a.hp);
    if (a) {
      this.me = a;
      this.scope = false;
      this.lift = 0;
      this.hurt = 0;
    }
  }
  visible(a: Actor, b: Actor, fov = true) {
    const dx = b.x - a.x,
      dz = b.z - a.z,
      d = dist(a, b);
    if (fov && d > 4 && -Math.sin(a.yaw) * dx - Math.cos(a.yaw) * dz < d * 0.22)
      return false;
    return wall(a.x, a.y + 1.62, a.z, dx, b.y - a.y - 0.05, dz) > 1;
  }
  move(a: Actor, x: number, z: number, dt: number) {
    const speed =
      ((a === this.me ? (this.scope ? 2.4 : a.slot === 2 ? 6.6 : 5.5) : 3.7) *
        dt) /
      Math.max(1, Math.hypot(x, z));
    const ox = a.x,
      oz = a.z;
    if (!solid(a.x + x * speed, a.z)) a.x += x * speed;
    if (!solid(a.x, a.z + z * speed)) a.z += z * speed;
    a.moving = ox !== a.x || oz !== a.z;
    if (a.moving && !a.y) {
      a.walk += dt * 11;
      if ((a.step -= dt) <= 0) {
        a.step = 0.34;
        this.sound.play("step", 0.7 / (1 + dist(a, this.me)));
      }
    }
  }
  reload(a: Actor) {
    if (!a.reload && a.gun.reserve && a.gun.ammo < arms[a.gun.id].cap) {
      a.reload = arms[a.gun.id].reload;
      if (a === this.me) {
        this.scope = false;
        this.sound.play("reload");
      }
    }
  }
  shoot(a: Actor) {
    const gun = a.gun,
      id = gun.id,
      w = arms[id],
      human = a === this.me;
    if (a.cool > 0 || a.reload || a.progress) return;
    if (!human && id < 3 && !gun.ammo && !gun.reserve) {
      a.slot = 1;
      return;
    }
    if (id !== 6 && !gun.ammo) {
      this.reload(a);
      return;
    }
    if (id !== 6) gun.ammo--;
    a.flash = 0.067;
    a.cool = w.interval;
    this.sound.play(id, 1 / (1 + dist(a, this.me) * 0.2));
    const error = human
      ? id === 2 && !this.scope
        ? 0.063
        : 0.001 + a.heat + (a.moving ? 0.008 : 0)
      : 0.034 + a.heat * 0.42;
    let yaw = a.yaw + (Math.random() - 0.5) * 2 * error,
      pitch = a.pitch + (Math.random() - 0.5) * 2 * error;
    const dx = -Math.sin(yaw) * Math.cos(pitch),
      dz = -Math.cos(yaw) * Math.cos(pitch),
      dy = Math.sin(pitch),
      y = a.y + 1.62;
    a.heat = Math.min(0.085, a.heat + w.spread);
    if (human) {
      let k = Math.min(w.kick, 1.49 - a.pitch);
      a.pitch += k;
      this.lift += k;
    }
    let t = Math.min(id === 6 ? 2 : 90, wall(a.x, y, a.z, dx, dy, dz)),
      victim: Actor | undefined,
      m = 1;
    for (const b of this.actors) {
      if (!b.hp || a.team === b.team) continue;
      let c = Math.cos(b.yaw),
        s = Math.sin(b.yaw),
        x = a.x - b.x,
        z = a.z - b.z;
      for (const [u, v, width, height, depth, mul] of parts) {
        const l = ray(
          c * x - s * z,
          y - b.y,
          s * x + c * z,
          c * dx - s * dz,
          dy,
          s * dx + c * dz,
          u,
          v,
          0,
          width,
          height,
          depth,
        );
        if (l < t) {
          t = l;
          victim = b;
          m = mul;
        }
      }
    }
    if (id !== 6)
      this.effects.push({
        a: [a.x + dx * 0.7, y - 0.23, a.z + dz * 0.7],
        b: [a.x + dx * t, y + dy * t, a.z + dz * t],
        life: 0.065,
      });
    if (!victim) return;
    const b = victim,
      damage = w.damage * m,
      absorbed = Math.min(b.armor, damage * 0.24);
    b.armor = Math.max(0, b.armor - Math.ceil(absorbed));
    b.hp = Math.max(0, b.hp - Math.round(damage - absorbed));
    if (b === this.me) {
      this.hurt = 0.32;
      if (!b.hp) this.scope = false;
    } else {
      b.yaw = Math.atan2(b.x - a.x, b.z - a.z);
    }
    if (human) {
      this.hit = 0.18;
      if (!b.hp) this.kill = 0.48;
      this.sound.play(b.hp ? "hit" : "kill");
    }
    if (!b.hp) {
      this.feed.unshift({ a, b, id, t: this.time, head: m === 2 });
      if (this.carrier === b) {
        this.carrier = null;
        this.bomb = { x: b.x, z: b.z };
      }
    }
  }
  ai(a: Actor, dt: number) {
    const t = a.team === "T",
      j = a.id % 5;
    let enemy: Actor | undefined,
      range = Infinity;
    for (const b of this.actors)
      if (
        b.hp &&
        a.team !== b.team &&
        dist(a, b) < range &&
        this.visible(a, b)
      ) {
        enemy = b;
        range = dist(a, b);
      }
    let goal: Point = this.target;
    let state = "escort";
    if (this.planted) {
      goal = this.bomb;
      const covering =
        t ||
        this.actors.some(
          (b) => b !== a && b.team === "CT" && b.hp && b.progress > 0,
        );
      state = covering ? "guard" : "defuse";
      if (covering) {
        const site = sites[this.bomb.x > 0 ? 0 : 1];
        const offset = [
          [2, 3],
          [-1, -3],
          [-2, 1],
          [4, 0],
          [0, 4],
        ][j];
        goal = {
          x: site.x + offset[0] * Math.sign(site.x),
          z: site.z + offset[1],
        };
      }
    } else if (t && !this.carrier) {
      goal = this.bomb;
      state = "recover";
    } else if (this.carrier === a) {
      state = "plant";
    } else if (!t || j === 1 || j === 2) {
      state = "patrol";
      const base = sites[j % 2],
        p = [base, { x: 0, z: -7 }, sites[1 - (j % 2)], { x: 0, z: 9 }];
      if (j === 0 && a.patrol === 0) a.patrol = 1;
      goal = p[a.patrol % 4];
      if (dist(a, goal) < 1.6) a.patrol++;
    }
    if (state === "escort")
      goal = {
        x: this.target.x + (j === 3 ? -2 : 2),
        z: this.target.z + (j === 4 ? 5 : 3),
      };
    if (
      t &&
      this.carrier &&
      !this.planted &&
      a.patrol === 0 &&
      state !== "patrol"
    ) {
      const via = { x: Math.sign(this.target.x) * 24, z: 23 };
      if (dist(a, via) < 2 || a.z < 19) a.patrol = 1;
      else goal = via;
    }
    if (state !== a.state) {
      a.state = state;
      a.plan = 0;
    }
    a.moving = false;
    if (enemy) {
      a.yaw = Math.atan2(a.x - enemy.x, a.z - enemy.z);
      a.pitch = Math.atan2(enemy.y - a.y - 0.39, range);
      if (a.aim !== enemy.id) {
        a.aim = enemy.id;
        a.reaction = 0.32 + Math.random() * 0.38;
      }
      if ((a.reaction -= dt) <= 0) this.shoot(a);
      if (range < 17 || a.progress) return;
    } else {
      a.aim = -1;
      a.pitch = 0;
    }
    if (state === "guard" && dist(a, goal) < 1.2) {
      a.yaw += dt;
      return;
    }
    if (dist(a, goal) < (state === "plant" ? 2 : 1)) {
      a.yaw += dt * 0.8;
      return;
    }
    if ((a.plan -= dt) <= 0 || !a.path.length) {
      a.plan = 0.55 + Math.random() * 0.3;
      a.path = clear(a, goal, 0.34) ? [goal] : route(a, goal);
    }
    while (a.path.length && dist(a, a.path[0]) < 0.12) a.path.shift();
    const p = a.path[0];
    if (!p) return;
    const d = dist(a, p);
    if (!enemy) a.yaw = Math.atan2(a.x - p.x, a.z - p.z);
    this.move(a, (p.x - a.x) / d, (p.z - a.z) / d, dt);
  }
  action(a: Actor) {
    if (this.planted)
      return a.team === "CT" &&
        dist(a, this.bomb) < 1.75 &&
        clear(a, this.bomb, 0)
        ? 5
        : 0;
    return a === this.carrier && sites.some((s) => dist(a, s) < 4.5) ? 3 : 0;
  }
  end(team: Team, reason: string) {
    this.reason = reason;
    this.winner = team;
    this.pause = 4;
    this.score[team]++;
    this.scope = false;
  }
  update(dt: number) {
    this.time += dt;
    this.hit -= dt;
    this.kill -= dt;
    this.hurt -= dt;
    this.effects = this.effects.filter((e) => (e.life -= dt) > 0);
    this.feed = this.feed.filter((e) => this.time - e.t < 5).slice(0, 5);
    if (this.reason) {
      if ((this.pause -= dt) <= 0) {
        this.round++;
        this.reset();
      }
      return;
    }
    this.clock -= dt;
    if (this.planted && (this.beep -= dt) <= 0) {
      this.sound.play("beep");
      this.beep = Math.max(0.14, this.clock / 33);
    }
    const key = (s: string) => +this.keys.has(s);
    for (const a of this.actors) {
      if (!a.hp) continue;
      a.cool -= dt;
      a.flash -= dt;
      a.heat = Math.max(0, a.heat - dt * 0.038);
      if (a.reload > 0 && (a.reload = Math.max(0, a.reload - dt)) === 0) {
        let n = Math.min(arms[a.gun.id].cap - a.gun.ammo, a.gun.reserve);
        a.gun.ammo += n;
        a.gun.reserve -= n;
      }
      if (a === this.me) {
        const k = this.lift * (1 - Math.exp(-dt * 4));
        this.lift -= k;
        a.pitch = Math.max(-1.48, a.pitch - k);
        const x = key("KeyD") - key("KeyA"),
          z = key("KeyS") - key("KeyW"),
          s = Math.sin(a.yaw),
          c = Math.cos(a.yaw);
        this.move(a, x * c + z * s, z * c - x * s, dt);
        if (key("Space") && !a.y) a.vy = 6.2;
        a.vy -= 18 * dt;
        a.y = Math.max(0, a.y + a.vy * dt);
        if (this.firing) this.shoot(a);
      } else this.ai(a, dt);
      if (
        a.team === "T" &&
        !this.carrier &&
        !this.planted &&
        dist(a, this.bomb) < 1.45 &&
        clear(a, this.bomb, 0)
      )
        this.carrier = a;
      if (this.carrier === a) this.bomb = { x: a.x, z: a.z };
      let duration = this.action(a);
      if (
        duration &&
        !a.y &&
        !a.moving &&
        (a !== this.me || (key("KeyE") && !this.firing))
      ) {
        a.progress += dt;
        if (a.progress >= duration) {
          a.progress = 0;
          if (this.planted) {
            this.sound.play("defuse");
            return this.end("CT", "C4 已拆除");
          }
          this.planted = true;
          this.clock = 35;
          this.carrier = null;
          this.sound.play("plant");
        }
      } else a.progress = 0;
    }
    if (!this.actors.some((a) => a.team === "CT" && a.hp))
      this.end("T", "防守方全灭");
    else if (!this.planted && !this.actors.some((a) => a.team === "T" && a.hp))
      this.end("CT", "进攻方全灭");
    else if (this.clock <= 0) {
      if (this.planted) this.sound.play("boom");
      this.end(
        this.planted ? "T" : "CT",
        this.planted ? "C4 已引爆" : "回合超时",
      );
    }
  }
}
