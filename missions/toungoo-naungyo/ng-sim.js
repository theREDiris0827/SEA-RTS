/* ===== ng-sim.js ===== */
/* ==========================================================================
   Toungoo battle: "The Battle of Naungyo" (1538). Bayinnaung's vanguard crosses the river against a larger
   Mon army, the rafts are burnt behind them, and the line must break before the Mon reinforcements arrive.
   Toungoo (civ 6) is the player; the Mon are drawn with Ayutthaya's units, recoloured crimson (placeholder
   until the Mon get their own look). Kit as khmer-m2 (Where Four Rivers Meet). Sim side only (no DOM).
   ========================================================================== */
const KNG = {
  seed: 5,
  reinfAt: 220,                    // Mon reinforcements arrive at 3:40
  reinfWarn: 30,                   // a warning this long before
  reinf: { easy: 'KKTTAE', normal: 'KKKTTTAAAEE', hard: 'KKKKTTTTAAAAEEE' },   // K keris, T tombak, A archer, E war elephant
  alertR: 11,                      // a Mon camp wakes when your men come this close (tiles)
  allAt: 150,                      // after 2:30 every camp is on its feet
  playerAge: 3, monAge: 2,
  groups: [                        // the three Mon captains and their men (north, centre, south)
    { x: 57, y: 17, men: 'KKKKKTTTTAAAA' },
    { x: 65, y: 36, men: 'KKKKKKTTTTAAAAEE' },
    { x: 56, y: 56, men: 'KKKKTTTAAAA' }
  ],
  ours: { keris: 12, tombak: 8, shanx: 6, tgun: 4, myin: 3, tabib: 3 },
  scoutSight: 13,                  // the horsemen see far: send one ahead to find the camps   // Bayinnaung's vanguard
  start: { food: 0, wood: 0, gold: 0 }
};
const TGU = TGU_CIV, MON = AYU_CIV;
CIVMAP = [TGU, MON];
const BEACH = { x: 35, y: 36 };
MAPDEF.naungyo = { name: 'Naungyo', starts: [{ x: BEACH.x, y: BEACH.y }, { x: 80, y: 36 }],
  rivers: [
    [[[27, -1], [31, 16], [28, 34], [31, 52], [27, 73]], 3.6],        // the great river, the rafts' crossing
    [[[93, -1], [80, 12], [76, 26], [82, 40]], 1.5]                   // a stream in the Mon rear
  ],
  fords: [], cliffs: [],
  gold: [[48, 8], [80, 62]], deer: [[44, 28], [52, 44], [70, 12], [72, 60]], villages: [] };

/* ---------- units ---------- */
Object.assign(UD, {
  bayin: { name: 'Bayinnaung', hp: 520, spd: 2.0, atk: 15, bonus: { sword: 4, eleph: 6 }, rng: 1.2, rate: 1.0, ma: 4, pa: 4, sight: 9, cost: {}, time: 0, cls: 'elite', big: true, hero: 'bayin', age: 9, civ: TGU_CIV },
  moncap: { name: 'Mon Captain', hp: 560, spd: 1.8, atk: 16, bonus: { sword: 3 }, rng: 1.1, rate: 1.0, ma: 5, pa: 5, sight: 8, cost: {}, time: 0, cls: 'elite', big: true, hero: 'moncap', age: 9, civ: AYU_CIV }
});
for (const [k, n] of [['bayin', ['Bayinnaung']], ['moncap', ['Mon Captain']]]) { const a = CIV_NAMES[k] = [null, null, null, null, null, null, null]; a[3] = n; a[4] = n; }
Object.assign(CIV_ROLE, { bayin: [null, null, null, 'Hero Prince', 'Hero Prince'], moncap: [null, null, null, 'Mon Captain', 'Mon Captain'] });
CIV_TITLE[MON] = 'Mon'; CIV_REALM[MON] = 'Mon Kingdom';

