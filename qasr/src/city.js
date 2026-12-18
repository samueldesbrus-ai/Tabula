import * as THREE from 'three';
import { hash2, fbm, clamp, smooth } from './util.js';
import { FRESCO, panelUV } from './fresco.js';

// ---------------------------------------------------------------
// Ville infinie générée par morceaux (chunks), toujours identique
// pour une même graine : ruelles en labyrinthe, terrasses de colline,
// maisons de terre empilées, escaliers, passages couverts, toits
// praticables, draps tendus et linge entre les façades.
// Tout est fait de boîtes alignées : le rendu et les collisions
// partagent les mêmes volumes.
// ---------------------------------------------------------------
export const C = 3.0;        // une cellule = 3 m : des rues où l'on respire, où passent les ânes
export const S = 3;          // un nœud de rues toutes les 3 cellules
export const STORY = 3.0;    // hauteur d'un étage
export const STEP = 1.5;     // hauteur d'une terrasse de colline
export const CH = 24;        // cellules par chunk (48 m)
let SEED = 1337;
// une ville différente à chaque partie
export function setSeed(v) { SEED = v | 0; hcCache.clear(); }
export const getSeed = () => SEED;
const md = (a, n) => ((a % n) + n) % n;
const h = (a, b, s) => hash2(a, b, SEED + s);

const PLAZA = 4;             // place centrale : |i|,|j| <= 4
export const RC = 24;        // demi-taille de la ville fortifiée (cellules)
const CHAMF = 40;            // pans coupés des remparts
export function zoneOf(i, j) {
  const m = Math.max(Math.abs(i), Math.abs(j)), c = Math.abs(i) + Math.abs(j);
  if (m <= RC && c <= CHAMF) return 'city';
  if (m <= RC + 2 && c <= CHAMF + 3) return 'wall';
  return 'out';
}
const isGate = (i, j) => (Math.abs(i) <= 1 && Math.abs(j) > RC) || (Math.abs(j) <= 1 && Math.abs(i) > RC);
// relief du désert (0 dans la ville)
export function terrainH(x, z) {
  const m = Math.max(Math.abs(x), Math.abs(z)) / C;
  const t = smooth(RC + 4, RC + 18, m);
  if (t <= 0) return -0.02;
  return t * ((fbm(x * 0.016 + 7, z * 0.016 - 3, 3) - 0.45) * 5.5 + (fbm(x * 0.08, z * 0.08, 2) - 0.5) * 0.5) - 0.02 * (1 - t);
}
const inPlaza = (i, j) => Math.abs(i) <= PLAZA && Math.abs(j) <= PLAZA;

// niveau de terrasse (0..4) : colline qui monte vers le nord, ondulée
export function levelAt(i, j) {
  if (inPlaza(i, j) || zoneOf(i, j) !== 'city') return 0;
  const edge = Math.max(Math.abs(i), Math.abs(j));
  if (edge > RC - 3) return 0;
  const d = Math.hypot(i, j);
  const n = fbm(i * 0.045 + 31 + (SEED % 997) * 0.71, j * 0.045 - 17 + (SEED % 991) * 0.53, 3) * 3.2 + Math.max(0, -j) * 0.035 - 1.1;
  return clamp(Math.floor(n * smooth(4, 16, d)), 0, 4);
}

function linkV(I, J) { return h(I, J, 11) < 0.68; }   // segment vertical (I,J)->(I,J+1)
function linkH(I, J) { return h(I, J, 23) < 0.68; }   // segment horizontal (I,J)->(I+1,J)
function openBlock(I, J) { return h(I, J, 37) < 0.08; } // petite place / jardin

// type de cellule : rue, ou clé de la maison qui l'occupe
export function cellKind(i, j) {
  const k = rawKind(i, j);
  if (k.house) {
    const rs = houseCellsCached(k.house);
    if (!rs.some(r => i >= r.i0 && i <= r.i1 && j >= r.j0 && j <= r.j1)) return { street: true, garden: true };
  }
  return k;
}
function rawKind(i, j) {
  const z = zoneOf(i, j);
  if (z === 'out') return { out: true };
  if (z === 'wall') return isGate(i, j) ? { street: true, gate: true } : { wall: true };
  if (inPlaza(i, j)) return { street: true };
  if (Math.max(Math.abs(i), Math.abs(j)) === RC || Math.abs(i) + Math.abs(j) >= CHAMF - 1) return { street: true }; // chemin de ronde au pied des remparts
  const a = md(i, S) === 0, b = md(j, S) === 0;
  const I = Math.floor(i / S), J = Math.floor(j / S);
  if (a && b) return { street: true };
  if (a) {
    if (linkV(I, J)) return { street: true };
    return { house: `${I - 1},${J}` };
  }
  if (b) {
    if (linkH(I, J)) return { street: true };
    return { house: `${I},${J - 1}` };
  }
  if (openBlock(I, J)) return { street: true, garden: true };
  return { house: `${I},${J}` };
}
const isStreet = (i, j) => !!cellKind(i, j).street;
const houseOf = (i, j) => cellKind(i, j).house;

// propriétés d'une maison (déterministes)
const TINTS = ['#e6c79c', '#ddb07a', '#d59c72', '#eedfc6', '#e7bf8c', '#d8a985', '#e2c29a', '#c98d62'];
const ACCENTS = ['#1f3d5c', '#9a2f22', '#c8902e', '#3d5e3a', '#2f7f86', '#efe5d3', '#1f3d5c', '#9a2f22'];
export function houseInfo(key) {
  const [I, J] = key.split(',').map(Number);
  const r = s => h(I, J, s);
  const ci = I * S + 1, cj = J * S + 1;
  const lv = levelAt(ci, cj);
  const near = Math.hypot(ci, cj);
  let stories = 1 + (r(3) < 0.55 ? 1 : 0) + (r(4) < 0.22 ? 1 : 0);
  if (near < 12) stories = Math.min(stories, 2);
  return {
    I, J, lv, stories,
    tint: TINTS[Math.floor(r(5) * TINTS.length)],
    accent: ACCENTS[Math.floor(r(6) * ACCENTS.length)],
    crown: r(7) < 0.35 ? 'saw' : r(7) < 0.55 ? 'step' : 'plain',
    hollow: r(8) < 0.5,
    stairs: stories >= 1 && r(9) < 0.45,
    stoneBase: r(10) < 0.45,
    beams: r(12) < 0.6,
    r,
  };
}

// ---------------------------------------------------------------
// Géométrie : on accumule des boîtes et des formes dans des tableaux
// par matière, puis un seul maillage par matière et par chunk.
// ---------------------------------------------------------------
class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  quad(a, b, c, d, nx, ny, nz, col, uvs) {
    const P = this.p, N = this.n, U = this.u, Cc = this.c;
    for (const [v, t] of [[a, uvs[0]], [b, uvs[1]], [c, uvs[2]], [a, uvs[0]], [c, uvs[2]], [d, uvs[3]]]) {
      P.push(v[0], v[1], v[2]); N.push(nx, ny, nz); U.push(t[0], t[1]); Cc.push(col.r, col.g, col.b);
    }
  }
  // boîte avec UV « monde » (la texture garde sa taille partout)
  box(x0, y0, z0, x1, y1, z1, col, s = 0.35, skip = 0, grime = true) {
    const g = y => (grime ? 0.78 + 0.22 * smooth(0, 1.4, y - y0) : 1);
    const cc = y => ({ r: col.r * g(y), g: col.g * g(y), b: col.b * g(y) });
    const cb = cc(y0), ct = cc(y1);
    const q = (a, b, c, d, nx, ny, nz, uv, lowFirst) => {
      // couleurs par sommet : bas plus sombre
      const P = this.p, N = this.n, U = this.u, Cc = this.c;
      for (const [v, t] of [[a, uv[0]], [b, uv[1]], [c, uv[2]], [a, uv[0]], [c, uv[2]], [d, uv[3]]]) {
        P.push(v[0], v[1], v[2]); N.push(nx, ny, nz); U.push(t[0], t[1]);
        const k = v[1] <= y0 + 1e-4 ? cb : ct; Cc.push(k.r, k.g, k.b);
      }
    };
    if (!(skip & 1)) q([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 0, 1, 0, [[x0 * s, -z1 * s], [x1 * s, -z1 * s], [x1 * s, -z0 * s], [x0 * s, -z0 * s]]);
    if (!(skip & 2)) q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0, 0, 1, [[x0 * s, y0 * s], [x1 * s, y0 * s], [x1 * s, y1 * s], [x0 * s, y1 * s]]);
    if (!(skip & 4)) q([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0, 0, -1, [[-x1 * s, y0 * s], [-x0 * s, y0 * s], [-x0 * s, y1 * s], [-x1 * s, y1 * s]]);
    if (!(skip & 8)) q([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 1, 0, 0, [[-z1 * s, y0 * s], [-z0 * s, y0 * s], [-z0 * s, y1 * s], [-z1 * s, y1 * s]]);
    if (!(skip & 16)) q([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], -1, 0, 0, [[z0 * s, y0 * s], [z1 * s, y0 * s], [z1 * s, y1 * s], [z0 * s, y1 * s]]);
  }
  // prisme triangulaire (créneau en dent de scie) orienté selon x ou z
  tooth(x, y, z, w, hh, d, alongX, col) {
    const P = this.p, N = this.n, U = this.u, Cc = this.c;
    const pts = alongX
      ? [[x - w / 2, y, z - d / 2], [x + w / 2, y, z - d / 2], [x, y + hh, z - d / 2], [x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x, y + hh, z + d / 2]]
      : [[x - d / 2, y, z - w / 2], [x - d / 2, y, z + w / 2], [x - d / 2, y + hh, z], [x + d / 2, y, z - w / 2], [x + d / 2, y, z + w / 2], [x + d / 2, y + hh, z]];
    const tri = (a, b, c) => {
      const A = new THREE.Vector3(...pts[a]), B = new THREE.Vector3(...pts[b]), Cv = new THREE.Vector3(...pts[c]);
      const n = B.clone().sub(A).cross(Cv.clone().sub(A)).normalize();
      for (const v of [A, B, Cv]) { P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); U.push((v.x + v.z) * 0.35, v.y * 0.35); Cc.push(col.r, col.g, col.b); }
    };
    tri(0, 2, 1); tri(3, 4, 5); tri(0, 3, 5); tri(0, 5, 2); tri(1, 2, 5); tri(1, 5, 4);
  }
  // cylindre bas-poly (poutres, pieux)
  cyl(ax, ay, az, bx, by, bz, r, col, seg = 6) {
    const A = new THREE.Vector3(ax, ay, az), B = new THREE.Vector3(bx, by, bz);
    const dir = B.clone().sub(A).normalize();
    const t = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const u = dir.clone().cross(t).normalize(), v = dir.clone().cross(u).normalize();
    const P = this.p, N = this.n, U = this.u, Cc = this.c;
    for (let k = 0; k < seg; k++) {
      const a0 = (k / seg) * Math.PI * 2, a1 = ((k + 1) / seg) * Math.PI * 2;
      const n0 = u.clone().multiplyScalar(Math.cos(a0)).addScaledVector(v, Math.sin(a0));
      const n1 = u.clone().multiplyScalar(Math.cos(a1)).addScaledVector(v, Math.sin(a1));
      const p00 = A.clone().addScaledVector(n0, r), p01 = B.clone().addScaledVector(n0, r);
      const p10 = A.clone().addScaledVector(n1, r), p11 = B.clone().addScaledVector(n1, r);
      for (const [p, n, uu] of [[p00, n0, 0], [p10, n1, 1], [p11, n1, 1], [p00, n0, 0], [p11, n1, 1], [p01, n0, 0]]) {
        P.push(p.x, p.y, p.z); N.push(n.x, n.y, n.z); U.push(uu * 0.3, p === p01 || p === p11 ? 1 : 0); Cc.push(col.r, col.g, col.b);
      }
    }
  }
  // drap tendu avec un léger creux (deux faces)
  sheet(a, b, c, d, sag, col, nu = 6, nv = 4) {
    const P = this.p, N = this.n, U = this.u, Cc = this.c;
    const pt = (s, t) => {
      const x = (1 - s) * ((1 - t) * a[0] + t * d[0]) + s * ((1 - t) * b[0] + t * c[0]);
      const y = (1 - s) * ((1 - t) * a[1] + t * d[1]) + s * ((1 - t) * b[1] + t * c[1]) - Math.sin(Math.PI * s) * Math.sin(Math.PI * t) * sag - Math.sin(Math.PI * s) * sag * 0.5;
      const z = (1 - s) * ((1 - t) * a[2] + t * d[2]) + s * ((1 - t) * b[2] + t * c[2]);
      return [x, y, z];
    };
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const p00 = pt(i / nu, j / nv), p10 = pt((i + 1) / nu, j / nv), p11 = pt((i + 1) / nu, (j + 1) / nv), p01 = pt(i / nu, (j + 1) / nv);
      for (const side of [1, -1]) {
        const tri = side > 0 ? [p00, p10, p11, p00, p11, p01] : [p00, p11, p10, p00, p01, p11];
        for (const p of tri) { P.push(p[0], p[1], p[2]); N.push(0, side, 0); U.push(0, 0); Cc.push(col.r, col.g, col.b); }
      }
    }
  }
  mesh(mat, shadow = true) {
    if (!this.p.length) return null;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (mat.userData.recomputeNormals) g.computeVertexNormals();
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat);
    m.castShadow = shadow; m.receiveShadow = true;
    return m;
  }
}

