/* ===== m2-ui.js ===== */
const TIPS = [
  'Bayinnaung (1516-1581) became the most famous king of the Toungoo dynasty.',
  'The Toungoo armies mixed spearmen and swordsmen with Shan crossbowmen, horsemen and, later, firearms.',
  'Rivers were roads in Burma: armies, rice and kings all travelled by boat.',
  'A captain is the heart of his camp: when he falls, the men around him lose heart and run.'
];
let storyOpen = null;

/* ---------- panel additions ---------- */
function mrPanelKey() { return ''; }
function mrUnitCmds(us) { return ''; }
function mrBldCmds(b) { return ''; }
function mrPanelAction(a, el) { return false; }
/* ---------- story cards ---------- */
function storyFor(id) {
  const P = (t) => '<p>' + t + '</p>';
  const goal = (t) => '<p class="goal">' + t + '</p>', tip = (t) => '<p class="lead tipline">' + t + '</p>';
  if (id === 'opening') return {
    tag: 'Toungoo · Battle · 1538', title: 'The Battle of Naungyo',
    body: [P('Bayinnaung has led the Toungoo vanguard across the river. Behind him the rafts burn: there is no way back. Ahead, in the meadow, three Mon captains hold the line with more men than he has.'),
      goal('Break the Mon line: cut down all 3 captains before more Mon troops arrive. Keep Bayinnaung alive.'),
      tip('Your veterans are tougher than they look. Keep the crossbows behind the swords, and use the horse to strike a camp from the side.')],
    btn: 'To battle'
  };
  if (id === 'closing') return {
    tag: 'Naungyo, 1538', title: 'The Line Breaks',
    body: [P('The last captain falls and the Mon army scatters across the plain. The river crossing is won.'),
      P('Bayinnaung\'s name will carry far beyond this meadow.'),
      tip(TIPS[0])],
    btn: 'Finish'
  };
  return null;
}
function showStory(id) {
  const s = storyFor(id); if (!s) return;
  storyOpen = id; paused = true; { const vg = $('vignette'); if (vg) vg.hidden = true; }
  $('st-tag').textContent = s.tag; $('st-title').textContent = s.title; $('st-art').innerHTML = '';
  try { $('st-art').appendChild(drawScene(id)); } catch (e) { console.warn('scene', id, e); }
  $('st-body').innerHTML = s.body.join(''); $('st-btn').textContent = s.btn || 'Continue';
  showOv('story');
  if (typeof SFX !== 'undefined' && SFX.play) SFX.play(id === 'closing' ? 'victory' : 'ui');
}
function closeStory() {
  const id = storyOpen; if (!id) return;
  storyOpen = null; showOv(null); paused = false;
  if (id === 'closing') { G.M.won2 = true; G.checkEnd(); }
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-do="story"]')) closeStory(); });
window.addEventListener('keydown', (e) => { if (storyOpen && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopImmediatePropagation(); closeStory(); } }, true);
function vignette(id, text) {
  const box = $('vignette'); if (!box) return;
  box.innerHTML = ''; try { box.appendChild(drawScene(id)); } catch (e) { /* text only */ }
  const p = document.createElement('div'); p.textContent = text; box.appendChild(p);
  box.hidden = false; clearTimeout(vignette.t);
  vignette.t = setTimeout(() => { box.hidden = true; }, 5500);
}

