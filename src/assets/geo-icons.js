/* Icon dong GEO PLUS (svg.gi-svg) va khoi dong co [data-gi-live]: chi chay khi icon dang trong man hinh va tab dang mo.
   Ra khoi man hinh, an tab hoac may bat "giam chuyen dong" thi dung ca CSS animation lan SMIL. */
(() => {
  const icons = [...document.querySelectorAll('svg.gi-svg, [data-gi-live]')];
  if (!icons.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = new Set();
  const set = (svg) => {
    const live = seen.has(svg) && !document.hidden && !reduce;
    svg.classList.toggle('gi-live', live);
    if (live) svg.unpauseAnimations?.(); else svg.pauseAnimations?.();
  };
  icons.forEach(set);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { e.isIntersecting ? seen.add(e.target) : seen.delete(e.target); set(e.target); });
  }, { rootMargin: '60px 0px' });
  icons.forEach((svg) => io.observe(svg));
  document.addEventListener('visibilitychange', () => icons.forEach(set));
})();
