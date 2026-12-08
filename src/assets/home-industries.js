(() => {
  const section = document.querySelector('[data-industries]');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  section.querySelectorAll('.gx-industry-track').forEach(track => {
    const clone = track.firstElementChild.cloneNode(true);
    clone.classList.add('gx-industry-clone');
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    clone.querySelectorAll('a').forEach(a => a.setAttribute('tabindex', '-1'));
    clone.querySelectorAll('img').forEach(img => img.alt = '');
    track.append(clone);
  });
  section.classList.add('is-enhanced');
  // Load the complete loop before it reaches the viewport, including its duplicate.
  const preload = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    section.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
    preload.disconnect();
  }, { rootMargin: '600px' });
  preload.observe(section);
  const sync = () => {
    section.dataset.running = String(visible && !document.hidden && !reduced.matches);
    section.dataset.reduced = String(reduced.matches);
  };
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(section);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  sync();
})();
