import * as THREE from "three";
import type { PostPipeline } from "../fx/post";
import { Actor, makeChangActor, makeCollectorActor, makeZhangActor } from "./cast";
import { createHutongSet, type HutongSet } from "./set-hutong";
import { createSiheyuanSet, type SiheyuanSet } from "./set-siheyuan";
import {
  createBasementSet, createOfficeSet, createWorkshopSet,
  type BasementSet, type OfficeSet, type WorkshopSet,
} from "./set-industrial";
import { createSpaceSet, type SpaceSet } from "./set-space";
import {
  buildCartridge, buildGlueGun, buildKnife, buildMagnifier, buildPistol, buildPliers,
  buildTeacup, buildTweezers, buildBrush, buildWrench, buildMeteorSegment, buildMeteorRock, buildMagazine,
} from "../art/props";
import { PX_METRES } from "@agentbench/voxel-kit";

export type SetKey = "hutong" | "siheyuan" | "office" | "workshop" | "basement" | "space" | "prologue";

export interface FilmContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  post: PostPipeline;

  prologueGroup: THREE.Group;
  prologueRockHolder: THREE.Group;

  hutong: HutongSet;
  siheyuan: SiheyuanSet;
  office: OfficeSet;
  workshop: WorkshopSet;
  basement: BasementSet;
  space: SpaceSet;

  zhangIndoor: Actor;
  collector: Actor;
  chang: Actor;

  basementPistolSlide: THREE.Mesh;
  palmStones: THREE.Group;
  microBasin: THREE.Group;
}

/** Scale an object so its largest dimension is `metres` when parented to a figure anchor (figure px scale). */
function scaleForAnchor(obj: THREE.Object3D, metres: number): void {
  obj.scale.set(1, 1, 1);
  obj.position.set(0, 0, 0);
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const s = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(s.x, s.y, s.z, 1e-6);
  obj.scale.setScalar((metres / PX_METRES) / maxDim);
}

