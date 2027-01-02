// Icônes animées : jouées quand elles arrivent à l'écran, rejouées au survol ou au toucher de leur carte.
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const icons = [...document.querySelectorAll('.house-icon')].filter(icon => !icon.closest('.atc-trade'));
  const running = icon => icon.getAnimations?.({ subtree: true }).some(a => a.animationName && a.playState === 'running');
  const play = icon => {
    if (running(icon)) return;
    icon.classList.remove('is-playing');
    void icon.getBoundingClientRect();
    icon.classList.add('is-playing');
  };
  const seen = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) play(target); else target.classList.remove('is-playing');
  }), { threshold: .6 });
  icons.forEach(icon => {
    seen.observe(icon);
    (icon.closest('article, li, .page-intro') ?? icon).addEventListener('pointerenter', () => play(icon));
  });
})();
