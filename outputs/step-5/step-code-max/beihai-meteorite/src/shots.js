import * as THREE from 'three';
import { clamp, lerp, smooth, ease, moveCamera, lookAt, hash, TAU } from './world.js';
import { pose, idle, float, aim, lerpPose } from './figures.js';
import { buildCollectionRoom, buildWorkshop, buildBasement, buildSuitRoom, buildMemory } from './interiors.js';
import { buildOpening, buildAscent, buildOrbitWait, buildPhoto, buildWeaponShot, buildBulletFlight, buildImpact, buildReturn, buildCoda } from './orbital.js';


function shot(id, start, end, world, update, enter) {
  world.group.visible = false;
  return {
    id, start, end,
    enter: ({ context }) => {
      context.groups.forEach((g) => { g.visible = false; });
      world.group.visible = true;
      enter?.(world);
    },
    update: (frame) => update(frame, world),
    leave: () => { world.group.visible = false; }
  };
}

function breathPose(figure, time, amount = 1) {
  const p = idle(time);
  p.lift = Math.sin(time * 1.6) * 0.07 * amount;
  pose(figure, p);
}

function collectorGesture(figure, time, open = 0.7) {
  const p = idle(time);
  p.armR = [-0.65 - Math.sin(time * 0.8) * 0.15, 0.15, 0.38];
  p.armL = [-0.35, -0.1, -0.28];
  p.neck = [0.04, Math.sin(time * 0.35) * 0.14, 0.02];
  if (open > 0.8) { p.armR[0] -= 0.35; p.armL[0] -= 0.25; }
  pose(figure, p);
}

