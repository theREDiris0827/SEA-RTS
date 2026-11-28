/* Learn to play: five short guided lessons. Hang Tuah coaches, a gold arrow points at the next tap,
   and each step ticks off by itself when the player does it. Built on the skirmish game (The Strait,
   Melaka against Majapahit) with the enemy AI switched off.
   Things you can tweak:
     - LEARN.speedUp: build, train and age times are multiplied by this (lessons stay short).
     - LESSONS: the text and checks of every step. */
const LEARN = { seed: 4242, speedUp: 0.5, ageUp: 0.35, key: 'seak-learn' };

// shorter build, train and age times on this page only
for (const k in BD) if (BD[k].time) BD[k].time = Math.max(2, Math.round(BD[k].time * LEARN.speedUp));
for (const k in UD) if (UD[k].time) UD[k].time = Math.max(2, Math.round(UD[k].time * LEARN.speedUp));
for (const A of AGE_TABLE) if (A && A.time) A.time = Math.round(A.time * LEARN.ageUp);

// the enemy never thinks for itself and the lesson decides when it ends
Game.prototype.aiTick = function () { };
Game.prototype.checkEnd = function () { };
function setupObj() { }   // marks this page as a mission page for the skirmish tips (they stay quiet)

/* ---------- small helpers ---------- */
const ownB = (kind, done) => G.buildings.filter(b => b.team === 0 && b.kind === kind && b.hp > 0 && (!done || b.done));
const ownU = (f) => G.units.filter(u => u.team === 0 && u.hp > 0 && f(u));
const lVils = () => ownU(u => u.cls === 'vil');
const soldiers = () => ownU(u => u.cls !== 'vil' && u.layer !== 1);
const lFoes = () => ((LS && LS.raid) || []).map(id => G.byId.get(id)).filter(u => u && u.hp > 0);
const myTC = () => ownB('towncentre')[0];
const selVil = () => selUnits().some(u => u.cls === 'vil');
const lIsSel = (b) => sel.length === 1 && sel[0] === b;
function nearest(list, x, y) { let best = null, bd = 1e9; for (const o of list) { const d = Math.hypot(o.x - x, o.y - y); if (d < bd) { bd = d; best = o; } } return best; }
function nodeNear(kind) { const tc = myTC(); return nearest(G.nodes.filter(n => n.kind === kind && n.hp !== 0 && (n.amt == null || n.amt > 0)), tc.x, tc.y); }
function lReveal(x, y, r) { for (let ty = Math.floor(y - r); ty <= y + r; ty++) for (let tx = Math.floor(x - r); tx <= x + r; tx++) if (G.inb(tx, ty) && Math.hypot(tx + 0.5 - x, ty + 0.5 - y) <= r) G.explored[ty * W + tx] = 1; refreshFog(); }
// put a finished building of ours on a free spot near (x, y)
function placeNear(kind, x, y, done) {
  const d = BD[kind];
  for (let r = 2; r < 14; r++) for (let k = 0; k < 40; k++) {
    const a = k / 40 * Math.PI * 2, tx = Math.round(x + Math.cos(a) * r - d.size / 2), ty = Math.round(y + Math.sin(a) * r - (d.fh || d.size) / 2);
    if (G.canPlace(kind, tx, ty, 0)) return G.addBuilding(kind, 0, tx, ty, done !== false);
  }
  return null;
}
function addU(kind, team, x, y) { const p = G.openSpot(x, y, UD[kind].layer || 0); return G.addUnit(kind, team, p.x, p.y); }
// point at a build button: first a villager, then the right tab, then the button
function buildPtr(kind) {
  if (!selVil()) return null;
  const tab = ECO_BLD.has(kind) ? 'eco' : 'mil';
  if (buildTab !== tab) return '.cmd[data-a="btab"][data-k="' + tab + '"], .tab[data-a="btab"][data-k="' + tab + '"]';
  return '.cmd[data-a="build"][data-k="' + kind + '"]';
}
function buildAt(kind) { return selVil() || ownB(kind).length ? null : nearest(lVils(), myTC().x, myTC().y); }
// point at a building's button: first the building, then the button
function bldPtr(b, sel2) { return b && lIsSel(b) ? sel2 : null; }

