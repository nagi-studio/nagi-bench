import * as THREE from 'three';
import { createFigure, createSkin, applyPose, lerpPose, idle, walk, aim, float, voxelModel, voxelMaterial } from '@agentbench/voxel-kit';

function paintFace(paint, skin, hair, opts = {}) {
  paint.fill('head', 'all', skin);
  paint.fill('head', ['front', 'back', 'left', 'right'], hair);
  paint.rect('head', 'front', 0, 0, 8, 2, hair);
  paint.rect('head', 'back', 0, 0, 8, 4, hair);
  paint.rect('head', 'front', 1, 3, 2, 1, '#f1eee4');
  paint.rect('head', 'front', 5, 3, 2, 1, '#f1eee4');
  paint.rect('head', 'front', 2, 3, 1, 1, '#242a2d');
  paint.rect('head', 'front', 5, 3, 1, 1, '#242a2d');
  paint.rect('head', 'front', 1, 2, 2, 1, hair);
  paint.rect('head', 'front', 5, 2, 2, 1, hair);
  paint.rect('head', 'front', 3, 6, 2, 1, opts.mouth ?? '#805247');
  paint.rect('head', 'front', 0, 5, 1, 1, skin);
  paint.rect('head', 'front', 7, 5, 1, 1, skin);
  if (opts.old) {
    paint.rect('head', 'front', 0, 1, 8, 1, '#a8a39a');
    paint.rect('head', 'left', 0, 1, 8, 1, '#a8a39a');
    paint.rect('head', 'right', 0, 1, 8, 1, '#a8a39a');
    paint.rect('head', 'front', 2, 5, 4, 1, '#6d6258');
  }
}

function bodyTexture(skin, hair, opts) {
  return createSkin((paint) => {
    paintFace(paint, skin, hair, opts);
    paint.fill('torso', 'all', skin);
    paint.fill('armR', 'all', skin);
    paint.fill('armL', 'all', skin);
    paint.fill('legR', 'all', skin);
    paint.fill('legL', 'all', skin);
  }).texture;
}

function uniformClothes() {
  return createSkin((paint) => {
    paint.fill('torso', 'all', '#263543');
    paint.fill('armR', 'all', '#263543');
    paint.fill('armL', 'all', '#263543');
    paint.fill('legR', 'all', '#202b35');
    paint.fill('legL', 'all', '#202b35');
    paint.rect('torso', 'front', 2, 2, 4, 1, '#a5483c');
    paint.rect('torso', 'front', 3, 3, 2, 1, '#c4ad72');
    paint.rect('torso', 'front', 0, 10, 8, 1, '#141a20');
    paint.rect('torso', 'back', 2, 3, 4, 5, '#314555');
    paint.grain('torso', 'all', 0.05, 11);
  }, { transparent: true }).texture;
}

function collectorClothes() {
  return createSkin((paint) => {
    paint.fill('torso', 'all', '#5c5141');
    paint.fill('armR', 'all', '#79705a');
    paint.fill('armL', 'all', '#79705a');
    paint.fill('legR', 'all', '#343432');
    paint.fill('legL', 'all', '#343432');
    paint.rect('torso', 'front', 0, 0, 8, 12, '#6c604c');
    paint.rect('torso', 'front', 3, 0, 2, 12, '#b6a17b');
    paint.rect('torso', 'front', 0, 10, 8, 1, '#3c352c');
    paint.rect('torso', 'front', 4, 5, 2, 2, '#4b4438');
    paint.grain('torso', 'all', 0.11, 17);
  }, { transparent: true }).texture;
}

function spacesuitClothes(accent = '#3d6274') {
  return createSkin((paint) => {
    paint.fill('head', 'all', '#d8ddd9');
    paint.rect('head', 'front', 1, 2, 6, 4, '#829299');
    paint.erase('head', 'front', 2, 2, 4, 3);
    paint.rect('head', 'front', 0, 6, 8, 1, '#9fa9a8');
    paint.fill('torso', 'all', '#d7dcd8');
    paint.fill('armR', 'all', '#d7dcd8');
    paint.fill('armL', 'all', '#d7dcd8');
    paint.fill('legR', 'all', '#cdd3d0');
    paint.fill('legL', 'all', '#cdd3d0');
    paint.rect('torso', 'front', 1, 2, 6, 4, '#aeb8b7');
    paint.rect('torso', 'front', 2, 3, 4, 2, accent);
    paint.rect('torso', 'front', 3, 3, 2, 1, '#d7b56c');
    for (const face of ['front', 'back', 'left', 'right']) paint.rect('torso', face, 0, 10, 8, 1, '#8b9695');
    paint.rect('armR', 'front', 0, 9, 4, 2, '#9da8a7');
    paint.rect('armL', 'front', 0, 9, 4, 2, '#9da8a7');
    paint.rect('legR', 'front', 0, 9, 4, 2, '#879492');
    paint.rect('legL', 'front', 0, 9, 4, 2, '#879492');
    paint.grain('torso', 'all', 0.035, 23);
  }, { transparent: true }).texture;
}

