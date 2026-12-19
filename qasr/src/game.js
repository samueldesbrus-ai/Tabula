import * as THREE from 'three';
import { clamp, lerp, smooth, rng } from './util.js';
import { cellKind, levelAt, stairDirOf, terrainH, zoneOf, inTower, C, STEP, RC } from './city.js';
import { Hero, OUTFITS, COLORS, normSkin } from './hero.js';
import { Rope } from './rope.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createBuilder, aimSpec, worldBoxes, PIECES, ORDER, BW, RES, costText, canPay } from './build.js';

// ---------------------------------------------------------------
// Duel au drapeau : chacun cache son drapeau, cherche celui de
// l'autre, le vole et le rapporte au sien. Le pistolet à rayons
// étourdit trois secondes et fait lâcher le drapeau.
// ---------------------------------------------------------------
const ROUND = 480; // une manche : 8 minutes, puis mort subite
const STUN = 3.0, SHOT_CD = 0.32, SHOT_V = 30, SHOT_G = 7, AMMO = 3, RELOAD = 1.5;
// niveaux du rival : dispersion du tir, cadence, temps de réaction, vue, ouïe, avance laissée, vitesse
const LEVELS = [
  { spread: 2.4, cd: [2.2, 1.2], react: 1.1, see: 18, hear: 9, wait: 30, speed: 0.85 },
  { spread: 1.4, cd: [1.5, 0.8], react: 0.55, see: 24, hear: 15, wait: 18, speed: 1 },
  { spread: 0.7, cd: [1.0, 0.5], react: 0.25, see: 30, hear: 22, wait: 10, speed: 1.12 },
];
const cellOf = v => Math.floor((v + C / 2) / C);
const r2 = v => Math.round(v * 100) / 100, r3 = v => Math.round(v * 1000) / 1000;

function makeFlag(color, glow) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: '#b87333', metalness: 0.8, roughness: 0.35 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.6, 8), metal);
  pole.position.y = 1.3;
  const geo = new THREE.PlaneGeometry(1.1, 0.7, 10, 4);
  geo.translate(0.55, 0, 0);
  const cloth = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.25, roughness: 0.9, side: THREE.DoubleSide }));
  cloth.position.y = 2.15;
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), new THREE.MeshStandardMaterial({ color: glow, emissive: glow, emissiveIntensity: 2.2 }));
  crystal.position.y = 2.72;
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.12, 10), metal);
  base.position.y = 0.06;
  // colonne de lumière (signal)
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 60, 12, 1, true), new THREE.MeshBasicMaterial({ color: glow, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
  beam.position.y = 30;
  g.add(pole, cloth, crystal, base, beam);
  g.traverse(o => { if (o.isMesh && o !== beam) o.castShadow = true; });
  const p0 = geo.attributes.position.array.slice();
  return {
    g, beam, cloth,
    wave(t, k = 1) {
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p0[i * 3];
        p.setZ(i, Math.sin(t * 6 - x * 5) * 0.08 * x * k);
      }
      p.needsUpdate = true;
      crystal.rotation.y = t * 2;
    },
  };
}

