import type { Team, Vec3 } from './types';

export interface WorldBox {
  id: string;
  min: Vec3;
  max: Vec3;
  kind: 'wall' | 'crate' | 'door' | 'trim';
  color?: string;
}

export interface MapZone {
  name: string;
  label: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  color: string;
}

const boxes: WorldBox[] = [];
let boxId = 0;
function box(x: number, y: number, z: number, w: number, h: number, d: number, kind: WorldBox['kind'] = 'wall', color?: string) {
  const item: WorldBox = {
    id: `${kind}-${boxId++}`,
    min: { x: x - w / 2, y, z: z - d / 2 },
    max: { x: x + w / 2, y: y + h, z: z + d / 2 },
    kind, color,
  };
  boxes.push(item);
  return item;
}

// Perimeter: a compact, tactically faithful Dust2 layout, measured in metres.
box(0, 0, -41, 76, 6, 2);
box(0, 0, 41, 76, 6, 2);
box(-38, 0, 0, 2, 6, 82);
box(38, 0, 0, 2, 6, 82);

// Mid / upper tunnels / long separators.
box(-4.5, 0, 11, 1, 5.2, 38);
box(4.5, 0, 12, 1, 5.2, 32);
box(21, 0, 7, 1, 5.5, 46);
box(32, 0, 7, 1, 5.5, 46);
box(-20, 0, 7, 1, 5.3, 46);
box(-32, 0, 7, 1, 5.3, 46);

// T spawn courtyard walls, leaving three real exits: B tunnels, mid and long.
box(-35, 0, 29, 6, 4.5, 1);
box(-12.25, 0, 29, 15.5, 4.5, 1);
box(12.5, 0, 29, 17, 4.5, 1);
box(35, 0, 29, 6, 4.5, 1);

// Catwalk / short. Open at mid (west), and at A (south-east).
box(10, 0, -7.5, 12, 4.7, 1);
box(8, 0, -16, 8, 4.7, 1);
box(17.5, 0, -10.5, 1, 4.7, 7);

// Site separators shape CT spawn and CT rotations without sealing any route.
box(-7, 0, -18, 5, 4.5, 1);
box(7, 0, -18, 5, 4.5, 1);
box(-10, 0, -12, 1, 4.5, 13);
box(10, 0, -8, 1, 4.5, 8);

// A site crates: default, goose and long-corner cover.
box(23, 0, -25, 3.2, 2.2, 3.2, 'crate', '#9b7545');
box(27.5, 0, -30, 2.4, 1.25, 2.4, 'crate', '#a17c4c');
box(15.5, 0, -30.5, 2.8, 1.7, 2.8, 'crate', '#9b7545');
box(29.5, 0, -19, 2.5, 1.15, 2.5, 'crate', '#a17c4c');
box(13, 0, -20.5, 2, 1.25, 2, 'crate', '#8e6b40');

// B site crates, plat cover and tunnel-exit cover.
box(-24, 0, -27, 3.4, 2.1, 3.4, 'crate', '#967144');
box(-18.5, 0, -31.5, 2.6, 1.35, 2.6, 'crate', '#a17c4c');
box(-29.5, 0, -20, 2.4, 1.25, 2.4, 'crate', '#9b7545');
box(-14, 0, -23.5, 2.2, 1.5, 2.2, 'crate', '#8e6b40');

// A few tunnel crates create cover while preserving a 3m navigation lane.
box(-28.8, 0, 12, 2.2, 1.6, 2.2, 'crate', '#987345');
box(28.8, 0, 11, 2, 1.2, 2, 'crate', '#a17c4c');

// Mid double doors: opened against the reveals; the central 5.8m gap is traversable.
box(-3.8, 0, 2.1, 0.28, 3.5, 3.7, 'door', '#725035');
box(3.8, 0, 2.1, 0.28, 3.5, 3.7, 'door', '#725035');
box(-4.05, 0, 2, 0.55, 4.4, 0.65, 'trim', '#c5a779');
box(4.05, 0, 2, 0.55, 4.4, 0.65, 'trim', '#c5a779');
box(0, 4.05, 2, 8.5, 0.55, 0.65, 'trim', '#c5a779');

export const WORLD_BOXES = boxes;
export const COLLIDERS = boxes.filter((b) => b.kind !== 'trim' || b.min.y < 2);

