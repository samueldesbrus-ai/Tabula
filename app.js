// Tabula — vitrine des jeux + forum (salons, sujets, réactions, notes, modération)
const API = new URLSearchParams(location.search).get('api') || 'https://tabula.samuel-desbrus.workers.dev';

const JEUX = [
  {
    id: 'lucioles', nom: 'Lucioles', genre: 'Coopératif à deux', couleur: 'var(--c-lucioles)',
    image: 'img/lucioles.webp', icone: 'img/lucioles-ic.webp', pos: 'center 40%',
    pitch: 'Deux petites lueurs, main dans la main, traversent un archipel du ciel pour rallumer l’étoile.',
    infos: ['2 joueurs', 'Même écran ou en ligne', 'Manette OK'],
    url: 'https://bousculade-jeu.netlify.app/lucioles/',
  },
  {
    id: 'mala-luna', nom: 'Mala Luna', genre: 'Loup-garou entre amis', couleur: 'var(--c-mala-luna)',
    image: 'img/mala-luna.webp', icone: 'img/mala-luna-ic.webp', pos: 'center 30%',
    pitch: 'Un village en papier découpé, des nuits à la lanterne… et des loups parmi vous.',
    infos: ['En groupe', 'En ligne', 'Téléphone et ordi'],
    url: 'https://mala-luna.samuel-desbrus.workers.dev/',
  },
  {
    id: 'ex-ruinis', nom: 'Ex Ruinis', genre: 'Stratégie', couleur: 'var(--c-ex-ruinis)',
    image: 'img/ex-ruinis.webp', icone: 'img/ex-ruinis-ic.webp', pos: 'center 45%',
    pitch: 'Un prince déchu, une ruine, un royaume à rebâtir. Recrute, construis, reconquiers.',
    infos: ['Solo', 'Progression sauvegardée', 'Duel bientôt'],
    url: 'https://samueldesbrus-ai.github.io/Castellum/',
  },
  {
    id: 'pizzeria', nom: 'Mamma Mia Calzone', genre: 'Gestion de pizzeria', couleur: 'var(--c-pizzeria)',
    image: 'img/pizzeria.webp', icone: 'img/pizzeria-ic.webp', pos: 'center 55%',
    pitch: 'Paris, 1964. Marco débarque de Naples avec la recette de sa mamma et trois sous. De son boui-boui, il bâtira le royaume de la pizza.',
    infos: ['Solo', 'Téléphone d’abord', 'Progression sauvegardée'],
    url: 'https://samueldesbrus-ai.github.io/pizzeria/',
  },
  {
    id: 'qasr', nom: 'Qasr', genre: 'Cache-cache et drapeau', couleur: 'var(--c-qasr)',
    image: 'img/qasr.webp', icone: 'img/qasr-ic.webp', pos: 'center 45%',
    pitch: 'Une ville fortifiée de terre crue au milieu du désert. Cache ton drapeau, traque ton rival, vole le sien et rapporte-le chez toi.',
    infos: ['Solo contre un rival', '3 niveaux de difficulté', 'Téléphone et ordi'],
    url: 'qasr/',
  },
];
const SALONS = [
  ...JEUX.map(j => ({ id: j.id, nom: j.nom, icone: j.icone, couleur: j.couleur, desc: 'Avis, astuces, bugs et idées' })),
  { id: 'taverne', nom: 'La Taverne', icone: null, couleur: 'var(--c-taverne)', desc: 'On parle de tout, librement' },
];
const ETIQ = { bug: '🐞 Bug', idee: '💡 Idée', bravo: '🎉 Bravo', question: '❓ Question' };
const EMOJIS = ['❤️', '😂', '🔥', '👍'];
const AVATARS = [
  { groupe: 'Lucioles', liste: [['braise', 'Braise'], ['lueur', 'Lueur']] },
  { groupe: 'Mala Luna', liste: [['loup-garou', 'Loup-garou'], ['voyante', 'Voyante'], ['sorciere', 'Sorcière'], ['petite-fille', 'Petite fille'], ['chasseur', 'Chasseur'], ['cupidon', 'Cupidon']] },
  { groupe: 'Ex Ruinis', liste: [['prince', 'Prince'], ['chasseresse', 'Chasseresse'], ['corvin', 'Baron Corvin'], ['forgeron', 'Forgeron'], ['ours', 'Ours'], ['sergent', 'Sergent']] },
  { groupe: 'Mamma Mia Calzone', liste: [['marco', 'Marco'], ['giulia', 'Giulia'], ['enzo', 'Enzo'], ['rosa', 'Rosa'], ['toni', 'Toni'], ['albert', 'Monsieur Albert']] },
  { groupe: 'Les habitués', liste: [['capitaine-calypso', 'Capitaine Calypso'], ['jardinier-mousse', 'Jardinier Mousse'], ['duchesse-zaza', 'Duchesse Zaza'], ['livreur-eclair', 'Livreur Éclair'], ['cheffe-mijote', 'Cheffe Mijote'], ['roi-sieste', 'Roi Sieste'], ['punk-myrtille', 'Punk Myrtille'], ['professeur-biscotte', 'Professeur Biscotte'], ['nageuse-corail', 'Nageuse Corail'], ['diva-disco', 'Diva Disco']] },
  { groupe: 'La ménagerie', liste: [['renard-canaillou', 'Renard Canaillou'], ['axolotl-bulle', 'Axolotl Bulle'], ['chouette-brume', 'Chouette Brume'], ['carlin-gaston', 'Carlin Gaston'], ['capybara-zen', 'Capybara Zen'], ['grenouille-gigi', 'Grenouille Gigi'], ['ratonne-fripouille', 'Ratonne Fripouille'], ['poulpe-pop', 'Poulpe Pop'], ['bouc-fanfaron', 'Bouc Fanfaron'], ['gecko-zigzag', 'Gecko Zigzag']] },
  { groupe: 'Les extraordinaires', liste: [['astronaute-nova', 'Astronaute Nova'], ['robot-tic', 'Robot Tic'], ['fantome-polisson', 'Fantôme Polisson'], ['alien-gombo', 'Alien Gombo'], ['champion-meteore', 'Champion Météore'], ['detective-minuit', 'Détective Minuit'], ['vampire-prune', 'Vampire Prune'], ['champignon-moko', 'Champignon Moko'], ['rockeuse-volt', 'Rockeuse Volt'], ['reine-givree', 'Reine Givrée']] },
];
const AV_V = 3;
const avSrc = a => `img/av/${a || 'lueur'}.webp?v=${AV_V}`;