/* ---------- the lessons ---------- */
const LESSONS = [
  { id: 'look', title: 'Look around', sub: 'Move the map, zoom, select and group', done: 'You can find your way around the map and pick out the people you want.',
    setup() {
      const tc = myTC();
      for (let i = 0; i < 3; i++) addU('keris', 0, tc.x + 3 + i, tc.y + 3);
      for (let i = 0; i < 2; i++) addU('archer', 0, tc.x + 3 + i, tc.y + 4);
    },
    steps: [
      { say: 'Welcome, my friend. I am Hang Tuah. First, drag one finger across the map to look around.', ok: (b) => Math.hypot(cam.x - b.cx, cam.y - b.cy) > 160 },
      { say: 'Now zoom: pinch with two fingers, or tap + and − on the right.', btn: '#btn-zin, #btn-zout', ok: (b) => Math.abs(view.zoom - b.z) > 0.12 },
      { say: 'Tap one of your villagers to select them. A gold ring shows who is selected.', at: () => sel.length === 1 && sel[0].kind === 'villager' ? null : nearest(lVils(), myTC().x, myTC().y), ok: () => sel.length === 1 && sel[0].kind === 'villager' },
      { say: 'Now tap open ground. Your villager walks there.', ok: (b) => sel.some(u => u.isUnit && (u.order.t === 'move' || Math.hypot(u.x - (b.pos[u.id] || [u.x])[0], u.y - (b.pos[u.id] || [0, u.y])[1]) > 1.5)) },
      { say: 'Tap the soldier button on the right. It selects your whole army at once.', btn: '#btn-army', ok: (b) => b.ev.army && soldiers().length && selUnits().filter(u => u.cls !== 'vil').length >= 3 },
      { say: 'You can also press and hold on the map, then drag a box over the people you want.', ok: (b) => b.ev.box && sel.length >= 2 },
      { say: 'Select your soldiers again and tap the empty tab 1 above the panel. They become group 1.', btn: () => selUnits().some(u => u.cls !== 'vil') ? '#grps .grp[data-g="0"]' : '#btn-army', ok: () => GROUPS.some((g, i) => groupUnits(i).length) },
      { say: 'Tap tab 1 any time to pick them again. To clear the selection, tap with two fingers or tap empty ground.', ok: (b) => b.ev.cleared },
    ] },
  { id: 'eco', title: 'Gather and build', sub: 'Wood, food, gold, houses and farms', done: 'Your village works for you now. Keep your villagers busy and never let the food run out.',
    setup() { G.res[0] = { food: 150, wood: 350, gold: 100 }; for (const u of soldiers()) u.hp = 0; G.cleanup(); },
    steps: [
      { say: 'A kingdom runs on its villagers. Select a villager, then tap a tree to chop wood.', at: () => selVil() ? nodeNear('tree') : nearest(lVils(), myTC().x, myTC().y), ok: () => lVils().some(u => u.order.t === 'gather' && u.order.type === 'wood') },
      { say: 'Send another villager to the berry bushes. Berries are food.', at: () => selVil() ? nodeNear('berry') : null, ok: () => lVils().some(u => u.order.t === 'gather' && u.order.type === 'food') },
      { say: 'And one to the gold mine. Gold pays for the best soldiers and ships.', at: () => selVil() ? nodeNear('gold') : null, ok: () => lVils().some(u => u.order.t === 'gather' && u.order.type === 'gold') },
      { say: 'Each House gives room for 5 more people. Select a villager, tap House in the Economy tab, then a green spot and the tick.', at: () => buildAt('house'), btn: () => buildPtr('house'), ok: () => ownB('house').length > 0 },
      { say: 'Your villager walks over and builds it. Tap more villagers onto it to build faster.', at: () => ownB('house')[0], ok: () => ownB('house', true).length > 0 },
      { say: 'Train a new villager: tap the Town Centre, then the villager button.', at: () => lIsSel(myTC()) ? null : myTC(), btn: () => bldPtr(myTC(), '.cmd[data-a="train"][data-k="villager"]'), ok: (b) => G.stats.trained > b.trained || myTC().queue.length > 0 },
      { say: 'Berries run out, but a Farm never does. Build a Farm close to the Town Centre.', at: () => buildAt('farm'), btn: () => buildPtr('farm'), ok: () => ownB('farm').length > 0 },
      { say: 'A Storehouse near trees or gold saves long walks. Build one beside the forest.', at: () => buildAt('store'), btn: () => buildPtr('store'), ok: () => ownB('store').length > 0 },
      { say: 'Lost track of someone? This button finds villagers with nothing to do.', btn: '#btn-idle', ok: (b) => b.ev.idle },
    ] },
  { id: 'army', title: 'Train an army', sub: 'Barracks, warriors, rally points, towers', done: 'You can raise an army and guard your town. Next, lead it into a fight.',
    setup() {
      G.res[0] = { food: 500, wood: 600, gold: 300 };
      for (const u of soldiers()) u.hp = 0; G.cleanup();
      const tc = myTC(); placeNear('house', tc.x - 4, tc.y + 2); placeNear('house', tc.x + 4, tc.y + 2);
      for (let i = 0; i < 3; i++) addU('villager', 0, tc.x, tc.y + 3);
    },
    steps: [
      { say: 'Warriors come from the Barracks. Select a villager, open the Military tab and build one.', at: () => buildAt('barracks'), btn: () => buildPtr('barracks'), ok: () => ownB('barracks').length > 0 },
      { say: 'Tap two or three more villagers onto the Barracks so it goes up faster.', at: () => ownB('barracks')[0], ok: () => ownB('barracks', true).length > 0 },
      { say: 'Tap the Barracks and train 3 warriors. Swords beat archers, spears beat swords, archers beat spears.', at: () => { const b = ownB('barracks', true)[0]; return lIsSel(b) ? null : b; }, btn: () => bldPtr(ownB('barracks', true)[0], '.cmd[data-a="train"]'), ok: () => soldiers().length >= 3 },
      { say: 'Set a rally point: with the Barracks selected, double-tap the map. New warriors walk there.', at: () => { const b = ownB('barracks', true)[0]; return lIsSel(b) ? null : b; }, ok: () => ownB('barracks', true).some(b => b.rally) },
      { say: 'Build a Watchtower near your houses. It shoots at raiders and villagers can shelter inside.', at: () => buildAt('tower'), btn: () => buildPtr('tower'), ok: () => ownB('tower').length > 0 },
    ] },
  { id: 'fight', title: 'Fight', sub: 'Attack, formations, Face, the bell, stances', done: 'You beat the raiders. In a real game, scout ahead and strike when the enemy is busy.',
    setup() {
      G.res[0] = { food: 400, wood: 400, gold: 200 };
      const tc = myTC(); placeNear('house', tc.x - 4, tc.y + 2); placeNear('tower', tc.x + 4, tc.y - 3);
      for (let i = 0; i < 4; i++) addU('keris', 0, tc.x + 2 + i, tc.y + 4);
      for (let i = 0; i < 3; i++) addU('tombak', 0, tc.x + 2 + i, tc.y + 5);
      for (let i = 0; i < 3; i++) addU('archer', 0, tc.x + 2 + i, tc.y + 6);
    },
    steps: [
      { say: 'Raiders are near. Tap the soldier button to select your army.', btn: '#btn-army', ok: () => selUnits().filter(u => u.cls !== 'vil').length >= 5 },
      { say: 'Tap Formation to change how they line up: line, box or loose.', btn: () => selUnits().some(u => u.cls !== 'vil') ? '.cmd[data-a="fmt"]' : '#btn-army', ok: (b) => b.ev.fmt },
      { say: 'Now Face: tap Face, press where they should stand, then drag the way they should look.', btn: () => selUnits().some(u => u.cls !== 'vil') ? (mode && mode.kind === 'face' ? null : '.cmd[data-a="face"]') : '#btn-army', ok: (b) => b.ev.face },
      { say: 'Here they come! With your army selected, tap an enemy to attack.', setup: () => raid(['keris', 'keris', 'tombak', 'tombak']), at: () => { const f = lFoes(); return f.length ? nearest(f, myTC().x, myTC().y) : null; }, ok: () => !lFoes().length },
      { say: 'Raiders go for villagers. Tap the Town Centre and ring the Bell: villagers run inside.', at: () => lIsSel(myTC()) ? null : myTC(), btn: () => bldPtr(myTC(), '.cmd[data-a="bell"]'), ok: (b) => b.ev.bell },
      { say: 'Danger over. Tap All clear and they go back to work.', at: () => lIsSel(myTC()) ? null : myTC(), btn: () => bldPtr(myTC(), '.cmd[data-a="allclear"]'), ok: (b) => b.ev.allclear },
      { say: 'Stance sets how far warriors chase. Select soldiers and tap Stance: Aggressive, Defensive or Hold.', btn: () => selUnits().some(u => u.cls !== 'vil') ? '.cmd[data-a="stance"]' : '#btn-army', ok: (b) => b.ev.stance },
      { say: 'A bigger raid with archers! Keep your spears in front and beat them.', setup: () => raid(['keris', 'keris', 'keris', 'tombak', 'tombak', 'archer', 'archer']), at: () => { const f = lFoes(); return f.length ? nearest(f, myTC().x, myTC().y) : null; }, ok: () => !lFoes().length },
    ] },
  { id: 'sea', title: 'Ages and the sea', sub: 'Age up, ports, trade and warships', done: 'You know the whole game now. Try a Skirmish on Easy and build a kingdom of your own.',
    setup() {
      G.res[0] = { food: 1000, wood: 900, gold: 500 };
      const tc = myTC(); placeNear('house', tc.x - 4, tc.y + 2); placeNear('house', tc.x + 4, tc.y + 2);
      placeNear('barracks', tc.x - 5, tc.y - 4); placeNear('store', tc.x + 5, tc.y - 4);
      for (let i = 0; i < 3; i++) addU('villager', 0, tc.x, tc.y + 3);
      const ph = G.portHint && G.portHint[0]; if (ph) lReveal(ph.x, ph.y, 6);
    },
    steps: [
      { say: 'Ages unlock new warriors and buildings. Tap the Town Centre, then Age up.', at: () => lIsSel(myTC()) ? null : myTC(), btn: () => bldPtr(myTC(), '.cmd[data-a="ageup"]'), ok: () => G.aging[0] || G.teamAge(0) >= 2 },
      { say: 'While the court works, build a Port on the shore. It is in the Economy tab.', at: () => { if (selVil() || ownB('port').length) return G.portHint && G.portHint[0] ? { x: G.portHint[0].x + 0.5, y: G.portHint[0].y + 0.5 } : null; return nearest(lVils(), myTC().x, myTC().y); }, btn: () => buildPtr('port'), ok: () => ownB('port').length > 0 },
      { say: 'Wait for the Port and the Kingdom Age. Tap more villagers onto the Port to help.', at: () => ownB('port')[0], ok: () => ownB('port', true).length > 0 && G.teamAge(0) >= 2 },
      { say: 'Villages along the coast trade with you. Build a Trading Post on the landing beside one (gold arrow).', setup: () => { const v = siteNear(); if (v) lReveal(v.site.tx + 1.5, v.site.ty + 1.5, 5); centerOnSite(); },
        at: () => { const v = siteNear(); return v && !ownB('tradepost').length && selVil() ? { x: v.site.tx + 1.5, y: v.site.ty + 1.5 } : (!selVil() ? nearest(lVils(), myTC().x, myTC().y) : null); }, btn: () => buildPtr('tradepost'), ok: () => ownB('tradepost').length > 0 },
      { say: 'Wait for your villagers to build it. Tap more of them onto it to help.', at: () => ownB('tradepost')[0], ok: () => ownB('tradepost', true).length > 0 },
      { say: 'Tap the Port and train a Trade Ship. Trade ships sail to your post and bring back gold.', at: () => { const p = ownB('port', true)[0]; return lIsSel(p) ? null : p; }, btn: () => bldPtr(ownB('port', true)[0], '.cmd[data-a="train"][data-k="trade"]'), ok: () => ownU(u => u.kind === 'trade').length > 0 },
      { say: 'Select the trade ship and tap your Trading Post to start the run.', at: () => { const s = ownU(u => u.kind === 'trade')[0]; return s && !lIsSel(s) ? s : ownB('tradepost', true)[0]; }, ok: () => ownU(u => u.kind === 'trade' && u.order.t === 'trade').length > 0 },
      { say: 'Last: train a warship at the Port to guard your trade. The Lancaran is packed with fighters.', at: () => { const p = ownB('port', true)[0]; return lIsSel(p) ? null : p; }, btn: () => bldPtr(ownB('port', true)[0], '.cmd[data-a="train"][data-k="galley"]'), ok: () => ownU(u => u.kind === 'galley').length > 0 },
    ] },
];
function siteNear() { const tc = myTC(); return nearest(G.villages.filter(v => v.hp > 0 && !v.post), tc.x, tc.y); }
function centerOnSite() { const v = siteNear(); if (v) centerOn(v.site.tx + 1.5, v.site.ty + 1.5); }
// raiders come from the east, beyond the tower, and make for the Town Centre
function raid(kinds) {
  const tc = myTC(); let sx = tc.x + 13, sy = tc.y + 2;
  for (let k = 0; k < 20 && !G.isLand(Math.floor(sx), Math.floor(sy)); k++) { sx -= 1; sy += k % 2 ? 1 : -1; }
  const ids = kinds.map((k, i) => addU(k, 1, sx + (i % 3), sy + Math.floor(i / 3)).id);
  lReveal(sx, sy, 5);
  for (const id of ids) { const u = G.byId.get(id); if (u) { u.stance = 'agg'; G.orderAMove(u, tc.x, tc.y); } }
  LS.raid = ids;
  toast('Raiders from the east!');
}

