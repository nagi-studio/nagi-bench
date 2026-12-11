import * as T from "three";
import { blocks, sites } from "./map";
const cube = new T.BoxGeometry(),
  round = new T.CylinderGeometry(0.5, 0.5, 1, 12),
  ball = new T.SphereGeometry(0.5, 12, 8);
type Parent = T.Object3D;
export function group(p: Parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
const materials = new Map<string, T.MeshLambertMaterial>();
export function box(
  p: Parent,
  color: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  geo: T.BufferGeometry = cube,
) {
  if (!materials.has(color))
    materials.set(
      color,
      new T.MeshLambertMaterial({ color }),
    );
  const m = new T.Mesh(geo, materials.get(color));
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  p.add(m);
  return m;
}
export function rod(
  p: Parent,
  color: string,
  a: number[],
  b: number[],
  w: number,
  d = w,
  geo: T.BufferGeometry = cube,
) {
  const v = new T.Vector3(...a),
    u = new T.Vector3(...b),
    mid = v.clone().lerp(u, 0.5);
  const m = box(p, color, mid.x, mid.y, mid.z, w, u.distanceTo(v), d, geo);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), u.sub(v).normalize());
  return m;
}
// Batch solid geometry with per-instance colors.
export function batch(g: T.Group) {
  g.updateWorldMatrix(true, true);
  const inv = g.matrixWorld.clone().invert(),
    sets = new Map<T.BufferGeometry, T.Mesh[]>();
  g.traverse((o) => {
    if (o instanceof T.Mesh && o.material instanceof T.MeshLambertMaterial) {
      if (!sets.has(o.geometry)) sets.set(o.geometry, []);
      sets.get(o.geometry)!.push(o);
    }
  });
  const mat = new T.MeshLambertMaterial();
  for (const [geo, list] of sets) {
    const all = new T.InstancedMesh(geo, mat, list.length);
    list.forEach((o, i) => {
      all.setMatrixAt(i, inv.clone().multiply(o.matrixWorld));
      all.setColorAt(i, (o.material as T.MeshLambertMaterial).color);
      o.removeFromParent();
    });
    all.castShadow = true;
    all.receiveShadow = true;
    g.add(all);
  }
}
const ink = "#383137",
  wood = "#72442c",
  teal = "#25737b",
  white = "#fff1d4";