/* ---------- petit stockage local (pseudo, avatar, identifiant d'appareil, code admin) ---------- */
const memo = {
  get(k, d = null) { try { const v = localStorage.getItem('tabula.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('tabula.' + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem('tabula.' + k); } catch {} },
};
let uid = memo.get('uid');
if (!uid) { uid = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); memo.set('uid', uid); }
const moi = { pseudo: memo.get('pseudo', ''), avatar: memo.get('avatar', 'lueur') };
let codeAdmin = memo.get('admin', '');

/* ---------- outils ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lier = s => esc(s).replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)\]'"]/g, u => `<a href="${u}" target="_blank" rel="noopener nofollow">${u}</a>`);
const depuis = t => {
  const s = (Date.now() - t) / 1000;
  if (s < 60) return 'à l’instant';
  if (s < 3600) return `il y a ${Math.floor(s / 60)} min`;
  if (s < 86400) return `il y a ${Math.floor(s / 3600)} h`;
  if (s < 86400 * 7) { const j = Math.floor(s / 86400); return j === 1 ? 'hier' : `il y a ${j} jours`; }
  return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
};
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('vu'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('vu'), 2800); }

async function api(chemin, corps) {
  const opt = corps ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) } : {};
  if (codeAdmin) opt.headers = { ...(opt.headers || {}), 'X-Admin': codeAdmin };
  const r = await fetch(API + chemin, opt);
  const j = await r.json().catch(() => ({ erreur: 'Réponse illisible du serveur' }));
  if (j.erreur) throw new Error(j.erreur);
  return j;
}

/* ---------- reflets : la lumière suit le doigt ---------- */
document.addEventListener('pointermove', e => {
  const el = e.target.closest?.('.reflet'); if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

/* ---------- profil ---------- */
function majProfil() {
  $('#profil-av').src = avSrc(moi.avatar);
  $('#profil-nom').textContent = moi.pseudo || 'Choisir un pseudo';
}
function ouvrirProfil(ensuite) {
  let choix = moi.avatar;
  feuille(`
    <div class="poignee"></div>
    <h3>Ton profil</h3>
    <p class="chapo">Pas de compte : ton pseudo et ton avatar restent sur cet appareil.</p>
    <label class="champ"><span>Pseudo</span><input type="text" id="f-pseudo" maxlength="20" placeholder="Ex. Hugo" value="${esc(moi.pseudo)}" autocomplete="nickname"></label>
    <span class="groupe-av" style="display:block;margin-top:0">Avatar</span>
    ${AVATARS.map(g => `<div class="groupe-av">${g.groupe}</div><div class="avatars">${g.liste.map(([id, nom]) =>
      `<button type="button" data-av="${id}" class="${id === choix ? 'on' : ''}" title="${nom}" aria-label="${nom}"><img src="${avSrc(id)}" alt=""></button>`).join('')}</div>`).join('')}
    <div class="feuille-bas" style="margin-top:24px"><button class="btn" data-fermer>Annuler</button><button class="btn plein" id="f-ok">Enregistrer</button></div>
  `, el => {
    el.querySelectorAll('[data-av]').forEach(b => b.onclick = () => {
      choix = b.dataset.av; el.querySelectorAll('[data-av]').forEach(x => x.classList.toggle('on', x === b));
    });
    const champ = el.querySelector('#f-pseudo');
    if (!moi.pseudo) setTimeout(() => champ.focus(), 300);
    el.querySelector('#f-ok').onclick = () => {
      const p = champ.value.trim().slice(0, 20);
      if (!p) { champ.focus(); toast('Choisis un pseudo'); return; }
      moi.pseudo = p; moi.avatar = choix; memo.set('pseudo', p); memo.set('avatar', choix);
      majProfil(); fermerFeuille(); toast('Profil enregistré');
      if (ensuite) ensuite();
    };
  });
}
const avecProfil = f => moi.pseudo ? f() : ouvrirProfil(f);
$('#profil-puce').onclick = () => ouvrirProfil();

/* ---------- feuille glissante ---------- */
function feuille(html, init) {
  const f = $('#feuille'), v = $('#voile');
  f.innerHTML = html; f.hidden = false; v.hidden = false; document.body.style.overflow = 'hidden';
  f.querySelectorAll('[data-fermer]').forEach(b => b.onclick = fermerFeuille);
  init?.(f);
}
function fermerFeuille() { $('#feuille').hidden = true; $('#voile').hidden = true; document.body.style.overflow = ''; }
$('#voile').onclick = fermerFeuille;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#feuille').hidden) fermerFeuille(); });

/* ---------- vitrine ---------- */
let notes = {};
function etoilesHTML(jeu) {
  const n = notes[jeu] || { moyenne: 0, votes: 0, mienne: 0, ecrits: 0 };
  const val = Math.round(n.moyenne);
  return `<button type="button" class="etoiles-btn" data-donner="${jeu}" aria-label="Donner mon avis">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= val ? 'on' : ''}">★</span>`).join('')}</button>
    <small>${n.votes ? `${String(n.moyenne).replace('.', ',')} · ${n.votes} note${n.votes > 1 ? 's' : ''}` : 'Pas encore noté'}</small>
    <button type="button" class="lien-avis" data-lire="${jeu}">${n.ecrits ? `Lire les avis (${n.ecrits})` : 'Donner mon avis'}</button>`;
}
// le dernier jeu ouvert passe en premier
const ordreJeux = () => { const r = memo.get('recents', []); return [...JEUX].sort((a, b) => (r.indexOf(a.id) + 1 || 99) - (r.indexOf(b.id) + 1 || 99)); };
function noterOuverture(id) { const r = memo.get('recents', []).filter(x => x !== id); r.unshift(id); memo.set('recents', r.slice(0, 10)); }
function dessinerJeux() {
  const liste = ordreJeux(), recent = memo.get('recents', [])[0];
  $('#jeux').innerHTML = `<div class="carrousel" id="carrousel">` + liste.map(j => `
    <article class="jeu verre reflet" data-jeu="${j.id}" style="--c:${j.couleur}">
      <div class="jeu-image"><img src="${j.image}" alt="" loading="lazy" style="object-position:${j.pos}"><span class="jeu-genre">${j.genre}</span>${j.id === recent ? '<span class="jeu-recent">Dernier joué</span>' : ''}</div>
      <div class="jeu-corps">
        <div class="jeu-titre"><img src="${j.icone}" alt=""><h3>${j.nom}</h3></div>
        <p>${j.pitch}</p>
        <div class="jeu-infos">${j.infos.map(i => `<span class="pastille">${i}</span>`).join('')}</div>
        <div class="etoiles" data-etoiles="${j.id}">${etoilesHTML(j.id)}</div>
        <div class="jeu-bas">
          <a class="btn plein" href="#jouer/${j.id}">▶ Jouer</a>
          <a class="btn" href="#forum/${j.id}">En parler</a>
        </div>
      </div>
    </article>`).join('') + `</div>
    <button class="fleche-car g" type="button" aria-label="Jeux précédents" data-car="-1">‹</button>
    <button class="fleche-car d" type="button" aria-label="Jeux suivants" data-car="1">›</button>`;
  const car = $('#carrousel');
  document.querySelectorAll('[data-car]').forEach(b => b.onclick = () => car.scrollBy({ left: +b.dataset.car * car.clientWidth * .8, behavior: 'smooth' }));
  const majFleches = () => { $('.fleche-car.g').hidden = car.scrollLeft < 8; $('.fleche-car.d').hidden = car.scrollLeft + car.clientWidth > car.scrollWidth - 8; };
  car.addEventListener('scroll', majFleches, { passive: true }); majFleches(); addEventListener('resize', majFleches);
  document.querySelectorAll('.jeu').forEach(el => {
    const j = JEUX.find(x => x.id === el.dataset.jeu);
    el.addEventListener('pointerenter', () => ambiance(j.image));
  });
}
function majEtoiles() { document.querySelectorAll('[data-etoiles]').forEach(el => el.innerHTML = etoilesHTML(el.dataset.etoiles)); }
document.addEventListener('click', e => {
  const d = e.target.closest('[data-donner]'); if (d) return donnerAvis(d.dataset.donner);
  const l = e.target.closest('[data-lire]'); if (l) return (notes[l.dataset.lire]?.ecrits ? lireAvis : donnerAvis)(l.dataset.lire);
});
const etoilesTexte = n => '★'.repeat(n) + '☆'.repeat(5 - n);

/* ---------- avis : lire et donner ---------- */
async function lireAvis(jeu) {
  const j = JEUX.find(x => x.id === jeu);
  feuille(`<div class="poignee"></div><h3>Avis sur ${j.nom}</h3><div class="sujets"><div class="squelette"></div></div>`);
  let r; try { r = await api(`/api/avis?jeu=${jeu}&uid=${uid}`); } catch (e) { toast(e.message); return fermerFeuille(); }
  if ($('#feuille').hidden) return;
  const max = Math.max(1, ...r.repartition);
  feuille(`
    <div class="poignee"></div>
    <h3>Avis sur ${j.nom}</h3>
    <div class="avis-resume">
      <div class="avis-moy"><b>${r.votes ? String(r.moyenne).replace('.', ',') : '–'}</b><span class="avis-et">${etoilesTexte(Math.round(r.moyenne))}</span><small>${r.votes} note${r.votes > 1 ? 's' : ''}</small></div>
      <div class="avis-barres">${[5, 4, 3, 2, 1].map(k => `<div><span>${k}</span><i><em style="width:${r.repartition[k - 1] / max * 100}%"></em></i></div>`).join('')}</div>
    </div>
    <button class="btn plein" id="f-donner" style="width:100%;margin:6px 0 22px">${r.mien ? 'Modifier mon avis' : 'Donner mon avis'}</button>
    <div class="avis-liste">${r.avis.length ? r.avis.map(a => `
      <div class="avis">
        <img class="av" src="${avSrc(a.avatar)}" alt="">
        <div>
          <div class="message-tete"><b>${esc(a.auteur)}</b>${a.moi ? '<span class="moi-badge">toi</span>' : ''}<span class="avis-et petit">${etoilesTexte(a.note)}</span><time>${depuis(a.maj)}</time></div>
          <div class="texte">${lier(a.texte)}</div>
          ${codeAdmin ? `<button class="btn petit danger" data-suppr-avis="${a.id}" style="margin-top:8px">Retirer le texte</button>` : ''}
        </div>
      </div>`).join('') : '<p class="aide" style="text-align:center">Pas encore d\u2019avis écrit. Lance-toi !</p>'}</div>`, el => {
    el.querySelector('#f-donner').onclick = () => donnerAvis(jeu, r.mien);
    el.querySelectorAll('[data-suppr-avis]').forEach(b => b.onclick = () => adminAction('/api/admin/supprimer', { type: 'avis', id: +b.dataset.supprAvis }, () => { rafraichirNotes(); lireAvis(jeu); }));
  });
}

async function donnerAvis(jeu, mien) {
  const j = JEUX.find(x => x.id === jeu);
  if (mien === undefined) { try { mien = (await api(`/api/avis?jeu=${jeu}&uid=${uid}`)).mien; } catch { mien = null; } }
  let note = mien?.note || notes[jeu]?.mienne || 0;
  feuille(`
    <div class="poignee"></div>
    <h3>Ton avis sur ${j.nom}</h3>
    <p class="chapo">Une note, et si tu veux, quelques mots pour les autres joueurs.</p>
    <div class="choix-etoiles" role="radiogroup" aria-label="Ta note">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-n="${i}" aria-label="${i} sur 5">★</button>`).join('')}</div>
    <label class="champ"><span>Ton avis <span style="font-weight:500">(facultatif)</span></span><textarea id="f-avis" rows="4" maxlength="600" placeholder="Ce que tu as aimé, ce qui t\u2019a manqué…">${esc(mien?.texte || '')}</textarea></label>
    <p class="aide" style="margin:-10px 0 16px">${moi.pseudo ? `Publié en tant que <b>${esc(moi.pseudo)}</b>.` : 'Pour publier un avis écrit, tu choisiras un pseudo.'}</p>
    <div class="feuille-bas"><button class="btn" data-fermer>Annuler</button><button class="btn plein" id="f-pub">Publier</button></div>`, el => {
    const maj = () => el.querySelectorAll('[data-n]').forEach(b => b.classList.toggle('on', +b.dataset.n <= note));
    el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { note = +b.dataset.n; maj(); });
    maj();
    el.querySelector('#f-pub').onclick = async () => {
      if (!note) return toast('Choisis d\u2019abord une note');
      const texte = el.querySelector('#f-avis').value.trim();
      const envoyer = async () => {
        try {
          const r = await api('/api/note', { jeu, note, texte, uid, auteur: moi.pseudo, avatar: moi.avatar });
          notes[jeu] = { moyenne: r.moyenne, votes: r.votes, ecrits: r.ecrits, mienne: r.mienne };
          majEtoiles(); fermerFeuille(); toast('Merci pour ton avis !');
        } catch (e) { toast(e.message); }
      };
      if (texte && !moi.pseudo) { const t = texte; return ouvrirProfil(() => donnerAvis(jeu, { note, texte: t })); }
      envoyer();
    };
  });
}
async function rafraichirNotes() { try { await chargerAccueil(); } catch {} }

