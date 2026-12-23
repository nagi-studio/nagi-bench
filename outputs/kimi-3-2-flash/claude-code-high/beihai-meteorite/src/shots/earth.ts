import {
  THREE, makeShot, aim, float, idle, lerpPose, walk, type Pose,
  clamp01, faceYaw, lerp, poseTrack, scalarTrack, seg, smooth, syncToAnchor, groundPath, T,
  scopeCamera, PROP_SCALE, placePropWorld, ensureLeftGlove, type ShotSpec, type World,
} from "./common";
import { getSunDir } from "../sets/space";
import { applyPose } from "@agentbench/voxel-kit";
import type { Shot } from "@agentbench/cinematic-player";
import type { FilmContext } from "./common";

function houseCommon(w: World, t: number): void {
  w.emitHouseAmbient(t);
  w.updateHouseMechanisms(t);
  w.house.microBody.visible = true;
}

function magnifierOnTable(w: World): void {
  w.house.magnifier.visible = true;
  w.house.magnifier.scale.setScalar(0.05);
  w.house.magnifier.position.set(0.62, w.house.tableTopY + 0.018, -1.08);
  w.house.magnifier.rotation.set(Math.PI / 2, 0, 0.5);
}

function officeCommon(w: World, t: number): void {
  w.office.drawScreen(t);
  w.office.holoGroup.rotation.y = t * 0.22;
  w.office.holoShipyard.rotation.y = -t * 0.45;
  w.office.holoScanRing.position.y = w.office.tableTopY + 0.06 + ((t * 0.4) % 1) * 1.05;
  w.office.holoLight.intensity = 2.4 + Math.sin(t * 4.5) * 0.2;
}

const zbhOfficePos: [number, number] = [-0.4, 1.18];
const changOfficePos: [number, number] = [0.38, -1.18];

