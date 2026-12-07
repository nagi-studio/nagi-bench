/**
 * Story-state assertions: at key beats, the scene must hold the intended
 * visual state (fired holes, cracked visor, gas bursts, prop swaps...).
 * Run: bun scripts/check-beats.ts
 */
class FakeGradient { addColorStop(): void { /* stub */ } }
class FakeCtx2D {
  fillStyle: unknown = "#000";
  imageSmoothingEnabled = false;
  fillRect(): void { /* stub */ }
  clearRect(): void { /* stub */ }
  getImageData(_x: number, _y: number, w: number, h: number) {
    const data = new Uint8ClampedArray(w * h * 4);
    for (let i = 3; i < data.length; i += 4) data[i] = 255;
    return { data, width: w, height: h };
  }
  putImageData(): void { /* stub */ }
  createRadialGradient(): FakeGradient { return new FakeGradient(); }
}
class FakeCanvas {
  width = 0; height = 0;
  getContext(): FakeCtx2D { return new FakeCtx2D(); }
}
(globalThis as Record<string, unknown>).document = {
  createElement: (tag: string) => (tag === "canvas" ? new FakeCanvas() : { style: {} }),
};

const THREE = await import("three");
const { CinematicPlayer, segmentProgress, smoothstep } = await import("@agentbench/cinematic-player");
const { buildContext } = await import("../src/context");
const { shots } = await import("../src/shots");
const { voiceCues, soundCues, DURATION } = await import("../src/cues");

const overlayEl = () => ({ style: { opacity: "0" } }) as unknown as HTMLElement;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 6000);
const overlay = { fade: overlayEl(), title: overlayEl(), end: overlayEl(), scope: overlayEl() };
const ctx = buildContext(scene, camera, overlay);
const player = new CinematicPlayer({ duration: DURATION, context: ctx, shots, cues: [...voiceCues, ...soundCues] });

// same absolute-time overlay formula as main.ts
player.addTypedEventListener("frame", (event) => {
  const t = event.detail.time;
  overlay.fade.style.opacity = String(Math.max(1 - smoothstep(segmentProgress(t, 0, 1.6)), smoothstep(segmentProgress(t, 342, 346.5))));
  overlay.title.style.opacity = String(smoothstep(segmentProgress(t, 1.5, 2.2)) * (1 - smoothstep(segmentProgress(t, 4.2, 5.0))));
  overlay.end.style.opacity = String(smoothstep(segmentProgress(t, 344, 345.5)));
});

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(`BEAT FAIL: ${msg}`);
  console.log(`ok · ${msg}`);
}

player.seek(3);
assert(overlay.title.style.opacity !== "0" && Number(overlay.title.style.opacity) > 0.2, "title card visible during opening");

player.seek(50);
const ironsVisible = ctx.env.parlour.group.children.filter((c) => c.visible && c.position.y > 1.05 && c.position.y < 1.2).length;
assert(ironsVisible >= 3, "three iron meteorites on the bench during the deal");

player.seek(85);
const cylCount = ctx.env.shop.trayCylinders.filter((c) => c.visible).length;
assert(cylCount >= 28, `lathe tray accumulating cylinders (${cylCount}/36)`);

player.seek(116);
const assembled = ctx.env.basement.bullets.filter((b) => b.visible).length;
assert(assembled >= 30, `meteorite rounds assembled (${assembled}/36)`);

player.seek(123);
assert(ctx.env.basement.holes.filter((h) => h.visible).length >= 4, "test-fire holes in the cloth bundle");
assert(ctx.props.pistolCiv.visible, "test pistol in hand");

player.seek(129.5);
assert(ctx.env.basement.bundle.children[1]!.visible === false, "cloth unwrapped to reveal the beef");
assert(ctx.props.fragments.visible, "shattered meteorite fragments in palm");

player.seek(170);
const exited = ctx.env.space.attendees.filter((a) => a.fig.root.visible).length;
assert(exited >= 3 && exited < 24, `photo attendees filing out (${exited})`);

player.seek(192);
const allOut = ctx.env.space.attendees.filter((a) => a.fig.root.visible).length;
assert(allOut === 24, `all 24 attendees on their marks (${allOut})`);

player.seek(216);
assert(ctx.props.pistolScoped.visible && !ctx.props.pistolSuit.visible, "scoped pistol assembled");
assert(ctx.props.scopeFree.visible === false && ctx.props.scopeHand.visible === false, "scope no longer floating");

player.seek(232.04);
assert(ctx.props.flash.visible || ctx.props.flashLight.intensity > 0, "muzzle flash on the first round");
assert(Number(overlay.scope.style.opacity) === 1, "scope overlay in the firing string");

player.seek(255);
assert(ctx.zhangSuit.root.visible, "side view: empty-gun hold shows the shooter");

player.seek(284);
const burstOpacity = ctx.env.space.bursts.map((b) => (b.points.material as { opacity: number }).opacity);
assert(burstOpacity.some((o) => o > 0.1), "white gas jets blooming on the targets");

player.seek(290);
const cracked = ctx.env.space.attendees[2]!.fig;
assert((cracked.clothing.head.material as { map: unknown }).map !== null, "cracked visor sheet applied");

player.seek(310);
const trailsOn = ctx.env.space.trails.some((tr) => (tr.material as { opacity: number }).opacity > 0);
assert(trailsOn, "thruster trails in the retreat");

player.seek(330);
assert(ctx.props.nozzle.visible, "his own thruster burning on the way back");

player.seek(346);
assert(Number(overlay.fade.style.opacity) > 0.5, "fade to black at the end");
assert(Number(overlay.end.style.opacity) > 0.5, "end card up");

console.log("ALL BEATS OK");