/* ---------- jouer sans quitter Tabula ---------- */
let lecteurJeu = null;
function ouvrirLecteur(id) {
  const j = JEUX.find(x => x.id === id); if (!j) return;
  if (lecteurJeu === id) return;
  fermerLecteur(true);
  lecteurJeu = id; noterOuverture(id);
  const el = document.createElement('div');
  el.className = 'lecteur'; el.id = 'lecteur';
  el.innerHTML = `<iframe src="${j.url}" title="${j.nom}" allow="fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write; microphone" allowfullscreen></iframe>
    <div class="lecteur-charge"><img src="${j.icone}" alt=""><span>${j.nom}</span></div>
    <button type="button" class="lecteur-retour" id="lecteur-retour" aria-label="Revenir à Tabula"><span>‹</span><b>Tabula</b></button>`;
  document.body.appendChild(el);
  document.body.classList.add('en-jeu');
  el.querySelector('iframe').addEventListener('load', () => el.classList.add('pret'), { once: true });
  setTimeout(() => el.classList.add('pret'), 6000);
  // le bouton retour : déplaçable (pour ne rien cacher du jeu), confirmation au premier toucher
  const b = el.querySelector('#lecteur-retour');
  const y0 = memo.get('retourY', 0.5); b.style.top = `calc(${y0 * 100}% - 26px)`;
  let drag = null, confirme = 0;
  b.addEventListener('pointerdown', e => { drag = { y: e.clientY, top: b.offsetTop, bouge: false }; b.setPointerCapture(e.pointerId); });
  b.addEventListener('pointermove', e => {
    if (!drag) return; const dy = e.clientY - drag.y; if (Math.abs(dy) > 6) drag.bouge = true;
    if (drag.bouge) b.style.top = Math.max(8, Math.min(innerHeight - 60, drag.top + dy)) + 'px';
  });
  b.addEventListener('pointerup', () => {
    if (!drag) return; const bouge = drag.bouge; drag = null;
    if (bouge) { memo.set('retourY', (b.offsetTop + 26) / innerHeight); return; }
    if (Date.now() - confirme < 3000) { history.length > 1 && location.hash.startsWith('#jouer') ? history.back() : (location.hash = 'jeux'); return; }
    confirme = Date.now(); b.classList.add('confirme'); b.querySelector('b').textContent = 'Quitter ?';
    setTimeout(() => { b.classList.remove('confirme'); b.querySelector('b').textContent = 'Tabula'; }, 3000);
  });
}
function fermerLecteur(silence) {
  const el = $('#lecteur'); if (!el) { lecteurJeu = null; return; }
  el.remove(); lecteurJeu = null; document.body.classList.remove('en-jeu');
  dessinerJeux();
  if (!silence) rafraichirNotes();
}