/* ---------- state ---------- */
function newMission(g) { return { t: 0, hero: 0, groups: [], capsDown: 0, reinf: [], reinfSent: false, warned: {}, why: null, done: false, won2: false, cardQ: [] }; }
function heroUnit(g) { const u = g.byId.get(g.M.hero); return u && u.hp > 0 ? u : null; }
function monLeft(g) { return g.units.filter(u => u.team === 1 && u.hp > 0).length; }
function ourLeft(g) { return g.units.filter(u => u.team === 0 && u.hp > 0 && UD[u.kind].cls !== 'animal' && UD[u.kind].cls !== 'healer').length; }

const _ngpop = Game.prototype.populate;
Game.prototype.populate = function () {
  const g = this, M = g.M = newMission(g);
  _ngpop.call(g);
  for (const b of g.buildings) b.hp = 0;
  for (const u of g.units) if (u.team !== 2) u.hp = 0;
  g.cleanup();
  const clear = (x, y, r) => { for (const n of g.nodes) if (n.kind !== 'fish' && Math.hypot(n.tx - x, n.ty - y) < r) g.removeNode(n); };
  clear(BEACH.x + 2, BEACH.y, 9);
  for (const c of KNG.groups) clear(c.x, c.y, 6);
  g.cleanup();
  const put = (kind, team, x, y) => { const p = g.openSpot(x, y, 0); return g.addUnit(kind, team, p.x, p.y); };
  // the vanguard on the east bank: the king's elephant behind the foot, crossbows at the back, horse to the flanks
  M.hero = put('bayin', 0, BEACH.x, BEACH.y).id;
  UD.myin.sight = KNG.scoutSight;
  const rows = [['keris', 39, 12], ['tombak', 37.5, 8], ['shanx', 34, 6], ['tgun', 33, 4], ['myin', 36, 3], ['tabib', 32, 3]];
  for (const [k, x0, n] of rows) {
    const cnt = KNG.ours[k]; for (let i = 0; i < cnt; i++) put(k, 0, x0 + (k === 'keris' ? 0 : 0), BEACH.y - cnt / 2 * 1.1 + i * 1.1 + 0.5);
  }
  // the Mon camps: a captain on his elephant, his men round him
  const diff = g.diff;
  KNG.groups.forEach((c, gi) => {
    let men = c.men.split('');
    if (diff === 'easy') men = men.filter((_, i) => i % 10 < 7 || men[i] === 'E' && i % 2); else if (diff === 'hard') men = men.concat(['K', 'T']);
    const cap = put('moncap', 1, c.x, c.y), grp = { cap: cap.id, members: [cap.id], x: c.x, y: c.y, alert: false, routed: false, seen: false, name: ['North', 'Middle', 'South'][gi] };
    men.forEach((m, j) => {
      const kind = { K: 'keris', T: 'tombak', A: 'archer', E: 'chang' }[m], a = j / men.length * 6.283, r = m === 'A' ? 4.2 : m === 'E' ? 3.2 : 2.2;
      const u = put(kind, 1, c.x + Math.cos(a) * r - 1.5, c.y + Math.sin(a) * r * 0.8); grp.members.push(u.id);
    });
    M.groups.push(grp);
  });
  g.age = [KNG.playerAge, KNG.monAge]; g.maxAge = KNG.playerAge;
  for (let i = 0; i < W * H; i++) g.explored[i] = 1;
};

const _ngpc = Game.prototype.popCap;
Game.prototype.popCap = function (team) { return this.M ? (team === 0 ? 40 : 99) : _ngpc.call(this, team); };