/* ---------- HUD ---------- */
function battleClock() { const M = G.M; return M.reinfSent ? 'Battle ' + fmtTime(M.t) : 'Mon reinforcements in ' + fmtTime(Math.max(0, KNG.reinfAt - M.t)); }
function hintText() {
  const M = G.M; if (!M || G.over) return '';
  if (M.reinfSent) return 'Reinforcements are here. Finish the captains!';
  const near = M.groups.some(g => g.alert && !g.routed);
  return near ? 'A Mon camp is awake. Stay together, keep Bayinnaung back.' : 'Send a horseman to scout the camps (red pennants), then strike one at a time.';
}
let objOpen = true, objKey = '', objAuto = 0, objStarted = false;
function objList() {
  const M = G.M; if (!M) return null;
  const pct = (x) => x && x.hp > 0 ? Math.ceil(x.hp / x.maxHp * 100) + '%' : 'fallen';
  const items = [];
  items.push({ t: 'Break the Mon line: cut down all 3 captains (' + M.capsDown + ' of 3)', ok: M.capsDown >= 3,
    how: 'Winning needs the 3 captains dead, not every soldier. Look for the red pennants: one over each camp.' });
  M.groups.forEach((grp, i) => {
    const cap = G.byId.get(grp.cap), down = !cap || cap.hp <= 0;
    items.push({ t: (i + 1) + '. ' + grp.name + ' camp: ' + (down ? 'captain fallen' : grp.seen ? 'captain found, cut him down' : 'not yet scouted'), ok: down, opt: !down && !grp.seen });
  });
  items.push({ t: 'Keep Bayinnaung alive (' + pct(heroUnit(G)) + ')', ok: false });
  items.push({ t: 'Tip: send a Shan horseman ahead to scout. Physicians heal the wounded.', tip: true });
  items.push({ t: battleClock(), tip: true });
  return { title: 'The Battle of Naungyo · 1538', items };
}
function updateObj() {
  const box = $('obj'); if (!box) return;
  if (!objStarted && G.M && started) { objStarted = true; objOpen = true; objAuto = performance.now() + 10000; }
  if (objAuto && performance.now() > objAuto) { objAuto = 0; if (view.w < 700 || view.h < 520) objOpen = false; }
  const L = !G.over && objList();
  $('obj-tog').textContent = objOpen ? '▴' : '▾';
  if (!L || !objOpen) { if (!box.hidden) box.hidden = true; objKey = ''; return; }
  const html = '<div class="obj-h">' + L.title + '</div>' + L.items.map(i =>
    '<div class="obj-i' + (i.ok ? ' ok' : '') + (i.opt ? ' opt' : '') + (i.tip ? ' tip' : '') + '"><span>' + (i.tip ? '·' : i.ok ? '✓' : '○') + '</span><div>' + i.t + (i.how && !i.ok ? '<div class="obj-how">' + i.how + '</div>' : '') + '</div></div>').join('');
  if (html !== objKey) { objKey = html; box.innerHTML = html; }
  box.hidden = false;
}
function setupObj() {
  if ($('obj')) return;
  const strip = $('strip'), tog = document.createElement('span');
  tog.id = 'obj-tog'; tog.textContent = '▾'; strip.insertBefore(tog, strip.firstChild);
  const box = document.createElement('div'); box.id = 'obj'; box.hidden = true;
  strip.parentNode.insertBefore(box, strip.nextSibling);
  const flip = (e) => { e.preventDefault(); e.stopPropagation(); objOpen = !objOpen; objAuto = 0; updateObj(); };
  strip.addEventListener('click', flip); box.addEventListener('click', flip);
  const vg = document.createElement('div'); vg.id = 'vignette'; vg.hidden = true; $('mid').appendChild(vg);
}
updateHud = function () {
  sfxTick();
  const r = G.res[0], M = G.M;
  if (G.terrainDirty) { G.terrainDirty = false; terrainC = buildTerrain(G); miniBase = buildMiniBase(G); }
  $('v-food').textContent = Math.floor(r.food); $('v-wood').textContent = Math.floor(r.wood); $('v-gold').textContent = Math.floor(r.gold);
  const gn = { food: 0, wood: 0, gold: 0 };
  for (const u of G.units) if (u.team === 0 && u.hp > 0 && u.order.t === 'gather' && gn[u.order.type] != null) gn[u.order.type]++;
  for (const k in gn) { const e = $('g-' + k), t = '(' + gn[k] + ')'; if (e.textContent !== t) e.textContent = t; e.classList.toggle('zero', gn[k] === 0); }
  const pop = G.popOf(0), cap = G.popCap(0); $('v-pop').textContent = pop + '/' + cap;
  $('pop-chip').classList.toggle('warn', pop >= cap);
  $('hint').textContent = hintText(); updateObj();
  $('clock').textContent = M ? battleClock() : fmtTime(G.t);
  $('clock').classList.toggle('flood', !!(M && !M.reinfSent && M.t >= KNG.reinfAt - KNG.reinfWarn));
  const n = idleVillagers().length; const b = $('idle-n'); b.textContent = n; b.hidden = n === 0;
  for (const m of G.msgs) if (!seenMsgs.has(m)) { seenMsgs.add(m); toast(m.text); }
  if (sel.length === 1 && M) { const k = mrPanelKey(); if (k !== lastMKey) { lastMKey = k; panelKey = ''; } }
  if (M && M.cardQ.length && !G.over && !storyOpen) {
    const c = M.cardQ.shift();
    if (c === 'v-cap') vignette('v-cap', 'A Mon captain falls. His men break and run.');
    else if (c === 'v-reinf') vignette('v-reinf', 'Mon reinforcements from the east!');
    else showStory(c);
  }
};
let lastMKey = '';