const col = hex => new THREE.Color(hex);
const cellOf2 = v => Math.floor((v + C / 2) / C);
const mix = (a, b, t) => a.clone().lerp(b, t);

// ---------------------------------------------------------------
// Construction d'un chunk
// ---------------------------------------------------------------
export function buildChunk(cx, cz, M) {
  const i0 = cx * CH, j0 = cz * CH;
  const G = { plaster: new Geo(), stone: new Geo(), paving: new Geo(), earth: new Geo(), wood: new Geo(), dark: new Geo(), cloth: new Geo(), metal: new Geo(), fresco: new Geo() };
  const solids = [];   // {x0,x1,y0,y1,z0,z1, seat?}
  const seats = [];    // rebords où s'asseoir
  const doors = [];    // portes à instancier
  const props = [];    // objets à poser
  const specials = [];
  const sol = (x0, y0, z0, x1, y1, z1, extra) => { const s = { x0, y0, z0, x1, y1, z1, ...extra }; solids.push(s); return s; };
  const X = i => i * C - C / 2, Z = j => j * C - C / 2;      // bords de cellule
  const done = new Set();

  // --- remparts, tours et portes ---
  const WALLH = 7.2;
  for (let j = j0; j < j0 + CH; j++) for (let i = i0; i < i0 + CH; i++) {
    const k = cellKind(i, j);
    const x0 = X(i), z0 = Z(j), x1 = x0 + C, z1 = z0 + C;
    if (k.wall) {
      const nearGate = (Math.abs(i) === 2 && Math.abs(j) > RC) || (Math.abs(j) === 2 && Math.abs(i) > RC);
      const tower = nearGate || ((Math.abs(i) % 8 === 4 || Math.abs(j) % 8 === 4) && Math.max(Math.abs(i), Math.abs(j)) === RC + 2 && h(i, j, 61) < 0.6);
      if (nearGate) { const gc = j < -RC ? '#7ff0ff' : j > RC ? '#ffb347' : i > RC ? '#8dff7a' : '#ff7ad9'; props.push({ type: 'crystal', x: (x0 + x1) / 2, y: WALLH + 3.2 + 0.6, z: (z0 + z1) / 2, s: 0.7, color: gc }); }
      const top = tower ? WALLH + 3.2 : WALLH;
      const wc = col('#d6a878');
      // face intérieure : une longue frise peinte, rongée par endroits
      for (const [di, dj] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        if (zoneOf(i + di, j + dj) !== 'city' || h(i, j, 67 + di * 2 + dj) > 0.78) continue;
        const along = dj !== 0, a = along ? i : j;
        paint(G.fresco, [di, 0, dj], along ? (dj > 0 ? z1 : z0) : (di > 0 ? x1 : x0), along ? x0 : z0, along ? x1 : z1, 2.15, 3.65, FRESCO.frieze[md(a, 4)], 0.86 + h(i, j, 69) * 0.14);
      }
      G.stone.box(x0, -1, z0, x1, 1.6, z1, col('#d8b48c'), 0.45, 1, false);
      G.plaster.box(x0, 1.6, z0, x1, top, z1, wc, 0.35, 0, false);
      sol(x0, -3, z0, x1, top, z1);
      // créneaux en dents de scie vers l'extérieur
      for (const [di, dj] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
        const nk = zoneOf(i + di, j + dj);
        if (nk !== 'out' && !tower) continue;
        if (cellKind(i + di, j + dj).wall && tower) continue;
        const along = dj !== 0;
        for (let q = 0; q < 3; q++) {
          const t = (q + 0.5) / 3;
          const px = along ? x0 + C * t : (di > 0 ? x1 - 0.2 : x0 + 0.2), pz = along ? (dj > 0 ? z1 - 0.2 : z0 + 0.2) : z0 + C * t;
          G.plaster.tooth(px, top, pz, C / 3 * 0.9, 0.6, 0.4, along, wc);
        }
        if (h(i, j, 62 + di + dj * 3) < 0.4) {
          const yy = top - 1.2;
          if (along) G.dark.box(x0 + 0.9, yy, dj > 0 ? z1 : z0 - 0.01, x0 + 1.1, yy + 0.6, dj > 0 ? z1 + 0.01 : z0, col('#120c08'), 0.35, 0, false);
          else G.dark.box(di > 0 ? x1 : x0 - 0.01, yy, z0 + 0.9, di > 0 ? x1 + 0.01 : x0, yy + 0.6, z0 + 1.1, col('#120c08'), 0.35, 0, false);
        }
      }
      continue;
    }
    if (k.gate) {
      // arche de porte : linteau massif au-dessus du passage, cristaux de garde
      G.plaster.box(x0, 4.2, z0, x1, WALLH, z1, col('#d0a070'), 0.35, 0, false);
      sol(x0, 4.2, z0, x1, WALLH, z1);
      if ((Math.abs(i) === 1 && Math.abs(j) > RC) || (Math.abs(j) === 1 && Math.abs(i) > RC)) props.push({ type: 'crystal', x: (x0 + x1) / 2, y: 4.25, z: (z0 + z1) / 2, s: 0.5, hang: true, color: j < -RC ? '#7ff0ff' : j > RC ? '#ffb347' : i > RC ? '#8dff7a' : '#ff7ad9' });
    }
  }

  // --- désert : relief, ruines, rochers, villages, obélisques ---
  let hasOut = false;
  for (let j = j0; j < j0 + CH && !hasOut; j++) for (let i = i0; i < i0 + CH; i++) if (zoneOf(i, j) === 'out') { hasOut = true; break; }
  if (hasOut) {
    // sol de sable : grille lisse
    const N = CH, P = G.earth;
    const hx = (a, b) => terrainH(X(a), Z(b));
    for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) {
      const ia = i0 + a, jb = j0 + b;
      const xa = X(ia), za = Z(jb), xb = xa + C, zb = za + C;
      const y00 = hx(ia, jb), y10 = hx(ia + 1, jb), y11 = hx(ia + 1, jb + 1), y01 = hx(ia, jb + 1);
      const tone = 0.93 + fbm(xa * 0.05, za * 0.05, 2) * 0.14;
      const cc = { r: tone, g: tone * 0.95, b: tone * 0.88 };
      const nrm = new THREE.Vector3(y00 - y10, C, y00 - y01).normalize();
      P.quad([xa, y01, zb], [xb, y11, zb], [xb, y10, za], [xa, y00, za], nrm.x, nrm.y, nrm.z, cc, [[xa * 0.22, -zb * 0.22], [xb * 0.22, -zb * 0.22], [xb * 0.22, -za * 0.22], [xa * 0.22, -za * 0.22]]);
    }
    // éléments par bloc de 8 × 8 cellules
    for (let bj = j0 / 8; bj < (j0 + CH) / 8; bj++) for (let bi = i0 / 8; bi < (i0 + CH) / 8; bi++) {
      const ci = bi * 8 + 4, cj = bj * 8 + 4;
      if (Math.max(Math.abs(ci), Math.abs(cj)) < RC + 9) continue;
      const r = h(bi, bj, 401);
      const bx = X(ci) + (h(bi, bj, 402) - 0.5) * 6, bz = Z(cj) + (h(bi, bj, 403) - 0.5) * 6;
      const by = terrainH(bx, bz);
      if (r < 0.11) village(bi, bj, bx, bz, G, sol, props, M);
      else if (r < 0.27) ruins(bi, bj, bx, bz, G, sol, props);
      else if (r < 0.4) props.push({ type: 'rock', x: bx, y: by, z: bz, s: 3 + h(bi, bj, 404) * 5, seed: bi * 131 + bj });
      else if (r < 0.46) obelisk(bx, by, bz, G, sol, props);
      else if (r < 0.7) props.push({ type: 'rock', x: bx, y: by, z: bz, s: 0.7 + h(bi, bj, 405) * 1.2, seed: bi * 17 + bj * 5 });
    }
  }

  // --- rues, escaliers, murs de soutènement ---
  for (let j = j0; j < j0 + CH; j++) for (let i = i0; i < i0 + CH; i++) {
    const k = cellKind(i, j);
    if (!k.street) continue;
    const L = levelAt(i, j), y = L * STEP;
    const x0 = X(i), z0 = Z(j), x1 = x0 + C, z1 = z0 + C;
    // escalier vers une rue voisine plus haute d'un niveau
    let stairDir = null;
    for (const [di, dj] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
      if (isStreet(i + di, j + dj) && levelAt(i + di, j + dj) === L + 1) { stairDir = [di, dj]; break; }
    }
    const pave = mix(col('#e2c49c'), col('#d2ad82'), h(i, j, 91));
    G.stone.box(x0, y - 3, z0, x1, y, z1, col('#cfae86'), 0.4, 1, false);
    const paved = inPlaza(i, j) ? Math.hypot(i, j) < 2.6 : h(i, j, 92) < 0.12;
    (paved ? G.paving : G.earth).box(x0, y - 0.02, z0, x1, y, z1, pave, paved ? 0.5 : 0.22, 2 | 4 | 8 | 16, false);
    sol(x0, y - 3, z0, x1, y, z1);
    if (stairDir) {
      const [di, dj] = stairDir, n = 6, rise = STEP / n, run = C / n;
      for (let s = 0; s < n; s++) {
        const top = y + rise * (s + 1);
        let a0 = s * run, a1 = C;
        let bx0, bx1, bz0, bz1;
        if (di === 1) { bx0 = x0 + a0; bx1 = x1; bz0 = z0; bz1 = z1; }
        else if (di === -1) { bx0 = x0; bx1 = x1 - a0; bz0 = z0; bz1 = z1; }
        else if (dj === 1) { bz0 = z0 + a0; bz1 = z1; bx0 = x0; bx1 = x1; }
        else { bz0 = z0; bz1 = z1 - a0; bx0 = x0; bx1 = x1; }
        G.paving.box(bx0, top - rise, bz0, bx1, top, bz1, mix(pave, col('#bfa07c'), 0.3), 0.5, 0, false);
        sol(bx0, top - rise, bz0, bx1, top, bz1, { seat: s === 1 || s === 3 });
      }
    }
    // jardin / petite place : palmier ou figuier
    if (k.garden && md(i, S) === 1 && md(j, S) === 1) props.push({ type: h(i, j, 5) < 0.5 ? 'palm' : 'fig', x: x1, y, z: z1 });
    // draps tendus et linge au-dessus des ruelles bordées de maisons
    const a = md(i, S) === 0, b = md(j, S) === 0;
    if ((a || b) && !(a && b) && !inPlaza(i, j)) {
      const hl = a ? houseOf(i - 1, j) : houseOf(i, j - 1), hr = a ? houseOf(i + 1, j) : houseOf(i, j + 1);
      if (hl && hr) {
        const il = houseInfo(hl), ir = houseInfo(hr);
        const top = Math.min(il.lv * STEP + il.stories * STORY, ir.lv * STEP + ir.stories * STORY);
        const rr = h(i, j, 77);
        if (rr < 0.1 && top - y > 3.4) {
          const yy = top - 0.4;
          const c1 = M.clothColors[Math.floor(h(i, j, 78) * M.clothColors.length)];
          if (a) G.cloth.sheet([x0, yy, z0 + 0.2], [x1, yy, z0 + 0.2], [x1, yy, z1 - 0.2], [x0, yy, z1 - 0.2], 0.35, col(c1));
          else G.cloth.sheet([x0 + 0.2, yy, z0], [x0 + 0.2, yy, z1], [x1 - 0.2, yy, z1], [x1 - 0.2, yy, z0], 0.35, col(c1));
        } else if (rr < 0.24 && top - y > 3.2) {
          const yy = Math.min(top - 0.6, y + 3.4);
          const p0 = a ? [x0, yy, z0 + 1] : [x0 + 1, yy, z0], p1 = a ? [x1, yy, z0 + 1] : [x0 + 1, yy, z1];
          G.dark.cyl(...p0, ...p1, 0.008, col('#4a3a2a'), 3);
          for (let g = 0; g < 3; g++) {
            const t = 0.2 + g * 0.3, c2 = col(M.clothColors[Math.floor(h(i + g, j, 79) * M.clothColors.length)]);
            const cx_ = p0[0] + (p1[0] - p0[0]) * t, cz_ = p0[2] + (p1[2] - p0[2]) * t;
            const w = 0.25 + h(i, j + g, 80) * 0.2, hh = 0.5 + h(i + g, j + g, 81) * 0.4;
            if (a) G.cloth.sheet([cx_ - w, yy, cz_], [cx_ + w, yy, cz_], [cx_ + w, yy - hh, cz_ + 0.02], [cx_ - w, yy - hh, cz_ + 0.02], 0.02, c2, 2, 2);
            else G.cloth.sheet([cx_, yy, cz_ - w], [cx_, yy, cz_ + w], [cx_ + 0.02, yy - hh, cz_ + w], [cx_ + 0.02, yy - hh, cz_ - w], 0.02, c2, 2, 2);
          }
        }
        // passage couvert (une pièce qui enjambe la ruelle)
        if (h(i, j, 85) < 0.05 && il.stories >= 2 && ir.stories >= 2 && il.lv === L && ir.lv === L) {
          const yb = y + 2.9, yt = y + STORY * 2;
          G.plaster.box(x0, yb, z0, x1, yt, z1, col(il.tint), 0.35, 0, false);
          G.wood.cyl(a ? x0 : x0 + 0.2, yb - 0.08, a ? z0 + 0.2 : z0, a ? x1 : x0 + 0.2, yb - 0.08, a ? z0 + 0.2 : z1, 0.08, col('#8a6440'));
          G.wood.cyl(a ? x0 : x1 - 0.2, yb - 0.08, a ? z1 - 0.2 : z0, a ? x1 : x1 - 0.2, yb - 0.08, a ? z1 - 0.2 : z1, 0.08, col('#8a6440'));
          sol(x0, yb, z0, x1, yt, z1);
        }
      }
    }
  }

  // --- maisons ---
  for (let j = j0; j < j0 + CH; j++) for (let i = i0; i < i0 + CH; i++) {
    const key = houseOf(i, j);
    if (!key || done.has(key)) continue;
    done.add(key);
    const [hcx, hcz] = chunkOfHouse(key);
    if (hcx !== cx || hcz !== cz) continue;
    buildHouse(key, G, sol, seats, doors, props, specials, M);
  }

  // --- repères massifs ---
  const inChunk = (x, z) => cellOf2(x) >= i0 && cellOf2(x) < i0 + CH && cellOf2(z) >= j0 && cellOf2(z) < j0 + CH;
  if (inChunk(TOWER.x, TOWER.z)) watchtower(TOWER.x, TOWER.z, 0, G, sol, props);
  for (const [x, z, r] of [[0, -170, 16], [175, 30, 13], [-150, 140, 18], [-60, -260, 22], [260, -120, 15]]) {
    if (!inChunk(x, z)) continue;
    const y = terrainH(x, z);
    props.push({ type: 'ring', x, y, z, r });
    G.plaster.box(x - r - 2.5, y - 1, z - 2.5, x - r + 2.5, y + 2.5, z + 2.5, col('#e6d2b0'), 0.45, 0, false);
    G.plaster.box(x + r - 2.5, y - 1, z - 2.5, x + r + 2.5, y + 2.5, z + 2.5, col('#e6d2b0'), 0.45, 0, false);
    sol(x - r - 2.5, y - 2, z - 2.5, x - r + 2.5, y + 2.5, z + 2.5, { seat: false });
    sol(x + r - 2.5, y - 2, z - 2.5, x + r + 2.5, y + 2.5, z + 2.5);
    props.push({ type: 'crystal', x, y: y + r * 1.0, z, s: 1.6, color: '#7ff0ff' });
  }

  // --- maillages ---
  const group = new THREE.Group();
  for (const k of Object.keys(G)) {
    const m = G[k].mesh(M.mats[k], k !== 'dark' && k !== 'fresco');
    if (m) group.add(m);
  }
  return { group, solids, seats, doors, props, specials, cx, cz };
}

