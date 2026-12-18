// ---------------------------------------------------------------
// Fresques de la cité : scènes peintes à l'ocre, au rouge et au bleu
// dans l'esprit des peintures rupestres du Sahara (caravanes,
// chasses, batailles, navires, la légende de la tour), frises des
// remparts, inscriptions dans une écriture inventée, et les traces
// du temps : suie, fissures, badigeons passés.
// Tout est dessiné une fois dans un atlas de 4 × 4 panneaux.
// ---------------------------------------------------------------
import * as THREE from 'three';
import { rng } from './util.js';

export const PW = 512, PH = 256;
// rôles des panneaux de l'atlas
export const FRESCO = {
  scenes: [0, 1, 2, 3, 4, 5, 6, 7],   // fresques de façade
  frieze: [8, 9, 10, 11],             // frise continue des remparts
  soot: 12, crack: 13, wash: 14, doorway: 15,
};
// coordonnées de texture d'un panneau (l'atlas est retourné : v = 1 en haut)
export function panelUV(i) {
  const c = i % 4, r = Math.floor(i / 4);
  return { u0: c / 4, u1: (c + 1) / 4, v0: 1 - (r + 1) / 4, v1: 1 - r / 4 };
}

const OCHRE = '#c27a2c', RED = '#9b2f20', BLUE = '#27497a', DARK = '#2b1c13', CREAM = '#efe1c2', SAND = '#d9b06a';