function ambiance(img) { $('#halo').style.backgroundImage = `url(${img})`; }

/* ---------- forum : routes ---------- */
const vue = () => $('#forum-vue');
let accueil = null;

async function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [page, a] = h.split('/');
  if (page === 'jouer') { ouvrirLecteur(a); if (!vue().innerHTML) pageAccueilForum(); return; }
  if (lecteurJeu) fermerLecteur();
  if (page === 'forum' && a && SALONS.some(s => s.id === a)) return pageSalon(a, true);
  if (page === 'sujet' && /^\d+$/.test(a || '')) return pageSujet(+a, true);
  if (page === 'forum' || page === 'jeux' || page === '') { pageAccueilForum(); if (page) document.getElementById(page)?.scrollIntoView(); }
  else pageAccueilForum();
}
window.addEventListener('hashchange', route);
const allerForum = () => document.getElementById('forum').scrollIntoView({ behavior: 'smooth', block: 'start' });

function chargement(n = 3) { vue().innerHTML = `<div class="sujets">${'<div class="squelette"></div>'.repeat(n)}</div>`; }
function horsLigne(err) {
  vue().innerHTML = `<div class="vide-etat verre"><div class="gros">🌙</div><h4>Le forum se réveille…</h4>
    <p>${esc(err?.message && !/fetch/i.test(err.message) ? err.message : 'Impossible de joindre le forum pour l’instant.')}</p>
    <button class="btn" id="reessayer">Réessayer</button></div>`;
  $('#reessayer').onclick = route;
}