// une maison peut déborder sur le chunk voisin : on la construit dans
// le chunk qui contient son bloc d'origine (I,J).
function houseCells(key) {
  const [I, J] = key.split(',').map(Number);
  const rects = [{ i0: I * S + 1, j0: J * S + 1, i1: I * S + 2, j1: J * S + 2, core: true }];
  if (!linkV(I + 1, J)) rects.push({ i0: I * S + 3, j0: J * S + 1, i1: I * S + 3, j1: J * S + 2, ext: 'x' });
  if (!linkH(I, J + 1)) rects.push({ i0: I * S + 1, j0: J * S + 3, i1: I * S + 2, j1: J * S + 3, ext: 'z' });
  if (openBlock(I, J)) rects.shift();
  // découpe autour de la place : on garde le plus grand morceau hors de la place
  const out = [];
  for (const r of rects) {
    const over = r.i1 >= -PLAZA && r.i0 <= PLAZA && r.j1 >= -PLAZA && r.j0 <= PLAZA;
    if (!over) { out.push(r); continue; }
    const pieces = [
      { ...r, i1: Math.min(r.i1, -PLAZA - 1) }, { ...r, i0: Math.max(r.i0, PLAZA + 1) },
      { ...r, j1: Math.min(r.j1, -PLAZA - 1) }, { ...r, j0: Math.max(r.j0, PLAZA + 1) },
    ].filter(p => p.i1 >= p.i0 && p.j1 >= p.j0);
    if (!pieces.length) continue;
    pieces.sort((a, b) => (b.i1 - b.i0 + 1) * (b.j1 - b.j0 + 1) - (a.i1 - a.i0 + 1) * (a.j1 - a.j0 + 1));
    out.push(pieces[0]);
  }
  const inner = (a, b) => Math.max(Math.abs(a), Math.abs(b)) <= RC - 1 && Math.abs(a) + Math.abs(b) < CHAMF - 1 && zoneOf(a, b) === 'city';
  const kept = out.filter(r => inner(r.i0, r.j0) && inner(r.i1, r.j1) && inner(r.i0, r.j1) && inner(r.i1, r.j0));
  if (kept.length && !kept.some(r => r.core)) kept[0].core = true, delete kept[0].ext;
  return kept;
}
const hcCache = new Map();
export function houseCellsCached(key) {
  let v = hcCache.get(key);
  if (!v) { v = houseCells(key); hcCache.set(key, v); if (hcCache.size > 20000) hcCache.clear(); }
  return v;
}
export function chunkOfHouse(key) {
  const [I, J] = key.split(',').map(Number);
  return [Math.floor((I * S + 1) / CH), Math.floor((J * S + 1) / CH)];
}

