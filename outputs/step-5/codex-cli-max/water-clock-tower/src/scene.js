import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const TAU = Math.PI * 2;

function vector(position) {
  return new THREE.Vector3(position.x, position.y, position.z);
}

function smoothstep(value) {
  const clamped = THREE.MathUtils.clamp(value, 0, 1);
  return clamped * clamped * (3 - 2 * clamped);
}

function createGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(255,255,255,0.9)");
  gradient.addColorStop(0.2, "rgba(255,255,255,0.38)");
  gradient.addColorStop(0.55, "rgba(255,255,255,0.09)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createPlaqueTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  context.fillStyle = "#24150f";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#b98b48";
  context.lineWidth = 8;
  context.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);
  context.strokeStyle = "rgba(216,174,98,0.35)";
  context.lineWidth = 2;
  context.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);
  context.fillStyle = "#e6c783";
  context.font = '600 112px "Noto Serif CJK SC", "Songti SC", serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("水 运 仪 象 台", 512, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createGearGeometry(radius, teeth, depth) {
  const shape = new THREE.Shape();
  const pointCount = teeth * 4;
  for (let index = 0; index < pointCount; index += 1) {
    const angle = (index / pointCount) * TAU;
    const phase = index % 4;
    const currentRadius = phase === 1 || phase === 2 ? radius : radius * 0.86;
    const x = Math.cos(angle) * currentRadius;
    const y = Math.sin(angle) * currentRadius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, radius * 0.2, 0, TAU, true);
  shape.holes.push(hole);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelSegments: 1,
    bevelSize: Math.min(0.018, radius * 0.025),
    bevelThickness: Math.min(0.018, depth * 0.2),
    curveSegments: 12
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function mergeMeshesByMaterial(root, recursive = true) {
  root.updateMatrixWorld(true);
  const inverseRoot = root.matrixWorld.clone().invert();
  const buckets = new Map();
  const meshes = [];

  if (recursive) {
    root.traverse((object) => {
      if (object.isMesh && !object.isInstancedMesh && !Array.isArray(object.material)) meshes.push(object);
    });
  } else {
    for (const object of root.children) {
      if (object.isMesh && !object.isInstancedMesh && !Array.isArray(object.material)) meshes.push(object);
    }
  }

  for (const mesh of meshes) {
    const key = `${mesh.material.uuid}:${mesh.castShadow}:${mesh.receiveShadow}`;
    if (!buckets.has(key)) {
      buckets.set(key, {
        material: mesh.material,
        castShadow: mesh.castShadow,
        receiveShadow: mesh.receiveShadow,
        geometries: []
      });
    }
    const relativeMatrix = inverseRoot.clone().multiply(mesh.matrixWorld);
    const geometry = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    geometry.applyMatrix4(relativeMatrix);
    buckets.get(key).geometries.push(geometry);
  }

  for (const bucket of buckets.values()) {
    if (bucket.geometries.length < 2) {
      bucket.geometries.forEach((geometry) => geometry.dispose());
      continue;
    }
    const mergedGeometry = mergeGeometries(bucket.geometries, false);
    bucket.geometries.forEach((geometry) => geometry.dispose());
    if (!mergedGeometry) continue;
    const mergedMesh = new THREE.Mesh(mergedGeometry, bucket.material);
    mergedMesh.castShadow = bucket.castShadow;
    mergedMesh.receiveShadow = bucket.receiveShadow;
    root.add(mergedMesh);
    for (const mesh of meshes) {
      if (mesh.material === bucket.material && mesh.castShadow === bucket.castShadow && mesh.receiveShadow === bucket.receiveShadow) {
        mesh.removeFromParent();
      }
    }
  }
}

