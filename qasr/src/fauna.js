// ---------------------------------------------------------------
// La vie de la cité : ânes et chevaux qui broutent ou flânent dans
// les rues, renards des sables qui détalent quand on approche, et
// des vols d'oiseaux qui tournent autour de la tour de guet.
// Rien de tout cela ne compte pour la partie : c'est le monde.
// Modèles : « Ultimate Animated Animals » de Quaternius (CC0).
// ---------------------------------------------------------------
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { loadModel, makeLoader } from './hero.js';
import { cellKind, levelAt, stairDirOf, zoneOf, inTower, TOWER, C, STEP } from './city.js';

const KINDS = {
  donkey: { h: 1.3, walk: 0.8, n: 2, big: true },
  horse: { h: 1.7, walk: 1.0, n: 2, big: true },
  fox: { h: 0.5, walk: 1.3, run: 6, n: 3, shy: true, tint: { Main: '#d9a86a' } },
};

export async function createFauna({ scene, world, rand = Math.random }) {
  const loader = makeLoader();
  const proto = {};
  await Promise.all(Object.keys(KINDS).map(async k => {
    try {
      const g = await loader.parseAsync(await loadModel(k), '');
      const box = new THREE.Box3().setFromObject(g.scene), size = box.getSize(new THREE.Vector3());
      g.scene.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false;
        const tint = KINDS[k].tint?.[o.material.name];
        if (tint) { o.material = o.material.clone(); o.material.color.set(tint); }
        o.material.roughness = Math.max(o.material.roughness ?? 1, 0.85); o.material.metalness = 0;
      });
      flatten(g.scene);
      proto[k] = { g, scale: KINDS[k].h / size.y };
    } catch (e) { /* un modèle manquant : la cité reste un peu plus calme */ }
  }));

  // un seul maillage par animal : les couleurs des matières passent dans les sommets (8 appels de dessin → 1)
  function flatten(root) {
    const parts = []; root.traverse(o => { if (o.isSkinnedMesh) parts.push(o); });
    if (parts.length < 2 || parts.some(m => m.skeleton !== parts[0].skeleton && m.skeleton.bones[0] !== parts[0].skeleton.bones[0]) || parts.some(m => m.parent !== parts[0].parent)) return;
    try {
      const geos = parts.map(m => {
        const g = m.geometry.clone(), n = g.attributes.position.count, c = new Float32Array(n * 3), col = m.material.color;
        for (let i = 0; i < n; i++) { c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b; }
        g.setAttribute('color', new THREE.BufferAttribute(c, 3));
        for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'skinIndex', 'skinWeight', 'color'].includes(a)) g.deleteAttribute(a);
        g.morphAttributes = {};
        return g;
      });
      const merged = mergeGeometries(geos, false); if (!merged) return;
      const m0 = parts[0], one = new THREE.SkinnedMesh(merged, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 }));
      one.position.copy(m0.position); one.quaternion.copy(m0.quaternion); one.scale.copy(m0.scale);
      one.castShadow = true; one.frustumCulled = false;
      m0.parent.add(one); one.bind(m0.skeleton, m0.bindMatrix);
      for (const m of parts) m.parent.remove(m);
    } catch (e) { /* on garde les morceaux séparés */ }
  }

  // un coin de rue libre, entre rmin et rmax du point donné
  function spot(cx, cz, rmin, rmax) {
    for (let t = 0; t < 40; t++) {
      const a = rand() * Math.PI * 2, d = rmin + rand() * (rmax - rmin);
      const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
      const i = Math.round(x / C), j = Math.round(z / C);
      if (zoneOf(i, j) !== 'city') continue;
      const k = cellKind(i, j);
      if (!k.street || k.gate || stairDirOf(i, j) || inTower(x, z)) continue;
      const px = i * C + (rand() - 0.5) * 1.2, pz = j * C + (rand() - 0.5) * 1.2, y = levelAt(i, j) * STEP;
      if (world.blockedAt(px, pz, y)) continue;
      return new THREE.Vector3(px, y, pz);
    }
    return null;
  }

  const animals = [];
  function make(kind) {
    const P = proto[kind]; if (!P) return null;
    const obj = SkeletonUtils.clone(P.g.scene);
    obj.scale.setScalar(P.scale);
    const root = new THREE.Group(); root.add(obj); root.visible = false; scene.add(root);
    const mixer = new THREE.AnimationMixer(obj), A = {};
    for (const c of P.g.animations) { const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); A[c.name] = a; }
    if (A.Idle) A.Idle.setEffectiveWeight(1);
    mixer.update(rand() * 3);
    const an = { kind, K: KINDS[kind], root, mixer, A, w: {}, pos: new THREE.Vector3(), heading: rand() * Math.PI * 2, state: 'idle', t: 0, speed: 0, alive: false };
    animals.push(an);
    return an;
  }
  for (const k of Object.keys(KINDS)) for (let n = 0; n < KINDS[k].n; n++) make(k);

  function place(an, px, pz, rmin, rmax) {
    const p = spot(px, pz, rmin, rmax); if (!p) return false;
    an.pos.copy(p); an.alive = true; an.root.visible = true;
    an.state = rand() < 0.5 ? 'eat' : 'idle'; an.t = 2 + rand() * 6; an.heading = rand() * Math.PI * 2;
    return true;
  }
  const play = (an, name) => {
    const A = an.A, want = A[name] ? name : 'Idle';
    for (const n in A) an.w[n] = n === want ? 1 : 0;
  };
  // avancer d'un pas si la voie est libre (ni mur, ni marche trop haute, ni vide)
  function step(an, dist) {
    const nx = an.pos.x + Math.sin(an.heading) * dist, nz = an.pos.z + Math.cos(an.heading) * dist;
    const ahead = 0.5 + (an.K.big ? 0.6 : 0.2);
    const fx = an.pos.x + Math.sin(an.heading) * ahead, fz = an.pos.z + Math.cos(an.heading) * ahead;
    if (world.blockedAt(fx, fz, an.pos.y) || world.blockedAt(nx, nz, an.pos.y) || inTower(fx, fz)) return false;
    const g = world.groundAt(nx, nz, an.pos.y + 0.5, 0.5);
    if (g < an.pos.y - 0.6) return false;
    an.pos.set(nx, g, nz);
    return true;
  }

  // ---------- oiseaux : des pigeons clairs, corps, queue en éventail et ailes articulées ----------
  // (un seul maillage pour tout le vol ; ils restent loin de la tour pour ne jamais frôler la caméra)
  const NB = 16, TRI = 20;
  const birdGeo = new THREE.BufferGeometry();
  const bp = new Float32Array(NB * TRI * 9);
  birdGeo.setAttribute('position', new THREE.BufferAttribute(bp, 3));
  birdGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(NB * TRI * 9), 3));
  const birdMesh = new THREE.Mesh(birdGeo, new THREE.MeshLambertMaterial({ color: '#d8d0c2', side: THREE.DoubleSide }));
  birdMesh.frustumCulled = false; scene.add(birdMesh);
  const birds = Array.from({ length: NB }, (_, n) => ({
    flock: n < 10 ? 0 : 1, a: rand() * Math.PI * 2, r: (n < 10 ? 16 : 9) + rand() * 8, h: (n < 10 ? 30 : 17) + rand() * 5,
    w: (0.16 + rand() * 0.1) * (rand() < 0.5 ? 1 : -1), ph: rand() * 10, s: 0.9 + rand() * 0.25,
  }));
  const roam = { x: 0, z: 0, vx: 0, vz: 0 };
  const _f = new THREE.Vector3(), _r = new THREE.Vector3(), _u = new THREE.Vector3(0, 1, 0), _c = new THREE.Vector3();
  function updateBirds(dt, t, px, pz) {
    // le second vol suit le joueur de loin
    roam.vx += ((px - roam.x) * 0.02 - roam.vx) * dt; roam.vz += ((pz - roam.z) * 0.02 - roam.vz) * dt;
    roam.x += roam.vx * dt * 8; roam.z += roam.vz * dt * 8;
    let o = 0;
    for (const b of birds) {
      b.a += b.w * dt;
      const cx = b.flock ? roam.x : TOWER.x, cz = b.flock ? roam.z : TOWER.z;
      const y = b.h + Math.sin(t * 0.7 + b.ph) * 1.2, sg = Math.sign(b.w);
      _c.set(cx + Math.cos(b.a) * b.r, y, cz + Math.sin(b.a) * b.r);
      _f.set(-Math.sin(b.a) * sg, 0, Math.cos(b.a) * sg);   // sens du vol
      _r.set(_f.z, 0, -_f.x);                                // vers l'aile droite
      // battements avec des temps de plané ; l'aile se plie au coude
      const glide = Math.sin(t * 0.9 + b.ph) > 0.35, ph = t * 11 + b.ph * 3;
      const e = glide ? 0.05 : Math.sin(ph) * 0.11, tip = glide ? 0.02 : Math.sin(ph - 0.6) * 0.2;
      const S = b.s * 0.55; // envergure ≈ 0,6 m, celle d'un pigeon
      const P = (f, r, u) => [_c.x + (_f.x * f + _r.x * r) * S, _c.y + u * S, _c.z + (_f.z * f + _r.z * r) * S];
      const tri = (A, B, C) => { for (const v of [A, B, C]) { bp[o++] = v[0]; bp[o++] = v[1]; bp[o++] = v[2]; } };
      // corps (double pyramide allongée) et tête
      const nose = P(0.32, 0, 0.02), tail0 = P(-0.22, 0, 0), top = P(0.02, 0, 0.07), bot = P(0.02, 0, -0.07), L = P(0.02, -0.07, 0), R = P(0.02, 0.07, 0);
      tri(nose, top, R); tri(nose, R, bot); tri(nose, bot, L); tri(nose, L, top);
      tri(tail0, R, top); tri(tail0, bot, R); tri(tail0, L, bot); tri(tail0, top, L);
      // queue en éventail
      tri(tail0, P(-0.46, -0.11, 0.0), P(-0.48, 0, 0.0)); tri(tail0, P(-0.48, 0, 0.0), P(-0.46, 0.11, 0.0));
      // ailes : bras (quadrilatère) puis main (triangle effilé)
      for (const k of [1, -1]) {
        const r0f = P(0.1, 0.06 * k, 0.02), r0b = P(-0.08, 0.06 * k, 0.02), ef = P(0.06, 0.42 * k, e), eb = P(-0.14, 0.42 * k, e), tp = P(-0.16, 0.95 * k, e + tip);
        tri(r0f, ef, eb); tri(r0f, eb, r0b); tri(ef, tp, eb); tri(ef, P(0.0, 0.7 * k, e + tip * 0.6), tp); tri(r0b, eb, P(-0.12, 0.2 * k, 0.01)); 
      }
    }
    birdGeo.attributes.position.needsUpdate = true;
    birdGeo.computeVertexNormals();
  }

  let started = false;
  return {
    // les grands animaux comptent comme des obstacles pour le joueur
    obstacles() { return animals.filter(a => a.alive && a.K.big).map(a => ({ x: a.pos.x, z: a.pos.z, r: a.kind === 'horse' ? 0.65 : 0.55 })); },
    reset() { for (const an of animals) { an.alive = false; an.root.visible = false; } started = false; },
    update(dt, t, player) {
      const px = player.x, pz = player.z;
      if (!started) { started = true; for (const an of animals) place(an, px, pz, 10, 45); roam.x = px; roam.z = pz; }
      updateBirds(dt, t, px, pz);
      for (const an of animals) {
        if (!an.alive) { if (rand() < dt * 0.5) place(an, px, pz, 30, 55); continue; }
        const dx = an.pos.x - px, dz = an.pos.z - pz, d = Math.hypot(dx, dz);
        if (d > 75) { an.alive = false; an.root.visible = false; continue; }
        // le renard détale quand on s'approche
        if (an.K.shy && d < 5 && an.state !== 'flee' && Math.abs(an.pos.y - player.y) < 2) { an.state = 'flee'; an.t = 1.6 + rand(); an.heading = Math.atan2(dx, dz) + (rand() - 0.5) * 0.8; }
        an.t -= dt;
        let v = 0;
        if (an.state === 'flee') {
          v = an.K.run;
          if (!step(an, v * dt)) { an.heading += (rand() < 0.5 ? 1 : -1) * (0.8 + rand()); }
          if (an.t <= 0) { an.state = 'idle'; an.t = 2 + rand() * 3; }
        } else if (an.state === 'walk') {
          v = an.K.walk;
          if (!step(an, v * dt) || an.t <= 0) { an.state = rand() < 0.5 ? 'eat' : 'idle'; an.t = 3 + rand() * 7; v = 0; }
        } else if (an.t <= 0) {
          an.state = 'walk'; an.t = 2 + rand() * 4; an.heading += (rand() - 0.5) * 2.4;
        }
        play(an, an.state === 'flee' ? 'Gallop' : an.state === 'walk' ? 'Walk' : an.state === 'eat' ? 'Eating' : 'Idle');
        an.root.visible = d < 55;
        if (d > 50) continue; // trop loin pour qu'on voie bouger les pattes
        const k = 1 - Math.exp(-dt * 6);
        for (const n in an.A) an.A[n].setEffectiveWeight(THREE.MathUtils.lerp(an.A[n].getEffectiveWeight(), an.w[n] || 0, k));
        if (an.A.Walk) an.A.Walk.setEffectiveTimeScale(an.kind === 'fox' ? 1.2 : 0.9);
        an.mixer.update(dt);
        an.root.position.copy(an.pos);
        const df = Math.atan2(Math.sin(an.heading - an.root.rotation.y), Math.cos(an.heading - an.root.rotation.y));
        an.root.rotation.y += df * (1 - Math.exp(-dt * 5));
      }
    },
    animals,
  };
}