export function buildEarthShots(): Shot<FilmContext>[] {
  const specs: ShotSpec[] = [
    // ================= PROLOGUE =================
    {
      id: "p01", start: 0, end: 5.8, set: "space", title: true, exposure: 1.05,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        w.setZbhSuit("clear", "space");
        w.zbh.figure.root.position.set(16, -12, -210);
        w.zbh.figure.root.rotation.set(0.42, 0.25, -0.3);
        applyPose(w.zbh.figure, float(t));
        syncToAnchor(w.pistol.group, w.zbh.figure.anchors.handR, new THREE.Vector3(0, 0, 0.4));
        w.pistol.group.visible = true;
        w.updateGunshotFX(t, T.prologueFlashes, 0.08, true);
        const fov = 34;
        w.placeCamera([0, -4, 6], [14, -14, -210], fov, -4);
      },
    },
    {
      id: "p02", start: 5.8, end: 10.0, set: "space", exposure: 1.0,
      run(w, t) {
        w.updateSpaceEnvironment(t);
        const sd = getSunDir(t);
        const target = sd.clone().multiplyScalar(19000);
        w.placeCamera([0, 0, 0], [target.x, target.y, target.z], 30 + (t - 5.8) * -0.6, 0);
      },
    },

    // ================= BRIEFING (10 - 38.8) =================
    {
      id: "b01", start: 10.0, end: 14.5, set: "office", exposure: 1.1,
      caption: "北京 · 太空军指挥部", captionStart: 10.5, captionEnd: 14.2,
      run(w, t) {
        officeCommon(w, t);
        const [zx, zz] = zbhOfficePos;
        const [cx, cz] = changOfficePos;
        const zyaw = faceYaw(zx, zz, cx, cz);
        const cyaw = faceYaw(cx, cz, zx, zz);
        w.placeZbhGround(zx, zz, zyaw, idle(t));
        w.chang.figure.root.visible = true;
        w.chang.figure.root.position.set(cx, 0, cz);
        w.chang.figure.root.rotation.set(0, cyaw, 0);
        const cpose: Pose = { neck: [0.04, 0, 0], armR: [-0.3, -0.1, 0.08], armL: [-0.25, 0.1, -0.08] };
                applyPose(w.chang.figure, cpose);
        const k = smooth((t - 10) / 4.5);
        w.placeCamera([lerp(3.35, 2.75, k), lerp(2.2, 1.98, k), lerp(4.15, 3.45, k)], [0, 1.35, -0.4], 46);
      },
    },
    {
      id: "b02", start: 14.5, end: 19.1, set: "office", exposure: 1.05,
      run(w, t) {
        officeCommon(w, t);
        w.placeZbhGround(zbhOfficePos[0], zbhOfficePos[1], faceYaw(zbhOfficePos[0], zbhOfficePos[1], changOfficePos[0], changOfficePos[1]), idle(t));
        w.chang.figure.root.visible = true;
        w.chang.figure.root.position.set(changOfficePos[0], 0, changOfficePos[1]);
        w.chang.figure.root.rotation.set(0, faceYaw(changOfficePos[0], changOfficePos[1], zbhOfficePos[0], zbhOfficePos[1]), 0);
        applyPose(w.chang.figure, idle(t));
        w.office.holoGroup.updateMatrixWorld(true);
        const sp = w.office.holoShipyard.getWorldPosition(new THREE.Vector3());
        const k = smooth(seg(t, 14.5, 19.1));
        w.placeCamera([lerp(0.42, 0.18, k), 1.42, lerp(0.98, 0.8, k)], [sp.x + 0.1, sp.y + 0.02, sp.z], 36);
      },
    },
    {
      id: "b03", start: 19.1, end: 25.8, set: "office", exposure: 1.1,
      run(w, t) {
        officeCommon(w, t);
        const [zx, zz] = zbhOfficePos;
        const [cx, cz] = changOfficePos;
        w.placeZbhGround(zx, zz, faceYaw(zx, zz, cx, cz), idle(t));
        const changP = poseTrack([
          [19.1, { neck: [0.02, 0.02, 0], armR: [-0.25, 0, 0.08], armL: [-0.3, 0, -0.08] }],
          [19.9, { neck: [0.03, 0.04, 0], armR: [-0.88, -0.22, 0.18], armL: [-0.3, 0, -0.08] }],
          [23.2, { neck: [-0.02, -0.02, 0], armR: [-0.78, -0.15, 0.15], armL: [-0.3, 0, -0.08] }],
          [25.8, { neck: [0.0, 0, 0], armR: [-0.45, -0.05, 0.1], armL: [-0.28, 0, -0.08] }],
        ], t);
        w.chang.figure.root.visible = true;
        w.chang.figure.root.position.set(cx, 0, cz);
        w.chang.figure.root.rotation.set(0, faceYaw(cx, cz, zx, zz), 0);
        applyPose(w.chang.figure, changP);
        // OTS behind ZBH's shoulder toward Chang
        const sideX = zx + 0.48;
        w.placeCamera([sideX, 1.66, zz + 0.82], [cx + 0.04, 1.56, cz], 31);
      },
    },
    {
      id: "b04", start: 25.8, end: 31.0, set: "office", exposure: 1.12,
      run(w, t) {
        officeCommon(w, t);
        const [zx, zz] = zbhOfficePos;
        const [cx, cz] = changOfficePos;
        const zp = poseTrack([
          [25.8, { neck: [0.03, 0, 0], armR: [-0.3, 0, 0.08], armL: [-0.3, 0, -0.08] }],
          [27.2, { neck: [0.0, 0.02, 0], armR: [-0.82, -0.2, 0.18], armL: [-0.35, 0, -0.08], hips: [0.05, 0, 0] }],
          [30.4, { neck: [0.02, 0, 0], armR: [-0.62, -0.1, 0.12], armL: [-0.35, 0, -0.08] }],
        ], t);
        w.placeZbhGround(zx, zz, faceYaw(zx, zz, cx, cz), zp);
        w.chang.figure.root.visible = true;
        w.chang.figure.root.position.set(cx, 0, cz);
        w.chang.figure.root.rotation.set(0, faceYaw(cx, cz, zx, zz), 0);
        applyPose(w.chang.figure, idle(t));
        const k = smooth(seg(t, 25.8, 31.0));
        w.placeCamera([lerp(cx - 1.05, cx - 0.85, k), 1.68, lerp(cz - 1.5, cz - 1.32, k)], [zx, 1.62, zz], 28);
      },
    },
    {
      id: "b05", start: 31.0, end: 35.8, set: "office", exposure: 1.12,
      run(w, t) {
        officeCommon(w, t);
        const [zx, zz] = zbhOfficePos;
        const [cx, cz] = changOfficePos;
        const zp: Pose = t < 33.9 ? { neck: [0.02, 0, 0], armR: [-0.68, -0.15, 0.12], armL: [-0.35, 0, -0.08] } : idle(t);
        w.placeZbhGround(zx, zz, faceYaw(zx, zz, cx, cz), zp);
        const cp = t > 34.2 ? poseTrack([
          [34.2, { neck: [-0.05, 0, 0], armR: [-0.4, 0, 0.08], armL: [-0.3, 0, -0.08] }],
          [35.2, { neck: [0.06, 0, 0], armR: [-0.7, -0.2, 0.12], armL: [-0.3, 0, -0.08] }],
        ], t) : idle(t);
        w.chang.figure.root.visible = true;
        w.chang.figure.root.position.set(cx, 0, cz);
        w.chang.figure.root.rotation.set(0, faceYaw(cx, cz, zx, zz), 0);
        applyPose(w.chang.figure, cp);
        // Profile 2-shot from side of table
        w.placeCamera([3.1, 1.55, 0.05], [-0.05, 1.48, 0.05], 32);
      },
    },
    {
      id: "b06", start: 35.8, end: 38.8, set: "office", exposure: 1.12,
      run(w, t) {
        officeCommon(w, t);
        const [zx, zz] = zbhOfficePos;
        const [cx, cz] = changOfficePos;
        const nod = Math.exp(-Math.pow((t - 38.45) * 5, 2)) * 0.12;
        w.placeZbhGround(zx, zz, faceYaw(zx, zz, cx, cz), { neck: [0.03 + nod, 0, 0], armR: [-0.3, 0, 0.08], armL: [-0.3, 0, -0.08] });
        w.chang.figure.root.visible = true;
        w.chang.figure.root.position.set(cx, 0, cz);
        w.chang.figure.root.rotation.set(0, faceYaw(cx, cz, zx, zz), 0);
        applyPose(w.chang.figure, idle(t));
        w.placeCamera([-1.55, 1.64, -2.45], [zx + 0.05, 1.58, zz], 30);
      },
    },

    // ================= HUTONG EXTERIOR (38.8 - 44) =================
    {
      id: "h01", start: 38.8, end: 41.6, set: "hutong", exposure: 1.15,
      caption: "北京 · 胡同深处", captionStart: 38.9, captionEnd: 41.5,
      run(w, t) {
        const u = seg(t, 38.8, 41.6);
        const [x, z] = groundPath([[0.2, 2.2], [0.9, -0.4], [1.7, -2.1]], u);
        const uAhead = Math.min(1, u + 0.04);
        const [xa, za] = groundPath([[0.2, 2.2], [0.9, -0.4], [1.7, -2.1]], uAhead);
        const yaw = u < 0.92 ? faceYaw(x, z, xa, za) : Math.PI / 2;
        const wp = lerpPose(walk(t, 1.25), idle(t), smooth(seg(u, 0.75, 1)));
        w.placeZbhGround(x, z, yaw, wp);
        w.house.leftDoorPivot.rotation.y = 0;
        w.house.rightDoorPivot.rotation.y = 0;
        w.house.doorWarmLight.intensity = 0.3;
        const k = smooth(u);
        w.placeCamera([lerp(-1.5, -1.7, k), 1.66, lerp(5.4, 3.7, k)], [x + 0.5, 1.35, z - 0.5], 40);
      },
    },
    {
      id: "h02", start: 41.6, end: 44.0, set: "hutong", exposure: 1.15,
      run(w, t) {
        const kx = lerp(1.85, 2.28, smooth(seg(t, 41.6, 42.3)));
        const kz = lerp(-2.3, -2.5, smooth(seg(t, 41.6, 42.3)));
        const stepZ = t > 43.4 ? -smooth(seg(t, 43.4, 44)) * 0.35 : 0;
        const knockKick = (k: number) => {
          const age = t - k;
          return age > 0 && age < 0.25 ? Math.exp(-age * 20) * Math.sin(age * 45) * 0.16 : 0;
        };
        const kArm = knockKick(42.4) + knockKick(42.72);
        const armX = t < 42.2 ? -0.5 - smooth(seg(t, 42.2, 42.38)) * 0.85 : -1.35 + kArm;
        const pose: Pose = { neck: [0.05, 0, 0], armR: [armX, -0.1, 0.06], armL: [-0.15, 0, -0.08], legR: [t > 43.4 ? -0.25 : 0, 0, 0] };
        w.placeZbhGround(kx + stepZ * 0.5, kz, Math.PI / 2, pose);

        const openF = smooth(seg(t, T.doorOpens, T.doorOpens + 1.2));
        w.house.leftDoorPivot.rotation.y = openF * 1.45;
        w.house.rightDoorPivot.rotation.y = -openF * 1.45;
        w.house.doorWarmLight.intensity = 0.5 + openF * 18;
        w.placeCamera([0.35, 1.58, -0.35], [2.55, 1.38, -2.5], 36, -2);
      },
    },

    // ================= COLLECTOR INTERIOR (44 - 138) =================
    {
      id: "c01", start: 44.0, end: 47.5, set: "house",
      caption: "四合院 · 陨石收藏者之家", captionStart: 44.3, captionEnd: 47.3,
      run(w, t) {
        houseCommon(w, t);
        // Collector rises from inspecting stone with magnifier, greets warmly
        const standUp = smooth(seg(t, 44.3, 46.2));
        const colPose = poseTrack([
          [44.0, { neck: [0.38, 0.1, 0], hips: [0.32, 0, 0], armR: [-1.15, -0.1, 0.08], armL: [-0.5, 0, -0.1] }],
          [45.5, { neck: [0.18, 0, 0], hips: [0.1, 0, 0], armR: [-0.8, -0.05, 0.08], armL: [-0.3, 0, -0.1] }],
          [46.6, { neck: [0.04, 0, 0], hips: [0, 0, 0], armR: [-0.4, -0.2, 0.15], armL: [-0.25, 0, -0.1] }],
        ], t);
        w.placeCollector(0.2, -2.42, 0, colPose, "normal");
        // Magnifier moves from hand to table
        if (t < 46.3) {
          w.house.magnifier.visible = true;
          w.house.magnifier.scale.setScalar(1);
          w.collector.figure.root.updateMatrixWorld(true);
          syncToAnchor(w.house.magnifier, w.collector.figure.anchors.handR, new THREE.Vector3(0, 0.6, 2.4), new THREE.Euler(0.4, 0, 0));
        } else {
          magnifierOnTable(w);
        }
        void standUp;

        // ZBH walks in from doorway to guest side of workbench
        const u = seg(t, 44.0, 46.8);
        const [zx, zz] = groundPath([[0.1, 3.6], [0.35, 1.4], [0.45, -0.22]], u);
        const wp = lerpPose(walk(t, 1.2), idle(t), smooth(seg(u, 0.8, 1)));
        w.placeZbhGround(zx, zz, Math.PI + 0.06, wp);

        const k = smooth(seg(t, 44.0, 47.5));
        w.placeCamera([lerp(1.85, 1.45, k), lerp(2.15, 1.92, k), lerp(3.75, 2.95, k)], [0.12, 1.25, -1.6], 44);
      },
    },
    {
      id: "c02", start: 47.5, end: 52.9, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Collector pours tea then looks up appraisingly
        const pourK = 1 - smooth(seg(t, 49.0, 49.9));
        const colPose: Pose = {
          neck: [0.22 * pourK + 0.02, -0.08 * (1 - pourK), 0],
          hips: [0.06 * pourK, 0, 0],
          armR: [-0.78 - 0.25 * pourK, -0.35 * pourK, 0.12],
          armL: [-0.6 * pourK, 0.2 * pourK, -0.12],
        };
        w.placeCollector(0.2, -2.42, 0, colPose, "normal");
        magnifierOnTable(w);
        // Teapot tilts over ZBH cup during pour
        w.placeZbhGround(0.45, -0.22, Math.PI, { neck: [0.05, 0.05, 0], armR: [-0.3, 0, 0.08], armL: [-0.3, 0, -0.08] });
        w.placeCamera([-0.55, 1.62, 0.95], [0.2, 1.5, -2.35], 29);
      },
    },
    {
      id: "c03", start: 52.9, end: 55.9, set: "house",
      run(w, t) {
        houseCommon(w, t);
        w.placeCollector(0.2, -2.42, 0, { neck: [0.06, -0.1, 0], armR: [-0.35, 0, 0.1], armL: [-0.28, 0, -0.1] });
        const nod = Math.exp(-Math.pow((t - 54.1) * 5.5, 2)) * 0.15;
        w.placeZbhGround(0.45, -0.22, Math.PI, { neck: [0.04 + nod, 0.08, 0], armR: [-0.32, 0, 0.08], armL: [-0.28, 0, -0.08] });
        magnifierOnTable(w);
        w.placeCamera([0.82, 1.62, -3.35], [0.45, 1.56, -0.22], 27);
      },
    },
    {
      id: "c04", start: 55.9, end: 61.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Collector straightens jacket, touches chest proudly
        const tap = Math.sin((t - 56.4) * 6) * 0.06 * (t > 56.4 && t < 58.2 ? 1 : 0);
        const p = poseTrack([
          [55.9, { neck: [-0.04, 0, 0], armR: [-0.5, -0.2, 0.12], armL: [-0.3, 0, -0.1] }],
          [56.6, { neck: [-0.05, 0.08, 0], armR: [-1.28, -0.35, -0.25], armL: [-0.32, 0, -0.1], hips: [0, 0, -0.03] }],
          [60.2, { neck: [0.0, 0.05, 0], armR: [-1.1, -0.25, -0.2], armL: [-0.35, 0, -0.1] }],
        ], t);
        p.armR![0] += tap;
        w.placeCollector(0.2, -2.42, 0, p, "normal");
        w.placeZbhGround(0.45, -0.22, Math.PI, { neck: [0.03, -0.05, 0], armR: [-0.3, 0, 0.08], armL: [-0.3, 0, -0.08] }, "smile");
        magnifierOnTable(w);
        w.placeCamera([-0.65, 1.6, -0.55], [0.2, 1.52, -2.38], 27);
      },
    },
    {
      id: "c05", start: 61.2, end: 65.6, set: "house",
      run(w, t) {
        houseCommon(w, t);
        const colP: Pose = {
          neck: [0.18, 0.08, 0],
          armR: [-1.12 + Math.sin(t * 1.4) * 0.05, -0.2, 0.1],
          armL: [-0.75, 0.2, -0.12],
        };
        w.placeCollector(0.2, -2.42, 0.12, colP, "normal");
        w.placeZbhGround(0.45, -0.22, Math.PI, { neck: [0.12, -0.05, 0], armR: [-0.4, 0, 0.08], armL: [-0.35, 0, -0.08] });
        // Collector holds stone in right palm (mesh parented to intRoot; local coords = world since intRoot at identity)
        w.house.handStone.visible = true;
        w.collector.figure.root.updateMatrixWorld(true);
        const hp = w.collector.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        w.house.handStone.position.set(hp.x + 0.03, hp.y + 0.05, hp.z + 0.06);
        w.house.handStone.rotation.set(0.3, t * 0.45, 0.2);
        magnifierOnTable(w);
        w.placeCamera([-1.45, 1.48, -0.2], [0.15, 1.42, -2.1], 33);
      },
    },
    {
      id: "c06", start: 65.6, end: 69.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        w.placeCollector(0.2, -2.42, 0.1, { neck: [0.22, 0, 0], armR: [-1.15, -0.12, 0.1], armL: [-0.8, 0.2, -0.1] });
        w.placeZbhGround(0.45, -0.22, Math.PI, idle(t));
        w.house.handStone.visible = true;
        w.collector.figure.root.updateMatrixWorld(true);
        const hp = w.collector.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        const stonePos = new THREE.Vector3(hp.x + 0.02, hp.y + 0.055, hp.z + 0.06);
        w.house.handStone.position.copy(stonePos);
        w.house.handStone.rotation.set(0.35, t * 0.65, 0.15);
        // Close macro on meteorite in palm
        w.placeCamera([stonePos.x + 0.34, stonePos.y + 0.22, stonePos.z + 0.44], [stonePos.x, stonePos.y, stonePos.z], 28);
      },
    },
    {
      id: "c07", start: 69.2, end: 73.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        w.placeCollector(0.2, -2.42, 0, { neck: [0.08, 0, 0], armR: [-0.42, 0, 0.1], armL: [-0.32, 0, -0.1] });
        const shake = t < 70.8 ? Math.sin((t - 69.3) * 11) * 0.16 * (1 - seg(t, 70.1, 70.8)) : 0;
        const zp = poseTrack([
          [69.2, { neck: [0.06, shake, 0], armR: [-0.35, 0, 0.08], armL: [-0.3, 0, -0.08] }],
          [69.9, { neck: [0.05, shake, 0], armR: [-1.05, -0.18, 0.12], armL: [-0.3, 0, -0.08] }],
        ], t);
        w.placeZbhGround(0.45, -0.22, Math.PI, zp, "smile");
        // Teacup lifted from table into right hand from 69.5
        if (t < 69.5) {
          w.house.cupA.visible = true;
        } else {
          w.house.cupA.visible = false;
          syncToAnchor(w.teacupHeld, w.zbh.figure.anchors.handR, new THREE.Vector3(0, 0.6, 1.2));
          w.teacupHeld.visible = true;
        }
        w.placeCamera([-0.55, 1.6, -3.05], [0.42, 1.56, -0.22], 29);
      },
    },
    {
      id: "c08", start: 73.2, end: 76.8, set: "house",
      run(w, t) {
        houseCommon(w, t);
        w.placeCollector(0.2, -2.42, 0, { neck: [0.05, 0, 0], armR: [-0.5, 0, 0.1], armL: [-0.35, 0, -0.1] });
        const lift = smooth(seg(t, 73.2, 74.1));
        w.placeZbhGround(0.45, -0.22, Math.PI, {
          neck: [-0.06, 0.04, 0],
          armR: [-lerp(1.08, 1.32, lift), -0.16, 0.1],
          armL: [-0.3, 0, -0.08],
        }, "smile");
        w.house.cupA.visible = false;
        syncToAnchor(w.teacupHeld, w.zbh.figure.anchors.handR, new THREE.Vector3(0, 0.6, 1.2));
        w.teacupHeld.visible = true;
        w.placeCamera([1.45, 1.52, -1.85], [0.45, 1.6, -0.35], 26);
      },
    },
    {
      id: "c09", start: 76.8, end: 83.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Collector laughs heartily, points finger at ZBH; ZBH grins
        const laughBob = t < 79.2 ? Math.sin(t * 16) * 0.05 * (1 - seg(t, 77.5, 79.2)) : 0;
        const pointBounce = Math.sin(t * 5) * 0.05 * (t > 80.4 ? 1 : 0);
        const colPose: Pose = {
          neck: [-0.16 + laughBob * 2, -0.05, laughBob],
          hips: [-0.05, 0, 0],
          armR: [-1.22 + pointBounce, 0.15, 0.05],
          armL: [-0.55, 0.2, -0.22],
        };
        w.placeCollector(0.2, -2.42, 0.05, colPose, t < 80.2 ? "laugh" : "normal");
        const zbPose: Pose = { neck: [-0.04, -0.08, -0.04], armR: [-0.48, 0.15, 0.1], armL: [-0.35, 0, -0.1] };
        w.placeZbhGround(0.45, -0.22, Math.PI - 0.08, zbPose, "smile");
        w.house.cupA.visible = true; // teacup set back on table after joke
        const k = smooth(seg(t, 76.8, 83.2));
        w.placeCamera([lerp(2.15, 1.85, k), 1.52, lerp(-0.75, -1.05, k)], [0.32, 1.5, -1.45], 35);
      },
    },
    {
      id: "c10", start: 83.2, end: 87.5, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Collector walks to safe at (-1.85, -4.4), spins dial, opens door
        const uGo = seg(t, 83.2, 84.05);
        const [cx, cz] = groundPath([[0.2, -2.42], [-0.85, -2.85], [-1.48, -3.58]], uGo);
        const ry = uGo < 1 ? faceYaw(0.2, -2.42, -1.85, -4.4) : faceYaw(cx, cz, -1.85, -4.4);
        const wp: Pose = uGo < 1 ? walk(t, 1.2) : poseTrack([
          [84.0, { neck: [0.08, 0, 0], armR: [-1.05, 0.1, 0.05], armL: [-0.35, 0, -0.1] }],
          [85.0, { neck: [0.12, 0, 0], armR: [-1.15, 0.1, 0.05], armL: [-0.6, 0.2, -0.1] }],
          [86.2, { neck: [0.2, 0, 0], armR: [-1.05, -0.1, 0.1], armL: [-0.95, 0.1, -0.15] }],
        ], t);
        w.placeCollector(cx, cz, ry, wp, "normal");

        // Mars stone position: safe pad -> collector hand -> microscope stage
        w.marsStone.visible = true;
        w.marsStone.scale.setScalar(1);
        const safePos = new THREE.Vector3(-1.85, 1.18, -4.35);
        if (t < 85.55) {
          w.marsStone.position.copy(safePos);
        } else if (t < 86.85) {
          const carry = smooth(seg(t, 85.55, 86.85));
          const handP = w.collector.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
          w.marsStone.position.copy(safePos).lerp(handP.add(new THREE.Vector3(0, 0.05, 0.06)), carry);
        } else {
          // Place on microscope stage (specimen slab world target)
          const stage = w.house.scopeCamTarget;
          const pHand = w.collector.figure.anchors.handR.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.05, 0.05));
          const uPl = smooth(seg(t, 86.85, 87.45));
          w.marsStone.position.copy(pHand).lerp(new THREE.Vector3(stage.x + 0.025, stage.y + 0.012, stage.z + 0.02), uPl);
          w.marsStone.scale.setScalar(lerp(1, 0.42, uPl));
        }
        // Camera looks past collector into open safe initially then follows him back toward workbench
        const k = smooth(seg(t, 86.0, 87.5));
        const camFrom = new THREE.Vector3(-2.05, 1.58, -2.5);
        const camTo = new THREE.Vector3(-0.15, 1.66, -0.25);
        const tgtFrom = new THREE.Vector3(-1.85, 1.32, -4.4);
        const tgtTo = new THREE.Vector3(-0.72, 0.95, -1.52);
        const cp = camFrom.lerp(camTo, k);
        const tp = tgtFrom.lerp(tgtTo, k);
        w.placeCamera([cp.x, cp.y, cp.z], [tp.x, tp.y, tp.z], 34);
      },
    },
    {
      id: "c11", start: 87.5, end: 91.5, set: "house", micro: true, exposure: 1.2,
      run(w, t) {
        houseCommon(w, t);
        w.placeCollector(-0.72, -2.12, 0, { neck: [0.45, 0, 0], hips: [0.2, 0, 0], armR: [-0.85, 0, 0.05], armL: [-0.7, 0, -0.08] });
        w.placeZbhGround(0.45, -0.22, Math.PI, idle(t));
        w.house.microBody.visible = false;
        const st = w.house.scopeCamTarget;
        w.marsStone.visible = true;
        w.marsStone.position.set(st.x + 0.032, st.y + 0.009, st.z + 0.03);
        w.marsStone.scale.setScalar(0.36);
        const k = Math.sin((t - 87.5) * 1.4) * 0.004;
        w.placeCamera([st.x + k, st.y + 0.29, st.z + 0.02], [st.x, st.y, st.z], 34);
      },
    },
    {
      id: "c12", start: 91.5, end: 94.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        const lookUp = smooth(seg(t, 92.6, 93.4));
        w.placeCollector(-0.72, -2.12, 0.35, {
          neck: [lerp(0.48, 0.06, lookUp), lerp(0.05, -0.3, lookUp), 0],
          hips: [lerp(0.24, 0.05, lookUp), 0, 0],
          armR: [-0.82, 0.05, 0.05],
          armL: [-0.65, -0.05, -0.08],
        }, "normal");
        w.placeZbhGround(0.45, -0.22, Math.PI + 0.12, { neck: [0.2, -0.1, 0], armR: [-0.35, 0, 0.08], armL: [-0.3, 0, -0.08] });
        w.marsStone.visible = true;
        const st = w.house.scopeCamTarget;
        w.marsStone.position.set(st.x + 0.032, st.y + 0.009, st.z + 0.03);
        w.marsStone.scale.setScalar(0.36);
        w.placeCamera([0.45, 1.62, -0.65], [-0.72, 1.35, -2.05], 28);
      },
    },
    {
      id: "c13", start: 94.2, end: 99.6, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Collector stands holding tiny treasure, proud & content
        const bob = Math.sin(t * 1.8) * 0.03;
        w.placeCollector(0.18, -2.38, 0.05, {
          neck: [-0.05 + bob, 0.08, 0],
          armR: [-1.08, -0.25, 0.18],
          armL: [-1.02, 0.3, -0.2],
          hips: [-0.03, 0, 0],
        }, "proud");
        w.marsStone.visible = true;
        w.collector.figure.root.updateMatrixWorld(true);
        const hp = w.collector.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        w.marsStone.position.set(hp.x + 0.04, hp.y + 0.05, hp.z + 0.03);
        w.marsStone.scale.setScalar(0.8);
        w.placeZbhGround(0.45, -0.22, Math.PI - 0.08, { neck: [0.05, 0, 0], armR: [-0.32, 0, 0.08], armL: [-0.3, 0, -0.08] });
        const k = smooth(seg(t, 94.2, 99.6));
        w.placeCamera([lerp(1.65, 1.42, k), 1.62, lerp(-0.6, -0.85, k)], [0.2, 1.48, -2.32], 28);
      },
    },
    {
      id: "c14", start: 99.6, end: 105.3, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // ZBH gestures calmly around surrounding glass cabinets
        const sweep = Math.sin(seg(t, 100.0, 104.4) * Math.PI) * 0.5;
        w.placeZbhGround(0.45, -0.22, Math.PI, {
          neck: [0.02, 0.12 * Math.sin(seg(t, 100, 104) * Math.PI), 0],
          armR: [-0.98, -0.4 * sweep + 0.2, 0.18],
          armL: [-0.35, 0, -0.08],
        });
        w.placeCollector(0.2, -2.42, 0, { neck: [0.04, -0.06, 0], armR: [-0.38, 0, 0.1], armL: [-0.3, 0, -0.1] });
        w.placeCamera([-1.35, 1.66, -3.05], [0.42, 1.54, -0.3], 31);
      },
    },
    {
      id: "c15", start: 105.3, end: 110.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Collector turns toward cabinet, takes iron stones out
        const turnBack = t < 106.5 ? smooth(seg(t, 105.3, 105.8)) : t < 108.5 ? 1 - smooth(seg(t, 107.2, 107.9)) : 1 - smooth(seg(t, 108.5, 109.3));
        // turnBack: 1 facing cabinet (-Z side/right), 0 facing ZBH
        const baseX = lerp(0.2, 1.05, smooth(seg(t, 105.3, 105.75)) * (1 - smooth(seg(t, 107.0, 107.6))));
        const colP: Pose = {
          neck: [0.15 * turnBack + 0.1 * (1 - turnBack), 0, 0],
          hips: [0.08, 0, 0],
          armR: [-1.15, -0.2 * turnBack, 0.08],
          armL: [-0.75, 0.1, -0.12],
        };
        w.placeCollector(baseX, -2.45, lerp(0.05, -0.7, turnBack), colP, "normal");
        // Walnut then apple on table; handStone2 shown held briefly between 105.8 and 106.3
        w.house.walnut.visible = t < 108.0;
        w.house.apple.visible = t >= 108.0;
        w.house.handStone2.visible = t < 105.85;
        if (w.house.handStone2.visible) {
          w.house.handStone2.position.set(0.85, w.house.tableTopY + 0.05, -1.25);
        }
        w.placeZbhGround(0.45, -0.22, Math.PI + 0.1, { neck: [0.22, -0.05, 0], armR: [-0.35, 0, 0.08], armL: [-0.3, 0, -0.08] });
        const k = smooth(seg(t, 105.3, 110.2));
        w.placeCamera([lerp(-1.25, -0.95, k), lerp(1.48, 1.38, k), lerp(-0.55, -0.62, k)], [0.4, 1.05, -1.65], 31);
      },
    },
    {
      id: "c16", start: 110.2, end: 116.8, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Three meteorites lined on table with etched Widmanstätten slice in front
        w.house.threeStones.visible = true;
        w.placeCollector(0.2, -2.42, 0, {
          neck: [0.32, 0.08, 0],
          hips: [0.16, 0, 0],
          armR: [-1.08 + Math.sin(t * 2.2) * 0.06, 0.12, 0.05], // finger indicating stripes
          armL: [-0.45, 0, -0.12],
        });
        w.placeZbhGround(0.45, -0.22, Math.PI, { neck: [0.28, 0.03, 0], armR: [-0.38, 0, 0.08], armL: [-0.3, 0, -0.08] });
        const k = smooth(seg(t, 110.2, 116.8));
        w.placeCamera([lerp(-0.24, 0.08, k), lerp(1.36, 1.26, k), lerp(-0.46, -0.52, k)], [0.18, w.house.tableTopY + 0.05, -1.14], 26);
      },
    },
    {
      id: "c17", start: 116.8, end: 121.6, set: "house",
      run(w, t) {
        houseCommon(w, t);
        const awkward = t >= 120.2;
        w.placeZbhGround(0.45, -0.22, Math.PI, {
          neck: [0.14 * (t < 119.6 ? 1 : 0.2), 0, 0],
          armR: [-1.05, -0.1, 0.08],
          armL: [-0.38, 0, -0.08],
        });
        w.syncPropsToHands({ phone: true });
        const colPose: Pose = awkward
          ? { neck: [0.18, 0.1, 0.05], armR: [-0.45, -0.2, 0.15], armL: [-1.65, 0.45, -0.35] }
          : { neck: [0.08, -0.04, 0], armR: [-0.52, 0, 0.1], armL: [-0.4, 0, -0.1] };
        w.placeCollector(0.2, -2.42, 0, colPose, awkward ? "awkward" : "normal");
        w.house.threeStones.visible = true;
        w.placeCamera([-0.95, 1.58, -0.75], [0.25, 1.44, -1.9], 32);
      },
    },
    {
      id: "c18", start: 121.6, end: 126.5, set: "house",
      run(w, t) {
        houseCommon(w, t);
        // Close on collector rubbing neck sheepishly
        const chuckle = Math.sin(t * 11) * 0.025 * (t < 123.2 ? 1 : 0);
        w.placeCollector(0.2, -2.42, 0.05, {
          neck: [0.18 + chuckle, -0.12, 0.08],
          hips: [0.03, 0, 0],
          armR: [-2.12, 0.62, -0.32],
          armL: [-0.32, 0, -0.1],
        }, "awkward");
        w.placeZbhGround(0.45, -0.22, Math.PI, idle(t));
        w.house.threeStones.visible = true;
        w.placeCamera([0.95, 1.54, -0.85], [0.18, 1.52, -2.4], 24);
      },
    },
    {
      id: "c19", start: 126.5, end: 129.2, set: "house",
      run(w, t) {
        houseCommon(w, t);
        w.placeZbhGround(0.45, -0.22, Math.PI, { neck: [0.0, 0, 0], armR: [-0.35, 0, 0.08], armL: [-0.32, 0, -0.08] });
        w.placeCollector(0.2, -2.42, 0, { neck: [0.12, 0, 0], armR: [-0.4, 0, 0.1], armL: [-1.2, -0.3, -0.2] }, "awkward");
        w.house.threeStones.visible = true;
        w.placeCamera([0.95, 1.66, -1.52], [0.44, 1.66, -0.24], 22);
      },
    },
    {
      id: "c20", start: 129.2, end: 135.3, set: "house", exposure: 1.1,
      run(w, t) {
        houseCommon(w, t);
        // Collector begins to wave a discount; ZBH calmly cuts him off
        const discountWave = t < 131.5 ? Math.sin((t - 129.2) * 6) * 0.12 : 0;
        w.placeCollector(0.2, -2.42, 0, {
          neck: [0.05, -0.05, 0],
          armL: [-1.05, -0.2, -0.35 + discountWave],
          armR: [-0.45, 0, 0.1],
        }, "normal");
        const zp = poseTrack([
          [129.2, { neck: [0.02, 0, 0], armR: [-0.88, -0.15, 0.2], armL: [-0.32, 0, -0.08] }],
          [130.0, { neck: [0.0, 0, 0], armR: [-0.92, -0.12, 0.22], armL: [-0.32, 0, -0.08] }],
          [134.8, { neck: [-0.02, 0, 0], armR: [-0.72, -0.08, 0.16], armL: [-0.32, 0, -0.08] }],
        ], t);
        w.placeZbhGround(0.45, -0.22, Math.PI, zp);
        w.house.threeStones.visible = true;
        const k = smooth(seg(t, 129.2, 135.3));
        w.placeCamera([lerp(-0.62, -0.45, k), 1.64, lerp(-1.48, -1.24, k)], [0.42, 1.62, -0.28], lerp(25, 21, k));
      },
    },
    {
      id: "c21", start: 135.3, end: 138.0, set: "house",
      run(w, t) {
        houseCommon(w, t);
        w.house.threeStones.visible = t < 135.6;
        // Collector wraps stones and hands parcel; ZBH accepts firmly
        const handOver = smooth(seg(t, 136.4, 137.8));
        w.placeCollector(0.2, -2.42, 0, {
          neck: [0.25, 0, 0],
          hips: [0.1, 0, 0],
          armR: [-1.05, -0.2 + handOver * 0.3, 0.1],
          armL: [-0.95, 0.25 - handOver * 0.2, -0.1],
        }, "normal");
        w.placeZbhGround(0.45, -0.22, Math.PI, {
          neck: [0.16, 0, 0],
          armR: [-0.4 - handOver * 0.45, 0.1, 0.1],
          armL: [-0.55 - handOver * 0.35, -0.1, -0.1],
        });
        const pStart = new THREE.Vector3(0.2, w.house.tableTopY + 0.06, -1.2);
        const pEnd = new THREE.Vector3(0.35, 1.08, -0.95);
        const pp = pStart.lerp(pEnd, handOver);
        placePropWorld(w.wrapParcel, pp, new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0.2, 0)), 1 / PROP_SCALE);
        w.placeCamera([1.18, 1.85, 0.12], [0.18, w.house.tableTopY + 0.06, -1.12], 35);
      },
    },

    // ================= CNC WORKSHOP (138 - 160.5) =================
    ...buildWorkshopSpecs(),

    // ================= BASEMENT (160.5 - 189) =================
    ...buildBasementSpecs(),
  ];
  return specs.map(makeShot);
}

