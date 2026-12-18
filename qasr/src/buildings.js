import * as THREE from 'three';
import { mergeVertices, mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm, clamp, smooth, rng } from './util.js';

// ---------------------------------------------------------------
// Volumes de terre « modelés à la main » : boîte aux arêtes très
// arrondies, murs légèrement en talus, surface ondulée, toit-terrasse
// creusé derrière un parapet qui fait corps avec le mur.
// ---------------------------------------------------------------
function axisCoords(half, r, step = 0.6, fine = true) {
  r = Math.min(r, half * 0.95);
  const s = (fine ? [0, 0.268, 0.577, 1] : [0, 0.414, 1, 1]).map(k => k * r);
  const inner = half - r;
  const mid = Math.max(1, Math.ceil((2 * inner) / step));
  const c = [];
  const K = fine ? 3 : 2;
  for (let k = K; k >= 1; k--) c.push(-(inner + s[k]));
  for (let i = 0; i <= mid; i++) c.push(-inner + (2 * inner * i) / mid);
  for (let k = 1; k <= K; k++) c.push(inner + s[k]);
  return c;
}

export function boxUV(g, s) {
  const p = g.attributes.position, n = g.attributes.normal;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    let u, v;
    if (ay >= ax && ay >= az) { u = p.getX(i); v = p.getZ(i); }
    else if (ax >= az) { u = p.getZ(i); v = p.getY(i); }
    else { u = p.getX(i); v = p.getY(i); }
    uv[i * 2] = u * s; uv[i * 2 + 1] = v * s;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

export function grime(g, h, base = 0.7) {
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    const k = base + (1 - base) * smooth(0, 1.3, y);
    const top = 1 - 0.05 * smooth(h - 0.6, h, y);
    col[i * 3] = k * top; col[i * 3 + 1] = k * 0.965 * top; col[i * 3 + 2] = k * 0.93 * top;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

export function softBoxGeo(w, h, d, r, o = {}) {
  const hx = w / 2, hy = h / 2, hz = d / 2;
  r = Math.min(r, hx * 0.95, hy * 0.95, hz * 0.95);
  const fine = Math.max(w, h, d) > 1.6;
  const st = fine ? 0.6 : 2;
  const cx = axisCoords(hx, r, st, fine), cy = axisCoords(hy, r, st, fine), cz = axisCoords(hz, r, st, fine);
  let g = new THREE.BoxGeometry(w, h, d, cx.length - 1, cy.length - 1, cz.length - 1);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const map = (v, half, c) => c[Math.round(((v + half) / (2 * half)) * (c.length - 1))];
  const rr = [r, r, r];
  const seed = o.seed || 0, wob = o.wob ?? 0.1, taper = o.taper || 0;
  const dip = o.dip || 0, rim = o.rim || 0.34;
  for (let i = 0; i < p.count; i++) {
    let x = map(p.getX(i), hx, cx), y = map(p.getY(i), hy, cy), z = map(p.getZ(i), hz, cz);
    const onTop = Math.abs(y - hy) < 1e-4;
    const sink = dip && onTop && Math.abs(x) < hx - rim && Math.abs(z) < hz - rim;
    const ix = clamp(x, -(hx - rr[0]), hx - rr[0]);
    const iy = clamp(y, -(hy - rr[1]), hy - rr[1]);
    const iz = clamp(z, -(hz - rr[2]), hz - rr[2]);
    let nx = x - ix, ny = y - iy, nz = z - iz;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len; ny /= len; nz /= len;
    x = ix + nx * r; y = iy + ny * r; z = iz + nz * r;
    if (sink) y -= dip;
    const y01 = (y + hy) / h;
    const n = (fbm(x * 0.42 + z * 0.29 + seed, y * 0.45 + z * 0.17 - seed, 3) - 0.5) * wob * 2;
    x += nx * n; z += nz * n; y += ny * n * 0.5;
    if (!sink && y01 > 0.85) y += (fbm(x * 0.9 + seed, z * 0.9, 2, 0, 3) - 0.5) * wob * 1.2;
    const s = 1 + taper * (1 - clamp(y01, 0, 1));
    p.setXYZ(i, x * s, y + hy, z * s);
  }
  g.computeVertexNormals();
  boxUV(g, 0.3);
  grime(g, h, o.base ?? 0.68);
  return g;
}

export function archShape(w, h) {
  const s = new THREE.Shape();
  const r = w / 2;
  s.moveTo(-r, 0);
  s.lineTo(-r, h - r);
  s.absarc(0, h - r, r, Math.PI, 0, true);
  s.lineTo(r, 0);
  s.lineTo(-r, 0);
  return s;
}
function archPath(w, h) {
  const p = new THREE.Path();
  const r = w / 2;
  p.moveTo(-r, 0);
  p.lineTo(-r, h - r);
  p.absarc(0, h - r, r, Math.PI, 0, true);
  p.lineTo(r, 0);
  p.lineTo(-r, 0);
  return p;
}
function frameGeo(w, h, band, depth) {
  const s = archShape(w + band * 2, h + band);
  s.holes.push(archPath(w, h));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 12 });
  return g;
}

