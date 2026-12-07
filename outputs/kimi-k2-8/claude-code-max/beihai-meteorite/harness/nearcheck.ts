import * as THREE from "three";
import { installDom } from "./dom";

installDom();
const { createFilm } = await import("../src/film");
const { CinematicPlayer } = await import("@agentbench/cinematic-player");
const { DURATION, voiceCues, soundCues } = await import("../src/cues");

const overlays = {
  fade: { style: { opacity: "0" } },
  title: { style: { opacity: "0" } },
  endcard: { style: { opacity: "0" } },
  scope: { style: { opacity: "0" } },
};
const { context, shots } = createFilm(overlays as never);
const player = new CinematicPlayer({
  duration: DURATION, context, shots,
  cues: [...voiceCues, ...soundCues],
  requestFrame: () => 0, cancelFrame: () => {},
});

const t = Number(process.argv[2] ?? "245");
player.seek(t);
context.scene.updateMatrixWorld(true);
const center = context.zhang.root.position;
const v = new THREE.Vector3();
const rows: string[] = [];
context.scene.traverse((o) => {
  const m = o as THREE.Mesh;
  if (!m.isMesh && !(o as unknown as { isPoints?: boolean }).isPoints && !(o as unknown as { isSprite?: boolean }).isSprite) return;
  let vis = true;
  let cur: THREE.Object3D | null = o;
  while (cur) { if (!cur.visible) { vis = false; break; } cur = cur.parent; }
  if (!vis) return;
  v.setFromMatrixPosition(o.matrixWorld);
  const d = v.distanceTo(center);
  if (d > 3) return;
  const path: string[] = [];
  let p: THREE.Object3D | null = o;
  while (p && path.length < 5) { path.unshift(p.name || p.type); p = p.parent; }
  const geo = (m.geometry as THREE.BufferGeometry | undefined);
  const size = geo?.boundingSphere?.radius ?? 0;
  rows.push(`${d.toFixed(2)}m  ${path.join("/")}  world=(${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)}) r=${size.toFixed?.(2) ?? size}`);
});
rows.sort();
console.log(`objects within 3m of zhang at t=${t}:`);
for (const r of rows) console.log("  " + r);
