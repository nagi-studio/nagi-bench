import * as THREE from "three";
import type { Shot } from "@agentbench/cinematic-player";
import type { FilmContext } from "../context";
import {
  addGlow,
  addSun,
  canvasTexture,
  clamp01,
  easeInOut,
  gradientTexture,
  makeStreak,
  meteoriteMesh,
  radialTexture,
  rng,
  smooth,
  starsMesh,
} from "../art";
import { addAmbient, addDirectional, enterStage, leaveStage, setCamera } from "./util";

function streakRun(mesh: THREE.Mesh, u: number, start: [number, number], dir: [number, number], length: number, angle: number): void {
  if (u <= 0 || u >= 1) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  const travel = easeInOut(u);
  mesh.position.set(
    start[0] + dir[0] * length * (travel - 0.5),
    start[1] + dir[1] * length * (travel - 0.5),
    -8,
  );
  mesh.rotation.z = angle;
  const mat = mesh.material as THREE.MeshBasicMaterial;
  mat.opacity = Math.pow(Math.sin(Math.PI * clamp01(u)), 1.25) * 0.95;
  const s = 0.65 + Math.sin(Math.PI * u) * 0.55;
  mesh.scale.set(s, 0.8 + Math.sin(Math.PI * u) * 0.9, 1);
}

export function createTitleWorld(ctx: FilmContext): Shot<FilmContext>[] {
  const group = new THREE.Group();
  group.name = "world:title";
  group.visible = false;
  ctx.scene.add(group);

  const bgTex = gradientTexture([
    [0, "#010207"],
    [0.45, "#040915"],
    [0.76, "#0a1828"],
    [1, "#152c3c"],
  ]);
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 56),
    new THREE.MeshBasicMaterial({ map: bgTex, depthWrite: false, toneMapped: false }),
  );
  backdrop.position.set(0, 0, -46);
  backdrop.renderOrder = -10;
  group.add(backdrop);

  // deep nebula washes
  addGlow(group, -19, 6, -38, 0x1d3f88, 46, 0.28, { depthTest: false, order: -9, sx: 1.5, sy: 0.9 });
  addGlow(group, 17, 11, -39, 0x4a2c77, 40, 0.22, { depthTest: false, order: -9, sx: 1.4, sy: 0.75 });
  addGlow(group, -26, -10, -37, 0x174b66, 34, 0.2, { depthTest: false, order: -9, sx: 1.5, sy: 0.7 });
  addGlow(group, 6, -13, -36, 0x7a4f35, 26, 0.16, { depthTest: false, order: -9, sx: 1.8, sy: 0.6 });

  group.add(starsMesh(7, 1900));

  // a brother sun far below the horizon
  const sun = addSun(group, [-17, -7.5, -33], 5.8);
  sun.scale.setScalar(1.35);

  addAmbient(group, 0x27334a, 0.9);
  addDirectional(group, 0xffc17a, 3.1, [-8, -4, 9], [2.8, -1.4, 0]);
  addDirectional(group, 0x5b86d9, 1.6, [8, 5, 4], [2.8, -1.4, 0]);

  // hero meteorite slowly turning in the dark
  const hero = new THREE.Group();
  hero.position.set(3.55, -1.5, -0.2);
  hero.rotation.set(0.25, 0.5, -0.2);
  group.add(hero);
  const heroMesh = meteoriteMesh(0, 3.0, { rough: 0.58, metal: 0.42 });
  heroMesh.castShadow = false;
  hero.add(heroMesh);
  addGlow(group, 3.55, -1.5, -1.1, 0x3d6ca8, 7.5, 0.25, { depthTest: true, order: -1 });

  // small companions
  const small1 = meteoriteMesh(3, 0.72, { rough: 0.7, metal: 0.2 });
  small1.position.set(-3.9, 1.55, -3);
  group.add(small1);
  const small2 = meteoriteMesh(5, 0.42, { rough: 0.75, metal: 0.15 });
  small2.position.set(-1.9, -2.1, -2);
  group.add(small2);

  // faint dust drifting through the frame
  const dustGeo = new THREE.BufferGeometry();
  const r = rng(19);
  const dustPositions = new Float32Array(90 * 3);
  for (let i = 0; i < 90; i++) {
    dustPositions[i * 3] = (r() - 0.5) * 18;
    dustPositions[i * 3 + 1] = (r() - 0.5) * 10;
    dustPositions[i * 3 + 2] = -6 + r() * 5;
  }
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      color: 0xcdbda2,
      size: 0.035,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
      map: radialTexture("rgba(255,255,255,0.85)", "rgba(255,255,255,0.05)", 64),
    }),
  );
  group.add(dust);

  // shooting stars (pure light, not voxels)
  const s1 = makeStreak(0xfff0cf);
  const s2 = makeStreak(0xdfeaff);
  const s3 = makeStreak(0xffe0bd);
  group.add(s1, s2, s3);

  // faint background grain card for the title
  const hazeTex = canvasTexture(256, 256, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(7,12,20,0.0)");
    g.addColorStop(0.7, "rgba(3,6,12,0.2)");
    g.addColorStop(1, "rgba(0,0,0,0.55)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  void hazeTex;

  return [
    {
      id: "title",
      start: 0,
      end: 13,
      enter: () => {
        enterStage(ctx, group, 0x010207);
        setCamera(ctx, [0, 0.15, 10.8], [0, 0, 0], 35);
      },
      update: ({ localTime, time }) => {
        setCamera(ctx, [Math.sin(time * 0.14) * 0.32, 0.15 + Math.cos(time * 0.11) * 0.1, 10.8 - localTime * 0.1], [0.2, -0.05, 0], 35);
        hero.rotation.y = 0.5 + localTime * 0.11;
        hero.rotation.x = 0.25 + Math.sin(localTime * 0.23) * 0.12;
        hero.rotation.z = -0.2 + Math.cos(localTime * 0.17) * 0.08;
        small1.rotation.y = localTime * 0.3;
        small1.rotation.x = localTime * 0.17;
        small1.position.y = 1.55 + Math.sin(localTime * 0.4) * 0.14;
        small2.rotation.y = -localTime * 0.4;
        small2.position.x = -1.9 + Math.sin(localTime * 0.25) * 0.2;
        dust.rotation.z = localTime * 0.008;
        dust.position.y = Math.sin(localTime * 0.15) * 0.15;

        const u1 = (localTime - 2.0) / 1.35;
        streakRun(s1, u1, [1.5, 5.0], [-0.86, -0.5], 17, 2.1);
        const u2 = (localTime - 7.7) / 1.05;
        streakRun(s2, u2, [-2.0, 6.0], [-0.8, -0.6], 15, 2.2);
        const u3 = (localTime - 10.6) / 1.1;
        streakRun(s3, u3, [5.0, 3.8], [-0.9, -0.42], 14, 2.0);

        // tiny camera breathing
        const breathe = 0.75 + 0.25 * smooth(clamp01(localTime / 4));
        hero.position.y = -1.5 + Math.sin(localTime * 0.32) * 0.07;
        (hero.children[0] as THREE.Mesh).material;
        void breathe;
      },
      leave: () => leaveStage(group),
    },
  ];
}