export function createGame(E) {
  const { scene, world, player, camera, toast, sfx, pos } = E;
  const ui = E.ui;
  const S = {
    phase: 'plant', t: 0,
    flags: {
      me: { owner: 'me', base: null, at: null, carrier: null, obj: makeFlag('#3f78c4', '#66e6ff'), pulse: 0, v: 0, w: '' },
      bot: { owner: 'bot', base: null, at: null, carrier: null, obj: makeFlag('#c23a26', '#ffb347'), pulse: 0, v: 0, w: '' },
    },
    shots: [],
    meStun: 0, botStun: 0, lives: 3, ko: 0, inv: 0, meCd: 0, ammo: AMMO, reload: 0, started: false,
    res: { brique: 0, bois: 0 }, build: { on: false, sel: 'mur' }, pieceN: 0,
    time: ROUND, sudden: false, pts: 0, sonarCd: 0, shield: 0, speedMul: 1, sonarMax: 30, decoyUsed: false, hidden: false, alertT: 0,
  };
  let LV = LEVELS[1];
  let NET = null; // duel en ligne : { r, role, code, g, ... }
  const bump = f => { if (NET) { f.v++; f.w = NET.role; NET.dirty = true; } };
  for (const f of Object.values(S.flags)) { f.obj.g.visible = false; scene.add(f.obj.g); }

  // ---------- projectiles ----------
  const stoneGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.75, 6).rotateX(Math.PI / 2);
  const stoneMat = { me: new THREE.MeshBasicMaterial({ color: '#00ffc8', toneMapped: false }), bot: new THREE.MeshBasicMaterial({ color: '#ff1f9a', toneMapped: false }) };
  const puffs = [];
  const trailGeo = new THREE.CylinderGeometry(0.07, 0.001, 1, 6, 1, true).translate(0, -0.5, 0).rotateX(Math.PI / 2);
  const trailMat = { me: new THREE.MeshBasicMaterial({ color: '#00ffc8', transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }), bot: new THREE.MeshBasicMaterial({ color: '#ff1f9a', transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }) };
  function fire(owner, from, dir) {
    const m = new THREE.Mesh(stoneGeo, stoneMat[owner]);
    m.position.copy(from);
    const tr = new THREE.Mesh(trailGeo, trailMat[owner]);
    tr.scale.set(1, 1, 2.2);
    m.add(tr);
    scene.add(m);
    S.shots.push({ owner, m, tr, v: dir.clone().multiplyScalar(SHOT_V), life: 2.2, from: from.clone() });
    if (owner === 'me') sfx('zap');
    else heard(from, 1.1, true);
  }
  // un bruit du rival : son orienté + indicateur à l'écran
  function heard(p, vol, shot) {
    const d = p.distanceTo(pos);
    if (d > 32) return;
    const ang = Math.atan2(p.x - pos.x, p.z - pos.z);
    const rel = ang - (E.camYaw() + Math.PI);
    const pan = -Math.sin(rel);
    sfx(shot ? 'zap' : 'stepfar', vol * (1 - d / 34), pan);
    ui.indicator(ang, shot ? 1 : 0.55);
  }
  function puff(p, color) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.position.copy(p); scene.add(m); puffs.push({ m, t: 0 });
  }
  const capsuleHit = (p, feet) => {
    const y = clamp(p.y, feet.y + 0.25, feet.y + 1.65);
    return Math.hypot(p.x - feet.x, p.y - y, p.z - feet.z) < 0.42;
  };

  // ---------- vue dégagée ----------
  function lineOfSight(a, b) {
    const d = a.distanceTo(b), n = Math.ceil(d / 0.45);
    const p = new THREE.Vector3();
    for (let i = 1; i < n; i++) { p.lerpVectors(a, b, i / n); if (world.solidAt(p.x, p.y, p.z)) return false; }
    return true;
  }

  // ---------- recherche de chemin (A*) sur la grille des cellules ----------
  function node(i, j) {
    const k = cellKind(i, j);
    if (k.out) { const x = i * C, z = j * C, h = terrainH(x, z); return world.blockedAt(x, z, h) ? null : { h, out: true }; }
    if (k.street) { if (inTower(i * C, j * C)) return null; return { h: levelAt(i, j) * STEP, L: levelAt(i, j), st: stairDirOf(i, j) }; }
    return null;
  }
  const nodeCache = new Map();
  const nodeAt = (i, j) => { const key = i + ',' + j; if (!nodeCache.has(key)) { if (nodeCache.size > 60000) nodeCache.clear(); nodeCache.set(key, node(i, j)); } return nodeCache.get(key); };
  function canStep(a, b, di, dj) {
    if (a.out || b.out) return Math.abs(a.h - b.h) < 0.6;
    if (a.L === b.L) return true;
    if (b.L === a.L + 1 && a.st && a.st[0] === di && a.st[1] === dj) return true;
    if (a.L === b.L + 1 && b.st && b.st[0] === -di && b.st[1] === -dj) return true;
    return false;
  }
  function findPath(x0, z0, x1, z1, maxN = 7000) {
    const si = cellOf(x0), sj = cellOf(z0), ti = cellOf(x1), tj = cellOf(z1);
    if (!nodeAt(si, sj) || !nodeAt(ti, tj)) return null;
    const key = (i, j) => i * 100003 + j;
    const open = [[Math.abs(ti - si) + Math.abs(tj - sj), 0, si, sj]];
    const came = new Map([[key(si, sj), null]]), g = new Map([[key(si, sj), 0]]);
    let n = 0;
    while (open.length && n++ < maxN) {
      let bi = 0; for (let q = 1; q < open.length; q++) if (open[q][0] < open[bi][0]) bi = q;
      const [, gc, i, j] = open.splice(bi, 1)[0];
      if (i === ti && j === tj) {
        const path = []; let k = key(i, j), c = [i, j];
        while (c) { path.push(c); c = came.get(key(c[0], c[1])); }
        return path.reverse().map(([a, b]) => new THREE.Vector3(a * C, nodeAt(a, b).h, b * C));
      }
      const A = nodeAt(i, j);
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ni = i + di, nj = j + dj, B = nodeAt(ni, nj);
        if (!B || !canStep(A, B, di, dj)) continue;
        const k = key(ni, nj), ng = gc + 1;
        if (ng < (g.get(k) ?? 1e9)) { g.set(k, ng); came.set(k, [i, j]); open.push([ng + Math.abs(ti - ni) + Math.abs(tj - nj), ng, ni, nj]); }
      }
    }
    return null;
  }
  function randomStreet(r, cx, cz, rmin, rmax) {
    for (let t = 0; t < 200; t++) {
      const a = r() * Math.PI * 2, d = rmin + r() * (rmax - rmin);
      const i = cellOf(cx + Math.cos(a) * d), j = cellOf(cz + Math.sin(a) * d);
      if (zoneOf(i, j) !== 'city') continue;
      const n = nodeAt(i, j);
      if (n && !n.out) return new THREE.Vector3(i * C, n.h, j * C);
    }
    return null;
  }

  // ---------- empreintes dans le sable ----------
  const FP = 320;
  const fpGeo = new THREE.CircleGeometry(0.1, 8).rotateX(-Math.PI / 2).scale(0.85, 1, 1.6);
  const fpMesh = new THREE.InstancedMesh(fpGeo, new THREE.MeshBasicMaterial({ color: '#5a3c22', transparent: true, opacity: 0.32, depthWrite: false }), FP);
  fpMesh.frustumCulled = false;
  const hidden = new THREE.Matrix4().makeTranslation(0, -999, 0);
  for (let i = 0; i < FP; i++) fpMesh.setMatrixAt(i, hidden);
  scene.add(fpMesh);
  let fpI = 0;
  const fq = new THREE.Quaternion(), fs = new THREE.Vector3(1, 1, 1), fm = new THREE.Matrix4(), fv = new THREE.Vector3();
  function footprint(p, heading, side) {
    const px = p.x + Math.cos(heading) * 0.12 * side, pz = p.z - Math.sin(heading) * 0.12 * side;
    const y = world.groundAt(px, pz, p.y + 0.3, 0.3);
    if (Math.abs(y - p.y) > 0.3) return;
    fq.setFromAxisAngle(new THREE.Vector3(0, 1, 0), heading);
    fm.compose(fv.set(px, y + 0.025, pz), fq, fs);
    fpMesh.setMatrixAt(fpI, fm); fpMesh.instanceMatrix.needsUpdate = true;
    fpI = (fpI + 1) % FP;
  }
  let meSide = 1, botSide = 1;
  function playerStep(speed) {
    meSide = -meSide;
    footprint(pos, player.root.rotation.y, meSide);
    if (speed > 2.4) noise(pos, speed > 4.5 ? LV.hear * 1.4 : LV.hear);
  }

  // ---------- le bot ----------
  const R = rng((Math.random() * 1e9) | 0);
  const bot = new Hero(SkeletonUtils.clone(player.model), Hero.clips);
  scene.add(bot.root);
  let botSkin = null;
  function setBotSkin(sk) {
    sk = normSkin(sk); const k = sk.o + '/' + sk.c;
    if (k === botSkin) return; botSkin = k;
    bot.setSkin(sk).catch(() => {});
  }
  // en solo : le rival porte une tenue tirée au sort, différente de la tienne
  function soloRivalSkin() {
    const mine = normSkin(E.skin?.());
    const pool = [];
    for (const o of OUTFITS) for (const c of COLORS[o.fam]) if (o.id !== mine.o) pool.push({ o: o.id, c: c[0] });
    setBotSkin(pool[(Math.random() * pool.length) | 0]);
  }
  const B = {
    pos: randomStreet(R, 0, 0, 30, 40) || new THREE.Vector3(30, 0, 0),
    heading: 0, speed: 0, vy: 0, grounded: true,
    state: 'plant', path: null, pi: 0, goal: null, repath: 0, see: 0, lastSeen: null, cd: 1.5, think: 0,
    visited: new Map(), idle: 0,
  };
  const hidePlan = randomStreet(R, B.pos.x, B.pos.z, 8, 26) || B.pos.clone();
  bot.onStep = sp => {
    botSide = -botSide;
    footprint(B.pos, B.heading, botSide);
    if (sp > 2.4 && B.see <= 0 && S.phase === 'hunt') heard(B.pos, sp > 4 ? 1 : 0.7, false);
  };
  function goTo(v) { B.goal = v; B.path = findPath(B.pos.x, B.pos.z, v.x, v.z); B.pi = 1; B.repath = 4; }
  goTo(hidePlan);

  function actorMove(a, vx, vz, dt) {
    a.pos.x += vx * dt; a.pos.z += vz * dt;
    for (let it = 0; it < 2; it++) for (const s of world.solidsNear(a.pos.x, a.pos.z, 1)) {
      if (s.y1 <= a.pos.y + (s.stair ? 0.8 : 0.42) || s.y0 >= a.pos.y + 1.75) continue;
      const qx = clamp(a.pos.x, s.x0, s.x1), qz = clamp(a.pos.z, s.z0, s.z1);
      const dx = a.pos.x - qx, dz = a.pos.z - qz, d2 = dx * dx + dz * dz;
      if (d2 < 0.09 && d2 > 1e-8) { const d = Math.sqrt(d2), k = (0.3 - d) / d; a.pos.x += dx * k; a.pos.z += dz * k; }
    }
    const gr = world.groundAt(a.pos.x, a.pos.z, a.pos.y, 0.5);
    a.vy -= 19 * dt; a.pos.y += a.vy * dt;
    if (a.pos.y <= gr) { a.pos.y = gr; a.vy = 0; a.grounded = true; }
    else if (a.pos.y - gr < 0.5 && a.vy <= 0) { a.pos.y = gr; a.vy = 0; }
    else a.grounded = false;
    if (a.pos.y < -20) a.pos.set(0, 0, 0);
  }

  // ---------- drapeaux ----------
  const flagPos = f => (f.carrier === 'me' ? pos : f.carrier === 'bot' ? B.pos : f.at);
  function plant(who, where) {
    const f = S.flags[who];
    f.base = where.clone(); f.at = where.clone(); f.carrier = null;
    f.obj.g.visible = true; bump(f);
    f.pulse = 4;
    if (who === 'me') { sfx('chime'); toast('Drapeau caché. Trouve le drapeau rouge et rapporte-le ici.'); }
  }
  function drop(who) {
    for (const f of Object.values(S.flags)) if (f.carrier === who) {
      const p = (who === 'me' ? pos : B.pos).clone();
      f.carrier = null; f.at = p; bump(f);
      if (who === 'me') toast('Tu as lâché le drapeau !');
    }
  }
  // trois vies : chaque tir en coûte une ; à zéro, on lâche le drapeau et on repart de chez soi
  const LIVES = 3;
  function stun(who, from) {
    if (who === 'me' && S.shield > 0) { S.shield--; sfx('chip'); toast('Ton bouclier a encaissé le tir !'); ui.shield?.(S.shield); return; }
    if (who === 'me' && (E.dodging?.() || S.inv > 0)) return;
    if (who === 'bot' && B.inv > 0) return;
    if (who === 'me') {
      S.lives--; S.lifeT = 0; sfx('wood'); player.flash(0.12);
      E.feel?.('hurt', from ? Math.atan2(from.x - pos.x, from.z - pos.z) : null);
      setTimeout(() => E.tip?.('roll', 'La roulade ⟳ te rend intouchable un court instant : roule quand le rival tire.'), 3800);
      if (S.lives > 0) { S.meStun = 0.5; player.gesture(0.5, 'reach'); toast(S.lives === 1 ? 'Touché ! Plus qu’une vie.' : `Touché ! Encore ${S.lives} vies.`); }
      else {
        S.ko++; drop('me'); S.lives = LIVES; S.inv = 2.5; S.meStun = 1.2;
        const home = S.flags.me.base ? S.flags.me.base.clone().add(new THREE.Vector3(1.2, 0, 0)) : (NET ? spawnSpot() : new THREE.Vector3(0, 0, 5.5));
        E.teleport?.(home); sfx('crumble'); toast('Éliminé ! Retour à ton drapeau.');
      }
      ui.lives?.(S.lives);
      if (NET) NET.dirty = true;
    } else {
      B.lives = (B.lives ?? LIVES) - 1; B.lifeT = 0;
      if (B.lives > 0) { B.stun = 0.5; bot.gesture(0.5, 'reach'); }
      else {
        drop('bot'); B.lives = LIVES; B.inv = 2.5; B.stun = 1.2; addPts(20); toast('Rival éliminé ! Il repart de chez lui.');
        const home = S.flags.bot.base ? S.flags.bot.base.clone().add(new THREE.Vector3(1.2, 0, 0)) : randomStreet(R, 0, 0, 30, 40);
        if (home) { B.pos.copy(home); B.path = null; }
        if (B.state === 'carry' || B.state === 'grab') B.state = 'hunt';
      }
    }
  }
  function trapStun() { S.meStun = 2.2; player.gesture(2.2, 'fix'); sfx('wood'); }

  function end(win) {
    if (S.phase === 'end') return;
    if (NET && win) { NET.win = NET.role; NET.dirty = true; }
    S.phase = 'end';
    if (S.guide) { S.guide.step = 5; E.guideDone?.(); ui.end(win, 0, true); sfx('chime'); E.tension?.(false); return; }
    if (win) addPts(60, false);
    else addPts(10, false);
    E.onEnd?.(win, S.pts);
    ui.end(win, S.pts);
    sfx('chime');
    E.tension?.(false);
  }
  const BONUS_NAMES = { bouclier: 'bouclier', sandales: 'sandales du vent', sonar: 'sonar rapide', sac: 'sac de matériaux', grappin: 'grappin' };
  function setBonuses(b, quiet) {
    S.shield = b.bouclier ? 1 : 0; S.speedMul = b.sandales ? 1.12 : 1; S.sonarMax = b.sonar ? 15 : 30;
    // grappin : en solo, si on l'a gagné au bazar ; en duel, s'il est le bonus choisi pour la manche
    S.hook = NET ? !!b.grappin : !S.guide && !!E.ownsHook?.();
    ui.hook?.(S.hook);
    if (b.sac) { S.res.brique += 6; S.res.bois += 6; }
    const used = Object.keys(b).filter(k => b[k]).map(k => BONUS_NAMES[k]);
    if (used.length && !quiet) setTimeout(() => toast('Bonus de la partie : ' + used.join(', ')), 1500);
    ui.shield?.(S.shield);
  }
  function applyBonuses() {
    if (!NET) return setBonuses(E.takeBonuses?.() || {});
    // duel : chacun choisit un bonus gratuit, les achats du bazar restent pour le solo
    setBonuses({}, true); NET.bonus = null; NET.dirty = true;
    const g = NET.g; NET.bonusG = g;
    E.pickBonus?.(id => {
      if (!NET || NET.g !== g || NET.bonus) return;
      NET.bonus = BONUS_NAMES[id] ? id : 'sac'; NET.dirty = true;
      setBonuses({ [NET.bonus]: 1 }, true);
      toast('Bonus de la manche : ' + BONUS_NAMES[NET.bonus]);
    });
  }
  function addPts(n, show = true) { S.pts += n; if (show) ui.pts?.(n); }

  // ---------- actions du joueur ----------
  function playerAction() {
    if (S.meStun > 0 || S.phase === 'end') return null;
    const me = S.flags.me, en = S.flags.bot;
    if (S.phase === 'lobby') return null;
    if (S.build.on) {
      const P = PIECES[S.build.sel];
      if (!canPay(S.res, P.cost)) return { label: `${P.label} : il faut ${costText(P.cost)}`, act: () => toast('Ramasse des briques 🧱 et du bois 🪵 dans la ville et les ruines.') };
      if (!ghostOk) return { label: 'Pas de place ici', act: () => {} };
      return { label: `Poser : ${P.label} (${costText(P.cost)})`, act: () => placeMine() };
    }
    if (S.phase === 'plant') return { label: 'Planter mon drapeau ici', act: () => { plant('me', pos.clone()); S.phase = 'hunt'; S.huntT = 0; if (S.guide) S.guide.step = 1; } };
    if (enemyDecoy && enemyDecoy.at.distanceTo(pos) < 1.6) return { label: 'Voler le drapeau rouge', act: () => { NET.trapped = enemyDecoy.id; NET.dirty = true; puff(enemyDecoy.at.clone().add(new THREE.Vector3(0, 1.2, 0)), '#ffe14a'); dropDecoy(enemyDecoy); enemyDecoy = null; sfx('crumble'); toast('C’était un leurre !'); trapStun(); } };
    if (!en.carrier && en.at && en.at.distanceTo(pos) < 1.6) return { label: 'Voler le drapeau rouge', act: () => { en.carrier = 'me'; bump(en); sfx('alarm'); if (!S.guide) addPts(25); if (S.guide) S.guide.step = 4; toast('Tu as le drapeau ! Rapporte-le à ton drapeau — tout le monde te voit.'); } };
    if (!me.carrier && me.at && me.base && me.at.distanceTo(me.base) > 0.5 && me.at.distanceTo(pos) < 1.6) return { label: 'Remettre mon drapeau en place', act: () => { me.at = me.base.clone(); bump(me); sfx('chime'); } };
    return null;
  }
  const botVel = new THREE.Vector3(), botPrev = new THREE.Vector3();
  function autoTarget() {
    if (!bot.root.visible || B.inv > 0 || (NET && !NET.opp) || !S.started) return null;
    const from = pos.clone().add(new THREE.Vector3(0, 1.5, 0));
    const chest = B.pos.clone().add(new THREE.Vector3(0, 1.15, 0));
    const d = from.distanceTo(chest);
    if (d > 34) return null;
    // dans le champ de vision (devant la caméra), et pas derrière un mur
    const cy = E.camYaw(), fwd = new THREE.Vector3(-Math.sin(cy), 0, -Math.cos(cy));
    const to = chest.clone().sub(from).setY(0).normalize();
    if (fwd.dot(to) < Math.cos(1.25) && d > 4) return null;
    if (!lineOfSight(from, chest)) return null;
    // on anticipe le déplacement et la chute du rayon
    const tt = d / SHOT_V;
    const aim = chest.clone().addScaledVector(botVel, tt);
    aim.x += (Math.random() - 0.5) * 0.25; aim.z += (Math.random() - 0.5) * 0.25;
    const dir = aim.sub(from); dir.y += 0.5 * SHOT_G * tt * tt;
    return { dir: dir.normalize(), heading: Math.atan2(B.pos.x - pos.x, B.pos.z - pos.z) };
  }
  const ASSIST = { aucune: [0, 0], douce: [0.07, 0.6], forte: [0.16, 0.9] };
  function playerShoot(aimDir, assist) {
    if (S.meStun > 0 || S.meCd > 0 || S.phase === 'end' || S.phase === 'lobby' || S.reload > 0) return false;
    if (S.ammo <= 0) { S.reload = RELOAD; player.reload(); return false; }
    S.meCd = SHOT_CD; S.ammo--; S.ammoT = 0;
    const from = pos.clone().add(new THREE.Vector3(0, 1.5, 0));
    // visée assistée : si le rival est proche du viseur, la pierre file vers lui
    const chest = B.pos.clone().add(new THREE.Vector3(0, 1.1, 0));
    const to = chest.clone().sub(from), d = to.length();
    const ang = to.clone().normalize().angleTo(aimDir);
    const [cone, pull] = ASSIST[assist === true ? 'forte' : assist === false ? 'douce' : assist] || ASSIST.douce;
    if (cone && !(B.stun > 0) && d < 38 && ang < cone && lineOfSight(from, chest)) {
      const tt = d / SHOT_V;
      to.y += 0.5 * SHOT_G * tt * tt;
      aimDir = aimDir.clone().lerp(to.normalize(), pull).normalize();
    }
    fire('me', from, aimDir);
    if (NET) { NET.shotId++; NET.shots.push([NET.shotId, ...from.toArray().map(r2), ...aimDir.toArray().map(r3)]); if (NET.shots.length > 4) NET.shots.shift(); NET.lastShot = S.t; NET.dirty = true; }
    player.shoot();
    if (S.ammo <= 0) { S.reload = RELOAD; setTimeout(() => player.reload(), 350); }
    noise(pos, 30);
    return true;
  }
  // le joueur fait du bruit : le rival l'entend s'il est assez près
  function noise(p, r) {
    if (B.pos.distanceTo(p) < Math.min(r, LV.hear * (r > 20 ? 2 : 1)) && B.see <= 0 && S.phase === 'hunt') B.hint = p.clone();
  }

  // ---------- boucle ----------
  const tmp = new THREE.Vector3(), oppHookAt = new THREE.Vector3();
  let oppRope = null;
  function update(dt, t) {
    if (!S.started) { bot.update(dt, 0, t); return; }
    S.t += dt;
    S.meCd = Math.max(0, S.meCd - dt);
    if (S.reload > 0) { S.reload -= dt; if (S.reload <= 0) { S.ammo = AMMO; sfx('reload'); } }
    // munitions : une balle revient toutes les 0,7 s dès qu'on cesse de tirer 1,5 s
    else if (S.ammo < AMMO) { S.ammoT = (S.ammoT || 0) + dt; if (S.ammoT > 2.2) { S.ammo++; S.ammoT = 1.5; } }
    // vies : une vie revient toutes les 15 s sans être touché (pour le rival aussi)
    if (S.lives < LIVES) { S.lifeT = (S.lifeT || 0) + dt; if (S.lifeT > 15) { S.lives++; S.lifeT = 0; ui.lives?.(S.lives); toast('Une vie revient.', 1.4); } }
    if (!NET && (B.lives ?? LIVES) < LIVES) { B.lifeT = (B.lifeT || 0) + dt; if (B.lifeT > 15) { B.lives++; B.lifeT = 0; } }
    ui.ammo(S.ammo, S.reload > 0 ? 1 - S.reload / RELOAD : 1);
    if (S.meStun > 0) S.meStun -= dt;
    if (S.inv > 0) S.inv -= dt;
    if (B.inv > 0) B.inv -= dt;

    // projectiles
    for (let i = S.shots.length - 1; i >= 0; i--) {
      const s = S.shots[i];
      s.life -= dt;
      let hit = s.life <= 0;
      const steps = 4;
      for (let k = 0; k < steps && !hit; k++) {
        s.v.y -= SHOT_G * dt / steps;
        s.m.position.addScaledVector(s.v, dt / steps);
        s.m.lookAt(tmp.copy(s.m.position).add(s.v));
        const p = s.m.position;
        const sh = world.solidHit(p.x, p.y, p.z);
        if (sh) { hit = true; puff(p, s.owner === 'me' ? '#5dffd8' : '#ff5fc8'); if (sh.piece) pieceHit(sh.piece, s.owner); else sfx('thud', 1); }
        else if (s.owner === 'me' && NET && NET.opp && !(B.stun > 0) && capsuleHit(p, B.pos)) { hit = true; puff(p, '#5dffd8'); bot.flash(); E.feel?.('hit'); }
        else if (s.owner === 'me' && !NET && !(B.stun > 0) && !(B.inv > 0) && capsuleHit(p, B.pos)) { hit = true; puff(p, '#5dffd8'); stun('bot'); sfx('hit'); ui.hit(); addPts(10); bot.flash(); E.feel?.('hit'); }
        else if (s.owner === 'bot' && !(S.meStun > 0) && capsuleHit(p, pos)) { hit = true; puff(p, '#ff5fc8'); stun('me', s.from); }
      }
      if (hit) { scene.remove(s.m); S.shots.splice(i, 1); }
    }
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i]; p.t += dt;
      p.m.scale.setScalar(1 + p.t * 6); p.m.material.opacity = 0.8 * (1 - p.t / 0.35);
      if (p.t > 0.35) { scene.remove(p.m); puffs.splice(i, 1); }
    }

    if (NET) updateNet(dt, t); else updateBot(dt, t);
    if (dt > 0) { const v = B.pos.clone().sub(botPrev).divideScalar(dt); if (v.length() > 9) v.set(0, 0, 0); botVel.lerp(v.clampLength(0, 5.5), 0.15); botVel.y = 0; botPrev.copy(B.pos); }
    if (E.touch && E.autoAim?.() !== false) {
      const tg = S.phase === 'hunt' || S.phase === 'plant' ? autoTarget() : null;
      targetMark.visible = !!tg;
      if (tg) { targetMark.position.copy(B.pos).add(new THREE.Vector3(0, 2.35 + Math.sin(t * 6) * 0.06, 0)); targetMark.rotation.y = t * 3; }
    }
    if (E.autoAim?.() === false) targetMark.visible = false;
    updateRound(dt, t);
    if (S.phase !== 'lobby') updatePiles(dt);
    buildPreview();
    builder.update(dt);

    // drapeaux : position, signal lumineux
    for (const f of Object.values(S.flags)) {
      f.obj.g.visible = !!(f.at || f.carrier);
      if (!f.at && !f.carrier) continue;
      const o = f.obj;
      if (f.carrier) {
        const c = f.carrier === 'me' ? player : bot;
        o.g.position.copy(f.carrier === 'me' ? pos : B.pos);
        o.g.rotation.y = c.root.rotation.y + Math.PI;
        o.g.position.addScaledVector(new THREE.Vector3(Math.sin(c.root.rotation.y), 0, Math.cos(c.root.rotation.y)), -0.25);
        o.g.position.y += 0.35;
        o.g.scale.setScalar(0.75);
      } else { o.g.position.copy(f.at); o.g.rotation.y = 0; o.g.scale.setScalar(1); }
      o.wave(t, f.carrier ? 2 : 1);
      // signal : drapeau posé toutes les 25 s, porté toutes les 7 s
      f.pulse -= dt;
      const period = lerp(25, 8, clamp(1 - S.time / ROUND, 0, 1));
      if (f.pulse < -period) f.pulse = 2.2;
      if (f.carrier || S.sudden) o.beam.material.opacity = 0.28 + Math.sin(t * 7) * 0.1;
      else o.beam.material.opacity = f.pulse > 0 ? Math.sin((f.pulse / 2.2) * Math.PI) * 0.35 : 0;
      if (NET) continue;
      if (f.pulse > 2.1 && f.owner === 'me' && !f.carrier) B.hint = f.at.clone().add(new THREE.Vector3((R() - 0.5) * 16, 0, (R() - 0.5) * 16));
      if (f.pulse > 2.1 && f.carrier === 'me') B.hint = pos.clone();
    }

    // victoire : le drapeau adverse rapporté au sien
    const me = S.flags.me, en = S.flags.bot;
    if (S.phase === 'hunt' && en.carrier === 'me' && me.at && !me.carrier && pos.distanceTo(me.at) < 2.2 && me.at.distanceTo(me.base) < 0.5) end(true);
    if (!NET && S.phase === 'hunt' && me.carrier === 'bot' && en.at && B.pos.distanceTo(en.at) < 2.2) end(false);

    ui.status(statusText());
    ui.compass(me.base && !(me.carrier === 'me') ? Math.atan2(me.at ? flagPos(me).x - pos.x : 0, me.at ? flagPos(me).z - pos.z : 0) : null, me.at ? pos.distanceTo(flagPos(me)) : 0);
  }

  function statusText() {
    const me = S.flags.me, en = S.flags.bot;
    if (S.phase === 'lobby') return NET ? `Salle ${NET.code} : en attente d’un adversaire…` : '';
    if (NET && NET.away && S.phase !== 'end') return 'Adversaire déconnecté… en attente de son retour';
    if (S.guide && S.phase !== 'end') return GUIDE[Math.min(S.guide.step, 4)];
    if (S.phase === 'plant') return 'Cache ton drapeau : choisis un endroit et plante-le';
    if (S.phase === 'end') return '';
    if (S.meStun > 0) return 'Étourdi…';
    if (me.carrier === 'bot') return 'Ton drapeau est volé ! Étourdis le rival pour le récupérer';
    if (NET && !en.base) return 'Le rival cache son drapeau… explore la ville';
    if (en.carrier === 'me') return 'Rapporte le drapeau rouge à ton drapeau';
    if (me.at && me.base && me.at.distanceTo(me.base) > 0.5) return 'Ton drapeau traîne par terre : va le remettre en place';
    if (Z.on) return 'Le drapeau rouge est dans le cercle rouge';
    return 'Trouve le drapeau rouge (il s’illumine de temps en temps)';
  }

  // ---------- cerveau du bot ----------
  function updateBot(dt, t) {
    const me = S.flags.me, en = S.flags.bot;
    let vx = 0, vz = 0, want = 0;
    if (S.guide) {
      if (B.stun > 0) B.stun -= dt;
      const look = Math.atan2(pos.x - B.pos.x, pos.z - B.pos.z), df = Math.atan2(Math.sin(look - B.heading), Math.cos(look - B.heading));
      if (!(B.stun > 0)) B.heading += df * (1 - Math.exp(-dt * 4));
      actorMove(B, 0, 0, dt);
      bot.root.position.copy(B.pos); bot.root.rotation.y = B.heading; bot.air = false;
      bot.update(dt, 0, t);
      if (B.stun > 0 && bot.one == null) bot.gesture(2, 'fix');
      return;
    }
    if (B.stun > 0) { B.stun -= dt; }
    else if (S.phase !== 'end') {
      B.think -= dt; B.cd -= dt; B.repath -= dt;
      const eyeB = B.pos.clone().add(new THREE.Vector3(0, 1.55, 0)), eyeP = pos.clone().add(new THREE.Vector3(0, 1.4, 0));
      const dP = B.pos.distanceTo(pos);
      if (B.think <= 0) {
        B.think = 0.25;
        const fwd = new THREE.Vector3(Math.sin(B.heading), 0, Math.cos(B.heading));
        const to = pos.clone().sub(B.pos).setY(0).normalize();
        const canSee = dP < LV.see && (fwd.dot(to) > -0.2 || dP < 6) && S.meStun <= 0 && !(S.hidden && dP > 2.2) && lineOfSight(eyeB, eyeP);
        if (canSee) { if (B.see <= 0) B.react = LV.react; B.see = 3.5; B.lastSeen = pos.clone(); }
        // voit le drapeau du joueur ?
        if (S.phase === 'hunt' && B.state !== 'carry' && !me.carrier && me.at && B.pos.distanceTo(me.at) < 11 && lineOfSight(eyeB, me.at.clone().add(new THREE.Vector3(0, 1.5, 0)))) { B.state = 'grab'; goTo(me.at.clone()); }
        // un leurre en vue ? il fonce dessus
        if (S.phase === 'hunt' && myDecoy && S.flags.bot.base && B.state !== 'carry' && B.state !== 'decoy' && B.state !== 'plant' && B.state !== 'wait' && B.pos.distanceTo(myDecoy.at) < 11 && lineOfSight(eyeB, myDecoy.at.clone().add(new THREE.Vector3(0, 1.5, 0)))) { B.state = 'decoy'; goTo(myDecoy.at.clone()); }
        // son propre drapeau volé : poursuite
        if (en.carrier === 'me' && B.state !== 'carry') { B.state = 'recover'; }
        if (!en.carrier && en.at && en.base && en.at.distanceTo(en.base) > 0.5 && B.state !== 'carry') { B.state = 'restore'; }
      }
      B.see -= dt; B.react = (B.react || 0) - dt;
      // tir
      if (B.see > 2.5 && B.react <= 0 && B.cd <= 0 && dP < LV.see && S.meStun <= 0) {
        B.cd = LV.cd[1] + R() * (LV.cd[0] - LV.cd[1]);
        const sp = LV.spread * (0.4 + dP / 30);
        const target = pos.clone().add(new THREE.Vector3((R() - 0.5) * sp, 1.0 + (R() - 0.5) * sp * 0.6, (R() - 0.5) * sp));
        const from = eyeB.clone();
        const dir = target.sub(from);
        const tt = dir.length() / SHOT_V;
        dir.y += 0.5 * SHOT_G * tt * tt;
        fire('bot', from, dir.normalize());
        bot.shoot();
      }
      // choix de la destination selon l'état
      const near = v => B.pos.distanceTo(v) < 1.4;
      if (B.state === 'plant') {
        if (!B.path || near(hidePlan) || B.pi >= (B.path?.length || 0)) { plant('bot', B.pos.clone()); B.state = 'wait'; B.wait = LV.wait; B.goal = null; B.path = null; }
      } else if (B.state === 'wait') {
        B.wait -= dt; if (B.wait <= 0 || B.see > 0) B.state = 'hunt';
      } else if (B.state === 'grab') {
        if (me.carrier || !me.at) B.state = 'hunt';
        else if (B.pos.distanceTo(me.at) < 1.5) { B.scale = null; me.carrier = 'bot'; B.state = 'carry'; toast('Le rival a volé ton drapeau !'); sfx('alarm'); if (en.at) goTo(en.at.clone()); }
        else {
          // drapeau sur un toit ou un rempart : le rival grimpe lui aussi
          const hd = Math.hypot(me.at.x - B.pos.x, me.at.z - B.pos.z), up = me.at.y - B.pos.y;
          if (!B.scale && up > 0.8 && hd < 9 && (B.idle > 0.4 || !B.path || B.pi >= B.path.length)) B.scale = { to: me.at.clone() };
          else if (!B.scale && B.repath <= 0) goTo(me.at.clone());
        }
      } else if (B.state === 'decoy') {
        if (!myDecoy) B.state = 'hunt';
        else if (B.pos.distanceTo(myDecoy.at) < 1.5) { trapSprung(); B.stun = STUN * 0.8; bot.gesture(STUN * 0.8, 'fix'); B.state = 'hunt'; }
        else if (B.repath <= 0) goTo(myDecoy.at.clone());
      } else if (B.state === 'carry') {
        if (me.carrier !== 'bot') B.state = 'hunt';
        else if ((B.repath <= 0 || !B.path) && en.at) goTo(en.at.clone());
      } else if (B.state === 'recover') {
        if (en.carrier !== 'me') B.state = 'hunt';
        else if (B.repath <= 0 || !B.path) goTo((B.see > 0 ? pos : B.hint || pos).clone());
      } else if (B.state === 'restore') {
        if (en.at && en.base && en.at.distanceTo(en.base) < 0.5) B.state = 'hunt';
        else if (en.at && B.pos.distanceTo(en.at) < 1.5) { en.at = en.base.clone(); B.state = 'hunt'; }
        else if (B.repath <= 0 || !B.path) goTo(en.at.clone());
      } else if (B.state === 'hunt') {
        if (B.see > 0 && dP < 14 && dP > 6) { if (B.repath <= 0) goTo(pos.clone()); }
        else if (B.hint) { goTo(B.hint); B.hint = null; }
        else if (!B.path || B.pi >= B.path.length || B.repath < -12) {
          const zm = zoneFor(me, 'me');
          let tgt = null;
          if (zm) for (let k = 0; k < 8 && !tgt; k++) { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * zm.r; tgt = walkableNear(zm.x + Math.cos(a) * d, zm.z + Math.sin(a) * d); }
          tgt = tgt || randomStreet(R, B.pos.x, B.pos.z, 14, 40) || randomStreet(R, 0, 0, 5, 40);
          if (tgt) goTo(tgt);
        }
      }
      // suivre le chemin
      if (B.path && B.pi < B.path.length) {
        const w = B.path[B.pi];
        tmp.set(w.x - B.pos.x, 0, w.z - B.pos.z);
        const d = tmp.length();
        if (d < 0.5) B.pi++;
        else {
          tmp.divideScalar(d);
          want = (B.state === 'carry' || B.state === 'recover' ? 4.4 : B.see > 0 ? 3.6 : 2.6) * LV.speed * (B.state === 'carry' ? 0.85 : 1);
          if (B.see > 0 && dP < 7 && B.state === 'hunt') want = 0;
          vx = tmp.x; vz = tmp.z;
        }
      }
      // coincé ? on recalcule
      B.idle = B.speed < 0.3 && want > 0 ? B.idle + dt : 0;
      if (B.idle > 0.8 && B.cd <= 0) {
        const pc = nearestPiece(B.pos, 3.2);
        if (pc) { const from = B.pos.clone().add(new THREE.Vector3(0, 1.4, 0)); const to = new THREE.Vector3(pc.sp.x, pc.sp.y + 1.1, pc.sp.z); fire('bot', from, to.sub(from).normalize()); bot.shoot(); B.cd = 0.7; }
      }
      if (B.idle > 3) { B.idle = 0; B.path = null; B.vy = 6.6; }
      if (B.see > 0 && dP < 18) bot.ready(1); // il lève son arme quand il te voit
      // face au joueur quand il le voit
      const look = B.see > 0 && dP < 18 ? Math.atan2(pos.x - B.pos.x, pos.z - B.pos.z) : (vx || vz ? Math.atan2(vx, vz) : B.heading);
      const df = Math.atan2(Math.sin(look - B.heading), Math.cos(look - B.heading));
      B.heading += df * (1 - Math.exp(-dt * 8));
    }
    B.speed = lerp(B.speed, want, 1 - Math.exp(-dt * 6));
    if (B.scale && (B.state !== 'grab' || B.stun > 0)) { B.scale = null; bot.climb = 0; }
    if (B.scale) {
      // escalade du rival : tout droit vers le drapeau, mur ou pas
      tmp.subVectors(B.scale.to, B.pos); const d = tmp.length(), up = tmp.y;
      if (d < 1.2) { B.scale = null; bot.climb = 0; }
      else { tmp.multiplyScalar(Math.min(d, (up > 0.3 ? 1.9 : 3) * LV.speed * dt) / d); B.pos.add(tmp); B.vy = 0; bot.climb = up > 0.3 ? 2 : 0; B.heading = Math.atan2(B.scale.to.x - B.pos.x, B.scale.to.z - B.pos.z); }
    } else actorMove(B, vx * B.speed, vz * B.speed, dt);
    bot.root.position.copy(B.pos);
    bot.root.rotation.y = B.heading;
    bot.air = !B.grounded;
    bot.update(dt, B.stun > 0 ? 0 : B.speed, t);
  }

  // ---------- matériaux à ramasser : briques de terre et bois, en tas épars ----------
  const pileGeo = new THREE.BoxGeometry(0.34, 0.16, 0.18);
  const pileMat = new THREE.MeshStandardMaterial({ color: '#c98f5a', roughness: 0.95 });
  const plankMat = new THREE.MeshStandardMaterial({ color: '#8a5a34', roughness: 0.9 });
  const ringMat = { brique: new THREE.MeshBasicMaterial({ color: '#ffb27a', transparent: true, opacity: 0.45, depthWrite: false }), bois: new THREE.MeshBasicMaterial({ color: '#c8ff8a', transparent: true, opacity: 0.45, depthWrite: false }) };
  const piles = [];
  // un tas = un seul maillage (briques ou planches fusionnées) + son anneau
  const pileGeos = {
    brique: mergeGeometries(Array.from({ length: 7 }, (_, k) => pileGeo.clone().rotateY((k % 2) * 0.12).translate(((k % 3) - 1) * 0.36, 0.08 + Math.floor(k / 3) * 0.16, (k % 2) * 0.05))),
    bois: mergeGeometries(Array.from({ length: 6 }, (_, k) => new THREE.BoxGeometry(1.3, 0.07, 0.2).rotateY((k % 2) * 0.25).translate((k % 2) * 0.1, 0.04 + Math.floor(k / 2) * 0.08, ((k % 3) - 1) * 0.22))),
  };
  const ringGeo = new THREE.RingGeometry(0.75, 0.85, 24).rotateX(-Math.PI / 2);
  function makePile(at, kind, n) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(pileGeos[kind], kind === 'brique' ? pileMat : plankMat); body.castShadow = true; g.add(body);
    const ring = new THREE.Mesh(ringGeo, ringMat[kind]); ring.position.y = 0.03; g.add(ring);
    g.position.copy(at); g.rotation.y = Math.random() * 6;
    scene.add(g);
    piles.push({ g, at: at.clone(), kind, n, ring });
  }
  const pileR = rng((Math.random() * 1e9) | 0);
  function updatePiles(dt) {
    // une quinzaine de tas, jamais tout près du joueur : il faut aller les chercher
    let tries = 0;
    while (piles.length < 15 && tries++ < 6) {
      const at = randomStreet(pileR, pos.x, pos.z, 14, 60);
      if (!at || piles.some(p => p.at.distanceTo(at) < 9)) continue;
      at.y = world.groundAt(at.x, at.z, at.y + 0.5, 0.6);
      makePile(at, pileR() < 0.55 ? 'brique' : 'bois', 3 + Math.floor(pileR() * 3));
    }
    for (let i = piles.length - 1; i >= 0; i--) {
      const pl = piles[i];
      pl.ring.material.opacity = 0.3 + Math.sin(S.t * 3 + i) * 0.15;
      const d = Math.hypot(pl.at.x - pos.x, pl.at.z - pos.z);
      if (d < 1.3 && Math.abs(pl.at.y - pos.y) < 1.2 && S.meStun <= 0) {
        S.res[pl.kind] = Math.min(40, S.res[pl.kind] + pl.n); sfx('pick');
        setTimeout(() => E.tip?.('build', 'Avec des briques et du bois, touche 🧱 pour bâtir des murs autour de ton drapeau.'), 3800);
        toast(`+${pl.n} ${pl.kind === 'brique' ? 'briques' : 'bois'} ${RES[pl.kind]}  (${S.res.brique}🧱 · ${S.res.bois}🪵)`);
        scene.remove(pl.g); piles.splice(i, 1);
      } else if (d > 80) { scene.remove(pl.g); piles.splice(i, 1); }
    }
  }

  // ---------- constructions ----------
  const builder = createBuilder(scene, world);
  let ghostSpec = null, ghostOk = false;
  const WALLISH = { mur: 1, porte: 1, meur: 1 };
  const edgeKey = sp => { const d = [[0, 1], [1, 0], [0, -1], [-1, 0]][sp.r]; return (WALLISH[sp.t] ? 'w' : sp.t) + ':' + Math.round((sp.x + d[0] * (WALLISH[sp.t] ? BW / 2 : 0)) * 10) + ',' + Math.round((sp.z + d[1] * (WALLISH[sp.t] ? BW / 2 : 0)) * 10) + ',' + Math.round(sp.y * 10) + (sp.t === 'rampe' ? ',' + sp.r : ''); };
  function specFree(sp) {
    const key = edgeKey(sp);
    for (const p of builder.pieces.values()) if (edgeKey(p.sp) === key) return false;
    if (sp.t === 'sol' || sp.t === 'rampe') return true;
    for (const b of worldBoxes(sp)) for (const who of [pos, B.pos]) {
      if (who === B.pos && !bot.root.visible) continue;
      if (who.x > b.x0 - 0.25 && who.x < b.x1 + 0.25 && who.z > b.z0 - 0.25 && who.z < b.z1 + 0.25 && who.y < b.y1 - 0.3 && who.y + 1.7 > b.y0) return false;
    }
    return true;
  }
  function buildPreview() {
    if (!S.build.on || S.phase === 'end' || S.phase === 'lobby' || S.meStun > 0) { builder.setGhost(null); ghostSpec = null; return; }
    let sp = aimSpec(S.build.sel, pos, E.camYaw(), world);
    // empiler : si la place est prise par la même pièce, on monte d'un étage
    for (let k = 0; k < 3 && !specFree(sp); k++) { const up = { ...sp, y: sp.y + 2.4 }; if (specFree(up)) { sp = up; break; } }
    ghostSpec = sp; ghostOk = specFree(sp) && canPay(S.res, PIECES[sp.t].cost);
    builder.setGhost(sp, ghostOk);
  }
  function myPieces() { return [...builder.pieces.values()].filter(p => p.mine); }
  function placeMine() {
    if (!ghostSpec || !ghostOk) return;
    const P = PIECES[ghostSpec.t];
    if (myPieces().length >= 40) { toast('40 pièces au maximum : les plus anciennes tombent.'); builder.remove(myPieces()[0].id); }
    for (const [k, n] of Object.entries(P.cost)) S.res[k] -= n;
    builder.place('m' + ++S.pieceN, { ...ghostSpec }, true);
    sfx('build'); player.gesture(0.5);
    if (NET) NET.dirty = true;
    buildPreview();
  }
  function pieceHit(p, owner) {
    sfx('chip', 1, 0);
    if (p.mine && owner === 'me') return; // tes propres tirs n'abîment pas tes murs
    if (!p.mine) { builder.hurt(p.id, p.hp); return; } // l'autre joueur décide pour ses pièces
    const hp = p.hp - 1;
    if (hp <= 0) { builder.remove(p.id); sfx('crumble'); }
    else builder.hurt(p.id, hp);
    if (NET) NET.dirty = true;
  }
  function nearestPiece(at, r) {
    let best = null, bd = r;
    for (const p of builder.pieces.values()) { const d = Math.hypot(p.sp.x - at.x, p.sp.z - at.z); if (d < bd) { bd = d; best = p; } }
    return best;
  }
  function syncRemotePieces(list) {
    if (!Array.isArray(list)) return;
    const key = JSON.stringify(list);
    if (key === NET.lastBd) return; NET.lastBd = key;
    const seen = new Set();
    for (const e of list) {
      if (!Array.isArray(e) || e.length !== 7 || !PIECES[e[1]]) continue;
      const id = 'o' + e[0]; seen.add(id);
      const sp = { t: e[1], x: +e[2], y: +e[3], z: +e[4], r: (e[5] | 0) & 3 };
      const ex = builder.pieces.get(id);
      if (!ex) builder.place(id, sp, false, e[6]);
      else if (ex.hp !== e[6]) builder.hurt(id, e[6]);
    }
    for (const p of [...builder.pieces.values()]) if (!p.mine && !seen.has(p.id)) { builder.remove(p.id); sfx('crumble', 0.6); }
  }
  function clearPieces() { for (const id of [...builder.pieces.keys()]) builder.remove(id, false); }

  // ---------- manche : minuteur, mort subite ----------
  function updateRound(dt, t) {
    const live = S.phase === 'plant' || S.phase === 'hunt';
    if (live) {
      S.time -= dt;
      if (S.time <= 0 && !S.sudden) { S.sudden = true; sfx('alarm'); toast('Mort subite ! Les deux drapeaux restent allumés : le premier qui marque gagne.'); }
    }
    ui.timer?.(Math.max(0, S.time), S.sudden, live);
    // ambiance du vol
    const me = S.flags.me, en = S.flags.bot;
    const stolen = me.carrier === 'bot', carrying = en.carrier === 'me';
    E.tension?.(live && (stolen || carrying));
    ui.alert?.(live && stolen ? 'stolen' : live && carrying ? 'carry' : null);
    // gadgets
    S.sonarCd = Math.max(0, S.sonarCd - dt);
    ui.gadgets?.({ sonar: S.sonarCd / S.sonarMax, decoy: !S.decoyUsed && live });
    if (revealT > 0) { revealT -= dt; revealMark.visible = true; revealMark.position.copy(B.pos); revealMark.scale.setScalar(1 + Math.sin(t * 10) * 0.08); revealMark.material.opacity = Math.min(1, revealT); }
    else revealMark.visible = false;
    // leurres : pulsent comme de vrais drapeaux
    for (const d of [myDecoy, enemyDecoy]) if (d) { d.flag.wave(t, 1); const period = lerp(25, 8, clamp(1 - S.time / ROUND, 0, 1)); d.pulse -= dt; if (d.pulse < -period) d.pulse = 2.2; d.flag.beam.material.opacity = S.sudden ? 0.28 + Math.sin(t * 7) * 0.1 : d.pulse > 0 ? Math.sin((d.pulse / 2.2) * Math.PI) * 0.35 : 0; }
    // cachette : immobile dans une alcôve à rideaux
    let hid = false;
    if ((E.speed?.() || 0) < 1.2) for (const c of world.chunks.values()) { for (const hp of c.props) if (hp.type === 'hide' && Math.hypot(hp.x - pos.x, hp.z - pos.z) < hp.r && Math.abs(hp.y - pos.y) < 1) { hid = true; break; } if (hid) break; }
    if (hid !== S.hidden) { S.hidden = hid; if (hid) toast('Caché derrière le rideau. Ne bouge plus…'); }
    if (S.guide) updateGuide(); else updateZone(live);
    if (live && S.phase === 'hunt' && !S.guide) {
      S.huntT = (S.huntT || 0) + dt;
      if (S.huntT > 25) E.tip?.('decoy', 'Le leurre 🚩 pose un faux drapeau : le rival qui le vole est étourdi.');
      if (S.huntT > 70 && !S.flags.bot.carrier) E.tip?.('sonar', 'Le sonar 📡 montre le rival pendant 3 secondes.');
    }
  }
  // ---------- partie guidée ----------
  const GUIDE = [
    'Étape 1/5 · Plante ton drapeau : touche le bouton main ✋',
    'Étape 2/5 · Suis la flèche rouge jusqu’au drapeau du rival',
    'Étape 3/5 · Le rival garde son drapeau : touche-le avec le pistolet',
    'Étape 4/5 · Vole le drapeau rouge : bouton main ✋',
    'Étape 5/5 · Rapporte-le à ton drapeau : suis la flèche bleue',
  ];
  function updateGuide() {
    const G = S.guide, en = S.flags.bot;
    if (G.step === 1 && pos.distanceTo(en.at) < 13) { G.step = 2; sfx('chime'); }
    if (G.step === 2 && B.stun > 0) { G.step = 3; B.stun = 999; sfx('chime'); }
    const show = G.step === 1 || G.step === 2;
    if (show) { const d = Math.hypot(en.at.x - pos.x, en.at.z - pos.z); ui.zone?.(true, d > 2 ? Math.atan2(en.at.x - pos.x, en.at.z - pos.z) : null, d); } else ui.zone?.(false);
  }

  // ---------- zone-indice : à mi-partie, un cercle qui se resserre autour du drapeau adverse ----------
  const ZONE_AT = ROUND / 2;
  const zoneTex = (() => {
    const c = document.createElement('canvas'); c.width = 4; c.height = 64; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 64, 0, 0); gr.addColorStop(0, 'rgba(255,90,60,0.6)'); gr.addColorStop(0.2, 'rgba(255,90,60,0.28)'); gr.addColorStop(1, 'rgba(255,90,60,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 64); return new THREE.CanvasTexture(c);
  })();
  const zoneMesh = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 24, 72, 1, true), new THREE.MeshBasicMaterial({ map: zoneTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, blending: THREE.AdditiveBlending }));
  zoneMesh.visible = false; zoneMesh.renderOrder = 5; zoneMesh.frustumCulled = false; scene.add(zoneMesh);
  const Z = { on: false, u: {} };
  function zoneFor(f, key) {
    if (!f.base || S.time > ZONE_AT) return null;
    const fp = flagPos(f); if (!fp) return null;
    if (!Z.u[key]) { const a = Math.random() * Math.PI * 2, k = 0.3 + Math.random() * 0.6; Z.u[key] = [Math.cos(a) * k, Math.sin(a) * k]; }
    const r = lerp(55, 14, clamp((ZONE_AT - S.time) / ZONE_AT, 0, 1));
    return { x: fp.x + Z.u[key][0] * r * 0.6, z: fp.z + Z.u[key][1] * r * 0.6, y: fp.y, r };
  }
  function resetZone() { Z.on = false; Z.u = {}; zoneMesh.visible = false; ui.zone?.(false); }
  function updateZone(live) {
    const en = S.flags.bot;
    const zn = live && S.phase === 'hunt' && en.carrier !== 'me' ? zoneFor(en, 'bot') : null;
    if (zn && !Z.on) { Z.on = true; sfx('sonar'); toast('Mi-partie : le drapeau rouge est dans le cercle rouge. Il va se resserrer.'); }
    zoneMesh.visible = !!zn;
    if (!zn) { ui.zone?.(false); return; }
    zoneMesh.position.set(zn.x, zn.y + 10, zn.z); zoneMesh.scale.set(zn.r, 1, zn.r);
    const d = Math.hypot(zn.x - pos.x, zn.z - pos.z);
    ui.zone?.(true, d > zn.r ? Math.atan2(zn.x - pos.x, zn.z - pos.z) : null, Math.max(0, d - zn.r));
  }
  // un point praticable (rue ou désert) près de (x, z)
  function walkableNear(x, z) {
    for (let k = 0; k < 9; k++) {
      const i = cellOf(x) + (k % 3) - 1, j = cellOf(z) + Math.floor(k / 3) - 1, n = nodeAt(i, j);
      if (n) return new THREE.Vector3(i * C, n.h, j * C);
    }
    return null;
  }

  // marqueur de cible (tir automatique au doigt)
  const targetMark = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: '#ffe14a', depthTest: false, transparent: true, opacity: 0.9 }));
  targetMark.renderOrder = 11; targetMark.visible = false; scene.add(targetMark);

  // ---------- sonar : révèle le rival quelques secondes ----------
  let revealT = 0;
  const revealMark = new THREE.Group();
  {
    const m = new THREE.MeshBasicMaterial({ color: '#ff3fb4', transparent: true, opacity: 1, depthTest: false, depthWrite: false, fog: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 6, 28).rotateX(Math.PI / 2), m); ring.position.y = 0.1;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), m); col.position.y = 1.1;
    const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), m); head.position.y = 2.5;
    revealMark.add(ring, col, head); revealMark.renderOrder = 10; revealMark.material = m;
    revealMark.traverse(o => { o.renderOrder = 10; });
    revealMark.visible = false; scene.add(revealMark);
  }
  function useSonar() {
    if (S.sonarCd > 0 || !(S.phase === 'plant' || S.phase === 'hunt')) return false;
    S.sonarCd = S.sonarMax; sfx('sonar');
    if (NET && !NET.opp) { toast('Personne à repérer pour l’instant.'); return true; }
    revealT = 3; heard(B.pos, 1, false);
    toast(`Sonar : le rival est à ${Math.round(B.pos.distanceTo(pos))} m.`);
    if (NET) { NET.sonar = (NET.sonar || 0) + 1; NET.dirty = true; }
    return true;
  }

  // ---------- leurre : un faux drapeau piégé ----------
  let myDecoy = null, enemyDecoy = null;
  function makeDecoy(at, mine) {
    const flag = makeFlag(mine ? '#3f78c4' : '#c23a26', mine ? '#66e6ff' : '#ffb347');
    flag.g.position.copy(at); scene.add(flag.g);
    if (mine) flag.cloth.material.opacity = 0.75, flag.cloth.material.transparent = true; // pour toi, un peu pâle : tu sais que c'est le faux
    return { at: at.clone(), flag, pulse: 0, id: (Math.random() * 1e6) | 0 };
  }
  function dropDecoy(d) { if (d) scene.remove(d.flag.g); }
  function placeDecoy() {
    if (S.decoyUsed || !(S.phase === 'plant' || S.phase === 'hunt')) return false;
    S.decoyUsed = true; myDecoy = makeDecoy(pos, true);
    sfx('chime'); toast('Leurre planté. Si le rival tente de le voler, il sera étourdi.');
    if (NET) NET.dirty = true;
    return true;
  }
  function trapSprung() { // le rival est tombé dans mon piège
    if (!myDecoy) return;
    puff(myDecoy.at.clone().add(new THREE.Vector3(0, 1.2, 0)), '#ffe14a'); sfx('crumble'); sfx('hit');
    heard(myDecoy.at, 1, true);
    toast('Le rival est tombé dans ton leurre !'); addPts(15);
    dropDecoy(myDecoy); myDecoy = null;
    if (NET) NET.dirty = true;
  }

  // ---------- duel en ligne (présence partagée de la salle) ----------
  const fromArr = a => (a ? new THREE.Vector3(a[0], a[1], a[2]) : null);
  const ser = f => ({ v: f.v, w: f.w, b: f.base ? f.base.toArray().map(r2) : null, at: f.at ? f.at.toArray().map(r2) : null, c: f.carrier ? (f.carrier === 'me' ? NET.role : NET.oppRole) : null });
  function adopt(f, r) {
    if (!r || typeof r.v !== 'number') return;
    if (!(r.v > f.v || (r.v === f.v && String(r.w) > f.w))) return;
    const hadMine = f.carrier === 'me';
    f.v = r.v; f.w = String(r.w);
    f.base = fromArr(r.b); f.at = fromArr(r.at);
    f.carrier = r.c === NET.role ? 'me' : r.c === NET.oppRole ? 'bot' : null;
    if (f.owner === 'me' && f.carrier === 'bot') { toast('Le rival a volé ton drapeau !'); sfx('alarm'); }
    if (hadMine && f.carrier !== 'me') toast('Tu as perdu le drapeau.');
  }
  function spawnSpot() {
    const z = NET.role === 'a' ? -30 : 30;
    return randomStreet(rng((Math.random() * 1e9) | 0), 0, z, 0, 10) || new THREE.Vector3(0, 0, z * 0.5);
  }
  function resetRound(g, seed) {
    NET.g = g;
    NET.seed = typeof seed === 'number' ? seed : (Math.random() * 1e9) | 0; E.reseed?.(NET.seed); nodeCache.clear();
    S.time = ROUND; S.sudden = false; S.pts = 0; S.lives = LIVES; S.ko = 0; S.inv = 0; NET.oppKo = NET.oppLv = null; ui.lives?.(S.lives); S.decoyUsed = false; S.sonarCd = 0; dropDecoy(myDecoy); myDecoy = null; dropDecoy(enemyDecoy); enemyDecoy = null; NET.trapped = 0;
    NET.oppBonus = null; S.res = { brique: 0, bois: 0 }; resetZone(); NET.bonusG = null; NET.lost = null; if (NET.opp) applyBonuses(); NET.win = null; NET.shots = []; NET.seenShot = 0; NET.dirty = true;
    for (const f of Object.values(S.flags)) { f.base = f.at = null; f.carrier = null; f.v = 0; f.w = ''; f.obj.g.visible = false; }
    for (const sh of S.shots) scene.remove(sh.m);
    S.shots.length = 0; S.meStun = 0; S.ammo = AMMO; S.reload = 0; B.stun = 0;
    clearPieces(); NET.lastBd = '';
    S.phase = NET.opp ? 'plant' : 'lobby';
    const sp = spawnSpot(); E.teleport?.(sp);
    ui.endHide?.();
  }
  function sendPresence() {
    const me = S.flags.me, en = S.flags.bot;
    const f = {}; f[NET.role] = ser(me); if (NET.oppRole) f[NET.oppRole] = ser(en);
    NET.r.presence({
      r: NET.role, g: NET.g, sk: normSkin(E.skin?.()), ph: S.phase,
      p: pos.toArray().map(r2), h: r3(player.root.rotation.y), s: r2(E.speed?.() || 0), a: player.air ? 1 : 0, st: S.meStun > 0 || S.inv > 0 ? 1 : 0, lv: S.lives, ko: S.ko,
      sh: NET.shots, f, win: NET.win, sd: NET.seed, sn: NET.sonar || 0, tp: NET.trapped || 0,
      ac: E.acc?.() || null, bn: NET.bonus || null, lost: NET.lost || null, cl: E.climbing?.() || 0, gk: E.hookAt?.() || null,
      ...(E.ident?.() || {}),
      dc: myDecoy ? [...myDecoy.at.toArray().map(r2), myDecoy.id] : null,
      bd: myPieces().map(p => [+p.id.slice(1), p.sp.t, p.sp.x, p.sp.y, p.sp.z, p.sp.r, p.hp]),
    }).catch(() => {});
  }
  function findOpp() {
    let best = null;
    for (const p of NET.r.peers()) {
      if (p.sameTab || p.kind !== 'viewer') continue;
      const q = p.presence; if (!q || (q.r !== 'a' && q.r !== 'b') || !Array.isArray(q.p)) continue;
      if (q.r === NET.role) continue;
      if (!best || p.updatedAt > best.updatedAt) best = p;
    }
    return best;
  }
  const target = new THREE.Vector3();
  function updateNet(dt, t) {
    NET.sendT -= dt;
    const oppP = findOpp();
    const q = oppP?.presence;
    if (q && !NET.opp) {
      NET.opp = oppP.peer; NET.oppRole = q.r;
      bot.root.visible = true;
      B.pos.copy(fromArr(q.p)); target.copy(B.pos);
      if (NET.away) { NET.away = false; toast('Ton adversaire est revenu.'); sfx('chime'); }
      else { toast('Un adversaire est arrivé. Cache ton drapeau !'); sfx('chime'); }
      if (S.phase === 'lobby') { S.phase = 'plant'; E.teleport?.(spawnSpot()); }
      if (NET.bonusG !== NET.g) applyBonuses();
      NET.dirty = true;
    } else if (!q && NET.opp) {
      NET.gone = (NET.gone || 0) + dt;
      if (NET.gone > 4) {
        NET.opp = null; NET.gone = 0; bot.root.visible = false;
        // en pleine manche, on garde la partie : il peut revenir (reconnexion, téléphone sorti de veille)
        if (S.phase === 'plant' || S.phase === 'hunt') { NET.away = true; toast('Ton adversaire s’est déconnecté. La manche reprend s’il revient.'); }
        else { toast('Ton adversaire est parti.'); if (S.phase !== 'end') S.phase = 'lobby'; }
      }
    }
    if (q) {
      NET.gone = 0;
      if (typeof q.g === 'number' && q.g > NET.g) resetRound(q.g, q.sd);
      // la ville de la salle : celle du créateur
      if (NET.role === 'b' && typeof q.sd === 'number' && q.sd !== NET.seed && q.g === NET.g && (S.phase === 'plant' || S.phase === 'lobby')) { NET.seed = q.sd; E.reseed?.(q.sd); nodeCache.clear(); E.teleport?.(spawnSpot()); clearPieces(); }
      // sonar de l'adversaire
      if ((q.sn || 0) > (NET.oppSonar ?? q.sn ?? 0)) { sfx('sonar', 0.6); toast('Le rival t’a repéré au sonar !'); }
      NET.oppSonar = q.sn || 0;
      // son leurre
      if (Array.isArray(q.dc) && q.dc.length === 4) { if (!enemyDecoy || enemyDecoy.id !== q.dc[3]) { if (q.dc[3] !== NET.trapped) { dropDecoy(enemyDecoy); enemyDecoy = makeDecoy(new THREE.Vector3(q.dc[0], q.dc[1], q.dc[2]), false); enemyDecoy.id = q.dc[3]; } } }
      else if (enemyDecoy) { dropDecoy(enemyDecoy); enemyDecoy = null; }
      // il est tombé dans mon leurre
      if (myDecoy && q.tp === myDecoy.id) trapSprung();
      setBotSkin(q.sk);
      if (q.g === NET.g && q.bn && BONUS_NAMES[q.bn] && q.bn !== NET.oppBonus) { NET.oppBonus = q.bn; toast('Le rival a choisi : ' + BONUS_NAMES[q.bn]); }
      if ((q.ac || null) !== (NET.oppAcc ?? undefined)) { NET.oppAcc = q.ac || null; bot.setAccessory(typeof q.ac === 'string' ? q.ac : null); }
      if (q.g === NET.g) {
        if (q.f) { adopt(S.flags.me, q.f[NET.role]); adopt(S.flags.bot, q.f[NET.oppRole]); }
        syncRemotePieces(q.bd);
        if (q.win && q.win === NET.oppRole && S.phase !== 'end') { S.phase = 'end'; NET.lost = NET.g; NET.dirty = true; ui.end(false); sfx('chime'); }
        // tirs adverses : on les rejoue ici, c'est toi qui juges s'ils te touchent
        if (Array.isArray(q.sh)) for (const sh of q.sh) {
          if (!Array.isArray(sh) || sh.length !== 7 || !(sh[0] > NET.seenShot)) continue;
          NET.seenShot = sh[0];
          if (S.phase === 'end') continue;
          const from = new THREE.Vector3(sh[1], sh[2], sh[3]), dir = new THREE.Vector3(sh[4], sh[5], sh[6]);
          if (from.distanceTo(B.pos) < 6 && dir.lengthSq() > 0.5) { fire('bot', from, dir.normalize()); bot.shoot(); }
        }
        const st = q.st ? 1 : 0;
        const lv = typeof q.lv === 'number' ? q.lv : 3, ko = typeof q.ko === 'number' ? q.ko : 0;
        const mine = NET.lastShot != null && S.t - NET.lastShot < 3;
        if (NET.oppKo != null && ko > NET.oppKo) { if (mine) { sfx('hit'); ui.hit(); addPts(20); toast('Rival éliminé ! Il repart de chez lui.'); } }
        else if (NET.oppLv != null && lv < NET.oppLv) { bot.gesture(0.5, 'reach'); if (mine) { sfx('hit'); ui.hit(); addPts(10); } }
        NET.oppKo = ko; NET.oppLv = lv;
        B.stun = st ? 0.5 : 0;
      }
      target.fromArray(q.p);
      if (target.distanceTo(B.pos) > 8) B.pos.copy(target);
      B.pos.lerp(target, 1 - Math.exp(-dt * 12));
      const h = +q.h || 0, df = Math.atan2(Math.sin(h - B.heading), Math.cos(h - B.heading));
      B.heading += df * (1 - Math.exp(-dt * 14));
      B.speed = +q.s || 0; B.grounded = !q.a; bot.climb = q.cl | 0;
      NET.oppHook = Array.isArray(q.gk) && q.gk.length === 4 && q.gk.every(Number.isFinite) ? q.gk : null;
    }
    bot.root.position.copy(B.pos);
    bot.root.rotation.y = B.heading;
    bot.air = !B.grounded;
    bot.update(dt, B.stun > 0 ? 0 : B.speed, t);
    // le grappin du rival : sa corde se voit
    if (NET.oppHook && bot.B.hand_r) { oppRope ??= new Rope(scene); oppRope.show(bot.B.hand_r.getWorldPosition(tmp), oppHookAt.fromArray(NET.oppHook), clamp(NET.oppHook[3], 0, 1)); }
    else oppRope?.hide();
    if (NET.sendT <= 0 || NET.dirty) { NET.sendT = 1 / 15; NET.dirty = false; sendPresence(); }
  }
  function startNet(net) {
    NET = { r: net.r, role: net.role, code: net.code, g: 1, seed: net.role === 'a' ? (Math.random() * 1e9) | 0 : null, opp: null, oppRole: net.role === 'a' ? 'b' : 'a', shots: [], shotId: 0, seenShot: 0, sendT: 0, dirty: true, win: null, lastShot: null };
    NET.oppRole = null;
    bot.root.visible = false;
    B.state = 'net';
    S.phase = 'lobby';
    S.started = true;
    if (NET.seed != null) { E.reseed?.(NET.seed); nodeCache.clear(); }
    setBonuses({}, true); // le bonus se choisit quand l'adversaire arrive
    E.teleport?.(spawnSpot());
  }

  return {
    S, B, bot,
    update, playerAction, playerShoot, playerStep,
    start(level, net, opts = {}) {
      if (net) return startNet(net);
      LV = LEVELS[level] ?? LEVELS[1]; S.started = true; soloRivalSkin();
      if (opts.guide) {
        // partie guidée : le rival attend près de son drapeau, à une vingtaine de mètres
        S.guide = { step: 0 };
        E.reseed?.((Math.random() * 1e9) | 0); nodeCache.clear();
        const spot = randomStreet(R, pos.x, pos.z, 16, 24) || pos.clone().add(new THREE.Vector3(0, 0, -18));
        spot.y = world.groundAt(spot.x, spot.z, spot.y + 1, 1);
        plant('bot', spot);
        B.pos.copy(spot).add(new THREE.Vector3(1.4, 0, 0.6)); B.state = 'guide'; B.path = null;
        resetZone(); setBonuses({}, true);
        return;
      }
      E.reseed?.((Math.random() * 1e9) | 0); nodeCache.clear();
      B.pos.copy(randomStreet(R, 0, 0, 30, 40) || new THREE.Vector3(30, 0, 0)); B.state = 'plant';
      hidePlan.copy(randomStreet(R, B.pos.x, B.pos.z, 8, 26) || B.pos); goTo(hidePlan);
      resetZone(); applyBonuses();
    },
    again() {
      if (!NET) return location.reload();
      resetRound(NET.g + 1);
    },
    net: () => NET,
    netDirty: () => { if (NET) NET.dirty = true; },
    // page en arrière-plan : la boucle d'animation est arrêtée, mais on continue de détecter l'adversaire et de s'annoncer
    netTick() { if (NET && S.started) { NET.dirty = true; updateNet(0, performance.now() / 1000); } },
    useSonar, placeDecoy, autoTarget,
    carryMul: () => (S.flags.bot.carrier === 'me' ? 0.85 : 1) * S.speedMul,
    hidden: () => S.hidden,
    toggleBuild(on) { S.build.on = on ?? !S.build.on; buildPreview(); return S.build.on; },
    selectPiece(t) { if (PIECES[t]) { S.build.sel = t; S.build.on = true; buildPreview(); } },
    buildState: () => ({ on: S.build.on, sel: S.build.sel, res: S.res }),
    pieces: () => [...builder.pieces.values()].map(p => ({ ...p.sp, hp: p.hp, mine: p.mine })),
    stunned: () => S.meStun > 0,
    guide: () => S.guide,
    hookOn: () => !!S.hook,
    lives: () => S.lives,
    testHit: () => stun('me'),
    setTime: v => { S.time = v; },
    restart: () => location.reload(),
  };
}
