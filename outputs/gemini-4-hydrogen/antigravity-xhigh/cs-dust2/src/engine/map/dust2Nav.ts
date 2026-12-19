import type { NavNode, Vec3 } from '../../types/game';
import { dist3D } from '../math';

interface RawNode {
  id: string;
  area: string;
  x: number;
  y: number;
  z: number;
  links: string[];
  tags?: string[];
}

const RAW_NODES: RawNode[] = [
  // T SPAWN & EXITS
  { id: 't_spawn_center', area: 'T Spawn', x: 0, y: 2.0, z: 32, links: ['t_spawn_west', 't_spawn_east', 't_suicide_top'], tags: ['t_spawn'] },
  { id: 't_spawn_west', area: 'T Spawn', x: -12, y: 2.0, z: 30, links: ['t_spawn_center', 't_b_ramp_top'] },
  { id: 't_spawn_east', area: 'T Spawn', x: 13, y: 2.0, z: 29, links: ['t_spawn_center', 't_long_ramp_top'] },

  // SUICIDE & MID
  { id: 't_suicide_top', area: 'Suicide', x: 0, y: 2.0, z: 24, links: ['t_spawn_center', 't_suicide_mid'] },
  { id: 't_suicide_mid', area: 'Suicide', x: 0, y: 0.7, z: 16, links: ['t_suicide_top', 'top_mid'] },
  { id: 'top_mid', area: 'Top Mid', x: 0, y: 0.0, z: 8, links: ['t_suicide_mid', 'mid_center', 'lower_tun_exit'] },
  { id: 'mid_center', area: 'Mid', x: 0, y: 0.0, z: -2, links: ['top_mid', 'mid_xbox_west', 'mid_doors_south', 'lower_tun_exit', 'cat_entry'] },
  { id: 'mid_xbox_west', area: 'Mid', x: -2.5, y: 0.0, z: -12, links: ['mid_center', 'mid_doors_south', 'cat_entry'] },
  { id: 'cat_entry', area: 'Mid', x: 5.5, y: 0.0, z: -6.5, links: ['mid_center', 'mid_xbox_west', 'cat_ramp_bot'] },
  { id: 'mid_doors_south', area: 'Mid Doors', x: 0, y: 0.0, z: -16.5, links: ['mid_center', 'mid_xbox_west', 'mid_doors_center'] },
  { id: 'mid_doors_center', area: 'Mid Doors', x: 0, y: 0.0, z: -20.0, links: ['mid_doors_south', 'mid_doors_north'] },
  { id: 'mid_doors_north', area: 'CT Mid', x: 0, y: 0.0, z: -24.0, links: ['mid_doors_center', 'ct_mid_center', 'b_doors_outside'] },
  { id: 'ct_mid_center', area: 'CT Mid', x: -4, y: 0.0, z: -32, links: ['mid_doors_north', 'b_doors_outside', 'b_win_outside', 'ct_spawn_west'], tags: ['hold_mid'] },

  // CATWALK & A SHORT
  { id: 'cat_ramp_bot', area: 'Catwalk', x: 10.0, y: 0.25, z: -6.2, links: ['cat_entry', 'cat_ramp_mid'] },
  { id: 'cat_ramp_mid', area: 'Catwalk', x: 10.0, y: 1.4, z: -11.0, links: ['cat_ramp_bot', 'cat_deck_south'] },
  { id: 'cat_deck_south', area: 'Catwalk', x: 10.2, y: 2.6, z: -17.5, links: ['cat_ramp_mid', 'cat_deck_north'] },
  { id: 'cat_deck_north', area: 'Catwalk', x: 10.5, y: 2.6, z: -26.5, links: ['cat_deck_south', 'a_short_mid'], tags: ['hold_cat'] },
  { id: 'a_short_mid', area: 'A Short', x: 16.0, y: 2.6, z: -27.5, links: ['cat_deck_north', 'a_short_exit'] },
  { id: 'a_short_exit', area: 'A Short', x: 20.5, y: 2.6, z: -27.5, links: ['a_short_mid', 'a_site_sw', 'a_site_plant'] },

  // OUTSIDE B & B TUNNELS (UPPER & LOWER)
  { id: 't_b_ramp_top', area: 'Outside B', x: -19.5, y: 2.0, z: 29.0, links: ['t_spawn_west', 't_b_ramp_bot'] },
  { id: 't_b_ramp_bot', area: 'Outside B', x: -27.5, y: 0.5, z: 28.0, links: ['t_b_ramp_top', 'outside_b'] },
  { id: 'outside_b', area: 'Outside B', x: -32.0, y: 0.5, z: 20.0, links: ['t_b_ramp_bot', 'upper_tun_entry'] },
  { id: 'upper_tun_entry', area: 'Upper Tunnels', x: -32.0, y: 0.5, z: 12.0, links: ['outside_b', 'upper_tun_south'] },
  { id: 'upper_tun_south', area: 'Upper Tunnels', x: -28.0, y: 0.5, z: 6.0, links: ['upper_tun_entry', 'upper_tun_mid', 'lower_tun_west'] },
  { id: 'upper_tun_mid', area: 'Upper Tunnels', x: -28.0, y: 0.5, z: -1.0, links: ['upper_tun_south', 'upper_tun_north', 'lower_tun_west'] },
  { id: 'upper_tun_north', area: 'Upper Tunnels', x: -31.5, y: 0.75, z: -9.0, links: ['upper_tun_mid', 'b_tun_exit'] },
  { id: 'lower_tun_west', area: 'Lower Tunnels', x: -23.0, y: 0.45, z: 1.0, links: ['upper_tun_south', 'upper_tun_mid', 'lower_tun_exit'] },
  { id: 'lower_tun_exit', area: 'Lower Tunnels', x: -9.0, y: 0.05, z: 1.0, links: ['lower_tun_west', 'top_mid', 'mid_center'] },

  // B SITE
  { id: 'b_tun_exit', area: 'B Site', x: -31.5, y: 1.0, z: -16.5, links: ['upper_tun_north', 'b_site_plant', 'b_site_car'] },
  { id: 'b_site_plant', area: 'B Site', x: -30.5, y: 1.0, z: -29.0, links: ['b_tun_exit', 'b_site_plat', 'b_site_north', 'b_doors_inside', 'b_site_car'], tags: ['plant_b'] },
  { id: 'b_site_plat', area: 'B Site', x: -36.5, y: 1.6, z: -33.0, links: ['b_site_plant', 'b_site_north'], tags: ['hold_b'] },
  { id: 'b_site_north', area: 'B Site', x: -28.5, y: 1.0, z: -37.0, links: ['b_site_plant', 'b_site_plat', 'b_win_inside'], tags: ['hold_b'] },
  { id: 'b_site_car', area: 'B Site', x: -20.0, y: 1.0, z: -23.0, links: ['b_tun_exit', 'b_site_plant', 'b_doors_inside'], tags: ['hold_b'] },
  { id: 'b_doors_inside', area: 'B Doors', x: -18.5, y: 1.0, z: -25.5, links: ['b_site_plant', 'b_win_inside', 'b_site_car', 'b_doors_center'] },
  { id: 'b_doors_center', area: 'B Doors', x: -15.5, y: 0.9, z: -25.5, links: ['b_doors_inside', 'b_doors_outside'] },
  { id: 'b_doors_outside', area: 'CT Mid', x: -10.5, y: 0.0, z: -25.5, links: ['b_doors_center', 'mid_doors_north', 'ct_mid_center', 'b_win_outside'] },
  { id: 'b_win_inside', area: 'B Window', x: -20.5, y: 1.0, z: -34.0, links: ['b_site_north', 'b_doors_inside', 'b_win_center'] },
  { id: 'b_win_center', area: 'B Window', x: -16.0, y: 1.5, z: -34.0, links: ['b_win_inside', 'b_win_outside'] },
  { id: 'b_win_outside', area: 'CT Mid', x: -10.5, y: 0.0, z: -34.0, links: ['b_win_center', 'ct_mid_center', 'b_doors_outside'] },

  // CT SPAWN & CT CROSS
  { id: 'ct_spawn_west', area: 'CT Spawn', x: 5.0, y: 0.0, z: -38.0, links: ['ct_mid_center', 'ct_spawn_center'], tags: ['ct_spawn'] },
  { id: 'ct_spawn_center', area: 'CT Spawn', x: 13.0, y: 0.0, z: -38.0, links: ['ct_spawn_west', 'ct_elevator_bot', 'ct_cross_mid'], tags: ['ct_spawn'] },
  { id: 'ct_elevator_bot', area: 'CT Elevator', x: 15.0, y: 0.0, z: -36.0, links: ['ct_spawn_center', 'ct_elevator_top'] },
  { id: 'ct_elevator_top', area: 'CT Elevator', x: 22.0, y: 2.6, z: -36.0, links: ['ct_elevator_bot', 'a_site_north', 'a_site_sw'] },
  { id: 'ct_cross_mid', area: 'CT Cross', x: 25.0, y: 0.0, z: -42.0, links: ['ct_spawn_center', 'ct_cross_long'] },
  { id: 'ct_cross_long', area: 'A Cross', x: 36.2, y: 0.0, z: -38.5, links: ['ct_cross_mid', 'a_ramp_bot'], tags: ['hold_long'] },

  // A SITE
  { id: 'a_site_sw', area: 'A Site', x: 23.0, y: 2.6, z: -28.5, links: ['a_short_exit', 'ct_elevator_top', 'a_site_plant'] },
  { id: 'a_site_north', area: 'A Site', x: 27.8, y: 2.6, z: -37.8, links: ['ct_elevator_top', 'a_site_goose'] },
  { id: 'a_site_plant', area: 'A Site', x: 30.5, y: 2.6, z: -30.0, links: ['a_short_exit', 'a_site_sw', 'a_site_goose', 'a_ramp_top'], tags: ['plant_a'] },
  { id: 'a_site_goose', area: 'A Site', x: 32.0, y: 2.6, z: -36.5, links: ['a_site_north', 'a_site_plant', 'a_ramp_top'], tags: ['hold_a'] },
  { id: 'a_ramp_top', area: 'A Ramp', x: 33.8, y: 2.6, z: -28.5, links: ['a_site_plant', 'a_site_goose', 'a_ramp_bot'], tags: ['hold_a'] },
  { id: 'a_ramp_bot', area: 'A Ramp', x: 41.2, y: 0.0, z: -29.0, links: ['a_ramp_top', 'ct_cross_long', 'long_a_north'] },

  // OUTSIDE LONG, LONG DOORS, A LONG & PIT
  { id: 't_long_ramp_top', area: 'Outside Long', x: 19.5, y: 2.0, z: 25.5, links: ['t_spawn_east', 't_long_ramp_bot'] },
  { id: 't_long_ramp_bot', area: 'Outside Long', x: 27.5, y: 0.0, z: 24.5, links: ['t_long_ramp_top', 'outside_long'] },
  { id: 'outside_long', area: 'Outside Long', x: 28.5, y: 0.0, z: 17.5, links: ['t_long_ramp_bot', 'long_doors_entry'] },
  { id: 'long_doors_entry', area: 'Long Doors', x: 28.2, y: 0.0, z: 12.5, links: ['outside_long', 'long_doors_inside'] },
  { id: 'long_doors_inside', area: 'Long Doors', x: 30.0, y: 0.0, z: 8.5, links: ['long_doors_entry', 'long_doors_exit'] },
  { id: 'long_doors_exit', area: 'Long Doors', x: 32.2, y: 0.0, z: 3.0, links: ['long_doors_inside', 'long_a_south'] },
  { id: 'long_a_south', area: 'A Long', x: 31.5, y: 0.0, z: -6.8, links: ['long_doors_exit', 'long_a_mid', 'pit_ramp_top'] },
  { id: 'pit_ramp_top', area: 'Pit', x: 38.5, y: 0.0, z: -12.0, links: ['long_a_south', 'long_a_mid', 'pit_bottom'] },
  { id: 'pit_bottom', area: 'Pit', x: 39.0, y: -1.2, z: -2.0, links: ['pit_ramp_top'], tags: ['hold_pit'] },
  { id: 'long_a_mid', area: 'A Long', x: 33.5, y: 0.0, z: -18.0, links: ['long_a_south', 'pit_ramp_top', 'long_a_north'], tags: ['hold_long'] },
  { id: 'long_a_north', area: 'A Long', x: 41.2, y: 0.0, z: -22.5, links: ['long_a_mid', 'a_ramp_bot'] },
];

