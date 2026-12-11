import * as T from "three";
import { body, city, group, weapon, box, batch } from "./art";
import { Game } from "./game";
export function createView(canvas: HTMLCanvasElement, game: Game) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const gl = renderer.getContext();
  const extension = gl.getExtension("WEBGL_debug_renderer_info");
  const software = extension && /swiftshader|llvmpipe/i.test(
    gl.getParameter(extension.UNMASKED_RENDERER_WEBGL),
  );
  renderer.setPixelRatio(Math.min(software ? 0.85 : 1.6, devicePixelRatio));
  renderer.autoClear = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = software ? T.BasicShadowMap : T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = !software;
  renderer.shadowMap.needsUpdate = true;
  const scene = new T.Scene(),
    hands = new T.Scene(),
    camera = new T.PerspectiveCamera(72, 1, 0.035, 155),
    eye = new T.PerspectiveCamera(62, 1, 0.02, 3);
  scene.background = new T.Color("#8dccea");
  scene.fog = new T.FogExp2("#ffe3c2", 0.015);
  const sky = new T.Mesh(
    new T.SphereGeometry(112, 32, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      vertexShader:
        "varying float v;void main(){ v=position.y/112.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying float v;void main(){gl_FragColor=vec4(mix(vec3(.98,.882,.715),vec3(.19,.59,.88),smoothstep(-.1,.54,v)),1.);}",
    }),
  );
  scene.add(sky);
  for (const s of [scene, hands]) {
    const sun = new T.DirectionalLight("#ffecd3", 2.18);
    sun.position.set(-22, 37, 19);
    s.add(sun, new T.HemisphereLight("#e0efff", "#dfbda3", 1.72));
    if (s === scene) {
      sun.castShadow = true;
      Object.assign(sun.shadow.camera, {
        left: -47,
        right: 47,
        bottom: -47,
        top: 47,
        near: 0.1,
        far: 110,
      });
      const size = software ? 1024 : 2048;
      sun.shadow.mapSize.set(size, size);
      sun.shadow.normalBias = 0.033;
      sun.shadow.bias = -0.00023;
    }
  }
  city(scene);
  const bomb = group(scene);
  box(bomb, "#333229", 0, 0.14, 0, 0.56, 0.28, 0.4);
  box(bomb, "#ff3913", 0, 0.29, 0, 0.22, 0.035, 0.15);
  batch(bomb);
  const arsenal = Array.from({ length: 7 }, (_, i) => weapon(hands, i, true));
  const actors = game.actors.map((a) => {
    const b = body(scene, a.team === "T");
    const guns = arsenal.map((_, id) => {
      let w = weapon(b.base, id);
      w.position.set(0.13, 1.34, -0.36);
      w.scale.setScalar(0.78);
      return w;
    });
    const flash = box(b.base, "#ffae2b", 0.13, 1.36, -1.04, 0.18, 0.18, 0.32);
    if (software) {
      b.base.traverse((o) => (o.castShadow = false));
      const shade = new T.Mesh(
        new T.CircleGeometry(0.46, 12),
        new T.MeshBasicMaterial({ color: 0x301907, transparent: true, opacity: 0.32 }),
      );
      shade.rotation.x = -Math.PI / 2;
      shade.position.y = 0.01;
      b.base.add(shade);
    }
    return { ...b, guns, flash };
  });
  const flash = box(hands, "#ffba35", 0, 0, 0, 0.066, 0.089, 0.18);
  flash.material = new T.MeshLambertMaterial({ emissive: 0xffc637 });
  const traces = Array.from({ length: 16 }, () => {
    const l = new T.Line(
      new T.BufferGeometry().setFromPoints([new T.Vector3(), new T.Vector3()]),
      new T.LineBasicMaterial({
        color: 0xffd276,
        transparent: true,
        opacity: 0.55,
      }),
    );
    l.frustumCulled = false;
    scene.add(l);
    return l;
  });
  let w = 0,
    h = 0;
  function draw() {
    if (w !== innerWidth || h !== innerHeight) {
      w = innerWidth;
      h = innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = eye.aspect = w / h;
      eye.updateProjectionMatrix();
    }
    const p = game.me,
      id = p.gun.id;
    camera.position.set(
      p.x,
      p.hp ? 1.62 + p.y + (p.moving ? 0.024 * Math.sin(p.walk * 2) : 0) : 0.45,
      p.z,
    );
    camera.rotation.set(p.pitch, p.yaw, 0, "YXZ");
    camera.fov = game.scope ? 21 : 72;
    camera.updateProjectionMatrix();
    sky.position.copy(camera.position);
    actors.forEach(({ base, legs, guns, flash }, i) => {
      const a = game.actors[i];
      base.visible = a !== p && !!a.hp;
      if (!base.visible) return;
      base.position.set(a.x, a.y, a.z);
      base.rotation.y = a.yaw;
      legs.forEach(
        (l, j) =>
          (l.rotation.x = a.moving ? Math.sin(a.walk + j * Math.PI) * 0.58 : 0),
      );
      guns.forEach((g, j) => {
        g.visible = a.gun.id === j;
        g.rotation.x = a.pitch;
      });
      flash.visible = a.flash > 0;
    });
    traces.forEach((l, i) => {
      const e = game.effects[i];
      l.visible = !!e;
      if (e) {
        const pos = l.geometry.attributes.position;
        pos.setXYZ(0, e.a[0], e.a[1], e.a[2]);
        pos.setXYZ(1, e.b[0], e.b[1], e.b[2]);
        pos.needsUpdate = true;
      }
    });
    bomb.visible = !game.carrier;
    bomb.position.set(game.bomb.x, 0, game.bomb.z);
    renderer.clear();
    renderer.render(scene, camera);
    if (!p.hp || game.scope) return;
    renderer.clearDepth();
    arsenal.forEach((g, i) => (g.visible = i === id));
    const g = arsenal[id],
      kick = Math.max(0, p.flash) * 0.8,
      bob = p.moving ? 0.007 * Math.sin(p.walk) : 0;
    g.position.set(
      (id < 3 ? 0.218 : 0.184) + bob,
      -0.232 + Math.abs(bob) - (p.reload ? 0.105 : 0),
      -0.52 + kick,
    );
    g.rotation.set(
      0.048 + kick * 1.9 + (p.reload ? 0.44 : 0),
      0.175 + (id === 6 ? kick * 9 : 0),
      p.reload ? -0.66 : -0.048,
    );
    flash.visible = kick > 0 && id !== 6;
    flash.position.copy(
      g.localToWorld(new T.Vector3(0, 0.046, id < 3 ? -0.87 : -0.315)),
    );
    renderer.render(hands, eye);
  }
  return {
    draw,
    dispose() {
      for (const s of [scene, hands])
        s.traverse((o) => {
          if (o instanceof T.InstancedMesh) o.dispose();
          if (o instanceof T.Mesh || o instanceof T.Line) {
            o.geometry.dispose();
            o.material.map?.dispose();
            o.material.dispose();
          }
          if (o instanceof T.DirectionalLight) o.shadow.dispose();
        });
      renderer.dispose();
    },
  };
}
