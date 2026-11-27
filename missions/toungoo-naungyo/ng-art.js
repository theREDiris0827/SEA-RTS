/* ===== ng-art.js ===== */
/* Bayinnaung's white elephant (the Toungoo cannon elephant, whitened, with a gold parasol), the Mon captains (Ayutthaya's
   war elephant in crimson), the burning rafts on the river bank, and the hero markers. Each function wraps the game's own. */
const MONC = { name: 'Mon', main: '#b8283a', dark: '#7a1624', trim: '#f0d890', roofA: '#a8402e', roofB: '#8a3324', roofR: '#2a1814', ring: '#ff8090' };
TEAMC[MON] = MONC; MINIC[MON] = ['#e04858', '#ffb0b8'];

function bayinSprite(a, f) {
  return tgMemoize('bayin|' + a + f, () => {
    const s = TGART.tgCannonEleph(a, f), c = document.createElement('canvas'); c.width = s.width; c.height = s.height;
    const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(s, 0, 0);
    const im = x.getImageData(0, 0, c.width, c.height), d = im.data;                          // a white elephant: only the grey hide turns pale
    for (let i = 0; i < d.length; i += 4) {
      if (!d[i + 3]) continue;
      const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]), l = (mx + mn) / 510, sat = mx ? (mx - mn) / mx : 0;
      if (sat < 0.22 && l > 0.22 && l < 0.8) { const t = 0.35 + l * 0.6; for (let k = 0; k < 3; k++) d[i + k] = Math.round(d[i + k] + (248 - d[i + k]) * t); }
    }
    x.putImageData(im, 0, 0);
    const k = c.width / 40, px = (v) => Math.round(v * k), mid = Math.round(c.width * 0.5);
    x.fillStyle = '#6a4a1e'; x.fillRect(mid - px(0.5), px(1), px(1), px(7));                 // parasol pole
    x.fillStyle = '#e8b830'; x.fillRect(mid - px(7), px(1), px(14), px(2)); x.fillRect(mid - px(5), 0, px(10), px(1));
    x.fillStyle = '#ffd860'; x.fillRect(mid - px(7), px(1), px(14), Math.max(1, px(0.5)));
    x.fillStyle = '#9a1c2c'; for (let i = -6; i <= 5; i += 2) x.fillRect(mid + px(i), px(3), px(1), px(1));
    return c;
  });
}
// Ayutthaya's purple becomes Mon crimson: every purple pixel keeps its lightness and moves to a red hue (cached)
const monMemo = new Map();
function monRecolor(src, key) {
  let c = monMemo.get(key); if (c) return c;
  c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(src, 0, 0);
  const im = x.getImageData(0, 0, c.width, c.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, dl = mx - mn;
    if (dl < 0.08) continue;
    const sat = dl / (1 - Math.abs(2 * l - 1));
    let h = mx === r ? ((g - b) / dl) % 6 : mx === g ? (b - r) / dl + 2 : (r - g) / dl + 4; h *= 60; if (h < 0) h += 360;
    if (h < 235 || h > 330) continue;
    const S = Math.min(1, sat * 1.15), q = (1 - Math.abs(2 * l - 1)) * S, hh = 352 / 60, xx = q * (1 - Math.abs(hh % 2 - 1)), m = l - q / 2;
    const [rr, gg, bb] = hh < 6 && hh >= 5 ? [q, 0, xx] : [q, 0, 0];
    d[i] = Math.round((rr + m) * 255); d[i + 1] = Math.round((gg + m) * 255); d[i + 2] = Math.round((bb + m) * 255);
  }
  x.putImageData(im, 0, 0); monMemo.set(key, c); return c;
}
const _ngus0 = unitSprite;
unitSprite = function (kind, team, anim, f, tool) {
  const s = _ngus0(kind, team, anim, f, tool);
  if (typeof CV === 'function' && CV(team) === MON && !UD[kind].layer) return monRecolor(s, kind + '|' + anim + '|' + f + '|' + (tool || ''));
  return s;
};
const _ngus = unitSprite;
unitSprite = function (kind, team, anim, f, tool) {
  const a = anim === 'work' ? 'idle' : anim === 'heal' ? 'attack' : anim;
  if (kind === 'bayin') return bayinSprite(a === 'walk' ? 'walk' : a === 'attack' ? 'attack' : 'idle', a === 'walk' ? (f | 0) % 4 : a === 'attack' ? Math.min(2, f | 0) : 0);
  if (kind === 'moncap') return _ngus('chang', team, anim, f, tool);
  return _ngus(kind, team, anim, f, tool);
};
const _ngui = unitIcon;
unitIcon = function (kind, team) {
  if (kind === 'bayin') return dataURL('ui|bayin', () => fitIcon(bayinSprite('idle', 0), 44));
  if (kind === 'moncap') return _ngui('chang', team);
  return _ngui(kind, team);
};
const _ngpu = paintUnit;
paintUnit = function (u) {
  const d = UD[u.kind], px = u.x * TILE, py = u.y * TILE;
  if (d.hero) { ctx.strokeStyle = u.kind === 'bayin' ? '#f2c94c' : '#ff6070'; ctx.lineWidth = 2; ctx.globalAlpha = 0.85; ell(px, py + 3, 20, 8); ctx.stroke(); ctx.globalAlpha = 1; }
  _ngpu(u);
  if (d.hero) { const top = py - 62; hpBar(px - 15, top + 2, 30, u.hp / u.maxHp); }
};

