import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/** Merge direct rigid meshes that share a material, preserving child groups and colliders. */
export function mergeRigidMeshes(group: THREE.Group) {
  const buckets = new Map<string, THREE.Mesh[]>();
  for (const child of [...group.children]) {
    if (!(child instanceof THREE.Mesh) || child.userData.dynamic || Array.isArray(child.material)) continue;
    const key = `${child.material.uuid}:${child.castShadow}:${child.receiveShadow}`;
    const bucket = buckets.get(key) ?? []; bucket.push(child); buckets.set(key, bucket);
  }
  for (const meshes of buckets.values()) {
    if (meshes.length < 2) continue;
    const geometries = meshes.map((item) => {
      item.updateMatrix();
      return item.geometry.clone().applyMatrix4(item.matrix);
    });
    const merged = mergeGeometries(geometries, false);
    for (const geometry of geometries) geometry.dispose();
    if (!merged) continue;
    const combined = new THREE.Mesh(merged, meshes[0].material);
    combined.castShadow = meshes[0].castShadow; combined.receiveShadow = meshes[0].receiveShadow;
    for (const item of meshes) { group.remove(item); item.geometry.dispose(); }
    group.add(combined);
  }
}
