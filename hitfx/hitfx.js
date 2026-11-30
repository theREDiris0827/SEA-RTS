/* ===== hitfx.js: attack impact effects (art thread, Iylia approved 2026-11-30) =====
   Visual only: nothing here changes damage, speed, timing or saves. Paste after the game's own scripts
   (it wraps Game.prototype.damage, paintUnit, unitSprite, drawArrow and render).
   Effects: wind-up + lunge, hit-stop (per unit), slash/thrust streaks, arrow and bullet streaks, sparks, knock-back.
   Optional per-hit style: window.HITFX_STYLE(att, tgt) may return { ec, cc, sp:[colours], stop, kb, k, double, ec2 }
   (slash edge/core colour, spark colours, hit-stop x, knock-back +px, slash kind, second slash) - used by hero missions.
   No screen shake (Iylia said no). HITFX.FX.on = 0 turns everything off; each effect has its own flag. */
(function () {
  if (typeof Game === 'undefined' || typeof render !== 'function' || window.HITFX) return;
  const FX = { on: 1, windup: 1, stop: 1, slash: 1, trail: 1, sparks: 1, knock: 1 };
  // ranged trails. arrowTrail: a fading white streak along the arrow's arc. bulletTrail: a long hot streak straight back from the ball
  function arrowTrail(x, pos, p, n) { for (let i = 1; i <= n; i++) { const q = p - i * 0.03; if (q < 0) break; const [tx, ty] = pos(q); x.fillStyle = 'rgba(255,255,255,' + (0.85 - i * 0.75 / n).toFixed(2) + ')'; x.fillRect(Math.round(tx), Math.round(ty), 2, i < n / 2 ? 2 : 1); } }
  function bulletTrail(x, bx, by, ux, uy, len) { for (let i = 2; i <= len; i++) { const a = 1 - i / len; x.fillStyle = i < 5 ? 'rgba(255,244,200,' + (0.9 * a + 0.1).toFixed(2) + ')' : 'rgba(255,214,120,' + (0.7 * a).toFixed(2) + ')'; x.fillRect(Math.round(bx - ux * i), Math.round(by - uy * i), 1, i < 6 ? 2 : 1); } }
  
  const MAXP = 150, HIT_DELAY = 0.1, THRUST = { tombak: 1, lembing: 1, spear: 1, pike: 1 };
// slash streak: a bold pixel swipe that sweeps in, then thins away from its start. kind 'cut' (curved, swords), 'thrust' (straight, spears), 'heavy' (wide, elephants)
  function streak(x, cx, cy, face, kind, age, ec, cc) {
    const L = kind === 'heavy' ? 0.22 : 0.16; if (age >= L) return; const p = age / L;
    const head = Math.min(1, p / 0.3), tail = Math.max(0, (p - 0.3) / 0.7);
    const px = (a, b, w, h, c) => { x.fillStyle = c; x.fillRect(Math.round(a), Math.round(b), w, h); };
    if (kind === 'thrust') {
      const len = 28, x0 = -16 + tail * len, x1 = -16 + head * len;
      for (let s = x0; s < x1; s += 1) { const k = (s - x0) / Math.max(1, x1 - x0), th = 1 + Math.round(k * 2.4); const X = cx + s * face;
        px(X, cy - th, 1, th * 2, k > 0.75 ? (cc || '#ffffff') : (ec || 'rgba(255,240,200,' + (0.35 + k * 0.6) + ')')); }
      if (head >= 1 && p < 0.6) { px(cx + 13 * face, cy - 5, 2, 1, '#fff6c0'); px(cx + 14 * face, cy + 4, 2, 1, '#fff6c0'); px(cx + 15 * face, cy, 2, 1, '#ffffff'); }
      return;
    }
    const R = kind === 'heavy' ? 22 : 16, maxT = kind === 'heavy' ? 7 : 5, a0 = -2.1, a1 = 1.0, aH = a0 + (a1 - a0) * head, aT = a0 + (a1 - a0) * tail;
    for (let a = aT; a <= aH; a += 0.07) {
      const k = (a - aT) / Math.max(0.01, aH - aT), th = Math.max(1, Math.round(Math.sin(Math.min(1, k) * Math.PI * 0.9 + 0.15) * maxT));
      const ox = Math.cos(a) * face, oy = Math.sin(a);
      for (let r = R - th; r <= R; r++) { const edge = r === R - th || r === R; px(cx + ox * r * 0.75, cy + oy * r, 2, 2, edge ? (ec || (kind === 'heavy' ? 'rgba(216,200,160,.85)' : 'rgba(255,230,160,.85)')) : (cc || '#ffffff')); }
    }
  }
  
  const V = new Map();      // unit id -> { stop, kb, kx, ky, lunge }
  let parts = [], slashes = [], pending = [];
  const heavyAtt = (a) => a && a.isUnit && (a.kind === 'chang' || a.cls === 'siege' || (UD[a.kind] && UD[a.kind].big));
  const vs = (u) => { let s = V.get(u.id); if (!s) { s = { stop: 0, kb: 0, kx: 0, ky: 0, lunge: 0 }; V.set(u.id, s); } return s; };

  // 1. catch every hit the sim makes (after it is applied), show it a beat later on frame 2 of the swing
  const _damage = Game.prototype.damage;
  Game.prototype.damage = function (att, tgt, w) {
    const before = tgt.hp; const r = _damage.apply(this, arguments);
    if (tgt.isUnit && tgt.hp < before && att && att.x != null && pending.length < 300 && inView(tgt.x * TILE, tgt.y * TILE, 60)) pending.push({ at: nowS + (att.isUnit && !att.ranged ? HIT_DELAY : 0), att, tgt, x: tgt.x, y: tgt.y, melee: att.isUnit && !att.ranged });
    return r;
  };
  function land(h) {
    const { att, tgt } = h, heavy = heavyAtt(att), st = (window.HITFX_STYLE && window.HITFX_STYLE(att, tgt)) || {};
    const dx = tgt.x - att.x, dy = tgt.y - att.y, d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d;
    if (FX.stop && h.melee) { vs(tgt).stop = (heavy ? 0.12 : 0.07) * (st.stop || 1); if (att.isUnit) vs(att).stop = (heavy ? 0.12 : 0.07) * (st.stop || 1); }
    if (FX.knock && tgt.hp > 0) { const s = vs(tgt); s.kb = 0.4; s.kx = nx; s.ky = ny; s.amp = Math.max(0, (heavy ? 9 : h.melee ? 5 : 2) + (st.kb || 0)); }
    if (FX.sparks) { const n = heavy ? 10 : h.melee ? 6 : 3; for (let i = 0; i < n && parts.length < MAXP; i++) { const a = Math.atan2(ny, nx) + (Math.random() - 0.5) * 2.2, v = 40 + Math.random() * (heavy ? 90 : 50);
      parts.push({ x: tgt.x * TILE, y: tgt.y * TILE - 12, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, t: 0.3 + Math.random() * 0.2, c: st.sp ? st.sp[i % st.sp.length] : heavy ? (i % 2 ? '#d8c8a0' : '#8a5a30') : i % 2 ? '#fff6c0' : '#f6b232', s: heavy && i % 3 === 0 ? 3 : 2 }); } }
    if (FX.slash && h.melee && slashes.length < 60) { const sl = { x: tgt.x * TILE - nx * 5, y: tgt.y * TILE - 12, f: nx < 0 ? -1 : 1, age: 0, k: st.k || (heavy ? 'heavy' : THRUST[att.kind] ? 'thrust' : 'cut'), ec: st.ec, cc: st.cc }; slashes.push(sl); if (st.double) slashes.push(Object.assign({}, sl, { y: sl.y + 7, age: -0.07, ec: st.ec2 || st.ec })); }
  }

  // 2. draw each soldier with its wind-up, lunge, freeze and knock-back (by nudging what is drawn, never the sim)
  const _paint = paintUnit, _us = unitSprite;
  paintUnit = function (u) {
    if (!FX.on || !u.isUnit || u.layer === 1) return _paint(u);
    const s = V.get(u.id), ox = u.x, oy = u.y, oa = u.atkT, oan = u.anim; let swap = false;
    if (s && s.stop > 0) { if (s.frozen == null) s.frozen = u.atkT; u.atkT = s.frozen; u.anim = s.fa != null ? s.fa : (s.fa = u.anim); } else if (s) { s.frozen = null; s.fa = null; }
    if (s && s.kb > 0) { const k = s.kb > 0.32 ? 1 : s.kb / 0.32; u.x += s.kx * k * s.amp / TILE; u.y += s.ky * k * s.amp * 0.5 / TILE; }
    const melee = !u.ranged && u.cls !== 'vil' && u.cls !== 'healer';
    if (FX.windup && melee && u.order && u.order.t === 'attack' && u.cd != null && !(u.atkT > 0) && u.cd > 0 && u.cd < 0.2 && !u.moving) {
      const t = G.byId && G.byId.get(u.order.id); if (t && t.isUnit && Math.hypot(t.x - u.x, t.y - u.y) < u.rng + 0.6) { swap = true; u.x -= (u.face || 1) * 1.5 / TILE; }
    }
    if (FX.windup && melee && u.atkT > 0 && u.atkT <= 0.18) u.x += (u.face || 1) * 2 / TILE;   // lunge on the blow
    if (swap) unitSprite = function (k, tm, a, f, tool) { return _us(k, tm, 'attack', 0, tool); };
    else if (FX.windup && THRUST[u.kind] && u.atkT > 0.06) { swap = true; unitSprite = function (k, tm, a, f, tool) { return _us(k, tm, a === 'attack' ? 'attack' : a, a === 'attack' ? 1 : f, tool); }; }   // spear stays thrust out through the hit
    try { _paint(u); } finally { if (swap) unitSprite = _us; u.x = ox; u.y = oy; u.atkT = oa; u.anim = oan; }
  };


  // 2b. streaks behind arrows and musket balls in flight
  const _arrow = drawArrow;
  drawArrow = function (a) {
    if (FX.on && FX.trail && a.dur > 0) {
      const p = a.t / a.dur;
      if (a.k === 'bullet') { const d = Math.hypot(a.x1 - a.x0, a.y1 - a.y0) || 1, ux = (a.x1 - a.x0) / d, uy = (a.y1 - a.y0) / d; bulletTrail(ctx, (a.x0 + (a.x1 - a.x0) * p) * TILE, (a.y0 + (a.y1 - a.y0) * p) * TILE - 8, ux, uy, 22); }
      else if (a.k !== 'ball' && a.k !== 'shot') arrowTrail(ctx, (q) => [(a.x0 + (a.x1 - a.x0) * q) * TILE, (a.y0 + (a.y1 - a.y0) * q - Math.sin(q * Math.PI) * 0.9) * TILE - 8], p, 12);
    }
    return _arrow(a);
  };
  // 3. slashes and sparks drawn on top of the world
  const _render = render; let lastNow = 0;
  render = function () {
    const dt = lastNow ? Math.max(0, Math.min(0.05, nowS - lastNow)) : 0; lastNow = nowS;
    if (!FX.on) { pending.length = 0; parts.length = 0; slashes.length = 0; V.clear(); return _render.apply(this, arguments); }
    for (let i = pending.length - 1; i >= 0; i--) if (nowS >= pending[i].at) { land(pending[i]); pending.splice(i, 1); }
    for (const [id, s] of V) { s.stop = Math.max(0, s.stop - dt); s.kb = Math.max(0, s.kb - dt); if (!s.stop && !s.kb) V.delete(id); }
    const r = _render.apply(this, arguments);
    if (!parts.length && !slashes.length) return r;
    const sc = view.zoom * view.dpr; ctx.save(); ctx.setTransform(sc, 0, 0, sc, -cam.x * sc, -cam.y * sc);
    for (const p of parts) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; if (inView(p.x, p.y, 10)) { ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); } }
    parts = parts.filter(p => p.t > 0);
    for (const sl of slashes) { sl.age += dt; if (inView(sl.x, sl.y, 24)) streak(ctx, sl.x, sl.y, sl.f, sl.k, sl.age, sl.ec, sl.cc); }
    slashes = slashes.filter(s => s.age < 0.22);
    ctx.restore(); return r;
  };
  // a new game or a loaded save starts clean
  window.HITFX = { FX, reset() { pending = []; parts = []; slashes = []; V.clear(); } };
})();
