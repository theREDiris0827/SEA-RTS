#!/usr/bin/env python3
"""Adds the campaign cutscene and hero dialogue to the built mission pages (idempotent).

Run from the repo root after a rebuild:  python3 tools/inject_dialogue.py
Each page gets the stylesheet, the data and the script at the end of its body, with its mission id.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = {  # repo page -> mission id (menu MISSIONS)
    'campaign/melaka-1': 'mel1', 'melaka-ages': 'mel2', 'campaign/melaka-3': 'mel3',
    'majapahit-ages': 'maj1', 'majapahit': 'maj2', 'campaign/ayutthaya-1': 'ayu1', 'ayutthaya': 'ayu2',
}
MARK = '<!-- campaign-dialogue -->'

for page, mid in PAGES.items():
    path = os.path.join(ROOT, page, 'index.html')
    html = open(path, encoding='utf-8').read()
    html = re.sub(r'\n?' + re.escape(MARK) + r'.*?' + re.escape('<!-- /campaign-dialogue -->'), '', html, flags=re.S)
    depth = page.count('/') + 1
    base = '../' * depth + 'campaign-dialogue/'
    block = (MARK + '\n<link rel="stylesheet" href="' + base + 'dialogue.css">\n'
             '<script src="' + base + 'dialogue-data.js"></script>\n'
             '<script>window.DLG_CFG = { id: ' + repr(mid).replace("'", '"') + ', base: ' + repr(base).replace("'", '"') + ' };</script>\n'
             '<script src="' + base + 'dialogue.js"></script>\n' + '<!-- /campaign-dialogue -->\n')
    assert html.count('</body>') == 1, page
    html = html.replace('</body>', block + '</body>')
    open(path, 'w', encoding='utf-8').write(html)
    print('ok', page, mid)