const LANDMARKS = { '3,-4': 'dome', '-5,2': 'windtower', '4,4': 'observatory', '-4,-5': 'redtower', '-7,-7': 'windtower', '7,-6': 'redtower' };
function buildHouse(key, G, sol, seats, doors, props, specials, M) {
  const info = houseInfo(key);
  const lm = LANDMARKS[key];
  if (lm) { const R0 = houseCellsCached(key).find(r => r.core); if (R0) { landmark(lm, R0, info, G, sol, props); return; } }
  const rects = houseCellsCached(key).map(r => ({ ...r }));
  if (!rects.length) return;
  const base = info.lv * STEP;
  const tint = col(info.tint);
  const rimH = 0.55, rimT = 0.3;
  const X = i => i * C - C / 2, Z = j => j * C - C / 2;
  const r = info.r;
  rects.forEach((R, idx) => {
    // hauteur : l'extension est parfois plus basse (terrasse)
    let st = info.stories;
    if (!R.core && st > 1 && r(40 + idx) < 0.5) st -= 1;
    const isStairs = !R.core && info.stairs && info.stories === 1;
    R.top = base + st * STORY + (R.core ? 0 : -0.01);
    R.st = st;
    R.isStairs = isStairs;
  });
  const coreTop = rects[0].core ? rects[0].top : base + STORY;

  for (const R of rects) {
    const x0 = X(R.i0), x1 = X(R.i1) + C, z0 = Z(R.j0), z1 = Z(R.j1) + C;
    if (R.isStairs) { buildStairs(R, x0, x1, z0, z1, base, coreTop, G, sol, tint, seats); continue; }
    const top = R.top, floorTop = top - rimH;
    const hollow = R.core && info.hollow && R.i1 - R.i0 >= 1 && R.j1 - R.j0 >= 1;
    if (hollow) {
      const wt = 0.3;
      // murs, plancher, toit
      G.paving.box(x0, base - 0.4, z0, x1, base + 0.03, z1, col('#c9a882'), 0.5, 0, false);
      sol(x0, base - 3, z0, x1, base + 0.03, z1);
      R.hollowWalls = { x0, x1, z0, z1, wt };
    } else {
      // volume plein : le dessus est la terrasse
      G.plaster.box(x0, base - 1, z0, x1, floorTop, z1, tint, 0.35, 0);
      sol(x0, base - 3, z0, x1, floorTop, z1);
      if (info.stoneBase) G.stone.box(x0 - 0.03, base - 0.2, z0 - 0.03, x1 + 0.03, base + 0.7 + r(50) * 0.6, z1 + 0.03, col('#d8b48c'), 0.45, 1, false);
    }
    // parapets sur les bords qui ne touchent pas un volume plus haut de la même maison
    const edges = [
      ['n', x0, z0, x1, z0 + rimT], ['s', x0, z1 - rimT, x1, z1], ['w', x0, z0, x0 + rimT, z1], ['e', x1 - rimT, z0, x1, z1],
    ];
    for (const [side, ax, az, bx, bz] of edges) {
      const nb = rects.find(o => o !== R && touches(R, o, side));
      if (nb && nb.top >= top - 0.05) continue;
      G.plaster.box(ax, floorTop - 0.01, az, bx, top, bz, mix(tint, col('#fff4e0'), 0.06), 0.35, 0, false);
      const crownH = info.crown === 'saw' ? 0.42 : info.crown === 'step' ? 0.32 : 0;
      sol(ax, floorTop, az, bx, top + crownH, bz, { seat: !crownH });
      // couronnement
      const alongX = side === 'n' || side === 's';
      const len = alongX ? bx - ax : bz - az;
      if (info.crown === 'saw') {
        const n = Math.max(2, Math.round(len / 0.55));
        for (let k = 0; k < n; k++) {
          const t = (k + 0.5) / n;
          const px = alongX ? ax + len * t : (ax + bx) / 2, pz = alongX ? (az + bz) / 2 : az + len * t;
          G.plaster.tooth(px, top, pz, len / n * 0.92, 0.42, rimT, alongX, tint);
        }
      } else if (info.crown === 'step') {
        const n = Math.max(2, Math.round(len / 0.9));
        for (let k = 0; k < n; k++) {
          if (k % 2) continue;
          const t0 = k / n, t1 = (k + 1) / n;
          if (alongX) G.plaster.box(ax + len * t0, top, az, ax + len * t1, top + 0.32, bz, tint, 0.35, 0, false);
          else G.plaster.box(ax, top, az + len * t0, bx, top + 0.32, az + len * t1, tint, 0.35, 0, false);
        }
      }
    }
    // façades sur rue
    for (const side of ['n', 's', 'e', 'w']) facade(R, side, x0, x1, z0, z1, base, top, info, G, sol, doors, specials, key, props);
  }

  // maisons visitables : plusieurs étages, vraies fenêtres, escalier en lacet, trappe sur le toit
  for (const R of rects) {
    if (!R.hollowWalls) continue;
    const { x0, x1, z0, z1, wt } = R.hollowWalls;
    const floorTop = R.top - rimH, ft = floorTop - 0.3;
    const door = R.door;
    const ix0 = x0 + wt, ix1 = x1 - wt, iz0 = z0 + wt, iz1 = z1 - wt;
    const alongX = ix1 - ix0 >= iz1 - iz0;               // l'escalier suit la grande longueur
    const L = alongX ? ix1 - ix0 : iz1 - iz0, Wd = alongX ? iz1 - iz0 : ix1 - ix0;
    const st = L >= 4.6 && Wd >= 3.2 ? R.st : 1;         // trop petit : un seul niveau
    const lvl = k => (k >= st ? floorTop : base + k * STORY);
    // escaliers : deux couloirs de 1 m contre le mur du fond, sens alternés
    const LW = 1.0, s0 = 1.3, Ls = Math.min(L - s0 - 0.7, 3.6);
    let latFar = true, lonStart = true;
    const laneRect = k => {
      let l0 = k % 2 ? Wd - 2 * LW : Wd - LW;                     // couloir A (pair) contre le mur, B (impair) à côté
      if (!latFar) l0 = Wd - LW - l0;
      const l1 = l0 + LW;
      const a0 = lonStart ? s0 : L - s0 - Ls, a1 = a0 + Ls;
      return alongX ? { x0: ix0 + a0, x1: ix0 + a1, z0: iz0 + l0, z1: iz0 + l1 } : { x0: ix0 + l0, x1: ix0 + l1, z0: iz0 + a0, z1: iz0 + a1 };
    };
    // zone devant la porte (à l'intérieur) qui doit rester libre
    const doorZone = !door ? null : door.side === 'n' ? { x0: door.u - 0.9, x1: door.u + 0.9, z0: z0, z1: z0 + 1.8 } : door.side === 's' ? { x0: door.u - 0.9, x1: door.u + 0.9, z0: z1 - 1.8, z1: z1 }
      : door.side === 'w' ? { x0: x0, x1: x0 + 1.8, z0: door.u - 0.9, z1: door.u + 0.9 } : { x0: x1 - 1.8, x1: x1, z0: door.u - 0.9, z1: door.u + 0.9 };
    const hit = (a, b) => a && b && a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;
    if (doorZone) {
      search: for (const lf of [true, false]) for (const ls of [true, false]) {
        latFar = lf; lonStart = ls;
        if (!hit(doorZone, laneRect(0)) && !hit(doorZone, laneRect(1))) break search;
      }
    }
    const tintC = col(info.tint), floorC = col('#c9a882'), woodC = col('#8a6440');
    // dalle percée d'un trou rectangulaire
    const slab = (y0, y1, hole, mat, c) => {
      const boxes = [];
      if (!hole) boxes.push([x0, z0, x1, z1]);
      else {
        boxes.push([x0, z0, x1, hole.z0], [x0, hole.z1, x1, z1], [x0, hole.z0, hole.x0, hole.z1], [hole.x1, hole.z0, x1, hole.z1]);
      }
      for (const [a, b, c2, d] of boxes) if (c2 - a > 0.01 && d - b > 0.01) { mat.box(a, y0, b, c2, y1, d, c, 0.45, 0, false); sol(a, y0, b, c2, y1, d); }
    };
    // sol du rez-de-chaussée
    G.paving.box(x0, base - 0.4, z0, x1, base + 0.03, z1, floorC, 0.5, 0, false);
    sol(x0, base - 3, z0, x1, base + 0.03, z1);
    // planchers intermédiaires et toit, percés au-dessus de l'escalier qui y mène
    for (let k = 1; k <= st; k++) {
      const hole = st > 1 || k < st ? laneRect(k - 1) : null;
      const y1 = lvl(k), y0 = y1 - 0.28;
      if (k < st) slab(y0, y1, hole, G.wood, col('#9a7650'));
      else slab(y0, y1, st > 1 ? hole : null, G.plaster, tintC);
      if (k === st && st > 1) {
        // trappe : rebord de bois autour de l'ouverture du toit
        const hR = hole;
        G.wood.box(hR.x0 - 0.08, y1, hR.z0 - 0.08, hR.x1 + 0.08, y1 + 0.12, hR.z0, woodC, 0.35, 0, false);
        G.wood.box(hR.x0 - 0.08, y1, hR.z1, hR.x1 + 0.08, y1 + 0.12, hR.z1 + 0.08, woodC, 0.35, 0, false);
      }
    }
    // marches
    for (let k = 0; k < st && st > 1; k++) {
      const y0 = lvl(k), y1 = lvl(k + 1), lr = laneRect(k);
      const n = Math.max(8, Math.round((y1 - y0) / 0.25)), fwd = k % 2 === 0;
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n, yy = y0 + (y1 - y0) * (i + 1) / n;
        const u0 = fwd ? t0 : 1 - t1, u1 = fwd ? t1 : 1 - t0;
        let bx0, bx1, bz0, bz1;
        if (alongX) { bx0 = lr.x0 + (lr.x1 - lr.x0) * u0; bx1 = lr.x0 + (lr.x1 - lr.x0) * u1; bz0 = lr.z0; bz1 = lr.z1; }
        else { bz0 = lr.z0 + (lr.z1 - lr.z0) * u0; bz1 = lr.z0 + (lr.z1 - lr.z0) * u1; bx0 = lr.x0; bx1 = lr.x1; }
        G.plaster.box(bx0, yy - 0.25, bz0, bx1, yy, bz1, mix(tintC, col('#fff4e0'), 0.1), 0.35, 0, false);
        sol(bx0, y0 - 0.05, bz0, bx1, yy, bz1, { stair: true });
      }
    }
    // murs : vraies fenêtres à chaque étage (on peut s'y cacher et tirer au travers)
    const WIN = 0.95, WY0 = 1.0, WY1 = 2.0;
    const nearStairs = (side, u0, u1) => {
      if (st < 2) return false;
      for (let kk = 0; kk < st; kk++) {
        const lr = laneRect(kk);
        const d = side === 'n' ? lr.z0 - iz0 : side === 's' ? iz1 - lr.z1 : side === 'w' ? lr.x0 - ix0 : ix1 - lr.x1;
        if (d > 0.8) continue;
        const lu0 = side === 'n' || side === 's' ? lr.x0 : lr.z0, lu1 = side === 'n' || side === 's' ? lr.x1 : lr.z1;
        if (u1 > lu0 - 0.4 && u0 < lu1 + 0.4) return true;
      }
      return false;
    };
    const wall = (side, a0, a1) => {
      const ax = side === 'n' || side === 's';
      const put = (u0, u1, y0, y1) => {
        if (u1 - u0 < 0.02 || y1 - y0 < 0.02) return;
        let bx0, bx1, bz0, bz1;
        if (ax) { bx0 = u0; bx1 = u1; bz0 = side === 'n' ? z0 : z1 - wt; bz1 = bz0 + wt; }
        else { bz0 = u0; bz1 = u1; bx0 = side === 'w' ? x0 : x1 - wt; bx1 = bx0 + wt; }
        G.plaster.box(bx0, y0, bz0, bx1, y1, bz1, tintC, 0.35, 0, y0 < base + 0.1);
        sol(bx0, y0, bz0, bx1, y1, bz1);
      };
      const frame = (u, y0, y1) => { // linteau et appui en bois, dépassant un peu
        const o = 0.06;
        if (ax) { const zz = side === 'n' ? z0 - o : z1 - wt; G.wood.box(u - WIN / 2 - 0.1, y1, zz, u + WIN / 2 + 0.1, y1 + 0.1, zz + wt + o, woodC, 0.35, 0, false); G.wood.box(u - WIN / 2 - 0.05, y0 - 0.06, zz, u + WIN / 2 + 0.05, y0, zz + wt + o, woodC, 0.35, 0, false); }
        else { const xx = side === 'w' ? x0 - o : x1 - wt; G.wood.box(xx, y1, u - WIN / 2 - 0.1, xx + wt + o, y1 + 0.1, u + WIN / 2 + 0.1, woodC, 0.35, 0, false); G.wood.box(xx, y0 - 0.06, u - WIN / 2 - 0.05, xx + wt + o, y0, u + WIN / 2 + 0.05, woodC, 0.35, 0, false); }
      };
      const len = a1 - a0;
      const nWin = Math.max(1, Math.floor(len / 2.6));
      for (let k = 0; k < st; k++) {
        const yb = k === 0 ? base - 1 : lvl(k) - 0.28, yt = k + 1 >= st ? ft : lvl(k + 1) - 0.28;
        const holes = [];
        if (k === 0 && door && door.side === side) holes.push({ u0: door.u - 0.6, u1: door.u + 0.6, y0: base, y1: base + 2.25, door: true });
        for (let w = 0; w < nWin; w++) {
          const u = a0 + (len * (w + 0.5)) / nWin;
          if (holes.some(hh => u + WIN / 2 > hh.u0 - 0.3 && u - WIN / 2 < hh.u1 + 0.3)) continue;
          if (nearStairs(side, u - WIN / 2, u + WIN / 2)) continue;
          if (r(300 + k * 7 + w + side.charCodeAt(0)) < 0.25) continue;
          holes.push({ u0: u - WIN / 2, u1: u + WIN / 2, y0: lvl(k) + WY0, y1: Math.min(lvl(k) + WY1, yt - 0.2) });
        }
        holes.sort((p, q) => p.u0 - q.u0);
        let cur = a0;
        for (const hh of holes) {
          put(cur, hh.u0, yb, yt);
          put(hh.u0, hh.u1, yb, hh.y0);
          put(hh.u0, hh.u1, hh.y1, yt);
          if (!hh.door) frame((hh.u0 + hh.u1) / 2, hh.y0, hh.y1);
          cur = hh.u1;
        }
        put(cur, a1, yb, yt);
      }
    };
    wall('n', x0, x1); wall('s', x0, x1); wall('w', z0 + wt, z1 - wt); wall('e', z0 + wt, z1 - wt);
    // rez-de-chaussée : banquette contre le mur opposé à l'escalier (sauf porte), tapis et table hors du passage
    const benchSide = alongX ? (latFar ? 'n' : 's') : (latFar ? 'w' : 'e');
    const benchRect = benchSide === 'n' ? { x0: ix0 + 0.4, x1: ix1 - 0.4, z0: iz0, z1: iz0 + 0.5 } : benchSide === 's' ? { x0: ix0 + 0.4, x1: ix1 - 0.4, z0: iz1 - 0.5, z1: iz1 }
      : benchSide === 'w' ? { x0: ix0, x1: ix0 + 0.5, z0: iz0 + 0.4, z1: iz1 - 0.4 } : { x0: ix1 - 0.5, x1: ix1, z0: iz0 + 0.4, z1: iz1 - 0.4 };
    if (!hit(doorZone, benchRect)) { G.plaster.box(benchRect.x0, base, benchRect.z0, benchRect.x1, base + 0.42, benchRect.z1, tintC, 0.35, 0, false); sol(benchRect.x0, base, benchRect.z0, benchRect.x1, base + 0.42, benchRect.z1, { seat: true }); }
    const cxm = (ix0 + ix1) / 2, czm = (iz0 + iz1) / 2;
    const free = Math.max(0.8, Wd - 2 * LW);                       // largeur libre entre banquette et escalier
    const lat = latFar ? Math.min(1.2, free / 2) : Wd - Math.min(1.2, free / 2);
    let tx = alongX ? cxm : ix0 + lat, tz = alongX ? iz0 + lat : czm;
    // pied de l'escalier : la zone d'accès devant la première marche reste libre
    const l0 = laneRect(0), foot = alongX ? { x0: lonStart ? ix0 : l0.x1, x1: lonStart ? l0.x0 : ix1, z0: l0.z0 - 0.6, z1: l0.z1 + 0.6 } : { x0: l0.x0 - 0.6, x1: l0.x1 + 0.6, z0: lonStart ? iz0 : l0.z1, z1: lonStart ? l0.z0 : iz1 };
    for (const off of [0, 1.2, -1.2, 1.8, -1.8, 2.4, -2.4]) {
      const cx2 = alongX ? cxm + off : tx, cz2 = alongX ? tz : czm + off;
      const zr = { x0: cx2 - 0.9, x1: cx2 + 0.9, z0: cz2 - 0.9, z1: cz2 + 0.9 };
      if (!hit(doorZone, zr) && !(st > 1 && hit(foot, zr))) { tx = cx2; tz = cz2; break; }
    }
    G.cloth.sheet([tx - 1, base + 0.05, tz - 0.6], [tx + 1, base + 0.05, tz - 0.6], [tx + 1, base + 0.05, tz + 0.6], [tx - 1, base + 0.05, tz + 0.6], 0, col(info.accent === '#efe5d3' ? '#9a2f22' : info.accent), 2, 2);
    G.wood.box(tx - 0.35, base, tz - 0.3, tx + 0.35, base + 0.35, tz + 0.3, col('#a07a52'), 0.5, 0, false);
    sol(tx - 0.35, base, tz - 0.3, tx + 0.35, base + 0.35, tz + 0.3);
    props.push({ type: 'lamp', x: tx, y: base + 0.35, z: tz });
    // à chaque étage : caisses et jarres derrière lesquelles se cacher, une lampe
    for (let k = 0; k < st; k++) {
      const y = lvl(k);
      const cz_ = alongX ? (latFar ? iz0 + 0.45 : iz1 - 0.45) : null, cx_ = alongX ? null : (latFar ? ix0 + 0.45 : ix1 - 0.45);
      const corners = alongX ? [[ix0 + 0.45, cz_], [ix1 - 0.45, cz_]] : [[cx_, iz0 + 0.45], [cx_, iz1 - 0.45]];
      corners.forEach(([cx, cz], q) => {
        if (k === 0) return;
        if (r(500 + k * 3 + q) < 0.5) { G.wood.box(cx - 0.4, y, cz - 0.4, cx + 0.4, y + 0.8, cz + 0.4, col('#8a6440'), 0.5, 0, false); sol(cx - 0.4, y, cz - 0.4, cx + 0.4, y + 0.8, cz + 0.4); }
        else props.push({ type: 'jar', x: cx, y, z: cz }, { type: 'jar', x: cx + (q ? -0.5 : 0.5), y, z: cz + 0.1, s: 0.7 });
      });
      if (k > 0) props.push({ type: 'lamp', x: alongX ? cxm : cx_, y, z: alongX ? cz_ : czm });
      // une alcôve à rideaux contre le petit mur : on s'y cache
      {
        const end = lonStart ? 'hi' : 'lo';                         // côté opposé au départ de l'escalier
        const hy = k + 1 >= st ? ft : lvl(k + 1) - 0.3;
        const cc = col(['#9a2f22', '#1f3d5c', '#c8902e', '#3d5e3a'][Math.floor(r(540 + k) * 4)]);
        let hx, hz, sheetA, sheetB;
        if (alongX) {
          const wx = end === 'hi' ? ix1 : ix0, dx = end === 'hi' ? -0.9 : 0.9;
          hx = wx + dx / 2; hz = latFar ? iz0 + 1.2 : iz1 - 1.2;
          sheetA = [[wx + dx, hy, hz - 0.75], [wx + dx, hy, hz + 0.75], [wx + dx, y + 0.05, hz + 0.75], [wx + dx, y + 0.05, hz - 0.75]];
        } else {
          const wz = end === 'hi' ? iz1 : iz0, dz = end === 'hi' ? -0.9 : 0.9;
          hz = wz + dz / 2; hx = latFar ? ix0 + 1.2 : ix1 - 1.2;
          sheetA = [[hx - 0.75, hy, wz + dz], [hx + 0.75, hy, wz + dz], [hx + 0.75, y + 0.05, wz + dz], [hx - 0.75, y + 0.05, wz + dz]];
        }
        const zoneOk = !(k === 0 && hit(doorZone, { x0: hx - 0.8, x1: hx + 0.8, z0: hz - 0.8, z1: hz + 0.8 }));
        if (zoneOk && r(530 + k) < 0.75) {
          G.cloth.sheet(...sheetA, 0.02, cc, 6, 4);
          G.wood.cyl(sheetA[0][0], hy - 0.02, sheetA[0][2], sheetA[1][0], hy - 0.02, sheetA[1][2], 0.025, col('#6a4a30'), 5);
          props.push({ type: 'hide', x: hx, y, z: hz, r: 0.7 });
        }
      }
    }
  }
}