/* ---------- progress ---------- */
let learnDone = [];
try { learnDone = JSON.parse(localStorage.getItem(LEARN.key) || '[]') || []; } catch (e) { learnDone = []; }
function markDone(id) { if (!learnDone.includes(id)) learnDone.push(id); try { localStorage.setItem(LEARN.key, JSON.stringify(learnDone)); } catch (e) { /* private mode */ } }
function renderList() {
  $('ls-list').innerHTML = LESSONS.map((L, i) => '<button data-do="lesson" data-v="' + i + '" class="' + (learnDone.includes(L.id) ? 'done' : '') + '"><i>' + (learnDone.includes(L.id) ? '✓' : i + 1) + '</i><span><b>' + L.title + '</b><span>' + L.sub + '</span></span></button>').join('');
}

/* ---------- the lesson running now ---------- */
let LS = null;          // { i, step, b (what was true when the step began), okT }
let coachEl = null;
function lesson() { return LS && LESSONS[LS.i]; }
function step() { const L = lesson(); return L && L.steps[LS.step]; }
function beginStep() {
  const s = step(); if (!s) return;
  if (s.setup) s.setup();
  const pos = {}; for (const u of G.units) if (u.team === 0) pos[u.id] = [u.x, u.y];
  LS.b = { cx: cam.x, cy: cam.y, z: view.zoom, trained: G.stats.trained, pos, ev: {} };
  LS.okT = 0; renderCoach();
}
function renderCoach() {
  if (!coachEl) return;
  const L = lesson(), s = step(); if (!L || !s) return;
  const dots = L.steps.map((_, j) => j < LS.step ? '●' : j === LS.step ? '◉' : '○').join('');
  coachEl.classList.toggle('ok', LS.okT > 0);
  coachEl.innerHTML = '<img alt="" src="' + (MENU_ART.portraits['hang-tuah'] || '') + '"><div class="c-in"><div class="c-who">Hang Tuah · ' + L.title + '</div><div class="c-say">' + (LS.okT > 0 ? 'Well done!' : s.say) + '</div>' +
    '<div class="c-row"><span class="c-dots">' + dots + '</span><button data-c="show">Show me</button><button data-c="skip">Skip</button></div></div>';
}
function target(s) { try { return s.at ? s.at() : null; } catch (e) { return null; } }
function btnSel(s) { try { return typeof s.btn === 'function' ? s.btn() : s.btn || null; } catch (e) { return null; } }
function tickLesson() {
  if (!LS || !started || ended) return;
  const s = step(); if (!s) return;
  if (LS.okT > 0) {
    LS.okT -= 0.12;
    if (LS.okT <= 0) { LS.step++; if (LS.step >= lesson().steps.length) finishLesson(); else beginStep(); }
    return;
  }
  let ok = false; try { ok = !!s.ok(LS.b); } catch (e) { ok = false; }
  if (ok) { LS.okT = 1.1; renderCoach(); if (typeof sfx === 'function') try { sfx('done'); } catch (e) { /* no sound */ } }
}
// the gold ring round the button to tap next
function highlight() {
  for (const e of document.querySelectorAll('.tut-hi')) e.classList.remove('tut-hi');
  const s = step(); if (!s || !LS || LS.okT > 0 || paused) return;
  const q = btnSel(s); if (!q) return;
  for (const e of document.querySelectorAll(q)) e.classList.add('tut-hi');
}
function finishLesson() {
  const L = lesson(); markDone(L.id);
  ended = true; paused = true;
  const last = LS.i >= LESSONS.length - 1;
  $('done-tag').textContent = 'Lesson ' + (LS.i + 1) + ' of ' + LESSONS.length + ' complete';
  $('done-title').textContent = last ? 'You are ready' : 'Well done';
  $('done-sub').textContent = L.done;
  $('done-next').textContent = last ? 'Play a Skirmish' : 'Next: ' + LESSONS[LS.i + 1].title;
  showOv('done');
}