async function chargerAccueil() {
  accueil = await api('/api/accueil?uid=' + uid);
  notes = accueil.notes || {}; majEtoiles();
  return accueil;
}

async function pageAccueilForum() {
  if (!accueil) chargement(2);
  try { await chargerAccueil(); } catch (e) { if (!accueil) return horsLigne(e); }
  const s = accueil.salons;
  vue().innerHTML = `
    <div class="salons">${SALONS.map(x => {
      const st = s[x.id] || { sujets: 0, messages: 0, maj: 0 };
      return `<a class="salon verre reflet" href="#forum/${x.id}" style="--c:${x.couleur};text-decoration:none">
        ${x.icone ? `<img class="salon-ic" src="${x.icone}" alt="">` : `<span class="salon-ic taverne">🍺</span>`}
        <div><h3>${x.nom}</h3><p>${x.desc}</p>
          <p class="salon-c" style="font-size:13px;margin-top:6px">${st.sujets ? `${st.sujets} sujet${st.sujets > 1 ? 's' : ''} · ${st.messages} message${st.messages > 1 ? 's' : ''} · ${depuis(st.maj)}` : 'Aucun sujet pour l’instant'}</p></div>
        <span class="fleche">→</span></a>`;
    }).join('')}</div>
    ${accueil.recents?.length ? `<div class="recents"><h3>Dernières discussions</h3><div class="sujets">${accueil.recents.map(carteSujet).join('')}</div></div>` : ''}`;
}

