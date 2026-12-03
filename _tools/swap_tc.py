# One-off: replace the additional-terms rows with the expandable terms card.
import re
rd = lambda f: open(f, encoding='utf-8').read()

p = '../site/index.html'
h = rd(p)
a = h.index('    <h3 class="rows__title">')
b = h.index('</ol>', a) + len('</ol>\n')
h = h[:a] + rd('new_tc.html') + h[b:]
open(p, 'w', encoding='utf-8').write(h)

p = 'css_content.css'
c = rd(p)
a = c.index('.rows__title {')
b = c.index('.row a { color: var(--lime); }\n') + len('.row a { color: var(--lime); }\n')
c = c[:a] + rd('new_tc.css') + c[b:]
open(p, 'w', encoding='utf-8').write(c)

p = 'css_resp.css'
c = rd(p)
c = re.sub(r'  \.row[ >][^\n]*\n', '', c)
a = '@media (min-width: 768px) {\n'
assert a in c
c = c.replace(a, a + '  .tc__head { grid-template-columns: 150px 1fr auto; align-items: center; gap: 28px; padding: 30px 34px; }\n'
              '  .tc__art { position: relative; right: auto; top: auto; width: 150px; }\n'
              '  .tc__txt { padding-right: 0; }\n'
              '  .tc__btn { width: auto; min-width: 240px; }\n'
              '  .tc__inner { padding: 0 34px; }\n'
              '  .rules { grid-template-columns: repeat(2, 1fr); gap: 14px; }\n'
              '  .rule { padding: 24px; }\n'
              '  .tc__foot { margin: 14px 0 34px; }\n', 1)
a = '@media (min-width: 1000px) {\n'
assert a in c
c = c.replace(a, a + '  .rules { grid-template-columns: repeat(3, 1fr); }\n', 1)
a = '  .js .rv, .js .marquee { opacity: 1; transform: none; }\n'
assert a in c
c = c.replace(a, a + '  .js .tc__body { transition: none; }\n')
open(p, 'w', encoding='utf-8').write(c)
print('ok')
