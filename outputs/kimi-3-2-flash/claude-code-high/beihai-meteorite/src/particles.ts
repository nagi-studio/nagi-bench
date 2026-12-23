import * as THREE from "three";

/**
 * Immediate-mode instanced voxel cube pool. One draw call for hundreds of
 * deterministic particles (steam, smoke, sparks, gas plumes, ice crystals).
 * All positions/scales/colors are supplied per frame from absolute time.
 */
export class VoxelParticles {
  readonly mesh: THREE.InstancedMesh;
  private readonly max: number;
  private count = 0;
  private readonly dummy = new THREE.Object3D();
  private readonly color = new THREE.Color();

  constructor(scene: THREE.Scene | THREE.Group, max: number, options: { additive?: boolean; opacity?: number } = {}) {
    this.max = max;
    const additive = options.additive ?? false;
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: options.opacity ?? (additive ? 1 : 0.85),
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    // Initialize instanceColor buffer
    for (let i = 0; i < max; i++) {
      this.dummy.position.set(0, -99999, 0);
      this.dummy.scale.setScalar(0.0001);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
      this.mesh.setColorAt(i, this.color.setRGB(0, 0, 0));
    }
    this.mesh.count = 0;
    scene.add(this.mesh);
  }

  begin(): void {
    this.count = 0;
  }

  add(x: number, y: number, z: number, size: number, r: number, g: number, b: number, rotY = 0): void {
    if (this.count >= this.max || size <= 0.00005) return;
    const i = this.count++;
    this.dummy.position.set(x, y, z);
    this.dummy.rotation.set(0, rotY, 0);
    this.dummy.scale.setScalar(size);
    this.dummy.updateMatrix();
    this.mesh.setMatrixAt(i, this.dummy.matrix);
    this.mesh.setColorAt(i, this.color.setRGB(r, g, b));
  }

  end(): void {
    this.mesh.count = this.count;
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
  }
}
