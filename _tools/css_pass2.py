import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def R(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b)

R('''  --f-sans: "Poppins", system-ui, -apple-system, "Segoe UI", sans-serif;
  --f-serif: "Instrument Serif", Georgia, serif;''', '''  --f-sans: "Archivo", system-ui, -apple-system, "Segoe UI", sans-serif;
  --wide: 118%;''')
R('''   Clean modern-editorial: deep green, fresh mint, cream cards''', '''   Deep green, fresh mint, cream cards. One family (Archivo):
   wide + heavy for display, normal width for reading.''')
R('''.eyebrow {
  display: inline-flex; align-items: center; gap: 8px; margin: 0 0 10px;
  font: 600 12px/1 var(--f-sans); letter-spacing: .12em; text-transform: uppercase; color: var(--brand);
}
.eyebrow svg { width: 14px; height: 14px; }
.eyebrow--light { color: var(--mint); }
.h2 {
  margin: 0; font: 800 clamp(28px, 8.4vw, 56px)/1.02 var(--f-sans);
  text-transform: uppercase; letter-spacing: -.025em; color: var(--deep);
}
.h2 em, .h3 em, .hero__l2, .final-cta__t em {
  font-family: var(--f-serif); font-style: italic; font-weight: 400; text-transform: none; letter-spacing: -.01em;
}
.h2 em { color: var(--brand); font-size: 1.14em; line-height: .9; }
.h2--light { color: #fff; }
.h2--light em { color: var(--mint); }
.h3 { margin: 0; font: 800 clamp(22px, 6vw, 34px)/1.05 var(--f-sans); text-transform: uppercase; letter-spacing: -.02em; color: var(--deep); }
.h3 em { color: var(--brand); font-size: 1.14em; }
.lede { color: rgba(255,255,255,.75); margin: 12px 0 0; max-width: 46ch; }''', '''.h2, .h3, .hero__title, .slide__title, .pass__name, .prov__name, .final-cta__t, .sheet__title, .facts b, .tcard__head h3 {
  font-stretch: var(--wide);
}
.h2 {
  margin: 0; font: 850 clamp(26px, 7.6vw, 50px)/1.02 var(--f-sans);
  text-transform: uppercase; letter-spacing: -.01em; color: var(--deep);
}
.h2--light { color: #fff; }
.h3 { margin: 0; font: 800 clamp(19px, 5.2vw, 28px)/1.1 var(--f-sans); text-transform: uppercase; color: var(--deep); }
.lede { color: rgba(255,255,255,.72); margin: 10px 0 0; max-width: 46ch; }
.sub { margin: 8px 0 0; color: var(--mute); }''')
R('''  padding: 30px 18px 22px; text-align: center;''', '''  padding: 26px 20px 22px;''')
R('''.kicker {
  display: inline-flex; align-items: center; gap: 8px; margin: 0 0 16px; padding: 7px 14px 7px 10px;
  border-radius: 999px; background: #fff; box-shadow: var(--shadow);
  font: 600 11.5px/1 var(--f-sans); letter-spacing: .08em; text-transform: uppercase; color: var(--deep);
}
.dot-live { width: 8px; height: 8px; border-radius: 50%; background: var(--red); animation: ping 1.6s infinite; }
@keyframes ping { 0% { box-shadow: 0 0 0 0 rgba(229,51,79,.6); } 70%, 100% { box-shadow: 0 0 0 8px rgba(229,51,79,0); } }
''', '''.kicker { margin: 0 0 14px; font-size: 12.5px; color: var(--mute); }
''')
R('''.hero__l1 { display: block; font: 800 clamp(36px, 11.4vw, 88px)/.95 var(--f-sans); letter-spacing: -.035em; text-transform: uppercase; }
.hero__l2 { display: block; font-size: clamp(72px, 23vw, 180px); line-height: .8; color: var(--brand); margin-top: -.02em; }
.hero__sub { margin: 14px auto 0; max-width: 34ch; color: var(--mute); font-size: 14.5px; }''', '''.hero__l1 { display: block; font: 800 clamp(30px, 9.6vw, 76px)/.95 var(--f-sans); text-transform: uppercase; letter-spacing: -.01em; }
.hero__l2 { display: block; font: 900 clamp(52px, 17.5vw, 150px)/.88 var(--f-sans); font-stretch: 125%; text-transform: uppercase; letter-spacing: -.03em; color: var(--brand); }
.hero__sub { margin: 14px 0 0; max-width: 38ch; color: var(--mute); font-size: 14.5px; }''')
R('''.spark { position: absolute; z-index: 4; color: var(--deep); animation: twinkle 2.8s ease-in-out infinite; }
.spark--a { width: 22px; left: 34px; top: 40px; }
.spark--b { width: 14px; right: 40px; top: 300px; color: var(--brand); animation-delay: -1.4s; }
@keyframes twinkle { 50% { transform: scale(.6) rotate(45deg); opacity: .5; } }
''', '')
R('''.stage { position: relative; height: 400px; margin: 4px -18px 0; }''', '''.stage { position: relative; height: 400px; margin: 4px -20px 0; }''')
R('''.ribbon__text { font: 600 15px var(--f-sans); letter-spacing: .1em;''', '''.ribbon__text { font: 700 15px var(--f-sans); font-stretch: var(--wide); letter-spacing: .06em;''')
R('''.badge b { font: 800 26px/1 var(--f-sans);''', '''.badge b { font: 850 26px/1 var(--f-sans); font-stretch: var(--wide);''')
R('''.payout {
  margin: 14px auto 0;''', '''.payout {
  margin: 14px 0 0;''')
