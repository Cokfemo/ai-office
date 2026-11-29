/* FEMO HQ — AI Agent Office. VECTOR TRIAL skin. Original art & code. Live data via ../status.json */
(function () {
'use strict';
/* ---------- grid & rooms ---------- */
const W = 28, H = 20;
const ROOMS = [
  { id: 'research', name: 'RESEARCH LAB', x: 0,  y: 0,  w: 7,  h: 6, color: '#5dd8ff', desc: 'Digging into topics and sources' },
  { id: 'front',    name: 'FRONT OFFICE', x: 7,  y: 0,  w: 7,  h: 6, color: '#2ee6c8', lx: 10.5, ly: 3.4, desc: 'First point of contact' },
  { id: 'command',  name: 'COMMAND DECK', x: 14, y: 0,  w: 7,  h: 6, color: '#ff8c42', lx: 17.5, ly: 3.4, desc: 'Planning and priorities' },
  { id: 'writers',  name: "WRITERS' ROOM",x: 21, y: 0,  w: 7,  h: 6, color: '#b06bff', desc: 'Scripts, posts and copy' },
  { id: 'edit',     name: 'EDIT BAY',     x: 0,  y: 6,  w: 7,  h: 7, color: '#ff5d8f', desc: 'Video editing and reels' },
  { id: 'brain',    name: 'AI AGENT HQ',  x: 7,  y: 6,  w: 14, h: 7, color: '#2ee6c8', lx: 9.9, ly: 12.35, desc: 'The shared brain - everything reports here' },
  { id: 'ops',      name: 'OPS ROOM',     x: 21, y: 6,  w: 7,  h: 7, color: '#9d7bff', desc: 'Operations and automation' },
  { id: 'game',     name: 'GAME ROOM',    x: 0,  y: 13, w: 7,  h: 7, color: '#ff5de1', desc: 'Breaks and ping-pong' },
  { id: 'growth',   name: 'GROWTH STUDIO',x: 7,  y: 13, w: 7,  h: 7, color: '#5da9ff', desc: 'Views, subscribers and reach' },
  { id: 'pantry',   name: 'PANTRY',       x: 14, y: 13, w: 7,  h: 7, color: '#ffd35d', desc: 'Coffee and snacks' },
  { id: 'nap',      name: 'DORM',         x: 21, y: 13, w: 7,  h: 7, color: '#c9a0ff', lx: 24.5, ly: 12.6, desc: 'Beds - agents not working sleep here' },
  { id: 'ceooffice', name: 'CEO OFFICE', x: 14, y: 20, w: 7, h: 7.25, color: '#ffb35d', lx: 17.5, ly: 26.8, desc: 'The boss office - big desk' },
  { id: 'meeting', name: 'MEETING ROOM', x: 14, y: 27.25, w: 7, h: 9.75, color: '#3a62b8', lx: 17.5, ly: 25.55, desc: 'Team meetings around the big table' }
];
const roomById = id => ROOMS.find(r => r.id === id);
/* ---------- agents ---------- */
// home: room + position behind desk. shirt drives chip color.
const AGENTS = [
  { id: 'femo',   name: 'Femo',   role: 'CEO',            spr: 'femo',   shirt: '#ff8c42', room: 'ceooffice', home: [3.5, 3.0] },
  { id: 'max',  name: 'Max',  role: 'Chief of Staff', spr: 'max',  shirt: '#2b4c8c', room: 'command', home: [1.25, 0.65] },
  { id: 'ruby',  name: 'Ruby',  role: 'Planning',       spr: 'ruby',  shirt: '#c0ff5d', room: 'command', home: [2.65, 1.55] },
  { id: 'mia',   name: 'Mia',   role: 'Writing',        spr: 'mia',   shirt: '#5da9ff', room: 'writers', home: [1.25, 0.65] },
  { id: 'leo',  name: 'Leo',  role: 'Video Edit',     spr: 'leo',  shirt: '#b06bff', room: 'edit',    home: [1.25, 0.65] },
  { id: 'theo',   name: 'Theo',   role: 'Voiceover',      spr: 'theo',   shirt: '#5dd8ff', room: 'edit',    home: [2.85, 1.55] },
  { id: 'owen',   name: 'Owen',   role: 'Operations',     spr: 'owen',   shirt: '#2ee6c8', room: 'ops',     home: [1.25, 0.65] },
  { id: 'finn',   name: 'Finn',   role: 'Data',           spr: 'finn',   shirt: '#8c9eff', room: 'ops',     home: [2.85, 1.55] },
  { id: 'lily',  name: 'Lily',  role: 'Growth',         spr: 'lily',  shirt: '#ff5d8f', room: 'growth',  home: [1.15, 0.65] },
  { id: 'nora',   name: 'Nora',   role: 'Design',         spr: 'nora',   shirt: '#ff6b6b', room: 'growth',  home: [2.5, 3.5] },
  { id: 'hazel',   name: 'Hazel',   role: 'Social Media',   spr: 'hazel',   shirt: '#ff5de1', room: 'growth',  home: [2.05, 1.55] },
  { id: 'ivy',   name: 'Ivy',   role: 'Quality',        spr: 'ivy',   shirt: '#7dff8a', room: 'ops',     home: [2.5, 3.5] },
  { id: 'oscar',   name: 'Oscar',   role: 'Testing',        spr: 'oscar',   shirt: '#5dffe0', room: 'ops',     home: [4.5, 4.5] },
  { id: 'jack',  name: 'Jack',  role: 'Research',       spr: 'jack',  shirt: '#ffd35d', room: 'research',home: [1.35, 0.85] },
  { id: 'emma',  name: 'Emma',  role: 'Front Desk',     spr: 'emma',  shirt: '#4de3c2', room: 'front',   home: [1.8, 0.65] },
  { id: 'sam',  name: 'Sam',  role: 'Pantry',         spr: 'sam',  shirt: '#f2f2f2', room: 'pantry',  home: [1.7, 1.3] },
  { id: 'ben',   name: 'Ben',   role: 'Intern',         spr: 'ben',   shirt: '#ffb35d', room: 'growth',  home: [5.0, 3.0] },
  { id: 'zoe',   name: 'Zoe',   role: 'Rest',           spr: 'zoe',   shirt: '#c9a0ff', room: 'nap',     home: [1.5, 1.5] },
  { id: 'sofia',  name: 'Sofia',  role: 'Security',       spr: 'sofia',  shirt: '#9aa7c7', room: 'front',   home: [3.5, 4.5] }
];
const agentById = id => AGENTS.find(a => a.id === id);
/* desk seats: where each agent sits (behind their desk, reel-style) */
const SEATS = {
  jack: [3.124, 0.25], emma: [7.624, 0.25], max: [14.724, 0.25], ruby: [17.924, 0.25],
  mia: [21.724, 0.25], leo: [0.624, 6.25], theo: [3.924, 6.25], femo: [16.294, 22.55],
  owen: [21.724, 6.25], finn: [25.024, 6.25], lily: [7.624, 13.25], hazel: [10.924, 13.25]
};
/* ---------- default live status (status.json overrides) ---------- */
const DEFAULT_STATUS = {
  updated: '2026-11-29T17:40:00+02:00',
  counters: { running: 6, done: 11, waiting: 1 },
  agents: {
    femo:  { status: 'working', task: 'Running the office from the boss desk', progress: 0.7 },
    mia:  { status: 'working', task: 'Writing the script for the next Leh Keda video', progress: 0.65 },
    leo: { status: 'working', task: 'Cutting the new reel, second pass', progress: 0.3 },
    owen:  { status: 'working', task: 'Sweeping the task queue and inboxes', progress: 0.8 },
    finn:  { status: 'working', task: 'Preparing the Pi ecosystem daily numbers', progress: 0.45 },
    emma: { status: 'working', task: 'Triaging new messages', progress: 0.55 },
    max: { status: 'waiting', task: 'Needs your OK to publish the finger-pick update' },
    ben:  { status: 'rest',    task: 'On a break' },
    zoe:  { status: 'sleep',   task: 'Recharging' }
  },
  waitingList: [ { agent: 'max', text: 'Approve publishing the finger-pick sound update' } ],
  doneList: [ 'Morning inbox sweep', 'Pi large-transfer watch: no alerts', 'Reel summary sent', 'finger-pick v1 deployed', 'Character sheet approved' ],
  brief: [ 'No urgent approvals before this evening', 'Pi watch running every hour', '2 videos ready to publish' ],
  activity: [
    { time: '17:20', text: 'Mia finished the script draft' },
    { time: '17:05', text: 'Owen updated the daily report' },
    { time: '16:48', text: 'Leo picked up the reel edit' },
    { time: '16:30', text: 'Morning brief delivered' }
  ]
};
let STATUS = DEFAULT_STATUS;
/* ---------- sprite atlas (AI-generated, transparent, 280x420 cells) ---------- */
const CELLW = 280, CELLH = 420;
const CELLS = {femo:[0,0],max:[280,0],ruby:[560,0],mia:[840,0],leo:[1120,0],theo:[0,420],owen:[280,420],finn:[560,420],lily:[840,420],nora:[1120,420],hazel:[0,840],ivy:[280,840],oscar:[560,840],jack:[840,840],emma:[1120,840],sam:[0,1260],ben:[280,1260],zoe:[560,1260],sofia:[840,1260],human1:[1120,1260],human2:[0,1680],sleep1:[280,1680],sleep2:[560,1680]};
const atlas = new Image();
let atlasReady = false;
atlas.onload = () => { atlasReady = true; };

/* ---------- canvas setup ---------- */
const cv = document.getElementById('map'), ctx = cv.getContext('2d');
/* ---------- vector skin: every colour is lifted to a light, flat, illustrator-like palette ---------- */
let RAW = false, dragA = null, lastAgentTap = null;
const SKINC = new Map();
function skinColor(c) {
  if (RAW || typeof c !== 'string') return c;
  let r = SKINC.get(c); if (r) return r;
  let R, G, B, A = 1, m;
  if ((m = /^#([0-9a-f]{3})$/i.exec(c))) { const h = m[1]; R = parseInt(h[0] + h[0], 16); G = parseInt(h[1] + h[1], 16); B = parseInt(h[2] + h[2], 16); }
  else if ((m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(c))) { const n = parseInt(m[1], 16); R = n >> 16 & 255; G = n >> 8 & 255; B = n & 255; if (m[2]) A = parseInt(m[2], 16) / 255; }
  else if ((m = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?\s*\)$/i.exec(c))) { R = +m[1]; G = +m[2]; B = +m[3]; if (m[4] != null) A = +m[4]; }
  else { SKINC.set(c, c); return c; }
  R /= 255; G /= 255; B /= 255;
  const mx = Math.max(R, G, B), mn = Math.min(R, G, B); let L = (mx + mn) / 2, S = 0, Hh = 0;
  if (mx !== mn) { const d = mx - mn; S = L > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); Hh = mx === R ? (G - B) / d + (G < B ? 6 : 0) : mx === G ? (B - R) / d + 2 : (R - G) / d + 4; Hh *= 60; }
  L = 1 - (1 - L) * 0.30; S = Math.min(1, S * 1.15);
  const q = L < 0.5 ? L * (1 + S) : L + S - L * S, p = 2 * L - q;
  const f = t => { t = (t + 360) % 360 / 360; t = t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; return Math.round(t * 255); };
  const o = S === 0 ? [Math.round(L * 255), Math.round(L * 255), Math.round(L * 255)] : [f(Hh + 120), f(Hh), f(Hh - 120)];
  r = 'rgba(' + o[0] + ',' + o[1] + ',' + o[2] + ',' + A.toFixed(3) + ')';
  SKINC.set(c, r); return r;
}
['fillStyle', 'strokeStyle', 'shadowColor'].forEach(k => {
  const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k);
  Object.defineProperty(ctx, k, { get() { return d.get.call(ctx); }, set(v) { d.set.call(ctx, skinColor(v)); }, configurable: true });
});
const _acs = CanvasGradient.prototype.addColorStop;
CanvasGradient.prototype.addColorStop = function (o, c) { return _acs.call(this, o, skinColor(c)); };

let FS = false, ZOOM = 1, GESTURE = false, FX = true; // FX: glow/shadow/gradient effects; off during zoom gestures and on very large canvases
let ts = 8, ox = 0, oy = 0, cw = 0, ch = 0;
function resize() {
  cw = cv.clientWidth; 
  ts = Math.max(6, Math.floor((cw - 14) / (W + H + 5))); // big floor, readable tiles; pan to explore
  if (FS && ZOOM === 1) ts = Math.max(6, Math.min(ts, Math.floor((window.innerHeight - 56) / 32)));
  ch = Math.round(31 * ts) + 50;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  while (dpr > 1 && cw * ch * dpr * dpr > 4.6e6) dpr -= 0.25; // keep big zoom light on weak phones
  cv.style.height = ch + 'px';
  const nw = Math.round(cw * dpr), nh = Math.round(ch * dpr);
  if (cv.width !== nw) cv.width = nw; if (cv.height !== nh) cv.height = nh;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  TS0 = ts; OX0 = cw / 2 - 2.5 * ts; OY0 = 40;
  layout();
}
/* normal view: pinch / double-tap zoom with one-finger pan, clamped to the map; fit view has nothing to pan */
let TS0 = 8, OX0 = 0, OY0 = 0, VZ = 1, panX = 0, panY = 0;
function layout() {
  if (FS) VZ = 1;
  const cx = cw / 2, cy = ch / 2;
  const bx0 = OX0 - 23.5 * TS0, bx1 = OX0 + 28.5 * TS0, by0 = OY0 - 2 * TS0, by1 = OY0 + 30 * TS0;
  const L = cx + (bx0 - cx) * VZ, R = cx + (bx1 - cx) * VZ, T = cy + (by0 - cy) * VZ, B = cy + (by1 - cy) * VZ;
  panX = R - L <= cw ? 0 : Math.min(-L, Math.max(cw - R, panX));
  panY = B - T <= ch ? 0 : Math.min(-T, Math.max(ch - B, panY));
  if (VZ <= 1.001) { VZ = 1; panX = 0; panY = 0; }
  ts = TS0 * VZ; ox = cx + (OX0 - cx) * VZ + panX; oy = cy + (OY0 - cy) * VZ + panY;
  cv.style.touchAction = FS ? '' : (VZ > 1.02 ? 'none' : 'pan-y'); // FS: the stylesheet decides (an old inline value from the normal view must not leak in) // zoomed in: finger pans the map; fit: finger scrolls the page
}
let lastW = 0;
window.addEventListener('resize', () => { if (!FS && cv.clientWidth !== lastW) { lastW = cv.clientWidth; resize(); } }); // ignore mobile URL-bar height jitter
resize(); lastW = cv.clientWidth;
const P = (gx, gy) => [ox + (gx - gy) * ts, oy + (gx + gy) * ts * 0.5];
const INV = (sx, sy) => {
  const a = (sx - ox) / ts, b = (sy - oy) / (ts * 0.5);
  return [(a + b) / 2, (b - a) / 2];
};
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.min(255, Math.max(0, Math.round(r * f))); g = Math.min(255, Math.max(0, Math.round(g * f))); b = Math.min(255, Math.max(0, Math.round(b * f)));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}
/* ---------- iso drawing ---------- */
function poly(pts, fill, stroke, lw, glow) {
  ctx.beginPath();
  pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) {
    if (glow && FX) { ctx.save(); ctx.shadowColor = stroke; ctx.shadowBlur = glow; ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke();
  }
}
function isoBox(gx, gy, w, d, hPx, cTop, cLeft, cRight) {
  const a = P(gx, gy), b = P(gx + w, gy), c = P(gx + w, gy + d), e = P(gx, gy + d);
  poly([[a[0], a[1] - hPx], [b[0], b[1] - hPx], [c[0], c[1] - hPx], [e[0], e[1] - hPx]], cTop);
  poly([e, c, [c[0], c[1] - hPx], [e[0], e[1] - hPx]], cLeft);
  poly([b, c, [c[0], c[1] - hPx], [b[0], b[1] - hPx]], cRight);
}
function isoSlab(gx, gy, w, d, h0, h1, cTop, cLeft, cRight) {
  const a = P(gx, gy), b = P(gx + w, gy), c = P(gx + w, gy + d), e = P(gx, gy + d);
  poly([[a[0], a[1] - h1], [b[0], b[1] - h1], [c[0], c[1] - h1], [e[0], e[1] - h1]], cTop);
  poly([[e[0], e[1] - h0], [c[0], c[1] - h0], [c[0], c[1] - h1], [e[0], e[1] - h1]], cLeft);
  poly([[b[0], b[1] - h0], [c[0], c[1] - h0], [c[0], c[1] - h1], [b[0], b[1] - h1]], cRight);
}
function desk(gx, gy, color, big) {
  // reel style: slim warm-wood top on thin dark legs, green glowing monitor
  const w = big ? 2.4 : 1.5, d = big ? 1.05 : 0.8;
  // full low-walled pod around the desk square; lit ridge in the zone's carpet color
  const CC = [shade(color, 0.62), shade(color, 0.46), shade(color, 0.37)], cwT = 0.3, cwH = ts * 1.05;
  const px0 = gx - 0.45, px1 = gx + w + 0.15, py0 = gy - 0.8, py1 = gy + d + 0.8;
  const sy0 = gy > 1.2 ? py0 : 0.1;
  const pR = (a, b) => poly([[a[0], a[1] - cwH], [b[0], b[1] - cwH]], null, color, 1.5, 5);
  const pWX = (x, y0, y1) => { isoBox(x, y0, cwT, y1 - y0, cwH, CC[0], CC[1], CC[2]); pR(P(x + cwT / 2, y0), P(x + cwT / 2, y1)); };
  const pWY = (y, x0, x1) => { isoBox(x0, y, x1 - x0, cwT, cwH, CC[0], CC[1], CC[2]); pR(P(x0, y + cwT / 2), P(x1, y + cwT / 2)); };

  const topH = ts * 0.62, th = ts * 0.15;
  const lw = 0.09;
  [[gx + 0.08, gy + 0.08], [gx + w - lw - 0.08, gy + 0.08], [gx + 0.08, gy + d - lw - 0.08], [gx + w - lw - 0.08, gy + d - lw - 0.08]]
    .forEach(l => isoBox(l[0], l[1], lw, lw, topH, '#2b3040', '#20242f', '#181c26'));
  if (big) {
    // executive desk: walnut pedestals with drawers, thick top, leather pad
    isoBox(gx + 0.05, gy + 0.08, 0.6, d - 0.16, topH, '#4e301b', '#3d2415', '#2e1a0f');
    isoBox(gx + w - 0.65, gy + 0.08, 0.6, d - 0.16, topH, '#4e301b', '#3d2415', '#2e1a0f');
    isoSlab(gx - 0.08, gy - 0.06, w + 0.16, d + 0.12, topH, topH + th * 1.4, '#7a4a2a', '#5e3820', '#4a2a16');
    isoSlab(gx + 0.5, gy + 0.18, w - 1.0, d - 0.36, topH + th * 1.4, topH + th * 1.55, '#2b3140', '#222733', '#1b1f29');
    [0.3, 0.52].forEach(f => { const q = P(gx + 0.35, gy + d - 0.08 + 0 * f); });
  } else
  isoSlab(gx, gy, w, d, topH, topH + th, '#7b4b2b', '#5d3a21', '#47291a');
  // monitor seen from behind (the screen faces the person sitting at the desk): stand, dark casing, vents, logo dot
  const m = P(gx + w / 2, gy + d * 0.72);
  const mw = ts * 1.2, mh = ts * 0.7, baseY = m[1] - topH - th;
  ctx.fillStyle = '#12151f'; // foot and neck
  ctx.beginPath(); ctx.ellipse(m[0], baseY - 0.5, ts * 0.34, ts * 0.13, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#1b1f2c'; ctx.fillRect(m[0] - ts * 0.09, baseY - ts * 0.42, ts * 0.18, ts * 0.42);
  const top = baseY - ts * 0.34 - mh, lx = m[0] - mw / 2;
  ctx.fillStyle = '#0d1018'; ctx.fillRect(lx - 1, top - 1, mw + 2, mh + 2);           // outline
  ctx.fillStyle = '#2c3242'; ctx.fillRect(lx, top, mw, mh);                              // back shell
  ctx.fillStyle = '#394058'; ctx.fillRect(lx, top, mw, Math.max(1.2, ts * 0.1));         // lit top edge
  ctx.fillStyle = '#222736'; ctx.fillRect(lx + mw * 0.1, top + mh * 0.2, mw * 0.8, mh * 0.62); // recessed panel
  ctx.fillStyle = '#171b27';
  for (let i = 0; i < 3; i++) ctx.fillRect(lx + mw * 0.18, top + mh * (0.3 + i * 0.14), mw * 0.5, Math.max(0.8, ts * 0.04)); // vents
  ctx.fillStyle = '#5a6482'; ctx.beginPath(); ctx.arc(m[0] + mw * 0.26, top + mh * 0.62, Math.max(1.2, ts * 0.07), 0, 7); ctx.fill(); // logo dot
  ctx.fillStyle = '#46e88c'; ctx.fillRect(lx + mw - ts * 0.16, top + mh - ts * 0.1, ts * 0.08, ts * 0.05); // power led
  const mTop = top;
  // soft dim light pooling over the desk (skipped while zooming / on very large canvases)
  if (!FX) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(m[0], mTop, 2, m[0], mTop, ts * 2.4);
  g.addColorStop(0, 'rgba(255,224,170,.20)');
  g.addColorStop(0.55, 'rgba(255,224,170,.08)');
  g.addColorStop(1, 'rgba(255,224,170,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(m[0], mTop, ts * 2.4, 0, 7); ctx.fill();
  ctx.restore();
}
function wchair(cx, cy, back) {
    const top = '#94653a', l = '#734a2a', r = '#573820', lg = ['#573820', '#432b18', '#33200f'];
  [[0.04, 0.04], [0.56, 0.04], [0.04, 0.56], [0.56, 0.56]].forEach(o => isoBox(cx + o[0], cy + o[1], 0.1, 0.1, ts * 0.3, lg[0], lg[1], lg[2]));
  isoSlab(cx, cy, 0.7, 0.7, ts * 0.3, ts * 0.42, top, l, r);
  const bh = ts * 1.0;
  if (back === 'w') isoSlab(cx, cy, 0.1, 0.7, ts * 0.42, bh, '#85582f', l, r);
  if (back === 'e') isoSlab(cx + 0.6, cy, 0.1, 0.7, ts * 0.42, bh, '#85582f', l, r);
  if (back === 'n') isoSlab(cx, cy, 0.7, 0.1, ts * 0.42, bh, '#85582f', l, r);
  if (back === 's') isoSlab(cx, cy + 0.6, 0.7, 0.1, ts * 0.42, bh, '#85582f', l, r);
}
function chair(gx, gy, back) { wchair(gx, gy, back || 'n'); }
function plant(gx, gy) {
  isoBox(gx, gy, 0.5, 0.5, ts * 0.4, '#5a4430', '#3e2f20', '#33261a');
  const p = P(gx + 0.25, gy + 0.25);
  ctx.fillStyle = '#3fae5a';
  ctx.beginPath(); ctx.arc(p[0], p[1] - ts * 0.7, ts * 0.42, 0, 7); ctx.fill();
  ctx.fillStyle = '#5fd67d';
  ctx.beginPath(); ctx.arc(p[0] - ts * 0.15, p[1] - ts * 0.85, ts * 0.24, 0, 7); ctx.fill();
}
function sofa(gx, gy, color, flip) {
  if (flip) { // backrest on the south side, seat facing north
    isoBox(gx, gy, 1.9, 0.85, ts * 0.38, shade(color, 1.0), shade(color, 0.8), shade(color, 0.65));
    isoBox(gx, gy, 0.2, 0.85, ts * 0.58, shade(color, 1.02), shade(color, 0.82), shade(color, 0.68));
    isoBox(gx + 1.7, gy, 0.2, 0.85, ts * 0.58, shade(color, 1.02), shade(color, 0.82), shade(color, 0.68));
    isoBox(gx, gy + 0.63, 1.9, 0.22, ts * 0.8, shade(color, 1.05), shade(color, 0.85), shade(color, 0.7));
    return;
  }
  // low sofa: backrest, seat, armrests
  isoBox(gx, gy, 1.9, 0.22, ts * 0.8, shade(color, 1.05), shade(color, 0.85), shade(color, 0.7));
  isoBox(gx, gy, 1.9, 0.85, ts * 0.38, shade(color, 1.0), shade(color, 0.8), shade(color, 0.65));
  isoBox(gx, gy, 0.2, 0.85, ts * 0.58, shade(color, 1.02), shade(color, 0.82), shade(color, 0.68));
  isoBox(gx + 1.7, gy, 0.2, 0.85, ts * 0.58, shade(color, 1.02), shade(color, 0.82), shade(color, 0.68));
}
function tv(gx, gy) {
  // standing big screen on a foot, glowing display
  isoBox(gx + 0.55, gy + 0.3, 0.4, 0.3, ts * 0.3, '#232c42', '#1a2133', '#141a28');
  const p0 = P(gx, gy + 0.45), p1 = P(gx + 1.5, gy + 0.45);
  poly([[p0[0], p0[1] - ts * 2.15], [p1[0], p1[1] - ts * 2.15], [p1[0], p1[1] - ts * 0.3], [p0[0], p0[1] - ts * 0.3]], '#0c101a');
  ctx.save();
  ctx.shadowColor = '#59c8ff'; ctx.shadowBlur = FX ? 10 : 0;
  ctx.fillStyle = '#4aa3e8';
  ctx.beginPath();
  ctx.moveTo(p0[0] + 2, p0[1] - ts * 2.05); ctx.lineTo(p1[0] - 2, p1[1] - ts * 2.05);
  ctx.lineTo(p1[0] - 2, p1[1] - ts * 0.4); ctx.lineTo(p0[0] + 2, p0[1] - ts * 0.4);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(220,240,255,.6)'; ctx.lineWidth = 1.1;
  const my = (p0[1] + p1[1]) / 2;
  ctx.beginPath(); ctx.moveTo(p0[0] + 4, my - ts * 1.5); ctx.lineTo(p1[0] - 6, my - ts * 1.28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(p0[0] + 4, my - ts * 1.1); ctx.lineTo(p1[0] - 10, my - ts * 0.95); ctx.stroke();
}
function pooltable(gx, gy) {
  // wood rim, green felt, corner pockets, a few balls
  isoSlab(gx - 0.1, gy - 0.1, 2.4, 1.4, ts * 0.42, ts * 0.6, '#7d5233', '#5e3d24', '#4c3018');
  isoSlab(gx + 0.06, gy + 0.06, 2.08, 1.08, ts * 0.6, ts * 0.66, '#2f8f5e', '#256e47', '#1d5a39');
  [[gx, gy], [gx + 2.2, gy], [gx, gy + 1.2], [gx + 2.2, gy + 1.2]].forEach(c => {
    const pp = P(c[0], c[1]);
    ctx.fillStyle = '#10131f';
    ctx.beginPath(); ctx.arc(pp[0], pp[1] - ts * 0.62, 1.8, 0, 7); ctx.fill();
  });
  [[gx + 0.7, gy + 0.45, '#f2f4f8'], [gx + 1.4, gy + 0.7, '#ffd35d'], [gx + 1.15, gy + 0.35, '#ff5d5d']].forEach(b => {
    const pp = P(b[0], b[1]);
    ctx.fillStyle = b[2];
    ctx.beginPath(); ctx.arc(pp[0], pp[1] - ts * 0.7, 1.6, 0, 7); ctx.fill();
  });
}
function bed(gx, gy, color) {
  isoBox(gx, gy, 1.1, 2.1, ts * 0.4, '#39415c', '#262e47', '#1d2338');
  const p = P(gx + 0.55, gy + 0.45);
  ctx.fillStyle = '#e8ecf4';
  ctx.fillRect(p[0] - ts * 0.5, p[1] - ts * 0.75, ts, ts * 0.5);
  isoBox(gx, gy + 1.0, 1.1, 1.1, ts * 0.45, shade(color, 0.8), shade(color, 0.6), shade(color, 0.5));
}
function bedH(gx, gy, color, dd, wd) {
  const bw = wd || 1.1, ws = bw / 1.1;
  // made bed: dark frame, white sheet, white pillow
  const d = dd || 2.1;
  isoBox(gx, gy, bw, d, ts * 0.4, '#39415c', '#262e47', '#1d2338');
  isoSlab(gx + 0.06, gy + 0.06, bw - 0.12, d - 0.12, ts * 0.4, ts * 0.52, shade(color, 0.9), shade(color, 0.7), shade(color, 0.55));
  // soft rounded pillow at the head end, aligned with the bed axes (rounded rectangle in grid space)
  const pcx = gx + bw / 2, pcy = gy + d - 0.38, hx = 0.38 * ws, hy = 0.22, base = ts * 0.52;
  const ring = (lift, k) => { const pts = []; for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 0.3) * hx * k, y = Math.sign(sn) * Math.pow(Math.abs(sn), 0.3) * hy * k; const q = P(pcx + x, pcy + y); pts.push([q[0], q[1] - lift]); } return pts; };
  poly(ring(base, 1.04), '#b9c2d6', null, 0);
  poly(ring(base + ts * 0.12, 1.0), '#c9d1e2', null, 0);
  poly(ring(base + ts * 0.2, 0.9), '#f4f7fd', 'rgba(150,160,185,.8)', 1);
  poly(ring(base + ts * 0.22, 0.45), 'rgba(255,255,255,.9)', null, 0);
}
function pingpong(gx, gy) {
  isoBox(gx, gy, 2.4, 1.3, ts * 0.7, '#2b6cb0', '#1d4e84', '#173d68');
  const a = P(gx + 1.2, gy), b = P(gx + 1.2, gy + 1.3);
  ctx.strokeStyle = '#e8ecf4'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(a[0], a[1] - ts * 0.7); ctx.lineTo(b[0], b[1] - ts * 0.7); ctx.stroke();
  ctx.strokeStyle = '#e8ecf4'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(a[0], a[1] - ts * 1.15); ctx.lineTo(b[0], b[1] - ts * 1.15); ctx.stroke();
}
function table(gx, gy, w, d) { isoBox(gx, gy, w, d, ts * 0.7, '#6b4a2f', '#4a3320', '#3a2818'); }
function whiteboard(gx, gy) {
  const p = P(gx, gy);
  ctx.fillStyle = '#39415c'; ctx.fillRect(p[0] - 8, p[1] - 4.5, 2, 4.5); ctx.fillRect(p[0] + 6, p[1] - 4.5, 2, 4.5);
  ctx.fillStyle = '#39415c'; ctx.fillRect(p[0] - 9, p[1] - 20.5, 18, 16.5); ctx.fillStyle = '#e8ecf4'; ctx.fillRect(p[0] - 8, p[1] - 19.5, 16, 14.5);
  ctx.fillStyle = '#5da9ff'; ctx.fillRect(p[0] - 6, p[1] - 17, 8, 1.3); ctx.fillRect(p[0] - 6, p[1] - 14, 12, 1.3);
  ctx.fillStyle = '#ff5d8f'; ctx.fillRect(p[0] - 6, p[1] - 11, 6, 1.3);
}
/* ---------- agent runtime state ---------- */
/* DORM: 12 beds (4x3) + 7 floor spots; idle agents walk in and sleep */
const DORM_BXS = [21.3, 22.65, 24.0, 25.35, 26.7], DORM_BYS = [13.3, 14.92, 16.54, 18.16]; // 5x4 grid, beds 0.95 x 1.3 with clear gaps; one bed per agent
const DORM_SLOTS = [];
DORM_BYS.forEach(by => DORM_BXS.forEach(bx => { if (DORM_SLOTS.length < AGENTS.length) DORM_SLOTS.push({ gx: bx + 0.475, gy: by + 0.55, spr: (DORM_SLOTS.length % 2 ? 'sleep1' : 'sleep2') }); }));
AGENTS.forEach((a, i) => {
  a.dormIdx = i;
  const r = roomById(a.room);
  const st0 = SEATS[a.id];
  a.gx = st0 ? st0[0] : r.x + a.home[0]; a.gy = st0 ? st0[1] : r.y + a.home[1];
  a.tx = a.gx; a.ty = a.gy; a.path = [];
  a.phase = Math.random() * 6.28; a.frame = 0; a.pauseT = 0;
});
function statusOf(a) { return (STATUS.agents[a.id] || {}).status || 'idle'; }
function taskOf(a) { return (STATUS.agents[a.id] || {}).task || ''; }
function progOf(a) { return (STATUS.agents[a.id] || {}).progress || 0; }
/* ---------- pathfinding: walls and furniture block, door gaps are the only way through ---------- */
const WALLRECTS = []; let WALLS_DONE = false, PATHGRID = null;
const FURN = [[3.4, .7, 1.5, .8], [7.9, .7, 1.5, .8], [15, .7, 1.5, .8], [18.2, .7, 1.5, .8], [22, .7, 1.5, .8], [.9, 6.7, 1.5, .8], [4.2, 6.7, 1.5, .8], [22, 6.7, 1.5, .8], [25.3, 6.7, 1.5, .8], [7.9, 13.7, 1.5, .8], [11.2, 13.7, 1.5, .8],
  [16.3, 23, 2.4, 1.05], [25.35, 9.6, 2.3, 1.3], [4.9, 4.7, 1.9, .85], [7.6, 18.7, 1.9, .85], [18.9, 3.0, 1.5, .6], [1.5, 14.5, 2.4, 1.3], [14.8, 14.6, 2.2, .8], [16.3, 28.6, 1.4, 7.0]];
const NOTCHES = [[25.2, -0.2, 28.3, 3.2], [-0.3, 16.8, 3.2, 20.3], [24.8, 16.8, 28.3, 20.3], [-0.3, -0.2, 2.6, 1.6]];
const PR = 0.22, GRES = 0.5, GOX = -1, GOY = -1, GNX = 62, GNY = 82;
function inFloor(x, y) {
  const m = 0.25;
  const main = x > m && x < 28 - m && y > m && y < 20 - m;
  const wing = x > 14 + m && x < 21 - m && y >= 19 && y < 37 - m;
  if (!main && !wing) return false;
  if (main && !wing && NOTCHES.some(n => x > n[0] - m && x < n[2] + m && y > n[1] - m && y < n[3] + m)) return false;
  return true;
}
function freeAt(x, y) {
  if (!inFloor(x, y)) return false;
  for (const r of WALLRECTS) if (x > r[0] - PR && x < r[2] + PR && y > r[1] - PR && y < r[3] + PR) return false;
  for (const f of FURN) if (x > f[0] - 0.15 && x < f[0] + f[2] + 0.15 && y > f[1] - 0.15 && y < f[1] + f[3] + 0.15) return false;
  return true;
}
function segFree(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.2));
  for (let i = 1; i <= n; i++) if (!freeAt(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false;
  return true;
}
function buildGrid() {
  PATHGRID = new Uint8Array(GNX * GNY);
  for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) PATHGRID[j * GNX + i] = freeAt(GOX + i * GRES, GOY + j * GRES) ? 1 : 0;
}
function nearestFree(x, y) {
  const ci = Math.round((x - GOX) / GRES), cj = Math.round((y - GOY) / GRES);
  let best = null, bd = 1e9;
  for (let r = 0; r <= 8 && !best; r++) for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
    const i = ci + di, j = cj + dj;
    if (i < 0 || j < 0 || i >= GNX || j >= GNY || !PATHGRID[j * GNX + i]) continue;
    const d = Math.hypot(GOX + i * GRES - x, GOY + j * GRES - y);
    if (d < bd) { bd = d; best = [i, j]; }
  }
  return best;
}
function findPath(sx, sy, gx, gy) {
  if (!WALLS_DONE) return [[gx, gy]];
  if (!PATHGRID) buildGrid();
  const s0 = nearestFree(sx, sy), g0 = nearestFree(gx, gy);
  if (!s0 || !g0) return [[gx, gy]];
  const key = (i, j) => j * GNX + i, gS = new Float32Array(GNX * GNY).fill(1e9), from = new Int32Array(GNX * GNY).fill(-1), closed = new Uint8Array(GNX * GNY);
  const h = (i, j) => Math.hypot(i - g0[0], j - g0[1]);
  let open = [[h(s0[0], s0[1]), s0[0], s0[1]]]; gS[key(s0[0], s0[1])] = 0;
  let found = false;
  while (open.length) {
    let bi = 0; for (let k = 1; k < open.length; k++) if (open[k][0] < open[bi][0]) bi = k;
    const [, ci, cj] = open.splice(bi, 1)[0];
    const ck = key(ci, cj); if (closed[ck]) continue; closed[ck] = 1;
    if (ci === g0[0] && cj === g0[1]) { found = true; break; }
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const ni = ci + di, nj = cj + dj;
      if (ni < 0 || nj < 0 || ni >= GNX || nj >= GNY || !PATHGRID[key(ni, nj)]) continue;
      if (di && dj && (!PATHGRID[key(ci + di, cj)] || !PATHGRID[key(ci, cj + dj)])) continue;
      const ng = gS[ck] + (di && dj ? 1.414 : 1), nk = key(ni, nj);
      if (ng < gS[nk]) { gS[nk] = ng; from[nk] = ck; open.push([ng + h(ni, nj), ni, nj]); }
    }
  }
  if (!found) return [[gx, gy]];
  const cells = []; let k = key(g0[0], g0[1]);
  while (k >= 0) { cells.push([GOX + (k % GNX) * GRES, GOY + Math.floor(k / GNX) * GRES]); k = from[k]; }
  cells.reverse();
  const pts = [[sx, sy]].concat(cells), out = []; let a = 0;
  while (a < pts.length - 1) {
    let b = pts.length - 1;
    while (b > a + 1 && !segFree(pts[a], pts[b])) b--;
    out.push(pts[b]); a = b;
  }
  out.push(freeAt(gx, gy) ? [gx, gy] : [GOX + g0[0] * GRES, GOY + g0[1] * GRES]);
  return out;
}
function sendTo(a, gx, gy, then) {
  a.path = findPath(a.gx, a.gy, gx, gy);
  a.then = then || null;
}
/* open-floor wander targets + little helper bots (reel look) */
const OPEN_SPOTS = [[3, 9.5], [10, 10.5], [17.5, 8.5], [24, 10], [4, 15.8], [10.5, 17.5], [17, 11.5], [24, 11], [14, 12.2], [20, 3.5], [10.5, 3.6], [17, 3.4]];
const WANDERERS = ['nora', 'ivy', 'oscar', 'ben', 'sofia'];
setInterval(() => {
  AGENTS.forEach(a => {
    if (a.locked || a.held) return;
    const st = statusOf(a);
    if (st === 'sleep') return;
    if (st === 'idle') { // not working: go to the dorm and sleep
      if (a.inBed || a.path.length) return;
      const slot = DORM_SLOTS[a.dormIdx % DORM_SLOTS.length];
      if (Math.hypot(a.gx - slot.gx, a.gy - slot.gy) < 0.15) a.inBed = true;
      else sendTo(a, slot.gx, slot.gy);
      return;
    }
    a.inBed = false;
    if (a.path.length || a.pauseT > 0) return;
    const seat = SEATS[a.id];
    if (seat && st === 'working') {
      if (Math.hypot(a.gx - seat[0], a.gy - seat[1]) > 0.5) { sendTo(a, seat[0], seat[1]); return; }
      if (Math.random() < 0.05) {
        const r = roomById(a.room);
        sendTo(a, r.x + 0.8 + Math.random() * (r.w - 1.6), r.y + 0.8 + Math.random() * (r.h - 1.6),
          () => setTimeout(() => sendTo(a, seat[0], seat[1]), 2500));
      }
      return;
    }
    if (WANDERERS.includes(a.id) || st === 'rest') {
      if (Math.random() < 0.6) {
        const sp = OPEN_SPOTS[(Math.random() * OPEN_SPOTS.length) | 0];
        sendTo(a, sp[0], sp[1]);
      }
    }
  });
}, 4000);
function updateAgents(dt) {
  AGENTS.forEach(a => {
    a.phase += dt;
    const stn = statusOf(a); if (a.lastSt !== stn) { if (a.lastSt) a.pop = 1; a.lastSt = stn; }
    a.pop = Math.max(0, (a.pop || 0) - dt * 2.2);
    a.sc = (a.sc || 1) + (((a.held ? 1.16 : 1) * (1 + 0.14 * Math.sin((a.pop || 0) * Math.PI))) - (a.sc || 1)) * Math.min(1, dt * 14);
    a.lk = (a.lk || 0) + ((a.locked ? 1 : 0) - (a.lk || 0)) * Math.min(1, dt * 9);
    if (a.locked || a.held) return;
    if (a.pauseT > 0) { a.pauseT -= dt; return; }
    if (a.path.length) {
      const t = a.path[0], dx = t[0] - a.gx, dy = t[1] - a.gy, dist = Math.hypot(dx, dy);
      const sp = 2.1 * dt;
      if (dist < 0.06) {
        a.gx = t[0]; a.gy = t[1]; a.path.shift();
        if (!a.path.length) { a.pauseT = 1 + Math.random() * 2; if (a.then) { const f = a.then; a.then = null; f(); } }
      } else {
        a.gx += dx / dist * sp; a.gy += dy / dist * sp;
        a.dir = dx < -0.02 ? -1 : 1;
        a.frame = (a.phase * 6) | 0;
      }
    }
  });
}
/* ---------- bubbles ---------- */
function bubble(sx, sy, txt, color, t) {
  const p = 1 + Math.sin(t * 5) * 0.08;
  RAW = true; ctx.save();
  ctx.translate(sx, sy); ctx.scale(p, p);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
  ctx.fillStyle = '#0b0e17';
  ctx.font = 'bold 11px Verdana'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0.5);
  ctx.restore(); RAW = false;
}
/* ---------- draw ---------- */
const LABELS = [];

