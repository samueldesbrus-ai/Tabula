import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { fbm, smooth, clamp, rng, lerp, easeOutBack, easeInOut } from './util.js';
import { glowTexture } from './textures.js';
import { makeBuilder, bakeStatic } from './buildings.js';

export function groundHeight(x, z) {
  const r = Math.hypot(x, z);
  const t = smooth(32, 75, r);
  const d = fbm(x * 0.011 + 50, z * 0.011 + 50, 4);
  const dunes = (d - 0.35) * 24 + Math.sin(x * 0.045 + fbm(x * 0.02, z * 0.02, 2) * 3) * 2.2;
  const micro = (fbm(x * 0.17, z * 0.17, 2, 0, 3) - 0.5) * 0.3;
  return micro + t * Math.max(dunes, -1.5);
}

const V2 = (x, y) => new THREE.Vector2(x, y);

// UV « boîte » : la texture garde la même taille quelle que soit la forme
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

function mesh(geo, mat, cast = true, recv = true) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = recv;
  return m;
}

export function buildWorld(scene, T, ctx) {
  const colliders = [];
  const occluders = [];
  const interactables = [];
  const updaters = [];
  const R = rng(7);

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

  // ---------- sol ----------
  const gGeo = new THREE.PlaneGeometry(760, 760, 190, 190);
  gGeo.rotateX(-Math.PI / 2);
  {
    const p = gGeo.attributes.position;
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const y = groundHeight(x, z);
      p.setY(i, y);
      const k = 0.92 + clamp(y * 0.012, -0.08, 0.08) + (fbm(x * 0.05, z * 0.05, 2, 0, 21) - 0.5) * 0.12;
      col[i * 3] = k; col[i * 3 + 1] = k * 0.98; col[i * 3 + 2] = k * 0.96;
    }
    gGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    gGeo.computeVertexNormals();
  }
  const ground = mesh(gGeo, new THREE.MeshStandardMaterial({
    color: '#f0cfa0', map: T.sand, bumpMap: T.sandBump, bumpScale: 1.2, roughness: 1, vertexColors: true,
  }), false, true);
  scene.add(ground);

  // place de terre battue autour du puits
  const pc = document.createElement('canvas'); pc.width = pc.height = 128;
  { const g = pc.getContext('2d'); const gr = g.createRadialGradient(64, 64, 20, 64, 64, 64); gr.addColorStop(0, '#fff'); gr.addColorStop(0.7, '#aaa'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const plaza = mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshStandardMaterial({
    color: '#c99c6f', map: T.soil, alphaMap: new THREE.CanvasTexture(pc), roughness: 1, transparent: true, opacity: 0.5, depthWrite: false,
  }), false, true);
  plaza.rotation.x = -Math.PI / 2; plaza.position.y = 0.03;
  scene.add(plaza);

  const addBox = (x, z, rot, hw, hd) => colliders.push({ k: 'b', x, z, rot, hw, hd });
  const addCircle = (x, z, r) => colliders.push({ k: 'c', x, z, r });

  const occBoxes = [];
  const bakeRoot = new THREE.Group();
  scene.add(bakeRoot);
  // boîte locale d'un groupe -> collision + occultation caméra en coordonnées monde
  const regBox = (g, bx, ok = true) => {
    const rot = g.rotation.y, cs = Math.cos(rot), sn = Math.sin(rot);
    const x = g.position.x + bx.x * cs + bx.z * sn, z = g.position.z - bx.x * sn + bx.z * cs;
    if (!bx.occOnly && ok) addBox(x, z, rot + (bx.rot || 0), bx.hw, bx.hd);
    occBoxes.push({ x, z, rot: rot + (bx.rot || 0), hw: bx.hw, hd: bx.hd, y0: g.position.y + (bx.y0 || 0), y1: g.position.y + bx.h });
  };

  // ---------- maisons ----------
  function block(w, h, d, mat, r = 0.45, base = 0.7) {
    const g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.02, h / 2 - 0.02, d / 2 - 0.02));
    boxUV(g, 0.32);
    grime(g, h, base);
    const m = mesh(g, mat);
    m.position.y = h / 2;
    return m;
  }
  const Bk = makeBuilder({ plaster, dark, woodMat, clay, R, gh: groundHeight, T });
  const jar = Bk.jar;

  const HOUSES = [
    { x: -13, z: -9, w: 6, d: 5, h: 3.5, tint: 0, roof: 'dome', doorX: -0.9, leaf: 'open', awning: 0, jars: 2, oven: true, frame: 'lime' },
    { x: -4, z: -16.5, w: 5.6, d: 5.2, h: 3.6, tint: 1, crown: 'merlon', doorX: -1, leaf: 'closed', leafColor: '#6e4a2e', upper: { w: 3.0, h: 2.3, d: 2.8, x: 0.9, z: -0.6 }, stairs: 'left', torons: [1.4, 2.6], roofLife: true, lattice: true },
    { x: 7.5, z: -15.5, w: 7, d: 5, h: 3.3, tint: 2, crown: 'sahel', doorX: 1.3, torons: [1.2, 2.3], jars: 3, baskets: true, winX: [-1.6, -0.1], ladder: true, roofLife: true },
    { x: 15.5, z: -5.5, w: 5.2, d: 6, h: 3.6, tint: 5, crown: 'merlon', doorX: 0, leaf: 'broken', leafColor: '#3f6c9c', frame: 'indigo', shutter: '#3f6c9c', key: 'blue' },
    { x: 16, z: 6.5, w: 6, d: 5, h: 3.1, tint: 4, roof: 'dome', doorX: 1, leaf: 'closed', awning: 1, jars: 1, frame: 'ochre' },
    { x: -16.5, z: 3, w: 5, d: 6, h: 3.8, tint: 2, crown: 'sahel', leaf: 'open', leafColor: '#5f7348', torons: [1.5, 2.8], stairs: 'right', roofLife: true },
    { x: -12.5, z: 13.5, w: 6.2, d: 5, h: 3.3, tint: 1, crown: 'merlon', doorX: -1.3, leaf: 'closed', upper: { w: 2.6, h: 2.1, d: 2.6, x: 1.4, z: -0.8 }, jars: 2, awning: 2, lattice: true },
    { x: 11.5, z: 15, w: 5, d: 5, h: 3.4, tint: 0, doorX: -0.5, leaf: 'open', awning: 3, frame: 'lime', oven: true, roofLife: true },
    { x: -27, z: -5, w: 5, d: 4.5, h: 3, tint: 3, crown: 'sahel', turn: 0.3, torons: [1.3] },
    { x: 26, z: -19, w: 6, d: 4.5, h: 3.3, tint: 4, roof: 'dome', leaf: 'closed' },
    { x: -23, z: -21, w: 5, d: 5, h: 3.6, tint: 0, crown: 'merlon', stairs: 'right', upper: { w: 2.4, h: 2, d: 2.4, x: -0.8, z: -0.8 } },
    { x: 27, z: 12, w: 5, d: 5, h: 3, tint: 2, turn: -0.2, leaf: 'open', awning: 2, frame: 'lime' },
    { x: -26, z: 17, w: 6, d: 5, h: 3.2, tint: 4, roof: 'dome', ladder: true },
  ];
  const houses = HOUSES.map(o => {
    const r = Bk.house(o);
    bakeRoot.add(r.g);
    r.boxes.forEach(b => regBox(r.g, b));
    return r;
  });
  const blueHouse = houses[3];

  // ---------- le qasr (maison forte) ----------
  {
    const f = Bk.fortress(0, -31);
    bakeRoot.add(f.g);
    f.boxes.forEach(b => regBox(f.g, b));
  }

  // ---------- murets ----------
  const walls = [
    [[-17.5, -2.6], [-15, -6.8]], [[17.8, 1.5], [17.6, -2.2]], [[9, 17.6], [4.2, 19.6]],
    [[-9.6, 16.2], [-4.4, 19.4]], [[-9.6, -12.6], [-6.8, -15.2]], [[11.2, -13], [13.6, -9]],
  ];
  walls.forEach(([[ax, az], [bx, bz]]) => {
    const wl = Bk.wall(ax, az, bx, bz);
    bakeRoot.add(wl.g);
    regBox(wl.g, { x: 0, z: 0, hw: wl.L / 2, hd: 0.32, h: 1.15 });
  });

  // ---------- vie du village : linge, charrette ----------
  {
    const g = new THREE.Group();
    bakeRoot.add(g);
    Bk.clothLine(g, { x: 10.2, z: -10.6 }, { x: 13.6, z: -12.4 }, 1.9);
    Bk.clothLine(g, { x: -14.2, z: 8.4 }, { x: -11.2, z: 9.9 }, 1.8);
    const cg = new THREE.Group();
    cg.position.set(6.5, groundHeight(6.5, 25), 25);
    cg.rotation.y = -0.6;
    Bk.cart(cg);
    bakeRoot.add(cg);
    addBox(6.5, 25, -0.6, 0.9, 1.4);
  }

  // ---------- auvent en palmes ----------
  {
    const g = new THREE.Group();
    g.position.set(9.2, 0, -7.6);
    g.rotation.y = 0.5;
    const pw = 3.4, pd = 2.6, ph = 2.5;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => {
      const p = mesh(new THREE.CylinderGeometry(0.07, 0.09, ph, 6), wood);
      p.position.set(a * pw / 2, ph / 2, b * pd / 2);
      g.add(p);
      const wp = new THREE.Vector3(a * pw / 2, 0, b * pd / 2).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.5);
      addCircle(9.2 + wp.x, -7.6 + wp.z, 0.18);
    });
    for (let i = 0; i < 2; i++) {
      const b = mesh(new THREE.CylinderGeometry(0.06, 0.06, pw + 0.4, 6), wood);
      b.rotation.z = Math.PI / 2;
      b.position.set(0, ph, (i ? 1 : -1) * pd / 2);
      g.add(b);
    }
    const ribMat = new THREE.MeshStandardMaterial({ color: '#a88a55', roughness: 1 });
    for (let i = 0; i < 13; i++) {
      const r = mesh(new THREE.BoxGeometry(0.13, 0.03, pd + 0.5), ribMat);
      r.position.set(-pw / 2 - 0.1 + i * (pw + 0.2) / 12, ph + 0.08, 0);
      r.rotation.y = (R() - 0.5) * 0.08;
      g.add(r);
    }
    const mat = mesh(new THREE.PlaneGeometry(2.2, 1.4), new THREE.MeshStandardMaterial({ color: '#9d3f2a', roughness: 1 }), false, true);
    mat.rotation.x = -Math.PI / 2; mat.position.y = 0.04;
    g.add(mat);
    const pot = jar(0.7); pot.position.set(1.1, 0, 0.7); g.add(pot);
    bakeRoot.add(g);
    occBoxes.push({ x: 9.2, z: -7.6, rot: 0.5, hw: 2.0, hd: 1.6, y0: 2.4, y1: 2.7 });
  }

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
    scene.add(g);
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
  const LAMPS = [[-8.8, -5.2], [10.6, -1.2], [-3.4, 10.8]];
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

  // ---------- banc ----------
  const bench = (() => {
    const g = new THREE.Group();
    const x = 2.2, z = 7.2;
    g.position.set(x, 0, z);
    g.rotation.y = 0.15;
    const b = block(2.6, 0.48, 0.75, plaster[4], 0.18, 0.75);
    g.add(b);
    const rug = mesh(new THREE.BoxGeometry(1.4, 0.03, 0.65), new THREE.MeshStandardMaterial({ color: '#8c3a2a', roughness: 1 }));
    rug.position.set(-0.3, 0.49, 0);
    g.add(rug);
    bakeRoot.add(g);
    addBox(x, z, 0.15, 1.3, 0.4);
    return { pos: new THREE.Vector3(x, 0, z), seat: new THREE.Vector3(x - 0.3 * Math.cos(0.15), 0, z + 0.3 * Math.sin(0.15)), heading: Math.PI + 0.15 };
  })();

  // ---------- arbres ----------
  const fruits = [];
  function figTree(x, z, seed) {
    const r = rng(seed);
    const g = new THREE.Group();
    g.position.set(x, groundHeight(x, z), z);
    scene.add(g);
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
    scene.add(g);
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
  figTree(-19.5, -11.5, 9);
  palm(-7.2, -4.2, 3.0, 0.35, 11, true);
  palm(3.6, 22.5, 2.9, -0.3, 13, true);
  palm(-2.8, 24.5, 6.5, 0.8, 17, false);
  palm(20.5, -12, 7.2, -1.0, 19, false);
  palm(-20.5, 10, 6.2, 0.7, 23, false);
  palm(22, 1.5, 5.5, 0.5, 29, false);
  palm(-9.5, -24, 7, -0.6, 31, false);
  palm(13, -27, 6, 0.6, 37, false);

  // ---------- végétation sèche, pierres, jarres ----------
  {
    const bushG = new THREE.IcosahedronGeometry(0.5, 0);
    const bush = new THREE.InstancedMesh(bushG, new THREE.MeshStandardMaterial({ color: '#8e8a55', roughness: 1, flatShading: true }), 160);
    const rockG = new THREE.DodecahedronGeometry(0.5, 0);
    const rock = new THREE.InstancedMesh(rockG, new THREE.MeshStandardMaterial({ color: '#b98f69', roughness: 1, flatShading: true }), 110);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const place = (im, count, rmin, rmax, smin, smax, sy) => {
      for (let i = 0; i < count; i++) {
        let x, z, tries = 0;
        do {
          const a = R() * Math.PI * 2, rr = rmin + R() * (rmax - rmin);
          x = Math.cos(a) * rr; z = Math.sin(a) * rr; tries++;
        } while (tries < 20 && colliders.some(c => Math.hypot(c.x - x, c.z - z) < (c.k === 'c' ? c.r : Math.max(c.hw, c.hd)) + 1.5));
        const sc = smin + R() * (smax - smin);
        s.set(sc, sc * sy, sc);
        q.setFromEuler(new THREE.Euler(R() * 0.3, R() * 6, R() * 0.3));
        p.set(x, groundHeight(x, z) + sc * 0.1, z);
        m.compose(p, q, s);
        im.setMatrixAt(i, m);
        im.setColorAt(i, new THREE.Color().setHSL(0.1 + R() * 0.05, 0.25 + R() * 0.15, 0.4 + R() * 0.15));
      }
      im.castShadow = true; im.receiveShadow = true;
      scene.add(im);
    };
    place(bush, 160, 14, 140, 0.4, 1.2, 0.55);
    place(rock, 110, 16, 160, 0.3, 1.6, 0.6);
    for (let i = 0; i < 10; i++) {
      const a = R() * Math.PI * 2, rr = 8 + R() * 14;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      if (colliders.some(c => Math.hypot(c.x - x, c.z - z) < (c.k === 'c' ? c.r : Math.max(c.hw, c.hd)) + 1)) continue;
      const j = jar(0.7 + R() * 0.5);
      j.position.set(x, groundHeight(x, z), z);
      if (R() < 0.3) { j.rotation.z = Math.PI / 2 - 0.2; j.position.y += 0.2; }
      bakeRoot.add(j);
      addCircle(x, z, 0.3);
    }
  }

  // ---------- mesas lointaines ----------
  {
    const mat = new THREE.MeshStandardMaterial({ color: '#d2916a', roughness: 1, flatShading: true });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + R() * 0.3;
      const rr = 240 + R() * 90;
      const h = 22 + R() * 45, rb = 18 + R() * 30;
      const g = new THREE.CylinderGeometry(rb * (0.55 + R() * 0.25), rb, h, 9, 4);
      const p = g.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const y = p.getY(k);
        const j = 1 + (fbm(p.getX(k) * 0.08 + i * 10, p.getZ(k) * 0.08, 2) - 0.5) * 0.35;
        p.setX(k, p.getX(k) * j); p.setZ(k, p.getZ(k) * j);
        if (y > h / 2 - 0.1) p.setY(k, y + (fbm(p.getX(k) * 0.1, p.getZ(k) * 0.1, 2, 0, 5) - 0.5) * 3);
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, mat);
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      m.position.set(x, groundHeight(x, z) + h / 2 - 4, z);
      scene.add(m);
    }
  }

  const baked = bakeStatic(bakeRoot, scene);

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
  const bd = blueHouse.door;
  const doorWorld = bd.local.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), blueHouse.rot).add(blueHouse.g.position);
  let doorOpen = false;
  interactables.push({
    pos: doorWorld, r: 2.4,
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

  // banc
  interactables.push({
    pos: bench.pos, r: 2.0,
    available: () => !ctx.player.sitting,
    label: () => 'S’asseoir',
    act: () => ctx.sit(bench.seat, bench.heading),
  });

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
    if (S.door) { bd.pivot.position.copy(bd.hinge.p); bd.pivot.quaternion.copy(bd.hinge.q); }
  }
  applyState();

  function update(dt, t, night) {
    updaters.forEach(u => u(dt, t));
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

  return { colliders, occluders, occBoxes, interactables, update, applyState, baked };
}

// collision cercle contre boîtes orientées et cercles
export function collide(p, r, colliders) {
  for (const c of colliders) {
    if (c.k === 'c') {
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + r;
      if (d < m && d > 1e-5) { p.x = c.x + (dx / d) * m; p.z = c.z + (dz / d) * m; }
      continue;
    }
    const dx = p.x - c.x, dz = p.z - c.z;
    if (Math.abs(dx) > c.hw + c.hd + r + 1 || Math.abs(dz) > c.hw + c.hd + r + 1) continue;
    const cs = Math.cos(c.rot), sn = Math.sin(c.rot);
    let lx = dx * cs - dz * sn, lz = dx * sn + dz * cs;
    const qx = clamp(lx, -c.hw, c.hw), qz = clamp(lz, -c.hd, c.hd);
    const ex = lx - qx, ez = lz - qz, d2 = ex * ex + ez * ez;
    if (d2 >= r * r) continue;
    if (d2 > 1e-8) {
      const d = Math.sqrt(d2), push = (r - d) / d;
      lx += ex * push; lz += ez * push;
    } else {
      const px = c.hw - Math.abs(lx), pz = c.hd - Math.abs(lz);
      if (px < pz) lx = Math.sign(lx || 1) * (c.hw + r); else lz = Math.sign(lz || 1) * (c.hd + r);
    }
    p.x = c.x + lx * cs + lz * sn;
    p.z = c.z - lx * sn + lz * cs;
  }
}
