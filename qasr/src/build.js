import * as THREE from 'three';

// ---------------------------------------------------------------
// Constructions façon « fort » : murs, rampes, sols, portes et
// meurtrières en briques de terre crue, posés sur une grille de
// 2,4 m, en matériaux ramassés dans le monde. Chaque pièce encaisse
// quelques tirs puis s'écroule.
// ---------------------------------------------------------------
export const BW = 2.4, BH = 2.4, TH = 0.24;
export const PIECES = {
  mur: { label: 'Mur', cost: { brique: 4 }, hp: 4, icon: '▮' },
  rampe: { label: 'Rampe', cost: { bois: 4 }, hp: 3, icon: '◢' },
  sol: { label: 'Sol', cost: { bois: 3 }, hp: 3, icon: '▬' },
  porte: { label: 'Porte', cost: { brique: 2, bois: 3 }, hp: 4, icon: '⌂' },
  meur: { label: 'Meurtrière', cost: { brique: 4, bois: 1 }, hp: 4, icon: '⊟' },
};
// construction simplifiée : un mur pour se protéger, un sol pour monter ou franchir
export const ORDER = ['mur', 'sol'];
export const RES = { brique: '🧱', bois: '🪵' };
export const costText = c => Object.entries(c).map(([k, n]) => n + RES[k]).join(' ');
export const canPay = (have, c) => Object.entries(c).every(([k, n]) => (have[k] || 0) >= n);
const H = BW / 2;

// boîtes locales [x0,y0,z0,x1,y1,z1], repère : centre de la case, avant = +z
function boxesOf(t) {
  const e = H - TH; // les murs sont posés sur le bord avant de la case
  switch (t) {
    case 'mur': return [[-H, 0, e, H, BH, H]];
    case 'porte': return [[-H, 0, e, -0.55, BH, H], [0.55, 0, e, H, BH, H], [-0.55, 2.05, e, 0.55, BH, H]];
    case 'meur': return [[-H, 0, e, H, 1.15, H], [-H, 1.5, e, H, BH, H], [-H, 1.15, e, -0.45, 1.5, H], [0.45, 1.15, e, H, 1.5, H]];
    case 'sol': return [[-H, -TH, -H, H, 0, H]];
    case 'rampe': { const n = 8, b = []; for (let k = 0; k < n; k++) b.push([-H, 0, -H + (k * BW) / n, H, ((k + 1) * BH) / n, -H + ((k + 1) * BW) / n]); return b; }
  }
  return [];
}
function rot(x, z, r) { for (let i = 0; i < r; i++) [x, z] = [z, -x]; return [x, z]; }
export function worldBoxes(sp) {
  return boxesOf(sp.t).map(([x0, y0, z0, x1, y1, z1]) => {
    const [ax, az] = rot(x0, z0, sp.r), [bx, bz] = rot(x1, z1, sp.r);
    return { x0: sp.x + Math.min(ax, bx), x1: sp.x + Math.max(ax, bx), z0: sp.z + Math.min(az, bz), z1: sp.z + Math.max(az, bz), y0: sp.y + y0, y1: sp.y + y1 };
  });
}