function buildWorkshopSpecs(): ShotSpec[] {
  const machineX = 0; // machine center x in world
  // Workpiece rod spans mc local x in [-1.05, -0.76] -> world x in [-1.05, -0.76] (mc at x=0, z=-1.2)
  const cutWindows = [
    [140.6, 145.1], [146.4, 149.6], [150.2, 151.7], [152.4, 153.9], [154.2, 155.7], [156.0, 157.5],
  ];
  const isCutting = (t: number) => cutWindows.some(([a, b]) => t >= a && t <= b);

  const machineCommon = (w: World, t: number): void => {
    w.workshop.screenDraw(t);
    const running = t >= 138.6 && t < 157.6;
    const speed = running ? lerp(0, 46, clamp01((t - 138.6) / 2.2)) * (1 - smooth(seg(t, 157.4, 157.65))) : 0;
    w.workshop.chuck.rotation.x = t * speed;
    // Carriage position along X follows cutting pass progress; crossSlide feeds Z
    let carX = -1.0;
    if (t < 140.6) carX = -0.95;
    else if (t < 145.1) carX = lerp(-1.02, -0.78, seg(t, 140.6, 145.1));
    else if (t < 146.4) carX = lerp(-0.78, -1.02, smooth(seg(t, 145.3, 146.3)));
    else if (t < 149.6) carX = lerp(-1.02, -0.78, seg(t, 146.4, 149.6));
    else {
      const sliceIdx = Math.max(0, cutWindows.slice(2).findIndex(([a, b]) => t >= a - 0.3 && t <= b + 0.4));
      const baseX = -1.01 + sliceIdx * 0.048;
      carX = t >= 157.5 ? -0.76 : baseX;
    }
    w.workshop.carriage.position.x = carX;
    const cuttingNow = isCutting(t);
    // Retract crossSlide during non-cutting gaps & tool removal
    const retract = t < 140.4 ? 0.14 : cuttingNow ? -0.006 + Math.sin(t * 18) * 0.0015 : 0.12;
    w.workshop.crossSlide.position.z = retract;
    w.workshop.spindleSpeedLight.intensity = cuttingNow ? 1.8 + Math.sin(t * 50) * 0.8 : 0;

    // 36 cylinders in tray appear progressively
    let made = 0;
    if (t >= 149.8) {
      made = t >= 157.4 ? 36 : Math.min(36, Math.floor(8 + ((t - 149.8) / 7.6) * 28));
    }
    w.workshop.trayCylinders.forEach((m, i) => { m.visible = i < made; });
    w.workshop.roughStones.forEach((m, i) => { m.visible = t < 141.0 + i * 3.2; });

    // Tool holder & special cutting tool removal at 159.2-159.9
    w.workshop.toolInsert.visible = t < 159.2;
    w.workshop.specialToolWorld.visible = false;

    // Chips & sparks particle pool (deterministic, gravity in Earth workshop)
    const chips = w.workshop.chips;
    if (cuttingNow) {
      const cutWorld = new THREE.Vector3(carX, 1.48, -1.2 - 0.008);
      for (let k = 0; k < 48; k++) {
        const age = ((t * 7.5 + k * 0.137) % 1) * 0.7;
        const vx = (hashDet(k, 1) - 0.5) * 2.6 + 0.6;
        const vy = 1.4 + hashDet(k, 2) * 2.4;
        const vz = 0.8 + hashDet(k, 3) * 2.4;
        const x = cutWorld.x + vx * age;
        const y = cutWorld.y + vy * age - 4.9 * age * age;
        const z = cutWorld.z + vz * age;
        if (y < 1.0) continue;
        const hot = k % 5 === 0;
        const s = hot ? 0.009 : 0.016;
        chips.add(x, y, z, s, hot ? 1.0 : 0.25, hot ? 0.75 : 0.25, hot ? 0.35 : 0.28, age * 4);
      }
    }
    // Accumulated swarf pile in chip pan
    for (let i = 0; i < 90; i++) {
      const appear = 140.6 + hashDet(i, 9) * 17.0;
      if (t < appear) continue;
      const x = carX - 0.2 + (hashDet(i, 11) - 0.5) * 0.85;
      const z = -1.2 + (hashDet(i, 12) - 0.3) * 0.7;
      chips.add(x, 1.02 + (i % 3) * 0.012, z, 0.016, 0.32, 0.34, 0.38);
    }
  };

  return [
    {
      id: "w01", start: 138.0, end: 140.6, set: "workshop", exposure: 1.1,
      caption: "太空军研究所 · 模型制作车间", captionStart: 138.2, captionEnd: 140.5,
      run(w, t) {
        machineCommon(w, t);
        w.placeZbhGround(2.55, 0.05, Math.PI + 0.25, {
          neck: [0.12, 0, 0],
          armR: t < 139.4 ? [-1.15, -0.1, 0.05] : [-0.45, 0, 0.08],
          armL: [-0.3, 0, -0.08],
        });
        const k = smooth(seg(t, 138.0, 140.6));
        w.placeCamera([lerp(6.4, 5.2, k), lerp(3.1, 2.6, k), lerp(7.2, 6.0, k)], [-0.2, 1.5, -1.4], 40);
      },
    },
    {
      id: "w02", start: 140.6, end: 145.4, set: "workshop", exposure: 1.12,
      run(w, t) {
        machineCommon(w, t);
        w.placeZbhGround(2.4, -0.35, Math.PI + 0.35, { neck: [0.22, -0.15, 0], armR: [-0.5, 0, 0.08], armL: [-0.35, 0, -0.08] });
        // Close on chuck, spinning rod & cutting point
        const cx = w.workshop.carriage.position.x;
        const k = smooth(seg(t, 140.6, 145.4));
        w.placeCamera([lerp(cx + 0.75, cx + 0.55, k), 1.78, -1.2 + lerp(1.55, 1.2, k)], [cx - 0.08, 1.47, -1.22], 27);
        void machineX;
      },
    },
    {
      id: "w03", start: 145.4, end: 149.8, set: "workshop", exposure: 1.12,
      run(w, t) {
        machineCommon(w, t);
        w.placeZbhGround(2.75, 0.18, Math.PI + 0.25, {
          neck: [0.2, 0.1, 0],
          armR: t > 146.2 && t < 147.2 ? [-1.25, -0.15, 0.05] : [-0.65, 0, 0.08],
          armL: [-0.3, 0, -0.08],
        });
        // Camera on front-left side looking past ZBH toward CNC screen & lathe
        const k = smooth(seg(t, 145.4, 149.8));
        w.placeCamera([lerp(1.55, 1.4, k), 1.66, lerp(0.95, 0.78, k)], [2.62, 1.42, -0.85], 38);
      },
    },
    {
      id: "w04", start: 149.8, end: 154.5, set: "workshop", exposure: 1.12,
      run(w, t) {
        machineCommon(w, t);
        w.placeZbhGround(2.4, -0.35, Math.PI + 0.3, { neck: [0.25, -0.2, 0], armR: [-0.5, 0, 0.08], armL: [-0.35, 0, -0.08] });
        const cx = w.workshop.carriage.position.x;
        const k = smooth(seg(t, 149.8, 154.5));
        w.placeCamera([cx + lerp(0.42, 0.28, k), 1.62, -1.2 + 0.78], [cx, 1.46, -1.21], 23);
      },
    },
    {
      id: "w05", start: 154.5, end: 158.4, set: "workshop", exposure: 1.14,
      run(w, t) {
        machineCommon(w, t);
        w.placeZbhGround(2.15, 1.62, 0.1, {
          neck: [0.45, 0, 0],
          hips: [0.2, 0, 0],
          armR: t > 157.9 ? [-1.05 + Math.sin(t * 10) * 0.1, 0.1, 0.1] : [-0.85, 0.05, 0.08],
          armL: [-0.85, -0.1, -0.1],
        });
        const k = smooth(seg(t, 154.5, 158.4));
        w.placeCamera([2.14, lerp(1.52, 1.32, k), lerp(2.72, 2.66, k)], [2.14, 0.96, 2.48], 28);
      },
    },
    {
      id: "w06", start: 158.4, end: 160.5, set: "workshop", exposure: 1.12,
      run(w, t) {
        machineCommon(w, t);
        const postInit = w.workshop.toolInsert.getWorldPosition(new THREE.Vector3());
        w.placeZbhGround(postInit.x - 0.48, postInit.z + 0.78, Math.PI + 0.4, {
          neck: [0.45, 0.1, 0],
          hips: [0.26, 0, 0],
          armR: t < 159.2 ? [-1.05, 0, 0.05] : [-1.32, -0.15, 0.05],
          armL: t > 159.45 ? [-1.3, -0.2, 0.1] : [-0.9, 0, -0.08],
        });
        w.workshop.root.updateMatrixWorld(true);
        const postWorld = w.workshop.toolInsert.getWorldPosition(new THREE.Vector3());
        w.workshop.specialToolWorld.visible = true;
        w.workshop.specialToolWorld.matrixAutoUpdate = true;
        if (t < 159.55) {
          w.workshop.specialToolWorld.position.copy(postWorld);
          w.workshop.specialToolWorld.rotation.set(0, 0, 0);
        } else {
          const uLift = smooth(seg(t, 159.55, 160.35));
          w.zbh.figure.root.updateMatrixWorld(true);
          const hp = w.zbh.figure.anchors.handR.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.06, 0.05));
          const pos = postWorld.clone().lerp(hp, uLift);
          w.workshop.specialToolWorld.position.copy(pos);
          w.workshop.specialToolWorld.quaternion.setFromEuler(new THREE.Euler(0, Math.PI + uLift, 0.4 * uLift));
        }
        w.workshop.specialToolWorld.scale.setScalar(1);
        const k = smooth(seg(t, 158.4, 160.5));
        w.placeCamera([postWorld.x + lerp(1.15, 0.95, k), postWorld.y + 0.55, postWorld.z + lerp(1.25, 1.05, k)], [postWorld.x - 0.08, postWorld.y, postWorld.z], 33);
      },
    },
  ];
}