export function buildContext(scene: THREE.Scene, camera: THREE.PerspectiveCamera, post: PostPipeline): FilmContext {
  const hutong = createHutongSet();
  const siheyuan = createSiheyuanSet();
  const office = createOfficeSet();
  const workshop = createWorkshopSet();
  const basement = createBasementSet();
  const space = createSpaceSet();
  scene.add(hutong.root, siheyuan.root, office.root, workshop.root, basement.root, space.root);

  // Prologue meteorite in dark void
  const prologueGroup = new THREE.Group();
  const prologueRockHolder = new THREE.Group();
  const pm = buildMeteorRock(6, 707, false);
  pm.scale.setScalar(0.14);
  prologueRockHolder.add(pm);
  prologueGroup.add(prologueRockHolder);
  const ped = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.8, 3.6), new THREE.MeshStandardMaterial({ color: 0x0a0c10, roughness: 0.6 }));
  ped.position.set(0, -1.6, 0);
  prologueGroup.add(ped);
  prologueGroup.add(new THREE.AmbientLight(0x243248, 0.32));
  const pLight = new THREE.SpotLight(0xffe2b0, 95, 22, 0.45, 0.72, 1.3);
  pLight.position.set(1.6, 7, 2.4);
  pLight.target.position.set(0, 0, 0);
  pLight.castShadow = true;
  pLight.shadow.mapSize.set(1024, 1024);
  prologueGroup.add(pLight, pLight.target);
  scene.add(prologueGroup);

  // Shared indoor actors
  const zhangIndoor = makeZhangActor();
  const collector = makeCollectorActor();
  const chang = makeChangActor();
  scene.add(zhangIndoor.figure.root, collector.figure.root, chang.figure.root);

  // Props for Zhang indoor
  const zR = zhangIndoor.figure.anchors.handR;
  const zL = zhangIndoor.figure.anchors.handL;
  const addZ = (name: string, anchor: THREE.Object3D, obj: THREE.Object3D, m: number, pos: [number, number, number], rot: [number, number, number] = [0, 0, 0]) => {
    scaleForAnchor(obj, m);
    zhangIndoor.addProp(name, obj, anchor === zR ? "handR" : "handL", pos, rot);
  };
  addZ("teacup", zR, buildTeacup(true), 0.082, [0, 0.45, 0.3]);
  addZ("phone", zR, new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 1.85), new THREE.MeshStandardMaterial({ color: 0x14181e, roughness: 0.3, metalness: 0.6 })), 0.15, [0, 0.3, 0.2], [0.6, 0, 0]);
  // phone screen glow child
  const phoneProp = zhangIndoor.props["phone"] as THREE.Mesh;
  const pscr = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 1.62), new THREE.MeshBasicMaterial({ color: 0x9ad8f8 }));
  pscr.position.y = 0.09;
  phoneProp.add(pscr);

  const bp = buildPistol();
  addZ("pistol", zR, bp.group, 0.235, [0, -0.2, 0.05]);
  const basementPistolSlide = bp.slide;
  addZ("mag", zL, buildMagazine(), 0.11, [0, 0.25, 0.25], [Math.PI / 2, 0, 0]);
  addZ("pliers", zR, buildPliers(), 0.2, [0, 0.1, 0.55], [0, 0, 0]);
  addZ("gluegun", zR, buildGlueGun(), 0.2, [0, 0.1, 0.55], [0, 0, 0]);
  addZ("knife", zR, buildKnife(), 0.22, [0, 0.05, 0.5]);
  addZ("tweezers", zR, buildTweezers(), 0.15, [0, 0.05, 0.5]);
  addZ("brush", zR, buildBrush(), 0.26, [0, 0.05, 0.55]);
  addZ("wrench", zR, buildWrench(), 0.27, [0, 0.05, 0.55]);

  const cloth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.6, 1.4), new THREE.MeshStandardMaterial({ color: 0xe4e0d4, roughness: 1 }));
  addZ("cloth", zR, cloth, 0.15, [0, 0.25, 0.3]);

  // Briefcase on left hand (hanging below grip)
  const bc = new THREE.Group();
  const bcBody = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.1, 1.1), new THREE.MeshStandardMaterial({ color: 0x181a1e, roughness: 0.45, metalness: 0.3 }));
  bcBody.position.y = -3.4;
  bc.add(bcBody);
  const bcHandle = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.3, 0.3), new THREE.MeshStandardMaterial({ color: 0x2b2d32 }));
  bcHandle.position.y = -1.65;
  bc.add(bcHandle);
  zhangIndoor.addProp("briefcase", bc, "handL", [0, 0, 0], [0, 0, 0]);

  // Collector props: magnifier in handR, teacup in handR (only one shown at a time)
  const cm = buildMagnifier();
  collector.addProp("magnifier", cm, "handR", [0, 0.3, 0.4]);
  const ccup = buildTeacup(true);
  collector.addProp("teacup", ccup, "handR", [0, 0.5, 0.3]);

  // Chang stamp handled via office.stamp mesh in scene (not hand-attached) for simple deterministic keyframing

  // Stone powder pile in palm (world-positioned each frame above right hand in basement test)
  const palmStones = new THREE.Group();
  for (let i = 0; i < 28; i++) {
    const s = 0.004 + ((i * 37) % 7) * 0.0012;
    const m = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.8, s), new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? 0x767b84 : 0x3d4148, roughness: 0.65, metalness: 0.4 }));
    const a = i * 2.399;
    const r = Math.sqrt(i / 28) * 0.022;
    m.position.set(Math.cos(a) * r, s * 0.4 + (1 - r / 0.022) * 0.005, Math.sin(a) * r);
    m.rotation.set(i * 0.7, i * 1.3, i * 0.4);
    palmStones.add(m);
  }
  scene.add(palmStones);

  // Extra small meteor segments for basement table assembly (4 rounds being pressed into mag / on table near mat)
  const microBasin = new THREE.Group();
  scene.add(microBasin);

  return {
    scene, camera, post,
    prologueGroup, prologueRockHolder,
    hutong, siheyuan, office, workshop, basement, space,
    zhangIndoor, collector, chang,
    basementPistolSlide, palmStones, microBasin,
  };
}
