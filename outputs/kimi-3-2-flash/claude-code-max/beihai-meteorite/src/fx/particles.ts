import * as THREE from "three";

/**
 * Stateless voxel particle field. Every frame's instance transforms, colours and
 * alphas are computed from absolute timeline time, so seeking is bit-exact.
 */

export function hash01(n: number, salt = 0): number {
  let h = (Math.imul(n | 0, 374761393) ^ Math.imul((salt | 0) + 17, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export class ParticleField {
  readonly mesh: THREE.InstancedMesh;
  readonly capacity: number;
  private readonly colorArr: Float32Array;
  private readonly alphaArr: Float32Array;
  private readonly dummy = new THREE.Object3D();
  private readonly colorAttr: THREE.InstancedBufferAttribute;
  private readonly alphaAttr: THREE.InstancedBufferAttribute;

  constructor(capacity: number, mode: "lit" | "add" | "alpha" = "alpha") {
    this.capacity = capacity;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    this.colorArr = new Float32Array(capacity * 3);
    this.alphaArr = new Float32Array(capacity);
    this.colorAttr = new THREE.InstancedBufferAttribute(this.colorArr, 3);
    this.alphaAttr = new THREE.InstancedBufferAttribute(this.alphaArr, 1);
    this.colorAttr.setUsage(THREE.DynamicDrawUsage);
    this.alphaAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aColor", this.colorAttr);
    geo.setAttribute("aAlpha", this.alphaAttr);

    let mat: THREE.ShaderMaterial;
    if (mode === "lit") {
      // Unlit voxel particles tinted per instance (used for sparks/ice with brightness baked in)
      mat = new THREE.ShaderMaterial({
        transparent: false,
        depthWrite: true,
        vertexShader: `
          attribute vec3 aColor;
          attribute float aAlpha;
          varying vec3 vColor;
          void main() {
            vColor = aColor;
            vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          void main() { gl_FragColor = vec4(vColor, 1.0); }
        `,
      });
    } else {
      mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: mode === "add" ? THREE.AdditiveBlending : THREE.NormalBlending,
        vertexShader: `
          attribute vec3 aColor;
          attribute float aAlpha;
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vColor = aColor;
            vAlpha = aAlpha;
            vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            if (vAlpha <= 0.001) discard;
            gl_FragColor = vec4(vColor, vAlpha);
          }
        `,
      });
    }
    this.mesh = new THREE.InstancedMesh(geo, mat, capacity);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    for (let i = 0; i < capacity; i++) {
      this.dummy.position.set(0, -9999, 0);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
      this.alphaArr[i] = 0;
    }
  }

  begin(): void {
    this._cursor = 0;
  }
  private _cursor = 0;

  push(
    x: number, y: number, z: number,
    sx: number, sy: number, sz: number,
    r: number, g: number, b: number,
    alpha = 1,
    rx = 0, ry = 0, rz = 0,
  ): void {
    const i = this._cursor++;
    if (i >= this.capacity) return;
    this.dummy.position.set(x, y, z);
    this.dummy.scale.set(sx, sy, sz);
    this.dummy.rotation.set(rx, ry, rz);
    this.dummy.updateMatrix();
    this.mesh.setMatrixAt(i, this.dummy.matrix);
    this.colorArr[i * 3] = r;
    this.colorArr[i * 3 + 1] = g;
    this.colorArr[i * 3 + 2] = b;
    this.alphaArr[i] = alpha;
  }

  end(): void {
    const prev = this.mesh.count;
    this.mesh.count = Math.min(this._cursor, this.capacity);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.colorAttr.needsUpdate = true;
    this.alphaAttr.needsUpdate = true;
    if (prev !== this.mesh.count) this.mesh.computeBoundingSphere?.();
  }
}
