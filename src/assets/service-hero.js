/* Minh hoa dong hero trang dich vu: chay lai tung buoc bang class s1..sN tren figure[data-svh].
   HTML tinh da o trang thai cuoi; khi giam chuyen dong thi giu nguyen trang thai do.
   Chi chay khi khung dang trong man hinh va tab dang hien. */
(() => {
  const figs = document.querySelectorAll('[data-svh]');
  if (!figs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  figs.forEach((fig) => {
    const last = Number(fig.dataset.steps) - 1;
    const STEP = 1500, HOLD = 3600, RESET = 900;
    let step = last, timer = null, visible = false;
    const set = (s) => {
      step = s;
      for (let k = 1; k <= last; k += 1) fig.classList.toggle(`s${k}`, k <= s);
    };
    const tick = () => {
      const next = step >= last ? 0 : step + 1;
      set(next);
      timer = setTimeout(tick, next === last ? HOLD : next === 0 ? RESET : STEP);
    };
    const start = () => { if (!timer && visible && !document.hidden) timer = setTimeout(tick, STEP); };
    const stop = () => { clearTimeout(timer); timer = null; };
    set(0);
    fig.classList.add('is-live');
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; visible ? start() : stop(); }, { threshold: 0.25 }).observe(fig);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  });
})();