export const MAP_ZONES: MapZone[] = [
  { name: 'T', label: 'T SPAWN', minX: -35, maxX: 35, minZ: 29, maxZ: 40, color: '#bba77d' },
  { name: 'MID', label: 'MID', minX: -4, maxX: 4, minZ: -18, maxZ: 29, color: '#bca77c' },
  { name: 'LONG', label: 'A LONG', minX: 21.5, maxX: 31.5, minZ: -16, maxZ: 29, color: '#c1ab7d' },
  { name: 'A', label: 'A SITE', minX: 10.5, maxX: 36.5, minZ: -39.5, maxZ: -16.5, color: '#c8b080' },
  { name: 'CAT', label: 'CATWALK', minX: 4.5, maxX: 17, minZ: -16, maxZ: -8, color: '#b7a071' },
  { name: 'TUNNELS', label: 'B TUNNELS', minX: -31.5, maxX: -20.5, minZ: -16, maxZ: 29, color: '#a99068' },
  { name: 'B', label: 'B SITE', minX: -36.5, maxX: -10.5, minZ: -39.5, maxZ: -16.5, color: '#c0a879' },
  { name: 'CT', label: 'CT SPAWN', minX: -9.5, maxX: 9.5, minZ: -39.5, maxZ: -18.5, color: '#b8a47c' },
];

export const BOMB_SITES = {
  A: { minX: 12, maxX: 34, minZ: -36, maxZ: -18, center: { x: 20, y: 0, z: -26 } },
  B: { minX: -34, maxX: -12, minZ: -36, maxZ: -18, center: { x: -21, y: 0, z: -26 } },
} as const;

export const SPAWNS: Record<Team, Vec3[]> = {
  T: [
    { x: -2, y: 0, z: 35 }, { x: 2, y: 0, z: 35 }, { x: -6, y: 0, z: 34 },
    { x: 6, y: 0, z: 34 }, { x: 0, y: 0, z: 32 },
  ],
  CT: [
    { x: 0, y: 0, z: -34 }, { x: -3, y: 0, z: -34 }, { x: 3, y: 0, z: -34 },
    { x: -5, y: 0, z: -31 }, { x: 5, y: 0, z: -31 },
  ],
};

export const BOT_NAMES: Record<Team, string[]> = {
  T: ['Rook', 'Viper', 'Sable', 'Khan', 'Nomad'],
  CT: ['Atlas', 'Bishop', 'Cipher', 'Delta', 'Echo'],
};

export const ROUTES = {
  long: [{ x: 25, y: 0, z: 26 }, { x: 26, y: 0, z: 4 }, { x: 26, y: 0, z: -12 }, { x: 20, y: 0, z: -23 }],
  mid: [{ x: 0, y: 0, z: 25 }, { x: 0, y: 0, z: 7 }, { x: 0, y: 0, z: -6 }, { x: 0, y: 0, z: -20 }],
  cat: [{ x: 0, y: 0, z: 20 }, { x: 0, y: 0, z: -10 }, { x: 10, y: 0, z: -12 }, { x: 15, y: 0, z: -21 }],
  tunnels: [{ x: -25, y: 0, z: 25 }, { x: -24, y: 0, z: 5 }, { x: -25, y: 0, z: -12 }, { x: -23, y: 0, z: -22 }],
  ctA: [{ x: 0, y: 0, z: -28 }, { x: 9, y: 0, z: -27 }, { x: 18, y: 0, z: -27 }],
  ctB: [{ x: 0, y: 0, z: -28 }, { x: -9, y: 0, z: -27 }, { x: -19, y: 0, z: -27 }],
  ctMid: [{ x: 0, y: 0, z: -27 }, { x: 0, y: 0, z: -14 }, { x: 0, y: 0, z: -5 }],
} satisfies Record<string, Vec3[]>;

export function bombSiteAt(p: Vec3): 'A' | 'B' | null {
  for (const key of ['A', 'B'] as const) {
    const s = BOMB_SITES[key];
    if (p.x >= s.minX && p.x <= s.maxX && p.z >= s.minZ && p.z <= s.maxZ) return key;
  }
  return null;
}

export function zoneAt(p: Vec3): string {
  // Sites take precedence over their approach labels.
  for (const name of ['A', 'B', 'CAT', 'CT', 'T', 'MID', 'LONG', 'TUNNELS']) {
    const z = MAP_ZONES.find((item) => item.name === name)!;
    if (p.x >= z.minX && p.x <= z.maxX && p.z >= z.minZ && p.z <= z.maxZ) return z.label;
  }
  return 'DUST II';
}
