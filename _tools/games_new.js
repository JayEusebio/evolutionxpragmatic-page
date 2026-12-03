  /* ---------------- live casino games: two endless rows, opposite directions ---------------- */
  const marquee = $('[data-games]');
  const card = ([title, provider, file], hidden) => `
    <a class="game" href="https://ph.747.live/live-casino"${hidden ? ' tabindex="-1"' : ''}>
      <span class="game__img"><img src="assets/games/${file}" alt="" width="440" height="310" loading="lazy"></span>
      <span class="game__live">Live</span>
      <span class="game__foot"><b>${title}</b><small>${provider}</small></span>
    </a>`;
  // Three copies per row, so the loop never shows a gap even on wide screens; only the first is announced.
  const row = (games, dir) => `
    <div class="marquee__row marquee__row--${dir}">
      <div class="marquee__track">
        ${[0, 1, 2].map(k => `<div class="marquee__set"${k ? ' aria-hidden="true"' : ''}>${games.map(g => card(g, k)).join('')}</div>`).join('')}
      </div>
    </div>`;
  marquee.innerHTML = row(GAMES.filter((_, i) => i % 2 === 0), 'left') + row(GAMES.filter((_, i) => i % 2 === 1), 'right');
  observe(marquee);
  // hold a row still while the player touches it
  $$('.marquee__row', marquee).forEach(r => {
    r.addEventListener('pointerdown', () => r.classList.add('is-held'));
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => r.addEventListener(ev, () => r.classList.remove('is-held')));
  });