export class ClockScene {
  constructor(container) {
    this.container = container;
    this.width = container.clientWidth;
    this.height = container.clientHeight;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07141b);
    this.scene.fog = new THREE.FogExp2(0x07141b, 0.018);
    this.camera = new THREE.PerspectiveCamera(38, this.width / this.height, 0.1, 90);
    this.camera.position.set(10.5, 7.8, 14.5);
    this.clock = new THREE.Clock();
    this.tempMatrix = new THREE.Matrix4();
    this.tempPosition = new THREE.Vector3();
    this.tempQuaternion = new THREE.Quaternion();
    this.tempScale = new THREE.Vector3();
    this.createRenderer();
    this.createMaterials();
    this.createLights();
    this.createEnvironment();
    this.createTower();
    this.createMechanismRoot();
    this.createFlowGraphic();
    this.createCameraKeys();
  }

  createRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25) * 0.82);
    this.renderer.setSize(this.width, this.height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.14;
    this.renderer.shadowMap.enabled = false;
    this.container.prepend(this.renderer.domElement);
  }

  createMaterials() {
    this.materials = {
      wood: new THREE.MeshLambertMaterial({ color: 0x5a3323 }),
      woodDark: new THREE.MeshLambertMaterial({ color: 0x2b1a16 }),
      woodLight: new THREE.MeshLambertMaterial({ color: 0x815136 }),
      bronze: new THREE.MeshPhongMaterial({ color: 0xa87435, specular: 0xd9b46f, shininess: 58 }),
      gold: new THREE.MeshPhongMaterial({ color: 0xd8ab59, specular: 0xffe3a3, shininess: 82 }),
      iron: new THREE.MeshPhongMaterial({ color: 0x28383b, specular: 0x6d8588, shininess: 38 }),
      stone: new THREE.MeshLambertMaterial({ color: 0x1a2a2e }),
      stoneLight: new THREE.MeshLambertMaterial({ color: 0x314247 }),
      roof: new THREE.MeshPhongMaterial({ color: 0x15383c, specular: 0x2b5b5e, shininess: 24 }),
      roofEdge: new THREE.MeshLambertMaterial({ color: 0x0d2429 }),
      paper: new THREE.MeshLambertMaterial({
        color: 0xd8c9a7,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false
      }),
      red: new THREE.MeshLambertMaterial({ color: 0x8e342b }),
      water: new THREE.MeshPhongMaterial({
        color: 0x36b9c7,
        emissive: 0x087b8b,
        emissiveIntensity: 0.58,
        specular: 0x9cfcff,
        shininess: 90,
        transparent: true,
        opacity: 0.76,
        depthWrite: false
      }),
      waterBright: new THREE.MeshBasicMaterial({
        color: 0x76edf0,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }),
      star: new THREE.MeshBasicMaterial({ color: 0xf5d892 }),
      globe: new THREE.MeshPhongMaterial({
        color: 0xc99b50,
        emissive: 0x5b3c12,
        emissiveIntensity: 0.28,
        specular: 0xf4d28d,
        shininess: 62,
        transparent: true,
        opacity: 0.56,
        depthWrite: false
      })
    };
    this.glowTexture = createGlowTexture();
  }

  createLights() {
    const hemisphere = new THREE.HemisphereLight(0x9dc9cc, 0x24130e, 1.4);
    this.scene.add(hemisphere);

    const key = new THREE.DirectionalLight(0xffd6a0, 2.7);
    key.position.set(-6, 12, 9);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0x4fc6d2, 1.05);
    rim.position.set(7, 7, -6);
    this.scene.add(rim);

    this.interiorLight = new THREE.PointLight(0xffb968, 22, 13, 2);
    this.interiorLight.position.set(0, 5.6, 2.1);

    this.waterLight = new THREE.PointLight(0x3edce7, 18, 7, 2);
    this.waterLight.position.set(-1.1, 3.3, 1.5);

    this.skyLight = new THREE.PointLight(0xe8bd6b, 16, 6, 2);
    this.skyLight.position.set(-0.7, 8.2, 1.2);
  }

  addMesh(geometry, material, position = [0, 0, 0], rotation = [0, 0, 0], parent = this.scene) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  box(size, material, position, rotation = [0, 0, 0], parent = this.scene) {
    return this.addMesh(new THREE.BoxGeometry(...size), material, position, rotation, parent);
  }

  cylinder(radiusTop, radiusBottom, height, material, position, rotation = [0, 0, 0], parent = this.scene, segments = 12) {
    return this.addMesh(
      new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
      material,
      position,
      rotation,
      parent
    );
  }

  torus(radius, tube, material, position = [0, 0, 0], rotation = [0, 0, 0], parent = this.scene) {
    return this.addMesh(new THREE.TorusGeometry(radius, tube, 6, 36), material, position, rotation, parent);
  }

  beamBetween(start, end, radius, material, parent = this.scene) {
    const from = new THREE.Vector3(...start);
    const to = new THREE.Vector3(...end);
    const direction = to.clone().sub(from);
    const mesh = this.cylinder(radius, radius, direction.length(), material, [0, 0, 0], [0, 0, 0], parent, 10);
    mesh.position.copy(from.clone().add(to).multiplyScalar(0.5));
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    return mesh;
  }

  createEnvironment() {
    this.cylinder(8.3, 8.3, 0.22, this.materials.stone, [0, -0.16, 0], [0, 0, 0], this.scene, 72);
    this.cylinder(6.9, 7.1, 0.12, this.materials.stoneLight, [0, -0.01, 0], [0, 0, 0], this.scene, 72);
    this.addMesh(
      new THREE.PlaneGeometry(8.4, 5.6),
      new THREE.MeshBasicMaterial({
        map: this.glowTexture,
        color: 0x000000,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
      }),
      [0, 0.072, 0],
      [-Math.PI / 2, 0, 0],
      this.scene
    );

    for (const radius of [4.9, 6.2, 7.6]) {
      this.torus(radius, 0.012, this.materials.bronze, [0, 0.065, 0], [Math.PI / 2, 0, 0]);
    }

    for (let index = 0; index < 48; index += 1) {
      const angle = (index / 48) * TAU;
      const radius = 7.25;
      this.box(
        [0.018, 0.012, index % 4 === 0 ? 0.34 : 0.16],
        this.materials.bronze,
        [Math.cos(angle) * radius, 0.07, Math.sin(angle) * radius],
        [0, -angle + Math.PI / 2, 0]
      );
    }

    const starPositions = [];
    for (let index = 0; index < 520; index += 1) {
      starPositions.push(
        (Math.random() - 0.5) * 38,
        2 + Math.random() * 20,
        -16 + Math.random() * 21
      );
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0x8fb8ba,
        size: 0.035,
        transparent: true,
        opacity: 0.55,
        sizeAttenuation: true,
        depthWrite: false
      })
    );
    this.scene.add(stars);

    const dustPositions = [];
    for (let index = 0; index < 150; index += 1) {
      dustPositions.push(
        (Math.random() - 0.5) * 12,
        Math.random() * 11,
        (Math.random() - 0.5) * 8
      );
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.Float32BufferAttribute(dustPositions, 3));
    this.dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({
        color: 0xd8b66f,
        size: 0.026,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
      })
    );
    this.scene.add(this.dust);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.glowTexture,
        color: 0x287b83,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    halo.position.set(0, 5.6, -5.5);
    halo.scale.set(19, 19, 1);
    this.scene.add(halo);
    mergeMeshesByMaterial(this.scene, false);
  }

  createTower() {
    this.tower = new THREE.Group();
    this.scene.add(this.tower);

    this.box([6.5, 0.42, 4.5], this.materials.stone, [0, 0.25, 0], [0, 0, 0], this.tower);
    this.box([5.95, 0.28, 4.0], this.materials.woodDark, [0, 0.6, 0], [0, 0, 0], this.tower);
    this.box([5.55, 0.12, 3.65], this.materials.woodLight, [0, 0.79, 0], [0, 0, 0], this.tower);

    for (const x of [-2.55, 2.55]) {
      for (const z of [-1.55, 1.55]) {
        this.cylinder(0.12, 0.16, 8.55, this.materials.wood, [x, 5.02, z], [0, 0, 0], this.tower, 10);
        this.cylinder(0.19, 0.19, 0.12, this.materials.bronze, [x, 0.9, z], [0, 0, 0], this.tower, 12);
        this.cylinder(0.18, 0.18, 0.1, this.materials.bronze, [x, 9.18, z], [0, 0, 0], this.tower, 12);
      }
    }

    for (const y of [0.92, 3.58, 6.48, 9.24]) {
      for (const z of [-1.55, 1.55]) {
        this.box([5.42, 0.17, 0.18], this.materials.woodDark, [0, y, z], [0, 0, 0], this.tower);
        this.box([5.15, 0.035, 0.2], this.materials.bronze, [0, y + 0.095, z], [0, 0, 0], this.tower);
      }
      for (const x of [-2.55, 2.55]) {
        this.box([0.18, 0.17, 3.28], this.materials.woodDark, [x, y, 0], [0, 0, 0], this.tower);
      }
    }

    for (const y of [3.58, 6.48]) {
      this.box([5.05, 0.12, 1.25], this.materials.woodDark, [0, y + 0.04, -0.93], [0, 0, 0], this.tower);
      for (let index = 0; index < 12; index += 1) {
        this.box([0.045, 0.04, 1.18], this.materials.woodLight, [-2.3 + index * 0.42, y + 0.12, -0.93], [0, 0, 0], this.tower);
      }
    }

    this.createBackPanels();
    this.createRailings();
    this.createRoof();
    this.createPlaque();
    this.createLantern(-2.12, 7.92, 1.22);
    this.createLantern(2.12, 7.92, 1.22);
    mergeMeshesByMaterial(this.tower, false);
  }

  createBackPanels() {
    for (const level of [2.18, 5.08, 7.98]) {
      for (const x of [-1.72, 0, 1.72]) {
        this.box([1.55, 2.05, 0.035], this.materials.paper, [x, level, -1.585], [0, 0, 0], this.tower);
        for (let index = -2; index <= 2; index += 1) {
          this.box([0.035, 2.05, 0.055], this.materials.woodDark, [x + index * 0.29, level, -1.56], [0, 0, 0], this.tower);
        }
        for (let index = -2; index <= 2; index += 1) {
          this.box([1.55, 0.035, 0.055], this.materials.woodDark, [x, level + index * 0.36, -1.56], [0, 0, 0], this.tower);
        }
      }
    }

    for (const y of [2.18, 5.08]) {
      this.box([0.035, 2.05, 2.7], this.materials.paper, [-2.585, y, 0], [0, 0, 0], this.tower);
      for (let index = -3; index <= 3; index += 1) {
        this.box([0.055, 2.05, 0.035], this.materials.woodDark, [-2.56, y, index * 0.38], [0, 0, 0], this.tower);
      }
    }
  }

  createRailings() {
    for (const y of [4.18, 7.08]) {
      for (const z of [-1.5, 1.5]) {
        for (let index = 0; index < 9; index += 1) {
          const x = -2.35 + index * 0.585;
          if (z > 0 && index > 2 && index < 6) continue;
          this.box([0.045, 0.52, 0.045], this.materials.woodLight, [x, y, z], [0, 0, 0], this.tower);
        }
        this.box([4.75, 0.055, 0.06], this.materials.woodLight, [0, y + 0.25, z], [0, 0, 0], this.tower);
      }
      for (const x of [-2.48, 2.48]) {
        for (let index = 0; index < 5; index += 1) {
          this.box([0.045, 0.52, 0.045], this.materials.woodLight, [x, y, -1.2 + index * 0.6], [0, 0, 0], this.tower);
        }
        this.box([0.06, 0.055, 2.45], this.materials.woodLight, [x, y + 0.25, 0], [0, 0, 0], this.tower);
      }
    }
  }

  createRoof() {
    const roof = this.addMesh(
      new THREE.CylinderGeometry(0.16, 1, 1.18, 4, 1),
      this.materials.roof,
      [0, 9.93, 0],
      [0, Math.PI / 4, 0],
      this.tower
    );
    roof.scale.set(4.72, 1, 3.42);

    this.box([6.7, 0.13, 0.18], this.materials.roofEdge, [0, 9.32, 2.38], [0, 0, 0], this.tower);
    this.box([6.7, 0.13, 0.18], this.materials.roofEdge, [0, 9.32, -2.38], [0, 0, 0], this.tower);
    this.box([0.18, 0.13, 4.82], this.materials.roofEdge, [3.32, 9.32, 0], [0, 0, 0], this.tower);
    this.box([0.18, 0.13, 4.82], this.materials.roofEdge, [-3.32, 9.32, 0], [0, 0, 0], this.tower);

    for (const x of [-3.32, 3.32]) {
      for (const z of [-2.38, 2.38]) {
        this.beamBetween([0, 10.5, 0], [x, 9.34, z], 0.022, this.materials.roofEdge, this.tower);
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(x, 9.34, z),
          new THREE.Vector3(x * 1.06, 9.48, z * 1.06),
          new THREE.Vector3(x * 1.13, 9.78, z * 1.13)
        );
        this.addMesh(new THREE.TubeGeometry(curve, 10, 0.045, 6, false), this.materials.gold, [0, 0, 0], [0, 0, 0], this.tower);
      }
    }

    for (const x of [-2.55, 2.55]) {
      for (const z of [-1.55, 1.55]) {
        for (let layer = 0; layer < 3; layer += 1) {
          this.box(
            [0.72 - layer * 0.14, 0.12, 0.24],
            this.materials.woodLight,
            [x, 9.36 + layer * 0.13, z],
            [0, 0, 0],
            this.tower
          );
        }
      }
    }

    this.cylinder(0.06, 0.09, 0.55, this.materials.gold, [0, 10.64, 0], [0, 0, 0], this.tower, 12);
    this.addMesh(new THREE.SphereGeometry(0.13, 16, 12), this.materials.gold, [0, 10.95, 0], [0, 0, 0], this.tower);
  }

  createPlaque() {
    this.box([2.35, 0.58, 0.09], this.materials.woodDark, [0, 8.93, 1.67], [0, 0, 0], this.tower);
    const plaque = this.addMesh(
      new THREE.PlaneGeometry(2.18, 0.5),
      new THREE.MeshBasicMaterial({ map: createPlaqueTexture() }),
      [0, 8.93, 1.722],
      [0, 0, 0],
      this.tower
    );
    plaque.castShadow = false;
  }

  createLantern(x, y, z) {
    this.cylinder(0.03, 0.03, 0.42, this.materials.gold, [x, y + 0.42, z], [0, 0, 0], this.tower, 8);
    this.cylinder(0.17, 0.17, 0.34, this.materials.red, [x, y, z], [0, 0, 0], this.tower, 12);
    this.cylinder(0.18, 0.18, 0.045, this.materials.gold, [x, y + 0.19, z], [0, 0, 0], this.tower, 12);
    this.cylinder(0.18, 0.18, 0.045, this.materials.gold, [x, y - 0.19, z], [0, 0, 0], this.tower, 12);
    this.cylinder(0.018, 0.018, 0.22, this.materials.gold, [x, y - 0.32, z], [0, 0, 0], this.tower, 6);
  }

  createMechanismRoot() {
    this.mechanisms = new THREE.Group();
    this.scene.add(this.mechanisms);
    this.createWaterSystem();
    this.wheelGroup = this.createWheelVisual();
    this.anchorGroup = this.createAnchorVisual();
    this.gearGroups = new Map();
    this.shaftGroup = new THREE.Group();
    this.globeGroup = new THREE.Group();
    this.leftArmGroup = new THREE.Group();
    this.rightArmGroup = new THREE.Group();
    this.bellGroup = new THREE.Group();
    this.createUpperDrive();
    this.createAutomataVisual();
    this.createWaterInstances();
    mergeMeshesByMaterial(this.mechanisms, false);
  }

  createWaterSystem() {
    const tankX = -2.12;
    const tankY = 4.83;
    const tankZ = -0.18;
    this.box([1.28, 0.1, 0.94], this.materials.woodDark, [tankX, tankY - 0.27, tankZ], [0, 0, 0], this.mechanisms);
    this.box([1.28, 0.5, 0.09], this.materials.wood, [tankX, tankY, tankZ - 0.43], [0, 0, 0], this.mechanisms);
    this.box([1.28, 0.5, 0.09], this.materials.wood, [tankX, tankY, tankZ + 0.43], [0, 0, 0], this.mechanisms);
    this.box([0.09, 0.5, 0.94], this.materials.wood, [tankX - 0.6, tankY, tankZ], [0, 0, 0], this.mechanisms);
    this.box([0.09, 0.5, 0.94], this.materials.wood, [tankX + 0.6, tankY, tankZ], [0, 0, 0], this.mechanisms);
    this.box([1.1, 0.045, 0.76], this.materials.water, [tankX, tankY + 0.17, tankZ], [0, 0, 0], this.mechanisms);

    this.box([1.48, 0.08, 0.36], this.materials.woodDark, [-1.03, 4.73, 0.25], [0, 0, 0], this.mechanisms);
    this.box([1.48, 0.16, 0.055], this.materials.wood, [-1.03, 4.81, 0.06], [0, 0, 0], this.mechanisms);
    this.box([1.48, 0.16, 0.055], this.materials.wood, [-1.03, 4.81, 0.44], [0, 0, 0], this.mechanisms);
    this.box([1.4, 0.035, 0.27], this.materials.water, [-1.03, 4.8, 0.25], [0, 0, 0], this.mechanisms);

    this.beamBetween([-0.3, 4.76, 0.25], [-0.22, 4.5, 0.25], 0.085, this.materials.bronze, this.mechanisms);
    this.beamBetween([-0.22, 4.5, 0.25], [-0.22, 3.88, 0.25], 0.022, this.materials.waterBright, this.mechanisms);

    this.box([3.45, 0.18, 1.5], this.materials.woodDark, [-1.25, 0.82, 0.25], [0, 0, 0], this.mechanisms);
    this.box([3.14, 0.045, 1.2], this.materials.water, [-1.25, 0.94, 0.25], [0, 0, 0], this.mechanisms);
    this.ripples = [];
    for (let index = 0; index < 3; index += 1) {
      const ripple = this.torus(
        0.26 + index * 0.2,
        0.008,
        new THREE.MeshBasicMaterial({
          color: 0x77e7ea,
          transparent: true,
          opacity: 0.2,
          depthWrite: false
        }),
        [-0.55, 0.975, 0.25],
        [Math.PI / 2, 0, 0],
        this.mechanisms
      );
      this.ripples.push(ripple);
    }
  }

  createWheelVisual() {
    const group = new THREE.Group();
    this.mechanisms.add(group);

    for (const z of [-0.26, 0.26]) {
      this.torus(1.34, 0.06, this.materials.woodLight, [0, 0, z], [0, 0, 0], group);
    }
    this.torus(1.43, 0.026, this.materials.bronze, [0, 0, 0.31], [0, 0, 0], group);
    this.torus(1.43, 0.026, this.materials.bronze, [0, 0, -0.31], [0, 0, 0], group);
    this.cylinder(0.2, 0.2, 0.9, this.materials.bronze, [0, 0, 0], [Math.PI / 2, 0, 0], group, 20);

    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * TAU;
      const spoke = this.box(
        [0.075, 1.17, 0.075],
        this.materials.woodLight,
        [Math.cos(angle) * 0.64, Math.sin(angle) * 0.64, 0.23],
        [0, 0, angle - Math.PI / 2],
        group
      );
      spoke.castShadow = true;

      const bucket = new THREE.Group();
      bucket.position.set(Math.cos(angle) * 1.22, Math.sin(angle) * 1.22, 0);
      bucket.rotation.z = angle + Math.PI / 2;
      group.add(bucket);
      this.box([0.42, 0.07, 0.55], this.materials.woodDark, [0, -0.1, 0], [0, 0, 0], bucket);
      this.box([0.42, 0.22, 0.055], this.materials.wood, [0, 0, 0.25], [0, 0, 0], bucket);
      this.box([0.42, 0.22, 0.055], this.materials.wood, [0, 0, -0.25], [0, 0, 0], bucket);
      this.box([0.055, 0.22, 0.55], this.materials.wood, [-0.19, 0, 0], [0, 0, 0], bucket);
      this.box([0.055, 0.22, 0.55], this.materials.wood, [0.19, 0, 0], [0, 0, 0], bucket);
    }

    this.addMesh(createGearGeometry(0.72, 24, 0.12), this.materials.bronze, [0, 0, 0.55], [0, 0, 0], group);
    this.addMesh(createGearGeometry(0.98, 12, 0.08), this.materials.iron, [0, 0, 0.43], [0, 0, 0], group);
    this.torus(0.28, 0.035, this.materials.gold, [0, 0, 0.64], [0, 0, 0], group);
    mergeMeshesByMaterial(group, true);
    return group;
  }

  createAnchorVisual() {
    const group = new THREE.Group();
    this.mechanisms.add(group);
    this.box([1.34, 0.1, 0.13], this.materials.woodLight, [0, 0, 0], [0, 0, 0], group);
    this.box([1.16, 0.025, 0.15], this.materials.gold, [0, 0.06, 0], [0, 0, 0], group);
    for (const side of [-1, 1]) {
      this.box(
        [0.16, 0.4, 0.16],
        this.materials.bronze,
        [side * 0.5, -0.27, 0],
        [0, 0, side * 0.24],
        group
      );
      this.box(
        [0.22, 0.08, 0.2],
        this.materials.gold,
        [side * 0.55, -0.45, 0],
        [0, 0, side * 0.24],
        group
      );
    }
    this.cylinder(0.12, 0.12, 0.24, this.materials.gold, [0.7, 0.04, 0], [Math.PI / 2, 0, 0], group, 16);
    this.cylinder(0.11, 0.11, 0.28, this.materials.bronze, [0, 0, 0], [Math.PI / 2, 0, 0], group, 16);
    mergeMeshesByMaterial(group, true);
    return group;
  }

  createGearVisual(specification) {
    const group = new THREE.Group();
    this.mechanisms.add(group);
    this.addMesh(
      createGearGeometry(specification.radius, specification.teeth, 0.13),
      this.materials.bronze,
      [0, 0, 0],
      [0, 0, 0],
      group
    );
    this.torus(specification.radius * 0.7, 0.022, this.materials.gold, [0, 0, 0.085], [0, 0, 0], group);
    this.cylinder(
      specification.radius * 0.17,
      specification.radius * 0.17,
      0.25,
      this.materials.iron,
      [0, 0, 0],
      [Math.PI / 2, 0, 0],
      group,
      16
    );
    for (let index = 0; index < 6; index += 1) {
      const angle = (index / 6) * TAU;
      this.box(
        [specification.radius * 0.09, specification.radius * 0.58, 0.07],
        this.materials.bronze,
        [Math.cos(angle) * specification.radius * 0.43, Math.sin(angle) * specification.radius * 0.43, 0],
        [0, 0, angle - Math.PI / 2],
        group
      );
    }
    mergeMeshesByMaterial(group, true);
    return group;
  }

  createUpperDrive() {
    this.mechanisms.add(this.shaftGroup);
    this.cylinder(0.06, 0.06, 0.92, this.materials.bronze, [0, 0.34, 0], [0, 0, 0], this.shaftGroup, 12);
    this.cylinder(0.17, 0.17, 0.08, this.materials.gold, [0, -0.08, 0], [0, 0, 0], this.shaftGroup, 16);

    this.mechanisms.add(this.globeGroup);
    this.addMesh(
      new THREE.SphereGeometry(0.76, 24, 16),
      new THREE.MeshBasicMaterial({
        color: 0x9fc9c7,
        wireframe: true,
        transparent: true,
        opacity: 0.17,
        depthWrite: false
      }),
      [0, 0, 0],
      [0, 0, 0],
      this.globeGroup
    );
    this.torus(0.94, 0.028, this.materials.gold, [0, 0, 0], [0.38, 0.12, 0], this.globeGroup);
    this.torus(0.82, 0.018, this.materials.bronze, [0, 0, 0], [Math.PI / 2, 0, 0], this.globeGroup);
    this.cylinder(0.022, 0.022, 2.12, this.materials.gold, [0, 0, 0], [0, 0, 0], this.globeGroup, 8);

    for (let index = 0; index < 34; index += 1) {
      const y = 1 - (index / 33) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = index * 2.399963;
      this.addMesh(
        new THREE.SphereGeometry(index % 5 === 0 ? 0.035 : 0.022, 8, 6),
        this.materials.star,
        [Math.cos(theta) * radius * 0.78, y * 0.78, Math.sin(theta) * radius * 0.78],
        [0, 0, 0],
        this.globeGroup
      );
    }

    const center = new THREE.Vector3(-0.74, 8.2, -0.16);
    this.torus(1.13, 0.035, this.materials.bronze, center.toArray(), [0, 0, 0], this.mechanisms);
    this.torus(1.13, 0.03, this.materials.bronze, center.toArray(), [Math.PI / 2, 0, 0], this.mechanisms);
    this.torus(1.13, 0.03, this.materials.bronze, center.toArray(), [0, Math.PI / 2, 0], this.mechanisms);
    this.beamBetween([-1.85, 7.05, -0.16], [-0.74, 8.2, -0.16], 0.035, this.materials.woodLight, this.mechanisms);
    this.beamBetween([0.37, 7.05, -0.16], [-0.74, 8.2, -0.16], 0.035, this.materials.woodLight, this.mechanisms);
    mergeMeshesByMaterial(this.shaftGroup, true);
    mergeMeshesByMaterial(this.globeGroup, true);
  }

  createFigure(x, mirrored) {
    const group = new THREE.Group();
    group.position.set(x, 5.83, 1.3);
    this.mechanisms.add(group);
    this.cylinder(0.2, 0.26, 0.5, this.materials.red, [0, 0.28, 0], [0, 0, 0], group, 10);
    this.cylinder(0.12, 0.18, 0.18, this.materials.woodLight, [0, 0.61, 0], [0, 0, 0], group, 10);
    this.addMesh(new THREE.SphereGeometry(0.14, 14, 10), this.materials.woodLight, [0, 0.8, 0], [0, 0, 0], group);
    this.cylinder(0.18, 0.18, 0.05, this.materials.woodDark, [0, 0.93, 0], [0, 0, 0], group, 12);
    this.box([0.1, 0.42, 0.1], this.materials.red, [mirrored ? 0.22 : -0.22, 0.31, 0], [0, 0, mirrored ? -0.18 : 0.18], group);
    mergeMeshesByMaterial(group, true);
    return group;
  }

  createAutomataVisual() {
    this.box([3.25, 0.12, 1.05], this.materials.woodDark, [1.02, 5.7, 1.12], [0, 0, 0], this.mechanisms);
    this.createFigure(0.47, false);
    this.createFigure(1.55, true);

    this.mechanisms.add(this.leftArmGroup);
    this.box([0.085, 0.5, 0.085], this.materials.red, [0, -0.24, 0], [0, 0, 0], this.leftArmGroup);
    this.beamBetween([0, -0.45, 0], [0, -0.72, 0], 0.025, this.materials.woodLight, this.leftArmGroup);
    this.addMesh(new THREE.SphereGeometry(0.075, 10, 8), this.materials.bronze, [0, -0.74, 0], [0, 0, 0], this.leftArmGroup);

    this.mechanisms.add(this.rightArmGroup);
    this.box([0.085, 0.5, 0.085], this.materials.red, [0, -0.24, 0], [0, 0, 0], this.rightArmGroup);
    this.beamBetween([0, -0.45, 0], [0, -0.76, 0], 0.022, this.materials.woodLight, this.rightArmGroup);
    this.addMesh(new THREE.SphereGeometry(0.065, 10, 8), this.materials.woodLight, [0, -0.78, 0], [0, 0, 0], this.rightArmGroup);

    this.mechanisms.add(this.bellGroup);
    const bellPoints = [
      new THREE.Vector2(0.035, 0),
      new THREE.Vector2(0.1, -0.08),
      new THREE.Vector2(0.14, -0.2),
      new THREE.Vector2(0.22, -0.31),
      new THREE.Vector2(0.25, -0.36)
    ];
    this.addMesh(new THREE.LatheGeometry(bellPoints, 20), this.materials.gold, [0, 0, 0], [0, 0, 0], this.bellGroup);
    this.addMesh(new THREE.SphereGeometry(0.045, 10, 8), this.materials.iron, [0, -0.39, 0], [0, 0, 0], this.bellGroup);
    this.beamBetween([-0.34, 6.94, 1.3], [0.03, 6.94, 1.3], 0.035, this.materials.woodDark, this.mechanisms);

    this.cylinder(0.33, 0.33, 0.44, this.materials.red, [2.08, 6.08, 1.3], [Math.PI / 2, 0, 0], this.mechanisms, 24);
    this.cylinder(0.35, 0.35, 0.025, this.materials.paper, [2.08, 6.08, 1.535], [Math.PI / 2, 0, 0], this.mechanisms, 24);
    this.cylinder(0.35, 0.35, 0.025, this.materials.paper, [2.08, 6.08, 1.065], [Math.PI / 2, 0, 0], this.mechanisms, 24);
    this.torus(0.33, 0.018, this.materials.gold, [2.08, 6.08, 1.55], [0, 0, 0], this.mechanisms);
    this.beamBetween([1.76, 5.72, 1.3], [2.08, 5.85, 1.3], 0.035, this.materials.woodDark, this.mechanisms);
    this.beamBetween([2.4, 5.72, 1.3], [2.08, 5.85, 1.3], 0.035, this.materials.woodDark, this.mechanisms);

    this.timeDrumGroup = new THREE.Group();
    this.mechanisms.add(this.timeDrumGroup);
    this.cylinder(0.49, 0.49, 0.38, this.materials.woodDark, [0, 0, 0], [Math.PI / 2, 0, 0], this.timeDrumGroup, 28);
    this.torus(0.49, 0.025, this.materials.gold, [0, 0, 0.21], [0, 0, 0], this.timeDrumGroup);
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * TAU;
      this.box(
        [0.055, 0.14, 0.035],
        this.materials.gold,
        [Math.cos(angle) * 0.4, Math.sin(angle) * 0.4, 0.23],
        [0, 0, angle - Math.PI / 2],
        this.timeDrumGroup
      );
    }
    this.box([0.06, 0.28, 0.06], this.materials.gold, [0.98, 7.48, 1.23], [0, 0, 0], this.mechanisms);
    mergeMeshesByMaterial(this.leftArmGroup, true);
    mergeMeshesByMaterial(this.rightArmGroup, true);
    mergeMeshesByMaterial(this.bellGroup, true);
    mergeMeshesByMaterial(this.timeDrumGroup, true);
  }

  createWaterInstances() {
    this.waterInstances = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.072, 10, 8),
      this.materials.waterBright,
      72
    );
    this.waterInstances.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.waterInstances.count = 0;
    this.waterInstances.frustumCulled = false;
    this.mechanisms.add(this.waterInstances);
  }

  createFlowGraphic() {
    this.flowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.1, 5.04, 0.5),
      new THREE.Vector3(-0.22, 4.55, 0.52),
      new THREE.Vector3(-0.45, 3.55, 0.82),
      new THREE.Vector3(-1.25, 2.7, 0.92),
      new THREE.Vector3(-1.25, 4.18, 0.95),
      new THREE.Vector3(0.92, 3.67, 0.95),
      new THREE.Vector3(0.72, 5.55, 0.95),
      new THREE.Vector3(0.12, 6.18, 0.95),
      new THREE.Vector3(-0.74, 7.75, 0.5),
      new THREE.Vector3(0.98, 6.83, 1.0)
    ]);
    this.flowDots = [];
    for (let index = 0; index < 11; index += 1) {
      const dot = this.addMesh(
        new THREE.SphereGeometry(0.034, 8, 6),
        new THREE.MeshBasicMaterial({
          color: 0xf3cf83,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        }),
        [0, 0, 0],
        [0, 0, 0],
        this.mechanisms
      );
      dot.castShadow = false;
      this.flowDots.push(dot);
    }
  }

  createCameraKeys() {
    this.cameraKeys = [
      { time: 0, position: [10.5, 7.8, 14.5], target: [0, 4.85, 0], fov: 38 },
      { time: 3.8, position: [9.3, 7.3, 13.2], target: [0, 4.75, 0], fov: 38 },
      { time: 5.15, position: [-5.5, 5.25, 7.4], target: [-1.15, 3.35, 0.2], fov: 42 },
      { time: 8.8, position: [-4.6, 4.9, 6.9], target: [-1.05, 3.15, 0.25], fov: 42 },
      { time: 10.0, position: [-4.2, 5.55, 6.4], target: [-1.12, 3.72, 0.45], fov: 40 },
      { time: 13.8, position: [-3.6, 5.2, 6.1], target: [-0.98, 3.62, 0.48], fov: 40 },
      { time: 15.25, position: [5.6, 6.1, 8.6], target: [0.42, 4.62, 0.45], fov: 40 },
      { time: 19.55, position: [4.9, 6.45, 8.0], target: [0.38, 4.95, 0.42], fov: 40 },
      { time: 20.9, position: [5.4, 9.0, 9.2], target: [0.02, 7.42, 0.25], fov: 42 },
      { time: 25.0, position: [4.6, 8.7, 8.4], target: [0.04, 7.5, 0.3], fov: 42 },
      { time: 26.5, position: [9.6, 7.6, 13.6], target: [0, 4.9, 0], fov: 38 },
      { time: 30.0, position: [10.2, 7.9, 14.2], target: [0, 4.9, 0], fov: 38 }
    ];
  }

  updateCamera(time) {
    let left = this.cameraKeys[0];
    let right = this.cameraKeys[this.cameraKeys.length - 1];
    for (let index = 0; index < this.cameraKeys.length - 1; index += 1) {
      if (time >= this.cameraKeys[index].time && time <= this.cameraKeys[index + 1].time) {
        left = this.cameraKeys[index];
        right = this.cameraKeys[index + 1];
        break;
      }
    }
    const span = Math.max(0.001, right.time - left.time);
    const alpha = smoothstep((time - left.time) / span);
    const position = new THREE.Vector3(...left.position).lerp(new THREE.Vector3(...right.position), alpha);
    const target = new THREE.Vector3(...left.target).lerp(new THREE.Vector3(...right.target), alpha);
    position.x += Math.sin(time * 0.34) * 0.055;
    position.y += Math.sin(time * 0.27) * 0.035;
    this.camera.position.copy(position);
    this.camera.fov = THREE.MathUtils.lerp(left.fov, right.fov, alpha);
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(target);
  }

  copyBodyTransform(object, body, offset = null) {
    object.position.copy(vector(body.translation()));
    object.quaternion.copy(body.rotation());
    if (offset) object.position.add(offset);
  }

  sync(physics, time, focusIndex) {
    this.copyBodyTransform(this.wheelGroup, physics.wheelBody);
    this.copyBodyTransform(this.anchorGroup, physics.anchorBody);

    for (const gear of physics.gears) {
      let group = this.gearGroups.get(gear.name);
      if (!group) {
        group = this.createGearVisual(gear);
        this.gearGroups.set(gear.name, group);
      }
      this.copyBodyTransform(group, gear.body);
    }

    this.copyBodyTransform(this.shaftGroup, physics.shaft.body);
    this.copyBodyTransform(this.globeGroup, physics.globe.body);
    this.copyBodyTransform(this.leftArmGroup, physics.leftArm.body);
    this.copyBodyTransform(this.rightArmGroup, physics.rightArm.body);
    this.copyBodyTransform(this.bellGroup, physics.bell.body);
    this.copyBodyTransform(this.timeDrumGroup, physics.timeBody);

    let count = 0;
    for (const particle of physics.waterParticles) {
      if (count >= 72) break;
      this.tempPosition.copy(vector(particle.body.translation()));
      this.tempQuaternion.copy(particle.body.rotation());
      const size = particle.attached ? 1.24 : 0.82;
      this.tempScale.set(size, particle.attached ? 1 : 1.22, size);
      this.tempMatrix.compose(this.tempPosition, this.tempQuaternion, this.tempScale);
      this.waterInstances.setMatrixAt(count, this.tempMatrix);
      count += 1;
    }
    this.waterInstances.count = count;
    this.waterInstances.instanceMatrix.needsUpdate = true;

    for (let index = 0; index < this.flowDots.length; index += 1) {
      const safeTime = Number.isFinite(time) ? time : 0;
      const progress = ((safeTime * 0.085 + index / this.flowDots.length) % 1 + 1) % 1;
      this.flowDots[index].position.copy(this.flowCurve.getPoint(progress));
      const pulse = 0.55 + Math.sin(time * 3.2 + index) * 0.2;
      this.flowDots[index].material.opacity = focusIndex === 3 || focusIndex === 5 ? pulse : pulse * 0.24;
      this.flowDots[index].scale.setScalar(focusIndex === 3 || focusIndex === 5 ? 1.25 : 0.8);
    }

    for (let index = 0; index < this.ripples.length; index += 1) {
      const phase = (time * 0.55 + index / this.ripples.length) % 1;
      this.ripples[index].scale.setScalar(0.7 + phase * 1.6);
      this.ripples[index].material.opacity = (1 - phase) * 0.22;
    }

    this.dust.rotation.y = time * 0.006;
    this.waterLight.intensity = 15 + Math.sin(time * 2.1) * 2 + (focusIndex === 1 ? 8 : 0);
    this.interiorLight.intensity = 31 + Math.sin(time * 0.7) * 2;
    this.skyLight.intensity = 14 + (focusIndex === 4 ? 8 : 0);
  }

  project(position) {
    const projected = new THREE.Vector3(...position).project(this.camera);
    return {
      x: (projected.x * 0.5 + 0.5) * this.width,
      y: (-projected.y * 0.5 + 0.5) * this.height,
      visible: projected.z > -1 && projected.z < 1
    };
  }

  resize() {
    this.width = this.container.clientWidth;
    this.height = this.container.clientHeight;
    this.camera.aspect = this.width / this.height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(this.width, this.height);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  getRenderInfo() {
    return {
      calls: this.renderer.info.render.calls,
      triangles: this.renderer.info.render.triangles
    };
  }
}
