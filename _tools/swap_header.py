# One-off: replace the old top bar + menu sheet with the Maya Deposit header (markup, CSS, JS).
import re
rd = lambda f: open(f, encoding='utf-8').read()

# ---- markup
p = '../site/index.html'
h = rd(p)
a = h.index('<!-- ============ TOP BAR ============ -->')
b = h.index('</header>', a) + len('</header>')
hdr = rd('maya_header.html').replace('assets/web/logo.webp', 'assets/logo.webp').rstrip('\n')
h = h[:a] + hdr + h[b:]
a = h.index('<!-- ============ MENU SHEET')
b = h.index('<script src="app.js"')
h = h[:a] + h[b:]
h = h.replace('<meta name="theme-color" content="#0c0814">', '<meta name="theme-color" content="#192b4a">')
h = h.replace('family=Anton&family=Oswald:wght@400;500;600&', 'family=Anton&family=Oswald:wght@400;500&')
open(p, 'w', encoding='utf-8').write(h)

# ---- script
p = '../site/app.js'
s = rd(p)
a = s.index('  /* ---------------- menu sheet ---------------- */')
b = s.rindex('})();')
s = s[:a] + rd('maya_header.js').rstrip('\n') + '\n' + s[b:]
open(p, 'w', encoding='utf-8').write(s)

# ---- responsive css: drop rules for the old bar and sheet
p = 'css_resp.css'
c = rd(p)
c = re.sub(r'/\* the menu sheet keeps its layout.*?\n\n', '', c, flags=re.S)
c = re.sub(r'  /\* small phones \(320–374\): keep the original bar on one row \*/\n', '', c)
c = re.sub(r'  \.topbar[^\n]*\n', '', c)
c = re.sub(r'  /\* the menu becomes a left-hand drawer on desktop \*/\n', '', c)
c = re.sub(r'  \.(sheet|mainnav)[^\n]*\n', '', c)
c = re.sub(r'@media \(min-width: 1200px\) \{\n  /\* the original.s full nav row needs about 1200px \*/\n\}\n\n', '', c)
open(p, 'w', encoding='utf-8').write(c)
print('ok')
