import * as THREE from "three";

/**
 * Batches axis-aligned (optionally rotated about Y) voxel blocks into a single
 * vertex-coloured BufferGeometry: one draw call, crisp block language.
 */
export class VoxelBatch {
  private pos: number[] = [];
  private nor: number[] = [];
  private col: number[] = [];
  private idx: number[] = [];
  private count = 0;
  private tmpColor = new THREE.Color();

  add(
    x: number, y: number, z: number,
    sx: number, sy: number, sz: number,
    color: number,
    yaw = 0, pitch = 0, roll = 0,
  ): this {
    this.tmpColor.setHex(color);
    const r = this.tmpColor.r, g = this.tmpColor.g, b = this.tmpColor.b;
    // 6 faces, 4 corners each (CCW from outside)
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const faces: Array<{ n: [number, number, number]; v: [number, number, number][] }> = [
      { n: [1, 0, 0], v: [[hx,-hy,hz],[hx,-hy,-hz],[hx,hy,-hz],[hx,hy,hz]] },
      { n: [-1, 0, 0], v: [[-hx,-hy,-hz],[-hx,-hy,hz],[-hx,hy,hz],[-hx,hy,-hz]] },
      { n: [0, 1, 0], v: [[-hx,hy,hz],[hx,hy,hz],[hx,hy,-hz],[-hx,hy,-hz]] },
      { n: [0, -1, 0], v: [[-hx,-hy,-hz],[hx,-hy,-hz],[hx,-hy,hz],[-hx,-hy,hz]] },
      { n: [0, 0, 1], v: [[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]] },
      { n: [0, 0, -1], v: [[hx,-hy,-hz],[-hx,-hy,-hz],[-hx,hy,-hz],[hx,hy,-hz]] },
    ];
    const e = new THREE.Euler(pitch, yaw, roll, "YXZ");
    const q = new THREE.Quaternion().setFromEuler(e);
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();

    for (const f of faces) {
      const base = this.count;
      n.set(...f.n).applyQuaternion(q);
      for (const p of f.v) {
        v.set(...p).applyQuaternion(q);
        this.pos.push(v.x + x, v.y + y, v.z + z);
        this.nor.push(n.x, n.y, n.z);
        this.col.push(r, g, b);
        this.count++;
      }
      this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    return this;
  }

  build(material?: THREE.Material): THREE.Mesh {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    geo.setIndex(this.idx);
    geo.computeBoundingSphere();
    const mat = material ?? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.05 });
    return new THREE.Mesh(geo, mat);
  }
}
