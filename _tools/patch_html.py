import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()


def R(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


def I(name, w=28):
    return f'<img class="i3d" src="assets/3d/{name}.webp" alt="" width="{w}" height="{w}">'


# top bar chat -> 3D speech balloon
R('aria-label="Live chat"><svg><use href="#i-chat"/></svg></a>', 'aria-label="Live chat">' + I('speech-balloon', 24) + '</a>')

# section ornaments carry a 3D icon in the middle
for title, ico in [('games-title', 'joker'), ('chart-title', 'crown'), ('terms-title', 'scroll')]:
    R(f'<span class="orn" aria-hidden="true"></span>\n      <h2 id="{title}"',
      f'<span class="orn orn--ico" aria-hidden="true">{I(ico, 44)}</span>\n      <h2 id="{title}"')
R('<span class="orn" aria-hidden="true"></span>\n      <h2 id="app-title"',
  '<span class="app__ico" aria-hidden="true">' + I('mobile-phone', 96) + '</span>\n      <h2 id="app-title"')

# intro: floating coins, jackpot reel, three steps
R('''  <section class="section intro reveal" aria-labelledby="intro-title">
    <span class="orn" aria-hidden="true"></span>''', '''  <section class="section intro reveal" aria-labelledby="intro-title">
    <div class="intro__deco" aria-hidden="true">
      <img class="fl fl--1" src="assets/3d/coin.webp" alt="" width="64" height="64">
      <img class="fl fl--2" src="assets/3d/gem-stone.webp" alt="" width="56" height="56">
      <img class="fl fl--3" src="assets/3d/money-bag.webp" alt="" width="72" height="72">
      <img class="fl fl--4" src="assets/3d/coin.webp" alt="" width="44" height="44">
    </div>
    <span class="orn" aria-hidden="true"></span>''')
R('''    <p class="intro__lead">''', '''    <div class="jackpot" role="img" aria-label="Maximum daily rebate: ₱15,000">
      <span class="jackpot__lbl">Max daily rebate</span>
      <span class="jackpot__reels" data-jackpot="₱15,000">₱15,000</span>
    </div>
    <p class="intro__lead">''')
R('''    <a class="btn btn--gold btn--lg intro__cta"''', '''    <ol class="steps">
      <li class="step">''' + I('slot-machine', 64) + '''<b>Play</b><span>Evolution and Pragmatic Play live tables</span></li>
      <li class="step">''' + I('money-with-wings', 64) + '''<b>Earn</b><span>Up to 0.3% of your turnover back</span></li>
      <li class="step">''' + I('alarm-clock', 64) + '''<b>Get paid</b><span>Every day at 10 AM, as real money</span></li>
    </ol>
    <a class="btn btn--gold btn--lg intro__cta"''')

# terms cards
R('<span class="tcard__ico"><svg><use href="#i-bolt"/></svg></span>', '<span class="tcard__ico">' + I('money-bag', 72) + '</span>')
R('<span class="tcard__ico"><svg><use href="#i-clock"/></svg></span>', '<span class="tcard__ico">' + I('alarm-clock', 72) + '</span>')
for ico, start in [('globe-with-meridians', 'The offer is available'), ('light-bulb', '747.live reserves the right to amend'),
                   ('shield', 'In case of any fraud'), ('balance-scale', 'We retain the right'),
                   ('check-mark-button', 'All players participating'), ('scroll', 'All <a')]:
    R(f'<li class="aterm reveal">{start}', f'<li class="aterm reveal">{I(ico, 40)}{start}')

# store buttons with real logos + Install
GP = ('<svg class="store__logo" viewBox="0 0 24 24" aria-hidden="true">'
      '<path fill="#00a0ff" d="M3.6 2.2 13.4 12l-9.8 9.8c-.3-.2-.5-.6-.5-1V3.2c0-.4.2-.8.5-1z"/>'
      '<path fill="#00e676" d="M3.6 2.2c.4-.3.9-.3 1.3 0l11.8 6.7-3.3 3.1z"/>'
      '<path fill="#ff3d44" d="m13.4 12 3.3 3.1-11.8 6.7c-.4.3-.9.3-1.3 0z"/>'
      '<path fill="#ffd400" d="m16.7 8.9 3.7 2.1c.8.5.8 1.5 0 2l-3.7 2.1-3.3-3.1z"/></svg>')
AP = ('<svg class="store__logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12.15 6.9c-.95 0-2.42-1.08-3.96-1.04-2.04.03-3.91 1.18-4.96 3.01-2.12 3.68-.55 9.1 1.52 12.09 1.01 1.45 2.2 3.09 3.79 3.04 1.52-.07 2.09-.99 3.93-.99 1.83 0 2.35.99 3.96.95 1.64-.03 2.68-1.48 3.68-2.95 1.15-1.69 1.63-3.33 1.66-3.42-.04-.01-3.18-1.22-3.22-4.86-.03-3.04 2.48-4.49 2.6-4.56-1.43-2.09-3.62-2.32-4.39-2.38-2-.15-3.67 1.09-4.61 1.09zm3.38-3.07c.84-1.01 1.4-2.43 1.25-3.83-1.21.05-2.66.8-3.53 1.82-.78.9-1.46 2.34-1.27 3.71 1.33.1 2.71-.69 3.55-1.7z"/></svg>')
R('<a class="store" href="https://ph.747.live/fs/apps/747live_latest.apk"><small>Get it on</small>Google Play</a>',
  f'<a class="store" href="https://ph.747.live/fs/apps/747live_latest.apk">{GP}<span class="store__txt"><small>Get it on</small>Google Play</span><span class="store__go">Install</span></a>')
R('<a class="store" href="https://apps.apple.com/us/app/747-live/id6756020251"><small>Download on the</small>App Store</a>',
  f'<a class="store" href="https://apps.apple.com/us/app/747-live/id6756020251">{AP}<span class="store__txt"><small>Download on the</small>App Store</span><span class="store__go">Install</span></a>')

# bottom bar
for old, ico, tail in [('i-live"/></svg><i class="tabbar__dot"', 'soccer-ball', '<i class="tabbar__dot"'),
                       ('i-ball"/></svg></span><span>Pre-Match', 'spiral-calendar', '</span><span>Pre-Match'),
                       ('i-betslip"/></svg><i', 'receipt', '<i'),
                       ('i-slot"/></svg></span><span>Casino', 'slot-machine', '</span><span>Casino'),
                       ('i-chip"/></svg></span><span>Games', 'video-game', '</span><span>Games'),
                       ('i-envelope"/></svg></span><span>Blue', 'blue-envelope', '</span><span>Blue')]:
    R('<span class="tabbar__ico"><svg><use href="#' + old, '<span class="tabbar__ico">' + I(ico, 30) + tail)

# menu sheet
R('<a class="sheet__home" href="https://ph.747.live"><svg><use href="#i-home"/></svg>Home</a>',
  '<a class="sheet__home" href="https://ph.747.live">' + I('house', 30) + 'Home</a>')
for old, ico in [('/live"><svg><use href="#i-live"/></svg>', 'soccer-ball'), ('/prematch"><svg><use href="#i-ball"/></svg>', 'spiral-calendar'),
                 ('powerfull-wheel"><svg><use href="#i-wheel"/></svg>', 'ferris-wheel'), ('/casino"><svg><use href="#i-slot"/></svg>', 'slot-machine'),
                 ('live-casino" aria-current="page"><svg><use href="#i-cards"/></svg>', 'joker'), ('747"><svg><use href="#i-heart"/></svg>', 'green-heart'),
                 ('live-maya-mini-app"><svg><use href="#i-live"/></svg>', 'soccer-ball'), ('pre-match-maya-mini-app"><svg><use href="#i-ball"/></svg>', 'spiral-calendar'),
                 ('/casino-maya-mini-app"><svg><use href="#i-slot"/></svg>', 'slot-machine'), ('live-casino-maya-mini-app"><svg><use href="#i-cards"/></svg>', 'joker'),
                 ('casino-tournaments"><svg><use href="#i-trophy"/></svg>', 'trophy'), ('sports-tournaments"><svg><use href="#i-trophy"/></svg>', 'sports-medal'),
                 ('blast"><svg><use href="#i-bolt"/></svg>', 'collision'), ('home-landing-page"><svg><use href="#i-home"/></svg>', 'house'),
                 ('scrollable-banner"><svg><use href="#i-gift"/></svg>', 'framed-picture'), ('ping"><svg><use href="#i-bolt"/></svg>', 'satellite-antenna')]:
    R(old, old.split('<svg>')[0] + I(ico, 34))
R('747 💚</a>', '747</a>')
open(p, 'w', encoding='utf-8').write(s)
print('ok')