/* ---------- the arrow over the map ---------- */
function paintLesson() {
  const s = step(); if (!s || !LS || LS.okT > 0) return;
  const t = target(s); if (!t) return;
  const x = t.x * TILE, y = (t.isBld ? t.ty : t.y - (t.isUnit ? 0.6 : 0.2)) * TILE, bob = Math.sin(nowS * 5) * 5;
  const r = t.isBld ? t.size * TILE * 0.62 : 18;
  ctx.save();
  ctx.strokeStyle = 'rgba(242,201,76,' + (0.55 + 0.35 * Math.sin(nowS * 6)) + ')'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(t.x * TILE, (t.isBld ? t.y : t.y) * TILE, r, r * 0.6, 0, 0, Math.PI * 2); ctx.stroke();
  const ay = y - 14 + bob;
  for (const [col, w] of [['#3a2a10', 0], ['#f2c94c', 3]]) {
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(x, ay - w + 3); ctx.lineTo(x - 13 + w, ay - 16 + w); ctx.lineTo(x - 5 + w * 0.4, ay - 16 + w); ctx.lineTo(x - 5 + w * 0.4, ay - 34 + w);
    ctx.lineTo(x + 5 - w * 0.4, ay - 34 + w); ctx.lineTo(x + 5 - w * 0.4, ay - 16 + w); ctx.lineTo(x + 13 - w, ay - 16 + w); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/* ---------- what the player did (for the checks) ---------- */
function ev(k) { if (LS && LS.b) LS.b.ev[k] = 1; }
$('panel').addEventListener('click', (e) => { const el = e.target.closest('[data-a]'); if (el) ev(el.dataset.a); });
$('btn-army').addEventListener('click', () => ev('army'));
$('btn-idle').addEventListener('click', () => ev('idle'));
const _lBox = boxSelect; boxSelect = function () { ev('box'); return _lBox.apply(this, arguments); };
const _lAim = aimEnd; aimEnd = function () { const a = aim; const r = _lAim.apply(this, arguments); if (a && a.face) ev('face'); return r; };
const _lSel = select; select = function (list) { const r = _lSel.apply(this, arguments); if (!sel.length) ev('cleared'); return r; };

/* ---------- game flow ---------- */
startGame = function (seed) {
  if (!LS) LS = { i: 0 };
  seedUsed = LEARN.seed;
  G = new Game({ seed: LEARN.seed, diff: 'easy', map: 'strait', civs: [0, 1], startAge: 1 });
  enterGame();
  for (let i = 0; i < 4; i++) GROUPS[i] = [];
  if (typeof renderGroups === 'function') try { renderGroups(); } catch (e) { /* ignore */ }
  buildTab = 'eco'; formation = FORMS[0];
  lesson().setup();
  refreshFog();
  const tc = myTC();
  view.zoom = view.w > 700 ? 1.3 : 1; resize(); centerOn(tc.x, tc.y + 1);
  LS.step = 0; beginStep();
  updateHud(); updatePanel();
};
function startLesson(i) { LS = { i }; startGame(LEARN.seed); }
endGame = function () { };
const _lHud = updateHud;
updateHud = function () { _lHud.apply(this, arguments); tickLesson(); };
const _lPanel = updatePanel;
updatePanel = function () { const r = _lPanel.apply(this, arguments); highlight(); return r; };
hintText = function () { return ''; };
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-do]'); if (!el) return;
  const a = el.dataset.do;
  if (a === 'lesson') startLesson(+el.dataset.v);
  else if (a === 'list') { started = false; ended = false; paused = false; renderList(); showOv('start'); $('hud').hidden = true; }
  else if (a === 'next') { if (LS.i >= LESSONS.length - 1) location.replace(homeUrl()); else startLesson(LS.i + 1); }
  else if (a === 'exit') location.replace(homeUrl());
  else if (a === 'help' && !started) helpBack = 'start';
});
function homeUrl() { return /github\.io$/.test(location.hostname) ? '../' : 'https://therediris0827.github.io/SEA-RTS/'; }
function learnBoot() {
  const set = (id, name) => { const e = $(id); if (e) e.src = resIcon(name); };
  set('i-food', 'food'); set('i-wood', 'wood'); set('i-gold', 'gold'); set('i-pop', 'pop'); set('i-idle', 'idle'); set('i-army', 'army');
  set('i-zin', 'plus'); set('i-zout', 'minus'); set('i-menu', 'menu');
  coachEl = document.createElement('div'); coachEl.id = 'coach'; $('strip').after(coachEl);
  coachEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]'); if (!b || !LS) return;
    if (b.dataset.c === 'skip') { LS.okT = 0.01; }
    else if (b.dataset.c === 'show') { const t = target(step()); if (t) centerOn(t.x, t.y); else toast('Look for the gold ring on the buttons below.'); }
  });
  const relayout = () => setTimeout(() => { resize(); }, 250);
  window.addEventListener('orientationchange', relayout);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', relayout);
  $('hud').hidden = true; showMenu(null); resize(); renderList(); showOv('start');
  G = new Game({ seed: LEARN.seed, diff: 'easy', map: 'strait', civs: [0, 1] }); terrainC = buildTerrain(G); miniBase = buildMiniBase(G); initFog(); refreshFog();
  view.zoom = view.w > 700 ? 1.3 : 1; const tc = G.buildings[0]; centerOn(tc.x, tc.y + 1);
  started = false;
  requestAnimationFrame(function pre(ts) { if (!started) { nowS = ts / 1000; render(); requestAnimationFrame(pre); } });
  requestAnimationFrame(frame);
}
