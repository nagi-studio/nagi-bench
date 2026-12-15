import * as THREE from "three";
import type { FilmOverlay } from "./overlay";
import type { HutongSet } from "./sets/hutong";
import type { CollectorSet } from "./sets/collector";
import type { BriefingSet } from "./sets/briefing";
import type { HallSet } from "./sets/hall";
import type { WorkshopSet } from "./sets/workshop";
import type { BasementSet } from "./sets/basement";
import type { OrbitSet } from "./sets/orbit";

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  overlay: FilmOverlay;
  hutong: HutongSet;
  collector: CollectorSet;
  briefing: BriefingSet;
  hall: HallSet;
  workshop: WorkshopSet;
  basement: BasementSet;
  orbit: OrbitSet;
  activeSet: string;
}
