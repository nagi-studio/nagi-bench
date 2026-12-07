import * as THREE from "three";
import { installDom } from "./dom";
import { writePng } from "./png";
import { renderFrame } from "./softrender";
import { mkdirSync } from "node:fs";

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

const t = parseFloat(process.argv[2] ?? "170");
const dist = parseFloat(process.argv[3] ?? "2.2");
player.seek(t);
// Camera straight in front of Zhang's face (he faces -X).
const head = context.zhang.root.position.clone().add(new THREE.Vector3(0, 1.55, 0));
context.camera.position.copy(head).add(new THREE.Vector3(-dist, 0.1, 0.4));
context.camera.lookAt(head);
context.camera.fov = 30;
context.camera.updateProjectionMatrix();
context.scene.updateMatrixWorld(true);
mkdirSync("harness/out", { recursive: true });
const rgb = renderFrame(context.scene, context.camera, 480, 270);
writePng("harness/out/face.png", 480, 270, rgb);
console.log("wrote harness/out/face.png at t=" + t);