function carteSujet(t) {
  const salon = SALONS.find(s => s.id === t.salon);
  return `<a class="sujet-carte verre reflet" href="#sujet/${t.id}">
    <img class="av" src="${avSrc(t.avatar)}" alt="">
    <div>
      <h4>${t.epingle ? '<span class="epingle">📌 </span>' : ''}${esc(t.titre)}</h4>
      ${t.apercu ? `<p>${esc(t.apercu)}</p>` : ''}
      <div class="meta">${t.etiquette ? `<span class="etiq ${t.etiquette}">${ETIQ[t.etiquette]}</span>` : ''}
        ${salon && t.salon && !t.apercu ? `<span>${salon.nom}</span>·` : ''}<span>${esc(t.auteur)}</span>·<span>${depuis(t.maj)}</span>
        ${t.reponses !== undefined ? '' : `·<span>${Math.max(0, (t.nb || 1) - 1)} rép.</span>`}</div>
    </div>
    ${t.reponses !== undefined ? `<div class="compte"><b>${t.reponses}</b>réponse${t.reponses > 1 ? 's' : ''}</div>` : '<span></span>'}
  </a>`;
}

let filtre = '';
async function pageSalon(id, defiler) {
  const salon = SALONS.find(s => s.id === id);
  if (defiler) allerForum();
  const j = JEUX.find(x => x.id === id); if (j) ambiance(j.image);
  const entete = `<div class="fil-tete">
      <a class="retour" href="#forum" aria-label="Retour aux salons">←</a>
      <h3>${salon.nom}</h3>
      <button class="btn plein" id="nouveau">＋ Nouveau sujet</button>
    </div>
    <div class="filtres">${[['', 'Tout'], ...Object.entries(ETIQ)].map(([k, v]) => `<button class="filtre ${k === filtre ? 'on' : ''}" data-filtre="${k}">${v}</button>`).join('')}</div>`;
  vue().innerHTML = entete + `<div class="sujets">${'<div class="squelette"></div>'.repeat(3)}</div>`;
  const brancher = () => {
    $('#nouveau').onclick = () => avecProfil(() => nouveauSujet(id));
    vue().querySelectorAll('[data-filtre]').forEach(b => b.onclick = () => { filtre = b.dataset.filtre; pageSalon(id); });
  };
  brancher();
  let r;
  try { r = await api(`/api/sujets?salon=${id}${filtre ? '&etiquette=' + filtre : ''}`); } catch (e) { return horsLigne(e); }
  vue().innerHTML = entete + (r.sujets.length
    ? `<div class="sujets">${r.sujets.map(t => carteSujet({ ...t, salon: id })).join('')}</div>`
    : `<div class="vide-etat verre"><div class="gros">💬</div><h4>${filtre ? 'Rien dans cette catégorie' : 'Tout est calme ici'}</h4>
       <p>${filtre ? 'Essaie un autre filtre, ou lance la discussion.' : 'Sois le premier à donner ton avis.'}</p>
       <button class="btn plein" id="nouveau2">Ouvrir un sujet</button></div>`);
  brancher();
  $('#nouveau2') && ($('#nouveau2').onclick = () => avecProfil(() => nouveauSujet(id)));
}

