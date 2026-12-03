import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()


def R(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


def RX(pat, b):
    global s
    s, n = re.subn(pat, lambda m: b, s, flags=re.S)
    assert n == 1, (n, pat[:60])


# no bottom bar any more
R('  --tab-h: 68px;', '  --tab-h: 0px; /* no bottom bar */')
R('  overflow-x: clip; padding-bottom: calc(var(--tab-h) + var(--safe-b));', '  overflow-x: clip;')

# ---- top bar, after the original: logo left, chat + outlined Login / Sign Up right, solid gold rule ----
RX(r'\.topbar \{\n.*?\.pillnav a\[aria-current="page"\] \{[^\n]*\}\n', '''.topbar {
  position: sticky; top: 0; z-index: 40;
  background: rgba(14, 5, 12, .94);
  backdrop-filter: saturate(160%) blur(16px); -webkit-backdrop-filter: saturate(160%) blur(16px);
  border-bottom: 3px solid #d9a92c;
}
.topbar__row { height: calc(var(--top-h) - 3px); display: flex; align-items: center; gap: 12px; padding: 0 16px; }
.topbar__logo { display: block; flex: none; margin-right: auto; }
.topbar__logo img { width: 52px; height: auto; }
.topbar__actions { display: flex; align-items: center; gap: 10px; }
.topbar__chat {
  width: 40px; height: 40px; display: grid; place-items: center; border-radius: 8px;
  background: rgba(255,255,255,.1); color: #fff; transition: background .2s;
}
.topbar__chat:hover { background: rgba(255,255,255,.18); }
.topbar__chat svg { width: 20px; height: 20px; }
.topbar__login {
  height: 40px; display: inline-flex; align-items: center; padding: 0 16px; border-radius: 8px; border: 2px solid #fff;
  color: #fff; text-decoration: none; white-space: nowrap; font: 700 13.5px/1 var(--f-sans); font-stretch: 105%; letter-spacing: .02em;
  transition: background .2s, color .2s, border-color .2s;
}
.topbar__login:hover { background: #fff; color: var(--bg); }
.topbar__menu { width: 40px; height: 40px; display: grid; place-items: center; border: 0; border-radius: 8px; background: none; color: #fff; cursor: pointer; }
.topbar__menu svg { width: 22px; height: 22px; }

/* desktop main nav, same items as the original */
.mainnav { display: none; align-items: center; gap: 2px; }
.mainnav > a, .mainnav__drop > button {
  position: relative; height: 40px; display: inline-flex; align-items: center; gap: 4px; padding: 0 11px; border: 0; background: none; cursor: pointer;
  color: #fff; text-decoration: none; text-transform: uppercase; font: 600 13px/1 var(--f-sans); letter-spacing: .03em; white-space: nowrap;
  transition: color .2s;
}
.mainnav > a::after, .mainnav__drop > button::after { /* gold underline that grows in */
  content: ""; position: absolute; left: 11px; right: 11px; bottom: 4px; height: 2px; border-radius: 2px; background: var(--gold);
  transform: scaleX(0); transition: transform .3s var(--ease-out);
}
.mainnav > a:hover, .mainnav__drop:hover > button, .mainnav__drop > button[aria-current] { color: var(--gold); }
.mainnav > a:hover::after, .mainnav__drop:hover > button::after, .mainnav__drop > button[aria-current]::after { transform: scaleX(1); }
.mainnav svg { width: 14px; height: 14px; transition: transform .25s; }
.mainnav__drop:hover svg, .mainnav__drop:focus-within svg { transform: rotate(180deg); }
.mainnav__new { position: absolute; top: -3px; right: 2px; padding: 2px 5px; border-radius: 4px; background: var(--red); color: #fff; font: 700 8px/1 var(--f-sans); font-style: normal; letter-spacing: .04em; }
.mainnav__drop { position: relative; }
.mainnav__menu {
  position: absolute; top: 100%; left: 0; min-width: 220px; padding: 8px; border-radius: 14px; text-align: left;
  background: var(--surface); box-shadow: 0 0 0 1px rgba(255,197,49,.25), 0 24px 50px -20px rgba(0,0,0,.95);
  opacity: 0; visibility: hidden; transform: translateY(8px); transition: opacity .25s, transform .3s var(--ease-out), visibility 0s .3s;
}
.mainnav__drop:hover .mainnav__menu, .mainnav__drop:focus-within .mainnav__menu { opacity: 1; visibility: visible; transform: none; transition: opacity .25s, transform .3s var(--ease-out); }
.mainnav__menu--wide { width: 520px; display: grid; grid-template-columns: 1fr 1fr; left: auto; right: -120px; }
.mainnav__menu a { display: block; padding: 9px 12px; border-radius: 8px; color: var(--mute); text-decoration: none; font-size: 13px; transition: background .2s, color .2s; }
.mainnav__menu a:hover { background: rgba(255,197,49,.1); color: #fff; }
.mainnav__menu a[aria-current="page"] { color: var(--gold); font-weight: 600; }
''')

# footer logo
R('.footer .brand { justify-content: center; }\n.brand--lg .brand__mark { width: 44px; height: 34px; }\n.brand--lg .brand__word { font-size: 22px; }',
  '.footer__logo { display: inline-block; }\n.footer__logo img { width: 170px; height: auto; margin: 0 auto; }')

# ---- bottom bar CSS removed ----
RX(r'\.tabbar \{\n.*?\.tabbar > a:hover \.i3d \{[^\n]*\}\n', '')
RX(r'\.tabbar__dot \{.*?\.tabbar__count \{[^\n]*\}\n', '')
R('.topbar .icon-btn .i3d { width: 24px; height: 24px; }\n', '')
R('  .brand__word { display: none; }\n', '')
R('  .tabbar > a { font-size: 9px; }\n  .tabbar__ico { width: 38px; }\n', '')
R('  .tabbar { display: none; }\n', '')
R('  .pillnav { display: flex; }', '  .mainnav { display: flex; }\n  .topbar__menu { display: none; }\n  .topbar__logo { margin-right: 18px; }\n  .topbar__actions { margin-left: auto; }')
R('  .topbar__row { padding: 0 24px; }', '  .topbar__row { padding: 0 24px; }\n  .topbar__logo img { width: 60px; }')
open(p, 'w', encoding='utf-8').write(s)
print('ok')
