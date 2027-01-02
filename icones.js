/* Icônes animées. À l'arrivée à l'écran : version courte. Ensuite, « la ronde » : tant que des icônes sont visibles,
 * elles rejouent leur geste complet l'une après l'autre, jamais toutes ensemble. Au survol, au clavier ou au toucher : tout de suite.
 * Les mouvements viennent de icones.css ; sans ce script, les icônes restent affichées, immobiles. */
(() => {
  const REST = 1500, REST_ALONE = 3500; // calme entre deux gestes, en ms ; plus long quand l'icône est seule
  const HERO_BEAT = 4000; // durée d'un métier dans hero.js
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = [...document.querySelectorAll('.house-icon[data-duree]')];
  const visible = new Set(), ends = new Map();
  let paused = false, last = -1, busyUntil = 0, turn;

  const reset = icon => { clearTimeout(ends.get(icon)); icon.classList.remove('play', 'enter', 'is-waiting'); };
  const play = (icon, { short = false, delay = 0, rest } = {}) => {
    if (calm.matches || icon.matches('.play, .enter:not(.is-waiting)')) return;
    const name = short && icon.dataset.entree ? 'enter' : 'play';
    const length = +(name === 'enter' ? icon.dataset.entree : icon.dataset.duree) + delay + 30;
    reset(icon);
    icon.style.setProperty('--d', `${delay}ms`);
    icon.classList.add(name);
    ends.set(icon, setTimeout(reset, length, icon));
    busyUntil = Math.max(busyUntil, performance.now() + length);
    next(rest);
  };

  // Bandeau d'accueil : hero.js donne le tempo tant que la carte du métier affiché est visible ; sinon ses cartes entrent dans la ronde
  const inHero = icon => icon.closest('.atc-trade');
  const heroLeads = () => [...visible].some(icon => inHero(icon)?.classList.contains('is-active'));
  const round = () => { const led = heroLeads(); return icons.filter(icon => visible.has(icon) && !(led && inHero(icon))); };
  function next(rest = round().length > 1 ? REST : REST_ALONE) {
    clearTimeout(turn);
    turn = 0;
    if (paused || document.hidden || calm.matches || !round().length) return;
    turn = setTimeout(() => {
      turn = 0;
      const ready = round(), icon = ready.find(i => icons.indexOf(i) > last) ?? ready[0];
      if (!icon) return;
      last = icons.indexOf(icon);
      // Quand le bandeau donne le tempo, une seule autre icône joue entre deux métiers
      const pace = heroLeads() ? HERO_BEAT : undefined;
      play(icon, { rest: pace });
      next(pace);
    }, Math.max(0, busyUntil - performance.now()) + rest);
  }
  const buttons = [...document.querySelectorAll('.motion-pause')];
  const pause = value => {
    paused = value;
    buttons.forEach(button => {
      button.classList.toggle('on', paused);
      button.setAttribute('aria-label', paused ? 'Relancer les animations' : 'Mettre les animations en pause');
    });
    next(200);
  };
  window.IconMotion = { play, pause, lead: icon => { if (visible.has(icon)) play(icon, { rest: 200 }); else if (!turn) next(200); } };

  if ('IntersectionObserver' in window && !calm.matches) {
    const away = new Set(icons);
    // Prête sur sa première image, pour ne pas sauter quand elle démarre
    const wait = icon => { reset(icon); if (icon.dataset.entree && !inHero(icon) && !icon.closest('.page-intro')) icon.classList.add('enter', 'is-waiting'); };
    const watcher = new IntersectionObserver(entries => {
      let order = 0;
      entries.forEach(({ target: icon, isIntersecting, intersectionRatio }) => {
        if (intersectionRatio < .6) {
          visible.delete(icon);
          if (!isIntersecting && !away.has(icon)) { away.add(icon); wait(icon); }
          return;
        }
        visible.add(icon);
        if (!away.delete(icon)) return;
        if (paused) { reset(icon); return; }
        if (inHero(icon)) { if (inHero(icon).classList.contains('is-active')) play(icon); return; }
        // Sur une page métier, l'icône est seule et en grand : geste complet, une fois la page posée.
        // Les cartes « reveal » apparaissent en fondu : le geste attend qu'elles soient lisibles.
        const intro = icon.closest('.page-intro');
        play(icon, { short: !intro, delay: order++ * 90 + (intro ? 400 : icon.closest('.reveal') ? 260 : 0) });
      });
      next();
    }, { threshold: [0, .6] });
    icons.forEach(icon => { wait(icon); watcher.observe(icon); });
    document.addEventListener('visibilitychange', () => next());
    buttons.forEach(button => { button.hidden = false; button.addEventListener('click', () => pause(!paused)); });
  }
  icons.forEach(icon => {
    const zone = icon.closest('a, button, article, li, .page-intro') ?? icon;
    let intent;
    zone.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') intent = setTimeout(() => { if (!paused) play(icon); }, 80); });
    zone.addEventListener('pointerleave', () => clearTimeout(intent));
    zone.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) play(icon); });
    zone.addEventListener('click', e => { if (!e.target.closest('.motion-pause')) play(icon); });
  });
})();
