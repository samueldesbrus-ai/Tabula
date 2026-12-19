import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { fbm, smooth, clamp, rng, lerp, easeOutBack, easeInOut } from './util.js';
import { glowTexture } from './textures.js';
import { buildChunk, C, CH, terrainH, zoneOf, setSeed } from './city.js';

const V2 = (x, y) => new THREE.Vector2(x, y);
export const groundHeight = () => 0;
function boxUV(g, s) {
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

// pied des murs plus sombre (poussière, éclaboussures)
function grime(g, h, base = 0.7) {
  const p = g.attributes.position;
  const col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + h / 2;
    const k = base + (1 - base) * smooth(0, 1.2, y);
    col[i * 3] = k; col[i * 3 + 1] = k * 0.965; col[i * 3 + 2] = k * 0.93;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
}

function archShape(w, h) {
  const s = new THREE.Shape();
  const r = w / 2;
  s.moveTo(-r, 0);
  s.lineTo(-r, h - r);
  s.absarc(0, h - r, r, Math.PI, 0, true);
  s.lineTo(r, 0);
  s.lineTo(-r, 0);
  return s;
}

// fusionne les maillages fixes d'un groupe, par matériau : beaucoup moins d'appels de dessin
export function mergeStatic(root, skip) {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert();
  const groups = new Map();
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.visible || o.userData.dynamic || Array.isArray(o.material)) return;
    if (skip && skip(o)) return;
    for (let q = o.parent; q && q !== root; q = q.parent) if (q.userData.dynamic || !q.visible) return;
    if (o.matrixWorld.determinant() < 0) return;
    const key = o.material.uuid + '|' + (o.castShadow ? 1 : 0) + (o.receiveShadow ? 1 : 0);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(o);
  });
  const m4 = new THREE.Matrix4();
  let saved = 0;
  for (const list of groups.values()) {
    if (list.length < 2) continue;
    const mat = list[0].material;
    const need = ['position', 'normal'];
    if (mat.map || mat.bumpMap || mat.normalMap || mat.alphaMap) need.push('uv');
    if (mat.vertexColors) need.push('color');
    const indexed = list.every(o => o.geometry.index);
    const geos = [];
    for (const o of list) {
      let g = o.geometry.clone();
      if (!indexed && g.index) g = g.toNonIndexed();
      for (const n of Object.keys(g.attributes)) if (!need.includes(n)) g.deleteAttribute(n);
      g.morphAttributes = {};
      if (!g.attributes.normal) g.computeVertexNormals();
      const cnt = g.attributes.position.count;
      if (need.includes('uv') && !g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cnt * 2), 2));
      if (need.includes('color') && !g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(cnt * 3).fill(1), 3));
      for (const n of need) {
        const a = g.attributes[n];
        if (!a || (!a.isInterleavedBufferAttribute && !a.normalized && a.array instanceof Float32Array)) continue;
        const out = new Float32Array(a.count * a.itemSize);
        for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++) out[i * a.itemSize + c] = a.getComponent(i, c);
        g.setAttribute(n, new THREE.BufferAttribute(out, a.itemSize));
      }
      g.clearGroups();
      g.applyMatrix4(m4.multiplyMatrices(inv, o.matrixWorld));
      geos.push(g);
    }
    const merged = mergeGeometries(geos, false);
    geos.forEach(g => g.dispose());
    if (!merged) continue;
    const m = new THREE.Mesh(merged, mat);
    m.castShadow = list[0].castShadow; m.receiveShadow = list[0].receiveShadow;
    root.add(m);
    for (const o of list) o.parent.remove(o);
    saved += list.length - 1;
  }
  return saved;
}

function mesh(geo, mat, cast = true, recv = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = recv;
  return m;
}


