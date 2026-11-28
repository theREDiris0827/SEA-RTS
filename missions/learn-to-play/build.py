#!/usr/bin/env python3
"""Builds the Learn to play page (five short guided lessons) from the main game.

Reads the main game (the repo's index.html), swaps the title and cards, and adds the lesson code at
the very end of the page so it wraps the game's functions. The main game file is only read.
Same kit as the Khmer mission (khmer-m2/src/build.py).

    python3 build.py <main index.html> <out.html>
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, OUT = sys.argv[1], sys.argv[2]
html = open(SRC, encoding='utf-8').read()


def rep(old, new, count=1):
    global html
    n = html.count(old)
    if n != count:
        raise SystemExit('patch expected %d match(es), found %d: %r' % (count, n, old[:90]))
    html = html.replace(old, new)


def read(*p):
    return open(os.path.join(*p), encoding='utf-8').read()


TITLE = 'Learn to play'
rep('<title>SEA RTS Pixel Game</title>', '<title>%s</title>' % TITLE)
html = re.sub(r'<link rel="manifest"[^>]*>\n<link rel="icon"[^>]*>\n<link rel="apple-touch-icon"[^>]*>\n', '', html, count=1)
rep('<meta name="apple-mobile-web-app-title" content="SEA Kingdoms">', '<meta name="apple-mobile-web-app-title" content="%s">' % TITLE)
html = re.sub(r"<script>\n/\* app updates:.*?</script>\n", '', html, count=1, flags=re.S)
rep('</style>\n\n</head>', read(HERE, 'learn.css') + '</style>\n\n</head>')

# ---------- cards: the lesson list and the lesson-done card; the pause card loses saving and new map ----------
rep('  <div id="ov" hidden>\n    <div class="card" id="ov-pause" hidden>', '  <div id="ov" hidden>\n    ' + read(HERE, 'cards.html') + '<div class="card" id="ov-pause" hidden>')
rep('''      <div class="row">
        <button class="btn alt" data-do="restart">Restart</button>
        <button class="btn alt" data-do="newmap">New map</button>
      </div>
      <button class="btn alt" data-do="help">How to play</button>
      <button class="btn alt" data-do="quit">Save and exit to menu</button>
      <button class="btn alt" data-do="discard">Exit without saving</button>''', '''      <button class="btn alt" data-do="restart">Restart this lesson</button>
      <button class="btn alt" data-do="list">Lesson list</button>
      <button class="btn alt" data-do="help">How to play</button>
      <button class="btn alt" data-do="exit">Exit to main menu</button>''')
rep('function saveGame() {', 'function saveGame() { }\nfunction baseSaveGame() {')
rep("for (const n of ['pause', 'end', 'help'])", "for (const n of ['start', 'done', 'pause', 'end', 'help'])")
rep("  else if (a === 'back') { if (helpBack === 'menu') showOv(null); else showOv(helpBack); }",
    "  else if (a === 'back') { if (helpBack === 'menu') showOv(started ? null : 'start'); else showOv(helpBack); }")

# ---------- drawing hook: the lesson pointer over the map ----------
rep("  paintPlacement(); paintMarkers();\n", "  paintLesson(); paintPlacement(); paintMarkers();\n")

# ---------- boot: the lessons boot at the end of the page instead ----------
a = html.index('(function boot() {')
b = html.index('})();', a) + len('})();')
html = html[:a] + '/* the lessons boot at the end of the page (learn.js learnBoot) */' + html[b:]

LESSON = '<script>\n/* ===== Learn to play (learn-to-play/src) ===== */\n' + read(HERE, 'learn.js') + '\nlearnBoot();\n</script>\n'
rep('</body>\n</html>', LESSON + '</body>\n</html>')
open(OUT, 'w', encoding='utf-8').write(html)
print('wrote', os.path.abspath(OUT), len(html), 'bytes')
