/**
 * 「盐线 SALTLINE」——原创关卡：一座海边盐厂。
 *
 * 构建方式是“默认实心，挖出可走区域”：地图先全部是墙，再按矩形挖出房间 / 通道。
 * 这样围墙天然闭合，不存在漏缝；挖好的瓦片再贪心合并成 AABB，供碰撞、射线、渲染共用。
 *
 * 瓦片 1m；x 向东 0..W，z 向南 0..D。
 */
export type ZoneId =
  | 't_spawn' | 'ct_spawn' | 'a_long' | 'a_site' | 'mid' | 'mid_doors' | 'mid_outer'
  | 'catwalk' | 'b_tunnel' | 'b_site' | 'b_short' | 'ct_mid' | 'ct_a' | 'ct_b' | 't_street' | 'b_link';

export const ZONE_LABEL: Record<ZoneId, string> = {
  t_spawn: 'T 出生点 · 旧码头',
  ct_spawn: 'CT 出生点 · 港务所',
  a_long: 'A 大 · 晒盐道',
  a_site: 'A 点 · 盐仓平台',
  mid: '中路 · 卤水渠',
  mid_doors: '中门',
  mid_outer: '中路外场',
  catwalk: '猫道 · 输送桥',
  b_tunnel: 'B 洞 · 盐窖',
  b_site: 'B 点 · 装船场',
  b_short: 'B 小 · 泵房巷',
  ct_mid: 'CT 中路口',
  ct_a: 'A 坡道',
  ct_b: 'B 后街',
  t_street: 'T 侧街',
  b_link: '中洞连廊',
};

export type MatId = 'plaster' | 'brick' | 'paver' | 'salt' | 'concrete' | 'wood' | 'metal' | 'roof';

export interface LevelBox {
  min: [number, number, number];
  max: [number, number, number];
  mat: MatId;
  tint: number;
  /** tile = 建筑瓦片（顶面不可见时可裁剪），prop = 掩体 */
  kind: 'tile' | 'prop';
}

export type DecorKind = 'silo' | 'lamp' | 'saltheap' | 'sign' | 'barrel' | 'awning' | 'pipe' | 'crane' | 'chimney' | 'heap_far';
export interface Decor {
  kind: DecorKind;
  x: number;
  y: number;
  z: number;
  r?: number;
  h?: number;
  rot?: number;
  text?: string;
  len?: number;
  color?: number;
}

export interface Rect {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
}
export interface Spot {
  x: number;
  z: number;
  lx: number;
  lz: number;
}
export type SiteId = 'A' | 'B';

export const W = 108;
export const D = 84;
const BOTTOM = -3;

export interface Tile {
  solid: boolean;
  h: number;
  ceil: number;
  zone: ZoneId | null;
  mat: MatId;
  tint: number;
}

export class Level {
  readonly W = W;
  readonly D = D;
  tiles: Tile[] = [];
  boxes: LevelBox[] = [];
  decor: Decor[] = [];
  readonly sites: Record<SiteId, Rect> = {
    A: { x0: 77, z0: 13, x1: 89, z1: 23 },
    B: { x0: 70, z0: 61, x1: 82, z1: 72 },
  };
  readonly spawns: Record<'T' | 'CT', Spot[]> = {
    T: [
      { x: 8, z: 38, lx: 30, lz: 41 },
      { x: 8, z: 42, lx: 30, lz: 41 },
      { x: 8, z: 46, lx: 30, lz: 41 },
      { x: 11.5, z: 40, lx: 30, lz: 41 },
      { x: 11.5, z: 44, lx: 30, lz: 41 },
    ],
    CT: [
      { x: 97, z: 39, lx: 70, lz: 41 },
      { x: 97, z: 43, lx: 70, lz: 41 },
      { x: 97, z: 47, lx: 70, lz: 41 },
      { x: 90, z: 47, lx: 70, lz: 41 },
      { x: 88, z: 42, lx: 70, lz: 41 },
    ],
  };

  constructor() {
    for (let z = 0; z < D; z++)
      for (let x = 0; x < W; x++)
        this.tiles.push({ solid: true, h: 0, ceil: 0, zone: null, mat: 'plaster', tint: 0xffffff });
    this.carveAll();
    this.buildTiles();
    this.buildProps();
    this.buildDecor();
  }

