import * as THREE from "three";
import type { V3 } from "./units";

/**
 * A prop in a hand that keeps a fixed world orientation however the arm moves:
 * pliers that always point down, a knife that always cuts downwards. The mesh
 * sits at `offset` in the pivot's own frame, so the offset turns with the prop.
 */
export class Held {
  readonly pivot = new THREE.Group();
  private readonly q = new THREE.Quaternion();

  constructor(mesh: THREE.Object3D, offset: V3) {
    mesh.position.set(offset[0], offset[1], offset[2]);
    this.pivot.add(mesh);
  }

  /** World orientation wanted for the pivot; the hand's own rotation is cancelled out. */
  aim(anchor: THREE.Object3D, world: THREE.Quaternion): void {
    anchor.updateWorldMatrix(true, false);
    anchor.getWorldQuaternion(this.q).invert().multiply(world);
    this.pivot.quaternion.copy(this.q);
  }
}

/** Tool pointing straight down: the prop's +Z end is up and its -Z end is the working tip. */
export const POINT_DOWN = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
