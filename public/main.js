import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js?module";
import { FontLoader } from "https://unpkg.com/three@0.160.0/examples/jsm/loaders/FontLoader.js?module";
import { TextGeometry } from "https://unpkg.com/three@0.160.0/examples/jsm/geometries/TextGeometry.js?module";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x202020); // dark background so you can see things
document.body.style.margin = "0";
document.body.appendChild(renderer.domElement);

// Lighting for 3D text
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const keyLight = new THREE.DirectionalLight(0xffffff, 0.9);
keyLight.position.set(4, 6, 8);
scene.add(keyLight);

let hello;
const fontLoader = new FontLoader();
fontLoader.load("/fonts/helvetiker_regular.typeface.json", (font) => {
  const geometry = new TextGeometry("Hello World", {
    font,
    size: 1,
    height: 0.3,
    curveSegments: 12,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelSegments: 3,
  });

  const material = new THREE.MeshStandardMaterial({ color: 0xfff2b0 });
  hello = new THREE.Mesh(geometry, material);
  geometry.center();
  hello.position.set(0, 0, 0);

  scene.add(hello);
});

// Render loop
function animate() {
  requestAnimationFrame(animate);
  if (hello) {
    hello.rotation.y += 0.01;
  }
  renderer.render(scene, camera);
}
animate();

// Handle window resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
