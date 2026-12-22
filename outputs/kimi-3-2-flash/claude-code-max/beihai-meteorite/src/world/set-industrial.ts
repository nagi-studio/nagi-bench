import * as THREE from "three";
import {
  createCncScreen, makeConcreteTexture, makeOfficialDocTexture,
} from "../art/materials";
import { VoxelBatch } from "./voxelBatch";
import { box, glowMat } from "./builders";
import {
  buildCartridge, buildMagazine, buildMeteorRock, buildMeteorSegment, buildPistol,
  propMaterial, worldProp,
} from "../art/props";
import { ParticleField, hash01 } from "../fx/particles";

// ============================================================================
// MILITARY OFFICE FLASHBACK — Chang Weisi's office (cold blue)
// ============================================================================
export interface OfficeSet {
  root: THREE.Group;
  stamp: THREE.Mesh;
  docMesh: THREE.Mesh;
  stampY: number;
}

export function createOfficeSet(): OfficeSet {
  const root = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x344255, roughness: 0.9 });
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x222a36, roughness: 0.95 });
  const deskWood = new THREE.MeshStandardMaterial({ color: 0x2f221c, roughness: 0.6 });

  root.add(box(10, 0.2, 10, floorMat, 0, -0.1, 0, false, true));
  root.add(box(10, 4.5, 0.3, wallMat, 0, 2.25, -4.2, true, true)); // back wall
  root.add(box(0.3, 4.5, 9, wallMat, -4.8, 2.25, 0, true, true)); // left wall (window wall)
  root.add(box(0.3, 4.5, 9, wallMat, 4.8, 2.25, 0, true, true));
  root.add(box(10, 4.5, 0.3, wallMat, 0, 2.25, 4.5, true, true));

  // Large strategic space map on back wall (canvas drawn)
  const mapCanvas = document.createElement("canvas");
  mapCanvas.width = 768; mapCanvas.height = 384;
  const mctx = mapCanvas.getContext("2d")!;
  mctx.fillStyle = "#0c1b2e"; mctx.fillRect(0, 0, 768, 384);
  mctx.strokeStyle = "rgba(90,150,220,0.18)";
  for (let x = 0; x < 768; x += 32) { mctx.beginPath(); mctx.moveTo(x, 0); mctx.lineTo(x, 384); mctx.stroke(); }
  for (let y = 0; y < 384; y += 32) { mctx.beginPath(); mctx.moveTo(0, y); mctx.lineTo(768, y); mctx.stroke(); }
  mctx.fillStyle = "#1d4d5e";
  // simplified continents blocks
  mctx.fillRect(90, 110, 120, 70); mctx.fillRect(120, 180, 60, 90);
  mctx.fillRect(360, 95, 170, 80); mctx.fillRect(400, 175, 70, 90); mctx.fillRect(530, 210, 60, 45);
  // orbit arcs & red trajectory lines
  mctx.strokeStyle = "#d43b32"; mctx.lineWidth = 3;
  mctx.beginPath(); mctx.ellipse(384, 192, 300, 90, -0.18, 0, Math.PI * 2); mctx.stroke();
  mctx.strokeStyle = "#58b0ff"; mctx.lineWidth = 2;
  mctx.beginPath(); mctx.ellipse(384, 192, 240, 130, 0.35, 0, Math.PI * 2); mctx.stroke();
  mctx.fillStyle = "#f0d878";
  mctx.font = 'bold 26px "Noto Sans CJK SC", sans-serif';
  mctx.fillText("太空军 · 战略态势图", 28, 40);
  const mapTex = new THREE.CanvasTexture(mapCanvas);
  mapTex.colorSpace = THREE.SRGBColorSpace;
  root.add(box(3.4, 1.75, 0.06, new THREE.MeshStandardMaterial({ map: mapTex, emissive: 0x0a1c30, emissiveIntensity: 0.6 }), 0, 2.65, -4.02));

  // Flag on right of map (red block + gold star pixels flat)
  root.add(box(0.95, 0.64, 0.03, new THREE.MeshStandardMaterial({ color: 0xa8221c, roughness: 0.9 }), -3.1, 2.7, -4.03));
  root.add(box(0.14, 0.14, 0.02, glowMat(0xe8c448, 0.6), -3.38, 2.88, -4.01));

  // Blinds window on left wall with cold blue slats
  const winGlow = box(0.05, 2.6, 3.2, new THREE.MeshBasicMaterial({ color: 0x6ba4e8 }), -4.63, 2.5, 0.5);
  root.add(winGlow);
  const blindMat = new THREE.MeshStandardMaterial({ color: 0x2a3444, roughness: 0.7 });
  for (let y = 1.25; y < 3.8; y += 0.16) root.add(box(0.06, 0.07, 3.2, blindMat, -4.56, y, 0.5));

  // Heavy desk
  root.add(box(2.6, 0.1, 1.25, deskWood, 0, 0.8, 0, true, true));
  root.add(box(0.5, 0.76, 1.1, deskWood, -0.95, 0.38, 0, true, true));
  root.add(box(0.5, 0.76, 1.1, deskWood, 0.95, 0.38, 0, true, true));
  root.add(box(1.4, 0.45, 0.06, deskWood, 0, 0.5, -0.55));
  // table phone & pen holder
  root.add(box(0.32, 0.14, 0.24, new THREE.MeshStandardMaterial({ color: 0x161b22 }), -0.9, 0.92, -0.3));
  root.add(box(0.1, 0.16, 0.1, new THREE.MeshStandardMaterial({ color: 0x3c2a1a }), 0.95, 0.93, -0.35));

  // Official red-header document flat on desk facing Zhang (+Z side readable from -Z? place rotated toward Zhang)
  const docTex = makeOfficialDocTexture();
  const docMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.58),
    new THREE.MeshStandardMaterial({ map: docTex, roughness: 0.9 }),
  );
  docMesh.rotation.x = -Math.PI / 2;
  docMesh.rotation.z = Math.PI * 0.12;
  docMesh.position.set(0.12, 0.858, 0.12);
  root.add(docMesh);
  // extra stack of files
  root.add(box(0.4, 0.04, 0.55, new THREE.MeshStandardMaterial({ color: 0xd8d0bc }), -0.42, 0.87, -0.05));

  // Official red stamp held by Chang
  const stamp = box(0.09, 0.12, 0.09, new THREE.MeshStandardMaterial({ color: 0x8c1e18, roughness: 0.5 }), 0, 0, 0, true, true);
  const stampHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 0.05), new THREE.MeshStandardMaterial({ color: 0x3c2416 }),);
  stampHandle.position.y = 0.09;
  stamp.add(stampHandle);
  root.add(stamp);

  // Cold blue lights (blinds cast striped shadows across office!)
  root.add(new THREE.HemisphereLight(0x7396c4, 0x131a26, 0.55));
  const windowKey = new THREE.SpotLight(0x7bb2ff, 85, 18, 0.75, 0.35, 1.4);
  windowKey.position.set(-4.2, 3.6, -0.5);
  windowKey.target.position.set(0.8, 0.8, 0.4);
  windowKey.castShadow = true;
  windowKey.shadow.mapSize.set(1024, 1024);
  windowKey.shadow.bias = -0.0008;
  root.add(windowKey, windowKey.target);
  const deskFill = new THREE.PointLight(0xcfe2ff, 10, 10, 1.4);
  deskFill.position.set(0.4, 2.35, 1.2);
  root.add(deskFill);
  // ceiling fluorescent panel light above desk
  root.add(box(1.4, 0.06, 0.5, glowMat(0xdcecff, 1.4), 0, 4.3, 0.4));
  const topPanel = new THREE.SpotLight(0xd8e8ff, 15, 12, 0.9, 0.7, 1.4);
  topPanel.position.set(0, 4.2, 0.4);
  topPanel.target.position.set(0, 0.8, -0.5);
  root.add(topPanel, topPanel.target);

  return { root, stamp, docMesh, stampY: 0.88 };
}