// texture de briques crues dessinée une fois
function brickTex() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#b98a5c'; g.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 8; row++) for (let col = -1; col < 5; col++) {
    const x = col * 64 + (row % 2 ? 32 : 0), y = row * 32;
    const l = 150 + Math.random() * 40;
    g.fillStyle = `rgb(${l + 40},${l + 8},${l - 30})`;
    g.fillRect(x + 2, y + 2, 60, 28);
  }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(80,50,25,${Math.random() * 0.12})`; g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function plankTex() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) { const l = 120 + Math.random() * 40; g.fillStyle = `rgb(${l + 20},${l - 15},${l - 55})`; g.fillRect(0, i * 16, 128, 15); g.fillStyle = 'rgba(40,20,5,.5)'; g.fillRect(0, i * 16 + 15, 128, 1); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(60,30,10,${Math.random() * 0.15})`; g.fillRect(Math.random() * 128, Math.random() * 128, 6, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function createBuilder(scene, world) {
  const tex = brickTex();
  const mats = {
    me: new THREE.MeshStandardMaterial({ map: tex, color: '#fff3e2', roughness: 0.95 }),
    en: new THREE.MeshStandardMaterial({ map: tex, color: '#ffd2c0', roughness: 0.95 }),
    trimMe: new THREE.MeshStandardMaterial({ color: '#3fa7d6', roughness: 0.6, emissive: '#1a5a7a', emissiveIntensity: 0.3 }),
    trimEn: new THREE.MeshStandardMaterial({ color: '#e0553a', roughness: 0.6, emissive: '#7a2a1a', emissiveIntensity: 0.3 }),
    woodMe: new THREE.MeshStandardMaterial({ map: plankTex(), color: '#f2e6d8', roughness: 0.9 }),
    woodEn: new THREE.MeshStandardMaterial({ map: plankTex(), color: '#f6d0c0', roughness: 0.9 }),
    ghostOk: new THREE.MeshBasicMaterial({ color: '#7dffcf', transparent: true, opacity: 0.35, depthWrite: false }),
    ghostNo: new THREE.MeshBasicMaterial({ color: '#ff5a4a', transparent: true, opacity: 0.3, depthWrite: false }),
  };
  const box = new THREE.BoxGeometry(1, 1, 1);
  // UV à l'échelle du monde (1 brique ≈ 25 cm)
  function boxMesh(b, mat, cx, cz) {
    const g = box.clone();
    const sx = b.x1 - b.x0, sy = b.y1 - b.y0, sz = b.z1 - b.z0;
    const uv = g.attributes.uv, nrm = g.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      const nx = Math.abs(nrm.getX(i)), ny = Math.abs(nrm.getY(i));
      const w = nx > 0.5 ? sz : sx, h = ny > 0.5 ? sz : sy;
      uv.setXY(i, uv.getX(i) * w / 2, uv.getY(i) * h / 1);
    }
    const m = new THREE.Mesh(g, mat);
    m.scale.set(sx, sy, sz); m.position.set((b.x0 + b.x1) / 2 - cx, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2 - cz);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
  function visual(sp, mine, ghost) {
    const grp = new THREE.Group();
    grp.position.set(sp.x, 0, sp.z);
    const wooden = sp.t === 'sol' || sp.t === 'rampe';
    const mat = ghost ? mats.ghostOk : wooden ? (mine ? mats.woodMe : mats.woodEn) : mine ? mats.me : mats.en;
    if (sp.t === 'rampe') {
      // une dalle inclinée (la physique, elle, est en marches)
      const len = Math.hypot(BW, BH);
      const m = new THREE.Mesh(box, mat);
      m.scale.set(BW, TH, len);
      const [dx, dz] = rot(0, 1, sp.r);
      m.position.set(0, sp.y + BH / 2 - TH / 2, 0);
      m.rotation.order = 'YXZ'; m.rotation.y = Math.atan2(dx, dz); m.rotation.x = -Math.atan2(BH, BW);
      m.castShadow = m.receiveShadow = !ghost;
      grp.add(m);
    } else {
      for (const b of worldBoxes(sp)) grp.add(boxMesh(b, mat, sp.x, sp.z));
      if (!ghost && sp.t !== 'sol') {
        // liseré coloré en haut du mur : qui l'a construit
        const top = worldBoxes({ ...sp, t: 'mur' })[0];
        grp.add(boxMesh({ ...top, y0: top.y1 - 0.08, y1: top.y1 + 0.04 }, mine ? mats.trimMe : mats.trimEn, sp.x, sp.z));
      }
    }
    if (ghost) grp.traverse(o => { if (o.isMesh) { o.castShadow = false; o.renderOrder = 5; } });
    return grp;
  }

  const pieces = new Map(); // id -> { id, sp, mine, hp, obj, solids }
  let ghost = null, ghostKey = '';
  function place(id, sp, mine, hp) {
    const p = { id, sp, mine, hp: hp ?? PIECES[sp.t].hp, obj: visual(sp, mine, false), solids: worldBoxes(sp) };
    for (const s of p.solids) { s.piece = p; world.addSolid(s, 'build'); }
    scene.add(p.obj);
    pieces.set(id, p);
    return p;
  }
  function remove(id, fx = true) {
    const p = pieces.get(id); if (!p) return;
    world.removeSolids(p.solids);
    scene.remove(p.obj);
    pieces.delete(id);
    if (fx) debris(p);
  }
  // éclats quand une pièce tombe
  const bits = [];
  const bitGeo = new THREE.BoxGeometry(0.22, 0.14, 0.14);
  function debris(p) {
    const c = new THREE.Vector3(p.sp.x, p.sp.y + 1, p.sp.z);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(bitGeo, (p.sp.t === 'sol' || p.sp.t === 'rampe') ? mats.woodMe : p.mine ? mats.me : mats.en);
      m.position.copy(c).add(new THREE.Vector3((Math.random() - 0.5) * 2, Math.random() * 1.4 - 0.4, (Math.random() - 0.5) * 2));
      scene.add(m);
      bits.push({ m, v: new THREE.Vector3((Math.random() - 0.5) * 4, 2 + Math.random() * 3, (Math.random() - 0.5) * 4), t: 0 });
    }
  }
  function hurt(id, hp) {
    const p = pieces.get(id); if (!p) return;
    p.hp = hp; p.shake = 0.25;
    const k = Math.max(0.45, hp / PIECES[p.sp.t].hp);
    p.obj.traverse(o => { if (o.isMesh && (o.material === mats.me || o.material === mats.en || o.material === mats.woodMe || o.material === mats.woodEn || o.material.userData.dmg)) {
      if (!o.material.userData.dmg) { o.material = o.material.clone(); o.material.userData.dmg = true; }
      o.material.color.setScalar(1).multiplyScalar(k);
    } });
  }
  function update(dt) {
    for (const p of pieces.values()) if (p.shake > 0) {
      p.shake -= dt;
      p.obj.position.set(p.sp.x + (Math.random() - 0.5) * 0.06 * (p.shake > 0), 0, p.sp.z + (Math.random() - 0.5) * 0.06 * (p.shake > 0));
    }
    for (let i = bits.length - 1; i >= 0; i--) {
      const b = bits[i]; b.t += dt; b.v.y -= 14 * dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += dt * 6; b.m.rotation.z += dt * 4;
      if (b.t > 1.4) { scene.remove(b.m); bits.splice(i, 1); }
    }
  }
  function setGhost(sp, ok) {
    const key = sp ? [sp.t, sp.x, sp.y, sp.z, sp.r].join() : '';
    if (key !== ghostKey) {
      if (ghost) scene.remove(ghost);
      ghost = sp ? visual(sp, true, true) : null;
      if (ghost) scene.add(ghost);
      ghostKey = key;
    }
    if (ghost) ghost.traverse(o => { if (o.isMesh) o.material = ok ? mats.ghostOk : mats.ghostNo; });
  }
  return { pieces, place, remove, hurt, update, setGhost };
}

// la case visée : devant le joueur, alignée sur la grille, tournée vers la caméra
export function aimSpec(t, pos, yaw, world) {
  const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
  const r = ((Math.round(Math.atan2(fx, fz) / (Math.PI / 2)) % 4) + 4) % 4;
  const [dx, dz] = rot(0, 1, r);
  // la case : celle du joueur pour les murs (posés sur son bord avant), la suivante pour sol et rampe
  const ahead = t === 'sol' || t === 'rampe' ? 1.5 : 0.6;
  const x = Math.round((pos.x + dx * ahead) / BW) * BW, z = Math.round((pos.z + dz * ahead) / BW) * BW;
  let y;
  if (t === 'sol') y = Math.round(pos.y / 0.3) * 0.3;
  else {
    y = world.groundAt(x, z, pos.y + 0.5, 0.9);
    if (y < pos.y - 1.2 || y > pos.y + 0.6) y = pos.y;
  }
  return { t, x, y: Math.round(y * 100) / 100, z, r };
}