function hashDet(i: number, s: number): number {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function emitSmokeFrom(b: import("../sets/basement").BasementSet, t: number, muzzleApprox: THREE.Vector3, smokeDir: THREE.Vector3, enabled: boolean): void {
  b.smoke.begin();
  if (enabled) {
    for (let s = 0; s < T.testShots.length; s++) {
      const st = T.testShots[s];
      const age = t - st;
      if (age < 0 || age > 9) continue;
      for (let k = 0; k < 26; k++) {
        const life = age - (k / 26) * 0.32;
        if (life < 0) continue;
        const ang = hashDet(k, s + 20) * Math.PI * 2;
        const rad = (1 - Math.exp(-1.6 * life)) * (0.12 + hashDet(k, 33) * 0.5);
        const along = 0.2 + (1 - Math.exp(-1.5 * life)) * 1.25;
        const x = muzzleApprox.x + smokeDir.x * along + Math.cos(ang) * rad - life * 0.05;
        const y = muzzleApprox.y + smokeDir.y * along + life * 0.1 + hashDet(k, 41) * 0.25 * Math.min(1, life);
        const z = muzzleApprox.z + smokeDir.z * along + Math.sin(ang) * rad;
        const size = (0.035 + life * 0.055) * (life > 5.5 ? Math.max(0, (9 - life) / 3.5) : 1);
        const shade = 0.58 - Math.min(0.25, life * 0.035);
        b.smoke.add(x, y, z, size, shade, shade * 0.96, shade * 0.9);
      }
    }
  }
  b.smoke.end();
}

function buildBasementSpecs(): ShotSpec[] {
  const bCommon = (w: World, t: number, lightScale = 1): void => {
    const b = w.basement;
    let onFactor = lightScale;
    if (t >= T.bulbOff) onFactor *= Math.max(0, 1 - seg(t, T.bulbOff, T.bulbOff + 0.12));
    // Slight sway of hanging cord after door slam / gunshot shock
    const shock = t > 175.2 && t < 179 ? Math.sin((t - 175.2) * 14) * 0.025 * Math.exp(-(t - 175.2) * 1.4) : 0;
    b.cordGroup.rotation.z = shock + Math.sin(t * 1.2) * 0.006;
    b.bulbLight.intensity = 18 * onFactor;
    b.bulbBounce.intensity = 2.8 * onFactor;
    b.cornerFill.intensity = 2.4 * onFactor;
    b.ventBlue.intensity = 1.1 * (0.4 + 0.6 * onFactor);
    (b.bulbMesh.material as THREE.MeshBasicMaterial).color.setHex(onFactor > 0.5 ? 0xffe0a8 : 0x121212);

    // Bullet assembly state on the 36 slots
    let pulled = 0;
    if (t >= 162.5) {
      pulled = Math.min(36, Math.floor((t - 162.5) * 9.5));
      for (let i = 0; i < T.pulls.length; i++) {
        if (t >= T.pulls[i]) pulled = Math.max(pulled, (i + 1) * 4);
      }
    }
    let filled = 0;
    if (t >= 168.2) filled = t >= 170.4 ? 36 : Math.min(36, Math.floor(((t - 168.2) / 2.2) * 36));
    b.slots.forEach((s, i) => {
      s.tip.visible = i >= pulled;
      s.cap.visible = i < filled;
    });
    b.pileTips.forEach((m, i) => { m.visible = i < pulled; });

    // Bundle flaps open & holes appear
    const openA = smooth(seg(t, 180.2, 181.0)) * 1.98;
    b.flapL.rotation.z = openA;
    b.flapR.rotation.z = -openA;
    b.holes.forEach((h, i) => { h.visible = t >= T.testShots[i]; });
    b.beefMarks.forEach((m, i) => { m.visible = t >= T.testShots[i]; });

    // Target bundle impact twitch
    let twitch = 0;
    for (const st of T.testShots) {
      const age = t - st;
      if (age >= 0 && age < 0.3) twitch += Math.exp(-age * 22) * 0.035;
    }
    b.bundleGroup.rotation.z = twitch;

    // Gunsmoke emitted from actual muzzle world position
    const muzzleApprox = new THREE.Vector3();
    let muzzleOk = false;
    const smokeDir = new THREE.Vector3(0, 0, -1);
    if (w.pistol.group.visible && t >= T.testShots[0] - 0.01) {
      // Position pistol at current ZBH right hand if not yet synced this frame
      w.pistol.group.updateMatrixWorld(true);
      w.pistol.muzzle.getWorldPosition(muzzleApprox);
      smokeDir.set(0, 0, 1).applyQuaternion(w.pistol.group.quaternion).normalize();
      muzzleOk = muzzleApprox.lengthSq() > 0.01;
    }
    emitSmokeFrom(b, t, muzzleApprox, smokeDir, muzzleOk);
    // Fabric dust puffs on bundle on impacts
    for (let s = 0; s < T.testShots.length; s++) {
      const age = t - T.testShots[s];
      if (age < 0 || age > 1.4) continue;
      const wp = b.bundleWorldPos;
      for (let k = 0; k < 14; k++) {
        const a = hashDet(k, s + 71) * Math.PI * 2;
        const r = age * (0.3 + hashDet(k, 72) * 0.5);
        const al = (1 - age / 1.4) * 0.7;
        b.ventDust.add(wp.x + Math.cos(a) * r * 0.4, wp.y + 0.05 + age * 0.2, wp.z + Math.sin(a) * r * 0.4, 0.012, al, al, al * 0.92);
      }
    }
    b.ventDust.end();
  };

  return [
    {
      id: "d01", start: 160.5, end: 162.7, set: "basement", exposure: 1.15,
      caption: "隐蔽地下室", captionStart: 160.6, captionEnd: 162.6,
      run(w, t) {
        bCommon(w, t);
        w.placeZbhGround(-0.05, -0.52, 0.12, {
          neck: [0.4, 0, 0],
          hips: [0.22, 0, 0],
          armR: [-0.88, -0.05, 0.08],
          armL: [-0.8, 0.05, -0.08],
        });
        // Wide low claustrophobic view from corner showing table & bundle
        w.placeCamera([-1.85, 1.18, 2.05], [0.2, 0.85, -0.3], 46);
      },
    },
    {
      id: "d02", start: 162.7, end: 166.5, set: "basement", exposure: 1.15,
      run(w, t) {
        bCommon(w, t);
        // Close on pliers pulling bullet heads row by row
        w.placeZbhGround(-0.05, -0.52, 0.05, {
          neck: [0.48, 0, 0],
          hips: [0.28, 0, 0],
          armR: [-0.95 + Math.sin(t * 13) * 0.05, -0.15, 0.05],
          armL: [-0.88, 0.1, -0.05],
        });
        // Pliers jump along pull positions synced to T.pulls sound cues
        let pi = 0;
        for (let i = 0; i < T.pulls.length; i++) if (t >= T.pulls[i]) pi = i;
        const pTime = T.pulls[pi];
        const localPull = seg(t, pTime, pTime + 0.55);
        const slotIdx = Math.min(35, pi * 4 + Math.floor(localPull * 4));
        const slotPos = w.basement.slots[slotIdx].group.position;
        // Pull animation: dip to grab then lift with tip
        const liftY = Math.sin(Math.min(1, localPull * 1.4) * Math.PI) * 0.045;
        w.basement.pliersProp.position.set(slotPos.x, slotPos.y + 0.1 + liftY, slotPos.z + 0.02);
        w.basement.pliersProp.rotation.set(-0.35 - localPull * 0.25, 0.2, 0);
        w.placeCamera([0.12, 1.08, 0.48], [slotPos.x + 0.03, 0.82, slotPos.z], 27);
      },
    },
    {
      id: "d03", start: 166.5, end: 170.8, set: "basement", exposure: 1.15,
      run(w, t) {
        bCommon(w, t);
        w.placeZbhGround(-0.05, -0.52, 0.05, {
          neck: [0.46, 0, 0],
          hips: [0.25, 0, 0],
          armR: [-0.92 + Math.sin(t * 14) * 0.05, -0.1, 0.06],
          armL: [-0.85, 0.12, -0.06],
        });
        w.basement.pliersProp.visible = true;
        w.basement.pliersProp.position.set(-0.52, 0.77, 0.28);
        w.basement.pliersProp.rotation.set(0, 1.2, 0);
        // Glue bottle in hand dabbing rows before meteorite caps added
        const gi = Math.floor(((t - 167.8) / 2.2) * 36);
        const targetIdx = Math.max(0, Math.min(35, gi));
        const sPos = w.basement.slots[targetIdx].group.position;
        if (t > 167.8 && t < 170.3) {
          w.basement.glueBottle.position.set(sPos.x + 0.01, sPos.y + 0.13 + Math.max(0, Math.sin(t * 22)) * 0.03, sPos.z + 0.02);
          w.basement.glueBottle.rotation.set(0.35, 0, 0.2);
        }
        const k = smooth(seg(t, 166.5, 170.8));
        w.placeCamera([lerp(0.36, 0.22, k), lerp(1.12, 1.16, k), lerp(0.55, 0.62, k)], [lerp(-0.05, -0.05, k), 0.8, 0.05], 28);
      },
    },
    {
      id: "d04", start: 170.8, end: 174.5, set: "basement", exposure: 1.15,
      run(w, t) {
        bCommon(w, t);
        // Pistol & magazine on table then lifted
        const load = smooth(seg(t, 171.0, 173.6));
        if (t < 173.5) {
          // Pistol lying on table right side (roll 90 deg to lie flat)
          w.pistol.group.visible = true;
          placePropWorld(w.pistol.group, new THREE.Vector3(0.34, 0.78, 0.18), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -0.9, Math.PI / 2)), 1.05);
          w.placeZbhGround(-0.05, -0.52, 0.12, {
            neck: [0.48, 0, 0],
            hips: [0.26, 0, 0],
            armR: [-0.92, -0.15, 0.06],
            armL: [-0.95, 0.12, -0.08],
          });
          // Magazine being loaded above pistol then aligned for insertion
          placePropWorld(w.mags[0], new THREE.Vector3(0.36 - load * 0.06, 0.9 + (1 - load) * 0.08, 0.18 + load * 0.04), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, 0.5, -1.2)), 1.05);
        } else {
          // Pistol held up in right hand, mag inserted at 173.9, slide racked at 174.3
          const lift = smooth(seg(t, 173.5, 174.4));
          const rack = t > T.slideTest ? Math.sin(seg(t, T.slideTest, T.slideTest + 0.42) * Math.PI) * 0.35 : 0;
          w.placeZbhGround(-0.05, -0.52, 0.15, {
            neck: [0.28 - lift * 0.14, 0, 0],
            armR: [-0.95 - lift * 0.5 - rack * 0.4, -0.05, 0.05],
            armL: [-0.95 - lift * 0.35 - rack * 0.6, 0.22, -0.2],
          });
          w.syncPropsToHands({ pistol: true });
          if (t < T.magInTest) {
            placePropWorld(w.mags[0], new THREE.Vector3(0.05, 0.98, -0.2), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, 0, 0)), 1.1);
          }
        }
        w.placeCamera([0.82, 1.15, 0.68], [0.24, 0.95, -0.1], 29);
      },
    },
    {
      id: "d05", start: 174.5, end: 178.3, set: "basement", exposure: 1.15,
      run(w, t) {
        bCommon(w, t);
        const kick = w.recoilKick(t, T.testShots);
        const aimP = aim(0.1, 0.0);
        aimP.armR![0] += kick * 0.22;
        aimP.neck![0] += kick * 0.06;
        aimP.hips = [0.06, -0.15, 0];
        const yawToBundle = faceYaw(0.2, 0.3, 1.45, -1.75);
        w.placeZbhGround(0.2, 0.3, yawToBundle, aimP);
        w.syncPropsToHands({ pistol: true });
        w.pistol.group.rotateX(-kick * 0.14);
        w.zbh.figure.root.updateMatrixWorld(true);
        w.pistol.group.updateMatrixWorld(true);
        w.updateGunshotFX(t, T.testShots, 0.085, false);
        // Smoke from real current muzzle into shooting direction
        const mW = w.pistol.muzzle.getWorldPosition(new THREE.Vector3());
        const mD = new THREE.Vector3(0, 0, 1).applyQuaternion(w.pistol.group.quaternion).normalize();
        emitSmokeFrom(w.basement, t, mW, mD, true);
        // Clean side-profile composition from west side: ZBH aiming on left, bundle in right background, smoke between
        w.placeCamera([2.28, 1.42, 0.95], [1.02, 1.0, -1.05], 48 + kick * 2.5);
      },
    },
    {
      id: "d06", start: 178.3, end: 181.3, set: "basement", exposure: 1.15,
      run(w, t) {
        bCommon(w, t);
        // ZBH lowers gun, walks two steps toward bundle in drifting smoke
        const u = seg(t, 178.4, 180.8);
        const [x, z] = groundPath([[0.2, -0.42], [0.75, -0.88], [1.05, -1.12]], u);
        const yaw = faceYaw(x, z, 1.45, -1.75);
        const wp = lerpPose(walk(t, 1.0), idle(t), smooth(seg(u, 0.7, 1)));
        wp.armR = [-0.75, 0.15, 0.08]; // holding pistol lowered
        w.placeZbhGround(x, z, yaw, wp);
        w.syncPropsToHands({ pistol: true });
        // Reverse angle from beside bundle looking back at ZBH through smoke
        w.placeCamera([2.15, 1.48, 0.05], [x + 0.1, 1.32, z - 0.1], 38);
      },
    },
    {
      id: "d07", start: 181.3, end: 185.2, set: "basement", exposure: 1.18,
      run(w, t) {
        bCommon(w, t);
        // ZBH crouches slightly over open bundle cutting beef with knife
        const slice = Math.sin((t - T.knifeCut) * 8.5) * (t < T.knifeCut + 2.2 ? 1 : 0) * 0.18;
        w.placeZbhGround(1.02, -1.1, faceYaw(1.02, -1.1, 1.45, -1.75), {
          neck: [0.48, 0, 0],
          hips: [0.3, 0, 0],
          legR: [-0.35, 0, 0],
          legL: [-0.25, 0, 0],
          armR: [-1.05 + slice, -0.12, 0.08],
          armL: [-0.85, 0.15, -0.1],
        });
        // Knife in right hand slicing down into beef
        w.basement.knifeProp.visible = t < 183.4;
        const kp = w.zbh.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        const bCenter = new THREE.Vector3(1.45, 0.78, -1.75);
        const kPos = kp.clone().lerp(bCenter, t < 183.4 ? 0.62 + Math.max(0, slice) * 0.3 : 0.1);
        w.basement.knifeProp.position.copy(kPos);
        w.basement.knifeProp.rotation.set(0.95 + slice, faceYaw(1.02, -1.1, 1.45, -1.75), 0);
        w.placeCamera([2.02, 1.58, -1.08], [1.44, 0.74, -1.74], 32);
      },
    },
    {
      id: "d08", start: 185.2, end: 187.4, set: "basement", exposure: 1.2,
      run(w, t) {
        bCommon(w, t);
        const yawPalm = faceYaw(1.02, -1.12, 0.6, -0.2);
        w.placeZbhGround(1.02, -1.12, yawPalm, {
          neck: [0.36, -0.12, 0],
          armR: [-Math.PI / 2, 0, 0],
          armL: [-0.3, 0, -0.08],
        }, "smile");
        w.zbh.figure.root.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(w.zbh.figure.clothing.armR);
        const palmY = bb.max.y;
        const handTip = w.zbh.figure.anchors.handR.getWorldPosition(new THREE.Vector3());
        const cx0 = handTip.x;
        const cz0 = handTip.z;
        for (let k = 0; k < 30; k++) {
          const a = hashDet(k, 91) * Math.PI * 2;
          const r = hashDet(k, 92) * 0.042;
          const cluster = k % 4;
          const x = cx0 + Math.cos(cluster * 1.6) * 0.018 + Math.cos(a) * r;
          const z = cz0 + Math.sin(cluster * 1.6) * 0.018 + Math.sin(a) * r;
          const sz = 0.012 + hashDet(k, 93) * 0.012;
          const y = palmY + sz * 0.5 + (k % 3) * 0.004 + 0.002;
          const g = 0.045 + hashDet(k, 94) * 0.065;
          w.palmGravel.add(x, y, z, sz, g, g, g * 1.05);
        }
        w.placeCamera([cx0 + 0.08, palmY + 0.38, cz0 + 0.2], [cx0, palmY, cz0], 28);
      },
    },
    {
      id: "d09", start: 187.4, end: 189.0, set: "basement", exposure: 1.12,
      run(w, t) {
        bCommon(w, t);
        w.placeZbhGround(0.85, -0.95, faceYaw(0.85, -0.95, -1.6, -0.5), {
          neck: [0.1, 0, 0],
          armR: t < T.bulbOff ? [-1.45, 0.2, 0.1] : [-0.35, 0, 0.08],
          armL: [-0.32, 0, -0.08],
        });
        w.placeCamera([-1.25, 1.52, 1.45], [0.7, 1.35, -0.9], 36);
      },
      viewMod(v, t) {
        if (t >= T.bulbOff) v.fadeBlack = Math.max(v.fadeBlack, smooth(seg(t, T.bulbOff, T.bulbOff + 0.25)));
      },
    },
  ];
}
