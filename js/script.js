import * as THREE from "three";
import { OrbitControls } from "controls";
import { GLTFLoader } from "loader";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderer = new THREE.WebGLRenderer({ alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const box = document.querySelector(".box");
box.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enabled = false;

// const geometry = new THREE.BoxGeometry(1, 1, 1);
// const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
// const material = new THREE.MeshLambertMaterial({ color: 0x00ff00 });
// const cube = new THREE.Mesh(geometry, material);
// scene.add(cube);

camera.position.z = 5;
camera.position.x = 4;
camera.position.y = -0.5;

const ambientLight = new THREE.AmbientLight(0xffffff, 10); // soft white light //0x404040
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 1, 100);
pointLight.position.set(50, 50, 50);
scene.add(pointLight);

const loader = new GLTFLoader();
let modelObject;

loader.load("3D/christmas_tree/scene.gltf", function (gltf) {
  modelObject = gltf.scene;
  //modelObject.scale.set(30, 30, 30); //Mengatur ukuran
  modelObject.rotation.z = 0.3;
  scene.add(modelObject);
});

function animate(time) {
  if (modelObject) {
    modelObject.rotation.y += 0.01;
  }

  // cube.rotation.x += 0.01;
  // cube.rotation.y += 0.01;
  // cube.rotation.z += 0.01;
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);
