// ---------------------------------------------------------------
// Salles de duel : relais WebSocket sur le serveur Cloudflare de
// Tabula. Même forme que le salon de Claude (presence, peers), pour
// que le jeu n'ait pas à savoir lequel il utilise.
// La salle garde le dernier état de chaque joueur et le donne au
// nouvel arrivant. Côté client : battement de cœur toutes les 4 s,
// et reconnexion si la connexion est morte (téléphone mis en veille,
// onglet en arrière-plan, réseau coupé).
// ---------------------------------------------------------------
const BASE = new URLSearchParams(location.search).get('salle') || 'wss://tabula.samuel-desbrus.workers.dev';

export function cfRoom() {
  return {
    join(name) {
      const code = name.replace(/^qasr-/, '').toUpperCase();
      return new Promise((resolve, reject) => {
        let mine = {}, ws = null, me = 'moi', left = false, opened = false, wait = 500, sendT = null, last = 0;
        let lastRx = Date.now(), pongs = false, beat = null;
        const others = new Map();
        const url = `${BASE}/salle/qasr/${code}`;
        const send = () => {
          sendT = null; last = Date.now();
          if (ws && ws.readyState === 1) ws.send(JSON.stringify({ p: mine }));
        };
        // connexion morte ou douteuse : on la jette et on en ouvre une neuve
        const renew = () => {
          if (left) return;
          const old = ws; ws = null;
          if (old) { old.onopen = old.onmessage = old.onclose = old.onerror = null; try { old.close(); } catch (e) {} }
          others.clear();
          connect();
        };
        const api = {
          name,
          presence(patch) {
            mine = Object.freeze({ ...mine, ...patch });
            // au plus ~12 envois par seconde
            if (!sendT) sendT = setTimeout(send, Math.max(0, 80 - (Date.now() - last)));
            return Promise.resolve();
          },
          peers() {
            const now = Date.now();
            const list = [{ peer: me, by: null, isMe: true, sameTab: true, kind: 'viewer', guest: false, presence: mine, updatedAt: now }];
            for (const o of others.values()) list.push(o);
            return list;
          },
          connected: () => !!ws && ws.readyState === 1,
          leave() { left = true; clearInterval(beat); document.removeEventListener('visibilitychange', onVis); try { ws?.close(); } catch (e) {} return Promise.resolve(); },
          _drop: renew, // pour les tests : simule une coupure réseau
        };
        const connect = () => {
          let s;
          try { s = new WebSocket(url); } catch (e) { if (!opened) reject(Object.assign(e, { code: 'injoignable' })); else setTimeout(connect, wait); return; }
          ws = s;
          s.onopen = () => {
            wait = 500; lastRx = Date.now();
            s.send(JSON.stringify({ bonjour: 1 }));
            send();
            if (!opened) { opened = true; resolve(api); }
          };
          s.onmessage = e => {
            lastRx = Date.now();
            let d; try { d = JSON.parse(e.data); } catch (err) { return; }
            if (d.pong) pongs = true;
            else if (d.moi) me = d.moi;
            else if (d.bonjour) send();
            else if (d.parti) others.delete(d.parti);
            else if (d.peer && d.p && typeof d.p === 'object') others.set(d.peer, Object.freeze({ peer: d.peer, by: null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: Object.freeze(d.p), updatedAt: Date.now() }));
          };
          s.onclose = ev => {
            if (ws !== s) return;
            if (!opened) { reject(Object.assign(new Error('salle'), { code: ev.code === 1006 ? 'injoignable' : 'pleine' })); return; }
            others.clear(); ws = null;
            if (!left) { setTimeout(() => { if (!ws && !left) connect(); }, wait); wait = Math.min(wait * 2, 8000); }
          };
        };
        // battement de cœur : si le serveur sait répondre et ne répond plus, la connexion est morte
        beat = setInterval(() => {
          if (!ws || ws.readyState !== 1) return;
          if (pongs && Date.now() - lastRx > 10000) { renew(); return; }
          try { ws.send('{"ping":1}'); } catch (e) {}
        }, 4000);
        // retour au premier plan : on vérifie tout de suite et on se réannonce
        const onVis = () => {
          if (document.hidden || left) return;
          if (!ws || ws.readyState !== 1) { if (!ws) connect(); return; }
          const t = Date.now();
          try { ws.send('{"ping":1}'); ws.send(JSON.stringify({ bonjour: 1 })); } catch (e) {}
          send();
          setTimeout(() => { if (pongs && lastRx < t && !left) renew(); }, 2500);
        };
        document.addEventListener('visibilitychange', onVis);
        connect();
      });
    },
  };
}
