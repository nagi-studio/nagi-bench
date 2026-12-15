import type { Shot } from "@agentbench/cinematic-player";
import type { FilmContext } from "./context";
import { createTitleWorld } from "./worlds/title";
import { createHutongWorld } from "./worlds/hutong";
import { createCollectorWorld } from "./worlds/collector";
import { createStrategyWorld } from "./worlds/strategy";
import { createWorkshopWorld } from "./worlds/workshop";
import { createBasementWorld } from "./worlds/basement";
import {
  createAftermathShot,
  createFloatShot,
  createOrbitShot,
  createShootShots,
  createSunsetShot,
} from "./worlds/space";

export const DURATION = 318;

export function buildShots(ctx: FilmContext): Shot<FilmContext>[] {
  return [
    ...createTitleWorld(ctx),
    ...createHutongWorld(ctx),
    ...createCollectorWorld(ctx),
    ...createStrategyWorld(ctx),
    ...createWorkshopWorld(ctx),
    ...createBasementWorld(ctx),
    ...createOrbitShot(ctx),
    ...createFloatShot(ctx),
    ...createSunsetShot(ctx),
    ...createShootShots(ctx),
    ...createAftermathShot(ctx),
  ];
}
