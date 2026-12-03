# Rebuild site/styles.css from its parts: theme + Maya Deposit header + content + responsive.
# The parts are written with the first (green) token names; this maps them to the red & purple theme.
import re
rd = lambda f: open(f, encoding='utf-8').read()
c = rd('css_main.css') + rd('css_content.css') + rd('css_resp.css')
# no art beside the statement
c = re.sub(r'\.lead__art \{[^}]*\}\n?', '', c)
c = re.sub(r'\n  \n', '\n', c)
# token names: --lime -> --hi (red accent), --mint -> --lilac (purple labels), --green -> --violet
c = c.replace('--lime-ink', '--hi-ink').replace('--lime', '--hi').replace('--mint', '--lilac').replace('--green', '--violet')
for a, b in [('pill--green', 'pill--violet'), ('pill--lime', 'pill--hi')]:
    c = c.replace(a, b)
rep = {
    # surfaces: near-black wine purple
    '--bg: #08110c;': '--bg: #0f0710;', '--bg-2: #0b1711;': '--bg-2: #150a17;', '--surface: #0f1d15;': '--surface: #1b0e1f;',
    '--surface-2: #15281d;': '--surface-2: #2a1631;',
    'rgba(214, 255, 228, .09)': 'rgba(255, 222, 240, .09)', 'rgba(214, 255, 228, .17)': 'rgba(255, 222, 240, .17)',
    '--ink: #eef5ee;': '--ink: #fbf1f6;', '--mute: #9aae9f;': '--mute: #c0a5bf;', '--dim: #637a6b;': '--dim: #84678a;', '--grey: #3d5145;': '--grey: #4d3152;',
    # accents: red for action and highlights, purple for solids and labels
    '--hi: #c8f24a;': '--hi: #ff4d6a;', '--hi-ink: #0c1a0f;': '--hi-ink: #1d0610;', '--lilac: #5fe7a2;': '--lilac: #c39bff;',
    '--violet: #12804c;': '--violet: #7b35e0;', '--cream: #eef1e4;': '--cream: #f7eef4;',
    '--top-h: 60px;': '--top-h: 64px;',
    'rgba(200, 242, 74, .7)': 'rgba(255, 77, 106, .55)', 'rgba(200,242,74,.7)': 'rgba(255,77,106,.7)', 'rgba(200,242,74,.6)': 'rgba(255,77,106,.5)',
    'rgba(95,231,162,.6)': 'rgba(195,155,255,.6)', 'rgba(95,231,162,0)': 'rgba(195,155,255,0)',
    'rgba(18,128,76,.55)': 'rgba(123,53,224,.5)', 'rgba(18,128,76,.12)': 'rgba(196,30,80,.12)',
    '#1a4a30 0%, #0f2419 55%': '#5c1438 0%, #2b0f3f 55%', '#050a07': '#0a050b', 'rgba(8,17,12,.72)': 'rgba(15,7,16,.72)',
    # red and purple glows behind the whole page
    '  background: var(--bg); color: var(--ink);':
    '  background: radial-gradient(70vmax 70vmax at 100% -10%, rgba(123,53,224,.20), transparent 60%),\n'
    '              radial-gradient(60vmax 60vmax at -20% 40%, rgba(226,30,72,.13), transparent 60%),\n'
    '              radial-gradient(60vmax 60vmax at 110% 85%, rgba(123,53,224,.15), transparent 60%), var(--bg);\n'
    '  background-attachment: fixed; color: var(--ink);',
    'Dark forest green with lime and mint pills.': 'Wine-black with red and purple: red for action, purple for depth.',
}
for a, b in rep.items():
    assert a in c, a
    c = c.replace(a, b)
# the header keeps its own colours, so it goes in after the token renames
i = c.index('/* ==========================================================\n   TOP BANNER')
c = c[:i] + rd('css_header.css').lstrip('\n') + '\n' + c[i:]
assert c.count('{') == c.count('}')
open('../site/styles.css', 'w', encoding='utf-8').write(c)
print('ok', c.count('\n'))
