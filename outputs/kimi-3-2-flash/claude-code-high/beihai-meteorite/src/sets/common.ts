import * as THREE from "three";

export function box(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  color: number | THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  opts: { roughness?: number; metalness?: number; emissive?: number; emissiveIntensity?: number; shadow?: boolean } = {},
): THREE.Mesh {
  const mat = typeof color === "number"
    ? new THREE.MeshStandardMaterial({
      color,
      roughness: opts.roughness ?? 0.85,
      metalness: opts.metalness ?? 0.05,
      emissive: opts.emissive ?? 0x000000,
      emissiveIntensity: opts.emissiveIntensity ?? 0,
    })
    : color;
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = opts.shadow ?? true;
  m.receiveShadow = opts.shadow ?? true;
  parent.add(m);
  return m;
}

export function setGroupVisible(g: THREE.Object3D, v: boolean): void {
  g.visible = v;
}