export function stripeTex(bands, rep = 3) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 8;
  const g = c.getContext('2d');
  const total = bands.reduce((a, b) => a + b[1], 0);
  let x = 0;
  for (const [col, w] of bands) { g.fillStyle = col; g.fillRect(x, 0, (w / total) * 256 + 1, 8); x += (w / total) * 256; }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rep, 1);
  return t;
}

// ---------------------------------------------------------------
export function makeBuilder(K) {
  const { plaster, dark, woodMat, clay, R, gh } = K;
  const wood = woodMat('#a07a52');
  const oldWood = woodMat('#9a7a58');
  const lime = new THREE.MeshStandardMaterial({ color: '#f1e8d8', map: K.T.plaster, roughness: 0.95 });
  const indigo = new THREE.MeshStandardMaterial({ color: '#3c5b8f', map: K.T.plaster, roughness: 0.9 });
  const ochre = new THREE.MeshStandardMaterial({ color: '#c98a3e', map: K.T.plaster, roughness: 0.95 });
  const rope = new THREE.MeshStandardMaterial({ color: '#b39a72', roughness: 1 });
  const basket = new THREE.MeshStandardMaterial({ color: '#b8925a', roughness: 1 });
  const textiles = [
    [['#8e2f25', 5], ['#e2c48d', 1], ['#8e2f25', 2], ['#2f3f6e', 1], ['#8e2f25', 5]],
    [['#e9dcc0', 4], ['#3c5b8f', 1], ['#e9dcc0', 1], ['#3c5b8f', 1], ['#e9dcc0', 4]],
    [['#c98a3e', 3], ['#6b2f22', 1], ['#c98a3e', 3], ['#e9dcc0', 1]],
    [['#3a5a3a', 3], ['#d9b26a', 1], ['#3a5a3a', 3]],
  ].map(b => new THREE.MeshStandardMaterial({ map: stripeTex(b), roughness: 1, side: THREE.DoubleSide }));
  const frameMats = { plaster: null, lime, indigo, ochre };

  const M = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; return m; };
  const soft = (w, h, d, r, mat, o = {}) => M(softBoxGeo(w, h, d, r, o), mat);

  // une façade : origine au pied du mur, x le long du mur, z vers l'extérieur
  function facade(g, side, w, d, h, taper) {
    const f = new THREE.Group();
    const half = side === 'front' || side === 'back' ? d / 2 : w / 2;
    const lean = Math.atan((taper * half) / h);
    const out = half * (1 + taper);
    const rotY = { front: 0, back: Math.PI, right: Math.PI / 2, left: -Math.PI / 2 }[side];
    f.rotation.set(0, rotY, 0);
    const inner = new THREE.Group();
    inner.position.z = out;
    inner.rotation.x = -lean;
    f.add(inner);
    g.add(f);
    inner.userData.len = side === 'front' || side === 'back' ? w : d;
    return inner;
  }

  function doorway(F, mat, o) {
    const dw = o.dw || 1.1, dh = o.dh || 2.0, x = o.x || 0;
    const fm = frameMats[o.frame] || mat;
    const fr = M(frameGeo(dw, dh, o.band || 0.2, 0.2), fm);
    fr.position.set(x, 0, -0.1);
    F.add(fr);
    const hole = M(new THREE.ShapeGeometry(archShape(dw + 0.02, dh + 0.01), 12), dark, false);
    hole.position.set(x, 0.0, -0.02);
    F.add(hole);
    const step = soft(dw + 0.8, 0.18, 0.7, 0.08, mat, { wob: 0.02, base: 0.8 });
    step.position.set(x, 0, 0.3);
    F.add(step);
    let door = null;
    if (o.leaf) {
      const lg = new THREE.ExtrudeGeometry(archShape(dw - 0.04, dh - 0.02), { depth: 0.06, bevelEnabled: false, curveSegments: 12 });
      lg.translate((dw - 0.04) / 2, 0, 0);
      const leaf = M(lg, woodMat(o.leafColor || '#7d5534'));
      // ferrures
      for (const y of [0.4, dh - 0.7]) {
        const bnd = M(new THREE.BoxGeometry(dw * 0.7, 0.06, 0.02), new THREE.MeshStandardMaterial({ color: '#2b2622', roughness: 0.6, metalness: 0.4 }));
        bnd.position.set(dw * 0.35, y, 0.07);
        leaf.add(bnd);
      }
      const pivot = new THREE.Group();
      pivot.add(leaf);
      const hinge = { p: new THREE.Vector3(x - dw / 2 + 0.02, 0.02, -0.02), q: new THREE.Quaternion() };
      const open = { p: hinge.p.clone(), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -1.85, 0)) };
      const broken = { p: new THREE.Vector3(x - 0.3, 0.05, 0.75), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0.35, 0.12, 'YXZ')) };
      const pose = o.leaf === 'open' ? open : o.leaf === 'broken' ? broken : hinge;
      pivot.position.copy(pose.p); pivot.quaternion.copy(pose.q);
      if (o.leaf === 'broken') pivot.userData.dynamic = true;
      F.add(pivot);
      door = { pivot, hinge, open, broken };
    }
    if (o.awning !== undefined) {
      const aw = dw + 1.4, L = 1.7, y0 = dh + 0.45, y1 = 2.15;
      const pg = new THREE.PlaneGeometry(aw, L, 8, 6);
      const p = pg.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i), v = p.getY(i) / L + 0.5;
        const sag = Math.sin(Math.PI * v) * 0.16 + Math.sin(Math.PI * (u / aw + 0.5)) * 0.05 * v;
        p.setXYZ(i, u, y0 + (y1 - y0) * v - sag, v * L);
      }
      pg.computeVertexNormals();
      const cloth = M(pg, textiles[o.awning % textiles.length]);
      cloth.position.x = x;
      F.add(cloth);
      for (const s of [-1, 1]) {
        const pole = M(new THREE.CylinderGeometry(0.045, 0.055, y1 + 0.1, 6), oldWood);
        pole.position.set(x + (s * aw) / 2, (y1 + 0.1) / 2, L);
        pole.rotation.z = s * 0.03;
        F.add(pole);
      }
      const bar = M(new THREE.CylinderGeometry(0.035, 0.035, aw, 6), oldWood);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(x, y1, L);
      F.add(bar);
    }
    return door;
  }

  function windowOn(F, mat, x, y, o = {}) {
    const w = o.w || 0.55, h = o.h || 0.8;
    const fm = frameMats[o.frame] || mat;
    const fr = M(frameGeo(w, h, 0.12, 0.18), fm);
    fr.position.set(x, y, -0.1);
    F.add(fr);
    const hole = M(new THREE.ShapeGeometry(archShape(w + 0.02, h + 0.01), 10), dark, false);
    hole.position.set(x, y, -0.02);
    F.add(hole);
    if (o.lattice) {
      const g = new THREE.Group();
      g.position.set(x, y, 0.02);
      for (let i = 1; i < 4; i++) {
        const v = M(new THREE.BoxGeometry(0.035, h - w / 2 + 0.05, 0.035), oldWood);
        v.position.set(-w / 2 + (w * i) / 4, (h - w / 2) / 2, 0);
        g.add(v);
      }
      for (let j = 1; j < 4; j++) {
        const hz = M(new THREE.BoxGeometry(w, 0.035, 0.035), oldWood);
        hz.position.set(0, ((h - w / 2) * j) / 4, 0);
        g.add(hz);
      }
      F.add(g);
    } else if (o.shutter) {
      const sh = M(new THREE.BoxGeometry(w / 2, h - w / 2, 0.04), woodMat(o.shutter));
      sh.position.set(-w * 0.75, (h - w / 2) / 2, 0.05);
      sh.rotation.y = 0.5;
      F.add(sh);
    }
    const sill = M(new THREE.BoxGeometry(w + 0.35, 0.07, 0.22), oldWood);
    sill.position.set(x, y - 0.03, 0.06);
    F.add(sill);
  }

  function torons(F, len, rows) {
    for (const y of rows) {
      for (let x = -len / 2 + 0.6; x <= len / 2 - 0.5; x += 0.85) {
        const t = M(new THREE.CylinderGeometry(0.045, 0.06, 0.6, 5), oldWood);
        t.rotation.x = Math.PI / 2 + (R() - 0.5) * 0.1;
        t.rotation.z = (R() - 0.5) * 0.1;
        t.position.set(x + (R() - 0.5) * 0.15, y + (R() - 0.5) * 0.08, 0.1);
        F.add(t);
      }
    }
  }

  function spouts(F, len, y, n) {
    for (let i = 0; i < n; i++) {
      const x = -len / 2 + ((i + 1) * len) / (n + 1);
      const s = M(new THREE.CylinderGeometry(0.11, 0.11, 0.9, 8, 1, true, 0, Math.PI), oldWood);
      s.material = oldWood;
      s.rotation.set(Math.PI / 2 - 0.12, 0, Math.PI);
      s.position.set(x, y, 0.35);
      F.add(s);
    }
  }

  function jar(s = 1) {
    const V2 = (x, y) => new THREE.Vector2(x, y);
    const prof = [V2(0.001, 0), V2(0.17, 0.02), V2(0.27, 0.22), V2(0.27, 0.42), V2(0.17, 0.64), V2(0.1, 0.69), V2(0.125, 0.75), V2(0.1, 0.77)];
    const m = M(new THREE.LatheGeometry(prof, 14), clay);
    m.scale.setScalar(s);
    return m;
  }
  function basketMesh(s = 1) {
    const m = M(new THREE.CylinderGeometry(0.32 * s, 0.24 * s, 0.32 * s, 12, 1, false), basket);
    m.position.y = 0.16 * s;
    const g = new THREE.Group(); g.add(m); return g;
  }

  function clothLine(g, a, b, y, mat) {
    const dx = b.x - a.x, dz = b.z - a.z, L = Math.hypot(dx, dz);
    const ang = Math.atan2(dx, dz);
    for (const p of [a, b]) {
      const st = M(new THREE.CylinderGeometry(0.03, 0.04, y + 0.1, 5), oldWood);
      st.position.set(p.x, (y + 0.1) / 2 + (p.y || 0), p.z);
      g.add(st);
    }
    const r = M(new THREE.CylinderGeometry(0.008, 0.008, L, 4), rope, false);
    r.rotation.set(Math.PI / 2, 0, 0);
    const rg = new THREE.Group();
    rg.position.set((a.x + b.x) / 2, y + (a.y || 0), (a.z + b.z) / 2);
    rg.rotation.y = ang;
    rg.add(r);
    for (let i = 0; i < 2; i++) {
      const cg = new THREE.PlaneGeometry(0.75, 0.9, 3, 3);
      const cp = cg.attributes.position;
      for (let k = 0; k < cp.count; k++) cp.setZ(k, Math.sin(cp.getX(k) * 4 + i) * 0.04);
      cg.computeVertexNormals();
      const c = M(cg, textiles[(i + 1 + (R() * 3) | 0) % textiles.length]);
      c.position.set(0, -0.47, (i - 0.5) * L * 0.45);
      c.rotation.y = Math.PI / 2;
      rg.add(c);
    }
    g.add(rg);
  }

  function ladder(g, x, z, h, rotY, lean = 0.25) {
    const L = new THREE.Group();
    for (const s of [-1, 1]) {
      const rail = M(new THREE.CylinderGeometry(0.035, 0.04, h, 5), oldWood);
      rail.position.set(s * 0.22, h / 2, 0);
      L.add(rail);
    }
    for (let y = 0.35; y < h - 0.1; y += 0.38) {
      const rung = M(new THREE.CylinderGeometry(0.025, 0.025, 0.48, 5), oldWood);
      rung.rotation.z = Math.PI / 2;
      rung.position.set(0, y, 0);
      L.add(rung);
    }
    L.position.set(x, 0, z);
    L.rotation.set(-lean, rotY, 0, 'YXZ');
    g.add(L);
  }

  function oven(g, x, z) {
    const o = M(new THREE.SphereGeometry(0.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), plaster[2]);
    o.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(o.geometry.attributes.position.count * 3).fill(0.82), 3));
    o.scale.y = 1.15;
    o.position.set(x, 0, z);
    g.add(o);
    const mouth = M(new THREE.ShapeGeometry(archShape(0.4, 0.42), 8), dark, false);
    mouth.position.set(x, 0, z + 0.58);
    g.add(mouth);
  }

  // ---------------- maison ----------------
  function house(o) {
    const g = new THREE.Group();
    const rot = Math.atan2(-o.x, -o.z) + (o.turn || 0);
    g.position.set(o.x, gh(o.x, o.z) - 0.06, o.z);
    g.rotation.y = rot;
    const mat = plaster[o.tint % plaster.length];
    const { w, h, d } = o;
    const taper = o.taper ?? 0.045;
    const seed = o.x * 3.1 + o.z * 1.7;
    const flat = o.roof !== 'dome';
    const dip = flat ? 0.55 : 0;
    g.add(soft(w, h, d, 0.55, mat, { taper, wob: 0.09, seed, dip, rim: 0.34 }));
    const boxes = [{ x: 0, z: 0, hw: (w / 2) * (1 + taper) + 0.05, hd: (d / 2) * (1 + taper) + 0.05, h }];
    const roofY = h - dip;

    // toit
    if (o.roof === 'dome') {
      const r = Math.min(w, d) * 0.34;
      const drum = soft(r * 2.2, 0.45, r * 2.2, 0.2, mat, { wob: 0.03, seed: seed + 1, base: 1 });
      drum.position.set(0, h - 0.12, -d * 0.05);
      g.add(drum);
      const dg = new THREE.SphereGeometry(r, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2);
      dg.computeVertexNormals();
      boxUV(dg, 0.3);
      dg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(dg.attributes.position.count * 3).fill(1), 3));
      const dome = M(dg, mat);
      dome.scale.y = 0.9;
      dome.position.set(0, h + 0.3, -d * 0.05);
      g.add(dome);
      const fin = M(new THREE.ConeGeometry(0.09, 0.5, 6), oldWood);
      fin.position.set(0, h + 0.3 + r * 0.9 + 0.2, -d * 0.05);
      g.add(fin);
      // petits contreforts arrondis aux angles
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const c = soft(0.7, h + 0.4, 0.7, 0.3, mat, { taper: 0.25, wob: 0.05, seed: seed + sx * 3 + sz });
        c.position.set(sx * (w / 2 - 0.15), 0, sz * (d / 2 - 0.15));
        g.add(c);
      }
    } else {
      if (o.crown === 'merlon') {
        for (const [len, along, zz] of [[w, 'x', d / 2 - 0.17], [w, 'x', -d / 2 + 0.17], [d, 'z', w / 2 - 0.17], [d, 'z', -w / 2 + 0.17]]) {
          const n = Math.max(2, Math.round(len / 0.95));
          for (let i = 0; i < n; i++) {
            const t = -len / 2 + 0.35 + (i * (len - 0.7)) / (n - 1);
            const m = soft(0.36, 0.48, 0.3, 0.14, mat, { wob: 0.03, seed: seed + i, base: 1, taper: 0.35 });
            if (along === 'x') m.position.set(t, h - 0.08, zz); else { m.position.set(zz, h - 0.08, t); m.rotation.y = Math.PI / 2; }
            g.add(m);
          }
        }
      } else if (o.crown === 'sahel') {
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const p = soft(0.6, 1.25, 0.6, 0.28, mat, { taper: 0.55, wob: 0.04, seed: seed + sx + sz * 2, base: 1 });
          p.position.set(sx * (w / 2 - 0.27), h - 0.15, sz * (d / 2 - 0.27));
          g.add(p);
        }
        const n = Math.max(1, Math.round(w / 1.6) - 1);
        for (let i = 1; i <= n; i++) {
          const p = soft(0.42, 0.85, 0.42, 0.2, mat, { taper: 0.5, wob: 0.03, seed: seed + i * 7, base: 1 });
          p.position.set(-w / 2 + (i * w) / (n + 1), h - 0.12, d / 2 - 0.22);
          g.add(p);
        }
      }
      // étage
      if (o.upper) {
        const u = o.upper;
        const up = soft(u.w, u.h + 0.1, u.d, 0.45, mat, { taper: 0.03, wob: 0.07, seed: seed + 9, dip: 0.4, rim: 0.28, base: 0.92 });
        up.position.set(u.x || 0, roofY - 0.05, u.z || 0);
        g.add(up);
        const UF = new THREE.Group();
        UF.position.set(u.x || 0, roofY - 0.05, (u.z || 0) + (u.d / 2) * 1.03);
        g.add(UF);
        windowOn(UF, mat, 0, u.h * 0.35, { lattice: true, w: 0.5, h: 0.75, frame: o.frame });
        const dr = M(new THREE.ShapeGeometry(archShape(0.8, 1.6), 10), dark, false);
        dr.position.set(0, 0, 0.01);
        const SF = new THREE.Group();
        SF.position.set((u.x || 0) + (u.w / 2) * 1.03, roofY - 0.05, u.z || 0);
        SF.rotation.y = Math.PI / 2;
        SF.add(dr);
        g.add(SF);
        boxes.push({ x: u.x || 0, z: u.z || 0, hw: u.w / 2, hd: u.d / 2, h: roofY + u.h, occOnly: true });
      }
      // vie sur le toit
      if (o.roofLife) {
        const j = jar(0.7); j.position.set(-w / 2 + 0.8, roofY, -d / 2 + 0.7); g.add(j);
        const b = basketMesh(0.9); b.position.set(-w / 2 + 1.5, roofY, -d / 2 + 0.8); g.add(b);
        if (w > 4.5) clothLine(g, { x: w / 2 - 0.7, z: -d / 2 + 0.6, y: roofY }, { x: w / 2 - 0.7, z: d / 2 - 0.9, y: roofY }, 1.3, null);
      }
    }

    // façades
    const F = facade(g, 'front', w, d, h, taper);
    let door = null;
    if (o.door !== 'none') {
      door = doorway(F, mat, { x: o.doorX || 0, dw: o.dw, dh: o.dh, frame: o.frame, leaf: o.leaf, leafColor: o.leafColor, awning: o.awning });
    }
    const winX = o.winX ?? [(o.doorX || 0) > 0 ? -w * 0.28 : w * 0.28];
    winX.forEach((x, i) => windowOn(F, mat, x, h * 0.48, { lattice: i === 0 && o.lattice, shutter: o.shutter, frame: o.frame }));
    if (o.torons) torons(F, w, o.torons);
    if (flat) spouts(F, w, h - 0.45, o.spouts ?? 2);
    const S = facade(g, 'right', w, d, h, taper);
    windowOn(S, mat, 0, h * 0.55, { w: 0.45, h: 0.6, frame: o.frame });
    if (flat) spouts(S, d, h - 0.45, 1);
    const L = facade(g, 'left', w, d, h, taper);
    if (o.torons) torons(L, d, o.torons);

    // escalier extérieur vers le toit
    if (o.stairs && flat) {
      const sgn = o.stairs === 'right' ? 1 : -1;
      const n = Math.ceil(roofY / 0.3);
      const run = (d * 0.85) / n, rise = roofY / n;
      const sx = sgn * ((w / 2) * (1 + taper) + 0.4);
      for (let i = 0; i < n; i++) {
        const st = soft(0.85, (i + 1) * rise, run + 0.03, 0.08, mat, { wob: 0.02, seed: seed + i, base: 0.75 });
        st.position.set(sx, 0, d / 2 - 0.25 - run * (i + 0.5));
        g.add(st);
      }
      const rail = soft(0.22, 0.45, d * 0.85, 0.1, mat, { wob: 0.02, base: 1 });
      rail.position.set(sx + sgn * 0.42, roofY * 0.5, d / 2 - 0.25 - d * 0.425);
      rail.rotation.x = Math.atan2(roofY, d * 0.85);
      g.add(rail);
      boxes.push({ x: sx, z: d / 2 - 0.25 - d * 0.425, hw: 0.5, hd: d * 0.43, h: roofY });
    }
    if (o.ladder) ladder(g, -(w / 2) * (1 + taper) - 0.45, -d * 0.1, h + 0.4, Math.PI / 2);
    if (o.oven) { oven(g, (w / 2) * 1.1 + 1.1, d / 2 - 0.6); boxes.push({ x: (w / 2) * 1.1 + 1.1, z: d / 2 - 0.6, hw: 0.6, hd: 0.6, h: 0.7 }); }
    if (o.jars) {
      for (let i = 0; i < o.jars; i++) {
        const j = jar(0.75 + R() * 0.35);
        j.position.set((o.doorX || 0) + (o.dw || 1.1) / 2 + 0.7 + i * 0.6, 0, (d / 2) * (1 + taper) + 0.4 + R() * 0.2);
        j.rotation.y = R() * 6;
        g.add(j);
      }
    }
    if (o.baskets) {
      const b = basketMesh(0.8);
      b.position.set((o.doorX || 0) - (o.dw || 1.1) / 2 - 0.8, 0, (d / 2) * (1 + taper) + 0.45);
      g.add(b);
    }
    // porte : point d'approche (coord. locales de la maison)
    if (door) door.local = new THREE.Vector3(o.doorX || 0, 0, (d / 2) * (1 + taper) + 1.3);
    return { g, door, rot, boxes };
  }

  // ---------------- maison forte ----------------
  function fortress(x, z) {
    const g = new THREE.Group();
    g.position.set(x, gh(x, z) - 0.12, z);
    const mat = plaster[1];
    const W = 12, H = 6.8, D = 8;
    g.add(soft(W, H, D, 0.6, mat, { taper: 0.07, wob: 0.12, seed: 77, dip: 0.6, rim: 0.4 }));
    const boxes = [{ x: 0, z: 0, hw: W / 2 * 1.07 + 0.05, hd: D / 2 * 1.07 + 0.05, h: H }];
    // créneaux arrondis
    for (const [len, along, zz] of [[W, 'x', D / 2 - 0.18], [D, 'z', -W / 2 + 0.18], [D, 'z', W / 2 - 0.18]]) {
      const n = Math.round(len / 1.0);
      for (let i = 0; i < n; i++) {
        const t = -len / 2 + 0.5 + (i * (len - 1)) / (n - 1);
        const m = soft(0.42, 0.6, 0.32, 0.15, mat, { wob: 0.03, seed: i, base: 1, taper: 0.35 });
        if (along === 'x') m.position.set(t, H - 0.08, zz); else { m.position.set(zz, H - 0.08, t); m.rotation.y = Math.PI / 2; }
        g.add(m);
      }
    }
    // tours en talus
    for (const [tx, tz] of [[-6.2, -4.2], [6.2, -4.2], [-6.2, 4.2], [6.2, 4.2]]) {
      const TH = 10.5;
      const t = soft(3.0, TH, 3.0, 0.9, mat, { taper: 0.22, wob: 0.1, seed: tx * 2 + tz, dip: 0.6, rim: 0.32 });
      t.position.set(tx, 0, tz);
      g.add(t);
      for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const p = soft(0.55, 1.2, 0.55, 0.26, mat, { taper: 0.5, wob: 0.03, seed: cx + cz * 5 + tx, base: 1 });
        p.position.set(tx + cx * 1.22, TH - 0.15, tz + cz * 1.22);
        g.add(p);
      }
      for (const side of [0, 1]) {
        const F = new THREE.Group();
        F.position.set(tx, 0, tz);
        F.rotation.y = side ? (tx > 0 ? Math.PI / 2 : -Math.PI / 2) : (tz > 0 ? 0 : Math.PI);
        const inner = new THREE.Group();
        inner.position.z = 1.5 * 1.06;
        F.add(inner);
        g.add(F);
        const slit = M(new THREE.PlaneGeometry(0.16, 1.0), dark, false);
        slit.position.set(0, 7.2, 0.02);
        inner.add(slit);
        torons(inner, 3, [3.2, 5.6, 8.2]);
      }
      boxes.push({ x: tx, z: tz, hw: 1.75, hd: 1.75, h: TH });
    }
    const F = facade(g, 'front', W, D, H, 0.07);
    // grande porte à deux battants
    const fr = M(frameGeo(2.6, 3.8, 0.35, 0.3), lime);
    fr.position.set(0, 0, -0.15);
    F.add(fr);
    const hole = M(new THREE.ShapeGeometry(archShape(2.62, 3.81), 16), dark, false);
    hole.position.z = -0.05;
    F.add(hole);
    for (const s of [-1, 1]) {
      const lg = new THREE.ExtrudeGeometry(archShape(1.28, 3.7), { depth: 0.08, bevelEnabled: false, curveSegments: 12 });
      lg.translate(0.64, 0, 0);
      const leaf = M(lg, woodMat('#7a5534'));
      leaf.position.set(s * 1.3, 0, -0.04);
      leaf.rotation.y = s < 0 ? -0.7 : Math.PI + 0.7;
      F.add(leaf);
    }
    windowOn(F, mat, -3.6, 4.4, { lattice: true, frame: 'lime' });
    windowOn(F, mat, 3.6, 4.4, { lattice: true, frame: 'lime' });
    torons(F, W, [2.0, 5.6]);
    spouts(F, W, H - 0.5, 4);
    // frise de triangles
    for (let i = 0; i < 14; i++) {
      const s = new THREE.Shape();
      s.moveTo(-0.18, 0); s.lineTo(0.18, 0); s.lineTo(0, 0.3); s.lineTo(-0.18, 0);
      const tri = M(new THREE.ShapeGeometry(s), dark, false);
      tri.position.set(-4.55 + i * 0.7, 6.0, 0.06);
      if (Math.abs(-4.55 + i * 0.7) > 1.5) F.add(tri);
    }
    return { g, boxes };
  }

  // ---------------- muret ----------------
  function wall(ax, az, bx, bz, h = 1.15) {
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz);
    const rot = Math.atan2(-dz, dx);
    const g = new THREE.Group();
    g.position.set((ax + bx) / 2, gh((ax + bx) / 2, (az + bz) / 2) - 0.05, (az + bz) / 2);
    g.rotation.y = rot;
    g.add(soft(L, h, 0.55, 0.26, plaster[2], { wob: 0.07, seed: ax + bz, taper: 0.08 }));
    return { g, rot, L };
  }

  function cart(g) {
    const c = new THREE.Group();
    const bed = M(new THREE.BoxGeometry(1.4, 0.08, 2.2), oldWood);
    bed.position.y = 0.65;
    c.add(bed);
    for (const s of [-1, 1]) {
      const side = M(new THREE.BoxGeometry(0.06, 0.3, 2.2), oldWood);
      side.position.set(s * 0.68, 0.82, 0);
      c.add(side);
      const wh = new THREE.Group();
      wh.position.set(s * 0.82, 0.55, 0.2);
      wh.rotation.y = Math.PI / 2;
      const rim = M(new THREE.TorusGeometry(0.52, 0.05, 6, 20), oldWood);
      wh.add(rim);
      for (let k = 0; k < 6; k++) {
        const sp = M(new THREE.BoxGeometry(0.04, 1.0, 0.04), oldWood);
        sp.rotation.z = (k / 6) * Math.PI;
        wh.add(sp);
      }
      c.add(wh);
    }
    for (const s of [-1, 1]) {
      const sh = M(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 5), oldWood);
      sh.rotation.x = Math.PI / 2 - 0.35;
      sh.position.set(s * 0.45, 0.35, 1.9);
      c.add(sh);
    }
    const b = basketMesh(0.8); b.position.set(0.2, 0.69, -0.4); c.add(b);
    const j = jar(0.6); j.position.set(-0.3, 0.69, 0.3); c.add(j);
    c.rotation.x = 0.06;
    g.add(c);
    return c;
  }

  return { house, fortress, wall, jar, basketMesh, clothLine, cart, oven, textiles, ladder };
}

