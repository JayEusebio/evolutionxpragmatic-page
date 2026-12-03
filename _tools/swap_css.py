# One-off: swap the dealt cards / tier rows / footer strip rules for the path and climb rules.
import re
rd = lambda f: open(f, encoding='utf-8').read()

p = 'css_content.css'
c = rd(p)
a = c.index('/* ==========================================================\n   HOW IT WORKS: dealt cards')
b = c.index('/* ==========================================================\n   REBATE CHART')
c = c[:a] + rd('new_how.css') + '\n' + c[b:]
a = c.index('.tiers { margin-top: 18px; }')
end = '.tier--top .tier__name { color: var(--lime); }\n'
b = c.index(end) + len(end)
c = c[:a] + rd('new_levels.css') + c[b:]
c, n = re.subn(r'\.bigword[^\n]*\n(  clip-path[^\n]*\n)?', '', c)
assert n == 5, n
open(p, 'w', encoding='utf-8').write(c)

p = 'css_resp.css'
c = rd(p)
c = re.sub(r'  \.(dcard|deal|tier|tiers)\b[^\n]*\n', '', c)
c = re.sub(r'  \.js \.dcard[^\n]*\n', '', c)
a = '  .calc { position: sticky; top: 100px; padding: 34px 30px; }\n'
assert a in c
c = c.replace(a, a + '  .levels { margin-top: 0; }\n  .climb__cols { height: 380px; gap: 14px; }\n  .col__ico { width: 44px; height: 44px; border-radius: 12px; }\n  .col__name { font-size: 12px; }\n  .col__pct { font-size: 22px; }\n')
a = '  .row { grid-template-columns: 70px 1fr 1fr;'
assert a in c
c = c.replace(a, '  .path { max-width: 900px; margin: 0 auto; gap: 40px; }\n  .step { grid-template-columns: 1fr 1fr; gap: 60px; }\n  .step__stop { width: 100%; max-width: 340px; justify-self: center; }\n' + a)
a = '  .js [data-rise] .w > span, .js .statement .pill { transform: none; opacity: 1; }'
assert a in c
c = c.replace(a, '  .js [data-rise] .w > span, .js .statement .pill, .js .step__art, .js .step__txt, .js .col__bar { transform: none; opacity: 1; }')
open(p, 'w', encoding='utf-8').write(c)
print('ok')