function touches(R, o, side) {
  if (side === 'n') return o.j1 === R.j0 - 1 && o.i0 <= R.i1 && o.i1 >= R.i0;
  if (side === 's') return o.j0 === R.j1 + 1 && o.i0 <= R.i1 && o.i1 >= R.i0;
  if (side === 'w') return o.i1 === R.i0 - 1 && o.j0 <= R.j1 && o.j1 >= R.j0;
  return o.i0 === R.i1 + 1 && o.j0 <= R.j1 && o.j1 >= R.j0;
}

// escalier extérieur maçonné qui monte sur le toit
function buildStairs(R, x0, x1, z0, z1, base, topY, G, sol, tint, seats) {
  const alongX = R.ext === 'x' ? false : true; // on monte le long de la plus grande dimension
  const L = alongX ? x1 - x0 : z1 - z0;
  const rise = topY - 0.55 - base;
  const n = Math.max(4, Math.round(rise / 0.25));
  const run = (L - 0.6) / n;
  for (let s = 0; s < n; s++) {
    const tp = base + (rise * (s + 1)) / n;
    let bx0, bx1, bz0, bz1;
    if (alongX) { bx0 = x1 - 0.6 - run * (s + 1); bx1 = x1; bz0 = z0 + 0.25; bz1 = z1 - 0.25; }
    else { bz0 = z1 - 0.6 - run * (s + 1); bz1 = z1; bx0 = x0 + 0.25; bx1 = x1 - 0.25; }
    if (s === n - 1) { if (alongX) bx0 = x0; else bz0 = z0; }
    G.plaster.box(bx0, base - 1, bz0, bx1, tp, bz1, tint, 0.35, 0);
    sol(bx0, base - 3, bz0, bx1, tp, bz1, { stair: true });
  }
  // muret en pente
  const k = 14;
  for (let s = 0; s < k; s++) {
    const t0 = s / k, t1 = (s + 1) / k;
    const y1 = base + 0.9 + rise * Math.min(1, t1 * 1.05);
    if (alongX) { G.plaster.box(x1 - L * t1, base - 1, z1 - 0.25, x1 - L * t0, y1, z1, tint, 0.35, 0); sol(x1 - L * t1, base - 3, z1 - 0.25, x1 - L * t0, y1, z1); }
    else { G.plaster.box(x1 - 0.25, base - 1, z1 - L * t1, x1, y1, z1 - L * t0, tint, 0.35, 0); sol(x1 - 0.25, base - 3, z1 - L * t1, x1, y1, z1 - L * t0); }
  }
}

