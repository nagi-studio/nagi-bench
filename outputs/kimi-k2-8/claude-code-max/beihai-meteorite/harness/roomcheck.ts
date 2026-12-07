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

// usage: bun harness/roomcheck.ts <t> <target:zhang|collector> <angle-deg> <dist>
const t = parseFloat(process.argv[2] ?? "48");
const who = process.argv[3] ?? "zhang";
const ang = (parseFloat(process.argv[4] ?? "0") * Math.PI) / 180;
const dist = parseFloat(process.argv[5] ?? "2.4");
player.seek(t);
const fig = who === "zhang" ? context.zhang : context.collector;
const head = fig.root.position.clone().add(new THREE.Vector3(0, 1.3, 0));
const yaw = fig.root.rotation.y + Math.PI + ang; // in front of the figure by default
context.camera.position.set(head.x + Math.sin(yaw) * dist, head.y + 0.35, head.z + Math.cos(yaw) * dist);
context.camera.lookAt(head);
context.camera.fov = 34;
context.camera.updateProjectionMatrix();
context.scene.updateMatrixWorld(true);
mkdirSync("harness/out", { recursive: true });
const rgb = renderFrame(context.scene, context.camera, 480, 270);
const name = `harness/out/room-${who}-${t}.png`;
writePng(name, 480, 270, rgb);
console.log("wrote " + name);