/* ---------- game flow ---------- */
function newM2Game() { const g = new Game({ seed: KNG.seed, diff, map: 'naungyo', civs: [TGU, MON], startAge: 3 }); g.res[0] = Object.assign({}, KNG.start); g.res[1] = { food: 0, wood: 0, gold: 0 }; return g; }
startGame = function (seed) {
  seedUsed = seed; storyOpen = null;
  G = newM2Game();
  enterGame(); showMenu(null);
  objStarted = false; lastMKey = '';
  if (typeof RC !== 'undefined') for (const k in RC) delete RC[k];
  view.zoom = view.w > 700 ? 1.0 : 0.8; resize();
  const h = heroUnit(G); centerOn(h.x + 4, h.y);
  updateHud(); updatePanel();
  showStory('opening');
};
togglePause = (function (base) {
  return function () {
    if (storyOpen) return;
    base();
    if (paused && !ended) $('pause-tip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)];
  };
})(togglePause);
endGame = function () {
  const M = G.M;
  ended = true; paused = true;
  const win = G.over === 'win';
  $('end-tag').textContent = win ? 'Battle won' : 'The battle is lost';
  $('end-title').textContent = win ? 'The line is broken' : 'Defeat';
  $('end-title').className = win ? 'win' : 'lose';
  const why = { hero: 'Bayinnaung has fallen. Without him the vanguard breaks.', army: 'The vanguard is destroyed.' };
  $('end-sub').textContent = win ? 'Bayinnaung broke the Mon line at Naungyo.' : (why[M.why] || 'The crossing is lost.');
  $('end-stats').innerHTML = '<div><b>' + fmtTime(G.t) + '</b><span>Time</span></div><div><b>' + M.capsDown + ' of 3</b><span>Captains</span></div>' +
    '<div><b>' + G.stats.kills + '</b><span>Mon beaten</span></div><div><b>' + ourLeft(G) + '</b><span>Men left</span></div>';
  const old = $('ov-end').querySelector('.end-art'); if (old) old.remove();
  if (!win) { const art = document.createElement('div'); try { art.appendChild(drawScene('fall')); } catch (e) { /* no art */ } art.className = 'end-art'; $('end-title').after(art); }
  showOv('end');
};
function mrBoot() {
  setupObj();
  const relayout = () => setTimeout(() => { resize(); if (G && G.M) updateHud(); }, 250);
  window.addEventListener('orientationchange', relayout);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', relayout);
  const set = (id, name) => { const e = $(id); if (e) e.src = resIcon(name); };
  set('i-food', 'food'); set('i-wood', 'wood'); set('i-gold', 'gold'); set('i-pop', 'pop'); set('i-idle', 'idle'); set('i-army', 'army');
  set('i-zin', 'plus'); set('i-zout', 'minus'); set('i-menu', 'menu');
  $('hud').hidden = true; showMenu(null); resize(); showOv('start');
  G = newM2Game(); terrainC = buildTerrain(G); miniBase = buildMiniBase(G); initFog(); refreshFog();
  view.zoom = view.w > 700 ? 0.9 : 0.7; centerOn(BEACH.x + 6, BEACH.y);
  started = false;
  requestAnimationFrame(function pre(ts) { if (!started) { nowS = ts / 1000; render(); requestAnimationFrame(pre); } });
  requestAnimationFrame(frame);
}
Object.assign(BRIEF, { bayin: 'Your hero. If he falls, the battle is lost', moncap: 'A Mon captain on his elephant. Cut him down and his men run' });
