// ---------------------------------------------------------------
// Points, étoiles, bazar (bonus à usage unique, accessoires) et
// classement Tabula. La bourse est gardée sur l'appareil ; le
// classement, lui, est tenu par le serveur de Tabula.
// ---------------------------------------------------------------
export const BONUS = {
  bouclier: { label: 'Bouclier', desc: 'Encaisse un tir à ta place', prix: 60, icon: '🛡️' },
  sac: { label: 'Sac de matériaux', desc: '+6 briques et +6 bois au départ', prix: 50, icon: '🎒' },
  sandales: { label: 'Sandales du vent', desc: 'Tu cours 12 % plus vite', prix: 80, icon: '🩴' },
  sonar: { label: 'Sonar rapide', desc: 'Le sonar recharge deux fois plus vite', prix: 60, icon: '📡' },
};
export const ACCESS = {
  fez: { label: 'Fez', prix: 1, icon: '🎩' },
  plume: { label: 'Plume', prix: 1, icon: '🪶' },
  turban: { label: 'Turban', prix: 2, icon: '👳' },
  lunettes: { label: 'Lunettes rétro', prix: 2, icon: '🥽' },
  couronne: { label: 'Couronne', prix: 3, icon: '👑' },
};
// outils : gagnés avec les étoiles, gardés pour toujours
export const OUTILS = {
  grappin: { label: 'Grappin', prix: 3, icon: '🪝', desc: 'Vise un mur ou un toit et hisse-toi jusqu’à lui' },
};
const KEY = 'qasr.bourse';
export const wallet = (() => {
  let w = { pts: 0, etoiles: 0, sac: {}, prochain: {}, acc: [], porte: null, outils: [] };
  try { Object.assign(w, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  if (!Array.isArray(w.outils)) w.outils = [];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) {} };
  return {
    get: () => w,
    buyBonus(id) { const b = BONUS[id]; if (!b || w.pts < b.prix) return false; w.pts -= b.prix; w.prochain[id] = (w.prochain[id] || 0) + 1; save(); return true; },
    buyAcc(id) { const a = ACCESS[id]; if (!a || w.acc.includes(id) || w.etoiles < a.prix) return false; w.etoiles -= a.prix; w.acc.push(id); w.porte = id; save(); return true; },
    buyTool(id) { const o = OUTILS[id]; if (!o || w.outils.includes(id) || w.etoiles < o.prix) return false; w.etoiles -= o.prix; w.outils.push(id); save(); return true; },
    has: id => (w.outils || []).includes(id),
    wear(id) { w.porte = w.acc.includes(id) && w.porte !== id ? id : null; save(); },
    // au début d'une partie : un exemplaire de chaque bonus acheté est consommé
    take() { const out = {}; for (const k in w.prochain) if (w.prochain[k] > 0) { out[k] = true; w.prochain[k]--; } save(); return out; },
    reward(pts, win) { w.pts += pts; if (win) { w.etoiles++; w.total = (w.total || 0) + 1; } save(); },
    total: () => w.total || 0,
  };
})();

// identité Tabula (même site : on lit le pseudo et l'avatar du forum)
export function tabulaId() {
  try {
    const g = k => JSON.parse(localStorage.getItem('tabula.' + k) || 'null');
    const uid = g('uid'); if (!uid) return null;
    return { uid, pseudo: g('pseudo') || '', avatar: g('avatar') || 'lueur' };
  } catch (e) { return null; }
}
const API = 'https://tabula.samuel-desbrus.workers.dev';
// une victoire en solo : le serveur la compte (au plus une toutes les 90 s, 10 par jour).
// Les victoires de duel, elles, sont constatées par la salle elle-même.
export async function sendScore() {
  const id = tabulaId(); if (!id || !id.pseudo) return false;
  try { await fetch(API + '/api/classement', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ jeu: 'qasr', uid: id.uid, pseudo: id.pseudo, avatar: id.avatar, solo: 1 }) }); return true; } catch (e) { return false; }
}
export async function getBoard() {
  const id = tabulaId();
  const r = await fetch(API + '/api/classement?jeu=qasr&uid=' + (id?.uid || ''));
  const d = await r.json();
  return { top: d.top || [], id };
}