/* ---------- the sunken, burnt boats ---------- */
function sunkenBoat(cx, y, tilt, ph, big) {
  const L = big ? 64 : 48;
  ctx.save(); ctx.translate(cx, y); ctx.rotate(tilt);
  ctx.fillStyle = '#1c120a'; ctx.beginPath(); ctx.moveTo(-L / 2, -8); ctx.lineTo(L / 2, -4); ctx.lineTo(L / 2 - 8, 12); ctx.lineTo(-L / 2 + 6, 12); ctx.closePath(); ctx.fill();   // charred hull
  ctx.fillStyle = '#34200f'; for (let k = -L / 2 + 6; k < L / 2 - 4; k += 9) ctx.fillRect(k, -9 + (k + L / 2) * 0.07, 3, 12);                                                // broken ribs
  ctx.fillStyle = '#2a190c'; ctx.fillRect(-2, -26, 3, 20); ctx.fillRect(-6, -26, 9, 2);                                                                                     // snapped mast
  ctx.restore();
  ctx.fillStyle = 'rgba(70,110,125,0.82)'; ctx.fillRect(cx - L / 2 - 4, y + 2, L + 8, 14);                                                                               // water over the lower hull
  ctx.fillStyle = 'rgba(210,235,240,0.6)'; const o = Math.floor(nowS * 2 + ph) % 2; ctx.fillRect(cx - L / 2 + o * 3, y + 3, 10, 2); ctx.fillRect(cx + 6 - o * 3, y + 7, 12, 2);
  const h = 5 + Math.sin(nowS * 7 + ph) * 2;                                                                                                                              // a last small fire and smoke
  ctx.fillStyle = '#d8401c'; ctx.fillRect(cx + 8, y - 10 - h, 5, h); ctx.fillStyle = '#f08a28'; ctx.fillRect(cx + 9, y - 9 - h * 0.6, 3, h * 0.6);
  ctx.globalAlpha = 0.3; ctx.fillStyle = '#2a2a2a';
  for (let k = 0; k < 3; k++) { const s2 = (nowS * 10 + ph * 17 + k * 28) % 80; ctx.fillRect(cx + 6 + s2 * 0.15, y - 18 - s2, 10 + k * 3, 7); }
  ctx.globalAlpha = 1;
}
function paintMission() {
  const M = G.M; if (!M) return;
  [[30.8, 31.5, 0.18, 0, 1], [30.2, 35.4, -0.12, 2, 0], [31.2, 39.2, 0.22, 4, 1], [29.6, 42.6, -0.2, 6, 0], [32.4, 33.3, 0.4, 8, 0]].forEach(([tx, ty, t, ph, big]) => sunkenBoat(tx * TILE, ty * TILE, t, ph, big));
}
// intel marks over the fog: a red pennant at each camp that still has a captain
function paintAfterFog() {
  const M = G.M; if (!M || G.over) return;
  const b = Math.sin(nowS * 4) * 3;
  M.groups.forEach((grp, i) => {
    const cap = G.byId.get(grp.cap); if (!cap || cap.hp <= 0) return;
    const x = grp.x * TILE, y = grp.y * TILE - 30 + b;
    ctx.fillStyle = '#3a2408'; ctx.fillRect(x - 1, y - 30, 3, 34); ctx.fillStyle = '#b8283a'; ctx.fillRect(x + 2, y - 30, 20, 12); ctx.fillStyle = '#f0d890'; ctx.fillRect(x + 8, y - 26, 8, 4);
    ctx.fillStyle = '#17110c'; ctx.fillRect(x + 22, y - 32, 14, 12); ctx.fillStyle = '#f0d890'; ctx.font = '12px monospace'; ctx.fillText(String(i + 1), x + 26, y - 22);
  });
}
