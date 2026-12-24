import * as THREE from "three";
export class FollowCamera {
  constructor(camera) { this.camera = camera; this.look = new THREE.Vector3(); }
  update(car, dt, mode = 0) {
    const offset = mode === 0 ? new THREE.Vector3(0, 5.2, 10.5) : new THREE.Vector3(0, 2.3, 5.2);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), car.rotation.y);
    const target = car.position.clone().add(offset);
    this.camera.position.lerp(target, 1 - Math.exp(-4.5 * dt));
    this.look.copy(car.position).add(new THREE.Vector3(0, 1.1, 0));
    this.camera.lookAt(this.look);
  }
}