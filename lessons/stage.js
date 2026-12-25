// Everything from lessons 1 and 2 in one function, so later lessons can stay short.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createStage({ background, floor: floorColor, mode, required = [], optional = [], from = [0, 1.6, 1.6], look = [0, 1.2, -1.2] }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.xr.enabled = true;
  renderer.xr.setReferenceSpaceType('local-floor');
  document.body.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(background);
  const sun = new THREE.DirectionalLight('#ffffff', 2.2);
  sun.position.set(2, 5, 3);
  scene.add(sun, new THREE.HemisphereLight('#ffffff', floorColor, 1.8));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: floorColor, roughness: 1 }));
  scene.add(floor);

  // The rig carries the camera. Move the rig to move the person.
  const rig = new THREE.Group();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.02, 100);
  camera.position.set(...from);
  rig.add(camera);
  scene.add(rig);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.target.set(...look);
  orbit.maxPolarAngle = Math.PI / 2;

  const resize = () => {
    if (renderer.xr.isPresenting) return;
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  };
  addEventListener('resize', resize);
  resize();

  const sessionCallbacks = [], frameCallbacks = [];
  const word = mode === 'immersive-ar' ? 'AR' : 'VR';
  const button = document.createElement('button');
  button.textContent = `Checking for ${word}…`;
  button.disabled = true;
  document.body.append(button);
  (navigator.xr?.isSessionSupported(mode) ?? Promise.resolve(false)).catch(() => false).then((yes) => {
    button.textContent = yes ? `Enter ${word}` : `${word} is not available here`;
    button.disabled = !yes;
  });
  button.onclick = async () => {
    try {
      const session = await navigator.xr.requestSession(mode, { requiredFeatures: ['local-floor', ...required], optionalFeatures: optional });
      const backdrop = scene.background;
      if (mode === 'immersive-ar') { scene.background = null; floor.visible = false; } // let the real world through
      await renderer.xr.setSession(session);
      button.hidden = true;
      session.addEventListener('end', () => {
        scene.background = backdrop;
        floor.visible = true;
        button.hidden = false;
        rig.position.set(0, 0, 0);
        camera.position.set(...from);
        resize();
      });
      for (const run of sessionCallbacks) await run(session);
    } catch (error) {
      button.textContent = `Could not start: ${error.message}`;
    }
  };

  renderer.setAnimationLoop((time, frame) => {
    if (!renderer.xr.isPresenting) orbit.update();
    for (const run of frameCallbacks) run(time, frame);
    renderer.render(scene, camera);
  });

  window.stage = { renderer, scene, camera, rig }; // handy in the browser console
  return { renderer, scene, camera, rig, floor, orbit, onFrame: (f) => frameCallbacks.push(f), onSession: (f) => sessionCallbacks.push(f) };
}
