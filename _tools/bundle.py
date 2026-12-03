# Build one self-contained HTML file (CSS, JS, images and fonts inlined) that opens offline by double-click.
import base64, mimetypes, os, re, sys, urllib.request

SITE = sys.argv[1]
OUT = sys.argv[2]
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'
TYPES = {'.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'}


def data_uri(raw, ext):
    return f'data:{TYPES[ext]};base64,' + base64.b64encode(raw).decode()


def asset(rel):
    with open(os.path.join(SITE, rel), 'rb') as f:
        return data_uri(f.read(), os.path.splitext(rel)[1])


def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60).read()


html = open(os.path.join(SITE, 'index.html'), encoding='utf-8').read()
css = open(os.path.join(SITE, 'styles.css'), encoding='utf-8').read()
js = open(os.path.join(SITE, 'app.js'), encoding='utf-8').read()

# fonts: pull the Google Fonts CSS, keep the latin + latin-ext faces, embed the woff2 files
font_href = re.search(r'<link href="(https://fonts\.googleapis\.com/css2[^"]+)" rel="stylesheet">', html)
font_css = fetch(font_href.group(1).replace('&amp;', '&')).decode()
faces = []
for block in re.findall(r'/\* ([\w-]+) \*/\s*(@font-face \{.*?\})', font_css, re.S):
    subset, face = block
    if subset not in ('latin', 'latin-ext'):
        continue
    url = re.search(r'url\((https://[^)]+\.woff2)\)', face).group(1)
    faces.append(face.replace(url, data_uri(fetch(url), '.woff2')))
html = re.sub(r'<link rel="preconnect"[^>]*>\n', '', html)
html = html.replace(font_href.group(0), '<style>\n' + '\n'.join(faces) + '\n</style>')

# images the script picks at runtime go into a lookup table
dyn = {}
for rel in sorted(os.listdir(os.path.join(SITE, 'assets', 'games'))):
    dyn['assets/games/' + rel] = asset('assets/games/' + rel)
for t in ('economy', 'premium', 'business', 'first', 'jet'):
    dyn[f'assets/tier-{t}.webp'] = asset(f'assets/tier-{t}.webp')
js = js.replace('src="assets/games/${file}"', "src=\"${ASSETS['assets/games/' + file]}\"")
js = js.replace('src="assets/tier-${t.key}.webp"', "src=\"${ASSETS['assets/tier-' + t.key + '.webp']}\"")
assert 'assets/' not in js.replace("ASSETS['assets/", ''), 'unhandled asset path in app.js'
table = 'const ASSETS = {' + ','.join(f'"{k}":"{v}"' for k, v in dyn.items()) + '};\n'

# every static asset path in the page and stylesheet
static = lambda s: re.sub(r'assets/[\w./-]+\.(?:webp|png|svg)', lambda m: asset(m.group(0)), s)
html = static(html)
css = static(css)

html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<script src="app.js" defer></script>', '<script>\n' + table + js + '\n</script>')
assert 'href="styles.css"' not in html and 'src="app.js"' not in html
open(OUT, 'w', encoding='utf-8').write(html)
print(OUT, round(os.path.getsize(OUT) / 1e6, 2), 'MB')
