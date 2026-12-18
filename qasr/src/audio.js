// Sons synthétisés : vent, grillons la nuit, bruitages d'interaction.
let VOL = 1;
export function setVolume(v) { VOL = Math.max(0, Math.min(1, v)); if (master) master.gain.value = 0.9 * VOL; }
let ctx = null, master, windGain, windFilter, noiseBuf, nextCricket = 0;

export function initAudio() {
  if (ctx) { ctx.resume?.(); return; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  master = ctx.createGain();
  master.gain.value = 0.9 * VOL;
  master.connect(ctx.destination);
  const len = ctx.sampleRate * 3;
  const brown = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = brown.getChannelData(0);
  let b = 0;
  for (let i = 0; i < len; i++) { b = (b + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = b * 3.5; }
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const n = noiseBuf.getChannelData(0);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = brown; src.loop = true;
  windFilter = ctx.createBiquadFilter();
  windFilter.type = 'bandpass'; windFilter.frequency.value = 400; windFilter.Q.value = 0.7;
  windGain = ctx.createGain(); windGain.gain.value = 0.0;
  src.connect(windFilter).connect(windGain).connect(master);
  src.start();
}

// tension : pulsation de tambour quand un drapeau est volé
let tensionOn = false, nextBeat = 0, beatN = 0;
export function setTension(on) { tensionOn = !!on; }
export function updateAudio(t, night) {
  if (!ctx) return;
  const now = ctx.currentTime;
  if (tensionOn && now > nextBeat) {
    nextBeat = now + 0.32; beatN++;
    const o = blip(beatN % 2 ? 70 : 55, now, 0.18, 0.22, 'sine'); o.frequency.exponentialRampToValueAtTime(40, now + 0.18);
    if (beatN % 4 === 0) blip(330, now, 0.12, 0.04, 'triangle');
  }
  windFilter.frequency.setTargetAtTime(320 + 180 * Math.sin(t * 0.13) + 110 * Math.sin(t * 0.37), now, 0.5);
  windGain.gain.setTargetAtTime(0.2 + 0.1 * Math.sin(t * 0.21) + 0.05 * Math.sin(t * 0.71), now, 0.6);
  if (night > 0.5 && now > nextCricket) {
    nextCricket = now + 0.5 + Math.random() * 1.2;
    const f = 4300 + Math.random() * 500;
    for (let i = 0; i < 3; i++) blip(f, now + i * 0.07, 0.04, 0.012 * night);
  }
}

let OUT = null;
function blip(freq, at, dur, vol, type = 'sine') {
  const master = OUT || masterNode();
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(vol, at + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(master);
  o.start(at); o.stop(at + dur + 0.05);
  return o;
}

function burst(at, dur, vol, type, freq, q = 1) {
  const master = OUT || masterNode();
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf;
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(vol, at);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  s.connect(f).connect(g).connect(master);
  s.start(at, Math.random() * 0.5); s.stop(at + dur + 0.05);
  return f;
}

function masterNode() { return master; }
// v : volume, pan : -1 (gauche) à 1 (droite)
export function sfx(name, v = 1, pan = 0) {
  if (!ctx) return;
  const t = ctx.currentTime;
  OUT = null;
  if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); p.connect(master); OUT = p; }
  switch (name) {
    case 'whoosh': { const f = burst(t, 0.25, 0.22 * v, 'bandpass', 900, 1.2); f.frequency.linearRampToValueAtTime(2600, t + 0.2); blip(300, t, 0.08, 0.08 * v, 'triangle'); break; }
    case 'alarm': for (let i = 0; i < 4; i++) { blip(880, t + i * 0.22, 0.11, 0.09 * v, 'square'); blip(660, t + i * 0.22 + 0.11, 0.11, 0.09 * v, 'square'); } break;
    case 'sonar': { const o = blip(1200, t, 0.9, 0.08 * v); o.frequency.exponentialRampToValueAtTime(500, t + 0.9); blip(1200, t + 0.45, 0.5, 0.03 * v); break; }
    case 'roll': burst(t, 0.3, 0.12 * v, 'lowpass', 600); break;
    case 'zap': { const o = blip(1400, t, 0.16, 0.09 * v, 'square'); o.frequency.exponentialRampToValueAtTime(220, t + 0.15); const o2 = blip(2100, t, 0.1, 0.05 * v, 'sawtooth'); o2.frequency.exponentialRampToValueAtTime(400, t + 0.1); break; }
    case 'build': burst(t, 0.14, 0.35 * v, 'lowpass', 500); blip(180, t, 0.1, 0.12 * v, 'triangle'); burst(t + 0.07, 0.08, 0.15 * v, 'bandpass', 1500, 3); break;
    case 'thud': burst(t, 0.1, 0.22 * v, 'lowpass', 520); blip(95, t, 0.09, 0.1 * v, 'sine'); break;
    case 'hurt': { const o = blip(320, t, 0.22, 0.16 * v, 'sawtooth'); o.frequency.exponentialRampToValueAtTime(90, t + 0.2); burst(t, 0.12, 0.25 * v, 'lowpass', 700); break; }
    case 'emote': blip(740, t, 0.12, 0.07 * v, 'triangle'); blip(990, t + 0.08, 0.16, 0.06 * v, 'triangle'); break;
    case 'chip': burst(t, 0.08, 0.25 * v, 'bandpass', 1100, 2); break;
    case 'crumble': for (let i = 0; i < 5; i++) burst(t + i * 0.07, 0.25, 0.22 * v, 'lowpass', 400 + i * 120); break;
    case 'hit': blip(880, t, 0.12, 0.12 * v, 'square'); blip(1320, t + 0.05, 0.18, 0.1 * v); break;
    case 'reload': burst(t, 0.08, 0.2 * v, 'bandpass', 1800, 4); burst(t + 0.18, 0.08, 0.2 * v, 'bandpass', 2200, 4); break;
    case 'stepfar': burst(t, 0.1, 0.09 * v, 'lowpass', 700); break;
    case 'step': burst(t, 0.09, 0.05 * v, 'lowpass', 900); break;
    case 'wood': burst(t, 0.12, 0.5, 'bandpass', 380, 3); blip(140, t, 0.12, 0.25, 'triangle'); break;
    case 'creak': { const o = blip(220, t, 0.7, 0.05, 'sawtooth'); o.frequency.linearRampToValueAtTime(150, t + 0.7); break; }
    case 'splash': burst(t, 0.6, 0.35, 'bandpass', 1400, 0.8); burst(t + 0.15, 0.4, 0.15, 'highpass', 2500); break;
    case 'pour': for (let i = 0; i < 8; i++) burst(t + i * 0.3, 0.5, 0.12, 'bandpass', 1100 + Math.random() * 600, 1); break;
    case 'rope': for (let i = 0; i < 6; i++) burst(t + i * 0.22, 0.12, 0.12, 'bandpass', 700, 4); break;
    case 'pick': blip(660, t, 0.18, 0.12); blip(990, t + 0.06, 0.2, 0.08); break;
    case 'fire': burst(t, 0.5, 0.25, 'lowpass', 600); blip(520, t + 0.05, 0.4, 0.05); break;
    case 'chime': [523, 659, 784].forEach((f, i) => blip(f, t + i * 0.12, 1.4, 0.07)); break;
  }
  OUT = null;
}
