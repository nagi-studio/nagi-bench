// ============================================================================
// scene.js — Three.js visuals. Every mechanical part's transform is COPIED
// from the physics engine each frame; nothing mechanical is animated here.
// ============================================================================
import * as THREE from 'three';
import { DIMS } from './physics.js';
import {
  woodTexture, paperLatticeTexture, roofTileTexture, starGlobeTexture,
  stoneTexture, streamTexture, waterSurfaceTexture, gradientSkyTexture,
  softDiscTexture,
  glyphTexture,
} from './textures.js';

const DEG = Math.PI / 180;

export function buildScene(container, opts = {}) {
  const lowQ = !!opts.lowQ;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xdfe4ea, 34, 110);

  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 260);
  camera.position.set(11, 7.5, 14);

  const renderer = new THREE.WebGLRenderer({ antialias: !lowQ, powerPreference: 'high-performance' });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(lowQ ? 0.6 : Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = !lowQ;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  // ---------------------------------------------------------------- lights
  const hemi = new THREE.HemisphereLight(0xcfe2f5, 0x8a7a5c, 0.85);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe7c0, 1.9);
  sun.position.set(16, 22, 13);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -9; sun.shadow.camera.right = 9;
  sun.shadow.camera.top = 13; sun.shadow.camera.bottom = -3;
  sun.shadow.camera.near = 4; sun.shadow.camera.far = 55;
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const lanternLight = new THREE.PointLight(0xffb46a, 22, 9, 2);
  lanternLight.position.set(0.4, 3.6, 1.1);
  scene.add(lanternLight);
  const jackLight = new THREE.PointLight(0xffd9a0, 7, 4.5, 2);
  jackLight.position.set(0.1, 2.9, 1.9);
  scene.add(jackLight);
  const fill = new THREE.DirectionalLight(0xbcd0e8, 0.35);
  fill.position.set(-14, 10, -8);
  scene.add(fill);

  // ---------------------------------------------------------------- materials
  const texWood = woodTexture('#8a5a33', '#6e4423', 6, 7);
  const texWoodDark = woodTexture('#6b4022', '#4f2d15', 5, 19);
  const texWoodPale = woodTexture('#b07a42', '#8a5c2e', 4, 42);
  const texPaper = paperLatticeTexture();
  const texRoof = roofTileTexture();
  const texStars = starGlobeTexture();
  const texStone = stoneTexture();
  const texStream = streamTexture();
  const texWaterSurf = waterSurfaceTexture();
  const texSky = gradientSkyTexture();
  const texDisc = softDiscTexture();

  const M = {
    wood: new THREE.MeshStandardMaterial({ map: texWood, roughness: 0.8, metalness: 0.02 }),
    woodDark: new THREE.MeshStandardMaterial({ map: texWoodDark, roughness: 0.85, metalness: 0.02 }),
    woodPale: new THREE.MeshStandardMaterial({ map: texWoodPale, roughness: 0.75, metalness: 0.02 }),
    lacquer: new THREE.MeshStandardMaterial({ color: 0x9c3a28, roughness: 0.55, metalness: 0.05 }),
    bronze: new THREE.MeshStandardMaterial({ color: 0xc09a58, roughness: 0.32, metalness: 0.85 }),
    bronzeDark: new THREE.MeshStandardMaterial({ color: 0x8a6a38, roughness: 0.4, metalness: 0.8 }),
    iron: new THREE.MeshStandardMaterial({ color: 0x4a4d55, roughness: 0.45, metalness: 0.8 }),
    paper: new THREE.MeshStandardMaterial({ map: texPaper, roughness: 0.9, metalness: 0 }),
    roof: new THREE.MeshStandardMaterial({ map: texRoof, roughness: 0.7, metalness: 0.1 }),
    stone: new THREE.MeshStandardMaterial({ map: texStone, roughness: 0.95, metalness: 0 }),
    water: new THREE.MeshStandardMaterial({
      color: 0x62b8e8, transparent: true, opacity: 0.88,
      roughness: 0.12, metalness: 0.05,
    }),
    waterSurf: new THREE.MeshStandardMaterial({
      map: texWaterSurf, color: 0x7fc8f0, transparent: true, opacity: 0.82,
      roughness: 0.15, metalness: 0.05,
    }),
    globe: new THREE.MeshStandardMaterial({
      map: texStars, roughness: 0.55, metalness: 0.15,
      emissive: 0x1a2a55, emissiveIntensity: 0.25, emissiveMap: texStars,
    }),
    redPaper: new THREE.MeshStandardMaterial({ color: 0xc4442f, roughness: 0.7, emissive: 0x701808, emissiveIntensity: 0.5 }),
  };

  const shadowed = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const box = (w, h, d, mat) => shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat));
  const cyl = (r0, r1, h, mat, seg = 14) => shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat));

  // ---------------------------------------------------------------- environment
  {
    // sky dome (vertex gradient via texture on sphere)
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(150, 24, 16),
      new THREE.MeshBasicMaterial({ map: texSky, side: THREE.BackSide, fog: false }));
    scene.add(sky);
    // ground plaza
    const plaza = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 0.12, 40), M.stone);
    plaza.position.y = -0.02; plaza.receiveShadow = true;
    scene.add(plaza);
    const field = new THREE.Mesh(new THREE.CircleGeometry(130, 40),
      new THREE.MeshStandardMaterial({ color: 0x7d9161, roughness: 1 }));
    field.rotation.x = -Math.PI / 2; field.position.y = -0.08; field.receiveShadow = true;
    scene.add(field);
    // distant mountains
    const mMat = new THREE.MeshStandardMaterial({ color: 0x8ba3b8, roughness: 1, flatShading: true });
    const mPos = [[-55, -70, 26], [30, -85, 32], [80, -40, 22], [-90, -20, 18], [-20, -95, 30], [95, 25, 20]];
    for (const [x, z, h] of mPos) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(h * 1.15, h, 5), mMat);
      m.position.set(x, h / 2 - 1, z);
      scene.add(m);
    }
    // a few pines
    const trunkM = M.woodDark, leafM = new THREE.MeshStandardMaterial({ color: 0x4a6b45, roughness: 1, flatShading: true });
    const treePos = [[-11, -6], [10, -9], [-14, 5], [13, 7], [-8, 12], [8, 14]];
    for (const [x, z] of treePos) {
      const t = new THREE.Group();
      const trunk = cyl(0.12, 0.16, 1.2, trunkM, 8); trunk.position.y = 0.6; t.add(trunk);
      for (let i = 0; i < 3; i++) {
        const cone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.15 - i * 0.28, 1.1, 8), leafM));
        cone.position.y = 1.35 + i * 0.75; t.add(cone);
      }
      t.position.set(x, 0, z);
      t.scale.setScalar(0.9 + ((x * 7 + z * 13) % 10) / 22);
      scene.add(t);
    }
    // soft clouds
    const cMat = new THREE.SpriteMaterial({ map: texDisc, color: 0xffffff, transparent: true, opacity: 0.5, fog: false });
    for (const [x, y, z, s] of [[-40, 26, -60, 22], [25, 30, -70, 26], [60, 24, -30, 18], [-65, 22, 20, 16]]) {
      const sp = new THREE.Sprite(cMat);
      sp.position.set(x, y, z); sp.scale.set(s, s * 0.42, 1);
      scene.add(sp);
    }
  }

  // ---------------------------------------------------------------- tower structure
  const tower = new THREE.Group();
  scene.add(tower);
  const POST_X = 2.3, POST_Z = 1.55;
  {
    // stone base
    const base = box(5.8, 0.62, 4.6, M.stone); base.position.y = 0.31; tower.add(base);
    const plinth = box(6.4, 0.16, 5.2, M.stone); plinth.position.y = 0.08; tower.add(plinth);
    // steps (front)
    for (let i = 0; i < 3; i++) {
      const s = box(1.6, 0.14, 0.4, M.stone);
      s.position.set(-0.9, 0.07 + i * 0.14, 2.5 - i * 0.32);
      tower.add(s);
    }
    // main posts
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const p = box(0.24, 8.3, 0.24, M.lacquer);
      p.position.set(sx * POST_X, 0.6 + 4.15, sz * POST_Z);
      tower.add(p);
      // roof posts
      const rp = box(0.2, 1.95, 0.2, M.lacquer);
      rp.position.set(sx * POST_X, 8.97 + 0.97, sz * POST_Z);
      tower.add(rp);
    }
    // beams at each level
    for (const y of [5.9, 8.85]) {
      for (const sz of [-1, 1]) {
        const b = box(POST_X * 2 + 0.5, 0.2, 0.2, M.woodDark);
        b.position.set(0, y, sz * POST_Z); tower.add(b);
      }
      for (const sx of [-1, 1]) {
        const b = box(0.2, 0.2, POST_Z * 2 + 0.5, M.woodDark);
        b.position.set(sx * POST_X, y, 0); tower.add(b);
      }
    }
    // mid floor slab (y=5.96) with a slot for the vertical shaft
    const slabM = M.wood;
    const s1 = box(5.5, 0.12, 2.35, slabM); s1.position.set(0, 5.96, -(2.0 - 1.175) + 0.0); // back part z in [-2.0,0.35]
    s1.position.z = -0.825; tower.add(s1);
    const s2 = box(1.95, 0.12, 1.6, slabM); s2.position.set(-1.775, 5.96, 1.15); tower.add(s2);
    const s3 = box(1.95, 0.12, 1.6, slabM); s3.position.set(1.775, 5.96, 1.15); tower.add(s3);
    // top platform slab (y=8.91) with slot
    const t1 = box(5.5, 0.12, 2.45, slabM); t1.position.set(0, 8.91, -0.775); tower.add(t1);
    const t2 = box(5.5, 0.12, 1.15, slabM); t2.position.set(0, 8.91, 1.425); tower.add(t2);
    // back & side lattice walls (lower hall)
    const mkWall = (w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.paper);
    const back = mkWall(4.6, 4.6); back.position.set(0, 0.6 + 2.3 + 0.35, -POST_Z - 0.02);
    back.receiveShadow = true; tower.add(back);
    for (const sx of [-1, 1]) {
      const w = mkWall(3.1, 4.6);
      w.rotation.y = sx * Math.PI / 2;
      w.position.set(sx * (POST_X + 0.02), 0.6 + 2.65, 0);
      w.receiveShadow = true; tower.add(w);
    }
    // lattice walls for mid chamber (partial height balustrade walls)
    const back2 = mkWall(4.6, 1.1); back2.position.set(0, 6.6, -POST_Z - 0.02); tower.add(back2);
    // railings on mid balcony + top platform
    const rail = (y, w, d) => {
      const g = new THREE.Group();
      const rTop = box(w, 0.07, 0.07, M.lacquer); rTop.position.y = 0.55; g.add(rTop);
      const rTop2 = box(0.07, 0.07, d, M.lacquer); rTop2.position.set(-w / 2, 0.55, 0); g.add(rTop2.clone());
      const rTop3 = box(0.07, 0.07, d, M.lacquer); rTop3.position.set(w / 2, 0.55, 0); g.add(rTop3);
      for (let i = 0; i <= 8; i++) {
        const p = box(0.06, 0.55, 0.06, M.lacquer);
        p.position.set(-w / 2 + (w * i) / 8, 0.27, 0); g.add(p);
      }
      for (let i = 1; i < 6; i++) {
        const p1 = box(0.06, 0.55, 0.06, M.lacquer);
        p1.position.set(-w / 2, 0.27, -d / 2 + (d * i) / 6); g.add(p1);
        const p2 = p1.clone(); p2.position.x = w / 2; g.add(p2);
      }
      g.position.y = y;
      return g;
    };
    const r1 = rail(8.97, 5.5, 4.0); tower.add(r1);
    // dougong brackets under roof eave
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g = new THREE.Group();
      const b1 = box(0.34, 0.13, 0.26, M.woodDark); b1.position.y = 0.06; g.add(b1);
      const b2 = box(0.26, 0.13, 0.4, M.woodDark); b2.position.y = 0.19; g.add(b2);
      const b3 = box(0.46, 0.12, 0.3, M.woodDark); b3.position.y = 0.31; g.add(b3);
      g.position.set(sx * POST_X, 10.88, sz * POST_Z);
      tower.add(g);
    }
    // hipped roof
    const roof = buildRoof(M.roof, M.woodDark);
    tower.add(roof);
    // hanging lanterns flanking the front posts (kept clear of the mechanism)
    for (const sx of [-1, 1]) {
      const g = new THREE.Group();
      const cord = cyl(0.008, 0.008, 0.3, M.iron, 6); cord.position.y = -0.15; g.add(cord);
      const lam = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), M.redPaper));
      lam.scale.y = 0.82; lam.position.y = -0.38; g.add(lam);
      const cap = cyl(0.07, 0.09, 0.045, M.bronzeDark, 10); cap.position.y = -0.27; g.add(cap);
      g.position.set(sx * 2.52, 5.15, 1.35);
      tower.add(g);
    }
  }

  function buildRoof(roofMat, ridgeMat) {
    const g = new THREE.Group();
    const ey = 10.98, ry = 11.95, ex = 3.35, ez = 2.75, rx = 1.55;
    // slopes: front/back quads + side triangles (hand-built buffers)
    const geoms = [];
    const quad = (a, b, c, d) => {
      const geo = new THREE.BufferGeometry();
      const v = new Float32Array([...a, ...b, ...c, ...a, ...c, ...d]);
      geo.setAttribute('position', new THREE.BufferAttribute(v, 3));
      const uv = new Float32Array([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1]);
      geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      geo.computeVertexNormals();
      return geo;
    };
    const A = [-ex, ey, ez], B = [ex, ey, ez], Cc = [ex, ey, -ez], D = [-ex, ey, -ez];
    const R1 = [-rx, ry, 0], R2 = [rx, ry, 0];
    geoms.push(quad(A, B, R2, R1));       // front slope
    geoms.push(quad(Cc, D, R1, R2));      // back slope
    geoms.push(quad(B, Cc, R2, R2));      // right triangle (degenerate)
    geoms.push(quad(D, A, R1, R1));       // left triangle
    for (const geo of geoms) {
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
        map: roofMat.map, roughness: 0.7, metalness: 0.1, side: THREE.DoubleSide,
      }));
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
    }
    // ridge + ornaments
    const ridge = box(rx * 2 + 0.5, 0.18, 0.24, ridgeMat);
    ridge.position.set(0, ry + 0.05, 0); g.add(ridge);
    for (const sx of [-1, 1]) {
      const orn = box(0.22, 0.42, 0.22, ridgeMat);
      orn.position.set(sx * (rx + 0.2), ry + 0.2, 0);
      g.add(orn);
      // upturned eave corners
      for (const sz of [-1, 1]) {
        const cor = box(0.5, 0.1, 0.16, ridgeMat);
        cor.position.set(sx * (ex - 0.1), ey + 0.12, sz * (ez - 0.05));
        cor.rotation.z = sx * 0.35;
        g.add(cor);
      }
    }
    return g;
  }

  // ---------------------------------------------------------------- wheel axle supports + pawl beam
  {
    for (const z of [1.08, -0.95]) {
      const frame = new THREE.Group();
      const l1 = box(0.16, 2.75, 0.16, M.woodDark);
      l1.position.set(-0.42, 1.65, 0); l1.rotation.z = 0.18; frame.add(l1);
      const l2 = box(0.16, 2.75, 0.16, M.woodDark);
      l2.position.set(0.42, 1.65, 0); l2.rotation.z = -0.18; frame.add(l2);
      const cross = box(1.1, 0.14, 0.16, M.woodDark);
      cross.position.set(0, 1.35, 0); frame.add(cross);
      const cap = box(0.3, 0.22, 0.22, M.woodDark);
      cap.position.set(0, 2.95, 0); frame.add(cap);
      frame.position.set(0, 0, z);
      tower.add(frame);
    }
    // overhead cantilever beam carrying the two pawl pivots
    const beam = box(1.9, 0.14, 0.14, M.woodDark);
    beam.position.set(-1.25, 5.32, DIMS.pinZ); tower.add(beam);
    const post = box(0.16, 4.75, 0.16, M.woodDark);
    post.position.set(-1.95, 2.95, DIMS.pinZ); tower.add(post);
    const brace = box(0.1, 1.5, 0.1, M.woodDark);
    brace.position.set(-1.72, 4.7, DIMS.pinZ); brace.rotation.z = -0.5; tower.add(brace);
    // hangers down to each pawl pivot
    for (const p of [{ x: -1.439, y: 4.543 }, { x: -0.891, y: 4.912 }]) {
      const h = cyl(0.02, 0.02, 5.32 - p.y, M.iron, 8);
      h.position.set(p.x, (5.32 + p.y) / 2, DIMS.pinZ);
      tower.add(h);
    }
  }

  // ---------------------------------------------------------------- water tanks & plumbing (static)
  const waterAnims = [];
  {
    // upper reservoir 天池
    const t1 = new THREE.Group();
    const tb = box(0.95, 0.5, 0.75, M.woodDark); tb.position.y = 0; t1.add(tb);
    const ws = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.65), M.waterSurf);
    ws.rotation.x = -Math.PI / 2; ws.position.y = 0.23; t1.add(ws);
    t1.position.set(-1.62, 5.55, -0.55);
    tower.add(t1);
    // constant-head tank 平水壶
    const t2 = new THREE.Group();
    const tb2 = box(0.72, 0.48, 0.6, M.woodDark); t2.add(tb2);
    const ws2 = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.5), M.waterSurf);
    ws2.rotation.x = -Math.PI / 2; ws2.position.y = 0.21; t2.add(ws2);
    t2.position.set(-1.15, 4.95, 0.15);
    tower.add(t2);
    // bamboo pipe between them
    const pipe1 = cyl(0.035, 0.035, 0.9, M.woodPale, 8);
    pipe1.position.set(-1.42, 5.28, -0.25); pipe1.rotation.x = 0.5; pipe1.rotation.z = 0.2;
    tower.add(pipe1);
    // spout: from 平水壶 curving to above the wheel's filling scoop
    const spout = new THREE.Group();
    const p1 = cyl(0.04, 0.04, 2.1, M.woodPale, 8);
    p1.rotation.z = -1.52; p1.rotation.y = 0.06; p1.position.set(-0.12, 5.02, 0.08); spout.add(p1);
    const p2 = cyl(0.04, 0.035, 0.35, M.woodPale, 8);
    p2.rotation.z = -0.18; p2.position.set(0.90, 5.06, 0.01); spout.add(p2);
    tower.add(spout);
    // falling water curtain (scrolling streak texture on a wide flat sheet)
    const streamMat = new THREE.MeshBasicMaterial({
      map: texStream, transparent: true, opacity: 0.85,
      depthWrite: false, side: THREE.DoubleSide, color: 0xdff2ff,
    });
    const stream = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.55, 0.03), streamMat);
    stream.position.set(0.93, 4.68, 0);
    tower.add(stream);
    // splash glow at the cup mouth
    const splash = new THREE.Sprite(new THREE.SpriteMaterial({ map: texDisc, color: 0x9fd8ff, transparent: true, opacity: 0.5 }));
    splash.scale.set(0.5, 0.3, 1);
    splash.position.set(0.93, 4.42, 0.1);
    tower.add(splash);
    waterAnims.push((dt) => { texStream.offset.y = (texStream.offset.y - dt * 2.6) % 1; });
    // overflow trickle from 平水壶
    const ov = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.9, 6, 1, true), streamMat.clone());
    ov.position.set(-0.82, 4.55, 0.42);
    tower.add(ov);
    waterAnims.push((dt) => { ov.material.map && (ov.material.map.offset.y = (ov.material.map.offset.y - dt * 1.8) % 1); });
    // return trough visuals (match physics plates) + basin
    const trough1 = box(1.7, 0.05, 1.24, M.woodPale);
    trough1.position.set(1.62, 1.02, 0.62);
    trough1.rotation.set(0.42, 0, -0.55, 'ZXY'); tower.add(trough1);
    const trough2 = box(1.4, 0.05, 1.2, M.woodPale);
    trough2.position.set(1.95, 0.5, 1.05);
    trough2.rotation.set(0.5, 0, -0.2, 'ZXY'); tower.add(trough2);
    const basin = cyl(0.62, 0.7, 0.3, M.stone, 18);
    basin.position.set(2.25, 0.15 + 0.6, 1.35); tower.add(basin);
    const basinWater = new THREE.Mesh(new THREE.CircleGeometry(0.56, 18), M.waterSurf);
    basinWater.rotation.x = -Math.PI / 2; basinWater.position.set(2.25, 0.9, 1.35);
    tower.add(basinWater);
    waterAnims.push((dt) => { texWaterSurf.offset.x = (texWaterSurf.offset.x + dt * 0.03) % 1; });
  }

  // ---------------------------------------------------------------- THE WHEEL (synced)
  const wheelG = new THREE.Group();
  scene.add(wheelG);
  {
    const rim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(DIMS.rRim, 0.062, 10, 40), M.wood));
    wheelG.add(rim);
    const rim2 = shadowed(new THREE.Mesh(new THREE.TorusGeometry(DIMS.rRim, 0.045, 8, 40), M.woodDark));
    rim2.position.z = -0.14; wheelG.add(rim2);
    for (let i = 0; i < DIMS.nCups; i++) {
      const a = i * 36 * DEG;
      const spoke = cyl(0.048, 0.048, 1.72, M.wood, 8);
      spoke.position.set(0.86 * Math.cos(a), 0.86 * Math.sin(a), 0);
      spoke.rotation.z = a - Math.PI / 2;
      wheelG.add(spoke);
      // pins
      const pin = cyl(0.035, 0.035, 0.17, M.bronzeDark, 8);
      pin.rotation.x = Math.PI / 2;
      pin.position.set(DIMS.rPin * Math.cos(a), DIMS.rPin * Math.sin(a), DIMS.pinZ);
      wheelG.add(pin);
      // face gear peg
      const ga = a + 15 * DEG;
      const peg = cyl(0.032, 0.032, 0.42, M.woodPale, 8);
      peg.rotation.x = Math.PI / 2;
      peg.position.set(0.55 * Math.cos(ga), 0.55 * Math.sin(ga), 0.675);
      wheelG.add(peg);
      // scoop (visual matches collider: tilted back, wide mouth)
      const cup = new THREE.Group();
      const cw = 0.72, cd = 0.42, ch = 0.34;
      const floor = box(0.09, cw + 0.06, ch, M.woodPale); floor.position.set(-0.21, 0, 0); cup.add(floor);
      const w1 = box(cd, 0.04, ch, M.woodPale); w1.position.set(0, cw / 2 + 0.01, 0); cup.add(w1);
      const w2 = box(cd, 0.04, ch, M.woodPale); w2.position.set(0, -cw / 2 - 0.01, 0); cup.add(w2);
      const w3 = box(cd, cw, 0.04, M.woodPale); w3.position.set(0, 0, ch / 2 + 0.01); cup.add(w3);
      const w4 = box(cd, cw, 0.04, M.woodPale); w4.position.set(0, 0, -ch / 2 - 0.01); cup.add(w4);
      const ca = a + DIMS.cupOffsetDeg * DEG;
      cup.position.set(1.66 * Math.cos(ca), 1.66 * Math.sin(ca), 0);
      cup.rotation.z = ca + DIMS.cupTiltDeg * DEG;
      wheelG.add(cup);
    }
    // face gear backing ring
    const gr = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.045, 8, 28), M.woodDark));
    gr.position.z = 0.47; wheelG.add(gr);
    // hub + axle
    const hub = cyl(0.17, 0.17, 0.5, M.woodDark, 16);
    hub.rotation.x = Math.PI / 2; wheelG.add(hub);
    const axle = cyl(0.065, 0.065, 2.3, M.iron, 10);
    axle.rotation.x = Math.PI / 2; axle.position.z = 0.1; wheelG.add(axle);
  }

  // ---------------------------------------------------------------- PAWLS (synced)
  const pawlGs = [];
  for (const angDeg of DIMS.pawlAngles) {
    const a = angDeg * DEG;
    const ur = new THREE.Vector2(Math.cos(a), Math.sin(a));
    const g = new THREE.Group();
    const wTip = new THREE.Vector3(-DIMS.pawlL * ur.x, -DIMS.pawlL * ur.y, 0);
    // short arm (stops above the pin circle) + slender link down to the tip ball
    const armLen = DIMS.pawlL * 0.62;
    const arm = box(armLen + 0.08, 0.05, 0.05, M.woodDark);
    arm.position.copy(wTip.clone().multiplyScalar(0.31));
    arm.rotation.z = Math.atan2(wTip.y, wTip.x);
    g.add(arm);
    const link = cyl(0.014, 0.014, DIMS.pawlL * 0.42, M.bronzeDark, 6);
    const linkMid = wTip.clone().multiplyScalar(0.81); linkMid.z += 0.045;
    link.position.copy(linkMid);
    link.rotation.z = Math.atan2(wTip.y, wTip.x) + Math.PI / 2;
    link.rotation.x = 0.12;
    g.add(link);
    const tip = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), M.bronze));
    tip.position.copy(wTip); g.add(tip);
    const rod = cyl(0.016, 0.016, DIMS.bobL, M.bronzeDark, 8);
    rod.position.set(0, -DIMS.bobL / 2, 0); g.add(rod);
    const jog = cyl(0.016, 0.016, 0.3, M.bronzeDark, 8);
    jog.rotation.x = Math.PI / 2; jog.position.set(0, -DIMS.bobL, 0.15); g.add(jog);
    const bob = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), M.bronze));
    bob.position.set(0, -DIMS.bobL - 0.02, 0.30); g.add(bob);
    // pivot cap
    const cap = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), M.iron));
    g.add(cap);
    scene.add(g);
    pawlGs.push(g);
  }

  // ---------------------------------------------------------------- VERTICAL SHAFT (synced)
  const shaftG = new THREE.Group();
  scene.add(shaftG);
  {
    const y0 = DIMS.shaftSpanY[0], y1 = DIMS.shaftSpanY[1];
    const pole = cyl(0.042, 0.042, y1 - y0, M.woodDark, 10);
    pole.position.set(0, (y0 + y1) / 2 - DIMS.shaftPos.y, 0);
    shaftG.add(pole);
    for (const cy of [0, 3.95]) {
      for (let i = 0; i < 4; i++) {
        const a = i * (Math.PI / 2) + 0.4;
        const rod = cyl(0.02, 0.02, 0.72, M.woodPale, 6);
        rod.position.set(0.183 * Math.cos(a), cy, 0.183 * Math.sin(a));
        shaftG.add(rod);
      }
      for (const dy of [-0.38, 0.38]) {
        const d = cyl(0.21, 0.21, 0.036, M.woodDark, 16);
        d.position.set(0, cy + dy, 0);
        shaftG.add(d);
      }
    }
    // cam disc + pegs
    const cam = cyl(DIMS.camR, DIMS.camR, 0.05, M.woodDark, 20);
    cam.position.set(0, DIMS.camY - DIMS.shaftPos.y, 0);
    shaftG.add(cam);
    for (const pd of [{ deg: DIMS.pegHAngle, y: 2.36 }, { deg: DIMS.pegJAngle, y: 2.08 }]) {
      const a = pd.deg * DEG;
      const peg = cyl(0.034, 0.034, 0.22, M.bronzeDark, 8);
      peg.position.set(DIMS.camR * Math.cos(a), pd.y - DIMS.shaftPos.y, DIMS.camR * Math.sin(a));
      shaftG.add(peg);
    }
    // top pole extension + rotating armillary rings
    const ext = cyl(0.035, 0.035, 0.85, M.woodDark, 8);
    ext.position.set(0, 9.25 - DIMS.shaftPos.y, 0);
    shaftG.add(ext);
    const arm = new THREE.Group();
    const r1 = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.022, 8, 36), M.bronze));
    arm.add(r1);
    const r2 = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.018, 8, 36), M.bronzeDark));
    r2.rotation.y = Math.PI / 2; arm.add(r2);
    const r3 = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.016, 8, 30), M.bronze));
    r3.rotation.x = 23.4 * DEG; arm.add(r3);
    const sight = cyl(0.02, 0.02, 0.9, M.bronzeDark, 8);
    sight.rotation.z = Math.PI / 2 - 23.4 * DEG; sight.rotation.y = 0.12; arm.add(sight);
    arm.position.set(0, 9.62 - DIMS.shaftPos.y, 0);
    shaftG.add(arm);
  }
  // static armillary outer ring + pedestal (mounted on platform, NOT rotating)
  {
    const ped = new THREE.Group();
    const column = cyl(0.09, 0.12, 0.55, M.woodDark, 10);
    column.position.y = 0.27; ped.add(column);
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.028, 8, 40), M.bronzeDark));
    ring.rotation.z = 0.0; ring.rotation.x = 0; ring.position.y = 0.72;
    ring.rotation.z = 23.4 * DEG * 0.0; ped.add(ring);
    const cradle = box(0.5, 0.06, 0.14, M.woodDark); cradle.position.y = 0.55; ped.add(cradle);
    ped.position.set(0, 8.97, DIMS.shaftPos.z);
    tower.add(ped);
  }

  // ---------------------------------------------------------------- GLOBE (synced)
  const globeG = new THREE.Group();
  scene.add(globeG);
  {
    const tilt = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0), DIMS.globeAxis.clone().normalize());
    const inner = new THREE.Group();
    inner.quaternion.copy(tilt);
    const sphere = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.70, 36, 24), M.globe));
    inner.add(sphere);
    // equator peg ring (visual gear meshing with P2)
    const ringG = new THREE.Group();
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.028, 8, 44), M.bronzeDark));
    ring.rotation.x = Math.PI / 2; ringG.add(ring);
    for (let i = 0; i < 14; i++) {
      const a = i * (Math.PI * 2 / 14);
      const peg = cyl(0.02, 0.02, 0.12, M.bronzeDark, 6);
      peg.rotation.z = Math.PI / 2;
      peg.position.set(0.72 * Math.cos(a), 0, 0.72 * Math.sin(a));
      peg.rotation.y = -a;
      ringG.add(peg);
    }
    inner.add(ringG);
    // polar axis caps
    const poleAxis = cyl(0.03, 0.03, 1.1, M.iron, 8);
    inner.add(poleAxis);
    globeG.add(inner);
  }
  // globe cradle stand (static)
  {
    const stand = new THREE.Group();
    const base = cyl(0.5, 0.6, 0.1, M.woodDark, 16); base.position.y = 0.05; stand.add(base);
    const col = cyl(0.06, 0.08, 0.5, M.woodDark, 8); col.position.y = 0.3; stand.add(col);
    const arc = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.03, 8, 30, Math.PI * 0.9), M.bronzeDark));
    arc.position.y = 0.55; arc.rotation.z = Math.PI * 0.05; stand.add(arc);
    stand.position.set(DIMS.globeCenter.x, 6.02, DIMS.globeCenter.z);
    tower.add(stand);
  }

  // ---------------------------------------------------------------- BELL (synced) + frame
  const bellG = new THREE.Group();
  scene.add(bellG);
  {
    // lathe profile for a Chinese bell
    const pts = [];
    const prof = [
      [0.001, 0.02], [0.05, 0.02], [0.075, -0.02], [0.10, -0.08],
      [0.115, -0.18], [0.12, -0.30], [0.125, -0.40], [0.155, -0.50], [0.165, -0.545], [0.13, -0.55], [0.12, -0.52],
    ];
    for (const [x, y] of prof) pts.push(new THREE.Vector2(x, y));
    const bellMesh = shadowed(new THREE.Mesh(new THREE.LatheGeometry(pts, 22), M.bronze));
    bellMesh.position.y = -0.06;
    bellG.add(bellMesh);
    const loop = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 6, 14), M.bronzeDark));
    loop.position.y = 0.0; bellG.add(loop);
    // bell stand: single post with a cantilever arm (front stays clear)
    const f = new THREE.Group();
    const post = box(0.14, 2.6, 0.14, M.woodDark);
    post.position.set(0.55, 1.3, 0.12); f.add(post);
    const armB = box(0.95, 0.12, 0.14, M.woodDark);
    armB.position.set(0.12, 2.56, 0.06); f.add(armB);
    const brace = box(0.08, 0.85, 0.08, M.woodDark);
    brace.position.set(0.32, 2.18, 0.1); brace.rotation.z = 0.72; f.add(brace);
    f.position.set(DIMS.bellPivot.x, 0.6, DIMS.bellPivot.z - 0.12);
    tower.add(f);
  }

  // ---------------------------------------------------------------- HAMMER (synced) + bracket
  const hammerG = new THREE.Group();
  scene.add(hammerG);
  {
    const arm = box(0.056, 0.68, 0.056, M.woodDark);
    arm.position.set(0, -0.30, 0); hammerG.add(arm);
    const head = cyl(0.08, 0.08, 0.2, M.wood, 12);
    head.rotation.x = Math.PI / 2; head.position.set(0, -0.40, 0.09); hammerG.add(head);
    const cap = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), M.bronzeDark));
    cap.position.set(0, -0.40, 0.20); hammerG.add(cap);
    // tail rod + follower plate (matches collider layout)
    const tail = box(0.04, 0.04, 0.55, M.woodDark);
    tail.position.set(-0.27, -0.36, -0.14); tail.rotation.y = 1.05; hammerG.add(tail);
    const plate = box(0.09, 0.15, 0.08, M.woodPale);
    plate.position.set(-0.50, -0.36, -0.28); hammerG.add(plate);
    // pivot bracket posts
    for (const sx of [-1, 1]) {
      const p = box(0.09, 2.2, 0.09, M.woodDark);
      p.position.set(DIMS.hammerPivot.x + sx * 0.12, 1.7, DIMS.hammerPivot.z - 0.06);
      tower.add(p);
    }
    const crossbar = box(0.4, 0.08, 0.1, M.woodDark);
    crossbar.position.set(DIMS.hammerPivot.x, DIMS.hammerPivot.y, DIMS.hammerPivot.z - 0.06);
    tower.add(crossbar);
  }

  // ---------------------------------------------------------------- JACK (synced) + cabinet
  const jackG = new THREE.Group();
  scene.add(jackG);
  {
    const base = box(0.3, 0.05, 0.42, M.woodDark); base.position.set(0, 0, 0.10); jackG.add(base);
    // figurine: teal robe (contrast with the red door frame), head, hat, 时 placard
    const robeM = new THREE.MeshStandardMaterial({ color: 0x2f7a6a, roughness: 0.7 });
    const robe = cyl(0.10, 0.145, 0.36, robeM, 12);
    robe.position.set(0, 0.22, 0.12); jackG.add(robe);
    const sash = cyl(0.105, 0.125, 0.08, M.bronze, 12);
    sash.position.set(0, 0.30, 0.12); jackG.add(sash);
    const headM = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12),
      new THREE.MeshStandardMaterial({ color: 0xeec9a0, roughness: 0.65 })));
    headM.position.set(0, 0.48, 0.12); jackG.add(headM);
    const hat = cyl(0.025, 0.09, 0.11, M.woodDark, 10);
    hat.position.set(0, 0.575, 0.12); jackG.add(hat);
    const placard = box(0.19, 0.14, 0.018,
      new THREE.MeshStandardMaterial({ map: glyphTexture('时'), roughness: 0.8 }));
    placard.position.set(0, 0.34, 0.21); placard.rotation.x = -0.12; jackG.add(placard);
    // tail rod + follower plate
    const tail = box(0.04, 0.04, 0.58, M.woodDark);
    tail.position.set(0.14, -0.30, -0.14); tail.rotation.y = -0.5; jackG.add(tail);
    const plate = box(0.07, 0.16, 0.1, M.woodPale);
    plate.position.set(0.28, -0.34, -0.24); jackG.add(plate);
  }
  {
    // cabinet with a doorway the figure emerges from
    const cab = new THREE.Group();
    const backW = box(0.6, 1.0, 0.06, M.woodDark); backW.position.set(0, 0, -0.24); cab.add(backW);
    const sideL = box(0.06, 1.0, 0.5, M.woodDark); sideL.position.set(-0.3, 0, 0); cab.add(sideL);
    const sideR = box(0.06, 1.0, 0.5, M.woodDark); sideR.position.set(0.3, 0, 0); cab.add(sideR);
    const top = box(0.66, 0.07, 0.56, M.woodDark); top.position.set(0, 0.53, 0); cab.add(top);
    const bot = box(0.66, 0.07, 0.56, M.woodDark); bot.position.set(0, -0.5, 0); cab.add(bot);
    // little roof
    const r1 = box(0.76, 0.05, 0.4, M.roof); r1.position.set(0, 0.62, 0.12); r1.rotation.x = 0.35; cab.add(r1);
    const r2 = box(0.76, 0.05, 0.4, M.roof); r2.position.set(0, 0.62, -0.12); r2.rotation.x = -0.35; cab.add(r2);
    // door frame posts
    for (const sx of [-1, 1]) {
      const p = box(0.07, 0.9, 0.07, M.lacquer);
      p.position.set(sx * 0.24, -0.02, 0.26); cab.add(p);
    }
    const lintel = box(0.6, 0.09, 0.08, M.lacquer);
    lintel.position.set(0, 0.42, 0.26); cab.add(lintel);
    // dark interior backing
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.85),
      new THREE.MeshBasicMaterial({ color: 0x14100c }));
    dark.position.set(0, -0.02, -0.23); cab.add(dark);
    cab.position.set(DIMS.jackPos.x, DIMS.jackPos.y + 0.06, DIMS.jackPos.z - 0.0);
    tower.add(cab);
  }

  // ---------------------------------------------------------------- water drops (instanced)
  const MAXD = 170;
  const dropMesh = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.062, 10, 8),
    new THREE.MeshStandardMaterial({
      color: 0x63bdf0, transparent: true, opacity: 0.9,
      roughness: 0.1, metalness: 0.05,
    }), MAXD);
  dropMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  dropMesh.count = 0;
  dropMesh.frustumCulled = false;
  scene.add(dropMesh);

  // ---------------------------------------------------------------- sync from physics
  const dummy = new THREE.Object3D();
  function sync(machine) {
    const B = machine.bodies;
    const copyT = (body, group) => {
      const p = body.translation(), q = body.rotation();
      group.position.set(p.x, p.y, p.z);
      group.quaternion.set(q.x, q.y, q.z, q.w);
    };
    copyT(B.wheel, wheelG);
    copyT(B.pawls[0], pawlGs[0]);
    copyT(B.pawls[1], pawlGs[1]);
    copyT(B.shaft, shaftG);
    copyT(B.globe, globeG);
    copyT(B.bell, bellG);
    copyT(B.hammer, hammerG);
    copyT(B.jack, jackG);
    // drops
    const drops = machine.drops;
    const n = Math.min(drops.length, MAXD);
    for (let i = 0; i < n; i++) {
      const p = drops[i].body.translation();
      dummy.position.set(p.x, p.y, p.z);
      dummy.updateMatrix();
      dropMesh.setMatrixAt(i, dummy.matrix);
    }
    dropMesh.count = n;
    dropMesh.instanceMatrix.needsUpdate = true;
  }

  // anchors for HTML labels
  const anchors = {
    tank: new THREE.Vector3(-1.15, 5.45, 0.15),
    scoop: new THREE.Vector3(0.95, 4.9, 0.3),
    escapement: new THREE.Vector3(-1.02, 4.85, 0.3),
    gear: new THREE.Vector3(0.0, 3.62, 0.72),
    globe: new THREE.Vector3(-0.9, 7.75, 0.68),
    armillary: new THREE.Vector3(0, 10.05, 0.68),
    jack: new THREE.Vector3(-0.55, 3.05, 1.15),
    bell: new THREE.Vector3(0.75, 3.3, 1.35),
  };

  return { scene, camera, renderer, sync, waterAnims, anchors };
}
