// Test du protocole des salles de duel, à deux (puis trois) clients.
// Lancer d'abord le serveur en local :   npx wrangler dev --port 8787 --var DUREE_MIN:0
// puis :                                  node test/salle.test.mjs [http://127.0.0.1:8787]
const HTTP = process.argv[2] || 'http://127.0.0.1:8787';
const WS = HTTP.replace(/^http/, 'ws');
const CODE = 'T' + Math.random().toString(36).slice(2, 6).toUpperCase();
const uid = () => 'test' + Math.random().toString(36).slice(2, 14).padEnd(12, 'x');
let ok = 0, ko = 0;
const verif = (cond, txt) => { if (cond) { ok++; console.log('  ✓ ' + txt); } else { ko++; console.log('  ✗ ' + txt); } };
const dort = ms => new Promise(r => setTimeout(r, ms));

function client(nom) {
  const c = { nom, msgs: [], moi: null };
  c.ws = new WebSocket(`${WS}/salle/qasr/${CODE}`);
  c.ws.onmessage = e => { const d = JSON.parse(e.data); if (d.moi) c.moi = d.moi; c.msgs.push(d); };
  c.ouvert = new Promise((res, rej) => { c.ws.onopen = res; c.ws.onerror = rej; });
  c.envoie = p => c.ws.send(JSON.stringify({ p }));
  c.recu = f => c.msgs.find(f);
  c.attend = async (f, ms = 2000) => { const t = Date.now(); while (Date.now() - t < ms) { const m = c.recu(f); if (m) return m; await dort(25); } return null; };
  return c;
}
const presence = (r, extra = {}) => ({ r, g: 1, ph: 'lobby', p: [0, 0, r === 'a' ? -30 : 30], ...extra });

console.log(`Salle ${CODE} sur ${WS}`);
console.log('1. Création : A entre et annonce son état, puis se tait (jeu en arrière-plan)');
const A = client('A'); await A.ouvert;
verif(!!(await A.attend(d => d.moi)), 'A reçoit son identifiant');
A.envoie(presence('a')); await dort(300);

console.log("2. Arrivée de B : il doit recevoir l'état de A sans que A ne parle");
const B = client('B'); await B.ouvert;
const vuA = await B.attend(d => d.peer && d.p && d.p.r === 'a', 1500);
verif(!!vuA, "B reçoit tout de suite le dernier état de A");
verif(vuA && vuA.peer === (await A.attend(d => d.moi)).moi, "cet état porte bien l'identifiant de A");

A.ws.send('{"ping":1}');
verif(!!(await A.attend(d => d.pong)), 'le serveur répond au battement de cœur (ping → pong)');
console.log('3. Détection mutuelle');
B.ws.send(JSON.stringify({ bonjour: 1 }));
verif(!!(await A.attend(d => d.bonjour)), 'A est prévenu de l’arrivée de B (bonjour)');
B.envoie(presence('b'));
verif(!!(await A.attend(d => d.peer && d.p && d.p.r === 'b')), "A reçoit l'état de B");
A.envoie(presence('a', { ph: 'plant' }));
verif(!!(await B.attend(d => d.peer && d.p && d.p.ph === 'plant')), "B reçoit les nouveaux états de A en direct");

console.log('4. Départ de A');
const idA = A.moi; A.ws.close(); 
verif(!!(await B.attend(d => d.parti === idA)), 'B est prévenu du départ de A');
const C = client('C'); await C.ouvert; await dort(400);
verif(!C.recu(d => d.peer === idA), "un nouvel arrivant ne reçoit plus l'état de A, parti");
verif(!!C.recu(d => d.peer && d.p && d.p.r === 'b'), "il reçoit bien celui de B, toujours là");
C.ws.close(); await dort(200);

console.log('5. Reconnexion de A en pleine partie');
B.envoie(presence('b', { ph: 'hunt' })); await dort(300);
const A2 = client('A2'); await A2.ouvert;
verif(!!(await A2.attend(d => d.peer && d.p && d.p.r === 'b' && d.p.ph === 'hunt', 1500)), "A reconnecté reçoit tout de suite l'état de B (manche en cours)");
A2.envoie(presence('a', { ph: 'hunt' }));
verif(!!(await B.attend(d => d.peer === A2.moi && d.p.ph === 'hunt')), 'B voit A revenu');

console.log('6. Victoire de duel validée par la salle');
const uA = uid(), uB = uid();
A2.envoie(presence('a', { ph: 'end', g: 1, win: 'a', uid: uA, ps: 'TestA', av: 'lueur' }));
B.envoie(presence('b', { ph: 'hunt', g: 1, uid: uB, ps: 'TestB', av: 'lueur' }));
await dort(600);
let tab = await (await fetch(`${HTTP}/api/classement?jeu=qasr&uid=${uA}`)).json();
verif(!tab.top.some(r => r.moi), "pas d'étoile tant que le perdant n'a pas reconnu la défaite");
B.envoie(presence('b', { ph: 'end', g: 1, lost: 1, uid: uB, ps: 'TestB', av: 'lueur' }));
await dort(800);
tab = await (await fetch(`${HTTP}/api/classement?jeu=qasr&uid=${uA}`)).json();
const ligne = tab.top.find(r => r.moi);
verif(ligne && ligne.duels === 1, 'le gagnant a 1 victoire de duel au classement');
A2.envoie(presence('a', { ph: 'end', g: 1, win: 'a', uid: uA, ps: 'TestA', av: 'lueur', s: 1 }));
await dort(600);
tab = await (await fetch(`${HTTP}/api/classement?jeu=qasr&uid=${uA}`)).json();
verif(tab.top.find(r => r.moi)?.duels === 1, 'la même manche ne compte pas deux fois');

console.log('7. Étoiles du solo');
const uS = uid(), post = b => fetch(`${HTTP}/api/classement`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jeu: 'qasr', uid: uS, pseudo: 'Solo', avatar: 'lueur', ...b }) }).then(r => r.json());
verif((await post({ etoiles: 999 })).ignore === true, "un total déclaré par le client (ancienne version) est ignoré");
verif((await post({ solo: 1 })).ok === true, 'une victoire en solo compte');
verif((await post({ solo: 1 })).attendre > 0, 'une deuxième dans les 90 s est refusée');

A2.ws.close(); B.ws.close();
console.log(`\n${ok} vérifications réussies, ${ko} échouées`);
process.exit(ko ? 1 : 0);
