import * as THREE from "three";
import type { FilmContext } from "../context";

export function enterStage(ctx: FilmContext, group: THREE.Group, bg: number, fog?: THREE.Fog | null): void {
  group.visible = true;
  ctx.scene.background = new THREE.Color(bg);
  ctx.scene.fog = fog ?? null;
}

export function leaveStage(group: THREE.Group): void {
  group.visible = false;
}

export function setCamera(
  ctx: FilmContext,
  position: [number, number, number],
  target: [number, number, number],
  fov = 38,
  roll = 0,
): void {
  const cam = ctx.camera;
  cam.fov = fov;
  cam.position.set(position[0], position[1], position[2]);
  cam.up.set(0, 1, 0);
  cam.lookAt(target[0], target[1], target[2]);
  if (roll !== 0) cam.rotateZ(roll);
  cam.updateProjectionMatrix();
}

export function addAmbient(group: THREE.Object3D, color: number, intensity: number): THREE.AmbientLight {
  const l = new THREE.AmbientLight(color, intensity);
  group.add(l);
  return l;
}

export function addDirectional(
  group: THREE.Object3D,
  color: number,
  intensity: number,
  position: [number, number, number],
  target: [number, number, number] = [0, 0, 0],
  shadow?: { mapSize?: number; near?: number; far?: number; left?: number; right?: number; top?: number; bottom?: number },
): THREE.DirectionalLight {
  const l = new THREE.DirectionalLight(color, intensity);
  l.position.set(position[0], position[1], position[2]);
  l.target.position.set(target[0], target[1], target[2]);
  group.add(l);
  group.add(l.target);
  if (shadow) {
    l.castShadow = true;
    l.shadow.mapSize.set(shadow.mapSize ?? 1024, shadow.mapSize ?? 1024);
    l.shadow.camera.near = shadow.near ?? 0.5;
    l.shadow.camera.far = shadow.far ?? 30;
    l.shadow.camera.left = shadow.left ?? -8;
    l.shadow.camera.right = shadow.right ?? 8;
    l.shadow.camera.top = shadow.top ?? 8;
    l.shadow.camera.bottom = shadow.bottom ?? -8;
    l.shadow.bias = -0.0012;
    l.shadow.normalBias = 0.02;
  }
  return l;
}

export function addPoint(
  group: THREE.Object3D,
  color: number,
  intensity: number,
  position: [number, number, number],
  distance = 14,
  decay = 2,
): THREE.PointLight {
  const l = new THREE.PointLight(color, intensity, distance, decay);
  l.position.set(position[0], position[1], position[2]);
  group.add(l);
  return l;
}

export function addSpot(
  group: THREE.Object3D,
  color: number,
  intensity: number,
  position: [number, number, number],
  target: [number, number, number],
  angle = 0.6,
  penumbra = 0.6,
  distance = 16,
  shadow = false,
): THREE.SpotLight {
  const l = new THREE.SpotLight(color, intensity, distance, angle, penumbra, 2);
  l.position.set(position[0], position[1], position[2]);
  l.target.position.set(target[0], target[1], target[2]);
  group.add(l);
  group.add(l.target);
  if (shadow) {
    l.castShadow = true;
    l.shadow.mapSize.set(1024, 1024);
    l.shadow.bias = -0.002;
    l.shadow.normalBias = 0.02;
    l.shadow.camera.near = 0.5;
    l.shadow.camera.far = distance;
  }
  return l;
}

export function bezier3(a: [number, number, number], b: [number, number, number], c: [number, number, number], t: number): [number, number, number] {
  const u = 1 - t;
  const k0 = u * u;
  const k1 = 2 * u * t;
  const k2 = t * t;
  return [a[0] * k0 + b[0] * k1 + c[0] * k2, a[1] * k0 + b[1] * k1 + c[1] * k2, a[2] * k0 + b[2] * k1 + c[2] * k2];
}