function facade(R, side, x0, x1, z0, z1, base, top, info, G, sol, doors, specials, key, props) {
  if (R.isStairs) return;
  // cellules adjacentes de l'autre côté
  const cells = [];
  if (side === 'n' || side === 's') for (let i = R.i0; i <= R.i1; i++) cells.push([i, side === 'n' ? R.j0 - 1 : R.j1 + 1]);
  else for (let j = R.j0; j <= R.j1; j++) cells.push([side === 'w' ? R.i0 - 1 : R.i1 + 1, j]);
  const out = { n: [0, 0, -1], s: [0, 0, 1], e: [1, 0, 0], w: [-1, 0, 0] }[side];
  const face = { n: z0, s: z1, e: x1, w: x0 }[side];
  const along = side === 'n' || side === 's';
  const r = info.r;
  cells.forEach(([ci, cj], k) => {
    const kind = cellKind(ci, cj);
    if (!kind.street) return;
    const sl = levelAt(ci, cj) * STEP;
    const u = along ? ci * C : cj * C; // centre de la cellule le long du mur
    const seed = (along ? ci : cj) * 7 + k * 13 + (side.charCodeAt(0));
    const rr = s => hash2(Math.round(u * 10), seed, 900 + s);
    const place = (du, y0, y1, dz0, dz1, g, c) => {
      const a0 = u + du[0], a1 = u + du[1];
      if (along) { const zz = face + out[2] * dz0, zz2 = face + out[2] * dz1; g.box(a0, y0, Math.min(zz, zz2), a1, y1, Math.max(zz, zz2), c, 0.35, 0, false); }
      else { const xx = face + out[0] * dz0, xx2 = face + out[0] * dz1; g.box(Math.min(xx, xx2), y0, a0, Math.max(xx, xx2), y1, a1, c, 0.35, 0, false); }
    };
    const accent = col(info.accent);
    const pnt = (a0, a1, y0, y1, idx, k = 1) => paint(G.fresco, out, face, u + a0, u + a1, y0, y1, idx, k);
    // porte au rez-de-chaussée si la rue est au même niveau
    const wantDoor = Math.abs(sl - base) < 0.05 && !R.door && (R.core || rr(1) < 0.3) && rr(2) < (R.hollowWalls ? 1 : 0.65);
    if (wantDoor) {
      R.door = { side, u };
      const frame = rr(3) < 0.5 ? col('#efe5d3') : accent;
      // encadrement en U (montants + linteau) : il ne bouche jamais l'ouverture
      place([-0.74, -0.56], base, base + 2.28, -0.01, 0.09, G.plaster, frame);
      place([0.56, 0.74], base, base + 2.28, -0.01, 0.09, G.plaster, frame);
      place([-0.74, 0.74], base + 2.28, base + 2.5, -0.01, 0.09, G.plaster, frame);
      if (!R.hollowWalls) {
        // porte de bois peinte, cerclée de fer et cloutée
        const dc = accent.clone().lerp(col('#7a5a3a'), rr(8) < 0.3 ? 0.7 : 0.15);
        place([-0.555, 0.555], base, base + 2.28, -0.03, 0.03, G.wood, dc);
        for (const yy of [0.45, 1.75]) place([-0.54, 0.54], base + yy, base + yy + 0.06, 0.03, 0.045, G.dark, col('#2a2420'));
        for (let a2 = 0; a2 < 3; a2++) for (let b2 = 0; b2 < 4; b2++) place([-0.35 + a2 * 0.35 - 0.025, -0.35 + a2 * 0.35 + 0.025], base + 0.75 + b2 * 0.28, base + 0.8 + b2 * 0.28, 0.03, 0.05, G.dark, col('#2a2420'));
      } else {
        doors.push({ x: along ? u : face, z: along ? face : u, y: base, rot: Math.atan2(out[0], out[2]), color: accent.getHexString(), open: true, side, hollow: true });
        // battant ouvert, rabattu contre le mur intérieur
        const dc = accent.clone().lerp(col('#7a5a3a'), 0.2);
        if (along) { const z0_ = face - out[2] * 0.32, z1_ = face - out[2] * 1.4; G.wood.box(u - 0.66, base, Math.min(z0_, z1_), u - 0.6, base + 2.2, Math.max(z0_, z1_), dc, 0.35, 0, false); }
        else { const x0_ = face - out[0] * 0.32, x1_ = face - out[0] * 1.4; G.wood.box(Math.min(x0_, x1_), base, u - 0.66, Math.max(x0_, x1_), base + 2.2, u - 0.6, dc, 0.35, 0, false); }
      }
      if (rr(83) < 0.3) pnt(-1.05, 1.05, base, base + 2.75, FRESCO.doorway, 0.85 + rr(84) * 0.15); // encadrement badigeonné, passé
      if (rr(9) < 0.18) {
        const yy = base + 2.0, a2 = u - 1.0;
        props.push({ type: 'crystal', x: along ? a2 : face + out[0] * 0.18, y: yy, z: along ? face + out[2] * 0.18 : a2, s: 0.22 });
        place([-1.08, -0.92], yy - 0.15, yy, 0, 0.22, G.metal, col('#b87333'));
      }
      // banc maçonné à côté de la porte (on peut s'y asseoir)
      if (rr(4) < 0.45) {
        place([0.85, 1.75], base, base + 0.45, 0, 0.45, G.plaster, col(info.tint));
        const a0 = u + 0.85, a1 = u + 1.75;
        if (along) sol(a0, base, Math.min(face, face + out[2] * 0.45), a1, base + 0.45, Math.max(face, face + out[2] * 0.45), { seat: true });
        else sol(Math.min(face, face + out[0] * 0.45), base, a0, Math.max(face, face + out[0] * 0.45), base + 0.45, a1, { seat: true });
      }
      // auvent de toile
      if (rr(5) < 0.35) {
        const yy = base + 2.65, d = 1.1;
        const c1 = col(['#9a2f22', '#1f3d5c', '#c8902e', '#efe5d3', '#3d5e3a'][Math.floor(rr(6) * 5)]);
        if (along) G.cloth.sheet([u - 0.9, yy + 0.25, face], [u + 0.9, yy + 0.25, face], [u + 0.9, yy - 0.15, face + out[2] * d], [u - 0.9, yy - 0.15, face + out[2] * d], 0.06, c1, 4, 2);
        else G.cloth.sheet([face, yy + 0.25, u - 0.9], [face, yy + 0.25, u + 0.9], [face + out[0] * d, yy - 0.15, u + 0.9], [face + out[0] * d, yy - 0.15, u - 0.9], 0.06, c1, 4, 2);
      }
    }
    // fresque au rez-de-chaussée (on la voit à hauteur d'homme) ; sinon un soubassement peint autrefois
    const fresco = !wantDoor && !R.hollowWalls && sl <= base + 0.05 && sl > base - 1.6 && rr(80) < 0.3;
    if (fresco) {
      const w = C / 2 - 0.15;
      pnt(-w, w, base + 0.7, base + 0.7 + w, FRESCO.scenes[Math.floor(rr(81) * FRESCO.scenes.length)], 0.8 + rr(82) * 0.2);
    } else if (!wantDoor && !R.hollowWalls && sl <= base + 0.05 && sl > base - 1.6 && rr(85) < 0.16) pnt(-C / 2, C / 2, base, base + 1.05, FRESCO.wash, 0.8 + rr(86) * 0.2);
    else if (!wantDoor && !R.hollowWalls && base + 0.5 > sl - 0.05 && rr(7) < 0.35) {
      // petite fenêtre basse
      place([-0.22, 0.22], base + 1.3, base + 1.85, -0.01, 0.006, G.dark, col('#120c08'));
    }
    // fissures et plâtre tombé
    if (!R.hollowWalls && rr(87) < 0.2 && top - base > 2.6) { const cu = (rr(88) - 0.5) * 0.9, cy = base + 1.2 + rr(89) * (top - base - 2.6); pnt(cu - 0.6, cu + 0.6, cy, cy + 0.9, FRESCO.crack, 0.9); }
    // étages : fenêtres, grilles, volets colorés, poutres
    for (let s = 1; s <= R.st; s++) {
      const fy = base + s * STORY;
      if (fy > top - 0.2) break;
      if (rr(10 + s) < 0.75) {
        const w = rr(20 + s) < 0.5 ? 0.38 : 0.55, hh = 0.75;
        const y0 = fy - STORY + 1.35 + (s > 1 ? 0 : 0);
        if ((s > 1 || (!wantDoor && !fresco)) && !R.hollowWalls) {
          if (s > 1 && rr(90 + s) < 0.3) pnt(-0.55, 0.55, y0 + hh + 0.05, y0 + hh + 1.0, FRESCO.soot, 1); // suie des lampes et des fourneaux
          const fc = rr(30 + s) < 0.4 ? accent : col('#efe5d3');
          place([-w / 2 - 0.09, -w / 2], y0 - 0.09, y0 + hh + 0.09, -0.01, 0.06, G.plaster, fc);
          place([w / 2, w / 2 + 0.09], y0 - 0.09, y0 + hh + 0.09, -0.01, 0.06, G.plaster, fc);
          place([-w / 2, w / 2], y0 + hh, y0 + hh + 0.09, -0.01, 0.06, G.plaster, fc);
          place([-w / 2, w / 2], y0 - 0.09, y0, -0.01, 0.06, G.plaster, fc);
          place([-w / 2, w / 2], y0, y0 + hh, -0.01, 0.005, G.dark, col('#120c08'));
          if (rr(40 + s) < 0.5) { // grille de bois
            for (let q = 1; q < 4; q++) place([-w / 2 + (w * q) / 4 - 0.015, -w / 2 + (w * q) / 4 + 0.015], y0, y0 + hh, 0.005, 0.04, G.wood, col('#7a5a3a'));
            for (let q = 1; q < 4; q++) { const yy = y0 + (hh * q) / 4; place([-w / 2, w / 2], yy - 0.015, yy + 0.015, 0.005, 0.04, G.wood, col('#7a5a3a')); }
          } else if (rr(50 + s) < 0.6) { // volets peints
            place([-w / 2 - 0.3, -w / 2 - 0.02], y0, y0 + hh, 0.04, 0.08, G.wood, accent);
            place([w / 2 + 0.02, w / 2 + 0.3], y0, y0 + hh, 0.04, 0.08, G.wood, accent);
          }
          place([-w / 2 - 0.12, w / 2 + 0.12], y0 - 0.12, y0 - 0.06, 0, 0.14, G.wood, col('#8a6440'));
        }
      }
      // poutres de palmier qui dépassent
      if (info.beams) {
        for (const du of [-0.6, 0.2, 0.9]) {
          if (rr(60 + s + du * 10) < 0.55) continue;
          const yy = fy - 0.35 - (s === R.st ? rimTop(top, fy) : 0);
          const a = u + du;
          if (along) G.wood.cyl(a, yy, face - out[2] * 0.1, a, yy - 0.03, face + out[2] * 0.5, 0.06, col('#8a6a48'), 5);
          else G.wood.cyl(face - out[0] * 0.1, yy, a, face + out[0] * 0.5, yy - 0.03, a, 0.06, col('#8a6a48'), 5);
        }
      }
    }
    // gargouille de toit et trous d'aération triangulaires
    if (rr(70) < 0.5) {
      const yy = top - 0.62;
      if (along) G.wood.cyl(u + 0.5, yy, face, u + 0.5, yy - 0.08, face + out[2] * 0.6, 0.07, col('#8a6a48'), 5);
      else G.wood.cyl(face, yy, u + 0.5, face + out[0] * 0.6, yy - 0.08, u + 0.5, 0.07, col('#8a6a48'), 5);
    }
    if (info.crown === 'saw' && rr(71) < 0.6) {
      // trous d'aération triangulaires, sous les créneaux (de l'ombre, pas des carrés noirs)
      for (const du of [-0.45, 0, 0.45]) {
        const yy = top - 0.44, a2 = u + du;
        if (along) G.dark.tooth(a2, yy, face + out[2] * 0.004, 0.2, 0.2, 0.012, true, col('#3a2517'));
        else G.dark.tooth(face + out[0] * 0.004, yy, a2, 0.2, 0.2, 0.012, false, col('#3a2517'));
      }
    }
  });
}
const rimTop = () => 0;
// un panneau peint posé à fleur de mur (out : normale de la face, face : sa coordonnée, a0..a1 le long du mur)
function paint(g, out, face, a0, a1, y0, y1, idx, k = 1) {
  const along = out[0] === 0, sgn = along ? out[2] : -out[0];
  const L = sgn > 0 ? a0 : a1, Rr = sgn > 0 ? a1 : a0, off = face + (along ? out[2] : out[0]) * (0.016 + (idx % 3) * 0.003);
  const P = (a, y) => (along ? [a, y, off] : [off, y, a]);
  const { u0, u1, v0, v1 } = panelUV(idx);
  g.quad(P(L, y0), P(Rr, y0), P(Rr, y1), P(L, y1), out[0], 0, out[2], { r: k, g: k, b: k }, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
}


// ---------------- désert ----------------
function village(bi, bj, cx, cz, G, sol, props, M) {
  const n = 3 + Math.floor(h(bi, bj, 410) * 4);
  const placed = [];
  for (let k = 0; k < n; k++) {
    const a = h(bi, bj, 420 + k) * Math.PI * 2, rr = 4 + h(bi, bj, 430 + k) * 5;
    const w = 3 + Math.round(h(bi, bj, 440 + k) * 2), d = 3 + Math.round(h(bi, bj, 450 + k) * 2);
    const x0 = Math.round(cx + Math.cos(a) * rr - w / 2), z0 = Math.round(cz + Math.sin(a) * rr - d / 2);
    if (placed.some(p => x0 < p[2] + 1 && x0 + w > p[0] - 1 && z0 < p[3] + 1 && z0 + d > p[1] - 1)) continue;
    placed.push([x0, z0, x0 + w, z0 + d]);
    const y = Math.min(terrainH(x0, z0), terrainH(x0 + w, z0), terrainH(x0, z0 + d), terrainH(x0 + w, z0 + d), terrainH(x0 + w / 2, z0 + d / 2));
    const tint = col(TINTS[Math.floor(h(bi, bj, 460 + k) * TINTS.length)]);
    const accent = col(ACCENTS[Math.floor(h(bi, bj, 470 + k) * ACCENTS.length)]);
    smallHouse(G, sol, props, x0, z0, x0 + w, z0 + d, y, 2.8 + h(bi, bj, 480 + k) * 0.6, h(bi, bj, 490 + k) < 0.6, Math.floor(h(bi, bj, 495 + k) * 4), tint, accent);
  }
  props.push({ type: 'palm', x: cx, y: terrainH(cx, cz), z: cz });
}

function smallHouse(G, sol, props, x0, z0, x1, z1, y, H, hollow, side, tint, accent) {
  const wt = 0.3, rim = 0.45;
  const top = y + H;
  const cxm = (x0 + x1) / 2, czm = (z0 + z1) / 2;
  const doorU = side < 2 ? cxm : czm;
  const along = side < 2; // porte sur un mur nord/sud
  const face = side === 0 ? z0 : side === 1 ? z1 : side === 2 ? x0 : x1;
  const out = side === 0 ? -1 : side === 1 ? 1 : side === 2 ? -1 : 1;
  if (!hollow) {
    G.plaster.box(x0, y - 1.5, z0, x1, top - rim, z1, tint, 0.35, 0);
    sol(x0, y - 3, z0, x1, top - rim, z1);
  } else {
    G.paving.box(x0, y - 0.5, z0, x1, y + 0.03, z1, col('#c9a882'), 0.5, 0, false);
    sol(x0, y - 3, z0, x1, y + 0.03, z1);
    G.plaster.box(x0, top - rim - 0.3, z0, x1, top - rim, z1, tint, 0.35, 0, false);
    sol(x0, top - rim - 0.3, z0, x1, top - rim, z1);
    const wall = (sd, a0, a1) => {
      const ax = sd < 2;
      const put = (u0, u1, yy0, yy1) => {
        let bx0, bx1, bz0, bz1;
        if (ax) { bx0 = u0; bx1 = u1; bz0 = sd === 0 ? z0 : z1 - wt; bz1 = bz0 + wt; }
        else { bz0 = u0; bz1 = u1; bx0 = sd === 2 ? x0 : x1 - wt; bx1 = bx0 + wt; }
        G.plaster.box(bx0, yy0, bz0, bx1, yy1, bz1, tint, 0.35, 0, yy0 < y + 0.1);
        sol(bx0, yy0, bz0, bx1, yy1, bz1);
      };
      if (sd === side) { put(a0, doorU - 0.6, y - 1.5, top - rim - 0.3); put(doorU + 0.6, a1, y - 1.5, top - rim - 0.3); put(doorU - 0.6, doorU + 0.6, y + 2.25, top - rim - 0.3); }
      else put(a0, a1, y - 1.5, top - rim - 0.3);
    };
    wall(0, x0, x1); wall(1, x0, x1); wall(2, z0 + wt, z1 - wt); wall(3, z0 + wt, z1 - wt);
    G.cloth.sheet([cxm - 0.9, y + 0.05, czm - 0.6], [cxm + 0.9, y + 0.05, czm - 0.6], [cxm + 0.9, y + 0.05, czm + 0.6], [cxm - 0.9, y + 0.05, czm + 0.6], 0, accent, 2, 2);
    props.push({ type: 'jar', x: x1 - 0.7, y, z: z1 - 0.7 });
  }
  // parapet bas
  for (const [ax, az, bx, bz] of [[x0, z0, x1, z0 + 0.25], [x0, z1 - 0.25, x1, z1], [x0, z0, x0 + 0.25, z1], [x1 - 0.25, z0, x1, z1]]) {
    G.plaster.box(ax, top - rim - 0.01, az, bx, top, bz, tint, 0.35, 0, false);
    sol(ax, top - rim, az, bx, top, bz, { seat: true });
  }
  // encadrement et porte
  const P = (u0, u1, yy0, yy1, d0, d1, g, c) => {
    if (along) { const za = face + out * d0, zb = face + out * d1; g.box(doorU + u0, yy0, Math.min(za, zb), doorU + u1, yy1, Math.max(za, zb), c, 0.35, 0, false); }
    else { const xa = face + out * d0, xb = face + out * d1; g.box(Math.min(xa, xb), yy0, doorU + u0, Math.max(xa, xb), yy1, doorU + u1, c, 0.35, 0, false); }
  };
  P(-0.74, -0.56, y, y + 2.28, -0.01, 0.09, G.plaster, col('#efe5d3'));
  P(0.56, 0.74, y, y + 2.28, -0.01, 0.09, G.plaster, col('#efe5d3'));
  P(-0.74, 0.74, y + 2.28, y + 2.48, -0.01, 0.09, G.plaster, col('#efe5d3'));
  if (!hollow) P(-0.555, 0.555, y, y + 2.28, -0.03, 0.03, G.wood, accent.clone().lerp(col('#7a5a3a'), 0.2));
  // petite fenêtre
  const fx = (side < 2 ? x1 - x0 : z1 - z0) > 3.5 ? 1.2 : 0;
  if (fx) P(fx - 0.22, fx + 0.22, y + 1.3, y + 1.85, -0.01, 0.005, G.dark, col('#120c08'));
}

function ruins(bi, bj, cx, cz, G, sol, props) {
  const stone = col('#eadbc0');
  const n = 4 + Math.floor(h(bi, bj, 510) * 6);
  // colonnade
  const dirX = h(bi, bj, 511) < 0.5;
  for (let k = 0; k < n; k++) {
    const x = cx + (dirX ? (k - n / 2) * 2.6 : (h(bi, bj, 520 + k) - 0.5) * 0.6), z = cz + (dirX ? (h(bi, bj, 520 + k) - 0.5) * 0.6 : (k - n / 2) * 2.6);
    const y = terrainH(x, z) - 0.3;
    const broken = h(bi, bj, 530 + k);
    if (broken < 0.25) {
      // colonne tombée
      const a = h(bi, bj, 540 + k) * Math.PI;
      const L = 3 + broken * 4;
      G.plaster.cyl(x, y + 0.65, z, x + Math.cos(a) * L, y + 0.6, z + Math.sin(a) * L, 0.35, stone, 8);
      sol(Math.min(x, x + Math.cos(a) * L) - 0.3, y, Math.min(z, z + Math.sin(a) * L) - 0.3, Math.max(x, x + Math.cos(a) * L) + 0.3, y + 0.95, Math.max(z, z + Math.sin(a) * L) + 0.3);
      continue;
    }
    const H = 1.5 + broken * 5;
    G.plaster.box(x - 0.55, y, z - 0.55, x + 0.55, y + 0.6, z + 0.55, stone, 0.45, 0, false);
    G.plaster.cyl(x, y + 0.6, z, x, y + H, z, 0.36, stone, 10);
    if (broken > 0.6) G.plaster.box(x - 0.55, y + H, z - 0.55, x + 0.55, y + H + 0.35, z + 0.55, stone, 0.45, 0, false);
    sol(x - 0.5, y - 1, z - 0.5, x + 0.5, y + H + (broken > 0.6 ? 0.35 : 0), z + 0.5, { seat: H < 2.2 });
  }
  // architrave sur deux colonnes, ou mur effondré
  if (h(bi, bj, 560) < 0.5) {
    const x = cx + 5, z = cz + 4, y = terrainH(x, z) - 0.3;
    for (const dx of [-1.6, 1.6]) { G.plaster.box(x + dx - 0.45, y, z - 0.45, x + dx + 0.45, y + 4.6, z + 0.45, stone, 0.45, 0, false); sol(x + dx - 0.45, y - 1, z - 0.45, x + dx + 0.45, y + 4.6, z + 0.45); }
    G.plaster.box(x - 2.4, y + 4.6, z - 0.55, x + 2.4, y + 5.4, z + 0.55, stone, 0.45, 0, false);
    sol(x - 2.4, y + 4.6, z - 0.55, x + 2.4, y + 5.4, z + 0.55);
    props.push({ type: 'crystal', x, y: y + 4.55, z, s: 0.35, hang: true });
  } else {
    const x = cx - 4, z = cz + 5, y = terrainH(x, z) - 0.3;
    for (let k = 0; k < 6; k++) {
      const hh = 0.8 + h(bi, bj, 570 + k) * 2.6;
      G.plaster.box(x + k * 1.1, y, z, x + k * 1.1 + 1.1, y + hh, z + 0.7, stone, 0.45, 0, false);
      sol(x + k * 1.1, y - 1, z, x + k * 1.1 + 1.1, y + hh, z + 0.7, { seat: hh < 0.9 });
    }
  }
}

function obelisk(x, y, z, G, sol, props) {
  const cu = col('#b87333');
  G.plaster.box(x - 1.2, y - 0.5, z - 1.2, x + 1.2, y + 0.6, z + 1.2, col('#e6d2b0'), 0.45, 0, false);
  sol(x - 1.2, y - 1, z - 1.2, x + 1.2, y + 0.6, z + 1.2, { seat: true });
  G.metal.box(x - 0.4, y + 0.6, z - 0.4, x + 0.4, y + 6, z + 0.4, cu, 0.5, 0, false);
  for (const yy of [1.6, 3.2, 4.8]) G.metal.box(x - 0.5, y + yy, z - 0.5, x + 0.5, y + yy + 0.18, z + 0.5, col('#8a5a2a'), 0.5, 0, false);
  sol(x - 0.45, y, z - 0.45, x + 0.45, y + 6, z + 0.45);
  props.push({ type: 'crystal', x, y: y + 6.0, z, s: 0.8 });
}

// escalier : direction de la rue voisine plus haute d'un niveau (ou null)
export function stairDirOf(i, j) {
  const k = cellKind(i, j);
  if (!k.street) return null;
  const L = levelAt(i, j);
  for (const [di, dj] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) {
    if (isStreet(i + di, j + dj) && levelAt(i + di, j + dj) === L + 1) return [di, dj];
  }
  return null;
}
export { isStreet };


// ---------------- repères massifs ----------------
// la tour de guet : trois paliers qu'on gravit à la force des bras (ou au grappin),
// une vue sur toute la cité, et un cristal-phare qu'on voit de partout
export const TOWER = { x: 6, z: -6, hw: 4.5 };
export const inTower = (x, z) => Math.abs(x - TOWER.x) < TOWER.hw + 0.3 && Math.abs(z - TOWER.z) < TOWER.hw + 0.3;
function watchtower(x, z, base, G, sol, props) {
  const t1 = col('#d9b088'), t2 = col('#e2c29a'), corn = col('#c9a27a'), wood = col('#7d5a3a'), slit = col('#120c08');
  const tiers = [[4.5, 0, 7.5], [3.2, 7.5, 14.5], [1.9, 14.5, 21.5]];
  const face = (w, o) => (o[0] ? x + o[0] * w : z + o[2] * w);
  const O = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]];
  tiers.forEach(([w, y0, y1], n) => {
    G.plaster.box(x - w, base + (n ? y0 : -1), z - w, x + w, base + y1, z + w, n % 2 ? t2 : t1, 0.35, 0, n === 0);
    sol(x - w, base + y0 - (n ? 0 : 2), z - w, x + w, base + y1, z + w);
    // corniche du palier
    G.stone.box(x - w - 0.08, base + y1 - 0.22, z - w - 0.08, x + w + 0.08, base + y1, z + w + 0.08, corn, 0.45, 0, false);
    for (const o of O) {
      const f = face(w, o), along = o[0] === 0;
      const at = (a, y0_, y1_, d0, d1, g, c) => along ? g.box(x + a[0], y0_, Math.min(f + o[2] * d0, f + o[2] * d1), x + a[1], y1_, Math.max(f + o[2] * d0, f + o[2] * d1), c, 0.35, 0, false)
        : g.box(Math.min(f + o[0] * d0, f + o[0] * d1), y0_, z + a[0], Math.max(f + o[0] * d0, f + o[0] * d1), y1_, z + a[1], c, 0.35, 0, false);
      // meurtrières
      for (const yy of [y0 + 2.6, y0 + 5.2]) for (const a of w > 3 ? [-w * 0.5, w * 0.5] : [0]) at([a - 0.1, a + 0.1], base + yy, base + yy + 1.1, -0.01, 0.005, G.dark, slit);
      // poutres d'échafaudage restées dans le mur (les boulins)
      for (const yy of [y0 + 1.6, y0 + 4.4]) for (const a of [-w * 0.72, -w * 0.24, w * 0.24, w * 0.72]) {
        if (along) G.wood.cyl(x + a, base + yy, f - o[2] * 0.1, x + a, base + yy - 0.03, f + o[2] * 0.42, 0.07, wood, 5);
        else G.wood.cyl(f - o[0] * 0.1, base + yy, z + a, f + o[0] * 0.42, base + yy - 0.03, z + a, 0.07, wood, 5);
      }
    }
  });
  // socle de pierre et grande fresque de la cité sur trois faces
  G.stone.box(x - 4.56, base - 0.2, z - 4.56, x + 4.56, base + 2.0, z + 4.56, col('#d8b48c'), 0.45, 1, false);
  [[O[0], 4], [O[2], 2], [O[3], 0]].forEach(([o, idx]) => {
    const along = o[0] === 0, f = face(4.56, o);
    paint(G.fresco, o, f, (along ? x : z) - 3.4, (along ? x : z) + 3.4, base + 2.3, base + 5.7, idx, 0.92);
  });
  // sommet : rebord bas, merlons, abri de guet en bois, bannières et cristal-phare
  const w = 1.9, top = base + 21.5;
  for (const [ax, az, bx, bz] of [[x - w, z - w, x + w, z - w + 0.3], [x - w, z + w - 0.3, x + w, z + w], [x - w, z - w, x - w + 0.3, z + w], [x + w - 0.3, z - w, x + w, z + w]]) {
    G.plaster.box(ax, top, az, bx, top + 0.4, bz, t2, 0.35, 0, false);
    sol(ax, top, az, bx, top + 1.0, bz); // rebord et merlons : un vrai parapet, on ne passe pas au travers
  }
  for (const [dx, dz, ax] of [[0, -w + 0.15, true], [0, w - 0.15, true], [-w + 0.15, 0, false], [w - 0.15, 0, false]]) for (let q = -2; q <= 2; q++) G.plaster.tooth(x + (ax ? q * 0.72 : dx), top + 0.4, z + (ax ? dz : q * 0.72), 0.5, 0.6, 0.3, ax, t2);
  for (const [px, pz] of [[-1.35, -1.35], [1.35, -1.35], [-1.35, 1.35], [1.35, 1.35]]) { G.wood.cyl(x + px, top, z + pz, x + px, top + 2.6, z + pz, 0.08, wood, 6); sol(x + px - 0.09, top, z + pz - 0.09, x + px + 0.09, top + 2.6, z + pz + 0.09, { post: true }); }
  G.wood.box(x - 1.7, top + 2.6, z - 1.7, x + 1.7, top + 2.82, z + 1.7, col('#8a6440'), 0.35, 0, false);
  sol(x - 1.7, top + 2.6, z - 1.7, x + 1.7, top + 2.82, z + 1.7);
  G.wood.cyl(x, top + 2.82, z, x, top + 7.0, z, 0.06, wood, 5);
  G.cloth.sheet([x, top + 6.8, z], [x + 1.5, top + 6.6, z], [x + 1.5, top + 6.0, z + 0.05], [x, top + 6.2, z + 0.05], 0.1, col('#9b2f20'), 5, 2);
  for (const [o, c] of [[O[0], '#27497a'], [O[2], '#9b2f20'], [O[1], '#c27a2c']]) {
    const along = o[0] === 0, f = face(3.2, o) + (along ? o[2] : o[0]) * 0.04;
    if (along) G.cloth.sheet([x - 0.7, base + 14.2, f], [x + 0.7, base + 14.2, f], [x + 0.7, base + 9.4, f + o[2] * 0.06], [x - 0.7, base + 9.4, f + o[2] * 0.06], 0.05, col(c), 2, 6);
    else G.cloth.sheet([f, base + 14.2, z - 0.7], [f, base + 14.2, z + 0.7], [f + o[0] * 0.06, base + 9.4, z + 0.7], [f + o[0] * 0.06, base + 9.4, z - 0.7], 0.05, col(c), 2, 6);
  }
  props.push({ type: 'crystal', x, y: top + 7.35, z, s: 0.42, color: '#7ff0ff' }); // le phare, au bout du mât
}

