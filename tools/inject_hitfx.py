#!/usr/bin/env python3
"""Adds the attack impact effects (hitfx/hitfx.js) as the LAST script of every game page (idempotent).

Run from the repo root as the final rebuild step, after inject_dialogue.py:  python3 tools/inject_hitfx.py
It must load last because several mission art files replace drawArrow / paintUnit / unitSprite.
Turn effects off in a page with HITFX.FX.on = 0.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = ['.', 'campaign/melaka-1', 'melaka-ages', 'majapahit-ages', 'majapahit', 'ayutthaya', 'daiviet', 'khmer',
         'campaign/melaka-3', 'campaign/ayutthaya-1', 'campaign/melaka-5', 'campaign/khmer-2', 'naungyo', 'learn']
A, B = '<!-- hitfx -->', '<!-- /hitfx -->'
code = open(os.path.join(ROOT, 'hitfx', 'hitfx.js'), encoding='utf-8').read()
block = A + '\n<script>\n' + code + '\n</script>\n' + B + '\n'
for page in PAGES:
    path = os.path.join(ROOT, page, 'index.html')
    html = open(path, encoding='utf-8').read()
    html = re.sub(r'\n?' + re.escape(A) + r'.*?' + re.escape(B) + r'\n?', '\n', html, flags=re.S)
    i = html.rfind('</body>'); assert i > 0, page
    html = html[:i] + block + html[i:]
    open(path, 'w', encoding='utf-8').write(html)
    print('ok', page)
