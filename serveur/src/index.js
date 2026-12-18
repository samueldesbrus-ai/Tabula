// Tabula — serveur du forum (Cloudflare Worker + Durable Object SQLite).
// Un seul « Forum » garde tout : salons, sujets, messages, réactions, notes des jeux.
// Pas de compte : chaque appareil tire un identifiant au hasard (uid) et choisit pseudo + avatar.
// Modération : le code admin (secret ADMIN_CODE) permet de supprimer et d'épingler.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Admin',
};
const json = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { ...CORS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

export const SALONS = ['lucioles', 'mala-luna', 'ex-ruinis', 'pizzeria', 'qasr', 'taverne'];
export const JEUX = ['lucioles', 'mala-luna', 'ex-ruinis', 'pizzeria', 'qasr'];
export const ETIQUETTES = ['', 'bug', 'idee', 'bravo', 'question'];
export const EMOJIS = ['❤️', '😂', '🔥', '👍'];
export const AVATARS = ['braise', 'lueur', 'loup-garou', 'voyante', 'sorciere', 'petite-fille', 'chasseur', 'cupidon',
  'prince', 'chasseresse', 'corvin', 'forgeron', 'ours', 'sergent',
  'marco', 'giulia', 'enzo', 'rosa', 'toni', 'albert',
  'capitaine-calypso', 'jardinier-mousse', 'duchesse-zaza', 'livreur-eclair', 'cheffe-mijote', 'roi-sieste', 'punk-myrtille', 'professeur-biscotte', 'nageuse-corail', 'diva-disco', 'renard-canaillou', 'axolotl-bulle', 'chouette-brume', 'carlin-gaston', 'capybara-zen', 'grenouille-gigi', 'ratonne-fripouille', 'poulpe-pop', 'bouc-fanfaron', 'gecko-zigzag', 'astronaute-nova', 'robot-tic', 'fantome-polisson', 'alien-gombo', 'champion-meteore', 'detective-minuit', 'vampire-prune', 'champignon-moko', 'rockeuse-volt', 'reine-givree'];

const DELAI_MESSAGE = 15e3;   // 15 s entre deux messages d'un même appareil
const DELAI_SUJET = 60e3;     // 1 min entre deux sujets
const MAX_TITRE = 90, MAX_TEXTE = 2000, MAX_PSEUDO = 20, MAX_AVIS = 600;

const propre = (t, n) => String(t ?? '').replace(/\u0000/g, '').replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim().slice(0, n);
const uidValide = u => typeof u === 'string' && /^[a-z0-9]{12,40}$/i.test(u);

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const url = new URL(req.url);
    if (url.pathname === '/') return json({ site: 'Tabula', forum: true });
    if (url.pathname.startsWith('/api/')) return env.FORUM.get(env.FORUM.idFromName('forum')).fetch(req);
    // salles de jeu en temps réel (Qasr) : /salle/<jeu>/<CODE>, en WebSocket
    const m = url.pathname.match(/^\/salle\/([a-z0-9-]{2,20})\/([A-Za-z0-9]{3,8})$/);
    if (m) {
      if (req.headers.get('Upgrade') !== 'websocket') return json({ erreur: 'WebSocket attendu' }, 426);
      return env.SALLE.get(env.SALLE.idFromName(m[1] + ':' + m[2].toUpperCase())).fetch(req);
    }
    return json({ erreur: 'introuvable' }, 404);
  },
};

