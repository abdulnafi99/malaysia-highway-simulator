import * as THREE from "three";
import { createWorld } from "./world/createWorld.js";
import { createAxiaProxy } from "./vehicles/axiaProxy.js";
import { InputController } from "./systems/input.js";
import { FollowCamera } from "./systems/followCamera.js";

const mount = document.querySelector("#game");
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
mount.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bc7d8);
scene.fog = new THREE.Fog(0x9bc7d8, 90, 520);
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 1200);
const world = createWorld(scene);
const car = createAxiaProxy();
scene.add(car);
car.position.set(0, 0.15, 8);

const input = new InputController();
const followCamera = new FollowCamera(camera);
let speed = 0;
let heading = 0;
let cameraMode = 0;
let last = performance.now();
const speedEl = document.querySelector("#speed");

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min((now - last) / 1000, 0.04);
  last = now;
  const throttle = input.value("throttle");
  const brake = input.value("brake");
  const steer = input.value("steer");
  const acceleration = 17 * throttle - 28 * brake;
  speed = THREE.MathUtils.clamp(speed + acceleration * dt, 0, 53);
  if (!throttle && !brake) speed = Math.max(0, speed - 2.1 * dt);
  heading += steer * (0.95 + speed / 60) * dt * (speed > 0.5 ? 1 : 0.35);
  car.rotation.y = heading;
  const forward = new THREE.Vector3(Math.sin(heading), 0, -Math.cos(heading));
  car.position.addScaledVector(forward, speed * dt);
  car.position.y = 0.15 + Math.abs(Math.sin(now * 0.012)) * Math.min(speed / 1000, 0.025);
  world.update(car.position);
  followCamera.update(car, dt, cameraMode);
  speedEl.textContent = String(Math.round(speed * 3.6)).padStart(3, "0");
  renderer.render(scene, camera);
}
requestAnimationFrame(animate);

addEventListener("resize", () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
});
addEventListener("keydown", e => {
  if (e.code === "KeyC" && !e.repeat) cameraMode = (cameraMode + 1) % 2;
});
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register("/sw.js").catch(console.warn);
}