function nouveauSujet(salonId) {
  let salon = salonId, etiq = '';
  feuille(`
    <div class="poignee"></div>
    <h3>Nouveau sujet</h3>
    <p class="chapo">Tu écris en tant que <b>${esc(moi.pseudo)}</b>.</p>
    <label class="champ"><span>Où ?</span></label>
    <div class="choix-salon" style="margin:-10px 0 18px">${SALONS.map(s => `<button type="button" data-salon="${s.id}" class="${s.id === salon ? 'on' : ''}">${s.nom}</button>`).join('')}</div>
    <label class="champ"><span>Titre</span><input type="text" id="f-titre" maxlength="90" placeholder="De quoi veux-tu parler ?"></label>
    <span class="groupe-av" style="margin-top:0">C'est plutôt… <span style="text-transform:none;letter-spacing:0;font-weight:500">(facultatif)</span></span>
    <div class="choix-etiq" style="margin-bottom:18px">${Object.entries(ETIQ).map(([k, v]) => `<button type="button" class="etiq ${k}" data-etiq="${k}">${v}</button>`).join('')}</div>
    <label class="champ"><span>Message</span><textarea id="f-texte" rows="6" maxlength="2000" placeholder="Raconte, librement."></textarea></label>
    <div class="feuille-bas"><button class="btn" data-fermer>Annuler</button><button class="btn plein" id="f-publier">Publier</button></div>
  `, el => {
    setTimeout(() => el.querySelector('#f-titre').focus(), 300);
    el.querySelectorAll('[data-salon]').forEach(b => b.onclick = () => { salon = b.dataset.salon; el.querySelectorAll('[data-salon]').forEach(x => x.classList.toggle('on', x === b)); });
    el.querySelectorAll('[data-etiq]').forEach(b => b.onclick = () => {
      etiq = etiq === b.dataset.etiq ? '' : b.dataset.etiq;
      el.querySelectorAll('[data-etiq]').forEach(x => x.classList.toggle('on', x.dataset.etiq === etiq));
    });
    const go = el.querySelector('#f-publier');
    go.onclick = async () => {
      const titre = el.querySelector('#f-titre').value.trim(), texte = el.querySelector('#f-texte').value.trim();
      if (titre.length < 3) return toast('Donne un titre à ton sujet');
      if (!texte) return toast('Écris quelques mots');
      go.disabled = true;
      try {
        const r = await api('/api/sujets', { salon, titre, texte, etiquette: etiq, auteur: moi.pseudo, avatar: moi.avatar, uid });
        fermerFeuille(); toast('Sujet publié'); accueil = null; location.hash = 'sujet/' + r.id;
      } catch (e) { toast(e.message); go.disabled = false; }
    };
  });
}