export function frescoAtlas() {
  const cv = document.createElement('canvas');
  cv.width = PW * 4; cv.height = PH * 4;
  const g = cv.getContext('2d');
  const draws = [caravan, lionHunt, battle, ship, towerLegend, feast, inscription, serpent, frieze(0), frieze(1), frieze(2), frieze(3)];
  for (let i = 0; i < 16; i++) {
    const c = i % 4, r = Math.floor(i / 4);
    g.save(); g.translate(c * PW, r * PH);
    g.beginPath(); g.rect(0, 0, PW, PH); g.clip();
    const R = rng(1000 + i * 7919);
    if (i < 12) { panel(g, R, i >= 8); draws[i](g, R); weather(g, R, i >= 8 ? 0.5 : 1); }
    else [soot, cracks, wash, doorway][i - 12](g, R);
    g.restore();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

// ---------- fond et bordures ----------
function panel(g, R, frieze) {
  // badigeon de chaux, un peu tacheté
  g.fillStyle = '#dcc49a'; g.fillRect(0, 0, PW, PH);
  for (let k = 0; k < 160; k++) {
    g.fillStyle = `rgba(${R() < 0.5 ? '160,120,70' : '255,245,225'},${0.04 + R() * 0.06})`;
    g.beginPath(); g.ellipse(R() * PW, R() * PH, 8 + R() * 40, 6 + R() * 26, R() * 3, 0, 7); g.fill();
  }
  // bandes du haut et du bas : chevrons, triangles, points
  const band = (y, h, kind, c1, c2) => {
    g.fillStyle = c1; g.fillRect(0, y, PW, h);
    g.fillStyle = c2;
    const n = frieze ? 16 : 14 + Math.floor(R() * 6), w = PW / n;
    for (let k = 0; k < n; k++) {
      const x = k * w;
      if (kind === 0) { g.beginPath(); g.moveTo(x, y + h); g.lineTo(x + w / 2, y + 2); g.lineTo(x + w, y + h); g.fill(); }
      else if (kind === 1) { g.beginPath(); g.arc(x + w / 2, y + h / 2, h * 0.28, 0, 7); g.fill(); }
      else { g.fillRect(x + w * 0.15, y + 3, w * 0.3, h - 6); g.fillRect(x + w * 0.55, y + h * 0.4, w * 0.3, h * 0.2); }
    }
  };
  const k1 = frieze ? 0 : Math.floor(R() * 3), k2 = frieze ? 2 : Math.floor(R() * 3);
  band(0, 20, k1, RED, CREAM);
  band(PH - 20, 20, k2, BLUE, SAND);
  g.fillStyle = DARK; g.fillRect(0, 20, PW, 3); g.fillRect(0, PH - 23, PW, 3);
}

// ---------- figures (silhouettes à la manière des peintures rupestres) ----------
function person(g, x, y, h, c, R, o = {}) {
  const s = h / 60;
  g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round'; g.lineWidth = 4 * s;
  // tête ronde, buste effilé, jambes en marche
  g.beginPath(); g.arc(x, y - 52 * s, 6.5 * s, 0, 7); g.fill();
  g.beginPath(); g.moveTo(x - 7 * s, y - 44 * s); g.lineTo(x + 7 * s, y - 44 * s); g.lineTo(x + 2 * s, y - 24 * s); g.lineTo(x - 2 * s, y - 24 * s); g.fill();
  const st = o.stride ?? 9;
  g.beginPath(); g.moveTo(x, y - 25 * s); g.lineTo(x - st * s, y); g.moveTo(x, y - 25 * s); g.lineTo(x + st * s, y); g.stroke();
  g.beginPath();
  if (o.arms === 'up') { g.moveTo(x - 6 * s, y - 42 * s); g.lineTo(x - 13 * s, y - 62 * s); g.moveTo(x + 6 * s, y - 42 * s); g.lineTo(x + 13 * s, y - 62 * s); }
  else { g.moveTo(x - 6 * s, y - 42 * s); g.lineTo(x - 12 * s, y - 30 * s); g.moveTo(x + 6 * s, y - 42 * s); g.lineTo(x + 14 * s, y - 34 * s); }
  g.stroke();
  if (o.spear) { g.lineWidth = 2.2 * s; g.beginPath(); g.moveTo(x + 14 * s, y - 70 * s); g.lineTo(x + 14 * s, y + 2 * s); g.stroke(); g.beginPath(); g.moveTo(x + 14 * s, y - 78 * s); g.lineTo(x + 10 * s, y - 68 * s); g.lineTo(x + 18 * s, y - 68 * s); g.fill(); }
  if (o.shield) { g.fillStyle = o.shield; g.beginPath(); g.arc(x - 9 * s, y - 36 * s, 9 * s, 0, 7); g.fill(); g.strokeStyle = DARK; g.lineWidth = 1.5 * s; g.stroke(); g.fillStyle = c; }
  if (o.jar) { g.fillStyle = OCHRE; g.beginPath(); g.ellipse(x, y - 64 * s, 6 * s, 5 * s, 0, 0, 7); g.fill(); g.fillStyle = c; }
  if (o.drum) { g.fillStyle = OCHRE; g.fillRect(x + 6 * s, y - 36 * s, 10 * s, 12 * s); g.fillStyle = c; }
}
// cheval (ou chameau) au « galop volant »
function mount(g, x, y, s, c, camel, R, rider) {
  g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round';
  g.beginPath(); g.ellipse(x, y - 30 * s, 22 * s, 8 * s, 0, 0, 7); g.fill();
  if (camel) { g.beginPath(); g.ellipse(x - 2 * s, y - 38 * s, 10 * s, 7 * s, 0, Math.PI, 0); g.fill(); }
  g.lineWidth = 5 * s;
  g.beginPath(); g.moveTo(x + 18 * s, y - 32 * s); g.lineTo(x + 28 * s, y - (camel ? 46 : 50) * s); g.stroke();
  g.beginPath(); g.ellipse(x + 32 * s, y - (camel ? 46 : 50) * s, 7 * s, 4 * s, 0.4, 0, 7); g.fill();
  g.lineWidth = 3.4 * s;
  g.beginPath();
  if (camel) { for (const dx of [-14, -8, 12, 18]) { g.moveTo(x + dx * s, y - 28 * s); g.lineTo(x + (dx + (R() - 0.5) * 6) * s, y); } }
  else { g.moveTo(x + 14 * s, y - 28 * s); g.lineTo(x + 34 * s, y - 14 * s); g.moveTo(x + 10 * s, y - 28 * s); g.lineTo(x + 28 * s, y - 10 * s); g.moveTo(x - 14 * s, y - 28 * s); g.lineTo(x - 34 * s, y - 16 * s); g.moveTo(x - 18 * s, y - 28 * s); g.lineTo(x - 36 * s, y - 12 * s); }
  g.moveTo(x - 21 * s, y - 32 * s); g.quadraticCurveTo(x - 32 * s, y - 34 * s, x - 34 * s, y - 22 * s);
  g.stroke();
  if (rider) person(g, x - 2 * s, y - (camel ? 40 : 32) * s, 40 * s, rider.c || DARK, R, { spear: rider.spear, stride: 2 });
}
function lion(g, x, y, s, c) {
  g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round';
  g.beginPath(); g.ellipse(x, y - 22 * s, 24 * s, 9 * s, 0, 0, 7); g.fill();
  g.fillStyle = OCHRE; g.beginPath(); g.arc(x - 24 * s, y - 28 * s, 13 * s, 0, 7); g.fill();
  g.fillStyle = c; g.beginPath(); g.arc(x - 26 * s, y - 28 * s, 7 * s, 0, 7); g.fill();
  g.lineWidth = 4 * s; g.beginPath();
  for (const [a, b] of [[-14, -26], [-10, -20], [14, 22], [18, 30]]) { g.moveTo(x + a * s, y - 18 * s); g.lineTo(x + b * s, y); }
  g.moveTo(x + 24 * s, y - 24 * s); g.quadraticCurveTo(x + 40 * s, y - 40 * s, x + 44 * s, y - 30 * s); g.stroke();
}
function cow(g, x, y, s, c, R) {
  g.fillStyle = c; g.strokeStyle = c; g.lineCap = 'round';
  g.beginPath(); g.ellipse(x, y - 24 * s, 22 * s, 10 * s, 0, 0, 7); g.fill();
  g.fillStyle = CREAM; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x + (R() - 0.5) * 24 * s, y - 24 * s + (R() - 0.5) * 8 * s, 4 * s, 3 * s, 0, 0, 7); g.fill(); }
  g.fillStyle = c; g.beginPath(); g.ellipse(x + 24 * s, y - 28 * s, 7 * s, 5 * s, 0.3, 0, 7); g.fill();
  g.lineWidth = 2.6 * s; g.beginPath(); g.moveTo(x + 24 * s, y - 32 * s); g.quadraticCurveTo(x + 18 * s, y - 50 * s, x + 30 * s, y - 50 * s); g.moveTo(x + 26 * s, y - 32 * s); g.quadraticCurveTo(x + 34 * s, y - 48 * s, x + 40 * s, y - 42 * s); g.stroke();
  g.lineWidth = 3.4 * s; g.beginPath(); for (const dx of [-14, -9, 12, 17]) { g.moveTo(x + dx * s, y - 20 * s); g.lineTo(x + dx * s, y); } g.stroke();
}
function sun(g, x, y, r, c) {
  g.fillStyle = c; g.strokeStyle = c; g.lineWidth = 3;
  g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.beginPath(); for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; g.moveTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3); g.lineTo(x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75); } g.stroke();
}
function waves(g, y, c, amp = 5) {
  g.strokeStyle = c; g.lineWidth = 3; g.beginPath();
  for (let x = 0; x <= PW; x += 4) g.lineTo(x, y + Math.sin(x * 0.08) * amp);
  g.stroke();
}
// écriture inventée : chaque signe combine traits, points et cercles sur une grille 3 × 3
function glyphs(g, x0, y0, w, size, c, R) {
  g.strokeStyle = c; g.fillStyle = c; g.lineWidth = size * 0.14; g.lineCap = 'round';
  let x = x0;
  while (x < x0 + w - size) {
    const n = 2 + Math.floor(R() * 3);
    for (let k = 0; k < n; k++) {
      const t = Math.floor(R() * 6), cx = x + size / 2, cy = y0 + size / 2, h = size * 0.42;
      g.beginPath();
      if (t === 0) { g.moveTo(cx, cy - h); g.lineTo(cx, cy + h); }
      else if (t === 1) { g.arc(cx, cy, h * 0.7, 0, 7); }
      else if (t === 2) { g.moveTo(cx - h, cy + h); g.lineTo(cx, cy - h); g.lineTo(cx + h, cy + h); }
      else if (t === 3) { g.moveTo(cx - h, cy - h); g.lineTo(cx + h, cy + h); g.moveTo(cx + h, cy - h); g.lineTo(cx - h, cy + h); }
      else if (t === 4) { g.moveTo(cx - h, cy); g.lineTo(cx + h, cy); g.moveTo(cx, cy - h); g.lineTo(cx, cy); }
      else { g.arc(cx, cy - h * 0.5, h * 0.22, 0, 7); g.moveTo(cx + h * 0.22, cy + h * 0.5); g.arc(cx, cy + h * 0.5, h * 0.22, 0, 7); }
      g.stroke();
      x += size * 0.95;
    }
    x += size * 0.55;
  }
}

