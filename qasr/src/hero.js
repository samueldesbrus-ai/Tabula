import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clamp, lerp, smooth } from './util.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

// ---------------------------------------------------------------
// Voyageur : tenue de rôdeur Quaternius (Modular Character Outfits,
// CC0) recolorée bleu de Prusse, animée avec la Universal Animation
// Library (CC0) : repos, marche, course, sprint, saut, assis, gestes.
// ---------------------------------------------------------------
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;

export async function loadScript(url, flag) {
  if (window[flag]) return;
  await new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = url; s.onload = res; s.onerror = rej;
    document.head.appendChild(s);
  });
}
export function makeLoader() {
  const l = new GLTFLoader();
  l.setMeshoptDecoder(MeshoptDecoder);
  return l;
}
export const decode = b64;
// modèles : fichiers .glb binaires (plus légers) ; repli sur les anciens scripts si le fichier ne se charge pas
async function fetchBin(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }
export async function loadModel(key) {
  try {
    if (window.claude) throw new Error('artefact'); // dans Claude, seuls les scripts sont servis
    return await fetchBin('models/' + key + '.glb');
  } catch (e) {
    if (key === 'anims') { await loadScript('hero-data.js', '__HERO_GLB'); return b64(window.__HERO_ANIMS); }
    if (key === 'Male_Ranger') { await loadScript('hero-data.js', '__HERO_GLB'); return b64(window.__HERO_GLB); }
    if (key === 'donkey' || key === 'horse' || key === 'fox') { await loadScript('animals-data.js', '__ANIMAL_fox'); return b64(window['__ANIMAL_' + key]); }
    await loadScript('outfit-' + key + '.js', '__OUTFIT_' + key); return b64(window['__OUTFIT_' + key]);
  }
}

// ---------- garde-robe : 4 tenues, coloris d'origine + rétro-SF ----------
export const OUTFITS = [
  { id: 'rodeur', label: 'Rôdeur', key: 'Male_Ranger', fam: 'ranger', emb: 'prusse' },
  { id: 'rodeuse', label: 'Rôdeuse', key: 'Female_Ranger', fam: 'ranger', emb: 'azur' },
  { id: 'paysan', label: 'Paysan', key: 'Male_Peasant', fam: 'peasant', emb: 'lin', hair: '#3a2618' },
  { id: 'paysanne', label: 'Paysanne', key: 'Female_Peasant', fam: 'peasant', emb: 'lin', hair: '#22160f' },
];
export const COLORS = {
  ranger: [['prusse', 'Bleu de Prusse', '#2b4c7e'], ['azur', 'Azur', '#4f7fc0'], ['sable', 'Sable', '#c9a447'], ['nuit', 'Nuit', '#34343c'], ['cyan', 'Cyan', '#2fd6e6'], ['magenta', 'Magenta', '#d23fb6'], ['cuivre', 'Cuivre', '#c0682a']],
  peasant: [['lin', 'Lin', '#e6d9bd'], ['indigo', 'Indigo', '#2f506c'], ['olive', 'Olive', '#666a3c'], ['cyan', 'Cyan', '#2fd6e6'], ['magenta', 'Magenta', '#d23fb6'], ['cuivre', 'Cuivre', '#c0682a']],
};
export function normSkin(sk) {
  const o = OUTFITS.find(x => x.id === sk?.o) || OUTFITS[0];
  const c = COLORS[o.fam].find(x => x[0] === sk?.c) ? sk.c : o.emb;
  return { o: o.id, c };
}
const outfitCache = {}, texCache = {};
function outfitScene(key) {
  if (!outfitCache[key]) outfitCache[key] = (async () => {
    const g = await makeLoader().parseAsync(await loadModel(key), '');
    return g.scene;
  })();
  return outfitCache[key];
}
function skinTex(file) {
  if (!texCache[file]) texCache[file] = new Promise(res => {
    new THREE.TextureLoader().load('skins/' + file + '.webp', t => { t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; res(t); }, undefined, () => res(null));
  });
  return texCache[file];
}
export async function skinModel(sk) {
  sk = normSkin(sk);
  const o = OUTFITS.find(x => x.id === sk.o);
  const base = await outfitScene(o.key);
  const m = SkeletonUtils.clone(base);
  const tex = sk.c !== o.emb ? await skinTex(o.fam + '_' + sk.c) : null;
  m.traverse(x => {
    if (!x.isMesh) return;
    x.material = Array.isArray(x.material) ? x.material.map(mm => mm.clone()) : x.material.clone(); // matières propres à chaque personnage
    if (tex && /Ranger|Peasant/.test(x.material.name)) { x.material = x.material.clone(); x.material.map = tex; x.material.needsUpdate = true; }
    if (/Hair/.test(x.material.name)) { x.material = x.material.clone(); if (o.hair) x.material.color.set(o.hair); x.material.roughness = Math.max(x.material.roughness, 0.92); x.material.metalness = 0; }
  });
  return m;
}