async function pageSujet(id, defiler) {
  if (defiler) allerForum();
  chargement(2);
  let r;
  try { r = await api(`/api/sujets/${id}?uid=${uid}`); } catch (e) { return horsLigne(e); }
  const s = r.sujet, salon = SALONS.find(x => x.id === s.salon);
  const j = JEUX.find(x => x.id === s.salon); if (j) ambiance(j.image);
  vue().innerHTML = `
    <div class="fil-tete">
      <a class="retour" href="#forum/${s.salon}" aria-label="Retour à ${esc(salon?.nom)}">←</a>
      <div style="flex:1;min-width:0">
        <div class="meta" style="margin:0 0 6px">${esc(salon?.nom || '')}${s.etiquette ? ` <span class="etiq ${s.etiquette}">${ETIQ[s.etiquette]}</span>` : ''}${s.epingle ? ' <span class="epingle">📌 Épinglé</span>' : ''}</div>
        <h3 style="overflow-wrap:anywhere">${esc(s.titre)}</h3>
      </div>
      ${codeAdmin ? `<div class="admin-actions"><button class="btn petit" data-epingler="${s.id}">${s.epingle ? 'Désépingler' : 'Épingler'}</button><button class="btn petit danger" data-suppr-sujet="${s.id}">Supprimer</button></div>` : ''}
    </div>
    <div class="messages">${r.messages.map((m, i) => `
      <article class="message verre ${i === 0 ? 'premier' : ''}" id="m${m.id}">
        <img class="av" src="${avSrc(m.avatar)}" alt="">
        <div>
          <div class="message-tete"><img class="av msg-av-mobile" src="${avSrc(m.avatar)}" alt=""><b>${esc(m.auteur)}</b>${m.moi ? '<span class="moi-badge">toi</span>' : ''}<time>${depuis(m.cree)}</time></div>
          <div class="texte">${lier(m.texte)}</div>
          <div class="reactions">${EMOJIS.map(e => {
            const x = m.reactions[e]; return `<button class="reac ${x?.moi ? 'on' : ''} ${x ? '' : 'vide'}" data-reac="${m.id}" data-emoji="${e}" aria-label="Réagir ${e}">${e}${x ? `<small>${x.n}</small>` : ''}</button>`;
          }).join('')}
          ${codeAdmin && i > 0 ? `<div class="admin-actions"><button class="btn petit danger" data-suppr-msg="${m.id}">Supprimer</button></div>` : ''}</div>
        </div>
      </article>`).join('')}
    </div>
    <div class="repondre verre">
      <img class="av" src="${avSrc(moi.avatar)}" alt="">
      <textarea id="reponse" rows="1" maxlength="2000" placeholder="${moi.pseudo ? 'Ta réponse…' : 'Répondre (choisis d’abord un pseudo)'}"></textarea>
      <button class="btn plein" id="envoyer">Envoyer</button>
    </div>`;
  const ta = $('#reponse');
  ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, innerHeight * .4) + 'px'; });
  ta.addEventListener('focus', () => { if (!moi.pseudo) { ta.blur(); ouvrirProfil(() => pageSujet(id)); } });
  $('#envoyer').onclick = () => avecProfil(async () => {
    const texte = ta.value.trim(); if (!texte) return ta.focus();
    $('#envoyer').disabled = true;
    try { await api(`/api/sujets/${id}/messages`, { texte, auteur: moi.pseudo, avatar: moi.avatar, uid }); accueil = null; await pageSujet(id); toast('Message envoyé'); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); }
    catch (e) { toast(e.message); $('#envoyer').disabled = false; }
  });
  vue().querySelectorAll('[data-reac]').forEach(b => b.onclick = async () => {
    try {
      const x = await api('/api/reaction', { message: +b.dataset.reac, emoji: b.dataset.emoji, uid });
      b.classList.toggle('on', x.moi); b.classList.toggle('vide', !x.n);
      b.innerHTML = b.dataset.emoji + (x.n ? `<small>${x.n}</small>` : '');
    } catch (e) { toast(e.message); }
  });
  vue().querySelectorAll('[data-suppr-msg]').forEach(b => b.onclick = () => adminAction('/api/admin/supprimer', { type: 'message', id: +b.dataset.supprMsg }, () => pageSujet(id)));
  vue().querySelectorAll('[data-suppr-sujet]').forEach(b => b.onclick = () => adminAction('/api/admin/supprimer', { type: 'sujet', id: +b.dataset.supprSujet }, () => { location.hash = 'forum/' + s.salon; }));
  vue().querySelectorAll('[data-epingler]').forEach(b => b.onclick = () => adminAction('/api/admin/epingler', { id: +b.dataset.epingler }, () => pageSujet(id)));
}

/* ---------- modération ---------- */
async function adminAction(chemin, corps, ensuite) {
  if (corps.type && !confirmer()) return;
  try { await api(chemin, corps); accueil = null; toast('C’est fait'); ensuite(); } catch (e) { toast(e.message); }
}
function confirmer() { return window.confirm('Supprimer définitivement ?'); }
$('#btn-admin').onclick = () => {
  if (codeAdmin) {
    feuille(`<h3>Modération active</h3><p class="chapo">Les boutons Épingler et Supprimer apparaissent dans les sujets.</p>
      <div class="feuille-bas"><button class="btn" data-fermer>Fermer</button><button class="btn danger" id="f-sortir">Quitter la modération</button></div>`,
      el => el.querySelector('#f-sortir').onclick = () => { codeAdmin = ''; memo.del('admin'); fermerFeuille(); toast('Modération désactivée'); route(); });
    return;
  }
  feuille(`<div class="poignee"></div><h3>Modération</h3><p class="chapo">Réservé à l’administrateur du forum.</p>
    <label class="champ"><span>Code</span><input type="password" id="f-code" autocomplete="off"></label>
    <div class="feuille-bas"><button class="btn" data-fermer>Annuler</button><button class="btn plein" id="f-entrer">Entrer</button></div>`, el => {
    setTimeout(() => el.querySelector('#f-code').focus(), 300);
    el.querySelector('#f-entrer').onclick = async () => {
      const c = el.querySelector('#f-code').value; codeAdmin = c;
      try { await api('/api/admin/verifier', {}); memo.set('admin', c); fermerFeuille(); toast('Modération activée'); route(); }
      catch (e) { codeAdmin = ''; toast(e.message); }
    };
  });
};

/* ---------- départ ---------- */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
majProfil();
dessinerJeux();
ambiance(JEUX[1].image);
route();