function landmark(type, R, info, G, sol, props) {
  const X = i => i * C - C / 2, Z = j => j * C - C / 2;
  const x0 = X(R.i0), x1 = X(R.i1) + C, z0 = Z(R.j0), z1 = Z(R.j1) + C;
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, base = info.lv * STEP;
  const solidBox = (a, b, c, d, y0, y1, color, g = G.plaster) => { g.box(a, base + y0, b, c, base + y1, d, color, 0.35, 0, y0 <= 0); sol(a, base + y0 - (y0 <= 0 ? 2 : 0), b, c, base + y1, d); };
  if (type === 'dome') {
    const t = col('#efe2c8');
    solidBox(x0, z0, x1, z1, -1, 7.5, t);
    for (const [a, b] of [[x0, z0], [x1 - 0.6, z0], [x0, z1 - 0.6], [x1 - 0.6, z1 - 0.6]]) solidBox(a, b, a + 0.6, b + 0.6, 7.5, 9.6, t);
    G.plaster.box(x0 + 0.3, base + 7.5, z0 + 0.3, x1 - 0.3, base + 8.4, z1 - 0.3, col('#d8c3a0'), 0.35, 0, false);
    props.push({ type: 'dome', x: cx, y: base + 8.4, z: cz, r: 1.95, color: '#c98d62' }); // coupole de terre : l'ancien hammam
    for (const [dx, dz] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) G.dark.box(cx + dx * 2.01 - (dz ? 0.35 : 0.01), base + 4.5, cz + dz * 2.01 - (dx ? 0.35 : 0.01), cx + dx * 2.01 + (dz ? 0.35 : 0.01), base + 6.3, cz + dz * 2.01 + (dx ? 0.35 : 0.01), col('#120c08'), 0.35, 0, false);
  } else if (type === 'windtower') {
    const t = col('#d9a46c');
    const r = 1.9, H = 19;
    G.plaster.cyl(cx, base - 1, cz, cx, base + H, cz, r, t, 18);
    for (const [a, b] of [[0.92, 0.38], [0.38, 0.92], [0.7, 0.7]]) sol(cx - r * a, base - 2, cz - r * b, cx + r * a, base + H, cz + r * b);
    for (const yy of [5, 10, 15]) G.metal.cyl(cx, base + yy, cz, cx, base + yy + 0.25, cz, r + 0.06, col('#1f3d5c'), 18);
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; G.plaster.box(cx + Math.cos(a) * r - 0.22, base + H, cz + Math.sin(a) * r - 0.22, cx + Math.cos(a) * r + 0.22, base + H + 0.7, cz + Math.sin(a) * r + 0.22, t, 0.35, 0, false); }
    for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2, yy = 7 + (k % 3) * 4; G.dark.box(cx + Math.cos(a) * r - 0.15, base + yy, cz + Math.sin(a) * r - 0.15, cx + Math.cos(a) * r + 0.15, base + yy + 0.9, cz + Math.sin(a) * r + 0.15, col('#120c08'), 0.35, 0, false); }
    props.push({ type: 'crystal', x: cx, y: base + H + 0.6, z: cz, s: 0.6, color: '#ff7ad9' });
  } else if (type === 'observatory') {
    const t = col('#e2c29a');
    solidBox(x0 + 0.4, z0 + 0.4, x1 - 0.4, z1 - 0.4, -1, 13, t);
    G.metal.box(x0 + 0.2, base + 12.6, z0 + 0.2, x1 - 0.2, base + 13.1, z1 - 0.2, col('#b87333'), 0.5, 0, false);
    props.push({ type: 'rings', x: cx, y: base + 16, z: cz, r: 2.6 });
    props.push({ type: 'crystal', x: cx, y: base + 15.2, z: cz, s: 0.75, color: '#ffb347' });
  } else {
    const t = col('#b8553a'), band = col('#efe5d3');
    solidBox(cx - 1.8, cz - 1.8, cx + 1.8, cz + 1.8, -1, 21, t);
    for (const yy of [6, 12, 18]) G.plaster.box(cx - 1.85, base + yy, cz - 1.85, cx + 1.85, base + yy + 0.35, cz + 1.85, band, 0.35, 0, false);
    for (const [dx, dz, ax] of [[0, -1.7, true], [0, 1.7, true], [-1.7, 0, false], [1.7, 0, false]]) for (let q = -2; q <= 2; q++) G.plaster.tooth(cx + (ax ? q * 0.7 : dx), base + 21, cz + (ax ? dz : q * 0.7), 0.62, 0.7, 0.3, ax, t);
    G.cloth.sheet([cx - 0.7, base + 17, cz + 1.82], [cx + 0.7, base + 17, cz + 1.82], [cx + 0.7, base + 10, cz + 1.9], [cx - 0.7, base + 10, cz + 1.9], 0.05, col('#1f3d5c'), 2, 6);
    G.cloth.sheet([cx + 1.82, base + 17, cz - 0.7], [cx + 1.82, base + 17, cz + 0.7], [cx + 1.9, base + 10, cz + 0.7], [cx + 1.9, base + 10, cz - 0.7], 0.05, col('#1f3d5c'), 2, 6);
    props.push({ type: 'crystal', x: cx, y: base + 21.4, z: cz, s: 0.6, color: '#7ff0ff' });
  }
}
