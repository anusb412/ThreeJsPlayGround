// ----------------------------
// Imports
// ----------------------------
import "./style.css";
import * as THREE from "three";

// ----------------------------
// Scene, Camera, Renderer
// ----------------------------
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75, 
  window.innerWidth / window.innerHeight, 
  0.1, 
  1000, 
);

// Renderer

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

// ----------------------------
// Objects
// ----------------------------

const cube1Geometry = new THREE.BoxGeometry();
const cube1Material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const cube = new THREE.Mesh(cube1Geometry, cube1Material);
cube.name = "Red Cube";

const cube2Geometry = new THREE.BoxGeometry();
const cube2Material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube2 = new THREE.Mesh(cube2Geometry, cube2Material);
cube2.name = "Green Cube";

const cube3Geometry = new THREE.BoxGeometry();
const cube3Material = new THREE.MeshBasicMaterial({ color: 0x0000ff });
const cube3 = new THREE.Mesh(cube3Geometry, cube3Material);
cube3.name = "Blue Cube";

const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const sphereMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.name = "Yellow Sphere";

const sphere2Geometry = new THREE.SphereGeometry(0.5, 32, 32);
const sphere2Material = new THREE.MeshBasicMaterial({ color: 0xff00ff });
const sphere2 = new THREE.Mesh(sphere2Geometry, sphere2Material);
sphere2.name = "Magenta Sphere";

const sphere3Geometry = new THREE.SphereGeometry(0.5, 32, 32);
const sphere3Material = new THREE.MeshBasicMaterial({ color: 0x00ffff });
const sphere3 = new THREE.Mesh(sphere3Geometry, sphere3Material);
sphere3.name = "Cyan Sphere";

const cone1Geometry = new THREE.ConeGeometry(0.5, 1, 32);
const cone1Material = new THREE.MeshBasicMaterial({ color: 0xffffff });
const cone1 = new THREE.Mesh(cone1Geometry, cone1Material);
cone1.name = "White Cone";

const cone2Geometry = new THREE.ConeGeometry(0.5, 1, 32);
const cone2Material = new THREE.MeshBasicMaterial({ color: 0x888888 });
const cone2 = new THREE.Mesh(cone2Geometry, cone2Material);
cone2.name = "Gray Cone";

const cone3Geometry = new THREE.ConeGeometry(0.5, 1, 32);
const cone3Material = new THREE.MeshBasicMaterial({ color: 'orange' });
const cone3 = new THREE.Mesh(cone3Geometry, cone3Material);
cone3.name = "Orange Cone";

// Add cubes to the scene
scene.add(cube, cube2, cube3, sphere, sphere2, sphere3, cone1, cone2, cone3);

// Positioning objects
cube2.position.x = 2;
cube3.position.x = -2;
sphere.position.y = 2;
sphere2.position.y = 2;
sphere2.position.x = 2;
sphere3.position.y = 2;
sphere3.position.x = -2;
cone1.position.y = -2;
cone2.position.y = -2;
cone2.position.x = 2;
cone3.position.y = -2;
cone3.position.x = -2;

// ----------------------------
// Camera Position
// ----------------------------
camera.position.z = 5;

// ----------------------------
// Raycaster
// ----------------------------
const raycaster = new THREE.Raycaster();

// ----------------------------
// Mouse Events
// ----------------------------
document.addEventListener("mousedown", onMouseDown);

function onMouseDown(event) {
  raycaster.setFromCamera(
    {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: -(event.clientY / window.innerHeight) * 2 + 1,
    },
    camera,
  );

  const intersects = raycaster.intersectObjects(scene.children, true);

  if (intersects.length > 0) {
    const selectedObject = intersects[0].object;
    const color = new THREE.Color(Math.random(), Math.random(), Math.random());
    selectedObject.material.color = color;
    selectedObject.scale.multiplyScalar(1.2);
    selectedObject.rotation.x += Math.PI / 4;
    selectedObject.rotation.y += Math.PI / 4;
    console.log(`${selectedObject.name} was clicked`);
  }
  
}

// ----------------------------
// Animation Loop
// ----------------------------
function animate() {
  // Rotate first cube
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  // Rotate second cube
  cube2.rotation.x += 0.01;
  cube2.rotation.y += 0.01;

  // Rotate third cube
  cube3.rotation.x += 0.01;
  cube3.rotation.y += 0.01;

  sphere.scale.x = 2 + 0.3 * Math.sin(Date.now() * 0.005);
  sphere.scale.y = 2 + 0.3 * Math.sin(Date.now() * 0.005);
  sphere.scale.z = 2 + 0.3 * Math.sin(Date.now() * 0.005);
    sphere2.scale.x = 1 + 0.3 * Math.sin(Date.now() * 0.005);
    sphere2.scale.y = 1 + 0.3 * Math.sin(Date.now() * 0.005);
    sphere2.scale.z = 1 + 0.3 * Math.sin(Date.now() * 0.005);
    sphere3.scale.x = 1.5 + 0.3 * Math.sin(Date.now() * 0.005);
    sphere3.scale.y = 1.5 + 0.3 * Math.sin(Date.now() * 0.005);
    sphere3.scale.z = 1.5 + 0.3 * Math.sin(Date.now() * 0.005);

  // Render the scene
  renderer.render(scene, camera);
}
