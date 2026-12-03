  /* ---------- header ---------- */
  const burger = $('.hdr__burger'), drawer = $('.hdr__drawer');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    drawer.hidden = !open;
  });
  const dd = $('.hdr__dd > button');
  dd.addEventListener('click', () => dd.setAttribute('aria-expanded', dd.getAttribute('aria-expanded') !== 'true'));
