/* Campaign cutscene and hero dialogue. Config per page (set by tools/inject_dialogue.py):
   window.DLG_CFG = { id: 'mel1', base: '../../campaign-dialogue/' }.
   Plays once when a fresh mission starts: picture + subtitle, then the paused dialogue panel. Tap or Skip. */
(function () {
  const CFG = window.DLG_CFG; if (!CFG) return;
  const DATA = (window.CAMPAIGN_DIALOGUE && window.CAMPAIGN_DIALOGUE.missions[CFG.id]) || null;
  if (!DATA) return;
  const PORT = window.CAMPAIGN_DIALOGUE.portraits || {};
  const KEY = 'seak-dlg-' + CFG.id;
  let seen = false; try { seen = localStorage.getItem(KEY) === '1'; } catch (e) { /* private mode */ }
  const fc = (window.MISSIONS && MISSIONS[CFG.id] && MISSIONS[CFG.id].fc) || '#f2c94c';
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const nameOf = (k) => k === 'Narrator' ? '' : (PORT[k] ? PORT[k].name : k);
  const porOf = (k) => k === 'Narrator' || !k ? '' : CFG.base + 'img/p-' + k + '.png';
  let cur = null;

  function markSeen() { seen = true; try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ } }
  function setPaused(v) { try { paused = v; } catch (e) { /* not a game page */ } }
  function clear() { if (cur) { cur.remove(); cur = null; } }

  function cutscene(done, skipAll) {
    const box = document.createElement('div'); box.id = 'dlg-cut';
    const sub = DATA.subtitle;
    box.innerHTML = '<img class="dc-pic" alt="" src="' + CFG.base + DATA.scene.replace(/^img\//, 'img/') + '">' +
      (sub ? '<div class="dc-sub"><b>' + esc(sub.who === 'Narrator' ? 'Narrator' : nameOf(sub.who)) + '</b>' + esc(sub.line) + '</div>' : '') +
      '<div class="dc-row"><button class="dc-go" type="button">Tap to continue</button><button class="alt" type="button" data-skip>Skip</button></div>';
    document.body.appendChild(box); cur = box;
    box.querySelector('[data-skip]').addEventListener('click', (e) => { e.stopPropagation(); skipAll(); });
    box.querySelector('.dc-go').addEventListener('click', done);
  }

  function panel(done) {
    const lines = DATA.lines || [];
    if (!lines.length) { done(); return; }
    const style = DATA.style === 3 ? 3 : 1;
    const p = document.createElement('div'); p.id = 'dlg-panel'; p.style.setProperty('--fc', fc);
    p.innerHTML = '<div class="dp-por"></div><div class="dp-txt"><div class="dp-who"></div><div class="dp-line"></div><div class="dp-tap"></div></div>' +
      '<div class="dp-btns"><button type="button" class="dp-next">Next</button><button type="button" class="alt" data-skip>Skip</button></div>';
    document.body.appendChild(p); cur = p;
    // style 3: the two speakers, in the order they first speak
    const order = [];
    for (const l of lines) if (l.who !== 'Narrator' && !order.includes(l.who)) order.push(l.who);
    const por = p.querySelector('.dp-por');
    let i = 0;
    const show = () => {
      const l = lines[i]; if (!l) { done(); return; }
      const who = l.who === 'Narrator' ? '' : l.who;
      if (style === 3 && order.length > 1) {
        por.innerHTML = order.slice(0, 2).map((k) => '<div class="' + (k === who ? '' : 'dim') + '"><img alt="" src="' + porOf(k) + '"></div>').join('');
      } else {
        por.innerHTML = who ? '<div><img alt="" src="' + porOf(who) + '"></div>' : '';
      }
      p.querySelector('.dp-who').textContent = who ? nameOf(who) : 'Narrator';
      p.querySelector('.dp-line').textContent = l.line;
      p.querySelector('.dp-tap').textContent = (i + 1) + ' / ' + lines.length;
      p.querySelector('.dp-next').textContent = i === lines.length - 1 ? 'Begin' : 'Next';
    };
    p.querySelector('.dp-next').addEventListener('click', () => { i++; if (i >= lines.length) done(); else show(); });
    p.querySelector('[data-skip]').addEventListener('click', done);
    show();
  }

  function play() {
    seen = true; setPaused(true);
    const end = () => { clear(); setPaused(false); markSeen(); };
    cutscene(() => { clear(); panel(end); }, end);
  }

  // wait for a fresh mission to start (a loaded save or a mission already in progress is left alone)
  const timer = setInterval(() => {
    if (seen || typeof started === 'undefined' || typeof G === 'undefined' || !G || !G.M) return;
    if (!started) return;
    if (typeof storyOpen !== 'undefined' && storyOpen) return;   // the mission's own briefing card goes first
    if (G.t > 2) { markSeen(); clearInterval(timer); return; }
    clearInterval(timer); play();
  }, 200);
})();
