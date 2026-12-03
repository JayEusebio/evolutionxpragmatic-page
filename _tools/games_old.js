  /* ---------------- live casino games: two-row slider ---------------- */
  const track = $('[data-games]');
  track.innerHTML = GAMES.map(([title, provider, file], i) => `
    <a class="game" href="https://ph.747.live/live-casino" style="--i:${i}">
      <span class="game__img"><img src="assets/games/${file}" alt="" width="440" height="310" loading="lazy"></span>
      <span class="game__live">Live</span>
      <span class="game__foot"><b>${title}</b><small>${provider}</small></span>
    </a>`).join('');
  observe(track);

  // Gentle auto-slide, one column at a time. Stops while the player touches, hovers or focuses it.
  if (!reduceMotion) {
    let hold = false, visible = false;
    const stepCol = () => {
      const card = $('.game', track);
      return card ? card.offsetWidth + parseFloat(getComputedStyle(track).columnGap || 12) : 200;
    };
    setInterval(() => {
      if (hold || !visible || document.hidden) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + stepCol(), behavior: 'smooth' });
    }, 3200);
    const on = () => { hold = true; }, off = () => { hold = false; };
    ['pointerdown', 'mouseenter', 'focusin', 'touchstart'].forEach(ev => track.addEventListener(ev, on, { passive: true }));
    ['mouseleave', 'focusout'].forEach(ev => track.addEventListener(ev, off));
    ['pointerup', 'touchend'].forEach(ev => track.addEventListener(ev, () => setTimeout(off, 2500), { passive: true }));
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.5 }).observe(track);
  }