export class Dust2NavGraph {
  public readonly nodes: Map<string, NavNode> = new Map();
  public readonly nodeList: NavNode[] = [];

  constructor() {
    for (const raw of RAW_NODES) {
      const node: NavNode = {
        id: raw.id,
        area: raw.area,
        x: raw.x,
        y: raw.y,
        z: raw.z,
        neighbors: [...raw.links],
        tags: raw.tags,
      };
      this.nodes.set(node.id, node);
      this.nodeList.push(node);
    }

    // Ensure symmetry on all links
    for (const node of this.nodeList) {
      for (const nId of node.neighbors) {
        const other = this.nodes.get(nId);
        if (other && !other.neighbors.includes(node.id)) {
          other.neighbors.push(node.id);
        }
      }
    }
  }

  public findNearestNode(pos: Vec3): NavNode {
    let best = this.nodeList[0];
    let bestScore = Infinity;
    for (const n of this.nodeList) {
      const horiz = Math.hypot(n.x - pos.x, n.z - pos.z);
      const vert = Math.abs(n.y - pos.y);
      const score = horiz + vert * 3.5;
      if (score < bestScore) {
        bestScore = score;
        best = n;
      }
    }
    return best;
  }

  public findPath(startPos: Vec3, goalPos: Vec3, noiseSeed = 0): NavNode[] {
    const startNode = this.findNearestNode(startPos);
    const goalNode = this.findNearestNode(goalPos);
    if (startNode.id === goalNode.id) return [goalNode];
    return this.findPathBetweenNodes(startNode.id, goalNode.id, noiseSeed);
  }