export function buildWorld(scene, T, ctx, M) {
  const statics = [];   // volumes fixes de la place (puits, lampes, arbres)
  const occluders = [];
  const interactables = [];
  const updaters = [];
  let chunkUpd = updaters; // animations du morceau de ville en cours de construction
  const scenery = [];      // décor fixe de la place, fusionné en mode duel
  const R = rng(7);
  const addCircle = (x, z, r, hgt = 2.4) => statics.push({ x0: x - r, x1: x + r, z0: z - r, z1: z + r, y0: -1, y1: hgt });
  const addBox = () => {};
  const colliders = [];

  // ---------- matériaux ----------
  const tints = ['#ecccA4', '#e2bb90', '#f0d8b4', '#dcae84', '#eed2ac', '#f2e7d3'];
  const plaster = tints.map(c => new THREE.MeshStandardMaterial({
    color: c, map: T.plaster, bumpMap: T.plasterBump, bumpScale: 0.9, roughness: 0.97, vertexColors: true,
  }));
  const dark = new THREE.MeshBasicMaterial({ color: '#150d08' });
  const woodMat = (c = '#8a6440') => new THREE.MeshStandardMaterial({ color: c, map: T.wood, roughness: 0.85 });
  const wood = woodMat();
  const stone = new THREE.MeshStandardMaterial({ color: '#c8a684', map: T.stone, bumpMap: T.stoneBump, bumpScale: 2, roughness: 0.95 });
  const clay = new THREE.MeshStandardMaterial({ color: '#b2643b', roughness: 0.9 });

  function block(w, h, d, mat, r = 0.45, base = 0.7) {
    const g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.02, h / 2 - 0.02, d / 2 - 0.02));
    boxUV(g, 0.32);
    grime(g, h, base);
    const m = mesh(g, mat);
    m.position.y = h / 2;
    return m;
  }
  statics.push({ x0: -1.36, x1: 1.36, z0: -1.36, z1: 1.36, y0: -1, y1: 0.96, seat: true });

  // ---------- le puits ----------
  const well = (() => {
    const g = new THREE.Group();
    scene.add(g);
    const prof = [V2(1.32, 0), V2(1.36, 0.12), V2(1.3, 0.86), V2(1.2, 0.96), V2(0.96, 0.96), V2(0.93, 0.86), V2(0.93, -0.6)];
    const wall = mesh(new THREE.LatheGeometry(prof, 32), stone);
    g.add(wall); occluders.push(wall);
    const bottom = mesh(new THREE.CircleGeometry(0.93, 28), new THREE.MeshStandardMaterial({ color: '#8a6a4c', roughness: 1 }), false, true);
    bottom.rotation.x = -Math.PI / 2; bottom.position.y = -0.55;
    g.add(bottom);
    const waterMat = new THREE.MeshStandardMaterial({ color: '#1f5566', roughness: 0.08, metalness: 0.2, emissive: '#0a2a33', emissiveIntensity: 0.4 });
    // couvercle de planches : on peut monter dessus sans flotter au-dessus du vide
    const lidMat = new THREE.MeshStandardMaterial({ color: '#7a5634', map: T.wood, roughness: 0.9 });
    for (let k = -3; k <= 3; k++) { const w = Math.sqrt(Math.max(0.01, 0.95 * 0.95 - (k * 0.26) ** 2)) * 2; const pl = mesh(new THREE.BoxGeometry(w, 0.06, 0.24), lidMat); pl.position.set(0, 0.93, k * 0.26); g.add(pl); }
    for (const x of [-0.45, 0.45]) { const cr = mesh(new THREE.BoxGeometry(0.1, 0.05, 1.7), lidMat); cr.position.set(x, 0.985, 0); g.add(cr); }
    const water = mesh(new THREE.CircleGeometry(0.93, 28), waterMat, false, true);
    water.rotation.x = -Math.PI / 2;
    water.position.y = -0.6;
    water.visible = false;
    g.add(water);

    const post = () => mesh(new THREE.BoxGeometry(0.17, 1.95, 0.17), wood);
    const parts = {
      pl: post(), pr: post(),
      bar: mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.5, 8), wood),
      pul: mesh(new THREE.TorusGeometry(0.17, 0.045, 6, 16), wood),
      bucket: mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.32, 14), woodMat('#6b4528')),
    };
    const rope = mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 5), new THREE.MeshStandardMaterial({ color: '#b89a6a' }));
    rope.geometry.translate(0, -0.5, 0);
    rope.position.set(0, 2.55, 0);
    g.add(rope);
    const E = (x, y, z) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
    const poses = {
      pl: [{ p: new THREE.Vector3(-1.9, 0.09, 0.9), q: E(0, 0.5, Math.PI / 2) }, { p: new THREE.Vector3(-1.07, 1.92, 0), q: E(0, 0, 0) }],
      pr: [{ p: new THREE.Vector3(1.5, 0.09, -1.8), q: E(0, -0.8, Math.PI / 2) }, { p: new THREE.Vector3(1.07, 1.92, 0), q: E(0, 0, 0) }],
      bar: [{ p: new THREE.Vector3(0.4, 0.08, 2.0), q: E(0, 0.9, Math.PI / 2) }, { p: new THREE.Vector3(0, 2.82, 0), q: E(0, 0, Math.PI / 2) }],
      pul: [{ p: new THREE.Vector3(-0.9, 0.05, 1.8), q: E(Math.PI / 2, 0, 0) }, { p: new THREE.Vector3(0, 2.62, 0), q: E(0, Math.PI / 2, 0) }],
      bucket: [{ p: new THREE.Vector3(1.75, 0.18, 1.2), q: E(Math.PI / 2, 0.4, 0) }, { p: new THREE.Vector3(0, 1.45, 0), q: E(0, 0, 0) }],
    };
    for (const k in parts) g.add(parts[k]);
    const set = k => {
      for (const n in parts) {
        const [a, b] = poses[n];
        const kk = clamp(k * 1.25 - ({ pl: 0, pr: 0.08, bar: 0.16, pul: 0.22, bucket: 0.25 }[n]), 0, 1);
        const e = easeOutBack(kk);
        parts[n].position.lerpVectors(a.p, b.p, e);
        parts[n].quaternion.slerpQuaternions(a.q, b.q, clamp(e, 0, 1));
      }
      rope.visible = k >= 1;
      rope.scale.y = 1.12 - 0;
    };
    const setBucketDepth = dd => {
      parts.bucket.position.y = 1.45 - dd;
      rope.scale.y = Math.max(0.05, 2.55 - (1.45 - dd) - 0.16);
    };
    return { g, set, water, waterMat, setBucketDepth };
  })();

  // ---------- le jardin ----------
  const garden = (() => {
    const g = new THREE.Group();
    g.position.set(-6.5, 0, 7);
    g.rotation.y = 0.35;
    scene.add(g); scenery.push(g);
    const soilMat = new THREE.MeshStandardMaterial({ color: '#8a6446', map: T.soil, roughness: 1 });
    const bed = block(4.4, 0.16, 3.2, soilMat, 0.08, 1);
    bed.castShadow = false;
    g.add(bed);
    for (let i = 0; i < 4; i++) {
      const f = block(4.0, 0.12, 0.32, soilMat, 0.06, 1);
      f.position.set(0, 0.16, -1.1 + i * 0.73);
      g.add(f);
    }
    const border = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const s = mesh(new THREE.DodecahedronGeometry(0.16 + R() * 0.08, 0), stone);
      s.position.set(Math.cos(a) * 2.45, 0.08, Math.sin(a) * 1.8);
      border.push(s); g.add(s);
    }
    const leafMat = new THREE.MeshStandardMaterial({ color: '#8f7c4a', roughness: 0.9 });
    const plants = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const p = new THREE.Group();
      for (let l = 0; l < 4; l++) {
        const leaf = mesh(new THREE.SphereGeometry(0.16, 6, 4), leafMat, true, false);
        leaf.scale.set(0.35, 1, 0.9);
        leaf.position.set(Math.cos(l * 1.6) * 0.1, 0.18, Math.sin(l * 1.6) * 0.1);
        leaf.rotation.set(Math.sin(l * 1.6) * 0.6, l * 1.6, Math.cos(l * 1.6) * 0.6);
        p.add(leaf);
      }
      p.position.set(-1.5 + j * 1.0 + (R() - 0.5) * 0.15, 0.2, -1.1 + i * 0.73);
      p.scale.setScalar(0.3);
      plants.push(p); g.add(p);
    }
    const setGrowth = (k, wet) => {
      plants.forEach((p, i) => p.scale.setScalar(lerp(0.3, 0.95 + (i % 3) * 0.12, clamp(k * 1.3 - (i % 5) * 0.06, 0, 1))));
      leafMat.color.set('#8f7c4a').lerp(new THREE.Color('#4e7a2a'), k);
      soilMat.color.set('#8a6446').lerp(new THREE.Color('#4f3423'), wet);
    };
    return { g, setGrowth, pos: new THREE.Vector3(-6.5, 0, 7) };
  })();

  // ---------- lampes à huile ----------
  const glow = glowTexture();
  const LAMPS = [[-7.6, -6.2], [7.8, -1.6], [-2.4, 7.6]];
  const lamps = LAMPS.map(([x, z]) => {
    const g = new THREE.Group();
    g.position.set(x, groundHeight(x, z), z);
    scene.add(g);
    const pil = block(0.5, 1.25, 0.5, plaster[0], 0.12, 0.75);
    g.add(pil);
    const lampProf = [V2(0.001, 0), V2(0.12, 0.02), V2(0.14, 0.07), V2(0.09, 0.11), V2(0.03, 0.12)];
    const lamp = mesh(new THREE.LatheGeometry(lampProf, 12), clay);
    lamp.position.y = 1.25;
    lamp.scale.set(1, 1, 1.4);
    g.add(lamp);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 8), new THREE.MeshBasicMaterial({ color: '#ffd08a' }));
    flame.position.set(0, 1.45, 0.12);
    g.add(flame);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    halo.position.copy(flame.position);
    halo.scale.setScalar(1.4);
    g.add(halo);
    const light = new THREE.PointLight('#ffad5c', 0, 14, 1.6);
    light.position.set(0, 1.6, 0.2);
    g.add(light);
    addCircle(x, z, 0.4);
    return { g, flame, halo, light, pos: new THREE.Vector3(x, 0, z) };
  });


  // ---------- arbres de la place ----------
  // ---------- arbres ----------
  const fruits = [];
  function figTree(x, z, seed) {
    const r = rng(seed);
    const g = new THREE.Group();
    g.position.set(x, groundHeight(x, z), z);
    scene.add(g); scenery.push(g);
    const bark = new THREE.MeshStandardMaterial({ color: '#7c6a58', roughness: 1 });
    const t1 = mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.6, 8), bark);
    t1.position.y = 0.8; t1.rotation.z = 0.12;
    const t2 = mesh(new THREE.CylinderGeometry(0.1, 0.15, 1.3, 7), bark);
    t2.position.set(-0.25, 1.95, 0.1); t2.rotation.z = 0.35;
    const t3 = mesh(new THREE.CylinderGeometry(0.08, 0.13, 1.2, 7), bark);
    t3.position.set(0.3, 1.9, -0.1); t3.rotation.z = -0.5;
    g.add(t1, t2, t3);
    const leaf = new THREE.MeshStandardMaterial({ color: '#5f7d39', roughness: 0.9, flatShading: true });
    const blobs = [[0, 2.7, 0, 1.25], [-0.9, 2.4, 0.3, 0.9], [0.95, 2.45, -0.2, 0.95], [0.2, 2.35, 0.9, 0.85], [-0.2, 2.5, -0.9, 0.9]];
    blobs.forEach(([bx, by, bz, s]) => {
      const m = mesh(new THREE.IcosahedronGeometry(s, 1), leaf);
      m.position.set(bx, by, bz);
      m.scale.y = 0.72;
      g.add(m);
    });
    const figMat = new THREE.MeshStandardMaterial({ color: '#5a2a49', roughness: 0.6 });
    for (let i = 0; i < 7; i++) {
      const a = r() * Math.PI * 2;
      const rr = 1.15 + r() * 0.35;
      const fp = new THREE.Vector3(Math.cos(a) * rr, 1.85 + r() * 0.35, Math.sin(a) * rr);
      const f = mesh(new THREE.SphereGeometry(0.085, 10, 8), figMat);
      f.scale.y = 1.2;
      f.position.copy(fp);
      g.add(f);
      fruits.push({ kind: 'fig', mesh: f, home: fp.clone(), world: fp.clone().add(g.position), picked: 0 });
    }
    addCircle(x, z, 0.4);
  }

  function frondGeom(L = 2.3) {
    const seg = 12;
    const g = new THREE.PlaneGeometry(L, 0.62, seg, 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) + L / 2, y = p.getY(i);
      const t = x / L;
      const taper = Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.9 + 0.1;
      p.setXYZ(i, x, -t * t * 1.15 + Math.abs(y) * 0.35 * taper, y * taper);
    }
    g.computeVertexNormals();
    return g;
  }
  const frondMat = new THREE.MeshStandardMaterial({ color: '#6c8a3c', roughness: 0.85, side: THREE.DoubleSide });
  function palm(x, z, H, lean, seed, dates) {
    const r = rng(seed);
    const g = new THREE.Group();
    g.position.set(x, groundHeight(x, z) - 0.05, z);
    g.rotation.y = r() * Math.PI * 2;
    scene.add(g); scenery.push(g);
    const tg = new THREE.CylinderGeometry(0.15, 0.24, H, 10, 14);
    const p = tg.attributes.position;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) + H / 2;
      const t = y / H;
      p.setX(i, p.getX(i) + lean * t * t);
      const band = 0.8 + 0.2 * (Math.floor(y * 3.2) % 2);
      col[i * 3] = band; col[i * 3 + 1] = band; col[i * 3 + 2] = band;
    }
    tg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    tg.computeVertexNormals();
    const trunk = mesh(tg, new THREE.MeshStandardMaterial({ color: '#8b6d4d', roughness: 1, vertexColors: true }));
    trunk.position.y = H / 2;
    g.add(trunk);
    const crown = new THREE.Group();
    crown.userData.dynamic = true; // les palmes bougent au vent
    crown.position.set(lean, H, 0);
    g.add(crown);
    const fg = frondGeom(2.3);
    const n = 11;
    const fronds = [];
    for (let i = 0; i < n; i++) {
      const f = mesh(fg, frondMat);
      f.rotation.y = (i / n) * Math.PI * 2 + r() * 0.3;
      f.rotation.z = 0.35 - r() * 0.45 + (i % 2) * 0.25;
      crown.add(f);
      fronds.push(f);
    }
    updaters.push((dt, t) => fronds.forEach((f, i) => (f.rotation.x = Math.sin(t * 1.3 + i + seed) * 0.05)));
    if (dates) {
      const dm = new THREE.MeshStandardMaterial({ color: '#b5601f', roughness: 0.55 });
      for (let c = 0; c < 2; c++) {
        const cl = new THREE.Group();
        const a = c * Math.PI + 0.6;
        const cp = new THREE.Vector3(lean + Math.cos(a) * 0.32, H - 0.45, Math.sin(a) * 0.32);
        cl.position.copy(cp);
        for (let i = 0; i < 14; i++) {
          const d = mesh(new THREE.SphereGeometry(0.06, 7, 5), dm);
          d.scale.y = 1.4;
          d.position.set((r() - 0.5) * 0.28, -r() * 0.45, (r() - 0.5) * 0.28);
          cl.add(d);
        }
        g.add(cl);
        const wp = cp.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), g.rotation.y).add(g.position);
        fruits.push({ kind: 'dates', mesh: cl, home: cp.clone(), world: wp, picked: 0 });
      }
    }
    addCircle(x, z, 0.35);
  }
  figTree(6.8, 4.6, 3);
  palm(-7.2, -4.2, 3.0, 0.35, 11, true);
  palm(6.5, -6.8, 2.9, -0.3, 13, true);
  palm(-7.5, 2.4, 6.5, 0.8, 17, false);
  palm(7.6, 7.4, 6.2, -0.7, 23, false);

  // ---------- ville infinie par morceaux ----------
  const chunks = new Map();
  const cells = new Map();
  const ck = (i, j) => i * 73856093 ^ j * 19349663;
  const cellOf = v => Math.floor((v + C / 2) / C);
  function addSolid(s, tag) {
    s.tag = tag;
    for (let i = cellOf(s.x0 + 0.001); i <= cellOf(s.x1 - 0.001); i++)
      for (let j = cellOf(s.z0 + 0.001); j <= cellOf(s.z1 - 0.001); j++) {
        const k = ck(i, j);
        let a = cells.get(k); if (!a) cells.set(k, (a = []));
        a.push(s);
      }
  }
  statics.forEach(s => addSolid(s, 'static'));
  function removeTag(tag, c) {
    for (const s of c.solids) {
      for (let i = cellOf(s.x0 + 0.001); i <= cellOf(s.x1 - 0.001); i++)
        for (let j = cellOf(s.z0 + 0.001); j <= cellOf(s.z1 - 0.001); j++) {
          const k = ck(i, j), a = cells.get(k);
          if (a) { const b = a.filter(x => x.tag !== tag); if (b.length) cells.set(k, b); else cells.delete(k); }
        }
    }
  }
  function removeSolids(list) {
    const set = new Set(list);
    for (const s of list)
      for (let i = cellOf(s.x0 + 0.001); i <= cellOf(s.x1 - 0.001); i++)
        for (let j = cellOf(s.z0 + 0.001); j <= cellOf(s.z1 - 0.001); j++) {
          const k = ck(i, j), a = cells.get(k);
          if (a) { const b = a.filter(x => !set.has(x)); if (b.length) cells.set(k, b); else cells.delete(k); }
        }
  }
  const near = [];
  function solidsNear(x, z, r = 1.2) {
    near.length = 0;
    const seen = new Set();
    for (let i = cellOf(x - r); i <= cellOf(x + r); i++)
      for (let j = cellOf(z - r); j <= cellOf(z + r); j++) {
        const a = cells.get(ck(i, j));
        if (a) for (const s of a) if (!seen.has(s)) { seen.add(s); near.push(s); }
      }
    return near;
  }
  function groundAt(x, z, y, up = 0.45) {
    let g = terrainH(x, z);
    if (g > y + up) g = -50;
    const a = cells.get(ck(cellOf(x), cellOf(z)));
    if (a) for (const s of a) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && s.y1 <= y + up && s.y1 > g) g = s.y1;
    return g;
  }

  // portes du kit, instanciées par chunk
  const doorParts = []; // (porte du kit retirée : plus aucune porte instanciée)
  const jarGeo = new THREE.LatheGeometry([V2(0.001, 0), V2(0.17, 0.02), V2(0.27, 0.22), V2(0.27, 0.42), V2(0.17, 0.64), V2(0.1, 0.69), V2(0.125, 0.75), V2(0.1, 0.77)], 12);
  const lampMat = new THREE.MeshBasicMaterial({ color: '#ffcf8a' });
  const lampGeo = new THREE.CylinderGeometry(0.06, 0.09, 0.14, 8);
  let blueKey = null;
  const doorMatrix = (d, extra = 0) => {
    const rot = d.rot + extra;
    const t = new THREE.Vector3(Math.cos(d.rot), 0, -Math.sin(d.rot));
    const out = new THREE.Vector3(Math.sin(d.rot), 0, Math.cos(d.rot));
    const hinge = new THREE.Vector3(d.x, d.y + 0.02, d.z).addScaledVector(t, -0.55).addScaledVector(out, d.hollow ? -0.15 : -0.08);
    const m = new THREE.Matrix4().compose(hinge, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(1.1 / 1.12, 2.25 / 2.35, 1));
    return { m, hinge, out, t };
  };
  function loadChunk(cx, cz) {
    const k = cx + ',' + cz;
    if (chunks.has(k)) return;
    const c = buildChunk(cx, cz, M);
    c.upd = []; chunkUpd = c.upd;
    scene.add(c.group);
    c.solids.forEach(s => addSolid(s, k));
    const ds = [];
    if (ds.length) for (const part of doorParts) {
      const im = new THREE.InstancedMesh(part.geometry, part.material, ds.length);
      ds.forEach((d, n) => {
        im.setMatrixAt(n, doorMatrix(d, d.open ? -1.9 : 0).m.multiply(part.matrixWorld));
        im.setColorAt(n, /Metal/i.test(part.material.name) ? new THREE.Color('#ffffff') : new THREE.Color('#' + d.color).lerp(new THREE.Color('#ffffff'), 0.25));
      });
      im.castShadow = true; im.receiveShadow = true;
      c.group.add(im);
    }
    const jars = c.props.filter(p => p.type === 'jar'), lamps2 = c.props.filter(p => p.type === 'lamp');
    if (jars.length) {
      const im = new THREE.InstancedMesh(jarGeo, clay, jars.length);
      jars.forEach((p, n) => im.setMatrixAt(n, new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y, p.z), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1).multiplyScalar(p.s || 1))));
      im.castShadow = true; c.group.add(im);
      jars.forEach(p => addSolid({ x0: p.x - 0.28, x1: p.x + 0.28, z0: p.z - 0.28, z1: p.z + 0.28, y0: p.y, y1: p.y + 0.75 * (p.s || 1) }, k));
    }
    if (lamps2.length) {
      const im = new THREE.InstancedMesh(lampGeo, lampMat, lamps2.length);
      lamps2.forEach((p, n) => im.setMatrixAt(n, new THREE.Matrix4().makeTranslation(p.x, p.y + 0.07, p.z)));
      c.group.add(im);
    }
    for (const p of c.props) {
      if (p.type === 'rock') rock(c.group, p, k);
      if (p.type === 'crystal') crystal(c.group, p, k);
      if (p.type === 'dome') dome(c.group, p);
      if (p.type === 'rings') rings(c.group, p);
      if (p.type === 'ring') ring(c.group, p);
      if (p.type === 'palm') cityPalm(c.group, p.x, p.y, p.z, k);
      if (p.type === 'fig') cityFig(c.group, p.x, p.y, p.z, k);
    }
    chunkUpd = updaters;
    mergeStatic(c.group);
    chunks.set(k, c);
  }
  function unloadChunk(k) {
    const c = chunks.get(k);
    scene.remove(c.group);
    c.group.traverse(o => { if (o.isMesh && !o.isInstancedMesh) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); });
    removeTag(k, c);
    chunks.delete(k);
  }
  const frondGeoShared = frondGeom(2.2);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#8b6d4d', roughness: 1 });
  function cityPalm(parent, x, y, z, k) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const H = 4 + (Math.abs(x * 13 + z * 7) % 30) / 10;
    const lean = ((Math.abs(x * 7 + z * 3) % 10) - 5) / 8;
    const tg = new THREE.CylinderGeometry(0.15, 0.24, H, 8, 6);
    const p = tg.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + H / 2) / H; p.setX(i, p.getX(i) + lean * t * t); }
    tg.computeVertexNormals();
    const tr = mesh(tg, trunkMat); tr.position.y = H / 2; g.add(tr);
    for (let i = 0; i < 9; i++) {
      const f = mesh(frondGeoShared, frondMat);
      f.position.set(lean, H, 0);
      f.rotation.y = (i / 9) * Math.PI * 2;
      f.rotation.z = 0.3 - (i % 3) * 0.2;
      g.add(f);
    }
    parent.add(g);
    addSolid({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3, y0: y, y1: y + H }, k);
  }
  const leafMat = new THREE.MeshStandardMaterial({ color: '#5f7d39', roughness: 0.9, flatShading: true });
  // rochers colossaux : bloc irrégulier, volumes de collision empilés
  const rockMat = new THREE.MeshStandardMaterial({ color: '#c8865c', map: M.mats.plaster.map, roughness: 1, flatShading: true });
  function rock(parent, p, k) {
    const r = rng(p.seed + 3);
    const g = new THREE.IcosahedronGeometry(1, 2);
    const pa = g.attributes.position;
    const sx = 1 + r() * 0.6, sy = 0.55 + r() * 0.8, sz = 1 + r() * 0.6;
    for (let i = 0; i < pa.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pa, i);
      const n = 1 + (fbm(v.x * 1.7 + p.seed, v.y * 1.7 + v.z, 3) - 0.5) * 0.55;
      v.multiplyScalar(n);
      if (v.y < -0.2) v.y = -0.2 + (v.y + 0.2) * 0.3;
      pa.setXYZ(i, v.x * sx * p.s, v.y * sy * p.s + p.s * 0.25 * sy, v.z * sz * p.s);
    }
    g.computeVertexNormals();
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * p.s, uv.getY(i) * p.s * 0.6);
    g.rotateY(r() * 6); // rotation posée dans la géométrie : les volumes de collision suivent la vraie forme
    const m = new THREE.Mesh(g, rockMat);
    m.position.set(p.x, p.y - 0.2, p.z);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m);
    // collision : quatre tranches horizontales, chacune à la taille réelle du rocher à cette hauteur
    // (rognée de 20 cm au plus : un rocher est rond, une boîte a des coins)
    const ya = g.attributes.position; let ymin = Infinity, ymax = -Infinity;
    for (let i = 0; i < ya.count; i++) { const y = ya.getY(i); if (y < ymin) ymin = y; if (y > ymax) ymax = y; }
    const N = p.s > 2.5 ? 7 : 4, hb = (ymax - ymin) / N;
    for (let t = 0; t < N; t++) {
      const lo = ymin + hb * t, hi = lo + hb;
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < ya.count; i++) { const y = ya.getY(i); if (y < lo - 0.05 || y > hi + 0.05) continue; const x = ya.getX(i), z = ya.getZ(i); if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
      if (x0 > x1) continue;
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hx = (x1 - x0) / 2, hz = (z1 - z0) / 2, wx = hx - Math.min(hx * 0.15, 0.2), wz = hz - Math.min(hz * 0.15, 0.2);
      addSolid({ x0: p.x + cx - wx, x1: p.x + cx + wx, z0: p.z + cz - wz, z1: p.z + cz + wz, y0: p.y - 0.2 + (t ? lo : lo - 1), y1: p.y - 0.2 + hi * (t === N - 1 ? 0.97 : 1), seat: p.s < 1.6 && t === N - 1 }, k);
    }
  }
  // cristaux lumineux (touche rétro-antique-SF)
  const crystalMat = new THREE.MeshStandardMaterial({ color: '#7ff0ff', emissive: '#3ad8ff', emissiveIntensity: 1.6, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.92 });
  const crystalGeo = new THREE.OctahedronGeometry(1, 0);
  const crystalMats = {};
  const cmat = c => crystalMats[c] || (crystalMats[c] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 1.7, roughness: 0.2, transparent: true, opacity: 0.93 }));
  const domeMats = {};
  function dome(parent, p) {
    const mat = domeMats[p.color] || (domeMats[p.color] = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.45, metalness: 0.25 }));
    const m = new THREE.Mesh(new THREE.SphereGeometry(p.r, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat);
    m.position.set(p.x, p.y, p.z); m.scale.y = 1.15; m.castShadow = true;
    parent.add(m);
  }
  const copper = new THREE.MeshStandardMaterial({ color: '#b87333', metalness: 0.85, roughness: 0.35 });
  function rings(parent, p) {
    const g = new THREE.Group(); g.position.set(p.x, p.y, p.z);
    for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(new THREE.TorusGeometry(p.r - k * 0.35, 0.09, 8, 48), copper); t.rotation.set(k * 0.9, k * 0.6, 0); t.castShadow = true; g.add(t); }
    parent.add(g);
    g.userData.dynamic = true;
    chunkUpd.push((dt, t) => { g.children.forEach((c, k) => { c.rotation.y += dt * (0.15 + k * 0.08); c.rotation.x += dt * 0.05 * (k - 1); }); });
  }
  function ring(parent, p) {
    const t = new THREE.Mesh(new THREE.TorusGeometry(p.r, p.r * 0.09, 12, 64), copper);
    t.position.set(p.x, p.y + p.r * 0.85, p.z);
    t.castShadow = true;
    parent.add(t);
    const t2 = new THREE.Mesh(new THREE.TorusGeometry(p.r * 0.78, p.r * 0.03, 8, 64), new THREE.MeshStandardMaterial({ color: '#7ff0ff', emissive: '#3ad8ff', emissiveIntensity: 1.2 }));
    t2.position.copy(t.position);
    parent.add(t2);
    t2.userData.dynamic = true;
    chunkUpd.push((dt, tt) => { t2.rotation.z = tt * 0.2; });
  }
  function crystal(parent, p) {
    const m = new THREE.Mesh(crystalGeo, p.color ? cmat(p.color) : crystalMat);
    m.scale.set(p.s * 0.6, p.s * 1.3, p.s * 0.6);
    m.position.set(p.x, p.y + (p.hang ? -p.s * 1.1 : p.s * 1.3), p.z);
    parent.add(m);
    m.userData.dynamic = true;
    chunkUpd.push((dt, t) => { m.rotation.y = t * 0.6 + p.x; });
  }
  function cityFig(parent, x, y, z, k) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const t = mesh(new THREE.CylinderGeometry(0.14, 0.24, 1.8, 7), trunkMat); t.position.y = 0.9; g.add(t);
    [[0, 2.5, 0, 1.3], [-0.9, 2.2, 0.4, 0.9], [0.9, 2.3, -0.3, 0.95], [0.2, 2.2, 0.9, 0.85]].forEach(([a, b, c2, s]) => {
      const m = mesh(new THREE.IcosahedronGeometry(s, 1), leafMat); m.position.set(a, b, c2); m.scale.y = 0.75; g.add(m);
    });
    parent.add(g);
    addSolid({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3, y0: y, y1: y + 2.2 }, k);
  }
  let lastCX = null, lastCZ = null, queue = [];
  function streamAround(x, z, all = false) {
    const cx = Math.floor((x + C / 2) / (CH * C)), cz = Math.floor((z + C / 2) / (CH * C));
    if (cx !== lastCX || cz !== lastCZ) {
      lastCX = cx; lastCZ = cz;
      const want = new Set();
      queue = [];
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        const k = (cx + dx) + ',' + (cz + dz);
        want.add(k);
        if (!chunks.has(k)) queue.push([cx + dx, cz + dz, Math.abs(dx) + Math.abs(dz)]);
      }
      queue.sort((a, b) => a[2] - b[2]);
      for (const k of [...chunks.keys()]) {
        const [a, b] = k.split(',').map(Number);
        if (Math.abs(a - cx) > 2 || Math.abs(b - cz) > 2) unloadChunk(k);
      }
    }
    if (all) while (queue.length) { const [a, b] = queue.shift(); loadChunk(a, b); }
    else if (queue.length) { const [a, b] = queue.shift(); loadChunk(a, b); }
  }

  function reseed(seed, x, z) {
    setSeed(seed);
    for (const k of [...chunks.keys()]) unloadChunk(k);
    lastCX = lastCZ = null; queue = [];
    streamAround(x, z, true);
  }

  // (porte bleue du mode village retirée)
  let bd = null;
  streamAround(0, 0, true);

  // ---------- interactions ----------
  const S = ctx.state;
  const tmp = new THREE.Vector3();

  // puits
  interactables.push({
    pos: new THREE.Vector3(0, 0, 0), r: 3.0,
    available: () => !S.water || !S.well,
    label: () => (!S.well ? 'Réparer le puits' : 'Puiser de l’eau'),
    act: () => {
      if (!S.well) {
        ctx.busy = true;
        ctx.player.gesture(1.8, 'fix');
        ctx.sfx('wood');
        setTimeout(() => ctx.sfx('wood'), 450);
        setTimeout(() => ctx.sfx('wood'), 900);
        ctx.tween(1.8, k => well.set(k), () => {
          S.well = true;
          well.water.visible = true;
          ctx.tween(2.2, k => (well.water.position.y = lerp(-0.6, 0.5, easeInOut(k))), () => (ctx.busy = false));
          ctx.sfx('splash');
          ctx.sfx('chime');
          ctx.toast('Le puits revit. L’eau remonte.');
          ctx.changed();
        });
      } else {
        ctx.busy = true;
        ctx.player.gesture(1.6);
        ctx.sfx('rope');
        ctx.tween(1.6, k => well.setBucketDepth(Math.sin(k * Math.PI) * 1.25), () => {
          S.water = true;
          ctx.busy = false;
          ctx.sfx('splash');
          ctx.toast('Un seau d’eau fraîche.');
          ctx.changed();
        });
      }
    },
  });

  // jardin
  interactables.push({
    pos: garden.pos, r: 3.4,
    available: () => !S.garden,
    label: () => 'Arroser le jardin',
    hint: () => (S.water ? null : S.well ? 'Il faut un seau d’eau du puits' : 'La terre est sèche. Le puits est à sec.'),
    act: () => {
      ctx.busy = true;
      ctx.player.gesture(2.4, 'fix');
      S.water = false;
      ctx.sfx('pour');
      ctx.tween(3.2, k => garden.setGrowth(easeInOut(k), clamp(k * 3, 0, 1)), () => {
        S.garden = true;
        ctx.busy = false;
        ctx.sfx('chime');
        ctx.toast('Les jeunes pousses relèvent la tête.');
        ctx.changed();
      });
    },
  });

  // porte bleue
  let doorOpen = false;
  if (bd) interactables.push({
    pos: bd.world, r: 2.2,
    available: () => true,
    label: () => (!S.door ? 'Réparer la porte bleue' : doorOpen ? 'Fermer la porte' : 'Ouvrir la porte'),
    act: () => {
      ctx.busy = true;
      if (!S.door) {
        ctx.player.gesture(1.5, 'fix');
        ctx.sfx('wood');
        setTimeout(() => ctx.sfx('wood'), 600);
        ctx.tween(1.5, k => {
          const e = easeOutBack(k);
          bd.pivot.position.lerpVectors(bd.broken.p, bd.hinge.p, clamp(e, 0, 1.05));
          bd.pivot.quaternion.slerpQuaternions(bd.broken.q, bd.hinge.q, clamp(e, 0, 1));
        }, () => {
          S.door = true; ctx.busy = false;
          ctx.sfx('chime');
          ctx.toast('La porte bleue tient de nouveau sur ses gonds.');
          ctx.changed();
        });
      } else {
        const from = doorOpen ? bd.open.q : bd.hinge.q, to = doorOpen ? bd.hinge.q : bd.open.q;
        doorOpen = !doorOpen;
        ctx.sfx('creak');
        ctx.tween(0.9, k => bd.pivot.quaternion.slerpQuaternions(from, to, easeInOut(k)), () => (ctx.busy = false));
      }
    },
  });

  // lampes
  lamps.forEach((l, i) => interactables.push({
    pos: l.pos, r: 2.0,
    available: () => !S.lamps[i],
    label: () => 'Allumer la lampe',
    act: () => {
      S.lamps[i] = true;
      ctx.player.gesture(0.9);
      ctx.sfx('fire');
      const n = S.lamps.filter(Boolean).length;
      ctx.toast(n === 3 ? 'Les trois lampes veillent sur la place.' : `Lampe allumée (${n}/3)`);
      ctx.changed();
    },
  }));


  // fruits
  fruits.forEach(f => interactables.push({
    pos: f.world, r: 2.3,
    available: () => !f.picked,
    label: () => (f.kind === 'fig' ? 'Cueillir une figue' : 'Cueillir des dattes'),
    act: () => {
      f.picked = ctx.time;
      ctx.player.gesture(0.8);
      ctx.sfx('pick');
      const start = f.mesh.position.clone();
      const parentInv = f.mesh.parent.matrixWorld.clone().invert();
      ctx.tween(0.45, k => {
        tmp.copy(ctx.player.root.position).add(new THREE.Vector3(0, 1.2, 0)).applyMatrix4(parentInv);
        f.mesh.position.lerpVectors(start, tmp, k);
        f.mesh.scale.setScalar(1 - k * 0.9);
      }, () => {
        f.mesh.visible = false;
        f.mesh.position.copy(f.home);
        if (f.kind === 'fig') S.figs++; else S.dates++;
        ctx.changed();
      });
    },
  }));

  // ---------- état initial ----------
  function applyState() {
    well.set(S.well ? 1 : 0);
    well.water.visible = S.well;
    well.water.position.y = S.well ? 0.5 : -0.6;
    garden.setGrowth(S.garden ? 1 : 0, S.garden ? 1 : 0);
    if (S.door && bd) { bd.pivot.position.copy(bd.hinge.p); bd.pivot.quaternion.copy(bd.hinge.q); }
  }
  applyState();

  function update(dt, t, night) {
    updaters.forEach(u => u(dt, t));
    for (const c of chunks.values()) if (c.upd) for (const u of c.upd) u(dt, t);
    lamps.forEach((l, i) => {
      const lit = S.lamps[i];
      l.flame.visible = lit;
      const fl = 0.85 + Math.sin(t * 13 + i * 3) * 0.08 + Math.sin(t * 23 + i) * 0.06;
      l.light.intensity = lit ? (0.4 + night * 9) * fl : 0;
      l.halo.material.opacity = lit ? (0.25 + night * 0.75) * fl : 0;
      l.flame.scale.set(1, fl, 1);
    });
    if (S.well) {
      well.waterMat.emissiveIntensity = 0.3 + Math.sin(t * 2) * 0.05;
    }
    fruits.forEach(f => {
      if (f.picked && t - f.picked > 75) {
        f.picked = 0;
        f.mesh.visible = true;
        f.mesh.scale.setScalar(0.01);
        ctx.tween(1.2, k => f.mesh.scale.setScalar(easeOutBack(k)));
      }
    });
  }

  function blockedAt(x, z, y) {
    const a = cells.get(ck(cellOf(x), cellOf(z)));
    if (a) for (const s of a) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && s.y0 < y + 1.6 && s.y1 > y + (s.stair ? 0.8 : 0.45)) return s;
    return false;
  }
  // coincé dans un volume : la sortie la plus proche (sur le côté si possible, sinon juste au-dessus)
  function escape(x, z, y) {
    const s = blockedAt(x, z, y); if (!s) return null;
    const opts = [[s.x0 - 0.32, z, x - s.x0], [s.x1 + 0.32, z, s.x1 - x], [x, s.z0 - 0.32, z - s.z0], [x, s.z1 + 0.32, s.z1 - z]].sort((p, q) => p[2] - q[2]);
    if (s.y1 - y > 1.2) for (const [nx, nz, d] of opts) {
      if (d > 1.2) break;
      const g = groundAt(nx, nz, y + 0.45, 0.9);
      if (g > y - 1.6 && !blockedAt(nx, nz, g)) return { x: nx, y: g, z: nz };
    }
    // au-dessus : la première surface libre, pas le toit le plus haut
    let cur = y;
    for (let it = 0; it < 8; it++) { const b = blockedAt(x, z, cur); if (!b) break; cur = b.y1; }
    return { x, y: cur, z };
  }
  function solidHit(x, y, z) {
    const a = cells.get(ck(cellOf(x), cellOf(z)));
    if (a) for (const s of a) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && y >= s.y0 && y <= s.y1) return s;
    return y < terrainH(x, z) ? true : null;
  }
  function solidAt(x, y, z) {
    const a = cells.get(ck(cellOf(x), cellOf(z)));
    if (a) for (const s of a) if (x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && y >= s.y0 && y <= s.y1) return true;
    return y < terrainH(x, z);
  }
  function mergeScenery() { let n = 0; for (const g of scenery) n += mergeStatic(g, o => occluders.includes(o)); return n; }
  return { mergeScenery, reseed, blockedAt, escape, solidAt, solidHit, addSolid, removeSolids, occluders, interactables, update, applyState, solidsNear, groundAt, streamAround, chunks, cells, ck, cellOf };
}