// ---------- scènes ----------
function caravan(g, R) {
  sun(g, 440, 62, 16, RED);
  waves(g, 214, OCHRE, 4);
  for (let k = 0; k < 4; k++) mount(g, 70 + k * 110, 205, 1.05, k % 2 ? RED : OCHRE, true, R, { c: DARK });
  person(g, 470, 210, 54, BLUE, R, { spear: true });
}
function lionHunt(g, R) {
  lion(g, 380, 210, 1.3, OCHRE);
  mount(g, 160, 208, 1.2, RED, false, R, { spear: true, c: DARK });
  mount(g, 260, 196, 1.0, BLUE, false, R, { spear: true, c: DARK });
  person(g, 470, 212, 58, DARK, R, { spear: true });
}
function battle(g, R) {
  for (let k = 0; k < 4; k++) person(g, 50 + k * 42, 212 - (k % 2) * 6, 70, RED, R, { spear: true, shield: OCHRE });
  for (let k = 0; k < 4; k++) { g.save(); g.translate(PW, 0); g.scale(-1, 1); person(g, 50 + k * 42, 212 - (k % 2) * 6, 70, BLUE, R, { spear: true, shield: CREAM }); g.restore(); }
  // bannières
  for (const [x, c] of [[30, RED], [482, BLUE]]) { g.strokeStyle = DARK; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 214); g.lineTo(x, 60); g.stroke(); g.fillStyle = c; g.beginPath(); g.moveTo(x, 60); g.lineTo(x + (x < 256 ? 44 : -44), 74); g.lineTo(x, 90); g.fill(); }
  sun(g, 256, 70, 12, OCHRE);
}
function ship(g, R) {
  for (let k = 0; k < 3; k++) waves(g, 196 + k * 12, k % 2 ? BLUE : '#3c6aa0', 5);
  g.fillStyle = DARK; g.beginPath(); g.moveTo(120, 180); g.quadraticCurveTo(256, 222, 400, 180); g.lineTo(380, 196); g.quadraticCurveTo(256, 230, 140, 196); g.fill();
  g.strokeStyle = DARK; g.lineWidth = 4; g.beginPath(); g.moveTo(256, 184); g.lineTo(256, 48); g.stroke();
  g.fillStyle = CREAM; g.fillRect(196, 58, 120, 96);
  g.fillStyle = RED; for (let k = 0; k < 4; k++) g.fillRect(196, 64 + k * 24, 120, 10);
  g.strokeStyle = DARK; g.lineWidth = 2.5; g.beginPath(); for (let k = 0; k < 7; k++) { g.moveTo(160 + k * 32, 196); g.lineTo(150 + k * 32, 222); } g.stroke();
  for (let k = 0; k < 3; k++) { g.fillStyle = OCHRE; g.beginPath(); g.ellipse(60 + k * 170 + R() * 30, 226, 12, 5, 0, 0, 7); g.fill(); }
}
function towerLegend(g, R) {
  // la grande tour de guet, et l'aigle qui veille sur elle
  g.fillStyle = OCHRE; g.fillRect(226, 90, 60, 128); g.fillRect(234, 60, 44, 32); g.fillRect(240, 42, 32, 20);
  g.fillStyle = DARK; for (const y of [110, 150, 188]) g.fillRect(250, y, 12, 18);
  for (let k = 0; k < 5; k++) g.fillRect(232 + k * 10, 36, 6, 8);
  g.fillStyle = BLUE;
  g.beginPath(); g.moveTo(256, 34); g.quadraticCurveTo(190, 0, 140, 40); g.quadraticCurveTo(200, 30, 256, 46); g.quadraticCurveTo(312, 30, 372, 40); g.quadraticCurveTo(322, 0, 256, 34); g.fill();
  for (let k = 0; k < 3; k++) person(g, 70 + k * 46, 214, 56, RED, R, { arms: 'up' });
  for (let k = 0; k < 3; k++) person(g, 350 + k * 46, 214, 56, RED, R, { arms: 'up' });
}
function feast(g, R) {
  sun(g, 70, 64, 14, OCHRE);
  for (let k = 0; k < 7; k++) person(g, 110 + k * 50, 212 - (k % 2) * 10, 62, k % 3 === 0 ? BLUE : k % 3 === 1 ? RED : DARK, R, { arms: k % 2 ? 'up' : undefined, drum: k === 3, jar: k === 5 });
  for (let k = 0; k < 3; k++) { g.fillStyle = OCHRE; g.beginPath(); g.ellipse(40 + k * 16, 208, 7, 10, 0, 0, 7); g.fill(); }
}
function inscription(g, R) {
  // trois lignes d'une écriture que plus personne ne sait lire
  glyphs(g, 30, 52, 452, 30, BLUE, R);
  g.fillStyle = OCHRE; g.fillRect(30, 96, 452, 4);
  glyphs(g, 30, 112, 452, 30, RED, R);
  g.fillStyle = OCHRE; g.fillRect(30, 156, 452, 4);
  glyphs(g, 30, 172, 452, 30, DARK, R);
}
function serpent(g, R) {
  sun(g, 90, 70, 18, RED);
  g.fillStyle = CREAM; for (let k = 0; k < 14; k++) { g.beginPath(); g.arc(200 + R() * 290, 40 + R() * 70, 2 + R() * 2.5, 0, 7); g.fill(); }
  g.strokeStyle = BLUE; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath();
  for (let x = 40; x <= 470; x += 6) g.lineTo(x, 160 + Math.sin(x * 0.03) * 32);
  g.stroke();
  g.strokeStyle = OCHRE; g.lineWidth = 4; g.setLineDash([8, 10]); g.stroke(); g.setLineDash([]);
  g.fillStyle = BLUE; g.beginPath(); g.ellipse(476, 160 + Math.sin(476 * 0.03) * 32, 16, 10, 0, 0, 7); g.fill();
  person(g, 140, 214, 50, DARK, R, { arms: 'up' }); person(g, 300, 214, 50, DARK, R, { spear: true });
}
// frise des remparts : chaque tuile reste dans son cadre, on peut les aligner sans fin
function frieze(kind) {
  return (g, R) => {
    if (kind === 0) for (let k = 0; k < 3; k++) mount(g, 90 + k * 160, 206, 1.15, k % 2 ? RED : OCHRE, false, R, { spear: true, c: DARK });
    else if (kind === 1) { for (let k = 0; k < 2; k++) mount(g, 110 + k * 230, 206, 1.1, OCHRE, true, R, { c: BLUE }); person(g, 230, 212, 60, RED, R, { jar: true }); person(g, 470, 212, 60, DARK, R, { jar: true }); }
    else if (kind === 2) for (let k = 0; k < 8; k++) person(g, 40 + k * 60, 214, 68, k % 2 ? RED : BLUE, R, { spear: true, shield: k % 2 ? OCHRE : CREAM });
    else { for (let k = 0; k < 4; k++) cow(g, 70 + k * 115, 206 - (k % 2) * 8, 1.1, k % 2 ? DARK : RED, R); person(g, 488, 214, 54, BLUE, R, {}); }
  };
}

