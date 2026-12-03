import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

# ---- top bar, laid out like the original: logo · main nav (desktop) · chat + Login / Sign Up ----
PROMOS = [('Lucky Multiplier', 'lucky-multiplier'), ('Angpao Rain Promo', 'angpao-rain-promo'), ('Maya Deposit', 'maya-deposit'),
          ('Deposit Bonus', 'deposit-bonus'), ('Watch NBA Live', 'watch-nba-live'), ('Live Casino Rebate', 'live-casino-rebate'),
          ('Sports Cashback', 'sports-cashback'), ('Verification Casino and Sports Bonuses', 'verification-casino-and-sports-bonuses'),
          ('Slots Cashback Daily', 'slots-cashback-daily'), ('One Selection Lost', 'one-selection-lost'), ('Birthday Bonus', 'birthday-bonus'),
          ('Loyalty Program', 'loyalty-program'), ('Favorite Team', 'favorite-team'), ('Daily Slot Tournaments', 'daily-slot-tournaments'),
          ('Perya Fiesta', 'perya-fiesta'), ('App Download', 'app-download'), ('Powerful Global Wonder Wheel', 'powerful-global-wonder-wheel'),
          ('Pragmatic Play Super Scatter Cash', 'pragmatic-play-super-scatter-cash'), ('Sports Reel Promo', 'sports-reel-promo')]
promo_links = '\n'.join(
    f'          <a href="https://ph.747.live/promos/{slug}"{" aria-current=\"page\"" if slug == "live-casino-rebate" else ""}>{name}</a>'
    for name, slug in PROMOS)
HEADER = f'''<header class="topbar" id="topbar">
  <div class="topbar__row">
    <a class="topbar__logo" href="https://ph.747.live/" aria-label="747LIVE home"><img src="assets/747-mark.svg" alt="747LIVE" width="98" height="74"></a>
    <nav class="mainnav" aria-label="Main">
      <a href="https://ph.747.live/live">Live</a>
      <a href="https://ph.747.live/prematch">Pre-match</a>
      <a href="https://ph.747.live/bet-on-nba">Bet on NBA<i class="mainnav__new">New</i></a>
      <a href="https://ph.747.live/casino">Casino</a>
      <a href="https://ph.747.live/live-casino">Live Casino</a>
      <div class="mainnav__drop">
        <button type="button" aria-expanded="false">Tournaments<svg><use href="#i-chev"/></svg></button>
        <div class="mainnav__menu">
          <a href="https://ph.747.live/casino-tournaments">Casino Tournaments</a>
          <a href="https://ph.747.live/sports-tournaments">Sports Tournaments</a>
        </div>
      </div>
      <div class="mainnav__drop">
        <button type="button" aria-expanded="false" aria-current="true">Promos<i class="mainnav__new">New</i><svg><use href="#i-chev"/></svg></button>
        <div class="mainnav__menu mainnav__menu--wide">
{promo_links}
        </div>
      </div>
      <a href="https://ph.747.live/powerfull-wheel">Powerfull Wheel</a>
      <a href="https://ph.747.live/angpao">Angpao</a>
    </nav>
    <div class="topbar__actions">
      <a class="topbar__chat" href="https://tawk.to/chat/60868acb5eb20e09cf369cc3/default" aria-label="Live chat"><svg><use href="#i-chat"/></svg></a>
      <a class="topbar__login" href="https://ph.747.live/?accounts=*">Login / Sign Up</a>
      <button class="topbar__menu" type="button" data-open-sheet aria-haspopup="dialog" aria-controls="sheet" aria-label="Open menu"><svg><use href="#i-menu"/></svg></button>
    </div>
  </div>
</header>'''
s, n = re.subn(r'<header class="topbar" id="topbar">.*?</header>', lambda m: HEADER, s, flags=re.S)
assert n == 1

# ---- bottom bar removed ----
s, n = re.subn(r'\n<!-- ============ BOTTOM BAR.*?</nav>\n', '\n', s, flags=re.S)
assert n == 1

# ---- footer logo: the official full logo ----
old = '''    <a class="brand brand--lg" href="https://ph.747.live/" aria-label="747LIVE home">
      <svg class="brand__mark"><use href="#logo"/></svg><span class="brand__word">747<b>LIVE</b></span>
    </a>'''
assert s.count(old) == 1
s = s.replace(old, '''    <a class="footer__logo" href="https://ph.747.live/" aria-label="747LIVE home"><img src="assets/747live-logo.svg" alt="747LIVE" width="228" height="72" loading="lazy"></a>''')
open(p, 'w', encoding='utf-8').write(s)
print('ok')