export const textures = {
  zhangBody: bodyTexture('#c89470', '#202528'),
  collectorBody: bodyTexture('#b98563', '#4a4842', { old: true, mouth: '#70493d' }),
  fatherBody: bodyTexture('#bd8c6a', '#343534', { old: true }),
  zhangClothes: uniformClothes(),
  collectorClothes: collectorClothes(),
  suit: spacesuitClothes(),
  suitCommand: spacesuitClothes('#70483f')
};

function propMesh(geometry, scale = 1) {
  const mesh = new THREE.Mesh(geometry, voxelMaterial({ roughness: 0.72, metalness: 0.28 }));
  mesh.scale.setScalar(scale);
  mesh.castShadow = true;
  return mesh;
}

const pistolGeometry = voxelModel({
  palette: { '#': 0x222b31, g: 0x4b3d31, s: 0x7e8b8c },
  voxel: 0.29,
  layers: [
    ['..####', '..#g##', '..####', '...g#.'],
    ['..####', '..#g##', '..####', '...g#.'],
    ['..####', '..#g##', '..####', '...g#.']
  ]
});

const scopeGeometry = voxelModel({
  palette: { '#': 0x1d262c, s: 0x899597, g: 0x3b3027 },
  voxel: 0.27,
  layers: [
    ['.#####.', '.#sss#.', '.#sss#.', '.#####.'],
    ['.#####.', '.#sss#.', '.#sss#.', '.#####.'],
    ['.#####.', '.#sss#.', '.#sss#.', '.#####.']
  ]
});

const packGeometry = voxelModel({
  palette: { w: 0xb7c1bf, b: 0x465b64, s: 0x7b898a },
  voxel: 0.27,
  layers: [
    ['.wwwww.', 'wwbbbww', 'wbsssbw', 'wbsssbw', 'wbsssbw', 'wwbbbww', '.wwwww.'],
    ['.wwwww.', 'wwbbbww', 'wbsssbw', 'wbsssbw', 'wbsssbw', 'wwbbbww', '.wwwww.']
  ]
});

export function attachPistol(figure, scale = 1) {
  const prop = propMesh(pistolGeometry, scale);
  prop.position.set(0, -0.02, 0.08);
  figure.anchors.handR.add(prop);
  return prop;
}

export function attachScope(figure, scale = 1) {
  const prop = propMesh(scopeGeometry, scale);
  prop.rotation.x = Math.PI / 2;
  prop.position.set(0, 0.06, 0.08);
  figure.anchors.handR.add(prop);
  return prop;
}

export function attachPack(figure) {
  const prop = propMesh(packGeometry, 0.9);
  prop.rotation.x = Math.PI / 2;
  prop.position.set(0, 0.05, -0.10);
  figure.anchors.back.add(prop);
  return prop;
}

export function makeZhang(spacesuit = false) {
  const figure = createFigure({ body: textures.zhangBody, clothes: spacesuit ? textures.suit : textures.zhangClothes, heightM: 1.82, castShadow: true });
  figure.root.name = '章北海';
  if (spacesuit) attachPack(figure);
  return figure;
}

export function makeCollector() {
  const figure = createFigure({ body: textures.collectorBody, clothes: textures.collectorClothes, heightM: 1.76, castShadow: true });
  figure.root.name = '收藏者';
  return figure;
}

export function makeFather() {
  return createFigure({ body: textures.fatherBody, clothes: textures.zhangClothes, heightM: 1.8, castShadow: true });
}

export function makeCrew(index = 0, command = false) {
  const body = index % 3 === 0 ? textures.zhangBody : index % 3 === 1 ? textures.collectorBody : textures.fatherBody;
  const figure = createFigure({ body, clothes: command ? textures.suitCommand : textures.suit, heightM: 1.72 + (index % 4) * 0.025, castShadow: false });
  figure.root.name = command ? `目标${index}` : `航天员${index}`;
  attachPack(figure);
  return figure;
}

export function pose(figure, value) { applyPose(figure, value); }
export { idle, walk, aim, float, lerpPose };