// ---------- le temps qui passe ----------
function weather(g, R, amount) {
  g.globalCompositeOperation = 'destination-out';
  // écaillures : la peinture est partie par plaques
  for (let k = 0; k < 70 * amount; k++) {
    g.fillStyle = `rgba(0,0,0,${0.35 + R() * 0.6})`;
    const x = R() * PW, y = R() * PH, r = 3 + R() * 16;
    g.beginPath(); for (let a = 0; a < 7; a++) { const ang = (a / 7) * Math.PI * 2, rr = r * (0.5 + R() * 0.7); g.lineTo(x + Math.cos(ang) * rr, y + Math.sin(ang) * rr); } g.fill();
  }
  // bords rongés : le panneau n'est plus qu'un fragment
  for (let k = 0; k < (amount < 1 ? 50 : 120); k++) {
    const side = amount < 1 ? (R() < 0.5 ? 0 : 2) : Math.floor(R() * 4), t = R(), r = (amount < 1 ? 4 : 6) + R() * R() * (amount < 1 ? 16 : 40);
    const x = side === 0 ? t * PW : side === 1 ? PW : side === 2 ? t * PW : 0, y = side === 0 ? 0 : side === 1 ? t * PH : side === 2 ? PH : t * PH;
    g.fillStyle = 'rgba(0,0,0,1)'; g.beginPath(); for (let a = 0; a < 8; a++) { const ang = (a / 8) * Math.PI * 2, rr = r * (0.4 + R() * 0.9); g.lineTo(x + Math.cos(ang) * rr * 1.4, y + Math.sin(ang) * rr); } g.fill();
  }
  // remontées d'humidité : le bas est délavé
  const grd = g.createLinearGradient(0, PH * 0.6, 0, PH);
  grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(0,0,0,0.55)');
  g.fillStyle = grd; g.fillRect(0, 0, PW, PH);
  g.globalCompositeOperation = 'source-over';
  // fissures
  g.strokeStyle = 'rgba(40,24,14,0.6)'; g.lineWidth = 1.4;
  for (let k = 0; k < 3; k++) { let x = R() * PW, y = R() * PH * 0.3; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 14; s++) { x += (R() - 0.5) * 22; y += 6 + R() * 12; g.lineTo(x, y); } g.stroke(); }
}
function soot(g, R) {
  // suie au-dessus d'une fenêtre : un panache sombre qui monte et s'efface
  for (let k = 0; k < 26; k++) {
    const f = R(), y = PH * (1 - f * 0.85), x = PW / 2 + (R() - 0.5) * 60 * (0.3 + f), r = 40 + f * 130;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(28,20,14,${0.16 * (1 - f) + 0.03})`); grd.addColorStop(1, 'rgba(28,20,14,0)');
    g.fillStyle = grd; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
}
function cracks(g, R) {
  g.strokeStyle = 'rgba(46,30,18,0.75)'; g.lineCap = 'round';
  for (let k = 0; k < 4; k++) {
    let x = PW * (0.2 + R() * 0.6), y = 10;
    g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(x, y);
    while (y < PH - 10) { x += (R() - 0.5) * 30; y += 8 + R() * 16; g.lineTo(x, y); if (R() < 0.2) { g.stroke(); g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); } }
    g.stroke();
  }
  // plâtre tombé : un éclat où l'on voit la brique crue
  g.fillStyle = 'rgba(150,96,58,0.75)';
  g.beginPath(); const cx = PW * (0.3 + R() * 0.4), cy = PH * 0.6; for (let a = 0; a < 9; a++) { const ang = (a / 9) * Math.PI * 2, r = 20 + R() * 26; g.lineTo(cx + Math.cos(ang) * r * 1.6, cy + Math.sin(ang) * r); } g.fill();
  g.strokeStyle = 'rgba(90,56,34,0.6)'; g.lineWidth = 1.5; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(cx - 30, cy - 12 + k * 12); g.lineTo(cx + 30, cy - 12 + k * 12); g.stroke(); }
}
function wash(g, R) {
  // soubassement peint autrefois en bleu, avec un liseré ocre ; il ne reste que des plaques
  g.fillStyle = 'rgba(52,92,140,0.62)'; g.fillRect(0, 40, PW, PH - 40);
  g.fillStyle = 'rgba(194,122,44,0.85)'; g.fillRect(0, 30, PW, 12);
  g.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 160; k++) { g.fillStyle = `rgba(0,0,0,${0.3 + R() * 0.7})`; const x = R() * PW, y = R() * PH, r = 4 + R() * R() * 34; g.beginPath(); for (let a = 0; a < 7; a++) { const ang = (a / 7) * Math.PI * 2, rr = r * (0.4 + R() * 0.9); g.lineTo(x + Math.cos(ang) * rr * 1.5, y + Math.sin(ang) * rr); } g.fill(); }
  g.globalCompositeOperation = 'source-over';
}
function doorway(g, R) {
  // encadrement de porte badigeonné, passé : le centre reste vide (la porte, ou l'ouverture)
  g.fillStyle = 'rgba(44,84,132,0.75)';
  g.beginPath(); g.rect(0, 0, PW, PH); g.rect(PW * 0.22, PH * 0.16, PW * 0.56, PH * 0.84); g.fill('evenodd');
  g.fillStyle = 'rgba(194,122,44,0.8)';
  g.beginPath(); g.rect(PW * 0.18, PH * 0.1, PW * 0.64, PH * 0.9); g.rect(PW * 0.22, PH * 0.16, PW * 0.56, PH * 0.84); g.fill('evenodd');
  g.fillStyle = CREAM; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(PW * (0.25 + k * 0.0625), PH * 0.06, 5, 0, 7); g.fill(); }
  g.globalCompositeOperation = 'destination-out';
  for (let k = 0; k < 80; k++) { g.fillStyle = `rgba(0,0,0,${0.3 + R() * 0.7})`; g.beginPath(); g.ellipse(R() * PW, R() * PH, 4 + R() * 22, 3 + R() * 12, R() * 3, 0, 7); g.fill(); }
  g.globalCompositeOperation = 'source-over';
}
