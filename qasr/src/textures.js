import * as THREE from 'three';
import { fbm, hash2, clamp } from './util.js';

// Matières générées en code (à remplacer par les textures Poly Haven).
function canvasFrom(size, fn) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  const d = img.data;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const [r, gg, b] = fn(x / size, y / size, x, y);
    const i = (y * size + x) * 4;
    d[i] = clamp(r, 0, 255); d[i + 1] = clamp(gg, 0, 255); d[i + 2] = clamp(b, 0, 255); d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

function tex(c, srgb, rep = [1, 1]) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep[0], rep[1]);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  return t;
}

export function makeTextures() {
  const S = 256;
  const plaster = canvasFrom(S, (u, v, x, y) => {
    const n = fbm(u * 6, v * 6, 5, 6, 1);
    const blot = fbm(u * 3, v * 3, 3, 3, 9);
    const grain = hash2(x, y, 7);
    let k = 0.84 + (n - 0.5) * 0.32 + (grain - 0.5) * 0.07;
    if (blot > 0.6) k -= (blot - 0.6) * 0.5;
    return [k * 255, k * 246, k * 232];
  });
  const sand = canvasFrom(S, (u, v, x, y) => {
    const n = fbm(u * 8, v * 8, 4, 8, 2);
    const warp = fbm(u * 4, v * 4, 3, 4, 5);
    const rip = Math.sin((u * 10 + v * 3 + warp * 1.2) * Math.PI * 2);
    const grain = hash2(x, y, 3);
    const k = 0.88 + (n - 0.5) * 0.18 + rip * 0.035 + (grain - 0.5) * 0.14;
    return [k * 255, k * 242, k * 222];
  });
  const wood = canvasFrom(S, (u, v, x, y) => {
    const w = fbm(u * 4, v * 4, 4, 4, 3);
    const rings = Math.sin((u * 24 + w * 3) * Math.PI * 2) * 0.5 + 0.5;
    const plank = Math.abs(((u * 4) % 1) - 0.5) > 0.47 ? 0.55 : 1;
    const grain = hash2(x, (y / 6) | 0, 11);
    const k = (0.72 + rings * 0.16 + (grain - 0.5) * 0.12) * plank;
    return [k * 255, k * 240, k * 222];
  });
  const stone = canvasFrom(S, (u, v, x, y) => {
    const n = fbm(u * 5, v * 5, 5, 5, 4);
    const cell = fbm(u * 10, v * 4, 2, 4, 8);
    const grain = hash2(x, y, 5);
    let k = 0.78 + (n - 0.5) * 0.4 + (grain - 0.5) * 0.1;
    if (cell < 0.3) k *= 0.9;
    return [k * 255, k * 244, k * 228];
  });
  const soil = canvasFrom(128, (u, v, x, y) => {
    const n = fbm(u * 8, v * 8, 4, 8, 6);
    const grain = hash2(x, y, 13);
    const k = 0.7 + (n - 0.5) * 0.4 + (grain - 0.5) * 0.3;
    return [k * 255, k * 240, k * 225];
  });
  return {
    plaster: tex(plaster, true), plasterBump: tex(plaster, false),
    sand: tex(sand, true, [140, 140]), sandBump: tex(sand, false, [140, 140]),
    wood: tex(wood, true), stone: tex(stone, true, [3, 1]), stoneBump: tex(stone, false, [3, 1]),
    soil: tex(soil, true, [2, 2]),
  };
}

export function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,220,150,1)');
  gr.addColorStop(0.25, 'rgba(255,170,80,0.55)');
  gr.addColorStop(1, 'rgba(255,140,40,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function stripeTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 16;
  const g = c.getContext('2d');
  const bands = [['#e8dcc2', 34], ['#6b4428', 10], ['#e8dcc2', 6], ['#2f3f6e', 14], ['#e8dcc2', 6], ['#6b4428', 10], ['#e8dcc2', 48]];
  let x = 0;
  while (x < 256) for (const [col, w] of bands) { g.fillStyle = col; g.fillRect(x, 0, w, 16); x += w; if (x >= 256) break; }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.set(2, 1);
  return t;
}
