import * as THREE from "three";

/** A gradient sky box: horizon colour below, zenith colour above. */
export class Sky {
  readonly mesh: THREE.Mesh;
  private readonly uniforms = {
    uTop: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uGain: { value: 1 },
  };

  constructor(size = 320) {
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: /* glsl */ `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop;
        uniform vec3 uHorizon;
        uniform float uGain;
        varying vec3 vDir;
        void main() {
          float h = clamp(normalize(vDir).y * 1.5 + 0.06, 0.0, 1.0);
          gl_FragColor = vec4(mix(uHorizon, uTop, pow(h, 0.55)) * uGain, 1.0);
        }
      `,
    });
    this.mesh = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), material);
    this.mesh.renderOrder = -10;
    this.mesh.frustumCulled = false;
  }

  set(top: number, horizon: number, gain = 1): void {
    this.uniforms.uTop.value.setHex(top);
    this.uniforms.uHorizon.value.setHex(horizon);
    this.uniforms.uGain.value = gain;
  }
}