// ============================================================================
// MODEL WORKSHOP — CNC machine & machining bay
// ============================================================================
export interface WorkshopSet {
  root: THREE.Group;
  cutter: THREE.Group;
  spindleHead: THREE.Group;
  cncScreen: ReturnType<typeof createCncScreen>;
  viseRock: THREE.Group;
  rodPiece: THREE.Mesh;
  specialTool: THREE.Group;
  toolBag: THREE.Group;
  vial: THREE.Mesh;
  trayPieces: THREE.InstancedMesh;
  debrisPile: THREE.Group;
  sparks: ParticleField;
  mist: ParticleField;
  taskLight: THREE.PointLight;
}

export function createWorkshopSet(): WorkshopSet {
  const root = new THREE.Group();
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x3c444e, roughness: 0.7, metalness: 0.1 });
  root.add(box(34, 0.2, 30, floorMat, 0, -0.1, 0, false, true));

  // yellow safety floor markings (flat strips)
  const yelMat = new THREE.MeshStandardMaterial({ color: 0xb89a34, roughness: 0.8 });
  root.add(box(0.12, 0.01, 9, yelMat, -3.6, 0.005, 0));
  root.add(box(0.12, 0.01, 9, yelMat, 3.6, 0.005, 0));
  root.add(box(7.2, 0.01, 0.12, yelMat, 0, 0.005, 4.5));

  // Walls & tall windows showing blue evening
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x4b545f, roughness: 0.88 });
  root.add(box(34, 10, 0.4, wallMat, 0, 5, -14, true, true));
  root.add(box(0.4, 10, 28, wallMat, -17, 5, 0, true, true));
  root.add(box(0.4, 10, 28, wallMat, 17, 5, 0, true, true));
  root.add(box(34, 0.5, 28, new THREE.MeshStandardMaterial({ color: 0x2b323a }), 0, 9.5, 0));

  const winMat = new THREE.MeshBasicMaterial({ color: 0x3f6694 });
  for (let i = 0; i < 7; i++) {
    root.add(box(3.2, 2.2, 0.05, winMat, -12 + i * 4, 7.2, -13.76));
  }
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x2e363f, roughness: 0.5, metalness: 0.6 });
  const trussBatch = new VoxelBatch();
  for (let z = -12; z <= 12; z += 6) {
    trussBatch.add(0, 8.9, z, 33, 0.25, 0.25, 0x303841);
    trussBatch.add(0, 8.3, z, 33, 0.2, 0.2, 0x303841);
    for (let x = -15; x <= 15; x += 2.5) trussBatch.add(x, 8.6, z, 0.12, 0.7, 0.12, 0x303841);
  }
  root.add(trussBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.4 })));

  // Background silent lathes & millers in shadow
  const bgBatch = new VoxelBatch();
  for (const [mx, mz] of [[-10, -8], [-5.5, -9], [8.5, -8.5], [12, -3], [-12, 4]]) {
    bgBatch.add(mx, 0.6, mz, 3.2, 1.2, 1.4, 0x323c46);
    bgBatch.add(mx - 1.1, 1.55, mz, 0.9, 0.8, 1.1, 0x3c4854);
    bgBatch.add(mx, 1.25, mz, 2.4, 0.15, 0.5, 0x5d6874);
    bgBatch.add(mx + 1.0, 1.65, mz, 0.55, 0.85, 0.9, 0x3c4854);
  }
  root.add(bgBatch.build(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.4 })));

  // ---------------- Hero CNC machine ----------------
  const cnc = new THREE.Group();
  cnc.position.set(0, 0, -1);
  cnc.scale.setScalar(1.18);
  root.add(cnc);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x566575, roughness: 0.45, metalness: 0.4 });
  const bedMat = new THREE.MeshStandardMaterial({ color: 0x262e38, roughness: 0.4, metalness: 0.65 });
  // machine base & bed
  cnc.add(box(4.2, 0.85, 2.3, bodyMat, 0, 0.425, 0, true, true));
  cnc.add(box(3.4, 0.16, 1.5, bedMat, 0, 0.93, -0.05, true, true));
  // back column & overhead bridge
  cnc.add(box(4.2, 3.1, 0.8, bodyMat, 0, 2.4, -0.8, true, true));
  // side shields (partially open front for visibility!)
  cnc.add(box(0.55, 2.5, 1.6, bodyMat, -1.85, 2.15, 0.25, true, true));
  cnc.add(box(0.55, 2.5, 1.6, bodyMat, 1.85, 2.15, 0.25, true, true));
  cnc.add(box(4.2, 0.35, 2.3, bodyMat, 0, 3.55, 0, true, true));
  // sliding glass/steel splash door half-open to the left (shows cut bay clearly)
  cnc.add(box(1.5, 2.2, 0.06, new THREE.MeshStandardMaterial({ color: 0x5c788c, transparent: true, opacity: 0.22, roughness: 0.15 }), -1.15, 2.1, 1.08, false, false));

  // Spindle head (moves along X and Z) + spinning cutter
  const spindleHead = new THREE.Group();
  spindleHead.position.set(0, 2.35, 0.0);
  spindleHead.add(box(0.7, 0.95, 0.65, new THREE.MeshStandardMaterial({ color: 0x788692, roughness: 0.4, metalness: 0.6 }), 0, 0.3, -0.1, true, true));
  spindleHead.add(box(0.28, 0.45, 0.28, bedMat, 0, -0.3, 0));
  // cutting disc (diamond blade — voxel octagon disc in XZ plane so its edge cuts horizontally? Put disc in YZ plane rotating around X axis: visible from +Z front!)
  const discBatch = new VoxelBatch();
  for (let y = -5; y <= 5; y++) {
    for (let z = -5; z <= 5; z++) {
      if (y * y + z * z > 27) continue;
      discBatch.add(0, y * 0.045, z * 0.045, 0.03, 0.045, 0.045, (y + z) % 2 === 0 ? 0xb8c2cc : 0x8c96a2);
    }
  }
  const cutter = new THREE.Group();
  cutter.add(discBatch.build(propMaterial(0.35, 0.8)));
  // hub block to make rotation readable
  cutter.add(box(0.06, 0.14, 0.14, new THREE.MeshStandardMaterial({ color: 0xb85c28, metalness: 0.5, roughness: 0.4 }), 0, 0, 0));
  cutter.position.set(0, -0.72, 0);
  spindleHead.add(cutter);
  cnc.add(spindleHead);

  // Vise & iron meteorite being machined
  const viseMat = new THREE.MeshStandardMaterial({ color: 0x3b444f, roughness: 0.35, metalness: 0.8 });
  cnc.add(box(0.9, 0.18, 0.65, viseMat, 0, 1.09, 0.0, true, true)); // vise base on bed (cnc y offset)
  const viseJawL = box(0.14, 0.2, 0.62, viseMat, -0.28, 1.26, 0, true, true);
  const viseJawR = box(0.14, 0.2, 0.62, viseMat, 0.28, 1.26, 0, true, true);
  cnc.add(viseJawL, viseJawR);

  const viseRock = new THREE.Group();
  const rockA = buildMeteorRock(2.2, 77, false);
  worldProp(rockA, 1.0);
  rockA.scale.setScalar(0.055); // ~24cm block? buildMeteorRock span~5.3 -> 5.3*0.055 = 0.29m — size down:
  rockA.scale.setScalar(0.028); // ~15cm apple-sized iron meteorite!
  viseRock.add(rockA);
  viseRock.position.set(0, 1.28, 0);
  cnc.add(viseRock);

  // pencil-thick round rod being cut (grows down / feeds out)
  const rodPiece = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.42, 0.045),
    new THREE.MeshStandardMaterial({ color: 0x4d535d, metalness: 0.65, roughness: 0.35 }),
  );
  rodPiece.position.set(0.0, 1.35, 0.0);
  cnc.add(rodPiece);

  // Special stone-cutting tool (removable cutter head on tool post on side of bed)
  const specialTool = new THREE.Group();
  const toolShank = box(0.12, 0.1, 0.45, new THREE.MeshStandardMaterial({ color: 0x8a939e, metalness: 0.8, roughness: 0.3 }), 0, 0, 0, true, true);
  specialTool.add(toolShank);
  specialTool.add(box(0.13, 0.06, 0.09, new THREE.MeshStandardMaterial({ color: 0xd8c878, metalness: 0.7, roughness: 0.2 }), 0, 0.05, 0.18));
  specialTool.position.set(1.35, 1.35, -0.9); // world coords on bed rim (root child)
  root.add(specialTool);

  // CNC control pendant with live screen
  const cncScreen = createCncScreen();
  const panelGroup = new THREE.Group();
  panelGroup.position.set(2.35, 2.05, 1.15);
  panelGroup.rotation.y = -0.45;
  cnc.add(box(0.1, 0.12, 0.9, bodyMat, -0.3, 0.6, -0.5));
  panelGroup.add(box(0.68, 0.56, 0.1, bedMat, 0, 0, 0));
  const scrMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.42), new THREE.MeshBasicMaterial({ map: cncScreen.tex, color: new THREE.Color(1.25, 1.25, 1.25) }));
  scrMesh.position.set(0, 0.02, 0.055);
  panelGroup.add(scrMesh);
  // colored buttons below
  for (let b = 0; b < 5; b++) {
    panelGroup.add(box(0.05, 0.03, 0.02, glowMat(b === 4 ? 0xff4a2a : 0x48d8ff, 1.2), -0.2 + b * 0.1, -0.22, 0.055));
  }
  cnc.add(panelGroup);

  // Stainless inspection side-table with 36 finished cylinders tray
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x9aa6b2, metalness: 0.8, roughness: 0.28 });
  root.add(box(2.2, 0.06, 1.0, tableMat, 3.6, 0.88, 1.2, true, true));
  for (const sx of [2.65, 4.55]) for (const sz of [0.8, 1.6]) root.add(box(0.07, 0.88, 0.07, tableMat, sx, 0.44, sz));
  // black inspection tray
  root.add(box(0.95, 0.03, 0.62, new THREE.MeshStandardMaterial({ color: 0x16191e, roughness: 0.8 }), 3.5, 0.92, 1.2, false, true));
  // 36 small cylinders in 6x6 grid (InstancedMesh, scaled 0..1 by count)
  const cylGeo = new THREE.BoxGeometry(0.045, 0.075, 0.045);
  // octagonal-ish look via 2 crossed boxes? Single box per cylinder is clean voxel style:
  const trayPieces = new THREE.InstancedMesh(
    cylGeo,
    new THREE.MeshStandardMaterial({ color: 0x4d535c, metalness: 0.6, roughness: 0.38 }),
    36,
  );
  trayPieces.castShadow = true;
  root.add(trayPieces);

  // Dark canvas tool bag & glass debris vial on side table
  const toolBag = new THREE.Group();
  toolBag.position.set(4.12, 0.91, 1.32);
  const bagMat = new THREE.MeshStandardMaterial({ color: 0x2b3128, roughness: 0.95 });
  toolBag.add(box(0.48, 0.24, 0.28, bagMat, 0, 0.12, 0, true, true));
  toolBag.add(box(0.46, 0.03, 0.27, new THREE.MeshStandardMaterial({ color: 0x1d221b }), 0, 0.26, 0.08));
  toolBag.add(box(0.03, 0.12, 0.03, bagMat, -0.1, 0.32, 0));
  toolBag.add(box(0.03, 0.12, 0.03, bagMat, 0.1, 0.32, 0));
  toolBag.add(box(0.23, 0.03, 0.03, bagMat, 0, 0.38, 0));
  root.add(toolBag);

  const vial = box(0.055, 0.11, 0.055, new THREE.MeshStandardMaterial({ color: 0xd8eef8, transparent: true, opacity: 0.38, roughness: 0.12 }), 3.0, 0.965, 1.1);
  const vialDust = box(0.042, 0.03, 0.042, new THREE.MeshStandardMaterial({ color: 0x5c6068, roughness: 0.6, metalness: 0.4 }), 0, -0.03, 0);
  vial.add(vialDust);
  root.add(vial);

  // Fine metallic debris pile on side table for sweeping into vial
  const debrisPile = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const sz = 0.008 + (i % 4) * 0.002;
    const m = new THREE.Mesh(new THREE.BoxGeometry(sz, sz * 0.8, sz), new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? 0x8d96a2 : 0x4e545d, roughness: 0.5, metalness: 0.6 }));
    m.position.set(3.15 + Math.sin(i * 2.3) * 0.05, 0.915 + (i % 3) * 0.003, 1.12 + Math.cos(i * 1.7) * 0.04);
    m.rotation.y = i;
    debrisPile.add(m);
  }
  root.add(debrisPile);

  // Particles: cutting sparks & coolant mist
  const sparks = new ParticleField(260, "add");
  root.add(sparks.mesh);
  const mist = new ParticleField(120, "alpha");
  root.add(mist.mesh);

  // ---------------- Workshop lighting ----------------
  root.add(new THREE.HemisphereLight(0x6b8cb8, 0x141a22, 0.38));
  // twilight blue shafts from high windows
  const windowLight = new THREE.DirectionalLight(0x5b8fd6, 1.1);
  windowLight.position.set(-6, 12, -16);
  root.add(windowLight);
  // main pool of cool white light over the active CNC machine
  const mainSpot = new THREE.SpotLight(0xc4deff, 90, 22, 0.68, 0.55, 1.5);
  mainSpot.position.set(0, 7.8, 2.4);
  mainSpot.target.position.set(0, 1.0, -1.0);
  mainSpot.castShadow = true;
  mainSpot.shadow.mapSize.set(1024, 1024);
  mainSpot.shadow.bias = -0.0006;
  root.add(mainSpot, mainSpot.target);
  // warm internal machine task lamp in cutting bay
  const taskLight = new THREE.PointLight(0xffc078, 3.2, 6, 1.6);
  taskLight.position.set(0.2, 2.3, -0.2);
  root.add(taskLight);
  // side table inspection light
  const sideSpot = new THREE.SpotLight(0xd8ecff, 45, 14, 0.6, 0.6, 1.5);
  sideSpot.position.set(3.6, 5.2, 1.6);
  sideSpot.target.position.set(3.5, 0.9, 1.2);
  root.add(sideSpot, sideSpot.target);
  // cyan screen spill
  const scrLight = new THREE.PointLight(0x38c8ff, 5, 5, 1.6);
  scrLight.position.set(2.5, 2.0, -0.1);
  root.add(scrLight);

  return {
    root, cutter, spindleHead, cncScreen, viseRock, rodPiece, specialTool,
    toolBag, vial, trayPieces, debrisPile, sparks, mist, taskLight,
  };
}

