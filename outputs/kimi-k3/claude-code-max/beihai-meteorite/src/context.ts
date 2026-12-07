import * as THREE from "three";
import { buildVoxelGeometry, voxelMaterial } from "@agentbench/voxel-kit";
import {
  makeZhang, makeCollector,
  teacup, magnifier, phone, pistol, pistolScoped, scope, pliers, knife,
} from "./assets";
import { buildHutong, buildParlour, buildShop, buildBasement } from "./env-earth";
import { buildSpace } from "./env-space";
import type { Ctx } from "./shots";

/**
 * Assemble the shared scene context: figures, hand props mounted on anchors,
 * and every environment prebuilt once. Renderer-independent so the same setup
 * drives both the browser stage and the headless timeline simulation.
 */
export function buildContext(
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  overlay: Ctx["overlay"],
): Ctx {
  const zhang = makeZhang(true);
  const zhangSuit = makeZhang(false);
  const collector = makeCollector();

  const cupCollector = teacup();
  collector.anchors.handR.add(cupCollector);
  const magnifierProp = magnifier();
  collector.anchors.handR.add(magnifierProp);

  const cupZhang = teacup();
  zhang.anchors.handR.add(cupZhang);
  const phoneProp = phone();
  zhang.anchors.handL.add(phoneProp);
  const pliersProp = pliers();
  zhang.anchors.handR.add(pliersProp);
  const pistolCiv = pistol();
  zhang.anchors.handR.add(pistolCiv);
  const knifeProp = knife();
  knifeProp.rotation.x = Math.PI / 2;
  zhang.anchors.handL.add(knifeProp);
  const fragments = new THREE.Mesh(
    buildVoxelGeometry({ size: [3, 1, 3], at: () => 0x4a4038 }, { voxel: 0.28 }),
    voxelMaterial(),
  );
  fragments.position.set(0, 0.3, 0.4);
  zhang.anchors.handR.add(fragments);

  const pistolSuit = pistol();
  zhangSuit.anchors.handR.add(pistolSuit);
  const pistolScopedProp = pistolScoped();
  zhangSuit.anchors.handR.add(pistolScopedProp);
  const scopeHand = scope();
  zhangSuit.anchors.handL.add(scopeHand);
  const scopeFree = scope();
  scopeFree.scale.setScalar(0.0569);   // free-floating copy: figure px → world metres

  const clips: THREE.Mesh[] = [];
  for (let i = 0; i < 2; i++) {
    const clip = new THREE.Mesh(
      buildVoxelGeometry({ size: [2, 4, 1], at: () => 0x3a4046 }, { voxel: 0.4 }),
      voxelMaterial(),
    );
    clip.position.set(0.4, -1 + i * 2.4, 0);
    zhangSuit.anchors.hipL.add(clip);
    clips.push(clip);
  }
  const nozzle = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, 1.4),
    new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffa050, emissiveIntensity: 0 }),
  );
  nozzle.position.set(0, -2, -1.6);
  zhangSuit.anchors.back.add(nozzle);

  function makeFlash(anchor: THREE.Object3D): { mesh: THREE.Mesh; light: THREE.PointLight } {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.1, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffb060, emissiveIntensity: 6 }),
    );
    mesh.position.set(0, 0.6, 5.2);
    mesh.visible = false;
    anchor.add(mesh);
    const light = new THREE.PointLight(0xffc27a, 0, 8, 2);
    light.position.set(0, 0.6, 5.2);
    anchor.add(light);
    return { mesh, light };
  }
  const flashSuit = makeFlash(zhangSuit.anchors.handR);
  const flashCiv = makeFlash(zhang.anchors.handR);

  return {
    scene, camera,
    overlay,
    zhang, zhangSuit, collector,
    props: {
      cupCollector, cupZhang, magnifier: magnifierProp, phone: phoneProp,
      pistolCiv, pistolSuit, pistolScoped: pistolScopedProp,
      scopeHand, scopeFree, clips, pliers: pliersProp, knife: knifeProp, fragments, nozzle,
      flash: flashSuit.mesh, flashLight: flashSuit.light,
      flashCiv: flashCiv.mesh, flashCivLight: flashCiv.light,
    },
    env: {
      hutong: buildHutong(),
      parlour: buildParlour(),
      shop: buildShop(),
      basement: buildBasement(),
      space: buildSpace(),
    },
  };
}
