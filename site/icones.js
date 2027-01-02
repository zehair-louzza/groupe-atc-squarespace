/* Icônes animées : version courte à l'arrivée à l'écran, geste complet au survol, au clavier ou au toucher.
 * Les mouvements viennent de icones.css ; sans ce script, les icônes restent affichées, immobiles. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = [...document.querySelectorAll('.house-icon[data-duree]')];
  const play = (icon, { short = false, delay = 0 } = {}) => {
    if (calm.matches || icon.matches('.play, .enter:not(.is-waiting)')) return;
    const name = short && icon.dataset.entree ? 'enter' : 'play';
    icon.classList.remove('enter', 'is-waiting');
    icon.style.setProperty('--d', `${delay}ms`);
    icon.classList.add(name);
    setTimeout(() => icon.classList.remove(name), +(name === 'enter' ? icon.dataset.entree : icon.dataset.duree) + delay + 30);
  };
  window.IconMotion = { play };
  // Bandeau d'accueil : hero.js joue l'icône du métier affiché
  const onArrival = icons.filter(icon => !icon.closest('.atc-trade'));
  if ('IntersectionObserver' in window && !calm.matches) {
    const seen = new IntersectionObserver(entries => entries.filter(e => e.isIntersecting).forEach(({ target }, i) => {
      seen.unobserve(target);
      // Les cartes « reveal » apparaissent en fondu : le geste attend qu'elles soient lisibles
      // Sur une page métier, l'icône est seule et en grand : elle joue son geste complet, une fois la page posée
      const intro = target.closest('.page-intro');
      play(target, { short: !intro, delay: i * 90 + (intro ? 400 : target.closest('.reveal') ? 260 : 0) });
    }), { threshold: .6 });
    onArrival.forEach(icon => {
      // Prête sur sa première image, pour ne pas sauter quand elle démarre
      if (icon.dataset.entree && !icon.closest('.page-intro')) icon.classList.add('enter', 'is-waiting');
      seen.observe(icon);
    });
  }
  icons.forEach(icon => {
    const zone = icon.closest('a, button, article, li, .page-intro') ?? icon;
    let intent;
    zone.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') intent = setTimeout(play, 80, icon); });
    zone.addEventListener('pointerleave', () => clearTimeout(intent));
    zone.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) play(icon); });
    zone.addEventListener('click', () => play(icon));
  });
})();