// ============================================================================
// BASEMENT — clandestine workshop & ballistic test room
// ============================================================================
export interface BasementSet {
  root: THREE.Group;
  cartridges: Array<{ group: THREE.Group; head: THREE.Object3D; meteorHead: THREE.Object3D }>;
  tableTopY: number;
  tableCenter: THREE.Vector3;
  pistolProp: { group: THREE.Group; slide: THREE.Mesh };
  magProp: THREE.Group;
  bundleGroup: THREE.Group;
  bundleFlapL: THREE.Mesh;
  bundleFlapR: THREE.Mesh;
  bundleMeat: THREE.Mesh;
  holeMarks: THREE.Mesh[];
  ammoBox: THREE.Group;
  ammoBoxLid: THREE.Group;
  lampLight: THREE.SpotLight;
  muzzleLight: THREE.PointLight;
  doorSpill: THREE.PointLight;
  palmLight: THREE.PointLight;
  doorGroup: THREE.Group;
  smoke: ParticleField;
}

export function createBasementSet(): BasementSet {
  const root = new THREE.Group();
  const concTex = makeConcreteTexture();
  concTex.wrapS = concTex.wrapT = THREE.RepeatWrapping;
  concTex.repeat.set(2, 1);
  const wallMat = new THREE.MeshStandardMaterial({ map: concTex, roughness: 0.96 });
  const floorMat = new THREE.MeshStandardMaterial({ color: 0x34383d, roughness: 0.85 });

  root.add(box(7.6, 0.2, 8.6, floorMat, 0, -0.1, 0, false, true));
  root.add(box(7.6, 2.9, 0.3, wallMat, 0, 1.45, -4.2, true, true)); // north back wall
  root.add(box(7.6, 2.9, 0.3, wallMat, 0, 1.45, 4.2, true, true));
  root.add(box(0.3, 2.9, 8.4, wallMat, -3.8, 1.45, 0, true, true));
  root.add(box(0.3, 2.9, 8.4, wallMat, 3.8, 1.45, 0, true, true));
  root.add(box(7.6, 0.2, 8.6, wallMat, 0, 2.85, 0)); // low ceiling!

  // ceiling pipes & conduit boxes (VoxelBatch)
  const pipeBatch = new VoxelBatch();
  for (const px of [-2.2, -1.85, 2.4]) {
    pipeBatch.add(px, 2.65, 0, 0.11, 0.11, 8.2, 0x3a3f45);
    for (let z = -3.6; z <= 3.6; z += 1.6) pipeBatch.add(px, 2.75, z, 0.16, 0.12, 0.08, 0x282c31);
  }
  pipeBatch.add(0, 2.6, -3.95, 6.5, 0.08, 0.08, 0x454b52);
  root.add(pipeBatch.build(propMaterial(0.6, 0.5)));

  // Heavy steel basement door on north-west wall corner (x = -2.4, z = -4.0)
  const doorFrame = box(1.25, 2.15, 0.2, new THREE.MeshStandardMaterial({ color: 0x2a3038 }), -2.4, 1.08, -4.04);
  root.add(doorFrame);
  const doorGroup = new THREE.Group();
  doorGroup.position.set(-2.98, 0, -3.95);
  doorGroup.add(box(1.08, 2.0, 0.1, new THREE.MeshStandardMaterial({ color: 0x4b535e, roughness: 0.5, metalness: 0.6 }), 0.54, 1.04, 0, true, true));
  doorGroup.add(box(0.24, 0.05, 0.12, new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.85 }), 0.9, 1.05, 0.08));
  root.add(doorGroup);
  // bright cool corridor strip behind door (seen briefly when opened at exit)
  root.add(box(1.1, 2.0, 0.05, glowMat(0x6f9fd8, 1.5), -2.4, 1.05, -4.25));

  // Worktable: 1.8m x 0.85m, top y = 0.88
  const tableTopY = 0.88;
  const tableCenter = new THREE.Vector3(0.25, tableTopY, -1.3);
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4a3829, roughness: 0.75 });
  const metalLeg = new THREE.MeshStandardMaterial({ color: 0x3d454e, metalness: 0.7, roughness: 0.4 });
  root.add(box(1.8, 0.08, 0.85, woodMat, tableCenter.x, tableTopY - 0.04, tableCenter.z, true, true));
  for (const sx of [-0.8, 0.8]) for (const sz of [-0.35, 0.35]) root.add(box(0.06, tableTopY - 0.08, 0.06, metalLeg, tableCenter.x + sx, (tableTopY - 0.08) / 2, tableCenter.z + sz, true, true));
  // black anti-slip rubber mat
  root.add(box(1.05, 0.012, 0.55, new THREE.MeshStandardMaterial({ color: 0x191c20, roughness: 0.95 }), tableCenter.x - 0.12, tableTopY + 0.006, tableCenter.z));

  // Hanging single caged bulb above table
  const lampX = tableCenter.x, lampZ = tableCenter.z;
  root.add(box(0.02, 0.9, 0.02, new THREE.MeshStandardMaterial({ color: 0x181818 }), lampX, 2.35, lampZ));
  root.add(box(0.22, 0.14, 0.22, metalLeg, lampX, 1.88, lampZ));
  root.add(box(0.09, 0.13, 0.09, glowMat(0xffcb7a, 3.5), lampX, 1.78, lampZ));

  // 36 caseless cartridges laid out on mat (6x6 grid)
  const cartridges: Array<{ group: THREE.Group; head: THREE.Object3D; meteorHead: THREE.Object3D }> = [];
  for (let i = 0; i < 36; i++) {
    const c = buildCartridge(false);
    worldProp(c.group, 0.85);
    const mh = buildMeteorSegment(0.85);
    mh.position.y = 0.46;
    c.group.add(mh);
    mh.visible = false;
    root.add(c.group);
    cartridges.push({ group: c.group, head: c.head, meteorHead: mh });
  }

  // Pistol & magazine props on table (also used for staging on table when not in hands)
  const pistolProp = buildPistol();
  worldProp(pistolProp.group, 1.0);
  root.add(pistolProp.group);
  const magProp = buildMagazine();
  worldProp(magProp, 1.0);
  root.add(magProp);

  // Ammo box for the remaining 32 rounds (olive steel box with hinged lid)
  const ammoBox = new THREE.Group();
  const boxMat = new THREE.MeshStandardMaterial({ color: 0x3f4a33, roughness: 0.5, metalness: 0.5 });
  ammoBox.position.set(tableCenter.x + 0.68, tableTopY, tableCenter.z - 0.05);
  ammoBox.add(box(0.34, 0.16, 0.2, boxMat, 0, 0.08, 0, true, true));
  ammoBox.add(box(0.31, 0.01, 0.17, new THREE.MeshStandardMaterial({ color: 0x1e2418 }), 0, 0.14, 0));
  const ammoBoxLid = new THREE.Group();
  ammoBoxLid.position.set(0, 0.16, -0.1);
  ammoBoxLid.add(box(0.35, 0.03, 0.21, boxMat, 0, 0.015, 0.1, true, true));
  ammoBox.add(ammoBoxLid);
  // brass latches
  ammoBox.add(box(0.04, 0.05, 0.02, new THREE.MeshStandardMaterial({ color: 0xb89648, metalness: 0.8 }), -0.08, 0.14, 0.105));
  ammoBox.add(box(0.04, 0.05, 0.02, new THREE.MeshStandardMaterial({ color: 0xb89648, metalness: 0.8 }), 0.08, 0.14, 0.105));
  root.add(ammoBox);

  // Corner ballistic bundle: spacesuit fabric + sponge + plastic tubing + raw beef inside, on wooden crate
  const cratePos = new THREE.Vector3(-2.15, 0, -3.2);
  root.add(box(0.65, 0.48, 0.65, new THREE.MeshStandardMaterial({ color: 0x5a4128, roughness: 0.85 }), cratePos.x, 0.24, cratePos.z, true, true));
  const bundleGroup = new THREE.Group();
  bundleGroup.position.set(cratePos.x, 0.48 + 0.17, cratePos.z);
  // inner beef block
  const bundleMeat = box(0.42, 0.26, 0.42, new THREE.MeshStandardMaterial({ color: 0x8c201c, roughness: 0.42 }), 0, 0, 0, true, true);
  bundleGroup.add(bundleMeat);
  // fat marbling specks on meat
  const fatMat = new THREE.MeshStandardMaterial({ color: 0xd8b2a6, roughness: 0.5 });
  bundleMeat.add(box(0.18, 0.04, 0.12, fatMat, 0.06, 0.135, 0.05));
  bundleMeat.add(box(0.12, 0.05, 0.15, fatMat, -0.1, 0.135, -0.06));
  // sponge insulation side (yellowish tan)
  bundleGroup.add(box(0.5, 0.24, 0.5, new THREE.MeshStandardMaterial({ color: 0xbfae7c, roughness: 0.95 }), 0, 0.04, -0.04));
  // plastic tubes running around bundle (grey translucent-ish blocks)
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x9fb2be, roughness: 0.3 });
  bundleGroup.add(box(0.54, 0.045, 0.045, tubeMat, 0, 0.06, 0.24));
  bundleGroup.add(box(0.54, 0.045, 0.045, tubeMat, 0, -0.06, 0.24));
  bundleGroup.add(box(0.045, 0.28, 0.045, tubeMat, 0.24, 0, 0.24));

  // outer spacesuit fabric wraps: left & right flaps that open when cut
  const fabricMat = new THREE.MeshStandardMaterial({ color: 0xd9dee3, roughness: 0.85 });
  const bundleFlapL = box(0.26, 0.38, 0.54, fabricMat, -0.13, 0.02, 0.01, true, true);
  const bundleFlapR = box(0.26, 0.38, 0.54, fabricMat, 0.13, 0.02, 0.01, true, true);
  // front facing side: place flaps on front (+Z) half so cut opens forward flaps
  bundleFlapL.position.set(-0.14, 0.06, 0.15);
  bundleFlapR.position.set(0.14, 0.06, 0.15);
  bundleGroup.add(bundleFlapL, bundleFlapR);

  // 5 bullet holes on front face (visible after shots)
  const holeMarks: THREE.Mesh[] = [];
  const holeOffsets: Array<[number, number]> = [[-0.14, 0.12], [-0.04, 0.05], [0.08, 0.15], [0.15, -0.01], [-0.08, -0.05]];
  for (const [hx, hy] of holeOffsets) {
    const h = new THREE.Group();
    const hole = box(0.034, 0.034, 0.012, new THREE.MeshBasicMaterial({ color: 0x0c0a09 }), hx, hy, 0.431);
    const scorch = box(0.062, 0.058, 0.008, new THREE.MeshStandardMaterial({ color: 0x48433e, roughness: 1 }), hx, hy, 0.424);
    bundleGroup.add(scorch, hole);
    holeMarks.push(hole, scorch);
  }
  // group pairs so holeMarks visibility toggling sets pairs:
  // (we toggle visibility in pairs [2i, 2i+1])
  root.add(bundleGroup);

  // Smoke & dust particle field (in-room smoke from gunshots + muzzle flash voxel tongues!)
  const smoke = new ParticleField(320, "alpha");
  root.add(smoke.mesh);

  // ---------------- Basement lighting: single tungsten pool + deep shadow corners ----------------
  root.add(new THREE.HemisphereLight(0x6c6a68, 0x121316, 0.14));
  const lampLight = new THREE.SpotLight(0xffaa4e, 22, 12, 0.95, 0.65, 1.6);
  lampLight.position.set(lampX, 1.76, lampZ);
  lampLight.target.position.set(lampX - 0.1, tableTopY, lampZ);
  lampLight.castShadow = true;
  lampLight.shadow.mapSize.set(1024, 1024);
  lampLight.shadow.bias = -0.0005;
  lampLight.shadow.camera.near = 0.1;
  lampLight.shadow.camera.far = 10;
  root.add(lampLight, lampLight.target);
  // subtle cold floor bounce so faces aren't pure black
  const bounce = new THREE.PointLight(0x8898b8, 4.5, 8, 1.8);
  bounce.position.set(1.8, 0.6, 0.5);
  root.add(bounce);
  // corner spill on bundle so bullet holes & beef are readable
  const cornerLight = new THREE.PointLight(0xffb870, 14, 7, 1.5);
  cornerLight.position.set(cratePos.x + 1.2, 1.8, cratePos.z + 1.4);
  root.add(cornerLight);

  // muzzle flash light (driven by shot times!)
  const muzzleLight = new THREE.PointLight(0xffa040, 0, 14, 1.4);
  muzzleLight.position.set(cratePos.x + 1.3, 1.2, cratePos.z + 1.3);
  root.add(muzzleLight);
  const doorSpill = new THREE.PointLight(0x6ea8ff, 0, 9, 1.5);
  doorSpill.position.set(-2.4, 1.3, -3.55);
  root.add(doorSpill);
  const palmLight = new THREE.PointLight(0xffd4a4, 0, 2.2, 1.2);
  root.add(palmLight);

  return {
    root, cartridges, tableTopY, tableCenter, pistolProp, magProp,
    bundleGroup, bundleFlapL, bundleFlapR, bundleMeat, holeMarks,
    ammoBox, ammoBoxLid, lampLight, muzzleLight, doorSpill, palmLight, doorGroup, smoke,
  };
}

export const BUNDLE_POSITION = new THREE.Vector3(-2.15, 0.65, -3.2);