function label(
  p: Parent,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  color: string,
  rot = 0,
) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  ctx.font = "900 224px sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = color;
  ctx.fillText(text, 256, 210, 500);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const m = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  m.position.set(x, y, z);
  m.rotation.y = rot;
  p.add(m);
}
export function city(scene: T.Scene) {
  const g = group(scene);
  let seed = 341;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const colors = [
    "#dfab79",
    "#e8bc8b",
    "#ebcfaa",
    "#e5a06d",
    "#f6d9ae",
    "#d88c60",
  ];
  const ground = document.createElement("canvas");
  ground.width = ground.height = 1024;
  const ctx = ground.getContext("2d")!;
  ctx.fillStyle = "#dfbc90";
  ctx.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 16; i++)
    for (let j = -1; j < 8; j++) {
      const x = j * 128 + (i % 2) * 64,
        y = i * 64;
      ctx.fillStyle = "rgba(255,242,212," + (0.09 + rand() * 0.28) + ")";
      ctx.fillRect(x + 1, y + 1, 126, 62);
      ctx.fillStyle = "#ac774424";
      ctx.fillRect(x, y, 128, 2);
    }
  for (let i = 0; i < 80000; i++) {
    ctx.fillStyle = rand() < 0.5 ? "#80582c16" : "#fff8db33";
    ctx.fillRect(rand() * 1024, rand() * 1024, rand() * 4, rand() * 3);
  }
  const tex = new T.CanvasTexture(ground);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(10, 10);
  tex.anisotropy = 8;
  const floor = new T.Mesh(
    new T.PlaneGeometry(82, 82),
    new T.MeshLambertMaterial({ map: tex }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);
  for (const { x, z, w, h, d, kind } of blocks) {
    const b = group(g, x, 0, z);
    if (kind === "crate") {
      box(b, "#a96c3f", 0, h / 2, 0, w, h, d);
      for (let i = 0; i < 4; i++) {
        const side = group(b);
        side.rotation.y = (i * Math.PI) / 2;
        for (let j = 0; j < 7; j++)
          box(
            side,
            j % 2 ? "#c08b58" : "#b77c4b",
            ((j - 3) * w) / 7,
            h / 2,
            d / 2,
            w / 7 - 0.014,
            h,
            0.035,
          );
        for (let s of [-1, 1]) {
          box(side, "#805533", s * (w / 2 - 0.09), h / 2, d / 2, 0.17, h, 0.11);
          box(
            side,
            "#dba268",
            0,
            h / 2 + s * (h / 2 - 0.09),
            d / 2,
            w,
            0.17,
            0.12,
          );
          for (const y of [0.12, h - 0.12])
            box(
              side,
              ink,
              s * (w / 2 - 0.11),
              y,
              d / 2 + 0.07,
              0.07,
              0.07,
              0.03,
            );
        }
        rod(
          side,
          "#daa36e",
          [-w / 2 + 0.17, 0.15, d / 2 + 0.036],
          [w / 2 - 0.17, h - 0.15, d / 2 + 0.036],
          0.15,
          0.07,
        );
      }
      continue;
    }
    if (kind === "door") {
      box(b, wood, 0, h / 2, 0, w, h, d);
      for (let j = -3; j <= 3; j++)
        box(b, "#955732", 0, h / 2, j * 0.32, w + 0.03, h, 0.3);
      for (let y of [0.4, 1.6, 3.2]) box(b, ink, 0, y, 0, w + 0.09, 0.14, d);
      continue;
    }
    const color =
      kind === "pier" ? "#de9961" : colors[Math.floor(rand() * colors.length)];
    box(b, color, 0, h / 2, 0, w, h, d);
    box(b, "#b68562", 0, 0.27, 0, w + 0.04, 0.54, d + 0.04);
    box(b, white, 0, h - 0.1, 0, w + 0.27, 0.2, d + 0.27);
    if (kind !== "house" && kind !== "edge") continue;
    box(b, "#915437", 0, h - 0.33, 0, w + 0.15, 0.13, d + 0.15);
    if (kind === "house") {
      box(
        b,
        colors[Math.floor(rand() * 6)],
        0.2,
        h + 1,
        0,
        w * 0.62,
        2,
        d * 0.62,
      );
      box(b, white, 0.2, h + 2, 0, w * 0.64, 0.16, d * 0.65);
      box(b, ink, 1, h + 3, 0, 0.055, 3, 0.055);
      for (let i = 0; i < 3; i++)
        box(b, ink, 1, h + 4.2 - i * 0.25, 0, 1.6 - i * 0.3, 0.035, 0.042);
    }
    for (let i = 0; i < 4; i++) {
      const side = group(b);
      side.rotation.y = (i * Math.PI) / 2;
      const width = i % 2 ? d : w,
        depth = (i % 2 ? w : d) / 2;
      if (width < 4) continue;
      const style = rand() > 0.4 ? teal : "#6d483a";
      for (let u = -width / 2 + 1.65; u < width / 2 - 0.8; u += 3.2) {
        const win = group(side, u, h - 1.9, depth + 0.015);
        box(win, "#ffe2b7", 0, 0, 0, 1.45, 1.98, 0.11);
        box(win, ink, 0, 0, 0.072, 1.19, 1.73, 0.06);
        for (const s of [-1, 1]) {
          box(win, style, s * 0.3, 0, 0.12, 0.55, 1.66, 0.07);
          for (let j = -3; j <= 3; j++)
            box(win, "#28272a", s * 0.3, j * 0.2, 0.16, 0.48, 0.036, 0.04);
        }
        box(win, white, 0, -1, 0.06, 1.68, 0.18, 0.39);
        if (rand() < 0.35) {
          box(win, wood, 0, 1, 0.26, 1.86, 0.13, 0.88);
          for (let k = -2; k <= 2; k++)
            box(win, wood, k * 0.36, 0.91, 0.32, 0.1, 0.15, 1.05);
        }
      }
      for (let k = 0; k < width * 1.8; k++)
        box(
          side,
          rand() < 0.45 ? "#cf956b" : "#efbb8c",
          (rand() - 0.5) * (width - 0.6),
          0.6 + rand() ** 3 * 2.8,
          depth + 0.008,
          0.12 + rand() * 0.45,
          0.045 + rand() * 0.14,
          0.018,
        );
    }
  }
  for (const [z, r] of [
    [12, 2.8],
    [-3, 2.5],
  ]) {
    const arch = group(g, 0, 0, z);
    for (let i = 0; i < 19; i++) {
      let a = ((i + 0.5) * Math.PI) / 19;
      box(
        arch,
        i % 2 ? "#f4d19d" : "#ffdfac",
        Math.cos(a) * r,
        2.55 + Math.sin(a) * r,
        0,
        0.57,
        0.52,
        1.16,
      ).rotation.z = a;
    }
    for (const s of [-1, 1]) {
      box(arch, white, s * r, 1.3, 0, 0.48, 2.6, 1.14);
      box(arch, wood, s * r, 2.56, 0, 0.74, 0.18, 1.3);
    }
    box(arch, "#d99057", 0, 5.76, 0, 10, 0.9, 1);
    box(arch, white, 0, 6.25, 0, 10.4, 0.2, 1.28);
    // Fill the spandrels behind the stone trim.
    for (let i = -32; i < 32; i++) {
      const u = (i + 0.5) * r / 32;
      const base = 2.55 + Math.sqrt(r * r - u * u);
      box(arch, "#d99057", u, (base + 5.4) / 2, 0, r / 32, 5.4 - base, 0.98);
    }
  }
  box(g, "#af7957", -25.8, 3.85, 4, 5, 1, 13);
  for (let z = -2; z < 11; z += 2) box(g, wood, -26, 3.3, z, 5, 0.22, 0.26);
  for (const s of [-1, 1]) {
    label(
      g,
      s < 0 ? "← B" : "A →",
      s * 6.65,
      2,
      20.05,
      3.1,
      1.64,
      s < 0 ? "#176275" : "#b63d20",
    );
    label(
      g,
      s < 0 ? "B" : "A",
      s * 19.56,
      2.5,
      -9,
      4,
      3.6,
      "#b33b1a",
      (s * Math.PI) / 2,
    );
  }
  for (const s of sites) {
    const ring = new T.Mesh(
      new T.RingGeometry(4.35, 4.5, 64),
      new T.MeshBasicMaterial({ color: "#dd5820" }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(s.x, 0.016, s.z);
    g.add(ring);
    for (let i of [-1, 1])
      box(g, "#cd5226", s.x, 0.012, s.z, 5, 0.015, 0.24).rotation.y = i * 0.8;
  }
  for (const [x, z, h] of [
    [-7, 14, 11],
    [10, 15, 10],
    [-20, 16, 10],
    [22, -9, 10],
    [-32, -7, 10],
    [17, -23, 11],
    [-9, -24, 12],
    [-10, 32, 12],
  ]) {
    const tree = group(g, x, 0, z);
    box(tree, wood, 0, h / 2, 0, 0.42, h, 0.42, round);
    for (let i = 0; i < 17; i++) {
      const leaf = group(tree, 0, h, 0);
      leaf.rotation.y = i * 2.4;
      leaf.rotation.z = rand() * 0.8 - 0.22;
      for (let j = 0; j < 6; j++) {
        let a = j * 0.63,
          b = a + 0.65;
        rod(
          leaf,
          i % 3 === 0 ? "#678637" : i % 3 === 1 ? "#3e6d42" : "#839638",
          [a, -a * a * 0.125, 0],
          [b, -b * b * 0.125, 0],
          0.11,
          0.15 + Math.sin((Math.PI * j) / 6) * 0.52,
        );
      }
    }
  }
  for (let i = 0; i < 35; i++) {
    const a = i * 2.4,
      x = 52 * Math.sin(a),
      z = 52 * Math.cos(a),
      h = 8 + rand() * 10;
    box(g, "#c9926c", x, h / 2, z, 10, h, 9);
    if (i % 4 === 0) box(g, teal, x, h, z, 8, 8, 8, ball);
  }
  for (const [x, z, h] of [
    [-3, -23, 21],
    [23, 33, 15],
    [-38, 8, 19],
  ]) {
    const tower = group(g, x, 0, z);
    box(tower, "#edc690", 0, h / 2, 0, 3, h, 3);
    for (const y of [h - 4, h - 3.6, h - 0.4, h])
      box(tower, y === h ? white : teal, 0, y, 0, 3.5, 0.23, 3.5);
    for (let i = 0; i < 4; i++) {
      const a = group(tower);
      a.rotation.y = (i * Math.PI) / 2;
      for (let j = -1; j <= 1; j++)
        box(a, wood, j * 0.84, h - 2, 1.51, 0.45, 1.97, 0.04);
    }
    box(tower, teal, 0, h, 0, 3, 3, 3, ball);
    box(tower, wood, 0, h + 1.5, 0, 0.08, 3, 0.08);
  }
  for (let k = 0; k < 3; k++) {
    const at = (v: number) => [
      -8 + 16 * v,
      7.8 - 2 * v - (1 + k * 0.54) * Math.sin(Math.PI * v),
      19 - v * 4 + k * 0.55,
    ];
    for (let i = 0; i < 24; i++) {
      rod(g, ink, at(i / 24), at((i + 1) / 24), 0.032);
      if (k === 2 && i > 3 && i < 20) {
        const [x, y, z] = at(i / 24);
        box(
          g,
          [teal, "#bf5229", white, "#da8a27"][i % 4],
          x,
          y - 0.29,
          z,
          0.44,
          0.61,
          0.035,
        ).rotation.z = -0.1;
      }
    }
  }
  batch(g);
}
const black = "#1b2026",
  steel = "#414b54",
  grey = "#626971",
  glove = "#303336",
  leather = "#814124";
function tube(
  p: Parent,
  c: string,
  y: number,
  z: number,
  w: number,
  l: number,
) {
  box(p, c, 0, y, z, w, l, w, round).rotation.x = Math.PI / 2;
}
export function weapon(parent: Parent, id: number, fp = false) {
  const g = group(parent),
    ak = id === 0,
    rifle = id < 3,
    paint = ak ? "#a44922" : id === 2 ? "#55705b" : black;
  if (rifle) {
    box(g, steel, 0, 0, 0, 0.098, 0.12, 0.36);
    tube(g, black, 0.048, 0, 0.096, 0.37);
    box(g, paint, 0, -0.028, 0.29, 0.082, 0.114, 0.22).rotation.x = 0.12;
    box(g, black, 0, -0.018, 0.17, 0.1, 0.15, 0.04);
    box(g, paint, 0, 0, -0.31, 0.1, 0.103, 0.25);
    tube(g, ak ? "#b95829" : grey, 0.05, -0.306, 0.072, 0.236);
    tube(g, black, 0.012, -0.58, 0.043, 0.34);
    tube(g, steel, 0.013, -0.75, 0.06, 0.094);
    tube(g, steel, 0.051, -0.466, 0.033, 0.148);
    for (let j = 0; j < 8; j++)
      box(
        g,
        ak ? "#663421" : grey,
        0,
        0.014,
        -0.22 - 0.026 * j,
        0.102,
        0.014,
        0.016,
      );
    for (let z of [-0.19, -0.43, -0.62]) {
      box(g, black, 0, 0.015, z, 0.11, 0.145, 0.025);
    }
    for (const s of [-1, 1]) {
      box(g, black, s * 0.029, 0.109, -0.621, 0.015, 0.06, 0.026);
      box(g, black, s * 0.035, 0.099, -0.12, 0.017, 0.047, 0.049);
      box(g, grey, s * 0.049, -0.005, 0.014, 0.012, 0.024, 0.256);
      for (let j = 0; j < 3; j++)
        box(
          g,
          grey,
          s * 0.053,
          -0.034,
          j * 0.092 - 0.096,
          0.009,
          0.012,
          0.012,
          round,
        ).rotation.z = Math.PI / 2;
    }
    box(g, black, 0, 0.108, -0.62, 0.01, 0.045, 0.015);
    box(g, steel, 0, 0.091, -0.11, 0.069, 0.016, 0.095);
    box(g, grey, 0, 0.06, 0.182, 0.054, 0.04, 0.024);
    box(g, black, 0, 0.065, 0.199, 0.035, 0.009, 0.012);
    for (let i = 0; i < 5; i++)
      box(
        g,
        black,
        0,
        -0.087 - i * 0.043,
        -0.114 - (ak ? i * i * 0.005 : 0),
        0.075,
        0.06,
        0.115,
      ).rotation.x = ak ? i * 0.08 : 0.06;
    if (!ak)
      for (let j = 0; j < 15; j++)
        box(g, grey, 0, 0.097, 0.14 - j * 0.02, 0.073, 0.014, 0.01);
    if (id === 2) {
      box(g, black, 0, 0.123, 0, 0.06, 0.1, 0.2);
      tube(g, black, 0.17, -0.03, 0.093, 0.385);
      for (const z of [-0.235, 0.165]) tube(g, steel, 0.17, z, 0.136, 0.112);
      tube(g, "#163441", 0.17, 0.223, 0.11, 0.005);
      box(g, black, 0, 0.225, 0, 0.065, 0.074, 0.065, round);
    }
  } else if (id < 6) {
    box(g, black, 0, 0, 0, 0.074, 0.07, 0.29);
    box(
      g,
      id === 5 ? "#b6b2a9" : id === 3 ? steel : black,
      0,
      0.058,
      0,
      0.078,
      0.082,
      0.317,
    );
    for (let i = 0; i < 7; i++)
      box(g, grey, 0, 0.053, 0.13 - i * 0.009, 0.08, 0.065, 0.003);
    for (let s of [-1, 1])
      box(g, black, s * 0.025, 0.112, 0.13, 0.017, 0.026, 0.023);
    box(g, black, 0, 0.11, -0.148, 0.013, 0.023, 0.024);
    tube(
      g,
      black,
      0.054,
      -0.19,
      id === 4 ? 0.053 : 0.041,
      id === 4 ? 0.19 : 0.075,
    );
  } else {
    box(g, black, 0, 0, 0.035, 0.052, 0.056, 0.245);
    box(g, steel, 0, 0, -0.086, 0.044, 0.124, 0.016);
    box(g, "#acb4b8", 0, 0, -0.216, 0.016, 0.064, 0.25);
    rod(g, grey, [0, 0.015, -0.32], [0, 0.031, -0.41], 0.01, 0.034);
  }
  if (fp) {
    const arm = (l: boolean) => {
      const x = l ? -0.03 : 0.008,
        y = l ? -0.072 : -0.105,
        z = l ? -0.29 : 0.088;
      rod(
        g,
        "#5c4840",
        [x, y, z],
        [l ? -0.42 : 0.19, -0.43, 0.37],
        0.14,
        0.16,
        round,
      );
      rod(
        g,
        glove,
        [x, y, z],
        [l ? -0.125 : 0.06, l ? -0.164 : -0.195, l ? -0.124 : 0.18],
        0.151,
        0.14,
        round,
      );
      box(g, black, x, y, z, 0.15, 0.122, 0.157, ball);
      for (let j = 0; j < 4; j++)
        box(
          g,
          glove,
          x + (l ? 0.071 : -0.045),
          y + (l ? 0.026 : j * 0.029 - 0.05),
          z + (l ? j * 0.033 - 0.05 : 0),
          0.049,
          l ? 0.096 : 0.028,
          l ? 0.03 : 0.1,
          round,
        ).rotation.z = l ? -0.21 : 1.5;
      box(
        g,
        "#484745",
        x - 0.037,
        y + 0.062,
        z,
        0.05,
        0.054,
        0.116,
        round,
      ).rotation.x = 1.23;
    };
    arm(false);
    if (rifle) arm(true);
  }
  batch(g);
  return g;
}
export function body(p: Parent, t: boolean) {
  const base = group(p),
    g = group(base);
  const cloth = t ? "#bc5832" : "#345980",
    pants = t ? "#695044" : "#283e56";
  box(g, cloth, 0, 1.17, 0, 0.51, 0.61, 0.337);
  box(g, pants, 0, 0.865, 0, 0.48, 0.19, 0.31);
  box(g, black, 0, 0.966, 0, 0.52, 0.087, 0.36);
  box(g, t ? "#63392a" : "#192838", 0, 1.23, -0.016, 0.46, 0.37, 0.36);
  for (let s of [-1, 1]) {
    box(g, cloth, s * 0.18, 1.273, -0.203, 0.065, 0.39, 0.045);
    box(g, glove, s * 0.13, 1.11, -0.234, 0.17, 0.17, 0.074);
    rod(g, cloth, [s * 0.28, 1.387, 0], [s * 0.355, 1.123, -0.17], 0.19, 0.197);
    rod(
      g,
      t ? "#af7354" : pants,
      [s * 0.355, 1.123, -0.17],
      [0.116, 1.31, s === 1 ? -0.32 : -0.62],
      0.137,
      0.137,
    );
  }
  box(g, t ? "#ae6740" : "#20232a", 0, 1.635, 0, 0.339, 0.387, 0.324, ball);
  box(g, t ? "#c3361f" : black, 0, 1.553, 0, 0.326, 0.145, 0.34);
  box(g, black, 0, 1.686, -0.13, 0.311, 0.082, 0.083);
  box(g, t ? "#903323" : cloth, 0, 1.784, 0, 0.4, 0.223, 0.395, ball);
  if (!t) box(g, pants, 0, 1.76, -0.031, 0.386, 0.066, 0.42);
  batch(g);
  const legs = [-1, 1].map((s) => {
    const leg = group(base, s * 0.139, 0.84);
    box(leg, pants, 0, -0.356, 0, 0.225, 0.74, 0.251);
    box(leg, glove, 0, -0.44, -0.088, 0.2, 0.171, 0.134);
    box(leg, black, 0, -0.745, -0.035, 0.23, 0.19, 0.332);
    batch(leg);
    return leg;
  });
  return { base, legs };
}