/* ---------- the Mon ---------- */
const _ngkill = Game.prototype.onKilled;
Game.prototype.onKilled = function (t, att) {
  _ngkill.call(this, t, att);
  const M = this.M; if (!M || !t.isUnit) return;
  if (t.kind === 'bayin') M.why = 'hero';
  if (t.kind === 'moncap') {
    M.capsDown++;
    const grp = M.groups.find(x => x.cap === t.id);
    if (grp && !grp.routed) {
      grp.routed = true;
      for (const id of grp.members) { const u = this.byId.get(id); if (u && u.hp > 0) { u.rout = true; this.orderMove(u, 95, u.y); } }
    }
    this.msg('A Mon captain has fallen! His men break and run. (' + M.capsDown + ' of 3)');
    this.alerts.push({ x: t.x, y: t.y, t: 3 });
    if (M.capsDown < 3) M.cardQ.push('v-cap');
  }
};
Game.prototype.aiTick = function () { if (this.M) ngAI(this); };
function ngAI(g) {
  const M = g.M, mine = g.units.filter(u => u.team === 0 && u.hp > 0 && UD[u.kind].cls !== 'animal');
  if (!mine.length) return;
  const go = (u) => {
    const o = u.order; if (o.t === 'attack' && g.byId.get(o.id)) return;
    let best = null, bd = 1e9; for (const p of mine) { const d = Math.hypot(p.x - u.x, p.y - u.y); if (d < bd) { bd = d; best = p; } }
    if (best && (o.t !== 'amove' || g.t - (u._amT || 0) > 6)) { g.orderAMove(u, best.x, best.y); u._amT = g.t; }
  };
  for (const grp of M.groups) {
    if (grp.routed) continue;
    const mem = grp.members.map(id => g.byId.get(id)).filter(u => u && u.hp > 0);
    if (!grp.alert) {
      const near = mine.some(p => Math.hypot(p.x - grp.x, p.y - grp.y) < KNG.alertR), hurt = mem.some(u => u.hp < u.maxHp);
      if (near || hurt || M.t > KNG.allAt) { grp.alert = true; g.msg('The Mon camp is on its feet!'); }
    }
    if (grp.alert) for (const u of mem) go(u);
  }
  for (const id of M.reinf) { const u = g.byId.get(id); if (u && u.hp > 0) go(u); }
}
function sendReinf(g) {
  const M = g.M, kinds = (KNG.reinf[g.diff] || KNG.reinf.normal).split('').map(c => ({ K: 'keris', T: 'tombak', A: 'archer', E: 'chang' })[c]);
  kinds.forEach((k, j) => { const p = g.openSpot(93 - (j % 3) * 1.1, 28 + j * 1.3, 0), u = g.addUnit(k, 1, p.x, p.y); M.reinf.push(u.id); });
  M.reinfSent = true;
  g.msg('Mon reinforcements are crossing the plain from the east!');
  g.alerts.push({ x: 90, y: 36, t: 4 }); M.cardQ.push('v-reinf');
}

/* ---------- winning and losing ---------- */
Game.prototype.checkEnd = function () {
  const M = this.M; if (!M) return;
  if (M.why) { this.over = 'lose'; return; }
  if (M.won2) this.over = 'win';
};
const _ngupd = Game.prototype.update;
Game.prototype.update = function (dt) {
  _ngupd.call(this, dt);
  if (this.M && !this.over) missionTick(this, dt);
};
function missionTick(g, dt) {
  const M = g.M; M.t += dt;
  for (const u of g.units) if (u.rout && u.hp > 0 && u.x > 91) { u.hp = 0; }
  if (!M.reinfSent) {
    if (!M.warned.r && M.t >= KNG.reinfAt - KNG.reinfWarn) { M.warned.r = true; g.msg('Scouts: more Mon troops are marching from the east!'); }
    if (M.t >= KNG.reinfAt) sendReinf(g);
  }
  for (const grp of M.groups) if (!grp.seen) { const cap = g.byId.get(grp.cap); if (cap && cap.hp > 0 && g.units.some(u => u.team === 0 && u.hp > 0 && Math.hypot(u.x - cap.x, u.y - cap.y) < (u.kind === 'myin' ? KNG.scoutSight : 8))) { grp.seen = true; g.msg('The ' + grp.name.toLowerCase() + ' camp is found: a captain on his elephant.'); } }
  // no Mon left standing counts as the line broken too
  if (!M.done && M.capsDown < 3 && !monLeft(g)) M.capsDown = 3;
  if (!M.done && M.capsDown >= 3) { M.done = true; M.cardQ.push('closing'); }
  if (!M.why && ourLeft(g) === 0) M.why = 'army';
}
