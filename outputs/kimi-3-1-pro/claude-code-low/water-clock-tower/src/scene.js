import * as THREE from 'three';

const C = {
  wood: 0x6f3525, woodLight: 0x9a5134, woodDark: 0x3b211b,
  bronze: 0xb88a43, gold: 0xe0b769, copper: 0x8f542f,
  stone: 0x344744, jade: 0x4b8277, red: 0x9d3f2d, dark: 0x14282a
};

function textSprite(text, { size = 46, color = '#ead9ad', bg = '', width = 128, height = 128, scale = .42 } = {}) {
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (bg) { ctx.fillStyle = bg; ctx.fillRect(0, 0, width, height); }
  ctx.fillStyle = color; ctx.font = `${size}px "Songti SC", "SimSun", serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, width / 2, height / 2);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat); sprite.scale.set(scale * width / height, scale, 1);
  return sprite;
}

export class TowerScene {
  constructor(container) {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0a2024, .022);
    this.camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, .1, 120);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);
    this.mats = {};
    for (const [k, color] of Object.entries(C)) this.mats[k] = new THREE.MeshStandardMaterial({ color, roughness: k.includes('bronze') || k === 'gold' ? .34 : .72, metalness: ['bronze', 'gold', 'copper'].includes(k) ? .68 : .06 });
    this.mats.water = new THREE.MeshPhysicalMaterial({ color: 0x70c7cc, transparent: true, opacity: .63, roughness: .12, metalness: .05, transmission: .15, depthWrite: false });
    this.mats.glow = new THREE.MeshBasicMaterial({ color: 0xe8c179, transparent: true, opacity: .35 });
    this.groups = {};
    this.lights();
    this.environment();
    this.buildTower();
    this.buildWheel();
    this.buildGears();
    this.buildDialAndReports();
    this.buildArmillary();
    this.buildWater();
    this.dust();
    this.camera.position.set(12, 8.2, 19);
    this.camera.lookAt(-2, 4.6, 0);
    addEventListener('resize', () => this.resize());
  }
  mesh(geo, mat, parent = this.scene, pos = [0, 0, 0], shadow = true) {
    const m = new THREE.Mesh(geo, typeof mat === 'string' ? this.mats[mat] : mat);
    m.position.set(...pos); m.castShadow = shadow; m.receiveShadow = shadow; parent.add(m); return m;
  }
  box(w, h, d, mat, parent, pos) { return this.mesh(new THREE.BoxGeometry(w, h, d), mat, parent, pos); }
  cylinder(r, h, mat, parent, pos, sides = 24) { return this.mesh(new THREE.CylinderGeometry(r, r, h, sides), mat, parent, pos); }
  torus(r, tube, mat, parent, pos, arc = Math.PI * 2) { return this.mesh(new THREE.TorusGeometry(r, tube, 8, 64, arc), mat, parent, pos); }
  beamBetween(a, b, width, mat, parent = this.scene, depth = width) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), delta = vb.clone().sub(va);
    const beam = this.box(width, delta.length(), depth, mat, parent, va.clone().add(vb).multiplyScalar(.5).toArray());
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize()); return beam;
  }
  lights() {
    this.scene.add(new THREE.HemisphereLight(0xa8d5cf, 0x17211c, 1.35));
    const key = new THREE.DirectionalLight(0xffd79d, 4.1); key.position.set(-7, 14, 11); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); key.shadow.camera.left = -10; key.shadow.camera.right = 10;
    key.shadow.camera.top = 14; key.shadow.camera.bottom = -4; key.shadow.bias = -.0003;
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x5eaeb4, 2.2); rim.position.set(8, 7, -8); this.scene.add(rim);
    const warm = new THREE.PointLight(0xf6b65f, 15, 10, 2); warm.position.set(-2, 6, 3); this.scene.add(warm);
  }
  environment() {
    const ground = this.mesh(new THREE.CircleGeometry(35, 64), new THREE.MeshStandardMaterial({ color: 0x102b2c, roughness: 1 }), this.scene, [0, -.12, 0]);
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; ground.castShadow = false;
    for (let i = 0; i < 3; i++) {
      const r = 5.0 - i * .48, y = i * .16;
      const base = this.cylinder(r, .18, 'stone', this.scene, [0, y, 0], 8); base.receiveShadow = true;
    }
    const ring = this.mesh(new THREE.RingGeometry(5.8, 5.82, 96), new THREE.MeshBasicMaterial({ color: 0x658a7b, transparent: true, opacity: .18 }), this.scene, [0, -.015, 0], false);
    ring.rotation.x = -Math.PI / 2;
  }
  buildTower() {
    this.tower = new THREE.Group(); this.scene.add(this.tower);
    // Rear and side framing is deliberately cut away at the front to reveal the machine.
    for (const x of [-2.25, 2.25]) for (const z of [-1.45, 1.25]) {
      this.box(.25, 7.45, .25, 'wood', this.tower, [x, 4.15, z]);
      this.box(.4, .16, .4, 'woodDark', this.tower, [x, .55, z]);
    }
    for (const y of [1.05, 5.95, 7.95]) {
      this.box(5.1, .20, y === 5.95 ? 1.65 : 3.15, 'woodDark', this.tower, [0, y, y === 5.95 ? -.85 : -.1]);
      if (y !== 5.95) this.box(5.35, .22, .22, 'woodLight', this.tower, [0, y + .06, 1.5]);
      this.box(5.35, .18, .2, 'wood', this.tower, [0, y + .08, -1.68]);
      for (const x of [-2.45, 2.45]) this.box(.18, .18, 3.25, 'woodLight', this.tower, [x, y + .08, -.1]);
    }
    // Balcony rails and repeated uprights.
    for (const y of [6.08, 8.08]) {
      for (const z of [-1.52, 1.43]) {
        this.box(4.8, .10, .10, 'woodLight', this.tower, [0, y + .63, z]);
        for (let i = -5; i <= 5; i++) this.box(.055, .62, .07, 'wood', this.tower, [i * .43, y + .32, z]);
      }
    }
    for (const x of [-2.25, 2.25]) for (const y of [2.0, 6.5]) {
      this.beamBetween([x, y, -1.45], [x, y + 1.45, 1.25], .12, 'woodLight', this.tower);
    }
    // Side staircase hints at the real multi-storey structure.
    for (let i = 0; i < 11; i++) this.box(.85, .11, .28, 'wood', this.tower, [2.75, 1.2 + i * .43, 1.4 - i * .25]);
    this.beamBetween([2.35, 1.0, 1.65], [2.35, 5.9, -1.25], .12, 'woodDark', this.tower);
    this.beamBetween([3.15, 1.0, 1.65], [3.15, 5.9, -1.25], .12, 'woodDark', this.tower);
    this.roof(8.2, 3.05, 2.12);
    // Vertical inscription plaque.
    const plaque = this.box(.46, 1.7, .09, 'woodDark', this.tower, [2.26, 6.96, 1.58]);
    const t = textSprite('水\n运\n仪\n象\n台', { size: 35, width: 64, height: 256, scale: 1.45, color: '#d5b778' });
    t.position.set(2.26, 6.97, 1.65); this.tower.add(t);
  }
  roof(y, halfW, halfD) {
    const g = new THREE.Group(); this.tower.add(g);
    const vertices = new Float32Array([
      -halfW,y,halfD, halfW,y,halfD, 1.35,y+.78,.35,
      halfW,y,halfD, halfW,y,-halfD, 1.35,y+.78,.35,
      halfW,y,-halfD, -halfW,y,-halfD, -1.35,y+.78,-.35,
      -halfW,y,-halfD, -halfW,y,halfD, -1.35,y+.78,-.35,
      -halfW,y,halfD, 1.35,y+.78,.35, -1.35,y+.78,-.35,
      halfW,y,halfD, 1.35,y+.78,.35, halfW,y,-halfD,
      -halfW,y,-halfD, -1.35,y+.78,-.35, halfW,y,-halfD
    ]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(vertices, 3)); geo.computeVertexNormals();
    const mat = this.mats.woodDark.clone(); mat.side = THREE.DoubleSide; this.mesh(geo, mat, g);
    for (const z of [-halfD, halfD]) {
      this.beamBetween([-halfW,y+.02,z], [halfW,y+.02,z], .13, 'woodLight', g);
      for (let i = -10; i <= 10; i++) this.beamBetween([i*halfW/10,y+.025,z], [i*1.35/10,y+.8,z > 0 ? .35 : -.35], .035, 'copper', g);
    }
    for (const x of [-halfW, halfW]) for (const z of [-halfD, halfD]) this.beamBetween([x,y,z], [Math.sign(x)*1.35,y+.8,Math.sign(z)*.35], .12, 'woodLight', g);
    this.box(3.1, .13, .13, 'woodLight', g, [0,y+.82,0]);
  }
  buildWheel() {
    const g = new THREE.Group(); this.scene.add(g); this.groups.wheel = g;
    for (const z of [-.22, .22]) {
      this.torus(1.54, .075, 'bronze', g, [0,0,z]);
      this.torus(1.31, .045, 'copper', g, [0,0,z]);
    }
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2;
      for (const z of [-.18,.18]) {
        const s = this.box(1.43, .065, .07, 'bronze', g, [Math.cos(a)*.74, Math.sin(a)*.74, z]); s.rotation.z = a;
      }
    }
    for (let i = 0; i < 36; i++) {
      const a = i / 36 * Math.PI * 2;
      const scoop = this.box(.20, .30, .54, i % 3 === 0 ? 'gold' : 'copper', g, [Math.cos(a)*1.52, Math.sin(a)*1.52, 0]);
      scoop.rotation.z = a;
      const tooth = this.box(.16, .12, .15, 'gold', g, [Math.cos(a)*1.73, Math.sin(a)*1.73, .02]); tooth.rotation.z = a;
    }
    const axle = this.cylinder(.15, 1.65, 'gold', g, [0,0,0]); axle.rotation.x = Math.PI/2;
    this.cylinder(.27, .48, 'woodDark', g, [0,0,0]).rotation.x = Math.PI/2;
    // Fixed axle supports.
    for (const z of [-.7]) {
      this.box(.24, 2.25, .24, 'woodDark', this.tower, [0,2.35,z]);
      this.box(.55, .28, .35, 'woodLight', this.tower, [0,3.65,z]);
    }
    const e = new THREE.Group(); this.scene.add(e); this.groups.escapement = e;
    this.box(1.7, .12, .13, 'gold', e, [0,0,0]);
    for (const x of [-.63,.63]) {
      const p = this.box(.12, .63, .17, 'bronze', e, [x,-.27,0]); p.rotation.z = x > 0 ? -.15 : .15;
      this.box(.22,.16,.24,'gold',e,[x + (x>0?-.05:.05),-.58,0]);
    }
    this.cylinder(.13,.42,'copper',e,[0,0,0]).rotation.x = Math.PI/2;
    this.beamBetween([0,5.82,.12],[0,6.15,.12],.08,'gold');
    const weight = this.cylinder(.19,.25,'bronze',e,[0,.55,0]); weight.rotation.x = Math.PI/2;
  }
  gearGroup(radius, teeth) {
    const g = new THREE.Group(); this.scene.add(g);
    this.torus(radius*.78,.07,'bronze',g);
    this.cylinder(radius*.18,.24,'gold',g).rotation.x = Math.PI/2;
    for (let i=0;i<6;i++) { const a=i/6*Math.PI*2; const s=this.box(radius*.78,.07,.11,'bronze',g,[Math.cos(a)*radius*.39,Math.sin(a)*radius*.39,0]); s.rotation.z=a; }
    for (let i=0;i<teeth;i++) { const a=i/teeth*Math.PI*2; const t=this.box(radius*.28,.12,.18,'gold',g,[Math.cos(a)*radius,Math.sin(a)*radius,0]); t.rotation.z=a; }
    return g;
  }
  buildGears() {
    this.groups.gearA=this.gearGroup(.73,18); this.groups.gearB=this.gearGroup(.48,12);
    const shaft=this.cylinder(.07,2.0,'copper',this.scene,[3.62,5.35,0]); shaft.rotation.x=0;
    this.beamBetween([2.55,3.65,-.5],[2.55,3.65,.5],.12,'gold');
    // Vertical transmission shaft and bevel-gear suggestion.
    const vertical=this.cylinder(.065,3.25,'gold',this.scene,[1.25,5.35,-.45]);
    for (const y of [4.0,5.0,6.0]) this.cylinder(.14,.12,'copper',this.scene,[1.25,y,-.45]);
    const line = new THREE.LineCurve3(new THREE.Vector3(0,3.65,.55),new THREE.Vector3(0,7.15,.55));
    const geo = new THREE.TubeGeometry(line,1,.018,6,false);
    this.powerLine=this.mesh(geo,new THREE.MeshBasicMaterial({color:0xe6bd68,transparent:true,opacity:0}),this.scene,undefined,false);
  }
  buildDialAndReports() {
    const d=new THREE.Group(); this.scene.add(d); this.groups.dial=d;
    const disc=this.cylinder(1.12,.10,'woodDark',d); disc.rotation.x=Math.PI/2;
    this.torus(1.10,.055,'gold',d,[0,0,.08]); this.torus(.86,.025,'bronze',d,[0,0,.09]);
    const hours=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
    for(let i=0;i<12;i++) {
      const a=i/12*Math.PI*2+Math.PI/2;
      const tick=this.box(.025,i%3===0?.17:.10,.035,'gold',d,[Math.cos(a)*.96,Math.sin(a)*.96,.12]); tick.rotation.z=a-Math.PI/2;
      const s=textSprite(hours[i],{size:48,scale:.29,color:'#e7c886'}); s.position.set(Math.cos(a)*.73,Math.sin(a)*.73,.13); d.add(s);
    }
    const pointer=this.box(.055,.66,.055,'red',d,[0,.38,.18]); pointer.rotation.z=.28;
    this.cylinder(.13,.18,'gold',d,[0,0,.15]).rotation.x=Math.PI/2;
    // Reporting platform behind the cutaway dial.
    for(const x of [-1.65,1.65]) this.box(1.15,.12,1.1,'woodLight',this.scene,[x,6.2,.62]);
    this.groups.jack=this.makeFigure(-1.7,6.87,.55,'red',false);
    this.groups.hammer=this.makeFigure(1.65,6.85,.55,'jade',true);
    this.bell=this.makeBell(2.3,7.0,.55);
    this.box(.12,1.25,.12,'woodDark',this.scene,[2.3,6.62,.55]);
    this.box(.95,.12,.12,'woodLight',this.scene,[1.95,7.62,.55]);
    const drum=this.cylinder(.36,.48,'red',this.scene,[-2.4,6.92,.55]); drum.rotation.z=Math.PI/2;
    for(const x of [-2.65,-2.15]) { const r=this.torus(.36,.025,'gold',this.scene,[x,6.92,.55]); r.rotation.y=Math.PI/2; }
    this.bellFlash=new THREE.PointLight(0xffc976,0,4,2); this.bellFlash.position.set(2.3,7.1,1); this.scene.add(this.bellFlash);
  }
  makeFigure(x,y,z,color,hammer) {
    const g=new THREE.Group(); this.scene.add(g);
    const robe=this.mesh(new THREE.ConeGeometry(.23,.58,8),color,g,[0,-.30,0]);
    const head=this.mesh(new THREE.SphereGeometry(.13,16,12),new THREE.MeshStandardMaterial({color:0xc7956c,roughness:.9}),g,[0,.09,0]);
    this.box(.30,.07,.24,'woodDark',g,[0,.22,0]); this.box(.18,.12,.16,'woodDark',g,[0,.29,0]);
    const arm=this.box(.48,.07,.07,color,g,[hammer?.22:-.22,-.04,.05]); arm.rotation.z=hammer?.35:-.35;
    if(hammer) { const stick=this.box(.055,.58,.055,'woodLight',g,[.42,.13,.05]); stick.rotation.z=-.5; this.box(.22,.12,.13,'gold',g,[.56,.38,.05]); }
    else { const stick=this.box(.055,.55,.055,'woodLight',g,[-.40,.13,.05]); stick.rotation.z=.5; this.box(.18,.11,.12,'gold',g,[-.53,.37,.05]); }
    return g;
  }
  makeBell(x,y,z) {
    const pts=[]; for(let i=0;i<=12;i++){const yy=i/12*.55; const r=.12+.25*Math.pow(1-i/12,2);pts.push(new THREE.Vector2(r,yy));}
    const bell=this.mesh(new THREE.LatheGeometry(pts,32),'bronze',this.scene,[x,y,z]); bell.rotation.z=Math.PI;
    this.torus(.36,.035,'gold',bell,[0,0,0]).rotation.x=Math.PI/2;
    return bell;
  }
  buildArmillary() {
    const g=new THREE.Group(); this.scene.add(g); this.groups.armillary=g;
    const r1=this.torus(1.02,.035,'gold',g); r1.rotation.x=.55;
    const r2=this.torus(.90,.025,'bronze',g); r2.rotation.y=Math.PI/2; r2.rotation.x=.3;
    const r3=this.torus(.74,.025,'gold',g); r3.rotation.x=Math.PI/2; r3.rotation.z=.3;
    const axis=this.cylinder(.035,2.35,'gold',g); axis.rotation.z=.42;
    this.mesh(new THREE.SphereGeometry(.19,20,14),'copper',g);
    for(let i=0;i<24;i++) {const a=i/24*Math.PI*2;const s=this.mesh(new THREE.SphereGeometry(.018,6,4),'gold',g,[Math.cos(a)*1.02,Math.sin(a)*1.02*Math.cos(.55),Math.sin(a)*1.02*Math.sin(.55)]);}
    this.cylinder(.17,.52,'bronze',this.scene,[0,8.28,0]);
    this.cylinder(.65,.13,'woodDark',this.scene,[0,8.07,0]);
  }
  buildWater() {
    // Header tank, constant-level spout and collecting basin.
    this.box(1.1,.18,.9,'woodDark',this.scene,[-1.35,6.36,.05]);
    for(const x of [-1.88,-.82]) this.box(.10,.65,.95,'copper',this.scene,[x,6.57,.05]);
    for(const z of [-.43,.53]) this.box(1.15,.65,.08,'copper',this.scene,[-1.35,6.57,z]);
    this.box(1.0,.05,.78,'water',this.scene,[-1.35,6.73,.05],false);
    const spout=this.cylinder(.11,.48,'bronze',this.scene,[-1.35,6.58,.15]); spout.rotation.x=Math.PI/2;
    const basin=this.cylinder(.72,.20,'stone',this.scene,[-1.35,1.45,.05]);
    this.cylinder(.64,.04,'water',this.scene,[-1.35,1.57,.05]);
    this.waterDrops=[];
    for(let i=0;i<42;i++){const d=this.mesh(new THREE.SphereGeometry(.055,7,6),'water',this.scene,[-1.35,6.5,.08],false);d.scale.y=1.7;this.waterDrops.push(d);}
    // Return pipe and hand-driven chain pump represented along the side.
    const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.35,1.5,-.4),new THREE.Vector3(-3.25,1.5,-.4),new THREE.Vector3(-3.25,6.7,-.4),new THREE.Vector3(-1.4,6.7,-.4)]);
    this.mesh(new THREE.TubeGeometry(curve,48,.055,8,false),'copper',this.scene);
    for(let i=0;i<22;i++){const y=1.6+i*.23;const ring=this.torus(.12,.018,'bronze',this.scene,[-3.25,y,-.4]);ring.rotation.y=i%2?0:Math.PI/2;}
  }
  dust() {
    const n=170, arr=new Float32Array(n*3);
    for(let i=0;i<n;i++){arr[i*3]=(Math.random()-.5)*24;arr[i*3+1]=Math.random()*13;arr[i*3+2]=(Math.random()-.5)*16;}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(arr,3));
    this.particles=new THREE.Points(geo,new THREE.PointsMaterial({color:0xcbbd8d,size:.018,transparent:true,opacity:.32,depthWrite:false}));this.scene.add(this.particles);
  }
  sync(physics) {
    for(const [name,g] of Object.entries(this.groups)) {
      const b=physics.bodies[name]; if(!b)continue;
      const p=b.translation(),q=b.rotation();g.position.set(p.x,p.y,p.z);g.quaternion.set(q.x,q.y,q.z,q.w);
    }
    physics.drops.forEach((b,i)=>{const p=b.translation();this.waterDrops[i].position.set(p.x,p.y,p.z);});
  }
  cameraKeys(t) {
    const keys=[
      {t:0,p:[12,8.0,20],l:[-2.0,4.7,0],f:38},
      {t:4,p:[9,7.0,17],l:[-.8,4.5,0],f:38},
      {t:7,p:[-5.8,6.1,9.2],l:[-.55,4.25,0],f:36},
      {t:10,p:[-4.9,5.8,7.8],l:[-.5,4.5,0],f:35},
      {t:13,p:[2.2,6.2,6.2],l:[0,5.55,0],f:34},
      {t:17,p:[2.4,6.0,6.6],l:[0,5.3,0],f:36},
      {t:20,p:[7.5,5.6,7.5],l:[1.65,4.45,0],f:35},
      {t:23,p:[5.4,7.5,8.4],l:[0,7.0,0],f:37},
      {t:27,p:[5.2,7.5,8.0],l:[.25,7.0,0],f:36},
      {t:30,p:[10.5,8.2,19],l:[-1.8,4.8,0],f:38},
      {t:33,p:[11.3,8.4,20],l:[-1.9,4.8,0],f:38}
    ];
    let a=keys[0],b=keys[1];for(let i=0;i<keys.length-1;i++)if(t>=keys[i].t&&t<=keys[i+1].t){a=keys[i];b=keys[i+1];break;}
    if(t>=33){a=b=keys[keys.length-1];}
    const u=THREE.MathUtils.smoothstep((t-a.t)/(b.t-a.t||1),0,1);
    return {p:a.p.map((v,i)=>THREE.MathUtils.lerp(v,b.p[i],u)),l:a.l.map((v,i)=>THREE.MathUtils.lerp(v,b.l[i],u)),f:THREE.MathUtils.lerp(a.f,b.f,u)};
  }
  updateCamera(t,dt) {
    const k=this.cameraKeys(t);this.camera.position.set(...k.p);this.camera.lookAt(...k.l);this.camera.fov=k.f;this.camera.updateProjectionMatrix();
    this.particles.rotation.y+=dt*.006;
    this.powerLine.material.opacity=t>18&&t<23?.45:0;
  }
  resize(){this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix();this.renderer.setSize(innerWidth,innerHeight);}
  render(){this.renderer.render(this.scene,this.camera);}
}