// ---------- pistolet à rayons (Quaternius, Sci-Fi Gun Pack, CC0), recoloré façon jouet ----------
let gunProto = null;
export async function loadGun() {
  if (gunProto) return gunProto;
  await loadScript('gun-data.js', '__GUN_OBJ');
  const g = new OBJLoader().parse(window.__GUN_OBJ);
  // centre sur la poignée, canon vers +z local
  const box = new THREE.Box3().setFromObject(g); const c = box.getCenter(new THREE.Vector3());
  g.traverse(o => { if (o.isMesh) { o.geometry.translate(-c.x, -c.y, -c.z); o.geometry.computeVertexNormals(); } });
  gunProto = g;
  return g;
}
export function makeGun(main = '#2fd6e6', glow = '#7dffcf') {
  const g = new THREE.Group();
  if (!gunProto) return g;
  const mats = {
    Main: new THREE.MeshStandardMaterial({ color: main, roughness: 0.35, metalness: 0.15 }),
    Main2: new THREE.MeshStandardMaterial({ color: '#ffc94a', roughness: 0.3, metalness: 0.6 }),
    Detail: new THREE.MeshStandardMaterial({ color: '#2a2440', roughness: 0.5 }),
    Muzzle: new THREE.MeshStandardMaterial({ color: glow, emissive: glow, emissiveIntensity: 1.6, roughness: 0.3 }),
  };
  gunProto.traverse(o => {
    if (!o.isMesh) return;
    const list = Array.isArray(o.material) ? o.material : [o.material];
    const m = new THREE.Mesh(o.geometry, list.length > 1 ? list.map(x => mats[x.name] || mats.Main) : (mats[list[0].name] || mats.Main));
    m.castShadow = true;
    g.add(m);
  });
  g.scale.setScalar(0.1);
  g.userData.muzzle = mats.Muzzle;
  return g;
}
export const GUN_FIT = { pos: [0, 0, 0], rot: [Math.PI / 2, 0, 0] };

// ---------- accessoires (récompenses du bazar) ----------
function makeAccessory(id) {
  const g = new THREE.Group();
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, ...o });
  if (id === 'fez') {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.13, 16), M('#b8282a')); f.position.y = 0.06; g.add(f);
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 4), M('#1a1a1a')); t.position.set(0.05, 0.08, 0); t.rotation.z = 0.6; g.add(t);
    const k = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), M('#1a1a1a')); k.position.set(0.09, 0.03, 0); g.add(k);
    g.userData.up = 0.17;
  } else if (id === 'couronne') {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16, 1, true), M('#ffcf3f', { metalness: 0.8, roughness: 0.25, side: THREE.DoubleSide })); g.add(ring);
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const c = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.07, 4), ring.material); c.position.set(Math.cos(a) * 0.1, 0.055, Math.sin(a) * 0.1); g.add(c); const j = new THREE.Mesh(new THREE.OctahedronGeometry(0.014), M(['#ff3fb4', '#2fd6e6', '#7dff7a'][i % 3], { emissive: ['#ff3fb4', '#2fd6e6', '#7dff7a'][i % 3], emissiveIntensity: 0.8 })); j.position.set(Math.cos(a) * 0.102, 0.0, Math.sin(a) * 0.102); g.add(j); }
    g.userData.up = 0.21;
  } else if (id === 'plume') {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.34, 6), M('#2fd6e6', { emissive: '#1a7a8a', emissiveIntensity: 0.4 })); f.scale.z = 0.25; f.position.set(0.02, 0.17, -0.05); f.rotation.x = -0.5; f.rotation.z = -0.2; g.add(f);
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.014, 6, 20), M('#c8902e')); b.rotation.x = Math.PI / 2; g.add(b);
    g.userData.up = 0.19;
  } else if (id === 'turban') {
    for (let i = 0; i < 3; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.095 - i * 0.012, 0.035, 8, 20), M(i % 2 ? '#2b4c7e' : '#efe5d3')); t.rotation.x = Math.PI / 2; t.position.y = i * 0.035; g.add(t); }
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), M('#efe5d3')); top.position.y = 0.06; g.add(top);
    g.userData.up = 0.12;
  } else if (id === 'lunettes') {
    const m = M('#b87333', { metalness: 0.7, roughness: 0.3 }), lens = M('#2fd6e6', { emissive: '#2fd6e6', emissiveIntensity: 0.6, transparent: true, opacity: 0.8 });
    for (const x of [-0.045, 0.045]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 16), m); r.position.set(x, 0, 0); g.add(r); const l = new THREE.Mesh(new THREE.CircleGeometry(0.028, 12), lens); l.position.set(x, 0, 0.002); g.add(l); }
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.008, 4, 24, Math.PI), M('#3a2618')); band.rotation.y = Math.PI; band.position.z = -0.0; band.rotation.x = Math.PI / 2; g.add(band);
    g.userData.up = 0.1; g.userData.fwd = 0.09;
  } else return null;
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}