export function buildFilm(context) {
  const opening = buildOpening();
  const room = buildCollectionRoom();
  const workshop = buildWorkshop();
  const basement = buildBasement();
  const suitRoom = buildSuitRoom();
  const ascent = buildAscent();
  const wait = buildOrbitWait();
  const photo = buildPhoto();
  const memory = buildMemory();
  const weapon = buildWeaponShot();
  const flight = buildBulletFlight();
  const impact = buildImpact();
  const returning = buildReturn();
  const coda = buildCoda();
  const groups = [opening.group, room.group, workshop.group, basement.group, suitRoom.group, ascent.group, wait.group, photo.group, memory.group, weapon.group, flight.group, impact.group, returning.group, coda.group];
  context.groups = groups;
  groups.forEach((g) => context.scene.add(g));

  const shots = [
    shot('01-stone', 0, 14, opening, ({ localTime: t, progress: p }) => {
      opening.meteorite.rotation.set(t * 0.045, t * 0.11, -0.18 + t * 0.02);
      opening.meteorite.position.y = Math.sin(t * 0.4) * 0.05;
      opening.fragments.forEach((f, i) => {
        f.mesh.position.set(f.base.x + Math.cos(t * 0.08 + f.a) * 0.08, f.base.y + Math.sin(t * 0.13 + i) * 0.09, f.base.z);
        f.mesh.rotation.x += 0;
        f.mesh.rotation.y = t * (0.03 + hash(i, 2) * 0.06);
      });
      moveCamera(context.camera, [0.2, 0.15, 7.4], [0.8, 0.35, 4.9], [0, 0, 0], [0, 0.05, 0], p, 36);
    }),

    shot('02-room', 14, 30, room, ({ localTime: t, progress: p }) => {
      breathPose(room.zhang, t);
      collectorGesture(room.collector, t, 0.5);
      room.collector.root.rotation.y = 0.18 + Math.sin(t * 0.18) * 0.04;
      moveCamera(context.camera, [6.3, 3.0, 6.6], [4.0, 2.5, 4.6], [-0.2, 1.5, -1.6], [0, 1.5, -0.9], p, 43);
    }),

    shot('03-conversation', 30, 47, room, ({ localTime: t, progress: p }) => {
      breathPose(room.zhang, t);
      collectorGesture(room.collector, t, t > 10 ? 1.1 : 0.7);
      room.zhang.joints.neck.rotation.y = Math.sin(t * 0.3) * 0.10;
      moveCamera(context.camera, [3.6, 2.35, 3.1], [2.2, 2.05, 2.3], [0, 1.55, -1.0], [-0.25, 1.55, -1.15], p, 39);
    }),

    shot('04-bargain', 47, 62, room, ({ localTime: t, progress: p }, w) => {
      breathPose(room.zhang, t);
      const gesture = idle(t);
      gesture.armR = [-1.0, 0.2, 0.45];
      gesture.armL = [-0.45, -0.15, -0.25];
      pose(room.collector, gesture);
      w.dealRocks.visible = true;
      w.dealRocks.children.forEach((r, i) => { r.position.y = 1.25 + Math.sin(t * 0.7 + i) * 0.006; });
      moveCamera(context.camera, [3.4, 2.8, 2.7], [1.3, 1.95, 1.45], [0, 1.22, 0.1], [0, 1.25, 0.05], p, 34);
    }),

    shot('05-workshop', 62, 76, workshop, ({ localTime: t, progress: p }) => {
      workshop.spindle.rotation.y = t * 19;
      workshop.bit.rotation.y = t * 31;
      workshop.stock.rotation.x = t * 0.7;
      workshop.machine.position.y = Math.sin(t * 28) * 0.004;
      workshop.tray.children.forEach((child, i) => { if (i > 0) child.visible = i - 1 < Math.floor(p * 36); });
      const work = idle(t);
      work.armR = [-1.25 + Math.sin(t * 2.4) * 0.05, 0.12, 0.18];
      work.armL = [-0.95, -0.15, -0.25];
      work.neck = [0.22, -0.18, 0];
      pose(workshop.zhang, work);
      moveCamera(context.camera, [4.9, 2.9, 4.5], [1.8, 1.95, 2.5], [-0.5, 1.3, -0.6], [-0.3, 1.25, -0.3], p, 39);
    }),

    shot('06-assembly', 76, 93, basement, ({ localTime: t, progress: p }) => {
      const work = idle(t);
      work.armR = [-1.18 + Math.sin(t * 2.2) * 0.08, 0.12, 0.22];
      work.armL = [-0.86, -0.2, -0.24];
      work.neck = [0.24, -0.14, 0];
      work.hips = [0.04, 0, 0];
      pose(basement.zhang, work);
      moveCamera(context.camera, [3.8, 2.7, 3.5], [1.45, 1.75, 1.7], [0, 1.12, 0], [-0.1, 1.15, 0.1], p, 36);
    }),

    shot('07-test', 93, 109, basement, ({ localTime: t }) => {
      const aimPose = aim(-0.04, -0.12);
      aimPose.legR = [-0.12, 0, 0]; aimPose.legL = [0.12, 0, 0];
      pose(basement.zhang, aimPose);
      const since = t - 5.2;
      basement.smoke.forEach((s, i) => {
        if (since < 0) { s.material.opacity = 0; return; }
        const age = since - i * 0.035;
        s.material.opacity = age > 0 ? Math.max(0, 0.24 * (1 - age / 4.8)) : 0;
        s.position.set((hash(i, 1) - 0.5) * age * 0.7, 1.25 + age * (0.2 + hash(i, 2) * 0.3), -1.3 + (hash(i, 3) - 0.5) * age * 0.5);
        s.scale.setScalar(0.3 + age * 0.32);
      });
      basement.beef.visible = t > 8.5;
      if (t > 8.5) basement.beef.position.z = -0.8;
      const target = t > 8.5 ? [0, 1.3, -0.7] : [0, 1.25, -1.45];
      moveCamera(context.camera, [3.8, 2.35, 2.9], [2.1, 1.8, 1.25], [0, 1.3, -1.3], target, clamp(t / 12), 38);
    }),

    shot('08-oath', 109, 122, suitRoom, ({ localTime: t, progress: p }) => {
      breathPose(suitRoom.zhang, t);
      suitRoom.zhang.joints.neck.rotation.y = -0.18 + Math.sin(t * 0.35) * 0.08;
      suitRoom.hatch.position.x = 2.5 + smooth(clamp((t - 8) / 4)) * 0.55;
      moveCamera(context.camera, [4.7, 2.7, 5.0], [2.3, 2.1, 2.9], [0.5, 1.5, -1.1], [0.8, 1.5, -1.6], p, 41);
    }),

    shot('09-ascent', 122, 140, ascent, ({ localTime: t, progress: p }) => {
      const fp = float(t * 0.6);
      fp.armR = [-0.45, 0.1, 0.25]; fp.armL = [-0.35, -0.1, -0.25];
      pose(ascent.zhang, fp);
      ascent.earth.position.y = -18 + p * 8;
      ascent.earth.rotation.y = t * 0.003;
      ascent.station.position.y = 5 - p * 4;
      ascent.station.rotation.z = t * 0.005;
      moveCamera(context.camera, [0.4, 0.8, 8], [0.8, 1.6, 11.5], [0, 1.1, 0], [-1, 0.5, -5], p, 46);
    }),

    shot('10-wait', 140, 158, wait, ({ localTime: t, progress: p }) => {
      pose(wait.zhang, float(t * 0.45));
      wait.zhang.root.rotation.z = Math.sin(t * 0.18) * 0.08;
      wait.sunGlow.scale.setScalar(12 + p * 2);
      wait.earth.rotation.y = t * 0.0015;
      moveCamera(context.camera, [0.2, 0.7, 7.2], [0.6, 0.4, 5.4], [0, 1.1, 0], [-0.2, 1.0, -0.3], p, 42);
    }),

    shot('11-photograph', 158, 176, photo, ({ localTime: t, progress: p }) => {
      photo.crew.forEach((c, i) => {
        const spread = 1 - smooth(clamp(t / 8));
        c.figure.root.position.set(c.base.x + (hash(i, 1) - 0.5) * spread * 8, c.base.y + (hash(i, 2) - 0.5) * spread * 5, c.base.z + (hash(i, 3) - 0.5) * spread * 6);
        const fp = float(t * 0.35 + i);
        fp.armR = t < 8 ? [-0.8, 0, 0.3] : [-0.12, 0, 0.08];
        fp.armL = t < 8 ? [-0.8, 0, -0.3] : [-0.12, 0, -0.08];
        pose(c.figure, fp);
        const jet = photo.jets[i];
        jet.position.copy(c.figure.root.position).add(new THREE.Vector3(0, -0.7, 0.7));
        jet.material.opacity = t < 9 ? 0.16 + Math.sin(t * 9 + i) * 0.08 : Math.max(0, 0.22 * (1 - (t - 9) / 5));
      });
      pose(photo.zhang, float(t * 0.35));
      moveCamera(context.camera, [0, -1.4, 20], [0.4, 0.2, 15.5], [0, 0.7, -3], [0, 0.8, -3.8], p, 44);
    }),

    shot('12-father', 176, 193, memory, ({ localTime: t, progress: p }) => {
      breathPose(memory.father, t);
      const g = idle(t);
      g.armR = [-0.55, 0.1, 0.25]; g.neck = [0.03, 0.12, 0];
      pose(memory.father, g);
      const sp = float(t * 0.35);
      sp.neck = [0.12, -0.15, 0];
      pose(memory.zhang, sp);
      moveCamera(context.camera, [0.3, 1.9, 6.3], [-0.6, 1.8, 4.3], [0, 1.4, -1], [-0.6, 1.45, -1.4], p, 40);
    }),

    shot('13-weapon', 193, 208, weapon, ({ localTime: t, progress: p }) => {
      weapon.pistol.visible = t > 1.1;
      weapon.scope.visible = t > 4.6;
      let prep = float(t * 0.25);
      if (t < 4.6) {
        prep.armR = [-1.15, 0.2, 0.2]; prep.armL = [-0.9, -0.15, -0.2]; prep.neck = [0.22, -0.1, 0];
      } else {
        prep = aim(-0.02, 0);
        prep.legR = [-0.35, 0, 0.1]; prep.legL = [-0.15, 0, -0.1];
      }
      pose(weapon.zhang, prep);
      moveCamera(context.camera, [3.0, 2.2, 4.6], [1.35, 1.75, 2.45], [0, 1.35, 0], [0, 1.4, -0.3], p, 37);
    }),

    shot('14-fire', 208, 221, weapon, ({ localTime: t }) => {
      weapon.pistol.visible = true; weapon.scope.visible = true;
      const burst = t < 3 ? 0 : t < 6 ? 1 : 2;
      const bt = t - burst * 3;
      const recoil = bt < 0.9 ? Math.sin(clamp(bt / 0.9) * Math.PI) * 0.09 : 0;
      const fp = aim(0.02 + recoil, 0);
      fp.legR = [-0.38, 0, 0.1]; fp.legL = [-0.18, 0, -0.1];
      pose(weapon.zhang, fp);
      weapon.zhang.root.position.z = -recoil * 0.8;
      weapon.flashes.forEach((f, i) => {
        f.visible = i === burst && bt >= 0.2 && bt < 0.38;
        f.position.set(-0.25, 1.35, -0.8);
        f.scale.setScalar(1.9 + Math.sin(bt * 80) * 0.45);
      });
      weapon.tracers.forEach((line, i) => {
        const b = Math.floor(i / 10); const k = i % 10;
        const age = t - (b * 3 + 0.2 + k * 0.075);
        line.visible = age >= 0 && age < 0.55;
        if (line.visible) {
          line.position.set((hash(i, 1) - 0.5) * 0.16, 1.35 + (hash(i, 2) - 0.5) * 0.14, -2 - age * 26);
        }
      });
      moveCamera(context.camera, [3.0, 2.1, 4.5], [1.55, 1.8, 3.0], [0, 1.35, -0.4], [0, 1.35, -1.2], clamp(t / 13), 39);
    }),

    shot('15-flight', 221, 236, flight, ({ localTime: t, progress: p }) => {
      flight.bullets.forEach((b, i) => {
        b.position.z = lerp(7, -20, ease(p));
        b.position.x = lerp((i - 3) * 1.5, (i - 3) * 0.12, p);
        b.position.y = lerp((hash(i, 2) - 0.5) * 2.5, (hash(i, 2) - 0.5) * 0.6, p);
        b.rotation.z = t * (0.8 + i * 0.05);
      });
      flight.streaks.forEach((s, i) => { s.position.z = -5 - ((hash(i, 4) * 35 + t * 4) % 35); });
      moveCamera(context.camera, [0.4, 0.4, 8.5], [0.1, 0.1, 4.8], [0, 0, -12], [0, 0, -17], p, 43);
    }),

    shot('16-impact', 236, 253, impact, ({ localTime: t, progress: p }) => {
      const hitIndices = [2, 3, 4, 8, 12];
      impact.crew.forEach((c, i) => {
        const hit = hitIndices.indexOf(i);
        const hitAt = 0.8 + hit * 0.42;
        const panic = clamp((t - 6.0) / 3.0);
        c.figure.root.position.set(c.base.x + panic * (hash(i, 1) - 0.5) * 5, c.base.y + panic * (hash(i, 2) - 0.35) * 3.5, c.base.z + panic * hash(i, 3) * 5);
        const fp = float(t * 0.4 + i);
        if (panic > 0) { fp.armR = [-1.7, 0, 0.5]; fp.armL = [-1.5, 0, -0.5]; }
        pose(c.figure, fp);
        const jet = impact.jets[i];
        jet.position.copy(c.figure.root.position).add(new THREE.Vector3(0, -0.5, 0.6));
        jet.material.opacity = hit >= 0 && t > hitAt ? Math.max(0, 0.58 * (1 - (t - hitAt) / 7)) : panic * 0.24;
        jet.scale.setScalar(1 + panic * 1.8);
      });
      impact.cracks.forEach((line, i) => {
        const hit = Math.floor(i / 5);
        line.visible = t > 1.0 + hit * 0.42;
      });
      impact.blood.forEach((crystal, i) => {
        crystal.visible = t > 1.15 + Math.floor(i / 7) * 0.42;
      });
      impact.gas.forEach((g, i) => {
        const source = hitIndices[i % hitIndices.length];
        const c = impact.crew[source];
        const age = Math.max(0, t - (1.1 + (i % 5) * 0.42) - (i % 7) * 0.08);
        g.position.copy(c.figure.root.position).add(new THREE.Vector3((hash(i, 1) - 0.5) * age * 1.6, age * (0.25 + hash(i, 2) * 0.5), (hash(i, 3) - 0.5) * age * 1.4));
        g.material.opacity = age > 0 ? Math.max(0, 0.5 * (1 - age / 8)) : 0;
        g.scale.setScalar(0.4 + age * 0.35);
      });
      moveCamera(context.camera, [0.4, 1.2, 13], [0.1, 0.5, 8.2], [0, 0.8, -3.2], [0, 0.5, -3.8], p, 43);
    }),

    shot('17-return', 253, 283, returning, ({ localTime: t, progress: p }) => {
      pose(returning.zhang, float(t * 0.32));
      returning.zhang.root.position.set(-p * 1.8, p * 0.6, p * 2.5);
      returning.zhang.root.rotation.z = -0.15 - p * 0.18;
      returning.earth.rotation.y = t * 0.0018;
      returning.station.rotation.z = t * 0.01;
      returning.jet.material.opacity = t < 10 ? 0.55 : Math.max(0, 0.55 * (1 - (t - 10) / 8));
      returning.jet.position.copy(returning.zhang.root.position).add(new THREE.Vector3(0.45, -0.8, 0.5));
      returning.jet.scale.setScalar(1.4 + Math.sin(t * 21) * 0.2);
      if (t < 13) moveCamera(context.camera, [3.0, 1.8, 5.3], [1.0, 1.0, 8.5], [0, 1.1, 0], [-1, 1, 0], t / 13, 43);
      else moveCamera(context.camera, [1.0, 1.0, 8.5], [0.2, 0.6, 12.5], [-1, 1, 0], [-4, -1, -10], (t - 13) / 17, 47);
    }),

    shot('18-coda', 283, 300, coda, ({ localTime: t, progress: p }) => {
      coda.meteorite.rotation.set(t * 0.035, t * 0.08, -0.2);
      coda.meteorite.position.y = 1.8 + Math.sin(t * 0.35) * 0.08;
      coda.earth.rotation.y = t * 0.0012;
      moveCamera(context.camera, [0.5, 0.5, 7.8], [0.2, 0.2, 6.2], [0.7, 0.6, -2], [0.2, -0.5, -7], p, 40);
    })
  ];

  return { shots, worlds: { opening, room, workshop, basement, suitRoom, ascent, wait, photo, memory, weapon, flight, impact, returning, coda } };
}