function rrect(x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
const SKINS = ['#f3cba5', '#e2ac7c', '#c98a58', '#f6d9bd', '#b27647'], HAIRS = ['#2b1d14', '#5a3825', '#b5651d', '#1c1c24', '#d8b04a', '#7a2e2e'];
function hsh(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
function vecAgent(id) { return AGENTS.find(a => a.id === id || a.spr === id); }
function drawSprite(id, gx, gy, o) {
  o = o || {};
  const ag = vecAgent(id) || { shirt: '#7aa2ff' }, hs = hsh(ag.id || id);
  const skinC = SKINS[hs % 5], hairC = HAIRS[(hs >> 3) % 6];
  const p = P(gx, gy), h = o.h || ts * 2.9, big = !!o.bigHead, sc = o.sc || 1;
  let dy = 0, rot = 0, sw = 0;
  if (o.pose === 'walk') { dy = -Math.abs(Math.sin(o.phase * 6)) * ts * 0.3; rot = Math.sin(o.phase * 6) * 0.05; sw = Math.sin(o.phase * 6); }
  else if (o.pose === 'type') { dy = Math.sin(o.phase * 7) * -0.8; }
  else if (!o.seated) { dy = Math.sin(o.phase * 2) * -1; }
  RAW = true;
  if (o.shadow !== false && !o.seated) {
    ctx.fillStyle = 'rgba(40,60,110,' + (0.16 / sc + (sc > 1 ? 0.06 : 0)) + ')';
    ctx.beginPath(); ctx.ellipse(p[0], p[1] + 1, h * 0.2 * sc, ts * 0.38 * sc, 0, 0, 7); ctx.fill();
  }
  ctx.save(); ctx.translate(p[0], p[1] + dy - (sc - 1) * h * 0.9); ctx.rotate(rot); ctx.scale(sc * (o.dir === -1 ? -1 : 1), sc);
  const bw = h * (big ? 0.27 : 0.2), line = 'rgba(40,52,90,.45)', lw = Math.max(1, h * 0.022);
  ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.lineJoin = 'round';
  if (!o.seated) { // legs
    ctx.fillStyle = '#44557d';
    [-1, 1].forEach(sd => { const off = sw * sd * h * 0.05; ctx.beginPath(); rrect(sd * bw * 0.52 - h * 0.055 + off * 0.2, -h * 0.2, h * 0.11, h * 0.2 + off * 0.2, h * 0.05); ctx.fill(); ctx.stroke(); });
  }
  // arms behind body
  ctx.fillStyle = ag.shirt;
  [-1, 1].forEach(sd => { const ay = o.pose === 'type' ? Math.sin(o.phase * 14 + sd) * h * 0.012 : sw * sd * h * 0.03; ctx.beginPath(); rrect(sd * (bw + h * 0.035) - h * 0.05, -h * 0.55 + ay, h * 0.1, h * 0.26, h * 0.05); ctx.fill(); ctx.stroke(); });
  // torso
  ctx.fillStyle = ag.shirt; ctx.beginPath(); rrect(-bw, -h * 0.6, bw * 2, h * 0.46, h * 0.1); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); rrect(-bw * 0.8, -h * 0.58, bw * 0.7, h * 0.4, h * 0.08); ctx.fill();
  if (big) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-bw * 0.28, -h * 0.6); ctx.lineTo(bw * 0.28, -h * 0.6); ctx.lineTo(0, -h * 0.47); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#d93a3a'; ctx.beginPath(); ctx.moveTo(0, -h * 0.55); ctx.lineTo(bw * 0.12, -h * 0.4); ctx.lineTo(0, -h * 0.32); ctx.lineTo(-bw * 0.12, -h * 0.4); ctx.closePath(); ctx.fill(); }
  // head
  const hr = h * (big ? 0.24 : 0.2), hy = -h * 0.76;
  ctx.fillStyle = skinC; ctx.beginPath(); ctx.arc(0, hy, hr, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = hairC; ctx.beginPath(); ctx.arc(0, hy, hr * 1.02, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(hr * 0.5, hy - hr * 0.3, -hr * 0.1, hy - hr * 0.42); ctx.quadraticCurveTo(-hr * 0.7, hy - hr * 0.3, -hr * 1.0, hy - hr * 0.1); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1d2433'; [-1, 1].forEach(sd => { ctx.beginPath(); ctx.arc(sd * hr * 0.38 + hr * 0.1, hy + hr * 0.12, hr * 0.11, 0, 7); ctx.fill(); });
  ctx.strokeStyle = 'rgba(160,70,70,.7)'; ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.arc(hr * 0.1, hy + hr * 0.35, hr * 0.2, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
  RAW = false;
}
function drawSleepSprite(id, gx, gy, a) {
  const ag = vecAgent(id) || { shirt: '#7aa2ff', id: 'x' }, hs = hsh(ag.id);
  const p = P(gx, gy + 0.2), L = ts * 2.1;
  RAW = true;
  ctx.save(); ctx.translate(p[0], p[1] - ts * 0.78); ctx.rotate(-0.46);
  ctx.lineWidth = Math.max(1, ts * 0.12); ctx.strokeStyle = 'rgba(40,52,90,.4)'; ctx.lineJoin = 'round';
  const br = Math.sin((a ? a.phase : 0) * 1.6) * 0.03 + 1;
  ctx.fillStyle = ag.shirt; ctx.beginPath(); rrect(-L * 0.5, -L * 0.17 * br, L * 0.62, L * 0.34 * br, L * 0.17); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#44557d'; ctx.beginPath(); rrect(-L * 0.62, -L * 0.1, L * 0.2, L * 0.2, L * 0.1); ctx.fill(); ctx.stroke();
  ctx.fillStyle = SKINS[hs % 5]; ctx.beginPath(); ctx.arc(L * 0.3, 0, L * 0.19, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = HAIRS[(hs >> 3) % 6]; ctx.beginPath(); ctx.arc(L * 0.3, 0, L * 0.2, -Math.PI * 0.55, Math.PI * 0.75); ctx.lineTo(L * 0.3, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8751a'; ctx.globalAlpha = 0; ctx.restore();
  ctx.globalAlpha = 1; RAW = false;
  const z = ((a ? a.phase : 0) * 0.6) % 1; RAW = true; ctx.fillStyle = 'rgba(80,100,170,' + (0.7 * (1 - z)) + ')'; ctx.font = 'bold ' + Math.round(ts * 0.8) + 'px Verdana'; ctx.textAlign = 'center'; ctx.fillText('z', p[0] + ts * 1.0 + z * ts * 0.6, p[1] - ts * 2 - z * ts * 1.2); RAW = false;
}

function lockBadge(a, x, y) {
  const k = a.lk || 0; if (k < 0.03) return;
  RAW = true; ctx.save(); ctx.translate(x, y - (1 - k) * 6); ctx.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); ctx.globalAlpha = k;
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#5b6cff'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, 0, 7.5, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5b6cff'; ctx.beginPath(); rrect(-3.2, -0.6, 6.4, 4.6, 1.2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -0.9, 2.3, Math.PI, 0); ctx.stroke();
  ctx.restore(); RAW = false;
}
function draw(t) {
  FX = !GESTURE && cv.width * cv.height < 4.2e6;
  LABELS.length = 0;
  ctx.clearRect(0, 0, cw, ch);
  // base slab
  const c0 = P(0, 0), c1 = P(W, 0), c2 = P(W, H), c3 = P(0, H);
  poly([c0, c1, c2, c3], '#12162a', '#1c2440', 1.5);
  poly([P(14, 20), P(21, 20), P(21, 37), P(14, 37)], '#12162a', '#1c2440', 1.5); // CEO office wing
  // corridor tile lines
  ctx.strokeStyle = 'rgba(120,140,190,.06)'; ctx.lineWidth = 1;
  for (let i = 0; i <= W; i += 2) { const a = P(i, 0), b = P(i, H); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let j = 0; j <= H; j += 2) { const a = P(0, j), b = P(W, j); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  // colored zones on one continuous floor (reel look)
  ROOMS.forEach(r => {
    const a = P(r.x, r.y), b = P(r.x + r.w, r.y), c = P(r.x + r.w, r.y + r.h), e = P(r.x, r.y + r.h);
    ctx.save(); ctx.globalAlpha = 0.42;
    poly([a, b, c, e], shade(r.color, 0.62));
    ctx.restore();
    // carpet texture: fine speckle weave in the zone's shade
    ctx.save();
    let seed = (r.x * 31 + r.y * 17 + 7) | 0;
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
    const nDots = Math.round(r.w * r.h * 2.2);
    for (let di = 0; di < nDots; di++) {
      const px = r.x + rnd() * r.w, py = r.y + rnd() * r.h, pp = P(px, py);
      if (rnd() < 0.5) { ctx.fillStyle = 'rgba(0,0,0,.11)'; } else { ctx.fillStyle = shade(r.color, 0.95); ctx.globalAlpha = 0.10; }
      ctx.fillRect(pp[0], pp[1], 1.6, 1.1);
    }
    ctx.restore();
    // colored light strips on the zone's front edges (bottom + right)
    poly([[e[0], e[1] + 1.5], [c[0], c[1] + 1.5]], null, shade(r.color, 0.8), 1.6, 4);
    poly([[c[0], c[1] + 1.5], [b[0], b[1] + 1.5]], null, shade(r.color, 0.8), 1.6, 4);
    // label - small and subtle
    ctx.save();
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = shade(r.color, 0.85); ctx.font = '6px Verdana'; ctx.textAlign = 'center';
    const lm = P(r.lx != null ? r.lx : r.x + r.w / 2, r.ly != null ? r.ly : r.y + r.h - 0.45);
    // zone name labels removed on request
    ctx.restore();
  });
  /* irregular floor outline: erase corner notches, then low walls (reel look) */
  const CUTS = [[25.2, -0.2, 28.3, 3.2], [-0.3, 16.8, 3.2, 20.3], [24.8, 16.8, 28.3, 20.3], [-0.3, -0.2, 2.6, 1.6]];
  CUTS.forEach(k => {
    const a = P(k[0], k[1]), b = P(k[2], k[1]), c = P(k[2], k[3]), e = P(k[0], k[3]);
    const minX = Math.min(a[0], b[0], c[0], e[0]) - 6, maxX = Math.max(a[0], b[0], c[0], e[0]) + 6;
    const minY = Math.min(a[1], b[1], c[1], e[1]) - 6, maxY = Math.max(a[1], b[1], c[1], e[1]) + 6;
    ctx.save();
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(e[0], e[1]); ctx.closePath();
    ctx.clip(); ctx.clearRect(minX, minY, maxX - minX, maxY - minY); ctx.restore();
  });
  /* passages connecting the sections (through the door gaps) */
  const PASS = [[17.05, 0.5, 17.9, 21.4], [0.5, 9.6, 27.5, 10.9], [7.5, 15.4, 14.8, 16.7], [24.3, 10.0, 25.6, 13.5]];
  PASS.forEach(pz => {
    const a = P(pz[0], pz[1]), b = P(pz[2], pz[1]), c = P(pz[2], pz[3]), e = P(pz[0], pz[3]);
    poly([a, b, c, e], 'rgba(160,190,255,.09)');
    poly([a, b, c, e], null, 'rgba(160,190,255,.14)', 1);
  });
  const WC = ['#2b3450', '#1f2537', '#171c2b'];
  const ridge = (a, b, col) => { if (col) poly([[a[0], a[1] - ts * 0.95], [b[0], b[1] - ts * 0.95]], null, col, 1.4, 4); };
  const wallX = (x, y0, y1, col) => { if (!WALLS_DONE) WALLRECTS.push([x + 0.08, y0, x + 0.42, y1]); isoBox(x + 0.08, y0, 0.34, y1 - y0, ts * 0.95, WC[0], WC[1], WC[2]); ridge(P(x + 0.25, y0), P(x + 0.25, y1), col); };
  const wallY = (y, x0, x1, col) => { if (!WALLS_DONE) WALLRECTS.push([x0, y + 0.08, x1, y + 0.42]); isoBox(x0, y + 0.08, x1 - x0, 0.34, ts * 0.95, WC[0], WC[1], WC[2]); ridge(P(x0, y + 0.25), P(x1, y + 0.25), col); };
  wallY(-0.5, 2.6, 25.2, 'rgba(77,227,194,.45)');                                   // back wall between top notches
  wallX(28, 3.2, 16.8, 'rgba(77,227,194,.45)');                                     // east wall between right notches
  wallX(25.2, -0.2, 3.2, 'rgba(77,227,194,.3)'); wallY(3.2, 25.2, 28.3, 'rgba(77,227,194,.3)');           // notch: top-right step
  wallX(2.6, -0.2, 1.6, 'rgba(77,227,194,.3)');  wallY(1.6, -0.3, 2.6, 'rgba(77,227,194,.3)');            // notch: top-left step
  wallX(3.2, 16.8, 20.3, 'rgba(77,227,194,.3)'); wallY(16.8, -0.3, 3.2, 'rgba(77,227,194,.3)');           // notch: bottom-left step
  wallX(24.8, 16.8, 20.3, 'rgba(77,227,194,.3)'); wallY(16.8, 24.8, 28.3, 'rgba(77,227,194,.3)');         // notch: bottom-right step
  wallX(20.75, 0, 2.5, 'rgba(176,107,255,.55)'); wallX(20.75, 4.5, 6, 'rgba(176,107,255,.55)');               // writers' room, door gap
  wallX(20.75, 13, 16, 'rgba(201,160,255,.55)'); wallX(20.75, 17.5, 20, 'rgba(201,160,255,.55)');             // nap room west, door gap
  wallY(12.75, 21, 24, 'rgba(201,160,255,.55)'); wallY(12.75, 26, 28, 'rgba(201,160,255,.55)');               // nap room north, door gap
  wallY(12.75, 14, 17, 'rgba(255,211,93,.5)'); wallY(12.75, 19, 21, 'rgba(255,211,93,.5)');               // pantry north, door gap
  wallX(13.75, 13, 15.5, 'rgba(255,211,93,.5)'); wallX(13.75, 17, 20, 'rgba(255,211,93,.5)');             // pantry west, door gap
  wallY(19.75, 14, 16.5, 'rgba(255,179,93,.6)'); wallY(19.75, 18.5, 21, 'rgba(255,179,93,.6)');           // CEO office north wall, door gap
  wallX(13.75, 20, 37, 'rgba(255,179,93,.6)'); wallX(20.75, 20, 27.2, 'rgba(255,179,93,.6)');               // CEO wing side walls
  // walls drawn by Femo (round 2, left side)
  wallX(-0.25, 4.3, 16.8, 'rgba(255,93,143,.65)');
  wallY(12.75, 0, 3, 'rgba(255,93,143,.65)'); wallY(12.75, 4.4, 7, 'rgba(255,93,143,.65)');
  wallX(6.75, 6, 9.6, 'rgba(46,230,200,.65)'); wallX(6.75, 10.9, 13, 'rgba(46,230,200,.65)');
  wallX(6.75, 13, 15.4, 'rgba(93,169,255,.65)'); wallX(6.75, 16.7, 20, 'rgba(93,169,255,.65)');
  wallY(19.75, 3.2, 14, 'rgba(93,169,255,.65)');
  // walls drawn by Femo: zone boundary line along y=6 and the verticals between the top rooms
  wallY(5.75, 0, 3.2, 'rgba(93,216,255,.65)'); wallY(5.75, 4.6, 7, 'rgba(93,216,255,.65)');
  wallY(5.75, 7, 9.7, 'rgba(46,230,200,.65)'); wallY(5.75, 11.1, 14, 'rgba(46,230,200,.65)');
  wallY(5.75, 14, 16.8, 'rgba(255,140,66,.65)'); wallY(5.75, 18.2, 21, 'rgba(255,140,66,.65)');
  wallX(6.75, 0, 6, 'rgba(46,230,200,.65)');
  wallX(13.75, 0, 6, 'rgba(255,140,66,.65)');
  wallX(20.75, 6, 9.6, 'rgba(157,123,255,.65)'); wallX(20.75, 10.9, 13, 'rgba(157,123,255,.65)');
  poly([P(3.2, H), P(14, H)], null, 'rgba(77,227,194,.5)', 1.6, 3);
  poly([P(21, H), P(24.8, H)], null, 'rgba(77,227,194,.5)', 1.6, 3);
  poly([P(0, 1.6), P(0, 16.8)], null, 'rgba(77,227,194,.5)', 1.6, 3);
  /* furniture + agents, depth sorted */
  const items = [];
  const F = (depth, fn) => items.push({ depth, fn });
  // plants scattered in open corners (reel look)
  [[2.5, 3.4], [10.2, 3.6], [25.6, 3.4], [3.2, 9.8], [24.6, 10.6], [3.2, 17.2], [12.4, 17.6], [19.6, 16.4]]
    .forEach(p => F(p[0] + p[1] + 0.1, () => plant(p[0], p[1])));
  // varied setups: sofa / guest chairs / big screen / pool table, mixed per zone
  F(4.9 + 4.7 + 0.9, () => sofa(4.9, 4.7, '#6a7fa8', true));          // research lounge sofa
  F(8.3 + 3.9 + 0.35, () => { chair(8.3, 3.9); chair(9.4, 3.9); }); // front office guest chairs
  F(18.9 + 3.0 + 0.5, () => tv(18.9, 3.0));                     // command deck big screen
  F(25.35 + 9.6 + 0.6, () => pooltable(25.35, 9.6));            // ops room pool table
  F(7.6 + 18.7 + 0.9, () => sofa(7.6, 18.7, '#a8825a', true));        // growth studio sofa
  F(22.6 + 3.0 + 0.35, () => { chair(22.6, 3.0); chair(23.7, 3.0); }); // writers' guest chairs
  // 12 desks along zone edges, one agent each, open floor between them
  const DK = (gx, gy, color, big) => F(gx + gy + (big ? 1.05 : 0.8), () => desk(gx, gy, color, big));
  DK(3.4, 0.7, '#5dd8ff');            // research - jack
  DK(7.9, 0.7, '#2ee6c8');            // front - emma
  DK(15.0, 0.7, '#ff8c42');           // command - max
  DK(18.2, 0.7, '#ff8c42');           // command - ruby
  DK(22.0, 0.7, '#b06bff');           // writers - mia
  DK(0.9, 6.7, '#ff5d8f');            // edit - leo
  DK(4.2, 6.7, '#ff5d8f');            // edit - theo
  F(41.6, () => { wchair(16.6, 24.75, 's'); wchair(18.2, 24.75, 's'); }); // visitor chairs facing the desk
  DK(16.3, 23.0, '#ffb35d', true);    // boss desk in the CEO office - femo
  F(45.9, () => { wallY(27.05, 14, 16.5, 'rgba(130,170,230,.6)'); wallY(27.05, 18.5, 21, 'rgba(130,170,230,.6)'); }); // meeting room divider, door gap
  F(48.0, () => {
    const ys = [0, 1, 2, 3, 4, 5, 6].map(i => 28.75 + i * 0.95);
    wchair(17.2, 27.5, 'n');                           // head of the table
    ys.forEach(y => wchair(15.9, y, 'w'));            // west side
    table(16.9, 28.5, 1.1, 6.9);                       // long wooden table (runs lengthwise)
    ys.forEach(y => wchair(18.3, y, 'e'));            // east side
    wchair(17.2, 35.6, 's');                           // foot of the table
  }); // long room: table + 16 wooden chairs (7 per side + head + foot)
  F(49.0, () => { // low front walls (south + east) keep the room visible
    const lowH = ts * 0.28, col = 'rgba(110,150,230,.8)';
    isoBox(14, 36.7, 7, 0.3, lowH, '#1a2133', '#12182a', '#0d1220');
    poly([[P(14, 36.85)[0], P(14, 36.85)[1] - lowH], [P(21, 36.85)[0], P(21, 36.85)[1] - lowH]], null, col, 1.4, 4);
    isoBox(20.75, 27.3, 0.3, 9.7, lowH, '#1a2133', '#12182a', '#0d1220');
    poly([[P(20.9, 27.3)[0], P(20.9, 27.3)[1] - lowH], [P(20.9, 37)[0], P(20.9, 37)[1] - lowH]], null, col, 1.4, 4);
  });
  DK(22.0, 6.7, '#9d7bff');           // ops - owen
  DK(25.3, 6.7, '#9d7bff');           // ops - finn
  DK(7.9, 13.7, '#5da9ff');           // growth - lily
  DK(11.2, 13.7, '#5da9ff');          // growth - hazel
  // THE BRAIN - center orb platform (reel centerpiece)
  F(25.4, () => {
    const bx = 14, by = 9.8, pulse = 1 + Math.sin(t * 2.2) * 0.1;
    const pa = P(bx - 1.9, by - 1.9), pb = P(bx + 1.9, by - 1.9), pc = P(bx + 1.9, by + 1.9), pe = P(bx - 1.9, by + 1.9);
    ctx.save(); ctx.globalAlpha = 0.55; poly([pa, pb, pc, pe], shade('#2ee6c8', 0.75)); ctx.restore();
    const p = P(bx, by);
    ctx.fillStyle = '#1d2338';
    ctx.beginPath(); ctx.ellipse(p[0], p[1], ts * 1.9, ts * 0.95, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(46,230,200,.5)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(p[0], p[1], ts * 1.9, ts * 0.95, 0, 0, 7); ctx.stroke();
    ctx.save();
    ctx.shadowColor = '#5ff2d9'; ctx.shadowBlur = FX ? 22 : 0;
    ctx.fillStyle = '#7ff5e0';
    ctx.beginPath(); ctx.arc(p[0], p[1] - ts * 1.9, ts * 1.05 * pulse, 0, 7); ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.beginPath(); ctx.arc(p[0] - ts * 0.34, p[1] - ts * 2.2, ts * 0.26 * pulse, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,156,90,.8)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(p[0], p[1] - ts * 1.9, ts * 1.55 * pulse, ts * 0.5 * pulse, -0.35, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(95,242,217,.45)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(p[0], p[1] - ts * 1.9, ts * 1.8 * pulse, ts * 0.66 * pulse, 0.3, 0, 7); ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.75;
    ctx.fillStyle = '#7ff5e0'; ctx.font = '6px Verdana'; ctx.textAlign = 'center';
    // brain label removed
    ctx.restore();
  });
  // GAME ROOM: ping-pong + beanbags
  F(17.3, () => { pingpong(1.5, 14.5); isoBox(4.9, 16.6, 0.8, 0.8, ts * 0.5, '#ff5d8f', '#c9477a', '#a53a66'); isoBox(4.4, 15.3, 0.7, 0.7, ts * 0.45, '#5da9ff', '#4a87cc', '#3a6ca8'); });
  // PANTRY: counter + stools
  F(30.9, () => { isoBox(14.8, 14.6, 2.2, 0.8, ts * 0.8, '#8a6a45', '#66503a', '#54402e'); isoBox(15.1, 14.7, 0.4, 0.4, ts * 1.05, '#232c42', '#1a2133', '#141a28'); chair(15.0, 16.0); chair(16.2, 16.0); });
  // NAP ROOM beds along the top edge
  DORM_SLOTS.forEach(sl => F(sl.gx - 0.55 + sl.gy - 0.55 + 0.9, () => bedH(sl.gx - 0.475, sl.gy - 0.55, '#c9a0ff', 1.3, 0.95)));
  // agents
  AGENTS.forEach(a => {
    const st = statusOf(a);
    const moving = a.path.length > 0;
    const seat = !moving && !a.held && (!a.locked || a.lockSeated) && st !== 'sleep' && st !== 'idle' ? SEATS[a.id] : null;
    const dx = seat ? seat[0] : a.gx, dyy = seat ? seat[1] : a.gy;
    const asleep = (st === 'sleep' || (st === 'idle' && a.inBed)) && !moving && !a.held;
    const sl0 = asleep ? DORM_SLOTS[a.dormIdx % DORM_SLOTS.length] : null;
    F(asleep ? sl0.gx + sl0.gy + 1.2 : dx + dyy + 0.6, () => {
      if ((st === 'sleep' || (st === 'idle' && a.inBed)) && !moving && !a.held) {
        const nb = DORM_SLOTS[a.dormIdx % DORM_SLOTS.length];
        drawSleepSprite(a.id, nb.gx, nb.gy, a); lockBadge(a, P(nb.gx, nb.gy)[0], P(nb.gx, nb.gy)[1] - ts * 1.6);
        return;
      }
      if (seat) { // small chair back peeking behind the sprite
        const cp = P(dx, dyy);
        ctx.fillStyle = '#6a4427';
        ctx.fillRect(cp[0] - ts * 0.55, cp[1] - ts * 1.6, ts * 1.1, ts * 1.1);
        ctx.fillStyle = '#4a2f1b';
        ctx.fillRect(cp[0] - ts * 0.55, cp[1] - ts * 0.6, ts * 1.1, ts * 0.14);
      }
      const pose = moving ? 'walk' : (st === 'working' ? 'type' : 'stand');
      const ceo = a.id === 'femo';
      const hh = seat ? ts * (ceo ? 3.2 : 2.3) : ts * (ceo ? 2.85 : 2.3);
      drawSprite(a.id, dx, dyy, { pose, phase: a.phase, dir: a.dir || 1, h: hh, seated: !!seat, wsc: ceo ? 1.42 : 1, bigHead: ceo, sc: a.sc || 1 });
      lockBadge(a, P(dx, dyy)[0], P(dx, dyy)[1] - hh - ts * 0.5);
      const p = P(dx, dyy);
      const by = p[1] - ts * 2.9;
      if (st === 'working' && !moving) {
        const ent = (STATUS.agents || {})[a.id]; let tx = ent && ent.task ? ent.task : '';
        if (tx) {
          if (tx.length > 26) tx = tx.slice(0, 25) + '\u2026';
          LABELS.push({ x: p[0], y: ceo ? p[1] + ts * 1.1 : p[1] - hh - 5, tx });
        }
      }
      if (ceo) { const kk = hh / CELLH, by0 = p[1] - hh + 49 * kk - (185 - 49) * kk * 0.4 - 4; RAW = true; ctx.save(); ctx.font = 'bold 8px Verdana'; ctx.textAlign = 'center'; ctx.fillStyle = '#e8751a'; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2; ctx.strokeText('Boss', p[0], by0); ctx.fillText('Boss', p[0], by0); ctx.restore(); RAW = false; }
      if (st === 'waiting') bubble(p[0] + ts * 0.55, by, '!', '#ffb35d', t);
      if (st === 'done') bubble(p[0] + ts * 0.55, by, '\u2713', '#7dff8a', t);
    });
  });
  items.sort((x, y) => x.depth - y.depth).forEach(i => i.fn());
  if (!WALLS_DONE) { WALLRECTS.push([14, 36.7, 21, 37], [20.75, 27.3, 21.05, 37]); WALLS_DONE = true; PATHGRID = null; }
  // task labels last, nudged up so none overlap
  ctx.save(); ctx.font = '6px Verdana'; ctx.textAlign = 'center';
  const placed = [];
  LABELS.sort((a, b) => b.y - a.y).forEach(l => {
    const w = ctx.measureText(l.tx).width + 8; let y = l.y;
    for (let k = 0; k < 8; k++) {
      const hit = placed.find(r => Math.abs(r.x - l.x) < (r.w + w) / 2 && Math.abs(r.y - y) < 11);
      if (!hit) break; y = hit.y - 11;
    }
    placed.push({ x: l.x, y, w });
    RAW = true; ctx.fillStyle = 'rgba(255,255,255,.94)'; ctx.beginPath(); rrect(l.x - w / 2, y - 8.5, w, 11, 5.5); ctx.fill(); ctx.strokeStyle = 'rgba(70,90,140,.25)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#26324f'; ctx.fillText(l.tx, l.x, y); RAW = false;
  });
  ctx.restore();
}
/* ---------- loop ---------- */
let last = 0, lastDraw = 0;
function loop(ms) {
  if (document.hidden || ms - lastDraw < 30) { requestAnimationFrame(loop); return; }
  lastDraw = ms;
  const t = ms / 1000, dt = Math.min(0.05, t - last || 0.016);
  last = t;
  updateAgents(dt); stepInertia(dt);
  draw(t);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
/* ---------- full-screen map ---------- */
const mapwrap = document.getElementById('mapwrap');
/* re-render at full sharpness only once nothing is touching or gliding, so it never interrupts a pan */
let tcount = 0, glide = 0, settleT = 0;
function scheduleSettle() { clearTimeout(settleT); settleT = setTimeout(trySettle, 220); }
function trySettle() {
  if (!GESTURE) return;
  if (tcount > 0 || glide) { scheduleSettle(); return; }
  const W1 = cv.clientWidth, H1 = cv.clientHeight, sx = (mapwrap.scrollLeft + mapwrap.clientWidth / 2 - cv.offsetLeft) / W1, sy = (mapwrap.scrollTop + mapwrap.clientHeight / 2 - cv.offsetTop) / H1;
  applyFs(); GESTURE = false;
  mapwrap.scrollLeft = sx * cv.clientWidth + cv.offsetLeft - mapwrap.clientWidth / 2;
  mapwrap.scrollTop = sy * cv.clientHeight + cv.offsetTop - mapwrap.clientHeight / 2;
}
function cssZoom() {
  const w = Math.round(window.innerWidth * ZOOM);
  cv.style.width = w + 'px'; cv.style.height = Math.round(ch * w / cw) + 'px';
  const fit = ZOOM <= 1.02; mapwrap.classList.toggle('fit', fit);
  if (fit) mapwrap.scrollTo(0, 0);
}
function applyFs() {
  cv.style.width = Math.round(window.innerWidth * ZOOM) + 'px'; resize();
  const fit = ZOOM <= 1.02; // at the fitted view the map is locked: no scrolling or dragging at all
  mapwrap.classList.toggle('fit', fit);
  if (fit) mapwrap.scrollTo(0, 0);
}
function openFs() { if (FS) return; FS = true; ZOOM = 1; mapwrap.classList.add('fs'); document.body.classList.add('infs'); document.body.style.overflow = 'hidden'; applyFs(); fsW = window.innerWidth; fsH = window.innerHeight; mapwrap.scrollTo(0, 0); try { history.pushState({ fs: 1 }, ''); } catch (e) {} }
function closeFs(fromPop) { if (!FS) return; FS = false; mapwrap.classList.remove('fs'); document.body.classList.remove('infs'); document.body.style.overflow = ''; cv.style.width = ''; resize(); lastW = cv.clientWidth; if (!fromPop && history.state && history.state.fs) { try { history.back(); } catch (e) {} } }
window.addEventListener('popstate', () => { if (FS) closeFs(true); }); // Android back button closes the expanded map
window.addEventListener('keydown', e => { if (e.key === 'Escape') closeFs(); });
document.getElementById('fsOpen').onclick = openFs;
document.getElementById('fsClose').onclick = () => closeFs();
/* zoom keeps the point under the fingers fixed; applied at most once per frame */
let zWant = null, zFocus = null;
function zoomTo(nz, cx, cy) {
  nz = Math.min(3.5, Math.max(1, nz));
  if (Math.abs(nz - ZOOM) < 0.01 && !zWant) return;
  zWant = nz; zFocus = [cx, cy];
  if (zoomTo.pending) return;
  zoomTo.pending = true;
  const run = () => {
    if (!zoomTo.pending) return; zoomTo.pending = false; // next frame or a 40ms timer, whichever comes first
    const w0 = cv.clientWidth, h0 = cv.clientHeight, fx = zFocus[0], fy = zFocus[1];
    const ux = (mapwrap.scrollLeft + fx - cv.offsetLeft) / w0, uy = (mapwrap.scrollTop + fy - cv.offsetTop) / h0;
    ZOOM = zWant; zWant = null; GESTURE = true;
    cssZoom(); // gesture frames only rescale the existing bitmap on the GPU: no canvas reallocation, no re-render
    mapwrap.scrollLeft = ux * cv.clientWidth + cv.offsetLeft - fx;
    mapwrap.scrollTop = uy * cv.clientHeight + cv.offsetTop - fy;
    scheduleSettle();
  };
  requestAnimationFrame(run); setTimeout(run, 40);
}
const vc = () => [window.innerWidth / 2, window.innerHeight / 2];
document.getElementById('fsPlus').onclick = () => { const c = vc(); zoomTo((zWant || ZOOM) * 1.35, c[0], c[1]); };
document.getElementById('fsMinus').onclick = () => { const c = vc(); zoomTo((zWant || ZOOM) / 1.35, c[0], c[1]); };
let fsW = 0, fsH = 0;
window.addEventListener('resize', () => { // ignore the small height changes of a collapsing Android/iOS address bar
  if (!FS) return;
  if (window.innerWidth === fsW && Math.abs(window.innerHeight - fsH) < 140) return;
  fsW = window.innerWidth; fsH = window.innerHeight; applyFs();
});
window.addEventListener('orientationchange', () => setTimeout(() => { if (FS) applyFs(); }, 250));
let pz = null, multi = 0, pan1 = null, pv = [0, 0], pinched = false;
function startGlide() { // light momentum after a flick
  if (!FS || Math.hypot(pv[0], pv[1]) < 0.15) return;
  const id = glide = Date.now(); let lt = performance.now();
  (function step(n) {
    if (glide !== id) return;
    const dt = Math.min(40, n - lt); lt = n;
    const bx = mapwrap.scrollLeft, by = mapwrap.scrollTop;
    mapwrap.scrollLeft -= pv[0] * dt; mapwrap.scrollTop -= pv[1] * dt;
    const k = Math.pow(0.0025, dt / 1000); pv[0] *= k; pv[1] *= k;
    if ((mapwrap.scrollLeft === bx && mapwrap.scrollTop === by) || Math.hypot(pv[0], pv[1]) < 0.02) { glide = 0; return; }
    requestAnimationFrame(step);
  })(lt);
}
document.addEventListener('gesturestart', e => { if (FS) e.preventDefault(); }); // Safari-only page-zoom gesture; never fires elsewhere
const tdist = e => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
let pz2 = null, inertia = null;
function stepInertia(dt) { // light glide after a flick, stops at the map edge
  if (!inertia || pd) return;
  const bx = panX, by = panY;
  panX += inertia[0] * dt * 1000; panY += inertia[1] * dt * 1000; layout();
  if (panX === bx) inertia[0] = 0; if (panY === by) inertia[1] = 0;
  const k = Math.pow(0.04, dt); inertia[0] *= k; inertia[1] *= k;
  if (Math.hypot(inertia[0], inertia[1]) < 0.02) inertia = null;
}
let pageY0 = 0;
cv.addEventListener('touchstart', e => { if (!FS && e.touches.length === 2) { pz2 = [tdist(e), VZ]; pageY0 = window.scrollY; } }, { passive: true });
cv.addEventListener('touchmove', e => {
  if (FS || !pz2 || e.touches.length !== 2) return;
  if (e.cancelable) e.preventDefault();
  if (window.scrollY !== pageY0) window.scrollTo(0, pageY0); // Android Chrome may already have started a page scroll with the first finger
  const r = cv.getBoundingClientRect(), fx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, fy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top;
  setViewZoom(pz2[1] * tdist(e) / pz2[0], fx, fy);
}, { passive: false });
cv.addEventListener('touchend', e => { if (e.touches.length < 2) pz2 = null; }, { passive: true });
function setViewZoom(nz, fx, fy) {
  nz = Math.min(3.2, Math.max(1, nz));
  const cx = cw / 2, cy = ch / 2, bx = (fx - cx - panX) / VZ + cx, by = (fy - cy - panY) / VZ + cy;
  VZ = nz; panX = fx - cx - (bx - cx) * VZ; panY = fy - cy - (by - cy) * VZ;
  layout();
}
mapwrap.addEventListener('scroll', () => { if (GESTURE) scheduleSettle(); }, { passive: true }); // native momentum scrolling counts as activity too
mapwrap.addEventListener('touchcancel', () => { tcount = 0; pinched = false; pan1 = null; pz = null; }, { passive: true });
mapwrap.addEventListener('touchstart', e => { tcount = e.touches.length; glide = 0; if (e.touches.length > 1) pinched = true; if (e.touches.length === 1) { pan1 = [e.touches[0].clientX, e.touches[0].clientY, performance.now()]; pv = [0, 0]; } else pan1 = null; if (e.touches.length > 1) multi = 1; if (FS && e.touches.length === 2) pz = [tdist(e), ZOOM]; }, { passive: true });
mapwrap.addEventListener('touchmove', e => {
  if (FS && pinched && e.touches.length === 1 && ZOOM > 1.02) { // the finger left over after a pinch pans immediately (the browser would otherwise ignore it until all fingers lift)
    e.preventDefault();
    if (!pan1) pan1 = [e.touches[0].clientX, e.touches[0].clientY, performance.now()];
    const tx = e.touches[0].clientX, ty = e.touches[0].clientY, tn = performance.now(), dtm = Math.max(1, tn - pan1[2]);
    mapwrap.scrollLeft -= tx - pan1[0]; mapwrap.scrollTop -= ty - pan1[1];
    pv = [(tx - pan1[0]) / dtm * 0.6 + pv[0] * 0.4, (ty - pan1[1]) / dtm * 0.6 + pv[1] * 0.4];
    pan1 = [tx, ty, tn];
    if (GESTURE) scheduleSettle();
    return;
  }
  if (!FS || !pz || e.touches.length !== 2) return;
  e.preventDefault();
  zoomTo(pz[1] * tdist(e) / pz[0], (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
}, { passive: false });
mapwrap.addEventListener('touchend', e => { tcount = e.touches.length; if (e.touches.length === 1) pan1 = [e.touches[0].clientX, e.touches[0].clientY, performance.now()]; else if (!e.touches.length) { pan1 = null; if (pinched) startGlide(); pinched = false; } if (e.touches.length < 2) pz = null; if (!e.touches.length) setTimeout(() => { multi = 0; }, 80); }, { passive: true });
mapwrap.addEventListener('wheel', e => { // desktop: ctrl/cmd + wheel or trackpad pinch zooms the expanded map
  if (!FS || !(e.ctrlKey || e.metaKey)) return;
  e.preventDefault();
  zoomTo(ZOOM * Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY);
}, { passive: false });
/* ---------- interaction ---------- */
let pd = null, moved = 0, mpan = null, lastTap = null, roomT = 0, lastP = null;
cv.addEventListener('pointerdown', e => { inertia = null; pd = [e.clientX, e.clientY]; lastP = [e.clientX, e.clientY]; moved = 0; mpan = (FS && e.pointerType === 'mouse') ? [mapwrap.scrollLeft, mapwrap.scrollTop] : null; });
cv.addEventListener('pointermove', e => {
  if (!pd) return;
  const dx = e.clientX - pd[0], dy = e.clientY - pd[1];
  if (Math.abs(dx) + Math.abs(dy) > 12) moved = 1; // finger jitter is not a drag
  if (moved && !FS && VZ > 1.02 && !pz2 && !multi && !dragA) { const dxm = e.clientX - lastP[0], dym = e.clientY - lastP[1], tn = performance.now(), dtm = Math.max(1, tn - (lastP[2] || tn - 16)); panX += dxm; panY += dym; layout(); inertia = [dxm / dtm * 0.6 + (inertia ? inertia[0] * 0.4 : 0), dym / dtm * 0.6 + (inertia ? inertia[1] * 0.4 : 0)]; lastP[2] = tn; lastP[0] = e.clientX; lastP[1] = e.clientY; return; }
  lastP = [e.clientX, e.clientY];
  if (moved && mpan && !dragA) { mapwrap.scrollLeft = mpan[0] - dx; mapwrap.scrollTop = mpan[1] - dy; } // mouse drag-pan on desktop
});
cv.addEventListener('pointercancel', () => { pd = null; mpan = null; });
cv.addEventListener('pointerup', e => {
  const wasDrag = moved || multi; pd = null; mpan = null;
  if (wasDrag) return;
  const r = cv.getBoundingClientRect();
  const sx = e.clientX - r.left, sy = e.clientY - r.top;
  // agent hit?
  let best = null, bd = 1e9;
  AGENTS.forEach(a => { // generous hit box: whole figure plus the alert bubble above it, scales with zoom
    const p = P(a.gx, a.gy), dx = Math.abs(sx - p[0]), rel = sy - p[1];
    if (dx > Math.max(ts * 1.15, 16) || rel < -ts * 3.9 || rel > ts * 0.9) return;
    const d = dx + Math.abs(rel + ts * 1.6) * 0.5;
    if (d < bd) { bd = d; best = a; }
  });
  if (best) {
    lastTap = null; clearTimeout(roomT);
    const nowT = Date.now();
    if (lastAgentTap && lastAgentTap[0] === best && nowT - lastAgentTap[1] < 340) { lastAgentTap = null; toggleLock(best); closeSheet(); return; }
    lastAgentTap = [best, nowT]; return openAgent(best); // single taps stay instant
  }
  const g = INV(sx, sy);
  const room = ROOMS.find(rm => g[0] >= rm.x && g[0] <= rm.x + rm.w && g[1] >= rm.y && g[1] <= rm.y + rm.h);
  const now = Date.now();
  if (lastTap && now - lastTap[0] < 320 && Math.hypot(e.clientX - lastTap[1], e.clientY - lastTap[2]) < 40) {
    lastTap = null; clearTimeout(roomT);
    if (FS) { if (ZOOM > 1.02) zoomTo(1, e.clientX, e.clientY); }
    else if (VZ > 1.02) setViewZoom(1, sx, sy); // double tap: back to the fitted view
    else setViewZoom(2, sx, sy);                // double tap at fit: zoom in there
    return;
  }
  lastTap = [now, e.clientX, e.clientY];
  clearTimeout(roomT);
  if (room) roomT = setTimeout(() => { if (lastTap) openRoom(room); lastTap = null; }, 260);
});

/* ---------- draggable agents: long-press (touch) or drag (mouse) to pick up; double tap locks/unlocks ---------- */
function hitAgent(sx, sy) {
  let best = null, bd = 1e9;
  AGENTS.forEach(a => {
    const p = P(a.gx, a.gy), dx = Math.abs(sx - p[0]), rel = sy - p[1];
    if (dx > Math.max(ts * 1.15, 16) || rel < -ts * 3.9 || rel > ts * 0.9) return;
    const d = dx + Math.abs(rel + ts * 1.6) * 0.5;
    if (d < bd) { bd = d; best = a; }
  });
  return best;
}
function toggleLock(a) {
  a.locked = !a.locked;
  if (a.locked) { a.lockSeated = a.path.length === 0 && !a.held && statusOf(a) !== 'sleep' && statusOf(a) !== 'idle'; a.path = []; a.then = null; }
  try { if (navigator.vibrate) navigator.vibrate(a.locked ? 18 : 8); } catch (e) {}
}
let dragPre = null, dragTimer = 0, dragOff = [0, 0];
function dragMoveTo(e) {
  const r = cv.getBoundingClientRect();
  const g = INV(e.clientX - r.left + dragOff[0], e.clientY - r.top + dragOff[1]);
  if (freeAt(g[0], g[1])) { dragA.gx = g[0]; dragA.gy = g[1]; }
}
function startDrag(a, e) {
  if (a.locked) return false;
  dragA = a; a.held = true; a.path = []; a.then = null; a.inBed = false; a.pauseT = 0;
  const r = cv.getBoundingClientRect(), p = P(a.gx, a.gy);
  dragOff = [p[0] - (e.clientX - r.left), p[1] - (e.clientY - r.top)];
  dragMoveTo(e); closeSheet();
  try { if (navigator.vibrate) navigator.vibrate(10); } catch (e2) {}
  return true;
}
function endDrag() { if (!dragA) return; dragA.held = false; dragA.pauseT = 0.4; dragA = null; }
cv.addEventListener('pointerdown', e => {
  if (e.isPrimary === false) return;
  const r = cv.getBoundingClientRect(), a = hitAgent(e.clientX - r.left, e.clientY - r.top);
  dragPre = a && !a.locked ? { a, x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse' } : null;
  clearTimeout(dragTimer);
  if (dragPre && dragPre.touch) dragTimer = setTimeout(() => { if (dragPre && !dragA && !multi) { if (startDrag(dragPre.a, { clientX: dragPre.x, clientY: dragPre.y })) moved = 1; } }, 320);
});
cv.addEventListener('pointermove', e => {
  if (dragPre && !dragA && Math.hypot(e.clientX - dragPre.x, e.clientY - dragPre.y) > 9) {
    if (dragPre.touch) { clearTimeout(dragTimer); dragPre = null; } // finger moved first: it is a scroll or pan, not a pickup
    else if (startDrag(dragPre.a, e)) moved = 1;
  }
  if (dragA) { moved = 1; dragMoveTo(e); }
});
const dropAll = () => { clearTimeout(dragTimer); dragPre = null; endDrag(); };
cv.addEventListener('pointerup', () => { if (dragA) setTimeout(dropAll, 0); else { clearTimeout(dragTimer); dragPre = null; } });
cv.addEventListener('pointercancel', dropAll);
cv.addEventListener('touchmove', e => { if (dragA && e.cancelable) e.preventDefault(); }, { passive: false });
const sheet = document.getElementById('sheet'), sheetBody = document.getElementById('sheetBody'), overlay = document.getElementById('overlay');
function openSheet(html) { sheetBody.innerHTML = html; sheet.classList.add('open'); overlay.classList.add('on'); }
function closeSheet() { sheet.classList.remove('open'); overlay.classList.remove('on'); }
document.getElementById('sheetX').onclick = closeSheet;
overlay.onclick = closeSheet;
const STXT = { working: 'Working', waiting: 'Needs you', done: 'Done for today', rest: 'On a break', sleep: 'Napping', idle: 'Idle' };
function esc(s) { return String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m])); }
function openAgent(a) {
  const st = statusOf(a), task = taskOf(a), pr = progOf(a);
  openSheet(
    '<h3 style="color:' + a.shirt + '">' + esc(a.name) + '</h3>' +
    '<div class="role">' + esc(a.role) + ' &middot; ' + esc(roomById(a.room).name) + '</div>' +
    '<div class="row">Status: <b>' + (STXT[st] || st) + '</b></div>' +
    (task ? '<div class="row">' + esc(task) + '</div>' : '') +
    (st === 'working' && pr ? '<div class="bar" style="margin:6px 0"><i style="width:' + Math.round(pr * 100) + '%"></i></div>' : '')
  );
}
function openRoom(r) {
  const inside = AGENTS.filter(a => a.room === r.id);
  openSheet(
    '<h3 style="color:' + r.color + '">' + esc(r.name) + '</h3>' +
    '<div class="role">' + esc(r.desc) + '</div>' +
    (inside.length ? inside.map(a =>
      '<div class="row"><b style="color:' + a.shirt + '">' + esc(a.name) + '</b> — ' + esc(a.role) + ' &middot; ' + (STXT[statusOf(a)] || '') +
      (taskOf(a) ? '<br><span style="color:#8fa0c8;font-size:10.5px">' + esc(taskOf(a)) + '</span>' : '') + '</div>'
    ).join('') : '<div class="row">Nobody here right now</div>')
  );
}
/* ---------- panels ---------- */
function renderPanels() {
  const s = STATUS;
  const running = AGENTS.filter(a => statusOf(a) === 'working');
  const waiting = s.waitingList || [];
  const done = s.doneList || [];
  const cRun = s.counters && s.counters.running != null ? s.counters.running : running.length;
  const cDone = s.counters && s.counters.done != null ? s.counters.done : done.length;
  const cWait = s.counters && s.counters.waiting != null ? s.counters.waiting : waiting.length;
  document.getElementById('cRun').textContent = cRun;
  document.getElementById('cDone').textContent = cDone;
  document.getElementById('cWait').textContent = cWait;
  document.getElementById('nRun').textContent = running.length;
  document.getElementById('nWait').textContent = waiting.length;
  document.getElementById('nDone').textContent = done.length;
  document.getElementById('inprog').innerHTML = running.length ? running.map(a =>
    '<div class="task"><div class="t1"><span class="who" style="color:' + a.shirt + '">' + esc(a.name) + '</span><span class="pct">' + Math.round(progOf(a) * 100) + '%</span></div>' +
    '<div class="t2">' + esc(taskOf(a)) + '</div><div class="bar"><i style="width:' + Math.round(progOf(a) * 100) + '%"></i></div></div>'
  ).join('') : '<div class="t2">Nothing running right now</div>';
  document.getElementById('waiting').innerHTML = waiting.length ? waiting.map(w => {
    const a = agentById(w.agent);
    return '<div class="waititem"><b>' + esc(a ? a.name : w.agent) + ':</b> ' + esc(w.text) + '</div>';
  }).join('') : '<div class="t2">All clear — nothing needs you</div>';
  document.getElementById('done').innerHTML = done.map(d => '<div class="doneitem">' + esc(d) + '</div>').join('') || '<div class="t2">Nothing yet</div>';
  const active = AGENTS.filter(a => ['working', 'waiting'].includes(statusOf(a))).length;
  document.getElementById('team').innerHTML = '<p><b style="color:#2ee6c8">' + active + ' of ' + AGENTS.length + '</b> agents active<br>' +
    AGENTS.filter(a => statusOf(a) === 'sleeping' || statusOf(a) === 'sleep').length + ' recharging &middot; ' +
    AGENTS.filter(a => statusOf(a) === 'rest').length + ' on break</p>';
  document.getElementById('brief').innerHTML = (s.brief || []).map(b => '<li>&middot; ' + esc(b) + '</li>').join('');
  document.getElementById('log').innerHTML = (s.activity || []).map(l => '<li><time>' + esc(l.time) + '</time><span>' + esc(l.text) + '</span></li>').join('');
  if (s.updated) {
    const d = new Date(s.updated);
    if (!isNaN(d)) document.getElementById('upd').textContent = 'LIVE ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
}
/* ---------- chips ---------- */
function renderChips() {
  const el = document.getElementById('chips');
  el.innerHTML = AGENTS.map(a =>
    '<div class="chip' + (a.id === 'femo' ? ' me' : '') + '" data-id="' + a.id + '"><i style="background:' + a.shirt + '"></i>' + esc(a.name) + '</div>'
  ).join('');
  el.querySelectorAll('.chip').forEach(ch => ch.onclick = () => {
    const a = agentById(ch.dataset.id);
    const p = P(a.gx, a.gy);
    ox += cw / 2 - p[0]; oy += ch / 2 - p[1];
    openAgent(a);
  });
}
renderChips(); renderPanels();
/* ---------- live status ---------- */
async function pull() {
  try {
    const r = await fetch('../status.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const j = await r.json();
    if (j && typeof j === 'object') { STATUS = j; renderPanels(); }
  } catch (e) { /* keep last known */ }
}
pull();
setInterval(pull, 45000);
})();
