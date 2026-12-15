import * as THREE from 'three';
import {
  makeWoodTexture, makeTileTexture, makeStoneTexture, makeLatticeTexture,
  makeStarChartTexture, makePlaqueTexture, makeNumeralTexture,
} from './textures.js';

export function createMaterials() {
  const tx = {
    woodDark: makeWoodTexture({ base: '#4a2a17', dark: '#241208', light: '#7a4b2a', seed: 3 }),
    woodRed: makeWoodTexture({ base: '#6a2d1d', dark: '#34140c', light: '#995234', seed: 9 }),
    woodWarm: makeWoodTexture({ base: '#8a5a32', dark: '#4b2a14', light: '#c08b56', seed: 15 }),
    woodLight: makeWoodTexture({ base: '#b0804f', dark: '#6e4728', light: '#dcae77', seed: 21 }),
    tile: makeTileTexture(),
    stone: makeStoneTexture(),
    lattice: makeLatticeTexture(),
    starChart: makeStarChartTexture(),
  };
  // tweak repeats for big architectural surfaces
  tx.woodDark.repeat.set(1.2, 1.8);
  tx.woodRed.repeat.set(1.0, 1.6);
  tx.tile.repeat.set(2.4, 1.8);
  tx.stone.repeat.set(2.5, 1.2);

  const std = (opts) => new THREE.MeshStandardMaterial(opts);
  const mats = {
    stone: std({ map: tx.stone, color: 0xb8b6ae, roughness: 0.9, metalness: 0.02 }),
    stoneDark: std({ map: tx.stone, color: 0x62666a, roughness: 0.92, metalness: 0.02 }),
    stoneWarm: std({ map: tx.stone, color: 0x9a8f7c, roughness: 0.88, metalness: 0.02 }),
    woodDark: std({ map: tx.woodDark, color: 0xbfa78e, roughness: 0.72, metalness: 0.06 }),
    woodRed: std({ map: tx.woodRed, color: 0xc9a58e, roughness: 0.6, metalness: 0.08 }),
    woodWarm: std({ map: tx.woodWarm, color: 0xd0b092, roughness: 0.7, metalness: 0.05 }),
    woodLight: std({ map: tx.woodLight, color: 0xe0c6a4, roughness: 0.62, metalness: 0.04 }),
    roof: std({ map: tx.tile, color: 0x9bc7ba, roughness: 0.44, metalness: 0.28, side: THREE.DoubleSide }),
    roofUnder: std({ color: 0x2a160d, roughness: 0.8, metalness: 0.05 }),
    gold: std({ color: 0xe2b45f, roughness: 0.3, metalness: 0.9, emissive: 0x3d2406, emissiveIntensity: 0.35 }),
    brass: std({ color: 0xc69448, roughness: 0.36, metalness: 0.86, emissive: 0x2a1704, emissiveIntensity: 0.22 }),
    bronze: std({ color: 0x7e6846, roughness: 0.5, metalness: 0.78, emissive: 0x0d0a04, emissiveIntensity: 0.15 }),
    bronzeGreen: std({ color: 0x5f8a78, roughness: 0.52, metalness: 0.62, emissive: 0x07130e, emissiveIntensity: 0.2 }),
    iron: std({ color: 0x2f343c, roughness: 0.48, metalness: 0.82 }),
    black: std({ color: 0x080b10, roughness: 0.85, metalness: 0.1 }),
    redLacquer: std({ color: 0x8d2f1f, roughness: 0.42, metalness: 0.15, emissive: 0x1b0502, emissiveIntensity: 0.25 }),
    redGate: std({ color: 0xa33b25, roughness: 0.5, metalness: 0.1 }),
    paper: std({ map: tx.lattice, emissiveMap: tx.lattice, emissive: 0xffc477, emissiveIntensity: 1.35, color: 0x3a2c22, roughness: 0.8 }),
    windowGlow: new THREE.MeshBasicMaterial({ map: tx.lattice, color: 0xffcb88, transparent: true, opacity: 0.92, toneMapped: true }),
    waterSurface: std({ color: 0x0b3142, roughness: 0.12, metalness: 0.35, emissive: 0x0e5b78, emissiveIntensity: 1.15 }),
    waterGlow: new THREE.MeshBasicMaterial({ color: 0x78e6ff, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }),
    starGlobe: std({
      map: tx.starChart, emissiveMap: tx.starChart, emissive: 0x9fd4ff, emissiveIntensity: 0.55,
      color: 0x6d8ea8, roughness: 0.5, metalness: 0.3,
    }),
    jade: std({ color: 0x7fbca4, roughness: 0.3, metalness: 0.2, emissive: 0x12362b, emissiveIntensity: 0.4 }),
    skin: std({ color: 0xe3b58a, roughness: 0.65, metalness: 0.02 }),
    robeRed: std({ color: 0xb63b2a, roughness: 0.6, metalness: 0.05, emissive: 0x260704, emissiveIntensity: 0.3 }),
    robeTeal: std({ color: 0x2f7d7d, roughness: 0.58, metalness: 0.05, emissive: 0x041a1a, emissiveIntensity: 0.3 }),
    robeGold: std({ color: 0xd6a04c, roughness: 0.52, metalness: 0.2 }),
    hair: std({ color: 0x1b1410, roughness: 0.8, metalness: 0.04 }),
    drumBody: std({ color: 0x9d2b1f, roughness: 0.42, metalness: 0.15, emissive: 0x1f0503, emissiveIntensity: 0.35 }),
    drumHead: std({ color: 0xe9d5ae, roughness: 0.75, metalness: 0.02, emissive: 0x2f2515, emissiveIntensity: 0.25 }),
    porcelain: std({ color: 0x7fb5b4, roughness: 0.24, metalness: 0.15, emissive: 0x0d2022, emissiveIntensity: 0.25 }),
    silhouette: new THREE.MeshBasicMaterial({ color: 0x060c14 }),
    pine: std({ color: 0x12251f, roughness: 0.95, metalness: 0.0 }),
    treeTrunk: std({ color: 0x2a1a11, roughness: 0.95 }),
  };
  mats.__textures = tx;
  mats.__plaque = makePlaqueTexture('水运仪象台');
  mats.__numerals = ['一', '二', '三', '四', '五'].map((t) => makeNumeralTexture(t));
  return mats;
}
