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

// bun harness/camcheck.ts <t> <cx> <cy> <cz> <lx> <ly> <lz> [fov] [name] [rel]
const [t, cx, cy, cz, lx, ly, lz] = process.argv.slice(2, 9).map(Number);
const fov = Number(process.argv[9] ?? "40");
const name = process.argv[10] ?? "cam";
const rel = process.argv[11] === "rel";
player.seek(t!);
context.scene.updateMatrixWorld(true);
const base = rel ? context.zhang.root.position : { x: 0, y: 0, z: 0 };
context.camera.position.set(base.x + cx!, base.y + cy!, base.z + cz!);
context.camera.lookAt(base.x + lx!, base.y + ly!, base.z + lz!);
context.camera.fov = fov;
context.camera.near = 0.05;
context.camera.far = 120000;
context.camera.updateProjectionMatrix();
context.scene.updateMatrixWorld(true);
mkdirSync("harness/out", { recursive: true });
const rgb = renderFrame(context.scene, context.camera, 480, 270);
writePng(`harness/out/${name}.png`, 480, 270, rgb);
console.log(`wrote harness/out/${name}.png`);
