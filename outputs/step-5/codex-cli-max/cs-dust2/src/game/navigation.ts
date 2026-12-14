import * as THREE from 'three';
import type { Collider } from './types';

interface GridPoint {
  x: number;
  z: number;
}

interface OpenNode {
  index: number;
  score: number;
}

export class NavigationGrid {
  readonly cellSize = 1.5;
  readonly minX = -48;
  readonly minZ = -50;
  readonly columns = 65;
  readonly rows = 68;
  private readonly blocked: Uint8Array;
  private readonly colliders: Collider[];

  constructor(colliders: Collider[]) {
    this.colliders = colliders.filter((collider) => collider.kind !== 'door' && collider.maxY > 0.45);
    this.blocked = new Uint8Array(this.columns * this.rows);
    this.build();
  }

  private build(): void {
    for (let row = 0; row < this.rows; row += 1) {
      for (let column = 0; column < this.columns; column += 1) {
        const point = this.cellToWorld(column, row);
        this.blocked[this.index(column, row)] = this.isPointBlocked(point.x, point.z, 0.58) ? 1 : 0;
      }
    }
  }

  private index(column: number, row: number): number {
    return row * this.columns + column;
  }

  private cellToWorld(column: number, row: number): GridPoint {
    return {
      x: this.minX + column * this.cellSize + this.cellSize / 2,
      z: this.minZ + row * this.cellSize + this.cellSize / 2,
    };
  }

  private worldToCell(x: number, z: number): GridPoint {
    return {
      x: THREE.MathUtils.clamp(Math.floor((x - this.minX) / this.cellSize), 0, this.columns - 1),
      z: THREE.MathUtils.clamp(Math.floor((z - this.minZ) / this.cellSize), 0, this.rows - 1),
    };
  }

  private isPointBlocked(x: number, z: number, radius: number): boolean {
    for (const collider of this.colliders) {
      if (
        x > collider.minX - radius &&
        x < collider.maxX + radius &&
        z > collider.minZ - radius &&
        z < collider.maxZ + radius
      ) {
        return true;
      }
    }
    return false;
  }

  private nearestOpen(cell: GridPoint): number {
    const direct = this.index(cell.x, cell.z);
    if (!this.blocked[direct]) return direct;
    for (let radius = 1; radius < 8; radius += 1) {
      for (let offsetZ = -radius; offsetZ <= radius; offsetZ += 1) {
        for (let offsetX = -radius; offsetX <= radius; offsetX += 1) {
          if (Math.abs(offsetX) !== radius && Math.abs(offsetZ) !== radius) continue;
          const x = cell.x + offsetX;
          const z = cell.z + offsetZ;
          if (x < 0 || z < 0 || x >= this.columns || z >= this.rows) continue;
          const index = this.index(x, z);
          if (!this.blocked[index]) return index;
        }
      }
    }
    return direct;
  }

  findPath(start: THREE.Vector3, end: THREE.Vector2): THREE.Vector2[] {
    const startCell = this.worldToCell(start.x, start.z);
    const endCell = this.worldToCell(end.x, end.y);
    const startIndex = this.nearestOpen(startCell);
    const endIndex = this.nearestOpen(endCell);
    if (startIndex === endIndex) return [end.clone()];

    const total = this.columns * this.rows;
    const gScore = new Float32Array(total);
    gScore.fill(Number.POSITIVE_INFINITY);
    const cameFrom = new Int32Array(total);
    cameFrom.fill(-1);
    const closed = new Uint8Array(total);
    const open: OpenNode[] = [];
    const endColumn = endIndex % this.columns;
    const endRow = Math.floor(endIndex / this.columns);

    const heuristic = (index: number): number => {
      const column = index % this.columns;
      const row = Math.floor(index / this.columns);
      const dx = Math.abs(column - endColumn);
      const dz = Math.abs(row - endRow);
      return Math.max(dx, dz) + (Math.SQRT2 - 1) * Math.min(dx, dz);
    };

    gScore[startIndex] = 0;
    open.push({ index: startIndex, score: heuristic(startIndex) });

    const directions = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ];

    let iterations = 0;
    while (open.length > 0 && iterations < 6000) {
      iterations += 1;
      let bestOpenIndex = 0;
      for (let index = 1; index < open.length; index += 1) {
        if (open[index].score < open[bestOpenIndex].score) bestOpenIndex = index;
      }
      const current = open.splice(bestOpenIndex, 1)[0];
      if (closed[current.index]) continue;
      if (current.index === endIndex) break;
      closed[current.index] = 1;

      const column = current.index % this.columns;
      const row = Math.floor(current.index / this.columns);
      for (const [offsetX, offsetZ] of directions) {
        const nextColumn = column + offsetX;
        const nextRow = row + offsetZ;
        if (nextColumn < 0 || nextRow < 0 || nextColumn >= this.columns || nextRow >= this.rows) continue;
        const nextIndex = this.index(nextColumn, nextRow);
        if (this.blocked[nextIndex] || closed[nextIndex]) continue;
        if (offsetX !== 0 && offsetZ !== 0) {
          if (
            this.blocked[this.index(column + offsetX, row)] ||
            this.blocked[this.index(column, row + offsetZ)]
          ) {
            continue;
          }
        }
        const moveCost = offsetX !== 0 && offsetZ !== 0 ? Math.SQRT2 : 1;
        const tentative = gScore[current.index] + moveCost;
        if (tentative >= gScore[nextIndex]) continue;
        cameFrom[nextIndex] = current.index;
        gScore[nextIndex] = tentative;
        open.push({ index: nextIndex, score: tentative + heuristic(nextIndex) });
      }
    }

    if (cameFrom[endIndex] === -1 && startIndex !== endIndex) return [];

    const reversed: THREE.Vector2[] = [];
    let currentIndex = endIndex;
    while (currentIndex !== startIndex && currentIndex !== -1) {
      const point = this.cellToWorld(currentIndex % this.columns, Math.floor(currentIndex / this.columns));
      reversed.push(new THREE.Vector2(point.x, point.z));
      currentIndex = cameFrom[currentIndex];
    }
    reversed.reverse();
    if (reversed.length === 0) reversed.push(end.clone());

    const smoothed: THREE.Vector2[] = [];
    let anchor = new THREE.Vector2(start.x, start.z);
    let cursor = 0;
    while (cursor < reversed.length) {
      let furthest = cursor;
      for (let candidate = cursor; candidate < reversed.length; candidate += 1) {
        if (!this.lineWalkable(anchor, reversed[candidate])) break;
        furthest = candidate;
      }
      smoothed.push(reversed[furthest]);
      anchor = reversed[furthest];
      cursor = furthest + 1;
    }
    return smoothed;
  }

  lineWalkable(start: THREE.Vector2, end: THREE.Vector2): boolean {
    const distance = start.distanceTo(end);
    const steps = Math.max(1, Math.ceil(distance / 0.45));
    for (let step = 1; step <= steps; step += 1) {
      const alpha = step / steps;
      if (this.isPointBlocked(THREE.MathUtils.lerp(start.x, end.x, alpha), THREE.MathUtils.lerp(start.y, end.y, alpha), 0.58)) {
        return false;
      }
    }
    return true;
  }

  randomWalkableNear(point: THREE.Vector2, radius: number, random: () => number): THREE.Vector2 {
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const angle = random() * Math.PI * 2;
      const distance = random() * radius;
      const candidate = new THREE.Vector2(point.x + Math.cos(angle) * distance, point.y + Math.sin(angle) * distance);
      if (!this.isPointBlocked(candidate.x, candidate.y, 0.65)) return candidate;
    }
    return point.clone();
  }
}
