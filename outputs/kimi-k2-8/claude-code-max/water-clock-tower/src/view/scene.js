// Scene setup: renderer, dusk-night environment, lights, sky, ground.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function createScene(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1226);
  scene.fog = new THREE.Fog(0x0a1226, 26, 60);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(11, 7, 15);

  // environment for metals
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // dusk gradient sky dome
  {
    const geo = new THREE.SphereGeometry(90, 24, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {},
      vertexShader: `varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
      fragmentShader: `varying vec3 vP;
        void main(){
          float h = normalize(vP).y;
          vec3 top = vec3(0.02,0.03,0.10);
          vec3 mid = vec3(0.10,0.12,0.28);
          vec3 hor = vec3(0.32,0.20,0.20);
          vec3 c = mix(hor, mid, smoothstep(-0.05,0.28,h));
          c = mix(c, top, smoothstep(0.28,0.75,h));
          gl_FragColor = vec4(c,1.0);
        }`,
    });
    const sky = new THREE.Mesh(geo, mat);
    scene.add(sky);
  }

  // stars
  {
    const N = 700;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const e = Math.random() * Math.PI * 0.48 + 0.05;
      const r = 84;
      pos[i * 3] = Math.cos(a) * Math.cos(e) * r;
      pos[i * 3 + 1] = Math.sin(e) * r;
      pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: 0xcfd8ff, size: 0.55, sizeAttenuation: true, transparent: true, opacity: 0.8, fog: false });
    scene.add(new THREE.Points(g, m));
  }

  // moon (soft disc)
  {
    const moon = new THREE.Mesh(
      new THREE.CircleGeometry(2.2, 32),
      new THREE.MeshBasicMaterial({ color: 0xf2ead2, fog: false })
    );
    moon.position.set(-38, 42, -55);
    moon.lookAt(0, 6, 0);
    scene.add(moon);
    const glow = new THREE.Mesh(
      new THREE.CircleGeometry(5.5, 32),
      new THREE.MeshBasicMaterial({ color: 0x8a8fae, transparent: true, opacity: 0.18, fog: false })
    );
    glow.position.copy(moon.position).multiplyScalar(1.001);
    glow.lookAt(0, 6, 0);
    scene.add(glow);
  }

  // lights
  const hemi = new THREE.HemisphereLight(0x33405e, 0x1a1410, 0.55);
  scene.add(hemi);
  const moonLight = new THREE.DirectionalLight(0xb9c6e8, 0.85);
  moonLight.position.set(-22, 30, -16);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.left = -12; moonLight.shadow.camera.right = 12;
  moonLight.shadow.camera.top = 14; moonLight.shadow.camera.bottom = -4;
  moonLight.shadow.camera.far = 70;
  moonLight.shadow.bias = -0.0006;
  scene.add(moonLight);
  const warm = new THREE.PointLight(0xffb45e, 30, 20, 2);
  warm.position.set(0, 6.3, 1.6);
  scene.add(warm);
  const warm2 = new THREE.PointLight(0xff9a3c, 18, 15, 2);
  warm2.position.set(-1.4, 3.4, 2.2);
  scene.add(warm2);

  // ground stone platform
  {
    const mat = new THREE.MeshStandardMaterial({ color: 0x3d3a38, roughness: 0.95, metalness: 0.0 });
    const ground = new THREE.Mesh(new THREE.BoxGeometry(60, 0.4, 60), mat);
    ground.position.y = -0.2;
    ground.receiveShadow = true;
    scene.add(ground);
    // platform slab under the tower
    const slab = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.5, 6.6), new THREE.MeshStandardMaterial({ color: 0x55504b, roughness: 0.9 }));
    slab.position.set(0, 0.25, -0.2);
    slab.receiveShadow = true; slab.castShadow = true;
    scene.add(slab);
    const step = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.22, 7.6), new THREE.MeshStandardMaterial({ color: 0x4a4642, roughness: 0.9 }));
    step.position.set(0, 0.11, -0.2);
    step.receiveShadow = true;
    scene.add(step);
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return { renderer, scene, camera };
}