  public findPathBetweenNodes(startId: string, goalId: string, noiseSeed = 0): NavNode[] {
    const start = this.nodes.get(startId);
    const goal = this.nodes.get(goalId);
    if (!start || !goal) return [];
    if (start.id === goal.id) return [goal];

    const open = new Set<string>([startId]);
    const cameFrom = new Map<string, string>();
    const gScore = new Map<string, number>([[startId, 0]]);
    const fScore = new Map<string, number>([[startId, dist3D(start, goal)]]);

    while (open.size > 0) {
      let currentId = '';
      let bestF = Infinity;
      for (const id of open) {
        const f = fScore.get(id) ?? Infinity;
        if (f < bestF) {
          bestF = f;
          currentId = id;
        }
      }
      if (!currentId) break;
      if (currentId === goalId) {
        const path: NavNode[] = [];
        let cur: string | undefined = currentId;
        while (cur) {
          const n = this.nodes.get(cur);
          if (n) path.push(n);
          cur = cameFrom.get(cur);
        }
        path.reverse();
        return path;
      }

      open.delete(currentId);
      const curNode = this.nodes.get(currentId)!;
      const curG = gScore.get(currentId) ?? Infinity;

      for (const nbrId of curNode.neighbors) {
        const nbr = this.nodes.get(nbrId);
        if (!nbr) continue;
        // Deterministic per-bot slight cost variation so teammates fan across routes naturally
        const jitter =
          noiseSeed !== 0
            ? 1 + 0.16 * Math.abs(Math.sin(noiseSeed * 19.3 + nbr.x * 0.7 + nbr.z * 1.1))
            : 1;
        const stepCost = dist3D(curNode, nbr) * jitter;
        const tentativeG = curG + stepCost;
        if (tentativeG < (gScore.get(nbrId) ?? Infinity)) {
          cameFrom.set(nbrId, currentId);
          gScore.set(nbrId, tentativeG);
          fScore.set(nbrId, tentativeG + dist3D(nbr, goal));
          open.add(nbrId);
        }
      }
    }

    return [goal];
  }

  public getNodesByTag(tag: string): NavNode[] {
    return this.nodeList.filter((n) => n.tags?.includes(tag));
  }
}
