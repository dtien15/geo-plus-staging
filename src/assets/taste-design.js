/* Progressive enhancement: one entrance, quiet image development, no hidden copy. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hero = document.querySelector('main section');
  hero?.querySelectorAll('h1, .hx-lead, .hx-actions, .hp-lead, .hp-actions, .pxh-lead, .px-actions').forEach((el, i) => {
    el.animate([{ opacity: .65, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], {
      duration: 550, delay: Math.min(i, 3) * 65, easing: 'cubic-bezier(.22,1,.36,1)'
    });
  });
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.animate([{ filter: 'saturate(.35)', transform: 'scale(1.025)' }, { filter: 'none', transform: 'scale(1)' }], { duration: 1100, easing: 'ease-out' });
    observer.unobserve(entry.target);
  }), { threshold: .25 });
  document.querySelectorAll('.gx-foundation-list img, .pxh-visual img, .taste-service-row img, .hp-process-photo img').forEach(el => observer.observe(el));
})();