R('''.slide__title { margin: 0; font: 800 clamp(24px, 7vw, 30px)/1.05 var(--f-sans); text-transform: uppercase; letter-spacing: -.025em; }''', '''.slide__title { margin: 0; font: 850 clamp(22px, 6.4vw, 28px)/1.05 var(--f-sans); text-transform: uppercase; }''')
R('''.banker__vs { font: italic 400 34px/1 var(--f-serif); }''', '''.banker__vs { font: 500 22px/1 var(--f-sans); opacity: .85; }''')
R('''.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.step { padding: 22px 20px; border-radius: var(--r-lg); background: var(--cream); position: relative; overflow: hidden; }
.num { display: block; font: 800 48px/1 var(--f-sans); letter-spacing: -.04em; color: #c5e2cf; margin-bottom: 10px; }
.step h3 { margin: 0 0 6px; font: 700 18px/1.25 var(--f-sans); text-transform: uppercase; letter-spacing: -.01em; color: var(--deep); }
.step p { margin: 0; color: var(--mute); font-size: 14.5px; }
.step p b { color: var(--deep); }
.step::after { content: ""; position: absolute; left: 0; bottom: 0; height: 4px; width: 100%; background: var(--brand); transform: scaleX(0); transform-origin: left; transition: transform 1s var(--ease-out) .25s; }
.step.in::after { transform: scaleX(1); }''', '''.steps { list-style: none; margin: 0; padding: 0; display: grid; }
.step { display: grid; grid-template-columns: 36px 1fr; column-gap: 16px; position: relative; padding-bottom: 26px; }
.step:last-child { padding-bottom: 0; }
.step::before { content: ""; position: absolute; left: 17px; top: 36px; bottom: 0; width: 2px; background: var(--line); }
.step::after { content: ""; position: absolute; left: 17px; top: 36px; bottom: 0; width: 2px; background: var(--brand); transform: scaleY(0); transform-origin: top; transition: transform 1s var(--ease-out) .3s; }
.step.in::after { transform: scaleY(1); }
.step:last-child::before, .step:last-child::after { display: none; }
.num { grid-row: 1 / 3; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--deep); color: var(--mint); font: 800 15px/1 var(--f-sans); }
.step h3 { margin: 6px 0 4px; font: 700 17px/1.25 var(--f-sans); color: var(--deep); }
.step p { margin: 0; color: var(--mute); font-size: 14.5px; }
.step p b { color: var(--deep); }''')
R('''.pass__lvl { margin-left: auto; font: italic 400 40px/1 var(--f-serif);''', '''.pass__lvl { margin-left: auto; font: 900 34px/1 var(--f-sans); font-stretch: 125%;''')
R('''.prov__meta { font: italic 400 21px/1 var(--f-serif); color: rgba(255,255,255,.9); }''', '''.prov__meta { font-size: 13px; font-weight: 500; color: rgba(255,255,255,.85); }''')
R('''.clock__tz { margin: 6px 0 0 !important; font: italic 400 21px/1 var(--f-serif) !important; color: var(--brand) !important; }''', '''.clock__tz { margin: 6px 0 0 !important; font: 600 14px/1.2 var(--f-sans) !important; color: var(--brand) !important; }''')
R('''.clock__big { margin: 0 !important; font: 800 40px/1 var(--f-sans) !important; letter-spacing: -.04em;''', '''.clock__big { margin: 0 !important; font: 850 40px/1 var(--f-sans) !important; font-stretch: var(--wide); letter-spacing: -.02em;''')
R('''.aterms { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; counter-reset: t; }
.aterm { counter-increment: t; display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: start; padding: 18px; border-radius: var(--r-lg); background: #fff; box-shadow: 0 0 0 1px var(--line) inset; position: relative; }
.aterm::before { content: counter(t, decimal-leading-zero) "."; position: absolute; right: 16px; top: 12px; font: 800 30px/1 var(--f-sans); letter-spacing: -.04em; color: #d6ecdc; }
.aterm__ico { width: 42px; height: 42px; border-radius: 50%; display: grid; place-items: center; background: var(--pale); color: var(--brand); }
.aterm__ico svg { width: 20px; height: 20px; }
.aterm p { margin: 0; font-size: 14px; color: var(--mute); padding-right: 46px; }
.aterm a { color: var(--brand); font-weight: 600; }
.aterm .tldr { margin-top: 8px; font: italic 400 20px/1.2 var(--f-serif); color: var(--deep); padding-right: 0; }''', '''.aterms { list-style: none; margin: 0; padding: 0; counter-reset: t; border-top: 2px solid var(--deep); }
.aterm { counter-increment: t; display: grid; grid-template-columns: 34px 1fr; padding: 16px 0; border-bottom: 1px solid var(--line); }
.aterm::before { content: counter(t) "."; font: 800 15px/1.55 var(--f-sans); color: var(--brand); }
.aterm p { margin: 0; font-size: 14.5px; color: var(--mute); }
.aterm p b { display: block; color: var(--deep); font-size: 15px; margin-bottom: 2px; }
.aterm a { color: var(--brand); font-weight: 600; }''')
R('''.final-cta::before { content: ""; position: absolute; width: 300px; height: 300px; left: 50%; top: -200px; margin-left: -150px; border-radius: 50%; background: radial-gradient(circle, rgba(46,230,166,.3), transparent 70%); }
.final-cta__t { position: relative; margin: 0; font: 800 clamp(28px, 8vw, 48px)/1 var(--f-sans); text-transform: uppercase; letter-spacing: -.03em; }
.final-cta__t em { display: block; color: var(--mint); font-size: 1.15em; }''', '''.final-cta__t { position: relative; margin: 0; font: 850 clamp(24px, 7vw, 44px)/1.05 var(--f-sans); text-transform: uppercase; }
.final-cta__t span { display: block; color: var(--mint); font-size: 1.9em; font-stretch: 125%; font-weight: 900; line-height: .95; }''')
R('''.chart__inner::before { content: ""; position: absolute; width: 360px; height: 360px; right: -160px; top: -160px; border-radius: 50%; background: radial-gradient(circle, rgba(46,230,166,.22), transparent 70%); pointer-events: none; }
''', '')
R('''  .aterms { grid-template-columns: 1fr 1fr; }
''', '''  .aterms { columns: 2; column-gap: 36px; }
  .aterm { break-inside: avoid; }
''')
R('''  .aterms { grid-template-columns: repeat(3, 1fr); }
''', '')
R('''  .hero__ctas { display: flex; justify-content: center; }''', '''  .hero__ctas { display: flex; }''')
R('''  .steps { grid-template-columns: repeat(3, 1fr); }''', '''  .steps { grid-template-columns: repeat(3, 1fr); column-gap: 20px; }
  .step { grid-template-columns: 1fr; padding-bottom: 0; }
  .num { grid-row: auto; margin-bottom: 8px; }
  .step::before, .step::after { left: 48px; right: -10px; top: 17px; bottom: auto; width: auto; height: 2px; }
  .step::after { transform: scaleX(0); transform-origin: left; }
  .step.in::after { transform: scaleX(1); }''')

open(p, 'w', encoding='utf-8').write(s)
print(re.findall(r'f-serif|eyebrow|aterm__ico|tldr|spark', s))