const _U = new THREE.Vector3(), _R = new THREE.Vector3(), _F = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3();
const _q = new THREE.Quaternion(), _pq = new THREE.Quaternion(), _pi = new THREE.Quaternion(), _id = new THREE.Quaternion();
// tourne un os pour que sa direction (de lui vers son enfant) devienne dir, en monde ; w dose le mélange
function aimBone(bone, child, dir, w) {
  if (!bone || !child) return;
  bone.getWorldPosition(_a); child.getWorldPosition(_b);
  _b.sub(_a); if (_b.lengthSq() < 1e-8) return; _b.normalize();
  _q.setFromUnitVectors(_b, dir); if (w < 1) _q.slerp(_id, 1 - w);
  bone.parent.getWorldQuaternion(_pq); _pi.copy(_pq).invert();
  bone.quaternion.premultiply(_pq).premultiply(_q).premultiply(_pi);
  bone.updateMatrixWorld(true);
}

export class Hero {
  static async load(url, sk) {
    const anims = await makeLoader().parseAsync(await loadModel('anims'), '');
    Hero.clips = anims.animations;
    return new Hero(await skinModel(sk), Hero.clips);
  }
  static async make(sk) { return new Hero(await skinModel(sk), Hero.clips); }

  constructor(model, clips) {
    this.root = new THREE.Group();
    this.clips = clips;
    this.sitting = false;
    this.air = false;
    this.onStep = null;
    // seau porté à la main droite
    const wood = new THREE.MeshStandardMaterial({ color: '#6e4a2c', roughness: 0.85 });
    const bucket = new THREE.Group();
    const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.24, 14), wood); bk.position.y = -0.28;
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.14, 14), new THREE.MeshStandardMaterial({ color: '#2d6a7a', roughness: 0.15 }));
    water.rotation.x = -Math.PI / 2; water.position.y = -0.17;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.01, 4, 16, Math.PI), new THREE.MeshStandardMaterial({ color: '#2a2220' }));
    handle.position.y = -0.16;
    bucket.add(bk, water, handle);
    bucket.traverse(o => { if (o.isMesh) o.castShadow = true; });
    bucket.visible = false;
    this.bucket = bucket;
    this.bucketHolder = new THREE.Group();
    this.root.add(this.bucketHolder);
    this.bucketHolder.add(bucket);

    this.w = { idle: 1, walk: 0, jog: 0, sprint: 0, sit: 0, air: 0, climb: 0 };
    this.climb = 0; // escalade : 0 non, 1 accroché, 2 en mouvement
    this.setModel(model);
    this.stepPhase = 0;
  }

  setModel(model) {
    if (this.model) { this.mixer.stopAllAction(); this.root.remove(this.model); }
    const clips = this.clips;
    this.model = model;
    this.root.add(model);
    model.traverse(o => {
      if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; }
      if (o.isMesh && /Pauldron/i.test(o.name)) o.visible = false;
    });
    let body = null;
    model.traverse(o => { if (o.isSkinnedMesh && !body) body = o; });
    this.B = {};
    body.skeleton.bones.forEach(b => (this.B[b.name] = b));

    this.mixer = new THREE.AnimationMixer(model);
    const A = {};
    const clip = n => clips.find(c => c.name === n);
    for (const n of ['Idle_Loop', 'Pistol_Idle_Loop', 'Walk_Loop', 'Jog_Fwd_Loop', 'Sprint_Loop', 'Sitting_Idle_Loop', 'Jump_Loop']) {
      const c = clip(n); if (!c) continue;
      const a = this.mixer.clipAction(c); a.play(); a.setEffectiveWeight(n === 'Idle_Loop' ? 1 : 0); A[n] = a;
    }
    for (const n of ['Interact', 'Fixing_Kneeling', 'Jump_Start', 'Jump_Land', 'Sitting_Enter', 'Pistol_Shoot', 'Pistol_Reload', 'Roll']) {
      let c = clip(n); if (!c) continue;
      // tir et recharge : seulement le haut du corps, les jambes continuent de courir
      if (/^Pistol/.test(n)) { c = c.clone(); c.tracks = c.tracks.filter(t => !/^(root|pelvis|thigh|calf|foot|ball)/.test(t.name)); c.userData = { upper: true }; }
      const a = this.mixer.clipAction(c); a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; A[n] = a;
    }
    this.A = A;
    this.one = null;
    if (this.gunColor) this.setGun(this.gunColor, this.gunGlow);
    if (this.accId) this.setAccessory(this.accId);
  }
  roll() { this.play('Roll', 0.55, 0.04); }
  // héros estompé quand la caméra le frôle : une passe de profondeur d'abord, pour que seule
  // la surface la plus proche soit dessinée (sinon on voit le crâne à travers les cheveux)
  setFade(f) {
    const on = f < 0.99;
    if (on && this.fadeModel !== this.model) {
      this.fadeModel = this.model; this.depthProxies?.forEach(d => d.parent?.remove(d));
      this.depthProxies = [];
      const dm = new THREE.MeshBasicMaterial({ colorWrite: false });
      this.model.traverse(o => {
        if (!o.isSkinnedMesh || !o.visible) return;
        const d = new THREE.SkinnedMesh(o.geometry, dm); d.bind(o.skeleton, o.bindMatrix);
        d.frustumCulled = false; d.renderOrder = -1; d.castShadow = false; d.userData.proxy = true;
        o.parent.add(d); d.position.copy(o.position); d.quaternion.copy(o.quaternion); d.scale.copy(o.scale);
        this.depthProxies.push(d);
      });
    }
    this.depthProxies?.forEach(d => (d.visible = on));
    this.model.traverse(o => {
      if (!o.isMesh || o.userData.proxy) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) { m.transparent = on; m.opacity = on ? 0.25 + 0.75 * f : 1; m.depthWrite = !on; }
    });
  }
  setAccessory(id) {
    this.accId = id;
    if (this.acc) this.acc.parent?.remove(this.acc);
    this.acc = null;
    const head = this.B.Head || this.B.head; if (!id || !head) return;
    const a = makeAccessory(id); if (!a) return;
    // posé droit sur le sommet du crâne, quelle que soit l'orientation de l'os
    this.model.updateMatrixWorld(true);
    const hq = new THREE.Quaternion(), hs = new THREE.Vector3(), hp = new THREE.Vector3();
    head.matrixWorld.decompose(hp, hq, hs);
    const rq = new THREE.Quaternion(); this.model.getWorldQuaternion(rq);
    const inv = hq.clone().invert();
    a.quaternion.copy(inv.clone().multiply(rq));
    a.position.copy(new THREE.Vector3(0, a.userData.up ?? 0.2, a.userData.fwd ?? 0).applyQuaternion(rq).applyQuaternion(inv).divideScalar(hs.x || 1));
    a.scale.divideScalar(hs.x || 1);
    head.add(a); this.acc = a;
  }
  setGun(main, glow) {
    this.gunColor = main; this.gunGlow = glow;
    if (this.gun) this.gun.parent?.remove(this.gun);
    if (!gunProto || !this.B.hand_r) return;
    this.gun = makeGun(main, glow);
    this.gun.position.fromArray(GUN_FIT.pos); this.gun.rotation.fromArray(GUN_FIT.rot);
    // l'os de la main est à l'échelle du squelette : on compense pour garder la taille voulue
    const sc = new THREE.Vector3(); this.B.hand_r.getWorldScale(sc);
    this.gun.scale.multiplyScalar(1 / (sc.x || 1));
    this.B.hand_r.add(this.gun);
  }
  async setSkin(sk) { this.setModel(await skinModel(sk)); }

  setCarry(v) { this.bucket.visible = v; }

  play(name, d, fade = 0.15) {
    const a = this.A[name];
    if (!a) return;
    if (this.one) this.one.a.stop();
    a.reset();
    if (d) a.setEffectiveTimeScale(a.getClip().duration / d); else a.setEffectiveTimeScale(1);
    a.setEffectiveWeight(0);
    a.play();
    this.one = { a, t: d || a.getClip().duration, d: d || a.getClip().duration, fade, upper: !!a.getClip().userData?.upper };
  }
  gesture(d = 1.2, kind = 'reach') { this.play(kind === 'fix' ? 'Fixing_Kneeling' : 'Interact', Math.max(0.6, d)); }
  // l'arme se lève quand on tire, puis se baisse : au repos, les bras retombent
  ready(t = 2.5) { this.aimT = Math.max(this.aimT || 0, t); }
  shoot() {
    this.ready();
    if (this.A.Pistol_Shoot) this.play('Pistol_Shoot', 0.42, 0.04); else this.gesture(0.4);
    const mz = this.gun?.userData.muzzle; if (mz) { mz.emissiveIntensity = 9; this.muzzleT = 0.08; }
  }
  // éclair blanc quand le personnage est touché
  flash(d = 0.1) { this.flashT = d; this._flash(true); }
  _flash(on) {
    this.model.traverse(o => {
      if (!o.isMesh || o.parent === this.gun) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (!m.emissive) continue;
        if (on) { if (m.userData.e0 === undefined) { m.userData.e0 = m.emissive.getHex(); m.userData.ei0 = m.emissiveIntensity; } m.emissive.set('#ffffff'); m.emissiveIntensity = 0.85; }
        else if (m.userData.e0 !== undefined) { m.emissive.setHex(m.userData.e0); m.emissiveIntensity = m.userData.ei0; }
      }
    });
  }
  reload() { this.ready(); if (this.A.Pistol_Reload) this.play('Pistol_Reload', 1.3, 0.1); }
  jump() { this.play('Jump_Start', 0.35, 0.05); }
  flip(d = 0.75) { this.flipT = this.flipD = d; }
  land(hard) { if (hard) this.play('Jump_Land', 0.45, 0.05); }

  // pose d'escalade : chaque membre est orienté dans l'espace (haut, vers le mur, côté),
  // bras opposé et jambe opposée montent ensemble, comme on grimpe pour de vrai
  climbPose(w) {
    const B = this.B; if (!B.upperarm_l || !B.thigh_l) return;
    const U = _U.set(0, 1, 0);
    B.upperarm_r.getWorldPosition(_R); B.upperarm_l.getWorldPosition(_a);
    _R.sub(_a); _R.y = 0; _R.normalize();
    _F.crossVectors(U, _R).normalize();
    const s = Math.sin((this.climbPhase || 0) * Math.PI * 2), kl = 0.5 + 0.5 * s, kr = 1 - kl;
    const v = (u, f, r, side) => _d.set(0, 0, 0).addScaledVector(U, u).addScaledVector(_F, f).addScaledVector(_R, r * side).normalize();
    for (const [sd, side, k, lift] of [['l', -1, kl, kr], ['r', 1, kr, kl]]) {
      aimBone(B['upperarm_' + sd], B['lowerarm_' + sd], v(0.35 + 0.65 * k, 0.5 - 0.15 * k, 0.5 - 0.3 * k, side), w);
      aimBone(B['lowerarm_' + sd], B['hand_' + sd], v(0.65 + 0.35 * k, 0.55, 0.05, side), w);
      aimBone(B['thigh_' + sd], B['calf_' + sd], v(-(0.95 - 0.5 * lift), 0.15 + 0.6 * lift, 0.12, side), w);
      aimBone(B['calf_' + sd], B['foot_' + sd], v(-1, 0.05 + 0.1 * lift, 0, side), w);
    }
    if (B.Head && B.neck_01) aimBone(B.neck_01, B.Head, v(1, 0.15, 0, 1), w * 0.6);
  }

  update(dt, speed, time) {
    const A = this.A, W = this.w;
    if (this.flashT > 0) { this.flashT -= dt; if (this.flashT <= 0) this._flash(false); }
    if (this.muzzleT > 0) { this.muzzleT -= dt; if (this.muzzleT <= 0 && this.gun?.userData.muzzle) this.gun.userData.muzzle.emissiveIntensity = 1.6; }
    const k = 1 - Math.exp(-dt * 10);
    const sprint = smooth(4.8, 6.2, speed), jog = smooth(2.4, 3.8, speed) * (1 - sprint), walk = smooth(0.15, 1.0, speed) * (1 - jog - sprint);
    const tgt = {
      sit: this.sitting ? 1 : 0,
      climb: this.climb ? 1 : 0,
      air: this.air && !this.sitting && !this.climb ? 1 : 0,
    };
    const free = (1 - tgt.sit) * (1 - tgt.air) * (1 - tgt.climb);
    tgt.walk = walk * free; tgt.jog = jog * free; tgt.sprint = sprint * free;
    tgt.idle = Math.max(0, 1 - walk - jog - sprint) * free;
    for (const n in tgt) W[n] = lerp(W[n], tgt[n], n === 'air' ? 1 - Math.exp(-dt * 16) : k);
    let one = 0;
    if (this.one) {
      this.one.t -= dt;
      const el = this.one.d - this.one.t;
      one = clamp(Math.min(el / this.one.fade, this.one.t / 0.2), 0, 1);
      if (this.one.t <= 0 || (speed > 0.6 && !this.one.upper && this.one.a !== A.Jump_Start && this.one.a !== A.Jump_Land)) { this.one.a.stop(); this.one = null; one = 0; }
      else this.one.a.setEffectiveWeight(this.one.upper ? one * 3 : one);
    }
    const rest = this.one?.upper ? 1 : 1 - one;
    this.aimT = Math.max(0, (this.aimT || 0) - dt);
    this.armK = lerp(this.armK ?? 0, this.gun && A.Pistol_Idle_Loop && this.aimT > 0 && !this.climb ? 1 : 0, 1 - Math.exp(-dt * 6));
    const armK = this.armK;
    // en escalade, la pose de repos sert de base : bras et jambes sont placés ensuite, à la main
    A.Idle_Loop?.setEffectiveWeight((W.idle + W.climb) * rest * (1 - armK));
    A.Pistol_Idle_Loop?.setEffectiveWeight((W.idle + W.climb) * rest * armK);
    A.Walk_Loop?.setEffectiveWeight(W.walk * rest);
    A.Jog_Fwd_Loop?.setEffectiveWeight(W.jog * rest);
    A.Sprint_Loop?.setEffectiveWeight(W.sprint * rest);
    A.Sitting_Idle_Loop?.setEffectiveWeight(W.sit * rest);
    A.Jump_Loop?.setEffectiveWeight(W.air * rest);
    const ws = clamp(speed / 1.45, 0.6, 1.9), js = clamp(speed / 3.6, 0.7, 1.4), ss = clamp(speed / 6.2, 0.8, 1.3);
    A.Walk_Loop?.setEffectiveTimeScale(ws);
    A.Jog_Fwd_Loop?.setEffectiveTimeScale(js);
    A.Sprint_Loop?.setEffectiveTimeScale(ss);
    const prev = this.stepPhase;
    this.stepPhase += dt * (W.walk * ws * 1.75 + W.jog * js * 2.7 + W.sprint * ss * 3.2);
    if (Math.floor(prev) !== Math.floor(this.stepPhase) && speed > 0.3 && !this.air && this.onStep) this.onStep(speed);
    this.mixer.update(dt);
    this.root.updateMatrixWorld(true);
    if (this.climb === 2) this.climbPhase = (this.climbPhase || 0) + dt * 1.5;
    if (W.climb > 0.01) this.climbPose(W.climb);
    // salto avant : un tour complet autour des hanches
    if (this.flipT > 0) {
      this.flipT = Math.max(0, this.flipT - dt);
      const k = 1 - this.flipT / this.flipD, e = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k), th = e * Math.PI * 2, c = 0.95;
      this.model.rotation.x = th; this.model.position.set(0, c - c * Math.cos(th), -c * Math.sin(th));
    } else if (this.model.rotation.x) { this.model.rotation.x = 0; this.model.position.set(0, 0, 0); }
    const hand = this.B.hand_r.getWorldPosition(new THREE.Vector3());
    this.root.worldToLocal(hand);
    this.bucketHolder.position.copy(hand);
  }
}
