import * as THREE from "three";
import type { Figure } from "@agentbench/voxel-kit";
import type { LightRig } from "./lighting";
import type { Cast } from "./characters";
import type { HutongSet } from "./sets/hutong";
import type { RoomSet } from "./sets/room";
import type { OfficeSet, CabinSet } from "./sets/officeCabin";
import type { WorkshopSet } from "./sets/workshop";
import type { BasementSet } from "./sets/basement";
import type { SpaceSet } from "./sets/space";

export type LocationName = "prologue" | "hutong" | "room" | "office" | "cabin" | "workshop" | "basement" | "space";

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  lights: LightRig;
  cast: Cast;
  sets: {
    hutong: HutongSet;
    room: RoomSet;
    office: OfficeSet;
    cabin: CabinSet;
    workshop: WorkshopSet;
    basement: BasementSet;
    space: SpaceSet;
  };
  locationGroups: Record<LocationName, THREE.Group>;
  prologueMeteor: THREE.Mesh;
  pourStream: THREE.InstancedMesh;
  envTexture: THREE.Texture | null;
}

export function activateLocation(
  ctx: FilmContext,
  loc: LocationName,
  opts: { bg: number; fog?: [number, number, number]; exposure?: number; envIntensity?: number } = { bg: 0x020306 },
): void {
  for (const [name, g] of Object.entries(ctx.locationGroups)) {
    g.visible = name === loc;
  }
  ctx.prologueMeteor.visible = loc === "prologue";
  if (loc !== "room") ctx.pourStream.visible = false;

  ctx.scene.background = new THREE.Color(opts.bg);
  ctx.scene.fog = opts.fog ? new THREE.Fog(opts.fog[0], opts.fog[1], opts.fog[2]) : null;
  ctx.scene.environment = ctx.envTexture;
  ctx.scene.environmentIntensity = opts.envIntensity ?? 0.28;
  ctx.renderer.toneMappingExposure = opts.exposure ?? 1.1;
}

export function showOnlyFigures(ctx: FilmContext, figures: Figure[]): void {
  for (const f of ctx.cast.allFigures) f.root.visible = false;
  for (const f of figures) f.root.visible = true;
}
