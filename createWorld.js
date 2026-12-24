import * as THREE from "three";

export function createWorld(scene) {
  scene.add(new THREE.HemisphereLight(0xe5f5ff, 0x405b35, 2.0));
  const sun = new THREE.DirectionalLight(0xfff0d5, 3.0);
  sun.position.set(-80, 120, 40);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -100; sun.shadow.camera.right = 100;
  sun.shadow.camera.top = 100; sun.shadow.camera.bottom = -100;
  scene.add(sun);

  const groundMat = new THREE.MeshStandardMaterial({ color: 0x527b43, roughness: 1 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.12;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadMat = new THREE.MeshStandardMaterial({ color: 0x343b3c, roughness: 0.94 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(18, 1200), roadMat);
  road.rotation.x = -Math.PI / 2;
  road.receiveShadow = true;
  scene.add(road);
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xe7e4cf });
  for (const x of [-8.65, 8.65]) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1200), lineMat);
    line.rotation.x = -Math.PI / 2; line.position.set(x, 0.012, 0); scene.add(line);
  }
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xf4f0d8 });
  for (let z = -590; z < 600; z += 18) {
    const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 8), dashMat);
    dash.rotation.x = -Math.PI / 2; dash.position.set(0, 0.02, z); scene.add(dash);
  }

  const treeGeo = new THREE.ConeGeometry(2.4, 9, 7);
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x245b37, roughness: 1 });
  const trunkGeo = new THREE.CylinderGeometry(0.35, 0.5, 2.4, 6);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x65462d });
  const random = seededRandom(31415);
  for (let i = 0; i < 240; i++) {
    const side = random() > 0.5 ? 1 : -1;
    const z = (random() - 0.5) * 1100;
    const x = side * (18 + random() * 95);
    const trunk = new THREE.Mesh(trunkGeo, trunkMat);
    trunk.position.set(x, 1.1, z); trunk.castShadow = true; scene.add(trunk);
    const crown = new THREE.Mesh(treeGeo, treeMat);
    crown.position.set(x, 6.2, z); crown.castShadow = true; scene.add(crown);
  }
  return { update() {} };
}
function seededRandom(seed) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}