/* FEMO HQ — AI Agent Office. Original art & code. v1 visual, live data via status.json */
(function () {
'use strict';
/* ---------- grid & rooms ---------- */
const W = 24, H = 18;
const ROOMS = [
  { id: 'research', name: 'RESEARCH',     x: 0,    y: 0,   w: 5.5, h: 4.5, color: '#5dd8ff', desc: 'Digging into topics and sources' },
  { id: 'ceo',      name: 'CEO OFFICE',   x: 5.5,  y: 0,   w: 6.5, h: 4.5, color: '#2ee6c8', desc: 'Femo — the boss. Everything reports here' },
  { id: 'command',  name: 'COMMAND',      x: 12,   y: 0,   w: 6,   h: 4.5, color: '#ff8c42', desc: 'Planning and priorities' },
  { id: 'writers',  name: 'WRITERS',      x: 18,   y: 0,   w: 6,   h: 4.5, color: '#b06bff', desc: 'Scripts, posts and copy' },
  { id: 'front',    name: 'FRONT DESK',   x: 0,    y: 4.5, w: 4.5, h: 5,   color: '#ffb35d', desc: 'First point of contact' },
  { id: 'edit',     name: 'EDIT BAY',     x: 4.5,  y: 4.5, w: 4.5, h: 5,   color: '#ff5d8f', desc: 'Video editing and reels' },
  { id: 'ops',      name: 'OPS ROOM',     x: 9,    y: 4.5, w: 5,   h: 5,   color: '#9d7bff', desc: 'Operations and automation' },
  { id: 'growth',   name: 'GROWTH',       x: 14,   y: 4.5, w: 5,   h: 5,   color: '#5da9ff', desc: 'Views, subscribers and reach' },
  { id: 'qa',       name: 'QA DESK',      x: 19,   y: 4.5, w: 5,   h: 5,   color: '#7dff8a', desc: 'Testing and quality checks' },
  { id: 'game',     name: 'GAME ROOM',    x: 0,    y: 9.5, w: 6,   h: 4.5, color: '#ff5de1', desc: 'Breaks and ping-pong' },
  { id: 'pantry',   name: 'PANTRY',       x: 6,    y: 9.5, w: 4,   h: 4.5, color: '#ffd35d', desc: 'Coffee and snacks' },
  { id: 'intern',   name: 'INTERN',       x: 10,   y: 9.5, w: 3.5, h: 4.5, color: '#c0ff5d', desc: "The intern's corner" },
  { id: 'nap',      name: 'NAP ROOM',     x: 13.5, y: 9.5, w: 5,   h: 4.5, color: '#c9a0ff', desc: 'Recharge zone' },
  { id: 'meeting',  name: 'MEETING',      x: 18.5, y: 9.5, w: 5.5, h: 4.5, color: '#9aa7c7', desc: 'Where the team aligns' },
  { id: 'human',    name: 'HUMAN STUDIO', x: 7,    y: 14,  w: 8,   h: 4,   color: '#4de3c2', desc: "The humans' studio" }
];
const roomById = id => ROOMS.find(r => r.id === id);
/* ---------- agents ---------- */
// home: room + position behind desk. shirt drives chip color.
const AGENTS = [
  { id: 'femo',   name: 'Femo',   role: 'CEO',            spr: 'femo',   shirt: '#ff8c42', room: 'ceo',     home: [2.5, 1.25] },
  { id: 'zeyad',  name: 'Zeyad',  role: 'Chief of Staff', spr: 'zeyad',  shirt: '#2b4c8c', room: 'command', home: [1.25, 0.65] },
  { id: 'dalia',  name: 'Dalia',  role: 'Planning',       spr: 'dalia',  shirt: '#c0ff5d', room: 'command', home: [2.65, 1.55] },
  { id: 'mona',   name: 'Mona',   role: 'Writing',        spr: 'mona',   shirt: '#5da9ff', room: 'writers', home: [1.25, 0.65] },
  { id: 'karim',  name: 'Karim',  role: 'Video Edit',     spr: 'karim',  shirt: '#b06bff', room: 'edit',    home: [1.25, 0.65] },
  { id: 'adel',   name: 'Adel',   role: 'Voiceover',      spr: 'adel',   shirt: '#5dd8ff', room: 'edit',    home: [2.85, 1.55] },
  { id: 'samy',   name: 'Samy',   role: 'Operations',     spr: 'samy',   shirt: '#2ee6c8', room: 'ops',     home: [1.25, 0.65] },
  { id: 'fady',   name: 'Fady',   role: 'Data',           spr: 'fady',   shirt: '#8c9eff', room: 'ops',     home: [2.85, 1.55] },
  { id: 'laila',  name: 'Laila',  role: 'Growth',         spr: 'laila',  shirt: '#ff5d8f', room: 'growth',  home: [1.15, 0.65] },
  { id: 'rana',   name: 'Rana',   role: 'Design',         spr: 'rana',   shirt: '#ff6b6b', room: 'growth',  home: [2.95, 0.65] },
  { id: 'hoda',   name: 'Hoda',   role: 'Social Media',   spr: 'hoda',   shirt: '#ff5de1', room: 'growth',  home: [2.05, 1.55] },
  { id: 'nour',   name: 'Nour',   role: 'Quality',        spr: 'nour',   shirt: '#7dff8a', room: 'qa',      home: [1.15, 0.65] },
  { id: 'omar',   name: 'Omar',   role: 'Testing',        spr: 'omar',   shirt: '#5dffe0', room: 'qa',      home: [2.05, 1.55] },
  { id: 'tarek',  name: 'Tarek',  role: 'Research',       spr: 'tarek',  shirt: '#ffd35d', room: 'research',home: [1.35, 0.85] },
  { id: 'malak',  name: 'Malak',  role: 'Front Desk',     spr: 'malak',  shirt: '#4de3c2', room: 'front',   home: [1.8, 0.65] },
  { id: 'selim',  name: 'Selim',  role: 'Pantry',         spr: 'selim',  shirt: '#f2f2f2', room: 'pantry',  home: [1.4, 0.45] },
  { id: 'badr',   name: 'Badr',   role: 'Intern',         spr: 'badr',   shirt: '#ffb35d', room: 'intern',  home: [1.15, 0.65] },
  { id: 'yara',   name: 'Yara',   role: 'Rest',           spr: 'yara',   shirt: '#c9a0ff', room: 'nap',     home: [1.05, 1.0] },
  { id: 'salma',  name: 'Salma',  role: 'Security',       spr: 'salma',  shirt: '#9aa7c7', room: 'front',   home: [3.35, 2.45] }
];
const agentById = id => AGENTS.find(a => a.id === id);
/* desk seats: where each agent sits (behind their desk, reel-style) */
const SEATS = {
  femo:  [9.5, 1.1],   zeyad: [13.45, 0.6], dalia: [15.25, 0.6], mona: [19.45, 0.6],
  malak: [2.5, 5.3],   karim: [5.85, 5.1],  adel:  [7.65, 5.1],  samy: [10.45, 5.1],
  fady:  [12.25, 5.1], laila: [15.25, 5.1], rana:  [16.95, 5.1], hoda: [18.65, 5.1],
  nour:  [20.65, 5.1], omar:  [22.45, 5.1], tarek: [1.45, 0.4],  badr: [11.45, 10.1]
};
/* ---------- default live status (status.json overrides) ---------- */
const DEFAULT_STATUS = {
  updated: '2026-11-29T17:40:00+02:00',
  counters: { running: 5, done: 11, waiting: 1 },
  agents: {
    mona:  { status: 'working', task: 'Writing the script for the next Leh Keda video', progress: 0.65 },
    karim: { status: 'working', task: 'Cutting the new reel, second pass', progress: 0.3 },
    samy:  { status: 'working', task: 'Sweeping the task queue and inboxes', progress: 0.8 },
    fady:  { status: 'working', task: 'Preparing the Pi ecosystem daily numbers', progress: 0.45 },
    malak: { status: 'working', task: 'Triaging new messages', progress: 0.55 },
    zeyad: { status: 'waiting', task: 'Needs your OK to publish the finger-pick update' },
    badr:  { status: 'rest',    task: 'On a break' },
    yara:  { status: 'sleep',   task: 'Recharging' }
  },
  waitingList: [ { agent: 'zeyad', text: 'Approve publishing the finger-pick sound update' } ],
  doneList: [ 'Morning inbox sweep', 'Pi large-transfer watch: no alerts', 'Reel summary sent', 'finger-pick v1 deployed', 'Character sheet approved' ],
  brief: [ 'No urgent approvals before this evening', 'Pi watch running every hour', '2 videos ready to publish' ],
  activity: [
    { time: '17:20', text: 'Mona finished the script draft' },
    { time: '17:05', text: 'Samy updated the daily report' },
    { time: '16:48', text: 'Karim picked up the reel edit' },
    { time: '16:30', text: 'Morning brief delivered' }
  ]
};
let STATUS = DEFAULT_STATUS;
/* ---------- sprite atlas (AI-generated, transparent, 280x420 cells) ---------- */
const CELLW = 280, CELLH = 420;
const CELLS = {femo:[0,0],zeyad:[280,0],dalia:[560,0],mona:[840,0],karim:[1120,0],adel:[0,420],samy:[280,420],fady:[560,420],laila:[840,420],rana:[1120,420],hoda:[0,840],nour:[280,840],omar:[560,840],tarek:[840,840],malak:[1120,840],selim:[0,1260],badr:[280,1260],yara:[560,1260],salma:[840,1260],human1:[1120,1260],human2:[0,1680],sleep1:[280,1680],sleep2:[560,1680]};
const atlas = new Image();
let atlasReady = false;
atlas.onload = () => { atlasReady = true; };
atlas.src = 'sprites.png';
/* ---------- canvas setup ---------- */
const cv = document.getElementById('map'), ctx = cv.getContext('2d');
let ts = 8, ox = 0, oy = 0, cw = 0, ch = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  cw = cv.clientWidth; 
  ts = Math.max(5, Math.floor((cw - 14) / (W + H)));
  ch = Math.round((W + H) * ts * 0.5) + 120;
  cv.style.height = ch + 'px';
  cv.width = cw * dpr; cv.height = ch * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ox = cw / 2; oy = 62;
}
window.addEventListener('resize', resize);
resize();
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
    if (glow) { ctx.save(); ctx.shadowColor = stroke; ctx.shadowBlur = glow; ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke();
  }
}
function isoBox(gx, gy, w, d, hPx, cTop, cLeft, cRight) {
  const a = P(gx, gy), b = P(gx + w, gy), c = P(gx + w, gy + d), e = P(gx, gy + d);
  poly([[a[0], a[1] - hPx], [b[0], b[1] - hPx], [c[0], c[1] - hPx], [e[0], e[1] - hPx]], cTop);
  poly([e, c, [c[0], c[1] - hPx], [e[0], e[1] - hPx]], cLeft);
  poly([b, c, [c[0], c[1] - hPx], [b[0], b[1] - hPx]], cRight);
}
function desk(gx, gy, color, big) {
  const w = big ? 2.6 : 1.7, d = big ? 1.2 : 0.95, h = ts * 0.85;
  isoBox(gx, gy, w, d, h, '#4f3623', '#38261a', '#2a1b11');
  // monitor: bright glowing screen (reel look)
  const mx = gx + w / 2 - 0.28, my = gy + 0.16;
  const m = P(mx, my), mw = ts * 1.1, mh = ts * 0.82;
  ctx.fillStyle = '#0c101a';
  ctx.fillRect(m[0] - mw / 2 - 1.5, m[1] - h - mh - 1.5, mw + 3, mh + 3);
  ctx.save();
  ctx.shadowColor = color; ctx.shadowBlur = 5;
  ctx.fillStyle = shade(color, 1.0);
  ctx.fillRect(m[0] - mw / 2, m[1] - h - mh, mw, mh);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  ctx.fillRect(m[0] - mw / 2, m[1] - h - mh, mw, 1.5);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.fillRect(m[0] - mw / 2 + 1.5, m[1] - h - mh + 3.5, mw * 0.55, 1.2);
  ctx.fillRect(m[0] - mw / 2 + 1.5, m[1] - h - mh + 7, mw * 0.75, 1.2);
  ctx.fillStyle = '#0c101a';
  ctx.fillRect(m[0] - 1, m[1] - h - 2, 2, 3);
}
function chair(gx, gy) { isoBox(gx, gy, 0.7, 0.7, ts * 0.45, '#232c42', '#1a2133', '#141a28'); }
function plant(gx, gy) {
  isoBox(gx, gy, 0.5, 0.5, ts * 0.4, '#5a4430', '#3e2f20', '#33261a');
  const p = P(gx + 0.25, gy + 0.25);
  ctx.fillStyle = '#3fae5a';
  ctx.beginPath(); ctx.arc(p[0], p[1] - ts * 0.7, ts * 0.42, 0, 7); ctx.fill();
  ctx.fillStyle = '#5fd67d';
  ctx.beginPath(); ctx.arc(p[0] - ts * 0.15, p[1] - ts * 0.85, ts * 0.24, 0, 7); ctx.fill();
}
function bed(gx, gy, color) {
  isoBox(gx, gy, 1.1, 2.1, ts * 0.4, '#39415c', '#262e47', '#1d2338');
  const p = P(gx + 0.55, gy + 0.45);
  ctx.fillStyle = '#e8ecf4';
  ctx.fillRect(p[0] - ts * 0.5, p[1] - ts * 0.75, ts, ts * 0.5);
  isoBox(gx, gy + 1.0, 1.1, 1.1, ts * 0.45, shade(color, 0.8), shade(color, 0.6), shade(color, 0.5));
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
const SLEEP_BEDS = { yara: { gx: 14.55, gy: 10.55, spr: 'sleep2' } };
const SPARE_BEDS = [ { gx: 16.35, gy: 10.55, spr: 'sleep1' }, { gx: 15.45, gy: 12.05, spr: 'sleep2' } ];
AGENTS.forEach(a => {
  const r = roomById(a.room);
  const st0 = SEATS[a.id];
  a.gx = st0 ? st0[0] : r.x + a.home[0]; a.gy = st0 ? st0[1] : r.y + a.home[1];
  a.tx = a.gx; a.ty = a.gy; a.path = [];
  a.phase = Math.random() * 6.28; a.frame = 0; a.pauseT = 0;
});
function statusOf(a) { return (STATUS.agents[a.id] || {}).status || 'idle'; }
function taskOf(a) { return (STATUS.agents[a.id] || {}).task || ''; }
function progOf(a) { return (STATUS.agents[a.id] || {}).progress || 0; }
function sendTo(a, gx, gy, then) {
  a.path = [[gx, gy]]; // one continuous floor: straight-line walking anywhere
  a.then = then || null;
}
/* rest wander targets */
const REST_SPOTS = [ [3, 7], [8, 7.8], [12.5, 7.5], [20, 12.5], [4, 12], [10, 15.5], [17, 16], [21.5, 16] ];
setInterval(() => {
  AGENTS.forEach(a => {
    const st = statusOf(a);
    if (a.path.length || a.pauseT > 0) return;
    if (st === 'rest') {
      if (Math.random() < 0.5) {
        const s = REST_SPOTS[(Math.random() * REST_SPOTS.length) | 0];
        sendTo(a, s[0], s[1]);
      }
    } else if (st === 'working' && Math.random() < 0.06) {
      // short stretch walk inside own room
      const r = roomById(a.room);
      sendTo(a, r.x + 0.8 + Math.random() * (r.w - 1.6), r.y + 0.8 + Math.random() * (r.h - 1.6),
        () => setTimeout(() => { const st2 = SEATS[a.id]; sendTo(a, st2 ? st2[0] : r.x + a.home[0], st2 ? st2[1] : r.y + a.home[1]); }, 2500));
    }
  });
}, 4000);
function updateAgents(dt) {
  AGENTS.forEach(a => {
    a.phase += dt;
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
  ctx.save();
  ctx.translate(sx, sy); ctx.scale(p, p);
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
  ctx.fillStyle = '#0b0e17';
  ctx.font = 'bold 11px Verdana'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(txt, 0, 0.5);
  ctx.restore();
}
/* ---------- draw ---------- */
function drawSprite(id, gx, gy, o) {
  o = o || {};
  if (!atlasReady) return;
  const cell = CELLS[id];
  if (!cell) return;
  const p = P(gx, gy);
  const hPx = o.h || ts * 2.9;
  const wPx = hPx * (CELLW / CELLH);
  const srcH = CELLH;
  let dy = 0, rot = 0;
  if (o.pose === 'walk') { dy = Math.abs(Math.sin(o.phase * 6)) * -ts * 0.35; rot = Math.sin(o.phase * 6) * 0.05; }
  else if (o.pose === 'type') { dy = Math.sin(o.phase * 7) * -1.1; rot = Math.sin(o.phase * 7) * 0.02; }
  else if (!o.seated) { dy = Math.sin(o.phase * 2) * -1; }
  if (o.shadow !== false && !o.seated) {
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.beginPath(); ctx.ellipse(p[0], p[1], wPx * 0.32, ts * 0.5, 0, 0, 7); ctx.fill();
  }
  ctx.save();
  ctx.translate(p[0], p[1] + dy);
  ctx.rotate(rot);
  if (o.dir === -1) ctx.scale(-1, 1);
  ctx.drawImage(atlas, cell[0], cell[1], CELLW, srcH, -wPx / 2, -hPx, wPx, hPx);
  ctx.restore();
}
function drawSleepSprite(id, gx, gy) {
  drawSprite(id, gx, gy, { h: ts * 2.9 });
}
function draw(t) {
  ctx.clearRect(0, 0, cw, ch);
  // base slab
  const c0 = P(0, 0), c1 = P(W, 0), c2 = P(W, H), c3 = P(0, H);
  poly([c0, c1, c2, c3], '#12162a', '#1c2440', 1.5);
  // low outer walls on the two back edges (reel look)
  isoBox(-0.05, -0.5, W + 0.1, 0.5, ts * 1.2, '#232c42', '#1a2133', '#141a28');
  isoBox(W, -0.5, 0.5, H + 0.5, ts * 1.2, '#232c42', '#1a2133', '#141a28');
  // neon strips on the two open front edges
  poly([c3, c2], null, 'rgba(77,227,194,.55)', 1.6, 4);
  poly([c2, c1], null, 'rgba(77,227,194,.55)', 1.6, 4);
  // corridor tile lines
  ctx.strokeStyle = 'rgba(120,140,190,.06)'; ctx.lineWidth = 1;
  for (let i = 0; i <= W; i += 2) { const a = P(i, 0), b = P(i, H); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let j = 0; j <= H; j += 2) { const a = P(0, j), b = P(W, j); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.fillStyle = '#566284'; ctx.font = '7px Verdana'; ctx.textAlign = 'center';
  const com = P(3.5, 16.8); ctx.fillText('C O M M O N S', com[0], com[1]);
  // colored zones on one continuous floor (reel look)
  ROOMS.forEach(r => {
    const a = P(r.x, r.y), b = P(r.x + r.w, r.y), c = P(r.x + r.w, r.y + r.h), e = P(r.x, r.y + r.h);
    ctx.save(); ctx.globalAlpha = 0.42;
    poly([a, b, c, e], shade(r.color, 0.62));
    ctx.restore();
    // colored light strips on the zone's front edges (bottom + right)
    poly([[e[0], e[1] + 1.5], [c[0], c[1] + 1.5]], null, shade(r.color, 0.8), 1.6, 4);
    poly([[c[0], c[1] + 1.5], [b[0], b[1] + 1.5]], null, shade(r.color, 0.8), 1.6, 4);
    // label
    ctx.save();
    ctx.shadowColor = r.color; ctx.shadowBlur = 3;
    ctx.fillStyle = r.color; ctx.font = 'bold 7.5px Verdana'; ctx.textAlign = 'center';
    const lm = P(r.x + r.w / 2, r.y + r.h - 0.45);
    ctx.fillText(r.name, lm[0], lm[1]);
    ctx.restore();
  });
  /* furniture + agents, depth sorted */
  const items = [];
  const F = (depth, fn) => items.push({ depth, fn });
  // plants along the walls and zone corners
  [[0.3, 3.9], [5.9, 3.9], [11.7, 0.3], [17.7, 0.3], [23.7, 4.8], [0.3, 4.8], [13.7, 13.2], [18.2, 9.8], [6.6, 14.3], [15.3, 14.3]]
    .forEach(p => F(p[0] + p[1] + 0.1, () => plant(p[0], p[1])));
  // RESEARCH: 3 desks
  F(3.6, () => { desk(0.6, 0.7, '#5dd8ff'); desk(2.5, 0.7, '#5dd8ff'); desk(4.4, 0.7, '#5dd8ff'); });
  // CEO: big desk + holo orb
  F(11.6, () => { desk(8.2, 1.4, '#2ee6c8', true); });
  F(13.2, () => {
    const p = P(9.9, 3.1), pulse = 1 + Math.sin(t * 2.4) * 0.12;
    isoBox(9.55, 2.75, 0.7, 0.7, ts * 0.5, '#39415c', '#262e47', '#1d2338');
    ctx.save();
    ctx.shadowColor = '#2ee6c8'; ctx.shadowBlur = 14;
    ctx.fillStyle = '#2ee6c8';
    ctx.beginPath(); ctx.arc(p[0], p[1] - ts * 1.7, ts * 0.62 * pulse, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(46,230,200,.45)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(p[0], p[1] - ts * 1.7, ts * 0.95 * pulse, ts * 0.4 * pulse, 0, 0, 7); ctx.stroke();
  });
  // COMMAND: 3 desks
  F(18.6, () => { desk(12.6, 0.9, '#ff8c42'); desk(14.4, 0.9, '#ff8c42'); desk(16.2, 0.9, '#ff8c42'); });
  // WRITERS: 3 desks
  F(22.6, () => { desk(18.6, 0.9, '#b06bff'); desk(20.4, 0.9, '#b06bff'); desk(22.2, 0.9, '#b06bff'); });
  // FRONT DESK: big desk
  F(9.0, () => { desk(1.2, 5.6, '#ffb35d', true); });
  // EDIT BAY: 3 desks
  F(13.6, () => { desk(5.0, 5.4, '#ff5d8f'); desk(6.8, 5.4, '#ff5d8f'); });
  F(15.9, () => { desk(5.9, 7.0, '#ff5d8f'); });
  // OPS: 3 desks
  F(18.9, () => { desk(9.6, 5.4, '#9d7bff'); desk(11.4, 5.4, '#9d7bff'); desk(13.2, 5.4, '#9d7bff'); });
  // GROWTH: 3 desks
  F(25.4, () => { desk(14.4, 5.4, '#5da9ff'); desk(16.1, 5.4, '#5da9ff'); desk(17.8, 5.4, '#5da9ff'); });
  // QA: 3 desks
  F(29.6, () => { desk(19.8, 5.4, '#7dff8a'); desk(21.6, 5.4, '#7dff8a'); });
  F(30.0, () => { desk(22.4, 7.0, '#7dff8a'); });
  // GAME: ping-pong + beanbags
  F(14.6, () => { pingpong(1.2, 10.6); isoBox(4.6, 12.0, 0.8, 0.8, ts * 0.5, '#ff5d8f', '#c9477a', '#a53a66'); isoBox(4.1, 10.7, 0.7, 0.7, ts * 0.45, '#5da9ff', '#4a87cc', '#3a6ca8'); });
  // PANTRY: counter + stools
  F(19.9, () => { isoBox(6.5, 10.2, 2.2, 0.8, ts * 0.8, '#8a6a45', '#66503a', '#54402e'); isoBox(6.8, 10.3, 0.4, 0.4, ts * 1.05, '#232c42', '#1a2133', '#141a28'); chair(7.0, 11.6); chair(8.0, 11.6); });
  // INTERN desk
  F(23.0, () => { desk(10.6, 10.4, '#c0ff5d'); });
  // NAP beds
  F(25.6, () => { bed(14.0, 10.0, '#c9a0ff'); bed(15.8, 10.0, '#5da9ff'); bed(14.9, 11.5, '#ff8c42'); });
  // MEETING table + chairs
  F(33.2, () => { table(20.2, 10.4, 2.6, 1.1); chair(20.5, 9.8); chair(21.9, 9.8); chair(20.5, 11.7); chair(21.9, 11.7); });
  // HUMAN STUDIO
  F(24.6, () => { desk(7.8, 15.0, '#4de3c2'); whiteboard(13.5, 14.6); });
  F(26.7, () => { drawSprite('human1', 10.6, 16.0, { pose: 'stand', phase: t, dir: 1, h: ts * 2.3 }); });
  F(27.1, () => { drawSprite('human2', 11.5, 16.4, { pose: 'stand', phase: t + 2, dir: -1, h: ts * 2.3 }); });
  // agents
  AGENTS.forEach(a => {
    const st = statusOf(a);
    const moving = a.path.length > 0;
    const seat = !moving && st !== 'sleep' ? SEATS[a.id] : null;
    const dx = seat ? seat[0] : a.gx, dyy = seat ? seat[1] : a.gy;
    F(dx + dyy + 0.5, () => {
      if (st === 'sleep' && !moving) {
        const nb = SLEEP_BEDS[a.id] || SPARE_BEDS[a.id.charCodeAt(0) % SPARE_BEDS.length];
        drawSleepSprite(nb.spr, nb.gx, nb.gy);
        return;
      }
      const pose = moving ? 'walk' : (st === 'working' ? 'type' : 'stand');
      const ceo = a.id === 'femo';
      const hh = seat ? ts * (ceo ? 2.9 : 2.3) : ts * (ceo ? 2.5 : 2.3);
      drawSprite(a.spr, dx, dyy, { pose, phase: a.phase, dir: a.dir || 1, h: hh, seated: !!seat });
      const p = P(dx, dyy);
      const by = p[1] - ts * 2.9;
      if (st === 'waiting') bubble(p[0] + ts * 0.55, by, '!', '#ffb35d', t);
      if (st === 'done') bubble(p[0] + ts * 0.55, by, '\u2713', '#7dff8a', t);
    });
  });
  items.sort((x, y) => x.depth - y.depth).forEach(i => i.fn());
}
/* ---------- loop ---------- */
let last = 0;
function loop(ms) {
  const t = ms / 1000, dt = Math.min(0.05, t - last || 0.016);
  last = t;
  updateAgents(dt);
  draw(t);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
/* ---------- interaction ---------- */
let pd = null, moved = 0;
cv.addEventListener('pointerdown', e => { pd = [e.clientX, e.clientY, ox, oy]; moved = 0; });
cv.addEventListener('pointermove', e => {
  if (!pd) return;
  const dx = e.clientX - pd[0], dy = e.clientY - pd[1];
  if (Math.abs(dx) + Math.abs(dy) > 8) moved = 1;
  if (moved) { ox = pd[2] + dx; oy = pd[3] + dy; }
});
cv.addEventListener('pointerup', e => {
  const wasDrag = moved; pd = null;
  if (wasDrag) return;
  const r = cv.getBoundingClientRect();
  const sx = e.clientX - r.left, sy = e.clientY - r.top;
  // agent hit?
  let best = null, bd = 22;
  AGENTS.forEach(a => {
    const p = P(a.gx, a.gy);
    const d = Math.hypot(p[0] - sx, p[1] - ts * 1.5 - sy);
    if (d < bd) { bd = d; best = a; }
  });
  if (best) return openAgent(best);
  const g = INV(sx, sy);
  const room = ROOMS.find(rm => g[0] >= rm.x && g[0] <= rm.x + rm.w && g[1] >= rm.y && g[1] <= rm.y + rm.h);
  if (room) openRoom(room);
});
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
    const r = await fetch('status.json?t=' + Date.now(), { cache: 'no-store' });
    if (!r.ok) return;
    const j = await r.json();
    if (j && typeof j === 'object') { STATUS = j; renderPanels(); }
  } catch (e) { /* keep last known */ }
}
pull();
setInterval(pull, 45000);
})();