// ---------------------------------------------------------------
// Fusionne toutes les pièces fixes par matière : quelques appels de
// dessin au lieu de plusieurs centaines (indispensable sur téléphone).
// ---------------------------------------------------------------
export function bakeStatic(root, scene) {
  root.updateMatrixWorld(true);
  const groups = new Map();
  const remove = [];
  const visit = o => {
    if (o.userData.dynamic) return;
    if (o.isMesh && !o.isInstancedMesh && !o.isSprite) {
      const key = o.material.uuid + '|' + o.castShadow;
      let e = groups.get(key);
      if (!e) { e = { mat: o.material, cast: o.castShadow, geos: [] }; groups.set(key, e); }
      let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      if (o.material.vertexColors && !g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3));
      if (!o.material.vertexColors && g.attributes.color) g.deleteAttribute('color');
      g.morphAttributes = {};
      g.clearGroups();
      g.applyMatrix4(o.matrixWorld);
      e.geos.push(g);
      remove.push(o);
    }
    o.children.slice().forEach(visit);
  };
  visit(root);
  remove.forEach(o => o.parent && o.parent.remove(o));
  let count = 0;
  for (const e of groups.values()) {
    const merged = mergeGeometries(e.geos, false);
    if (!merged) continue;
    merged.computeBoundingSphere();
    const m = new THREE.Mesh(merged, e.mat);
    m.castShadow = e.cast;
    m.receiveShadow = true;
    scene.add(m);
    count++;
  }
  return count;
}
