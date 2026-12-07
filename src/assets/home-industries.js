(() => {
  const section = document.querySelector('[data-industries]');
  if (!section) return;
  const toggle = section.querySelector('[data-industry-toggle]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let paused = false;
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
  const sync = () => {
    section.dataset.running = String(visible && !paused && !document.hidden && !reduced.matches);
    section.dataset.reduced = String(reduced.matches);
    toggle.hidden = reduced.matches;
  };
  toggle.addEventListener('click', () => {
    paused = !paused;
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Tiếp tục chuyển động' : 'Dừng chuyển động';
    sync();
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }).observe(section);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  sync();
})();
