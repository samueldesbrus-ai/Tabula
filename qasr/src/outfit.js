import * as THREE from 'three';
import { clamp, smooth } from './util.js';

// ---------------------------------------------------------------
// 1) Coques ajustées : tissu tiré du corps lui-même (même squelette,
//    mêmes poids), gonflé et lissé pour gommer les muscles.
// 2) Tissu simulé (particules + contraintes) : bas de tunique et
//    châle, qui tombent, heurtent les jambes et ondulent au vent.
// ---------------------------------------------------------------

export function shellGeometry(body, offsetFn, smoothIter = 4) {
  const src = body.geometry;
  const pos = src.attributes.position, nor = src.attributes.normal;
  const n = pos.count;
  const M = body.matrixWorld;
  const s = M.getMaxScaleOnAxis();
  const nm = new THREE.Matrix3().getNormalMatrix(M);
  // soudure des sommets dupliqués (coutures UV)
  const key = i => `${Math.round(pos.getX(i) * 1e4)},${Math.round(pos.getY(i) * 1e4)},${Math.round(pos.getZ(i) * 1e4)}`;
  const weld = new Int32Array(n), groups = new Map();
  for (let i = 0; i < n; i++) { const k = key(i); if (!groups.has(k)) groups.set(k, groups.size); weld[i] = groups.get(k); }
  const G = groups.size;
  const gN = new Float32Array(G * 3), gW = new Float32Array(G * 3), gOff = new Float32Array(G), gLocal = new Float32Array(G * 3);
  const v = new THREE.Vector3(), w = new THREE.Vector3(), nn = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const g = weld[i];
    gN[g * 3] += nor.getX(i); gN[g * 3 + 1] += nor.getY(i); gN[g * 3 + 2] += nor.getZ(i);
    gLocal[g * 3] = pos.getX(i); gLocal[g * 3 + 1] = pos.getY(i); gLocal[g * 3 + 2] = pos.getZ(i);
  }
  for (let g = 0; g < G; g++) {
    v.set(gLocal[g * 3], gLocal[g * 3 + 1], gLocal[g * 3 + 2]).applyMatrix4(M);
    gW[g * 3] = v.x; gW[g * 3 + 1] = v.y; gW[g * 3 + 2] = v.z;
    nn.set(gN[g * 3], gN[g * 3 + 1], gN[g * 3 + 2]).applyMatrix3(nm).normalize();
    gOff[g] = offsetFn(v.x, v.y, v.z, nn);
  }
  // triangles gardés
  const idx = src.index.array;
  const keep = [];
  for (let t = 0; t < idx.length; t += 3) {
    const a = weld[idx[t]], b = weld[idx[t + 1]], c = weld[idx[t + 2]];
    if (gOff[a] >= 0 && gOff[b] >= 0 && gOff[c] >= 0) keep.push(idx[t], idx[t + 1], idx[t + 2]);
  }
  // position gonflée (monde), puis lissage laplacien
  const P = new Float32Array(G * 3);
  for (let g = 0; g < G; g++) {
    nn.set(gN[g * 3], gN[g * 3 + 1], gN[g * 3 + 2]).applyMatrix3(nm).normalize();
    const o = Math.max(0, gOff[g]);
    P[g * 3] = gW[g * 3] + nn.x * o; P[g * 3 + 1] = gW[g * 3 + 1] + nn.y * o; P[g * 3 + 2] = gW[g * 3 + 2] + nn.z * o;
  }
  const adj = Array.from({ length: G }, () => new Set());
  for (let t = 0; t < keep.length; t += 3) {
    const a = weld[keep[t]], b = weld[keep[t + 1]], c = weld[keep[t + 2]];
    adj[a].add(b).add(c); adj[b].add(a).add(c); adj[c].add(a).add(b);
  }
  const used = new Uint8Array(G);
  for (let t = 0; t < keep.length; t++) used[weld[keep[t]]] = 1;
  for (let it = 0; it < smoothIter; it++) {
    const Q = P.slice();
    for (let g = 0; g < G; g++) {
      if (!used[g] || adj[g].size < 3) continue;
      let x = 0, y = 0, z = 0;
      for (const h of adj[g]) { x += P[h * 3]; y += P[h * 3 + 1]; z += P[h * 3 + 2]; }
      const k = adj[g].size;
      Q[g * 3] = P[g * 3] * 0.4 + (x / k) * 0.6; Q[g * 3 + 1] = P[g * 3 + 1] * 0.4 + (y / k) * 0.6; Q[g * 3 + 2] = P[g * 3 + 2] * 0.4 + (z / k) * 0.6;
    }
    P.set(Q);
  }
  // compactage
  const inv = new THREE.Matrix4().copy(M).invert();
  const remap = new Map();
  const outP = [], outSI = [], outSW = [], outI = [];
  const si = src.attributes.skinIndex, sw = src.attributes.skinWeight;
  for (const vi of keep) {
    const g = weld[vi];
    if (!remap.has(g)) {
      remap.set(g, outP.length / 3);
      v.set(P[g * 3], P[g * 3 + 1], P[g * 3 + 2]).applyMatrix4(inv);
      outP.push(v.x, v.y, v.z);
      outSI.push(si.getX(vi), si.getY(vi), si.getZ(vi), si.getW(vi));
      outSW.push(sw.getX(vi), sw.getY(vi), sw.getZ(vi), sw.getW(vi));
    }
    outI.push(remap.get(g));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(outP, 3));
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(outSI, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(outSW, 4));
  geo.setIndex(outI);
  geo.computeVertexNormals();
  return geo;
}