  tile(x: number, z: number): Tile | null {
    const ix = Math.floor(x);
    const iz = Math.floor(z);
    if (ix < 0 || iz < 0 || ix >= W || iz >= D) return null;
    return this.tiles[iz * W + ix];
  }
  floorAt(x: number, z: number): number {
    const t = this.tile(x, z);
    return t && !t.solid ? t.h : 0;
  }
  zoneAt(x: number, z: number): ZoneId | null {
    return this.tile(x, z)?.zone ?? null;
  }
  siteAt(x: number, z: number): SiteId | null {
    for (const id of ['A', 'B'] as const) {
      const r = this.sites[id];
      if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) return id;
    }
    return null;
  }

  // ---------------------------------------------------------------- 挖空
  private carve(
    x0: number, z0: number, x1: number, z1: number,
    h: number | ((x: number, z: number) => number),
    zone: ZoneId, mat: MatId, tint: number, ceil = 0,
  ) {
    for (let z = z0; z < z1; z++)
      for (let x = x0; x < x1; x++) {
        const t = this.tiles[z * W + x];
        t.solid = false;
        t.h = typeof h === 'number' ? h : h(x + 0.5, z + 0.5);
        t.ceil = ceil;
        t.zone = zone;
        t.mat = mat;
        t.tint = tint;
      }
  }

  private carveAll() {
    /** 台阶式坡道：从 a 处高度 ha 到 b 处高度 hb，按 1m 瓦片取整到台阶 */
    const ramp = (axis: 'x' | 'z', a: number, b: number, ha: number, hb: number) => (x: number, z: number) => {
      const p = axis === 'x' ? x : z;
      const n = Math.abs(b - a);
      const i = Math.min(n - 1, Math.max(0, Math.floor(Math.abs(p - a))));
      return ha + ((hb - ha) * (i + 1)) / n;
    };
    const PAVE = 0xc9c4c6;
    const SALT = 0xe9e6e2;
    const CONC = 0xa9b1b4;
    const DARK = 0x8c8f98;

    // T 侧
    this.carve(4, 34, 20, 50, 1, 't_spawn', 'concrete', CONC);
    this.carve(8, 18, 14, 34, 1, 't_street', 'paver', PAVE);
    this.carve(14, 18, 22, 24, ramp('x', 14, 22, 1, 0), 'a_long', 'paver', PAVE, 4.6);
    this.carve(20, 38, 32, 44, ramp('x', 23, 27, 1, 0), 'mid_outer', 'paver', PAVE);
    this.carve(20, 38, 23, 44, 1, 'mid_outer', 'paver', PAVE);

    // A 大：前院 + 长道 + 上坡
    this.carve(22, 8, 32, 24, 0, 'a_long', 'salt', SALT);
    this.carve(32, 8, 64, 18, 0, 'a_long', 'salt', SALT);
    this.carve(37, 4, 43, 8, 0, 'a_long', 'salt', SALT);
    this.carve(64, 8, 72, 16, ramp('x', 64, 72, 0, 2), 'a_long', 'concrete', CONC);

    // A 点平台
    this.carve(72, 8, 95, 28, 2, 'a_site', 'concrete', 0xb9c4c4);
    this.carve(82, 28, 90, 36, ramp('z', 36, 28, 0, 2), 'ct_a', 'concrete', CONC);

    // 中路
    this.carve(32, 32, 46, 48, 0, 'mid_outer', 'paver', PAVE);
    this.carve(33, 28, 38, 32, 0, 'mid_outer', 'paver', PAVE);
    this.carve(46, 38, 48, 42, 0, 'mid_doors', 'paver', DARK, 3.3);
    this.carve(48, 34, 70, 46, -1, 'mid', 'concrete', 0x98a8aa);
    this.carve(48, 38, 52, 42, ramp('x', 48, 52, 0, -1), 'mid', 'concrete', CONC);
    this.carve(70, 38, 80, 44, ramp('x', 70, 74, -1, 0), 'ct_mid', 'paver', PAVE);

    // 猫道：台阶上到输送桥，向北并入 A 点
    this.carve(38, 28, 46, 32, ramp('x', 38, 46, 0, 2), 'catwalk', 'concrete', CONC);
    this.carve(46, 28, 48, 32, 2, 'catwalk', 'concrete', CONC, 5.4);
    this.carve(48, 28, 70, 34, 2, 'catwalk', 'concrete', 0xb5b0a4);
    this.carve(65, 20, 70, 28, 2, 'catwalk', 'concrete', 0xb5b0a4);
    this.carve(70, 20, 72, 26, 2, 'catwalk', 'concrete', 0xb5b0a4, 5.4);

    // B 洞
    this.carve(8, 50, 14, 60, 1, 't_street', 'paver', PAVE);
    this.carve(8, 60, 26, 66, 1, 'b_tunnel', 'paver', DARK, 4.4);
    this.carve(26, 56, 39, 70, 1, 'b_tunnel', 'paver', DARK, 5.2);
    this.carve(39, 62, 58, 68, ramp('x', 44, 52, 1, 0), 'b_tunnel', 'paver', DARK, 4.2);
    this.carve(58, 62, 62, 68, 0, 'b_tunnel', 'paver', DARK, 3.6);
    this.carve(33, 48, 38, 56, ramp('z', 48, 56, 0, 1), 'b_link', 'paver', DARK, 4.2);

    // B 点
    this.carve(62, 56, 88, 78, 0, 'b_site', 'concrete', 0xb4b6b0);
    this.carve(64, 46, 69, 56, ramp('z', 46, 54, -1, 0), 'b_short', 'paver', PAVE);
    this.carve(64, 53, 69, 56, 0, 'b_short', 'paver', PAVE, 3.6);
    this.carve(88, 58, 91, 63, 0, 'ct_b', 'paver', PAVE, 3.8);
    this.carve(91, 50, 97, 66, 0, 'ct_b', 'paver', PAVE);

    // CT 侧
    this.carve(80, 36, 101, 50, 0, 'ct_spawn', 'paver', 0xbcc6c8);
  }

  // ---------------------------------------------------------------- 瓦片合并为盒
  private buildTiles() {
    /** 把实心区域划成若干“楼栋”，每栋有自己的高度与配色 */
    const palette = [0xf1ede4, 0xe7b9a4, 0xf4e6cf, 0x9fc0bf, 0xdfe5e2, 0xd99a86, 0xf0eadf, 0xb9cfcb];
    const xs = [0, 7, 21, 33, 47, 63, 71, 81, 96, W];
    const zs = [0, 9, 19, 29, 37, 47, 57, 67, D];
    const cellOf = (arr: number[], v: number) => {
      let i = 0;
      while (i < arr.length - 2 && v >= arr[i + 1]) i++;
      return i;
    };
    const block = (x: number, z: number) => {
      const i = cellOf(xs, x);
      const j = cellOf(zs, z);
      const k = (i * 73 + j * 151 + i * j * 37) % 997;
      return {
        id: i * 100 + j,
        top: 7 + ((k * 7) % 5) * 0.9,
        tint: palette[k % palette.length],
        mat: (k % 3 === 0 ? 'brick' : 'plaster') as MatId,
      };
    };

    const merge = (
      key: (x: number, z: number) => string | null,
      emit: (x0: number, z0: number, x1: number, z1: number) => void,
    ) => {
      const used = new Uint8Array(W * D);
      for (let z = 0; z < D; z++)
        for (let x = 0; x < W; x++) {
          if (used[z * W + x]) continue;
          const k = key(x, z);
          if (k === null) continue;
          let x1 = x + 1;
          while (x1 < W && !used[z * W + x1] && key(x1, z) === k) x1++;
          let z1 = z + 1;
          outer: while (z1 < D) {
            for (let i = x; i < x1; i++) if (used[z1 * W + i] || key(i, z1) !== k) break outer;
            z1++;
          }
          for (let j = z; j < z1; j++) for (let i = x; i < x1; i++) used[j * W + i] = 1;
          emit(x, z, x1, z1);
        }
    };
    const T = (x: number, z: number) => this.tiles[z * W + x];

    // 实心楼体
    merge(
      (x, z) => (T(x, z).solid ? `${block(x, z).id}` : null),
      (x0, z0, x1, z1) => {
        const b = block(x0, z0);
        this.boxes.push({ min: [x0, BOTTOM, z0], max: [x1, b.top, z1], mat: b.mat, tint: b.tint, kind: 'tile' });
      },
    );
    // 地面
    merge(
      (x, z) => (T(x, z).solid ? null : `${T(x, z).h.toFixed(3)}|${T(x, z).mat}|${T(x, z).tint}`),
      (x0, z0, x1, z1) => {
        const t = T(x0, z0);
        this.boxes.push({ min: [x0, BOTTOM, z0], max: [x1, t.h, z1], mat: t.mat, tint: t.tint, kind: 'tile' });
      },
    );
    // 顶棚：洞内是“楼里的通道”，上方补成实心楼体
    merge(
      (x, z) => (T(x, z).ceil ? `${T(x, z).ceil}|${block(x, z).id}` : null),
      (x0, z0, x1, z1) => {
        const b = block(x0, z0);
        this.boxes.push({ min: [x0, T(x0, z0).ceil, z0], max: [x1, b.top, z1], mat: b.mat, tint: b.tint, kind: 'tile' });
      },
    );
  }

  // ---------------------------------------------------------------- 掩体
  private prop(x0: number, z0: number, x1: number, z1: number, h: number, mat: MatId, tint: number, lift = 0) {
    const y = this.floorAt((x0 + x1) / 2, (z0 + z1) / 2) + lift;
    this.boxes.push({ min: [x0, y, z0], max: [x1, y + h, z1], mat, tint, kind: 'prop' });
  }

  private buildProps() {
    const WOOD = 0xd8b07a;
    const WOOD2 = 0xb98e62;
    const TEAL = 0x2f8f92;
    const CORAL = 0xe2694a;
    const CREAM = 0xece4d2;
    const NAVY = 0x35536b;
    const CONC = 0xc4c8c4;
    const crate = (x: number, z: number, s: number, lift = 0, tint = WOOD) => this.prop(x, z, x + s, z + s, s, 'wood', tint, lift);

    // T 出生点
    crate(16.4, 35, 1.5);
    crate(5, 34.6, 1.8, 0, WOOD2);
    this.prop(4.6, 47.4, 9.4, 49.4, 2.5, 'metal', CORAL);
    this.prop(24, 38, 24.9, 40.2, 1.15, 'concrete', CONC, -0.5);

    // A 大
    crate(24, 9, 1.6);
    crate(25.7, 9.2, 1.2, 0, WOOD2);
    this.prop(33.5, 15.2, 39.5, 17.6, 2.6, 'metal', TEAL);
    crate(45.5, 8.2, 1.5);
    crate(47.1, 8.2, 1.1, 0, WOOD2);
    this.prop(51, 12, 53.4, 14.4, 1.35, 'concrete', CREAM); // 盐袋堆
    this.prop(59, 15.4, 61.6, 17.8, 1.7, 'wood', WOOD);
    this.prop(65, 8, 71, 8.5, 1.1, 'concrete', CONC, 0.4);

    // A 点
    this.prop(79.5, 14, 82, 20, 1.35, 'concrete', CREAM);
    crate(84.6, 18.6, 1.7);
    crate(84.8, 16.9, 1.3, 0, WOOD2);
    this.prop(84, 9, 90, 11.4, 2.6, 'metal', CORAL);
    this.prop(91.3, 20.5, 94.7, 23.9, 6.5, 'metal', CREAM); // 盐塔基座
    this.prop(73, 26, 78, 26.5, 1.1, 'concrete', CONC);
    crate(74, 10, 1.6);
    crate(91, 26, 1.5, 0, WOOD2);

    // 中路
    this.prop(35, 44.8, 38, 47.4, 1.5, 'wood', WOOD);
    crate(43.6, 34, 1.5);
    this.prop(56.5, 41.6, 58.9, 44, 1.5, 'wood', WOOD2);
    this.prop(61.5, 34.2, 64.5, 36, 1.4, 'metal', NAVY);
    this.prop(67.4, 44.2, 69.8, 45.8, 1.3, 'concrete', CREAM);
    this.prop(76, 38, 76.8, 40.2, 1.15, 'concrete', CONC);

    // 中门：两扇错开的钢门，之间留出 S 形通道与一道细缝视线
    this.prop(46.15, 38, 46.35, 39.75, 3.1, 'metal', TEAL);
    this.prop(47.65, 40.2, 47.85, 42, 3.1, 'metal', TEAL);

    // 猫道栏板（留出跳下中路的缺口）
    this.prop(48, 33.7, 53, 34, 0.95, 'concrete', CONC);
    this.prop(56, 33.7, 65, 34, 0.95, 'concrete', CONC);
    crate(67.8, 28.3, 1.4, 0, WOOD2);
    crate(57, 28.2, 1.3);

    // B 洞
    crate(28, 57, 1.6);
    crate(29.7, 57, 1.2, 0, WOOD2);
    this.prop(35.6, 67, 38.6, 69.4, 1.5, 'wood', WOOD);
    crate(18, 64.2, 1.3, 0, WOOD2);

    // B 点
    this.prop(74, 64.6, 77, 67.6, 1.5, 'wood', WOOD);
    crate(75, 65.6, 1.4, 1.5, WOOD2);
    this.prop(64, 73.4, 70, 75.8, 2.6, 'metal', NAVY);
    this.prop(80.4, 57, 86.4, 59.2, 2.6, 'metal', TEAL);
    crate(84.6, 67, 1.6);
    this.prop(66, 60.4, 66.5, 62.4, 1.1, 'concrete', CONC);
    this.prop(79, 74.5, 82.5, 76.6, 1.35, 'concrete', CREAM);
    crate(72, 57, 1.5, 0, WOOD2);

    // CT 侧
    this.prop(84.5, 45.4, 88, 47.4, 1.9, 'metal', NAVY); // 货斗
    this.prop(88, 45.6, 89.4, 47.2, 1.5, 'metal', CREAM);
    crate(82, 36.4, 1.5);
    crate(98.6, 36.6, 1.8, 0, WOOD2);
    crate(91.4, 63.8, 1.6);
  }

  // ---------------------------------------------------------------- 纯装饰（无碰撞或体积已由盒覆盖）
  private buildDecor() {
    const d = (kind: DecorKind, x: number, z: number, o: Partial<Decor> = {}) =>
      this.decor.push({ kind, x, z, y: this.floorAt(x, z), ...o });
    // 盐塔：碰撞由 6.5m 的基座负责，塔身架在基座上方
    d('silo', 93, 22.2, { y: 8.5, r: 1.9, h: 6 });
    // 洞内与门廊灯
    const lamp = (x: number, z: number, y: number, color = 0xffc27a) => this.decor.push({ kind: 'lamp', x, y, z, color });
    lamp(18, 21, 4.5);
    lamp(12, 63, 4.3);
    lamp(22, 63, 4.3);
    lamp(32.5, 63, 5.1, 0xffb066);
    lamp(44, 65, 4.1);
    lamp(54, 65, 4.1);
    lamp(35.5, 52, 4.1);
    lamp(47, 30, 5.3);
    lamp(89.5, 60.5, 3.7);
    // 指路牌（贴墙）
    const sign = (x: number, y: number, z: number, rot: number, text: string) =>
      this.decor.push({ kind: 'sign', x, y, z, rot, text });
    sign(14.03, 3.4, 29, Math.PI / 2, 'A →');
    sign(7.97, 3.6, 55, Math.PI / 2, 'B ↑');
    sign(19.97, 3.6, 36, -Math.PI / 2, 'MID');
    sign(48.03, 1.6, 36, Math.PI / 2, '← CT');
    sign(94.97, 5, 14, -Math.PI / 2, 'A');
    sign(76, 4.2, 77.97, Math.PI, 'B');
    sign(100.97, 3.2, 43, -Math.PI / 2, '← B   A →');
    // 远景地标（越过屋顶可见）
    d('crane', 52, -14, { y: 0, h: 34, rot: 0.5 });
    d('crane', 122, 70, { y: 0, h: 30, rot: 2.4 });
    d('chimney', -10, 20, { y: 0, h: 30, r: 1.8 });
    d('chimney', 60, 94, { y: 0, h: 26, r: 1.5 });
    d('heap_far', 20, -26, { y: 0, h: 20, r: 26 });
    d('heap_far', 118, 20, { y: 0, h: 16, r: 20 });
  }
}
