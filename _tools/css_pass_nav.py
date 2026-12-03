import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def R(a, b):
    global s
    assert s.count(a) == 1, a[:80]
    s = s.replace(a, b)

R('''  --top-h: 108px; /* top bar row + section rail */''', '''  --top-h: 60px; /* top bar */''')

# top bar: menu button + logo on the left
R('''.topbar__actions { display: flex; align-items: center; gap: 8px; }
.topbar__actions .icon-btn { width: 38px; height: 38px; }''', '''.topbar__left, .topbar__actions { display: flex; align-items: center; gap: 10px; }
.topbar__actions { gap: 8px; }
.topbar .icon-btn { width: 40px; height: 40px; text-decoration: none; }''')

# drop the section rail entirely
R('''.rail {
  display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; align-items: center;
  padding: 0 var(--gutter) 10px; height: 48px;
  transition: height .3s var(--ease-out), opacity .2s, padding .3s;
}
.rail::-webkit-scrollbar { display: none; }
.rail a {
  flex: 0 0 auto; display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px;
  border-radius: 999px; text-decoration: none; font-size: 13px; font-weight: 500; color: var(--mute);
  background: rgba(255,255,255,.06); white-space: nowrap;
}
.rail a svg { width: 16px; height: 16px; }
.rail a[aria-current="page"] { color: var(--gold-ink); background: var(--gold); font-weight: 700; }
.topbar.is-tucked .rail { height: 0; opacity: 0; padding-bottom: 0; pointer-events: none; }
''', '')

# bottom bar: the original six buttons
R('''  display: grid; grid-template-columns: repeat(5, 1fr); align-items: stretch;''', '''  display: grid; grid-template-columns: repeat(6, 1fr); align-items: stretch;''')
R('''.tabbar > a, .tabbar > button {
  display: grid; justify-items: center; align-content: center; gap: 4px; text-decoration: none; color: var(--dim);
  background: none; border: 0; cursor: pointer; font: 500 10.5px/1 var(--f-sans); -webkit-tap-highlight-color: transparent; position: relative; isolation: isolate;
}
.tabbar svg { width: 23px; height: 23px; }
.tabbar [aria-current="page"] { color: var(--gold); font-weight: 700; }
.tabbar [aria-current="page"]::before { content: ""; position: absolute; top: 8px; width: 46px; height: 32px; border-radius: 999px; background: rgba(255,197,49,.14); z-index: -1; }
.tabbar__fab { color: #fff !important; font-weight: 600 !important; }
.fab {
  width: 54px; height: 54px; margin-top: -24px; border-radius: 50%; display: grid; place-items: center; color: var(--gold-ink);
  background: var(--gold-grad); box-shadow: 0 0 0 5px var(--bg), 0 12px 24px -8px rgba(255,197,49,.8);
}
.fab svg { width: 26px !important; height: 26px !important; }''', '''.tabbar > a {
  display: grid; justify-items: center; align-content: center; gap: 5px; padding: 0 2px; text-decoration: none; color: var(--mute);
  font: 500 10px/1.1 var(--f-sans); text-align: center; -webkit-tap-highlight-color: transparent;
  transition: color .2s;
}
.tabbar > a:active .tabbar__ico { transform: scale(.88); }
.tabbar > a:hover { color: #fff; }
.tabbar__ico { position: relative; width: 44px; height: 30px; display: grid; place-items: center; border-radius: 999px; transition: background .2s, transform .2s var(--ease-pop); }
.tabbar > a:hover .tabbar__ico { background: rgba(255,197,49,.14); color: var(--gold); }
.tabbar svg { width: 23px; height: 23px; }
.tabbar__dot { position: absolute; top: 2px; right: 8px; width: 8px; height: 8px; border-radius: 50%; background: var(--red); box-shadow: 0 0 0 2px var(--bg); animation: livePing 1.8s infinite; }
@keyframes livePing { 0% { box-shadow: 0 0 0 2px var(--bg), 0 0 0 2px rgba(227,38,77,.6); } 70%, 100% { box-shadow: 0 0 0 2px var(--bg), 0 0 0 8px rgba(227,38,77,0); } }
.tabbar__count { position: absolute; top: -3px; right: 2px; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 999px; display: grid; place-items: center; background: var(--gold); color: var(--gold-ink); font: 700 10px/1 var(--f-sans); font-style: normal; box-shadow: 0 0 0 2px var(--bg); }''')

# menu sheet: home row + 2/4 column groups
R('''.tiles a[aria-current="page"] svg { color: var(--gold-ink); }''', '''.tiles a[aria-current="page"] svg { color: var(--gold-ink); }
.tiles--2 { grid-template-columns: repeat(2, 1fr); }
.tiles--4 { grid-template-columns: repeat(4, 1fr); }
.tiles--4 a { min-height: 74px; font-size: 11.5px; }
.tiles--4 a svg { width: 22px; height: 22px; }
.sheet__home { display: flex; align-items: center; gap: 12px; height: 52px; margin-top: 12px; padding: 0 18px; border-radius: 16px; background: var(--surface-2); text-decoration: none; font-weight: 600; }
.sheet__home svg { width: 22px; height: 22px; color: var(--gold); }''')

R('''@media (max-width: 359px) { .hide-xs { display: none; } }''', '''@media (max-width: 379px) { .brand__word { display: none; } }''')
R('''  .tabbar, .rail { display: none; }''', '''  .tabbar { display: none; }''')

open(p, 'w', encoding='utf-8').write(s)
print('ok', 'rail' in s)
