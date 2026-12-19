import * as THREE from 'three';
import { makeTextures } from './textures.js';
import { buildWorld } from './world2.js';
import { Hero, loadScript, makeLoader, decode } from './hero.js';
import { C, houseInfo, houseCellsCached, STORY } from './city.js';
import { createGame } from './game.js';
import { OUTFITS, COLORS, normSkin, skinModel, loadGun } from './hero.js';
import { PIECES, ORDER, costText, canPay } from './build.js';
import { cfRoom } from './netcf.js';
import { wallet, BONUS, ACCESS, OUTILS, sendScore, getBoard, tabulaId } from './wallet.js';
import { Rope } from './rope.js';
import { frescoAtlas } from './fresco.js';
import { createFauna } from './fauna.js';
import { setTension, setVolume } from './audio.js';
import { initAudio, updateAudio, sfx } from './audio.js';
import { clamp, lerp, smooth } from './util.js';

const TEST = new URLSearchParams(location.search).has('test');
const $ = id => document.getElementById(id);
const DEFAULT = { well: false, door: false, garden: false, lamps: [false, false, false], figs: 0, dates: 0, water: false, a: 0.72 * Math.PI, day: 1 };

async function start(hotData) {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('qasr.v1') || '{}'); } catch (e) {}
  const state = Object.assign(structuredClone(DEFAULT), saved, hotData?.qasr || {});
  const save = () => { try { localStorage.setItem('qasr.v1', JSON.stringify(state)); } catch (e) {} };
  window.claude?.hot?.snapshot?.(() => ({ qasr: state }));

  // ---------- rendu ----------
  const canvas = $('c');
  const touch = matchMedia('(pointer: coarse)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: TEST });
  renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1500);
  scene.fog = new THREE.Fog('#cfdce6', 35, 120);

  // ---------- ciel ----------
  const skyU = {
    uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() },
    uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
    uNight: { value: 0 }, uTime: { value: 0 },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1000, 32, 16), new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec3 uTop, uHor, uSun, uSunCol; uniform float uNight, uTime; varying vec3 vDir;
      void main(){
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(uHor, uTop, pow(h, 0.5));
        if (d.y < 0.0) col = uHor * 0.92;
        float s = max(dot(d, uSun), 0.0);
        float day = 1.0 - uNight;
        col += uSunCol * (pow(s, 900.0) * 6.0 * day + pow(s, 14.0) * 0.32 + pow(s, 3.0) * 0.14 * (1.0 - h));
        float m = max(dot(d, -uSun), 0.0);
        col += vec3(0.85, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, m) * 1.4 + pow(m, 60.0) * 0.12) * uNight;
        if (uNight > 0.01 && d.y > 0.0) {
          vec3 p = d * 260.0; vec3 ip = floor(p); vec3 fp = fract(p) - 0.5;
          float r = fract(sin(dot(ip, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float star = step(0.985, r) * smoothstep(0.22, 0.0, length(fp)) * smoothstep(0.0, 0.25, d.y);
          col += vec3(star) * uNight * (0.7 + 0.3 * sin(uTime * 2.0 + r * 80.0)) * 1.4;
        }
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.frustumCulled = false;
  scene.add(sky);

  const sun = new THREE.DirectionalLight('#ffffff', 3);
  const SH = touch ? 1024 : 2048;
  sun.castShadow = true;
  sun.shadow.mapSize.set(SH, SH);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 260 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);
  const hemi = new THREE.HemisphereLight('#bcd2ee', '#c89a6a', 0.9);
  scene.add(hemi);

  // e = élévation du soleil
  const KEYS = [
    [-0.45, '#04071a', '#141a37', '#9fb3e6', 0.55, '#3e528f', '#211c26', 0.8],
    [-0.15, '#101839', '#3f416c', '#a9b8e8', 0.5, '#5561a0', '#2c2430', 0.8],
    [-0.05, '#1d2c5c', '#9a5e66', '#ff7a3d', 0.04, '#6a5f8e', '#3a2a2e', 0.55],
    [0.0, '#2c4377', '#ec8a58', '#ff7a3d', 0.8, '#8a7fa8', '#7a4a32', 0.6],
    [0.13, '#4e77b7', '#f4bf86', '#ffad62', 2.5, '#a8b5d6', '#a8744a', 0.72],
    [0.4, '#3d7bc7', '#cddbe6', '#fff0d8', 3.1, '#bcd2ee', '#c89a6a', 0.88],
    [1.01, '#2f6bbf', '#c2d6ea', '#fff6e8', 3.3, '#c0d6f0', '#c89a6a', 0.95],
  ].map(([e, top, hor, sc, si, hs, hg, hi]) => ({ e, top: new THREE.Color(top), hor: new THREE.Color(hor), sc: new THREE.Color(sc), si, hs: new THREE.Color(hs), hg: new THREE.Color(hg), hi }));
  const SUNSET = new THREE.Vector3(0.35, 0, -1).normalize();
  const sunDir = new THREE.Vector3();
  let night = 0;
  function applyTime() {
    const a = state.a;
    const e = Math.sin(a);
    sunDir.copy(SUNSET).multiplyScalar(-Math.cos(a)).add(new THREE.Vector3(0.15, e, 0)).normalize();
    let i = 0;
    while (i < KEYS.length - 2 && e > KEYS[i + 1].e) i++;
    const A = KEYS[i], B = KEYS[i + 1];
    const k = clamp((e - A.e) / (B.e - A.e), 0, 1);
    skyU.uTop.value.copy(A.top).lerp(B.top, k);
    skyU.uHor.value.copy(A.hor).lerp(B.hor, k);
    skyU.uSunCol.value.copy(A.sc).lerp(B.sc, k);
    skyU.uSun.value.copy(sunDir);
    night = 1 - smooth(-0.14, 0.03, e);
    skyU.uNight.value = night;
    sun.color.copy(skyU.uSunCol.value);
    sun.intensity = lerp(A.si, B.si, k);
    hemi.color.copy(A.hs).lerp(B.hs, k);
    hemi.groundColor.copy(A.hg).lerp(B.hg, k);
    hemi.intensity = lerp(A.hi, B.hi, k);
    scene.fog.color.copy(skyU.uHor.value).lerp(skyU.uTop.value, 0.15);
  }
  function phaseName() {
    const a = ((state.a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) / Math.PI;
    if (a < 0.1 || a > 1.93) return ['Aube', 'dawn'];
    if (a < 0.4) return ['Matin', 'sun'];
    if (a < 0.6) return ['Midi', 'sun'];
    if (a < 0.82) return ['Après-midi', 'sun'];
    if (a < 0.96) return ['Heure dorée', 'gold'];
    if (a < 1.08) return ['Crépuscule', 'dusk'];
    return ['Nuit', 'moon'];
  }

  // ---------- ressources ----------
  let player;
  let skin = normSkin(null);
  try { skin = normSkin(JSON.parse(localStorage.getItem('qasr.skin') || 'null')); } catch (e) {}
  player = await Hero.load('hero-data.js', skin);
  await loadGun().catch(() => {});
  const gunColor = sk => { const o = OUTFITS.find(x => x.id === sk.o); return COLORS[o.fam].find(c => c[0] === sk.c)?.[2] || '#2fd6e6'; };
  const bright = hex => { const c = new THREE.Color(hex); const h = {}; c.getHSL(h); return '#' + c.setHSL(h.h, Math.max(0.65, h.s), Math.max(0.55, h.l)).getHexString(); };
  player.setGun(bright(gunColor(skin)), '#7dffcf');
  player.setAccessory(wallet.get().porte);
  const kit = { door: new THREE.Group() };
  scene.add(player.root);

  const TL = new THREE.TextureLoader();
  const tex = (f, rep, srgb = true) => { const t = TL.load('tex/' + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; return t; };
  const T = makeTextures();
  const M = {
    mats: {
      plaster: new THREE.MeshStandardMaterial({ map: tex('plaster.webp'), normalMap: tex('plaster_n.webp', 1, false), normalScale: new THREE.Vector2(0.8, 0.8), roughness: 0.95, vertexColors: true }),
      stone: new THREE.MeshStandardMaterial({ map: tex('stone.webp'), normalMap: tex('stone_n.webp', 1, false), roughness: 0.95, vertexColors: true }),
      paving: new THREE.MeshStandardMaterial({ map: tex('paving.webp'), normalMap: tex('paving_n.webp', 1, false), roughness: 0.95, vertexColors: true }),
      wood: new THREE.MeshStandardMaterial({ map: T.wood, roughness: 0.85, vertexColors: true }),
      earth: new THREE.MeshStandardMaterial({ color: '#efc995', map: (() => { const t = T.sand.clone(); t.repeat.set(1, 1); t.needsUpdate = true; return t; })(), bumpMap: (() => { const t = T.sandBump.clone(); t.repeat.set(1, 1); t.needsUpdate = true; return t; })(), bumpScale: 1, roughness: 1, vertexColors: true }),
      dark: new THREE.MeshBasicMaterial({ vertexColors: true }),
      metal: new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.75, vertexColors: true }),
      cloth: new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide }),
      fresco: new THREE.MeshStandardMaterial({ map: frescoAtlas(), roughness: 0.95, vertexColors: true, transparent: true, alphaTest: 0.03, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide }),
    },
    clothColors: ['#9a2f22', '#1f3d5c', '#efe5d3', '#c8902e', '#b5532d', '#2f7f86', '#e8dcc2', '#3d5e3a'],
  };
  M.mats.cloth.userData.recomputeNormals = true;

  const ctx = {
    state, busy: false, time: 0, player, kit,
    sfx, toast,
    tween: (dur, fn, done) => tweens.push({ t: 0, dur, fn, done }),
    changed: () => { save(); renderJournal(); player.setCarry(state.water); },
  };
  const tweens = [];
  const world = buildWorld(scene, T, ctx, M);
  // les animaux arrivent un peu après, sans retarder la partie
  let fauna = null;
  setTimeout(() => createFauna({ scene, world }).then(f => { fauna = f; }).catch(() => {}), 1500);
  player.setCarry(state.water);
  $('enter').disabled = false;
  $('enter').textContent = 'Entrer';

  // ---------- poussière ----------
  const DUST = 220;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(DUST * 3);
  for (let i = 0; i < DUST; i++) { dustPos[i * 3] = (Math.random() - 0.5) * 40; dustPos[i * 3 + 1] = Math.random() * 6; dustPos[i * 3 + 2] = (Math.random() - 0.5) * 40; }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dc = document.createElement('canvas'); dc.width = dc.height = 32;
  { const g = dc.getContext('2d'); const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); }
  const dustMat = new THREE.PointsMaterial({ color: '#f3dcb4', map: new THREE.CanvasTexture(dc), size: 0.06, transparent: true, opacity: 0.5, depthWrite: false });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;
  scene.add(dust);

  // ---------- réglages ----------
  const REG0 = { sens: 1, invY: false, vol: 1, calm: false, aim: touch ? 'forte' : 'douce', vib: true };
  const reg = Object.assign({}, REG0);
  try { Object.assign(reg, JSON.parse(localStorage.getItem('qasr.reglages') || '{}')); } catch (e) {}
  const saveReg = () => { try { localStorage.setItem('qasr.reglages', JSON.stringify(reg)); } catch (e) {} setVolume(reg.vol); };
  setVolume(reg.vol);

  // ---------- astuces : chacune s'affiche une seule fois, au bon moment ----------
  let aides = {};
  try { aides = JSON.parse(localStorage.getItem('qasr.aides') || '{}'); } catch (e) {}
  const TIPS = !TEST || new URLSearchParams(location.search).has('tips');
  function tip(id, text) {
    if (aides[id] || !TIPS || game?.guide?.()) return;
    aides[id] = 1; try { localStorage.setItem('qasr.aides', JSON.stringify(aides)); } catch (e) {}
    toast('💡 ' + text, 6.5);
  }

  // ---------- sensations : arrêt sur image, secousses, vibrations ----------
  let freeze = 0, shake = 0;
  const vib = ms => { if (reg.vib && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} };
  function feel(kind, ang) {
    if (kind === 'shot') { shake = Math.max(shake, 0.18); vib(8); }
    else if (kind === 'hit') { freeze = Math.max(freeze, 0.035); shake = Math.max(shake, 0.32); vib(22); }
    else if (kind === 'hook') { shake = Math.max(shake, 0.22); vib(14); }
    else if (kind === 'hurt') { freeze = Math.max(freeze, 0.06); shake = Math.max(shake, 0.7); vib([40, 30, 40]); sfx('hurt'); hurtFx(ang); }
  }
  function hurtFx(ang) {
    const h = $('hurtFx'); h.classList.remove('on'); void h.offsetWidth; h.classList.add('on');
    if (ang == null) return;
    const el = document.createElement('div');
    el.className = 'ind dmg';
    el.style.transform = `rotate(${(-(ang - yaw - Math.PI) * 180) / Math.PI}deg)`;
    $('inds').appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }

  // ---------- joueur & caméra ----------
  const pos = new THREE.Vector3(0, 0, 5.5);
  let heading_ = Math.PI, speed = 0, vy = 0, grounded = true, sprint = false, airTime = 0, fullT = 0;
  let yaw = 0, pitch = 0.3, dist = 4.6, camDist = 4.6, lastLook = -10, camPitch = 0.3, portrait = false, distTouched = false;
  let sideK = 1; const _t2 = new THREE.Vector3(), _t3 = new THREE.Vector3(), _o = new THREE.Vector3();
  const PITCH_MIN = -0.95, PITCH_MAX = 1.2; // regard : jusqu'à ~55° vers le haut, ~70° vers le bas
  const target = new THREE.Vector3();
  const ray = new THREE.Raycaster();
  let takeoffY = 0, grabUsed = false, jumpT = -9, runJump = false;
  const aimY = () => (portrait ? 0.24 : 0.12); // hauteur du viseur (coordonnées écran, 0 = centre)
  let seatT = null, stuckT = 0, indoorK = 0, heroFade = 1, fadeModel = null;
  const fillIn = new THREE.PointLight('#ffd9a8', 0, 9, 1.4);
  // le drap du vol plané
  const glider = new THREE.Group();
  { const g = new THREE.PlaneGeometry(1.9, 1.1, 8, 4); const pa = g.attributes.position; for (let i = 0; i < pa.count; i++) pa.setZ(i, -Math.pow(pa.getX(i) / 0.95, 2) * 0.25); g.rotateX(-Math.PI / 2); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#2fd6e6', side: THREE.DoubleSide, roughness: 0.8, emissive: '#0d4a55', emissiveIntensity: 0.3 })); m.castShadow = true; glider.add(m);
    for (const x of [-0.85, 0.85]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.0, 3), new THREE.MeshBasicMaterial({ color: '#3a2a1a' })); c.position.set(x * 0.6, -0.5, 0); c.rotation.z = x > 0 ? 0.5 : -0.5; glider.add(c); } }
  glider.visible = false;
  const game = createGame({
    scene, world, player, camera, toast, sfx, pos,
    camYaw: () => yaw,
    touch,
    feel: (k, a) => feel(k, a),
    tip: (id, text) => tip(id, text),
    guideDone: () => { try { localStorage.setItem('qasr.guide', '1'); } catch (e) {} },
    autoAim: () => reg.aim === 'forte',
    pickBonus: cb => pickBonus(cb),
    climbing: () => player.climb || 0,
    ownsHook: () => wallet.has('grappin'),
    hookAt: () => hook ? [...hook.at.toArray().map(v => Math.round(v * 100) / 100), hook.phase === 'fly' ? Math.round(hook.k * 100) / 100 : 1] : null,
    skin: () => skin,
    speed: () => speed,
    reseed: sd => { world.reseed(sd, pos.x, pos.z); fauna?.reset(); },
    takeBonuses: () => wallet.take(),
    onEnd: (win, pts) => { wallet.reward(pts, win); if (win && !game.net()) sendScore(); renderWallet(); },
    ident: () => { const id = tabulaId(); return id && id.pseudo ? { uid: id.uid, ps: id.pseudo, av: id.avatar } : null; },
    tension: on => setTension(on),
    dodging: () => rollT > 0.1,
    acc: () => wallet.get().porte,
    teleport: v => { resetMoves(); pos.copy(v); vy = 0; speed = 0; camTargetY = v.y; player.sitting = false; seatT = null; },
    ui: {
      ammo: (n, k) => {
        if (n !== lastAmmo || k < 1) { lastAmmo = n; $('ammo').innerHTML = [0, 1, 2].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('') + (k < 1 ? `<b style="width:${Math.round(k * 100)}%"></b>` : ''); }
      },
      hit: () => { const c = $('crosshair'); c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit'); },
      indicator: (ang, strength) => {
        const el = document.createElement('div');
        el.className = 'ind';
        el.style.transform = `rotate(${(-(ang - yaw - Math.PI) * 180) / Math.PI}deg)`;
        el.style.opacity = strength;
        $('inds').appendChild(el);
        setTimeout(() => el.remove(), 1100);
      },
      status: t => { if (t !== lastStatus) { lastStatus = t; $('status').textContent = t; $('status').hidden = !t; } },
      compass: (ang, d) => {
        const c = $('compass');
        if (ang === null || d < 3) { c.hidden = true; return; }
        c.hidden = false;
        $('needle').style.transform = `rotate(${(-(ang - yaw - Math.PI) * 180) / Math.PI}deg)`;
        $('cdist').textContent = Math.round(d) + ' m';
      },
      end: (win, pts, guide) => {
        if (guide) {
          $('endTitle').textContent = 'Bravo !'; $('endPts').textContent = '';
          $('endText').textContent = 'Tu connais l’essentiel. Le vrai rival se cache, te cherche et tire : à toi de jouer.';
          $('again').textContent = 'Jouer contre le rival'; $('endScreen').hidden = false;
          try { sessionStorage.setItem('qasr.mode', 'solo'); } catch (e) {}
          return;
        }
        $('endTitle').textContent = win ? 'Victoire' : 'Défaite';
        setTimeout(() => { $('endPts').textContent = `+${pts || 0} points${win ? ' · +1 ★' : ''} — total ${wallet.get().pts} points, ${wallet.get().etoiles} ★`; }, 50);
        $('endText').textContent = win ? 'Tu as rapporté le drapeau rouge à ton camp.' : 'Le rival a emporté ton drapeau jusqu’au sien.';
        $('again').textContent = game.net() ? 'Revanche' : 'Rejouer';
        $('endScreen').hidden = false;
      },
      endHide: () => { $('endScreen').hidden = true; },
      timer: (left, sudden, live) => {
        const txt = sudden ? 'Mort subite' : `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
        if (txt !== lastTimer) { lastTimer = txt; $('timer').textContent = txt; $('timer').classList.toggle('hot', sudden || left < 60); }
        $('timer').hidden = !live;
      },
      alert: k => { if (k !== lastAlert) { lastAlert = k; $('alertFx').className = k || ''; } },
      hook: on => {
        if (!on && hook) endHook();
        $('grapBtn').hidden = !on;
        if (on && aides.hook === undefined) setTimeout(() => tip('hook', 'Grappin 🪝 : vise un mur ou un toit avec le viseur, puis touche 🪝. Touche encore pour lâcher.'), 2500);
      },
      gadgets: g => {
        const k = Math.round(g.sonar * 20) + '|' + g.decoy;
        if (k === lastGad) return; lastGad = k;
        $('sonarBtn').style.setProperty('--cd', g.sonar); $('sonarBtn').classList.toggle('cd', g.sonar > 0);
        $('decoyBtn').disabled = !g.decoy;
      },
      pts: n => { const el = document.createElement('div'); el.className = 'ptsPop'; el.textContent = '+' + n; $('ptsFx').appendChild(el); setTimeout(() => el.remove(), 1200); },
      shield: n => { $('shieldIco').hidden = !n; },
      zone: (show, ang, d) => {
        const z = $('zcomp');
        if (!show) { if (!z.hidden) z.hidden = true; return; }
        z.hidden = false; z.classList.toggle('in', ang == null);
        if (ang != null) $('zneedle').style.transform = `rotate(${(-(ang - yaw - Math.PI) * 180) / Math.PI}deg)`;
        const txt = ang == null ? 'dedans' : Math.round(d) + ' m';
        if (txt !== lastZone) { lastZone = txt; $('zdist').textContent = txt; }
      },
      lives: n => { const el = $('lives'); el.textContent = '❤️'.repeat(n) + '🖤'.repeat(Math.max(0, 3 - n)); el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); },
    },
  });
  let lastStatus = null, lastAmmo = -1, lastTimer = '', lastAlert = null, lastGad = '', lastZone = '';
  game.bot.setGun('#ff7a3a', '#ff3fb4');
  // ---------- construction ----------
  for (const t of ORDER) {
    const b = document.createElement('button'); b.dataset.t = t;
    b.innerHTML = `<i>${PIECES[t].icon}</i><span>${PIECES[t].label}</span><small>${costText(PIECES[t].cost)}</small>`;
    b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); game.selectPiece(t); });
    $('buildBar').appendChild(b);
  }
  let lastBuild = '';
  function renderBuild() {
    const st = game.buildState();
    const k = st.on + st.sel + st.res.brique + ',' + st.res.bois;
    if (k === lastBuild) return; lastBuild = k;
    $('buildBar').hidden = !st.on; $('buildBtn').classList.toggle('on', st.on);
    $('matCount').textContent = st.res.brique + st.res.bois;
    $('buildMat').textContent = `${st.res.brique} 🧱 · ${st.res.bois} 🪵`;
    $('buildBar').querySelectorAll('button').forEach(b => { b.classList.toggle('on', b.dataset.t === st.sel); b.classList.toggle('poor', !canPay(st.res, PIECES[b.dataset.t].cost)); });
  }
  $('again').addEventListener('click', () => { $('endScreen').hidden = true; game.again(); });

  const DUEL = true; // Qasr est devenu un jeu de duel : les quêtes du village sont rangées
  $('basket').hidden = true; $('journalBtn').hidden = true;
  if (DUEL) world.mergeScenery();

  // ---------- entrées ----------
  const input = { x: 0, y: 0 }, keys = new Set();
  let stickId = null, lookId = null, jumpQueued = false, jumpHeld = false, rollT = 0, rollCd = 0, gliding = false;
  const so = { x: 0, y: 0 }, ll = { x: 0, y: 0, t: 0 };
  // petit tutoriel des gestes (une fois)
  const tuto = { move: false, look: false };
  try { Object.assign(tuto, JSON.parse(localStorage.getItem('qasr.tuto') || '{}')); } catch (e) {}
  function tutoDone(k) { if (tuto[k]) return; tuto[k] = true; try { localStorage.setItem('qasr.tuto', JSON.stringify(tuto)); } catch (e) {} showTuto(); }
  function showTuto() { if (!touch) return; $('tutoMove').hidden = tuto.move; $('tutoLook').hidden = tuto.look; }
  const stick = $('stick'), knob = $('knob');
  const pad = $('pad');
  // zone du joystick : coin bas-gauche, visible en permanence ; tout le reste de l'écran tourne la vue
  const zoneOf = (x, y) => x < innerWidth * (portrait ? 0.5 : 0.38) && y > innerHeight * (portrait ? 0.5 : 0.4);
  const rest = { x: 0, y: 0 };
  function layoutStick() {
    rest.x = portrait ? 86 : Math.max(110, 0.13 * innerWidth); rest.y = innerHeight - (portrait ? 175 : 130);
    if (stickId === null) { stick.style.left = rest.x + 'px'; stick.style.top = rest.y + 'px'; }
  }
  let lookV = 0, lookVp = 0; // inertie de la vue
  pad.addEventListener('pointerdown', e => {
    initAudio();
    if (e.pointerType !== 'mouse' && stickId === null && zoneOf(e.clientX, e.clientY)) {
      stickId = e.pointerId; so.x = e.clientX; so.y = e.clientY;
      stick.style.left = so.x + 'px'; stick.style.top = so.y + 'px';
      stick.classList.add('on');
      tutoDone('move');
    } else if (lookId === null) {
      lookId = e.pointerId; ll.x = e.clientX; ll.y = e.clientY; ll.t = performance.now();
      lookV = lookVp = 0;
      $('lookRing').style.left = e.clientX + 'px'; $('lookRing').style.top = e.clientY + 'px'; $('lookRing').classList.add('on');
    }
    pad.setPointerCapture?.(e.pointerId);
  });
  pad.addEventListener('pointermove', e => {
    if (e.pointerId === stickId) {
      let dx = e.clientX - so.x, dy = e.clientY - so.y;
      const m = Math.hypot(dx, dy), R = 56;
      // joystick « qui suit » : si le pouce dépasse, la base le rattrape
      if (m > R * 1.6) { so.x += dx * (1 - R * 1.6 / m); so.y += dy * (1 - R * 1.6 / m); stick.style.left = so.x + 'px'; stick.style.top = so.y + 'px'; dx = e.clientX - so.x; dy = e.clientY - so.y; }
      const m2 = Math.hypot(dx, dy);
      if (m2 > R) { dx *= R / m2; dy *= R / m2; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      input.x = dx / R; input.y = -dy / R;
    } else if (e.pointerId === lookId) {
      // sensibilité rapportée à la taille de l'écran : un balayage d'une largeur ≈ un demi-tour
      const k = (e.pointerType === 'mouse' ? 0.0065 : 3.3 / Math.min(innerWidth, 900)) * reg.sens;
      const dx = e.clientX - ll.x, dy = (e.clientY - ll.y) * (reg.invY ? -1 : 1);
      yaw -= dx * k;
      pitch = clamp(pitch + dy * k * 0.7, PITCH_MIN, PITCH_MAX);
      const now = performance.now(), dtm = Math.max(8, now - (ll.t || now));
      lookV = lerp(lookV, (-dx * k) / dtm * 1000, 0.5); lookVp = lerp(lookVp, (dy * k * 0.7) / dtm * 1000, 0.5);
      ll.x = e.clientX; ll.y = e.clientY; ll.t = now;
      lastLook = ctx.time;
      if (Math.abs(dx) > 2) tutoDone('look');
      $('lookRing').style.left = e.clientX + 'px'; $('lookRing').style.top = e.clientY + 'px';
    }
  });
  const release = e => {
    if (e.pointerId === stickId) { stickId = null; input.x = input.y = 0; knob.style.transform = ''; stick.classList.remove('on'); layoutStick(); }
    if (e.pointerId === lookId) { lookId = null; $('lookRing').classList.remove('on'); if (performance.now() - (ll.t || 0) > 60) lookV = lookVp = 0; }
  };
  pad.addEventListener('pointerup', release);
  pad.addEventListener('pointercancel', release);
  pad.addEventListener('wheel', e => { distTouched = true; dist = clamp(dist + e.deltaY * 0.005, 2.5, 10); e.preventDefault(); }, { passive: false });
  addEventListener('keydown', e => {
    keys.add(e.code);
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) jumpQueued = true; jumpHeld = true; }
    if (e.code === 'KeyE' || e.code === 'Enter') { e.preventDefault(); doAction(); }
    if (e.code === 'KeyC') sitToggle();
    if (e.code === 'KeyJ' || e.code === 'Tab') { e.preventDefault(); toggleJournal(); }
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  const hold = (el, fn) => el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); initAudio(); fn(); });
  hold($('jumpBtn'), () => { jumpQueued = true; jumpHeld = true; });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) $('jumpBtn').addEventListener(ev, () => (jumpHeld = false));
  addEventListener('keyup', e => { if (e.code === 'Space') jumpHeld = false; });
  function doRoll() {
    if (hook) { endHook(); return; }
    if (wall) { endWall(); return; }
    if (rollT > 0 || rollCd > 0 || !grounded || player.sitting || ctx.busy || game.stunned()) return;
    rollT = 0.5; rollCd = 1.1; player.roll(); sfx('roll');
  }
  hold($('rollBtn'), doRoll);
  hold($('sonarBtn'), () => game.useSonar());
  hold($('decoyBtn'), () => game.placeDecoy());
  hold($('grapBtn'), () => fireHook());
  addEventListener('keydown', e => { if (e.code === 'KeyX' || e.code === 'ControlLeft') doRoll(); if (e.code === 'KeyR') game.useSonar(); if (e.code === 'KeyT') game.placeDecoy(); if (e.code === 'KeyG') fireHook(); });
  hold($('runBtn'), () => { sprint = !sprint; $('runBtn').classList.toggle('on', sprint); });
  hold($('shootBtn'), () => shoot(true));
  hold($('buildBtn'), () => { const on = game.toggleBuild(); toast(on ? 'Construction : vise un endroit et touche « Poser ».' : 'Construction rangée.'); });
  addEventListener('keydown', e => { if (e.code === 'KeyF') shoot(); if (e.code === 'KeyB') game.toggleBuild(); const n = +e.key; if (n >= 1 && n <= ORDER.length) game.selectPiece(ORDER[n - 1]); });
  let downAt = null;
  pad.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') downAt = [e.clientX, e.clientY, performance.now()]; });
  pad.addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 6 && performance.now() - downAt[2] < 300) shoot(); downAt = null; });
  function shoot(fromButton) {
    // au doigt : un appui sur Tirer vise tout seul le rival visible le plus proche
    if (fromButton && touch && reg.aim === 'forte') {
      const tg = game.autoTarget();
      if (tg) { heading_ = tg.heading; if (game.playerShoot(tg.dir, 'aucune')) feel('shot'); return; }
    }
    // sinon : vise le viseur, placé un peu au-dessus du centre (à hauteur d'homme)
    const aimRay = new THREE.Raycaster(); aimRay.setFromCamera(new THREE.Vector2(0, aimY()), camera);
    const dir = aimRay.ray.direction.clone();
    const d = rayHit(camera.position, dir, 60);
    const aim = camera.position.clone().addScaledVector(dir, Math.min(d, 60));
    const from = pos.clone().add(new THREE.Vector3(0, 1.5, 0));
    const v = aim.sub(from);
    const tt = v.length() / 30;
    v.y += 0.5 * 7 * tt * tt;
    heading_ = Math.atan2(dir.x, dir.z);
    if (game.playerShoot(v.normalize(), reg.aim)) { pitch = Math.min(PITCH_MAX, pitch + 0.015); feel('shot'); }
  }

  // jauge d'endurance, près du héros
  let lastSt = -1;
  function renderStamina() {
    const show = wall || stamina < 0.999;
    const v = Math.round(stamina * 40) / 40;
    if (v === lastSt && show === !$('stam').hidden) return;
    lastSt = v; $('stam').hidden = !show;
    $('stam').style.setProperty('--v', v); $('stam').classList.toggle('low', v < 0.25 || exhausted);
  }
  // ---------- interface ----------
  let toastTimer = 0;
  function toast(msg, dur = 3.6) {
    const t = $('toast');
    if (toastTimer > 4 && t.textContent.startsWith('💡') && !msg.startsWith('💡')) return; // une astuce reste lisible
    t.textContent = msg;
    t.classList.add('show');
    toastTimer = dur;
  }
  function renderJournal() {
    const lit = state.lamps.filter(Boolean).length;
    const rows = [
      [state.well, 'Remettre le puits en marche'],
      [state.door, 'Réparer la porte bleue'],
      [state.garden, 'Arroser le jardin (il faut de l’eau)'],
      [lit === 3, `Allumer les lampes de la place (${lit}/3)`],
      [state.figs + state.dates >= 5, `Cueillir des fruits (${Math.min(5, state.figs + state.dates)}/5)`],
    ];
    $('tasks').innerHTML = rows.map(([ok, t]) => `<li class="${ok ? 'ok' : ''}"><span></span>${t}</li>`).join('');
    $('basket').innerHTML = `<b>${state.figs}</b> figue${state.figs > 1 ? 's' : ''} · <b>${state.dates}</b> grappe${state.dates > 1 ? 's' : ''} de dattes${state.water ? ' · <b>1</b> seau d’eau' : ''}`;
    const done = rows.every(r => r[0]);
    $('jfoot').textContent = done ? 'La place respire à nouveau. La ville, elle, n’a pas de fin…' : 'Rien ne presse. Tout est facultatif. Perds-toi dans les ruelles.';
    if (done && !state.allDone) { state.allDone = true; save(); setTimeout(() => toast('La place respire à nouveau.'), 1200); }
  }
  function toggleJournal(force) { const j = $('journal'); j.hidden = !(force ?? j.hidden); }
  $('journalBtn').addEventListener('click', () => toggleJournal());
  $('jclose').addEventListener('click', () => toggleJournal(false));
  $('home').addEventListener('click', () => { pos.set(0, 0, 5.5); vy = 0; heading_ = Math.PI; yaw = 0; player.sitting = false; toggleJournal(false); toast('De retour sur la place du puits.'); });
  $('reset').addEventListener('click', () => {
    if ($('reset').dataset.armed) { try { localStorage.removeItem('qasr.v1'); } catch (e) {} location.reload(); }
    else { $('reset').dataset.armed = '1'; $('reset').textContent = 'Toucher encore pour confirmer'; }
  });
  renderJournal();

  let current = null;
  const actBtn = $('actBtn'), actBox = $('action'), actLabel = $('actLabel');
  function doAction() {
    if (current && current.game) { current.act(); return; }
    if (!current || ctx.busy) return;
    if (current.hint && current.hint()) { toast(current.hint()); return; }
    initAudio();
    current.act();
  }
  actBtn.addEventListener('click', doAction);

  // s'asseoir : sur un rebord de 35 à 70 cm devant ou derrière soi
  function findSeat() {
    let best = null, bd = 1e9;
    for (const s of world.solidsNear(pos.x, pos.z, 1.3)) {
      const hgt = s.y1 - pos.y;
      if (hgt < 0.3 || hgt > 0.75) continue;
      const cx = clamp(pos.x, s.x0, s.x1), cz = clamp(pos.z, s.z0, s.z1);
      const d = Math.hypot(cx - pos.x, cz - pos.z);
      if (d < bd && d < 1.0) { bd = d; best = { s, cx, cz }; }
    }
    return best;
  }
  function sitToggle() {
    if (player.sitting) { player.sitting = false; return; }
    if (!grounded) return;
    const f = findSeat();
    if (!f) { toast('Approche-toi d’un banc, d’une marche ou d’un muret.'); return; }
    // dos au rebord, assis sur son bord
    let nx = pos.x - f.cx, nz = pos.z - f.cz;
    const l = Math.hypot(nx, nz);
    if (l < 0.05) { nx = -Math.sin(heading_); nz = -Math.cos(heading_); } else { nx /= l; nz /= l; }
    heading_ = Math.atan2(nx, nz);
    seatT = { x: f.cx + nx * 0.42, z: f.cz + nz * 0.42 };
    player.sitting = true;
    speed = 0;
  }

  let level = 1;
  try { level = +(localStorage.getItem('qasr.level') ?? 1); } catch (e) {}
  const setLv = n => { level = n; document.querySelectorAll('#levels button').forEach((b, i) => b.classList.toggle('on', i === n)); try { localStorage.setItem('qasr.level', n); } catch (e) {} };
  document.querySelectorAll('#levels button').forEach((b, i) => b.addEventListener('click', () => setLv(i)));
  setLv(level);
  // ---------- garde-robe ----------
  const intro = { on: true };
  scene.add(fillIn, glider);
  const fill = new THREE.DirectionalLight('#ffe8cc', 0); fill.target = player.root; scene.add(fill);
  const renderSkins = () => {
    const o = OUTFITS.find(x => x.id === skin.o);
    $('outfits').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.o === skin.o));
    $('colors').innerHTML = '';
    for (const [id, label, hex] of COLORS[o.fam]) {
      const b = document.createElement('button');
      b.className = 'chip' + (id === skin.c ? ' on' : '');
      b.style.setProperty('--c', hex);
      b.title = label; b.setAttribute('aria-label', label);
      b.addEventListener('click', () => setSkin({ o: skin.o, c: id }));
      $('colors').appendChild(b);
    }
    $('skinName').textContent = o.label + ' · ' + COLORS[o.fam].find(c => c[0] === skin.c)[1];
  };
  let skinBusy = 0;
  async function setSkin(sk) {
    skin = normSkin(sk);
    try { localStorage.setItem('qasr.skin', JSON.stringify(skin)); } catch (e) {}
    renderSkins();
    const n = ++skinBusy;
    const m = await skinModel(skin);
    if (n === skinBusy) { player.setModel(m); player.setCarry(state.water); player.setGun(bright(gunColor(skin)), '#7dffcf'); }
  }
  for (const o of OUTFITS) {
    const b = document.createElement('button');
    b.textContent = o.label; b.dataset.o = o.id;
    b.addEventListener('click', () => { const fam = o.fam; const cur = COLORS[fam].find(c => c[0] === skin.c); setSkin({ o: o.id, c: cur ? skin.c : o.emb }); });
    $('outfits').appendChild(b);
  }
  renderSkins();

  // ---------- bazar et classement ----------
  function renderWallet() { const w = wallet.get(); $('walletTxt').textContent = `${w.etoiles}★ · ${w.pts}`; }
  renderWallet();
  let onPanelClose = null;
  const panel = (title, html, onClose) => { $('pTitle').textContent = title; $('pBody').innerHTML = html; $('panel').hidden = false; onPanelClose = onClose || null; };
  const closePanel = () => { $('panel').hidden = true; const f = onPanelClose; onPanelClose = null; f?.(); };
  $('pClose').addEventListener('click', closePanel);
  $('panel').addEventListener('click', e => { if (e.target.id === 'panel' && !$('panel').classList.contains('modal')) closePanel(); });
  // duel : un bonus gratuit au choix pour la manche
  let picking = null;
  function pickBonus(cb) {
    picking?.cancel();
    let done = false, left = 25;
    const ids = Object.keys(BONUS), rand = () => ids[(Math.random() * ids.length) | 0];
    const tick = setInterval(() => { left--; const el = $('pickCd'); if (el) el.textContent = `Sans choix, tirage au sort dans ${left} s.`; if (left <= 0) pick(rand(), true); }, 1000);
    const pick = (id, auto) => { if (done) return; done = true; clearInterval(tick); picking = null; onPanelClose = null; $('panel').hidden = true; $('panel').classList.remove('modal'); if (auto) toast('Bonus tiré au sort : ' + (BONUS[id] || OUTILS[id]).label); cb(id); };
    picking = { cancel() { if (done) return; done = true; clearInterval(tick); picking = null; } };
    let h = '<p style="margin:0 0 6px;opacity:.85">Un bonus gratuit pour cette manche. Ton rival en choisit un aussi. Tes bonus achetés restent pour le solo.</p>';
    const opts = { ...BONUS, ...(wallet.has('grappin') ? { grappin: OUTILS.grappin } : {}) };
    for (const [id, b] of Object.entries(opts)) h += `<div class="item"><i>${b.icon}</i><div>${b.label}<small>${b.desc}</small></div><button data-pick="${id}">Choisir</button></div>`;
    h += `<p id="pickCd" style="margin:8px 0 0;font-size:12.5px;opacity:.75">Sans choix, tirage au sort dans ${left} s.</p>`;
    panel('Ton bonus', h, () => pick(rand(), true));
    $('panel').classList.add('modal'); // un appui à côté ne ferme pas ce choix
    $('pBody').querySelectorAll('button[data-pick]').forEach(bt => bt.addEventListener('click', () => { sfx('pick'); pick(bt.dataset.pick); }));
  }
  function openShop() {
    const w = wallet.get();
    let h = `<p style="margin:0 0 6px;opacity:.85">${w.pts} points · ${w.etoiles} ★ — une victoire = 1 ★</p><div class="sect">Bonus pour ta prochaine partie</div>`;
    for (const [id, b] of Object.entries(BONUS)) h += `<div class="item"><i>${b.icon}</i><div>${b.label}${w.prochain[id] ? ` <b style="color:#ffe14a">×${w.prochain[id]}</b>` : ''}<small>${b.desc}</small></div><button data-b="${id}" ${w.pts < b.prix ? 'disabled' : ''}>${b.prix} pts</button></div>`;
    h += '<div class="sect">Outils gagnés avec les étoiles (pour toujours)</div>';
    for (const [id, o] of Object.entries(OUTILS)) {
      const own = wallet.has(id);
      h += `<div class="item"><i>${o.icon}</i><div>${o.label}<small>${o.desc}${own ? ' — à toi' : ''}</small></div><button data-o="${id}" ${own || w.etoiles < o.prix ? 'disabled' : ''}>${own ? 'Acquis' : o.prix + ' ★'}</button></div>`;
    }
    h += '<div class="sect">Accessoires (pour toujours)</div>';
    for (const [id, a] of Object.entries(ACCESS)) {
      const own = w.acc.includes(id), on = w.porte === id;
      h += `<div class="item"><i>${a.icon}</i><div>${a.label}<small>${own ? (on ? 'Porté' : 'À toi') : a.prix + ' ★'}</small></div><button data-a="${id}" class="${on ? 'on' : ''}" ${!own && w.etoiles < a.prix ? 'disabled' : ''}>${own ? (on ? 'Retirer' : 'Porter') : a.prix + ' ★'}</button></div>`;
    }
    panel('Bazar', h);
    $('pBody').querySelectorAll('button[data-b]').forEach(bt => bt.addEventListener('click', () => { if (wallet.buyBonus(bt.dataset.b)) { sfx('pick'); renderWallet(); openShop(); } }));
    $('pBody').querySelectorAll('button[data-o]').forEach(bt => bt.addEventListener('click', () => {
      if (!wallet.buyTool(bt.dataset.o)) return;
      sfx('chime'); renderWallet(); openShop();
      toast('Grappin acquis ! Il t’attend dans tes parties en solo, et parmi les bonus de duel.');
    }));
    $('pBody').querySelectorAll('button[data-a]').forEach(bt => bt.addEventListener('click', () => {
      const id = bt.dataset.a;
      if (wallet.get().acc.includes(id)) wallet.wear(id); else if (!wallet.buyAcc(id)) return;
      sfx('chime'); player.setAccessory(wallet.get().porte); renderWallet(); openShop();
    }));
  }
  $('shopBtn').addEventListener('click', () => { initAudio(); openShop(); });
  $('boardBtn').addEventListener('click', async () => {
    panel('Classement', '<p style="opacity:.8">Chargement…</p>');
    try {
      const { top, id } = await getBoard();
      let h = `<p style="margin:0 0 6px;opacity:.85;font-size:13px">Victoires vérifiées par le serveur : les duels gagnés en ligne, et le solo (10 par jour au plus).${id?.pseudo ? '' : ' Choisis un pseudo dans le forum de Tabula pour y figurer.'}</p>`;
      if (!top.length) h += '<p>Personne encore : à toi de jouer !</p>';
      for (const r of top) { const el = document.createElement('span'); el.textContent = r.pseudo; h += `<div class="rank${r.moi ? ' me' : ''}"><b>${r.rang}</b><span>${el.innerHTML}</span><span style="flex:0">${r.etoiles} ★</span></div>`; }
      $('pBody').innerHTML = h;
    } catch (e) { $('pBody').innerHTML = '<p>Classement indisponible ici. Ouvre Qasr depuis Tabula pour le voir.</p>'; }
  });

  // ---------- menu : pause, réglages, aide ----------
  let paused = false;
  const HOW = [
    ['🚩', 'Cache ton drapeau', 'Au début de la manche, plante-le où tu veux : rue, toit, maison, désert. Il s’illumine de temps en temps, alors choisis bien.'],
    ['🔎', 'Trouve celui du rival', 'Guette ses lueurs, écoute ses pas, lance le sonar 📡. À mi-partie, un cercle rouge entoure son drapeau et se resserre.'],
    ['✋', 'Vole-le, rapporte-le', 'Touche-le pour le prendre, puis ramène-le jusqu’à ton drapeau. Pendant ce temps, tout le monde te voit : file !'],
    ['🧗', 'Grimpe partout', 'Saute contre un mur en poussant le joystick : tu t’y accroches. La jauge verte, c’est ton endurance ; elle revient quand tu as les pieds au sol. La grande tour de guet se gravit palier par palier.'],
    ['🪝', 'Le grappin', 'Gagne-le au Bazar avec 3 ★. Vise un mur ou un toit, touche 🪝 : la corde te hisse. En duel, il fait partie des bonus au choix.'],
    ['🔫', 'Défends-toi', 'Trois touches et tu repars de chez toi en lâchant le drapeau. Bâtis des murs 🧱, pose un leurre 🚩, roule pour esquiver, cache-toi derrière un rideau.'],
  ];
  function openHow(back) {
    let h = '';
    for (const [i, t, d] of HOW) h += `<div class="how"><i>${i}</i><div><b>${t}</b><small>${d}</small></div></div>`;
    if (back) h += '<div class="mrow"><button class="mbtn" id="mBack">Retour</button></div>';
    panel('Comment jouer', h, back ? () => { paused = false; } : null);
    $('mBack')?.addEventListener('click', openMenu);
  }
  function openMenu() {
    const net = game.net();
    paused = !net; // en duel, la partie continue
    const seg = (k, v, l) => `<button data-set="${k}" data-v="${v}" class="${reg[k] === v ? 'on' : ''}">${l}</button>`;
    let h = `<p style="margin:0 0 8px;opacity:.8;font-size:13px">${net ? 'Le duel continue pendant que tu règles.' : 'Partie en pause.'}</p>
      <div class="mrow"><button class="mbtn big" id="mResume">Reprendre</button></div>
      <div class="sect">Réglages</div>
      <label class="set"><span>Sensibilité de la vue</span><input type="range" id="sSens" min="0.5" max="2" step="0.1" value="${reg.sens}"></label>
      <label class="set"><span>Inverser haut / bas</span><input type="checkbox" id="sInv" ${reg.invY ? 'checked' : ''}></label>
      <label class="set"><span>Volume</span><input type="range" id="sVol" min="0" max="1" step="0.05" value="${reg.vol}"></label>
      <label class="set"><span>Réduire les secousses</span><input type="checkbox" id="sCalm" ${reg.calm ? 'checked' : ''}></label>
      <label class="set"><span>Vibrations</span><input type="checkbox" id="sVib" ${reg.vib ? 'checked' : ''}></label>
      <div class="set"><span>Aide à la visée</span><div class="seg">${seg('aim', 'aucune', 'Aucune')}${seg('aim', 'douce', 'Douce')}${seg('aim', 'forte', 'Forte')}</div></div>
      <small class="note">Forte : un appui sur Tirer vise tout seul le rival visible.</small>
      <div class="sect">Aide</div>
      <div class="mrow"><button class="mbtn" id="mHow">Comment jouer</button><button class="mbtn" id="mTips">Revoir les astuces</button></div>
      <div class="mrow"><button class="mbtn" id="mGuide">Partie guidée</button><button class="mbtn warn" id="mQuit">Quitter la partie</button></div>`;
    panel('Menu', h, () => { paused = false; });
    const on = (id, ev, f) => $(id).addEventListener(ev, f);
    on('mResume', 'click', closePanel);
    on('sSens', 'input', e => { reg.sens = +e.target.value; saveReg(); });
    on('sVol', 'input', e => { reg.vol = +e.target.value; saveReg(); });
    on('sInv', 'change', e => { reg.invY = e.target.checked; saveReg(); });
    on('sCalm', 'change', e => { reg.calm = e.target.checked; saveReg(); });
    on('sVib', 'change', e => { reg.vib = e.target.checked; saveReg(); if (reg.vib) vib(30); });
    $('pBody').querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { reg[b.dataset.set] = b.dataset.v; saveReg(); $('pBody').querySelectorAll(`[data-set="${b.dataset.set}"]`).forEach(x => x.classList.toggle('on', x === b)); }));
    on('mHow', 'click', () => openHow(true));
    on('mTips', 'click', () => { aides = {}; tuto.move = tuto.look = false; try { localStorage.removeItem('qasr.aides'); localStorage.removeItem('qasr.tuto'); } catch (e) {} showTuto(); toast('Les astuces reviendront au bon moment.'); });
    on('mGuide', 'click', () => { try { sessionStorage.setItem('qasr.mode', 'guide'); } catch (e) {} location.reload(); });
    on('mQuit', 'click', () => { const b = $('mQuit'); if (b.dataset.armed) location.reload(); else { b.dataset.armed = '1'; b.textContent = 'Toucher encore'; } });
  }
  $('menuBtn').addEventListener('click', () => { initAudio(); openMenu(); });
  addEventListener('keydown', e => { if (e.code === 'Escape' && !intro.on) { if ($('panel').hidden) openMenu(); else closePanel(); } });

  // ---------- modes : solo ou duel en ligne ----------
  let mode = 'solo';
  const setMode = m => {
    mode = m;
    document.querySelectorAll('#modes button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    $('levels').hidden = m !== 'solo'; $('enter').hidden = m === 'net'; $('netbox').hidden = m !== 'net';
    $('enter').textContent = m === 'guide' ? 'Commencer (2 min)' : 'Entrer';
  };
  document.querySelectorAll('#modes button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.m)));
  let firstMode = 'solo';
  try { firstMode = sessionStorage.getItem('qasr.mode') || (localStorage.getItem('qasr.guide') ? 'solo' : 'guide'); sessionStorage.removeItem('qasr.mode'); } catch (e) {}
  setMode(firstMode);
  const go = () => {
    initAudio();
    intro.on = false;
    document.body.classList.remove('intro');
    $('intro').classList.add('gone');
    setTimeout(() => ($('intro').hidden = true), 900);
  };
  $('enter').addEventListener('click', () => { if (mode === 'guide') game.start(0, null, { guide: true }); else game.start(level); go(); $('menuBtn').hidden = false; });

  let claudeRoom = null;
  const netMsg = t => ($('netmsg').textContent = t);
  const netBtns = on => { $('create').disabled = $('join').disabled = !on; };
  netBtns(false); netMsg('Connexion au salon…');
  (async () => {
    // le salon de Claude ne sert que de secours : le serveur de Tabula relie Claude, Tabula et les liens publics
    try { claudeRoom = window.claude && typeof window.claude.use === 'function' ? await window.claude.use('room') : null; } catch (e) { claudeRoom = null; }
    netBtns(true); netMsg('Crée une salle et donne le code à ton adversaire, ou tape le sien.');
  })();
  async function openRoom(name) {
    const p = cfRoom().join(name);
    try {
      return await Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error('délai'), { code: 'injoignable' })), 6000))]);
    } catch (e) {
      p.then(r => r.leave()).catch(() => {});
      if (e?.code === 'pleine' || !claudeRoom) throw e;
      return claudeRoom.join(name);
    }
  }
  const ALPH = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  async function joinRoom(code, role) {
    netBtns(false); netMsg('Entrée dans la salle ' + code + '…');
    try {
      const r = await openRoom('qasr-' + code.toLowerCase());
      if (TEST) window.__qasr.room = r;
      try { sessionStorage.setItem('qasr.room', JSON.stringify({ code, role })); } catch (e) {}
      game.start(level, { r, role, code });
      go(); $('menuBtn').hidden = false;
      toast(role === 'a' ? `Salle ${code} créée. Donne ce code à ton adversaire.` : `Tu as rejoint la salle ${code}.`);
    } catch (e) {
      netBtns(true); netMsg(e?.code === 'pleine' ? 'Cette salle est pleine.' : 'Impossible de joindre le serveur de salles. Vérifie ta connexion et réessaie.');
    }
  }
  $('create').addEventListener('click', () => {
    let c = ''; for (let i = 0; i < 4; i++) c += ALPH[(Math.random() * ALPH.length) | 0];
    joinRoom(c, 'a');
  });
  $('code').addEventListener('input', () => { $('code').value = $('code').value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4); });
  $('join').addEventListener('click', () => {
    const c = $('code').value;
    if (c.length !== 4) { netMsg('Le code fait 4 lettres.'); return; }
    joinRoom(c, 'b');
  });
  try { const last = JSON.parse(sessionStorage.getItem('qasr.room') || 'null'); if (last?.code) $('code').value = last.code; } catch (e) {}

  showTuto();
  $('hint').textContent = touch ? 'Pouce en bas à gauche pour marcher · glisser partout ailleurs pour tourner la vue · sauter deux fois pour s’agripper aux murs' : 'ZQSD/flèches : marcher · Maj : courir · Espace : sauter (deux fois pour s’agripper) · clic : tirer · B : construire (1-5 : pièce, E : poser) · souris : regarder';

  player.onStep = s => { sfx('step', s > 3.5 ? 1.3 : s < 2.4 ? 0.5 : 1); game.playerStep(s); };

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // champ horizontal d'au moins ~56° en portrait (au lieu de 35°), ~80° en paysage
    const hf = (w < h ? 56 : 80) * Math.PI / 180;
    camera.fov = clamp(2 * Math.atan(Math.tan(hf / 2) / camera.aspect) * 180 / Math.PI, 55, 92);
    camera.updateProjectionMatrix();
    portrait = w < h;
    $('crosshair').style.top = ((1 - aimY()) / 2 * 100) + '%';
    if (!distTouched) dist = portrait ? 5.2 : 4.6;
    layoutStick();
  }
  addEventListener('resize', resize);
  resize();

  // caméra : rayon contre les volumes alentour
  function rayHit(o, dir, maxD) {
    let best = maxD;
    const list = world.solidsNear(o.x + dir.x * maxD * 0.5, o.z + dir.z * maxD * 0.5, maxD * 0.6 + 0.5);
    for (const b of list) {
      let t0 = 0, t1 = best, ok = true;
      for (const [p, v, lo, hi] of [[o.x, dir.x, b.x0 - 0.15, b.x1 + 0.15], [o.y, dir.y, b.y0, b.y1 + 0.15], [o.z, dir.z, b.z0 - 0.15, b.z1 + 0.15]]) {
        if (Math.abs(v) < 1e-8) { if (p < lo || p > hi) { ok = false; break; } continue; }
        let a = (lo - p) / v, c = (hi - p) / v;
        if (a > c) [a, c] = [c, a];
        t0 = Math.max(t0, a); t1 = Math.min(t1, c);
        if (t0 > t1) { ok = false; break; }
      }
      if (ok && t0 > 0.05 && t0 < best) best = t0;
    }
    return best;
  }

  // distance d'un point au volume solide le plus proche (boîtes de collision)
  function clearance(c) {
    let best = 9;
    for (const b of world.solidsNear(c.x, c.z, 1.4)) {
      const dx = Math.max(b.x0 - c.x, 0, c.x - b.x1), dy = Math.max(b.y0 - c.y, 0, c.y - b.y1), dz = Math.max(b.z0 - c.z, 0, c.z - b.z1);
      const d = Math.hypot(dx, dy, dz); if (d < best) best = d;
    }
    return best;
  }
  // déplacement horizontal avec collisions (cercle contre boîtes)
  const RAD = 0.3;
  function pushOut() {
    // les ânes et les chevaux ne se traversent pas
    if (fauna) for (const o of fauna.obstacles()) {
      const dx = pos.x - o.x, dz = pos.z - o.z, d = Math.hypot(dx, dz), m = o.r + RAD;
      if (d < m && d > 1e-4) { pos.x = o.x + dx / d * m; pos.z = o.z + dz / d * m; }
    }
    for (let it = 0; it < 2; it++) {
      for (const s of world.solidsNear(pos.x, pos.z, 1)) {
        // marches d'escalier : plus étroites que le corps, on les franchit (le sol suit marche par marche)
        if (s.y1 <= pos.y + (s.stair ? 0.8 : 0.42) || s.y0 >= pos.y + 1.75) continue;
        const qx = clamp(pos.x, s.x0, s.x1), qz = clamp(pos.z, s.z0, s.z1);
        let dx = pos.x - qx, dz = pos.z - qz;
        const d2 = dx * dx + dz * dz;
        if (d2 >= RAD * RAD) continue;
        if (d2 > 1e-8) { const d = Math.sqrt(d2), k = (RAD - d) / d; pos.x += dx * k; pos.z += dz * k; }
        else {
          const px = Math.min(pos.x - s.x0, s.x1 - pos.x), pz = Math.min(pos.z - s.z0, s.z1 - pos.z);
          if (px < pz) pos.x = pos.x - s.x0 < s.x1 - pos.x ? s.x0 - RAD : s.x1 + RAD;
          else pos.z = pos.z - s.z0 < s.z1 - pos.z ? s.z0 - RAD : s.z1 + RAD;
        }
      }
    }
  }

  // double saut : s'agripper au haut d'un mur devant soi et se hisser
  let climb = null;
  // ---------- escalade : on s'accroche à un mur, on grimpe tant qu'il reste de l'endurance ----------
  let wall = null, stamina = 1, exhausted = false, leap = 0;
  // le mur devant soi à la hauteur y : la boîte touchée et la normale de sa face (vers le joueur)
  function wallAt(dx, dz, y, reach = 0.62, from = pos) {
    const px = from.x + dx * reach, pz = from.z + dz * reach;
    for (const s of world.solidsNear(px, pz, 0.8)) {
      if (y < s.y0 || y > s.y1 || px < s.x0 || px > s.x1 || pz < s.z0 || pz > s.z1 || s.piece || s.post) continue;
      const ox = Math.max(s.x0 - from.x, 0, from.x - s.x1), oz = Math.max(s.z0 - from.z, 0, from.z - s.z1);
      if (ox < 0.05 && oz < 0.05) continue; // on est dedans
      // une face trop étroite (poteau, pilier) n'est pas un mur
      if ((ox >= oz ? s.z1 - s.z0 : s.x1 - s.x0) < 0.7) continue;
      return ox >= oz ? { s, nx: from.x > s.x1 ? 1 : -1, nz: 0 } : { s, nx: 0, nz: from.z > s.z1 ? 1 : -1 };
    }
    return null;
  }
  function startWall(w) {
    if (exhausted || stamina < 0.08) return false;
    wall = { nx: w.nx, nz: w.nz };
    if (w.nx) pos.x = (w.nx > 0 ? w.s.x1 : w.s.x0) + w.nx * 0.34; else pos.z = (w.nz > 0 ? w.s.z1 : w.s.z0) + w.nz * 0.34;
    heading_ = Math.atan2(-w.nx, -w.nz); vy = 0; speed = 0; gliding = false; glider.visible = false;
    player.climb = 1; sfx('wood', 0.4);
    if (aides.climb === undefined) setTimeout(() => tip('climb', 'Accroché ! Pousse le joystick pour grimper ; la jauge, c’est ton endurance. Roule pour lâcher.'), 300);
    return true;
  }
  function endWall(fallSpeed = 0) { wall = null; player.climb = 0; vy = fallSpeed; grounded = false; }
  // repartir d'ailleurs (réapparition, téléportation) : on lâche mur, rebord et grappin
  function resetMoves() { if (hook) endHook(); wall = null; climb = null; leap = 0; player.climb = 0; }
  // un sol stable sous tout le corps (pas le dessus étroit d'un parapet ou d'un créneau)
  function footing(x, z, g) {
    for (const [dx, dz] of [[0.22, 0], [-0.22, 0], [0, 0.22], [0, -0.22]]) if (Math.abs(world.groundAt(x + dx, z + dz, g + 0.3, 0) - g) > 0.12) return false;
    return true;
  }
  // où poser les pieds devant soi : le premier sol stable, entre yLo et yHi, où le corps tient en entier
  function findLanding(fx, fz, yLo, yHi, r0 = 0.55, r1 = 1.75) {
    for (let r = r0; r <= r1 + 1e-6; r += 0.15) {
      const x = pos.x + fx * r, z = pos.z + fz * r, g = world.groundAt(x, z, yHi, 0);
      if (g < yLo || g > yHi || bodyBlocked(x, g, z) || !footing(x, z, g)) continue;
      let peak = g; // le plus haut obstacle à franchir en chemin (parapet, créneaux)
      for (let k = 0.15; k < r; k += 0.15) peak = Math.max(peak, world.groundAt(pos.x + fx * k, pos.z + fz * k, yHi + 0.8, 0));
      return { x, z, y: g, peak };
    }
    return null;
  }
  // rétablissement : passer par-dessus le rebord, jusqu'à un sol où l'on tient debout
  function mantleTo(L, d = 0.6) {
    climb = { t: 0, d: d + Math.max(0, L.peak - L.y) * 0.25, x0: pos.x, z0: pos.z, y0: pos.y, x1: L.x, z1: L.z, top: L.y, peak: Math.max(L.peak, L.y) };
    endWall(); player.climb = 0; player.gesture(d); sfx('wood', 0.5);
  }
  function updateWall(dt, mx, my) {
    const fx = -wall.nx, fz = -wall.nz;                       // face au mur
    const tx = -wall.nz, tz = wall.nx;                        // le long du mur
    const camR = [Math.cos(yaw), -Math.sin(yaw)], sgn = tx * camR[0] + tz * camR[1] >= 0 ? 1 : -1;
    const up = my, side = mx * sgn, moving = Math.abs(up) + Math.abs(side) > 0.15;
    if (leap > 0) { const k = Math.min(leap, dt); leap -= k; pos.y += k * 5.2; }
    else pos.y += up * 1.6 * dt;
    // de côté, seulement si le mur continue
    if (Math.abs(side) > 0.15) { const nx = pos.x + tx * side * 1.25 * dt, nz = pos.z + tz * side * 1.25 * dt; if (wallAt(fx, fz, pos.y + 1.1, 0.62, { x: nx, z: nz })) { pos.x = nx; pos.z = nz; } }
    stamina -= dt * (leap > 0 ? 0 : moving ? 0.17 : 0.06);
    player.climb = moving || leap > 0 ? 2 : 1;
    heading_ = Math.atan2(fx, fz);
    // en haut du mur : plus rien à hauteur de poitrine, mais un rebord sous les mains
    if (!wallAt(fx, fz, pos.y + 1.25)) {
      // vraiment en haut (et pas devant une fenêtre) : plus de mur non plus au-dessus de la tête
      const L = !wallAt(fx, fz, pos.y + 1.9) && findLanding(fx, fz, pos.y - 0.6, pos.y + 2.2);
      if (L) return mantleTo(L);
      // paroi en retrait (rocher, gradins) : on suit la surface au lieu de lâcher
      const w2 = wallAt(fx, fz, pos.y + 1.25, 1.25);
      if (w2 && w2.nx === wall.nx && w2.nz === wall.nz) {
        if (w2.nx) pos.x = (w2.nx > 0 ? w2.s.x1 : w2.s.x0) + w2.nx * 0.34; else pos.z = (w2.nz > 0 ? w2.s.z1 : w2.s.z0) + w2.nz * 0.34;
        wall = w2; return;
      }
      if (!wallAt(fx, fz, pos.y + 0.4)) return endWall();     // le mur s'arrête : on lâche
    }
    // descendu jusqu'au sol
    const g = world.groundAt(pos.x, pos.z, pos.y + 0.2, 0.3);
    if (up < -0.15 && pos.y <= g + 0.05) { pos.y = g; endWall(); grounded = true; return; }
    if (pos.y < g) pos.y = g;
    if (stamina <= 0) { stamina = 0; exhausted = true; endWall(); toast('Plus d’endurance : tu lâches prise !'); }
  }
  // ---------- grappin : on vise un mur ou un toit, le crochet s'y plante, la corde nous hisse ----------
  let hook = null, hookCd = 0, lastHookCd = -1;
  const rope = new Rope(scene);
  const HOOK_CD = 5, HOOK_MAX = 28;
  function bodyBlocked(x, y, z) {
    for (const s of world.solidsNear(x, z, 0.9)) {
      if (s.y1 <= y + 0.12 || s.y0 >= y + 1.7) continue;
      const qx = clamp(x, s.x0, s.x1), qz = clamp(z, s.z0, s.z1);
      if ((x - qx) ** 2 + (z - qz) ** 2 < 0.26 * 0.26) return true;
    }
    return false;
  }
  function fireHook() {
    if (!game.hookOn()) return;
    if (hook) return endHook();
    if (hookCd > 0) { toast('Le grappin se réenroule…', 1.4); return; }
    if (climb || player.sitting || ctx.busy || game.stunned()) return;
    const aimRay = new THREE.Raycaster(); aimRay.setFromCamera(new THREE.Vector2(0, aimY()), camera);
    const dir = aimRay.ray.direction.clone();
    const d = rayHit(camera.position, dir, 45);
    const at = camera.position.clone().addScaledVector(dir, d);
    const far = at.distanceTo(new THREE.Vector3(pos.x, pos.y + 1.4, pos.z));
    let s = null;
    if (d < 45) for (const k of [0.2, 0.4, 0.7]) { const p = at.clone().addScaledVector(dir, k); s = world.solidHit(p.x, p.y, p.z); if (s) break; }
    if (s && s !== true && at.y >= s.y1 + 0.05 && s.y1 < pos.y + 0.9) s = null; // le sol ou une marche : rien à gagner
    if (!s || s === true || far > HOOK_MAX) { toast(far > HOOK_MAX && s ? 'Trop loin : le grappin porte à 28 m.' : 'Rien où accrocher : vise un mur ou un toit.', 2); sfx('roll', 0.5); return; }
    let T, top = at.y >= s.y1 + 0.05, nx = 0, nz = 0;
    if (top) T = new THREE.Vector3(clamp(at.x, s.x0 + 0.3, s.x1 - 0.3), s.y1, clamp(at.z, s.z0 + 0.3, s.z1 - 0.3));
    else {
      const f = [[Math.abs(at.x - s.x0), -1, 0], [Math.abs(at.x - s.x1), 1, 0], [Math.abs(at.z - s.z0), 0, -1], [Math.abs(at.z - s.z1), 0, 1]].sort((a, b) => a[0] - b[0])[0];
      nx = f[1]; nz = f[2];
      T = new THREE.Vector3(nx ? (nx > 0 ? s.x1 : s.x0) + nx * 0.34 : clamp(at.x, s.x0 + 0.25, s.x1 - 0.25), 0, nz ? (nz > 0 ? s.z1 : s.z0) + nz * 0.34 : clamp(at.z, s.z0 + 0.25, s.z1 - 0.25));
      T.y = Math.max(world.groundAt(T.x, T.z, at.y - 1, 0), at.y - 1.45);
    }
    if (wall) endWall();
    hook = { at, T, s, top, nx, nz, t: 0, k: 0, fly: Math.max(0.12, far / 55), phase: 'fly', v: 0 };
    hookCd = HOOK_CD; speed = 0;
    heading_ = Math.atan2(at.x - pos.x, at.z - pos.z);
    player.gesture(0.6); sfx('roll', 1.3); aides.hook = 1; try { localStorage.setItem('qasr.aides', JSON.stringify(aides)); } catch (e) {}
    if (game.net()) game.netDirty?.();
  }
  function endHook() { if (!hook) return; const pulling = hook.phase === 'pull'; hook = null; rope.hide(); if (pulling) { grounded = false; vy = 0; } if (game.net()) game.netDirty?.(); }
  function arriveHook() {
    const h = hook; hook = null; rope.hide(); vy = 0;
    if (game.net()) game.netDirty?.();
    if (h.top) {
      // sur le dessus : on glisse vers le centre de la surface jusqu'à tenir debout en entier
      const cx = (h.s.x0 + h.s.x1) / 2, cz = (h.s.z0 + h.s.z1) / 2, P = h.T.clone();
      for (let n = 0; n < 8 && (bodyBlocked(P.x, P.y, P.z) || !footing(P.x, P.z, P.y)); n++) { P.x += (cx - P.x) * 0.3; P.z += (cz - P.z) * 0.3; P.y = world.groundAt(P.x, P.z, h.s.y1 + 0.5, 0.6); }
      pos.copy(P); grounded = true; airTime = 0; player.land(false); sfx('step', 1.4); return;
    }
    const fx = -h.nx, fz = -h.nz;
    if (h.s.y1 - pos.y < 2.1 || h.s.y1 - h.at.y < 1.3) { const L = findLanding(fx, fz, pos.y - 0.6, h.s.y1 + 1.2); if (L) return mantleTo(L); }
    // accroché si bas qu'on touche terre : on reste debout au pied du mur
    if (pos.y - world.groundAt(pos.x, pos.z, pos.y + 0.3, 0.45) < 0.4) { grounded = false; return; }
    stamina = Math.max(stamina, 0.45); exhausted = false;
    if (!startWall({ s: h.s, nx: h.nx, nz: h.nz })) grounded = false;
  }
  function updateHook(dt) {
    if (game.stunned()) return endHook();
    hook.t += dt;
    if (hook.phase === 'fly') {
      hook.k = Math.min(1, hook.t / hook.fly);
      if (hook.k >= 1) { hook.phase = 'pull'; hook.t0 = hook.t; hook.v = 7; grounded = false; sfx('wood', 0.9); feel('hook'); if (game.net()) game.netDirty?.(); }
      return;
    }
    hook.v = Math.min(18, hook.v + dt * 32);
    const T = hook.T, dx = T.x - pos.x, dy = T.y - pos.y, dz = T.z - pos.z, d = Math.hypot(dx, dy, dz);
    if (Math.hypot(dx, dz) > 0.3) heading_ = Math.atan2(dx, dz);
    if (d < 0.2) return arriveHook();
    if (hook.t - hook.t0 > 4) return endHook();
    const st = Math.min(d, hook.v * dt), nx = pos.x + dx / d * st, ny = pos.y + dy / d * st, nz = pos.z + dz / d * st;
    if (!bodyBlocked(nx, ny, nz)) pos.set(nx, ny, nz);
    else if (!bodyBlocked(pos.x, pos.y + st, pos.z)) pos.y += st;   // la corde tire vers le haut, le long du mur
    else if (d < 1.2) arriveHook();
    else endHook();
  }

  function tryGrab() {
    const fx = Math.sin(heading_), fz = Math.cos(heading_);
    const L = findLanding(fx, fz, pos.y + 0.3, pos.y + 1.9, 0.55, 1.4);
    if (L && L.y - takeoffY >= 0.5) { mantleTo(L, 0.75); return true; }
    // pas de rebord à portée : on s'accroche au mur
    const w = wallAt(fx, fz, pos.y + 1.1) || wallAt(fx, fz, pos.y + 0.6);
    return w ? startWall(w) : false;
  }

  // ---------- boucle ----------
  let lastSave = 0, lastPhase = '';
  function update(dt) {
    const realDt = dt;
    if (freeze > 0) { freeze -= dt; dt = 0; }
    ctx.time += dt;
    const t = ctx.time;
    // toujours de jour : le soleil va lentement du matin à l'heure dorée, puis revient
    state.dayT = (state.dayT || 0) + dt;
    state.a = Math.PI * (0.3 + 0.55 * (0.5 - 0.5 * Math.cos((state.dayT / 1200) * Math.PI * 2 + 2.2)));
    applyTime();
    skyU.uTime.value = t;

    // entrées
    let mx = input.x, my = input.y;
    if (keys.has('KeyW') || keys.has('ArrowUp')) my += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) my -= 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) mx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) mx += 1;
    const mag = Math.min(1, Math.hypot(mx, my));
    const kb = keys.size > 0 && stickId === null;
    let targetSpeed = 0, vx = 0, vz = 0;
    if (mag > 0.1 && !ctx.busy && !game.stunned()) {
      if (hook) { const pulling = hook.phase === 'pull'; endHook(); if (pulling) vy = 4.5; }
      else if (player.sitting) { player.sitting = false; seatT = null; }
      const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
      vx = fx * my + rx * mx; vz = fz * my + rz * mx;
      const l = Math.hypot(vx, vz); vx /= l; vz /= l;
      // course automatique : joystick poussé à fond un instant
      fullT = !kb && mag > 0.93 ? fullT + dt : 0;
      const run = sprint || fullT > 0.45 || keys.has('ShiftLeft') || keys.has('ShiftRight');
      targetSpeed = (run ? 6.3 : kb ? 2.9 : lerp(1.2, 3.8, smooth(0.1, 0.95, mag))) * game.carryMul();
      const hd = Math.atan2(vx, vz);
      let diff = Math.atan2(Math.sin(hd - heading_), Math.cos(hd - heading_));
      heading_ += diff * (1 - Math.exp(-dt * (grounded ? 12 : 5)));
      if (t - lastLook > 2 && my > 0.2 && Math.abs(mx) < 0.8 && lookId === null) {
        let dy = heading_ + Math.PI - yaw;
        dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        yaw += dy * (1 - Math.exp(-dt * 1.1 * mag * (1 - Math.abs(mx) * 0.6)));
      }
    }
    speed = lerp(speed, targetSpeed, 1 - Math.exp(-dt * (grounded ? 9 : 2)));
    if (TEST && window.__qasr && window.__qasr.forceSpeed !== undefined) speed = window.__qasr.forceSpeed;
    if (hook) updateHook(dt);
    else if (wall) { if (game.stunned()) endWall(); else updateWall(dt, mx, my); }
    else if (climb) {} else if (mag > 0.1 && !ctx.busy && !game.stunned()) { pos.x += vx * speed * dt; pos.z += vz * speed * dt; }
    else if (!grounded) { pos.x += Math.sin(heading_) * speed * dt; pos.z += Math.cos(heading_) * speed * dt; }

    // assis : on glisse vers le siège
    if (player.sitting && seatT) { pos.x = lerp(pos.x, seatT.x, 1 - Math.exp(-dt * 10)); pos.z = lerp(pos.z, seatT.z, 1 - Math.exp(-dt * 10)); }
    else if (!climb && !wall && !hook) pushOut();

    // saut et gravité
    if (jumpQueued) {
      jumpQueued = false;
      if (player.sitting) { player.sitting = false; seatT = null; }
      else if (grounded && !ctx.busy && !game.stunned()) { vy = 6.6; grounded = false; jumpT = ctx.time; runJump = speed > 5; player.jump(); sfx('step', 1.6); if (aides.grab === undefined && ctx.time > 20) setTimeout(() => tip('grab', 'Saute vers un mur en poussant le joystick : tu t’y accroches, puis tu grimpes.'), 900); }
      else if (wall) { if (stamina > 0.15 && leap <= 0) { leap = 0.25; stamina -= 0.18; player.climb = 2; sfx('step', 1.3); } }
      else if (!grounded && !climb && !grabUsed) {
        grabUsed = true;
        // double saut en pleine course, sans rebord à saisir : grand saut et salto avant
        if (!tryGrab() && runJump && ctx.time - jumpT < 0.6 && !game.stunned()) { vy = 10.5; speed = Math.max(speed, 6.8); player.flip(0.75); sfx('roll', 1.2); feel?.('hook'); }
      }
    }
    // en l'air en poussant vers un mur : on s'y accroche (sauter sur un mur = s'agripper)
    if (!wall && !climb && !hook && !grounded && airTime > 0.12 && vy < 3 && mag > 0.5 && !game.stunned()) {
      const hx = Math.sin(heading_), hz = Math.cos(heading_);
      if (vx * hx + vz * hz > 0.6) { const w = wallAt(hx, hz, pos.y + 1.1, 0.5) || wallAt(hx, hz, pos.y + 1.1, 1.1) || wallAt(hx, hz, pos.y + 0.6, 1.1); if (w && Math.max(w.s.y1, world.groundAt(pos.x + hx * 1.2, pos.z + hz * 1.2, pos.y, 12)) - pos.y > 1.6) startWall(w); } // la hauteur de toute la paroi (rocher en gradins compris)
    }
    // endurance : elle revient au sol
    if (grounded && !wall) { stamina = Math.min(1, stamina + dt * 0.45); if (stamina > 0.35) exhausted = false; }
    if (climb) {
      climb.t += dt;
      const k = Math.min(1, climb.t / climb.d);
      const fw = smooth(0.45, 1, k), pk = Math.max(climb.peak ?? climb.top, climb.top);
      pos.x = lerp(climb.x0, climb.x1, fw); pos.z = lerp(climb.z0, climb.z1, fw);
      // au-dessus du plus haut obstacle (parapet, créneaux) avant d'avancer, puis on se pose
      pos.y = pk > climb.top + 0.05 ? (k < 0.55 ? lerp(climb.y0, pk + 0.12, smooth(0, 0.55, k)) : lerp(pk + 0.12, climb.top, smooth(0.7, 1, k)))
        : lerp(climb.y0, climb.top, smooth(0, 0.6, k)) + Math.sin(Math.PI * fw) * 0.12;
      vy = 0;
      if (k >= 1) { pos.set(climb.x1, climb.top, climb.z1); climb = null; grounded = true; airTime = 0; player.land(false); }
    }
    if (grounded && !wall) { takeoffY = pos.y; grabUsed = false; }
    // roulade : un élan court dans la direction du héros (on esquive les tirs au milieu)
    rollCd = Math.max(0, rollCd - dt);
    if (rollT > 0) { rollT -= dt; const k = 7 * Math.min(1, rollT / 0.25 + 0.3); pos.x += Math.sin(heading_) * k * dt; pos.z += Math.cos(heading_) * k * dt; pushOut(); }
    // vol plané : saut maintenu en l'air, le drap du héros freine la chute
    const glide = !grounded && !climb && !wall && !hook && jumpHeld && vy < 0 && airTime > 0.25 && !game.stunned();
    if (glide) { vy = Math.max(vy, -2.3); if (mag <= 0.1) { pos.x += Math.sin(heading_) * 3.5 * dt; pos.z += Math.cos(heading_) * 3.5 * dt; } }
    if (glide !== gliding) { gliding = glide; glider.visible = glide; if (glide) sfx('roll', 0.6); }
    if (!grounded && !climb && airTime > 0.75 && !gliding && aides.grab) tip('plane', 'Maintiens Saut en l’air pour planer avec ton drap.');
    if (gliding) { glider.position.copy(pos).add(new THREE.Vector3(0, 2.25, 0)); glider.rotation.y = heading_; glider.children[0].rotation.z = Math.sin(t * 8) * 0.04; }
    // coincé dans un volume (chute à travers un toit, bord de chunk…) : on remonte sur le dessus
    if (!climb && !wall && !hook && world.blockedAt(pos.x, pos.z, pos.y)) {
      stuckT += dt;
      if (stuckT > 0.35) { const e = world.escape(pos.x, pos.z, pos.y); if (e) { pos.set(e.x, e.y, e.z); vy = 0; camTargetY = e.y; } stuckT = 0; }
    } else stuckT = 0;
    const ground = world.groundAt(pos.x, pos.z, pos.y, grounded ? 0.45 : 0.05);
    if (!climb && !wall && !hook) { vy -= 19 * dt; pos.y += vy * dt; }
    if (climb || wall || hook) { /* hisse, escalade ou grappin en cours */ }
    else if (pos.y <= ground) {
      if (!grounded) { player.land(airTime > 0.55); if (airTime > 0.3) sfx('step', 1.8); }
      pos.y = ground; vy = 0; grounded = true; airTime = 0;
    } else if (grounded && pos.y - ground < 0.45 && vy <= 0) {
      pos.y = ground; vy = 0;
    } else { grounded = false; airTime += dt; }
    if (pos.y < -20) { pos.set(0, 0, 5.5); vy = 0; }
    player.air = (!grounded && airTime > 0.12 && !climb && !wall) || hook?.phase === 'pull';
    hookCd = Math.max(0, hookCd - dt);
    const hc = Math.round(hookCd / HOOK_CD * 20) / 20;
    if (hc !== lastHookCd) { lastHookCd = hc; $('grapBtn').style.setProperty('--cd', hc); $('grapBtn').classList.toggle('cd', hc > 0); $('grapBtn').classList.toggle('on', !!hook); }
    renderStamina();

    player.root.position.copy(pos);
    player.root.rotation.y = heading_;
    player.update(dt, player.sitting ? 0 : speed, t);
    fauna?.update(dt, t, pos);
    if (hook && player.B.hand_r) rope.show(player.B.hand_r.getWorldPosition(new THREE.Vector3()), hook.at, hook.phase === 'fly' ? hook.k : 1);
    world.streamAround(pos.x, pos.z);

    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      tw.t += dt;
      const k = Math.min(1, tw.t / tw.dur);
      tw.fn(k);
      if (k >= 1) { tweens.splice(i, 1); tw.done?.(); }
    }
    world.update(dt, t, night);
    game.update(dt, t);
    renderBuild();

    // caméra
    if (lookId === null && (lookV || lookVp)) { // inertie après un balayage
      yaw += lookV * dt; pitch = clamp(pitch + lookVp * dt, PITCH_MIN, PITCH_MAX); lastLook = t;
      const f = Math.exp(-dt * 7); lookV *= f; lookVp *= f; if (Math.abs(lookV) < 0.02) lookV = 0; if (Math.abs(lookVp) < 0.02) lookVp = 0;
    }
    camTargetY = lerp(camTargetY ?? pos.y, pos.y, 1 - Math.exp(-dt * 10));
    // sous un plafond ? caméra d'épaule plus proche, pas de vue plongeante, lumière d'appoint
    // (un auvent à 2,6 m compte : on cherche un plafond de 2 à 3,6 m au-dessus des pieds)
    let roof = false; for (let hy = 2.0; hy <= 3.6 && !roof; hy += 0.2) roof = world.solidAt(pos.x, pos.y + hy, pos.z);
    indoorK = lerp(indoorK, roof ? 1 : 0, 1 - Math.exp(-dt * 4));
    // point visé : au-dessus de l'épaule ; s'il frôle un mur ou un poteau, il glisse en douceur vers la tête
    const side = lerp(portrait ? 0.32 : 0.55, 0.42, indoorK);
    _t2.set(pos.x + Math.cos(yaw) * side, camTargetY + lerp(1.55, 1.45, indoorK), pos.z - Math.sin(yaw) * side);
    sideK = lerp(sideK, clearance(_t2) < 0.3 ? 0 : 1, 1 - Math.exp(-dt * 8));
    target.set(pos.x + Math.cos(yaw) * side * sideK, camTargetY + lerp(1.55, 1.45, indoorK), pos.z - Math.sin(yaw) * side * sideK);
    for (let k = 0; k < 4 && clearance(target) < 0.3; k++) target.y -= 0.15; // plafond juste au-dessus (auvent) : on vise un peu plus bas
    const dWant = lerp(dist, 2.3, indoorK);
    // la caméra tourne autour du héros entre ces deux angles ; au-delà, elle s'incline sur place :
    // le joueur garde toujours la main sur la direction du regard (viser haut, viser bas)
    const orbitMin = -0.4, orbitMax = lerp(1.2, 0.45, indoorK);
    const orbit = clamp(pitch, orbitMin, orbitMax);
    camPitch = lerp(camPitch, orbit, 1 - Math.exp(-dt * 12));
    const off = new THREE.Vector3(Math.sin(yaw) * Math.cos(camPitch), Math.sin(camPitch), Math.cos(yaw) * Math.cos(camPitch));
    // bras de caméra : le rayon central et deux rayons de côté (la caméra a une largeur) ; un rayon
    // qui partirait de l'intérieur d'un mur est ignoré
    const camRight = _t3.set(Math.cos(yaw), 0, -Math.sin(yaw));
    let hd = dWant;
    for (const [a, b2] of [[0, 0], [0.16, 0], [-0.16, 0], [0, 0.14], [0, -0.14]]) {
      _o.copy(target).addScaledVector(camRight, a); _o.y += b2;
      if ((a || b2) && clearance(_o) < 0.05) continue;
      ray.set(_o, off); ray.far = hd; const h = ray.intersectObjects(world.occluders, false)[0];
      hd = Math.min(hd, h ? h.distance : hd, rayHit(_o, off, hd));
    }
    const want = hd < dWant ? Math.max(0.3, hd - 0.25) : dWant;
    camDist = want < camDist ? want : lerp(camDist, want, 1 - Math.exp(-dt * 3));
    // jamais sous le sol (regard vers le haut) ni collée dans un mur, un toit ou un poteau
    const camAt = d => _o.copy(target).addScaledVector(off, d);
    for (let n = 0; n < 20 && camDist > 0.15; n++) {
      const c = camAt(camDist);
      if (clearance(c) >= 0.2 && c.y >= world.groundAt(c.x, c.z, c.y, 0.3) + 0.25) break;
      camDist = Math.max(0.15, camDist - 0.2);
    }
    fillIn.intensity = 1.6 * indoorK; fillIn.position.set(pos.x, pos.y + 2.0, pos.z);
    // héros transparent quand la caméra est collée à lui
    const fade = smooth(0.5, 1.1, camDist);
    if (Math.abs(fade - heroFade) > 0.02 || fadeModel !== player.model) { heroFade = fade; fadeModel = player.model; player.setFade(fade); }
    camera.position.copy(target).addScaledVector(off, camDist);
    camera.lookAt(target);
    // au-delà des angles d'orbite, la caméra s'incline : on regarde vraiment en haut (ou en bas)
    if (!intro.on) camera.rotateX(camPitch - pitch);
    // secousse : forte au début, s'éteint vite (moins forte si « réduire les secousses »)
    shake = Math.max(0, shake - realDt * 2.4);
    if (shake > 0 && !intro.on) {
      const k = shake * shake * (reg.calm ? 0.15 : 1);
      camera.position.x += (Math.random() - 0.5) * 0.35 * k; camera.position.y += (Math.random() - 0.5) * 0.35 * k;
      camera.rotateZ((Math.random() - 0.5) * 0.04 * k);
    }
    if (intro.on) {
      // vitrine : le voyageur face au soleil, la caméra de son côté
      const sx = sunDir.x, sz = sunDir.z, sl = Math.hypot(sx, sz) || 1;
      const ca = Math.atan2(sx / sl, sz / sl) + 0.35;
      const portrait = innerWidth < innerHeight;
      const cd = portrait ? 4.1 : 3.6;
      camera.position.set(pos.x + Math.sin(ca) * cd, pos.y + 1.25, pos.z + Math.cos(ca) * cd);
      camera.lookAt(pos.x, pos.y + (portrait ? 0.3 : 0.75), pos.z);
      heading_ = ca + Math.sin(t * 0.45) * 0.8;
      fill.intensity = 2.4; fill.position.copy(camera.position).add(new THREE.Vector3(0, 1.5, 0));
    } else if (fill.intensity) fill.intensity = 0;
    sky.position.copy(camera.position);

    const ld = sunDir.clone();
    if (ld.y < 0) ld.negate();
    ld.y = Math.max(ld.y, 0.08);
    sun.position.copy(pos).addScaledVector(ld.normalize(), 120);
    sun.target.position.copy(pos);

    const dp = dustGeo.attributes.position.array;
    for (let i = 0; i < DUST; i++) {
      const j = i * 3;
      dp[j] += dt * (1.2 + Math.sin(t + i) * 0.4);
      dp[j + 1] += Math.sin(t * 1.3 + i * 0.7) * dt * 0.15;
      dp[j + 2] += dt * 0.3;
      for (const [c, o] of [[0, pos.x], [2, pos.z]]) { if (dp[j + c] - o > 20) dp[j + c] -= 40; if (dp[j + c] - o < -20) dp[j + c] += 40; }
      if (dp[j + 1] - pos.y > 7) dp[j + 1] -= 7; if (dp[j + 1] - pos.y < 0) dp[j + 1] += 7;
    }
    dustGeo.attributes.position.needsUpdate = true;
    dustMat.opacity = 0.45 * (1 - night * 0.7);

    // interaction la plus proche
    let best = null, bdist = 1e9;
    for (const it of DUEL ? [] : world.interactables) {
      if (!it.available()) continue;
      const d = Math.hypot(it.pos.x - pos.x, it.pos.z - pos.z);
      if (d < it.r && d < bdist && Math.abs((it.pos.y || 0) - pos.y) < 2.5) { bdist = d; best = it; }
    }
    if (ctx.busy) best = null;
    const ga = game.playerAction();
    if (ga) best = { game: true, label: () => ga.label, act: ga.act, available: () => true };
    current = best;
    if (current) {
      const hint = current.hint && current.hint();
      actLabel.textContent = hint || current.label();
      actBox.classList.toggle('muted', !!hint);
      actBox.hidden = false;
    } else actBox.hidden = true;

    const [pn, icon] = phaseName();
    if (pn !== lastPhase) { lastPhase = pn; $('phase').textContent = pn; $('sunIcon').className = icon; }
    if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) $('toast').classList.remove('show'); }
    if (t - lastSave > 10) { lastSave = t; state.px = pos.x; state.py = pos.y; state.pz = pos.z; save(); }
    updateAudio(t, night);
  }
  let camTargetY = null, seatCache = { t: -1, v: null };
  function findSeatCached(t) { if (t - seatCache.t > 0.25) seatCache = { t, v: findSeat() }; return seatCache.v; }

  applyTime();
  if (TEST) {
    window.__qasr = {
      THREE, scene, camera, pos, camState: () => ({ camDist, camPitch, dist, yaw, pitch }),
      state, world, player, game, join: (c, r) => joinRoom(c, r),
      set(o) {
        if (o.a !== undefined) state.a = o.a;
        if (o.x !== undefined) { resetMoves(); pos.x = o.x; pos.z = o.z; if (o.y !== undefined) pos.y = o.y; else pos.y = world.groundAt(o.x, o.z, 50, 0); camTargetY = pos.y; }
        if (o.h !== undefined) heading_ = o.h;
        if (o.yaw !== undefined) yaw = o.yaw;
        if (o.pitch !== undefined) pitch = o.pitch;
        if (o.dist !== undefined) { dist = camDist = o.dist; }
        if (o.state) { Object.assign(state, o.state); world.applyState(); ctx.changed(); }
        if (o.speed !== undefined) this.forceSpeed = o.speed;
        if (o.sit) sitToggle();
        if (o.jump) jumpQueued = true;
        if (o.jumpHeld !== undefined) jumpHeld = o.jumpHeld;
        if (o.gesture) player.gesture(o.gesture);
        if (o.shoot) shoot(o.shoot === 'auto');
        if (o.act) doAction();
        if (o.keys) { keys.clear(); o.keys.forEach(k => keys.add(k)); }
      },
      act() { doAction(); },
      findHollow(minSt = 2) {
        const out = [];
        for (let I = -6; I <= 6; I++) for (let J = -6; J <= 6; J++) {
          const k = I + ',' + J, inf = houseInfo(k); if (!inf.hollow || inf.stories < minSt) continue;
          const R = houseCellsCached(k).find(r => r.core); if (!R || R.i1 - R.i0 < 1 || R.j1 - R.j0 < 1) continue;
          out.push({ k, st: inf.stories, x0: R.i0 * C - C / 2, x1: (R.i1 + 1) * C - C / 2, z0: R.j0 * C - C / 2, z1: (R.j1 + 1) * C - C / 2, base: inf.lv * 1.5 });
        }
        return out;
      },
      fauna: () => fauna, rope: () => rope, fireHook: () => fireHook(), hookState: () => hook ? { phase: hook.phase, top: hook.top, k: hook.k, at: hook.at.toArray().map(v => +v.toFixed(1)) } : null, hookOn: () => game.hookOn(), hookCd: () => hookCd,
      climbState: () => ({ wall: !!wall, stamina: +stamina.toFixed(2), exhausted, climb: !!climb }),
      step(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) update(dt); renderer.render(scene, camera); },
      tick(n = 1, dt = 1 / 60) { for (let i = 0; i < n; i++) update(dt); },
      info() { return { bot: game.B.pos.toArray().map(v => +v.toFixed(1)), bstate: game.B.state, phase: game.S.phase, status: $('status').textContent, info: renderer.info.render, label: actLabel.textContent, hidden: actBox.hidden, pos: pos.toArray().map(v => +v.toFixed(2)), grounded, chunks: world.chunks.size, stun: game.S.meStun, flags: Object.fromEntries(Object.entries(game.S.flags).map(([k, f]) => [k, { v: f.v, c: f.carrier, at: f.at && f.at.toArray().map(v => +v.toFixed(1)), b: !!f.base }])), toast: $('toast').textContent, end: !$('endScreen').hidden && $('endTitle').textContent }; },
    };
    $('intro').hidden = true;
    intro.on = false;
    document.body.classList.remove('intro');
    if (new URLSearchParams(location.search).get('test') !== 'net') game.start(1);
    return;
  }
  setInterval(() => { if (document.hidden) game.netTick(); }, 1000);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!paused) update(dt);
    renderer.render(scene, camera);
  });
}

const hot = window.claude?.hot;
if (hot?.ready) hot.ready(d => start(d)); else start(hot?.data ?? {});
