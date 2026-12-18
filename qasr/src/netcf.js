// ---------------------------------------------------------------
// Salles de duel hors de Claude : relais WebSocket sur le serveur
// Cloudflare de Tabula. Même forme que le salon de Claude (presence,
// peers), pour que le jeu n'ait pas à savoir lequel il utilise.
// ---------------------------------------------------------------
const BASE = new URLSearchParams(location.search).get('salle') || 'wss://tabula.samuel-desbrus.workers.dev';

export function cfRoom() {
  return {
    join(name) {
      const code = name.replace(/^qasr-/, '').toUpperCase();
      return new Promise((resolve, reject) => {
        let mine = {}, ws = null, me = 'moi', left = false, opened = false, wait = 500, sendT = null, last = 0;
        const others = new Map();
        const url = `${BASE}/salle/qasr/${code}`;
        const send = () => {
          sendT = null; last = Date.now();
          if (ws && ws.readyState === 1) ws.send(JSON.stringify({ p: mine }));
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
          leave() { left = true; try { ws?.close(); } catch (e) {} return Promise.resolve(); },
        };
        const connect = () => {
          ws = new WebSocket(url);
          ws.onopen = () => {
            wait = 500;
            ws.send(JSON.stringify({ bonjour: 1 }));
            send();
            if (!opened) { opened = true; resolve(api); }
          };
          ws.onmessage = e => {
            let d; try { d = JSON.parse(e.data); } catch (err) { return; }
            if (d.moi) me = d.moi;
            else if (d.bonjour) send();
            else if (d.parti) others.delete(d.parti);
            else if (d.peer && d.p && typeof d.p === 'object') others.set(d.peer, Object.freeze({ peer: d.peer, by: null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: Object.freeze(d.p), updatedAt: Date.now() }));
          };
          ws.onclose = ev => {
            if (!opened) { reject(Object.assign(new Error('salle'), { code: ev.code === 1006 ? 'injoignable' : 'pleine' })); return; }
            others.clear();
            if (!left) { setTimeout(connect, wait); wait = Math.min(wait * 2, 8000); }
          };
        };
        connect();
      });
    },
  };
}