export class Forum {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env; this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS sujets (
        id INTEGER PRIMARY KEY AUTOINCREMENT, salon TEXT NOT NULL, titre TEXT NOT NULL, etiquette TEXT DEFAULT '',
        auteur TEXT, avatar TEXT, uid TEXT, cree INTEGER, maj INTEGER, epingle INTEGER DEFAULT 0, nb INTEGER DEFAULT 1);
      CREATE INDEX IF NOT EXISTS sujets_salon ON sujets(salon, epingle, maj);
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT, sujet INTEGER NOT NULL, texte TEXT NOT NULL,
        auteur TEXT, avatar TEXT, uid TEXT, cree INTEGER);
      CREATE INDEX IF NOT EXISTS messages_sujet ON messages(sujet, id);
      CREATE TABLE IF NOT EXISTS reactions (message INTEGER, uid TEXT, emoji TEXT, PRIMARY KEY (message, uid, emoji));
      CREATE TABLE IF NOT EXISTS notes (jeu TEXT, uid TEXT, note INTEGER, PRIMARY KEY (jeu, uid));
      CREATE TABLE IF NOT EXISTS limites (cle TEXT PRIMARY KEY, t INTEGER);
      CREATE TABLE IF NOT EXISTS classement (jeu TEXT, uid TEXT, pseudo TEXT, avatar TEXT, etoiles INTEGER, maj INTEGER, PRIMARY KEY (jeu, uid));
    `);
    // les avis écrits (ajoutés après coup à la table des notes)
    for (const col of ['texte TEXT', 'auteur TEXT', 'avatar TEXT', 'maj INTEGER']) {
      try { this.sql.exec(`ALTER TABLE notes ADD COLUMN ${col}`); } catch (e) { /* déjà là */ }
    }
    // étoiles vérifiées : duels comptés par la salle, solo plafonné (la colonne etoiles, déclarée par le client, n'est plus lue)
    for (const col of ['duel INTEGER DEFAULT 0', 'solo INTEGER DEFAULT 0', 'jour TEXT', 'solo_jour INTEGER DEFAULT 0']) {
      try { this.sql.exec(`ALTER TABLE classement ADD COLUMN ${col}`); } catch (e) { /* déjà là */ }
    }
  }

  // classement des étoiles (victoires) d'un jeu : duels validés par la salle + solo plafonné
  classement(jeu, uid) {
    if (!JEUX.includes(jeu)) return { erreur: 'Jeu inconnu' };
    const top = this.rows('SELECT pseudo, avatar, duel + solo AS n, duel, uid FROM classement WHERE jeu = ? AND duel + solo > 0 ORDER BY n DESC, maj ASC LIMIT 20', jeu)
      .map((r, i) => ({ rang: i + 1, pseudo: r.pseudo, avatar: r.avatar, etoiles: r.n, duels: r.duel, moi: r.uid === uid }));
    return { top };
  }
  // une victoire en solo : au plus une toutes les 90 s et 10 par jour et par appareil
  score(b, ip) {
    if (!JEUX.includes(b.jeu) || !uidValide(b.uid)) return { erreur: 'Score impossible' };
    if (!b.solo) return { ok: true, ignore: true }; // anciennes versions : total déclaré, plus pris en compte
    const att = this.freine(['solo:' + b.jeu + ':' + b.uid, 'soloip:' + ip], 90e3);
    if (att) return { ok: false, attendre: att };
    const jour = new Date().toISOString().slice(0, 10);
    const r = this.one('SELECT jour, solo_jour FROM classement WHERE jeu = ? AND uid = ?', b.jeu, b.uid);
    if (r && r.jour === jour && r.solo_jour >= 10) return { ok: false, plafond: true };
    const pseudo = propre(b.pseudo, MAX_PSEUDO) || 'Anonyme', avatar = AVATARS.includes(b.avatar) ? b.avatar : 'lueur';
    this.sql.exec(`INSERT INTO classement (jeu, uid, pseudo, avatar, etoiles, maj, duel, solo, jour, solo_jour) VALUES (?, ?, ?, ?, 0, ?, 0, 1, ?, 1)
      ON CONFLICT (jeu, uid) DO UPDATE SET pseudo = excluded.pseudo, avatar = excluded.avatar, solo = solo + 1,
        solo_jour = CASE WHEN jour = excluded.jour THEN solo_jour + 1 ELSE 1 END, jour = excluded.jour, maj = excluded.maj`, b.jeu, b.uid, pseudo, avatar, Date.now(), jour);
    return { ok: true };
  }
  // une victoire de duel, constatée par la salle (appel interne, jamais exposé au public)
  victoireDuel(b) {
    if (!JEUX.includes(b.jeu) || !uidValide(b.uid)) return { erreur: 'Victoire impossible' };
    const pseudo = propre(b.pseudo, MAX_PSEUDO) || 'Anonyme', avatar = AVATARS.includes(b.avatar) ? b.avatar : 'lueur';
    this.sql.exec(`INSERT INTO classement (jeu, uid, pseudo, avatar, etoiles, maj, duel, solo) VALUES (?, ?, ?, ?, 0, ?, 1, 0)
      ON CONFLICT (jeu, uid) DO UPDATE SET pseudo = excluded.pseudo, avatar = excluded.avatar, duel = duel + 1, maj = excluded.maj`, b.jeu, b.uid, pseudo, avatar, Date.now());
    return { ok: true };
  }

  rows(q, ...a) { return this.sql.exec(q, ...a).toArray(); }
  one(q, ...a) { return this.rows(q, ...a)[0] || null; }

  async fetch(req) {
    const url = new URL(req.url), p = url.pathname, m = req.method;
    try {
      const body = m === 'POST' ? await req.json().catch(() => ({})) : {};
      const ip = req.headers.get('CF-Connecting-IP') || '';
      const admin = this.estAdmin(req);
      let r;
      if (m === 'GET' && p === '/api/accueil') r = this.accueil(url.searchParams.get('uid'));
      else if (m === 'GET' && p === '/api/sujets') r = this.sujets(url.searchParams.get('salon'), url.searchParams.get('etiquette'));
      else if (m === 'GET' && /^\/api\/sujets\/\d+$/.test(p)) r = this.sujet(+p.split('/')[3], url.searchParams.get('uid'));
      else if (m === 'POST' && p === '/api/sujets') r = this.nouveauSujet(body, ip);
      else if (m === 'POST' && /^\/api\/sujets\/\d+\/messages$/.test(p)) r = this.repondre(+p.split('/')[3], body, ip);
      else if (m === 'POST' && p === '/api/reaction') r = this.reagir(body);
      else if (m === 'POST' && p === '/api/note') r = this.noter(body, ip);
      else if (m === 'GET' && p === '/api/classement') r = this.classement(url.searchParams.get('jeu'), url.searchParams.get('uid'));
      else if (m === 'POST' && p === '/api/classement') r = this.score(body, ip);
      else if (m === 'POST' && p === '/interne/victoire') r = this.victoireDuel(body); // seulement depuis une Salle
      else if (m === 'GET' && p === '/api/avis') r = this.avis(url.searchParams.get('jeu'), url.searchParams.get('uid'));
      else if (m === 'POST' && p === '/api/admin/verifier') r = admin ? { ok: true } : { erreur: 'Code incorrect' };
      else if (m === 'POST' && p === '/api/admin/supprimer') r = admin ? this.supprimer(body) : { erreur: 'Code incorrect' };
      else if (m === 'POST' && p === '/api/admin/epingler') r = admin ? this.epingler(body) : { erreur: 'Code incorrect' };
      else return json({ erreur: 'introuvable' }, 404);
      return json(r, r && r.erreur ? 400 : 200);
    } catch (e) {
      return json({ erreur: 'Le serveur a eu un souci, réessaie dans un instant.' }, 500);
    }
  }

  estAdmin(req) {
    const code = this.env.ADMIN_CODE, donne = req.headers.get('X-Admin') || '';
    return !!code && donne.length > 0 && donne === code;
  }

  // anti-spam : un délai minimum par appareil ET par adresse
  freine(cles, delai) {
    const t = Date.now();
    for (const c of cles) {
      const l = this.one('SELECT t FROM limites WHERE cle = ?', c);
      if (l && t - l.t < delai) return Math.ceil((delai - (t - l.t)) / 1000);
    }
    for (const c of cles) this.sql.exec('INSERT OR REPLACE INTO limites (cle, t) VALUES (?, ?)', c, t);
    if (Math.random() < 0.02) this.sql.exec('DELETE FROM limites WHERE t < ?', t - 3600e3);
    return 0;
  }

  auteur(b) {
    const auteur = propre(b.auteur, MAX_PSEUDO);
    if (!auteur) return { erreur: 'Choisis un pseudo' };
    if (!uidValide(b.uid)) return { erreur: 'Appareil non reconnu, recharge la page' };
    return { auteur, avatar: AVATARS.includes(b.avatar) ? b.avatar : 'lueur', uid: b.uid };
  }

  accueil(uid) {
    const salons = {};
    for (const s of SALONS) {
      const c = this.one('SELECT COUNT(*) AS n, MAX(maj) AS maj FROM sujets WHERE salon = ?', s);
      const msg = this.one('SELECT COUNT(*) AS n FROM messages m JOIN sujets s ON s.id = m.sujet WHERE s.salon = ?', s);
      salons[s] = { sujets: c.n, messages: msg.n, maj: c.maj || 0 };
    }
    const notes = {};
    for (const j of JEUX) {
      const mienne = uidValide(uid) ? this.one('SELECT note FROM notes WHERE jeu = ? AND uid = ?', j, uid) : null;
      notes[j] = { ...this.stats(j), mienne: mienne ? mienne.note : 0 };
    }
    const recents = this.rows(`SELECT id, salon, titre, etiquette, auteur, avatar, maj, nb FROM sujets ORDER BY maj DESC LIMIT 5`);
    return { salons, notes, recents };
  }

  sujets(salon, etiquette) {
    if (!SALONS.includes(salon)) return { erreur: 'Salon inconnu' };
    const filtre = ETIQUETTES.includes(etiquette) && etiquette ? etiquette : null;
    const liste = filtre
      ? this.rows(`SELECT * FROM sujets WHERE salon = ? AND etiquette = ? ORDER BY epingle DESC, maj DESC LIMIT 200`, salon, filtre)
      : this.rows(`SELECT * FROM sujets WHERE salon = ? ORDER BY epingle DESC, maj DESC LIMIT 200`, salon);
    return {
      sujets: liste.map(s => {
        const premier = this.one('SELECT texte FROM messages WHERE sujet = ? ORDER BY id LIMIT 1', s.id);
        return { id: s.id, titre: s.titre, etiquette: s.etiquette, auteur: s.auteur, avatar: s.avatar, cree: s.cree, maj: s.maj,
          epingle: !!s.epingle, reponses: Math.max(0, s.nb - 1), apercu: premier ? premier.texte.slice(0, 160) : '' };
      }),
    };
  }

  sujet(id, uid) {
    const s = this.one('SELECT * FROM sujets WHERE id = ?', id);
    if (!s) return { erreur: 'Ce sujet n’existe plus' };
    const msgs = this.rows('SELECT id, texte, auteur, avatar, cree, uid FROM messages WHERE sujet = ? ORDER BY id', id);
    const reac = this.rows(`SELECT r.message, r.emoji, r.uid FROM reactions r JOIN messages m ON m.id = r.message WHERE m.sujet = ?`, id);
    const parMsg = {};
    for (const r of reac) {
      const o = (parMsg[r.message] ||= {});
      const e = (o[r.emoji] ||= { n: 0, moi: false });
      e.n++; if (r.uid === uid) e.moi = true;
    }
    return {
      sujet: { id: s.id, salon: s.salon, titre: s.titre, etiquette: s.etiquette, auteur: s.auteur, avatar: s.avatar, cree: s.cree, epingle: !!s.epingle },
      messages: msgs.map(x => ({ id: x.id, texte: x.texte, auteur: x.auteur, avatar: x.avatar, cree: x.cree, moi: !!uid && x.uid === uid, reactions: parMsg[x.id] || {} })),
    };
  }

  nouveauSujet(b, ip) {
    const a = this.auteur(b); if (a.erreur) return a;
    if (!SALONS.includes(b.salon)) return { erreur: 'Salon inconnu' };
    const titre = propre(b.titre, MAX_TITRE), texte = propre(b.texte, MAX_TEXTE);
    if (titre.length < 3) return { erreur: 'Donne un titre à ton sujet' };
    if (!texte) return { erreur: 'Écris quelques mots pour lancer la discussion' };
    const etiquette = ETIQUETTES.includes(b.etiquette) ? b.etiquette : '';
    const attente = this.freine(['s:' + a.uid, 's:' + ip], DELAI_SUJET);
    if (attente) return { erreur: `Patiente ${attente} s avant d’ouvrir un autre sujet` };
    const t = Date.now();
    const s = this.one(`INSERT INTO sujets (salon, titre, etiquette, auteur, avatar, uid, cree, maj, nb) VALUES (?,?,?,?,?,?,?,?,1) RETURNING id`,
      b.salon, titre, etiquette, a.auteur, a.avatar, a.uid, t, t);
    this.sql.exec('INSERT INTO messages (sujet, texte, auteur, avatar, uid, cree) VALUES (?,?,?,?,?,?)', s.id, texte, a.auteur, a.avatar, a.uid, t);
    return { ok: true, id: s.id };
  }

  repondre(id, b, ip) {
    const a = this.auteur(b); if (a.erreur) return a;
    const s = this.one('SELECT id FROM sujets WHERE id = ?', id);
    if (!s) return { erreur: 'Ce sujet n’existe plus' };
    const texte = propre(b.texte, MAX_TEXTE);
    if (!texte) return { erreur: 'Ton message est vide' };
    const attente = this.freine(['m:' + a.uid, 'm:' + ip], DELAI_MESSAGE);
    if (attente) return { erreur: `Patiente ${attente} s avant d’envoyer un autre message` };
    const t = Date.now();
    this.sql.exec('INSERT INTO messages (sujet, texte, auteur, avatar, uid, cree) VALUES (?,?,?,?,?,?)', id, texte, a.auteur, a.avatar, a.uid, t);
    this.sql.exec('UPDATE sujets SET maj = ?, nb = nb + 1 WHERE id = ?', t, id);
    return { ok: true };
  }

  reagir(b) {
    if (!uidValide(b.uid) || !EMOJIS.includes(b.emoji)) return { erreur: 'Réaction impossible' };
    const msg = this.one('SELECT id FROM messages WHERE id = ?', +b.message);
    if (!msg) return { erreur: 'Message introuvable' };
    const deja = this.one('SELECT 1 AS x FROM reactions WHERE message = ? AND uid = ? AND emoji = ?', msg.id, b.uid, b.emoji);
    if (deja) this.sql.exec('DELETE FROM reactions WHERE message = ? AND uid = ? AND emoji = ?', msg.id, b.uid, b.emoji);
    else this.sql.exec('INSERT INTO reactions (message, uid, emoji) VALUES (?,?,?)', msg.id, b.uid, b.emoji);
    const n = this.one('SELECT COUNT(*) AS n FROM reactions WHERE message = ? AND emoji = ?', msg.id, b.emoji).n;
    return { ok: true, n, moi: !deja };
  }

  stats(jeu) {
    const n = this.one('SELECT AVG(note) AS moy, COUNT(*) AS n FROM notes WHERE jeu = ?', jeu);
    const ecrits = this.one("SELECT COUNT(*) AS n FROM notes WHERE jeu = ? AND texte IS NOT NULL AND texte != ''", jeu).n;
    return { moyenne: n.moy ? Math.round(n.moy * 10) / 10 : 0, votes: n.n, ecrits };
  }

  noter(b, ip) {
    const note = Math.round(+b.note);
    if (!uidValide(b.uid) || !JEUX.includes(b.jeu) || !(note >= 1 && note <= 5)) return { erreur: 'Note impossible' };
    const texte = propre(b.texte, MAX_AVIS);
    let auteur = null, avatar = null;
    if (texte) {
      const a = this.auteur(b); if (a.erreur) return a;
      auteur = a.auteur; avatar = a.avatar;
      const avant = this.one('SELECT texte FROM notes WHERE jeu = ? AND uid = ?', b.jeu, b.uid);
      if (!avant || avant.texte !== texte) {
        const attente = this.freine(['a:' + b.uid, 'a:' + ip], DELAI_MESSAGE);
        if (attente) return { erreur: `Patiente ${attente} s avant de publier un autre avis` };
      }
    }
    this.sql.exec('INSERT OR REPLACE INTO notes (jeu, uid, note, texte, auteur, avatar, maj) VALUES (?,?,?,?,?,?,?)',
      b.jeu, b.uid, note, texte || null, auteur, avatar, Date.now());
    return { ok: true, ...this.stats(b.jeu), mienne: note };
  }

  avis(jeu, uid) {
    if (!JEUX.includes(jeu)) return { erreur: 'Jeu inconnu' };
    const rep = [0, 0, 0, 0, 0];
    for (const r of this.rows('SELECT note, COUNT(*) AS n FROM notes WHERE jeu = ? GROUP BY note', jeu)) rep[r.note - 1] = r.n;
    const liste = this.rows(`SELECT rowid AS id, note, texte, auteur, avatar, maj, uid FROM notes
      WHERE jeu = ? AND texte IS NOT NULL AND texte != '' ORDER BY maj DESC LIMIT 200`, jeu);
    const mien = uidValide(uid) ? this.one('SELECT note, texte FROM notes WHERE jeu = ? AND uid = ?', jeu, uid) : null;
    return {
      ...this.stats(jeu), repartition: rep, mien: mien ? { note: mien.note, texte: mien.texte || '' } : null,
      avis: liste.map(a => ({ id: a.id, note: a.note, texte: a.texte, auteur: a.auteur, avatar: a.avatar, maj: a.maj, moi: a.uid === uid })),
    };
  }

  supprimer(b) {
    if (b.type === 'sujet') {
      const id = +b.id;
      this.sql.exec('DELETE FROM reactions WHERE message IN (SELECT id FROM messages WHERE sujet = ?)', id);
      this.sql.exec('DELETE FROM messages WHERE sujet = ?', id);
      this.sql.exec('DELETE FROM sujets WHERE id = ?', id);
      return { ok: true };
    }
    if (b.type === 'message') {
      const m = this.one('SELECT id, sujet FROM messages WHERE id = ?', +b.id);
      if (!m) return { ok: true };
      const premier = this.one('SELECT id FROM messages WHERE sujet = ? ORDER BY id LIMIT 1', m.sujet);
      if (premier && premier.id === m.id) return this.supprimer({ type: 'sujet', id: m.sujet });
      this.sql.exec('DELETE FROM reactions WHERE message = ?', m.id);
      this.sql.exec('DELETE FROM messages WHERE id = ?', m.id);
      this.sql.exec('UPDATE sujets SET nb = MAX(1, nb - 1) WHERE id = ?', m.sujet);
      return { ok: true };
    }
    if (b.type === 'avis') { this.sql.exec("UPDATE notes SET texte = NULL WHERE rowid = ?", +b.id); return { ok: true }; }
    return { erreur: 'Type inconnu' };
  }

  epingler(b) {
    const s = this.one('SELECT epingle FROM sujets WHERE id = ?', +b.id);
    if (!s) return { erreur: 'Sujet introuvable' };
    this.sql.exec('UPDATE sujets SET epingle = ? WHERE id = ?', s.epingle ? 0 : 1, +b.id);
    return { ok: true, epingle: !s.epingle };
  }
}


// ---------------------------------------------------------------
// Salle de jeu : relais temps réel entre quelques joueurs (6 au plus).
// Chaque joueur envoie son état complet ; la salle le renvoie aux autres
// avec son identifiant, et garde le dernier état de chacun : un nouvel
// arrivant le reçoit tout de suite, même si les autres joueurs ont mis
// le jeu en arrière-plan. Quand un joueur part, son état est effacé.
// La salle note aussi qui gagne : une victoire de duel ne compte au
// classement que si le perdant l'a reconnue, que les deux appareils
// sont différents et que la manche a duré au moins une minute.
// ---------------------------------------------------------------
export class Salle {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; }
  async fetch(req) {
    const socks = this.ctx.getWebSockets();
    if (socks.length >= 6) return new Response('Salle pleine', { status: 429 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    const peer = 'p' + crypto.randomUUID().replace(/-/g, '').slice(0, 12);
    const jeu = (new URL(req.url).pathname.match(/^\/salle\/([a-z0-9-]{2,20})\//) || [])[1] || '';
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ peer, jeu });
    server.send(JSON.stringify({ moi: peer }));
    // les joueurs déjà là : leur dernier état, sans attendre qu'ils parlent
    const vivants = new Set(socks.map(w => (w.deserializeAttachment() || {}).peer));
    for (const [k, v] of await this.ctx.storage.list({ prefix: 'p:' })) {
      if (vivants.has(k.slice(2))) server.send(v); else await this.ctx.storage.delete(k);
    }
    return new Response(null, { status: 101, webSocket: client });
  }
  diffuse(from, txt) {
    for (const ws of this.ctx.getWebSockets()) if (ws !== from) { try { ws.send(txt); } catch (e) { /* parti */ } }
  }
  async webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 8000) return;
    const { peer } = ws.deserializeAttachment() || {};
    if (!peer) return;
    let d; try { d = JSON.parse(msg); } catch (e) { return; }
    if (d && d.ping) { try { ws.send('{"pong":1}'); } catch (e) {} return; } // le client vérifie que sa connexion vit encore
    if (d && d.bonjour) this.diffuse(ws, JSON.stringify({ bonjour: peer }));
    else if (d && d.p && typeof d.p === 'object') {
      const txt = JSON.stringify({ peer, p: d.p });
      this.diffuse(ws, txt);
      // mémoire de la salle : au plus un enregistrement par seconde et par joueur (et toujours une fin de manche)
      this.dern ||= new Map();
      const t = Date.now(), sig = d.p.ph + '|' + d.p.g + '|' + d.p.win + '|' + d.p.lost, prev = this.dern.get(peer);
      if (!prev || t - prev.t > 1000 || prev.sig !== sig) { this.dern.set(peer, { t, sig }); await this.ctx.storage.put('p:' + peer, txt); }
      await this.suivre(ws, d.p);
    }
  }
  async suivre(ws, p) {
    const a = ws.deserializeAttachment() || {};
    if ((p.r !== 'a' && p.r !== 'b') || typeof p.g !== 'number') return;
    const avant = JSON.stringify(a);
    if (a.r !== p.r || a.g !== p.g) { a.r = p.r; a.g = p.g; a.t0 = Date.now(); }
    if (uidValide(p.uid)) { a.uid = p.uid; a.ps = propre(p.ps, MAX_PSEUDO); a.av = AVATARS.includes(p.av) ? p.av : 'lueur'; }
    a.win = p.win === a.r ? a.g : null;           // « j'ai gagné la manche g »
    a.lost = typeof p.lost === 'number' ? p.lost : null; // « j'ai perdu la manche g »
    if (JSON.stringify(a) !== avant) ws.serializeAttachment(a);
    // une victoire reconnue par l'autre joueur ?
    const tous = this.ctx.getWebSockets().map(w => ({ w, a: w.deserializeAttachment() || {} }));
    for (const W of tous) {
      const x = W.a;
      if (!x.win || x.cred === x.win || !x.uid || !JEUX.includes(x.jeu)) continue;
      const perdant = tous.find(L => L.a.r && L.a.r !== x.r && L.a.lost === x.win && L.a.uid && L.a.uid !== x.uid);
      if (!perdant || Date.now() - (x.t0 || Date.now()) < +(this.env.DUREE_MIN ?? 60e3)) continue; // DUREE_MIN : réglable pour les tests
      x.cred = x.win; W.w.serializeAttachment(x);
      try {
        await this.env.FORUM.get(this.env.FORUM.idFromName('forum')).fetch('https://salle/interne/victoire', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jeu: x.jeu, uid: x.uid, pseudo: x.ps, avatar: x.av }),
        });
      } catch (e) { /* le classement attendra */ }
    }
  }
  async webSocketClose(ws) {
    const { peer } = ws.deserializeAttachment() || {};
    if (peer) { this.diffuse(ws, JSON.stringify({ parti: peer })); await this.ctx.storage.delete('p:' + peer); }
    try { ws.close(); } catch (e) {}
  }
  async webSocketError(ws) { return this.webSocketClose(ws); }
}
