/* ===== ng-scenes.js ===== */
/* Pixel scenes for the story cards, from the game's own sprites (Toungoo army, the Mon in crimson) on painted backdrops. */
const SCENE_W = 480, SCENE_H = 216;
function sceneCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x]; }
function mixHex(a, b, t) { const p = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; }
function skyBands(x, w, y0, y1, cols) {
  const n = Math.ceil((y1 - y0) / 4);
  for (let i = 0; i < n; i++) { const t = i / Math.max(1, n - 1) * (cols.length - 1), k = Math.min(cols.length - 2, Math.floor(t)); x.fillStyle = mixHex(cols[k], cols[k + 1], t - k); x.fillRect(0, y0 + i * 4, w, 4); }
}
function seaBand(x, w, y0, y1, deep, light, seed) {
  x.fillStyle = deep; x.fillRect(0, y0, w, y1 - y0);
  let s = seed || 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  x.fillStyle = light;
  for (let i = 0; i < (y1 - y0) * w / 900; i++) { const yy = y0 + 4 + Math.floor(rnd() * (y1 - y0 - 6) / 2) * 2; x.fillRect(Math.floor(rnd() * w / 2) * 2, yy, 6 + Math.floor(rnd() * 4) * 2, 2); }
}
function putUnit(x, kind, team, fx, fy, anim, f, flip) {
  const spr = unitSprite(kind, team, anim || 'idle', f || 0);
  if (flip) { x.save(); x.translate(fx, 0); x.scale(-1, 1); x.drawImage(spr, -(spr.width >> 1), fy + 5 - spr.height); x.restore(); }
  else x.drawImage(spr, fx - (spr.width >> 1), fy + 5 - spr.height);
}
function ground(x, w, y0, y1, c1, c2) { x.fillStyle = c1; x.fillRect(0, y0, w, y1 - y0); x.fillStyle = c2; for (let i = 0; i < w; i += 18) x.fillRect(i + ((y0 / 2) % 9), y0 + 2 + (i % 5) * 2, 8, 2); }
function burningRaft(x, cx, y, s) {
  x.fillStyle = '#1c120a'; x.beginPath(); x.moveTo(cx - 28 * s, y - 6 * s); x.lineTo(cx + 28 * s, y - 2 * s); x.lineTo(cx + 22 * s, y + 10 * s); x.lineTo(cx - 24 * s, y + 10 * s); x.closePath(); x.fill();
  x.fillStyle = '#34200f'; for (let k = -22; k < 24; k += 9) x.fillRect(cx + k * s, y - 7 * s, 3 * s, 11 * s);
  x.fillStyle = '#2a190c'; x.fillRect(cx - 2 * s, y - 26 * s, 3 * s, 20 * s); x.fillRect(cx - 6 * s, y - 26 * s, 9 * s, 2 * s);
  x.fillStyle = 'rgba(70,110,125,.85)'; x.fillRect(cx - 32 * s, y + 3 * s, 64 * s, 12 * s);
  x.fillStyle = 'rgba(210,235,240,.6)'; x.fillRect(cx - 18 * s, y + 5 * s, 10 * s, 2 * s);
  x.fillStyle = '#d8401c'; x.fillRect(cx + 8 * s, y - 14 * s, 6 * s, 8 * s); x.fillStyle = '#f08a28'; x.fillRect(cx + 9 * s, y - 12 * s, 4 * s, 5 * s);
  x.fillStyle = 'rgba(40,40,40,.3)'; x.fillRect(cx + 10 * s, y - 34 * s, 10 * s, 8 * s); x.fillRect(cx + 14 * s, y - 46 * s, 12 * s, 8 * s);
}
function drawScene(id) {
  const [c, x] = sceneCanvas(SCENE_W, SCENE_H), W2 = SCENE_W, H2 = SCENE_H;
  if (id === 'opening' || id === 'v-reinf' || id === 'reinf') {
    // the east bank at dawn: burning rafts behind the vanguard, the Mon in the meadow beyond
    skyBands(x, W2, 0, 104, id === 'opening' ? ['#6a5a8a', '#e0a070', '#f8d890'] : ['#8ab0d8', '#d8e4e8', '#f8e0b0']);
    x.fillStyle = '#4a6a40'; x.fillRect(0, 96, W2, 10);
    seaBand(x, 150, 104, H2, '#5f7f86', '#a9c4c0', 4);
    ground(x, W2, 104, H2, '#7a9a62', '#678752'); seaBand(x, 150, 104, H2, '#5f7f86', '#a9c4c0', 4);
    x.fillStyle = '#d8c488'; x.fillRect(150, 104, 14, H2 - 104);                                   // the beach
    if (id === 'opening') { burningRaft(x, 70, 150, 1); burningRaft(x, 110, 182, 1); burningRaft(x, 40, 190, 0.8); }
    if (id === 'opening') {
      putUnit(x, 'keris', 0, 200, 150, 'idle', 0); putUnit(x, 'tombak', 0, 230, 160, 'idle', 0); putUnit(x, 'keris', 0, 215, 182, 'idle', 0); putUnit(x, 'shanx', 0, 180, 168, 'idle', 0);
      putUnit(x, 'bayin', 0, 255, 188, 'idle', 0);
      for (let i = 0; i < 4; i++) putUnit(x, i % 2 ? 'tombak' : 'keris', 1, 390 + (i % 2) * 24, 130 + i * 22, 'idle', 0, true);
      putUnit(x, 'moncap', 1, 440, 170, 'idle', 0, true);
    } else {
      for (let i = 0; i < 4; i++) putUnit(x, i % 2 ? 'chang' : 'keris', 1, 360 + i * 28, 150 + (i % 2) * 22, 'walk', i, true);
      putUnit(x, 'keris', 0, 120, 176, 'idle', 0); putUnit(x, 'bayin', 0, 160, 186, 'idle', 0);
    }
  } else if (id === 'v-cap') {
    skyBands(x, W2, 0, 110, ['#8ab0d8', '#d8e4e8', '#f8e0b0']); ground(x, W2, 110, H2, '#7a9a62', '#678752');
    putUnit(x, 'bayin', 0, 150, 190, 'attack', 1); putUnit(x, 'moncap', 1, 270, 176, 'idle', 0, true);
    for (let i = 0; i < 3; i++) putUnit(x, 'keris', 1, 360 + i * 26, 120 + i * 30, 'walk', i, false);
  } else if (id === 'fall') {
    skyBands(x, W2, 0, 110, ['#3a2a3a', '#7a4a3a', '#c07a4a']); ground(x, W2, 110, H2, '#6a7a52', '#586a44');
    for (let i = 0; i < 4; i++) putUnit(x, i % 2 ? 'tombak' : 'keris', 1, 160 + i * 36, 140 + (i % 2) * 28, 'idle', 0);
    x.fillStyle = 'rgba(40,20,20,.35)'; x.fillRect(0, 0, W2, H2);
  } else if (id === 'closing') {
    skyBands(x, W2, 0, 110, ['#e8a070', '#f6c890', '#f8e8c0']); ground(x, W2, 110, H2, '#7a9a62', '#678752');
    for (let i = 0; i < 5; i++) putUnit(x, 'chang', 1, 60 + i * 30, 125 + (i % 2) * 14, 'walk', i, true);   // the Mon in flight
    putUnit(x, 'bayin', 0, 330, 170, 'idle', 0, true);
    for (let i = 0; i < 4; i++) putUnit(x, i % 2 ? 'shanx' : 'keris', 0, 380 + i * 24, 150 + (i % 2) * 28, 'idle', 0, true);
  }
  return c;
}