// ---------------- tissu simulé ----------------
export class Cloth {
  constructor(nU, nV, loopU, mat) {
    this.nU = nU; this.nV = nV; this.loop = loopU;
    const N = nU * nV;
    this.N = N;
    this.p = new Float32Array(N * 3);
    this.q = new Float32Array(N * 3);
    this.pin = new Int32Array(N).fill(-1);
    this.pinPos = [];
    this.cons = [];
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    const uv = new Float32Array(N * 2);
    const ind = [];
    const cols = loopU ? nU : nU - 1;
    for (let j = 0; j < nV; j++) for (let i = 0; i < nU; i++) {
      uv[(j * nU + i) * 2] = i / (loopU ? nU : nU - 1);
      uv[(j * nU + i) * 2 + 1] = 1 - j / (nV - 1);
    }
    for (let j = 0; j < nV - 1; j++) for (let i = 0; i < cols; i++) {
      const a = j * nU + i, b = j * nU + ((i + 1) % nU), c = a + nU, d = b + nU;
      ind.push(a, c, b, b, c, d);
    }
    this.geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    this.geo.setIndex(ind);
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.caps = [];
    this.ready = false;
  }
  id(i, j) { return j * this.nU + ((i + this.nU) % this.nU); }
  link(a, b, k = 1) {
    const dx = this.p[a * 3] - this.p[b * 3], dy = this.p[a * 3 + 1] - this.p[b * 3 + 1], dz = this.p[a * 3 + 2] - this.p[b * 3 + 2];
    this.cons.push([a, b, Math.hypot(dx, dy, dz), k]);
  }
  build() {
    const { nU, nV, loop } = this;
    const cols = loop ? nU : nU - 1;
    for (let j = 0; j < nV; j++) for (let i = 0; i < nU; i++) {
      const a = this.id(i, j);
      if (i < cols) this.link(a, this.id(i + 1, j), 0.9);
      if (j < nV - 1) this.link(a, this.id(i, j + 1), 1);
      if (j < nV - 1 && i < cols) { this.link(a, this.id(i + 1, j + 1), 0.6); this.link(this.id(i + 1, j), this.id(i, j + 1), 0.6); }
      if (j < nV - 2) this.link(a, this.id(i, j + 2), 0.35);
      if (i < cols - 1 || (loop && nU > 4)) this.link(a, this.id(i + 2, j), 0.25);
    }
    this.q.set(this.p);
  }
  // déplace tout le tissu d'un bloc (téléportation, assise)
  shift(dx, dy, dz) {
    for (let i = 0; i < this.N; i++) {
      this.p[i * 3] += dx; this.p[i * 3 + 1] += dy; this.p[i * 3 + 2] += dz;
      this.q[i * 3] += dx; this.q[i * 3 + 1] += dy; this.q[i * 3 + 2] += dz;
    }
  }
  step(dt, wind, t) {
    const p = this.p, q = this.q, N = this.N;
    const damp = this.damp || 0.985, g = -9.8 * dt * dt;
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      if (this.pin[i] >= 0) {
        const P = this.pinPos[this.pin[i]];
        q[k] = p[k]; q[k + 1] = p[k + 1]; q[k + 2] = p[k + 2];
        p[k] = P.x; p[k + 1] = P.y; p[k + 2] = P.z;
        continue;
      }
      const flutter = 0.55 + 0.45 * Math.sin(t * 3.1 + i * 0.37) * Math.sin(t * 1.7 + i * 0.11);
      const x = p[k], y = p[k + 1], z = p[k + 2];
      p[k] += (x - q[k]) * damp + wind.x * flutter * dt * dt;
      p[k + 1] += (y - q[k + 1]) * damp + g + wind.y * flutter * dt * dt;
      p[k + 2] += (z - q[k + 2]) * damp + wind.z * flutter * dt * dt;
      q[k] = x; q[k + 1] = y; q[k + 2] = z;
    }
    // rappel doux vers la forme de repos (évite que le tissu reste coincé entre les jambes)
    if (this.rest && this.frame) {
      const e = this.frame.elements, r = this.rest, K = this.shapeK, ss = this.shapeScale ?? 1;
      for (let i = 0; i < N; i++) {
        if (this.pin[i] >= 0) continue;
        const k = i * 3, x = r[k], y = r[k + 1], z = r[k + 2];
        const tx = e[0] * x + e[4] * y + e[8] * z + e[12];
        const ty = e[1] * x + e[5] * y + e[9] * z + e[13];
        const tz = e[2] * x + e[6] * y + e[10] * z + e[14];
        const kk = K[i] * ss;
        p[k] += (tx - p[k]) * kk; p[k + 1] += (ty - p[k + 1]) * kk; p[k + 2] += (tz - p[k + 2]) * kk;
      }
    }
    for (let it = 0; it < (this.iters || 5); it++) {
      for (const [a, b, rest, s] of this.cons) {
        const ia = a * 3, ib = b * 3;
        const wa = this.pin[a] >= 0 ? 0 : 1, wb = this.pin[b] >= 0 ? 0 : 1;
        if (!wa && !wb) continue;
        const dx = p[ib] - p[ia], dy = p[ib + 1] - p[ia + 1], dz = p[ib + 2] - p[ia + 2];
        const L = Math.hypot(dx, dy, dz) || 1e-6;
        const c = ((L - rest) / L) * s / (wa + wb);
        p[ia] += dx * c * wa; p[ia + 1] += dy * c * wa; p[ia + 2] += dz * c * wa;
        p[ib] -= dx * c * wb; p[ib + 1] -= dy * c * wb; p[ib + 2] -= dz * c * wb;
      }
      this.collide();
    }
  }
  collide() {
    const p = this.p;
    for (const c of this.caps) {
      const ax = c.a.x, ay = c.a.y, az = c.a.z;
      const bx = c.b.x - ax, by = c.b.y - ay, bz = c.b.z - az;
      const bb = bx * bx + by * by + bz * bz || 1e-6;
      const r = c.r;
      for (let i = 0; i < this.N; i++) {
        if (this.pin[i] >= 0) continue;
        const k = i * 3;
        const px = p[k] - ax, py = p[k + 1] - ay, pz = p[k + 2] - az;
        const t = clamp((px * bx + py * by + pz * bz) / bb, 0, 1);
        const dx = px - bx * t, dy = py - by * t, dz = pz - bz * t;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < r * r && d2 > 1e-10) {
          const d = Math.sqrt(d2), f = (r - d) / d;
          p[k] += dx * f; p[k + 1] += dy * f; p[k + 2] += dz * f;
        }
      }
    }
    // sol
    if (this.floor !== undefined) for (let i = 0; i < this.N; i++) if (p[i * 3 + 1] < this.floor) p[i * 3 + 1] = this.floor;
  }
  sync() {
    this.geo.attributes.position.needsUpdate = true;
    this.geo.computeVertexNormals();
    this.geo.computeBoundingSphere();
  }
}

export function edgeStripeTexture(base, line, vertical = false) {
  const c = document.createElement('canvas');
  c.width = 16; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 16, 256);
  g.fillStyle = line;
  for (const y of [10, 18, 226, 234]) g.fillRect(0, y, 16, 4);
  // franges
  g.fillStyle = 'rgba(0,0,0,0.18)';
  for (let y = 0; y < 6; y++) g.fillRect(0, y, 16, 1);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
