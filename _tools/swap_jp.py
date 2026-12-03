# One-off: add the "max daily rebate" slot-reel section after the statement.
rd = lambda f: open(f, encoding='utf-8').read()

p = '../site/index.html'
h = rd(p)
h = h.replace('src="assets/art/chest.webp" alt="" width="720" height="720"', 'src="assets/art/chest.webp" alt="" width="704" height="720"')
jp = rd('new_jp.html').replace('width="720" height="720"', 'width="704" height="720"')
a = h.index('  <!-- ============ HOW IT WORKS')
h = h[:a] + jp + h[a:]
# the official paragraph now says this, so the short note under the statement goes
note = '      <p class="lead__note">Credited straight to your <b>REAL MONEY</b> balance, so you can keep playing and winning.</p>\n'
assert note in h
h = h.replace(note, '')
open(p, 'w', encoding='utf-8').write(h)

p = 'css_content.css'
c = rd(p)
a = c.index('/* ==========================================================\n   HOW IT WORKS')
c = c[:a] + rd('new_jp.css') + '\n' + c[a:]
open(p, 'w', encoding='utf-8').write(c)

p = 'css_resp.css'
c = rd(p)
a = '@media (min-width: 1000px) {\n'
assert a in c
c = c.replace(a, a + '  .jp { grid-template-columns: .9fr 1.1fr; align-items: center; justify-items: start; text-align: left; margin-top: 40px; padding: 56px 60px; column-gap: 40px; }\n'
              '  .jp__art { width: 100%; max-width: 420px; margin: -110px 0 -40px; justify-self: center; }\n'
              '  .jp__body { justify-items: start; }\n'
              '  .jump { justify-content: flex-start; }\n', 1)
open(p, 'w', encoding='utf-8').write(c)

p = '../site/app.js'
s = rd(p)
a = '  /* ---------------- how it works: a path drawn'
assert a in s
s = s.replace(a, '''  /* ---------------- max daily rebate: each digit spins like a slot reel ---------------- */
  const reels = $('[data-jackpot]');
  if (reels) {
    reels.innerHTML = [...reels.dataset.jackpot].map((ch, k) => /\\d/.test(ch)
      ? `<span class="reel" style="--d:${ch};--k:${k}"><span>${'0123456789'.repeat(3).split('').map(d => `<i>${d}</i>`).join('')}</span></span>`
      : `<span class="reel--fix">${ch}</span>`).join('');
    const jp = reels.closest('[data-jp]');
    if (reduceMotion) jp.classList.add('spin');
    else new IntersectionObserver(([e], o) => { if (e.isIntersecting) { jp.classList.add('spin'); o.disconnect(); } }, { threshold: 0.45 }).observe(reels);
  }

''' + a, 1)
open(p, 'w', encoding='utf-8').write(s)
print('ok')
