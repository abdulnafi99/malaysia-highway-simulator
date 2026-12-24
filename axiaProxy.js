import * as THREE from "three";

// Placeholder low-poly hatchback proportions. Replace with a properly licensed Axia GLB.
export function createAxiaProxy() {
  const car = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd8e2e0, metalness: 0.45, roughness: 0.34 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1b3038, metalness: 0.2, roughness: 0.18 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x17191a, roughness: 0.95 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.62, 4.05), bodyMat);
  body.position.y = 0.78; body.castShadow = true; car.add(body);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.78, 2.05), glassMat);
  cabin.position.set(0, 1.42, -0.25); cabin.castShadow = true; car.add(cabin);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.85), bodyMat);
  hood.position.set(0, 1.05, -1.48); car.add(hood);
  for (const x of [-1.03, 1.03]) for (const z of [-1.32, 1.32]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.22, 16), tireMat);
    wheel.rotation.z = Math.PI / 2; wheel.position.set(x, 0.42, z); wheel.castShadow = true; car.add(wheel);
  }
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xfff2cf });
  for (const x of [-0.68, 0.68]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.06), lampMat);
    lamp.position.set(x, 0.86, -2.04); car.add(lamp);
  }
  return car;
}