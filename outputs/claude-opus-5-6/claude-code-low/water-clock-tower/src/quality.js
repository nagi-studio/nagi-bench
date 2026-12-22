// 画质档：检测到软件渲染（无 GPU）时，改用轻量光照，保证影片仍能按时播放。
import * as THREE from 'three';

export const LITE = (() => {
  if (/[?&]hq/.test(location.search)) return false;
  if (/[?&]lite/.test(location.search)) return true;
  try {
    const gl = document.createElement('canvas').getContext('webgl2'), ext = gl.getExtension('WEBGL_debug_renderer_info');
    const name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch { return false; }
})();

// 统一的材质入口：完整档为 PBR，轻量档为 Lambert（忽略粗糙度 / 金属度等参数）
export function surface(o, physical = false) {
  if (!LITE) return physical ? new THREE.MeshPhysicalMaterial(o) : new THREE.MeshStandardMaterial(o);
  const { roughness, metalness, clearcoat, ...rest } = o;
  if (metalness > 0.4) rest.color = new THREE.Color(rest.color ?? 0xffffff).multiplyScalar(1.12);
  return new THREE.MeshLambertMaterial(rest);
}

// 轻量档：把所有网格统一到极少数着色器变体，软件渲染下首帧编译可省一多半时间
export function unify(scene) {
  if (!LITE) return;
  const white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  white.needsUpdate = true;
  scene.traverse((m) => {
    if (!m.isMesh || !m.material.isMeshLambertMaterial) return;
    const g = m.geometry, k = m.material, n = g.attributes.position.count;
    m.receiveShadow = true;
    if (!g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    k.vertexColors = true; k.map ||= white; if (k.emissiveMap) { k.emissiveMap = null; k.emissive.set(0); }
    if (k.transparent) k.side = THREE.DoubleSide;
    if (g.attributes.normal) k.flatShading = false;
  });
}
